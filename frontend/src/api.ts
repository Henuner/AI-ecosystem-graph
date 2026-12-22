import {useEffect, useState} from 'react';

// Only immutable snapshot views are reused. Reloading the page or retrying
// always reads the server. Research scores can change outside the browser.
const cache = new Map<string, {at:number; value:unknown}>();
function cached<T>(path:string|null) {
  const hit = path && cache.get(path);
  return hit && Date.now()-hit.at<60_000 ? hit.value as T : null;
}

export function useDebounced<T>(value:T, delay=180) {
  const [settled,setSettled] = useState(value);
  useEffect(()=>{
    const timer=window.setTimeout(()=>setSettled(value),delay);
    return ()=>clearTimeout(timer);
  },[value,delay]);
  return settled;
}

export function useApi<T>(path:string|null, keepPrevious=false) {
  const [version,setVersion]=useState(0);
  const [state,setState]=useState<{path:string|null;version:number;data:T|null;error:string}>(
    ()=>({path,version,data:cached<T>(path),error:''}));
  const current=state.path===path && state.version===version;
  const ready=current?state.data:cached<T>(path);
  const error=current?state.error:'';
  const loading=!!path&&!ready&&!error;
  const data=ready??(loading&&keepPrevious?state.data:null);
  useEffect(()=>{
    const found=cached<T>(path);
    if(!path || found){
      setState({path,version,data:found,error:''});
      return;
    }
    const abort=new AbortController();
    fetch(path,{signal:abort.signal}).then(async r=>{
      if(!r.ok){
        const j=await r.json().catch(()=>null);
        throw new Error(typeof j?.detail==='string'?j.detail:`请求失败 (${r.status})`);
      }
      return r.json() as Promise<T>;
    }).then(value=>{
      if(abort.signal.aborted)return;
      if(path!=='/api/research' && path!=='/api/snapshot' && !path.startsWith('/api/impact/rank')){
        cache.delete(path);
        cache.set(path,{at:Date.now(),value});
        if(cache.size>48)cache.delete(cache.keys().next().value!);
      }
      setState({path,version,data:value,error:''});
    }).catch(e=>{
      if(!abort.signal.aborted)setState({path,version,data:null,error:e.message});
    });
    return ()=>abort.abort();
  },[path,version]);
  return {data,error,loading,retry:()=>{if(path)cache.delete(path);setVersion(v=>v+1)}};
}

export function query(path:string,values:Record<string,string|number|undefined>){const p=new URLSearchParams();Object.entries(values).forEach(([k,v])=>{if(v!==undefined&&v!=='')p.set(k,String(v));});return `${path}?${p}`;}
