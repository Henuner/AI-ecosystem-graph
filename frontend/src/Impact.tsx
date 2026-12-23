import {useEffect,useRef,useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowLeftRight,ArrowRight,ArrowUpRight,BookOpen,Check,ChevronDown,Code2,Download,FileText,Link2,Plus,RotateCcw,Search,X} from 'lucide-react';
import {query,useApi} from './api';
import {date,kindLabels,maintenanceLabels,number,roleLabels} from './types';
import type {MaintenanceStatus,Role} from './types';
import {taskName,ErrorState,Loading,Empty} from './ui';
import {download,saveData} from './PathTools';
import {EvidencePanel} from './Inspector';
import './impact.css';

type Tool={id:string;name:string;status:MaintenanceStatus;stars:number|null;days:number|null;observed_at:string|null;last_commit:string|null};
type Counts={affected:number;lost:number;partial:number;total:number;retained:number;extra:number;extra_roles:number;lost_roles:number;
 rate:number|null;tasks:number;publishers:number;lost_publishers:number;concentration:number|null};
type Meta={snapshot_id:string;repository_as_of:string;collected_at:string;task:string;roles:Role[];resource_count:number;role_count:number;repositories:number;supported:number};
type Ranked=Tool&Counts;
type Rank={rows:Ranked[];meta:Meta;tasks:string[];pairs:(Counts&{ids:string[]})[];
 metrics:{rho:number|null;n:number;shared:string[];top_first:number;top_second:number}[]};
type State='total'|'partial'|'retained';
type Source={id:string;name:string;kind:'model'|'dataset';namespace:string;task:string;state:State;extra:boolean;lost_roles:Role[];
 coverage:{role:Role;lost:boolean;joint:boolean;providers:{id:string;name:string;removed:boolean;relations:string[]}[]}[]};
type Result={meta:Meta;selected:Tool[];summary:Counts;rows:Source[]};
type Scope=State|'lost'|'affected'|'extra';
const names:Record<Scope,string>={affected:'直接涉及',lost:'至少失去一类',total:'全部失去',partial:'部分失去',retained:'仍有覆盖',extra:'联合新增'};
const states:State[]=['total','partial','retained'];
const colors={total:'var(--loss)',partial:'var(--amber)',retained:'var(--success)'};
const pct=(n:number|null)=>n==null?'—':(n*100).toFixed(1)+'%';
const tf='repository-155220641',vl='repository-599547518';
const tabs=['资源与证据','前后对照','任务与发布者','单仓库排名','双仓库组合'];
const sortKeys={lost:'失去覆盖',affected:'直接涉及',total:'全部失去',stars:'Stars',lost_publishers:'损失涉及发布者'};

function csv(data:Result){
 const header=['快照','仓库观测时间','模拟移除','角色范围','任务范围','资源ID','资源名称','发布者','任务','覆盖变化','联合新增资源','角色','角色失去覆盖','联合新增角色','原仓库','模拟后保留','证据关联ID'];
 const rows=data.rows.flatMap(r=>r.coverage.flatMap(g=>g.providers.map(p=>[
  data.meta.snapshot_id,data.meta.repository_as_of,data.selected.map(t=>t.name).join(' | '),
  data.meta.roles.map(role=>roleLabels[role]).join(' | '),data.meta.task||'全部',r.id,r.name,r.namespace,r.task,
  names[r.state],r.extra?'是':'否',roleLabels[g.role],g.lost?'是':'否',g.joint?'是':'否',p.name,p.removed?'否':'是',p.relations.join(' | ')
 ])));
 const cell=(s:string)=>'"'+String(s??'').replace(/^(?=[\s]*[=+@-])/,"'").replaceAll('"','""')+'"';
 const content=[header,...rows].map(row=>row.map(cell).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/csv;charset=utf-8'}));
 download('impact-'+data.meta.snapshot_id+'.csv',url);setTimeout(()=>URL.revokeObjectURL(url),2000);
}

function Modal({label,close,children}:{label:string;close:()=>void;children:React.ReactNode}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=ref.current!;d.showModal();return()=>d.close()},[]);
 return <dialog className="proof-dialog im-dialog" ref={ref} aria-label={label} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
   <article>{children}</article>
 </dialog>
}

