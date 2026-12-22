"""Build an offline course snapshot from archived cards without changing the baseline."""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
import hashlib
import json
import re
from pathlib import Path

from .collector import _line_sections, aggregate_card_links, normalize_github
from .database import ROOT
from .harvest import BASE, DATA_LINK, save

DATA = ROOT / 'data'
REPO = re.compile(r'https?://(?:www\.)?github\.com/[^\s<>\]\)"\'}]+', re.I)
TRAIN = re.compile(r'\b(?:train(?:ed|ing)? (?:on|using|with|data(?:set)?s?|set from)|fine[- ]?tun(?:ed|ing) (?:data|on|using|with)|pre[- ]?train(?:ed|ing) (?:data|on|using|with))\b|训练数据|微调数据', re.I)
EVAL = re.compile(r'\b(?:evaluat(?:ed|ion) (?:on|using|data(?:set)?s?|set)|tested on|benchmarked on|eval(?:uation)? datasets?)\b|评测数据|评估数据', re.I)
NOISE = re.compile(r'(?:not (?:trained|used)|never used|unrelated|not part of|without using|未使用|并未使用)', re.I)


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def data_mentions(lines, sections):
    """Recognize exact frontmatter entries and links. Never match a bare short name."""
    in_yaml = bool(lines and lines[0].strip() == '---')
    in_data = False
    for i, line in enumerate(lines):
        if in_yaml:
            if i and line.strip() in ('---', '...'):
                in_yaml = False
                continue
            if re.match(r'^[-\w]+:', line):
                in_data = line.startswith('datasets:')
            if in_data and (line.startswith('datasets:') or line.strip().startswith('-')):
                for name in re.findall(r'(?<![\w./])([\w.-]+/[\w.-]+)(?![\w./])', line.split('#')[0]):
                    if not name.startswith('huggingface.co/'):
                        yield name, 'unspecified', i, i, True, '模型卡的 datasets 字段明确列出此数据集，未推断用途。'
            continue
        for match in DATA_LINK.finditer(line):
            name = match[1].rstrip('.')
            tail = line[match.end():]
            if tail.startswith(('/resolve/', '/blob/', '/raw/', '/discussions/')) or '![' in line:
                continue
            end = i
            context = line
            for j in range(i+1, min(i+4, len(lines))):
                extra = lines[j]
                if not extra.strip() or DATA_LINK.search(extra) or sections[i] != sections[j]:
                    break
                if name.split('/')[-1].lower() in extra.lower() and (TRAIN.search(extra) or EVAL.search(extra)):
                    context += '\n' + extra
                    end = j
                    break
            training = bool(TRAIN.search(context) or re.search(r'(^|> )training (?:data|datasets?)$', sections[i], re.I))
            evaluation = bool(EVAL.search(context) or re.search(r'(^|> )evaluation (?:data|datasets?)$', sections[i], re.I))
            strong = training != evaluation and not NOISE.search(context) and len(DATA_LINK.findall(line)) == 1
            usage = ('train' if training else 'eval') if strong else 'unspecified'
            note = {'train':'原文说明用于训练或微调。', 'eval':'原文说明用于评测。',
                    'unspecified':'发现数据集链接，用途需复核。'}[usage]
            yield name, usage, i, end, strong, note


def add_datasets(bundle, docs, targets):
    old = {(r['source_id'],r['target_id']): r for r in bundle['relations'] if r['role']=='uses_dataset'}
    missing = Counter()
    for uid, (snap, lines, sections) in docs.items():
        if not uid.startswith('model-'):
            continue
        matches = defaultdict(list)
        for name, usage, i, j, strong, note in data_mentions(lines, sections):
            target = targets.get(name.casefold())
            if not target:
                missing[name] += 1
                continue
            matches[target].append((usage, i, j, strong, note))
        for target, entries in sorted(matches.items()):
            if (uid,target) in old:
                continue
            specific = {u for u, _, _, valid, _ in entries if valid and u != 'unspecified'}
            for usage in sorted(specific or {'unspecified'}):
                chosen = [x for x in entries if x[0] == usage]
                reviewed = any(x[3] for x in chosen)
                if reviewed:
                    chosen = [x for x in chosen if x[3]]
                rid = 'ds-' + digest(f'{uid}:{target}:{usage}'.encode())[:18]
                bundle['relations'].append(dict(id=rid,source_id=uid,target_id=target,role='uses_dataset',
                    method='rule',review_status='reviewed' if reviewed else 'pending',dataset_usage=usage))
                for n, (_, i, j, _, note) in enumerate(dict.fromkeys(chosen)):
                    bundle['evidence'].append(dict(id=f'ev-{rid}-{n}', relation_id=rid, snapshot_id=snap['id'],
                        source_url=snap['source_url'], section=sections[i] or '模型卡 · datasets',
                        line_start=i+1,line_end=j+1,excerpt='\n'.join(lines[i:j+1]), rationale=note))
    return missing


