import argparse
import json
from pathlib import Path
from .database import ROOT, make_engine, session_factory
from .service import import_snapshot


def main():
    parser = argparse.ArgumentParser(description='AI 生态图谱离线数据工具')
    sub = parser.add_subparsers(dest='command', required=True)

    init = sub.add_parser('init', help='验证并导入全量已核验样本（可用 --snapshot 指定其他快照）')
    init.add_argument('--snapshot', type=Path, default=ROOT / 'data/full.reviewed.snapshot.json')

    collect = sub.add_parser('collect', help='联网采集新候选快照；不覆盖演示数据库')
    collect.add_argument('--seeds', type=Path, default=ROOT / 'data/seeds.json')
    collect.add_argument('--output', type=Path, default=ROOT / 'data/candidates.snapshot.json')
    collect.add_argument('--max-repositories', type=int, default=200)
    collect.add_argument('--use-llm', action='store_true', help='启用环境变量配置的 LLM 辅助分类（失败自动回退规则）')
    collect.add_argument('--llm-threshold', type=float, default=0.75, help='规则置信度低于此阈值时路由至 LLM（默认 0.75）')
    collect.add_argument('--resume', action='store_true', help='从本地断点缓存恢复继续采集')
    collect.add_argument('--workers', type=int, default=6, help='Hugging Face 并发抓取线程数')

    sample = sub.add_parser('sample-seeds', help='按任务分层抽取 Hugging Face 模型与数据集种子')
    sample.add_argument('--output', type=Path, default=ROOT / 'data/seeds.full.json')
    sample.add_argument('--models-per-task', type=int, default=40)
    sample.add_argument('--datasets-per-task', type=int, default=20)

    reviewed = sub.add_parser('import-reviewed', help='导入经人工编辑与核验的完整快照')
    reviewed.add_argument('snapshot', type=Path)

    eval_export = sub.add_parser('eval-export', help='从候选快照导出人工盲标 CSV 模板')
    eval_export.add_argument('candidates', type=Path)
    eval_export.add_argument('--output', type=Path, default=ROOT / 'data/annotation_template.csv')
    eval_export.add_argument('--sample-size', type=int, default=200)

    eval_kappa = sub.add_parser('eval-kappa', help='计算两份人工标注 CSV 的 Cohen Kappa 一致性')
    eval_kappa.add_argument('annotator_a', type=Path)
    eval_kappa.add_argument('annotator_b', type=Path)
    eval_kappa.add_argument('--id-col', default='relation_id')
    eval_kappa.add_argument('--label-col', default='gold_role')

    eval_score = sub.add_parser('eval-score', help='计算预测标签相对人工标注的 Precision/Recall/F1')
    eval_score.add_argument('annotated_csv', type=Path)
    eval_score.add_argument('--id-col', default='relation_id')
    eval_score.add_argument('--gold-col', default='gold_role')
    eval_score.add_argument('--pred-col', default='predicted_role')

    eval_hybrid = sub.add_parser('eval-hybrid', help='评测 V2 规则置信度分层与可选 LLM 混合路由效果')
    eval_hybrid.add_argument('gold_csv', type=Path)
    eval_hybrid.add_argument('--use-llm', action='store_true', help='对低置信度边界样本实际调用 LLM API')
    eval_hybrid.add_argument('--threshold', type=float, default=0.75, help='高/低置信度路由阈值（默认 0.75）')

    eval_recall_export = sub.add_parser('eval-recall-export', help='扫描原始 README 并导出链接提取召回率抽检 CSV')
    eval_recall_export.add_argument('--raw-dir', type=Path, default=ROOT / 'data/raw/collection-20261203T073157Z')
    eval_recall_export.add_argument('--output', type=Path, default=ROOT / 'data/link_recall_audit_30.csv')
    eval_recall_export.add_argument('--sample-size', type=int, default=30)
    eval_recall_export.add_argument('--seed', type=int, default=42)

    eval_recall_score = sub.add_parser('eval-recall-score', help='根据人工核查后的抽检 CSV 计算链接提取 Precision/Recall/F1')
    eval_recall_score.add_argument('audit_csv', type=Path)

    args = parser.parse_args()
    if args.command == 'collect':
        from .collector import collect as run_collect
        if not 1 <= args.max_repositories <= 2000:
            parser.error('--max-repositories must be 1..2000')
        result = run_collect(
            args.seeds,
            args.output,
            args.max_repositories,
            use_llm=args.use_llm,
            resume=args.resume,
            workers=args.workers,
            llm_threshold=args.llm_threshold,
        )
    elif args.command == 'sample-seeds':
        from .collector import sample_seeds
        result = sample_seeds(args.output, models_per_task=args.models_per_task, datasets_per_task=args.datasets_per_task)
    elif args.command == 'eval-export':
        from .evaluation import export_annotation_template
        result = export_annotation_template(args.candidates, args.output, sample_size=args.sample_size)
    elif args.command == 'eval-kappa':
        from .evaluation import compute_cohens_kappa, load_csv_labels
        map_a = load_csv_labels(args.annotator_a, args.id_col, args.label_col)
        map_b = load_csv_labels(args.annotator_b, args.id_col, args.label_col)
        common = sorted(set(map_a) & set(map_b))
        result = compute_cohens_kappa([map_a[k] for k in common], [map_b[k] for k in common])
    elif args.command == 'eval-score':
        from .evaluation import evaluate_predictions, load_csv_labels
        gold_map = load_csv_labels(args.annotated_csv, args.id_col, args.gold_col)
        pred_map = load_csv_labels(args.annotated_csv, args.id_col, args.pred_col)
        common = sorted(set(gold_map) & set(pred_map))
        result = evaluate_predictions([gold_map[k] for k in common], [pred_map[k] for k in common])
    elif args.command == 'eval-hybrid':
        from .evaluation import evaluate_hybrid_routing
        result = evaluate_hybrid_routing(args.gold_csv, use_llm=args.use_llm, confidence_threshold=args.threshold)
    elif args.command == 'eval-recall-export':
        from .evaluation import export_link_recall_audit
        result = export_link_recall_audit(args.raw_dir, args.output, sample_size=args.sample_size, seed=args.seed)
    elif args.command == 'eval-recall-score':
        from .evaluation import evaluate_link_recall
        result = evaluate_link_recall(args.audit_csv)
    else:
        with session_factory(make_engine())() as session:
            result = import_snapshot(session, args.snapshot)
    print(json.dumps(result, ensure_ascii=False))


if __name__ == '__main__':
    main()
