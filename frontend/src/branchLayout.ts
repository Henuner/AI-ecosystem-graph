import type {Core,Position} from 'cytoscape';

// Work in graph coordinates. Retained nodes, including dragged ones, are obstacles,
// never candidates for a new layout. Prefer the visible side of a peripheral node.
export function branchPositions(c:Core,ids:string[],neighbors:Map<string,Set<string>>,expanded?:Set<string>){
 const result=new Map<string,Position>();
 if(!ids.length)return result;
 const bounds=c.extent();
 const occupied=c.nodes().map(n=>n.boundingBox({includeLabels:n.data('showNodeLabel')===1,includeOverlays:false}));
 const crowded=ids.length>14||c.nodes().length>24;
 const spacing=crowded?48:64;
 const padding=crowded?24:32;
 const slots=new Map<string,Generator<Position>>();
 function* around(origin:Position){
  const direction=Math.atan2((bounds.y1+bounds.y2)/2-origin.y,(bounds.x1+bounds.x2)/2-origin.x);
  const outside:Position[]=[];
  for(let ring=0;;ring++){
   const radius=(crowded?84:98)+ring*spacing;
   const count=Math.floor(2*Math.PI*radius/spacing);
   // Alternate either side of the inward direction, staggering successive rings.
   for(let i=0;i<count;i++){
    const step=(i%2?1:-1)*Math.ceil(i/2)+(ring%2)*.5;
    const angle=direction+2*Math.PI*step/count;
    const x=origin.x+Math.cos(angle)*radius,y=origin.y+Math.sin(angle)*radius;
    if(x>bounds.x1+24&&x<bounds.x2-24&&y>bounds.y1+24&&y<bounds.y2-24)yield {x,y};
    else outside.push({x,y});
   }
   // Only leave the viewport once the nearby visible space is exhausted.
   if(radius>=Math.max(300,Math.sqrt(ids.length)*spacing*1.55))yield* outside.splice(0);
  }
 }
 for(const id of ids){
  const parents=[...(neighbors.get(id)??[])].filter(key=>c.getElementById(key).length||result.has(key));
  const anchor=parents.find(key=>expanded?.has(key))??parents[0]??'';
  if(!slots.has(anchor)){
   const origin=result.get(anchor)??c.getElementById(anchor).position()??{x:0,y:0};
   slots.set(anchor,around(origin));
  }
  const candidates=slots.get(anchor)!;
  let point:Position;
  do{point=candidates.next().value}while(occupied.some(b=>point.x>b.x1-padding&&point.x<b.x2+padding&&point.y>b.y1-padding&&point.y<b.y2+padding));
  result.set(id,point);
  occupied.push({x1:point.x-22,x2:point.x+22,y1:point.y-22,y2:point.y+22,w:44,h:44});
 }
 return result;
}
