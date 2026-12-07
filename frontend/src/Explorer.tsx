import {useContext,useEffect,useMemo,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowUpRight,Layers,Maximize2,Minus,Plus,RotateCcw,Search,Sparkles} from 'lucide-react';
import {query,useApi} from './api';
import {EvidencePanel,NodeInspector} from './Inspector';
import {NetworkGraph} from './Graph';
import type {GraphHandle} from './Graph';
import {kindLabels,roleLabels} from './types';
import type {Entity,GraphData,Kind,Role} from './types';
import {Empty,ErrorState,KindIcon,Legend,Loading,SnapshotContext,TaskOptions,taskName} from './ui';

const kinds:Kind[]=['model','dataset','repository'];
const roles=Object.keys(roleLabels) as Role[];
const showcaseHubs=[
 {id:'repository-155220641',label:'huggingface/transformers'},
 {id:'repository-498011141',label:'huggingface/diffusers'},
 {id:'repository-589831718',label:'Comfy-Org/ComfyUI'},
 {id:'repository-703686617',label:'michaelfeil/infinity'},
 {id:'model-bge-m3',label:'BAAI/bge-m3'},
];

export default function Explorer(){
 const snapshot=useContext(SnapshotContext)!;
 const [params,setParams]=useSearchParams();
 const graphRef=useRef<GraphHandle>(null);
 const [search,setSearch]=useState('');
 const [searchOpen,setSearchOpen]=useState(false);
 const [expandedData,setExpandedData]=useState<Record<string,GraphData>>({});
 const [expandingId,setExpandingId]=useState<string|null>(null);
 const [expandMessage,setExpandMessage]=useState('');

 const role=params.get('role')||'';
 const kind=params.get('kind')||'';
 const task=params.get('task')||'';
 const namespace=params.get('namespace')||'';
 const isLargeSnapshot=snapshot.counts.repository>=50;
 const defaultCenter=isLargeSnapshot?'repository-155220641':'model-bge-m3';
 const center=params.get('view')==='all'?'':params.get('center')||defaultCenter;
 const reviewed=params.get('pending')==='1'?'all':'reviewed';

 useEffect(()=>{setExpandedData({});setExpandMessage('');},[center,role,kind,task,namespace,reviewed]);
 useEffect(()=>{if(!expandMessage)return;const t=window.setTimeout(()=>setExpandMessage(''),3500);return()=>window.clearTimeout(t);},[expandMessage]);

 const graph=useApi<GraphData>(kind==='none'||role==='none'?null:query('/api/graph',{role,kind,center_id:center,task,namespace,review_status:reviewed,limit:center?100:56}));
 const matches=useApi<{items:Entity[];total:number}>(search.trim()?query('/api/entities',{q:search,page_size:7}):null);

 const baseGraphData=kind==='none'||role==='none'?{nodes:[],edges:[],total_nodes:0,truncated:false,limit:100,center_id:null}:graph.data;
 const mergedGraph=useMemo<GraphData|null>(()=>{
  if(!baseGraphData)return null;
  const entries=Object.values(expandedData);
  if(!entries.length)return baseGraphData;
  const nodeMap=new Map(baseGraphData.nodes.map(n=>[n.id,n]));
  const edgeMap=new Map(baseGraphData.edges.map(e=>[e.id,e]));
  entries.forEach(sub=>{
   sub.nodes.forEach(n=>nodeMap.set(n.id,n));
   sub.edges.forEach(e=>edgeMap.set(e.id,e));
  });
  return {...baseGraphData,nodes:[...nodeMap.values()],edges:[...edgeMap.values()]};
 },[baseGraphData,expandedData]);

 const expandedIds=useMemo(()=>new Set(Object.keys(expandedData)),[expandedData]);

 const requestedNode=params.get('selected');
 const rawEdgeParam=params.get('relation')||(!requestedNode&&!isLargeSnapshot&&center==='model-bge-m3'?'relation-001':undefined);
 const selectedRelation=mergedGraph?.edges.find(r=>r.id===rawEdgeParam);
 const edgeId=selectedRelation?.id;
 const nodeId=requestedNode&&requestedNode!=='none'?requestedNode:!edgeId&&center&&requestedNode!=='none'?center:undefined;
 const selectedEntity=mergedGraph?.nodes.find(n=>n.id===nodeId);
 const hasInspector=!!selectedRelation||!!selectedEntity;

 useEffect(()=>{
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape'&&hasInspector){
    setParams(p=>{const next=new URLSearchParams(p);next.delete('relation');next.set('selected','none');return next;});
   }
  };
  window.addEventListener('keydown',onKey);
  return()=>window.removeEventListener('keydown',onKey);
 },[hasInspector,setParams]);

 const expandNode=async(entity:Entity)=>{
  if(entity.id===center||expandedData[entity.id]||expandingId===entity.id)return;
  setExpandingId(entity.id);
  setExpandMessage('');
  try{
   const resp=await fetch(query('/api/graph',{role,kind,center_id:entity.id,task,namespace,review_status:reviewed}));
   if(!resp.ok)return;
   const sub=await resp.json() as GraphData;
   const existingNodeIds=new Set(mergedGraph?.nodes.map(n=>n.id)||[]);
   const existingEdgeIds=new Set(mergedGraph?.edges.map(e=>e.id)||[]);
   const addsNew=sub.nodes.some(n=>!existingNodeIds.has(n.id))||sub.edges.some(e=>!existingEdgeIds.has(e.id));
   if(!addsNew){
    setExpandMessage(`${entity.name} 在当前筛选下已无更多新关联`);
    setParams(p=>{const next=new URLSearchParams(p);next.set('selected',entity.id);next.delete('relation');return next;});
    return;
   }
   setExpandedData(prev=>({...prev,[entity.id]:sub}));
   setParams(p=>{const next=new URLSearchParams(p);next.set('selected',entity.id);next.delete('relation');return next;});
  }finally{
   setExpandingId(null);
  }
 };

 const centerEntity=mergedGraph?.nodes.find(n=>n.id===center);
 const pairs=new Set(mergedGraph?.edges.map(r=>`${r.source_id}|${r.target_id}`));
 const update=(key:string,value:string)=>setParams(p=>{const next=new URLSearchParams(p);if(value)next.set(key,value);else next.delete(key);return next;});
 const toggle=(key:string,value:string,all:string[])=>{const current=params.get(key)?.split(',')||all;const next=current.includes(value)?current.filter(v=>v!==value):[...current,value];update(key,next.length===all.length?'':next.length?next.join(','):'none');};
 const closeInspector=()=>setParams(p=>{const next=new URLSearchParams(p);next.delete('relation');next.set('selected','none');return next;});
 const selectEdge=(id:string)=>setParams(p=>{const next=new URLSearchParams(p);next.set('relation',id);next.delete('selected');return next;});
 const selectNode=(entity:Entity)=>setParams(p=>{const next=new URLSearchParams(p);next.set('selected',entity.id);next.delete('relation');return next;});
 const searchPick=(entity:Entity)=>{setSearch('');setSearchOpen(false);setParams({center:entity.id,selected:entity.id});};

 const activeKinds=kind==='none'?[]:kind?kind.split(','):kinds;
 const activeRoles=role==='none'?[]:role?role.split(','):roles;

 return <div className="page explorer-shell">
  <section className="explorer-hero">
   <div className="hero-top">
    <div>
     <span className="eyebrow">CROSS-PLATFORM DEPENDENCY ATLAS</span>
     <h1>跨平台开源 AI 生态图谱</h1>
     <p>输入 Hugging Face 模型、数据集或 GitHub 代码仓库，正向查询配套代码工具，或反向追踪代码项目支撑的 AI 资源。</p>
    </div>
    <div className="hero-search-wrap">
     <div className="hero-search">
      <Search size={17}/>
      <input id="explorer-search" aria-label="搜索模型、数据集或仓库" placeholder="搜索模型、数据集或 GitHub 仓库（如 transformers、diffusers、bge-m3）…" value={search} onChange={event=>{setSearch(event.target.value);setSearchOpen(true);}} onFocus={()=>setSearchOpen(true)} onKeyDown={event=>{if(event.key==='Escape')setSearchOpen(false);if(event.key==='Enter'&&matches.data?.items[0])searchPick(matches.data.items[0]);}}/>
      {search&&<button className="clear-search" onClick={()=>{setSearch('');setSearchOpen(false);}} aria-label="清空搜索">清空</button>}
     </div>
     {search&&searchOpen&&<div className="search-results">{matches.loading?<Loading/>:matches.error?<span className="search-empty">搜索失败，请重试</span>:matches.data?.items.length?matches.data.items.map(entity=><button key={entity.id} onClick={()=>searchPick(entity)}><span className={`mini-kind ${entity.kind}`}><KindIcon kind={entity.kind}/></span><span><strong>{entity.external_id}</strong><small>{kindLabels[entity.kind]} · {taskName(entity.task)||entity.namespace}</small></span><ArrowUpRight size={15}/></button>):<span className="search-empty">没有找到匹配的资源</span>}</div>}
    </div>
   </div>

   <div className="hero-hubs">
    <span className="hubs-label"><Sparkles size={13}/>热门枢纽示例：</span>
    {(isLargeSnapshot?showcaseHubs:[showcaseHubs[4]]).map(h=><button key={h.id} className={`hub-chip ${center===h.id?'active':''}`} onClick={()=>setParams({center:h.id,selected:h.id})}>{h.label}</button>)}
    <button className={`hub-chip ${!center?'active':''}`} onClick={()=>setParams({view:'all',selected:'none'})}><Layers size={12}/>核心生态骨架</button>
   </div>
  </section>

  <section className="explorer-filter-bar surface" aria-label="图谱筛选条件">
   <div className="filter-group">
    <span className="filter-group-label">节点</span>
    {kinds.map(k=><button key={k} className={`pill-toggle ${activeKinds.includes(k)?`active ${k}`:''}`} onClick={()=>toggle('kind',k,kinds)}><KindIcon kind={k} size={13}/>{kindLabels[k]}<small>{snapshot.counts[k]}</small></button>)}
   </div>
   <div className="filter-group">
    <span className="filter-group-label">关系</span>
    {roles.map(r=><button key={r} className={`pill-toggle ${activeRoles.includes(r)?'active':''}`} onClick={()=>toggle('role',r,roles)}>{roleLabels[r]}</button>)}
   </div>
   <div className="filter-selects">
    <select aria-label="按任务筛选" value={task} onChange={event=>update('task',event.target.value)}><TaskOptions tasks={snapshot.facets.tasks}/></select>
    <select aria-label="按发布者筛选" value={namespace} onChange={event=>update('namespace',event.target.value)}><option value="">全部发布者</option>{snapshot.facets.namespaces.map(t=><option key={t}>{t}</option>)}</select>
    <button className="button quiet" onClick={()=>{setParams(center?{center,selected:center}:{view:'all'});setSearch('');setExpandedData({});}}><RotateCcw size={13}/>重置</button>
   </div>
  </section>

  <div className={`explorer-workspace ${hasInspector?'with-inspector':''}`}>
   <section className="surface graph-card">
    <div className="graph-toolbar">
     <div className="graph-view-title">
      <h2>{centerEntity?centerEntity.external_id:'核心生态骨架图'}</h2>
      <span className="count-pill">{mergedGraph?.nodes.length??0} 节点 · {pairs.size} 连线</span>
      {expandedIds.size>0&&<button className="expand-reset-pill" onClick={()=>setExpandedData({})}>已展开 {expandedIds.size} 个节点 · 收起</button>}
      {expandingId&&<span className="muted small">正在展开节点…</span>}
      {expandMessage&&<span className="expand-feedback-pill">{expandMessage}</span>}
     </div>
     <div className="graph-view-actions">
      <span className="graph-hint">双击外围节点可展开更多关联</span>
     </div>
    </div>

    <div className="canvas-workspace">
     {kind==='none'||role==='none'?<Empty/>:graph.loading?<Loading/>:graph.error?<ErrorState message={graph.error} retry={graph.retry}/>:mergedGraph?.nodes.length?<NetworkGraph ref={graphRef} data={mergedGraph} selectedId={selectedEntity?.id} selectedEdgeId={selectedRelation?.id} expandedIds={expandedIds} onNode={selectNode} onEdge={selectEdge} onExpand={expandNode} onClear={closeInspector}/>:<Empty/>}
     <div className="canvas-bottom">
      <Legend/>
      <div className="zoom-controls">
       <button aria-label="放大图谱" title="放大" onClick={()=>graphRef.current?.zoom(1.22)}><Plus size={16}/></button>
       <button aria-label="缩小图谱" title="缩小" onClick={()=>graphRef.current?.zoom(.82)}><Minus size={16}/></button>
       <button aria-label="适应画布" title="适应画布" onClick={()=>graphRef.current?.fit()}><Maximize2 size={15}/></button>
      </div>
     </div>
    </div>

    <div className="canvas-status">
     <span>{mergedGraph?.edges.length??0} 条核验关系 · 滚轮用于正常上下浏览页面，图谱缩放请点击右下角按钮</span>
     <Link to="/resources">前往资源目录浏览全部 {snapshot.counts.model+snapshot.counts.dataset+snapshot.counts.repository} 项<ArrowUpRight size={13}/></Link>
    </div>
    {mergedGraph?.truncated&&<div className="truncation">核心生态骨架精选展示前 {mergedGraph.nodes.length} 个高关联节点，可使用顶部搜索定位单个项目或前往资源目录浏览全部 {mergedGraph.total_nodes} 个资源。</div>}
   </section>

   {hasInspector&&<aside className="surface inspector-card" aria-label={selectedRelation?'关联详情':'资源详情'}>
    {selectedRelation?<EvidencePanel id={selectedRelation.id} relations={mergedGraph!.edges} onRoleChange={selectEdge} onClose={closeInspector}/>:selectedEntity&&<NodeInspector entity={selectedEntity} graph={mergedGraph!} onClose={closeInspector} onNode={selectNode} onEvidence={selectEdge} onExpand={selectedEntity.id!==center&&(selectedEntity.neighbor_count||0)>1?()=>expandNode(selectedEntity):undefined} isExpanded={expandedIds.has(selectedEntity.id)} onFocus={()=>setParams(p=>{const next=new URLSearchParams(p);next.set('center',selectedEntity.id);next.set('selected',selectedEntity.id);next.delete('relation');next.delete('view');return next;})}/>}
   </aside>}
  </div>
 </div>;
}
