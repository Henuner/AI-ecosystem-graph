"""Read-only counterfactuals over reviewed resource -> tool roles."""
from __future__ import annotations

from collections import Counter, defaultdict

from fastapi import HTTPException
from sqlalchemy import select

from .database import CollectionRun, Entity, Relation
from .service import SUPPORT_ROLES, _maintenance_status, _parse_iso_dt, _spearman_corr

ROLES = ('implementation', 'training_tool', 'evaluation_tool')


def repo_info(uid, name, meta):
    observed = _parse_iso_dt(meta.get('observed_at'))
    commit = _parse_iso_dt(meta.get('last_commit_at'))
    days = max(0, (observed - commit).days) if observed and commit else None
    status = _maintenance_status(meta, observed) if observed else 'unknown'
    if meta.get('archived') is True:
        status = 'archived'
    return dict(id=uid, name=name, stars=meta.get('stars'), status=status, days=days,
                observed_at=meta.get('observed_at'), last_commit=meta.get('last_commit_at'),
                archived=meta.get('archived'))


def compare_metrics(rows, first='stars', second='lost'):
    """Use the same population for both rankings. Keep all ties at the cutoff."""
    pairs = [r for r in rows if r['affected'] and r[first] is not None and r[second] is not None]
    x, y = ([r[key] for r in pairs] for key in (first, second))
    rho, _ = _spearman_corr(x, y)
    def top(values):
        if not values:
            return set()
        threshold = sorted(values, reverse=True)[min(len(values), 10) - 1]
        return {r['id'] for r, v in zip(pairs, values) if v >= threshold}
    left, right = top(x), top(y)
    return dict(first=first, second=second, n=len(pairs), rho=rho,
                top_first=len(left), top_second=len(right), shared=sorted(left & right))


class Impact:
    def __init__(self, run, repos, resources, edges, role='', task=''):
        self.repos = repos
        self.resources = resources
        # One resource can have multiple roles at one provider and many evidence rows.
        self.by_resource = defaultdict(lambda: defaultdict(lambda: defaultdict(list)))
        self.by_repo = defaultdict(set)
        self.tasks = set()
        for rid, src, dst, purpose in edges:
            if dst not in repos or src not in resources or purpose not in ROLES:
                continue
            tag = resources[src]['task']
            if tag:
                self.tasks.add(tag)
            if (task and tag != task) or (role and purpose != role):
                continue
            self.by_resource[src][purpose][dst].append(rid)
            self.by_repo[dst].add(src)
        if role and role not in ROLES:
            raise ValueError('仅支持代码实现、训练工具和评估工具')
        if task and task not in self.tasks:
            raise ValueError('没有对应的任务类型')
        self.meta = dict(snapshot_id=run['id'], collected_at=run.get('collected_at'),
                         repository_as_of=run.get('repository_as_of'), task=task,
                         roles=[role] if role else list(ROLES), review_status='reviewed',
                         method='role-coverage-v1', resource_count=len(self.by_resource),
                         role_count=sum(len(v) for v in self.by_resource.values()),
                         repositories=len(repos), supported=len(self.by_repo))

    def simulate(self, selected, details=True):
        if len(selected) not in (1, 2) or len(set(selected)) != len(selected):
            raise ValueError('请选择一个仓库或两个不同的仓库')
        removed = set(selected)
        if not removed <= self.repos.keys():
            raise KeyError('找不到指定仓库')
        affected = set().union(*(self.by_repo.get(uid, set()) for uid in removed))
        lost, total, extra = set(), set(), set()
        lost_roles = extra_roles = 0
        orgs, lost_orgs = Counter(), set()
        tasks, rows = set(), []
        for src in sorted(affected):
            node = self.resources[src]
            if node['namespace']:
                orgs[node['namespace']] += 1
            if node['task']:
                tasks.add(node['task'])
            groups = self.by_resource[src]
            slots = []
            missing = []
            # An extra loss exists only when neither single removal loses any
            # role on this resource. A joint role loss alone need not imply this.
            solo_loss = False
            for role, providers in sorted(groups.items()):
                left = providers.keys() - removed
                if not left:
                    missing.append(role)
                    lost_roles += 1
                    if len(providers) == 1:
                        solo_loss = True
                    else:
                        extra_roles += 1
                if details:
                    slots.append(dict(role=role, lost=not left,
                                      joint=not left and len(providers) > 1,
                                      providers=[dict(id=p, name=self.repos[p]['name'],
                                                      removed=p in removed, relations=sorted(providers[p]))
                                                 for p in sorted(providers)]))
            if missing:
                lost.add(src)
                if node['namespace']:
                    lost_orgs.add(node['namespace'])
                if not solo_loss:
                    extra.add(src)
                if len(missing) == len(groups):
                    total.add(src)
            if details:
                rows.append(dict(**node, state='total' if src in total else 'partial' if missing else 'retained',
                                 extra=src in extra, lost_roles=missing, coverage=slots))
        count = len(affected)
        summary = dict(affected=count, lost=len(lost), total=len(total), partial=len(lost-total),
                       retained=count-len(lost), rate=len(lost)/count if count else None,
                       extra=len(extra), lost_roles=lost_roles, extra_roles=extra_roles,
                       publishers=len(orgs), lost_publishers=len(lost_orgs), tasks=len(tasks),
                       concentration=max(orgs.values())/count if orgs else None)
        if not details:
            return summary
        rows.sort(key=lambda r:(not r['extra'], ('total','partial','retained').index(r['state']), r['name']))
        return dict(meta=self.meta, selected=[self.repos[k] for k in sorted(selected)],
                    summary=summary, rows=rows)

    def ranking(self):
        rows = [{**r, **self.simulate([k], False)} for k, r in self.repos.items()]
        rows.sort(key=lambda r:(-r['lost'], -r['affected'], r['name']))
        # Only pairs that exhaust a previously shared role can introduce a new loss.
        candidates = {tuple(sorted(providers)) for groups in self.by_resource.values()
                      for providers in groups.values() if len(providers) == 2}
        pairs = [dict(ids=list(pair), **self.simulate(pair, False)) for pair in sorted(candidates)]
        pairs.sort(key=lambda r:(-r['extra'], -r['extra_roles'], -r['affected']))
        return dict(meta=self.meta, tasks=sorted(self.tasks), rows=rows, pairs=pairs,
                    metrics=[compare_metrics(rows), compare_metrics(rows,'affected'),
                             compare_metrics(rows,'stars','lost_publishers')])


