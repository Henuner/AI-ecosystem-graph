import {useContext,useEffect,useId,useLayoutEffect,useMemo,useRef,useState} from 'react';
import {Check,ChevronDown,Search,X} from 'lucide-react';
import type {Entity,Kind} from './types';
import {groupTasks,SnapshotContext,taskName} from './ui';

type Field='task'|'namespace';
type Choice={value:string;label:string;group?:string};
type Props={
 task:string;
 namespace:string;
 onChange:(field:Field,value:string)=>void;
 nodes?:Entity[];
 kind?:Kind;
};

const batch=40;
const initials=['',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'];
function firstLetter(name:string){
 const char=name.normalize('NFKC').charAt(0).toUpperCase();
 return /^[A-Z]$/.test(char)?char:'#';
}
const normalize=(text:string)=>text.normalize('NFKC').toLowerCase().replace(/[\s_-]+/g,'');

export default function ResourceFilters({task,namespace,onChange,nodes,kind}:Props){
 const {facets}=useContext(SnapshotContext)!;
 const {tasks,publishers}=useMemo(()=>{
  const index=facets.namespaces_by_task;
  const availableTasks=new Set<string>();
  const availablePublishers=new Set<string>();
  if(index){
   for(const scope of kind?[index[kind]]:[index.model,index.dataset]){
    for(const [key,names] of Object.entries(scope||{})){
     if(key&&(!namespace||names.includes(namespace)))availableTasks.add(key);
     if(!task||key===task)for(const name of names)availablePublishers.add(name);
    }
   }
  }
  return {
   tasks:groupTasks(index?[...availableTasks]:facets.tasks).flatMap(group=>
    group.items.map(value=>({value,label:taskName(value),group:group.label}))),
   publishers:facets.namespaces.filter(n=>!index||availablePublishers.has(n)).map(value=>({value,label:value})),
  };
 },[facets,kind,task,namespace]);
 // The graph API filters models and datasets, retaining their connected repositories.
 const visible=useMemo(()=>nodes?.filter(n=>n.kind!=='repository'),[nodes]);
 return <div className="filter-selects">
  {(kind!=='repository'||task)&&
   <Facet field="task" value={task} options={tasks} visible={visible} constrained={!!namespace} onChange={onChange}/>}
  <Facet field="namespace" value={namespace} options={publishers} visible={visible} constrained={!!task} onChange={onChange}/>
 </div>;
}

function Facet({field,value,options,visible,constrained,onChange}:{
 field:Field;value:string;options:Choice[];visible?:Entity[];constrained:boolean;onChange:Props['onChange'];
}){
 const task=field==='task';
 const name=task?'任务':'发布者';
 const label=task&&value?taskName(value):value;
 const id=useId();
 const input=useRef<HTMLInputElement>(null);
 const list=useRef<HTMLDivElement>(null);
 const [open,setOpen]=useState(false);
 const [term,setTerm]=useState('');
 const [letter,setLetter]=useState('');
 const groups=useMemo(()=>{
  const grouped=new Map<string,Choice[]>();
  if(!task&&open)for(const opt of options){
   const key=firstLetter(opt.value);
   if(!grouped.has(key))grouped.set(key,[]);
   grouped.get(key)!.push(opt);
  }
  return grouped;
 },[open,options,task]);
 const [index,setIndex]=useState(0);
 const [limit,setLimit]=useState(batch);
 const local=useMemo(()=>new Set(visible?.map(n=>n[field])),[visible,field]);
 const query=normalize(term);
 const results=useMemo(()=>{
  if(!open)return [];
  if(letter)return [...(groups.get(letter)??[])].sort((a,b)=>a.value.localeCompare(b.value,'en',{sensitivity:'base',numeric:true}));
  const exact:Choice[]=[],prefix:Choice[]=[],other:Choice[]=[];
  for(const opt of options){
   if(!query){
    if(opt.value===value)exact.push(opt);
    else if(local.has(opt.value))prefix.push(opt);
    else other.push(opt);
    continue;
   }
   const terms=task?[opt.label,opt.value]:[opt.value];
   const keys=terms.map(normalize);
   if(keys.includes(query))exact.push(opt);
   else if(keys.some(k=>k.startsWith(query)))prefix.push(opt);
   else if(keys.some(k=>k.includes(query))||opt.group?.includes(query))other.push(opt);
  }
  const rows=[...exact,...prefix,...other];
  if(!query)rows.unshift({value:'',label:'全部'+name});
  return rows;
 },[open,options,value,task,name,query,local,groups,letter]);
 const active=Math.min(index,results.length-1);
 const edit=(text:string,initial='')=>{
  setLetter(initial);setTerm(text);setOpen(true);setIndex(0);setLimit(batch);
  if(list.current)list.current.scrollTop=0;
 };
 const choose=(next:string)=>{
  setOpen(false);setTerm('');
  if(next!==value)onChange(field,next);
 };
 useLayoutEffect(()=>{
  const popup=list.current?.parentElement;
  if(open&&popup&&popup.getBoundingClientRect().bottom>window.innerHeight-8){
   popup.scrollIntoView({block:'nearest'});
  }
 },[open]);
 useEffect(()=>{
  if(!open||active<0)return;
  const menu=list.current;
  const item=menu?.children[active] as HTMLElement|undefined;
  if(!menu||!item)return;
  if(item.offsetTop<menu.scrollTop)menu.scrollTop=item.offsetTop;
  else if(item.offsetTop+item.offsetHeight>menu.scrollTop+menu.clientHeight)
   menu.scrollTop=item.offsetTop+item.offsetHeight-menu.clientHeight;
 },[active,open]);
 return <div className={'facet facet-'+field} onBlur={e=>{
  if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);
 }}>
  <label htmlFor={id}>{task?'任务类型':'发布者'}</label>
  <div className={'facet-input'+(value?' chosen':'')} onClick={e=>{
   if((e.target as Element).closest('input,button'))return;
   input.current?.focus({preventScroll:true});
   if(!open)edit('');
  }}>
   <Search size={15} aria-hidden="true"/>
   <input id={id} ref={input} role="combobox" autoComplete="off" aria-label={'按'+name+'筛选'}
    aria-expanded={open} aria-autocomplete="list" aria-controls={open?id+'-list':undefined}
    aria-activedescendant={open&&active>=0?id+'-'+active:undefined}
    placeholder={open&&label?label:'搜索'+name} title={label||undefined} value={open?term:label}
    onFocus={()=>{if(!open)edit('')}} onClick={()=>{if(!open)edit('')}}
    onChange={e=>edit(e.target.value)} onKeyDown={e=>{
     if(e.nativeEvent.isComposing)return;
     if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();setOpen(false);return}
     if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      if(!open){edit('');return}
      const next=Math.max(0,Math.min(results.length-1,active+(e.key==='ArrowDown'?1:-1)));
      setIndex(next);
      if(next>=limit)setLimit(limit+batch);
     }else if(e.key==='Enter'&&open){
      e.preventDefault();
      if(active>=0)choose(results[active].value);
     }
    }}/>
   {value||open&&term?<button type="button" aria-label={'清除'+name+(open&&term?'搜索':'筛选')}
    onMouseDown={e=>e.preventDefault()} onClick={()=>{
     input.current?.focus({preventScroll:true});
     if(open&&term)edit('');else choose('');
    }}><X size={14}/></button>:<ChevronDown size={15} aria-hidden="true"/>}
  </div>
  {open&&<div className="facet-popup" onMouseDown={e=>e.preventDefault()}>
   <div className="facet-status" role="status">{letter?`${letter==='#'?'其他':letter+' 开头'} · ${results.length} 项`:query?`找到 ${results.length.toLocaleString()} 项`:`${options.length.toLocaleString()} 个${name}`}
    {constrained?<span>{task?'该发布者的任务':'该任务的发布者'}</span>:<span>{task?'支持中文或英文':query?'':'按首字母定位'}</span>}
   </div>
   {!task&&!query&&<div className="publisher-index" role="group" aria-label="按发布者首字母定位"
    onKeyDown={e=>{
     if(e.key==='Escape'){e.preventDefault();e.stopPropagation();input.current?.focus();setOpen(false);return}
     const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-10,ArrowDown:10}[e.key];
     if(!step)return;
     e.preventDefault();
     const buttons=Array.from(e.currentTarget.querySelectorAll('button'));
     for(let i=buttons.indexOf(e.target as HTMLButtonElement)+step;i>=0&&i<buttons.length;i+=step){
      if(!buttons[i].disabled){buttons[i].focus();break}
     }
    }}>
    {initials.map(key=>{
     const title=key==='#'?'数字及其他字符':key?key+' 开头':'全部首字母';
     return <button key={key} type="button" disabled={!!key&&!groups.has(key)} aria-pressed={letter===key}
      tabIndex={letter===key?0:-1} aria-label={title} title={title} onClick={()=>{
       input.current?.focus({preventScroll:true});edit('',key);
      }}>{key||'全部'}</button>;
    })}
   </div>}
   <div ref={list} className="facet-list" role="listbox" aria-label={name+'选项'} id={id+'-list'}
    onScroll={e=>{
     const el=e.currentTarget;
     if(limit<results.length&&el.scrollHeight-el.scrollTop-el.clientHeight<90)setLimit(limit+batch);
    }}>
    {results.slice(0,limit).map((option,i)=>
     <div key={option.value} role="option" id={id+'-'+i} aria-selected={option.value===value}
      aria-setsize={results.length} aria-posinset={i+1} className={i===active?'highlighted':''}
      onClick={()=>choose(option.value)}>
      <span>{option.label}{task&&option.value&&option.label!==option.value&&<small>{option.value}</small>}</span>
      {option.value&&local.has(option.value)&&<em>图中</em>}
      {option.value===value&&<Check size={15}/>}
     </div>
    )}
   </div>
   {!options.length?<p>暂无可选{name}{constrained&&`，可先清除${task?'发布者':'任务'}筛选`}</p>:
    !results.length&&<p>没有匹配的{name}，试试其他关键词</p>}
  </div>}
 </div>;
}
