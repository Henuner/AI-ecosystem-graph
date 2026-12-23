from __future__ import annotations

import hashlib
import math
import statistics
from collections import Counter, defaultdict, deque
from datetime import datetime, timezone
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
    source_lines = {}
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
            if raw not in source_lines:
                source_lines[raw] = raw.read_text(encoding='utf-8').splitlines()
            lines = source_lines[raw]
            if not ev.excerpt.strip():
                raise ValueError('Empty evidence excerpt')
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


def incident_index(relations):
    index = defaultdict(list)
    for r in relations:
        index[r.source_id].append(r)
        index[r.target_id].append(r)
    return index


def incident_rows(session, ids):
    if not ids:
        return []
    return list(session.scalars(select(Relation).where(
        Relation.source_id.in_(ids) | Relation.target_id.in_(ids))))


def neighborhood(session, center_id):
    """Load one hop, retaining the full degree of each visible neighbor."""
    edges = incident_rows(session, [center_id])
    ids = {center_id} | {r.source_id for r in edges} | {r.target_id for r in edges}
    nodes = list(session.scalars(select(Entity).where(Entity.id.in_(ids))))
    return nodes, incident_rows(session, ids)


def path_data(session, start, end, include_reference=False):
    entities, relations = load_data(session)
    lookup = {e.id:e for e in entities}
    if start not in lookup or end not in lookup:
        raise KeyError('Unknown endpoint')
    index = incident_index(relations)
    queue = deque([start])
    previous = {start: None}
    while queue and end not in previous:
        current = queue.popleft()
        for r in sorted(index[current], key=lambda x:(x.role=='reference', x.id)):
            if r.review_status!='reviewed' or (r.role=='reference' and not include_reference):
                continue
            other = r.target_id if current == r.source_id else r.source_id
            if other not in previous:
                previous[other] = (current, r)
                queue.append(other)
    nodes, edges = [], []
    if end in previous:
        node = end
        while True:
            nodes.append(entity_dict(lookup[node],index[node]))
            if node == start:
                break
            node, edge = previous[node]
            edges.append(relation_dict(edge))
    return dict(nodes=nodes[::-1], edges=edges[::-1], found=bool(nodes),
                total_nodes=len(nodes), truncated=False, limit=len(nodes), center_id=start)


def relation_dict(r: Relation):
    return {key: getattr(r, key) for key in ['id', 'source_id', 'target_id', 'role', 'method', 'review_status', 'dataset_usage', 'confidence', 'is_primary']}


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
    run = session.scalar(select(CollectionRun))
    counts = Counter(session.scalars(select(Entity.kind)))
    statuses = Counter(session.scalars(select(Relation.review_status)))
    # Include untagged resources under '' so their publishers are still searchable.
    by_kind = {kind: {} for kind in sorted(ALL_KINDS)}
    tasks, namespaces = set(), set()
    rows = select(Entity.kind, Entity.task, Entity.namespace).distinct().order_by(Entity.namespace)
    for kind, task, namespace in session.execute(rows):
        publishers = by_kind[kind].setdefault(task or '', [])
        if task:
            tasks.add(task)
        if namespace:
            namespaces.add(namespace)
            publishers.append(namespace)
    return {'run': run.payload if run else None, 'snapshot_id': run.id if run else None,
            'counts': {'model': counts['model'], 'dataset': counts['dataset'], 'repository': counts['repository'],
                       'relations': sum(statuses.values()), 'reviewed': statuses['reviewed'], 'pending': statuses['pending']},
            'facets': {'tasks': sorted(tasks), 'namespaces': sorted(namespaces),
                       'namespaces_by_task': by_kind}}


