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


def test_review_preserves_history():
    sample = json.loads((ROOT/'data/seed.snapshot.json').read_bytes())
    rel = copy.deepcopy(next(r for r in sample['relations'] if r['review_status']=='pending'))
    decision = dict(relation_id=rel['id'],gold_role='none',notes='仅为兼容示例')
    with pytest.raises(ValueError):
        adjudicate(sample,[dict(decision,notes='')])
    assert adjudicate(sample,[decision])==1
    assert not any(e['relation_id']==rel['id'] for e in sample['evidence'])
    assert sample['run']['adjudications'][0]['previous']==rel

