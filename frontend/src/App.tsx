import {useContext,useEffect,useMemo,useState} from 'react';
import type {FormEvent} from 'react';
import {Link,NavLink,Route,Routes,useLocation,useNavigate,useParams,useSearchParams} from 'react-router-dom';
import {Network,Layers,BarChart3,Search,ArrowUpRight,ExternalLink,ChevronLeft,ChevronRight,Star,ArrowLeft,ShieldCheck,Info,Code2,Download,Database} from 'lucide-react';
import {useApi,query} from './api';
import {Chart} from './Charts';
import {NetworkGraph} from './Graph';
import Explorer from './Explorer';
import {EvidencePanel} from './Inspector';
import {Empty,ErrorState,KindBadge,KindIcon,Legend,Loading,PageHeading,ReviewBadge,SnapshotContext,TaskOptions,taskName} from './ui';
import {date,kindLabels,maintenanceLabels,number,quadrantLabels,roleLabels} from './types';
import type {AnalysisData,Entity,GraphData,Kind,Quadrant,Relation,Role,SnapshotData} from './types';

const kinds:Kind[]=['model','dataset','repository'];
const roles=Object.keys(roleLabels) as Role[];

export default function App(){
 const snapshot=useApi<SnapshotData>('/api/snapshot');
 const location=useLocation();
 const rememberedGraph=location.pathname==='/'?location.search:sessionStorage.getItem('atlas-graph-query')||'';
 const rememberedCatalog=location.pathname==='/resources'?location.search:sessionStorage.getItem('atlas-catalog-query')||'';
 useEffect(()=>{if(location.pathname==='/')sessionStorage.setItem('atlas-graph-query',location.search);if(location.pathname==='/resources')sessionStorage.setItem('atlas-catalog-query',location.search);},[location.pathname,location.search]);
 useEffect(()=>{window.scrollTo(0,0);},[location.pathname]);
 return <SnapshotContext.Provider value={snapshot.data}><div className="app-shell">
  <header className="app-header"><Link className="brand" to="/" aria-label="AI 生态图谱首页"><span className="brand-icon"><Network size={21}/></span><strong>AI 生态图谱</strong></Link>
   <nav className="main-nav" aria-label="主导航"><NavLink to={`/${rememberedGraph}`} end><Network size={16}/>图谱探索</NavLink><NavLink to={`/resources${rememberedCatalog}`} className={({isActive})=>isActive||location.pathname.startsWith('/entities/')?'active':undefined}><Layers size={16}/>资源目录</NavLink><NavLink to="/analysis"><BarChart3 size={16}/>生态分析</NavLink></nav>
   <div className="header-summary"><span className="sample-summary"><Database size={14}/>{snapshot.data?.counts.model??'–'} 模型<span>·</span>{snapshot.data?.counts.dataset??'–'} 数据集<span>·</span>{snapshot.data?.counts.repository??'–'} 仓库</span><span className="local-indicator"><i className="status-dot"/>本地快照</span></div>
  </header>
  <main className={`workspace ${location.pathname==='/'?'is-explorer':''}`}>
   {snapshot.error?<ErrorState message={snapshot.error} retry={snapshot.retry}/>:snapshot.loading?<Loading/>:<Routes><Route path="/" element={<Explorer/>}/><Route path="/resources" element={<CatalogPage/>}/><Route path="/entities/:id" element={<DetailPage/>}/><Route path="/analysis" element={<AnalysisPage/>}/><Route path="*" element={<Empty text="页面不存在" hint="请从顶部导航返回图谱或资源目录。"/>}/></Routes>}
  </main>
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
 const snapshot=useContext(SnapshotContext)!;const [params,setParams]=useSearchParams();const [jump,setJump]=useState('');const kind=(params.get('kind')||'model') as Kind;const q=params.get('q')||'';const task=params.get('task')||'';const namespace=params.get('namespace')||'';const sort=params.get('sort')||'name';const page=Math.max(1,Number(params.get('page')||1));const rawSize=Number(params.get('page_size')||10);const pageSize=[10,20,50].includes(rawSize)?rawSize:10;
 const result=useApi<{items:Entity[];total:number;page:number}>(query('/api/entities',{kind,q,task,namespace,sort,page,page_size:pageSize}));
 const total=result.data?.total??0;
 const totalPages=Math.max(1,Math.ceil(total/pageSize));
 const change=(key:string,value:string)=>setParams(p=>{const n=new URLSearchParams(p);if(value)n.set(key,value);else n.delete(key);if(key!=='page')n.delete('page');return n;});
 const goPage=(target:number)=>{const clamped=Math.min(totalPages,Math.max(1,target));change('page',clamped===1?'':String(clamped));};
 const submitJump=(event:FormEvent)=>{event.preventDefault();const n=Number(jump.trim());if(!Number.isNaN(n)&&n>=1){goPage(n);setJump('');}};
 return <div className="page catalog-page"><PageHeading eyebrow="RESOURCE DIRECTORY" title="资源目录" subtitle="按模型、数据集与代码仓库浏览，查询每个资源的公开关联。" action={<Link className="button" to="/"><Network size={16}/>进入图谱<ArrowUpRight size={15}/></Link>}/>
  <div className="directory-tabs">{kinds.map(k=><button className={kind===k?'active':''} onClick={()=>{setParams({kind:k});}} key={k}><KindIcon kind={k}/>{kindLabels[k]}<span>{snapshot.counts[k]}</span></button>)}</div>
  <section className="surface directory"><div className="table-toolbar"><div className="inline-search"><Search size={17}/><input aria-label="搜索资源目录" placeholder={`搜索${kindLabels[kind]}名称或发布者…`} value={q} onChange={e=>change('q',e.target.value)}/></div><div className="table-filters"><select aria-label="按任务筛选" value={task} onChange={e=>change('task',e.target.value)}><TaskOptions tasks={snapshot.facets.tasks}/></select><select aria-label="按发布者筛选" value={namespace} onChange={e=>change('namespace',e.target.value)}><option value="">全部发布者</option>{snapshot.facets.namespaces.map(t=><option key={t}>{t}</option>)}</select><select aria-label="排序方式" value={sort} onChange={e=>change('sort',e.target.value)}><option value="name">名称排序</option><option value="connections">关联最多</option>{kind==='repository'&&<option value="stars">Stars 最多</option>}</select></div></div>
  {result.loading?<Loading/>:result.error?<ErrorState message={result.error} retry={result.retry}/>:result.data?.items.length?<div className="table-scroll"><table><thead><tr><th>资源名称</th><th>发布者</th><th>{kind==='repository'?'主要语言':'任务类型'}</th><th>{kind==='repository'?'有效关联资源':'关联仓库'}</th><th>{kind==='repository'?'Stars':'平台'}</th><th/></tr></thead><tbody>{result.data.items.map(e=><tr key={e.id}><td><Link className="resource-name" to={`/entities/${e.id}`}><span className={`resource-icon ${e.kind}`}><KindIcon kind={e.kind} size={20}/></span><div><strong>{e.name}</strong><small>{e.external_id}</small></div></Link></td><td>{e.namespace}</td><td><span className="task-chip">{kind==='repository'?String(e.metadata.language||'未获取'):taskName(e.task)}</span></td><td><span className="connection-count">{kind==='repository'?e.support_count:e.repository_count}<span> 个</span></span></td><td>{kind==='repository'?<span className="stars"><Star size={14}/>{number(e.metadata.stars)}</span>:<span className="muted">Hugging Face</span>}</td><td><Link className="row-link" to={`/entities/${e.id}`} aria-label={`查看 ${e.name}`}><ArrowUpRight size={17}/></Link></td></tr>)}</tbody></table></div>:<Empty/>}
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
 const {id}=useParams();const [params,setParams]=useSearchParams();const navigate=useNavigate();const [evidenceId,setEvidenceId]=useState<string|null>(null);const role=params.get('role')||'';
 useEffect(()=>{if(!evidenceId)return;const previous=document.activeElement as HTMLElement|null;const dialog=document.querySelector<HTMLElement>('.evidence-drawer');dialog?.querySelector<HTMLButtonElement>('button')?.focus();const listener=(event:KeyboardEvent)=>{if(event.key==='Escape')setEvidenceId(null);if(event.key==='Tab'&&dialog){const nodes=dialog.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select');const first=nodes[0],last=nodes[nodes.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}};document.addEventListener('keydown',listener);return()=>{document.removeEventListener('keydown',listener);previous?.focus();};},[evidenceId]);
 const entity=useApi<Entity>(id?`/api/entities/${encodeURIComponent(id)}`:null);const rels=useApi<{items:Relation[];total:number}>(id?query(`/api/entities/${encodeURIComponent(id)}/relations`,{role,review_status:'all'}):null);const graph=useApi<GraphData>(query('/api/graph',{center_id:id,role,review_status:'all'}));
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
 return <div className="page detail-page"><Link className="back-link" to={`/resources?kind=${e.kind}`}><ArrowLeft size={15}/>返回{kindLabels[e.kind]}目录</Link><div className="detail-heading"><div className={`detail-avatar ${e.kind}`}><KindIcon kind={e.kind} size={30}/></div><div><KindBadge kind={e.kind}/><h1>{e.external_id}</h1><p>{e.description||'暂无公开描述'}</p></div><a className="button" href={e.url} target="_blank" rel="noreferrer">原始资源<ExternalLink size={15}/></a></div>
  <div className="detail-facts"><div><span>发布者</span><strong>{e.namespace}</strong></div><div><span>{e.kind==='repository'?'Stars':'任务类型'}</span><strong>{e.kind==='repository'?number(e.metadata.stars):taskName(e.task)}</strong></div><div><span>{e.kind==='repository'?'默认分支最近提交':'公开来源'}</span><strong>{e.kind==='repository'?date(e.metadata.last_commit_at):'Hugging Face'}</strong></div><div><span>{e.kind==='repository'?'归档状态':'采集日期'}</span><strong>{e.kind==='repository'?(e.metadata.archived===true?'已归档':e.metadata.archived===false?'未归档':'未获取'):date(e.snapshots?.[0]?.collected_at)}</strong></div></div>
  {repoCoverage&&<div className="repo-coverage-bar"><div><span>覆盖有效资源</span><strong>{repoCoverage.count} 个</strong></div><div><span>服务任务</span><div className="task-chips-inline">{repoCoverage.tasks.length?repoCoverage.tasks.map(t=><span className="task-chip" key={t}>{taskName(t)}</span>):<span className="muted small">暂无已核验任务</span>}</div></div><div><span>覆盖组织 / 发布者</span><div className="task-chips-inline">{repoCoverage.orgs.length?repoCoverage.orgs.map(o=><span className="task-chip" key={o}>{o}</span>):<span className="muted small">暂无</span>}</div></div></div>}
  <div className="detail-body"><section className="surface relations-table"><div className="section-head"><div><div className="eyebrow">TRACEABLE RELATIONSHIPS</div><h2>{e.kind==='repository'?'关联模型与数据集':'公开关联'}<span className="count-pill">{rels.data?.total??0} 条</span></h2></div><select aria-label="按关系角色筛选" value={role} onChange={event=>setParams(event.target.value?{role:event.target.value}:{})}><option value="">全部角色</option>{roles.map(r=><option key={r} value={r}>{roleLabels[r]}</option>)}</select></div>
   {rels.loading?<Loading/>:rels.error?<ErrorState message={rels.error} retry={rels.retry}/>:rels.data?.items.length?<div className="table-scroll"><table><thead><tr><th>关联资源</th><th>关系角色</th><th>核验状态</th><th>证据</th></tr></thead><tbody>{rels.data.items.map(r=><tr key={r.id}><td><Link className="relation-resource" to={`/entities/${r.neighbor!.id}`}><KindBadge kind={r.neighbor!.kind}/><strong>{r.neighbor!.external_id}</strong></Link></td><td><span className="role-label">{roleLabels[r.role]}</span></td><td><ReviewBadge status={r.review_status}/></td><td><button className="evidence-button" onClick={()=>setEvidenceId(r.id)}>查看原文<ArrowUpRight size={13}/></button></td></tr>)}</tbody></table></div>:<Empty text="当前公开材料中未发现关联" hint="未发现显式链接不代表该资源没有代码或数据依赖。"/>}
  </section><aside className="surface detail-network"><div className="section-head"><div><div className="eyebrow">LOCAL NETWORK</div><h2>局部关联图</h2></div><Link to={`/?center=${e.id}`} aria-label="在完整图谱中打开"><ArrowUpRight size={18}/></Link></div>{graph.data?<NetworkGraph compact data={graph.data} selectedId={e.id} onNode={n=>navigate(`/entities/${n.id}`)} onEdge={setEvidenceId}/>:<Loading/>}<div className="detail-legend"><Legend/></div><div className="source-summary"><ShieldCheck size={17}/><div><strong>来源版本可追溯</strong><p>{e.snapshots?.length??0} 份来源快照 · {date(e.snapshots?.[0]?.collected_at)}</p></div></div></aside></div>
  {evidenceId&&<div className="drawer-backdrop" onClick={()=>setEvidenceId(null)}><aside className="evidence-drawer" role="dialog" aria-modal="true" aria-label="关系证据" onClick={event=>event.stopPropagation()}><EvidencePanel id={evidenceId} onClose={()=>setEvidenceId(null)}/></aside></div>}
 </div>;
}

const quadrantColors:Record<Quadrant,string>={core_hub:'#3b5b8c',hidden_gem:'#2f7a5c',star_heavy:'#b57c3a',niche:'#64748b',unknown:'#94a3b8'};

function AnalysisPage(){
 const snapshot=useContext(SnapshotContext)!;
 const [params,setParams]=useSearchParams();
 const [tableQuery,setTableQuery]=useState('');
 const [tableQuad,setTableQuad]=useState<string>('');
 const [showAllRepos,setShowAllRepos]=useState(false);
 const includeRef=params.get('include_reference')==='true';
 const dedupOrg=params.get('dedup_by_org')==='true';
 const logScale=params.get('log')==='1';
 const result=useApi<AnalysisData>(query('/api/analysis',{include_reference:includeRef?'true':'',dedup_by_org:dedupOrg?'true':''}));
 const navigate=useNavigate();
 const toggleParam=(key:string,checked:boolean,trueVal='true')=>setParams(p=>{const n=new URLSearchParams(p);if(checked)n.set(key,trueVal);else n.delete(key);return n;});
 const chartOptions=useMemo(()=>{
   if(!result.data)return null;const data=result.data;const repos=data.repositories;
   const supportOf=(r:Entity)=>r.effective_support??r.support_count;
   const top=repos.filter(r=>supportOf(r)>0).slice(0,10).reverse();
   const base={textStyle:{fontFamily:'Inter, "Segoe UI", "Microsoft YaHei", sans-serif',fontSize:12,color:'#334155'},tooltip:{trigger:'axis',axisPointer:{type:'shadow'}},grid:{top:12,left:175,right:38,bottom:28}};
   const scatterRepos=repos.filter(r=>typeof r.metadata.stars==='number'&&(logScale?(r.metadata.stars as number)>0:true));
   return {
    rank:{...base,xAxis:{type:'value',minInterval:1,axisLabel:{color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},yAxis:{type:'category',data:top.map(r=>r.name),axisLine:{show:false},axisTick:{show:false},axisLabel:{color:'#1e293b',fontWeight:500,width:155,overflow:'truncate'}},series:[{type:'bar',barWidth:18,itemStyle:{color:'#4b6b9b',borderRadius:[0,5,5,0]},label:{show:true,position:'right',color:'#1e293b',fontWeight:600},data:top.map(r=>({value:supportOf(r),id:r.id}))}]},
    scatter:{textStyle:base.textStyle,tooltip:{trigger:'item',formatter:(p:unknown)=>{const item=(p as {data?:{name?:string;value?:number[];quadrant?:Quadrant;maintenance?:string;orgs?:number}})?.data;if(!item)return '';const qLabel=quadrantLabels[item.quadrant||'unknown'];return `<strong>${item.name}</strong><br/>Stars：${item.value?.[0]?.toLocaleString()}<br/>有效关联：${item.value?.[1]}（覆盖 ${item.orgs??0} 组织）<br/>定位：${qLabel} · ${item.maintenance}`; }},grid:{top:25,left:55,right:25,bottom:50},xAxis:{type:logScale?'log':'value',name:logScale?'GitHub Stars (对数)':'GitHub Stars',nameLocation:'middle',nameGap:30,axisLabel:{formatter:(n:number)=>n>=1000?`${n/1000}k`:String(n),color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},yAxis:{type:'value',minInterval:1,name:'有效关联',axisLabel:{color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},series:[{type:'scatter',symbolSize:11,data:scatterRepos.map(r=>({value:[r.metadata.stars as number,supportOf(r)],id:r.id,name:r.external_id,quadrant:r.quadrant||'unknown',maintenance:maintenanceLabels[r.maintenance_status||'unknown'],orgs:r.org_count??0,itemStyle:{color:quadrantColors[r.quadrant||'unknown'],opacity:.86,borderColor:'#fff',borderWidth:1.5}}))}]},
    tasks:{...base,grid:{top:10,left:135,right:34,bottom:28},xAxis:{type:'value',minInterval:1,axisLabel:{color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},yAxis:{type:'category',data:data.tasks.slice(0,10).map(t=>taskName(t.name)).reverse(),axisLine:{show:false},axisTick:{show:false},axisLabel:{width:120,overflow:'truncate',color:'#334155',fontWeight:500}},series:[{type:'bar',barWidth:18,itemStyle:{color:'#637da3',borderRadius:[0,5,5,0]},data:data.tasks.slice(0,10).map(t=>t.value).reverse(),label:{show:true,position:'right',color:'#334155',fontWeight:600}}]}};
 },[result.data,logScale]);
 const exportData=()=>{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify({snapshot_id:snapshot.snapshot_id,...result.data},null,2)],{type:'application/json'}));a.href=url;a.download='ai-ecosystem-analysis.json';a.click();URL.revokeObjectURL(url);};
 const corr=result.data?.stars_correlation;
 const totalHf=snapshot.counts.model+snapshot.counts.dataset;
 const isLargeSample=totalHf>=100;
 const maint=result.data?.maintenance_summary||{};
 const healthyCount=(maint.active||0)+(maint.moderate||0);
 const healthyPct=snapshot.counts.repository?Math.round((healthyCount/snapshot.counts.repository)*100):0;
 const filteredRepos=useMemo(()=>{
  if(!result.data)return [];
  const q=tableQuery.trim().toLowerCase();
  return result.data.repositories.filter(r=>(!q||r.external_id.toLowerCase().includes(q))&&(!tableQuad||r.quadrant===tableQuad));
 },[result.data,tableQuery,tableQuad]);
 const visibleRepos=showAllRepos?filteredRepos:filteredRepos.slice(0,20);
 return <div className="page analysis-page"><PageHeading eyebrow="ECOSYSTEM INSIGHTS" title="生态分析" subtitle="从公开关联观察代码项目的支撑范围，并比较社区关注度。" action={<button className="button primary" onClick={exportData} disabled={!result.data}><Download size={16}/>导出分析数据</button>}/>
 <div className="analysis-notice"><Info size={17}/><span><strong>{isLargeSample?'大样本生态分析':'小样本分析'}</strong> · 当前 {totalHf} 个 HF 资源、{snapshot.counts.repository} 个代码仓库，数据采集于 {date(snapshot.run?.collected_at)}。</span></div>
 <div className="kpi-grid">
  <div className="kpi-card"><span>HF 样本资源</span><strong>{totalHf.toLocaleString()}</strong><small>{snapshot.counts.model} 模型 · {snapshot.counts.dataset} 数据集</small></div>
  <div className="kpi-card"><span>关联代码仓库</span><strong>{snapshot.counts.repository.toLocaleString()}</strong><small>{corr?`${corr.count} 个仓库含公开 Stars`:'来自 README 链接规范化'}</small></div>
  <div className="kpi-card"><span>已核验跨平台关系</span><strong>{snapshot.counts.reviewed.toLocaleString()}</strong><small>覆盖 {result.data?.tasks.length??'–'} 类任务场景</small></div>
  <div className="kpi-card"><span>活跃 / 稳健维护</span><strong>{healthyPct}%</strong><small>活跃 {maint.active??0} · 稳健 {maint.moderate??0} · 已归档 {maint.archived??0}</small></div>
 </div>
 <div className="analysis-controls">
  <span className="controls-label">统计口径与坐标</span>
  <label className="check-row"><input type="checkbox" checked={includeRef} onChange={e=>toggleParam('include_reference',e.target.checked)}/><span>包含一般参考</span></label>
  <label className="check-row"><input type="checkbox" checked={dedupOrg} onChange={e=>toggleParam('dedup_by_org',e.target.checked)}/><span>按发布组织去重</span></label>
  <label className="check-row"><input type="checkbox" checked={logScale} onChange={e=>toggleParam('log',e.target.checked,'1')}/><span>Stars 对数坐标</span></label>
 </div>
 {result.loading?<Loading/>:result.error?<ErrorState message={result.error} retry={result.retry}/>:result.data&&chartOptions&&<>
 {corr&&<section className="surface correlation-card">
  <div className="correlation-head"><div><div className="eyebrow">STARS CONSISTENCY</div><h2>Stars 与生态支撑一致性检验</h2></div><p>{corr.summary}</p></div>
  <div className="metric-row">
   <div className="metric-box"><span>Spearman 秩相关 ρ</span><strong>{corr.spearman_rho!==null?corr.spearman_rho.toFixed(3):'–'}</strong><small>{corr.spearman_p!==null?`p = ${corr.spearman_p.toFixed(3)} · n = ${corr.count}`:'样本不足'}</small></div>
   <div className="metric-box"><span>Log10(Stars) Pearson r</span><strong>{corr.log_pearson_r!==null?corr.log_pearson_r.toFixed(3):'–'}</strong><small>中位 Stars {number(corr.median_stars)} · 支撑阈值 {corr.median_support}</small></div>
   <div className="quadrant-pills">
    {(['core_hub','hidden_gem','star_heavy','niche'] as Quadrant[]).map(q=><span className={`quadrant-badge ${q}`} key={q}>{quadrantLabels[q]} <b>{corr.quadrant_counts?.[q]??0}</b></span>)}
   </div>
  </div>
 </section>}
 <div className="analysis-grid"><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">ECOSYSTEM SUPPORT</div><h2>哪些项目连接更多资源？</h2></div><span className="subtle-tag">TOP 10</span></div><p className="chart-subtitle">{dedupOrg?'按发布组织去重后的关联规模':'已核验关联资源数，按资源去重'}{includeRef?'（含一般参考）':''}</p><Chart option={chartOptions.rank} label="按有效关联资源数量排列的代码仓库排名" onClick={id=>navigate(`/entities/${id}`)}/></section><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">ATTENTION × CONNECTIONS</div><h2>Stars 与关联规模</h2></div><span className="subtle-tag">点击查看项目</span></div><p className="chart-subtitle">散点按四象限角色着色；点击任意数据点可跳转详情</p><div className="scatter-legend">{(['core_hub','hidden_gem','star_heavy','niche'] as Quadrant[]).map(q=><span key={q}><i style={{background:quadrantColors[q]}}/>{quadrantLabels[q]}</span>)}</div><Chart option={chartOptions.scatter} label="GitHub Stars 与样本内有效关联资源数量散点图" onClick={id=>navigate(`/entities/${id}`)}/></section></div>
 <div className="analysis-grid lower"><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">RESOURCE COVERAGE</div><h2>任务类型覆盖</h2></div><Layers size={18}/></div><Chart option={chartOptions.tasks} label="样本中不同任务类型的资源数量"/></section><section className="surface organizations-panel"><div className="section-head"><div><div className="eyebrow">PUBLISHER LANDSCAPE</div><h2>资源发布者</h2></div><span className="subtle-tag">命名空间 TOP 7</span></div><div className="org-list">{result.data.organizations.slice(0,7).map((o,i)=><div className="org-row" key={o.name}><span className="org-rank">{String(i+1).padStart(2,'0')}</span><strong>{o.name}</strong><div className="org-track"><i style={{width:`${o.value/(result.data!.organizations[0]?.value||1)*100}%`}}/></div><span>{o.value} <small>资源</small></span></div>)}</div><p className="muted small">发布命名空间用于描述资源归属，不直接等同于企业或机构。</p></section></div>
 <section className="surface analysis-table"><div className="section-head"><div><div className="eyebrow">REPOSITORY OBSERVATIONS</div><h2>关键项目与维护信息</h2></div><div className="analysis-table-tools"><div className="inline-search compact"><Search size={14}/><input aria-label="筛选代码仓库" placeholder="搜索仓库名称…" value={tableQuery} onChange={e=>setTableQuery(e.target.value)}/></div><select aria-label="按四象限筛选" value={tableQuad} onChange={e=>setTableQuad(e.target.value)}><option value="">全部象限</option>{(['core_hub','hidden_gem','star_heavy','niche'] as Quadrant[]).map(q=><option key={q} value={q}>{quadrantLabels[q]}</option>)}</select>{filteredRepos.length>20&&<button className="button quiet" onClick={()=>setShowAllRepos(v=>!v)}>{showAllRepos?'仅看前 20 条':`显示全部 ${filteredRepos.length} 条`}</button>}</div></div><div className="table-scroll"><table><thead><tr><th>代码仓库</th><th>关联模型</th><th>关联数据集</th><th>覆盖组织</th><th>服务任务</th><th>Stars</th><th>定位象限</th><th>最近提交</th><th>维护状态</th></tr></thead><tbody>{visibleRepos.map(r=><tr key={r.id}><td><Link className="analysis-repo" to={`/entities/${r.id}`}><Code2 size={16}/>{r.external_id}<ArrowUpRight size={13}/></Link></td><td>{r.model_count}</td><td>{r.dataset_count}</td><td>{r.org_count??0}</td><td><div className="task-chips-inline">{r.tasks?.length?r.tasks.slice(0,2).map(t=><span className="task-chip" key={t.name}>{taskName(t.name)} ({t.value})</span>):<span className="muted small">–</span>}</div></td><td>{number(r.metadata.stars)}</td><td><span className={`quadrant-badge ${r.quadrant||'unknown'}`}>{quadrantLabels[r.quadrant||'unknown']}</span></td><td>{date(r.metadata.last_commit_at)}</td><td><span className={`repo-state ${r.maintenance_status||'unknown'}`}>{maintenanceLabels[r.maintenance_status||'unknown']}{typeof r.metadata.commits_90d==='number'?` · 90天${r.metadata.commits_90d}提交`:''}</span></td></tr>)}</tbody></table></div></section><p className="below-note"><Info size={14}/>{result.data.support_definition} 样本内关联与 Stars 的差异不等同于影响力高低或因果关系。</p></>}
 </div>;
}
