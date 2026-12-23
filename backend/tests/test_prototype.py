import copy
import csv
import json
from pathlib import Path
import httpx
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select
from backend.aieco.app import create_app
from backend.aieco.database import ROOT, Entity, make_engine, session_factory
from backend.aieco.service import import_snapshot
from backend.aieco.collector import (
    aggregate_card_links,
    audit_readme_links,
    candidate_links,
    classify_link_hybrid,
    classify_link_role,
    classify_link_with_confidence,
    guess_roles,
    normalize_github,
)
from backend.aieco.evaluation import (
    compute_cohens_kappa,
    evaluate_hybrid_routing,
    evaluate_link_recall,
    evaluate_predictions,
    export_annotation_template,
    export_link_recall_audit,
    load_csv_labels,
)


@pytest.fixture()
def prototype(tmp_path):
    url = f'sqlite:///{(tmp_path / "test.db").as_posix()}'
    engine = make_engine(url)
    factory = session_factory(engine)
    with factory() as session:
        import_snapshot(session, ROOT / 'data/seed.snapshot.json')
    app = create_app(url)
    with TestClient(app) as client:
        yield client, factory
    app.state.engine.dispose()
    engine.dispose()


def test_snapshot_and_search(prototype):
    client, _ = prototype
    snapshot = client.get('/api/snapshot').json()
    assert snapshot['counts'] == {'model': 10, 'dataset': 5, 'repository': 12, 'relations': 38, 'reviewed': 36, 'pending': 2}
    search = client.get('/api/entities', params={'q': 'BAAI/bge-m3', 'kind': 'model'}).json()
    assert search['items'][0]['id'] == 'model-bge-m3'
    assert client.get('/api/entities', params={'q': 'no-such-resource'}).json()['total'] == 0


def test_filter_options_match_catalog(prototype):
    client, factory = prototype
    facets = client.get('/api/snapshot').json()['facets']
    options = facets['namespaces_by_task']
    with factory() as session:
        entities = session.scalars(select(Entity)).all()
        assert facets['tasks'] == sorted({e.task for e in entities if e.task})
        assert facets['namespaces'] == sorted({e.namespace for e in entities if e.namespace})
        for kind, by_task in options.items():
            rows = [e for e in entities if e.kind == kind]
            assert set(by_task) == {e.task or '' for e in rows}
            for task, publishers in by_task.items():
                assert publishers == sorted({e.namespace for e in rows if (e.task or '') == task and e.namespace})


def test_bidirectional_relationships_and_role_filter(prototype):
    client, _ = prototype
    forward = client.get('/api/entities/model-bge-m3/relations', params={'role': 'training_tool'}).json()['items']
    selected = next(r for r in forward if r['target_id'] == 'repository-flagembedding')
    backward = client.get('/api/entities/repository-flagembedding/relations', params={'role': 'training_tool'}).json()['items']
    reverse = next(r for r in backward if r['id'] == selected['id'])
    assert selected['neighbor']['id'] == 'repository-flagembedding'
    assert reverse['neighbor']['id'] == 'model-bge-m3'
    assert all(r['role'] == 'training_tool' for r in forward + backward)


def test_support_is_deduplicated_and_excludes_reference_pending(prototype):
    client, _ = prototype
    relations = client.get('/api/entities/repository-flagembedding/relations').json()['items']
    all_model_roles = [r for r in relations if r['source_id'] == 'model-bge-m3']
    assert {'implementation', 'training_tool', 'evaluation_tool'} <= {r['role'] for r in all_model_roles}
    eligible = {r['source_id'] for r in relations if r['role'] in {'implementation', 'training_tool', 'evaluation_tool'}}
    row = next(r for r in client.get('/api/analysis').json()['repositories'] if r['id'] == 'repository-flagembedding')
    assert row['support_count'] == len(eligible)
    assert row['support_count'] < len(relations)
    pending_repos = ['repository-pyvespa', 'repository-pymilvus']
    for r in client.get('/api/analysis').json()['repositories']:
        if r['id'] in pending_repos:
            assert r['support_count'] == 0


