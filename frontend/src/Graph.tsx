import {forwardRef,useEffect,useImperativeHandle,useLayoutEffect,useMemo,useRef,useState} from 'react';
import cytoscape from 'cytoscape';
import type {Core} from 'cytoscape';
import {kindLabels,number,roleName} from './types';
import type {Entity,GraphData,Relation,Role} from './types';
import {readPalette,useTheme} from './theme';
import {taskName} from './ui';

export interface GraphViewport {zoom:number;pan:{x:number;y:number};width:number;height:number}
export interface GraphHandle {capture:()=>GraphViewport|undefined;restore:(v:GraphViewport)=>void;png:()=>string|undefined;fit:()=>void;zoom:(factor:number)=>void}
interface Props {
 data:GraphData;
 selectedId?:string;
 selectedEdgeId?:string;
 expandedIds?:Set<string>;
 onNode:(entity:Entity)=>void;
 onEdge:(id:string)=>void;
 onExpand?:(entity:Entity)=>void;
 onClear?:()=>void;
 compact?:boolean;
 onZoom?:(percentage:number)=>void;
}
interface LinkGroup {id:string;source:string;target:string;relations:Relation[];label:string;primaryRole:Role;reference:number}
interface HoverTip {entity:Entity;x:number;y:number}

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

function graphStyle(compact:boolean,small:boolean,shortView:boolean):cytoscape.StylesheetJson{
 const p=readPalette();
 const symbols=nodeSymbols(p.onAccent);
 return [
    {selector:'node',style:{shape:'ellipse',width:'data(size)',height:'data(size)','background-width':'52%','background-height':'52%','background-color':p.model,'border-color':p.surface,'border-width':2.2,'underlay-shape':'ellipse',label:'','font-size':compact?10.5:small?(shortView?16:14):12,'font-family':'Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif','font-weight':600,color:p.ink,'text-valign':'bottom','text-halign':'center','text-margin-y':9,'text-background-color':p.surface,'text-background-opacity':0.94,'text-background-padding':'4px','text-background-shape':'roundrectangle','text-border-color':p.line,'text-border-width':0,'text-border-opacity':0,'overlay-opacity':0,'transition-property':'border-width, underlay-padding, underlay-opacity, opacity','transition-duration':0} as unknown as cytoscape.Css.Node},
    {selector:'node[showNodeLabel=1],node.detail-label',style:{label:'data(label)'}},
    {selector:'node[kind="model"]',style:{'background-color':p.model,'background-image':small?symbols.model:'none','underlay-color':p.model,'underlay-padding':5,'underlay-opacity':.12}},
    {selector:'node[kind="dataset"]',style:{'background-color':p.dataset,'background-image':small?symbols.dataset:'none','underlay-color':p.dataset,'underlay-padding':5,'underlay-opacity':.14}},
    {selector:'node[kind="repository"]',style:{'background-color':p.repository,'background-image':small?symbols.repository:'none','underlay-color':p.repository,'underlay-padding':5,'underlay-opacity':0.12,'font-size':compact?11.5:small?(shortView?16:14):13,'font-weight':600,color:p.ink,'text-border-color':p.line,'z-index':8}},
    {selector:'node[isCenter=1]',style:{label:'data(label)','border-width':3.5,'border-color':p.surface,'underlay-padding':9,'underlay-opacity':0.16,'font-size':compact?12:small?(shortView?19:17):13.5,'font-weight':700,color:p.ink,'z-index':12}},
    {selector:'node[isExpanded=1]',style:{'underlay-color':p.repository,'underlay-padding':8,'underlay-opacity':0.18}},
    {selector:'edge',style:{width:1.75,opacity:0.74,'line-color':p.reference,'target-arrow-color':p.reference,'target-arrow-shape':'triangle','arrow-scale':.72,'curve-style':small?'unbundled-bezier':'straight','control-point-distances':[14],'control-point-weights':[.5],'overlay-opacity':0,'transition-property':'width, opacity, line-color','transition-duration':0} as unknown as cytoscape.Css.Edge},
    {selector:'edge[primaryRole="implementation"]',style:{'line-color':p.repository,'target-arrow-color':p.repository}},
    {selector:'edge[primaryRole="training_tool"]',style:{'line-color':p.violet,'target-arrow-color':p.violet}},
    {selector:'edge[primaryRole="evaluation_tool"]',style:{'line-color':p.bar,'target-arrow-color':p.bar}},
    {selector:'edge[primaryRole="uses_dataset"]',style:{'line-color':p.dataset,'target-arrow-color':p.dataset}},
    {selector:'edge[reference=1]',style:{'line-style':'dashed','line-color':p.reference,'target-arrow-color':p.reference,width:1.35,opacity:0.58}},
    {selector:'edge[pending=1]',style:{'line-style':'dotted','line-color':p.pending,'target-arrow-color':p.pending,width:2,opacity:.65}},
    {selector:'node.active,node.hovered',style:{label:'data(label)','underlay-padding':11,'underlay-opacity':0.24,'border-width':3.4,color:p.ink,'z-index':22}},
    {selector:'edge.active,edge.lit',style:{width:2.1,opacity:.88,'z-index':3}},
    {selector:'edge[reference=1].active',style:{width:1.45,opacity:.8,'line-dash-pattern':[6,5]}},
    {selector:'edge[reference=0][pending=0]',style:{label:small&&!shortView?'data(label)':'',
      'text-background-color':p.surface,'text-background-opacity':1,'text-background-shape':'roundrectangle',
      'text-background-padding':'5px','text-border-color':p.line,'text-border-width':1,'text-border-opacity':1,
      'font-size':11.5,'font-family':'Segoe UI, Microsoft YaHei, sans-serif',color:p.body,'font-weight':600}},
    {selector:'edge.selected-edge,edge.hovered',style:{label:'data(label)',width:2.8,opacity:1,'font-size':compact?10.5:11.5,'font-weight':600,'font-family':'Segoe UI, Noto Sans SC, Microsoft YaHei, sans-serif',color:p.ink,'text-background-color':p.surface,'text-background-opacity':1,'text-background-padding':'5px','text-background-shape':'roundrectangle','text-border-color':p.model,'text-border-width':1.2,'text-border-opacity':1,'text-margin-y':-6,'z-index':30}},
    {selector:'.dim',style:{opacity:.45}},
   ];
}

