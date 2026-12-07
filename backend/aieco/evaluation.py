"""Annotation export, inter-annotator agreement (Cohen's Kappa), and classification evaluation."""
from __future__ import annotations

import csv
import json
from collections import Counter
from pathlib import Path

DEFAULT_EVAL_LABELS = ['implementation', 'training_tool', 'evaluation_tool', 'reference', 'none']


def export_annotation_template(candidates_path: Path, output_csv: Path, sample_size: int = 200) -> dict:
    """Export stratified candidate relations from a snapshot JSON into a CSV sheet for blind human annotation."""
    payload = json.loads(candidates_path.read_text(encoding='utf-8'))
    relations = payload.get('relations', []) if isinstance(payload, dict) else []
    entities = payload.get('entities', []) if isinstance(payload, dict) else []
    entity_names = {e['id']: e.get('external_id', e['id']) for e in entities if 'id' in e}
    evidence_by_rel = {
        ev['relation_id']: ev
        for ev in (payload.get('evidence', []) if isinstance(payload, dict) else [])
        if 'relation_id' in ev
    }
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
                'predicted_role': rel.get('role', ''),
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
