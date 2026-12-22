"""Separate blind sampling and adjudication from prediction and publication."""
from __future__ import annotations

import argparse
import csv
import json
import random
from collections import defaultdict
from pathlib import Path

from .expand import DATA
from .harvest import save
from .service import ALL_ROLES


def sample(bundle, folder, size=200):
    baseline = json.loads((DATA/'full.reviewed.snapshot.json').read_bytes())
    old = {item['id'] for item in baseline['relations']}
    seen_publishers = {e['namespace'].casefold() for e in baseline['entities'] if e['kind']!='repository'}
    entities = {e['id']:e for e in bundle['entities']}
    proofs = defaultdict(list)
    for ev in bundle['evidence']:
        proofs[ev['relation_id']].append(ev)
    rng = random.Random(20261221)
    groups = defaultdict(list)
    for rel in bundle['relations']:
        if rel['id'] in old or rel['method']=='manual':
            continue
        src = entities[rel['source_id']]
        if src['namespace'].casefold() in seen_publishers:
            continue
        groups[(src['task'],rel['role'],rel['review_status'])].append(rel)
    for group in groups.values():
        rng.shuffle(group)
    samples = []
    while len(samples)<size and any(groups.values()):
        keys = list(groups)
        rng.shuffle(keys)
        for k in keys:
            if groups[k] and len(samples)<size:
                samples.append(groups[k].pop())
    rng.shuffle(samples)
    folder.mkdir(exist_ok=True, parents=True)
    fields = ['relation_id','source_name','target_name','target_kind','section','excerpt','source_url',
              'line_start','gold_role','notes']
    with (folder/'blind.csv').open('x',encoding='utf-8-sig',newline='') as f:
        writer = csv.DictWriter(f,fieldnames=fields)
        writer.writeheader()
        for r in samples:
            evidence = proofs[r['id']]
            first = evidence[0]
            target = entities[r['target_id']]
            writer.writerow(dict(relation_id=r['id'],source_name=entities[r['source_id']]['external_id'],
                                 target_name=target['external_id'],target_kind=target['kind'],
                                 section=first['section'],excerpt='\n'.join(e['excerpt'] for e in evidence),
                                 source_url=first['source_url'],line_start=first['line_start']))
    with (folder/'pending.csv').open('x',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['relation_id','source_name','target_name','excerpt','source_url','line_start','gold_role','notes'])
        for r in bundle['relations']:
            if r['review_status']=='pending':
                ev=proofs[r['id']][0]
                writer.writerow([r['id'],entities[r['source_id']]['external_id'],entities[r['target_id']]['external_id'],
                                 ev['excerpt'],ev['source_url'],ev['line_start'],'',''])
    return len(samples)


def adjudicate(bundle, decisions):
    """Apply human adjudications only to a new snapshot and keep the prior verdict."""
    lookup={r['id']:r for r in bundle['relations']}
    rejected=set()
    history = bundle['run'].setdefault('adjudications',[])
    seen=set()
    for row in decisions:
        role = row['gold_role'].strip()
        if not role:
            continue
        rid = row['relation_id']
        r = lookup[rid]
        if role not in ALL_ROLES|{'none'} or rid in seen or not row.get('notes','').strip():
            raise ValueError(f'Invalid, duplicate or undocumented review: {rid}')
        if role!='none' and (role=='uses_dataset') != (r['role']=='uses_dataset'):
            raise ValueError(f'Role does not match endpoint type: {rid}')
        seen.add(rid)
        history.append(dict(previous=dict(r),verdict=role,notes=row['notes']))
        if role=='none':
            rejected.add(rid)
        else:
            r.update(role=role,method='manual',review_status='reviewed',confidence=None)
    bundle['relations']=[r for r in lookup.values() if r['id'] not in rejected]
    keys = {(r['source_id'], r['target_id'], r['role'], r.get('dataset_usage')) for r in bundle['relations']}
    if len(keys) != len(bundle['relations']):
        raise ValueError('Conflicting review: a relation with that role already exists')
    bundle['evidence']=[e for e in bundle['evidence'] if e['relation_id'] not in rejected]
    bundle['run'].pop('quality',None)
    bundle['run']['id'] += '-adjudicated'
    return len(seen)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source',type=Path,default=DATA/'course.snapshot.json')
    parser.add_argument('--folder',type=Path,default=DATA/'review')
    parser.add_argument('--decisions',type=Path)
    args=parser.parse_args()
    payload=json.loads(args.source.read_bytes())
    if args.decisions:
        with args.decisions.open(encoding='utf-8-sig',newline='') as f:
            count=adjudicate(payload,csv.DictReader(f))
        if not count:
            parser.error('No completed decisions')
        out=args.folder/'adjudicated.json'
        if out.exists() or out.resolve()==args.source.resolve():
            parser.error('Select a new output folder to preserve previous decisions')
        save(out,payload)
        print(count, 'decisions applied to', out)
    else:
        print(sample(payload,args.folder), 'blind review rows')