function Picker({items,other,choose,close}:{items:Ranked[];other:string;choose:(id:string)=>void;close:()=>void}){
 const [term,setTerm]=useState('');
 const list=items.filter(r=>r.id!==other&&r.name.toLowerCase().includes(term.toLowerCase().trim()));
 return <Modal close={close} label="选择要分析的仓库"><div className="im-picker">
  <div><h2>选择要分析的仓库</h2><button className="icon-button" aria-label="关闭选择" onClick={close}><X size={17}/></button></div>
  <label className="inline-search"><Search size={16}/><input autoFocus aria-label="搜索仓库" placeholder="输入仓库名或发布者，回车选择首项" value={term} onChange={e=>setTerm(e.target.value)}
   onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing&&list[0])choose(list[0].id)}}/></label>
  <small>{list.length} 个仓库 · 按各仓库不可用时失去工具覆盖的资源数排序</small>
  <div className="im-picks">{list.map(r=><button key={r.id} onClick={()=>choose(r.id)}><strong>{r.name}</strong><small>涉及 {r.affected} · 失去 {r.lost}</small></button>)}</div>
 </div></Modal>
}

function Slot({tool,label,choose,remove}:{tool?:Ranked;label:string;choose:()=>void;remove?:()=>void}){
 return <div className={'im-slot '+(tool?'':'im-vacant')}>
  <button onClick={choose} aria-label={tool?'更换仓库 '+label:'添加第二个仓库'}>
   <span className="im-badge">{tool?label:<Plus size={18}/>}</span>
   <span>{tool?<><strong>{tool.name}</strong><small title={'最近提交 '+date(tool.last_commit)}>
    {maintenanceLabels[tool.status]} · 单独分析涉及 {tool.affected} 项，{tool.lost} 项失去覆盖</small></>:<><strong>添加第二个仓库</strong><small>查看两个仓库同时不可用的影响</small></>}</span>
   <ChevronDown size={16}/></button>
  {tool&&remove&&<button className="icon-button" onClick={remove} aria-label="取消选择第二个仓库"><X size={16}/></button>}
 </div>
}

function CoverageFlow({s,focus}:{s:Counts;focus:(k:Scope)=>void}){
 const active=states.filter(k=>s[k]>0);
 let offset=0;
 return <div className="im-flow">
  <div><h3>当前快照</h3><strong>{s.affected}</strong><small>项直接关联资源</small></div>
  <svg viewBox="0 0 300 140" preserveAspectRatio="none" aria-hidden="true">
   <defs>{states.map(k=><linearGradient key={k} id={'band'+k}><stop stopColor="var(--bar)" stopOpacity=".34"/><stop offset="1" stopColor={colors[k]} stopOpacity=".53"/></linearGradient>)}</defs>
   <rect x="0" y="20" width="7" height="100" rx="3" fill="var(--bar)"/>
   {active.map((k,i)=>{
    const h=s[k]/s.affected*100, y=20+offset, end=offset+40*(i+0.5)/active.length;
    offset+=h;
    return <g key={k}><path fill={'url(#band'+k+')'} d={`M7 ${y} C135 ${y} 150 ${end} 293 ${end} v${h} C150 ${end+h} 135 ${y+h} 7 ${y+h}Z`}/>
     <rect x="293" y={end} width="7" height={Math.max(1,h)} rx="2" fill={colors[k]}/></g>
   })}
  </svg>
  <div className="im-legend"><h3>模拟结果</h3>{states.map(k=><button key={k} disabled={!s[k]} onClick={()=>focus(k)}>
   <i style={{background:colors[k]}}/>{names[k]}<b>{s[k]}</b><ArrowRight size={12}/></button>)}</div>
 </div>
}

