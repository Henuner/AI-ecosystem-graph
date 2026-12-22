import Impact from './Impact';
import {useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowUpRight,Download,FlaskConical,ExternalLink,Search} from 'lucide-react';
import {useApi} from './api';
import {ErrorState,Loading} from './ui';
import {maintenanceLabels,date,roleLabels} from './types';
import type {MaintenanceStatus} from './types';
import {saveData} from './PathTools';
import {DeepSeekStudy, type Study} from './DeepSeekStudy';

type Hub={id:string;name:string;support:number;organizations:number;concentration:number;tasks:number;neighbors:number;last_commit:string|null;status:MaintenanceStatus;watch:boolean};
type Tool={repo:string;counts:number[];ranks:(number|null)[]};
const cueNames={library:'模型卡声明',example:'代码示例',optional:'可选部署',requirement:'依赖清单',version:'配置版本'};
type Hint={id:string;model:string;repo:string;kind:keyof typeof cueNames;line:number;excerpt:string;source:string;file:string;in_panel:boolean};
type Score={accuracy:number;macro_f1:number;per_class:Record<string,{precision:number;recall:number;f1:number;support:number}>};
type Arm='rule'|'hybrid'|'model';
type Usage={requests:number;tokens:{total_tokens?:number};request_seconds:number};
type Report={
 snapshot_id:string;
 quality:{approved:number;pending:number;evidence:number;isolated_datasets:number;usage:{train:number;eval:number;unspecified:number};by_method:{manual:number;rule:number}};
 experiment:{panel_size:number;counts:number[];tools:Tool[];files:Record<string,number>;hints:Hint[]};
 network:Hub[];
 ablation?:Study|null;
 ai_review?:Study|null;
 comparison:null|{rule:Score;hybrid:Score|null;model:Score|null;calls:number;success:number;fallback:number;name:string|null;n:number;arms?:Record<Arm,Usage>;correct?:Partial<Record<Arm,number>>;routed:number;source?:string;threshold:number;prompt_version:string;tokens:{total_tokens?:number}};
};

export default function Research(){
 const {loading,error,data,retry}=useApi<Report>('/api/research');
 const [params,setParams]=useSearchParams();
 const pages=['discovery','network','ablation','impact'];
 const section=Math.max(0,pages.indexOf(params.get('tab')||'discovery'));
 const impact=section===3;
 if(error&&!impact)return <ErrorState message={error} retry={retry}/>;
 if(!impact&&(loading||!data))return <Loading/>;
 return <div className="page lab-page">
   <div className="lab-head"><div><div className="eyebrow">RESEARCH LAB</div><h1>{impact?'基础设施影响分析':'研究实验'}</h1>
   <p>{impact?'假设所选仓库不可用，查看哪些模型和数据集还关联其他同用途的工具。分析只读取本地快照，不会修改仓库或图谱。':'从同一批公开资料出发，比较识别方法，检查关键仓库的支撑范围与维护情况。'}</p></div>
   {!impact&&data&&<button className="button" onClick={()=>saveData('research-'+data.snapshot_id,data)}><Download size={15}/>导出研究报告</button>}</div>
   <div className="lab-tabs">{['隐式关联','生态与维护','审核与模型评测','影响分析'].map((title,i)=><button key={title} aria-pressed={section===i} onClick={()=>setParams({tab:pages[i]})}>{title}</button>)}</div>
   {impact?<Impact/>:data&&(section===0?<Discovery experiment={data.experiment}/>:section===1?<Network rows={data.network}/>:<Review quality={data.quality} comparison={data.comparison} study={data.ablation} ai={data.ai_review}/>)}
   {!impact&&data&&<p className="lab-note">快照 {data.snapshot_id} · 统计仅描述本地样本，候选线索不会改变正式图谱和仓库支撑排名。</p>}
 </div>
}