def filtered_entities(session: Session, q='', kinds=None, task='', namespace='', sort='name', page=1, page_size=20):
    # Keep Python's Unicode casefold and stable tie order. Materialize only this
    # page's metadata and relations after filtering and ranking lightweight rows.
    cols = [Entity.id, Entity.name, Entity.external_id, Entity.namespace]
    if sort == 'stars':
        cols.append(Entity.meta['stars'].as_integer().label('stars'))
    stmt = select(*cols)
    if kinds:
        stmt = stmt.where(Entity.kind.in_(kinds))
    if task:
        stmt = stmt.where(Entity.task == task)
    if namespace:
        stmt = stmt.where(Entity.namespace == namespace)
    term = q.casefold()
    matches = [row for row in session.execute(stmt) if not term or
               term in f'{row.name} {row.external_id} {row.namespace}'.casefold()]
    if sort == 'connections':
        neighbors = defaultdict(set)
        for a,b in session.execute(select(Relation.source_id,Relation.target_id)
                                   .where(Relation.review_status=='reviewed')):
            neighbors[a].add(b)
            neighbors[b].add(a)
        matches.sort(key=lambda row: (-len(neighbors[row.id]),row.name))
    elif sort == 'stars':
        matches.sort(key=lambda row: (-(row.stars if isinstance(row.stars,(int,float)) else -1),row.name))
    else:
        matches.sort(key=lambda row: (term not in (row.external_id.casefold(),row.name.casefold()),
                                      row.external_id.casefold()))
    start = (page-1)*page_size
    ids = [row.id for row in matches[start:start+page_size]]
    entities = {e.id:e for e in session.scalars(select(Entity).where(Entity.id.in_(ids)))}
    related = incident_rows(session, ids)
    index = incident_index(related)
    endpoints = {r.source_id for r in related} | {r.target_id for r in related}
    kinds_by_id = dict(session.execute(select(Entity.id,Entity.kind).where(Entity.id.in_(endpoints))).all())
    result = []
    for key in ids:
        e = entities[key]
        local = index[e.id]
        item = entity_dict(e, local)
        support = {r.source_id for r in local if r.target_id == e.id and r.review_status == 'reviewed' and r.role in SUPPORT_ROLES}
        repos = {r.target_id for r in local if r.source_id == e.id and r.review_status == 'reviewed' and r.role in SUPPORT_ROLES and kinds_by_id[r.target_id] == 'repository'}
        item.update(model_count=sum(kinds_by_id[i] == 'model' for i in support),
                    dataset_count=sum(kinds_by_id[i] == 'dataset' for i in support), repository_count=len(repos))
        result.append(item)
    return {'items': result, 'total': len(matches), 'page': page, 'page_size': page_size}


def graph_data(session: Session, center_id=None, roles=None, kinds=None, task='', namespace='', review_status='reviewed', limit=100):
    entities, relations = neighborhood(session,center_id) if center_id else load_data(session)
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
    if not center_id and len(selected) > limit and edges:
        adj: dict[str, set[str]] = {}
        for r in edges:
            if r.source_id in selected and r.target_id in selected and r.source_id != r.target_id:
                adj.setdefault(r.source_id, set()).add(r.target_id)
                adj.setdefault(r.target_id, set()).add(r.source_id)
        hub_order = sorted(
            [k for k in selected if adj.get(k)],
            key=lambda key: (lookup[key].kind != 'repository', -len(adj[key]), key),
        )
        chosen: list[str] = []
        seen_vis: set[str] = set()
        max_per_hub = 7
        # Pass 1: take up to max_per_hub neighbors per top repository hub (prioritizing bridge nodes)
        for hub in hub_order:
            if len(chosen) >= limit:
                break
            if hub not in seen_vis:
                chosen.append(hub)
                seen_vis.add(hub)
            added = 0
            for nb in sorted(adj[hub], key=lambda n: (-len(adj.get(n, ())), n)):
                if len(chosen) >= limit or added >= max_per_hub:
                    break
                if nb not in seen_vis:
                    chosen.append(nb)
                    seen_vis.add(nb)
                    added += 1
        # Pass 2: fill any remaining slots from hub neighborhoods, then ordered
        for hub in hub_order:
            if len(chosen) >= limit:
                break
            for nb in sorted(adj[hub], key=lambda n: (-len(adj.get(n, ())), n)):
                if len(chosen) >= limit:
                    break
                if nb not in seen_vis:
                    chosen.append(nb)
                    seen_vis.add(nb)
        for key in ordered:
            if len(chosen) >= limit:
                break
            if key not in seen_vis:
                chosen.append(key)
                seen_vis.add(key)
    else:
        chosen = ordered[:limit]
    visible = set(chosen)
    index = incident_index(relations)
    return {'nodes': [entity_dict(lookup[key], index[key]) for key in chosen],
            'edges': [relation_dict(r) for r in edges if r.source_id in visible and r.target_id in visible],
            'total_nodes': len(selected), 'truncated': len(selected) > limit, 'limit': limit, 'center_id': center_id}


def _average_ranks(values: list[float]) -> list[float]:
    indexed = sorted(enumerate(values), key=lambda pair: pair[1])
    ranks = [0.0] * len(values)
    i = 0
    while i < len(indexed):
        j = i + 1
        while j < len(indexed) and indexed[j][1] == indexed[i][1]:
            j += 1
        avg_rank = (i + j - 1) / 2.0 + 1.0
        for k in range(i, j):
            ranks[indexed[k][0]] = avg_rank
        i = j
    return ranks


