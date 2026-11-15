from __future__ import annotations

import hashlib
from collections import Counter
from pathlib import Path
from sqlalchemy import delete, select
from sqlalchemy.orm import Session
from .database import ROOT, CollectionRun, Entity, Evidence, Relation, Snapshot
from .schemas import SeedInput

SUPPORT_ROLES = {'implementation', 'training_tool', 'evaluation_tool'}
ALL_ROLES = SUPPORT_ROLES | {'reference', 'uses_dataset'}
ALL_KINDS = {'model', 'dataset', 'repository'}


def import_snapshot(session: Session, source: Path, verify_files: bool = True):
    seed = SeedInput.model_validate_json(source.read_text(encoding='utf-8'))
    entities = {e.id: e for e in seed.entities}
    snapshots = {s.id: s for s in seed.snapshots}
    relations = {r.id: r for r in seed.relations}
    for items, unique in [(seed.entities, entities), (seed.snapshots, snapshots), (seed.relations, relations), (seed.evidence, {e.id: e for e in seed.evidence})]:
        if len(items) != len(unique):
            raise ValueError('Duplicate record IDs in imported snapshot')
    for snap in seed.snapshots:
        if snap.entity_id not in entities:
            raise ValueError(f'Unknown snapshot entity: {snap.id}')
        if verify_files:
            raw = (ROOT / snap.raw_path).resolve()
            if not raw.is_relative_to(ROOT) or not raw.is_file():
                raise ValueError(f'Invalid raw snapshot path: {snap.raw_path}')
            if snap.content_hash and hashlib.sha256(raw.read_bytes()).hexdigest() != snap.content_hash:
                raise ValueError(f'Snapshot hash mismatch: {snap.id}')
    for rel in seed.relations:
        if rel.source_id not in entities or rel.target_id not in entities:
            raise ValueError(f'Unknown relation endpoint: {rel.id}')
    for ev in seed.evidence:
        if ev.relation_id not in relations or ev.snapshot_id not in snapshots:
            raise ValueError(f'Unknown evidence target: {ev.id}')
        snap = snapshots[ev.snapshot_id]
        if snap.entity_id not in (relations[ev.relation_id].source_id, relations[ev.relation_id].target_id):
            raise ValueError(f'Evidence source mismatch: {ev.id}')
        if ev.line_end < ev.line_start:
            raise ValueError(f'Invalid evidence line range: {ev.id}')
        if verify_files:
            raw = (ROOT / snap.raw_path).resolve()
            if not raw.is_relative_to(ROOT) or not raw.is_file():
                raise ValueError(f'Invalid raw snapshot path: {snap.raw_path}')
            content = raw.read_text(encoding='utf-8')
            lines = content.splitlines()
            if ev.line_end > len(lines) or ev.excerpt.strip() not in '\n'.join(lines[ev.line_start - 1:ev.line_end]):
                raise ValueError(f'Evidence does not match source lines: {ev.id}')
    evidence_relations = {e.relation_id for e in seed.evidence}
    if set(relations) - evidence_relations:
        raise ValueError('Every imported relation must have source evidence')
    try:
        for table in [Evidence, Relation, Snapshot, Entity, CollectionRun]:
            session.execute(delete(table))
        for item in seed.entities:
            record = item.model_dump()
            record['meta'] = record.pop('metadata')
            session.add(Entity(**record))
        session.flush()
        session.add_all(Snapshot(**s.model_dump()) for s in seed.snapshots)
        session.add_all(Relation(**r.model_dump()) for r in seed.relations)
        session.flush()
        session.add_all(Evidence(**e.model_dump()) for e in seed.evidence)
        session.add(CollectionRun(id=seed.run['id'], payload=seed.run))
        session.commit()
    except Exception:
        session.rollback()
        raise
    return {'entities': len(entities), 'relations': len(relations), 'evidence': len(seed.evidence)}


def load_data(session: Session):
    return list(session.scalars(select(Entity))), list(session.scalars(select(Relation)))


def relation_dict(r: Relation):
    return {key: getattr(r, key) for key in ['id', 'source_id', 'target_id', 'role', 'method', 'review_status', 'dataset_usage']}


def entity_dict(e: Entity, relations: list[Relation]):
    neighbors = set()
    supported_resources = set()
    for r in relations:
        if r.review_status != 'reviewed':
            continue
        if e.id in (r.source_id, r.target_id):
            neighbors.add(r.target_id if r.source_id == e.id else r.source_id)
        if e.kind == 'repository' and r.target_id == e.id and r.role in SUPPORT_ROLES:
            supported_resources.add(r.source_id)
    return {'id': e.id, 'kind': e.kind, 'external_id': e.external_id, 'name': e.name,
            'namespace': e.namespace, 'task': e.task, 'description': e.description, 'url': e.url,
            'metadata': e.meta, 'neighbor_count': len(neighbors), 'support_count': len(supported_resources)}


