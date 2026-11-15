import {useContext,useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowUpRight,ChevronDown,Clock3,GitBranch,Info,Maximize2,Minus,Plus,RotateCcw,Search,SlidersHorizontal,X} from 'lucide-react';
import {query,useApi} from './api';
import {EvidencePanel,NodeInspector} from './Inspector';
import {NetworkGraph} from './Graph';
import type {GraphHandle} from './Graph';
import {date,kindLabels,roleLabels} from './types';
import type {Entity,GraphData,Kind,Role} from './types';
import {Empty,ErrorState,KindIcon,Legend,Loading,SnapshotContext,taskName} from './ui';

const kinds:Kind[]=['model','dataset','repository'];
const roles=Object.keys(roleLabels) as Role[];

export default function Explorer(){
 const snapshot=useContext(SnapshotContext)!;
 const [params,setParams]=useSearchParams();
 const graphRef=useRef<GraphHandle>(null);
 const [search,setSearch]=useState('');
 const [searchOpen,setSearchOpen]=useState(false);
 const [filtersOpen,setFiltersOpen]=useState(false);
 const role=params.get('role')||'';
 const kind=params.get('kind')||'';
 const task=params.get('task')||'';
 const namespace=params.get('namespace')||'';
 const center=params.get('view')==='all'?'':params.get('center')||'model-bge-m3';
 const reviewed=params.get('pending')==='1'?'all':'reviewed';
 const graph=useApi<GraphData>(kind==='none'||role==='none'?null:query('/api/graph',{role,kind,center_id:center,task,namespace,review_status:reviewed}));
 const matches=useApi<{items:Entity[];total:number}>(search.trim()?query('/api/entities',{q:search,page_size:6}):null);
 const graphData=kind==='none'||role==='none'?{nodes:[],edges:[],total_nodes:0,truncated:false,limit:100,center_id:null}:graph.data;
 const requestedNode=params.get('selected');
 const edgeId=params.get('relation')||(!requestedNode&&center==='model-bge-m3'?'relation-001':undefined);
 const selectedRelation=graphData?.edges.find(r=>r.id===edgeId);
 const nodeId=requestedNode&&requestedNode!=='none'?requestedNode:!edgeId&&center&&requestedNode!=='none'?center:undefined;
 const selectedEntity=graphData?.nodes.find(n=>n.id===nodeId);
 const hasInspector=!!selectedRelation||!!selectedEntity;
 useEffect(()=>{const onKey=(event:KeyboardEvent)=>{if(event.key!=='Escape')return;if(filtersOpen)setFiltersOpen(false);else if(hasInspector)setParams(p=>{const next=new URLSearchParams(p);next.delete('relation');next.set('selected','none');return next;});};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);},[filtersOpen,hasInspector,setParams]);
 const centerEntity=graphData?.nodes.find(n=>n.id===center);
 const pairs=new Set(graphData?.edges.map(r=>`${r.source_id}|${r.target_id}`));
 const update=(key:string,value:string)=>setParams(p=>{const next=new URLSearchParams(p);if(value)next.set(key,value);else next.delete(key);return next;});
 const toggle=(key:string,value:string,all:string[])=>{const current=params.get(key)?.split(',')||all;const next=current.includes(value)?current.filter(v=>v!==value):[...current,value];update(key,next.length===all.length?'':next.length?next.join(','):'none');};
 const closeInspector=()=>setParams(p=>{const next=new URLSearchParams(p);next.delete('relation');next.set('selected','none');return next;});
 const selectEdge=(id:string)=>setParams(p=>{const next=new URLSearchParams(p);next.set('relation',id);next.delete('selected');return next;});
 const selectNode=(entity:Entity)=>setParams(p=>{const next=new URLSearchParams(p);next.set('selected',entity.id);next.delete('relation');return next;});
 const searchPick=(entity:Entity)=>{setSearch('');setSearchOpen(false);setFiltersOpen(false);setParams({center:entity.id,selected:entity.id});};
 const showExample=()=>{setParams({center:'model-bge-m3',relation:'relation-001'});setFiltersOpen(false);};
 return <div className={`explorer-page ${hasInspector?'with-inspector':''} ${filtersOpen?'filters-open':''}`}>
  {filtersOpen&&<button className="filter-scrim" aria-label="关闭筛选遮罩" onClick={()=>setFiltersOpen(false)}/>}
  <aside className="filter-panel">
   <div className="filter-mobile-heading"><strong>筛选与搜索</strong><button className="icon-button" aria-label="关闭筛选" onClick={()=>setFiltersOpen(false)}><X size={18}/></button></div>
   <div className="filter-search"><label className="filter-label" htmlFor="explorer-search">快速搜索</label><div className="search-wrap"><Search size={16}/><input id="explorer-search" aria-label="搜索模型、数据集或仓库" placeholder="模型、数据集或仓库…" value={search} onChange={event=>{setSearch(event.target.value);setSearchOpen(true);}} onFocus={()=>setSearchOpen(true)} onKeyDown={event=>{if(event.key==='Escape')setSearchOpen(false);if(event.key==='Enter'&&matches.data?.items[0])searchPick(matches.data.items[0]);}}/>
   {search&&searchOpen&&<div className="search-results">{matches.loading?<Loading/>:matches.error?<span className="search-empty">搜索失败，请重试</span>:matches.data?.items.length?matches.data.items.map(entity=><button key={entity.id} onClick={()=>searchPick(entity)}><span className={`mini-kind ${entity.kind}`}><KindIcon kind={entity.kind}/></span><span><strong>{entity.external_id}</strong><small>{kindLabels[entity.kind]} · {taskName(entity.task)||entity.namespace}</small></span><ArrowUpRight size={15}/></button>):<span className="search-empty">没有找到匹配的资源</span>}</div>}
   </div></div>
   <section className="filter-section"><h2 className="filter-label">节点类型</h2>{kinds.map(k=><label className="check-row" key={k}><input type="checkbox" checked={!kind||kind.split(',').includes(k)} onChange={()=>toggle('kind',k,kinds)}/><span className={`filter-kind ${k}`}><KindIcon kind={k} size={15}/></span><span>{kindLabels[k]}</span><small>{snapshot.counts[k]}</small></label>)}</section>
   <section className="filter-section"><h2 className="filter-label">关联类型</h2>{roles.map(r=><label className="check-row" key={r}><input type="checkbox" checked={!role||role.split(',').includes(r)} onChange={()=>toggle('role',r,roles)}/><span>{roleLabels[r]}</span>{r==='reference'&&<small className="reference-mark">虚线</small>}</label>)}</section>
   <details className="advanced-filters"><summary>更多筛选<ChevronDown size={15}/></summary><div><label className="filter-label" htmlFor="task-filter">任务类型</label><select id="task-filter" value={task} onChange={event=>update('task',event.target.value)}><option value="">全部任务</option>{snapshot.facets.tasks.map(t=><option value={t} key={t}>{taskName(t)}</option>)}</select><label className="filter-label select-label" htmlFor="org-filter">资源发布者</label><select id="org-filter" value={namespace} onChange={event=>update('namespace',event.target.value)}><option value="">全部发布者</option>{snapshot.facets.namespaces.map(t=><option key={t}>{t}</option>)}</select><label className="check-row pending-toggle"><input type="checkbox" checked={reviewed==='all'} onChange={event=>update('pending',event.target.checked?'1':'')}/><span>包含待核验关系</span></label></div></details>
   <div className="filter-explainer"><Info size={14}/><p>一般参考与待核验关系<br/>不计入有效关联规模。</p></div>
   <div className="filter-footer"><button className="example-button" onClick={showExample}><GitBranch size={16}/>探索 BGE-M3 案例<ArrowUpRight size={14}/></button><div><span><Clock3 size={12}/>{date(snapshot.run?.collected_at)}</span><button onClick={()=>{setParams(center?{center}: {view:'all'});setSearch('');}} aria-label="重置筛选">重置筛选</button></div></div>
  </aside>
  <section className="graph-area">
   <div className="graph-toolbar"><div className="graph-view-title"><button className="icon-button mobile-filter" aria-label="打开筛选" onClick={()=>setFiltersOpen(true)}><SlidersHorizontal size={18}/></button><div><h1>关联探索</h1><p>{centerEntity?`${centerEntity.external_id} 的公开关联`:'当前样本中的模型、数据与代码'}</p></div></div><div className="graph-view-actions"><span className="view-count">{graphData?.nodes.length??0} 个资源 · {pairs.size} 组关联</span><button className="button quiet" onClick={()=>setParams({view:'all',selected:'none'})}><RotateCcw size={14}/>全部样本</button></div></div>
   <div className="canvas-workspace">
    {kind==='none'||role==='none'?<Empty/>:graph.loading?<Loading/>:graph.error?<ErrorState message={graph.error} retry={graph.retry}/>:graphData?.nodes.length?<NetworkGraph ref={graphRef} data={graphData} selectedId={selectedEntity?.id} selectedEdgeId={selectedRelation?.id} onNode={selectNode} onEdge={selectEdge}/>:<Empty/>}
    <div className="canvas-guide"><span className="status-dot"/>当前视图：{centerEntity?centerEntity.name:center?'筛选结果':'全部样本'}<span className="guide-separator"/>点击节点或连线查看详情</div>
    <div className="canvas-bottom"><Legend/><div className="zoom-controls"><button aria-label="放大图谱" onClick={()=>graphRef.current?.zoom(1.2)}><Plus size={17}/></button><button aria-label="缩小图谱" onClick={()=>graphRef.current?.zoom(.8)}><Minus size={17}/></button><button aria-label="适应画布" onClick={()=>graphRef.current?.fit()}><Maximize2 size={16}/></button></div></div>
   </div>
   <div className="canvas-status"><span>{graphData?.edges.length??0} 条关系记录 · {reviewed==='all'?'含待核验候选':'仅已核验'}</span><Link to="/resources">查看资源目录<ArrowUpRight size={12}/></Link></div>
   {graphData?.truncated&&<div className="truncation">仅显示前 100 个节点，可在资源目录查看全部 {graphData.total_nodes} 个资源。</div>}
  </section>
  {hasInspector&&<aside className="inspector" aria-label={selectedRelation?'关联详情':'资源详情'}>{selectedRelation?<EvidencePanel id={selectedRelation.id} relations={graphData!.edges} onRoleChange={selectEdge} onClose={closeInspector}/>:selectedEntity&&<NodeInspector entity={selectedEntity} graph={graphData!} onClose={closeInspector} onNode={selectNode} onEvidence={selectEdge} onFocus={()=>setParams(p=>{const next=new URLSearchParams(p);next.set('center',selectedEntity.id);next.set('selected',selectedEntity.id);next.delete('relation');next.delete('view');return next;})}/>}</aside>}
 </div>;
}
