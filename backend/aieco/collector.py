"""Bounded metadata collector. Never download model weights or dataset rows."""
from __future__ import annotations

import hashlib
import json
import os
import re
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlparse
import httpx
from huggingface_hub import HfApi, hf_hub_download
from markdown_it import MarkdownIt
from .database import ROOT

DEFAULT_SAMPLE_TASKS = [
    'text-generation',
    'feature-extraction',
    'text-classification',
    'question-answering',
    'automatic-speech-recognition',
    'image-classification',
    'text-to-image',
    'object-detection',
]

VALID_REPO_ROLES = ('implementation', 'training_tool', 'evaluation_tool', 'reference')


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


def _line_sections(lines: list[str]) -> list[str]:
    """Compute the active Markdown heading breadcrumb for each 0-based line index."""
    sections: list[str] = []
    stack: list[tuple[int, str]] = []
    in_fence = False
    fence_char = ''
    in_frontmatter = len(lines) > 0 and lines[0].strip() == '---'
    for idx, line in enumerate(lines):
        stripped = line.strip()
        if in_frontmatter:
            sections.append('')
            if idx > 0 and stripped in {'---', '...'}:
                in_frontmatter = False
            continue
        fence_match = re.match(r'^(`{3,}|~{3,})', stripped)
        if fence_match:
            marker = fence_match.group(1)[0]
            if not in_fence:
                in_fence = True
                fence_char = marker
            elif marker == fence_char:
                in_fence = False
                fence_char = ''
            sections.append(' > '.join(title for _, title in stack))
            continue
        if not in_fence:
            heading = re.match(r'^(#{1,6})\s+(.+?)\s*#*$', stripped)
            if heading:
                level = len(heading.group(1))
                title = heading.group(2).strip()
                while stack and stack[-1][0] >= level:
                    stack.pop()
                stack.append((level, title))
        sections.append(' > '.join(title for _, title in stack))
    return sections


def candidate_links(text: str):
    lines = text.splitlines()
    sections = _line_sections(lines)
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
    return [
        {
            'line': i + 1,
            'url': url,
            'slug': slug,
            'excerpt': lines[i],
            'section': sections[i] if i < len(sections) else '',
        }
        for i, url, slug in sorted(locations)
    ]


def guess_roles(context: str, section: str = '') -> list[str]:
    """Return all matching repository roles in deterministic order based on context and section heading."""
    combined = f'{section}\n{context}'.casefold()
    matched: list[str] = []
    if any(w in combined for w in ['git clone', 'implementation', 'official code', '[code]', 'inference', 'pip install', 'official repo', 'source code', '实现', '推理']) or any(
        w in section.casefold() for w in ['usage', 'installation', 'quick start', 'getting started']
    ):
        matched.append('implementation')
    if any(w in combined for w in ['fine-tun', 'finetun', 'training', 'pretrain', 'pre-train', '训练', '微调']):
        matched.append('training_tool')
    if any(w in combined for w in ['evaluation', 'evaluate', 'benchmark', 'leaderboard', '评估', '评测', '基准']) or re.search(r'\beval\b', combined):
        matched.append('evaluation_tool')
    if any(w in combined for w in ['related work', 'reference', 'acknowledg', 'inspired by', 'citation', '参考', '致谢', '扩展阅读']):
        matched.append('reference')
    return matched


def guess_role(context: str, section: str = '') -> str | None:
    roles = guess_roles(context, section)
    return roles[0] if roles else None


