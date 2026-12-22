import copy
import json

import pytest
from fastapi.testclient import TestClient

from backend.aieco.app import create_app
from backend.aieco.database import ROOT, session_factory
from backend.aieco.expand import data_mentions
from backend.aieco.review import adjudicate
from backend.aieco.service import import_snapshot


def test_multiline_and_conflicting_mentions():
    lines = ['[Data](https://huggingface.co/datasets/org/LongSet)', 'Introduction',
             'We utilized the training set from LongSet.', '',
             'We trained on and evaluated on https://huggingface.co/datasets/org/Other']
    rows = list(data_mentions(lines, ['']*len(lines)))
    assert rows[0][:5] == ('org/LongSet', 'train', 0, 2, True)
    assert not rows[1][4]


def test_course_snapshot_and_path(tmp_path):
    app = create_app(f"sqlite:///{(tmp_path/'course.db').as_posix()}")
    with session_factory(app.state.engine)() as session:
        report = import_snapshot(session, ROOT/'data/course.snapshot.json')
        assert 3000 <= report['entities'] <= 5000
    with TestClient(app) as client:
        snap = client.get('/api/snapshot').json()
        assert snap['counts']['pending'] > 0
        assert snap['run']['quality']['roles']['uses_dataset'] > 4
        assert snap['run']['quality']['isolated_original'] < 120
        items = client.get('/api/entities/model-bge-m3/relations').json()['items']
        assert all(r['review_status']=='reviewed' for r in items)
        target = next(r for r in items if r['neighbor']['external_id']=='Shitao/bge-m3-data')
        assert target['dataset_usage']=='train'
        proof = client.get('/api/relations/'+target['id']+'/evidence').json()
        assert any('Fine-tuning data used by bge-m3' in e['excerpt'] for e in proof['items'])
        tool = next(r for r in items if r['neighbor']['external_id']=='FlagOpen/FlagEmbedding')
        params = dict(start=target['target_id'],end=tool['target_id'])
        path = client.get('/api/path',params=params).json()
        assert path['found'] and len(path['edges'])==2
        assert all(r['review_status']=='reviewed' and r['role']!='reference' for r in path['edges'])
        assert client.get('/api/path',params=dict(params,end='missing')).status_code==404
        same = client.get('/api/path',params=dict(params,end=params['start'])).json()
        assert same['found'] and not same['edges']
        stats = client.get('/api/analysis').json()['stars_correlation']
        assert stats['support_threshold'] >= stats['median_support']
    app.state.engine.dispose()


def test_review_preserves_history():
    sample = json.loads((ROOT/'data/seed.snapshot.json').read_bytes())
    rel = copy.deepcopy(next(r for r in sample['relations'] if r['review_status']=='pending'))
    decision = dict(relation_id=rel['id'],gold_role='none',notes='仅为兼容示例')
    with pytest.raises(ValueError):
        adjudicate(sample,[dict(decision,notes='')])
    assert adjudicate(sample,[decision])==1
    assert not any(e['relation_id']==rel['id'] for e in sample['evidence'])
    assert sample['run']['adjudications'][0]['previous']==rel

