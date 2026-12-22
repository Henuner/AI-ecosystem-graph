"""Offline experiments. Hypotheses are never promoted to reviewed graph edges."""
from collections import Counter, defaultdict
from itertools import combinations
import hashlib
import json
import re

from .collector import normalize_github
from .database import ROOT
from .expand import DATA, REPO
from .harvest import save
from .research_sample import FOLDER, select_panel
from .service import SUPPORT_ROLES, _maintenance_status, _parse_iso_dt

# Curated mappings only. Distinguish projects sharing the same repository basename.
PACKAGES = {
    'transformers':'huggingface/transformers', 'diffusers':'huggingface/diffusers',
    'datasets':'huggingface/datasets','sentence_transformers':'huggingface/sentence-transformers',
    'trl':'huggingface/trl', 'optimum':'huggingface/optimum', 'timm':'huggingface/pytorch-image-models',
    'vllm':'vllm-project/vllm', 'sglang':'sgl-project/sglang', 'unsloth':'unslothai/unsloth',
    'open_clip':'mlfoundations/open_clip', 'fairseq':'facebookresearch/fairseq',
    'flash_attn':'Dao-AILab/flash-attention',
}
SIGNALS = {
    'library': re.compile(r'^library_name:\s*["\x27]?([\w-]+)',re.I),
    'example': re.compile(r'^\s*(?:from|import)\s+([a-zA-Z_]\w*)\b'),
    'optional': re.compile(r'^\s*(?:[$!]\s*)?(?:python -m )?(vllm|sglang)(?:\.launch_server| serve)\b',re.I),
    'requirement': re.compile(r'^([a-zA-Z][\w-]*)(?=\s*(?:[~!=<>;\[]|$))'),
    'version': re.compile(r'^\s*"(transformers|diffusers)_version"\s*:\s*"[^"]+"'),
}


def signals(text, file):
    choices = {'README.md':['library','example','optional'],
               'requirements.txt':['requirement'], 'config.json':['version']}[file]
    for i,line in enumerate(text.splitlines(),1):
        for kind in choices:
            m=SIGNALS[kind].search(line)
            if not m:
                continue
            package=m[1].lower().replace('-','_')
            if package in PACKAGES:
                yield PACKAGES[package], kind, i, line.strip()[:350]


def compare_sources(bundle):
    entities={e['id']:e for e in bundle['entities']}
    snaps={s['entity_id']:s for s in bundle['snapshots']}
    panel=select_panel(bundle)
    static=defaultdict(list)
    rows=json.loads((FOLDER/'manifest.json').read_bytes())
    for row in rows:
        if row['status']!='ok':
            continue
        uid, name=row['uid'],row['file']
        raw=(FOLDER/(uid+'-'+name)).read_bytes()
        if hashlib.sha256(raw).hexdigest()!=row['sha256'] or '/'+snaps[uid]['revision']+'/' not in row['source']:
            raise ValueError(f'Mismatched revision or file: {uid}/{name}')
        static[uid].append((name,raw.decode(),row['source']))
    pairs=[set(),set(),set()]
    hints=[]
    demo=next(e['id'] for e in entities.values() if e['external_id']=='Qwen/Qwen3-8B')
    slugs = {name.casefold():name for name in PACKAGES.values()}
    for uid in dict.fromkeys([demo,*panel]):
        s=snaps[uid]
        text=(ROOT/s['raw_path']).read_text(encoding='utf-8')
        direct = {slugs[slug] for m in REPO.finditer(text)
                  if (slug:=(normalize_github(m[0].rstrip('.,;')) or '').casefold()) in slugs}
        if uid in panel:
            pairs[0].update((uid,r) for r in direct)
        seen=set()
        for filename,doc,url in [('README.md',text,s['source_url']),*static[uid]]:
            for repo, kind, line, snippet in signals(doc,filename):
                if repo in direct or (repo,kind) in seen:
                    continue
                seen.add((repo,kind))
                if uid in panel:
                    pairs[1 if filename=='README.md' else 2].add((uid,repo))
                hints.append(dict(id=uid,model=entities[uid]['external_id'],repo=repo,
                                  kind=kind,file=filename,line=line,excerpt=snippet,
                                  source=f'{url}#L{line}',in_panel=uid in panel))
    totals = [pairs[0],pairs[0]|pairs[1],set.union(*pairs)]
    counts = [Counter(repo for _,repo in stage) for stage in totals]
    ranks = [sorted(PACKAGES.values(),key=lambda repo:(-counter[repo],repo)) for counter in counts]
    return dict(panel_size=len(panel), panel_ids=panel, tasks=dict(Counter(entities[uid]['task'] for uid in panel)),
                files=dict(Counter(r['file'] for r in rows if r['status']=='ok')),
                counts=[len(stage) for stage in totals], mapping=PACKAGES, hints=hints,
                tools=[dict(repo=r,counts=[c[r] for c in counts],
                            ranks=[order.index(r)+1 if c[r] else None for c,order in zip(counts,ranks)])
                       for r in ranks[-1]])


def network(bundle):
    entities={e['id']:e for e in bundle['entities']}
    links=defaultdict(set)
    resources=defaultdict(set)
    neighbors=defaultdict(set)
    for r in bundle['relations']:
        if r['review_status']=='reviewed' and r['role'] in SUPPORT_ROLES:
            links[r['source_id']].add(r['target_id'])
            resources[r['target_id']].add(r['source_id'])
    for tools in links.values():
        for a,b in combinations(tools,2):
            neighbors[a].add(b)
            neighbors[b].add(a)
    rows=[]
    for uid,items in resources.items():
        e=entities[uid]
        orgs=Counter(entities[x]['namespace'] for x in items if entities[x]['namespace'])
        tasks=Counter(entities[x]['task'] for x in items if entities[x]['task'])
        status=_maintenance_status(e['metadata'],_parse_iso_dt(e['metadata'].get('observed_at') or bundle['run']['collected_at']))
        rows.append(dict(id=uid,name=e['external_id'],support=len(items),organizations=len(orgs),
                         concentration=round(max(orgs.values(),default=0)/len(items),3),tasks=len(tasks),
                         neighbors=len(neighbors[uid]),last_commit=e['metadata'].get('last_commit_at'),
                         status=status,watch=status in ('archived','stale') and len(items)>=2))
    rows.sort(key=lambda row:(-row['support'],row['name']))
    return rows


def main():
    source=DATA/'course.snapshot.json'
    bundle=json.loads(source.read_bytes())
    report=dict(snapshot_id=bundle['run']['id'],sha256=hashlib.sha256(source.read_bytes()).hexdigest(),
                quality=bundle['run']['quality'],network=network(bundle),experiment=compare_sources(bundle))
    save(DATA/'research.json',report)
    e=report['experiment']
    print(e['panel_size'],e['counts'],e['files'],e['tools'][:3])
    print(len(report['network']),sum(r['watch'] for r in report['network']))
    print([r['name'] for r in report['network'] if r['watch']][:5])


if __name__=='__main__':
    main()

