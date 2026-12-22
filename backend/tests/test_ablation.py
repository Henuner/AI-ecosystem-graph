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
