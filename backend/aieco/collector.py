"""Bounded metadata collector. Never download model weights or dataset rows."""
from __future__ import annotations

import hashlib
import json
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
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
    if len(parts) < 2 or parts[0].lower() in {'settings', 'topics', 'orgs', 'users', 'features', 'collections', 'sponsors', 'search', 'user-attachments'}:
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
        for match in re.finditer(r'(?:git\+)?https?://(?:www\.)?(?:github\.com|raw\.githubusercontent\.com)/[^\s<>\]\)"\'\}]+|git@github\.com:[^\s<>\]\)"\'\}]+', line):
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


def audit_readme_links(text: str) -> dict:
    """Inspect a README for extracted GitHub slugs plus non-standard/indirect code link patterns."""
    extracted = candidate_links(text)
    extracted_slugs = sorted({item['slug'] for item in extracted})
    slug_set = set(extracted_slugs)

    github_io_pages = sorted({
        m.group(0).rstrip('.,;)')
        for m in re.finditer(r'https?://([A-Za-z0-9_-]+)\.github\.io(?:/[^\s<>\]\)"\'\}]+)?', text, re.I)
    })
    markdown_badge_github = sorted({
        m.group(1).rstrip('.,;')
        for m in re.finditer(r'\[!\[[^\]]*\]\([^\)]+\)\]\((https?://(?:www\.)?github\.com/[^\s\)]+)\)', text, re.I)
    })
    other_git_hosts = sorted({
        m.group(0).rstrip('.,;')
        for m in re.finditer(r'https?://(?:www\.)?(?:gitlab\.com|gitee\.com|codeberg\.org|bitbucket\.org)/[^\s<>\]\)"\'\}]+', text, re.I)
    })
    relative_code_links = sorted({
        m.group(1)
        for m in re.finditer(r'\]\((\./[^\s\)]+\.(?:py|sh|ipynb|yaml|yml))\)', text, re.I)
    })
    html_anchor_missed = []
    for m in re.finditer(r'<a\s[^>]*href=["\']([^"\']*github\.com[^"\']*)["\']', text, re.I):
        raw_url = m.group(1)
        norm = normalize_github(raw_url)
        if norm and norm not in slug_set:
            html_anchor_missed.append(norm)
    html_anchor_missed = sorted(set(html_anchor_missed))

    return {
        'extracted_slugs': extracted_slugs,
        'extracted_count': len(extracted_slugs),
        'nonstandard': {
            'github_io_pages': github_io_pages[:10],
            'markdown_badge_github': markdown_badge_github[:10],
            'other_git_hosts': other_git_hosts[:10],
            'relative_code_links': relative_code_links[:10],
            'html_anchor_missed': html_anchor_missed[:10],
        },
    }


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


