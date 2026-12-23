import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Search,X} from 'lucide-react';
import {query,useApi,useDebounced} from './api';
import {kindLabels} from './types';
import type {Entity} from './types';
import {KindIcon,taskName} from './ui';

export type ResourcePick={id:string;external_id:string;kind:Entity['kind'];task?:string;namespace?:string};

export function ResourceSearch({id,label,placeholder,choose,suggestions=[],suggestionTitle="常用资源"}:{
 id:string;label:string;placeholder:string;choose:(e:ResourcePick)=>void;suggestions?:ResourcePick[];suggestionTitle?:string;
}){
 const [term,setTerm]=useState('');
 const [open,setOpen]=useState(false);
 const [pos,setPos]=useState(0);
 const field=useRef<HTMLInputElement>(null);
 const value=term.trim(),q=useDebounced(value);
 const result=useApi<{items:Entity[]}>(open&&q&&q===value?query('/api/entities',{q,page_size:8}):null);
 const rows=value?(result.data?.items??[]):suggestions;
 const visible=open&&!!(value||suggestions.length);
 const pending=q!==value||result.loading;
 const pick=(item:ResourcePick)=>{setTerm('');setOpen(false);setPos(0);field.current?.blur();choose(item)};
 useEffect(()=>{
  if(visible)document.getElementById(id+'-opt-'+pos)?.scrollIntoView({block:'nearest'});
 },[id,pos,visible]);
 return <div className="hero-search-wrap" onBlur={e=>{
    if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);
  }}>
  <div className="hero-search">
   <Search size={19}/>
   <input type="text" id={id} ref={field} role="combobox" aria-label={label} placeholder={placeholder} autoComplete="off"
    aria-autocomplete="list" aria-expanded={visible} aria-controls={visible?id+'-options':undefined}
    aria-activedescendant={visible&&rows[pos]?id+'-opt-'+pos:undefined}
    value={term} onChange={e=>{setTerm(e.target.value);setPos(0);setOpen(true)}} onFocus={()=>setOpen(true)}
    onClick={()=>setOpen(true)} onKeyDown={e=>{
      if(e.nativeEvent.isComposing)return;
      if(e.key==='Escape'&&(visible||id==='explorer-search')){e.stopPropagation();setOpen(false);e.currentTarget.blur();}
      if(e.key==='Enter'&&visible&&rows[pos]){e.preventDefault();pick(rows[pos]);}
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();setOpen(true);
        if(rows.length)setPos(i=>(i+(e.key==='ArrowUp'?-1:1)+rows.length)%rows.length);
      }
    }}/>
   {term?<button className="icon-button" onClick={()=>{setTerm('');setPos(0);field.current?.focus()}} aria-label="清空搜索"><X size={15}/></button>:id==='explorer-search'&&<kbd>/</kbd>}
  </div>
  {visible&&<div className="search-results" role="listbox" id={id+'-options'} aria-label="资源建议">
   {!value&&<div className="suggestion-title">{suggestionTitle}</div>}
   {rows.length?rows.map((item,i)=><button role="option" aria-selected={pos===i} id={id+'-opt-'+i} key={item.id} tabIndex={-1}
     onMouseDown={e=>e.preventDefault()} onClick={()=>pick(item)}>
     <span className={'mini-kind '+item.kind}><KindIcon kind={item.kind}/></span>
     <span><strong>{item.external_id}</strong><small>{kindLabels[item.kind]}{item.task?' · '+taskName(item.task):item.namespace?' · '+item.namespace:''}</small></span>
     <ArrowUpRight size={15}/>
    </button>):<span className="search-empty" role="status">{pending?'正在搜索…':result.error?'搜索失败，重新输入可重试':'没有找到匹配的资源'}</span>}
   </div>}
 </div>
}
