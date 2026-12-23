import {forwardRef,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState} from 'react';
import cytoscape from 'cytoscape';
import type {Core} from 'cytoscape';
import {kindLabels,number,roleName} from './types';
import type {Entity,GraphData,Relation,Role} from './types';
import {readPalette,useTheme} from './theme';
import {taskName} from './ui';
import {branchPositions} from './branchLayout';
import {placeEdgeLabels} from './edgeLabels';
import {overviewGroups,overviewLayout} from './overviewLayout';
import type {Overview} from './overviewLayout';

export interface GraphViewport {zoom:number;pan:{x:number;y:number};width:number;height:number}
export interface GraphHandle {capture:()=>GraphViewport|undefined;restore:(v:GraphViewport)=>void;png:()=>string|undefined;fit:()=>void;zoom:(factor:number)=>void}
interface Props {
 data:GraphData;
 baseData?:GraphData;
 overview?:Overview;
 highlightShared?:boolean;
 selectedId?:string;
 selectedEdgeId?:string;
 expandedIds?:Set<string>;
 expandableIds?:Set<string>;
 onNode:(entity:Entity)=>void;
 onEdge:(id:string)=>void;
 onExpand?:(entity:Entity)=>void;
 onClear?:()=>void;
 compact?:boolean;
 onZoom?:(percentage:number)=>void;
}
interface LinkGroup {id:string;source:string;target:string;relations:Relation[];label:string;primaryRole:Role;reference:number}

// Measure after Cytoscape applies the hover style, before the browser paints.
// The rendered bounds include the node's halo and the label underneath it.
function placeTooltip(c:Core,id:string,tip:HTMLDivElement){
 const node=c.getElementById(id);
 if(!node.length)return;
 const box=node.renderedBoundingBox({includeLabels:true,includeUnderlays:true,includeOverlays:false});
 const anchor=node.renderedPosition();
 const pad=8,gap=12;
 const right=c.width()-pad,bottom=c.height()-pad;
 const fit=()=>{
  const {width,height}=tip.getBoundingClientRect();
  if(width>right-pad||height>bottom-pad)return;
  const left=Math.max(pad,Math.min(anchor.x-width/2,right-width));
  if(box.y1-gap-height>=pad)return {left,top:box.y1-gap-height};
  if(box.y2+gap+height<=bottom)return {left,top:box.y2+gap};
  const top=Math.max(pad,Math.min(anchor.y-height/2,bottom-height));
  if(box.x2+gap+width<=right)return {left:box.x2+gap,top};
  if(box.x1-gap-width>=pad)return {left:box.x1-gap-width,top};
 };
 tip.classList.remove('name-only');
 let position=fit();
 if(!position){
  // Keep the identifier readable on very small, heavily zoomed canvases.
  tip.classList.add('name-only');
  position=fit();
 }
 tip.style.visibility=position?'visible':'hidden';
 if(position){
  tip.style.left=position.left+'px';
  tip.style.top=position.top+'px';
 }
}

const symbol=(drawing:string,stroke:string)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="80" height="80" fill="none" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85">${drawing}</svg>`);
const nodeSymbols=(stroke:string)=>({
 model:symbol('<path d="M12 2 3 7v10l9 5 9-5V7L12 2Zm-9 5 9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',stroke),
 dataset:symbol('<ellipse cx="12" cy="5" rx="8.5" ry="3.2"/><path d="M3.5 5v14c0 4.2 17 4.2 17 0V5M3.5 12c0 4.2 17 4.2 17 0"/>',stroke),
 repository:symbol('<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16"/>',stroke)
});

const rolePriority:Role[]=['implementation','training_tool','evaluation_tool','uses_dataset','reference'];

function unitHash(key:string):number{
 let h=2166136261;
 for(let i=0;i<key.length;i++){
  h^=key.charCodeAt(i);
  h=Math.imul(h,16777619);
 }
 return ((h>>>0)%10000)/10000;
}

function shortLabel(name:string,max=22){
 if(name.length<=max)return name;
 return `${name.slice(0,max-1)}…`;
}

