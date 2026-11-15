import {forwardRef,useEffect,useImperativeHandle,useRef} from 'react';
import cytoscape from 'cytoscape';
import type {Core} from 'cytoscape';
import {kindLabels,roleLabels} from './types';
import type {Entity,GraphData,Relation} from './types';

export interface GraphHandle {fit:()=>void;zoom:(factor:number)=>void}
interface Props {data:GraphData;selectedId?:string;selectedEdgeId?:string;onNode:(entity:Entity)=>void;onEdge:(id:string)=>void;compact?:boolean}
interface LinkGroup {id:string;source:string;target:string;relations:Relation[];label:string;reference:number}

function groupedLinks(relations:Relation[]):LinkGroup[]{
 const groups=new Map<string,Relation[]>();
 relations.forEach(r=>{const key=`${r.source_id}|${r.target_id}`;groups.set(key,[...(groups.get(key)||[]),r]);});
 return [...groups.values()].map(items=>({id:`link-${items[0].id}`,source:items[0].source_id,target:items[0].target_id,relations:items,
  label:items.length>1?items.map(r=>roleLabels[r.role].replace('代码实现','实现').replace('训练工具','训练').replace('评估工具','评估')).join(' / '):roleLabels[items[0].role],
  reference:Number(items.every(r=>r.role==='reference'))}));
}

