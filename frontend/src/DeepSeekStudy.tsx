import {useState} from 'react';
import {ExternalLink} from 'lucide-react';
import {roleLabels} from './types';

type Arm = {
 title:string; correct:number; n:number; accuracy:number; macro_f1:number;
 fixed?:number; broken?:number; cluster_ci?:number[];
 per_class:Record<string,{f1:number; support:number}>;
};
type Usage={requests:number; valid:number; usage:{total_tokens:number}; estimate:{low:number;high:number}};
export type Study={
 primary:string; n:number; resources:number; publishers:number; reviewed:number; outstanding:number;
 required:number; changed:number; arms:Record<string,Arm>; human_subset:Record<string,Arm>;
 usage:Record<string,Usage>;
 ai_changed?:number; ai_flagged?:number;
 sensitivity?:Record<string,{min_lead:number;max_lead:number}>;
};

export function DeepSeekStudy({study:s,ai}:{study:Study;ai?:Study|null}){
 const [view,setView]=useState('all');
 const [current,setCurrent]=useState(s.primary);
 const [source,setSource]=useState(s.reviewed>0&&s.reviewed<s.n?'human':ai&&!s.reviewed?'ai':'all');
 const checked=source==='human', second=source==='ai'&&ai;
 const arms=second?second.arms:checked?s.human_subset:s.arms;
 const base=arms.rule, first=arms[s.primary], delta=first.correct-base.correct;
 const chosen=arms[current]||first;
 const rows=Object.entries(arms).filter(([k])=>view==='all'||k==='rule'||k===s.primary||
   (view==='models'?k in s.usage:!(k in s.usage)));
 const usage=Object.values(s.usage);
 const list = [['rule','纯规则'],['F10','Flash · 短摘录'],[s.primary,'Flash · 扩展上下文（主组）'],['P11','Pro · 扩展上下文']];
 const pp = (n:number)=> (n>0?'+':'')+(100*n).toFixed(2);
 const scope=second?'AI 辅助复核 · 探索性结果':checked||s.reviewed===s.n?'人工复核样本':s.reviewed?'全部样本 · 含未复核初标':'冻结初标 · 待复核';
 return <>
   <section className="surface">
     <div className="lab-title"><h2>DeepSeek 消融实验</h2>
       {(ai||s.reviewed>0&&s.reviewed<s.n)&&<label>评分依据
         <select aria-label="评分依据" value={source} onChange={e=>setSource(e.target.value)}>
           {ai&&<option value="ai">AI 辅助复核 · {ai.n} 条</option>}
           {s.reviewed>0&&s.reviewed<s.n&&<option value="human">仅人工复核 · {s.reviewed} 条</option>}
           <option value="all">{!s.reviewed?'冻结初标':s.reviewed<s.n?'人工与初标混合':'全部人工复核'} · {s.n} 条</option>
         </select>
       </label>}
       <a href="/api/review140" className="button" target="_blank" rel="noreferrer">复核独立样本 <ExternalLink size={14}/></a>
     </div>
     <div className="lab-intro">
       <div>
         <div className="lab-kicker">{scope} · {base.n} 条</div>
         <h2>Flash 与规则的准确率差为 {pp(delta/base.n)} 个百分点</h2>
         <p>主组使用增强提示和扩展上下文。与规则相比，Flash 纠正 {first.fixed} 条，也将 {first.broken} 条原本正确的判断改错。</p>
         {first.cluster_ci&&<p>按资源卡重抽样，差值的 95% 区间为 {pp(first.cluster_ci[0])} 至 {pp(first.cluster_ci[1])} 个百分点。</p>}
       </div>
       <div className="lab-bars">{list.map(([k,name])=><div key={k}>
         <div><span>{name}</span><strong>{(arms[k].accuracy*100).toFixed(2)}%</strong><small>{arms[k].correct} / {base.n}</small></div>
         <div className="bar-track"><div style={{width:arms[k].accuracy*100+'%'}}/></div>
       </div>)}</div>
     </div>
     {second&&<div className="lab-note study-review"><div>
       <strong>两轮标注均由 AI 完成，结果衡量与标签的一致性。</strong>
       {second.sensitivity&&<p>固定其余标签，只调整分歧或存疑的 {second.ai_flagged} 条，Flash 主组最少仍比规则多答对 {second.sensitivity[s.primary].min_lead} 条。</p>}
       </div>
       <a href="/api/review140?filter=changed" target="_blank" rel="noreferrer">查看 {second.ai_changed} 条分歧 ↗</a>
       <a href="/api/review140?filter=flagged" target="_blank" rel="noreferrer">分歧或存疑 {second.ai_flagged} 条 ↗</a>
     </div>}
     <p className="lab-note">共 {s.n} 条关联，覆盖 {s.resources} 个资源和 {s.publishers} 个发布者。已导入人工判定 {s.reviewed} 条，优先队列已确认 {s.required-s.outstanding} / {s.required} 条。{!second&&s.reviewed>0&&`其中 ${s.changed} 条人工判定与初标不同。`}{s.reviewed<s.n&&source==='all'&&'未复核的 '+(s.n-s.reviewed)+' 条保留初标。'}</p>
     <div className="lab-title">
       <h2>消融与融合对照 · {base.n} 条</h2>
       <select aria-label="消融分组" value={view} onChange={e=>{setView(e.target.value);setCurrent(s.primary)}}>
         <option value="all">全部方案</option><option value="models">提示与上下文</option><option value="fusion">规则融合</option>
       </select>
     </div>
     {checked&&<p className="lab-note">复核队列优先覆盖疑难项，不能用其成绩代表整个样本。</p>}
     <div className="table-scroll"><table><thead><tr>
       {['点击查看分类指标','正确数','准确率','宏平均 F1','相对规则纠正','改错'].map(t=><th key={t}>{t}</th>)}
     </tr></thead><tbody>
       {rows.map(([k,a])=><tr key={k} className={current===k?'lab-selected':''}>
         <td><button aria-pressed={current===k} onClick={()=>setCurrent(k)}>{a.title}</button></td>
         <td>{a.correct} / {a.n}</td><td>{(a.accuracy*100).toFixed(2)}%</td>
         <td>{a.macro_f1.toFixed(4)}</td><td>{a.fixed??'—'}</td><td>{a.broken??'—'}</td>
       </tr>)}
     </tbody></table></div>
     <div className="lab-title"><h2>{chosen.title} · 各类别 F1</h2><small>括号为当前样本数</small></div>
     <div className="table-scroll"><table><thead><tr>
       {Object.entries(chosen.per_class).map(([k,v])=><th key={k}>{k==='none'?'无关':roleLabels[k as keyof typeof roleLabels]||k} ({v.support})</th>)}
     </tr></thead><tbody><tr>{Object.entries(chosen.per_class).map(([k,v])=><td key={k}>{v.support?v.f1.toFixed(4):'—'}</td>)}</tr></tbody></table></div>
     <p className="lab-note">主比较为增强提示、扩展上下文的 Flash 对纯规则。低分替换在规则评分低于 0.75 时采用 Flash。证据融合要求低于 0.60 且有直接证据。双模型融合要求低于 0.75，Flash 与 Pro 均有直接证据且结论一致。</p>
   </section>
   <section className="surface">
     <div className="lab-title"><h2>本轮模型用量</h2><small>五组共 {usage.reduce((n,u)=>n+u.requests,0)} 次请求 · 融合与复核均离线重算</small></div>
     <div className="table-scroll"><table><thead><tr><th>组别</th><th>有效 / 请求</th><th>总 Token</th><th>费用估算（元）</th></tr></thead>
     <tbody>{Object.entries(s.usage).map(([k,u])=><tr key={k}><td>{s.arms[k].title}</td><td>{u.valid} / {u.requests}</td>
       <td>{u.usage.total_tokens.toLocaleString()}</td><td>{u.estimate.low.toFixed(3)} – {u.estimate.high.toFixed(3)}</td></tr>)}</tbody></table></div>
     <p className="lab-note">费用按所记录的输入、缓存命中和输出量估算，区间对应空闲和高峰时段。实际费用以平台账单为准。</p>
   </section>
 </>
}