function Discovery({experiment:e}:{experiment:Report['experiment']}){
 const [term,setTerm]=useState('');
 const [filter,setFilter]=useState('');
 const [limit,setLimit]=useState(6);
 const hints=e.hints.filter(h=>(!filter||h.repo===filter)&&(h.model+' '+h.repo).toLowerCase().includes(term.toLowerCase()));
 const stages=['仅显式链接','加入模型卡与代码示例','再加入静态配置'];
 const max=Math.max(...e.counts,1);
 return <>
  <section className="surface lab-intro">
   <div><div className="lab-kicker"><FlaskConical size={16}/>配对实验</div><h2>只查链接，会漏掉哪些工具？</h2>
    <p>固定 {e.panel_size} 个模型与 {e.tools.length} 个工具映射，按模型和仓库去重。数字表示可找到线索的组合数，实际用途还需核对。</p>
    <p>取得 {e.files['config.json']||0} 份同版本配置和 {e.files['requirements.txt']||0} 份依赖清单。缺失文件不代表没有关联。</p></div>
   <div className="lab-bars">{e.counts.map((n,i)=><div key={i}>
    <div><span>{stages[i]}</span><strong>{n}</strong>{i>0&&<small>+{n-e.counts[i-1]}</small>}</div>
    <div className="bar-track"><div style={{width:n/max*100+'%'}}/></div>
   </div>)}</div>
  </section>
  <div className="lab-grid">
   <section className="surface"><div className="lab-title"><h2>工具覆盖对比</h2><button onClick={()=>{setFilter('');setLimit(6)}}>全部工具</button></div>
    <div className="table-scroll"><table><thead><tr><th>点击筛选证据</th><th>链接</th><th>＋卡片</th><th>＋配置</th></tr></thead>
    <tbody>{e.tools.map(t=><tr key={t.repo} className={filter===t.repo?'lab-selected':''}><td><button title={t.repo} onClick={()=>{setFilter(filter===t.repo?'':t.repo);setTerm('');setLimit(6)}}>{t.repo.split('/')[1]}</button></td>{t.counts.map((n,i)=><td key={i}>{n}</td>)}</tr>)}</tbody></table></div>
   </section>
   <section className="surface"><div className="lab-title"><h2>原文线索 <small>{hints.length}</small></h2><label><Search size={15}/><input aria-label="筛选研究线索" placeholder="搜索模型或工具" value={term} onChange={ev=>{setTerm(ev.target.value);setLimit(6)}}/></label></div>
    {hints.slice(0,limit).map((h,i)=><div className="lab-proof" key={i}><div><Link to={'/entities/'+h.id}>{h.model}</Link><span>{cueNames[h.kind]}</span>{!h.in_panel&&<small>样本外示例</small>}</div>
     <code>{h.excerpt}</code><div><small>{h.repo}</small><a href={h.source} target="_blank" rel="noreferrer">{h.file} · 第 {h.line} 行 <ExternalLink size={12}/></a></div></div>)}
    {!hints.length&&<p className="lab-note">当前筛选范围内没有新增线索。</p>}
    {hints.length>limit&&<button className="button lab-more" onClick={()=>setLimit(n=>n+8)}>继续查看</button>}
   </section>
  </div>
 </>
}

function Network({rows}:{rows:Hub[]}){
 const [watch,setWatch]=useState(true);
 const [sort,setSort]=useState<'support'|'organizations'|'neighbors'>('support');
 const items=rows.filter(r=>!watch||r.watch).sort((a,b)=>b[sort]-a[sort]||b.support-a.support);
 return <section className="surface">
  <div className="lab-title"><h2>共同支撑网络 <small>{items.length} 个仓库</small></h2>
    <label><input type="checkbox" checked={watch} onChange={e=>setWatch(e.target.checked)}/>仅看维护信号</label>
    <select aria-label="网络排序" value={sort} onChange={e=>setSort(e.target.value as typeof sort)}><option value="support">支撑规模</option><option value="organizations">发布者覆盖</option><option value="neighbors">共同支撑仓库数</option></select></div>
  <p className="lab-note">维护信号指支撑至少 2 个资源且归档或超过一年未提交。共同支撑表示至少共享一个下游资源。单一发布者占比高时，资源数可能来自同一系列模型。维护信号仅供复核。</p>
  <div className="table-scroll"><table><thead><tr>{['仓库','资源','发布者','最大发布者占比','任务','共同支撑仓库','最近提交','维护状态'].map(s=><th key={s}>{s}</th>)}</tr></thead>
  <tbody>{items.map(r=><tr key={r.id}><td><Link to={'/entities/'+r.id}>{r.name} <ArrowUpRight size={13}/></Link> {r.support>0&&<Link className="impact-entry" to={`/research?tab=impact&a=${r.id}`}>影响分析</Link>}</td><td>{r.support}</td><td>{r.organizations}</td><td>{Math.round(100*r.concentration)}%</td><td>{r.tasks}</td><td>{r.neighbors}</td><td>{date(r.last_commit)}</td><td><span className={'repo-state '+r.status}>{maintenanceLabels[r.status]}</span></td></tr>)}</tbody></table></div>
 </section>
}

