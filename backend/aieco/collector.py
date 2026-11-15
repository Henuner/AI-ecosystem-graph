"""Bounded metadata collector. Never download model weights or dataset rows."""
from __future__ import annotations

import hashlib
import json
import os
import re
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse
import httpx
from huggingface_hub import HfApi, hf_hub_download
from markdown_it import MarkdownIt
from .database import ROOT


def normalize_github(url: str) -> str | None:
    value = url.strip().strip('`<>').removeprefix('git+')
    if value.startswith('git@github.com:'):
        value = 'https://github.com/' + value.split(':', 1)[1]
    parsed = urlparse(value)
    if parsed.hostname not in {'github.com', 'www.github.com', 'raw.githubusercontent.com'}:
        return None
    parts = [p for p in parsed.path.split('/') if p]
    if len(parts) < 2 or parts[0].lower() in {'settings', 'topics', 'orgs', 'users', 'features', 'collections', 'sponsors', 'search'}:
        return None
    owner, repo = parts[0], parts[1].removesuffix('.git')
    if not re.fullmatch(r'[A-Za-z0-9_.-]+', owner) or not re.fullmatch(r'[A-Za-z0-9_.-]+', repo):
        return None
    return f'{owner}/{repo}'


def candidate_links(text: str):
    lines = text.splitlines()
    locations = set()
    for token in MarkdownIt().parse(text):
        if token.type != 'inline' or not token.map:
            continue
        for child in token.children or []:
            if child.type == 'link_open' and child.attrGet('href'):
                url = child.attrGet('href')
                slug = normalize_github(url)
                if slug:
                    index = next((i for i in range(*token.map) if url in lines[i]), token.map[0])
                    locations.add((index, url, slug))
    for index, line in enumerate(lines):
        for match in re.finditer(r'(?:git\+)?https?://(?:www\.)?(?:github\.com|raw\.githubusercontent\.com)/[^\s<>\]\)"\}]+|git@github\.com:[^\s<>\]\)"\}]+', line):
            url = match.group().rstrip('.,;')
            slug = normalize_github(url)
            if slug:
                locations.add((index, url, slug))
    return [{'line': i + 1, 'url': url, 'slug': slug, 'excerpt': lines[i]} for i, url, slug in sorted(locations)]


def guess_role(context: str):
    context = context.casefold()
    if any(word in context for word in ['evaluation', 'evaluate', 'benchmark', '评估', '评测']):
        return 'evaluation_tool'
    if any(word in context for word in ['fine-tun', 'finetun', 'training code', '训练', '微调']):
        return 'training_tool'
    if any(word in context for word in ['git clone', 'implementation', 'official code', '[code]', 'inference', '实现', '推理']):
        return 'implementation'
    if any(word in context for word in ['related work', 'reference', 'acknowledg', '参考', '致谢']):
        return 'reference'
    return None


