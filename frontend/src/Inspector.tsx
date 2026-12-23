import {useEffect,useId,useMemo,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,ChevronRight,ChartColumn,Code2,ExternalLink,FileText,Info,Network,X,Columns2,Search,PanelRight,ArrowLeft} from 'lucide-react';
import {useApi} from './api';
import {date,number,roleLabels,roleName} from './types';
import type {Entity,EvidenceData,GraphData,Relation} from './types';
import {Empty,ErrorState,KindBadge,KindIcon,Loading,ReviewBadge,taskName} from './ui';

export function NodeInspector({entity,graph,onClose,onNode,onEvidence,onFocus,onExpand,isExpanded,expanding,onBack,backLabel,totalNeighbors}:{totalNeighbors?:number;expanding?:boolean;onBack?:()=>void;backLabel?:string;entity:Entity;graph:GraphData;onClose:()=>void;onNode:(e:Entity)=>void;onEvidence:(id:string)=>void;onFocus:()=>void;onExpand?:()=>void;isExpanded?:boolean}){
 const [term,setTerm]=useState('');
 const incident=graph.edges.filter(r=>r.source_id===entity.id||r.target_id===entity.id);
 const lookup=new Map(graph.nodes.map(e=>[e.id,e]));
 const grouped=new Map<string,Relation[]>();
 incident.forEach(r=>{const key=r.source_id===entity.id?r.target_id:r.source_id;grouped.set(key,[...(grouped.get(key)||[]),r]);});
 return <><div className="inspector-heading"><span><PanelRight size={16}/>资源详情</span><button className="icon-button" aria-label="关闭详情" onClick={onClose}><X size={17}/></button></div>
 <div className="inspector-content node-content"><div className="identity">
  <span className={'detail-avatar '+entity.kind}><KindIcon kind={entity.kind} size={25}/></span>
  <div><KindBadge kind={entity.kind}/><h2 className="entity-title">{entity.external_id}</h2></div>
 </div>
 {entity.description&&<p className="entity-description">{entity.description}</p>}
 <div className="metadata-grid"><span>发布者<strong>{entity.namespace}</strong></span><span>{entity.kind==='repository'?'Stars':'任务类型'}<strong>{entity.kind==='repository'?number(entity.metadata.stars):taskName(entity.task)}</strong></span></div>
 <div className="node-actions">
 {onBack&&<button className="button full-span inspector-back" title={backLabel} onClick={onBack}><ArrowLeft size={16}/><span>{backLabel}</span></button>}
 <Link className="button primary" to={`/entities/${entity.id}`}>完整详情<ArrowUpRight size={15}/></Link>{entity.id!==graph.center_id?<button className="button" onClick={onFocus}><Network size={15}/>设为中心</button>:<Link className="button" to={`/compare?a=${entity.id}`}><Columns2 size={15}/>对比资源</Link>}{onExpand&&<button className={`button full-span ${isExpanded?'is-expanded':''}`} onClick={onExpand} disabled={expanding} aria-expanded={!!isExpanded}>{expanding?'正在展开…':isExpanded?'收起此分支':'展开关联邻居（二跳）'}</button>}</div>
 {entity.kind==='repository'&&entity.support_count>0&&
  <Link className="repo-impact-link" to={`/research?tab=impact&a=${entity.id}`} aria-labelledby="repo-impact-title" aria-describedby="repo-impact-hint">
   <ChartColumn size={17} aria-hidden="true"/>
   <span><strong id="repo-impact-title">仓库影响分析</strong>
    <small id="repo-impact-hint">若仓库不可用，全图中 {entity.support_count} 项资源会受何影响？</small></span>
   <ChevronRight size={16} aria-hidden="true"/>
  </Link>}
 <div className="panel-section-title">关联资源<span>当前视图 {grouped.size}{totalNeighbors&&totalNeighbors>grouped.size?' / '+totalNeighbors:''} 个 · {incident.length} 条关系</span></div>
 {grouped.size>8&&<div className="inline-search compact"><Search size={14}/><input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder="筛选关联资源" aria-label="筛选关联资源"/></div>}
 {term&&![...grouped.keys()].some(id=>lookup.get(id)!.external_id.toLowerCase().includes(term.toLowerCase()))&&<p className="no-hits">没有匹配的关联资源</p>}
 {grouped.size?[...grouped].filter(([id])=>lookup.get(id)!.external_id.toLowerCase().includes(term.toLowerCase())).sort((a,b)=>Number(a[1].every(r=>r.role==='reference'))-Number(b[1].every(r=>r.role==='reference'))).map(([key,relations])=>{const neighbor=lookup.get(key)!;return <div className="neighbor-row" key={key}><button className="neighbor-name" onClick={()=>onNode(neighbor)}><span className={`mini-kind ${neighbor.kind}`}><KindIcon kind={neighbor.kind} size={15}/></span><strong>{neighbor.external_id}</strong><ChevronRight size={14}/></button><div className="neighbor-meta"><span>{[...new Set(relations.map(r=>roleName(r)+(r.review_status==='pending'?'（待复核）':'')))].join(' · ')}</span><button onClick={()=>onEvidence(relations[0].id)} aria-label={`查看与 ${neighbor.external_id} 的关联证据`}>查看证据<ArrowRight size={12}/></button></div></div>;}):<Empty text="当前视图中没有关联" hint="可以调整筛选条件或查看完整资源详情。"/>}
 <a className="source-link" href={entity.url} target="_blank" rel="noreferrer">打开原始资源<ExternalLink size={13}/></a></div></>;
}

