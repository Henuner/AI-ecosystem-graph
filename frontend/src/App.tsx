import {roleName} from './types';
import {lazy,Suspense,useContext,useEffect,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {Link,NavLink,Route,Routes,useLocation,useNavigate,useParams,useSearchParams} from 'react-router-dom';
import {Network,Waypoints,Boxes,ChartNoAxesCombined,Search,ArrowUpRight,ExternalLink,ChevronLeft,ChevronRight,Star,ArrowLeft,ShieldCheck,Info,FlaskConical,Moon,Sun,Columns2,PanelTop,Keyboard,X} from 'lucide-react';
import {useApi,query,useDebounced} from './api';

import {useTheme,toggleTheme} from './theme';
import {NetworkGraph} from './Graph';
import Explorer from './Explorer';
const Research=lazy(()=>import('./Research'));
const AnalysisPage=lazy(()=>import('./Analysis'));
const Compare=lazy(()=>import('./Compare'));
import {EvidencePanel} from './Inspector';
import {Empty,ErrorState,KindBadge,KindIcon,Legend,Loading,PageHeading,ReviewBadge,SnapshotContext,TaskOptions,taskName} from './ui';
import {date,kindLabels,number,roleLabels} from './types';
import type {Entity,GraphData,Kind,Relation,Role,SnapshotData} from './types';

const kinds:Kind[]=['model','dataset','repository'];
const roles=Object.keys(roleLabels) as Role[];

export default function App(){
 const dark=useTheme()==='dark';
 const switchLabel=dark?'切换到浅色模式（松石白）':'切换到深色模式（靛夜蓝）';
 const snapshot=useApi<SnapshotData>('/api/snapshot');
 const location=useLocation();
 const navigate=useNavigate();
 const guide=useRef<HTMLDialogElement>(null);
 const remembered=(path:string)=>{
   if(location.pathname===path)return path+location.search;
   try{return path+(sessionStorage.getItem('atlas-view:'+path)||'')}catch{return path}
 };
 useEffect(()=>{
   const path=location.pathname;
   if(['/', '/resources','/analysis','/research','/compare'].includes(path)){
     try{sessionStorage.setItem('atlas-view:'+path,location.search)}catch{/* Storage is optional. */}
   }
 },[location.pathname,location.search]);
 useEffect(()=>{
   const titles:Record<string,string>={'/':'图谱探索','/resources':'资源目录','/analysis':'生态分析','/research':'研究实验','/compare':'资源对比'};
   document.title=(titles[location.pathname]||'资源详情')+' · AI 生态图谱';
   window.scrollTo(0,0);
 },[location.pathname]);
 useEffect(()=>{
   const key=(event:KeyboardEvent)=>{
     if(event.defaultPrevented||event.isComposing||document.querySelector('dialog[open],[aria-modal=true]')||
       (event.target as HTMLElement)?.closest?.('input,textarea,select,[contenteditable=true]'))return;
     if(event.key==='?'&&!event.ctrlKey&&!event.metaKey){guide.current?.showModal();return}
     if(event.key==='/'&&!event.altKey&&!event.ctrlKey&&!event.metaKey){
       const field=document.querySelector<HTMLInputElement>('#explorer-search,.inline-search input,.lab-title input');
       if(field){event.preventDefault();field.focus();field.select()}
       else {const slot=document.querySelector<HTMLButtonElement>('.compare-page .choose-empty');if(slot){event.preventDefault();slot.click()}}
     }
   };
   document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key);
 },[]);
 return <SnapshotContext.Provider value={snapshot.data}><div className="app-shell">
  <header className="app-header">
   <Link className="brand" to="/" aria-label="AI 生态图谱首页"><span className="brand-icon"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round"><path d="m18 3 14 8v14l-14 8-14-8V11L18 3ZM4 11l14 8 14-8M18 19v14" strokeWidth="2.6"/><path d="m11 7 14 8v8M25 7l-14 8v8" strokeWidth="2"/><circle cx="18" cy="19" r="3" fill="currentColor"/></svg></span><strong>AI 生态图谱</strong></Link>
   <nav className="main-nav" aria-label="主导航">
    <NavLink to={remembered('/')} end><Waypoints size={17}/>图谱探索</NavLink>
    <NavLink to={remembered('/resources')} className={({isActive})=>isActive||location.pathname.startsWith('/entities/')?'active':undefined}><Boxes size={17}/>资源目录</NavLink>
    <NavLink to={remembered('/compare')}><Columns2 size={17}/>资源对比</NavLink>
    <NavLink to={remembered('/analysis')}><ChartNoAxesCombined size={17}/>生态分析</NavLink>
    <NavLink to={remembered('/research')}><FlaskConical size={17}/>研究实验</NavLink>
   </nav>
   <div className="header-summary">
    {snapshot.data&&<span className="local-indicator"><i className="status-dot"/><span>本地快照</span><time>{date(snapshot.data.run?.collected_at)}</time></span>}
    <button type="button" className="theme-toggle" aria-label={switchLabel} title={switchLabel} onClick={toggleTheme}>
     {dark?<Sun size={16}/>:<Moon size={16}/>}<span>{dark?'浅色模式':'深色模式'}</span>
    </button>
    <button title="使用指南与快捷键 (?)" aria-label="使用指南与快捷键" className="icon-button" onClick={()=>guide.current?.showModal()}><Keyboard size={19}/></button>
   </div>
  </header>
  <main className={`workspace ${location.pathname==='/'?'is-explorer':''}`}>
   {snapshot.error?<ErrorState message={snapshot.error} retry={snapshot.retry}/>:snapshot.loading?<Loading/>:<Suspense fallback={<Loading/>}>
    <Routes>
     <Route path="/" element={<Explorer/>}/>
     <Route path="/resources" element={<CatalogPage/>}/>
     <Route path="/entities/:id" element={<DetailPage/>}/>
     <Route path="/research" element={<Research/>}/>
     <Route path="/compare" element={<Compare/>}/>
     <Route path="/analysis" element={<AnalysisPage/>}/>
     <Route path="*" element={<Empty text="页面不存在" hint="请从主导航返回图谱或资源目录。"/>}/>
    </Routes>
   </Suspense>}
  </main>
  <dialog ref={guide} className="quick-guide" onClick={e=>{if(e.target===e.currentTarget)guide.current?.close()}}>
   <article>
    <div className="inspector-heading"><span><Keyboard size={18}/>使用指南</span><button className="icon-button" aria-label="关闭指南" onClick={()=>guide.current?.close()}><X size={18}/></button></div>
    <div className="guide-content">
     <p><kbd>/</kbd> 聚焦当前页搜索框</p>
     <p><kbd>↑</kbd><kbd>↓</kbd><kbd>Enter</kbd> 选择图谱或对比资源</p>
     <p><kbd>Esc</kbd> 退出当前工具或关闭详情</p>
     <p><kbd>?</kbd> 打开本指南</p>
     <hr/>
     <p>单击节点看详情，双击外围节点展开或收起关联。点击图谱顶部的返回按钮，可回到上一步的中心和展开状态。点击连线核对原文。虚线表示一般参考，点线表示待复核。</p>
     <p>在资源对比页分别选择 A 和 B，点「更换资源」可以随时换掉其中一项。路径和重叠度只描述本地快照中的关联。</p>
     <button className="button primary full" onClick={()=>{guide.current?.close();navigate('/')}}><PanelTop size={16}/>回到默认图谱</button>
    </div>
   </article>
  </dialog>
 </div></SnapshotContext.Provider>;
}