export const NetworkGraph=forwardRef<GraphHandle,Props>(function NetworkGraph({data,selectedId,selectedEdgeId,expandedIds,onNode,onEdge,onExpand,onClear,onZoom,compact=false},ref){
 const host=useRef<HTMLDivElement>(null);
 const cy=useRef<Core|null>(null);
 const theme=useTheme();
 // Repaint the current canvas without losing selected nodes, drags or viewport.
 const repaint=useRef<(()=>void)|null>(null);
 useLayoutEffect(()=>{repaint.current?.()},[theme]);
 const fit=useRef<()=>void>(()=>undefined);
 const callbacks=useRef({onNode,onEdge,onExpand,onClear,onZoom});callbacks.current={onNode,onEdge,onExpand,onClear,onZoom};
 const links=useMemo(()=>groupedLinks(data.edges),[data.edges]);
 const [layoutVersion,redraw]=useState(0);
 const [hoverTip,setHoverTip]=useState<HoverTip|null>(null);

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

 useEffect(()=>{
  if(!host.current)return;
  setHoverTip(null);
  const container=host.current;
  const lookup=new Map(data.nodes.map(n=>[n.id,n]));

  const adj=new Map<string,Set<string>>();
  links.forEach(l=>{
   if(!adj.has(l.source))adj.set(l.source,new Set());
   if(!adj.has(l.target))adj.set(l.target,new Set());
   adj.get(l.source)!.add(l.target);
   adj.get(l.target)!.add(l.source);
  });

  const denseMode=data.nodes.length>24;
  const shortView=container.clientWidth<510;
  const small=!denseMode&&!compact&&data.nodes.length<=13;
  const center=data.nodes.find(n=>n.id===data.center_id);
  const isPureOneHop=Boolean(center&&data.edges.every(r=>r.source_id===center.id||r.target_id===center.id));
  const positions=new Map<string,{x:number;y:number}>();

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
  }else if(!center&&data.nodes.length>1){
   const hubs=data.nodes
    .filter(n=>n.kind==='repository'&&(adj.get(n.id)?.size||0)>0)
    .sort((a,b)=>(adj.get(b.id)?.size||0)-(adj.get(a.id)?.size||0)||a.external_id.localeCompare(b.external_id));
   if(hubs.length>0){
    const hubIds=new Set(hubs.map(h=>h.id));
    if(hubs.length===1){
     positions.set(hubs[0].id,{x:0,y:0});
    }else if(hubs.length===2){
     positions.set(hubs[0].id,{x:-240,y:-20});
     positions.set(hubs[1].id,{x:240,y:25});
    }else{
     positions.set(hubs[0].id,{x:(unitHash(hubs[0].id)-0.5)*36,y:-12+(unitHash(hubs[0].id+'y')-0.5)*28});
     const outerHubs=hubs.slice(1);
     const rx=425;
     const ry=215;
     outerHubs.forEach((h,i)=>{
      const angle=(2*Math.PI*i)/outerHubs.length-Math.PI*0.72+(unitHash(h.id)-0.5)*0.18;
      const rScale=0.92+unitHash(h.id+'s')*0.16;
      positions.set(h.id,{
       x:Math.cos(angle)*rx*rScale,
       y:Math.sin(angle)*ry*rScale
      });
     });
    }

    const leavesByHub=new Map<string,Entity[]>();
    const bridgeGroups=new Map<string,{hubs:Entity[];nodes:Entity[]}>();
    const isolated:Entity[]=[];

    data.nodes.forEach(n=>{
     if(hubIds.has(n.id))return;
     const connectedHubs=hubs.filter(h=>adj.get(n.id)?.has(h.id));
     if(connectedHubs.length>=2){
      const key=connectedHubs.map(h=>h.id).sort().join('|');
      if(!bridgeGroups.has(key))bridgeGroups.set(key,{hubs:connectedHubs,nodes:[]});
      bridgeGroups.get(key)!.nodes.push(n);
     }else if(connectedHubs.length===1){
      const hid=connectedHubs[0].id;
      if(!leavesByHub.has(hid))leavesByHub.set(hid,[]);
      leavesByHub.get(hid)!.push(n);
     }else{
      isolated.push(n);
     }
    });

    hubs.forEach((h,hIdx)=>{
     const leaves=(leavesByHub.get(h.id)||[]).sort((a,b)=>a.kind.localeCompare(b.kind)||a.external_id.localeCompare(b.external_id));
     if(!leaves.length)return;
     const centerPos=positions.get(h.id)!;
     const isCentralCluster=hubs.length>=3&&hIdx===0;
     if(isCentralCluster){
      leaves.forEach((leaf,i)=>{
       const angle=(2*Math.PI*i)/leaves.length-Math.PI/2+(unitHash(leaf.id)-0.5)*0.22;
       const radius=88+unitHash(leaf.id+'r')*46;
       positions.set(leaf.id,{
        x:centerPos.x+Math.cos(angle)*radius,
        y:centerPos.y+Math.sin(angle)*radius*0.86,
       });
      });
     }else{
      const outwardAngle=hubs.length>=3?Math.atan2(centerPos.y,centerPos.x):-Math.PI/2;
      const spread=Math.min(Math.PI*1.32,Math.max(Math.PI*0.75,leaves.length*0.38));
      leaves.forEach((leaf,i)=>{
       const t=leaves.length===1?0:(i/(leaves.length-1)-0.5);
       const angle=outwardAngle+t*spread+(unitHash(leaf.id)-0.5)*0.16;
       const radius=82+unitHash(leaf.id+'r')*52;
       positions.set(leaf.id,{
        x:centerPos.x+Math.cos(angle)*radius,
        y:centerPos.y+Math.sin(angle)*radius,
       });
      });
     }
    });

    bridgeGroups.forEach(({hubs:bHubs,nodes:bNodes})=>{
     const cx=bHubs.reduce((s,h)=>s+positions.get(h.id)!.x,0)/bHubs.length;
     const cyPos=bHubs.reduce((s,h)=>s+positions.get(h.id)!.y,0)/bHubs.length;
     const p0=positions.get(bHubs[0].id)!;
     const p1=positions.get(bHubs[1].id)!;
     const dx=p1.x-p0.x;
     const dy=p1.y-p0.y;
     const dist=Math.hypot(dx,dy)||1;
     const px=-dy/dist;
     const py=dx/dist;
     const step=bNodes.length>1?Math.min(44,210/(bNodes.length-1)):0;
     bNodes.forEach((bn,i)=>{
      const offset=(i-(bNodes.length-1)/2)*step;
      positions.set(bn.id,{x:cx+px*offset,y:cyPos+py*offset});
     });
    });

    if(isolated.length){
     const isoCols=Math.min(8,isolated.length);
     isolated.forEach((n,i)=>{
      const col=i%isoCols;
      const row=Math.floor(i/isoCols);
      positions.set(n.id,{x:(col-(isoCols-1)/2)*105,y:340+row*70});
     });
    }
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
      const pad=hubA||hubB?50:34;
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

  const elements=[
   ...data.nodes.map(n=>{
    const isCenter=Number(n.id===data.center_id);
    const isExpanded=Number(Boolean(expandedIds?.has(n.id)));
    const deg=adj.get(n.id)?.size||0;
    const isHub=n.kind==='repository'&&deg>0;
    const isBridge=n.kind!=='repository'&&deg>=2;
    const showNodeLabel=Number(!denseMode||isCenter||(isHub&&!center)||isExpanded);
    const pop=typeof n.metadata?.downloads==='number'?Math.min(7,Math.log10(Math.max(1,n.metadata.downloads))):typeof n.metadata?.stars==='number'?Math.min(7,Math.log10(Math.max(1,n.metadata.stars))):0;
    const baseSize=isCenter?(compact?40:50):isHub?(compact?26:34):isBridge?(compact?22:26):(compact?15:17);
    const size=small?(isCenter?74:46):Math.round(baseSize+Math.min(10,deg*0.85)+pop*0.9);
    const p=positions.get(n.id);
    return {
     data:{
      id:n.id,
      label:shortLabel(n.name,compact?14:shortView?13:denseMode&&!showNodeLabel?15:20),
      kind:n.kind,
      isCenter,
      isExpanded,
      showNodeLabel,
      size
     },
     position:p
    };
   }),
   ...links.map(link=>({data:{id:link.id,source:link.source,target:link.target,label:link.label+(link.relations.some(r=>r.review_status==='pending')?' · 含待复核':''),pending:Number(link.relations.every(r=>r.review_status==='pending')),primaryRole:link.primaryRole,reference:link.reference}}))
  ];

  const c=cytoscape({
   container,
   elements,
   minZoom:.15,
   maxZoom:2.4,
   userZoomingEnabled:!compact,
   wheelSensitivity:0.22,
   userPanningEnabled:true,
   style:graphStyle(compact,small,shortView),
   layout:{name:'preset',fit:false,animate:false}
  });
  cy.current=c;
  repaint.current=()=>{c.style(graphStyle(compact,small,shortView)).update()};
  // Reveal labels in a dense network only where they clear the other nodes and labels.
  const details=denseMode&&!compact?c.nodes('[showNodeLabel=0]'):c.collection();
  let detailed=false;
  const revealLabels=()=>{
   if(!details.length||detailed===(c.zoom()>1.1))return;
   detailed=!detailed;
   if(!detailed){details.removeClass('detail-label');return}
   const occupied=c.nodes().map(n=>n.boundingBox({includeLabels:n.data('showNodeLabel')===1,includeOverlays:false}));
   const visible=details.filter(n=>{
    const pos=n.position(),halfWidth=n.data('label').length*4.4+5;
    const y=pos.y+n.height()/2+8;
    const label={x1:pos.x-halfWidth,x2:pos.x+halfWidth,y1:y,y2:y+20,w:halfWidth*2,h:20};
    if(occupied.some(b=>label.x1<b.x2&&label.x2>b.x1&&label.y1<b.y2&&label.y2>b.y1))return false;
    occupied.push(label);return true;
   });
   visible.addClass('detail-label');
  };
  let fitted={zoom:1,x:0,y:0};
  const fitAll=()=>{
   if(!c.nodes().length)return;
   if(detailed){details.removeClass('detail-label');detailed=false}
   const max=compact?.96:small?1.18:1.08;
   c.fit(undefined,compact?22:shortView?12:30);
   if(c.zoom()>max)c.zoom(max);
   c.center();
   fitted={zoom:c.zoom(),...c.pan()};
   callbacks.current.onZoom?.(Math.round(100*c.zoom()));
  };
  fit.current=fitAll;
  c.on('zoom',()=>{revealLabels();callbacks.current.onZoom?.(Math.round(100*c.zoom()))});
  fitAll();

  c.on('tap',event=>{if(event.target===c)callbacks.current.onClear?.();});
  c.on('tap','node',event=>{const node=lookup.get(event.target.id());if(node)callbacks.current.onNode(node);});
  c.on('dbltap','node',event=>{const node=lookup.get(event.target.id());if(node&&node.id!==data.center_id)callbacks.current.onExpand?.(node);});
  c.on('tap','edge',event=>{const link=links.find(l=>l.id===event.target.id());if(link)callbacks.current.onEdge(link.relations[0].id);});

  c.on('mouseover','node',event=>{
   container.style.cursor='pointer';
   event.target.addClass('hovered');
   event.target.connectedEdges().addClass('lit');
   const node=lookup.get(event.target.id());
   if(node){
    const pos=event.target.renderedPosition();
    const margin=Math.min(158,c.width()/2);
    setHoverTip({entity:node,x:Math.max(margin,Math.min(pos.x,c.width()-margin)),y:Math.max(144,pos.y-16)});
   }
  });
  c.on('mouseout','node',event=>{
   container.style.cursor='grab';
   event.target.removeClass('hovered');
   event.target.connectedEdges().removeClass('lit');
   setHoverTip(null);
  });
  c.on('mouseover','edge',event=>{container.style.cursor='pointer';event.target.addClass('hovered');});
  c.on('mouseout','edge',event=>{container.style.cursor='grab';event.target.removeClass('hovered');});
  c.on('pan zoom',()=>setHoverTip(null));
  container.style.cursor='grab';

  let frame=0;
  let width=container.clientWidth,height=container.clientHeight;
  const observer=new ResizeObserver(()=>{
   if(width===container.clientWidth&&height===container.clientHeight)return;
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
    const oldCenter={x:width/2,y:height/2};
    width=container.clientWidth;height=container.clientHeight;
    if((width<510)!==shortView){redraw(version=>version+1);return}
    // A drag changes pan without changing zoom. Keep the same point in view.
    const autoFit=Math.abs(c.zoom()-fitted.zoom)<.001&&Math.hypot(c.pan().x-fitted.x,c.pan().y-fitted.y)<1;
    c.resize();
    if(autoFit)fitAll();
    else c.panBy({x:width/2-oldCenter.x,y:height/2-oldCenter.y});
   });
  });
  observer.observe(container);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);fit.current=()=>undefined;repaint.current=null;c.destroy();cy.current=null;};
 },[data,compact,expandedIds,links,layoutVersion]);

 useEffect(()=>{
  const c=cy.current;if(!c)return;
  c.startBatch();
  c.elements().removeClass('active dim selected-edge');
  const relation=data.edges.find(r=>r.id===selectedEdgeId);
  if(relation){
   const group=links.find(g=>g.relations.some(r=>r.id===relation.id));
   const ends=c.nodes().filter(n=>n.id()===relation.source_id||n.id()===relation.target_id);
   c.elements().addClass('dim');ends.removeClass('dim').addClass('active');
   if(group)c.getElementById(group.id).removeClass('dim').addClass('selected-edge');
   const bounds=ends.renderedBoundingBox();
   if(bounds.x1<20||bounds.y1<20||bounds.x2>c.width()-20||bounds.y2>c.height()-20)fit.current();
  }else if(selectedId){
   const node=c.getElementById(selectedId);
   if(node.length){c.elements().addClass('dim');node.closedNeighborhood().removeClass('dim');node.addClass('active');node.connectedEdges().addClass('active');}
  }
  c.endBatch();
 },[selectedId,selectedEdgeId,data,links,expandedIds,layoutVersion]);

 return <div className={`network-canvas ${compact?'compact':''}`} role="img" aria-label={`关系图，包含 ${data.nodes.length} 个资源、${links.length} 组连线和 ${data.edges.length} 条关系记录。全部关联也可通过资源目录和详情列表访问。`}>
  <div className="cy-host" ref={host}/>
  {hoverTip&&(()=>{
   const e=hoverTip.entity;
   const isCenter=e.id===data.center_id;
   const canExpand=!compact&&!isCenter&&!expandedIds?.has(e.id)&&(e.neighbor_count||0)>1;
   const hint=compact?'':isCenter?' · 当前中心节点':expandedIds?.has(e.id)?' · 双击收起此分支':canExpand?' · 双击展开关联':' · 暂无更多关联';
   return <div className="graph-tooltip" style={{left:Math.max(16,hoverTip.x),top:Math.max(16,hoverTip.y-22)}}>
    <span className={`tip-kind ${e.kind}`}>{kindLabels[e.kind]}</span>
    <strong>{e.external_id}</strong>
    <small>{e.kind==='repository'?`Stars ${number(e.metadata.stars)}`:taskName(e.task)}{hint}</small>
   </div>;
  })()}
 </div>;
});