def _pearson_corr(xs: list[float], ys: list[float]) -> float | None:
    if len(xs) != len(ys) or len(xs) < 2:
        return None
    mean_x = sum(xs) / len(xs)
    mean_y = sum(ys) / len(ys)
    dx = [x - mean_x for x in xs]
    dy = [y - mean_y for y in ys]
    denom_x = sum(v * v for v in dx)
    denom_y = sum(v * v for v in dy)
    if denom_x <= 0 or denom_y <= 0:
        return None
    r = sum(a * b for a, b in zip(dx, dy)) / math.sqrt(denom_x * denom_y)
    return max(-1.0, min(1.0, r))


def _spearman_corr(xs: list[float], ys: list[float]) -> tuple[float | None, float | None]:
    n = len(xs)
    if n < 3 or len(ys) != n:
        return None, None
    rho = _pearson_corr(_average_ranks(xs), _average_ranks(ys))
    if rho is None:
        return None, None
    if abs(rho) >= 1.0 - 1e-12:
        return round(rho, 4), 0.0
    t_stat = rho * math.sqrt((n - 2) / (1.0 - rho * rho))
    p_val = min(1.0, max(0.0, math.erfc(abs(t_stat) / math.sqrt(2.0))))
    return round(rho, 4), round(p_val, 4)


def _parse_iso_dt(value: str | None) -> datetime | None:
    if not value or not isinstance(value, str):
        return None
    try:
        dt = datetime.fromisoformat(value.replace('Z', '+00:00'))
        return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def _maintenance_status(meta: dict, ref_dt: datetime) -> str:
    if meta.get('archived') is True:
        return 'archived'
    commit_dt = _parse_iso_dt(meta.get('last_commit_at'))
    if commit_dt is None:
        return 'unknown'
    days = max(0, (ref_dt - commit_dt).days)
    if days <= 90:
        return 'active'
    if days <= 365:
        return 'moderate'
    return 'stale'


def _stars_summary(rho: float | None, p_val: float | None, quadrant_counts: dict[str, int], count: int) -> str:
    if count < 3 or rho is None:
        return '具备 Stars 的仓库数量不足，暂无法给出稳定的秩相关检验。'
    if rho >= 0.5:
        trend = 'Stars 与有效支撑规模呈正相关，社区关注度与生态支撑总体较为一致'
    elif rho >= 0.2:
        trend = 'Stars 与有效支撑规模呈弱正相关，部分高 Star 仓库在样本中支撑资源有限'
    elif rho > -0.2:
        trend = 'Stars 与有效支撑规模相关性较弱，说明高关注度仓库并不总等同于高频生态底座'
    else:
        trend = 'Stars 与有效支撑规模未呈现正相关，需关注高支撑低 Star 的隐形基础设施'
    hidden = quadrant_counts.get('hidden_gem', 0)
    star_heavy = quadrant_counts.get('star_heavy', 0)
    significance = '' if p_val is None else (', p < 0.001' if p_val < .001 else f', p={p_val:.3f}')
    p_text = f'（Spearman ρ={rho:.3f}{significance}）'
    return f'{trend}{p_text}；其中识别出 {hidden} 个低 Star 高支撑仓库与 {star_heavy} 个高 Star 低支撑仓库。'


