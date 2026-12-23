import {useContext,useMemo,useState} from 'react';
import {Link,useNavigate,useSearchParams} from 'react-router-dom';
import {ArrowDown,ArrowUpRight,ChartNoAxesCombined,Code2,GitFork,SquareCode,Download,Info,Layers,Search} from 'lucide-react';
import {useApi,query} from './api';
import {ErrorState,Loading,PageHeading,SignalWave,SnapshotContext,taskName} from './ui';
import {date,maintenanceLabels,number,quadrantLabels} from './types';
import type {AnalysisData,Entity,Quadrant} from './types';
import Chart from './Charts';

import {usePalette} from './theme';
import './analysis.css';

const quadrants:Quadrant[]=['core_hub','hidden_gem','star_heavy','niche'];
const supportOf=(r:Entity)=>r.effective_support??r.support_count;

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
 const palette=usePalette();
 const chartOptions=useMemo(()=>{
   if(!result.data)return null;
   const {repositories,tasks}=result.data;
   const top=repositories.filter(r=>supportOf(r)>0).slice(0,10);
   const textStyle={fontFamily:'"Segoe UI", "Microsoft YaHei", sans-serif',fontSize:12,color:palette.body};
   const tooltip={confine:true,renderMode:'richText',backgroundColor:palette.surface,
    borderColor:palette.line,textStyle:{color:palette.ink,fontSize:13,lineHeight:21}};
   const axisLabel={color:palette.muted,fontSize:11,hideOverlap:true};
   const axis={axisLabel,axisTick:{show:false},axisLine:{show:false},splitLine:{lineStyle:{color:palette.line,type:'dashed'}}};
   const counts={...axis,type:'value',minInterval:1};
   const scatterRepos=repositories.filter(r=>typeof r.metadata.stars==='number'&&(!logScale||r.metadata.stars>0));
   const leaders=new Set(top.slice(0,3));
   const maxStars=scatterRepos.reduce((max,r)=>Math.max(max,r.metadata.stars as number),0);
   const labelSide=(stars:number)=>stars<(logScale?Math.sqrt(maxStars):maxStars/2)?'right':'left';
   const points=scatterRepos.map(r=>({
    value:[r.metadata.stars as number,supportOf(r)],id:r.id,name:r.external_id,
    quadrant:r.quadrant||'unknown',maintenance:maintenanceLabels[r.maintenance_status||'unknown'],orgs:r.org_count??0,
    itemStyle:{color:palette.quadrants[r.quadrant||'unknown'],opacity:.88,borderColor:palette.surface,borderWidth:1},
    label:leaders.has(r)?{show:true,formatter:r.name,position:labelSide(r.metadata.stars as number),color:palette.ink,fontSize:11,fontWeight:600}:undefined
   }));
   return {
    top,shown:points.length,
    scatter:{
     textStyle,tooltip:{...tooltip,trigger:'item',formatter:(p:unknown)=>{
      const item=(p as {data?:typeof points[number]}).data;
      if(!item)return '';
      return `${item.name}\nStars：${item.value[0].toLocaleString()}\n有效关联：${item.value[1]}（覆盖 ${item.orgs} 组织）\n定位：${quadrantLabels[item.quadrant]} · ${item.maintenance}`;
     }},
     grid:{top:36,left:49,right:36,bottom:48},
     xAxis:{...axis,type:logScale?'log':'value',name:logScale?'GitHub Stars （对数）':'GitHub Stars',
      nameLocation:'middle',nameGap:29,nameTextStyle:{color:palette.muted},
      axisLabel:{...axisLabel,formatter:(n:number)=>n>=1_000_000?`${n/1_000_000}M`:n>=1000?`${n/1000}k`:String(n)}},
     yAxis:{...counts,name:'有效关联',nameTextStyle:{color:palette.muted},boundaryGap:[0,'9%']},
     series:[{type:'scatter',symbolSize:9,data:points,emphasis:{scale:1.55}}]
    },
    tasks:{
     textStyle,tooltip:{...tooltip,trigger:'axis',axisPointer:{type:'shadow',shadowStyle:{color:palette.line,opacity:.35}}},
     grid:{top:10,left:108,right:45,bottom:30},xAxis:counts,
     yAxis:{type:'category',data:tasks.slice(0,10).map(t=>taskName(t.name)).reverse(),
      axisLine:{show:false},axisTick:{show:false},axisLabel:{width:92,overflow:'truncate',color:palette.body,fontWeight:500}},
     series:[{type:'bar',barWidth:11,itemStyle:{color:palette.bar,borderRadius:6},data:tasks.slice(0,10).map(t=>t.value).reverse(),
      label:{show:true,position:'right',color:palette.body,fontWeight:600}}]
    }
   };
 },[result.data,logScale,palette]);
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
 const filterQuadrant=(q:Quadrant)=>{
  setTableQuery('');setTableQuad(q);setShowAllRepos(false);
  document.getElementById('repo-observations')?.scrollIntoView({block:'start'});
 };
 const asOf=snapshot.run?.repository_as_of;
 return <div className="page analysis-page" aria-busy={result.loading}>
 <PageHeading title="生态分析" subtitle={`快照更新于 ${date(snapshot.run?.collected_at)}${asOf?'　/　仓库指标截至 '+date(asOf):''}`}
  action={<button className="button primary" onClick={exportData} disabled={result.loading||!result.data}><Download size={16}/>导出分析数据</button>}/>
 <div className="kpi-grid">
  <div className="kpi-card"><SignalWave/><span>模型与数据集</span><Layers size={18}/><strong>{totalHf.toLocaleString()}</strong><small>{number(snapshot.counts.model)} 模型 · {number(snapshot.counts.dataset)} 数据集</small></div>
  <div className="kpi-card"><span>关联代码仓库</span><SquareCode size={18}/><strong>{snapshot.counts.repository.toLocaleString()}</strong><small>{corr?`${corr.count} 个仓库含公开 Stars`:'来自 README 链接规范化'}</small></div>
  <div className="kpi-card"><span>已核验关系</span><GitFork size={18}/><strong>{snapshot.counts.reviewed.toLocaleString()}</strong><small>覆盖 {result.data?.tasks.length??'–'} 类任务场景</small></div>
  <div className="kpi-card"><span>活跃或稳健维护</span><strong>{result.data?healthyPct+'%':'–'}</strong>
   <small>活跃 {maint.active??0} · 稳健 {maint.moderate??0} <em>· 已归档 {maint.archived??0}</em></small>
   <i className="health-ring" aria-hidden="true" style={{background:`conic-gradient(var(--amber) ${healthyPct}%,var(--line) 0)`}}/>
  </div>
 </div>
 <div className="analysis-controls">
  <span className="controls-label">统计口径</span>
  <label className="candidate-toggle check-row"><input type="checkbox" checked={includeRef} onChange={e=>toggleParam('include_reference',e.target.checked)}/><span>包含一般参考</span></label>
  <label className="candidate-toggle check-row"><input type="checkbox" checked={dedupOrg} onChange={e=>toggleParam('dedup_by_org',e.target.checked)}/><span>按发布组织去重</span></label>
 </div>
 {result.loading&&!result.data?<Loading/>:result.error?<ErrorState message={result.error} retry={result.retry}/>:result.data&&chartOptions&&<>
 <div className="analysis-grid analysis-top">
  <section className="surface chart-panel scatter-panel">
   <div className="section-head"><h2>Stars 与资源支撑</h2>
    <label className="candidate-toggle scale-toggle"><input type="checkbox" checked={logScale} onChange={e=>toggleParam('log',e.target.checked,'1')}/>对数坐标</label>
   </div>
   <div className="scatter-legend">
    {quadrants.map(q=><button key={q} title={`在下方表格查看${quadrantLabels[q]}`} onClick={()=>filterQuadrant(q)}>
     <i style={{background:palette.quadrants[q]}}/>{quadrantLabels[q]} <b>{corr?.quadrant_counts?.[q]??0}</b>
    </button>)}
   </div>
   <Chart option={chartOptions.scatter} label="GitHub Stars 与样本内有效关联资源数量散点图" onClick={id=>navigate(`/entities/${id}`)}/>
   {logScale&&corr&&corr.count>chartOptions.shown&&<p className="scale-note">对数坐标未显示 {corr.count-chartOptions.shown} 个 Stars 为 0 的仓库，统计仍包含全部样本。</p>}
   {corr&&<button className="correlation-jump" onClick={()=>document.getElementById('correlation')?.scrollIntoView()}>
    <ChartNoAxesCombined size={17}/>查看相关性检验 <strong>Spearman ρ = {corr.spearman_rho?.toFixed(3)??'–'}</strong><ArrowDown size={14}/>
   </button>}
  </section>
  <section className="surface chart-panel rank-panel">
   <div className="section-head"><h2>仓库支撑排名</h2><span className="subtle-tag">TOP 10</span></div>
   <p className="chart-subtitle">{dedupOrg?'按关联资源的发布组织去重':'按已核验的关联资源数排序'}{includeRef?'（含一般参考）':''}</p>
   <ol className="support-list">
    {chartOptions.top.map((r,i)=><li key={r.id}>
     <Link to={`/entities/${r.id}`} title={r.external_id}>
      <span>{String(i+1).padStart(2,'0')}</span><b>{r.name}</b>
      <div className="support-track"><i style={{width:`${supportOf(r)/supportOf(chartOptions.top[0])*100}%`,opacity:1-i*.048}}/></div>
      <strong>{supportOf(r)}</strong>
     </Link>
    </li>)}
   </ol>
   {!chartOptions.top.length&&<p className="no-hits">当前口径下暂无关联</p>}
  </section>
 </div>
 {corr&&<section id="correlation" className="surface correlation-card">
  <div className="correlation-head"><div><div className="eyebrow">STARS CONSISTENCY</div><h2>Stars 与生态支撑一致性检验</h2></div><p>{corr.summary}</p></div>
  <div className="metric-row">
   <div className="metric-box"><span>Spearman 秩相关 ρ</span><strong>{corr.spearman_rho!==null?corr.spearman_rho.toFixed(3):'–'}</strong><small>{corr.spearman_p!==null?`${corr.spearman_p<.001?'p < 0.001':'p = '+corr.spearman_p.toFixed(3)} · n = ${corr.count}`:'样本不足'}</small></div>
   <div className="metric-box"><span>Log10(Stars) Pearson r</span><strong>{corr.log_pearson_r!==null?corr.log_pearson_r.toFixed(3):'–'}</strong><small>中位 Stars {number(corr.median_stars)} · 支撑阈值 {corr.support_threshold??corr.median_support} · 实际中位数 {corr.median_support}</small></div>
   <div className="quadrant-pills">
    {quadrants.map(q=><button className={`quadrant-badge ${q}`} key={q} title="筛选下方项目" onClick={()=>filterQuadrant(q)}>{quadrantLabels[q]} <b>{corr.quadrant_counts?.[q]??0}</b><ArrowUpRight size={12}/></button>)}
   </div>
  </div>
 </section>}
 <div className="analysis-grid lower"><section className="surface chart-panel"><div className="section-head"><div><div className="eyebrow">RESOURCE COVERAGE</div><h2>任务类型覆盖</h2></div><Layers size={18}/></div><Chart option={chartOptions.tasks} label="样本中不同任务类型的资源数量"/></section><section className="surface organizations-panel"><div className="section-head"><div><div className="eyebrow">PUBLISHER LANDSCAPE</div><h2>资源发布者</h2></div><span className="subtle-tag">命名空间 TOP 7</span></div><div className="org-list">{result.data.organizations.slice(0,7).map((o,i)=><div className="org-row" key={o.name}><span className="org-rank">{String(i+1).padStart(2,'0')}</span><strong>{o.name}</strong><div className="org-track"><i style={{width:`${o.value/(result.data!.organizations[0]?.value||1)*100}%`}}/></div><span>{o.value} <small>资源</small></span></div>)}</div><p className="muted small">发布命名空间用于描述资源归属，不直接等同于企业或机构。</p></section></div>
 <section className="surface analysis-table" id="repo-observations"><div className="section-head"><div><div className="eyebrow">REPOSITORY OBSERVATIONS</div><h2>关键项目与维护信息</h2></div><div className="analysis-table-tools"><div className="inline-search compact"><Search size={14}/><input aria-label="筛选代码仓库" placeholder="搜索仓库名称…" value={tableQuery} onChange={e=>setTableQuery(e.target.value)}/></div><select aria-label="按四象限筛选" value={tableQuad} onChange={e=>setTableQuad(e.target.value)}><option value="">全部象限</option>{quadrants.map(q=><option key={q} value={q}>{quadrantLabels[q]}</option>)}</select>{filteredRepos.length>20&&<button className="button quiet" onClick={()=>setShowAllRepos(v=>!v)}>{showAllRepos?'仅看前 20 条':`显示全部 ${filteredRepos.length} 条`}</button>}</div></div><div className="table-scroll"><table><thead><tr><th>代码仓库</th><th>关联模型</th><th>关联数据集</th><th>覆盖组织</th><th>服务任务</th><th>Stars</th><th>定位象限</th><th>最近提交</th><th>维护状态</th></tr></thead><tbody>{visibleRepos.map(r=><tr key={r.id}><td><Link className="analysis-repo" to={`/entities/${r.id}`}><Code2 size={16}/>{r.external_id}<ArrowUpRight size={13}/></Link> {r.support_count>0&&<Link className="impact-entry" to={`/research?tab=impact&a=${r.id}`}>影响分析</Link>}</td><td>{r.model_count}</td><td>{r.dataset_count}</td><td>{r.org_count??0}</td><td><div className="task-chips-inline">{r.tasks?.length?r.tasks.slice(0,2).map(t=><span className="task-chip" key={t.name}>{taskName(t.name)} ({t.value})</span>):<span className="muted small">–</span>}</div></td><td>{number(r.metadata.stars)}</td><td><span className={`quadrant-badge ${r.quadrant||'unknown'}`}>{quadrantLabels[r.quadrant||'unknown']}</span></td><td>{date(r.metadata.last_commit_at)}</td><td><span className={`repo-state ${r.maintenance_status||'unknown'}`}>{maintenanceLabels[r.maintenance_status||'unknown']}{typeof r.metadata.commits_90d==='number'?` · 90天${r.metadata.commits_90d_lower_bound?'≥':''}${r.metadata.commits_90d}提交`:''}</span></td></tr>)}</tbody></table></div>{!visibleRepos.length&&<div className="no-hits">没有匹配的仓库 <button onClick={()=>{setTableQuad('');setTableQuery('')}}>清除筛选</button></div>}</section><p className="below-note"><Info size={14}/>{result.data.support_definition} 样本内关联与 Stars 的差异不等同于影响力高低或因果关系。</p></>}
 </div>;
}
