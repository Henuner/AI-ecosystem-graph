"""Generate an offline review workspace containing only evidence and frozen annotations."""
import json
from pathlib import Path

from .ablation import AI_FILE, DATA, LABEL_SHA, ai_labels, build_inputs, frozen


def main():
    rows,labels = frozen()
    snapshot,inputs = build_inputs(rows)
    second = ai_labels(snapshot,labels) if AI_FILE.exists() else {}
    public = []
    for r,l in zip(rows,labels):
        rid = r['relation_id']
        item = second.get(rid)
        public.append(dict(**l, **inputs[rid][1],ai=item,
                           url=r['source_url'].split('#')[0]+'#L'+r['line_start']))
    encoded = json.dumps(dict(hash=LABEL_SHA,rows=public),ensure_ascii=False,
                         separators=(',',':')).replace('<',r'\u003c').replace('>',r'\u003e')
    template = Path(__file__).with_suffix('.html').read_text(encoding='utf8')
    page = template.replace('/*REVIEW_DATA*/',encoded)
    (DATA/'review'/'独立样本复核.html').write_text(page,encoding='utf8')


if __name__=='__main__':
    main()
