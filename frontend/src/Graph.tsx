import {forwardRef,useEffect,useImperativeHandle,useRef,useState} from 'react';
import cytoscape from 'cytoscape';
import type {Core} from 'cytoscape';
import {kindLabels,number,roleLabels} from './types';
import type {Entity,GraphData,Relation,Role} from './types';
import {taskName} from './ui';

export interface GraphHandle {fit:()=>void;zoom:(factor:number)=>void}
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
}
interface LinkGroup {id:string;source:string;target:string;relations:Relation[];label:string;primaryRole:Role;reference:number}
interface HoverTip {entity:Entity;x:number;y:number}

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
  const sorted=[...items].sort((a,b)=>rolePriority.indexOf(a.role)-rolePriority.indexOf(b.role));
  return {
   id:`link-${sorted[0].id}`,
   source:sorted[0].source_id,
   target:sorted[0].target_id,
   relations:sorted,
   primaryRole:sorted[0].role,
   label:sorted.length>1?sorted.map(r=>roleLabels[r.role].replace('代码实现','实现').replace('训练工具','训练').replace('评估工具','评估')).join(' / '):roleLabels[sorted[0].role],
   reference:Number(sorted.every(r=>r.role==='reference'))
  };
 });
}

export const NetworkGraph=forwardRef<GraphHandle,Props>(function NetworkGraph({data,selectedId,selectedEdgeId,expandedIds,onNode,onEdge,onExpand,onClear,compact=false},ref){
 const host=useRef<HTMLDivElement>(null);
 const cy=useRef<Core|null>(null);
 const fit=useRef<()=>void>(()=>undefined);
 const callbacks=useRef({onNode,onEdge,onExpand,onClear});callbacks.current={onNode,onEdge,onExpand,onClear};
 const [hoverTip,setHoverTip]=useState<HoverTip|null>(null);

 useImperativeHandle(ref,()=>({fit:()=>fit.current(),zoom:(factor)=>{const c=cy.current;if(c)c.zoom({level:Math.max(.15,Math.min(2.4,c.zoom()*factor)),renderedPosition:{x:c.width()/2,y:c.height()/2}});}}),[]);

 useEffect(()=>{
  if(!host.current)return;
  setHoverTip(null);
  const container=host.current;
  const lookup=new Map(data.nodes.map(n=>[n.id,n]));
  const links=groupedLinks(data.edges);
  const adj=new Map<string,Set<string>>();
  links.forEach(l=>{
   if(!adj.has(l.source))adj.set(l.source,new Set());
   if(!adj.has(l.target))adj.set(l.target,new Set());
   adj.get(l.source)!.add(l.target);
   adj.get(l.target)!.add(l.source);
  });

  const denseMode=data.nodes.length>35;
  const center=data.nodes.find(n=>n.id===data.center_id);
  const isPureOneHop=Boolean(center&&data.edges.every(r=>r.source_id===center.id||r.target_id===center.id));
  const positions=new Map<string,{x:number;y:number}>();

  if(center&&isPureOneHop){
   positions.set(center.id,{x:0,y:0});
   const neighbors=data.nodes.filter(n=>n.id!==center.id).sort((a,b)=>a.kind.localeCompare(b.kind)||a.external_id.localeCompare(b.external_id));
   const count=Math.max(1,neighbors.length);
   const baseRx=compact?160:Math.max(215,Math.min(350,count*22));
   const baseRy=baseRx*0.72;
   neighbors.forEach((n,i)=>{
    const jitterAngle=(unitHash(n.id)-0.5)*0.16;
    const angle=(2*Math.PI*i)/count-Math.PI/2+jitterAngle;
    const band=count>8?(i%2===0?0.76:1.08):(0.88+unitHash(n.id+'r')*0.24);
    positions.set(n.id,{
     x:Math.cos(angle)*baseRx*band,
     y:Math.sin(angle)*baseRy*band
    });
   });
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

  if(positions.size>1){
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
   for(let iter=0;iter<45;iter++){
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
    const showNodeLabel=Number(!denseMode||isCenter||isHub);
    const pop=typeof n.metadata?.downloads==='number'?Math.min(7,Math.log10(Math.max(1,n.metadata.downloads))):typeof n.metadata?.stars==='number'?Math.min(7,Math.log10(Math.max(1,n.metadata.stars))):0;
    const baseSize=isCenter?(compact?40:50):isHub?(compact?26:34):isBridge?(compact?22:26):(compact?15:17);
    const size=Math.round(baseSize+Math.min(10,deg*0.85)+pop*0.9);
    const p=positions.get(n.id);
    return {
     data:{
      id:n.id,
      label:shortLabel(n.name,compact?16:20),
      kind:n.kind,
      isCenter,
      isExpanded,
      showNodeLabel,
      size
     },
     position:p?{x:p.x*0.58,y:p.y*0.58}:undefined
    };
   }),
   ...links.map(link=>({data:{id:link.id,source:link.source,target:link.target,label:link.label,primaryRole:link.primaryRole,reference:link.reference}}))
  ];

  const c=cytoscape({
   container,
   elements,
   minZoom:.15,
   maxZoom:2.4,
   userZoomingEnabled:false,
   userPanningEnabled:true,
   style:[
    {selector:'node',style:{shape:'ellipse',width:'data(size)',height:'data(size)','background-color':'#4b6b9b','border-color':'#ffffff','border-width':2.2,'underlay-shape':'ellipse',label:'','font-size':compact?10.5:12,'font-family':'Inter, "Segoe UI", "Microsoft YaHei", sans-serif','font-weight':600,color:'#1e293b','text-valign':'bottom','text-halign':'center','text-margin-y':7,'text-background-color':'#ffffff','text-background-opacity':0.95,'text-background-padding':'4px','text-background-shape':'roundrectangle','text-border-color':'#e2e8f0','text-border-width':1,'text-border-opacity':1,'overlay-opacity':0,'transition-property':'border-width, underlay-padding, underlay-opacity, opacity','transition-duration':180} as unknown as cytoscape.Css.Node},
    {selector:'node[showNodeLabel=1]',style:{label:'data(label)'}},
    {selector:'node[kind="model"]',style:{'background-color':'#4b6b9b'}},
    {selector:'node[kind="dataset"]',style:{'background-color':'#c2843e'}},
    {selector:'node[kind="repository"]',style:{'background-color':'#2f7a5c','underlay-color':'#2f7a5c','underlay-padding':8,'underlay-opacity':0.1,'font-size':compact?11.5:13,'font-weight':700,color:'#0f172a','text-border-color':'#cbd5e1','z-index':8}},
    {selector:'node[isCenter=1]',style:{label:'data(label)','border-width':3.5,'border-color':'#ffffff','underlay-color':'#4b6b9b','underlay-padding':9,'underlay-opacity':0.16,'font-size':compact?12:13.5,'font-weight':700,color:'#0f172a','z-index':12}},
    {selector:'node[isCenter=1][kind="repository"]',style:{'underlay-color':'#2f7a5c'}},
    {selector:'node[isExpanded=1]',style:{'underlay-color':'#2f7a5c','underlay-padding':8,'underlay-opacity':0.18}},
    {selector:'edge',style:{width:1.75,opacity:0.74,'line-color':'#94a3b8','target-arrow-color':'#94a3b8','target-arrow-shape':'triangle','arrow-scale':.72,'curve-style':'straight','overlay-opacity':0,'transition-property':'width, opacity, line-color','transition-duration':180} as unknown as cytoscape.Css.Edge},
    {selector:'edge[primaryRole="implementation"]',style:{'line-color':'#4b6b9b','target-arrow-color':'#4b6b9b'}},
    {selector:'edge[primaryRole="training_tool"]',style:{'line-color':'#6d5f9e','target-arrow-color':'#6d5f9e'}},
    {selector:'edge[primaryRole="evaluation_tool"]',style:{'line-color':'#3a7d8c','target-arrow-color':'#3a7d8c'}},
    {selector:'edge[primaryRole="uses_dataset"]',style:{'line-color':'#b57c3a','target-arrow-color':'#b57c3a'}},
    {selector:'edge[reference=1]',style:{'line-style':'dashed','line-color':'#94a3b8','target-arrow-color':'#94a3b8',width:1.35,opacity:0.58}},
    {selector:'node.active,node.hovered',style:{label:'data(label)','underlay-color':'#3b5b8c','underlay-padding':11,'underlay-opacity':0.24,'border-width':3.4,color:'#0f172a','z-index':22}},
    {selector:'edge.active',style:{width:2.6,opacity:1,'z-index':15}},
    {selector:'edge.selected-edge,edge.hovered',style:{label:'data(label)',width:2.8,opacity:1,'font-size':compact?10.5:11.5,'font-weight':650,'font-family':'Inter, "Segoe UI", "Microsoft YaHei", sans-serif',color:'#0f172a','text-background-color':'#ffffff','text-background-opacity':1,'text-background-padding':'5px','text-background-shape':'roundrectangle','text-border-color':'#4b6b9b','text-border-width':1.2,'text-border-opacity':1,'text-margin-y':-6,'z-index':30}},
    {selector:'.dim',style:{opacity:.4}},
   ],
   layout:(positions.size
    ?{name:'preset',positions:(node:cytoscape.NodeSingular)=>positions.get(node.id())!,fit:true,padding:compact?30:44,animate:true,animationDuration:460,animationEasing:'ease-out-cubic'}
    :{name:'cose',animate:true,animationDuration:520,animationEasing:'ease-out-cubic',randomize:false,padding:52,nodeRepulsion:()=>42000,idealEdgeLength:()=>210,componentSpacing:130,numIter:1800}) as cytoscape.LayoutOptions
  });
  cy.current=c;
  const fitAll=()=>{if(!c.nodes().length)return;c.fit(undefined,compact?30:44);if(c.zoom()>(compact?0.95:1.08)){c.zoom(compact?0.95:1.08);c.center();}};
  fit.current=fitAll;
  c.on('layoutstop',()=>{if(c.zoom()>(compact?0.95:1.08)){c.zoom(compact?0.95:1.08);c.center();}});

  c.on('tap',event=>{if(event.target===c)callbacks.current.onClear?.();});
  c.on('tap','node',event=>{const node=lookup.get(event.target.id());if(node)callbacks.current.onNode(node);});
  c.on('dbltap','node',event=>{const node=lookup.get(event.target.id());if(node&&node.id!==data.center_id)callbacks.current.onExpand?.(node);});
  c.on('tap','edge',event=>{const link=links.find(l=>l.id===event.target.id());if(link)callbacks.current.onEdge(link.relations[0].id);});

  c.on('mouseover','node',event=>{
   container.style.cursor='pointer';
   event.target.addClass('hovered');
   event.target.connectedEdges().addClass('active');
   const node=lookup.get(event.target.id());
   if(node){
    const pos=event.target.renderedPosition();
    setHoverTip({entity:node,x:pos.x,y:pos.y});
   }
  });
  c.on('mouseout','node',event=>{
   container.style.cursor='grab';
   event.target.removeClass('hovered');
   if(event.target.id()!==selectedId){
    event.target.connectedEdges().removeClass('active');
   }
   setHoverTip(null);
  });
  c.on('mouseover','edge',event=>{container.style.cursor='pointer';event.target.addClass('hovered');});
  c.on('mouseout','edge',event=>{container.style.cursor='grab';event.target.removeClass('hovered');});
  c.on('pan zoom',()=>setHoverTip(null));
  container.style.cursor='grab';

  let frame=0;
  const observer=new ResizeObserver(()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{c.resize();fitAll();});});
  observer.observe(container);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);fit.current=()=>undefined;c.destroy();cy.current=null;};
 },[data,compact,expandedIds]);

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

 return <div className={`network-canvas ${compact?'compact':''}`} role="img" aria-label={`关系图，包含 ${data.nodes.length} 个资源、${groupedLinks(data.edges).length} 组连线和 ${data.edges.length} 条关系记录。全部关联也可通过资源目录和详情列表访问。`}>
  <div className="cy-host" ref={host}/>
  {hoverTip&&(()=>{
   const e=hoverTip.entity;
   const isCenter=e.id===data.center_id;
   const canExpand=!compact&&!isCenter&&!expandedIds?.has(e.id)&&(e.neighbor_count||0)>1;
   const hint=compact?'':isCenter?' · 当前中心节点':expandedIds?.has(e.id)?' · 已展开关联':canExpand?' · 双击展开关联':' · 暂无更多关联';
   return <div className="graph-tooltip" style={{left:Math.max(16,hoverTip.x),top:Math.max(16,hoverTip.y-22)}}>
    <span className={`tip-kind ${e.kind}`}>{kindLabels[e.kind]}</span>
    <strong>{e.external_id}</strong>
    <small>{e.kind==='repository'?`Stars ${number(e.metadata.stars)}`:taskName(e.task)}{hint}</small>
   </div>;
  })()}
 </div>;
});