def add_repositories(bundle, docs, targets, new_ids):
    missing = Counter()
    for uid, (snap, lines, sections) in docs.items():
        if uid not in new_ids:
            continue  # keep all baseline adjudications, including rejected pairs
        grouped = defaultdict(list)
        for i, line in enumerate(lines):
            if len(line) > 6000:
                continue
            for match in REPO.finditer(line):
                url = match[0].rstrip('.,;')
                slug = normalize_github(url)
                if not slug:
                    continue
                target = targets.get(slug.casefold())
                if not target:
                    missing[slug.casefold()] += 1
                    continue
                grouped[target].append(dict(line=i+1,url=url,slug=slug,excerpt=line,section=sections[i],
                    snapshot_id=snap['id'],source_url=snap['source_url'],context='\n'.join(lines[max(0,i-2):i+3])))
        for target, mentions in sorted(grouped.items()):
            rels, evidence = aggregate_card_links(uid, target, mentions)
            for rel in rels:
                strong = any(len(REPO.findall(e['excerpt'])) == 1 and not NOISE.search(e['excerpt'])
                             for e in evidence if e['relation_id']==rel['id'])
                if strong and rel['confidence'] >= .85 and len(rels)==1:
                    rel['review_status'] = 'reviewed'
            bundle['relations'].extend(rels)
            bundle['evidence'].extend(evidence)
    return missing


def build(folder, output):
    bundle = json.loads((DATA/'full.reviewed.snapshot.json').read_bytes())
    base = bundle['run']
    old_datasets = {e['id'] for e in bundle['entities'] if e['kind']=='dataset'}
    new_ids = set()
    original = {(e['kind'], e['external_id'].casefold()) for e in bundle['entities']}
    for e in bundle['entities']:
        if e['kind']=='repository':
            e['metadata']['observed_at'] = base['collected_at']
            if e['metadata'].get('commits_90d') == 100:
                e['metadata']['commits_90d_lower_bound'] = True
    rows = json.loads((folder/'manifest.json').read_bytes())
    for uid, row in rows.items():
        path = folder/(uid+'.md')
        kind, name, revision = row['kind'], row['id'], row['sha']
        identity = (kind, name.casefold())
        if not path.exists() or identity in original:
            continue
        original.add(identity)
        new_ids.add(uid)
        url = BASE + ('/datasets/' if kind=='dataset' else '/') + name
        task = row.get('pipeline_tag') or row.get('task_filter') or ''
        bundle['entities'].append(dict(id=uid,kind=kind,external_id=name,name=name.split('/')[-1],
            namespace=name.split('/')[0],task=task,description='',url=url,
            metadata={k:row.get(k) for k in ('downloads','likes','library_name','lastModified')}))
        bundle['snapshots'].append(dict(id=folder.name+'-'+uid,entity_id=uid,revision=revision,
            collected_at=row['sampled_at'],source_url=f'{url}/blob/{revision}/README.md',
            raw_path=path.relative_to(ROOT).as_posix(),content_hash=digest(path.read_bytes()),status='success'))
    docs = {}
    for snap in bundle['snapshots']:
        uid = snap['entity_id']
        if uid.startswith('repository-'):
            continue
        lines = (ROOT/snap['raw_path']).read_text(encoding='utf-8').splitlines()
        docs[uid] = snap, lines, _line_sections(lines)
    targets = defaultdict(dict)
    for e in bundle['entities']:
        targets[e['kind']][e['external_id'].casefold()] = e['id']
    missing = {'datasets': add_datasets(bundle, docs, targets['dataset']),
               'repositories': add_repositories(bundle, docs, targets['repository'], new_ids)}
    save(folder/'unresolved.json', {k:dict(v.most_common()) for k,v in missing.items()})
    approved = [r for r in bundle['relations'] if r['review_status']=='reviewed']
    connected = {r[k] for r in approved for k in ('source_id','target_id')}
    report = dict(entities=len(bundle['entities']), added=len(new_ids), skipped=len(rows)-len(new_ids),
                  by_kind=dict(Counter(e['kind'] for e in bundle['entities'])),
                  approved=len(approved),pending=len(bundle['relations'])-len(approved),
                  roles=dict(Counter(r['role'] for r in approved)),evidence=len(bundle['evidence']),
                  usage=dict(Counter(r.get('dataset_usage') for r in approved if r['role']=='uses_dataset')),
                  by_method=dict(Counter(r['method'] for r in approved)),
                  isolated_original=len(old_datasets-connected),
                  isolated_datasets=len(set(targets['dataset'].values())-connected),
                  unresolved={k:len(v) for k,v in missing.items()})
    bundle['run'] = dict(id=folder.name, collected_at=max(s['collected_at'] for s in bundle['snapshots']),
        description='课程版 · 已归档 GitHub 仓库与 Hugging Face 多任务公开卡片',
        repository_as_of=base['collected_at'], baseline=base['id'], quality=report)
    save(output, bundle)
    return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--folder', type=Path, default=DATA/'raw/expansion-20261221')
    parser.add_argument('--output', type=Path, default=DATA/'course.snapshot.json')
    args = parser.parse_args()
    print(json.dumps(build(args.folder,args.output),ensure_ascii=False,indent=2))