def test_graph_filters_pending_and_truncation(prototype):
    client, _ = prototype
    graph = client.get('/api/graph', params={'center_id': 'model-bge-m3', 'role': 'training_tool'}).json()
    assert graph['edges'] and all(r['role'] == 'training_tool' for r in graph['edges'])
    ids = {n['id'] for n in graph['nodes']}
    assert all(r['source_id'] in ids and r['target_id'] in ids for r in graph['edges'])
    reviewed = client.get('/api/graph').json()
    all_relations = client.get('/api/graph', params={'review_status': 'all'}).json()
    assert len(all_relations['edges']) == len(reviewed['edges']) + 2
    short = client.get('/api/graph', params={'limit': 2}).json()
    assert short['truncated'] and short['total_nodes'] == 27 and len(short['nodes']) == 2
    assert all(r['source_id'] in {n['id'] for n in short['nodes']} and r['target_id'] in {n['id'] for n in short['nodes']} for r in short['edges'])


def test_evidence_has_revision_and_literal_source(prototype):
    client, _ = prototype
    evidence = client.get('/api/relations/relation-001/evidence').json()
    assert evidence['source']['id'] == 'model-bge-m3'
    seed = json.loads((ROOT / 'data/seed.snapshot.json').read_text(encoding='utf-8'))
    snaps = {s['id']: s for s in seed['snapshots']}
    for item in evidence['items']:
        snap = snaps[item['snapshot_id']]
        text = (ROOT / snap['raw_path']).read_text(encoding='utf-8')
        assert item['excerpt'] in '\n'.join(text.splitlines()[item['line_start']-1:item['line_end']])
        assert item['revision'] and item['source_url'].startswith('https://')


def test_reimport_is_idempotent_and_invalid_data_preserves_database(prototype, tmp_path):
    client, factory = prototype
    before = client.get('/api/snapshot').json()['counts']
    with factory() as session:
        import_snapshot(session, ROOT / 'data/seed.snapshot.json')
    assert client.get('/api/snapshot').json()['counts'] == before
    broken = json.loads((ROOT / 'data/seed.snapshot.json').read_text(encoding='utf-8'))
    broken['evidence'][0]['excerpt'] = 'invented evidence does not exist'
    path = tmp_path / 'invalid.json'
    path.write_text(json.dumps(broken), encoding='utf-8')
    with factory() as session, pytest.raises(ValueError, match='Evidence does not match'):
        import_snapshot(session, path)
    assert client.get('/api/snapshot').json()['counts'] == before


def test_missing_fields_and_no_association_are_preserved(prototype):
    client, factory = prototype
    assert client.get('/api/entities/dataset-ai2-arc/relations').json()['total'] == 0
    with factory() as session:
        e = session.get(Entity, 'repository-flagembedding')
        e.meta = {**e.meta, 'stars': None}
        session.commit()
    row = next(r for r in client.get('/api/analysis').json()['repositories'] if r['id'] == 'repository-flagembedding')
    assert row['metadata']['stars'] is None


def test_invalid_requests_and_offline_api(prototype, monkeypatch):
    client, _ = prototype
    assert client.get('/api/entities/missing').status_code == 404
    assert client.get('/api/graph', params={'kind': 'invalid'}).status_code == 422
    assert client.get('/api/entities', params={'page': 0}).status_code == 422
    def no_network(*args, **kwargs):
        raise AssertionError('Offline reads must not contact external servers')
    monkeypatch.setattr(httpx.HTTPTransport, 'handle_request', no_network)
    for url in ['/api/snapshot', '/api/entities', '/api/graph', '/api/analysis', '/api/relations/relation-001/evidence']:
        assert client.get(url).status_code == 200


@pytest.mark.parametrize('url,expected', [
    ('https://github.com/FlagOpen/FlagEmbedding/tree/master/path', 'FlagOpen/FlagEmbedding'),
    ('git+https://github.com/FlagOpen/FlagEmbedding.git', 'FlagOpen/FlagEmbedding'),
    ('git@github.com:FlagOpen/FlagEmbedding.git', 'FlagOpen/FlagEmbedding'),
    ('https://raw.githubusercontent.com/FlagOpen/FlagEmbedding/master/README.md', 'FlagOpen/FlagEmbedding'),
    ('https://github.com/topics/ai', None), ('https://github.com/FlagOpen', None),
    ('https://github.com.example.org/FlagOpen/FlagEmbedding', None),
])
def test_normalization(url, expected):
    assert normalize_github(url) == expected