def analysis_data(session: Session, include_reference: bool = False, dedup_by_org: bool = False):
    entities, relations = load_data(session)
    lookup = {e.id: e for e in entities}
    run = session.scalar(select(CollectionRun))
    ref_dt = _parse_iso_dt((run.payload or {}).get('collected_at') if run else None) or datetime.now(timezone.utc)
    active_roles = SUPPORT_ROLES | {'reference'} if include_reference else SUPPORT_ROLES

    rows = []
    index = incident_index(relations)
    for e in entities:
        if e.kind != 'repository':
            continue
        repo_rels = [r for r in index[e.id] if r.target_id == e.id and r.review_status == 'reviewed']
        sources = {r.source_id for r in repo_rels if r.role in SUPPORT_ROLES}
        active_sources = {r.source_id for r in repo_rels if r.role in active_roles}
        references = {r.source_id for r in repo_rels if r.role == 'reference'}
        effective_support = (
            len({lookup[s].namespace or s for s in active_sources})
            if dedup_by_org
            else len(active_sources)
        )
        org_counter = Counter(lookup[s].namespace for s in active_sources if lookup[s].namespace)
        task_counter = Counter(lookup[s].task or '未标注' for s in active_sources)
        role_counter = Counter(r.role for r in repo_rels)
        rows.append({
            **entity_dict(e, index[e.id]),
            'model_count': sum(lookup[s].kind == 'model' for s in active_sources),
            'dataset_count': sum(lookup[s].kind == 'dataset' for s in active_sources),
            'reference_count': len(references),
            'effective_support': effective_support,
            'org_count': len(org_counter),
            'organizations': [{'name': k, 'value': v} for k, v in sorted(org_counter.items(), key=lambda kv: (-kv[1], kv[0]))],
            'tasks': [{'name': k, 'value': v} for k, v in sorted(task_counter.items(), key=lambda kv: (-kv[1], kv[0]))],
            'role_counts': {
                role: role_counter.get(role, 0)
                for role in ('implementation', 'training_tool', 'evaluation_tool', 'reference')
            },
            'maintenance_status': _maintenance_status(e.meta, _parse_iso_dt(e.meta.get('observed_at')) or ref_dt),
        })

    with_stars = [
        r for r in rows
        if isinstance(r['metadata'].get('stars'), (int, float)) and not isinstance(r['metadata'].get('stars'), bool)
    ]
    if with_stars:
        median_stars = float(statistics.median(float(r['metadata']['stars']) for r in with_stars))
        raw_median_support = float(statistics.median(float(r['effective_support']) for r in with_stars))
        median_support = raw_median_support if raw_median_support > 0 else 1.0
    else:
        median_stars = 0.0
        raw_median_support = 0.0
        median_support = 1.0

    quadrant_counts = Counter()
    for r in rows:
        stars_val = r['metadata'].get('stars')
        if not isinstance(stars_val, (int, float)) or isinstance(stars_val, bool):
            r['quadrant'] = 'unknown'
        else:
            high_stars = float(stars_val) >= median_stars
            high_support = r['effective_support'] > 0 and float(r['effective_support']) >= median_support
            if high_stars and high_support:
                r['quadrant'] = 'core_hub'
            elif not high_stars and high_support:
                r['quadrant'] = 'hidden_gem'
            elif high_stars and not high_support:
                r['quadrant'] = 'star_heavy'
            else:
                r['quadrant'] = 'niche'
        quadrant_counts[r['quadrant']] += 1

    stars_xs = [float(r['metadata']['stars']) for r in with_stars]
    support_ys = [float(r['effective_support']) for r in with_stars]
    spearman_rho, spearman_p = _spearman_corr(stars_xs, support_ys)
    log_pearson_raw = _pearson_corr([math.log10(x + 1.0) for x in stars_xs], support_ys)
    log_pearson_r = round(log_pearson_raw, 4) if log_pearson_raw is not None else None

    rows.sort(key=lambda e: (-e['effective_support'], -e['support_count'], e['external_id']))
    tasks = Counter(e.task or '未标注' for e in entities if e.kind != 'repository')
    organizations = Counter(e.namespace or '未标注' for e in entities if e.kind != 'repository')
    roles = Counter(r.role for r in relations if r.review_status == 'reviewed')
    maintenance_summary = Counter(r['maintenance_status'] for r in rows)

    return {
        'repositories': rows,
        'tasks': [{'name': k, 'value': v} for k, v in tasks.most_common()],
        'organizations': [{'name': k, 'value': v} for k, v in organizations.most_common()],
        'roles': dict(roles),
        'maintenance_summary': dict(maintenance_summary),
        'stars_correlation': {
            'count': len(with_stars),
            'spearman_rho': spearman_rho,
            'spearman_p': spearman_p,
            'log_pearson_r': log_pearson_r,
            'median_stars': median_stars,
            'median_support': raw_median_support,
            'support_threshold': median_support,
            'quadrant_counts': dict(quadrant_counts),
            'summary': _stars_summary(spearman_rho, spearman_p, dict(quadrant_counts), len(with_stars)),
        },
        'options': {'include_reference': include_reference, 'dedup_by_org': dedup_by_org},
        'sample_note': '统计限于样本内已通过的公开关联。未匹配仓库和待复核项不计入排名，结果不代表全站依赖或因果关系。',
        'support_definition': ('实现、训练、评估' + ('及一般参考' if include_reference else '')
                               + '关系下的不同' + ('发布者' if dedup_by_org else '资源') + '数量，同一对象只统计一次。'),
    }