def classify_link_with_confidence(excerpt: str, context: str = '', section: str = '') -> dict:
    """Classify a GitHub link role via V2 excerpt-first rules and return confidence score, tier, rule_tag, and rationale."""
    ex = excerpt.casefold()
    sec = section.casefold()
    ctx = context.casefold()

    def result(role: str, confidence: float, rule_tag: str, rationale: str) -> dict:
        tier = 'high' if confidence >= 0.8 else ('medium' if confidence >= 0.7 else 'low')
        return {
            'role': role,
            'confidence': confidence,
            'tier': tier,
            'rule_tag': rule_tag,
            'rationale': rationale,
        }

    # 1. Non-dependency / template / legal / contact links
    if any(p in ex for p in ['more information needed', 'contributing.md#how-to-contribute', 'github issues:', 'badge/license']):
        return result('none', 0.95, 'noise_filter', '模板占位符、贡献指南或徽章噪音链接，排除关联。')
    if 'license' in sec and any(p in ex for p in ['derived from', 'licensed under', 'license']):
        return result('none', 0.95, 'noise_filter', '位于协议章节的派生或授权声明，不计入代码关系。')
    if sec.strip().endswith('contact') or '📧 contact' in sec:
        return result('none', 0.95, 'noise_filter', '位于联系方式章节，不计入代码依赖关系。')

    # 2. Explicit reference / comparison / acknowledgement / static results / upstream background
    if any(s in sec for s in ['acknowledg', 'related work', 'citation', 'references', 'dataset creation', 'model comparison', 'used in', 'release']):
        if 'training/evaluation code' not in ex and 'code for training' not in ex:
            return result('reference', 0.90, 'explicit_ref_section', f'位于参考/致谢/对比类章节（{section}），归为一般参考。')
    if any(p in ex for p in [
        'thanks to', 'we appreciate', 'achieves state-of-the-art', 'sota on', 'new sota',
        'adapted from', 'built with', 'derived from', 'first released in', 'inspired by',
        'previous ', 'contains a subset of', 'synthetic labels were generated',
        'we present [', 'runs on-device in', 'resources for more information',
        '/tree/main/results', 'benchmarks/benchmark.md', 'evaluated on',
    ]):
        return result('reference', 0.90, 'explicit_ref_phrase', '摘录语义为致谢、来源背景、静态对比结果或一般资料提及。')
    if re.search(r'original .+ was introduced', ex):
        return result('reference', 0.90, 'explicit_ref_phrase', '摘录描述原始工作出处，归为一般参考。')
    if any(ext in ex for ext in ['.png', '.jpg', '.jpeg', '.gif']) or ('img.shields.io/badge' in ex and 'github-code' not in ex):
        return result('reference', 0.85, 'media_badge_ref', '图片或徽章展示链接，归为一般参考。')
    if ex.strip().startswith('|') and not any(w in ex for w in ['sft', 'lora', 'trl', 'training script', 'fine-tuning']):
        return result('reference', 0.78, 'table_row_ref', 'Markdown 表格行中的对比/基准引用，归为一般参考。')

    # 3. Evaluation tools & benchmark frameworks
    if 'framework for benchmarking' in sec or 'benchmarking' in sec:
        return result('evaluation_tool', 0.92, 'explicit_eval_section', f'位于评测基准章节（{section}），判定为评估工具。')
    if any(p in ex for p in [
        'instruction_following_eval', '/evaluation/', 'lm-eval', 'mteb',
        'eval script', 'evaluation script', 'evaluate this model',
        'evaluation and downstream usage', 'load_metric(', 'evaluate-v',
    ]):
        return result('evaluation_tool', 0.92, 'explicit_eval_phrase', '摘录明确指向评测框架、基准或评估脚本。')
    if 'evaluation' in sec and any(p in ex for p in ['examples/', 'eval', 'script:', 'model repository']):
        return result('evaluation_tool', 0.85, 'eval_section_cue', f'位于评估章节（{section}）且包含评测脚本或示例线索。')

    # 4. Training / fine-tuning code & frameworks
    if any(p in ex for p in [
        'training script', 'training was conducted using', 'training/evaluation code',
        'code for training', 'fine-tuning [example]', 'finetuning process', 'to fine-tune',
        'for pre-training, see', 'for pretraining, see', 'supervised fine-tuning',
        'training framework', 'sft (', 'lora using', 'refusal directions removed with',
        'notebooks and scripts', '- library:', 'to train all',
    ]):
        return result('training_tool', 0.92, 'explicit_train_phrase', '摘录明确说明用于预训练、微调或训练流程。')
    if any(s in sec for s in ['training', 'fine-tuning', 'finetuning']) and any(
        w in ex for w in ['repository', 'repo', 'training', 'fine-tun', 'finetun', 'sft', 'trl', 'after install']
    ):
        return result('training_tool', 0.86, 'train_section_cue', f'位于训练/微调章节（{section}）且包含训练工具线索。')

    # 5. Official implementation / runtime / deployment / model code
    if any(p in ex for p in [
        '- **repository:**', '- **original:**', '- git repo:', 'official repository',
        'github-code', 'git clone', 'pip install', 'from_pretrained',
        'reference implementation', 'reference inference', 'sampling code',
        'source code', 'implementation', 'accelerated via', 'low-bit kernels',
        'code and data are available', 'vllm works', 'inference', 'runtime',
        'fully reproducible',
    ]):
        return result('implementation', 0.92, 'explicit_impl_phrase', '摘录明确为官方仓库、克隆安装、推理或实现源码入口。')
    if any(s in sec for s in [
        'usage', 'how to use', 'installation', 'quick start', 'getting started',
        'run ', 'resources', 'deployment', 'ecosystem support', 'model overview',
        'introduction', 'model description', 'model details', 'extracting embeddings',
    ]):
        if any(p in ex for p in ['github', 'https://github.com/']):
            return result('implementation', 0.62, 'broad_usage_section', f'位于宽泛使用/概览章节（{section}），属低置信实现候选。')

    # 6. Mild fallback
    if any(p in ex for p in ['for more details', 'this repository']) and 'github' in ex:
        return result('implementation', 0.55, 'mild_impl_fallback', '仅含弱引导语，低置信度暂归为实现。')
    if any(w in ctx for w in ['git clone', 'pip install']) and 'implementation' in guess_roles(ctx, sec):
        return result('implementation', 0.55, 'context_impl_fallback', '邻近上下文含安装/克隆片段，低置信度暂归为实现。')
    return result('reference', 0.45, 'default_ref_fallback', '未命中高置信语义线索，默认回退为一般参考。')