export const NetworkGraph=forwardRef<GraphHandle,Props>(function NetworkGraph({data,selectedId,selectedEdgeId,onNode,onEdge,compact=false},ref){
 const host=useRef<HTMLDivElement>(null);
 const cy=useRef<Core|null>(null);
 const fit=useRef<()=>void>(()=>undefined);
 const callbacks=useRef({onNode,onEdge});callbacks.current={onNode,onEdge};
 useImperativeHandle(ref,()=>({fit:()=>fit.current(),zoom:(factor)=>{const c=cy.current;if(c)c.zoom({level:Math.max(.18,Math.min(2,c.zoom()*factor)),renderedPosition:{x:c.width()/2,y:c.height()/2}});}}),[]);
 useEffect(()=>{
  if(!host.current)return;
  const lookup=new Map(data.nodes.map(n=>[n.id,n]));
  const links=groupedLinks(data.edges);
  const center=data.nodes.find(n=>n.id===data.center_id);
  const positions=new Map<string,{x:number;y:number}>();
  if(center&&center.kind!=='repository'){
   positions.set(center.id,{x:0,y:0});
   const incoming=data.nodes.filter(n=>n.id!==center.id&&data.edges.some(r=>r.target_id===center.id&&r.source_id===n.id));
   const repositories=data.nodes.filter(n=>n.id!==center.id&&n.kind==='repository'&&!incoming.some(i=>i.id===n.id));
   const datasets=data.nodes.filter(n=>n.id!==center.id&&!repositories.some(r=>r.id===n.id)&&!incoming.some(i=>i.id===n.id));
   repositories.forEach((n,i)=>positions.set(n.id,{x:350,y:(i-(repositories.length-1)/2)*135}));
   incoming.forEach((n,i)=>positions.set(n.id,{x:-315,y:(i-(incoming.length-1)/2)*125}));
   datasets.forEach((n,i)=>positions.set(n.id,{x:(i-(datasets.length-1)/2)*225+40,y:310}));
  }
  const elements=[...data.nodes.map(n=>({data:{id:n.id,label:`${n.name}\n${kindLabels[n.kind]}`,kind:n.kind,width:compact?136:Math.max(148,Math.min(205,n.name.length*7+38)),height:compact?58:76},position:positions.get(n.id)})),
   ...links.map(link=>({data:{id:link.id,source:link.source,target:link.target,label:link.label,reference:link.reference}}))];
  const c=cytoscape({container:host.current,elements,minZoom:.15,maxZoom:2,
   style:[
    {selector:'node',style:{shape:'round-rectangle',width:'data(width)',height:'data(height)','background-color':'#ffffff','border-color':'#d0dbe7','border-width':1.5,label:'data(label)','font-size':compact?12:14,'font-family':'Microsoft YaHei, sans-serif','font-weight':500,color:'#36485d','text-valign':'center','text-halign':'center','text-wrap':'wrap','text-max-width':compact?'120px':'175px','line-height':1.65,'overlay-opacity':0}},
    {selector:'node[kind="model"]',style:{shape:'ellipse','background-color':'#f6f9ff','border-color':'#b8cbe9'}},
    {selector:'node[kind="dataset"]',style:{shape:'cut-rectangle','background-color':'#faf9f2','border-color':'#d9d4bb'}},
    {selector:'node[kind="repository"]',style:{'background-color':'#f4f8f6','border-color':'#c2d7cc'}},
    {selector:'edge',style:{width:1.5,'line-color':'#c2cfdd','target-arrow-color':'#b5c5d7','target-arrow-shape':'triangle','arrow-scale':.8,'curve-style':'bezier','control-point-step-size':30,'overlay-opacity':0}},
    {selector:'edge[reference=1]',style:{'line-style':'dashed','line-color':'#d0d6de','target-arrow-color':'#d0d6de'}},
    {selector:'node.active',style:{'border-color':'#4a74c4','border-width':2.3,'background-color':'#f0f5ff',color:'#24467d'}},
    {selector:'edge.active',style:{'line-color':'#7996bf','target-arrow-color':'#7996bf',width:1.8}},
    {selector:'edge.selected-edge,edge.hovered',style:{label:'data(label)','line-color':'#3f6ac0','target-arrow-color':'#3f6ac0',width:2.5,'font-size':compact?10:12,'font-family':'Microsoft YaHei, sans-serif',color:'#3d62a2','text-background-color':'#f7f9fc','text-background-opacity':1,'text-background-padding':'5px','text-background-shape':'roundrectangle','text-margin-y':-8,'z-index':20}},
    {selector:'.dim',style:{opacity:.55}},
   ],
   layout:(positions.size?{name:'preset',fit:false}:{name:'cose',animate:false,randomize:false,padding:45,nodeRepulsion:()=>24000,idealEdgeLength:()=>160,componentSpacing:90,numIter:1500}) as cytoscape.LayoutOptions});
  cy.current=c;
  const fitAll=()=>{if(!c.nodes().length)return;c.fit(undefined,compact?28:56);if(c.zoom()>(compact?0.85:1.12)){c.zoom(compact?0.85:1.12);c.center();}};
  fit.current=fitAll;
  c.ready(fitAll);
  c.on('tap','node',event=>{const node=lookup.get(event.target.id());if(node)callbacks.current.onNode(node);});
  c.on('tap','edge',event=>{const link=links.find(l=>l.id===event.target.id());if(link)callbacks.current.onEdge(link.relations[0].id);});
  c.on('mouseover','edge',event=>event.target.addClass('hovered'));
  c.on('mouseout','edge',event=>event.target.removeClass('hovered'));
  let frame=0;
  const observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{c.resize();fitAll();});});
  observer.observe(host.current);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);fit.current=()=>undefined;c.destroy();cy.current=null;};
 },[data,compact]);
 useEffect(()=>{
  const c=cy.current;if(!c)return;
  c.elements().removeClass('active dim selected-edge');
  const relation=data.edges.find(r=>r.id===selectedEdgeId);
  if(relation){
   const group=groupedLinks(data.edges).find(g=>g.relations.some(r=>r.id===relation.id));
   const ends=c.nodes().filter(n=>n.id()===relation.source_id||n.id()===relation.target_id);
   c.elements().addClass('dim');ends.removeClass('dim').addClass('active');
   if(group)c.getElementById(group.id).removeClass('dim').addClass('selected-edge');
   const bounds=ends.renderedBoundingBox();
   if(bounds.x1<20||bounds.y1<20||bounds.x2>c.width()-20||bounds.y2>c.height()-20)fit.current();
  }else if(selectedId){
   const node=c.getElementById(selectedId);
   if(node.length){c.elements().addClass('dim');node.closedNeighborhood().removeClass('dim');node.addClass('active');node.connectedEdges().addClass('active');}
  }
 },[selectedId,selectedEdgeId,data]);
 return <div className={`network-canvas ${compact?'compact':''}`} ref={host} role="img" aria-label={`关系图，包含 ${data.nodes.length} 个资源、${groupedLinks(data.edges).length} 组连线和 ${data.edges.length} 条关系记录。全部关联也可通过资源目录和详情列表访问。`}/>;
});
