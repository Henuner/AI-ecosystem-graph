"""Small counterexamples and an independent check against the published graph."""
import json
from collections import defaultdict
from itertools import combinations

import pytest
from fastapi.testclient import TestClient

from backend.aieco.app import create_app
from backend.aieco.database import ROOT, session_factory
from backend.aieco.impact import Impact, compare_metrics, repo_info
from backend.aieco.service import import_snapshot


def fixture(role='', task=''):
    repos = {k:repo_info(k,k,{}) for k in 'ABCD'}
    resources = {i:dict(id=i,name=i,kind='model',namespace='org',task=i) for i in 'xyz'}
    edges = [
        ('1','x','A','implementation'),('2','x','B','implementation'),
        ('3','x','A','training_tool'),('4','x','A','training_tool'),
        ('5','y','A','implementation'),('6','y','B','implementation'),
        ('7','z','A','implementation'),('8','z','C','implementation'),
        ('9','z','B','reference')]
    return Impact({'id':'test'},repos,resources,edges,role,task)


def test_impact_counts_unique_roles_and_sources():
    index = fixture()
    single = index.simulate(['A'])['summary']
    assert (single['affected'],single['lost'],single['total'],single['partial']) == (3,1,0,1)
    combined = index.simulate(['A','B'])
    assert combined == index.simulate(['B','A'])
    summary = combined['summary']
    assert (summary['total'],summary['partial'],summary['retained']) == (2,0,1)
    assert (summary['extra'],summary['extra_roles'],summary['lost_roles']) == (1,2,3)
    assert [r['id'] for r in combined['rows'] if r['extra']] == ['y']
    row = next(r for r in combined['rows'] if r['id']=='x')
    assert row['coverage'][1]['providers'][0]['relations']==['3','4']
    assert fixture('implementation').simulate(['A','B'])['summary']['extra']==2
    assert fixture(task='z').simulate(['A','B'])['summary']['lost']==0
    assert index.simulate(['D'])['summary']['rate'] is None
    assert fixture('evaluation_tool').ranking()['metrics'][0]['rho'] is None
    with pytest.raises(ValueError):
        index.simulate(['A','A'])


def test_impact_missing_dates_and_ties():
    assert repo_info('a','a',{'last_commit_at':'2024-01-01'})['status']=='unknown'
    assert repo_info('a','a',{'archived':True})['status']=='archived'
    assert repo_info('a','a',{'last_commit_at':'2023-01-01','observed_at':'2024-06-30'})['status']=='stale'
    rows = [dict(id=str(k),affected=1,stars=1,lost=k) for k in range(12)]
    rows.append(dict(id='missing',affected=1,stars=None,lost=90))
    m=compare_metrics(rows)
    assert m['rho'] is None and m['n']==12 and len(m['shared'])==10 and m['top_first']==12


def test_impact_all_pairs_and_monotonicity():
    index=fixture()
    for a,b in combinations(index.repos,2):
        def missing(ids):
            return {r['id'] for r in index.simulate(ids)['rows'] if r['lost_roles']}
        joint=missing([a,b])
        union=missing([a]) | missing([b])
        assert union<=joint
        assert len(joint-union)==index.simulate([a,b])['summary']['extra']


def test_impact_published_snapshot(tmp_path):
    # Use an isolated DB so the suite never requires a populated live server.
    app=create_app(f"sqlite:///{(tmp_path/'impact.db').as_posix()}")
    source=ROOT/'data/course.snapshot.json'
    with session_factory(app.state.engine)() as session:
        import_snapshot(session,source,verify_files=False)
    a,b,c=['repository-'+i for i in ('155220641','599547518','740303686')]
    path='/api/impact/simulate'
    with TestClient(app) as client:
        ranks=client.get('/api/impact/rank').json()
        assert ranks['meta']['supported']==191 and len(ranks['rows'])==440
        assert ranks['meta']['role_count']==520
        providers=defaultdict(set)
        for r in json.loads(source.read_bytes())['relations']:
            if r['review_status']=='reviewed' and r['role'] in ('implementation','training_tool','evaluation_tool'):
                providers[r['source_id'],r['role']].add(r['target_id'])
        def missing(ids):
            return {src for (src,_),tools in providers.items() if tools<=ids}
        for row in ranks['rows']:
            assert row['lost']==len(missing({row['id']}))
        assert {row['id']:row['affected'] for row in ranks['rows'] if row['id'] in (a,b)}=={a:37,b:40}
        for x,y,affected,extra in [(a,b,74,0),(b,c,41,7)]:
            data=client.get(path,params={'a':x,'b':y}).json()
            assert len(data['rows'])==data['summary']['affected']==affected
            assert data['summary']['extra']==extra
            assert {r['id'] for r in data['rows'] if r['extra']}==missing({x,y})-missing({x})-missing({y})
            proof=data['rows'][0]['coverage'][0]['providers'][0]['relations'][0]
            assert client.get(f'/api/relations/{proof}/evidence').json()['items']
        for values,code in [({},422),({'a':a,'b':a},422),({'a':'unknown'},404),
                            ({'a':a,'snapshot_id':'missing'},409),({'a':a,'role':'reference'},422)]:
            assert client.get(path,params=values).status_code==code
    app.state.engine.dispose()