def classify_with_llm(context: str, section: str, url: str, slug: str) -> tuple[list[str], str] | None:
    """Optional OpenAI-compatible LLM classifier returning (roles, rationale), or None on fallback."""
    api_key = os.getenv('LLM_API_KEY')
    if not api_key:
        return None
    base_url = os.getenv('LLM_BASE_URL', 'https://api.openai.com/v1').rstrip('/')
    model = os.getenv('LLM_MODEL', 'gpt-4o-mini')
    prompt = (
        'You classify how an open-source Hugging Face model/dataset card references a GitHub repository.\n'
        f'Repository: {slug} ({url})\n'
        f'Section: {section or "(none)"}\n'
        f'Context:\n{context}\n\n'
        'Allowed roles: implementation, training_tool, evaluation_tool, reference.\n'
        'Return strict JSON: {"roles": ["..."], "rationale": "concise Chinese explanation"}.'
    )
    try:
        with httpx.Client(timeout=20) as client:
            resp = client.post(
                f'{base_url}/chat/completions',
                headers={'Authorization': f'Bearer {api_key}', 'Content-Type': 'application/json'},
                json={
                    'model': model,
                    'temperature': 0,
                    'response_format': {'type': 'json_object'},
                    'messages': [{'role': 'user', 'content': prompt}],
                },
            )
            resp.raise_for_status()
            raw_content = resp.json()['choices'][0]['message']['content']
            parsed = json.loads(raw_content)
            roles = [r for r in parsed.get('roles', []) if r in VALID_REPO_ROLES]
            roles = list(dict.fromkeys(roles))
            rationale = str(parsed.get('rationale') or '').strip()
            if roles:
                return roles, rationale or 'LLM 结合上下文分类；需人工核验。'
    except Exception:
        return None
    return None


def _slugify_seed_id(kind: str, external_id: str) -> str:
    slug = re.sub(r'[^a-z0-9]+', '-', external_id.split('/')[-1].casefold()).strip('-')
    if not slug:
        slug = hashlib.sha256(external_id.encode()).hexdigest()[:10]
    return f'{kind}-{slug}'


def sample_seeds(
    output: Path,
    models_per_task: int = 40,
    datasets_per_task: int = 20,
    tasks: list[str] | None = None,
) -> dict:
    """Stratified sampling of Hugging Face models and datasets across task categories."""
    api = HfApi(token=os.getenv('HF_TOKEN') or False)
    selected_tasks = tasks or DEFAULT_SAMPLE_TASKS
    seeds: list[dict[str, str]] = []
    seen_external: set[tuple[str, str]] = set()
    used_ids: set[str] = set()

    def add_seed(kind: str, external_id: str):
        key = (kind, external_id)
        if not external_id or key in seen_external:
            return
        seen_external.add(key)
        base_id = _slugify_seed_id(kind, external_id)
        seed_id = base_id
        if seed_id in used_ids:
            seed_id = f"{base_id}-{hashlib.sha256(external_id.encode()).hexdigest()[:6]}"
        used_ids.add(seed_id)
        seeds.append({'id': seed_id, 'kind': kind, 'external_id': external_id})

    for task in selected_tasks:
        if models_per_task > 0:
            for item in api.list_models(filter=task, sort='downloads', direction=-1, limit=models_per_task):
                add_seed('model', getattr(item, 'id', ''))
        if datasets_per_task > 0:
            for item in api.list_datasets(filter=f'task_categories:{task}', sort='downloads', direction=-1, limit=datasets_per_task):
                add_seed('dataset', getattr(item, 'id', ''))

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(seeds, ensure_ascii=False, indent=2), encoding='utf-8')
    return {
        'output': str(output),
        'total': len(seeds),
        'models': sum(1 for s in seeds if s['kind'] == 'model'),
        'datasets': sum(1 for s in seeds if s['kind'] == 'dataset'),
        'tasks': selected_tasks,
    }


def _find_dataset_line(lines: list[str], dataset_ext_id: str) -> tuple[int, str] | None:
    short_name = dataset_ext_id.split('/')[-1]
    for idx, line in enumerate(lines):
        if dataset_ext_id in line or short_name in line:
            return idx + 1, line
    return None


