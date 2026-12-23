import {useEffect,useMemo,useRef,useState} from 'react';
import type {RefObject} from 'react';
import {useLocation,useNavigate,useSearchParams} from 'react-router-dom';
import type {GraphHandle,GraphViewport} from './Graph';
import type {GraphData} from './types';

type Branches=Record<string,GraphData>;
type Step={label:string; expanded:string[]; added?:string;previous?:string;previousSearch?:string};
type Search=URLSearchParams|Record<string,string>;
type Change=Search|((params:URLSearchParams)=>URLSearchParams);
const empty:Branches={};

// Removing a parent must not leave an isolated subtree. A shared node may
// still be reachable through another open branch, regardless of opening order.
export function withoutBranch(base:GraphData,branches:Branches,remove:string){
 const reachable=new Set(base.nodes.map(n=>n.id));
 const keep:Branches={};
 const queue=[...reachable];
 for(const id of queue){
  const sub=branches[id];
  if(id===remove||!sub)continue;
  keep[id]=sub;
  for(const n of sub.nodes)if(!reachable.has(n.id)){reachable.add(n.id);queue.push(n.id)}
 }
 return keep;
}

export function useGraphSteps(ref:RefObject<GraphHandle|null>,branchUrl:(id:string)=>string){
 const [params,setParams]=useSearchParams();
 const location=useLocation();
 const navigate=useNavigate();
 const step:Step|undefined=location.state?.graphStep;
 const cameras=useRef(new Map<string,GraphViewport>());
 const cache=useRef(new Map<string,GraphData>());
 const [version,refresh]=useState(0);
 const [restoreError,setError]=useState('');
 // History contains only branch IDs, never response bodies. Selection changes
 // replace this entry so viewing another node doesn't add a graph back step.
 const paths=JSON.stringify((step?.expanded??[]).map(id=>[id,branchUrl(id)]));
 const entries=useMemo<[string,string][]>(()=>JSON.parse(paths),[paths]);
 const expanded=useMemo(()=>{
  if(!entries.length)return empty;
  const result:Branches={};
  for(const [id,path] of entries){
   const graph=cache.current.get(path);
   if(!graph)return null;
   result[id]=graph;
  }
  return result;
 },[entries,version]);
 const remember=(url:string,sub:GraphData)=>{
  const store=cache.current;
  store.delete(url);store.set(url,sub);
  // Always retain every branch of the active view.
  const pinned=new Set(entries.map(([,path])=>path));
  for(const key of store.keys()){
   if(store.size<=Math.max(48,entries.length+1))break;
   if(!pinned.has(key))store.delete(key);
  }
 };
 useEffect(()=>{
  setError('');
  if(expanded)return;
  const controller=new AbortController();
  (async()=>{
   for(const [,path] of entries){
    if(cache.current.has(path))continue;
    const response=await fetch(path,{signal:controller.signal});
    if(!response.ok)throw Error();
    const graph=await response.json() as GraphData;
    if(controller.signal.aborted)return;
    remember(path,graph);
   }
   refresh(n=>n+1);
  })().catch(()=>{if(!controller.signal.aborted)setError('未能恢复之前展开的节点')});
  return()=>controller.abort();
 },[expanded,entries,version]);

 const replace=(next:Change,evidenceFrom?:string)=>setParams(next,{replace:true,state:{...location.state,evidenceFrom}});
 const push=(next:Search,label:string,branches:Branches=empty,added?:string)=>{
  const view=ref.current?.capture();
  if(view){
   const saved=cameras.current;
   saved.set(location.key,view);
   if(saved.size>60)saved.delete(saved.keys().next().value!);
  }
  if(added)remember(branchUrl(added),branches[added]);
  const graphStep:Step={label,expanded:Object.keys(branches),added,previous:location.key,previousSearch:params.toString()};
  setParams(next,{state:{graphStep}});
 };
 const back=(keepCamera=false)=>{
  if(keepCamera&&step?.previous)cameras.current.delete(step.previous);
  navigate(-1);
 };
 const restoreCamera=(ready:boolean)=>{
  const view=cameras.current.get(location.key);
  if(ready&&expanded&&view&&ref.current){
   ref.current.restore(view);
   cameras.current.delete(location.key);
  }
 };
 return {step,evidenceFrom:location.state?.evidenceFrom as string|undefined,expanded:expanded??empty,restoring:!expanded,restoreError,
  retry:()=>refresh(n=>n+1),push,replace,back,restoreCamera};
}