function EvidenceList({rows,proof,graph}:{rows:Source[];proof:(id:string)=>void;graph:(id:string)=>void}){
 const [limit,setLimit]=useState(10);
 return <>{rows.slice(0,limit).map(r=><article key={r.id} className="im-row">
  <div className="im-source"><Link to={'/entities/'+r.id}>{r.name} <ArrowUpRight size={13}/></Link>
   <small>{kindLabels[r.kind]} · {taskName(r.task)}</small>
   <div><span className={'im-tag '+r.state}>{names[r.state]}</span>{r.extra&&<span className="im-tag joint">联合新增</span>}<button className="im-diagram-link" onClick={()=>graph(r.id)}>前后对照图</button></div>
  </div>
  <div>{r.coverage.map(g=><div className="im-group" key={g.role}>
   <strong>{roleLabels[g.role]}{g.joint&&<small>同时不可用时才失去覆盖</small>}</strong>
   <div>{g.providers.filter(p=>p.removed).map(p=><button className="im-tool" key={p.id} onClick={()=>proof(p.relations[0])}><FileText size={13}/>{p.name}</button>)}
    {!g.providers.some(p=>p.removed)&&<small>此用途不受影响</small>}</div>
   <ArrowRight size={15}/>
   <div>{g.lost?<span className="im-gap">无同角色记录</span>:g.providers.filter(p=>!p.removed).map(p=>
    <button className="im-tool left" key={p.id} onClick={()=>proof(p.relations[0])}><FileText size={13}/>{p.name}</button>)}</div>
  </div>)}</div>
 </article>)}
 {limit<rows.length&&<button className="button im-more" onClick={()=>setLimit(limit+20)}>再看 {Math.min(20,rows.length-limit)} 项</button>}
 {!rows.length&&<Empty text="没有符合条件的资源" hint="可以调整所选分类或关键词。"/>}</>
}

function Distribution({rows,field}:{rows:Source[];field:'namespace'|'task'}){
 const groups=new Map<string,Source[]>();
 for(const row of rows){const key=row[field]||'未标注';groups.set(key,[...(groups.get(key)||[]),row])}
 const order=[...groups.entries()].sort((a,b)=>b[1].length-a[1].length);
 return <div className="im-dist"><h3>{field==='namespace'?'按发布者命名空间':'按任务类型'}</h3>
  {order.map(([k,list])=><div key={k}><span>{field==='namespace'?k:taskName(k)}</span>
   <div className="im-track">{states.map(st=><i key={st} style={{background:colors[st],width:100*list.filter(r=>r.state===st).length/order[0][1].length+'%'}}/>)}</div>
   <b>{list.filter(r=>r.lost_roles.length).length} / {list.length}</b></div>)}</div>
}