def classify_link_role(excerpt: str, context: str = '', section: str = '') -> str:
    """Classify the primary relationship role of a GitHub link using excerpt-first structural & linguistic cues."""
    return classify_link_with_confidence(excerpt, context, section)['role']


def classify_link_hybrid(
    excerpt: str,
    context: str = '',
    section: str = '',
    url: str = '',
    slug: str = '',
    use_llm: bool = False,
    confidence_threshold: float = 0.75,
    llm_fn=None,
) -> dict:
    """Route high-confidence rule hits directly and defer low-confidence boundary links to optional LLM."""
    rule_res = classify_link_with_confidence(excerpt, context, section)
    needs_llm = rule_res['confidence'] < confidence_threshold
    if use_llm and needs_llm:
        caller = llm_fn or classify_with_llm
        llm_res = caller(context or excerpt, section, url, slug)
        if llm_res:
            roles, rationale = llm_res
            return {
                'method': 'llm',
                'routed_to_llm': True,
                'llm_fallback': False,
                'roles': roles,
                'primary_role': roles[0],
                'confidence': 0.88,
                'tier': 'high',
                'rule_tag': 'llm_routed',
                'rule_role': rule_res['role'],
                'needs_llm': True,
                'rationale': rationale,
            }
        return {
            'method': 'rule',
            'routed_to_llm': True,
            'llm_fallback': True,
            'roles': [] if rule_res['role'] == 'none' else [rule_res['role']],
            'primary_role': rule_res['role'],
            'confidence': rule_res['confidence'],
            'tier': rule_res['tier'],
            'rule_tag': rule_res['rule_tag'],
            'rule_role': rule_res['role'],
            'needs_llm': True,
            'rationale': rule_res['rationale'],
        }

    return {
        'method': 'rule',
        'routed_to_llm': False,
        'llm_fallback': False,
        'roles': [] if rule_res['role'] == 'none' else [rule_res['role']],
        'primary_role': rule_res['role'],
        'confidence': rule_res['confidence'],
        'tier': rule_res['tier'],
        'rule_tag': rule_res['rule_tag'],
        'rule_role': rule_res['role'],
        'needs_llm': needs_llm,
        'rationale': rule_res['rationale'],
    }


_ROLE_PRIORITY = {
    'implementation': 4,
    'training_tool': 3,
    'evaluation_tool': 2,
    'reference': 1,
}


