"""Independent samples, immutable initial labels, and offline review regression tests."""
import json
from collections import Counter
from pathlib import Path

import httpx
import pytest

from backend.aieco import ablation as exp, ablation_score as scoring
from backend.aieco.harvest import save
from backend.aieco.multi_api import DEEPSEEK, MODELS, Settings


def test_independent_freeze():
    rows,labels = exp.frozen()
    assert all(not r['gold_role'] for r in rows)
    assert Counter(x['queue'] for x in labels)==dict(hard=32,spot=20,other=88)
    assert {x['initial_role'] for x in labels if x['queue']=='spot'}==set(exp.LABELS)
    legacy = exp.read_csv(exp.DATA/'gold_200.csv')
    def publishers(data):
        return {r['source_name'].split('/')[0].casefold() for r in data}
    assert not publishers(rows)&publishers(legacy)
    snapshot,inputs = exp.build_inputs(rows)
    protocol = json.loads((exp.DIR/'protocol.json').read_bytes())
    assert protocol==exp.plan(snapshot,inputs)
    for key,(model,rich,long) in exp.ARMS.items():
        assert model in ('flash','pro')
        ids,items = exp.jobs(inputs,long)
        assert len(items)==len(ids)==140
        for value in items.values():
            assert all(s not in value for s in ('initial_role','rationale','queue','gold_role','predicted_role','rule_tag'))
        assert protocol['arms'][key]['inputs']==ids
    assert protocol['arms']['F11']['inputs']==protocol['arms']['P11']['inputs']==protocol['arms']['F01']['inputs']
    assert protocol['arms']['F00']['inputs']==protocol['arms']['F10']['inputs']
    with pytest.raises(ValueError):
        exp.body('gpt','{}',rich=True)


def test_only_official_endpoint_and_resume(monkeypatch,tmp_path):
    monkeypatch.setattr(exp,'DATA',tmp_path)
    monkeypatch.setattr(exp,'settings_for',lambda model,limit:Settings(DEEPSEEK, MODELS[model],'local-test',limit))
    called=[]
    def handler(request):
        assert str(request.url)=='https://api.deepseek.com/chat/completions'
        called.append(json.loads(request.content))
        return httpx.Response(200,json={'choices':[{'message':{'content':'{"label":2,"direct":1}'}}]})
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        for _ in range(2):
            for k in exp.ARMS:
                group=exp.run_one(k,{'x':[{'focus':'a'},{'focus':'a','after':'b'}]},client)
                assert group['votes']['x']==dict(label='training_tool',direct=True)
    assert len(called)==5
    assert [x['model'] for x in called]==['deepseek-flash']*4+['deepseek-v4-pro']


def test_export_integrity_and_score():
    report = json.loads((exp.DIR/'preliminary.json').read_bytes())
    rows,labels = exp.frozen()
    archive = json.loads((exp.DATA/'course.snapshot.json').read_bytes())
    links = {r['id']:r for r in archive['relations']}
    assert report['reviewed']==0 and report['n']==report['outstanding']+88==140
    assert report['primary']=='F11'
    assert len(report['records'])==len(rows)==len(labels)
    for r,l in zip(report['records'],labels):
        assert r['role']==l['initial_role'] and r['id']==l['relation_id']
        assert r['predictions']['rule']==links[r['id']]['role']
    for key,s in report['arms'].items():
        assert s['correct']==sum(r['predictions'][key]==r['role'] for r in report['records'])
        assert s['correct']==report['arms']['rule']['correct']+s.get('fixed',0)-s.get('broken',0)
    assert sum(x['requests'] for x in report['usage'].values())==700
    assert not set(report['usage'])-set(exp.ARMS)


def test_offline_overlay(tmp_path,monkeypatch):
    monkeypatch.setattr(scoring,'DIR',tmp_path)
    for name in ['protocol.json','predictions.json']:
        (tmp_path/name).write_bytes((exp.DIR/name).read_bytes())
    _,labels = exp.frozen()
    original=labels[0]
    new=next(x for x in exp.LABELS if x!=original['initial_role'])
    item=dict(relation_id=original['relation_id'],role=new,notes='test')
    path=tmp_path/'review140.json'
    def forbid(*args,**kwargs):
        raise AssertionError('offline score opened a network connection')
    monkeypatch.setattr(httpx.Client,'send',forbid)
    save(path,dict(initial_sha256=exp.LABEL_SHA,decisions=[item]))
    s=scoring.score(path)
    assert s['reviewed']==s['changed']==1 and s['status']=='mixed'
    assert s['records'][0]['role']==new and s['records'][0]['initial']!=new
    assert s['human_subset']['rule']['n']==1 and s['arms']['rule']['n']==140
    assert not (tmp_path/'preliminary.json').exists()
    for invalid in [[item,item],[],[dict(item,role='invalid')],[dict(item,relation_id='unknown')]]:
        save(path,dict(initial_sha256=exp.LABEL_SHA,decisions=invalid))
        with pytest.raises(ValueError):
            scoring.overlay(labels,path)
    save(path,dict(initial_sha256='bad',decisions=[item]))
    with pytest.raises(ValueError):
        scoring.overlay(labels,path)
    save(path,dict(source='ai',initial_sha256=exp.LABEL_SHA,decisions=[item]))
    with pytest.raises(ValueError):
        scoring.overlay(labels,path)


def test_ai_review_is_separate_and_reproducible(tmp_path,monkeypatch):
    _,labels=exp.frozen()
    with pytest.raises(ValueError):
        scoring.overlay(labels,exp.AI_FILE)
    with pytest.raises(ValueError):
        scoring.score(exp.AI_FILE,ai_review=True)
    for name in ['protocol.json','predictions.json']:
        (tmp_path/name).write_bytes((exp.DIR/name).read_bytes())
    def forbid(*args,**kwargs):
        raise AssertionError('network request in offline rescore')
    monkeypatch.setattr(httpx.Client,'send',forbid)
    monkeypatch.setattr(scoring,'DIR',tmp_path)
    s=scoring.score(ai_review=True)
    assert s==json.loads((exp.DIR/'ai_reviewed.json').read_bytes())
    assert s['reviewed']==s['changed']==0 and not s['human_subset']
    assert s['status']=='ai_reviewed' and s['outstanding']==52
    assert not (tmp_path/'reviewed.json').exists() and not (tmp_path/'preliminary.json').exists()
    assert (s['ai_count'],s['ai_changed'],s['ai_uncertain'],s['ai_flagged'])==(140,23,19,34)
    original=json.loads((exp.DIR/'preliminary.json').read_bytes())
    assert s['predictions_sha256']==original['predictions_sha256']
    for a,b in zip(s['records'],original['records']):
        assert a['id']==b['id'] and not a['reviewed'] and a['ai_reason']
        assert a['initial']==b['role'] and a['predictions']==b['predictions']
    assert all(not r['人工复核'] and r['AI 辅助复核']==r['评分标签']
               for r in exp.read_csv(tmp_path/'ai_reviewed.csv'))
    for k in ['F11','P11']:
        worst=0
        for r in s['records']:
            p=r['predictions']
            t=p['rule'] if r['ai_uncertain'] or r['initial']!=r['role'] else r['role']
            worst+=int(t==p[k])-int(t==p['rule'])
        assert s['sensitivity'][k]['min_lead']==worst
    monkeypatch.setattr(exp,'AI_FILE',tmp_path/'ai_reviewed.json')
    with pytest.raises(ValueError):
        exp.ai_labels(s['snapshot_id'],labels)
