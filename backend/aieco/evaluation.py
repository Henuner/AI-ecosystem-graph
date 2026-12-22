"""Annotation export, inter-annotator agreement (Cohen's Kappa), and classification evaluation."""
from __future__ import annotations

import csv
import json
import random
import re
from collections import Counter
from pathlib import Path

DEFAULT_EVAL_LABELS = ['implementation', 'training_tool', 'evaluation_tool', 'reference', 'none']


def export_annotation_template(candidates_path: Path, output_csv: Path, sample_size: int = 200, *, include_predictions=False) -> dict:
    """Export stratified candidate relations from a snapshot JSON into a CSV sheet for blind human annotation."""
    payload = json.loads(candidates_path.read_text(encoding='utf-8'))
    relations = payload.get('relations', []) if isinstance(payload, dict) else []
    entities = payload.get('entities', []) if isinstance(payload, dict) else []
    entity_names = {e['id']: e.get('external_id', e['id']) for e in entities if 'id' in e}
    evidence_by_rel = {}
    for ev in payload.get('evidence', []):
        rid = ev['relation_id']
        if rid not in evidence_by_rel:
            evidence_by_rel[rid] = dict(ev)
        else:
            evidence_by_rel[rid]['excerpt'] += '\n'+ev['excerpt']
    by_role: dict[str, list[dict]] = {}
    for rel in relations:
        by_role.setdefault(rel.get('role', ''), []).append(rel)
    queues = [sorted(items, key=lambda r: r['id']) for _, items in sorted(by_role.items())]
    rows: list[dict] = []
    idx = 0
    while len(rows) < sample_size and any(idx < len(q) for q in queues):
        for q in queues:
            if idx < len(q) and len(rows) < sample_size:
                rows.append(q[idx])
        idx += 1

    output_csv.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        'relation_id',
        'source_id',
        'source_name',
        'target_id',
        'target_name',
        'section',
        'line_start',
        'excerpt',
        'source_url',
        'predicted_role',
        'gold_role',
        'notes',
    ]
    with output_csv.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for rel in rows:
            ev = evidence_by_rel.get(rel['id'], {})
            writer.writerow({
                'relation_id': rel['id'],
                'source_id': rel['source_id'],
                'source_name': entity_names.get(rel['source_id'], rel['source_id']),
                'target_id': rel['target_id'],
                'target_name': entity_names.get(rel['target_id'], rel['target_id']),
                'section': ev.get('section', ''),
                'line_start': ev.get('line_start', ''),
                'excerpt': ev.get('excerpt', ''),
                'source_url': ev.get('source_url', ''),
                'predicted_role': rel.get('role', '') if include_predictions else '',
                'gold_role': '',
                'notes': '',
            })
    return {
        'output': str(output_csv),
        'exported': len(rows),
        'total_candidates': len(relations),
        'role_counts': dict(Counter(r.get('role', '') for r in rows)),
    }