def test_parser_covers_reference_links_and_code():
    source = '[Implementation][repo]\n\n[repo]: https://github.com/org/code\n\n```sh\ngit clone https://github.com/org/code.git\n```'
    candidates = candidate_links(source)
    assert any(c['slug'] == 'org/code' for c in candidates)
    assert any(c['line'] == 6 and 'git clone' in c['excerpt'] for c in candidates)


def test_section_aware_links_and_multi_role():
    source = (
        '# Model Card\n'
        '## Usage\n'
        '### Fine-tuning and Evaluation\n'
        '```bash\n'
        '# ignore heading inside code\n'
        'git clone https://github.com/FlagOpen/FlagEmbedding.git\n'
        '```\n'
        'See https://github.com/FlagOpen/FlagEmbedding for benchmark evaluation.\n'
    )
    candidates = candidate_links(source)
    assert len(candidates) >= 2
    assert all(c['section'] == 'Model Card > Usage > Fine-tuning and Evaluation' for c in candidates)
    roles = guess_roles('git clone and benchmark evaluation', candidates[0]['section'])
    assert roles == ['implementation', 'training_tool', 'evaluation_tool']


def test_evaluation_kappa_and_metrics(tmp_path):
    kappa = compute_cohens_kappa(
        ['implementation', 'training_tool', 'reference', 'evaluation_tool'],
        ['implementation', 'training_tool', 'reference', 'implementation'],
    )
    assert kappa['n'] == 4
    assert kappa['disagreements'] == 1
    assert 0.0 < kappa['kappa'] < 1.0

    metrics = evaluate_predictions(
        ['implementation', 'training_tool', 'evaluation_tool', 'reference'],
        ['implementation', 'training_tool', 'implementation', 'reference'],
        labels=['implementation', 'training_tool', 'evaluation_tool', 'reference'],
    )
    assert metrics['n'] == 4
    assert metrics['accuracy'] == 0.75
    assert metrics['per_class']['training_tool']['f1'] == 1.0
    assert metrics['confusion_matrix']['evaluation_tool']['implementation'] == 1

    csv_path = tmp_path / 'anno.csv'
    export_res = export_annotation_template(ROOT / 'data/seed.snapshot.json', csv_path, sample_size=5)
    assert export_res['exported'] == 5
    loaded = load_csv_labels(csv_path, label_col='predicted_role')
    assert not loaded  # blind export never includes classifier answers
    export_annotation_template(ROOT / 'data/seed.snapshot.json', csv_path, sample_size=5, include_predictions=True)
    assert len(load_csv_labels(csv_path,label_col='predicted_role')) == 5


def test_analysis_deep_metrics_and_sensitivity(prototype):
    client, _ = prototype
    base = client.get('/api/analysis').json()
    assert 'stars_correlation' in base
    assert 'maintenance_summary' in base
    corr = base['stars_correlation']
    assert corr['count'] >= 3
    assert isinstance(corr['spearman_rho'], float)
    assert isinstance(corr['log_pearson_r'], float)
    assert 'quadrant_counts' in corr

    flag = next(r for r in base['repositories'] if r['id'] == 'repository-flagembedding')
    assert flag['effective_support'] == flag['support_count'] == 7
    assert flag['org_count'] >= 2
    assert flag['tasks'] and flag['organizations']
    assert flag['maintenance_status'] in {'active', 'moderate', 'stale', 'archived', 'unknown'}
    assert flag['quadrant'] in {'core_hub', 'hidden_gem', 'star_heavy', 'niche'}

    with_ref = client.get('/api/analysis', params={'include_reference': 'true'}).json()
    flag_ref = next(r for r in with_ref['repositories'] if r['id'] == 'repository-flagembedding')
    assert flag_ref['support_count'] == 7
    assert flag_ref['effective_support'] >= flag['effective_support']

    by_org = client.get('/api/analysis', params={'dedup_by_org': 'true'}).json()
    flag_org = next(r for r in by_org['repositories'] if r['id'] == 'repository-flagembedding')
    assert flag_org['effective_support'] == flag['org_count']
    assert flag_org['effective_support'] < flag['support_count']