function Rankings({rank,simulate}:{rank:Rank;simulate:(a:string,b?:string)=>void}){
 const [term,setTerm]=useState('');
 const [sort,setSort]=useState<keyof typeof sortKeys>('lost');
 const [watch,setWatch]=useState(false);
 const [limit,setLimit]=useState(12);
 const rows=rank.rows.filter(r=>r.affected&&r.name.toLowerCase().includes(term.trim().toLowerCase())&&(!watch||(['archived','stale'].includes(r.status)&&r.affected>=2)))
  .sort((a,b)=>(b[sort]??-1)-(a[sort]??-1));
 const maxAffected=Math.max(1,...rows.map(r=>r.affected));
 const m=rank.metrics[0];
 return <div className="im-ranking">
  <p>依次假设每个仓库单独不可用，按当前范围统计。{m.n} 个有支撑记录和 Stars 的仓库中，Stars 与失去覆盖的资源数的 Spearman ρ 为 <b>{m.rho??'无法计算'}</b>，直接涉及数和失去覆盖数的 ρ 为 <b>{rank.metrics[1].rho??'无法计算'}</b>。Stars 榜和损失榜的前十名交集为 {m.shared.length} 项（含并列）。</p>
  <div className="im-tools"><label className="inline-search"><Search size={15}/><input type="search" value={term} onChange={e=>setTerm(e.target.value)} placeholder="搜索有支撑记录的仓库" aria-label="筛选仓库排名"/></label>
   <select value={sort} onChange={e=>setSort(e.target.value as keyof typeof sortKeys)} aria-label="排名指标">{Object.entries(sortKeys).map(([k,v])=><option key={k} value={k}>按{v}排序</option>)}</select>
   <label><input type="checkbox" checked={watch} onChange={e=>setWatch(e.target.checked)}/> 仅看维护提醒</label>
   <button className="button" onClick={()=>saveData('impact-rank',rank)}>导出全榜 JSON</button>
  </div>
  <small>维护提醒指涉及至少 2 项资源且已归档或超过一年未提交。观测截至 {date(rank.meta.repository_as_of)}。</small>
  <div className="im-ranking-list">{rows.slice(0,limit).map((r,i)=><div key={r.id}>
   <div><strong>{i+1}. {r.name}</strong><small>{number(r.stars)} Stars · {maintenanceLabels[r.status]} {r.days===null?'':' · 当时距提交 '+r.days+' 天'}</small></div>
   <div><div className="im-track">{states.map(k=><i key={k} style={{width:100*r[k]/maxAffected+'%',background:colors[k]}}/>)}</div>
    <small>涉及 {r.affected} · 失去覆盖 {r.lost} · 全部失去 {r.total} · 涉及损失的发布者 {r.lost_publishers}</small></div>
   <button className="button" onClick={()=>simulate(r.id)}>查看影响 <ArrowRight size={14}/></button>
  </div>)}</div>
  {!rows.length&&<Empty text="没有匹配的仓库"/>}
  {limit<rows.length&&<button className="button im-more" onClick={()=>setLimit(limit+25)}>继续查看 · 共 {rows.length} 个仓库</button>}
 </div>
}

function DependencyView({rows,current,select,proof}:{rows:Source[];current:string;select:(id:string)=>void;proof:(id:string)=>void}){
 const row=rows.find(r=>r.id===current)??rows[0];
 if(!row)return <Empty text="当前没有可对照的资源"/>;
 const idx=rows.indexOf(row);
 return <div className="im-diagrams">
  <div className="im-tools"><label htmlFor="im-resource">查看资源</label>
   <select id="im-resource" value={row.id} onChange={e=>select(e.target.value)}>{rows.map(r=><option key={r.id} value={r.id}>{r.name} · {names[r.state]}</option>)}</select>
   <button className="button" disabled={!idx} onClick={()=>select(rows[idx-1].id)}>上一项</button>
   <small>{idx+1} / {rows.length}</small>
   <button className="button" disabled={idx===rows.length-1} onClick={()=>select(rows[idx+1].id)}>下一项</button>
  </div>
  <div className="im-twins">{[false,true].map(after=><section key={String(after)}>
    <h3>{after?'仓库不可用时':'当前快照'}<span className={'im-tag '+(after?row.state:'')}>{after?names[row.state]:row.coverage.length+' 类工具'}</span></h3>
    <Link to={'/entities/'+row.id}>{row.name} <ArrowUpRight size={14}/></Link>
    {row.coverage.map(g=>{
     const n=g.providers.length;
     const lost=after&&g.lost;
     return <div className="im-branch" key={g.role}>
      <div className={lost?'im-missing':''}>{roleLabels[g.role]}<small>{lost?'无同角色记录':g.providers.filter(p=>!after||!p.removed).length+' 个仓库'}</small></div>
      <svg aria-hidden="true" viewBox={'0 0 100 '+n*48} preserveAspectRatio="none">
       {g.providers.map((p,i)=><path key={p.id} d={`M0 ${n*24} C50 ${n*24} 50 ${i*48+24} 100 ${i*48+24}`}
        fill="none" vectorEffect="non-scaling-stroke" strokeWidth="1.8" stroke={after&&p.removed?'var(--neutral)':after?'var(--success)':'var(--accent)'} strokeDasharray={after&&p.removed?'4 4':undefined}/>)}
      </svg>
      <div>{g.providers.map(p=><button key={p.id} title={p.name+' · 查看依据'} onClick={()=>proof(p.relations[0])}
        className={after?(p.removed?'gone':'kept'):''}>
        <span>{p.name}</span>{after?<small>{p.removed?'不可用':'保留'}</small>:<FileText size={14}/>}
      </button>)}</div>
     </div>
    })}
   </section>)}</div>
   <p>按用途比较同一资源的工具记录。虚线表示在此假设下失去的关联，点击任意仓库可回看原文证据。</p>
 </div>
}

