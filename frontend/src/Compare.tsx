import {useContext,useEffect,useMemo,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowLeftRight,ArrowUpRight,Download,FileText,Network,Search,X} from 'lucide-react';
import {query,useApi} from './api';
import {EvidencePanel} from './Inspector';
import {saveData} from './PathTools';
import {ResourceSearch} from './ResourceSearch';
import {kindLabels,roleName} from './types';
import type {Entity,Relation} from './types';
import {Empty,ErrorState,KindIcon,Loading,PageHeading,SnapshotContext} from './ui';

type Side='a'|'b';
type Entry={entity:Entity;a:Relation[];b:Relation[]};
const scopes={common:'共同关联',a:'仅左侧',b:'仅右侧',all:'全部关联'};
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

export default function Compare(){
 const snapshot=useContext(SnapshotContext)!;
 const [params,setParams]=useSearchParams();
 const big=snapshot.counts.repository>=50;
 const example=big?{a:'repository-155220641',b:'repository-599547518'}:{a:'model-bge-m3',b:''};
 const isDefault=!params.has('a')&&!params.has('b');
 const a=isDefault?example.a:params.get('a')||'';
 const b=isDefault?example.b:params.get('b')||'';
 const refs=params.get('refs')==='1';
 const left=useResource(a),right=useResource(b);
 const [term,setTerm]=useState('');
 const [scope,setScope]=useState<Scope>('common');
 const [proof,setProof]=useState<Relation[]|null>(null);
 const both=!!a&&!!b&&a!==b;
 const groups=useMemo(()=>combine(left.items??[],right.items??[],refs),[left.items,right.items,refs]);
 const total=groups.all.length,shared=groups.common.length;
 const percent=total?100*shared/total:null;
 const visible=groups[scope].filter(r=>r.entity.external_id.toLowerCase().includes(term.trim().toLowerCase()));
 useEffect(()=>{setTerm('');setScope('common');setProof(null)},[a,b,refs]);
 const update=(key:Side,id:string)=>setParams({a,b,[key]:id,...(refs?{refs:'1'}:{})});
 const exportAll=()=>saveData('atlas-comparison',{snapshot:snapshot.snapshot_id,
    left:left.entity?.external_id,right:right.entity?.external_id,include_reference:refs,review_status:'reviewed',
    shared,unique_neighbors:total,jaccard:total?shared/total:null,
    neighbors:groups.all.map(row=>({id:row.entity.id,name:row.entity.external_id,
     a:row.a.map(r=>({id:r.id,role:r.role})),b:row.b.map(r=>({id:r.id,role:r.role}))}))});
 const column=(key:Side,id:string,info:ReturnType<typeof useResource>)=>{
  const label=key==='a'?'左侧资源':'右侧资源',e=info.entity;
  return <div className={'compare-slot slot-'+key}>
   <span className="side-tag">{key.toUpperCase()}</span>
   {id?<><div className="compare-id">{e?<><small>{kindLabels[e.kind]} · {groups[key].length+shared} 个关联资源</small>
     <Link to={'/entities/'+encodeURIComponent(id)}><span>{e.namespace && e.external_id.startsWith(e.namespace+'/')?<>{e.namespace}/<wbr/>{e.external_id.slice(e.namespace.length+1)}</>:e.external_id}</span><ArrowUpRight size={14}/></Link></>:info.error?'资源不可用':'正在读取资源…'}</div>
     <Link className="icon-button" to={query('/',{center:id})} title="在图谱中查看" aria-label={'在图谱中查看'+label}><Network size={17}/></Link>
     <button aria-label={'更换'+label} title="更换资源" className="icon-button" onClick={()=>update(key,'')}><X size={18}/></button>
    </>:<ResourceSearch id={'compare-'+key} label={label} placeholder={'搜索并选择'+label} choose={e=>update(key,e.id)}/>}
  </div>
 };
 const evidence=(items:Relation[],key:Side)=>items.length?<button className="edge-proof" title="查看原文依据" onClick={()=>setProof(items)}>
   <FileText size={14}/>{[...new Set(items.map(roleName))].join(' · ')}<span className="screen-only">{key==='a'?'左侧':'右侧'}证据</span></button>:<span className="muted">—</span>;
 return <div className="page compare-page">
  <PageHeading title="资源对比" subtitle="对照两个资源的直接关联，追溯共同使用的工具、数据集或服务对象。"
    action={<button className="button primary" onClick={exportAll} disabled={!both||!left.items||!right.items}><Download size={16}/>导出全部对比</button>}/>
  <section className="surface compare-box">
   <div className="compare-pair">
    {column('a',a,left)}
    <button title="交换两侧资源" aria-label="交换两侧资源" className="icon-button swap" onClick={()=>setParams({a:b,b:a,...(refs?{refs:'1'}:{})})}><ArrowLeftRight size={18}/></button>
    {column('b',b,right)}
   </div>
   <div className="compare-options">
    <label className="candidate-toggle"><input type="checkbox" checked={refs} onChange={e=>setParams({a,b,...(e.target.checked?{refs:'1'}:{})})}/>包含一般参考</label>
    <span>仅统计已通过的关系，同一邻居计一次</span>
    {both&&left.entity?.kind==='repository'&&right.entity?.kind==='repository'&&<Link className="impact-entry" to={query('/research',{tab:'impact',a,b})}>联合影响分析 <ArrowUpRight size={13}/></Link>}
    {big&&<button onClick={()=>setParams(example)} className="reset-link">示例 · Transformers 与 vLLM</button>}
   </div>
  </section>
  {left.error||right.error?<ErrorState message={left.error||right.error} retry={left.error?left.retry:right.retry}/>:
   !both?<Empty text={a&&a===b?'请换一个不同的资源':'选择另一项资源开始对比'} hint="比较同类资源更容易发现共同关联。"/>:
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
    <div className="table-toolbar"><div className="compare-tabs">{(Object.keys(scopes) as Scope[]).map(key=>
      <button key={key} aria-pressed={scope===key} onClick={()=>{setScope(key);setTerm('')}}>{scopes[key]} <b>{groups[key].length}</b></button>)}</div>
     <div className="inline-search"><Search size={16}/><input type="search" aria-label="筛选对比结果" placeholder="筛选关联资源" value={term} onChange={e=>setTerm(e.target.value)}/></div>
    </div>
    {visible.length?<div className="table-scroll"><table><thead><tr><th>关联资源</th><th>A · 关系与证据</th><th>B · 关系与证据</th></tr></thead>
     <tbody>{visible.map(row=><tr key={row.entity.id}><td><Link className="resource-name" to={'/entities/'+row.entity.id}>
      <span className={'mini-kind '+row.entity.kind}><KindIcon kind={row.entity.kind}/></span><strong>{row.entity.external_id}</strong></Link></td>
      <td>{evidence(row.a,'a')}</td><td>{evidence(row.b,'b')}</td></tr>)}</tbody></table></div>:
     <Empty text={term?'未找到匹配的资源':'本组没有关联资源'} hint="可切换到全部关联、清空搜索或包含一般参考。"/>}
   </section>
   <p className="below-note">重叠率为两个邻居集合的交集大小除以并集大小。共同关联仅反映快照中的公开链接，不代表项目可以互换。</p>
  </>}
  {proof&&<EvidenceDialog items={proof} close={()=>setProof(null)}/>}
 </div>
}