def test_v2_classifier_excerpt_first_and_noise_filtering():
    assert classify_link_role('See [Contributing](https://github.com/huggingface/hub/blob/main/CONTRIBUTING.md#how-to-contribute)', '', 'Model Card') == 'none'
    assert classify_link_role('Thanks to [Tevatron](https://github.com/texttron/tevatron) for baseline', '', 'Model Card > Acknowledgements') == 'reference'
    assert classify_link_role('Fine-tune using [TRL training script](https://github.com/huggingface/trl)', '', 'Usage > Fine-tuning') == 'training_tool'
    assert classify_link_role('Run benchmark with [lm-eval](https://github.com/EleutherAI/lm-evaluation-harness)', '', 'Evaluation') == 'evaluation_tool'
    assert classify_link_role('- **Repository:** https://github.com/FlagOpen/FlagEmbedding', '', 'Model Details') == 'implementation'


def test_full_snapshot_import_and_global_backbone(tmp_path):
    url = f'sqlite:///{(tmp_path / "full_test.db").as_posix()}'
    engine = make_engine(url)
    factory = session_factory(engine)
    with factory() as session:
        import_snapshot(session, ROOT / 'data/full.reviewed.snapshot.json')
    app = create_app(url)
    try:
        with TestClient(app) as client:
            snap = client.get('/api/snapshot').json()
            assert snap['counts'] == {'model': 468, 'dataset': 182, 'repository': 440, 'relations': 718, 'reviewed': 718, 'pending': 0}

            graph = client.get('/api/graph', params={'limit': 56}).json()
            assert len(graph['nodes']) <= 56
            assert len(graph['edges']) > 0
            node_ids = {n['id'] for n in graph['nodes']}
            assert all(e['source_id'] in node_ids and e['target_id'] in node_ids for e in graph['edges'])

            analysis = client.get('/api/analysis').json()
            assert analysis['stars_correlation']['count'] == 440
            assert isinstance(analysis['stars_correlation']['spearman_rho'], float)
            assert analysis['maintenance_summary']['active'] > 0
    finally:
        app.state.engine.dispose()
        engine.dispose()


def test_local_graph_matches_catalog_and_keeps_full_degrees(prototype):
    client, _ = prototype
    catalog = client.get('/api/entities?page_size=100').json()['items']
    full = client.get('/api/graph?review_status=all').json()
    for node in catalog:
        key = node['id']
        graph = client.get('/api/graph', params={'center_id':key,'review_status':'all'}).json()
        expected = {r['id'] for r in full['edges'] if key in (r['source_id'],r['target_id'])}
        assert {r['id'] for r in graph['edges']} == expected
        for item in graph['nodes']:
            original = next(e for e in catalog if e['id']==item['id'])
            assert item['neighbor_count']==original['neighbor_count']
    by_degree = client.get('/api/entities?sort=connections&page_size=100').json()['items']
    assert [e['neighbor_count'] for e in by_degree]==sorted(
        [e['neighbor_count'] for e in catalog],reverse=True)
    assert client.get('/api/entities?page=9999').json()['items']==[]


