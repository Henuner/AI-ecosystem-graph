"""Official provider endpoints, metered requests and resumable prediction ledger."""
from __future__ import annotations

import json
import os
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from time import perf_counter, sleep

from dotenv import dotenv_values

from .evidence import SYSTEM, VERSION
from .expand import DATA, digest
from .harvest import now, save
from .llm import CloudClassifier, LABELS, Settings

MODELS = {'flash':'deepseek-flash', 'pro':'deepseek-v4-pro', 'gpt':'gpt-6-luna'}
DEEPSEEK = 'https://api.deepseek.com'
OPENAI = 'https://api.openai.com/v1'
# Standard text prices per million tokens. DeepSeek off-peak, OpenAI short context.
PRICES = {'flash':(1, .02, 4), 'pro':(4.5, .15, 13.5), 'gpt':(.10, .01, .50)}
OUTPUT_CAP = 64


def next_allowed(attempts):
    """Respect outstanding server cooldowns, including after closing the program."""
    waits = [datetime.fromisoformat(a['at']) + timedelta(seconds=a.get('seconds', 0) +
             a['limits']['retry-after']) for a in attempts
             if a['status']=='http_429' and a.get('limits',{}).get('retry-after')]
    return max(waits) if waits else None


def settings_for(name, limit, path=None):
    config = dotenv_values(path or DATA.parent/'.env', encoding='utf-8-sig', interpolate=False)

    def field(key):
        return (os.getenv(key) or config.get(key) or '').strip()

    ds = field('DEEPSEEK_API_KEY')
    legacy = os.environ if any(os.getenv(k) for k in ('LLM_BASE_URL','LLM_MODEL','LLM_API_KEY')) else config
    if not ds and (legacy.get('LLM_BASE_URL') or '').rstrip('/') == DEEPSEEK:
        ds = (legacy.get('LLM_API_KEY') or '').strip()
    gpt = field('OPENAI_API_KEY')
    if gpt and gpt == ds:
        raise ValueError('两家服务的密钥必须分开配置')
    key = gpt if name == 'gpt' else ds
    if not key:
        return None
    if not key.isascii() or not key.isprintable() or any(c.isspace() for c in key):
        raise ValueError('密钥格式异常，请检查本地配置')
    cap = min(196, limit, int(field('LLM_MAX_CALLS') or '196'))
    if cap < 1:
        raise ValueError('请求上限必须为正整数')
    return Settings(OPENAI if name == 'gpt' else DEEPSEEK, MODELS[name], key, cap)


def payload(name, message):
    body = dict(model=MODELS[name], messages=[
        {'role':'system','content':SYSTEM}, {'role':'user','content':message}
    ])
    if name == 'gpt':
        props = {k:dict(type='integer', enum=vals) for k,vals in
                 [('label',[1,2,3,4,5]), ('direct',[0,1])]}
        schema = dict(type='object', properties=props, required=list(props), additionalProperties=False)
        body.update(reasoning_effort='none', max_completion_tokens=OUTPUT_CAP, store=False,
                    response_format={'type':'json_schema','json_schema':dict(
                        name='repository_role', strict=True, schema=schema)})
    else:
        body.update(temperature=0, thinking={'type':'disabled'}, max_tokens=OUTPUT_CAP,
                    response_format={'type':'json_object'})
    return body


def decode(content):
    obj = json.loads(content)
    if (not isinstance(obj, dict) or set(obj) != {'label', 'direct'} or
            type(obj['label']) is not int or not 1 <= obj['label'] <= 5 or
            type(obj['direct']) is not int or obj['direct'] not in (0,1)):
        raise ValueError('无效五分类输出')
    return dict(label=LABELS[obj['label']-1], direct=bool(obj['direct']))


def price(name, usage):
    if not all(k in usage for k in ('prompt_tokens','completion_tokens')):
        return None
    p, hit, out = PRICES[name]
    cached = usage.get('cached_tokens', 0)
    amount = ((usage['prompt_tokens'] - cached)*p + cached*hit + usage['completion_tokens']*out)/1e6
    return dict(currency='USD' if name=='gpt' else 'CNY', low=round(amount,6),
                high=round(amount if name=='gpt' else 2*amount,6))


def predict(name, config, client, message, build=payload):
    caller = CloudClassifier(client=client, settings=config)
    response = caller.request(build(name, message), decode)
    return dict(status=caller.reason, seconds=caller.last_duration, usage=caller.last_usage, limits=caller.limits,
                served_model=caller.served_model, **(response or {}))


