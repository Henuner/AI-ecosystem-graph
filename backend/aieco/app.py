import json
from pathlib import Path
from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import select
from .database import ROOT, Entity, Evidence, Relation, Snapshot, make_engine, session_factory
from .impact import register_impact
from .service import (ALL_KINDS, ALL_ROLES, analysis_data, entity_dict, filtered_entities,
                      graph_data, path_data, incident_index, neighborhood, relation_dict, snapshot_summary)


def create_app(database_url: str | None = None):
    application = FastAPI(title='AI 生态图谱 API', version='0.1.0')
    engine = make_engine(database_url)
    factory = session_factory(engine)
    application.state.engine = engine
    register_impact(application, factory)

    def split_values(value: str | None, allowed: set[str]):
        if value is None:
            return None
        values = {v for v in value.split(',') if v}
        if not values <= allowed:
            raise HTTPException(422, 'Unsupported filter value')
        return values

    @application.get('/api/snapshot')
    def snapshot():
        with factory() as session:
            return snapshot_summary(session)

    @application.get('/api/entities')
    def entities(q: str = '', kind: str | None = None, task: str = '', namespace: str = '',
                 sort: str = Query('name', pattern='^(name|stars|connections)$'),
                 page: int = Query(1, ge=1), page_size: int = Query(20, ge=1, le=100)):
        with factory() as session:
            return filtered_entities(session, q, split_values(kind, ALL_KINDS), task, namespace, sort, page, page_size)

    @application.get('/api/entities/{entity_id}')
    def detail(entity_id: str):
        with factory() as session:
            entity = session.get(Entity, entity_id)
            if entity is None:
                raise HTTPException(404, '未找到该资源')
            relations = session.scalars(select(Relation).where(
                (Relation.source_id == entity_id) | (Relation.target_id == entity_id)))
            snaps = list(session.scalars(select(Snapshot).where(Snapshot.entity_id == entity_id)))
            return {**entity_dict(entity, relations), 'snapshots': [
                {key: getattr(s, key) for key in ['id', 'revision', 'collected_at', 'source_url', 'status']} for s in snaps]}

    @application.get('/api/entities/{entity_id}/relations')
    def relationships(entity_id: str, role: str | None = None,
                      review_status: str = Query('reviewed', pattern='^(reviewed|pending|all)$')):
        roles = split_values(role, ALL_ROLES)
        with factory() as session:
            entities, relations = neighborhood(session, entity_id)
            lookup = {e.id: e for e in entities}
            if entity_id not in lookup:
                raise HTTPException(404, '未找到该资源')
            result = []
            index = incident_index(relations)
            for r in index[entity_id]:
                if entity_id not in (r.source_id, r.target_id) or roles and r.role not in roles:
                    continue
                if review_status != 'all' and r.review_status != review_status:
                    continue
                neighbor = r.target_id if r.source_id == entity_id else r.source_id
                result.append({**relation_dict(r), 'neighbor': entity_dict(lookup[neighbor], index[neighbor])})
            return {'items': result, 'total': len(result), 'review_status': review_status}

    @application.get('/api/path')
    def shortest_path(start: str, end: str, include_reference: bool = False):
        with factory() as session:
            try:
                return path_data(session, start, end, include_reference)
            except KeyError:
                raise HTTPException(404, '未找到路径端点')

    @application.get('/api/graph')
    def graph(center_id: str | None = None, role: str | None = None, kind: str | None = None,
              task: str = '', namespace: str = '', review_status: str = Query('reviewed', pattern='^(reviewed|pending|all)$'),
              limit: int = Query(100, ge=1, le=100)):
        roles, kinds = split_values(role, ALL_ROLES), split_values(kind, ALL_KINDS)
        with factory() as session:
            if center_id and not session.get(Entity, center_id):
                raise HTTPException(404, '未找到中心节点')
            return graph_data(session, center_id, roles, kinds, task, namespace, review_status, limit)

    @application.get('/api/relations/{relation_id}/evidence')
    def evidence(relation_id: str):
        with factory() as session:
            rel = session.get(Relation, relation_id)
            if rel is None:
                raise HTTPException(404, '未找到该关系')
            items = []
            for ev in session.scalars(select(Evidence).where(Evidence.relation_id == relation_id)):
                snap = session.get(Snapshot, ev.snapshot_id)
                items.append({**{key: getattr(ev, key) for key in ['id', 'source_url', 'section', 'line_start', 'line_end', 'excerpt', 'rationale']},
                              'revision': snap.revision, 'collected_at': snap.collected_at, 'snapshot_id': snap.id})
            return {'relation': relation_dict(rel), 'source': entity_dict(session.get(Entity, rel.source_id), []),
                    'target': entity_dict(session.get(Entity, rel.target_id), []), 'items': items}

    @application.get('/api/analysis')
    def analysis(include_reference: bool = False, dedup_by_org: bool = False):
        with factory() as session:
            return analysis_data(session, include_reference=include_reference, dedup_by_org=dedup_by_org)

    @application.get('/api/research')
    def research():
        from .database import CollectionRun
        with factory() as session:
            batch = session.scalar(select(CollectionRun))
            source = ROOT / 'data/research.json'
            if not source.is_file() or not batch:
                raise HTTPException(404, '当前快照尚未生成研究报告')
            report = json.loads(source.read_bytes())
            if batch.id != report['snapshot_id'] or batch.payload.get('quality') != report['quality']:
                raise HTTPException(409, '研究报告与当前快照不匹配，请重新生成')
            scores = ROOT / 'data/comparison.json'
            report['comparison'] = None
            if scores.is_file():
                experiment = json.loads(scores.read_bytes())
                if experiment.get('snapshot_id') == batch.id:
                    experiment.pop('records', None)
                    report['comparison'] = experiment
            report['ablation'] = None
            for filename in ['reviewed.json', 'preliminary.json']:
                path = ROOT/'data'/'ablation'/filename
                if path.is_file():
                    study = json.loads(path.read_bytes())
                    if study.get('snapshot_id') == batch.id:
                        study.pop('records', None)
                        report['ablation'] = study
                        break
            # Keep the original baseline and actual human reviews separate from AI.
            report['ai_review'] = None
            ai_path = ROOT/'data'/'ablation'/'ai_reviewed.json'
            if ai_path.is_file() and report['ablation']:
                from .ablation import AI_SHA
                ai = json.loads(ai_path.read_bytes())
                if (ai.get('status')=='ai_reviewed' and ai.get('ai_review_sha256')==AI_SHA
                        and not ai.get('reviewed') and all(ai.get(k)==report['ablation'].get(k)
                        for k in ('snapshot_id','protocol','initial_sha256','predictions_sha256'))):
                    ai.pop('records',None)
                    report['ai_review'] = ai
            return report

    @application.get('/api/review140')
    def independent_review():
        path = ROOT/'data'/'review'/'独立样本复核.html'
        if not path.is_file():
            raise HTTPException(404, '请先生成复核页面')
        return FileResponse(path, media_type='text/html',headers={'Cache-Control':'no-store'})

    dist = ROOT / 'frontend/dist'
    if (dist / 'assets').is_dir():
        application.mount('/assets', StaticFiles(directory=dist / 'assets'), name='assets')

    @application.get('/{path:path}', include_in_schema=False)
    def frontend(path: str):
        if path.startswith('api/'):
            raise HTTPException(404, 'API not found')
        if path == 'atlas.svg' and (dist / 'atlas.svg').is_file():
            return FileResponse(dist / 'atlas.svg', media_type='image/svg+xml')
        if not (dist / 'index.html').exists():
            raise HTTPException(503, '前端尚未构建，请运行 setup.ps1')
        return FileResponse(dist / 'index.html', headers={'Cache-Control': 'no-cache'})

    return application


app = create_app()