function Summary({data,rank,choose}:{data:Result;rank:Rank;choose:(a:string,b?:string)=>void}){
 const [tab,setTab]=useState(0);
 const [scope,setScope]=useState<Scope>('affected');
 const [term,setTerm]=useState('');
 const [current,select]=useState('');
 const [proof,setProof]=useState('');
 const [copied,setCopied]=useState('');
 const details=useRef<HTMLElement>(null);
 const {summary:s,rows,meta}=data;
 const tools=new Map(rank.rows.map(r=>[r.id,r]));
 const pair=data.selected.length===2;
 const visible=rows.filter(r=>(scope==='affected'||scope===r.state||(scope==='extra'&&r.extra)||(scope==='lost'&&r.lost_roles.length))
  &&r.name.toLowerCase().includes(term.trim().toLowerCase()));
 const focus=(k:Scope)=>{setScope(k);setTerm('');setTab(0);details.current?.scrollIntoView({block:'start'})};
 const link=new URL(window.location.href);link.searchParams.set('snapshot_id',meta.snapshot_id);
 if(!link.searchParams.has('a')){link.searchParams.set('a',data.selected[0].id);if(pair)link.searchParams.set('b',data.selected[1].id)}
 const copy=async()=>{try{await navigator.clipboard.writeText(link.href);setCopied('已复制')}catch{setCopied('请复制下方链接')}};
 const simulate=(a:string,b?:string)=>{choose(a,b);document.querySelector('.im-controls')?.scrollIntoView({block:'start'})};
 return <>
 <section className="surface im-result" data-testid="impact-result">
  <div className="im-stats" aria-live="polite">
   {([['affected','直接涉及','覆盖 '+s.publishers+' 个发布者 · '+s.tasks+' 类任务'],['lost','失去至少一类覆盖','覆盖损失率 '+pct(s.rate)],['total','失去全部覆盖','另有 '+s.partial+' 项仅失去部分角色'],[pair?'extra':'retained',pair?'联合新增损失':'各角色仍有覆盖',pair?'额外失去 '+s.extra_roles+' 个资源角色组合':'均保留同角色仓库记录']] as [Scope,string,string][]).map(([k,title,caption])=>
    <button key={k} onClick={()=>focus(k)} className={'im-count im-'+k}><span>{title}<ArrowUpRight size={14}/></span><strong>{s[k]}</strong><small>{caption}</small></button>)}
  </div>
  {s.affected?<div className="im-visual">
    <CoverageFlow s={s} focus={focus}/>
    <div className="im-explain">
     <h3>{pair?'两个仓库同时不可用时':'哪些资源需要优先核查？'}</h3>
     <p>{pair?<>分别分析时，失去工具覆盖的资源合计 <b>{s.lost-s.extra}</b> 项（已去重），同时不可用时为 <b>{s.lost}</b> 项。{s.extra?<button onClick={()=>focus('extra')}>查看新增的 {s.extra} 项 →</button>:'没有额外失去覆盖的资源。'}</>:<>涉及 {s.affected} 项资源，{s.lost} 项至少有一种用途失去最后一条已知仓库记录。<button onClick={()=>focus('lost')}>查看明细 →</button></>}</p>
     <small>只反映公开文档中的同角色关联。保留的工具未必兼容，缺少记录也不代表实际中断。</small>
    </div>
   </div>:<p className="im-zero">此范围没有已通过的工具关联。可更换仓库或清除角色、任务筛选。</p>}
 </section>
 <div className="im-strip"><span>仓库观测 {date(meta.repository_as_of)} · 已通过的工具关联覆盖 {meta.resource_count} 个资源</span>
  <div><button onClick={copy}>{copied==='已复制'?<Check size={14}/>:<Link2 size={14}/>}{copied||'复制场景链接'}</button>
   <button onClick={()=>saveData('impact-'+meta.snapshot_id,{...data,link:link.href})}><Download size={14}/>场景 JSON</button>
   <button onClick={()=>csv(data)} disabled={!rows.length}><Download size={14}/>明细 CSV</button></div>
 </div>
 {copied==='请复制下方链接'&&<input aria-label="场景链接" value={link.href} onFocus={e=>e.target.select()} readOnly/>}
 <section className="surface im-details" ref={details}>
  <div className="im-tabs">{tabs.map((label,i)=><button key={label} aria-pressed={tab===i} onClick={()=>setTab(i)}>{label}</button>)}</div>
  {tab===0?<><div className="im-tools">
    <div className="compare-tabs">{(['affected','lost','total','partial','retained',...(pair?['extra']:[])] as Scope[]).map(k=>
     <button key={k} aria-pressed={k===scope} onClick={()=>{setScope(k);setTerm('')}}>{names[k]} <b>{s[k]}</b></button>)}</div>
    <label className="inline-search"><Search size={15}/><input type="search" placeholder="筛选资源名称" aria-label="筛选影响资源" value={term} onChange={e=>setTerm(e.target.value)}/></label>
   </div>
   <div className="im-table-head"><span>资源 · {visible.length} 项</span><span>用途</span><span>假设不可用的仓库</span><span>仍有记录的仓库</span></div>
   <EvidenceList key={scope+term} rows={visible} proof={setProof} graph={id=>{select(id);setTab(1);details.current?.scrollIntoView({block:'start'})}}/>
   <p className="im-note"><BookOpen size={14}/> 点击仓库名查看对应原文。统计和导出使用所选角色及任务下的全部结果，不随明细搜索改变。</p>
  </>:tab===1?<DependencyView rows={rows} current={current} select={select} proof={setProof}/>:tab===2?<div className="im-groups">
   <p>每行显示失去至少一类覆盖的资源数 / 直接涉及数。{s.lost_publishers} 个发布者的资源失去覆盖。涉及资源最多的发布者占比为 {pct(s.concentration)}。命名空间用于近似区分发布者。</p>
   <Distribution rows={rows} field="task"/><Distribution rows={rows} field="namespace"/>
  </div>:tab===3?<Rankings rank={rank} simulate={simulate}/>:<div className="im-pairs">
   <p>按联合新增损失排序。仅列出两个仓库同时不可用时才会失去某一角色覆盖的 {rank.pairs.length} 对仓库。若该资源另一个角色在单个仓库不可用时已经失去覆盖，联合新增资源数不重复累加。</p>
   {rank.pairs.map(p=><div key={p.ids.join('|')}><strong>{p.ids.map(id=>tools.get(id)!.name).join(' ＋ ')}</strong>
    <span>涉及 {p.affected} · 新增 {p.extra} 项资源 · 新增 {p.extra_roles} 个角色组合</span>
    <button className="button" onClick={()=>simulate(p.ids[0],p.ids[1])}>查看联合影响 <ArrowRight size={14}/></button></div>)}
  </div>}
 </section>
 {proof&&<Modal label="影响分析原文" close={()=>setProof('')}><EvidencePanel id={proof} onClose={()=>setProof('')}/></Modal>}
 </>
}

