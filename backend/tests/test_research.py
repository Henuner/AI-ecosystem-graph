import json

from backend.aieco.research import DATA, compare_sources, network, signals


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

