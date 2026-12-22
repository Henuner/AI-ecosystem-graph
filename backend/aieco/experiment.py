"""Run three paired repository classification arms on a single labelled dataset."""
from __future__ import annotations

import argparse
import copy
import csv
import hashlib
import json
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from time import perf_counter
from urllib.parse import urlparse

import httpx

from .collector import classify_link_with_confidence
from .evaluation import evaluate_predictions
from .expand import DATA
from .harvest import save
from .llm import CloudClassifier, LABELS, VERSION


def load_rows(path):
    rows = []
    seen = set()
    with path.open(encoding='utf-8-sig', newline='') as f:
        for row in csv.DictReader(f):
            if row.get('target_kind') == 'dataset' or row.get('target_id', '').startswith('dataset-'):
                continue
            gold = row['gold_role'].strip()
            if not gold:
                continue
            rid = row['relation_id']
            if gold not in LABELS or rid in seen:
                raise ValueError('Invalid or duplicate annotation: ' + rid)
            seen.add(rid)
            rows.append((rid, row['target_name'], row['section'][:350], row['excerpt'][:4500], gold))
    if not rows:
        raise ValueError('没有已标注的代码仓库样本。请先完成独立复核。')
    return rows


def predict(model, item):
    # Each request owns its counters. The pool shares a single httpx connection pool.
    client = copy.copy(model)
    client.calls = client.success = 0
    client.tokens = Counter()
    repo, section, text = item
    response = client(text, section, 'https://github.com/' + repo, repo)
    return dict(model=response[0][0] if response else None, status=client.reason,
                usage=client.last_usage, seconds=client.last_duration)


