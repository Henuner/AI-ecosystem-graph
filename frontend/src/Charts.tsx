import {useEffect,useRef} from 'react';
import * as echarts from 'echarts/core';
import {BarChart,ScatterChart} from 'echarts/charts';
import {GridComponent,TooltipComponent} from 'echarts/components';
import {CanvasRenderer} from 'echarts/renderers';
import type {EChartsCoreOption} from 'echarts/core';
echarts.use([BarChart,ScatterChart,GridComponent,TooltipComponent,CanvasRenderer]);
export default function Chart({option,onClick,label}:{option:EChartsCoreOption;onClick?:(id:string)=>void;label:string}){
 const host=useRef<HTMLDivElement>(null);const action=useRef(onClick);action.current=onClick;
 const chart=useRef<echarts.ECharts|null>(null);
 useEffect(()=>{
  if(!host.current)return;
  const c=echarts.init(host.current,undefined,{renderer:'canvas'});
  chart.current=c;
  c.on('click',(params:unknown)=>{const p=params as {data?:{id?:string}};if(p.data?.id)action.current?.(p.data.id);});const observer=new ResizeObserver(()=>c.resize());observer.observe(host.current);return()=>{observer.disconnect();c.dispose();};},[]);
 useEffect(()=>{
  chart.current?.setOption({animation:!matchMedia('(prefers-reduced-motion: reduce)').matches,
    animationDuration:320,animationDurationUpdate:200,...option},{notMerge:true});
 },[option]);
 return <div className="chart" ref={host} role="img" aria-label={label}/>;
}