def test_v2_confidence_and_hybrid_routing():
    high = classify_link_with_confidence('- **Repository:** https://github.com/FlagOpen/FlagEmbedding', '', 'Model Details')
    assert high['role'] == 'implementation' and high['tier'] == 'high' and high['confidence'] >= 0.8

    low = classify_link_with_confidence('Check [our repo](https://github.com/org/demo) for examples.', '', 'Usage')
    assert low['role'] == 'implementation' and low['tier'] == 'low' and low['confidence'] < 0.75

    calls = []

    def mock_llm(context, section, url, slug):
        calls.append(slug)
        return ['reference'], 'LLM mock reclassified boundary sample.'

    # High confidence skips LLM completely
    res_high = classify_link_hybrid(
        '- **Repository:** https://github.com/FlagOpen/FlagEmbedding',
        '',
        'Model Details',
        use_llm=True,
        confidence_threshold=0.75,
        llm_fn=mock_llm,
    )
    assert res_high['method'] == 'rule' and not res_high['routed_to_llm'] and calls == []

    # Low confidence routes to LLM
    res_low = classify_link_hybrid(
        'Check [our repo](https://github.com/org/demo) for examples.',
        '',
        'Usage',
        slug='org/demo',
        use_llm=True,
        confidence_threshold=0.75,
        llm_fn=mock_llm,
    )
    assert res_low['method'] == 'llm' and res_low['routed_to_llm'] and res_low['primary_role'] == 'reference' and calls == ['org/demo']

    # Failed LLM call falls back cleanly to rule prediction
    res_fallback = classify_link_hybrid(
        'Check [our repo](https://github.com/org/demo) for examples.',
        '',
        'Usage',
        slug='org/demo',
        use_llm=True,
        confidence_threshold=0.75,
        llm_fn=lambda *_: None,
    )
    assert res_fallback['method'] == 'rule' and res_fallback['llm_fallback'] and res_fallback['primary_role'] == 'implementation'


def test_hybrid_eval_on_gold_200():
    report = evaluate_hybrid_routing(ROOT / 'data/gold_200.csv', use_llm=False, confidence_threshold=0.75)
    assert report['accuracy'] >= 0.88
    assert report['macro_f1'] >= 0.89
    assert report['calibration']['high_confidence']['accuracy'] > report['calibration']['low_confidence']['accuracy']
    assert report['routing']['llm_saved_ratio'] > 0.5


def test_link_recall_audit_and_html_single_quote(tmp_path):
    html_readme = (
        "# Model Card\n"
        "Official repo: <a href='https://github.com/org/single-quote-repo'>GitHub</a>\n"
        "Project page: https://org.github.io/demo-project/\n"
        "Mirror: https://gitlab.com/org/mirror-repo\n"
    )
    links = candidate_links(html_readme)
    assert any(c['slug'] == 'org/single-quote-repo' for c in links)

    audit = audit_readme_links(html_readme)
    assert audit['extracted_slugs'] == ['org/single-quote-repo']
    assert audit['nonstandard']['github_io_pages']
    assert audit['nonstandard']['other_git_hosts']

    raw_dir = tmp_path / 'raw'
    raw_dir.mkdir()
    (raw_dir / 'model-a.README.md').write_text(html_readme, encoding='utf-8')
    (raw_dir / 'model-b.README.md').write_text('# Empty Card\nNo links here.\n', encoding='utf-8')
    (raw_dir / 'model-c.README.md').write_text('Repo: https://github.com/org/c-repo\n', encoding='utf-8')

    out_csv = tmp_path / 'recall_audit.csv'
    exp = export_link_recall_audit(raw_dir, out_csv, sample_size=3, seed=42)
    assert exp['exported'] == 3
    assert exp['corpus_stats']['with_github_io'] == 1

    # Simulate completed human audit on 2 rows
    rows = list(csv.DictReader(out_csv.open('r', encoding='utf-8-sig')))
    for r in rows:
        if r['readme_file'] == 'model-a.README.md':
            r['gold_slugs'] = 'org/single-quote-repo; org/missed-io'
            r['missed_slugs'] = 'org/missed-io'
            r['missed_reason'] = 'github_io_indirect'
        elif r['readme_file'] == 'model-c.README.md':
            r['gold_slugs'] = 'org/c-repo'
    with out_csv.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    scored = evaluate_link_recall(out_csv)
    assert scored['audited_readmes'] == 2
    assert scored['tp'] == 2 and scored['fp'] == 0 and scored['fn'] == 1
    assert scored['precision'] == 1.0
    assert scored['recall'] == round(2 / 3, 4)
    assert scored['missed_by_reason'] == {'github_io_indirect': 1}