def collect(seed_path: Path, output: Path, max_repositories: int = 25):
    seeds = json.loads(seed_path.read_text(encoding='utf-8'))
    now = datetime.now(timezone.utc)
    run_id = 'collection-' + now.strftime('%Y%m%dT%H%M%SZ')
    folder = ROOT / 'data/raw' / run_id
    folder.mkdir(parents=True, exist_ok=True)
    api = HfApi(token=os.getenv('HF_TOKEN') or False)
    result = {'run': {'id': run_id, 'collected_at': now.isoformat(), 'description': '公开元数据增量采集候选；关系需复核后发布', 'failures': []},
              'entities': [], 'snapshots': [], 'relations': [], 'evidence': []}
    links = []
    for seed in seeds:
        try:
            repo_type = 'model' if seed['kind'] == 'model' else 'dataset'
            info = api.repo_info(seed['external_id'], repo_type=repo_type)
            cached = hf_hub_download(seed['external_id'], 'README.md', repo_type=repo_type, revision=info.sha,
                                    cache_dir=str(ROOT / 'data/cache'), token=os.getenv('HF_TOKEN') or False)
            content = Path(cached).read_bytes()
            raw = folder / f"{seed['id']}.README.md"
            raw.write_bytes(content)
            text = content.decode('utf-8')
            card = getattr(info, 'card_data', None)
            card = card.to_dict() if hasattr(card, 'to_dict') else card or {}
            task = getattr(info, 'pipeline_tag', None) or (card.get('task_categories') or [''])[0]
            sid = f"{run_id}-{seed['id']}"
            prefix = 'datasets/' if repo_type == 'dataset' else ''
            source_url = f"https://huggingface.co/{prefix}{seed['external_id']}/blob/{info.sha}/README.md"
            result['entities'].append({**seed, 'name': seed['external_id'].split('/')[-1], 'namespace': seed['external_id'].split('/')[0],
                                       'task': task, 'description': '', 'url': f"https://huggingface.co/{prefix}{seed['external_id']}",
                                       'metadata': {'downloads': getattr(info, 'downloads', None), 'likes': getattr(info, 'likes', None)}})
            result['snapshots'].append({'id': sid, 'entity_id': seed['id'], 'revision': info.sha, 'collected_at': now.isoformat(),
                                        'source_url': source_url, 'raw_path': raw.relative_to(ROOT).as_posix(),
                                        'content_hash': hashlib.sha256(content).hexdigest(), 'status': 'success'})
            for item in candidate_links(text):
                item.update(source_id=seed['id'], snapshot_id=sid, source_url=source_url,
                            context='\n'.join(text.splitlines()[max(0, item['line']-4):item['line']+2]))
                links.append(item)
        except Exception as error:
            result['run']['failures'].append({'entity_id': seed['id'], 'error': type(error).__name__})
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'AI-Ecosystem-Prototype/0.1'}
    if os.getenv('GITHUB_TOKEN'):
        headers['Authorization'] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    repo_ids = {}
    with httpx.Client(headers=headers, timeout=25, follow_redirects=True) as client:
        for slug in sorted({l['slug'] for l in links})[:max_repositories]:
            try:
                response = client.get(f'https://api.github.com/repos/{slug}')
                if response.status_code in (403, 429):
                    result['run']['failures'].append({'repository': slug, 'error': 'github_rate_limit_or_forbidden'})
                    break
                response.raise_for_status()
                metadata = response.json()
                rid = f"repository-{metadata['id']}"
                repo_ids[slug] = rid
                if any(e['id'] == rid for e in result['entities']):
                    continue
                commit_response = client.get(f"https://api.github.com/repos/{metadata['full_name']}/commits", params={'sha': metadata['default_branch'], 'per_page': 1})
                commits = commit_response.json() if commit_response.is_success else []
                last_commit = commits[0]['commit']['committer']['date'] if isinstance(commits, list) and commits else None
                result['entities'].append({'id': rid, 'kind': 'repository', 'external_id': metadata['full_name'], 'name': metadata['name'],
                                           'namespace': metadata['owner']['login'], 'task': '', 'description': metadata.get('description') or '',
                                           'url': metadata['html_url'], 'metadata': {'stars': metadata.get('stargazers_count'), 'archived': metadata.get('archived'),
                                                                                 'last_commit_at': last_commit, 'language': metadata.get('language')}})
                raw = folder / f'{rid}.metadata.json'
                raw.write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding='utf-8')
                result['snapshots'].append({'id': f'{run_id}-{rid}', 'entity_id': rid, 'revision': commits[0].get('sha') if isinstance(commits, list) and commits else None,
                                            'collected_at': now.isoformat(), 'source_url': metadata['html_url'], 'raw_path': raw.relative_to(ROOT).as_posix(),
                                            'content_hash': hashlib.sha256(raw.read_bytes()).hexdigest(), 'status': 'success'})
                time.sleep(.2)
            except Exception as error:
                result['run']['failures'].append({'repository': slug, 'error': type(error).__name__})
    seen = set()
    for link in links:
        target = repo_ids.get(link['slug'])
        role = guess_role(link['context'])
        if not target or not role:
            continue
        key = (link['source_id'], target, role)
        if key in seen:
            continue
        seen.add(key)
        relation_id = 'candidate-' + hashlib.sha256('|'.join(key).encode()).hexdigest()[:12]
        result['relations'].append({'id': relation_id, 'source_id': key[0], 'target_id': key[1], 'role': role, 'method': 'rule', 'review_status': 'pending'})
        result['evidence'].append({'id': f'evidence-{relation_id}', 'relation_id': relation_id, 'snapshot_id': link['snapshot_id'],
                                   'source_url': link['source_url'], 'section': '规则候选 / 需人工确认', 'line_start': link['line'], 'line_end': link['line'],
                                   'excerpt': link['excerpt'], 'rationale': '邻近上下文命中规则；尚未人工确认，不计入有效支撑规模。'})
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    (output.parent / f'{run_id}.links.json').write_text(json.dumps(links, ensure_ascii=False, indent=2), encoding='utf-8')
    return {'output': str(output), 'entities': len(result['entities']), 'candidates': len(result['relations']), 'failures': len(result['run']['failures'])}
