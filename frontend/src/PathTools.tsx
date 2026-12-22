import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Download, ArrowLeftRight, Route, X, Search} from 'lucide-react';
import {query,useApi,useDebounced} from './api';
import {kindLabels,roleName} from './types';
import type {Entity,GraphData} from './types';
import {EvidencePanel} from './Inspector';
import {Loading,ErrorState} from './ui';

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
function Picker({label,value,select}:{label:string;value:Entity|null;select:(entity:Entity|null)=>void}){
 const [term,setTerm]=useState('');
 const q=useDebounced(term.trim());
 const results=useApi<{items:Entity[]}>(q&&q===term.trim()&&!value?query('/api/entities',{q,page_size:6}):null);
 function choose(e:Entity){select(e);setTerm('');}
 return <div className="path-picker">
   <span>{label}</span>
   {value?<button className="path-value" onClick={()=>select(null)} title="清除并重新选择"><strong>{value.external_id}</strong><X size={14}/></button>:
    <label><Search size={15}/><input placeholder="输入资源名并选择" aria-label={label} value={term} onChange={e=>setTerm(e.target.value)} onKeyDown={e=>{
     if(!e.nativeEvent.isComposing&&e.key==='Enter'&&results.data?.items[0])choose(results.data.items[0]);
     if(e.key==='Escape'&&term){e.stopPropagation();setTerm('');}
    }}/></label>}
   {!value&&term.trim()&&<div className="path-options">{results.loading||q!==term.trim()?'搜索中…':results.error?'搜索失败':results.data?.items.length?results.data.items.map(e=><button key={e.id} onClick={()=>choose(e)}><small>{kindLabels[e.kind]}</small>{e.external_id}</button>):'无匹配资源'}</div>}
 </div>;
}

export default function PathTools({initial,close}:{initial?:Entity;close:()=>void}){
 const [start,setStart]=useState<Entity|null>(initial??null);
 const [end,setEnd]=useState<Entity|null>(null);
 const [refs,setRefs]=useState(false);
 const [active,setActive]=useState('');
 const path=useApi<GraphData&{found:boolean}>(start&&end?query('/api/path',{start:start.id,end:end.id,include_reference:String(refs)}):null);
 const graph=path.data;
 return <section className="path-box surface">
  <div className="path-heading"><Route size={17}/><h2>最短关联路径</h2><span>按双向关联查找，路径不代表直接依赖</span><button className="icon-button" onClick={close} aria-label="收起路径查询"><X size={18}/></button></div>
  <div className="path-form">
   <Picker label="起点" value={start} select={e=>{setStart(e);setActive('')}}/>
   <button className="icon-button" title="交换起终点" aria-label="交换起终点" onClick={()=>{setStart(end);setEnd(start);setActive('')}}><ArrowLeftRight size={17}/></button>
   <Picker label="终点" value={end} select={e=>{setEnd(e);setActive('')}}/>
   <label><input type="checkbox" checked={refs} onChange={e=>{setRefs(e.target.checked);setActive('')}}/>包含一般参考</label>
  </div>
  {path.loading?<Loading/>:path.error?<ErrorState message={path.error} retry={path.retry}/>:graph&&(!graph.found?<p className="path-empty" role="status">当前已通过的关系中未找到路径。可更换端点或勾选一般参考。</p>:<>
    <div className="path-result" role="status">
     <b>{graph.edges.length} 跳</b>
     {graph.nodes.map((node,i)=><div key={node.id} className="path-step">
      {i>0&&<button onClick={()=>setActive(graph.edges[i-1].id)} title="点击查看这一步的原文证据">{roleName(graph.edges[i-1])}</button>}
      <Link className={node.kind} to={'/entities/'+node.id}>{node.external_id}</Link>
     </div>)}
     <button className="button" onClick={()=>saveData('atlas-path',graph)}><Download size={14}/>导出路径</button>
    </div>
    {active&&graph.edges.some(r=>r.id===active)&&<div className="path-proof"><EvidencePanel id={active} onClose={()=>setActive('')}/></div>}
  </>)}
 </section>
}