def aggregate_card_links(
    source_id: str,
    target_id: str,
    mentions: list[dict],
    use_llm: bool = False,
    confidence_threshold: float = 0.75,
    llm_fn=None,
) -> tuple[list[dict], list[dict]]:
    """Aggregate multi-section mentions for a (source, repo) pair into primary/secondary roles and multi-evidence."""
    by_role: dict[str, list[dict]] = {}
    for link in mentions:
        section = link.get('section', '')
        excerpt = link.get('excerpt', '')
        context = link.get('context', excerpt)
        res = classify_link_hybrid(
            excerpt,
            context,
            section,
            link.get('url', ''),
            link.get('slug', ''),
            use_llm=use_llm,
            confidence_threshold=confidence_threshold,
            llm_fn=llm_fn,
        )
        roles = list(res['roles'])
        # Capture explicit dual-role wording in a single mention (e.g. training/evaluation code)
        ex_low = excerpt.casefold()
        if 'training/evaluation code' in ex_low or 'training and evaluation' in ex_low:
            if 'evaluation_tool' not in roles:
                roles.append('evaluation_tool')
        for idx_r, role in enumerate(roles):
            if role not in VALID_REPO_ROLES:
                continue
            conf = res['confidence'] if idx_r == 0 else min(res['confidence'], 0.85)
            by_role.setdefault(role, []).append({
                'link': link,
                'method': res['method'],
                'confidence': conf,
                'rationale': res['rationale'],
            })

    if not by_role:
        return [], []

    role_stats: list[tuple[str, float, str, list[dict]]] = []
    for role, entries in by_role.items():
        distinct_sections = len({e['link'].get('section', '') for e in entries})
        distinct_lines = len({e['link'].get('line') for e in entries})
        boost_count = max(distinct_sections, distinct_lines) - 1
        max_conf = max(e['confidence'] for e in entries)
        agg_conf = min(0.99, round(max_conf + 0.04 * boost_count, 4))
        methods = {e['method'] for e in entries}
        method = 'llm' if 'llm' in methods else 'rule'
        dedup_entries = []
        seen_pos = set()
        for e in sorted(entries, key=lambda item: (-item['confidence'], item['link'].get('line', 0))):
            pos_key = (e['link'].get('line'), e['link'].get('section', ''))
            if pos_key in seen_pos:
                continue
            seen_pos.add(pos_key)
            dedup_entries.append(e)
        role_stats.append((role, agg_conf, method, dedup_entries))

    role_stats.sort(key=lambda item: (-item[1], -_ROLE_PRIORITY.get(item[0], 0), item[0]))

    relations: list[dict] = []
    evidences: list[dict] = []
    for rank_idx, (role, agg_conf, method, entries) in enumerate(role_stats):
        key_parts = (source_id, target_id, role)
        relation_id = 'candidate-' + hashlib.sha256('|'.join(key_parts).encode()).hexdigest()[:12]
        relations.append({
            'id': relation_id,
            'source_id': source_id,
            'target_id': target_id,
            'role': role,
            'method': method,
            'review_status': 'pending',
            'confidence': agg_conf,
            'is_primary': rank_idx == 0,
        })
        for ev_idx, entry in enumerate(entries, start=1):
            link = entry['link']
            section = link.get('section', '')
            ev_id = f'evidence-{relation_id}' if ev_idx == 1 else f'evidence-{relation_id}-{ev_idx}'
            evidences.append({
                'id': ev_id,
                'relation_id': relation_id,
                'snapshot_id': link['snapshot_id'],
                'source_url': link['source_url'],
                'section': section or '规则候选 / 需人工确认',
                'line_start': link['line'],
                'line_end': link['line'],
                'excerpt': link['excerpt'],
                'rationale': entry['rationale'],
            })
    return relations, evidences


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
        for attempt in range(2):
            try:
                if models_per_task > 0:
                    for item in api.list_models(filter=task, sort='downloads', limit=models_per_task):
                        add_seed('model', getattr(item, 'id', ''))
                if datasets_per_task > 0:
                    for item in api.list_datasets(filter=f'task_categories:{task}', sort='downloads', limit=datasets_per_task):
                        add_seed('dataset', getattr(item, 'id', ''))
                break
            except Exception:
                if attempt == 0:
                    time.sleep(1.0)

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


def _save_checkpoint(checkpoint_path: Path, state: dict):
    checkpoint_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = checkpoint_path.with_suffix('.tmp')
    tmp.write_text(json.dumps(state, ensure_ascii=False), encoding='utf-8')
    tmp.replace(checkpoint_path)


