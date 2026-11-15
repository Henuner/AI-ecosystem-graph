"""Build the audited prototype graph from actual source snapshots.

Curated relationships are explicit review decisions, not model-generated facts.
All excerpts and line ranges are validated against the saved original README.
"""
from datetime import datetime, timezone
from pathlib import Path
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data'
RAW = DATA / 'raw'


def main():
    result = json.loads((DATA / 'hf.snapshot.json').read_text(encoding='utf-8'))
    entities = {e['id']: e for e in result['entities']}
    snapshots = {s['entity_id']: s for s in result['snapshots']}
    lines = {i: (ROOT / s['raw_path']).read_text(encoding='utf-8').splitlines() for i, s in snapshots.items()}
    github = json.loads((RAW / 'github.connector.json').read_text(encoding='utf-8'))
    github.append(json.loads((RAW / 'qwen-canonical.connector.json').read_text(encoding='utf-8')))
    gh_by_slug = {r['metadata']['full_name']: r for r in github}
    ids = {
        'FlagOpen/FlagEmbedding': 'repository-flagembedding',
        'openai/whisper': 'repository-whisper',
        'QwenLM/Qwen3': 'repository-qwen3',
        'castorini/pyserini': 'repository-pyserini',
        'vespa-engine/pyvespa': 'repository-pyvespa',
        'milvus-io/pymilvus': 'repository-pymilvus',
        'Yannael/multilingual-embeddings': 'repository-multilingual-embeddings',
        'staoxiao/RetroMAE': 'repository-retromae',
        'openai/grade-school-math': 'repository-grade-school-math',
        'embeddings-benchmark/mteb': 'repository-mteb',
        'michaelfeil/infinity': 'repository-infinity',
        'texttron/tevatron': 'repository-tevatron',
    }
    for slug, entity_id in ids.items():
        row = gh_by_slug[slug]
        meta = row['metadata']
        commit = (row.get('commits') or [{}])[0]
        collected_at = row['collected_at']
        entities[entity_id] = {
            'id': entity_id, 'kind': 'repository', 'external_id': meta['full_name'],
            'name': meta['name'], 'namespace': meta['owner']['login'],
            'task': 'code', 'description': meta.get('description') or '', 'url': meta['html_url'],
            'metadata': {
                'github_id': meta['id'], 'stars': meta.get('stargazers_count'),
                'forks': meta.get('forks_count'), 'archived': meta.get('archived'),
                'language': meta.get('language'), 'topics': meta.get('topics', []),
                'default_branch': meta.get('default_branch'),
                'last_commit_at': commit.get('commit', {}).get('committer', {}).get('date'),
                'last_commit_sha': commit.get('sha'), 'pushed_at': meta.get('pushed_at'),
                'license': (meta.get('license') or {}).get('spdx_id'),
                'metadata_status': 'success', 'collected_at': collected_at,
                'aliases': ['QwenLM/Qwen2.5'] if slug == 'QwenLM/Qwen3' else [],
            },
        }
        raw_path = RAW / f'{entity_id}.api.json'
        raw_text = json.dumps(meta, ensure_ascii=False, indent=2)
        raw_path.write_text(raw_text, encoding='utf-8', newline='\n')
        (RAW / f'{entity_id}.commits.json').write_text(json.dumps(row.get('commits'), ensure_ascii=False, indent=2), encoding='utf-8')
        snapshot = {
            'id': f'snapshot-{entity_id}', 'entity_id': entity_id,
            'revision': commit.get('sha'), 'collected_at': collected_at,
            'source_url': f'https://api.github.com/repos/{meta["full_name"]}',
            'raw_path': raw_path.relative_to(ROOT).as_posix(),
            'content_hash': hashlib.sha256(raw_text.encode('utf-8')).hexdigest(), 'status': 'success',
        }
        snapshots[entity_id] = snapshot

    descriptions = {
        'model-bge-m3': 'BGE 多语言嵌入模型；卡片提供代码实现、微调示例、评估脚本及数据来源。',
        'model-bge-reranker-v2-m3': 'BGE 相关性重排序模型，提供 FlagEmbedding 推理与微调示例。',
        'model-qwen2-5-0-5b-instruct': 'Qwen2.5 系列指令模型；原官方项目地址已重定向，保留来源别名。',
        'model-qwen2-5-1-5b-instruct': 'Qwen2.5 系列指令模型，卡片提供官方项目和使用文档入口。',
        'model-whisper-tiny': 'Whisper 自动语音识别与语音翻译模型的 tiny 版本。',
        'model-whisper-small': 'Whisper 自动语音识别与语音翻译模型的 small 版本。',
        'dataset-mldr': '多语言长文档检索数据集，卡片提供 MTEB 与 FlagEmbedding 评估入口。',
        'dataset-bge-m3-data': 'BGE-M3 微调数据集合，卡片明确说明模型及组成数据来源。',
        'dataset-gsm8k': '小学数学文字题数据集，卡片指向官方数据与说明仓库。',
        'dataset-squad': 'SQuAD 问答数据集；当前卡片未明确提供可确认的实现仓库。',
        'dataset-ai2-arc': 'AI2 ARC 科学问答数据集；模板和贡献者链接不作为代码关联。',
    }
    for entity in entities.values():
        if entity['id'] in descriptions:
            entity['description'] = descriptions[entity['id']]
        elif entity['kind'] == 'model' and entity['id'].startswith('model-bge-'):
            entity['description'] = 'BGE v1.5 检索嵌入模型，提供推理、微调和评估工具说明。'

    # Task categories are derived from public model/dataset cards when API tags are absent.
    for entity_id in ['dataset-mldr', 'dataset-bge-m3-data']:
        if entities[entity_id]['task'] == 'unspecified':
            entities[entity_id]['task'] = 'text-retrieval'
            entities[entity_id]['metadata']['task_source'] = '人工核验数据集卡用途'

    relations, evidence = [], []

    def find_line(entity_id, needle):
        found = [i for i, line in enumerate(lines[entity_id]) if needle in line]
        if not found:
            raise ValueError(f'Missing evidence: {entity_id}: {needle}')
        return found[0] + 1

    def section_at(entity_id, line_no):
        headings = []
        fenced = False
        for line in lines[entity_id][:line_no]:
            if line.lstrip().startswith('```'):
                fenced = not fenced
            if fenced:
                continue
            match = re.match(r'^(#{1,6})\s+(.+)', line)
            if match:
                level = len(match[1])
                headings = [h for h in headings if h[0] < level]
                headings.append((level, match[2].strip()))
        return ' / '.join(h[1] for h in headings) or 'README'

    def add(source, target, role, needle, rationale, *, tail=0, head=0, pending=False, usage=None, extra=None):
        relation_id = f'relation-{len(relations)+1:03d}'
        relation = {'id': relation_id, 'source_id': source, 'target_id': target, 'role': role,
                    'method': 'rule' if pending else 'manual', 'review_status': 'pending' if pending else 'reviewed'}
        if usage:
            relation['dataset_usage'] = usage
        relations.append(relation)
        positions = [(needle, head, tail)] + (extra or [])
        for phrase, before, after in positions:
            n = find_line(source, phrase)
            start, end = max(1, n-before), min(len(lines[source]), n+after)
            excerpt = '\n'.join(lines[source][start-1:end])
            ev = {
                'id': f'evidence-{len(evidence)+1:03d}', 'relation_id': relation_id,
                'snapshot_id': snapshots[source]['id'], 'source_url': snapshots[source]['source_url'],
                'section': section_at(source, start), 'line_start': start, 'line_end': end,
                'excerpt': excerpt, 'rationale': rationale,
            }
            evidence.append(ev)
        return relation

    core = 'model-bge-m3'
    flag = 'repository-flagembedding'
    add(core, flag, 'implementation', '# BGE-M3 ([paper]',
        '模型卡标题明确将 FlagEmbedding/BGE_M3 标为 code，安装段也提供该仓库克隆命令。',
        extra=[('git clone https://github.com/FlagOpen/FlagEmbedding.git', 0, 2)])
    add(core, flag, 'training_tool', 'Release unified fine-tuning [example]',
        '官方模型卡明确提供统一微调示例；该角色表示为模型提供微调工具，不推断所有历史训练均由此完成。')
    add(core, flag, 'evaluation_tool', 'We provide the evaluation script for',
        'Evaluation 章节明确提供 MKQA、MLDR 评估脚本，链接均位于 FlagEmbedding。')
    add(core, 'dataset-mldr', 'uses_dataset', 'Please note that [MLDR]',
        '同段明确说明使用 MLDR 训练集增强长文档检索；依据正文明确用途标注 train。', tail=3, usage='train')
    add(core, 'dataset-bge-m3-data', 'uses_dataset', '| [bge-m3-data]',
        'Data 表格将 bge-m3-data 明确描述为 BGE-M3 使用的微调数据。', usage='train')
    add(core, 'repository-multilingual-embeddings', 'reference', 'For more details, please refer to the [article]',
        '该链接位于社区基准展示中，用于查阅第三方结果，不据此认定为模型实现或训练依赖。')
    add(core, 'repository-tevatron', 'reference', 'Thanks to the open-sourced libraries like',
        'Acknowledgement 仅致谢 Tevatron；没有明确任务角色，因此作为一般引用单列。')
    add(core, 'repository-pyserini', 'evaluation_tool', 'We utilized Pyserini to implement BM25',
        '模型卡明确说明以 Pyserini 实现 BM25 比较基线，并在致谢中给出其 GitHub 仓库。',
        extra=[('Thanks to the open-sourced libraries like', 0, 0)])
    add(core, 'repository-pyvespa', 'implementation', 'To use hybrid retrieval, you can refer to [Vespa]',
        '规则发现兼容检索示例，但尚未确认该工具与模型实现的确切边界，保留候选供后续复核。', tail=1, pending=True)
    add(core, 'repository-pymilvus', 'implementation', 'To use hybrid retrieval, you can refer to [Vespa]',
        '规则发现 Milvus 兼容检索示例，不能直接证明原模型实际依赖该仓库，标记待核验。', tail=1, pending=True)

    for source in ['model-bge-small-en-v1-5', 'model-bge-base-en-v1-5', 'model-bge-large-en-v1-5', 'model-bge-small-zh-v1-5']:
        external_id = entities[source]['external_id']
        own_row = next(line for line in lines[source] if external_id in line and 'Fine-tune' in line and 'https://github.com/' in line)
        add(source, flag, 'implementation', own_row,
            '该模型在官方 Model List 中有推理入口，Usage 章节通过 FlagEmbedding 载入模型；联合两处证据确认实现工具。',
            extra=[('from FlagEmbedding import FlagModel', 0, 1)])
        add(source, flag, 'training_tool', own_row,
            '该模型对应表格行提供指向 FlagEmbedding 的 Fine-tune 入口，确认微调工具关系。')
        add(source, flag, 'evaluation_tool', 'For more details and evaluation tools see our [scripts]',
            '模型卡说明评估工具由 C_MTEB 脚本提供；脚本位于同一 FlagEmbedding 仓库。')
        add(source, 'repository-retromae', 'training_tool', 'We pre-train the models using [retromae]',
            'Training 章节明确说明使用 RetroMAE 预训练模型，属于训练工具关系。')
        if 'en' in source:
            add(source, 'repository-infinity', 'implementation', 'Its also possible to deploy the onnx files with',
                'ONNX 部署说明明确给出 infinity_emb 实现入口，按公开兼容部署工具归为 implementation。')

    reranker = 'model-bge-reranker-v2-m3'
    add(reranker, flag, 'implementation', 'from FlagEmbedding import FlagReranker',
        '使用示例直接导入 FlagEmbedding 的 FlagReranker，并载入此模型。', tail=1)
    add(reranker, flag, 'training_tool', 'See [toy_finetune_data.jsonl]',
        'Fine-tune 章节给出官方 FlagEmbedding 训练数据示例和微调命令。', head=3, tail=1)

    for source in ['model-qwen2-5-0-5b-instruct', 'model-qwen2-5-1-5b-instruct']:
        add(source, 'repository-qwen3', 'reference', 'For more details, please refer to our [blog]',
            '模型卡给出官方项目资料入口，但未直接声明该链接提供此模型的实现；旧 Qwen2.5 地址已重定向到同一数字仓库的 Qwen3 名称，保留别名。')
    for source in ['model-whisper-tiny', 'model-whisper-small']:
        add(source, 'repository-whisper', 'implementation', 'The original code repository can be found',
            '模型卡明确称该链接为 original code repository，确认代码实现关联。')

    add('dataset-mldr', flag, 'evaluation_tool', 'We also provide some [scripts]',
        '数据集卡明确提供 FlagEmbedding/MLDR 中的脚本来测试 dense、sparse 和 ColBERT 检索。')
    add('dataset-mldr', 'repository-mteb', 'evaluation_tool', 'This task has been merged into [MTEB]',
        '数据集卡明确说明可以使用 MTEB 工具执行该任务的评估。')
    add('dataset-gsm8k', 'repository-grade-school-math', 'implementation', '- **Repository:** https://github.com/openai/grade-school-math',
        '数据集卡将该地址列为 Repository，并在数据结构中引用其标注规则，作为数据集实现/配套代码入口。')

    # A second primary source corroborates the BGE-M3 training data relationship.
    corroborated = next(r for r in relations if r['source_id'] == core and r['target_id'] == 'dataset-bge-m3-data')
    source = 'dataset-bge-m3-data'
    n = find_line(source, 'This depository contains all the fine-tuning data')
    evidence.append({'id': f'evidence-{len(evidence)+1:03d}', 'relation_id': corroborated['id'],
                     'snapshot_id': snapshots[source]['id'], 'source_url': snapshots[source]['source_url'],
                     'section': section_at(source, n), 'line_start': n, 'line_end': n,
                     'excerpt': lines[source][n-1], 'rationale': '数据集卡反向明确声明这些是 BGE-M3 的微调数据，印证模型卡。'})

    result['entities'] = sorted(entities.values(), key=lambda e: e['id'])
    result['snapshots'] = sorted(snapshots.values(), key=lambda s: s['id'])
    result['relations'] = relations
    result['evidence'] = evidence
    result['run']['notes'] = [
        '10 个模型与 5 个数据集为目的性小样本，不代表全站分布。',
        'QwenLM/Qwen2.5 旧仓库已重定向到 QwenLM/Qwen3；以 GitHub 数字 ID 752925682 核对身份。',
        'SQuAD 和 AI2 ARC 卡片的模板、个人主页和贡献者链接被排除，保留无确认关联的真实状态。',
        '两条兼容部署候选关系尚待核验，不进入有效支撑规模。',
        '默认分支最新提交时间来自 commits API，未用 pushed_at 替代。',
    ]
    result['run']['collected_at'] = datetime.now(timezone.utc).isoformat().replace('+00:00', 'Z')
    all_ids = {e['id'] for e in result['entities']}
    assert len(all_ids) == len(result['entities'])
    snapshot_by_id = {s['id']: s for s in result['snapshots']}
    for rel in relations:
        assert rel['source_id'] in all_ids and rel['target_id'] in all_ids
    for ev in evidence:
        snapshot = snapshot_by_id[ev['snapshot_id']]
        text = (ROOT / snapshot['raw_path']).read_text(encoding='utf-8')
        saved = '\n'.join(text.splitlines()[ev['line_start']-1:ev['line_end']])
        assert saved == ev['excerpt'], ev['id']
        assert hashlib.sha256(text.encode('utf-8')).hexdigest() == snapshot['content_hash']
    (DATA / 'seed.snapshot.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    reviews = {'source_snapshot': result['run']['id'], 'relations': relations, 'evidence': evidence,
               'notes': 'manual/reviewed records were explicitly checked against literal primary-source README text; rule/pending records are candidates only.'}
    (DATA / 'reviewed-relations.json').write_text(json.dumps(reviews, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'entities': len(result['entities']), 'models': sum(e['kind']=='model' for e in result['entities']),
                      'datasets': sum(e['kind']=='dataset' for e in result['entities']),
                      'repositories': sum(e['kind']=='repository' for e in result['entities']),
                      'relations': len(relations), 'evidence': len(evidence),
                      'pending': sum(r['review_status']=='pending' for r in relations)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
