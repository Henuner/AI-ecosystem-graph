import csv
import json

import httpx
import pytest

from backend.aieco.llm import CloudClassifier, Settings
from backend.aieco.experiment import compare


@pytest.fixture
def provider(monkeypatch):
    for key, value in {
        'LLM_BASE_URL': 'https://example.invalid/v1',
        'LLM_MODEL': 'test-model',
        'LLM_API_KEY': 'test-placeholder',
        'LLM_MAX_CALLS': '2',
    }.items():
        monkeypatch.setenv(key, value)


@pytest.fixture
def labels(tmp_path):
    path = tmp_path / 'examples.csv'
    with path.open('w', encoding='utf-8', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['relation_id', 'target_name', 'section', 'excerpt', 'gold_role'])
        writer.writerow(['1', 'a/b', 'Usage', 'See https://github.com/a/b', 'reference'])
        writer.writerow(['2', 'c/d', 'Details', 'git clone https://github.com/c/d', 'implementation'])
    return path


def test_dotenv_precedence_and_hard_cap(tmp_path, monkeypatch):
    for name in ('LLM_MODEL','LLM_BASE_URL','LLM_API_KEY','LLM_MAX_CALLS'):
        monkeypatch.delenv(name, raising=False)
    config = tmp_path/'test.env'
    config.write_text('LLM_BASE_URL=https://example.invalid/v1/chat/completions\n'
                      'LLM_MODEL=test\nLLM_API_KEY="local-placeholder"\nLLM_MAX_CALLS=3\n',
                      encoding='utf-8-sig')
    settings = Settings.read(20, path=config)
    assert settings.limit == 3 and settings.base == 'https://example.invalid/v1'
    assert 'local-placeholder' not in repr(settings)
    monkeypatch.setenv('LLM_API_KEY', 'process-placeholder')
    with pytest.raises(ValueError):
        Settings.read(1, path=config)


def test_identical_predictions_reused_without_new_requests(provider, labels, tmp_path):
    checkpoint = tmp_path/'resume.json'
    def handler(req):
        msg = json.loads(req.content)['messages'][1]['content']
        assert 'gold_role' not in msg and 'test-placeholder' not in msg
        prediction = 'implementation' if 'git clone' in msg else 'reference'
        return httpx.Response(200, json={
            'choices':[{'message':{'content':json.dumps({'roles':[prediction]})}}],
            'usage':{'total_tokens':13},
        })
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        first=compare(labels,CloudClassifier(client=client),checkpoint=checkpoint,workers=2)
        again=compare(labels,CloudClassifier(client=client),checkpoint=checkpoint)
    assert first['new_calls']==2 and again['new_calls']==0 and again['cached']==2
    assert first['arms']['hybrid']['requests']==1 and first['arms']['model']['requests']==2
    assert first['tokens']['total_tokens']==26
    assert first['model']==again['model'] and first['model']['accuracy']==1
    assert 'test-placeholder' not in checkpoint.read_text(encoding='utf8')


def test_failed_first_request_stops_batch(provider,labels):
    with httpx.Client(transport=httpx.MockTransport(lambda req: httpx.Response(401))) as client:
        report=compare(labels,CloudClassifier(client=client))
    assert report['new_calls']==1 and report['hybrid'] is None and report['model'] is None
    assert [r['status'] for r in report['records']]==['http_401','not_run']


def test_strict_json_and_invalid_labels(provider, monkeypatch):
    monkeypatch.setenv('LLM_BASE_URL','https://api.deepseek.com')
    def handler(req):
        body=json.loads(req.content)
        assert body['response_format']=={'type':'json_object'}
        assert body['thinking']=={'type':'disabled'}
        return httpx.Response(200,json={'choices':[{'message':{'content':'{"roles":["invalid"]}'}}]})
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        classifier=CloudClassifier(client=client)
        assert classifier('ctx','test','url','a/b') is None
        assert classifier.reason=='ValueError'



def test_repeated_inputs_share_one_invoice_but_keep_both_labels(provider, labels):
    with labels.open('a',encoding='utf-8',newline='') as f:
        csv.writer(f).writerow(['3','a/b','Usage','See https://github.com/a/b','reference'])
    def handler(req):
        return httpx.Response(200,json={'choices':[{'message':{'content':'{"label":4}'}}]})
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        result=compare(labels,CloudClassifier(client=client))
    assert result['new_calls']==2 and result['success']==3
    assert result['arms']['hybrid']['requests']==1 and result['routed']==2
    assert result['correct']['model']==2


def test_published_report_consistency():
    from backend.aieco.experiment import DATA, load_rows
    from backend.aieco.evaluation import evaluate_predictions
    from backend.aieco.llm import LABELS
    report = json.loads((DATA/'comparison.json').read_bytes())
    if report.get('source') != 'gold_200.csv' or not report.get('model'):
        pytest.skip('A different report is currently selected')
    labels = {rid:gold for rid,repo,section,text,gold in load_rows(DATA/'gold_200.csv')}
    records = report['records']
    assert len(labels) == len(records) == 196
    assert all(row['hybrid']==(row['model'] if row['routed'] else row['rule']) for row in records)
    for name in ('rule','hybrid','model'):
        truth = [labels[row['id']] for row in records]
        actual = [row[name] for row in records]
        assert report[name] == evaluate_predictions(truth,actual,labels=list(LABELS))