export default function Impact(){
 const [params,setParams]=useSearchParams();
 const [picker,setPicker]=useState<'a'|'b'|null>(null);
 const role=params.get('role')||'',task=params.get('task')||'',snapshot_id=params.get('snapshot_id')||'';
 const rank=useApi<Rank>(query('/api/impact/rank',{role,task,snapshot_id}));
 const list=rank.data?.rows||[];
 const a=params.get('a')??(list.find(r=>r.id===tf)?.id||list[0]?.id||'');
 const b=params.get('b')??(!params.has('a')&&list.some(r=>r.id===vl)?vl:'');
 const scenario=query('/api/impact/simulate',{a,b,role,task,snapshot_id:rank.data?.meta.snapshot_id});
 const data=useApi<Result>(rank.data&&a?scenario:null);
 const reset=()=>setParams({tab:'impact'});
 const choose=(x:string,y='')=>{setPicker(null);setParams({tab:'impact',a:x,...(y?{b:y}:{}),role,task,snapshot_id})};
 const filter=(key:string,value:string)=>setParams({tab:'impact',a,b,role,task,snapshot_id,[key]:value});
 const first=list.find(r=>r.id===a),second=list.find(r=>r.id===b);
 if(rank.data&&!list.length)return <Empty text="当前快照没有代码仓库"/>;
 if(rank.error||data.error||rank.data&&(!first||b&&!second))return <div><ErrorState message={rank.error||data.error||'该仓库不在当前快照中'} retry={rank.error?rank.retry:data.retry}/><button className="button" onClick={reset}>恢复默认场景</button></div>;
 if(!rank.data||!first)return <Loading/>;
 const best=rank.data.pairs[0];
 return <div className="impact">
  <section className="surface im-controls">
   <div className="im-tools"><h2><Code2 size={18}/> 选择要分析的仓库</h2>
    <select aria-label="模拟关系角色" value={role} onChange={e=>filter('role',e.target.value)}><option value="">全部工具角色</option>
     <option value="implementation">代码实现</option><option value="training_tool">训练工具</option><option value="evaluation_tool">评估工具</option></select>
    <select aria-label="模拟任务" value={task} onChange={e=>filter('task',e.target.value)}><option value="">全部任务</option>
     {rank.data.tasks.map(k=><option key={k} value={k}>{taskName(k)}</option>)}</select>
    <button onClick={reset} className="im-reset"><RotateCcw size={14}/>重置</button>
   </div>
   <div className="im-slots"><Slot label="A" tool={first} choose={()=>setPicker('a')}/>
    {second&&<button className="icon-button" aria-label="交换仓库" onClick={()=>choose(b,a)}><ArrowLeftRight size={17}/></button>}
    <Slot label="B" tool={second} choose={()=>setPicker('b')} remove={()=>choose(a)}/></div>
   <div className="im-presets"><span>试一试</span>
    {list.some(t=>t.id===tf)&&<button onClick={()=>choose(tf)}>单独分析 Transformers</button>}
    {best&&<button onClick={()=>choose(best.ids[0],best.ids[1])}>联合新增最多 · {best.ids.map(k=>list.find(t=>t.id===k)?.name.split('/').pop()).join(' + ')}（+{best.extra}）</button>}
    {second&&<Link to={query('/compare',{a,b})}>对比两个仓库 <ArrowUpRight size={13}/></Link>}</div>
  </section>
  {data.data?<Summary key={scenario} data={data.data} rank={rank.data} choose={choose}/>:<Loading/>}
  {picker&&<Picker items={list} other={picker==='a'?b:a} close={()=>setPicker(null)} choose={id=>picker==='a'?choose(id,b):choose(a,id)}/>}
 </div>
}