def load_csv_labels(path: Path, id_col: str = 'relation_id', label_col: str = 'gold_role') -> dict[str, str]:
    """Read an annotation CSV and return {id: normalized_label} for non-empty labels."""
    mapping: dict[str, str] = {}
    with path.open('r', encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        for row in reader:
            rid = (row.get(id_col) or '').strip()
            label = (row.get(label_col) or '').strip()
            if rid and label:
                mapping[rid] = label
    return mapping


def compute_cohens_kappa(labels_a: list[str], labels_b: list[str]) -> dict:
    """Compute Cohen's Kappa inter-annotator agreement for two aligned label sequences."""
    if len(labels_a) != len(labels_b):
        raise ValueError('Label sequences must have identical length')
    n = len(labels_a)
    if n == 0:
        return {'n': 0, 'agreement': 0.0, 'expected_agreement': 0.0, 'kappa': 0.0, 'disagreements': 0}
    matches = sum(1 for a, b in zip(labels_a, labels_b) if a == b)
    agreement = matches / n
    counts_a = Counter(labels_a)
    counts_b = Counter(labels_b)
    all_labels = set(counts_a) | set(counts_b)
    expected = sum((counts_a[lbl] / n) * (counts_b[lbl] / n) for lbl in all_labels)
    kappa = 1.0 if expected >= 1.0 else (agreement - expected) / (1.0 - expected)
    return {
        'n': n,
        'agreement': round(agreement, 4),
        'expected_agreement': round(expected, 4),
        'kappa': round(kappa, 4),
        'disagreements': n - matches,
    }


def evaluate_predictions(gold_labels: list[str], pred_labels: list[str], labels: list[str] | None = None) -> dict:
    """Compute accuracy, macro/micro F1, per-class precision/recall/F1, and confusion matrix."""
    if len(gold_labels) != len(pred_labels):
        raise ValueError('Gold and predicted label sequences must have identical length')
    n = len(gold_labels)
    observed = list(dict.fromkeys([*gold_labels, *pred_labels]))
    target_labels = labels if labels is not None else sorted(observed)
    if n == 0:
        return {
            'n': 0,
            'accuracy': 0.0,
            'macro_f1': 0.0,
            'micro_f1': 0.0,
            'per_class': {lbl: {'precision': 0.0, 'recall': 0.0, 'f1': 0.0, 'support': 0} for lbl in target_labels},
            'confusion_matrix': {g: {p: 0 for p in target_labels} for g in target_labels},
        }

    correct = sum(1 for g, p in zip(gold_labels, pred_labels) if g == p)
    accuracy = correct / n
    confusion = {g: {p: 0 for p in target_labels} for g in target_labels}
    for g, p in zip(gold_labels, pred_labels):
        if g not in confusion:
            confusion[g] = {lbl: 0 for lbl in target_labels}
        if p not in confusion[g]:
            confusion[g][p] = 0
        confusion[g][p] += 1

    per_class: dict[str, dict] = {}
    f1_sum = 0.0
    for lbl in target_labels:
        tp = sum(1 for g, p in zip(gold_labels, pred_labels) if g == lbl and p == lbl)
        fp = sum(1 for g, p in zip(gold_labels, pred_labels) if g != lbl and p == lbl)
        fn = sum(1 for g, p in zip(gold_labels, pred_labels) if g == lbl and p != lbl)
        support = tp + fn
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        recall = tp / support if support > 0 else 0.0
        f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) > 0 else 0.0
        per_class[lbl] = {
            'precision': round(precision, 4),
            'recall': round(recall, 4),
            'f1': round(f1, 4),
            'support': support,
        }
        f1_sum += f1

    macro_f1 = f1_sum / len(target_labels) if target_labels else 0.0
    return {
        'n': n,
        'accuracy': round(accuracy, 4),
        'macro_f1': round(macro_f1, 4),
        'micro_f1': round(accuracy, 4),
        'per_class': per_class,
        'confusion_matrix': confusion,
    }


