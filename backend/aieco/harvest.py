"""Incrementally sample public HF metadata and fetch pinned README files only."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone

import httpx

from .database import ROOT

BASE = 'https://huggingface.co'
TASKS = ('text-generation text-classification question-answering summarization translation '
         'sentence-similarity feature-extraction token-classification image-classification '
         'object-detection text-to-image image-to-text image-text-to-text automatic-speech-recognition '
         'text-to-speech audio-classification').split()
KEYS = ('id', 'sha', 'pipeline_tag', 'cardData', 'downloads', 'likes', 'library_name', 'lastModified')
ID = re.compile(r'[\w.-]+/[\w.-]+')
DATA_LINK = re.compile(r'https?://huggingface\.co/datasets/([\w.-]+/[\w.-]+)', re.I)
DATA_FIELD = re.compile(r'(?m)^datasets:[ \t]*(?:\n(?:[ \t]*-[ \t]*[^\n]+\n)+|[^\n]+)')


def now():
    return datetime.now(timezone.utc).isoformat()


def key(kind, name):
    return kind + '-' + hashlib.sha256(name.encode()).hexdigest()[:16]


def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + '.tmp')
    tmp.write_bytes(json.dumps(data, ensure_ascii=False, indent=2).encode())
    tmp.replace(path)


def get(client, url, **kwargs):
    for i in range(3):
        try:
            r = client.get(url, **kwargs)
            if r.status_code == 429:
                delay = r.headers.get('retry-after', '60')
                if i == 2 or not delay.isdecimal() or int(delay) > 120:
                    r.raise_for_status()
                time.sleep(int(delay) + 1)
                continue
            if r.status_code >= 500 and i < 2:
                time.sleep(2**i)
                continue
            r.raise_for_status()
            return r
        except httpx.TransportError:
            if i == 2:
                raise
            time.sleep(2**i)


def reason(exc):
    return str(exc.response.status_code) if isinstance(exc, httpx.HTTPStatusError) else type(exc).__name__


def dataset_names(text):
    names = {m.rstrip('.') for m in DATA_LINK.findall(text)}
    for field in DATA_FIELD.findall(text[:24000]):
        names.update(ID.findall(field))
    return {n for n in names if all(re.fullmatch(r'[\w-][\w.-]*', p) for p in n.split('/'))
            and not n.startswith(('huggingface.co/', 'datasets/', 'huggingface/', 'docs/'))}


def collect(folder, target, workers, metadata_only=False, related=False):
    baseline = json.loads((ROOT/'data/full.reviewed.snapshot.json').read_bytes())
    known = {(e['kind'], e['external_id'].lower()) for e in baseline['entities']}
    cache = ROOT/'data/cache'/folder.name
    manifest = folder/'manifest.json'
    entries = json.loads(manifest.read_bytes()) if manifest.exists() else {}
    errors = {}
    with httpx.Client(timeout=30, follow_redirects=True, headers={'User-Agent': 'ai-ecosystem-course/2.0'}) as client:
        def sample(pair):
            kind, task = pair
            page = cache/f'{kind}-{task}.json'
            if not page.exists():
                params = dict(filter=task if kind == 'model' else 'task_categories:'+task,
                              sort='downloads', limit=240 if kind == 'model' else 70,
                              full='true', cardData='true')
                try:
                    res = get(client, f'{BASE}/api/{kind}s', params=params)
                    save(page, [dict({k: row[k] for k in KEYS if k in row},
                                     sampled_at=now(), task_filter=task, source=str(res.request.url))
                                for row in res.json() if not row.get('private') and not row.get('gated')
                                and row.get('sha') and ID.fullmatch(row['id'])])
                except (httpx.HTTPError, ValueError) as e:
                    errors[f'{kind}:{task}'] = reason(e)
                    return []
            return json.loads(page.read_bytes())

        def remember(kind, row):
            name = row['id']
            if (kind, name.lower()) in known or not re.fullmatch('[0-9a-f]{40}', row.get('sha') or ''):
                return
            known.add((kind, name.lower()))
            uid = key(kind, name)
            entries.setdefault(uid, dict(row, kind=kind))

        def info(name):
            try:
                r = get(client, f'{BASE}/api/datasets/{name}')
                item = r.json()
                if not item.get('private') and not item.get('gated') and ID.fullmatch(item['id']):
                    return dict({k: item[k] for k in KEYS if k in item}, sampled_at=now(),
                                task_filter='', source=str(r.request.url))
            except (ValueError, httpx.HTTPError) as e:
                errors[name] = reason(e)

        with ThreadPoolExecutor(max_workers=workers) as pool:
            if not entries:
                pairs = [(kind, task) for task in TASKS for kind in ('model','dataset')]
                groups = list(pool.map(sample, pairs))
                print('Task pools:', [len(group) for group in groups], errors, flush=True)
                for group in groups:
                    group.sort(key=lambda row: not bool((row.get('cardData') or {}).get('datasets')))
                for i in range(max(map(len, groups), default=0)):
                    for (kind, _), group in zip(pairs, groups):
                        if i < len(group) and len(entries) < target:
                            remember(kind, group[i])
            if related:
                names = {'Shitao/bge-m3-data', 'Shitao/MLDR'}
                declared = Counter()
                for snap in baseline['snapshots']:
                    if snap['entity_id'].startswith('model-'):
                        names.update(dataset_names((ROOT/snap['raw_path']).read_text(encoding='utf-8')))
                original = names.copy()
                for uid, row in entries.items():
                    known.add((row['kind'], row['id'].lower()))
                    p = folder/(uid+'.md')
                    if row['kind']=='model' and p.exists():
                        doc = p.read_text(encoding='utf-8')
                        names.update(dataset_names(doc))
                        for field in DATA_FIELD.findall(doc[:24000]):
                            declared.update(ID.findall(field))
                names = sorted(n for n in names if ('dataset', n.lower()) not in known)
                names.sort(key=lambda n: (not n.startswith('Shitao/'), -declared[n], n not in original))
                for item in pool.map(info, names[:min(330, max(0, 3900-len(entries)))]):
                    if item:
                        remember('dataset', item)
            for row in entries.values():
                row.pop('cardData', None)
            save(manifest, entries)
            print('Sampled', len(entries), 'new HF resources', flush=True)
            if not metadata_only:
                def readme(pair):
                    uid, row = pair
                    path = folder/(uid+'.md')
                    if path.exists():
                        return
                    prefix = 'datasets/' if row['kind'] == 'dataset' else ''
                    url = f"{BASE}/{prefix}{row['id']}/raw/{row['sha']}/README.md"
                    try:
                        resp = get(client, url)
                        raw = resp.content
                        if not raw.strip() or len(raw) > 1_000_000 or b'\x00' in raw or raw.lstrip().lower().startswith(b'<!doctype html'):
                            raise ValueError('Invalid document')
                        raw.decode('utf-8')
                        tmp = path.with_suffix('.part')
                        tmp.write_bytes(raw)
                        tmp.replace(path)
                    except (httpx.HTTPError, ValueError) as e:
                        errors[uid] = reason(e)
                for i, _ in enumerate(pool.map(readme, entries.items()), 1):
                    if i % 200 == 0:
                        print('Processed', i, 'errors', len(errors), flush=True)
                        save(folder/'failures.json', errors)
    save(folder/'failures.json', errors)
    print('README files', len(list(folder.glob('*.md'))), 'errors', len(errors), flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--batch', default='expansion-20261221')
    parser.add_argument('--target', type=int, default=2600)
    parser.add_argument('--workers', type=int, choices=range(1,13), default=8)
    parser.add_argument('--metadata-only', action='store_true')
    parser.add_argument('--related', action='store_true')
    args = parser.parse_args()
    if not re.fullmatch('[a-zA-Z0-9_-]+', args.batch):
        parser.error('Invalid batch')
    collect(ROOT/'data/raw'/args.batch, args.target, args.workers, args.metadata_only, args.related)