def collect(seed_path: Path, output: Path, max_repositories: int = 200, use_llm: bool = False):
    seeds = json.loads(seed_path.read_text(encoding='utf-8'))
    now = datetime.now(timezone.utc)
    since_90d = (now - timedelta(days=90)).isoformat()
    run_id = 'collection-' + now.strftime('%Y%m%dT%H%M%SZ')
    folder = ROOT / 'data/raw' / run_id
    folder.mkdir(parents=True, exist_ok=True)
    api = HfApi(token=os.getenv('HF_TOKEN') or False)
    result = {
        'run': {'id': run_id, 'collected_at': now.isoformat(), 'description': '公开元数据增量采集候选；关系需复核后发布', 'failures': []},
        'entities': [],
        'snapshots': [],
        'relations': [],
        'evidence': [],
    }
    links = []
    dataset_seed_by_ext = {s['external_id']: s['id'] for s in seeds if s['kind'] == 'dataset'}
    dataset_candidates: list[dict] = []

    for seed in seeds:
        try:
            repo_type = 'model' if seed['kind'] == 'model' else 'dataset'
            info = api.repo_info(seed['external_id'], repo_type=repo_type)
            cached = hf_hub_download(
                seed['external_id'],
                'README.md',
                repo_type=repo_type,
                revision=info.sha,
                cache_dir=str(ROOT / 'data/cache'),
                token=os.getenv('HF_TOKEN') or False,
            )
            content = Path(cached).read_bytes()
            raw = folder / f"{seed['id']}.README.md"
            raw.write_bytes(content)
            text = content.decode('utf-8', errors='replace')
            lines = text.splitlines()
            card = getattr(info, 'card_data', None)
            card = card.to_dict() if hasattr(card, 'to_dict') else card or {}
            task = getattr(info, 'pipeline_tag', None) or (card.get('task_categories') or [''])[0]
            sid = f"{run_id}-{seed['id']}"
            prefix = 'datasets/' if repo_type == 'dataset' else ''
            source_url = f"https://huggingface.co/{prefix}{seed['external_id']}/blob/{info.sha}/README.md"
            result['entities'].append({
                **seed,
                'name': seed['external_id'].split('/')[-1],
                'namespace': seed['external_id'].split('/')[0],
                'task': task or '',
                'description': '',
                'url': f"https://huggingface.co/{prefix}{seed['external_id']}",
                'metadata': {'downloads': getattr(info, 'downloads', None), 'likes': getattr(info, 'likes', None)},
            })
            result['snapshots'].append({
                'id': sid,
                'entity_id': seed['id'],
                'revision': info.sha,
                'collected_at': now.isoformat(),
                'source_url': source_url,
                'raw_path': raw.relative_to(ROOT).as_posix(),
                'content_hash': hashlib.sha256(content).hexdigest(),
                'status': 'success',
            })
            for item in candidate_links(text):
                item.update(
                    source_id=seed['id'],
                    snapshot_id=sid,
                    source_url=source_url,
                    context='\n'.join(lines[max(0, item['line'] - 4):item['line'] + 2]),
                )
                links.append(item)
            if seed['kind'] == 'model':
                card_datasets = card.get('datasets') or []
                if isinstance(card_datasets, str):
                    card_datasets = [card_datasets]
                for ds_ext in card_datasets:
                    target_ds_id = dataset_seed_by_ext.get(ds_ext)
                    if target_ds_id:
                        matched_line = _find_dataset_line(lines, ds_ext)
                        if matched_line:
                            line_no, excerpt = matched_line
                            dataset_candidates.append({
                                'source_id': seed['id'],
                                'target_id': target_ds_id,
                                'snapshot_id': sid,
                                'source_url': source_url,
                                'line': line_no,
                                'excerpt': excerpt,
                            })
        except Exception as error:
            result['run']['failures'].append({'entity_id': seed['id'], 'error': type(error).__name__})

    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'AI-Ecosystem-Prototype/0.2'}
    if os.getenv('GITHUB_TOKEN'):
        headers['Authorization'] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    repo_ids = {}
    with httpx.Client(headers=headers, timeout=25, follow_redirects=True) as client:
        for slug in sorted({l['slug'] for l in links})[:max_repositories]:
            try:
                response = client.get(f'https://api.github.com/repos/{slug}')
                remaining = response.headers.get('X-RateLimit-Remaining')
                if response.status_code in (403, 429) or remaining == '0':
                    result['run']['failures'].append({'repository': slug, 'error': 'github_rate_limit_or_forbidden'})
                    break
                response.raise_for_status()
                metadata = response.json()
                rid = f"repository-{metadata['id']}"
                repo_ids[slug] = rid
                if any(e['id'] == rid for e in result['entities']):
                    continue
                commit_response = client.get(
                    f"https://api.github.com/repos/{metadata['full_name']}/commits",
                    params={'sha': metadata['default_branch'], 'per_page': 1},
                )
                commits = commit_response.json() if commit_response.is_success else []
                last_commit = commits[0]['commit']['committer']['date'] if isinstance(commits, list) and commits else None

                commits_90d = None
                recent_resp = client.get(
                    f"https://api.github.com/repos/{metadata['full_name']}/commits",
                    params={'sha': metadata['default_branch'], 'since': since_90d, 'per_page': 100},
                )
                if recent_resp.is_success and isinstance(recent_resp.json(), list):
                    commits_90d = len(recent_resp.json())

                license_info = metadata.get('license') or {}
                result['entities'].append({
                    'id': rid,
                    'kind': 'repository',
                    'external_id': metadata['full_name'],
                    'name': metadata['name'],
                    'namespace': metadata['owner']['login'],
                    'task': '',
                    'description': metadata.get('description') or '',
                    'url': metadata['html_url'],
                    'metadata': {
                        'stars': metadata.get('stargazers_count'),
                        'archived': metadata.get('archived'),
                        'last_commit_at': last_commit,
                        'language': metadata.get('language'),
                        'forks_count': metadata.get('forks_count'),
                        'open_issues_count': metadata.get('open_issues_count'),
                        'license': license_info.get('spdx_id'),
                        'pushed_at': metadata.get('pushed_at'),
                        'commits_90d': commits_90d,
                    },
                })
                raw = folder / f'{rid}.metadata.json'
                raw.write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding='utf-8')
                result['snapshots'].append({
                    'id': f'{run_id}-{rid}',
                    'entity_id': rid,
                    'revision': commits[0].get('sha') if isinstance(commits, list) and commits else None,
                    'collected_at': now.isoformat(),
                    'source_url': metadata['html_url'],
                    'raw_path': raw.relative_to(ROOT).as_posix(),
                    'content_hash': hashlib.sha256(raw.read_bytes()).hexdigest(),
                    'status': 'success',
                })
                time.sleep(0.2)
            except Exception as error:
                result['run']['failures'].append({'repository': slug, 'error': type(error).__name__})

    seen = set()
    for link in links:
        target = repo_ids.get(link['slug'])
        if not target:
            continue
        section = link.get('section', '')
        method = 'rule'
        rationale = '邻近上下文与章节命中规则；尚未人工确认，不计入有效支撑规模。'
        roles: list[str] = []
        if use_llm:
            llm_res = classify_with_llm(link['context'], section, link['url'], link['slug'])
            if llm_res:
                roles, rationale = llm_res
                method = 'llm'
        if not roles:
            roles = guess_roles(link['context'], section)
        for role in roles:
            key = (link['source_id'], target, role)
            if key in seen:
                continue
            seen.add(key)
            relation_id = 'candidate-' + hashlib.sha256('|'.join(key).encode()).hexdigest()[:12]
            result['relations'].append({
                'id': relation_id,
                'source_id': key[0],
                'target_id': key[1],
                'role': role,
                'method': method,
                'review_status': 'pending',
            })
            result['evidence'].append({
                'id': f'evidence-{relation_id}',
                'relation_id': relation_id,
                'snapshot_id': link['snapshot_id'],
                'source_url': link['source_url'],
                'section': section or '规则候选 / 需人工确认',
                'line_start': link['line'],
                'line_end': link['line'],
                'excerpt': link['excerpt'],
                'rationale': rationale,
            })

    for item in dataset_candidates:
        key = (item['source_id'], item['target_id'], 'uses_dataset')
        if key in seen:
            continue
        seen.add(key)
        relation_id = 'candidate-' + hashlib.sha256('|'.join(key).encode()).hexdigest()[:12]
        result['relations'].append({
            'id': relation_id,
            'source_id': item['source_id'],
            'target_id': item['target_id'],
            'role': 'uses_dataset',
            'method': 'rule',
            'review_status': 'pending',
            'dataset_usage': 'unspecified',
        })
        result['evidence'].append({
            'id': f'evidence-{relation_id}',
            'relation_id': relation_id,
            'snapshot_id': item['snapshot_id'],
            'source_url': item['source_url'],
            'section': 'YAML Frontmatter (datasets)',
            'line_start': item['line'],
            'line_end': item['line'],
            'excerpt': item['excerpt'],
            'rationale': '模型卡 YAML 元数据声明了关联数据集；尚未人工确认。',
        })

    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    (output.parent / f'{run_id}.links.json').write_text(json.dumps(links, ensure_ascii=False, indent=2), encoding='utf-8')
    return {'output': str(output), 'entities': len(result['entities']), 'candidates': len(result['relations']), 'failures': len(result['run']['failures'])}