def run_provider(name, inputs, config, *, folder, workers=4, client=None, execute=False, build=payload):
    """Reserve calls before sending. Identical inputs share predictions, even on restart."""
    signature = digest(json.dumps([VERSION, build(name,''), sorted(inputs)], sort_keys=True).encode())
    path = folder / f'{name}-{signature[:24]}.json'
    state = dict(signature=signature, predictions={}, attempts=[], elapsed_s=0)
    if path.exists():
        state = json.loads(path.read_bytes())
        if state['signature'] != signature:
            raise ValueError('预测缓存不匹配')
    done, attempts = state['predictions'], state['attempts']
    pending = [k for k in inputs if k not in done]
    initial = len(attempts)
    cooldown = next_allowed(attempts)
    if execute and pending and cooldown and cooldown > datetime.now(timezone.utc):
        print(f'{name} 仍在等待服务端限流解除，本地时间 {cooldown.astimezone().isoformat(timespec="seconds")} 后再试。')
        execute = False
    if execute and pending and config:
        if config.base != (OPENAI if name=='gpt' else DEEPSEEK) or config.model != MODELS[name]:
            raise ValueError('服务与模型配置不匹配')
        if initial + len(pending) > config.limit:
            raise ValueError(f'{name} 本轮累计请求将超过 {config.limit}，已停止')
        print(f'{name} 尚需 {len(pending)} 次，已完成 {len(done)} 次。', flush=True)
        with ThreadPoolExecutor(max_workers=workers) as pool:
            start = perf_counter()
            elapsed = state['elapsed_s']
            first = True
            delay, backoffs = 0, 0
            # A smaller burst bucket may apply in addition to the advertised RPM.
            spacing = max((a.get('limits',{}).get('retry-after',0) for a in attempts
                           if a['status']=='http_429' and a.get('limits',{}).get('retry-after',0)<=60), default=0)
            while pending:
                if delay:
                    sleep(delay)
                    delay = 0
                n = 1 if first or name=='gpt' else workers
                keys, pending = pending[:n], pending[n:]
                for k in keys:
                    attempts.append(dict(key=k, at=now(), status='reserved'))
                save(path, state)
                results = pool.map(lambda k: predict(name, config, client, inputs[k], build), keys)
                stop = False
                for a, r in zip(attempts[-len(keys):], results):
                    a.update(r)
                    if r['status']=='ok':
                        done[a['key']] = r
                        if name=='gpt':
                            limits = r['limits']
                            rpm = limits.get('x-ratelimit-limit-requests') or 40
                            tpm = min(limits.get('x-ratelimit-limit-tokens') or 30000,
                                      limits.get('x-ratelimit-limit-project-tokens') or 10**9)
                            interval = max(spacing, 60/rpm, 60*max(820, r['usage'].get('total_tokens',0))/tpm)
                            delay = max(0, 1.1*interval-r['seconds'])
                            if first:
                                print(f'GPT 单路发送，目标间隔 {1.1*interval:.2f} 秒。',flush=True)
                    elif (r['status']=='http_429' and name=='gpt' and backoffs<3 and
                          r['limits'].get('retry-after',0)<=60 and
                          len(attempts)+len(pending)<config.limit):
                        pending.insert(0,a['key'])
                        spacing = max(spacing, r['limits'].get('retry-after',0))
                        delay = max(20*2**backoffs,r['limits'].get('retry-after',0))
                        backoffs += 1
                        print(f'触发频率限制，{delay} 秒后重试，计入累计请求上限。',flush=True)
                    else:
                        print(f"{name} 第 {attempts.index(a)+1} 次异常 {r['status']}", flush=True)
                        stop |= first or r['status'].startswith('http_4') or r['status'] in ('ConnectError','insufficient_quota')
                state['elapsed_s'] = round(elapsed + perf_counter()-start, 3)
                save(path, state)
                if first or not pending or len(attempts)//25 > (len(attempts)-len(keys))//25:
                    print(f'{name} 已取得 {len(done)}/{len(inputs)} 个有效预测', flush=True)
                if stop or sum(a['status'] not in ('ok','http_429') for a in attempts) >= 5:
                    break
                first = False
    usage = Counter()
    for a in attempts:
        usage.update(a.get('usage',{}))
    summary = dict(model=MODELS[name], first_request=attempts[0]['at'] if attempts else None,
                   last_request=attempts[-1]['at'] if attempts else None,
                   served_models=sorted({r['served_model'] for r in done.values()
                                                          if r.get('served_model')}),
                   requests=len(attempts), valid=len(done), complete=len(done)==len(inputs),
                   usage=dict(usage), missing_usage=sum(not a.get('usage') for a in attempts),
                   estimate=price(name,usage), elapsed_s=state['elapsed_s'],
                   errors=dict(Counter(a['status'] for a in attempts if a['status']!='ok')),
                   signature=signature)
    print(f"{name} 有效 {len(done)}/{len(inputs)}，本次新增请求 {len(attempts)-initial}。", flush=True)
    return done, summary
