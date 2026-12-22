"""Reproduce the infrastructure study from the local database, no network access."""
import argparse
import json
from pathlib import Path

from .database import ROOT, make_engine, session_factory
from .impact import ROLES, read_index
from .service import _average_ranks


def study(session):
    index = read_index(session)
    full = index.ranking()
    results = []
    for role, task in [('', '')] + [(r,'') for r in ROLES] + [('',t) for t in sorted(index.tasks)]:
        result = read_index(session, role=role, task=task).ranking() if role or task else full
        results.append(dict(meta=result['meta'], metrics=result['metrics']))
    pool = [r for r in full['rows'] if r['affected'] and r['stars'] is not None]
    star_rank, loss_rank = (_average_ranks([-r[k] for r in pool]) for k in ('stars','lost'))
    shifts = [dict(name=r['name'],star_rank=a,loss_rank=b,difference=a-b,stars=r['stars'],
                   affected=r['affected'],lost=r['lost'])
              for r,a,b in zip(pool,star_rank,loss_rank)]
    shifts.sort(key=lambda r:(-abs(r['difference']),r['name']))
    by_name = {r['name']:r['id'] for r in full['rows']}
    examples = []
    for pair in [('huggingface/transformers','vllm-project/vllm'),('vllm-project/vllm','sgl-project/sglang')]:
        if all(name in by_name for name in pair):
            examples.append(index.simulate([by_name[name] for name in pair]))
    return dict(ranking=full, sensitivity=results, shifts=shifts, scenarios=examples)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,default=ROOT/'data'/'impact.json')
    args = parser.parse_args()
    engine = make_engine()
    try:
        with session_factory(engine)() as session:
            result = study(session)
    finally:
        engine.dispose()
    body = json.dumps(result,ensure_ascii=False,sort_keys=True,separators=(',',':'))
    args.output.write_bytes((body+'\n').encode('utf8'))
    print(args.output,result['ranking']['meta'])


if __name__ == '__main__':
    main()