def read_index(session, role='', task='', snapshot_id=''):
    batch = session.scalar(select(CollectionRun))
    if not batch:
        raise HTTPException(404, '当前没有可分析的快照')
    if snapshot_id and batch.id != snapshot_id:
        raise HTTPException(409, '当前快照与链接中的版本不同，请重新选择分析范围')
    repos = {uid:repo_info(uid, name, meta) for uid, name, meta in session.execute(
        select(Entity.id, Entity.external_id, Entity.meta).where(Entity.kind=='repository'))}
    edges = session.execute(select(Relation.id, Relation.source_id, Relation.target_id, Relation.role)
                            .where(Relation.review_status=='reviewed', Relation.role.in_(SUPPORT_ROLES))).all()
    ids = {r.source_id for r in edges}
    resources = {uid:dict(id=uid, name=name, kind=kind, namespace=ns, task=tag)
                 for uid, name, kind, ns, tag in session.execute(
                     select(Entity.id, Entity.external_id, Entity.kind, Entity.namespace, Entity.task)
                     .where(Entity.kind.in_(('model','dataset')), Entity.id.in_(ids)))}
    return Impact(batch.payload, repos, resources, edges, role, task)


def register_impact(app, factory):
    def analyze(ids, role, task, snapshot_id):
        try:
            with factory() as session:
                index = read_index(session, role, task, snapshot_id)
            return index.ranking() if ids is None else index.simulate(ids)
        except KeyError as err:
            raise HTTPException(404, err.args[0]) from err
        except ValueError as err:
            raise HTTPException(422, str(err)) from err

    @app.get('/api/impact/rank')
    def rank(role: str = '', task: str = '', snapshot_id: str = ''):
        return analyze(None, role, task, snapshot_id)

    @app.get('/api/impact/simulate')
    def simulate(a: str = '', b: str = '', role: str = '', task: str = '', snapshot_id: str = ''):
        return analyze([a,b] if b else [a] if a else [], role, task, snapshot_id)