function pageButtons(current:number,total:number):(number|'...')[]{
 if(total<=7)return Array.from({length:total},(_,i)=>i+1);
 const items:(number|'...')[]=[1];
 const start=Math.max(2,current-2);
 const end=Math.min(total-1,current+2);
 if(start>2)items.push('...');
 for(let p=start;p<=end;p++)items.push(p);
 if(end<total-1)items.push('...');
 items.push(total);
 return items;
}

function CatalogPage(){
 const snapshot=useContext(SnapshotContext)!;const [params,setParams]=useSearchParams();const [jump,setJump]=useState('');const kind=(params.get('kind')||'model') as Kind;const q=params.get('q')||'';const task=params.get('task')||'';const namespace=params.get('namespace')||'';const sort=params.get('sort')||'name';const page=Math.max(1,Math.floor(Number(params.get('page'))||1));const rawSize=Number(params.get('page_size')||10);const pageSize=[10,20,50].includes(rawSize)?rawSize:10;
 const search=useDebounced(q.trim());
 const result=useApi<{items:Entity[];total:number;page:number}>(query('/api/entities',{kind,q:search,task,namespace,sort,page,page_size:pageSize}),true);
 const updating=result.loading||q.trim()!==search;
 const total=result.data?.total??0;
 const totalPages=Math.max(1,Math.ceil(total/pageSize));
 const change=(key:string,value:string)=>setParams(p=>{const n=new URLSearchParams(p);if(value)n.set(key,value);else n.delete(key);if(key!=='page')n.delete('page');return n;},{replace:key==='q'});
 const goPage=(target:number)=>{const clamped=Math.min(totalPages,Math.max(1,target));change('page',clamped===1?'':String(clamped));};
 useEffect(()=>{if(result.data&&!updating&&page>totalPages)goPage(totalPages)},[page,totalPages,result.data,updating]);
 const submitJump=(event:FormEvent)=>{event.preventDefault();const n=Number(jump.trim());if(Number.isInteger(n)&&n>=1){goPage(n);setJump('');}};
 return <div className="page catalog-page"><PageHeading eyebrow="RESOURCE DIRECTORY" title="资源目录" subtitle="按模型、数据集与代码仓库浏览，查询每个资源的公开关联。" action={<Link className="button" to="/"><Network size={16}/>进入图谱<ArrowUpRight size={15}/></Link>}/>
  <div className="directory-tabs">{kinds.map(k=><button className={kind===k?'active':''} onClick={()=>{setParams({kind:k});}} key={k}><KindIcon kind={k}/>{kindLabels[k]}<span>{snapshot.counts[k]}</span></button>)}</div>
  <section className="surface directory" aria-busy={updating}><div className="table-toolbar"><div className="inline-search"><Search size={17}/><input aria-label="搜索资源目录" placeholder={`搜索${kindLabels[kind]}名称或发布者…`} value={q} onChange={e=>change('q',e.target.value)}/>{q?<button aria-label="清除搜索" onClick={()=>change('q','')}><X size={14}/></button>:<kbd>/</kbd>}</div><div className="table-filters">{(q||task||namespace||sort!=='name')&&<button className="reset-link" onClick={()=>setParams({kind})}>清除筛选</button>}<select aria-label="按任务筛选" value={task} onChange={e=>change('task',e.target.value)}><TaskOptions tasks={snapshot.facets.tasks}/></select><select aria-label="按发布者筛选" value={namespace} onChange={e=>change('namespace',e.target.value)}><option value="">全部发布者</option>{snapshot.facets.namespaces.map(t=><option key={t}>{t}</option>)}</select><select aria-label="排序方式" value={sort} onChange={e=>change('sort',e.target.value)}><option value="name">名称排序</option><option value="connections">关联最多</option>{kind==='repository'&&<option value="stars">Stars 最多</option>}</select></div></div>
  {result.loading&&!result.data?<Loading/>:result.error?<ErrorState message={result.error} retry={result.retry}/>:result.data?.items.length?<div className="table-scroll"><table><thead><tr><th>资源名称</th><th>发布者</th><th>{kind==='repository'?'主要语言':'任务类型'}</th><th>{kind==='repository'?'有效关联资源':'关联仓库'}</th><th>{kind==='repository'?'Stars':'平台'}</th><th/></tr></thead><tbody>{result.data.items.map(e=><tr key={e.id}><td><Link className="resource-name" state={{catalog:params.toString()}} to={`/entities/${e.id}`}><span className={`resource-icon ${e.kind}`}><KindIcon kind={e.kind} size={20}/></span><div><strong>{e.name}</strong><small>{e.external_id}</small></div></Link></td><td>{e.namespace}</td><td><span className="task-chip">{kind==='repository'?String(e.metadata.language||'未获取'):taskName(e.task)}</span></td><td><span className="connection-count">{kind==='repository'?e.support_count:e.repository_count}<span> 个</span></span></td><td>{kind==='repository'?<span className="stars"><Star size={14}/>{number(e.metadata.stars)}</span>:<span className="muted">Hugging Face</span>}</td><td><div className="row-actions"><Link className="icon-button" to={`/?center=${e.id}`} aria-label={`在图谱中查看 ${e.name}`} title="在图谱中查看"><Network size={16}/></Link><Link className="icon-button" to={`/compare?a=${e.id}`} aria-label={`对比 ${e.name}`} title="对比资源"><Columns2 size={16}/></Link><Link className="icon-button" state={{catalog:params.toString()}} to={`/entities/${e.id}`} aria-label={`查看 ${e.name}`} title="查看详情"><ArrowUpRight size={17}/></Link></div></td></tr>)}</tbody></table></div>:<Empty/>}
  <div className="table-footer">
   <div className="table-footer-meta"><span>共 {total} 个{kindLabels[kind]} · 第 {page} / {totalPages} 页</span><select className="page-size-select" aria-label="每页条数" value={pageSize} onChange={e=>change('page_size',e.target.value)}><option value={10}>每页 10 条</option><option value={20}>每页 20 条</option><option value={50}>每页 50 条</option></select></div>
   <div className="pagination-bar">
    <button className="icon-button" aria-label="上一页" disabled={page<=1} onClick={()=>goPage(page-1)}><ChevronLeft size={16}/></button>
    {pageButtons(page,totalPages).map((item,idx)=>item==='...'?<span className="page-ellipsis" key={`e-${idx}`}>…</span>:<button key={item} className={`page-btn ${item===page?'active':''}`} aria-label={`第 ${item} 页`} aria-current={item===page?'page':undefined} onClick={()=>goPage(item)}>{item}</button>)}
    <button className="icon-button" aria-label="下一页" disabled={!result.data||page>=totalPages} onClick={()=>goPage(page+1)}><ChevronRight size={16}/></button>
    {totalPages>1&&<form className="page-jump" onSubmit={submitJump}><span>跳至</span><input type="number" min={1} max={totalPages} aria-label="跳转页码" placeholder={String(page)} value={jump} onChange={e=>setJump(e.target.value)}/><span>页</span><button type="submit" className="page-go">跳转</button></form>}
   </div>
  </div></section><p className="below-note"><Info size={14}/>关联仓库数仅统计已核验的实现、训练与评估关系；一般参考单列展示。</p></div>;
}

