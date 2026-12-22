import {useContext,useEffect,useMemo,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowUpRight,Download,FileText,Network,Pencil,Plus,Search} from 'lucide-react';
import {query,useApi} from './api';
import {EvidencePanel} from './Inspector';
import {saveData} from './PathTools';
import {ComparePicker} from './ComparePicker';
import {kindLabels,roleName} from './types';
import type {Entity,Relation} from './types';
import {Empty,ErrorState,KindIcon,Loading,PageHeading,SnapshotContext} from './ui';

type Side='a'|'b';
const examples=[
 {kind:'repository',a:'repository-155220641',b:'repository-599547518',title:'Transformers 与 vLLM',hint:'哪些模型同时关联这两个仓库？'},
 {kind:'model',a:'model-all-minilm-l6-v2',b:'model-all-mpnet-base-v2',title:'all-MiniLM-L6-v2 与 all-mpnet-base-v2',hint:'两个向量模型用了哪些相同的数据集？'},
 {kind:'dataset',a:'dataset-892fe2028dc15332',b:'dataset-cab7137d61647236',title:'stackexchange_xml 与 WikiAnswers',hint:'哪些模型使用了这两份问答数据？'}
] as const;
type Entry={entity:Entity;a:Relation[];b:Relation[]};
const scopes={common:'共同关联',a:'仅 A 关联',b:'仅 B 关联',all:'全部关联'};
type Scope=keyof typeof scopes;

function useResource(id:string){
 const base=id?'/api/entities/'+encodeURIComponent(id):null;
 const entity=useApi<Entity>(base);
 const relations=useApi<{items:Relation[]}>(base?base+'/relations?review_status=reviewed':null);
 return {entity:entity.data,items:relations.data?.items,loading:entity.loading||relations.loading,
   error:entity.error||relations.error,retry:()=>{entity.retry();relations.retry()}};
}

function combine(a:Relation[],b:Relation[],includeReference:boolean){
 const byId=new Map<string,Entry>();
 function collect(items:Relation[],key:Side){
   for(const edge of items){
     if(!edge.neighbor||edge.review_status!=='reviewed'||(!includeReference&&edge.role==='reference'))continue;
     const id=edge.neighbor.id;
     if(!byId.has(id))byId.set(id,{entity:edge.neighbor,a:[],b:[]});
     byId.get(id)![key].push(edge);
   }
 }
 collect(a,'a');
 collect(b,'b');
 const all=[...byId.values()].sort((x,y)=>x.entity.external_id.localeCompare(y.entity.external_id));
 return {common:all.filter(x=>x.a.length&&x.b.length),a:all.filter(x=>!x.b.length),b:all.filter(x=>!x.a.length),all};
}

function EvidenceDialog({items,close}:{items:Relation[];close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const dialog=ref.current!;dialog.showModal();return()=>dialog.close()},[]);
 return <dialog className="proof-dialog" aria-label="对比原文" ref={ref} onCancel={close}
    onClick={e=>{if(e.target===ref.current)close()}}>
   <article><EvidencePanel id={items[0].id} relations={items} onClose={close}/></article>
 </dialog>
}

function CompareStart({a,b,left,right,setPair}:{
 a:string;b:string;left:Entity|null;right:Entity|null;setPair:(a:string,b:string)=>void
}){
 const snapshot=useContext(SnapshotContext)!;
 const single=a&&!b?left:b&&!a?right:null;
 const suggestions=useApi<{items:Entity[]}>(single?query('/api/entities',{kind:single.kind,sort:'connections',page_size:5}):null);
 const alternatives=suggestions.data?.items.filter(e=>e.id!==single?.id).slice(0,4);
 const missing=a?'B':'A';
 if(!a&&!b){
  // These examples refer to the bundled snapshot's resource IDs.
  if(snapshot.snapshot_id!=='expansion-20261221')return null;
  return <section className="compare-examples">
    <h2>示例对比</h2>
    <div>{examples.map(item=><button className="surface" key={item.kind} onClick={()=>setPair(item.a,item.b)}>
      <span className={'kind-badge '+item.kind}><KindIcon kind={item.kind}/>{kindLabels[item.kind]}</span>
      <ArrowUpRight size={17}/><strong>{item.title}</strong><small>{item.hint}</small>
    </button>)}</div>
   </section>
 }
 if(a===b)return <Empty text="A 和 B 是同一项资源" hint="点击任意一侧的「更换资源」重新选择。"/>;
 if(!single||!alternatives?.length)return null;
 return <section className="surface compare-suggestions">
     <h2>为 {missing} 快速选择同类{kindLabels[single.kind]}</h2>
     {alternatives.map(item=><button key={item.id} onClick={()=>setPair(a||item.id,b||item.id)}>
      <span className={'mini-kind '+item.kind}><KindIcon kind={item.kind}/></span>
      <strong>{item.external_id}</strong><Plus size={16}/>
     </button>)}
    </section>
}

