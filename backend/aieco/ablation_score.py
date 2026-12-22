"""Offline scoring and human review overlay. Never send a model request here."""
from __future__ import annotations

import csv
import json
from collections import Counter, defaultdict
from math import comb
from random import Random

from .ablation import (AI_SHA, ARMS, DIR, LABELS, LABEL_SHA, PRIMARY, TITLES,
                       ai_labels, build_inputs, decisions, digest, frozen, plan, save)
from .evaluation import evaluate_predictions


def overlay(labels, review):
    by_id = {r['relation_id']: r for r in labels}
    edits = {}
    if review:
        data = json.loads(review.read_bytes())
        # Legacy exports omitted source. AI review files must never enter the human overlay.
        if (not isinstance(data,dict) or data.get('source','human')!='human'
                or data.get('initial_sha256')!=LABEL_SHA or not isinstance(data.get('decisions'),list)):
            raise ValueError('复核文件版本不匹配')
        for record in data['decisions']:
            if not isinstance(record,dict) or not isinstance(record.get('relation_id'),str):
                raise ValueError('复核记录格式错误')
            rid = record['relation_id']
            if rid not in by_id or rid in edits or record.get('role') not in LABELS:
                raise ValueError('复核文件含未知样本、重复 ID 或无效标签')
            edits[rid] = record['role']
        if not edits:
            raise ValueError('没有人工复核记录')
    return {rid:edits.get(rid, a['initial_role']) for rid,a in by_id.items()}, edits


def paired(truth,base,pred,sources):
    # Two-sided exact McNemar on discordant pairs (descriptive for provisional labels).
    changes = [int(t==p)-int(t==b) for t,b,p in zip(truth,base,pred)]
    plus, minus = changes.count(1),changes.count(-1)
    n = plus + minus
    p = min(1., 2*sum(comb(n,i) for i in range(min(plus,minus)+1))/2**n)
    # Resample resource cards together so multiple links on one card stay together.
    groups = defaultdict(list)
    for name,d in zip(sources,changes):
        groups[name].append(d)
    units = [(sum(arr),len(arr)) for arr in groups.values()]
    rand = Random(20261222)
    samples = []
    for _ in range(5000):
        pairs = rand.choices(units,k=len(units))
        a,b = zip(*pairs)
        samples.append(sum(a)/sum(b))
    samples.sort()
    return dict(fixed=plus,broken=minus,delta=round((plus-minus)/len(truth),6),
                exact_p=round(p,9),cluster_ci=[round(samples[125],6),round(samples[4874],6)])


def evaluate(records):
    gold = [r['role'] for r in records]
    base = [r['predictions']['rule'] for r in records]
    sources = [r['resource'] for r in records]
    results = {}
    for k,title in TITLES.items():
        pred = [r['predictions'][k] for r in records]
        scores = evaluate_predictions(gold,pred,labels=list(LABELS))
        diff = paired(gold,base,pred,sources) if k!='rule' else {}
        results[k] = dict(title=title,**scores,correct=sum(a==b for a,b in zip(pred,gold)),**diff)
    return results


def sensitivity(records, ids):
    """Exact bounds on the paired lead if the specified labels can change freely."""
    result = {}
    for key in (PRIMARY,'P11'):
        margin = disagreements = 0
        for r in records:
            p = r['predictions']
            if r['id'] in ids:
                disagreements += p[key] != p['rule']
            else:
                margin += int(p[key] == r['role']) - int(p['rule'] == r['role'])
        result[key] = dict(fixed_margin=margin, disagreements=disagreements,
                           min_lead=margin-disagreements, max_lead=margin+disagreements)
    return result