def evaluate_hybrid_routing(
    gold_csv: Path,
    use_llm: bool = False,
    confidence_threshold: float = 0.75,
    llm_fn=None,
) -> dict:
    """Evaluate confidence-gated V2 rules + optional LLM routing on a gold annotation CSV."""
    from .collector import classify_link_hybrid

    gold_labels: list[str] = []
    pred_labels: list[str] = []
    high_pairs: list[tuple[str, str]] = []
    low_pairs: list[tuple[str, str]] = []
    routed_candidates = 0
    llm_called = 0
    llm_succeeded = 0

    with gold_csv.open('r', encoding='utf-8-sig', newline='') as f:
        for row in csv.DictReader(f):
            gold = (row.get('gold_role') or '').strip()
            if not gold:
                continue
            section = (row.get('section') or '').strip()
            excerpt = row.get('excerpt') or ''
            target_name = (row.get('target_name') or '').strip()

            if 'YAML Frontmatter (datasets)' in section:
                pred = 'uses_dataset'
                needs_llm = False
                conf = 1.0
            else:
                res = classify_link_hybrid(
                    excerpt=excerpt,
                    context=excerpt,
                    section=section,
                    url='https://github.com/'+target_name,
                    slug=target_name,
                    use_llm=use_llm,
                    confidence_threshold=confidence_threshold,
                    llm_fn=llm_fn,
                )
                pred = res['primary_role']
                needs_llm = res['needs_llm']
                conf = res['confidence'] if res['confidence'] is not None else 0.0
                if needs_llm:
                    routed_candidates += 1
                if res['routed_to_llm']:
                    llm_called += 1
                    if res['method'] == 'llm':
                        llm_succeeded += 1

            gold_labels.append(gold)
            pred_labels.append(pred)
            if conf >= confidence_threshold:
                high_pairs.append((gold, pred))
            else:
                low_pairs.append((gold, pred))

    overall = evaluate_predictions(gold_labels, pred_labels)
    total = len(gold_labels)
    high_acc = (sum(1 for g, p in high_pairs if g == p) / len(high_pairs)) if high_pairs else 0.0
    low_acc = (sum(1 for g, p in low_pairs if g == p) / len(low_pairs)) if low_pairs else 0.0
    llm_saved_ratio = ((total - routed_candidates) / total) if total > 0 else 0.0

    return {
        **overall,
        'routing': {
            'threshold': confidence_threshold,
            'use_llm': use_llm,
            'total_samples': total,
            'routed_candidates': routed_candidates,
            'llm_called': llm_called,
            'llm_succeeded': llm_succeeded,
            'llm_saved_ratio': round(llm_saved_ratio, 4),
        },
        'calibration': {
            'high_confidence': {
                'count': len(high_pairs),
                'ratio': round(len(high_pairs) / total, 4) if total else 0.0,
                'accuracy': round(high_acc, 4),
            },
            'low_confidence': {
                'count': len(low_pairs),
                'ratio': round(len(low_pairs) / total, 4) if total else 0.0,
                'accuracy': round(low_acc, 4),
            },
        },
    }


