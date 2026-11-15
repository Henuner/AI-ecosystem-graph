import argparse
import json
from pathlib import Path
from .database import ROOT, make_engine, session_factory
from .service import import_snapshot


def main():
    parser = argparse.ArgumentParser(description='AI 生态图谱离线数据工具')
    sub = parser.add_subparsers(dest='command', required=True)
    init = sub.add_parser('init', help='验证并导入已提供的真实样本')
    init.add_argument('--snapshot', type=Path, default=ROOT / 'data/seed.snapshot.json')
    collect = sub.add_parser('collect', help='联网采集新候选快照；不覆盖演示数据库')
    collect.add_argument('--seeds', type=Path, default=ROOT / 'data/seeds.json')
    collect.add_argument('--output', type=Path, default=ROOT / 'data/candidates.snapshot.json')
    collect.add_argument('--max-repositories', type=int, default=25)
    reviewed = sub.add_parser('import-reviewed', help='导入经人工编辑与核验的完整快照')
    reviewed.add_argument('snapshot', type=Path)
    args = parser.parse_args()
    if args.command == 'collect':
        from .collector import collect as run_collect
        if not 1 <= args.max_repositories <= 100:
            parser.error('--max-repositories must be 1..100')
        result = run_collect(args.seeds, args.output, args.max_repositories)
    else:
        with session_factory(make_engine())() as session:
            result = import_snapshot(session, args.snapshot)
    print(json.dumps(result, ensure_ascii=False))


if __name__ == '__main__':
    main()