function DetailPage(){
 const {id}=useParams();const location=useLocation();const [params,setParams]=useSearchParams();const navigate=useNavigate();const [evidenceId,setEvidenceId]=useState<string|null>(null);const role=params.get('role')||'';
 useEffect(()=>{if(!evidenceId)return;const previous=document.activeElement as HTMLElement|null;const dialog=document.querySelector<HTMLElement>('.evidence-drawer');dialog?.querySelector<HTMLButtonElement>('button')?.focus();const listener=(event:KeyboardEvent)=>{if(event.key==='Escape')setEvidenceId(null);if(event.key==='Tab'&&dialog){const nodes=dialog.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select');const first=nodes[0],last=nodes[nodes.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}};document.addEventListener('keydown',listener);return()=>{document.removeEventListener('keydown',listener);previous?.focus();};},[evidenceId]);
 const status=params.get('pending')==='1'?'all':'reviewed';
 const entity=useApi<Entity>(id?`/api/entities/${encodeURIComponent(id)}`:null);const rels=useApi<{items:Relation[];total:number}>(id?query(`/api/entities/${encodeURIComponent(id)}/relations`,{role,review_status:status}):null);const graph=useApi<GraphData>(query('/api/graph',{center_id:id,role,review_status:status}));
 useEffect(()=>setEvidenceId(null),[id]);
 if(entity.loading)return <Loading/>;if(entity.error)return <ErrorState message={entity.error} retry={entity.retry}/>;if(!entity.data)return null;const e=entity.data;
 const repoCoverage=(()=>{
  if(e.kind!=='repository'||!rels.data?.items)return null;
  const supportedNeighbors=new Map<string,Entity>();
  rels.data.items.forEach(r=>{
   if(r.review_status==='reviewed'&&['implementation','training_tool','evaluation_tool'].includes(r.role)&&r.neighbor){
    supportedNeighbors.set(r.neighbor.id,r.neighbor);
   }
  });
  const tasks=[...new Set([...supportedNeighbors.values()].map(n=>n.task).filter(Boolean))];
  const orgs=[...new Set([...supportedNeighbors.values()].map(n=>n.namespace).filter(Boolean))];
  return {count:supportedNeighbors.size,tasks,orgs};
 })();
 return <div className="page detail-page"><Link className="back-link" to={`/resources?${location.state?.catalog??`kind=${e.kind}`}`}><ArrowLeft size={15}/>返回{kindLabels[e.kind]}目录</Link><div className="detail-heading"><div className={`detail-avatar ${e.kind}`}><KindIcon kind={e.kind} size={30}/></div><div><KindBadge kind={e.kind}/><h1>{e.external_id}</h1><p>{e.description||'暂无公开描述'}</p></div><Link className="button primary" to={`/?center=${e.id}`}><Network size={16}/>在图谱中查看</Link><Link className="button" to={`/compare?a=${e.id}`}><Columns2 size={16}/>对比</Link>{e.kind==='repository'&&e.support_count>0&&<Link className="button" to={`/research?tab=impact&a=${e.id}`}>影响分析</Link>}<a className="button" href={e.url} target="_blank" rel="noreferrer">原始资源<ExternalLink size={15}/></a></div>
  <div className="detail-facts"><div><span>发布者</span><strong>{e.namespace}</strong></div><div><span>{e.kind==='repository'?'Stars':'任务类型'}</span><strong>{e.kind==='repository'?number(e.metadata.stars):taskName(e.task)}</strong></div><div><span>{e.kind==='repository'?'默认分支最近提交':'公开来源'}</span><strong>{e.kind==='repository'?date(e.metadata.last_commit_at):'Hugging Face'}</strong></div><div><span>{e.kind==='repository'?'归档状态':'采集日期'}</span><strong>{e.kind==='repository'?(e.metadata.archived===true?'已归档':e.metadata.archived===false?'未归档':'未获取'):date(e.snapshots?.[0]?.collected_at)}</strong></div></div>
  {repoCoverage&&<div className="repo-coverage-bar"><div><span>覆盖有效资源</span><strong>{repoCoverage.count} 个</strong></div><div><span>服务任务</span><div className="task-chips-inline">{repoCoverage.tasks.length?repoCoverage.tasks.map(t=><span className="task-chip" key={t}>{taskName(t)}</span>):<span className="muted small">暂无已核验任务</span>}</div></div><div><span>覆盖组织 / 发布者</span><div className="task-chips-inline">{repoCoverage.orgs.length?repoCoverage.orgs.map(o=><span className="task-chip" key={o}>{o}</span>):<span className="muted small">暂无</span>}</div></div></div>}
  <div className="detail-body"><section className="surface relations-table"><div className="section-head"><div><div className="eyebrow">TRACEABLE RELATIONSHIPS</div><h2>{e.kind==='repository'?'关联模型与数据集':'公开关联'}<span className="count-pill">{rels.data?.total??0} 条</span></h2></div><label className="candidate-toggle"><input type="checkbox" checked={status==='all'} onChange={e=>{const next=new URLSearchParams(params);if(e.target.checked)next.set('pending','1');else next.delete('pending');setParams(next)}}/>显示待复核</label><select aria-label="按关系角色筛选" value={role} onChange={event=>setParams(prev=>{const next=new URLSearchParams(prev);if(event.target.value)next.set('role',event.target.value);else next.delete('role');return next;})}><option value="">全部角色</option>{roles.map(r=><option key={r} value={r}>{roleLabels[r]}</option>)}</select></div>
   {rels.loading?<Loading/>:rels.error?<ErrorState message={rels.error} retry={rels.retry}/>:rels.data?.items.length?<div className="table-scroll"><table><thead><tr><th>关联资源</th><th>关系角色</th><th>核验状态</th><th>证据</th></tr></thead><tbody>{rels.data.items.map(r=><tr key={r.id}><td><Link className="relation-resource" to={`/entities/${r.neighbor!.id}`}><KindBadge kind={r.neighbor!.kind}/><strong>{r.neighbor!.external_id}</strong></Link></td><td><span className="role-label">{roleName(r)}</span></td><td><ReviewBadge status={r.review_status} method={r.method}/></td><td><button className="evidence-button" onClick={()=>setEvidenceId(r.id)}>查看原文<ArrowUpRight size={13}/></button></td></tr>)}</tbody></table></div>:<Empty text="当前公开材料中未发现关联" hint="未发现显式链接不代表该资源没有代码或数据依赖。"/>}
  </section><aside className="surface detail-network"><div className="section-head"><div><div className="eyebrow">LOCAL NETWORK</div><h2>局部关联图</h2></div><Link to={`/?center=${e.id}`} aria-label="在完整图谱中打开"><ArrowUpRight size={18}/></Link></div>{graph.data?<NetworkGraph compact data={graph.data} selectedId={e.id} onNode={n=>navigate(`/entities/${n.id}`)} onEdge={setEvidenceId}/>:graph.error?<ErrorState message={graph.error} retry={graph.retry}/>:<Loading/>}<div className="detail-legend"><Legend/></div><div className="source-summary"><ShieldCheck size={17}/><div><strong>来源版本可追溯</strong><p>{e.snapshots?.length??0} 份来源快照 · {date(e.snapshots?.[0]?.collected_at)}</p></div></div></aside></div>
  {evidenceId&&<div className="drawer-backdrop" onClick={()=>setEvidenceId(null)}><aside className="evidence-drawer" role="dialog" aria-modal="true" aria-label="关系证据" onClick={event=>event.stopPropagation()}><EvidencePanel id={evidenceId} relations={rels.data?.items} onClose={()=>setEvidenceId(null)}/></aside></div>}
 </div>;
}