def _fetch_hf_seed(
    seed: dict,
    api: HfApi,
    folder: Path,
    run_id: str,
    now_iso: str,
    dataset_seed_by_ext: dict[str, str],
) -> dict:
    repo_type = 'model' if seed['kind'] == 'model' else 'dataset'
    token = os.getenv('HF_TOKEN') or False
    info = api.repo_info(seed['external_id'], repo_type=repo_type)
    cached = hf_hub_download(
        seed['external_id'],
        'README.md',
        repo_type=repo_type,
        revision=info.sha,
        cache_dir=str(ROOT / 'data/cache'),
        token=token,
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
    entity = {
        **seed,
        'name': seed['external_id'].split('/')[-1],
        'namespace': seed['external_id'].split('/')[0],
        'task': task or '',
        'description': '',
        'url': f"https://huggingface.co/{prefix}{seed['external_id']}",
        'metadata': {'downloads': getattr(info, 'downloads', None), 'likes': getattr(info, 'likes', None)},
    }
    snapshot = {
        'id': sid,
        'entity_id': seed['id'],
        'revision': info.sha,
        'collected_at': now_iso,
        'source_url': source_url,
        'raw_path': raw.relative_to(ROOT).as_posix(),
        'content_hash': hashlib.sha256(content).hexdigest(),
        'status': 'success',
    }
    seed_links = []
    for item in candidate_links(text):
        item.update(
            source_id=seed['id'],
            snapshot_id=sid,
            source_url=source_url,
            context='\n'.join(lines[max(0, item['line'] - 4):item['line'] + 2]),
        )
        seed_links.append(item)
    ds_items = []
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
                    ds_items.append({
                        'source_id': seed['id'],
                        'target_id': target_ds_id,
                        'snapshot_id': sid,
                        'source_url': source_url,
                        'line': line_no,
                        'excerpt': excerpt,
                    })
    return {
        'entity': entity,
        'snapshot': snapshot,
        'links': seed_links,
        'dataset_candidates': ds_items,
    }


def collect(
    seed_path: Path,
    output: Path,
    max_repositories: int = 200,
    use_llm: bool = False,
    resume: bool = False,
    workers: int = 6,
    llm_threshold: float = 0.75,
):
    seeds = json.loads(seed_path.read_text(encoding='utf-8'))
    now = datetime.now(timezone.utc)
    now_iso = now.isoformat()
    since_90d = (now - timedelta(days=90)).isoformat()
    checkpoint_path = ROOT / 'data/cache' / f'{output.stem}.checkpoint.json'

    if resume and checkpoint_path.is_file():
        state = json.loads(checkpoint_path.read_text(encoding='utf-8'))
        run_id = state['run_id']
        hf_entities: dict[str, dict] = state.get('hf_entities', {})
        hf_snapshots: dict[str, dict] = state.get('hf_snapshots', {})
        links_by_source: dict[str, list[dict]] = state.get('links_by_source', {})
        dataset_candidates_by_source: dict[str, list[dict]] = state.get('dataset_candidates_by_source', {})
        repo_entities: dict[str, dict] = state.get('repo_entities', {})
        repo_snapshots: dict[str, dict] = state.get('repo_snapshots', {})
        repo_ids_by_slug: dict[str, str] = state.get('repo_ids_by_slug', {})
        failures: list[dict] = [f for f in state.get('failures', []) if f.get('error') != 'github_rate_limit_or_forbidden']
    else:
        run_id = 'collection-' + now.strftime('%Y%m%dT%H%M%SZ')
        hf_entities = {}
        hf_snapshots = {}
        links_by_source = {}
        dataset_candidates_by_source = {}
        repo_entities = {}
        repo_snapshots = {}
        repo_ids_by_slug = {}
        failures = []

    def current_state() -> dict:
        return {
            'run_id': run_id,
            'hf_entities': hf_entities,
            'hf_snapshots': hf_snapshots,
            'links_by_source': links_by_source,
            'dataset_candidates_by_source': dataset_candidates_by_source,
            'repo_entities': repo_entities,
            'repo_snapshots': repo_snapshots,
            'repo_ids_by_slug': repo_ids_by_slug,
            'failures': failures,
        }

    folder = ROOT / 'data/raw' / run_id
    folder.mkdir(parents=True, exist_ok=True)
    api = HfApi(token=os.getenv('HF_TOKEN') or False)
    dataset_seed_by_ext = {s['external_id']: s['id'] for s in seeds if s['kind'] == 'dataset'}
    pending_seeds = [s for s in seeds if s['id'] not in hf_entities]
    if pending_seeds:
        failures = [f for f in failures if f.get('entity_id') not in {s['id'] for s in pending_seeds}]
        completed = 0
        with ThreadPoolExecutor(max_workers=max(1, workers)) as pool:
            future_map = {
                pool.submit(_fetch_hf_seed, seed, api, folder, run_id, now_iso, dataset_seed_by_ext): seed
                for seed in pending_seeds
            }
            for future in as_completed(future_map):
                seed = future_map[future]
                try:
                    data = future.result()
                    sid_key = seed['id']
                    hf_entities[sid_key] = data['entity']
                    hf_snapshots[sid_key] = data['snapshot']
                    links_by_source[sid_key] = data['links']
                    dataset_candidates_by_source[sid_key] = data['dataset_candidates']
                except Exception as error:
                    failures.append({'entity_id': seed['id'], 'error': type(error).__name__})
                completed += 1
                if completed % 25 == 0:
                    _save_checkpoint(checkpoint_path, current_state())
        _save_checkpoint(checkpoint_path, current_state())

    links = [item for items in links_by_source.values() for item in items]
    dataset_candidates = [item for items in dataset_candidates_by_source.values() for item in items]
    all_unique_slugs = sorted({l['slug'] for l in links})

    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'AI-Ecosystem-Prototype/0.2'}
    if os.getenv('GITHUB_TOKEN'):
        headers['Authorization'] = f"Bearer {os.environ['GITHUB_TOKEN']}"

    rate_limited = False
    fetched_repos = 0
    with httpx.Client(headers=headers, timeout=25, follow_redirects=True) as client:
        for slug in all_unique_slugs[:max_repositories]:
            if slug in repo_ids_by_slug:
                continue
            try:
                response = client.get(f'https://api.github.com/repos/{slug}')
                if response.status_code in (403, 429):
                    failures.append({'repository': slug, 'error': 'github_rate_limit_or_forbidden'})
                    rate_limited = True
                    _save_checkpoint(checkpoint_path, current_state())
                    break
                response.raise_for_status()
                metadata = response.json()
                rid = f"repository-{metadata['id']}"
                if rid not in repo_entities:
                    recent_resp = client.get(
                        f"https://api.github.com/repos/{metadata['full_name']}/commits",
                        params={'sha': metadata['default_branch'], 'since': since_90d, 'per_page': 100},
                    )
                    commits_90d = None
                    last_commit = None
                    revision = None
                    if recent_resp.is_success and isinstance(recent_resp.json(), list):
                        recent = recent_resp.json()
                        commits_90d = len(recent)
                        if recent:
                            last_commit = recent[0]['commit']['committer']['date']
                            revision = recent[0].get('sha')
                        else:
                            commit_response = client.get(
                                f"https://api.github.com/repos/{metadata['full_name']}/commits",
                                params={'sha': metadata['default_branch'], 'per_page': 1},
                            )
                            commits = commit_response.json() if commit_response.is_success else []
                            if isinstance(commits, list) and commits:
                                last_commit = commits[0]['commit']['committer']['date']
                                revision = commits[0].get('sha')

                    license_info = metadata.get('license') or {}
                    repo_entities[rid] = {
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
                    }
                    raw = folder / f'{rid}.metadata.json'
                    raw.write_text(json.dumps(metadata, ensure_ascii=False, indent=2), encoding='utf-8')
                    repo_snapshots[rid] = {
                        'id': f'{run_id}-{rid}',
                        'entity_id': rid,
                        'revision': revision,
                        'collected_at': now_iso,
                        'source_url': metadata['html_url'],
                        'raw_path': raw.relative_to(ROOT).as_posix(),
                        'content_hash': hashlib.sha256(raw.read_bytes()).hexdigest(),
                        'status': 'success',
                    }
                repo_ids_by_slug[slug] = rid
                fetched_repos += 1
                if fetched_repos % 10 == 0:
                    _save_checkpoint(checkpoint_path, current_state())
                if response.headers.get('X-RateLimit-Remaining') == '0':
                    failures.append({'repository': slug, 'error': 'github_rate_limit_or_forbidden'})
                    rate_limited = True
                    _save_checkpoint(checkpoint_path, current_state())
                    break
                time.sleep(0.15)
            except Exception as error:
                failures.append({'repository': slug, 'error': type(error).__name__})
    _save_checkpoint(checkpoint_path, current_state())

    result = {
        'run': {'id': run_id, 'collected_at': now_iso, 'description': '公开元数据增量采集候选；关系需复核后发布', 'failures': failures},
        'entities': list(hf_entities.values()) + list(repo_entities.values()),
        'snapshots': list(hf_snapshots.values()) + list(repo_snapshots.values()),
        'relations': [],
        'evidence': [],
    }

    seen = set()
    grouped_links: dict[tuple[str, str], list[dict]] = {}
    for link in links:
        target = repo_ids_by_slug.get(link['slug'])
        if not target or target not in repo_entities:
            continue
        grouped_links.setdefault((link['source_id'], target), []).append(link)

    for (source_id, target_id), mentions in grouped_links.items():
        rels, evs = aggregate_card_links(
            source_id,
            target_id,
            mentions,
            use_llm=use_llm,
            confidence_threshold=llm_threshold,
        )
        for rel in rels:
            key = (rel['source_id'], rel['target_id'], rel['role'])
            if key in seen:
                continue
            seen.add(key)
            result['relations'].append(rel)
        valid_ids = {r['id'] for r in rels}
        result['evidence'].extend(ev for ev in evs if ev['relation_id'] in valid_ids)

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
    return {
        'output': str(output),
        'entities': len(result['entities']),
        'hf_entities': len(hf_entities),
        'repositories': len(repo_entities),
        'unique_repo_slugs': len(all_unique_slugs),
        'candidates': len(result['relations']),
        'failures': len(failures),
        'rate_limited': rate_limited,
    }