def export_link_recall_audit(
    raw_dir: Path,
    output_csv: Path,
    sample_size: int = 30,
    seed: int = 42,
) -> dict:
    """Scan all raw README snapshots for non-standard links and export a stratified recall audit CSV."""
    from .collector import audit_readme_links

    files = sorted(raw_dir.glob('*.README.md'))
    corpus_stats = {
        'total_readmes': len(files),
        'with_extracted_github': 0,
        'with_github_io': 0,
        'with_badge_github': 0,
        'with_other_git_hosts': 0,
        'with_relative_code_links': 0,
        'with_html_anchor_missed': 0,
    }
    buckets: dict[str, list[dict]] = {'nonstandard_signal': [], 'has_github': [], 'no_github': []}

    for path in files:
        text = path.read_text(encoding='utf-8', errors='replace')
        audit = audit_readme_links(text)
        ns = audit['nonstandard']
        if audit['extracted_count'] > 0:
            corpus_stats['with_extracted_github'] += 1
        if ns['github_io_pages']:
            corpus_stats['with_github_io'] += 1
        if ns['markdown_badge_github']:
            corpus_stats['with_badge_github'] += 1
        if ns['other_git_hosts']:
            corpus_stats['with_other_git_hosts'] += 1
        if ns['relative_code_links']:
            corpus_stats['with_relative_code_links'] += 1
        if ns['html_anchor_missed']:
            corpus_stats['with_html_anchor_missed'] += 1

        has_nonstandard_miss_risk = bool(
            ns['github_io_pages'] or ns['other_git_hosts'] or ns['relative_code_links'] or ns['html_anchor_missed']
        )
        bucket = (
            'nonstandard_signal' if has_nonstandard_miss_risk
            else ('has_github' if audit['extracted_count'] > 0 else 'no_github')
        )
        ns_types = [k for k, v in ns.items() if v]
        ns_examples = [f'{k}:{v[0]}' for k, v in ns.items() if v]
        buckets[bucket].append({
            'readme_file': path.name,
            'entity_id': path.name.removesuffix('.README.md'),
            'bucket': bucket,
            'extracted_count': audit['extracted_count'],
            'extracted_slugs': '; '.join(audit['extracted_slugs']),
            'nonstandard_types': '; '.join(ns_types),
            'nonstandard_examples': ' | '.join(ns_examples[:4]),
            'gold_slugs': '',
            'missed_slugs': '',
            'missed_reason': '',
            'notes': '',
        })

    rng = random.Random(seed)
    for items in buckets.values():
        rng.shuffle(items)

    # Balanced stratified sampling across the 3 buckets
    target_per_bucket = max(1, sample_size // 3)
    selected: list[dict] = []
    used_files: set[str] = set()
    for name in ('nonstandard_signal', 'has_github', 'no_github'):
        for row in buckets[name][:target_per_bucket]:
            if len(selected) < sample_size and row['readme_file'] not in used_files:
                selected.append(row)
                used_files.add(row['readme_file'])
    if len(selected) < sample_size:
        remainder = [r for b in ('nonstandard_signal', 'has_github', 'no_github') for r in buckets[b] if r['readme_file'] not in used_files]
        for row in remainder:
            if len(selected) >= sample_size:
                break
            selected.append(row)

    output_csv.parent.mkdir(parents=True, exist_ok=True)
    fieldnames = [
        'readme_file',
        'entity_id',
        'bucket',
        'extracted_count',
        'extracted_slugs',
        'nonstandard_types',
        'nonstandard_examples',
        'gold_slugs',
        'missed_slugs',
        'missed_reason',
        'notes',
    ]
    with output_csv.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(selected)

    return {
        'output': str(output_csv),
        'exported': len(selected),
        'bucket_counts': dict(Counter(r['bucket'] for r in selected)),
        'corpus_stats': corpus_stats,
    }


def _parse_slug_list(raw: str) -> set[str]:
    cleaned = (raw or '').strip()
    if not cleaned or cleaned.upper() == 'NONE':
        return set()
    return {
        item.strip().casefold()
        for item in re.split(r'[;,\s]+', cleaned)
        if item.strip() and item.strip().upper() != 'NONE'
    }


def evaluate_link_recall(audit_csv: Path) -> dict:
    """Compute link extraction Precision / Recall / F1 from a human-verified link recall audit CSV."""
    audited = 0
    tp = fp = fn = 0
    missed_by_reason: Counter[str] = Counter()

    with audit_csv.open('r', encoding='utf-8-sig', newline='') as f:
        for row in csv.DictReader(f):
            gold_raw = (row.get('gold_slugs') or '').strip()
            missed_raw = (row.get('missed_slugs') or '').strip()
            if not gold_raw and not missed_raw:
                continue
            audited += 1
            extracted = _parse_slug_list(row.get('extracted_slugs') or '')
            missed = _parse_slug_list(missed_raw)
            gold = _parse_slug_list(gold_raw) if gold_raw else (extracted | missed)
            if not gold_raw and missed:
                gold = extracted | missed

            row_tp = len(extracted & gold)
            row_fp = len(extracted - gold)
            row_fn = len(gold - extracted)
            tp += row_tp
            fp += row_fp
            fn += row_fn
            if row_fn > 0:
                reason = (row.get('missed_reason') or 'unspecified').strip() or 'unspecified'
                missed_by_reason[reason] += row_fn

    precision = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = (2 * precision * recall / (precision + recall)) if (precision + recall) > 0 else 0.0
    return {
        'audited_readmes': audited,
        'tp': tp,
        'fp': fp,
        'fn': fn,
        'precision': round(precision, 4),
        'recall': round(recall, 4),
        'f1': round(f1, 4),
        'missed_by_reason': dict(missed_by_reason),
    }
