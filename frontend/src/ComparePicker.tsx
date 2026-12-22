import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Plus,Search,X} from 'lucide-react';
import {query,useApi,useDebounced} from './api';
import {kindLabels} from './types';
import type {Entity,Kind} from './types';
import {Empty,ErrorState,KindIcon,Loading} from './ui';

const pageSize=8;
const kinds=['','model','dataset','repository'] as const;
type PickerProps={
 side:'a'|'b';current:string;other:string;
 choose:(id:string)=>void;close:()=>void;
};

export function ComparePicker({side,current,other,choose,close}:PickerProps){
 const dialog=useRef<HTMLDialogElement>(null);
 const input=useRef<HTMLInputElement>(null);
 const list=useRef<HTMLDivElement>(null);
 const [term,setTerm]=useState('');
 const [kind,setKind]=useState<Kind|''>('');
 const [page,setPage]=useState(1);
 const q=useDebounced(term.trim());
 const pending=q!==term.trim();
 const result=useApi<{items:Entity[];total:number}>(pending?null:query('/api/entities',{
   kind,q,sort:q?'name':'connections',page,page_size:pageSize
 }));
 const rows=result.data?.items??[];
 const total=result.data?.total??0;
 const pages=Math.ceil(total/pageSize);
 const busy=pending||result.loading;
 const label=side.toUpperCase();
 useEffect(()=>{
   const el=dialog.current!;
   el.showModal();
   input.current?.focus();
   return ()=>el.close();
 },[]);
 useEffect(()=>{list.current?.scrollTo(0,0)},[page,q,kind]);
 return <dialog className="proof-dialog compare-picker" aria-labelledby="picker-title" ref={dialog}
   onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
   <div className={'picker-body slot-'+side}>
    <header><span className="side-tag">{label}</span>
     <h2 id="picker-title">{current?'更换':'选择'}资源 {label}</h2>
     <button className="icon-button" aria-label="关闭选择器" onClick={close}><X size={19}/></button>
    </header>
    <div className="inline-search"><Search size={17}/>
     <input ref={input} aria-label="搜索资源" placeholder="搜索资源名称或发布者" autoComplete="off"
       value={term} onChange={e=>{setTerm(e.target.value);setPage(1)}} onKeyDown={e=>{
         if(e.nativeEvent.isComposing||busy)return;
         if(e.key==='ArrowDown'){e.preventDefault();list.current?.querySelector<HTMLButtonElement>('button:enabled')?.focus()}
         const first=rows[0];
         if(e.key==='Enter'&&first&&first.id!==other&&first.id!==current&&q&&
           (total===1||[first.external_id,first.name].some(name=>name.toLowerCase()===q.toLowerCase())))choose(first.id);
       }}/>
     {term&&<button aria-label="清除搜索" onClick={()=>{setTerm('');setPage(1);input.current?.focus()}}><X size={16}/></button>}
    </div>
    <div className="compare-tabs" role="group" aria-label="筛选资源类型">
     {kinds.map(k=><button key={k} aria-pressed={k===kind} onClick={()=>{setKind(k);setPage(1)}}>{k?kindLabels[k]:'全部'}</button>)}
    </div>
    <div className="picker-results" ref={list} aria-busy={busy}>
     {busy?<Loading/>:result.error?<ErrorState message={result.error} retry={result.retry}/>:
      !rows.length?<Empty text="没有匹配的资源" hint="请更换关键词或资源类型。"/>:
      rows.map(row=>{
       const occupied=row.id===other,selected=row.id===current;
       return <button key={row.id} disabled={occupied||selected} onClick={()=>choose(row.id)}>
        <span className={'mini-kind '+row.kind}><KindIcon kind={row.kind}/></span>
        <span><strong>{row.external_id}</strong><small>{kindLabels[row.kind]} · {row.neighbor_count} 个关联（含一般参考）</small></span>
        {occupied?<b>已选为 {side==='a'?'B':'A'}</b>:selected?<b>当前选择</b>:<Plus size={17}/>}
       </button>
      })}
    </div>
    <footer>
     <span role="status">{busy?'正在搜索…':result.error?'':total.toLocaleString('zh-CN')+' 个资源'}</span>
     {pages>1&&<><button className="icon-button" aria-label="上一页" disabled={page===1} onClick={()=>setPage(page-1)}><ChevronLeft size={17}/></button>
      <span>{page} / {pages}</span>
      <button className="icon-button" aria-label="下一页" disabled={page===pages} onClick={()=>setPage(page+1)}><ChevronRight size={17}/></button></>}
    </footer>
   </div>
 </dialog>
}