function groupedLinks(relations:Relation[]):LinkGroup[]{
 const groups=new Map<string,Relation[]>();
 relations.forEach(r=>{const key=`${r.source_id}|${r.target_id}`;groups.set(key,[...(groups.get(key)||[]),r]);});
 return [...groups.values()].map(items=>{
  const sorted=[...items].sort((a,b)=>Number(a.review_status==="pending")-Number(b.review_status==="pending")||rolePriority.indexOf(a.role)-rolePriority.indexOf(b.role));
  return {
   id:`link-${sorted[0].id}`,
   source:sorted[0].source_id,
   target:sorted[0].target_id,
   relations:sorted,
   primaryRole:sorted[0].role,
   label:sorted.length>1?sorted.map(r=>roleName(r).replace('代码实现','实现').replace('训练工具','训练').replace('评估工具','评估')).join(' / '):roleName(sorted[0]),
   reference:Number(sorted.every(r=>r.role==='reference'))
  };
 });
}

function graphStyle(compact:boolean,small:boolean,shortView:boolean,global:boolean,hubFont:number):cytoscape.StylesheetJson{
 const p=readPalette();
 const symbols=nodeSymbols(p.onAccent);
 const overviewStyles:cytoscape.StylesheetJson=global?[
  {selector:'node',style:{'border-width':2,'underlay-padding':3,'underlay-opacity':.09,'font-size':14}},
  {selector:'node[kind="repository"]',style:{'background-image':symbols.repository,'border-width':3,
    'underlay-padding':10,'underlay-opacity':.14,'font-weight':700,'font-size':hubFont,
    'text-background-opacity':1,'text-background-padding':'5px','text-margin-y':10,
    'text-border-width':0}},
  {selector:'node[kind="dataset"]',style:{'background-image':symbols.dataset}},
  {selector:'node[shared=1]',style:{'underlay-padding':4,'underlay-opacity':.55,'border-width':3,'z-index':6}},
  {selector:'node[shared=1][kind="model"]',style:{'background-image':symbols.model}},
  {selector:'edge',style:{'curve-style':'straight',width:1.55,opacity:.54,'arrow-scale':.65}},
  {selector:'edge[reference=1]',style:{width:1.55,opacity:.58,'line-dash-pattern':[6,5]}},
  {selector:'edge[shared=1][reference=0]',style:{width:2,opacity:.72}},
  {selector:'edge[shared=1][reference=1]',style:{opacity:.76}},
  {selector:'node.subdued,edge.subdued',style:{opacity:.14}},
  {selector:'node.emphasis',style:{'underlay-padding':5,'underlay-opacity':.6}},
  {selector:'edge.emphasis',style:{width:2.5,opacity:.96}},
 ]:[];

 return [
    {selector:'node',style:{shape:'ellipse',width:'data(size)',height:'data(size)','background-width':'52%','background-height':'52%','background-color':p.model,'border-color':p.surface,'border-width':2.2,'underlay-shape':'ellipse',label:'','font-size':compact?10.5:small?(shortView?16:14):12,'font-family':'Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif','font-weight':600,color:p.ink,'text-valign':'bottom','text-halign':'center','text-margin-y':9,'text-background-color':p.surface,'text-background-opacity':0.94,'text-background-padding':'4px','text-background-shape':'roundrectangle','text-border-color':p.line,'text-border-width':0,'text-border-opacity':0,'overlay-opacity':0,'transition-property':'border-width, underlay-padding, underlay-opacity, opacity','transition-duration':0} as unknown as cytoscape.Css.Node},
    {selector:'node[showNodeLabel=1],node.detail-label',style:{label:'data(label)','text-events':'yes'}},
    {selector:'node[kind="model"]',style:{'background-color':p.model,'background-image':small?symbols.model:'none','underlay-color':p.model,'underlay-padding':5,'underlay-opacity':.12}},
    {selector:'node[kind="dataset"]',style:{'background-color':p.dataset,'background-image':small?symbols.dataset:'none','underlay-color':p.dataset,'underlay-padding':5,'underlay-opacity':.14}},
    {selector:'node[kind="repository"]',style:{'background-color':p.repository,'background-image':small?symbols.repository:'none','underlay-color':p.repository,'underlay-padding':5,'underlay-opacity':0.12,'font-size':compact?11.5:small?(shortView?16:14):13,'font-weight':600,color:p.ink,'text-border-color':p.line,'z-index':8}},
    {selector:'node[isCenter=1]',style:{label:'data(label)','border-width':3.5,'border-color':p.surface,'underlay-padding':9,'underlay-opacity':0.16,'font-size':compact?12:small?(shortView?19:17):13.5,'font-weight':700,color:p.ink,'z-index':12}},
    {selector:'edge',style:{width:1.75,opacity:0.74,'line-color':p.reference,'target-arrow-color':p.reference,'target-arrow-shape':'triangle','arrow-scale':.72,'curve-style':small?'unbundled-bezier':'straight','control-point-distances':[14],'control-point-weights':[.5],'overlay-opacity':0,'transition-property':'width, opacity, line-color','transition-duration':0} as unknown as cytoscape.Css.Edge},
    {selector:'edge[primaryRole="implementation"]',style:{'line-color':p.repository,'target-arrow-color':p.repository}},
    {selector:'edge[primaryRole="training_tool"]',style:{'line-color':p.violet,'target-arrow-color':p.violet}},
    {selector:'edge[primaryRole="evaluation_tool"]',style:{'line-color':p.bar,'target-arrow-color':p.bar}},
    {selector:'edge[primaryRole="uses_dataset"]',style:{'line-color':p.dataset,'target-arrow-color':p.dataset}},
    {selector:'edge[reference=1]',style:{'line-style':'dashed','line-color':p.reference,'target-arrow-color':p.reference,width:1.35,opacity:0.58}},
    {selector:'edge[pending=1]',style:{'line-style':'dotted','line-color':p.pending,'target-arrow-color':p.pending,width:2,opacity:.65}},
    ...overviewStyles,
    {selector:'node[isExpanded=1]',style:{'underlay-color':p.repository,'underlay-padding':8,'underlay-opacity':.32,'border-width':3.5}},
    {selector:'node.active,node.hovered',style:{label:'data(label)','underlay-padding':11,'underlay-opacity':0.24,'border-width':3.4,color:p.ink,'z-index':22}},
    {selector:'node.active',style:{'border-color':p.ink,'border-width':3.5,'underlay-opacity':.32,'text-events':'yes','text-border-width':1,'text-border-color':p.ink,'text-border-opacity':.6,'z-index':35}},
    {selector:'edge.active,edge.lit',style:{width:2.1,opacity:.88,'z-index':3}},
    {selector:'edge[reference=1].active',style:{width:1.45,opacity:.8,'line-dash-pattern':[6,5]}},
    {selector:'edge[reference=0][pending=0]',style:{label:small&&!shortView?'data(label)':'',
      'text-background-color':p.surface,'text-background-opacity':1,'text-background-shape':'roundrectangle',
      'text-background-padding':'5px','text-border-color':p.line,'text-border-width':1,'text-border-opacity':1,
      'font-size':11.5,'font-family':'Segoe UI, Microsoft YaHei, sans-serif',color:p.body,'font-weight':600}},
    {selector:'edge[branch=1]',style:{label:'','curve-style':'straight'}},
    {selector:'edge.selected-edge,edge.hovered',style:{label:'data(label)',width:2.8,opacity:1,'font-size':compact?10.5:11.5,'font-weight':600,'font-family':'Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif',color:p.ink,'text-background-color':p.surface,'text-background-opacity':1,'text-background-padding':'5px','text-background-shape':'roundrectangle','text-border-color':p.model,'text-border-width':1.2,'text-border-opacity':1,'z-index':30}},
    {selector:'.dim',style:{opacity:global?.22:.45}},
    {selector:'node.dim',style:{'underlay-opacity':.035}},
    {selector:'node.hovered,edge.hovered',style:{opacity:1}},
   ];
}