def score(review=None, *, ai_review=False):
    if ai_review and review:
        raise ValueError('人工和 AI 复核须分别计分')
    rows,labels = frozen()
    snapshot,inputs = build_inputs(rows)
    protocol = DIR/'protocol.json'
    file = DIR/'predictions.json'
    raw = json.loads(file.read_bytes())
    groups = raw['groups']
    if (raw['protocol']!=digest(protocol.read_bytes()) or json.loads(protocol.read_bytes())!=plan(snapshot,inputs)
            or set(groups)!=set(ARMS)):
        raise ValueError('预测与冻结的实验组合或证据不匹配')
    roles, edits = overlay(labels,review)
    ai = ai_labels(snapshot,labels) if ai_review else {}
    if ai_review:
        roles = {rid:item['role'] for rid,item in ai.items()}
    for k,g in groups.items():
        if (set(g['votes'])!=set(roles) or not g['usage']['complete'] or g['usage']['requests']>140
            or any(v['label'] not in LABELS or type(v['direct']) is not bool for v in g['votes'].values())):
            raise ValueError('无效或不完整的组 '+k)
    records = []
    for r,l in zip(rows,labels):
        rid = r['relation_id']
        pred = decisions(r,{tag:g['votes'][rid] for tag,g in groups.items()})
        records.append(dict(id=rid,resource=r['source_name'],repo=r['target_name'],role=roles[rid],
                            queue=l['queue'],reviewed=rid in edits,initial=l['initial_role'],
                            predictions=pred,url=r['source_url'].split('#')[0]+'#L'+r['line_start']))
    arms = evaluate(records)
    checked = [r for r in records if r['reviewed']]
    required = [r for r in records if r['queue']!='other']
    summary = dict(snapshot_id=snapshot,initial_sha256=LABEL_SHA,protocol=raw['protocol'],
                   predictions_sha256=digest(file.read_bytes()),primary=PRIMARY,n=len(records),
                   reviewed=len(checked),changed=sum(r['initial']!=r['role'] for r in checked),
                   required=len(required),outstanding=sum(not r['reviewed'] for r in required),
                   status='all_reviewed' if len(checked)==len(records) else ('mixed' if checked else 'preliminary'),
                   counts=dict(Counter(roles.values())),queues=dict(Counter(r['queue'] for r in records)),
                   resources=len({r['resource'] for r in records}),publishers=len({r['resource'].split('/')[0].casefold() for r in records}),
                   arms=arms,usage={k:g['usage'] for k,g in groups.items()},
                   human_subset=evaluate(checked) if checked else {},records=records)
    out = DIR/('reviewed.json' if review else 'preliminary.json')
    if ai_review:
        out = DIR/'ai_reviewed.json'
        changed = {r['id'] for r in records if r['role'] != r['initial']}
        uncertain = {rid for rid,a in ai.items() if a['uncertain']}
        todo = changed | uncertain
        summary.update(status='ai_reviewed', ai_review_sha256=AI_SHA, ai_count=len(ai),
                       ai_changed=len(changed), ai_uncertain=len(uncertain), ai_flagged=len(todo),
                       sensitivity=sensitivity(records,todo))
        for r in records:
            item = ai[r['id']]
            r.update(ai_uncertain=item['uncertain'],ai_reason=item['reason'])
    if review:
        summary['review_sha256'] = digest(review.read_bytes())
    save(out,summary)
    with out.with_suffix('.csv').open('w',encoding='utf-8-sig',newline='') as f:
        w = csv.writer(f)
        extra = ['AI 辅助复核','与初标分歧','存疑','复核依据'] if ai_review else []
        w.writerow(['编号','样本 ID','资源','仓库','初标',*extra,'人工复核','评分标签',*TITLES.values(),'原文'])
        for i,r in enumerate(records,1):
            values = [r['role'],int(r['role']!=r['initial']),int(r['ai_uncertain']),r['ai_reason']] if ai_review else []
            w.writerow([i,r['id'],r['resource'],r['repo'],r['initial'],*values,edits.get(r['id'],''),r['role'],
                        *(r['predictions'][k] for k in TITLES),r['url']])
    print('已评分',out,'AI 辅助复核',len(ai),'人工复核',len(checked),'待抽检或裁决',summary['outstanding'])
    for k,s in arms.items():
        print(k,s['correct'],s['accuracy'],s['macro_f1'],s.get('fixed'),s.get('broken'),s.get('exact_p'))
    return summary