export function EvidencePanel({id,onClose,onBack,backLabel,relations,onRoleChange,header}:{onBack?:()=>void;backLabel?:string;header?:React.ReactNode;id:string;onClose:()=>void;relations?:Relation[];onRoleChange?:(id:string)=>void}){
 const prefix=useId();
 const [activeId,setActiveId]=useState(id);
 useEffect(()=>setActiveId(id),[id]);
 const effectiveId=onRoleChange?id:activeId;
 const evidence=useApi<EvidenceData>(`/api/relations/${encodeURIComponent(effectiveId)}/evidence`);
 const keyboardTarget=useRef<string|null>(null);
 useEffect(()=>{if(!evidence.loading&&evidence.data&&keyboardTarget.current){document.getElementById(`${prefix}-relation-tab-${keyboardTarget.current}`)?.focus();keyboardTarget.current=null;}},[evidence.loading,evidence.data]);
 const sourceRelations=useApi<{items:Relation[]}>(!relations&&evidence.data?`/api/entities/${evidence.data.source.id}/relations?review_status=reviewed`:null);
 const pair=useMemo(()=>{
  if(!evidence.data)return [];
  const current=evidence.data.relation;
  const all=relations??sourceRelations.data?.items??[current];
  const order=Object.keys(roleLabels);
  return all.filter(r=>r.source_id===current.source_id&&r.target_id===current.target_id).sort((a,b)=>order.indexOf(a.role)-order.indexOf(b.role));
 },[evidence.data,relations,sourceRelations.data]);
 const changeRole=(next:string)=>{setActiveId(next);onRoleChange?.(next);};
 const items=useMemo(()=>[...(evidence.data?.items??[])].sort((a,b)=>{
  const score=(e:typeof a)=>/git clone|from .+ import|pip install/.test(e.excerpt)?10:0;
  return score(b)-score(a)||a.line_start-b.line_start;
 }),[evidence.data]);
 return <>{header??<div className="inspector-heading"><span>{onBack&&<button className="icon-button" title={backLabel} onClick={onBack}><ArrowLeft size={16}/></button>}关联详情</span><button className="icon-button" aria-label="关闭证据" onClick={onClose}><X size={17}/></button></div>}
 {evidence.loading?<Loading/>:evidence.error?<ErrorState message={evidence.error} retry={evidence.retry}/>:evidence.data&&<div className="evidence-content">
  <div className="relation-overview"><div className="relation-route"><span className={`mini-kind ${evidence.data.source.kind}`}><KindIcon kind={evidence.data.source.kind}/></span><Link to={`/entities/${evidence.data.source.id}`} title={evidence.data.source.external_id}>{evidence.data.source.name}</Link><ArrowRight size={16}/><span className={`mini-kind ${evidence.data.target.kind}`}><KindIcon kind={evidence.data.target.kind}/></span><Link to={`/entities/${evidence.data.target.id}`} title={evidence.data.target.external_id}>{evidence.data.target.name}</Link></div>
  <div className="relation-tabs" role="tablist" aria-label="关联角色">{pair.map((r,index)=><button id={`${prefix}-relation-tab-${r.id}`} key={r.id} role="tab" aria-selected={effectiveId===r.id} aria-controls={`${prefix}-relation-evidence-body`} tabIndex={effectiveId===r.id?0:-1} className={effectiveId===r.id?'active':''} onClick={()=>changeRole(r.id)} onKeyDown={event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();const next=pair[(index+(event.key==='ArrowRight'?1:pair.length-1))%pair.length];keyboardTarget.current=next.id;changeRole(next.id);}}}>{roleName(r)}{pair.length>1&&r.is_primary===true&&<span className="role-rank primary">主</span>}{pair.length>1&&r.is_primary===false&&<span className="role-rank secondary">次</span>}</button>)}</div>
  <p className="relationship-explanation">{items[0]?.rationale}</p></div>
  <div id={`${prefix}-relation-evidence-body`} role="tabpanel" aria-labelledby={`${prefix}-relation-tab-${effectiveId}`} className="evidence-body"><div className="evidence-body-heading"><span><FileText size={14}/>原文证据{items.length>1&&<span className="evidence-meta-pill">共 {items.length} 条</span>}{typeof evidence.data.relation.confidence==='number'&&<span className="evidence-meta-pill">规则评分 {Math.round(evidence.data.relation.confidence*100)}%</span>}</span><ReviewBadge status={evidence.data.relation.review_status} method={evidence.data.relation.method}/></div>
  {items[0]&&<EvidenceExcerpt item={items[0]}/>}
  {items.length>1&&<details className="more-evidence"><summary>另有 {items.length-1} 条原文依据</summary>{items.slice(1).map(item=><EvidenceExcerpt key={item.id} item={item}/>)}</details>}
  <div className="evidence-method"><Info size={14}/><span>{evidence.data.relation.method==='manual'?'经人工核验':evidence.data.relation.method==='llm'?'经 LLM 语义分类识别':'由 V2 章节与摘录规则分类'}（{evidence.data.relation.review_status==='reviewed'?'已通过':'待人工复核'}）。证据来自本地保存的公开文档快照。</span></div>
  <Link className="button full target-detail" to={`/entities/${evidence.data.target.id}`}>{evidence.data.target.kind==='repository'?<Code2 size={15}/>:<KindIcon kind={evidence.data.target.kind}/>}查看{evidence.data.target.kind==='repository'?'仓库':'资源'}详情<ArrowUpRight size={14}/></Link>
  </div></div>}</>;
}

function EvidenceExcerpt({item}:{item:EvidenceData['items'][number]}){
 const section=item.section.split(' / ').at(-1)?.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1')||'README';
 return <section className="evidence-item"><pre>{item.excerpt}</pre><div className="evidence-source-line"><span><FileText size={13}/>README.md</span><span title={item.section}>{section}</span></div><dl className="source-details"><dt>原文位置</dt><dd>第 {item.line_start}{item.line_end!==item.line_start?`–${item.line_end}`:''} 行</dd><dt>来源版本</dt><dd className="mono" title={item.revision||''}>{item.revision?.slice(0,12)||'未获取'}</dd><dt>采集日期</dt><dd>{date(item.collected_at)}</dd></dl><a className="read-original" href={item.source_url} target="_blank" rel="noreferrer">阅读原始文档<ExternalLink size={13}/></a></section>;
}