def snapshot_summary(session: Session):
    entities, relations = load_data(session)
    run = session.scalar(select(CollectionRun))
    counts = Counter(e.kind for e in entities)
    statuses = Counter(r.review_status for r in relations)
    return {'run': run.payload if run else None, 'snapshot_id': run.id if run else None,
            'counts': {'model': counts['model'], 'dataset': counts['dataset'], 'repository': counts['repository'],
                       'relations': len(relations), 'reviewed': statuses['reviewed'], 'pending': statuses['pending']},
            'facets': {'tasks': sorted({e.task for e in entities if e.task}),
                       'namespaces': sorted({e.namespace for e in entities if e.namespace})}}


def filtered_entities(session: Session, q='', kinds=None, task='', namespace='', sort='name', page=1, page_size=20):
    entities, relations = load_data(session)
    lookup = {e.id: e for e in entities}
    result = []
    for e in entities:
        if kinds and e.kind not in kinds or task and e.task != task or namespace and e.namespace != namespace:
            continue
        if q and q.casefold() not in f'{e.name} {e.external_id} {e.namespace}'.casefold():
            continue
        item = entity_dict(e, relations)
        support = {r.source_id for r in relations if r.target_id == e.id and r.review_status == 'reviewed' and r.role in SUPPORT_ROLES}
        repos = {r.target_id for r in relations if r.source_id == e.id and r.review_status == 'reviewed' and r.role in SUPPORT_ROLES and lookup[r.target_id].kind == 'repository'}
        item.update(model_count=sum(lookup[i].kind == 'model' for i in support),
                    dataset_count=sum(lookup[i].kind == 'dataset' for i in support), repository_count=len(repos))
        result.append(item)
    if sort == 'stars':
        result.sort(key=lambda e: (-(e['metadata'].get('stars') if isinstance(e['metadata'].get('stars'), (int, float)) else -1), e['name']))
    elif sort == 'connections':
        result.sort(key=lambda e: (-e['neighbor_count'], e['name']))
    else:
        result.sort(key=lambda e: e['external_id'].casefold())
    start = (page - 1) * page_size
    return {'items': result[start:start + page_size], 'total': len(result), 'page': page, 'page_size': page_size}


def graph_data(session: Session, center_id=None, roles=None, kinds=None, task='', namespace='', review_status='reviewed', limit=100):
    entities, relations = load_data(session)
    lookup = {e.id: e for e in entities}
    base = {e.id for e in entities if (not kinds or e.kind in kinds) and
            (not task or e.kind == 'repository' or e.task == task) and
            (not namespace or e.kind == 'repository' or e.namespace == namespace)}
    edges = [r for r in relations if r.source_id in base and r.target_id in base and
             (not roles or r.role in roles) and (review_status == 'all' or r.review_status == review_status)]
    if center_id:
        selected = {center_id} & base
        incident = [r for r in edges if center_id in (r.source_id, r.target_id)]
        selected.update(r.source_id for r in incident)
        selected.update(r.target_id for r in incident)
        edges = incident
    elif roles or task or namespace or review_status != 'reviewed':
        selected = {r.source_id for r in edges} | {r.target_id for r in edges}
    else:
        selected = base
    ordered = sorted(selected, key=lambda key: (key != center_id, lookup[key].kind != 'repository', key))
    visible = set(ordered[:limit])
    return {'nodes': [entity_dict(lookup[key], edges) for key in ordered[:limit]],
            'edges': [relation_dict(r) for r in edges if r.source_id in visible and r.target_id in visible],
            'total_nodes': len(selected), 'truncated': len(selected) > limit, 'limit': limit, 'center_id': center_id}


def analysis_data(session: Session):
    entities, relations = load_data(session)
    lookup = {e.id: e for e in entities}
    rows = []
    for e in entities:
        if e.kind != 'repository':
            continue
        sources = {r.source_id for r in relations if r.target_id == e.id and r.review_status == 'reviewed' and r.role in SUPPORT_ROLES}
        references = {r.source_id for r in relations if r.target_id == e.id and r.review_status == 'reviewed' and r.role == 'reference'}
        rows.append({**entity_dict(e, relations), 'model_count': sum(lookup[s].kind == 'model' for s in sources),
                     'dataset_count': sum(lookup[s].kind == 'dataset' for s in sources), 'reference_count': len(references)})
    rows.sort(key=lambda e: (-e['support_count'], e['external_id']))
    tasks = Counter(e.task or '未标注' for e in entities if e.kind != 'repository')
    organizations = Counter(e.namespace or '未标注' for e in entities if e.kind != 'repository')
    roles = Counter(r.role for r in relations if r.review_status == 'reviewed')
    return {'repositories': rows, 'tasks': [{'name': k, 'value': v} for k, v in tasks.most_common()],
            'organizations': [{'name': k, 'value': v} for k, v in organizations.most_common()],
            'roles': dict(roles), 'sample_note': '小样本分析 · 仅统计本次采集并已核验的公开关联，不能代表全站依赖或因果关系。',
            'support_definition': '实现、训练、评估关系下的不同资源数；同一资源多个角色只计一次，一般参考单列。'}