def compare(path, model=None, threshold=.75, snapshot=None, *,
            checkpoint=None, workers=1, progress=None):
    """Share the all-model arm's predictions with the low-confidence subset."""
    if not 0 <= threshold <= 1 or not 1 <= workers <= 8:
        raise ValueError('阈值应为 0 到 1，并发数应为 1 到 8。')
    rows = load_rows(path)
    start = perf_counter()
    source_hash = hashlib.sha256(path.read_bytes()).hexdigest()
    inputs, records, expected = [], [], []
    for rid, repo, section, text, gold in rows:
        rule = classify_link_with_confidence(text, text, section)
        item = (repo, section, text)
        inputs.append(item)
        expected.append(gold)
        records.append(dict(id=rid, input_sha256=hashlib.sha256(json.dumps(item).encode()).hexdigest(),
                            rule=rule['role'], routed=rule['confidence'] < threshold,
                            model=None, hybrid=None, status='not_run', usage={}, seconds=0))

    cached = 0
    duplicates = {}
    if model:
        signature = hashlib.sha256(json.dumps([source_hash, VERSION, model.base, model.model]).encode()).hexdigest()
        cache = {}
        if checkpoint and checkpoint.exists():
            previous = json.loads(checkpoint.read_bytes())
            if previous['signature'] != signature:
                raise ValueError('续跑文件对应不同的数据、服务或模型，请使用其他文件名。')
            cache = previous['successes']
        pending = []
        unique_inputs = {}
        for i, r in enumerate(records):
            result = cache.get(r['input_sha256'])
            if result and result.get('status') == 'ok' and result.get('model') in LABELS:
                cached += 1
                r.update(result)
            elif r['input_sha256'] in unique_inputs:
                duplicates[i] = unique_inputs[r['input_sha256']]
            else:
                unique_inputs[r['input_sha256']] = i
                pending.append(i)
        if model.limit < len(pending):
            raise ValueError(f'需要 {len(pending)} 次调用，超过设置的上限。未发起请求。')
        if progress:
            progress(f'需请求 {len(pending)} 次，已复用 {cached} 次。')
        # Validate the configuration on a real, scored example before parallel requests.
        first = True
        with ThreadPoolExecutor(max_workers=workers) as pool:
            while pending:
                size = 1 if first else workers
                batch, pending = pending[:size], pending[size:]
                fatal = False
                for i, result in zip(batch, pool.map(lambda j: predict(model, inputs[j]), batch)):
                    model.calls += 1
                    model.tokens.update(result['usage'])
                    records[i].update(result)
                    if result['status'] == 'ok':
                        model.success += 1
                        cache[records[i]['input_sha256']] = result
                    else:
                        fatal |= first or result['status'].startswith('http_4')
                        if progress:
                            progress(f"请求 {model.calls} 失败，状态 {result['status']}")
                if checkpoint:
                    save(checkpoint, dict(signature=signature, successes=cache))
                if progress and (first or model.calls % 20 < workers or not pending):
                    progress(f'本轮成功 {model.success}/{model.calls}，剩余 {len(pending)} 条。')
                if fatal or model.calls - model.success >= 5:
                    break
                first = False
        for i, original in duplicates.items():
            for key in ('model','usage','seconds','status'):
                records[i][key] = records[original][key]
            records[i]['shared_with'] = records[original]['id']
    for r in records:
        if model and r['status'] != 'not_run':
            r['hybrid'] = r['model'] if r['routed'] and r['model'] else r['rule']

    def scores(name):
        return evaluate_predictions(expected, [r[name] for r in records], labels=list(LABELS))

    total = len(records)
    success = sum(r['model'] is not None for r in records)
    complete = success == total
    attempted = [r for r in records if r['status'] != 'not_run']
    used = [r for r in attempted if r['routed']]
    def usage(subset):
        # Distinct samples with identical quoted input share one request, including across arms.
        subset = list({r['input_sha256']:r for r in subset}.values())
        tokens = Counter()
        for r in subset:
            tokens.update(r['usage'])
        return dict(requests=len(subset), tokens=dict(tokens),
                    request_seconds=round(sum(r['seconds'] for r in subset), 3))

    return dict(snapshot_id=snapshot, prompt_version=VERSION, threshold=threshold,
                source_sha256=source_hash, source=path.name, n=total,
                rule=scores('rule'),
                hybrid=scores('hybrid') if success and len(attempted)==total else None,
                model=scores('model') if complete else None,
                name=model.model if model else None, service=urlparse(model.base).hostname if model else None,
                calls=usage(attempted)['requests'], success=success, cached=cached, shared=len(duplicates),
                unique_inputs=len({r['input_sha256'] for r in records}),
                correct={a:sum(r[a]==g for r,g in zip(records,expected)) for a in ('rule','hybrid','model')
                         if all(r[a] is not None for r in records)},
                new_calls=model.calls if model else 0, new_tokens=dict(model.tokens) if model else {},
                routed=sum(r['routed'] for r in records),
                fallback=sum(not r['model'] for r in used),
                tokens=usage(attempted)['tokens'], elapsed_s=round(perf_counter() - start, 3),
                arms={'rule':usage([]), 'hybrid':usage(used), 'model':usage(attempted)},
                records=records)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('labels', type=Path, nargs='?', default=DATA/'gold_200.csv')
    parser.add_argument('--threshold', type=float, default=.75)
    parser.add_argument('--use-llm', action='store_true')
    parser.add_argument('--check', action='store_true', help='本地检查，不发送请求')
    parser.add_argument('--max-calls', type=int)
    parser.add_argument('--workers', type=int, choices=range(1,9), default=4)
    parser.add_argument('--output', type=Path, default=DATA/'comparison.json')
    parser.add_argument('--fresh', action='store_true', help='忽略已有成功缓存，重新计费')
    args = parser.parse_args()
    payload = json.loads((DATA/'course.snapshot.json').read_bytes())
    snapshot = payload['run']['id']
    if args.check:
        baseline = compare(args.labels, threshold=args.threshold)
        print(f"样本数 {baseline['n']}，低置信度样本 {baseline['routed']}，唯一输入 {baseline['unique_inputs']}。")
        model = CloudClassifier(args.max_calls)
        print(f'已配置 {urlparse(model.base).hostname}，请求上限 {model.limit}，未发送请求。')
        return
    with httpx.Client() as client:
        model = CloudClassifier(args.max_calls, client) if args.use_llm else None
        checkpoint = None
        if model:
            batch = [args.labels.read_bytes(), model.base.encode(), model.model.encode(), VERSION.encode()]
            tag = hashlib.sha256(b'\0'.join(batch)).hexdigest()[:24]
            checkpoint = DATA/'cache'/f'comparison-{tag}.json'
            if args.fresh and checkpoint.exists():
                save(checkpoint, json.loads(checkpoint.read_bytes()) | {'successes':{}})
        result = compare(args.labels, model, args.threshold, snapshot, checkpoint=checkpoint,
                         workers=args.workers, progress=lambda s: print(s, flush=True))
    partial = model and result['success'] < result['n']
    out = args.output
    if partial:
        out = out.with_suffix('.partial.json')
    elif not model and out.exists() and json.loads(out.read_bytes()).get('success',0):
        out = out.with_suffix('.rules.json')
    if not partial and out.exists() and result['new_calls']==0 and result['model']:
        previous = json.loads(out.read_bytes())
        if all(previous.get(k)==result[k] for k in ('prompt_version','source_sha256','name','service','threshold','rule','hybrid','model')):
            print('已有完整报告与缓存一致，保留原始实测的耗时和调用信息。')
            return
    save(out, result)
    for arm, label in [('rule','纯规则'), ('hybrid','规则与模型'), ('model','全模型')]:
        score = result[arm]
        if score:
            print(f"{label} n={score['n']}, accuracy={score['accuracy']:.2%}, Macro-F1={score['macro_f1']:.4f}")
    print(f"新增请求 {result['new_calls']}，缓存命中 {result['cached']}。输出 {out}")
    if partial:
        raise SystemExit('真实模型预测未全部成功。已保留进度，排查后可用同一命令续跑。')


if __name__ == '__main__':
    try:
        main()
    except ValueError as exc:
        raise SystemExit(str(exc)) from None