export const NetworkGraph=forwardRef<GraphHandle,Props>(function NetworkGraph({data,baseData=data,overview,highlightShared,selectedId,selectedEdgeId,expandedIds,expandableIds,onNode,onEdge,onExpand,onClear,onZoom,compact=false},ref){
 const host=useRef<HTMLDivElement>(null);
 const cy=useRef<Core|null>(null);
 const theme=useTheme();
 // Repaint the current canvas without losing selected nodes, drags or viewport.
 const repaint=useRef<(()=>void)|null>(null);
 useLayoutEffect(()=>{repaint.current?.()},[theme]);
 const fit=useRef<()=>void>(()=>undefined);
 const callbacks=useRef({onNode,onEdge,onExpand,onClear,onZoom});callbacks.current={onNode,onEdge,onExpand,onClear,onZoom};
 const links=useMemo(()=>groupedLinks(data.edges),[data.edges]);
 const globalView=!!overview;
 const sync=useRef<((next:GraphData,edges:LinkGroup[],groups?:Overview,open?:Set<string>)=>void)|null>(null);
 const focusedEdge=useRef<string|undefined>(undefined);
 const [layoutVersion,redraw]=useState(0);
 const [overflow,setOverflow]=useState(false);
 const tooltip=useRef<HTMLDivElement>(null);
 const [hoverTip,setHoverTip]=useState<Entity|null>(null);
 useLayoutEffect(()=>{
  if(hoverTip&&tooltip.current&&cy.current)placeTooltip(cy.current,hoverTip.id,tooltip.current);
 },[hoverTip,expandedIds,expandableIds,overview]);

 useImperativeHandle(ref,()=>({
  capture:()=>{
   const c=cy.current;
   if(c)return {zoom:c.zoom(),pan:{...c.pan()},width:c.width(),height:c.height()};
  },
  restore:v=>{
   const c=cy.current;
   if(!c||c.width()!==v.width||c.height()!==v.height)return;
   c.viewport({zoom:v.zoom,pan:v.pan});
  },
  png:()=>cy.current?.png({bg:readPalette().page,full:true,scale:2,maxWidth:4096,maxHeight:4096}),fit:()=>fit.current(),zoom:(factor)=>{const c=cy.current;if(c)c.zoom({level:Math.max(.15,Math.min(2.4,c.zoom()*factor)),renderedPosition:{x:c.width()/2,y:c.height()/2}});}}),[]);

 // A branch changes the contents of the current scene, not its camera or layout.
 useLayoutEffect(()=>{
  if(!host.current)return;
  setHoverTip(null);setOverflow(false);
  const container=host.current;
  const data=baseData;
  const overview=globalView?overviewGroups(data):undefined;
  let links=groupedLinks(data.edges);
  const baseLinks=new Set(links.map(l=>l.id));
  let lookup=new Map(data.nodes.map(n=>[n.id,n]));

  const adjacency=(links:LinkGroup[])=>{
   const adj=new Map<string,Set<string>>();
   links.forEach(l=>{
    if(!adj.has(l.source))adj.set(l.source,new Set());
    if(!adj.has(l.target))adj.set(l.target,new Set());
    adj.get(l.source)!.add(l.target);
    adj.get(l.target)!.add(l.source);
   });
   return adj;
  };
  const adj=adjacency(links);

  const denseMode=data.nodes.length>24;
  const shortView=container.clientWidth<510;
  const small=!denseMode&&!compact&&data.nodes.length<=13;
  const center=data.nodes.find(n=>n.id===data.center_id);
  const isPureOneHop=Boolean(center&&data.edges.every(r=>r.source_id===center.id||r.target_id===center.id));
  const aspect=()=>Math.max(.56,Math.min(3.4,container.clientWidth/Math.max(container.clientHeight,1)));
  const ratio=aspect();
  const hubFont=shortView?25:container.clientHeight<445||container.clientWidth<980?19:16;
  const positions=overview?overviewLayout(overview,ratio):new Map<string,{x:number;y:number}>();

  if(center&&isPureOneHop){
   positions.set(center.id,{x:0,y:0});
   const neighbors=data.nodes.filter(n=>n.id!==center.id).sort((a,b)=>a.kind.localeCompare(b.kind)||a.external_id.localeCompare(b.external_id));
   const count=Math.max(1,neighbors.length);
   const baseRx=compact?160:shortView?176:count<=12?Math.min(350,225+count*13):Math.max(345,count*9);
   const baseRy=baseRx*(shortView&&!compact?1.04:0.63);
   neighbors.forEach((n,i)=>{
    const angle=(2*Math.PI*(i+.5))/count-Math.PI/2;
    const band=count>12?(i%2===0?.77:1.1):(.94+unitHash(n.id+'r')*.10);
    positions.set(n.id,{x:Math.cos(angle)*baseRx*band,y:Math.sin(angle)*baseRy*band});
   });
  }else if(center){
   // Stable breadth-first rings keep multi-hop expansion off the force layout.
   positions.set(center.id,{x:0,y:0});
   let layer=[center.id], radius=0;
   while(layer.length){
    const next=[...new Set(layer.flatMap(id=>[...(adj.get(id)??[])]))].filter(id=>!positions.has(id));
    radius=Math.max(radius+195,next.length*13);
    next.forEach((id,i)=>{
     const angle=Math.PI*2*(i+.5)/next.length-Math.PI/2;
     positions.set(id,{x:Math.cos(angle)*radius,y:Math.sin(angle)*radius*.75});
    });
    layer=next;
   }
  }

  const missing=data.nodes.filter(n=>!positions.has(n.id));
  const cols=Math.ceil(Math.sqrt(missing.length*1.5));
  missing.forEach((n,i)=>positions.set(n.id,{x:i%cols*145,y:Math.floor(i/cols)*90+550}));
  if(!isPureOneHop&&positions.size>1&&positions.size<=140){
   const ids=[...positions.keys()];
   const radiusOf=new Map<string,number>();
   const isHubNode=new Map<string,boolean>();
   ids.forEach(id=>{
    const n=lookup.get(id)!;
    const deg=adj.get(id)?.size||0;
    const hub=id===data.center_id||(n.kind==='repository'&&deg>0);
    isHubNode.set(id,hub);
    radiusOf.set(id,hub?22:13);
   });
   for(let iter=0;iter<14;iter++){
    for(let i=0;i<ids.length;i++){
     const idA=ids[i];
     const pA=positions.get(idA)!;
     const hubA=isHubNode.get(idA)!;
     for(let j=i+1;j<ids.length;j++){
      const idB=ids[j];
      const pB=positions.get(idB)!;
      const hubB=isHubNode.get(idB)!;
      let dx=pB.x-pA.x;
      let dy=pB.y-pA.y;
      let dist=Math.hypot(dx,dy);
      if(dist<0.01){
       const a=unitHash(idA+idB)*Math.PI*2;
       dx=Math.cos(a);
       dy=Math.sin(a);
       dist=1;
      }
      const pad=overview?(hubA||hubB?50:25):hubA||hubB?50:34;
      const minDist=radiusOf.get(idA)!+radiusOf.get(idB)!+pad;
      if(dist<minDist){
       const push=(minDist-dist);
       const ux=dx/dist;
       const uy=dy/dist;
       const wA=hubA===hubB?0.5:hubA?0.12:0.88;
       const wB=1-wA;
       pA.x-=ux*push*wA;
       pA.y-=uy*push*wA;
       pB.x+=ux*push*wB;
       pB.y+=uy*push*wB;
      }
     }
    }
   }
  }

  const elementsFor=(data:GraphData,links:LinkGroup[],overview:Overview|undefined,adj:Map<string,Set<string>>,expandedIds?:Set<string>)=>[
   ...data.nodes.map(n=>{
    const isCenter=Number(n.id===data.center_id);
    const isExpanded=Number(Boolean(expandedIds?.has(n.id)));
    const deg=adj.get(n.id)?.size||0;
    const isHub=n.kind==='repository'&&deg>0;
    const isBridge=n.kind!=='repository'&&deg>=2;
    const shared=Number(!!overview?.shared.has(n.id));
    const branch=!positions.has(n.id);
    const showNodeLabel=Number(branch?isExpanded:overview&&overview.hubs.length&&baseData.nodes.length>10?isHub||isExpanded:!denseMode||isCenter||isExpanded);
    const pop=typeof n.metadata?.downloads==='number'?Math.min(7,Math.log10(Math.max(1,n.metadata.downloads))):typeof n.metadata?.stars==='number'?Math.min(7,Math.log10(Math.max(1,n.metadata.stars))):0;
    const baseSize=isCenter?(compact?40:50):isHub?(compact?26:34):isBridge?(compact?22:26):(compact?15:17);
    const size=branch?(isHub?38:shared?32:26):overview?(isHub?52+Math.min(14,deg):shared?34:n.kind==='dataset'?29:21):small?(isCenter?74:46):Math.round(baseSize+Math.min(10,deg*0.85)+pop*0.9);
    const p=positions.get(n.id);
    return {
     data:{
      id:n.id,
      label:shortLabel(n.name,compact?14:overview&&isHub?(shortView?11:21):shortView?13:denseMode&&!showNodeLabel?15:20),
      kind:n.kind,
      isCenter,
      isExpanded,
      branch:Number(branch),
      showNodeLabel,
      shared,
      size
     },
     position:p
    };
   }),
   ...links.map(link=>({data:{id:link.id,branch:Number(!baseLinks.has(link.id)),shared:Number(!!overview&&(overview.shared.has(link.source)||overview.shared.has(link.target))),source:link.source,target:link.target,label:link.label+(link.relations.some(r=>r.review_status==='pending')?' · 含待复核':''),pending:Number(link.relations.every(r=>r.review_status==='pending')),primaryRole:link.primaryRole,reference:link.reference}}))
  ];

  const c=cytoscape({
   container,
   elements:elementsFor(data,links,overview,adj),
   minZoom:.15,
   maxZoom:2.4,
   userZoomingEnabled:!compact,
   wheelSensitivity:0.22,
   userPanningEnabled:true,
   autounselectify:true,
   style:graphStyle(compact,small,shortView,!!overview,hubFont),
   layout:{name:'preset',fit:false,animate:false}
  });
  cy.current=c;
  focusedEdge.current=undefined;
  repaint.current=()=>{c.style(graphStyle(compact,small,shortView,!!overview,hubFont)).update();placeEdgeLabels(c)};
  // Reveal labels in a dense network only where they clear the other nodes and labels.
  let detailed=false;
  const revealLabels=(force=false)=>{
   if(compact||!force&&detailed===(c.zoom()>1.1))return;
   detailed=c.zoom()>1.1;
   c.nodes('.detail-label').removeClass('detail-label');
   if(!detailed&&overview)return;
   const bounds=c.extent();
   const details=c.nodes(detailed?'[showNodeLabel=0]':'[showNodeLabel=0][branch=1]');
   if(!details.length)return;
   const occupied=c.nodes().map(n=>n.boundingBox({includeLabels:n.data('showNodeLabel')===1,includeOverlays:false}));
   const visible=details.filter(n=>{
    const pos=n.position(),halfWidth=n.data('label').length*parseFloat(n.style('font-size'))*.32+6;
    const y=pos.y+n.height()/2+8;
    const label={x1:pos.x-halfWidth,x2:pos.x+halfWidth,y1:y,y2:y+20,w:halfWidth*2,h:20};
    if(n.data('branch')&&(label.x1<bounds.x1||label.x2>bounds.x2||label.y2>bounds.y2))return false;
    if(occupied.some(b=>label.x1<b.x2&&label.x2>b.x1&&label.y1<b.y2&&label.y2>b.y1))return false;
    occupied.push(label);return true;
   });
   visible.addClass('detail-label');
  };
  let fitted={zoom:1,x:0,y:0};
  const fitAll=()=>{
   if(!c.nodes().length)return;
   c.nodes('.detail-label').removeClass('detail-label');detailed=false;
   const max=compact?.96:small?1.18:1.08;
   c.fit(undefined,compact?22:shortView?12:overview?19:30);
   if(c.zoom()>max)c.zoom(max);
   c.center();
   revealLabels(true);
   fitted={zoom:c.zoom(),...c.pan()};
   callbacks.current.onZoom?.(Math.round(100*c.zoom()));
  };
  fit.current=fitAll;
  c.on('zoom',()=>{revealLabels();callbacks.current.onZoom?.(Math.round(100*c.zoom()))});
  fitAll();

  let current=data;
  let tapTimer=0;
  let pendingNode='';
  const cancelTap=()=>{window.clearTimeout(tapTimer);pendingNode=''};
  sync.current=(next,edges,groups,open)=>{
   if(current===next)return;
   setHoverTip(null);
   current=next;
   links=edges;
   lookup=new Map(next.nodes.map(n=>[n.id,n]));
   if(pendingNode&&!lookup.has(pendingNode))cancelTap();
   const neighbors=adjacency(links);
   const definitions=elementsFor(next,links,groups,neighbors,open);
   const keep=new Set(definitions.map(el=>el.data.id));
   c.batch(()=>{
    c.elements().removeClass('hovered lit detail-label');
    c.elements().filter(el=>!keep.has(el.id())).remove();
    const added=next.nodes.filter(n=>!c.getElementById(n.id).length).map(n=>n.id);
    const layout=branchPositions(c,added,neighbors,open);
    const bounds=c.extent();
    setOverflow([...layout.values()].some(({x,y})=>x<bounds.x1+20||x>bounds.x2-20||y<bounds.y1+20||y>bounds.y2-20));
    for(const el of definitions){
     const existing=c.getElementById(el.data.id);
     if(existing.length)existing.data(el.data);
     else if('position' in el)c.add({...el,position:layout.get(el.data.id)});
     else c.add(el);
    }
   });
   revealLabels(true);
  };

  // Cytoscape emits two taps before dbltap. Only combine taps on the same node.
  c.on('tap',event=>{
   // At low zoom a line's hit area may cover most of a small node.
   // Resolve taps in screen pixels so the closest node gets its full target.
   const point=event.renderedPosition;
   let target=event.target;
   if(point){
    const slop=event.originalEvent?.type?.startsWith('touch')?7:3;
    let best=Infinity;
    c.nodes().forEach(n=>{
     const at=n.renderedPosition();
     const distance=Math.hypot(at.x-point.x,at.y-point.y);
     if(distance<best&&distance<=n.renderedOuterWidth()/2+slop){best=distance;target=n}
    });
   }
   setHoverTip(null);
   if(target===c){cancelTap();callbacks.current.onClear?.();return}
   const id=target.id();
   const twice=pendingNode===id;
   cancelTap();
   if(target.isEdge()){
    const link=links.find(l=>l.id===id);
    if(link)callbacks.current.onEdge(link.relations[0].id);
    return;
   }
   const node=lookup.get(id);
   if(!node)return;
   if(!callbacks.current.onExpand||node.id===data.center_id){callbacks.current.onNode(node);return}
   if(twice){callbacks.current.onExpand(node);return}
   pendingNode=id;
   tapTimer=window.setTimeout(()=>{pendingNode='';callbacks.current.onNode(node)},280);
  });
  c.on('drag pan zoom',cancelTap);

  // A fast exit can skip the node's mouseout. Clear on the canvas boundary
  // and restore on re-entry even if Cytoscape remembers the same target.
  c.on('mouseout',event=>{
   if(event.target!==c)return;
   c.elements('.hovered, .lit').removeClass('hovered lit');
   container.style.cursor='grab';
   setHoverTip(null);
  });
  c.on('mouseover mousemove','node',event=>{
   if(event.target.grabbed()||(event.type==='mousemove'&&event.target.hasClass('hovered')))return;
   container.style.cursor='pointer';
   event.target.addClass('hovered');
   event.target.connectedEdges().addClass('lit');
   setHoverTip(lookup.get(event.target.id())??null);
  });
  c.on('grab','node',()=>setHoverTip(null));
  c.on('mouseout','node',event=>{
   container.style.cursor='grab';
   event.target.removeClass('hovered');
   event.target.connectedEdges().removeClass('lit');
   setHoverTip(null);
  });
  c.on('mouseover mousemove','edge',event=>{
   if(event.target.hasClass('hovered'))return;
   container.style.cursor='pointer';
   event.target.addClass('hovered');
   placeEdgeLabels(c);
  });
  c.on('mouseout','edge',event=>{container.style.cursor='grab';event.target.removeClass('hovered');});
  c.on('pan zoom',()=>{setHoverTip(null);setOverflow(false)});
  container.style.cursor='grab';

  let labelFrame=0;
  const requestLabels=()=>{
   if(!labelFrame)labelFrame=requestAnimationFrame(()=>{
    labelFrame=0;
    if(cy.current===c)placeEdgeLabels(c);
   });
  };
  const layoutEvents='mouseover mouseout pan zoom resize drag free';
  c.on(layoutEvents,requestLabels);

  let frame=0;
  let width=container.clientWidth,height=container.clientHeight;
  const observer=new ResizeObserver(()=>{
   if(width===container.clientWidth&&height===container.clientHeight)return;
   setHoverTip(null);
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
    const oldCenter={x:width/2,y:height/2};
    width=container.clientWidth;height=container.clientHeight;
    if((width<510)!==shortView){redraw(version=>version+1);return}
    // A drag changes pan without changing zoom. Keep the same point in view.
    const autoFit=Math.abs(c.zoom()-fitted.zoom)<.001&&Math.hypot(c.pan().x-fitted.x,c.pan().y-fitted.y)<1;
    if(overview&&autoFit&&Math.abs(Math.log(aspect()/ratio))>.28){redraw(version=>version+1);return}
    c.resize();
    if(autoFit)fitAll();
    else c.panBy({x:width/2-oldCenter.x,y:height/2-oldCenter.y});
   });
  });
  observer.observe(container);
  return()=>{
   cancelTap();observer.disconnect();c.off(layoutEvents,requestLabels);
   cancelAnimationFrame(frame);cancelAnimationFrame(labelFrame);
   sync.current=null;fit.current=()=>undefined;repaint.current=null;cy.current=null;
   c.destroy();
  };
 },[baseData,globalView,compact,layoutVersion]);

 useLayoutEffect(()=>{
  sync.current?.(data,links,overview,expandedIds);
 },[baseData,compact,data,overview,links,expandedIds,layoutVersion]);

 useLayoutEffect(()=>{
  const c=cy.current;if(!c)return;
  c.startBatch();
  c.elements().removeClass('active dim selected-edge subdued emphasis');
  const relation=data.edges.find(r=>r.id===selectedEdgeId);
  if(relation){
   const group=links.find(g=>g.relations.some(r=>r.id===relation.id));
   const ends=c.nodes().filter(n=>n.id()===relation.source_id||n.id()===relation.target_id);
   c.elements().addClass('dim');ends.removeClass('dim').addClass('active');
   if(group)c.getElementById(group.id).removeClass('dim').addClass('selected-edge');
   const bounds=ends.renderedBoundingBox();
   if(focusedEdge.current!==relation.id&&(bounds.x1<20||bounds.y1<20||bounds.x2>c.width()-20||bounds.y2>c.height()-20))fit.current();
  }else if(selectedId){
   const node=c.getElementById(selectedId);
   if(node.length){c.elements().addClass('dim');node.closedNeighborhood().removeClass('dim');node.addClass('active');node.connectedEdges().addClass('active');}
  }
  focusedEdge.current=relation?.id;
  if(overview&&highlightShared&&overview.shared.size&&!selectedId&&!relation){
   const shared=c.nodes('[shared=1]');
   c.elements().addClass('subdued');
   shared.closedNeighborhood().removeClass('subdued');
   shared.addClass('emphasis').connectedEdges().addClass('emphasis');
  }
  c.endBatch();
  placeEdgeLabels(c);
 },[selectedId,selectedEdgeId,baseData,compact,data,overview,highlightShared,links,expandedIds,layoutVersion]);

 return <div className={`network-canvas ${compact?'compact':''}`} role="img" aria-label={`关系图，包含 ${data.nodes.length} 个资源、${links.length} 组连线和 ${data.edges.length} 条关系记录。全部关联也可通过资源目录和详情列表访问。`}>
  <div className="cy-host" ref={host}/>
  {overflow&&<button type="button" className="branch-fit" onClick={()=>fit.current()}>部分新节点在画布外 · 显示全部</button>}
  {hoverTip&&(()=>{
   const e=hoverTip;
   const isCenter=e.id===data.center_id;
   const hint=compact?'':isCenter?' · 当前中心节点':expandedIds?.has(e.id)?' · 双击收起此分支':expandableIds?.has(e.id)?' · 双击展开关联':' · 暂无更多关联';
   return <div ref={tooltip} role="tooltip" className="graph-tooltip">
    <span className={`tip-kind ${e.kind}`}>{kindLabels[e.kind]}</span>
    <strong>{e.external_id}</strong>
    <small>{e.kind==='repository'?`Stars ${number(e.metadata.stars)}`:taskName(e.task)}{overview?.shared.has(e.id)&&` · 图中关联 ${overview.owners.get(e.id)?.size} 个仓库`}{hint}</small>
   </div>;
  })()}
 </div>;
});
