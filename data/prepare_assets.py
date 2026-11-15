"""Fetch bounded public HF seed snapshots. GitHub metadata is imported separately.

This preparation helper only downloads metadata and README files, never weights.
The production collector lives in backend/aieco and can reuse the saved manifest.
"""
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
import hashlib
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data'
RAW = DATA / 'raw'
RAW.mkdir(exist_ok=True)
SEEDS = [
    ('model-bge-m3', 'model', 'BAAI/bge-m3'),
    ('model-bge-small-en-v1-5', 'model', 'BAAI/bge-small-en-v1.5'),
    ('model-bge-base-en-v1-5', 'model', 'BAAI/bge-base-en-v1.5'),
    ('model-bge-large-en-v1-5', 'model', 'BAAI/bge-large-en-v1.5'),
    ('model-bge-small-zh-v1-5', 'model', 'BAAI/bge-small-zh-v1.5'),
    ('model-bge-reranker-v2-m3', 'model', 'BAAI/bge-reranker-v2-m3'),
    ('model-qwen2-5-0-5b-instruct', 'model', 'Qwen/Qwen2.5-0.5B-Instruct'),
    ('model-qwen2-5-1-5b-instruct', 'model', 'Qwen/Qwen2.5-1.5B-Instruct'),
    ('model-whisper-tiny', 'model', 'openai/whisper-tiny'),
    ('model-whisper-small', 'model', 'openai/whisper-small'),
    ('dataset-mldr', 'dataset', 'Shitao/MLDR'),
    ('dataset-bge-m3-data', 'dataset', 'Shitao/bge-m3-data'),
    ('dataset-gsm8k', 'dataset', 'openai/gsm8k'),
    ('dataset-squad', 'dataset', 'rajpurkar/squad'),
    ('dataset-ai2-arc', 'dataset', 'allenai/ai2_arc'),
]


def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': 'AI-Ecosystem-Prototype/0.1 (academic metadata sample)'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=45) as response:
                return response.read()
        except urllib.error.HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 2:
                raise
            time.sleep(min(2 ** attempt + 1, 8))
        except (TimeoutError, urllib.error.URLError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def collect(seed):
    entity_id, kind, external_id = seed
    now = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
    endpoint = f'https://huggingface.co/api/{"models" if kind == "model" else "datasets"}/{external_id}'
    metadata_bytes = fetch(endpoint)
    metadata = json.loads(metadata_bytes)
    (RAW / f'{entity_id}.api.json').write_bytes(metadata_bytes)
    revision = metadata.get('sha') or 'main'
    prefix = '' if kind == 'model' else 'datasets/'
    source = f'https://huggingface.co/{prefix}{external_id}/blob/{revision}/README.md'
    raw_url = f'https://huggingface.co/{prefix}{external_id}/resolve/{revision}/README.md'
    text = fetch(raw_url).decode('utf-8')
    # Normalize line endings once; evidence line positions reference this saved text.
    text = text.replace('\r\n', '\n')
    raw_path = RAW / f'{entity_id}.README.md'
    raw_path.write_text(text, encoding='utf-8', newline='\n')
    card = metadata.get('cardData') or {}
    task = metadata.get('pipeline_tag')
    if not task:
        tasks = card.get('task_categories', [])
        task = tasks[0] if isinstance(tasks, list) and tasks else tasks if isinstance(tasks, str) else 'unspecified'
    entity = {
        'id': entity_id, 'kind': kind, 'external_id': external_id,
        'name': external_id.split('/')[-1], 'namespace': external_id.split('/')[0],
        'task': task, 'description': '',
        'url': f'https://huggingface.co/{prefix}{external_id}',
        'metadata': {
            'downloads': metadata.get('downloads'), 'likes': metadata.get('likes'),
            'license': card.get('license'), 'languages': card.get('language'),
            'last_modified': metadata.get('lastModified'),
            'tags': metadata.get('tags', []), 'stars': None, 'archived': None,
            'last_commit_at': None, 'metadata_status': 'success',
        },
    }
    snapshot = {
        'id': f'snapshot-{entity_id}', 'entity_id': entity_id, 'revision': revision,
        'collected_at': now, 'source_url': source,
        'raw_path': raw_path.relative_to(ROOT).as_posix(),
        'content_hash': hashlib.sha256(text.encode('utf-8')).hexdigest(), 'status': 'success',
    }
    candidates = sorted(set(re.findall(r'https?://(?:www\.)?github\.com/[^\s<>\]\)"\}]+', text)))
    return entity, snapshot, candidates


def main():
    entities, snapshots, failures, candidates = [], [], [], {}
    with ThreadPoolExecutor(max_workers=4) as pool:
        pending = {pool.submit(collect, seed): seed for seed in SEEDS}
        for future in as_completed(pending):
            seed = pending[future]
            try:
                entity, snapshot, links = future.result()
                entities.append(entity)
                snapshots.append(snapshot)
                candidates[entity['id']] = links
                print('OK', entity['external_id'], len(links), flush=True)
            except Exception as exc:
                failures.append({'entity_id': seed[0], 'source': seed[2], 'error': f'{type(exc).__name__}: {exc}'})
                print('FAILED', seed[2], str(exc), flush=True)
    now = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
    result = {'run': {'id': 'seed-20261114', 'collected_at': now, 'description': '开题原型真实小样本；非随机抽样；仅公开卡片与仓库元数据', 'failures': failures},
              'entities': sorted(entities, key=lambda e: e['id']), 'snapshots': sorted(snapshots, key=lambda e: e['id']),
              'relations': [], 'evidence': []}
    (DATA / 'hf.snapshot.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    (DATA / 'candidate-links.json').write_text(json.dumps(candidates, ensure_ascii=False, indent=2), encoding='utf-8')
    (DATA / 'seeds.json').write_text(json.dumps([{'id': i, 'kind': k, 'external_id': e} for i, k, e in SEEDS], ensure_ascii=False, indent=2), encoding='utf-8')


if __name__ == '__main__':
    main()
