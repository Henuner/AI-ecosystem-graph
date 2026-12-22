"""Freeze a deterministic, task-stratified panel of models for paired comparisons."""
import json
from concurrent.futures import ThreadPoolExecutor
import hashlib
from collections import Counter

import httpx

from .expand import DATA
from .harvest import TASKS, get, save, reason

FOLDER = DATA/'raw/research-20261221'


def select_panel(bundle, per_task=10):
    models = [e for e in bundle['entities'] if e['kind']=='model']
    selected = []
    for task in TASKS:
        group = [e for e in models if e['task']==task]
        group.sort(key=lambda e: hashlib.sha256(e['external_id'].encode()).digest())
        selected.extend(e['id'] for e in group[:per_task])
    return selected


def download():
    bundle = json.loads((DATA/'course.snapshot.json').read_bytes())
    snaps = {s['entity_id']:s for s in bundle['snapshots']}
    selected = select_panel(bundle)
    FOLDER.mkdir(exist_ok=True,parents=True)
    with httpx.Client(timeout=20,follow_redirects=True) as client:
        def fetch(pair):
            uid, filename = pair
            root = snaps[uid]['source_url'].rsplit('/',1)[0]
            url = root.replace('/blob/', '/raw/')+'/'+filename
            p = FOLDER/(uid+'-'+filename)
            result = dict(uid=uid, file=filename, source=root+'/'+filename)
            try:
                if not p.exists():
                    raw = get(client,url).content
                    if not 0<len(raw)<250000 or b'\x00' in raw:
                        raise ValueError('Unsupported file')
                    if filename.endswith('.json'):
                        json.loads(raw)
                    raw.decode('utf8')
                    p.write_bytes(raw)
                result.update(status='ok',sha256=hashlib.sha256(p.read_bytes()).hexdigest())
            except (ValueError,httpx.HTTPError) as exc:
                result.update(status=reason(exc))
            return result
        with ThreadPoolExecutor(max_workers=6) as pool:
            rows=list(pool.map(fetch,[(m,f) for m in selected for f in ('config.json','requirements.txt')]))
    save(FOLDER/'manifest.json',rows)
    print(len(selected),Counter((r['file'],r['status']) for r in rows))


if __name__=='__main__':
    download()

