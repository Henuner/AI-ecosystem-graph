import { useEffect,useState } from 'react';
export function useApi<T>(path:string|null) {
  const [data,setData]=useState<T|null>(null);
  const [error,setError]=useState('');
  const [loading,setLoading]=useState(!!path);
  const [version,setVersion]=useState(0);
  useEffect(()=>{
    if(!path){setData(null);setLoading(false);setError('');return;}
    const abort=new AbortController();setLoading(true);setError('');setData(null);
    fetch(path,{signal:abort.signal}).then(async r=>{if(!r.ok){const j=await r.json().catch(()=>null);throw new Error(j?.detail||`请求失败 (${r.status})`);}return r.json() as Promise<T>;})
      .then(setData).catch(e=>{if(e.name!=='AbortError')setError(e.message);}).finally(()=>{if(!abort.signal.aborted)setLoading(false);});
    return()=>abort.abort();
  },[path,version]);
  return {data,error,loading,retry:()=>setVersion(v=>v+1)};
}
export function query(path:string,values:Record<string,string|number|undefined>){const p=new URLSearchParams();Object.entries(values).forEach(([k,v])=>{if(v!==undefined&&v!=='')p.set(k,String(v));});return `${path}?${p}`;}
