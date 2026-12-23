import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft,ArrowUpDown,ArrowUpRight,ChevronRight,Download,RotateCcw,Route,X} from 'lucide-react';
import {query,useApi} from './api';
import {kindLabels,roleName} from './types';
import type {Entity,GraphData} from './types';
import {EvidencePanel} from './Inspector';
import {KindIcon} from './ui';
import {ResourceSearch} from './ResourceSearch';
import type {ResourcePick} from './ResourceSearch';

export function download(name:string,href:string){
 const anchor=document.createElement('a');
 anchor.href=href;
 anchor.download=name;
 anchor.click();
}
export function saveData(name:string,data:unknown){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 download(name+'.json',url);
 window.setTimeout(()=>URL.revokeObjectURL(url),1000);
}

// Let the click land before blur can collapse the suggestions and move its target.
function holdPicker(event:React.MouseEvent){
 if(document.activeElement?.getAttribute('aria-expanded')==='true'&&document.activeElement.matches('.path-picker input')){
  event.preventDefault();
 }
}

function Picker({side,value,other,nodes,select}:{
 side:'start'|'end';value:ResourcePick|null;other:ResourcePick|null;nodes:Entity[];select:(entity:ResourcePick|null)=>void;
}){
 const id='path-'+side;
 const label=side==='start'?'起点':'终点';
 return <div className={'path-picker '+side}>
  <label htmlFor={value?undefined:id}>{label}</label>
  {value?<button id={id} className="path-value" aria-label={`重新选择${label}，当前为 ${value.external_id}`}
   onMouseDown={holdPicker} title={value.external_id+' · 点击重新选择'} onClick={()=>{
    select(null);
    requestAnimationFrame(()=>document.getElementById(id)?.focus({preventScroll:true}));
   }}>
   <KindIcon kind={value.kind} size={15}/><strong>{value.external_id}</strong><X size={15}/>
  </button>:<ResourceSearch id={id} label={label} placeholder="输入资源名并选择" choose={select}
   suggestions={nodes.filter(n=>n.id!==other?.id)} suggestionTitle="当前图谱中的资源"/>}
 </div>;
}

type Props={open:boolean;initial?:Entity;nodes?:Entity[];close:()=>void};

export default function PathTools({open,initial,nodes=[],close}:Props){
 const [start,setStart]=useState<ResourcePick|null>(initial??null);
 const [end,setEnd]=useState<ResourcePick|null>(null);
 const [refs,setRefs]=useState(false);
 const [active,setActive]=useState('');
 const [revision,setRevision]=useState(0);
 const same=start&&end&&start.id===end.id;
 const path=useApi<GraphData&{found:boolean}>(open&&start&&end&&!same
  ?query('/api/path',{start:start.id,end:end.id,include_reference:String(refs)}):null);
 const graph=path.data;
 // Keep the chosen endpoints when switching tools, but dismiss transient UI.
 useEffect(()=>{if(!open)setActive('')},[open]);
 if(!open)return null;
 const reset=()=>{
  setStart(initial??null);setEnd(null);setRefs(false);setRevision(v=>v+1);
 };
 const back=()=>{
  setActive('');
  requestAnimationFrame(()=>document.getElementById('path-edge-'+active)?.focus());
 };
 const closeButton=<button className="icon-button" aria-label="关闭路径面板" onClick={close}><X size={17}/></button>;
 if(active)return <div className="path-proof" onKeyDown={e=>{
  if(e.key==='Escape'&&!e.defaultPrevented){e.stopPropagation();back()}
 }}>
  <EvidencePanel id={active} onClose={back} header={<div className="filter-heading">
   <button autoFocus className="path-back" onClick={back}><ArrowLeft size={16}/>返回路径</button>
   {closeButton}
  </div>}/>
 </div>;
 return <>
  <div className="filter-heading">
   <h2><Route size={17}/>最短关联路径</h2>
   <button className="filter-reset" onClick={reset}><RotateCcw size={14}/>重置</button>
   {closeButton}
  </div>
  <div className="filter-fields">
   <div className="path-endpoints" key={revision}>
    <Picker side="start" value={start} other={end} select={setStart} nodes={nodes}/>
    <button className="icon-button path-swap" title="交换起终点" aria-label="交换起终点" disabled={!start&&!end}
     onClick={()=>{setStart(end);setEnd(start)}}><ArrowUpDown size={16}/></button>
    <Picker side="end" value={end} other={start} select={setEnd} nodes={nodes}/>
   </div>
   <div className="path-settings">
    <label className="candidate-toggle" onMouseDown={holdPicker}>包含一般参考<input type="checkbox" checked={refs} onChange={e=>{
     setRefs(e.target.checked);e.currentTarget.focus({preventScroll:true});
    }}/></label>
    <p>按已通过的关联双向查找，路径不代表直接依赖。</p>
   </div>
  </div>
  {graph?.found&&<div className="path-result">
   <div className="filter-title"><h3>关联路径</h3><span>{graph.edges.length} 跳</span>
    <button onClick={()=>saveData('atlas-path',graph)}><Download size={14}/>导出路径</button>
   </div>
   <ol>
    {graph.nodes.map((node,i)=><li key={node.id} className="path-step">
     {i>0&&<button id={'path-edge-'+graph.edges[i-1].id} onClick={()=>setActive(graph.edges[i-1].id)}>
      <span>{roleName(graph.edges[i-1])}</span>查看证据<ChevronRight size={14}/>
     </button>}
     <Link className={node.kind} to={'/entities/'+node.id}>
      <KindIcon kind={node.kind} size={15}/><span>{node.external_id}</span><small>{kindLabels[node.kind]}</small><ArrowUpRight size={14}/>
     </Link>
    </li>)}
   </ol>
  </div>}
  <div className="filter-footer">
   <span role="status">{path.loading?'正在查找路径…':path.error?'查询失败，请重试':same?'起点和终点相同，请更换一个资源':
    graph?.found?<><b>{graph.nodes.length}</b> 个资源 · <b>{graph.edges.length}</b> 段关联</>:
    graph?refs?'未找到路径，请更换起点或终点':'未找到路径，可尝试包含一般参考':
    !start&&!end?'选择起点和终点后自动查找':`选择${start?'终点':'起点'}后自动查找`}</span>
   {path.error?<button className="button primary" onClick={path.retry}>重试</button>:
    <button className="button primary" onMouseDown={holdPicker} onClick={close}>完成</button>}
  </div>
 </>;
}
