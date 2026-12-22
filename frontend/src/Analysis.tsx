import {useContext,useMemo,useState} from 'react';
import {Link,useNavigate,useSearchParams} from 'react-router-dom';
import {ArrowUpRight,Code2,Download,Info,Layers,Search} from 'lucide-react';
import {useApi,query} from './api';
import {ErrorState,Loading,PageHeading,SnapshotContext,taskName} from './ui';
import {date,maintenanceLabels,number,quadrantLabels} from './types';
import type {AnalysisData,Entity,Quadrant} from './types';
import Chart from './Charts';

const quadrantColors:Record<Quadrant,string>={core_hub:'#3866e9',hidden_gem:'#059e8a',star_heavy:'#e79728',niche:'#64748b',unknown:'#94a3b8'};

export default function AnalysisPage(){
 const snapshot=useContext(SnapshotContext)!;
 const [params,setParams]=useSearchParams();
 const [tableQuery,setTableQuery]=useState('');
 const [tableQuad,setTableQuad]=useState<string>('');
 const [showAllRepos,setShowAllRepos]=useState(false);
 const includeRef=params.get('include_reference')==='true';
 const dedupOrg=params.get('dedup_by_org')==='true';
 const logScale=params.get('log')==='1';
 const result=useApi<AnalysisData>(query('/api/analysis',{include_reference:includeRef?'true':'',dedup_by_org:dedupOrg?'true':''}),true);
 const navigate=useNavigate();
 const toggleParam=(key:string,checked:boolean,trueVal='true')=>setParams(p=>{const n=new URLSearchParams(p);if(checked)n.set(key,trueVal);else n.delete(key);return n;});
 const chartOptions=useMemo(()=>{
   if(!result.data)return null;const data=result.data;const repos=data.repositories;
   const supportOf=(r:Entity)=>r.effective_support??r.support_count;
   const top=repos.filter(r=>supportOf(r)>0).slice(0,10).reverse();
   const base={textStyle:{fontFamily:'Inter, "Segoe UI", "Microsoft YaHei", sans-serif',fontSize:12,color:'#334155'},tooltip:{trigger:'axis',axisPointer:{type:'shadow'}},grid:{top:12,left:125,right:38,bottom:28}};
   const scatterRepos=repos.filter(r=>typeof r.metadata.stars==='number'&&(logScale?(r.metadata.stars as number)>0:true));
   return {
    rank:{...base,xAxis:{type:'value',minInterval:1,axisLabel:{color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},yAxis:{type:'category',data:top.map(r=>r.name),axisLine:{show:false},axisTick:{show:false},axisLabel:{color:'#1e293b',fontWeight:500,width:110,overflow:'truncate'}},series:[{type:'bar',barWidth:18,itemStyle:{color:'#4d75eb',borderRadius:[0,5,5,0]},label:{show:true,position:'right',color:'#1e293b',fontWeight:600},data:top.map(r=>({value:supportOf(r),id:r.id}))}]},
    scatter:{textStyle:base.textStyle,tooltip:{trigger:'item',confine:true,renderMode:'richText',formatter:(p:unknown)=>{const item=(p as {data?:{name?:string;value?:number[];quadrant?:Quadrant;maintenance?:string;orgs?:number}})?.data;if(!item)return '';const qLabel=quadrantLabels[item.quadrant||'unknown'];return `${item.name}\nStars：${item.value?.[0]?.toLocaleString()}\n有效关联：${item.value?.[1]}（覆盖 ${item.orgs??0} 组织）\n定位：${qLabel} · ${item.maintenance}`; }},grid:{top:25,left:55,right:25,bottom:50},xAxis:{type:logScale?'log':'value',name:logScale?'GitHub Stars (对数)':'GitHub Stars',nameLocation:'middle',nameGap:30,axisLabel:{formatter:(n:number)=>n>=1000?`${n/1000}k`:String(n),color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},yAxis:{type:'value',minInterval:1,name:'有效关联',axisLabel:{color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},series:[{type:'scatter',symbolSize:11,data:scatterRepos.map(r=>({value:[r.metadata.stars as number,supportOf(r)],id:r.id,name:r.external_id,quadrant:r.quadrant||'unknown',maintenance:maintenanceLabels[r.maintenance_status||'unknown'],orgs:r.org_count??0,itemStyle:{color:quadrantColors[r.quadrant||'unknown'],opacity:.86,borderColor:'#fff',borderWidth:1.5}}))}]},
    tasks:{...base,grid:{top:10,left:135,right:34,bottom:28},xAxis:{type:'value',minInterval:1,axisLabel:{color:'#64748b'},splitLine:{lineStyle:{color:'#f1f5f9'}}},yAxis:{type:'category',data:data.tasks.slice(0,10).map(t=>taskName(t.name)).reverse(),axisLine:{show:false},axisTick:{show:false},axisLabel:{width:120,overflow:'truncate',color:'#334155',fontWeight:500}},series:[{type:'bar',barWidth:18,itemStyle:{color:'#14a58f',borderRadius:[0,5,5,0]},data:data.tasks.slice(0,10).map(t=>t.value).reverse(),label:{show:true,position:'right',color:'#334155',fontWeight:600}}]}};
 },[result.data,logScale]);
 const exportData=()=>{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify({snapshot_id:snapshot.snapshot_id,...result.data},null,2)],{type:'application/json'}));a.href=url;a.download='ai-ecosystem-analysis.json';a.click();URL.revokeObjectURL(url);};
 const corr=result.data?.stars_correlation;
 const totalHf=snapshot.counts.model+snapshot.counts.dataset;
 
 const maint=result.data?.maintenance_summary||{};
 const healthyCount=(maint.active||0)+(maint.moderate||0);
 const healthyPct=snapshot.counts.repository?Math.round((healthyCount/snapshot.counts.repository)*100):0;
 const filteredRepos=useMemo(()=>{
  if(!result.data)return [];
  const q=tableQuery.trim().toLowerCase();
  return result.data.repositories.filter(r=>(!q||r.external_id.toLowerCase().includes(q))&&(!tableQuad||r.quadrant===tableQuad));
 },[result.data,tableQuery,tableQuad]);
 const visibleRepos=showAllRepos?filteredRepos:filteredRepos.slice(0,20);
 return <div className="page analysis-page" aria-busy={result.loading}><PageHeading eyebrow="ECOSYSTEM INSIGHTS" title="生态分析" subtitle="从公开关联观察代码项目的支撑范围，并比较社区关注度。" action={<button className="button primary" onClick={exportData} disabled={result.loading||!result.data}><Download size={16}/>导出分析数据</button>}/>
 <div className="analysis-notice"><Info size={17}/><span>快照更新于 {date(snapshot.run?.collected_at)}。{snapshot.run?.repository_as_of&&<>仓库指标截至 {date(snapshot.run.repository_as_of)}。</>}</span></div>
 <div className="kpi-grid">
  <div className="kpi-card"><span>HF 样本资源</span><strong>{totalHf.toLocaleString()}</strong><small>{snapshot.counts.model} 模型 · {snapshot.counts.dataset} 数据集</small></div>
  <div className="kpi-card"><span>关联代码仓库</span><strong>{snapshot.counts.repository.toLocaleString()}</strong><small>{corr?`${corr.count} 个仓库含公开 Stars`:'来自 README 链接规范化'}</small></div>
  <div className="kpi-card"><span>已核验跨平台关系</span><strong>{snapshot.counts.reviewed.toLocaleString()}</strong><small>覆盖 {result.data?.tasks.length??'–'} 类任务场景</small></div>
  <div className="kpi-card"><span>活跃 / 稳健维护</span><strong>{result.data?healthyPct+'%':'–'}</strong><small>活跃 {maint.active??0} · 稳健 {maint.moderate??0} · 已归档 {maint.archived??0}</small></div>
 </div>
 <div className="analysis-controls">
  <span className="controls-label">统计口径与坐标</span>
  <label className="check-row"><input type="checkbox" checked={includeRef} onChange={e=>toggleParam('include_reference',e.target.checked)}/><span>包含一般参考</span></label>
  <label className="check-row"><input type="checkbox" checked={dedupOrg} onChange={e=>toggleParam('dedup_by_org',e.target.checked)}/><span>按发布组织去重</span></label>
  <label className="check-row"><input type="checkbox" checked={logScale} onChange={e=>toggleParam('log',e.target.checked,'1')}/><span>Stars 对数坐标</span></label>
 </div>
 {result.loading&&!result.data?<Loading/>:result.error?<ErrorState message={result.error} retry={result.retry}/>:result.data&&chartOptions&&<>
 {corr&&<section className="surface correlation-card">
  <div className="correlation-head"><div><div className="eyebrow">STARS CONSISTENCY</div><h2>Stars 与生态支撑一致性检验</h2></div><p>{corr.summary}</p></div>
  <div className="metric-row">
   <div className="metric-box"><span>Spearman 秩相关 ρ</span><strong>{corr.spearman_rho!==null?corr.spearman_rho.toFixed(3):'–'}</strong><small>{corr.spearman_p!==null?`${corr.spearman_p<.001?'p < 0.001':'p = '+corr.spearman_p.toFixed(3)} · n = ${corr.count}`:'样本不足'}</small></div>
   <div className="metric-box"><span>Log10(Stars) Pearson r</span><strong>{corr.log_pearson_r!==null?corr.log_pearson_r.toFixed(3):'–'}</strong><small>中位 Stars {number(corr.median_stars)} · 支撑阈值 {corr.support_threshold??corr.median_support} · 实际中位数 {corr.median_support}</small></div>
   <div className="quadrant-pills">
    {(['core_hub','hidden_gem','star_heavy','niche'] as Quadrant[]).map(q=><button className={`quadrant-badge ${q}`} key={q} title="筛选下方项目" onClick={()=>{setTableQuery('');setTableQuad(q);setShowAllRepos(false);document.getElementById('repo-observations')?.scrollIntoView({block:'start'})}}>{quadrantLabels[q]} <b>{corr.quadrant_counts?.[q]??0}</b><ArrowUpRight size={12}/></button>)}
   </div>
  </div>
 </section>}
 <div className="analysis-grid"><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">ECOSYSTEM SUPPORT</div><h2>哪些项目连接更多资源？</h2></div><span className="subtle-tag">TOP 10</span></div><p className="chart-subtitle">{dedupOrg?'按发布组织去重后的关联规模':'已核验关联资源数，按资源去重'}{includeRef?'（含一般参考）':''}</p><Chart option={chartOptions.rank} label="按有效关联资源数量排列的代码仓库排名" onClick={id=>navigate(`/entities/${id}`)}/></section><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">ATTENTION × CONNECTIONS</div><h2>Stars 与关联规模</h2></div><span className="subtle-tag">点击查看项目</span></div><p className="chart-subtitle">散点按四象限角色着色；点击任意数据点可跳转详情</p><div className="scatter-legend">{(['core_hub','hidden_gem','star_heavy','niche'] as Quadrant[]).map(q=><span key={q}><i style={{background:quadrantColors[q]}}/>{quadrantLabels[q]}</span>)}</div><Chart option={chartOptions.scatter} label="GitHub Stars 与样本内有效关联资源数量散点图" onClick={id=>navigate(`/entities/${id}`)}/></section></div>
 <div className="analysis-grid lower"><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">RESOURCE COVERAGE</div><h2>任务类型覆盖</h2></div><Layers size={18}/></div><Chart option={chartOptions.tasks} label="样本中不同任务类型的资源数量"/></section><section className="surface organizations-panel"><div className="section-head"><div><div className="eyebrow">PUBLISHER LANDSCAPE</div><h2>资源发布者</h2></div><span className="subtle-tag">命名空间 TOP 7</span></div><div className="org-list">{result.data.organizations.slice(0,7).map((o,i)=><div className="org-row" key={o.name}><span className="org-rank">{String(i+1).padStart(2,'0')}</span><strong>{o.name}</strong><div className="org-track"><i style={{width:`${o.value/(result.data!.organizations[0]?.value||1)*100}%`}}/></div><span>{o.value} <small>资源</small></span></div>)}</div><p className="muted small">发布命名空间用于描述资源归属，不直接等同于企业或机构。</p></section></div>
 <section className="surface analysis-table" id="repo-observations"><div className="section-head"><div><div className="eyebrow">REPOSITORY OBSERVATIONS</div><h2>关键项目与维护信息</h2></div><div className="analysis-table-tools"><div className="inline-search compact"><Search size={14}/><input aria-label="筛选代码仓库" placeholder="搜索仓库名称…" value={tableQuery} onChange={e=>setTableQuery(e.target.value)}/></div><select aria-label="按四象限筛选" value={tableQuad} onChange={e=>setTableQuad(e.target.value)}><option value="">全部象限</option>{(['core_hub','hidden_gem','star_heavy','niche'] as Quadrant[]).map(q=><option key={q} value={q}>{quadrantLabels[q]}</option>)}</select>{filteredRepos.length>20&&<button className="button quiet" onClick={()=>setShowAllRepos(v=>!v)}>{showAllRepos?'仅看前 20 条':`显示全部 ${filteredRepos.length} 条`}</button>}</div></div><div className="table-scroll"><table><thead><tr><th>代码仓库</th><th>关联模型</th><th>关联数据集</th><th>覆盖组织</th><th>服务任务</th><th>Stars</th><th>定位象限</th><th>最近提交</th><th>维护状态</th></tr></thead><tbody>{visibleRepos.map(r=><tr key={r.id}><td><Link className="analysis-repo" to={`/entities/${r.id}`}><Code2 size={16}/>{r.external_id}<ArrowUpRight size={13}/></Link> {r.support_count>0&&<Link className="impact-entry" to={`/research?tab=impact&a=${r.id}`}>影响分析</Link>}</td><td>{r.model_count}</td><td>{r.dataset_count}</td><td>{r.org_count??0}</td><td><div className="task-chips-inline">{r.tasks?.length?r.tasks.slice(0,2).map(t=><span className="task-chip" key={t.name}>{taskName(t.name)} ({t.value})</span>):<span className="muted small">–</span>}</div></td><td>{number(r.metadata.stars)}</td><td><span className={`quadrant-badge ${r.quadrant||'unknown'}`}>{quadrantLabels[r.quadrant||'unknown']}</span></td><td>{date(r.metadata.last_commit_at)}</td><td><span className={`repo-state ${r.maintenance_status||'unknown'}`}>{maintenanceLabels[r.maintenance_status||'unknown']}{typeof r.metadata.commits_90d==='number'?` · 90天${r.metadata.commits_90d_lower_bound?'≥':''}${r.metadata.commits_90d}提交`:''}</span></td></tr>)}</tbody></table></div>{!visibleRepos.length&&<div className="no-hits">没有匹配的仓库 <button onClick={()=>{setTableQuad('');setTableQuery('')}}>清除筛选</button></div>}</section><p className="below-note"><Info size={14}/>{result.data.support_definition} 样本内关联与 Stars 的差异不等同于影响力高低或因果关系。</p></>}
 </div>;
}