def test_multi_label_evidence_aggregation_and_import(tmp_path):
    mentions = [
        {
            'source_id': 'model-demo',
            'snapshot_id': 'snap-model-demo',
            'source_url': 'https://huggingface.co/org/demo/blob/rev1/README.md',
            'line': 12,
            'url': 'https://github.com/org/toolkit',
            'slug': 'org/toolkit',
            'section': 'Usage',
            'excerpt': 'Install with `git clone https://github.com/org/toolkit.git` for inference.',
            'context': 'Install with `git clone https://github.com/org/toolkit.git` for inference.',
        },
        {
            'source_id': 'model-demo',
            'snapshot_id': 'snap-model-demo',
            'source_url': 'https://huggingface.co/org/demo/blob/rev1/README.md',
            'line': 28,
            'url': 'https://github.com/org/toolkit',
            'slug': 'org/toolkit',
            'section': 'Deployment',
            'excerpt': 'Official repository implementation: https://github.com/org/toolkit',
            'context': 'Official repository implementation: https://github.com/org/toolkit',
        },
        {
            'source_id': 'model-demo',
            'snapshot_id': 'snap-model-demo',
            'source_url': 'https://huggingface.co/org/demo/blob/rev1/README.md',
            'line': 44,
            'url': 'https://github.com/org/toolkit',
            'slug': 'org/toolkit',
            'section': 'Fine-tuning',
            'excerpt': 'See our training script at https://github.com/org/toolkit',
            'context': 'See our training script at https://github.com/org/toolkit',
        },
    ]
    rels, evs = aggregate_card_links('model-demo', 'repo-toolkit', mentions)
    assert {r['role'] for r in rels} == {'implementation', 'training_tool'}
    impl = next(r for r in rels if r['role'] == 'implementation')
    train = next(r for r in rels if r['role'] == 'training_tool')
    assert impl['confidence'] == 0.96
    assert impl['is_primary'] is True
    assert train['is_primary'] is False
    assert sum(1 for e in evs if e['relation_id'] == impl['id']) == 2
    assert len({e['id'] for e in evs}) == len(evs)

    for r in rels:
        r['review_status'] = 'reviewed'
    snap_payload = {
        'run': {'id': 'test-multi-ev', 'collected_at': '2026-12-07T00:00:00Z', 'description': 'test', 'failures': []},
        'entities': [
            {'id': 'model-demo', 'kind': 'model', 'external_id': 'org/demo', 'name': 'demo', 'namespace': 'org', 'task': 'text-generation', 'description': '', 'url': 'https://huggingface.co/org/demo', 'metadata': {}},
            {'id': 'repo-toolkit', 'kind': 'repository', 'external_id': 'org/toolkit', 'name': 'toolkit', 'namespace': 'org', 'task': '', 'description': '', 'url': 'https://github.com/org/toolkit', 'metadata': {'stars': 100}},
        ],
        'snapshots': [
            {'id': 'snap-model-demo', 'entity_id': 'model-demo', 'revision': 'rev1', 'collected_at': '2026-12-07T00:00:00Z', 'source_url': 'https://huggingface.co/org/demo', 'raw_path': 'data/raw/dummy.md', 'content_hash': None, 'status': 'success'},
            {'id': 'snap-repo-toolkit', 'entity_id': 'repo-toolkit', 'revision': 'rev2', 'collected_at': '2026-12-07T00:00:00Z', 'source_url': 'https://github.com/org/toolkit', 'raw_path': 'data/raw/dummy.json', 'content_hash': None, 'status': 'success'},
        ],
        'relations': rels,
        'evidence': evs,
    }
    snap_file = tmp_path / 'multi.json'
    snap_file.write_text(json.dumps(snap_payload), encoding='utf-8')
    url = f'sqlite:///{(tmp_path / "multi.db").as_posix()}'
    engine = make_engine(url)
    factory = session_factory(engine)
    with factory() as session:
        import_snapshot(session, snap_file, verify_files=False)
    app = create_app(url)
    try:
        with TestClient(app) as client:
            ev_resp = client.get(f"/api/relations/{impl['id']}/evidence").json()
            assert len(ev_resp['items']) == 2
            assert ev_resp['relation']['confidence'] == 0.96
            assert ev_resp['relation']['is_primary'] is True
    finally:
        app.state.engine.dispose()
        engine.dispose()