export default function Compare(){
 const snapshot=useContext(SnapshotContext)!;
 const [params,setParams]=useSearchParams();
 const a=params.get('a')||'',b=params.get('b')||'';
 const [picker,setPicker]=useState<Side|null>(null);
 const refs=params.get('refs')==='1';
 const left=useResource(a),right=useResource(b);
 const [term,setTerm]=useState('');
 const [choice,setScope]=useState<Scope|null>(null);
 const [proof,setProof]=useState<Relation[]|null>(null);
 const both=!!a&&!!b&&a!==b;
 const groups=useMemo(()=>combine(left.items??[],right.items??[],refs),[left.items,right.items,refs]);
 const total=groups.all.length,shared=groups.common.length;
 const percent=total?100*shared/total:null;
 const scope=choice??(shared?'common':'all');
 const visible=groups[scope].filter(r=>r.entity.external_id.toLowerCase().includes(term.trim().toLowerCase()));
 useEffect(()=>{setTerm('');setScope(null);setProof(null);setPicker(null)},[a,b,refs]);
 const setPair=(a:string,b:string)=>setParams({...(a?{a}:{}),...(b?{b}:{}),...(refs?{refs:'1'}:{})});
 const exportAll=()=>saveData('atlas-comparison',{snapshot:snapshot.snapshot_id,
    left:left.entity?.external_id,right:right.entity?.external_id,include_reference:refs,review_status:'reviewed',
    shared,unique_neighbors:total,jaccard:total?shared/total:null,
    neighbors:groups.all.map(row=>({id:row.entity.id,name:row.entity.external_id,
     a:row.a.map(r=>({id:r.id,role:r.role})),b:row.b.map(r=>({id:r.id,role:r.role}))}))});
 const column=(key:Side,id:string,info:ReturnType<typeof useResource>)=>{
  const label='资源 '+key.toUpperCase(),e=info.entity;
  const action=id?'更换':'选择';
  return <div className={'compare-slot slot-'+key}>
   <span className="side-tag">{key.toUpperCase()}</span>
   {id&&<div className="compare-id">{e?<><small>{kindLabels[e.kind]}{info.items&&' · '+(groups[key].length+shared)+' 个关联资源'}</small>
     <Link to={'/entities/'+encodeURIComponent(id)}><span>{e.namespace && e.external_id.startsWith(e.namespace+'/')?<>{e.namespace}/<wbr/>{e.external_id.slice(e.namespace.length+1)}</>:e.external_id}</span><ArrowUpRight size={14}/></Link></>:info.error?'资源不可用':'正在读取资源…'}</div>}
   {e&&<Link className="icon-button" to={query('/',{center:id})} title="在图谱中查看" aria-label={'在图谱中查看'+label}><Network size={17}/></Link>}
   <button aria-label={action+label} aria-haspopup="dialog" onClick={()=>setPicker(key)}
      className={id?'button choose-filled':'choose-empty'}>
     {id?<><Pencil size={14}/>更换资源</>:<><span>选择{label}<small>搜索或浏览模型、数据集、代码仓库</small></span><Plus size={20}/></>}
   </button>
  </div>
 };
 const evidence=(items:Relation[],key:Side)=>items.length?<button className="edge-proof" title="查看原文依据" onClick={()=>setProof(items)}>
   <FileText size={14}/>{[...new Set(items.map(roleName))].join(' · ')}<span className="screen-only">{key.toUpperCase()} 侧证据</span></button>:<span className="muted">—</span>;
 return <div className="page compare-page">
  <PageHeading title="资源对比" subtitle="任选两项资源，查看共同和独有的关联及原文证据。"
    action={both&&<button className="button primary" onClick={exportAll} disabled={!left.items||!right.items}><Download size={16}/>导出全部对比</button>}/>
  <section className="surface compare-box">
   <div className="compare-pair">
    {column('a',a,left)}
    {column('b',b,right)}
   </div>
   <div className="compare-options">
    <label className="candidate-toggle"><input type="checkbox" checked={refs} onChange={e=>setParams({a,b,...(e.target.checked?{refs:'1'}:{})})}/>包含一般参考</label>
    <span>仅统计已通过的关系，同一邻居计一次</span>
    {both&&left.entity?.kind==='repository'&&right.entity?.kind==='repository'&&<Link className="impact-entry" to={query('/research',{tab:'impact',a,b})}>联合影响分析 <ArrowUpRight size={13}/></Link>}
    {(a||b)&&<button onClick={()=>setPair('','')} className="reset-link">清空重选</button>}
   </div>
  </section>
  {left.error||right.error?<ErrorState message={left.error||right.error} retry={left.error?left.retry:right.retry}/>:
   !both?<CompareStart a={a} b={b} left={left.entity} right={right.entity} setPair={setPair}/>:
   left.loading||right.loading?<Loading/>:<>
   <section className="surface comparison-summary">
    <div><h2>邻居重叠率</h2><strong>{percent===null?'—':percent.toFixed(1)+'%'}</strong>
     <small>共同关联 {shared} 个 · 合并去重 {total} 个</small></div>
    <div className="distribution">
     <div className="distribution-bar" aria-hidden="true">{(['a','common','b'] as Scope[]).map(k=>
       <i key={k} className={'band-'+k} style={{width:(total?100*groups[k].length/total:0)+'%'}}/>)}</div>
     <div className="distribution-legend">{(['a','common','b'] as Scope[]).map(k=>
       <button key={k} onClick={()=>{setTerm('');setScope(k)}}><i className={'band-'+k}/>{scopes[k]} <b>{groups[k].length}</b></button>)}</div>
    </div>
   </section>
   <section className="surface comparison-list">
    {!shared&&total>0&&<p className="comparison-notice">当前范围内没有共同关联。A 独有 {groups.a.length} 项，B 独有 {groups.b.length} 项。</p>}
    <div className="table-toolbar"><div className="compare-tabs">{(Object.keys(scopes) as Scope[]).map(key=>
      <button key={key} aria-pressed={scope===key} onClick={()=>{setScope(key);setTerm('')}}>{scopes[key]} <b>{groups[key].length}</b></button>)}</div>
     <div className="inline-search"><Search size={16}/><input type="search" aria-label="筛选对比结果" placeholder="筛选关联资源" value={term} onChange={e=>setTerm(e.target.value)}/></div>
    </div>
    {visible.length?<div className="table-scroll"><table><thead><tr><th>关联资源</th><th>A · 关系与证据</th><th>B · 关系与证据</th></tr></thead>
     <tbody>{visible.map(row=><tr key={row.entity.id}><td><Link className="resource-name" to={'/entities/'+row.entity.id}>
      <span className={'mini-kind '+row.entity.kind}><KindIcon kind={row.entity.kind}/></span><strong>{row.entity.external_id}</strong></Link></td>
      <td>{evidence(row.a,'a')}</td><td>{evidence(row.b,'b')}</td></tr>)}</tbody></table></div>:
     !total?<Empty text="两项资源在当前范围内都没有已通过的关联" hint={refs?'请尝试更换资源。':'试试勾选「包含一般参考」或更换资源。'}/>:
     <Empty text={term?'未找到匹配的资源':'本组没有关联资源'} hint="可切换到全部关联、清空搜索或包含一般参考。"/>}
   </section>
   <p className="below-note">重叠率为两个邻居集合的交集大小除以并集大小。共同关联仅反映快照中的公开链接，不代表项目可以互换。</p>
  </>}
  {picker&&<ComparePicker side={picker} current={picker==='a'?a:b} other={picker==='a'?b:a}
   choose={id=>{setPicker(null);setPair(picker==='a'?id:a,picker==='b'?id:b)}} close={()=>setPicker(null)}/>}
  {proof&&<EvidenceDialog items={proof} close={()=>setProof(null)}/>}
 </div>
}
