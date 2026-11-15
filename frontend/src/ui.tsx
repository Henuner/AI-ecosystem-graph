import {createContext} from 'react';
import type {ReactNode} from 'react';
import {Box,Database,Code2,Layers,RefreshCw,ShieldCheck,Clock3,Info} from 'lucide-react';
import {kindLabels} from './types';
import type {Kind,SnapshotData} from './types';

export const SnapshotContext=createContext<SnapshotData|null>(null);
export function KindIcon({kind,size=16}:{kind:Kind;size?:number}){
 const Icon={model:Box,dataset:Database,repository:Code2}[kind];
 return <Icon size={size}/>;
}
export function KindBadge({kind}:{kind:Kind}){return <span className={`kind-badge ${kind}`}><KindIcon kind={kind}/>{kindLabels[kind]}</span>;}
export function ReviewBadge({status}:{status:string}){return <span className={`review ${status}`}>{status==='reviewed'?<ShieldCheck size={13}/>:<Clock3 size={13}/>} {status==='reviewed'?'已核验':'待核验'}</span>;}
export function Empty({text='当前筛选条件下没有结果',hint='试试调整搜索词或筛选条件。'}:{text?:string;hint?:string}){return <div className="empty"><Layers size={28}/><strong>{text}</strong><span>{hint}</span></div>;}
export function Loading(){return <div className="loading"><span className="spinner"/>正在读取本地快照</div>;}
export function ErrorState({message,retry}:{message:string;retry:()=>void}){return <div className="error-state"><Info size={24}/><strong>暂时无法读取数据</strong><p>{message}</p><button className="button" onClick={retry}><RefreshCw size={15}/>重新加载</button></div>;}
export function PageHeading({title,subtitle,action}:{eyebrow?:string;title:string;subtitle:string;action?:ReactNode}){return <div className="page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>;}
export function Legend(){return <div className="legend">{(['model','dataset','repository'] as Kind[]).map(k=><span key={k}><i className={`legend-shape ${k}`}/>{kindLabels[k]}</span>)}<span><i className="legend-line dashed"/>一般参考</span></div>;}
const taskLabels:Record<string,string>={'sentence-similarity':'语义相似度','feature-extraction':'向量表示','text-retrieval':'文本检索','question-answering':'问答','text-generation':'文本生成','automatic-speech-recognition':'语音识别','text-classification':'文本分类','code':'代码'};
export const taskName=(value:string)=>taskLabels[value]||value||'未标注';
