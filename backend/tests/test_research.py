import csv
import json
from pathlib import Path

import httpx
import pytest

from backend.aieco.evaluation import evaluate_hybrid_routing
from backend.aieco.experiment import CloudClassifier, compare
from backend.aieco.research import DATA, compare_sources, network, signals


def make_labels(path, gold='reference', prediction='uses_dataset'):
    with path.open('w',encoding='utf-8',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['relation_id','section','excerpt','target_name','predicted_role','gold_role'])
        writer.writerow(['repo-1','Usage','See https://github.com/demo/tool','demo/tool',prediction,gold])
        writer.writerow(['repo-2','Details','git clone https://github.com/demo/other','demo/other','','implementation'])
    return path


def test_no_leak_from_labels(tmp_path):
    labels=make_labels(tmp_path/'gold.csv',gold='uses_dataset')
    seen=[]
    def classify(context,section,url,slug):
        seen.append((context,url))
        return ['reference'],'example'
    report=evaluate_hybrid_routing(labels,True,llm_fn=classify)
    assert seen==[('See https://github.com/demo/tool','https://github.com/demo/tool')]
    assert report['confusion_matrix']['uses_dataset']['reference']==1
    report=evaluate_hybrid_routing(make_labels(labels),True,llm_fn=classify)
    assert report['accuracy']==1


def test_comparison_budget_fallback_and_redaction(tmp_path,monkeypatch):
    labels=make_labels(tmp_path/'test.csv')
    for k,v in [('LLM_MODEL','test'),('LLM_API_KEY','test-only-placeholder'),('LLM_BASE_URL','https://example.invalid/v1')]:
        monkeypatch.setenv(k,v)
    def handler(req):
        prompt=json.loads(req.content)['messages'][1]['content']
        assert 'gold_role' not in prompt and 'uses_dataset' not in prompt
        if 'other' in prompt:
            return httpx.Response(503)
        return httpx.Response(200,json={'choices':[{'message':{'content':'{"roles":["reference"]}'}}],
                                        'usage':{'total_tokens':15}})
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        model=CloudClassifier(1,client=client)
        with pytest.raises(ValueError):
            compare(labels,model)
        assert model.calls==0
        result=compare(labels,CloudClassifier(2,client=client))
    assert result['model'] is None and result['hybrid']['accuracy']==1
    assert result['calls']==2 and result['success']==1 and result['tokens']['total_tokens']==15
    assert 'test-only-placeholder' not in json.dumps(result)
    offline=compare(labels)
    assert offline['calls']==0 and offline['hybrid'] is None and offline['model'] is None


def test_panel_and_network_reproducible():
    source=json.loads((DATA/'course.snapshot.json').read_bytes())
    report=json.loads((DATA/'research.json').read_bytes())
    assert compare_sources(source)==report['experiment']
    assert network(source)==report['network']
    n=report['experiment']['counts']
    assert len(n)==3 and n[0] <= n[1] <= n[2]
    rows={e['name']:e for e in report['network']}
    assert rows['jonatasgrosman/huggingsound']['organizations']==1
    assert rows['jonatasgrosman/huggingsound']['watch']
    assert list(signals('import unknown_tool','README.md'))==[]
    assert next(signals('sentence-transformers>=3','requirements.txt'))[:2]==(
        'huggingface/sentence-transformers','requirement')

