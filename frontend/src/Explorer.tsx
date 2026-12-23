import PathTools,{download,saveData} from './PathTools';
import {Route,Image,Download,SlidersHorizontal,Expand,Shrink,Scan,MousePointer2,Focus,Share2} from 'lucide-react';
import {useContext,useEffect,useMemo,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {useGraphSteps,withoutBranch} from './useGraphSteps';
import {ArrowLeft,ArrowUpRight,Check,GitFork,Info,ChevronDown,Maximize2,Minus,Plus,RotateCcw,Sparkles,X} from 'lucide-react';
import {query,useApi} from './api';
import {EvidencePanel,NodeInspector} from './Inspector';
import {NetworkGraph} from './Graph';
import {overviewGroups} from './overviewLayout';
import type {GraphHandle} from './Graph';
import {ResourceSearch} from './ResourceSearch';
import ResourceFilters from './ResourceFilters';
import {kindLabels,roleLabels} from './types';
import type {Entity,GraphData,Kind,Role} from './types';
import {Empty,ErrorState,KindIcon,Legend,Loading,SnapshotContext,taskName} from './ui';

const overviewSizes=[32,56,88];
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
 const [params]=useSearchParams();
 const graphRef=useRef<GraphHandle>(null);
 const [tool,setTool]=useState<'filters'|'path'|null>(null);
 const filtersOpen=tool==='filters';
 const showPath=tool==='path';
 const filterButton=useRef<HTMLButtonElement>(null);
 const pathButton=useRef<HTMLButtonElement>(null);
 const filterPanel=useRef<HTMLElement>(null);
 const pathPanel=useRef<HTMLElement>(null);
 const closeTool=()=>{
  setTool(null);
  (filtersOpen?filterButton:pathButton).current?.focus({preventScroll:true});
 };
 useEffect(()=>{
  if(!tool)return;
  const dismiss=(event:Event)=>{
   const target=event.target;
   if(target instanceof Node&&![filterPanel,pathPanel,filterButton,pathButton].some(ref=>ref.current?.contains(target)))setTool(null);
  };
  document.addEventListener('pointerdown',dismiss,true);
  document.addEventListener('focusin',dismiss,true);
  return()=>{
   document.removeEventListener('pointerdown',dismiss,true);
   document.removeEventListener('focusin',dismiss,true);
  };
 },[tool]);
 const [wide,setWide]=useState(false);
 const [zoom,setZoom]=useState(100);
 const expansion=useRef<AbortController|null>(null);
 const sidebar=useRef<HTMLElement>(null);
 const revealPanel=()=>{if(window.innerWidth<=920)requestAnimationFrame(()=>sidebar.current?.scrollIntoView({block:'start'}))};
 const canvas=useRef<HTMLElement>(null);
 const [expandingId,setExpandingId]=useState<string|null>(null);
 const [expandMessage,setExpandMessage]=useState('');

 const role=params.get('role')||'';
 const kind=params.get('kind')||'';
 const task=params.get('task')||'';
 const namespace=params.get('namespace')||'';
 const isLargeSnapshot=snapshot.counts.repository>=50;
 const defaultCenter='model-bge-m3';
 const center=params.get('view')==='all'?'':params.get('center')||defaultCenter;
 const size=Number(params.get('size'));
 const overviewLimit=overviewSizes.includes(size)?size:56;
 const [highlight,setHighlight]=useState(false);
 const reviewed=params.get('pending')==='1'?'all':'reviewed';

 const branchUrl=(id:string)=>query('/api/graph',{role,kind,center_id:id,task,namespace,review_status:reviewed});
 const {step,evidenceFrom,expanded:expandedData,restoring,restoreError,retry,push,replace,back,restoreCamera}=useGraphSteps(graphRef,branchUrl);
 const cancelExpansion=()=>{expansion.current?.abort();setExpandingId(null);setExpandMessage('')};
 const showCanvas=()=>{if(window.innerWidth<=920)requestAnimationFrame(()=>canvas.current?.scrollIntoView({block:'start'}))};
 const goBack=()=>{cancelExpansion();setWide(false);back();showCanvas()};
 useEffect(()=>{setExpandMessage('');setExpandingId(null);return()=>expansion.current?.abort()},[center,role,kind,task,namespace,reviewed,expandedData]);
 useEffect(()=>{if(!expandMessage)return;const t=window.setTimeout(()=>setExpandMessage(''),3500);return()=>window.clearTimeout(t);},[expandMessage]);

 const graph=useApi<GraphData>(kind==='none'||role==='none'?null:query('/api/graph',{role,kind,center_id:center,task,namespace,review_status:reviewed,limit:center?100:overviewLimit}),true);

 const busy=graph.loading||restoring;
 useEffect(()=>{restoreCamera(!busy&&!graph.error)});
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

 const overview=useMemo(()=>!center&&mergedGraph&&!mergedGraph.center_id?overviewGroups(mergedGraph):undefined,[center,mergedGraph]);
 const expandedIds=useMemo(()=>new Set(Object.keys(expandedData)),[expandedData]);

 const expandableIds=useMemo(()=>{
  const shown=new Map<string,Set<string>>();
  for(const {source_id:a,target_id:b,review_status} of mergedGraph?.edges??[]){
   if(review_status!=='reviewed')continue;
   if(!shown.has(a))shown.set(a,new Set());
   if(!shown.has(b))shown.set(b,new Set());
   shown.get(a)!.add(b);shown.get(b)!.add(a);
  }
  // neighbor_count only includes reviewed links. With pending links, query the server.
  return new Set(mergedGraph?.nodes.filter(n=>n.id!==center&&(reviewed==='all'||n.neighbor_count>(shown.get(n.id)?.size??0))).map(n=>n.id));
 },[mergedGraph,center,reviewed]);
 const requestedNode=params.get('selected');
 const rawEdgeParam=params.get('relation')||(!requestedNode&&!isLargeSnapshot&&center==='model-bge-m3'?'relation-001':undefined);
 const selectedRelation=mergedGraph?.edges.find(r=>r.id===rawEdgeParam);
 const edgeId=selectedRelation?.id;
 const nodeId=requestedNode&&requestedNode!=='none'?requestedNode:!edgeId&&center&&requestedNode!=='none'?center:undefined;
 const selectedEntity=selectedRelation?undefined:mergedGraph?.nodes.find(n=>n.id===nodeId);
 const hasSelection=!!selectedRelation||!!selectedEntity;
 const hasInspector=hasSelection&&params.get('panel')!=='closed';
 const highlighting=highlight&&!hasSelection&&!!overview?.shared.size;
 useEffect(()=>{if(center||hasSelection)setHighlight(false)},[center,hasSelection]);
 const nodeParams=(id:string,inPlace=false)=>{
  const next=new URLSearchParams(params);
  next.set('selected',id);next.delete('relation');
  // A double click changes the selection without opening a closed sidebar.
  if(inPlace&&!hasInspector)next.set('panel','closed');else next.delete('panel');
  return next;
 };

 useEffect(()=>{
  const onKey=(event:KeyboardEvent)=>{
   if(event.key!=='Escape'||event.defaultPrevented||document.querySelector('dialog[open]'))return;
   if(tool){closeTool();return}
   if(wide){setWide(false);return}
   if(hasSelection)closeInspector();
  };
  window.addEventListener('keydown',onKey);
  return()=>window.removeEventListener('keydown',onKey);
 },[hasSelection,replace,tool,wide]);

 const collapse=(id?:string,inPlace=false)=>{
  cancelExpansion();
  const next=id?nodeParams(id,inPlace):new URLSearchParams(params);
  if(step?.added&&(step.added===id||(!id&&expandedIds.size===1))&&step.previousSearch===next.toString()){
   if(inPlace)back(true);else goBack();
   return;
  }
  const remaining=id&&baseGraphData?withoutBranch(baseGraphData,expandedData,id):{};
  if(!id){
   const visible=edgeId?baseGraphData?.edges.some(r=>r.id===edgeId):baseGraphData?.nodes.some(n=>n.id===nodeId);
   if(!visible){next.delete('relation');next.set('selected','none');next.delete('panel')}
  }
  push(next,'撤销收起',remaining);
  if(!inPlace)showCanvas();
 };
 const expandNode=async(entity:Entity,inPlace=false)=>{
  if(busy)return;
  if(expandedData[entity.id]){collapse(entity.id,inPlace);return}
  if(entity.id===center||expandingId===entity.id)return;
  const next=nodeParams(entity.id,inPlace);
  if(!expandableIds.has(entity.id)){
   cancelExpansion();replace(next);
   setExpandMessage(entity.name+' 暂无更多关联');
   return;
  }
  expansion.current?.abort();
  const controller=new AbortController();
  expansion.current=controller;
  setExpandingId(entity.id);
  setExpandMessage('');
  try{
   const resp=await fetch(branchUrl(entity.id),{signal:controller.signal});
   if(!resp.ok)throw Error();
   const sub=await resp.json() as GraphData;
   if(controller.signal.aborted)return;
   const existingNodeIds=new Set(mergedGraph?.nodes.map(n=>n.id)||[]);
   const existingEdgeIds=new Set(mergedGraph?.edges.map(e=>e.id)||[]);
   const addsNew=sub.nodes.some(n=>!existingNodeIds.has(n.id))||sub.edges.some(e=>!existingEdgeIds.has(e.id));
   if(!addsNew){
    replace(next);
    setExpandMessage(`${entity.name} 在当前筛选下已无更多新关联`);
    return;
   }
   push(next,'撤销展开 · '+entity.name,{...expandedData,[entity.id]:sub},entity.id);
   if(!inPlace)showCanvas();
  }catch{
   if(!controller.signal.aborted){replace(next);setExpandMessage('展开失败，请再次尝试')}
  }finally{
   if(!controller.signal.aborted)setExpandingId(null);
  }
 };

 const centerEntity=mergedGraph?.nodes.find(n=>n.id===center);
 const source=selectedRelation&&mergedGraph?.nodes.find(n=>n.id===selectedRelation.source_id);
 const target=selectedRelation&&mergedGraph?.nodes.find(n=>n.id===selectedRelation.target_id);
 const fromNode=[source,target].find(n=>n&&n.id===evidenceFrom)??centerEntity;
 const graphName=centerEntity?.external_id||(center?'局部图谱':'核心生态图谱');
 const title=selectedEntity?.external_id??(source&&target?source.external_id+' → '+target.external_id:graphName);
 const context=selectedRelation?'已选连线':selectedEntity?.id===center?'已选中心节点':selectedEntity?'已选节点':centerEntity?'图谱中心':'';
 const selectedBranch=selectedEntity&&(selectedEntity===centerEntity?baseGraphData:expandedData[selectedEntity.id]);
 const pairs=new Set(mergedGraph?.edges.map(r=>`${r.source_id}|${r.target_id}`));
 const applyFilter=(next:URLSearchParams|Record<string,string>)=>{
  cancelExpansion();
  if(expandedIds.size||restoring)push(next,'返回筛选前');
  else replace(next);
 };
 const update=(key:string,value:string)=>{
  const next=new URLSearchParams(params);
  if(value)next.set(key,value);else next.delete(key);
  if(expandedIds.size){next.delete('relation');next.delete('panel');next.set('selected',center||'none')}
  applyFilter(next);
 };
 const changeOverviewSize=(limit:number)=>{
  const next=new URLSearchParams(params);
  if(limit===56)next.delete('size');else next.set('size',String(limit));
  next.delete('relation');next.set('selected','none');
  applyFilter(next);
 };
 const toggle=(key:string,value:string,all:string[])=>{const current=params.get(key)==='none'?[]:params.get(key)?.split(',')||all;const next=current.includes(value)?current.filter(v=>v!==value):[...current,value];update(key,next.length===all.length?'':next.length?next.join(','):'none');};
 const closeInspector=()=>{
  cancelExpansion();
  const next=new URLSearchParams(params);
  next.delete('relation');next.delete('panel');next.set('selected','none');replace(next);
 };
 const selectEdge=(id:string)=>{
  cancelExpansion();
  const next=new URLSearchParams(params);
  next.set('relation',id);next.delete('panel');
  // Remember the originating endpoint for the back button, including role switches.
  const edge=mergedGraph?.edges.find(r=>r.id===id);
  const origin=selectedEntity?.id??evidenceFrom;
  next.delete('selected');
  replace(next,edge&&(edge.source_id===origin||edge.target_id===origin)?origin:undefined);
 };
 const selectNode=(entity:Entity)=>{cancelExpansion();replace(nodeParams(entity.id))};
 const changeView=(next:URLSearchParams|Record<string,string>)=>{
  cancelExpansion();setWide(false);
  push(next,center?'返回 '+(centerEntity?.external_id||center):'返回全局概览');
  showCanvas();
 };
 const goCenter=(id:string)=>{
  if(id===center&&!role&&!kind&&!task&&!namespace&&reviewed==='reviewed'){
   replace({center:id,selected:id});setWide(false);return;
  }
  changeView({center:id,selected:id});
 };
 const focusNode=(id:string)=>{
  const next=new URLSearchParams(params);
  next.set('center',id);next.set('selected',id);next.delete('relation');next.delete('view');next.delete('size');next.delete('panel');
  changeView(next);
 };
 const filterCount=[role,kind,task,namespace].filter(Boolean).length;
 const examples=isLargeSnapshot?showcaseHubs:[showcaseHubs[4]];
 const reset=()=>applyFilter(center?{center,selected:center}:{view:'all'});
 const activeKinds=kind==='none'?[]:kind?kind.split(','):kinds;
 const activeRoles=role==='none'?[]:role?role.split(','):roles;
 const canBroaden=center&&(task||namespace)&&activeKinds.some(k=>k!=='repository')&&activeRoles.length>0
  &&!busy&&!graph.error&&mergedGraph&&!mergedGraph.nodes.some(n=>n.kind!=='repository');
 const searchGlobal=()=>{
  const next=new URLSearchParams(params);
  next.delete('center');next.delete('relation');next.set('view','all');next.set('selected','none');
  closeTool();changeView(next);
 };

 return <div className={'page explorer-shell'+(wide?' wide-graph':'')}>
  <div className="studio-tools">
   <h1 className="screen-only">跨平台开源 AI 生态图谱</h1>
   <ResourceSearch id="explorer-search" label="搜索模型、数据集或仓库" placeholder="搜索模型、数据集或代码仓库" choose={e=>goCenter(e.id)}
    suggestions={examples.map(h=>({id:h.id,external_id:h.label,kind:h.id.startsWith('model-')?'model':'repository'}))}/>
   <div className="view-switch" role="group" aria-label="图谱范围">
    <button aria-pressed={!!center} onClick={()=>!center&&goCenter(selectedEntity?.id||defaultCenter)}><Focus size={16}/>局部图谱</button>
    <button aria-pressed={!center} title="全局骨架 · 查看核心仓库及其关联资源" onClick={()=>center&&changeView({view:'all',selected:'none'})}><Share2 size={16}/>全局概览</button>
   </div>
   <button ref={filterButton} className="button filter-trigger" aria-expanded={filtersOpen} aria-controls={filtersOpen?'graph-filters':undefined}
    onClick={()=>setTool(filtersOpen?null:'filters')}>
    <SlidersHorizontal size={16}/>筛选与示例
    {filterCount>0?<b>{filterCount}</b>:<ChevronDown size={15}/>}
   </button>
   {filtersOpen&&<section ref={filterPanel} id="graph-filters" className="explorer-tool-panel explorer-filter-bar" aria-label="图谱筛选条件">
    <div className="filter-heading">
     <h2><SlidersHorizontal size={16}/>图谱筛选</h2>
     <button className="filter-reset" onClick={reset} disabled={!filterCount&&reviewed==='reviewed'}><RotateCcw size={14}/>重置</button>
     <button className="icon-button" aria-label="关闭筛选面板" onClick={closeTool}><X size={17}/></button>
    </div>
    <div className="filter-fields">
     <div className="filter-search">
      <ResourceFilters task={task} namespace={namespace} nodes={mergedGraph?.nodes} onChange={update}/>
      <p>按任务和发布者筛选模型与数据集，保留关联仓库。</p>
     </div>
     <div className="filter-group" role="group" aria-labelledby="filter-kinds">
      <div className="filter-title">
       <h3 id="filter-kinds">节点类型</h3><span>{activeKinds.length} / {kinds.length}</span>
       {kind&&<button onClick={()=>update('kind','')} aria-label="全选节点类型">全选</button>}
      </div>
      <div className="filter-kinds">
       {kinds.map(k=><button key={k} aria-pressed={activeKinds.includes(k)} className={`pill-toggle ${activeKinds.includes(k)?`active ${k}`:''}`} onClick={()=>toggle('kind',k,kinds)}>
        <KindIcon kind={k} size={15}/>{kindLabels[k]}<Check size={14} aria-hidden="true"/>
       </button>)}
      </div>
     </div>
     <div className="filter-group" role="group" aria-labelledby="filter-roles">
      <div className="filter-title">
       <h3 id="filter-roles">关系类型</h3><span>{activeRoles.length} / {roles.length}</span>
       {role&&<button onClick={()=>update('role','')} aria-label="全选关系类型">全选</button>}
      </div>
      <div className="filter-roles">
       {roles.map(r=><button key={r} className="pill-toggle" aria-pressed={activeRoles.includes(r)} onClick={()=>toggle('role',r,roles)}>
        <Check size={13} aria-hidden="true"/>{roleLabels[r]}
       </button>)}
      </div>
     </div>
    </div>
    <details className="filter-examples">
     <summary><Sparkles size={15}/>示例资源<span>{filterCount||reviewed==='all'?'切换中心并重置筛选':examples.length+' 个示例'}</span><ChevronDown size={15}/></summary>
     {examples.map(h=><button key={h.id} aria-current={center===h.id?'true':undefined} onClick={()=>{closeTool();goCenter(h.id)}}>
      <KindIcon kind={h.id.startsWith('model-')?'model':'repository'} size={15}/>
      <span>{h.label}</span>
      {center===h.id?<Check size={15}/>:<ArrowUpRight size={14}/>}
     </button>)}
    </details>
    <div className="filter-footer">
     <span role="status">{busy?'正在更新…':graph.error?'加载失败':canBroaden||!mergedGraph?.nodes.length?'当前视图无匹配项':
      <>当前显示 <b>{mergedGraph.nodes.length}</b> 个节点 · <b>{pairs.size}</b> 条连线</>}</span>
     {canBroaden?<button className="button primary" onClick={searchGlobal}>全局查找</button>:
      <button className="button primary" onClick={closeTool}>完成</button>}
    </div>
   </section>}
   <button ref={pathButton} className="button primary path-trigger" aria-expanded={showPath} aria-controls="graph-path"
    onClick={()=>setTool(showPath?null:'path')}><Route size={17}/>查找路径<ChevronDown size={15}/></button>
   <section ref={pathPanel} id="graph-path" hidden={!showPath} className="explorer-tool-panel path-box" aria-label="路径查询">
    <PathTools key={selectedEntity?.id||centerEntity?.id} open={showPath} initial={selectedEntity||centerEntity} nodes={mergedGraph?.nodes} close={closeTool}/>
   </section>
  </div>

  <div className={`explorer-workspace ${hasInspector&&!wide?'with-inspector':''}`}>
   <section ref={canvas} className="surface graph-card" aria-busy={busy}>
    <div className="graph-toolbar">
     <div className="graph-view-title">
      {step&&<button className="graph-back" aria-label={step.label} title={step.label} onClick={goBack}><ArrowLeft size={16}/><span>{step.added?'撤销展开':step.label}</span></button>}
      <h2 title={title} aria-live="polite">
       {selectedEntity?<KindIcon kind={selectedEntity.kind} size={18}/>:<Scan size={18}/>}
       <span className="graph-subject">
        {context&&<small>{context}{hasSelection&&centerEntity&&selectedEntity!==centerEntity?' · 中心 '+graphName:''}</small>}
        {source&&target?<span className="graph-pair"><span>{source.name}</span> → <span>{target.name}</span></span>:<span>{title}</span>}
       </span>
      </h2>
      <span className="count-pill">{mergedGraph?.nodes.length??0} 节点 · {pairs.size} 连线</span>
      {expandedIds.size>0&&<button className="expand-reset-pill" onClick={()=>collapse()}>全部收起 ({expandedIds.size})</button>}
     </div>
     <div className="graph-view-actions">
      <label className="candidate-toggle"><input type="checkbox" checked={reviewed==='all'} onChange={e=>update('pending',e.target.checked?'1':'')}/>显示待复核</label>
      <button className="export-link" title="导出当前子图数据" disabled={busy||!mergedGraph?.nodes.length} onClick={()=>saveData('atlas-graph',{snapshot:snapshot.snapshot_id,...mergedGraph})}><Download size={14}/>JSON</button>
      <button className="export-link" title="导出高清子图" disabled={busy||!mergedGraph?.nodes.length} onClick={()=>{const img=graphRef.current?.png();if(img)download('atlas-graph.png',img)}}><Image size={14}/>PNG</button>
      <button className="icon-button focus-toggle" title={wide?'退出专注模式':'专注模式'} aria-label={wide?'退出专注模式':'专注模式'} aria-pressed={wide} onClick={()=>setWide(!wide)}>{wide?<Shrink size={17}/>:<Expand size={17}/>}</button>
     </div>
    </div>

    <div className={'canvas-workspace'+(overview?' overview-workspace':'')}>
     {(expandingId||expandMessage)&&<span className="expand-feedback-pill" role="status">{expandMessage||'正在展开节点…'}</span>}
     {overview&&<div className="overview-tools">
      <div className="overview-scale" role="group" aria-label="初始节点上限" title="控制初始展示的节点数量，双击节点可以继续展开">
       <span>节点上限</span>
       {overviewSizes.map(limit=><button key={limit} aria-pressed={overviewLimit===limit} disabled={busy}
        onClick={()=>{if(overviewLimit!==limit)changeOverviewSize(limit)}}>{limit}</button>)}
      </div>
      <button className="overview-highlight" title="突出图中连接到至少两个代码仓库的模型或数据集"
       aria-pressed={highlighting} disabled={!overview.shared.size||busy}
       onClick={()=>{if(hasSelection)closeInspector();setHighlight(!highlighting)}}>
       <GitFork size={15}/><span>共享资源</span><b>{overview.shared.size}</b>
      </button>
     </div>}
     {restoreError?<ErrorState message={restoreError} retry={retry}/>:restoring||graph.loading&&!mergedGraph?<Loading/>:graph.error?<ErrorState message={graph.error} retry={graph.retry}/>:mergedGraph?.nodes.length?<NetworkGraph ref={graphRef} data={mergedGraph} baseData={baseGraphData??undefined} overview={overview} highlightShared={highlighting} selectedId={selectedEntity?.id} selectedEdgeId={selectedRelation?.id} expandedIds={expandedIds} expandableIds={expandableIds} onZoom={setZoom} onNode={n=>{setWide(false);selectNode(n);revealPanel()}} onEdge={id=>{setWide(false);selectEdge(id);revealPanel()}} onExpand={n=>expandNode(n,true)} onClear={hasSelection?closeInspector:undefined}/>:<div className="empty-canvas"><Empty hint={canBroaden?'当前中心下没有匹配资源，可以保留条件在全局图谱中查找。':'试试调整任务、发布者或节点与关系类型。'}/>{canBroaden&&<button className="button primary" onClick={searchGlobal}>在全局图谱中查找</button>}<button className="button" onClick={reset}>重置筛选</button></div>}
     <div className="canvas-bottom">
      <Legend nodes={overview?mergedGraph?.nodes:undefined}/>
      <div className="zoom-controls">
       <button aria-label="缩小图谱" title="缩小" onClick={()=>graphRef.current?.zoom(.82)}><Minus size={16}/></button>
       <button className="zoom-level" aria-label="重置缩放" onClick={()=>graphRef.current?.fit()}>{zoom}%</button>
       <button aria-label="放大图谱" title="放大" onClick={()=>graphRef.current?.zoom(1.22)}><Plus size={16}/></button>
       <button aria-label="适应画布" title="适应画布" onClick={()=>graphRef.current?.fit()}><Maximize2 size={15}/></button>
      </div>
     </div>
    </div>

    <div className="canvas-status">
     {task||namespace?<div className="applied-facets" aria-label="已选条件">
      {task&&<button aria-label="移除任务条件" title={taskName(task)} onClick={()=>update('task','')}><span>任务 · {taskName(task)}</span><X size={13}/></button>}
      {namespace&&<button aria-label="移除发布者条件" title={namespace} onClick={()=>update('namespace','')}><span>发布者 · {namespace}</span><X size={13}/></button>}
     </div>:overview?<span className="overview-hint"><Info size={14}/>{highlighting?'已突出连接多个仓库的资源，点击「共享资源」恢复全部连线。':(mergedGraph?.truncated?'优先展示关联较多的仓库及相邻资源。':'')+(overview.shared.size?'双圈节点连接多个仓库。':'单击节点查看资源详情。')}</span>:<span><MousePointer2 size={14}/>{mergedGraph?.edges.filter(e=>e.review_status==='reviewed').length??0} 条已通过{reviewed==='all'?' · '+(mergedGraph?.edges.filter(e=>e.review_status==='pending').length??0)+' 条待复核':''} · 单击连线看证据，双击外围节点展开或收起</span>}
     <Link to="/resources">全部 {(snapshot.counts.model+snapshot.counts.dataset+snapshot.counts.repository).toLocaleString()} 项资源<ArrowUpRight size={13}/></Link>
    </div>
    {center&&mergedGraph?.truncated&&<div className="truncation">当前展示 {mergedGraph.nodes.length} 个节点。<Link to={'/entities/'+center}>查看该资源的完整关联列表 →</Link></div>}
   </section>

   {hasInspector&&!wide&&<aside ref={sidebar} key={selectedEntity?.id||edgeId} className="surface inspector-card" aria-label={selectedRelation?'关联详情':'资源详情'}>
    {selectedRelation?<EvidencePanel id={selectedRelation.id} relations={mergedGraph!.edges} onRoleChange={selectEdge} onBack={fromNode?()=>selectNode(fromNode):undefined} backLabel={fromNode===centerEntity?'返回中心资源':'返回 '+fromNode?.external_id} onClose={closeInspector}/>:selectedEntity&&<NodeInspector entity={selectedEntity} graph={mergedGraph!} onClose={closeInspector} onNode={selectNode} onEvidence={selectEdge} backLabel={step?.label} onBack={step&&(!step.added||step.added!==selectedEntity.id)?goBack:undefined} expanding={expandingId===selectedEntity.id} onExpand={selectedEntity.id!==center&&(expandedIds.has(selectedEntity.id)||expandableIds.has(selectedEntity.id))?()=>expandNode(selectedEntity):undefined} isExpanded={expandedIds.has(selectedEntity.id)} totalNeighbors={selectedBranch?.truncated?selectedBranch.total_nodes-1:undefined} onFocus={()=>focusNode(selectedEntity.id)}/>}
   </aside>}
  </div>
 </div>;
}