function Review({quality:q,comparison:c,study,ai}:{quality:Report['quality'];comparison:Report['comparison'];study:Report['ablation'];ai:Report['ai_review']}){
 return <>
  <section className="surface lab-stats">{[['图谱自动通过',q.by_method.rule],['图谱人工确认',q.by_method.manual],['图谱待复核',q.pending],['原文证据（含候选）',q.evidence]].map(([title,n])=><div key={title}><span>{title}</span><strong>{n}</strong></div>)}</section>
  {study&&<DeepSeekStudy study={study} ai={ai}/>}
  <section className="surface"><div className="lab-title"><h2>{study?'首轮实验 · 短摘录':'分类方法对照'}</h2><small>{c?.name||'未运行真实模型'}</small></div>
   <p className="lab-note">{c?<>{c.source==='gold_200.csv'?'历史黄金集回归':'已标注样本'} · {c.n} 条仓库关联 · 规则评分低于 {c.threshold} 的样本共 {c.routed} 条 · 回退规则 {c.fallback} 条</>:'尚无对照结果。请在本地完成标注并运行评测。'}</p>
   <div className="table-scroll"><table><thead><tr><th>实验组</th><th>正确数</th><th>准确率</th><th>宏平均 F1</th><th>模型请求</th><th>总 Token</th></tr></thead><tbody>
    {(['rule','hybrid','model'] as const).map((key,i)=>{
     const score=c?.[key],cost=c?.arms?.[key],correct=c?.correct?.[key];
     return <tr key={key}><td>{['纯规则','疑难样本调用模型','全样本调用模型'][i]}</td>
      <td>{typeof correct==='number'?correct+' / '+c?.n:'—'}</td>
      <td>{score?(score.accuracy*100).toFixed(2)+'%':'未运行'}</td>
      <td>{score?score.macro_f1.toFixed(4):'—'}</td>
      <td>{score&&cost?cost.requests:'—'}</td>
      <td>{score&&cost?(cost.tokens.total_tokens?.toLocaleString()??(key==='rule'?'0':'—')):'—'}</td></tr>
    })}
   </tbody></table></div>
   {c?.model&&<><p className="lab-note">本次报告覆盖 {c.success} 条有效模型预测。同一输入只请求一次，混合组复用全模型组的结果。两组用量不可相加。提示版本 {c.prompt_version}。</p>
   <div className="lab-title"><h2>各类别 F1</h2><small>按相同样本逐类比较</small></div>
   <div className="table-scroll"><table><thead><tr><th>类别</th><th>样本数</th><th>规则</th><th>混合</th><th>全模型</th></tr></thead>
    <tbody>{Object.entries(c.rule.per_class).map(([key,s])=><tr key={key}>
     <td>{key==='none'?'无关':roleLabels[key as keyof typeof roleLabels]||key}</td><td>{s.support}</td>
     {(['rule','hybrid','model'] as const).map(arm=><td key={arm}>{c[arm]?.per_class[key]?.f1.toFixed(4)??'—'}</td>)}</tr>)}</tbody></table></div></>}
   {c?.source==='gold_200.csv'&&<p className="lab-note">旧黄金集曾用于规则调整，仅作回归比较。另 4 条数据集关系不参与仓库五分类，本节不与独立样本合并计分。</p>}
   <p className="lab-note">数据集用途单列。训练或微调 {q.usage.train} 条，评测 {q.usage.eval} 条，未区分用途 {q.usage.unspecified} 条。另有 {q.isolated_datasets} 个数据集没有已通过的公开关联。</p>
  </section>
 </>
}

