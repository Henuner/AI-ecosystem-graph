import {createContext} from 'react';
import type {ReactNode} from 'react';
import {Box,Database,Code2,Layers,RefreshCw,ShieldCheck,Clock3,Info} from 'lucide-react';
import {kindLabels} from './types';
import type {Entity,Kind,SnapshotData} from './types';

export const SnapshotContext=createContext<SnapshotData|null>(null);
export function KindIcon({kind,size=16}:{kind:Kind;size?:number}){
 const Icon={model:Box,dataset:Database,repository:Code2}[kind];
 return <Icon size={size}/>;
}
export function KindBadge({kind}:{kind:Kind}){return <span className={`kind-badge ${kind}`}><KindIcon kind={kind}/>{kindLabels[kind]}</span>;}
export function ReviewBadge({status,method}:{status:string;method?:string}){return <span className={`review ${status}`}>{status==='reviewed'?<ShieldCheck size={13}/>:<Clock3 size={13}/>} {status==='reviewed'?(method==='manual'?'人工确认':method==='rule'?'自动通过':'已通过'):'待复核'}</span>;}
export function Empty({text='当前筛选条件下没有结果',hint='试试调整搜索词或筛选条件。'}:{text?:string;hint?:string}){return <div className="empty"><Layers size={28}/><strong>{text}</strong><span>{hint}</span></div>;}
export function Loading(){return <div className="loading"><span className="spinner"/>正在读取本地快照</div>;}
export function ErrorState({message,retry}:{message:string;retry:()=>void}){return <div className="error-state"><Info size={24}/><strong>暂时无法读取数据</strong><p>{message}</p><button className="button" onClick={retry}><RefreshCw size={15}/>重新加载</button></div>;}
export function SignalWave(){
 return <svg className="signal-wave" viewBox="0 0 340 150" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
  {Array.from({length:22},(_,i)=><path key={i} d={`M-10 ${94+i*2} C72 ${154+i*3} 123 ${-92+i*8} 212 ${27+i*4} S318 ${115+i*2} 365 ${32+i*3}`}/>)}
 </svg>;
}

export function PageHeading({title,subtitle,action}:{eyebrow?:string;title:string;subtitle:string;action?:ReactNode}){return <div className="page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>;}
export function Legend({nodes}:{nodes?:Entity[]}){return <div className="legend">{(['model','dataset','repository'] as Kind[]).map(k=><span key={k}><i className={`legend-shape ${k}`}/>{kindLabels[k]}{nodes&&<b>{nodes.filter(n=>n.kind===k).length}</b>}</span>)}<span><i className="legend-line dashed"/>一般参考</span></div>;}

const taskLabels:Record<string,string>={
 'text-generation':'文本生成',
 'text-classification':'文本分类',
 'feature-extraction':'向量表示',
 'sentence-similarity':'语义相似度',
 'question-answering':'问答',
 'text-retrieval':'文本检索',
 'text-ranking':'文本重排',
 'zero-shot-classification':'零样本分类',
 'summarization':'文本摘要',
 'translation':'机器翻译',
 'token-classification':'词元标注',
 'multiple-choice':'多项选择',
 'table-question-answering':'表格问答',
 'image-classification':'图像分类',
 'object-detection':'目标检测',
 'text-to-image':'文生图',
 'image-to-image':'图生图',
 'image-to-text':'图像描述',
 'image-to-video':'图生视频',
 'video-classification':'视频分类',
 'document-question-answering':'文档问答',
 'audio-text-to-text':'音频文本理解',
 'visual-document-retrieval':'视觉文档检索',
 'any-to-any':'多模态转换',
 'image-segmentation':'图像分割',
 'image-feature-extraction':'图像特征提取',
 'mask-generation':'掩码生成',
 'automatic-speech-recognition':'语音识别',
 'text-to-speech':'语音合成',
 'audio-classification':'音频分类',
 'audio-to-audio':'音频转换',
 'image-text-to-text':'图文理解',
 'visual-question-answering':'视觉问答',
 'text-to-video':'文生视频',
 'text-to-3d':'文生 3D',
 'tabular-classification':'表格分类',
 'time-series-forecasting':'时序预测',
 'reinforcement-learning':'强化学习',
 'code':'代码',
};

const taskGroups:{label:string;keys:string[]}[]=[
 {label:'文本与语言',keys:['text-generation','text-classification','question-answering','feature-extraction','sentence-similarity','text-ranking','text-retrieval','zero-shot-classification','summarization','translation','token-classification','multiple-choice','table-question-answering']},
 {label:'视觉与图像',keys:['image-classification','object-detection','text-to-image','image-to-image','image-to-text','image-segmentation','image-feature-extraction','mask-generation','image-to-video','video-classification']},
 {label:'语音与音频',keys:['automatic-speech-recognition','text-to-speech','audio-classification','audio-to-audio','audio-text-to-text']},
 {label:'多模态与其它',keys:['image-text-to-text','visual-question-answering','document-question-answering','visual-document-retrieval','any-to-any','text-to-video','text-to-3d','tabular-classification','time-series-forecasting','reinforcement-learning','code']},
];

export const taskName=(value:string)=>taskLabels[value]||value||'未标注';

export function groupTasks(tasks:string[]){
 const available=new Set(tasks);
 const placed=new Set<string>();
 const groups=taskGroups
  .map(g=>{
   const items=g.keys.filter(k=>available.has(k));
   items.forEach(k=>placed.add(k));
   return {label:g.label,items};
  })
  .filter(g=>g.items.length>0);
 const extras=tasks.filter(t=>t&&!placed.has(t));
 if(extras.length)groups.push({label:'其它任务',items:extras});
 return groups;
}
