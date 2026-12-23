import type {GraphData} from './types';

type Point={x:number;y:number};
type Slot=Point&{id:string};
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);

// A shared resource has at least two distinct repository neighbors in this view.
// Multiple roles on the same pair count once, and dataset usage is not a repository link.
export function overviewGroups(data:GraphData){
 const repos=new Set(data.nodes.filter(n=>n.kind==='repository').map(n=>n.id));
 const owners=new Map<string,Set<string>>();
 const degree=new Map<string,number>();
 for(const {source_id:a,target_id:b} of data.edges){
  if(repos.has(a)===repos.has(b))continue;
  const [id,repo]=repos.has(a)?[b,a]:[a,b];
  if(!owners.has(id))owners.set(id,new Set());
  const group=owners.get(id)!;
  if(group.has(repo))continue;
  group.add(repo);
  degree.set(repo,(degree.get(repo)??0)+1);
 }
 const hubs=[...degree.keys()].sort((a,b)=>degree.get(b)!-degree.get(a)!||a.localeCompare(b));
 const shared=new Set([...owners.keys()].filter(id=>owners.get(id)!.size>1));
 const others=data.nodes.filter(n=>!degree.has(n.id)&&!owners.has(n.id)).map(n=>n.id);
 return {owners,hubs,shared,others};
}
export type Overview=ReturnType<typeof overviewGroups>;

function slotsFor(hubs:string[],aspect:number):Slot[]{
 // Stagger the short row and keep the drawing close to the canvas aspect ratio.
 const rows=Math.max(1,Math.min(hubs.length,Math.round(Math.sqrt(hubs.length*1.15/aspect))));
 const cols=Math.ceil(hubs.length/rows);
 const slots:Slot[]=[];
 // Stretch the gaps, not the nodes. This also gives dense bridge groups more room.
 const gapX=Math.min(415,Math.max(284,((rows-1)*258+210)*aspect/Math.max(1,cols-1+0.7)));
 const gapY=Math.min(388,Math.max(246,((cols-1)*gapX+210)/aspect/Math.max(1,rows-1+0.8)));
 for(let row=0;row<rows;row++){
  const count=Math.floor(hubs.length/rows)+Number(row<hubs.length%rows);
  for(let col=0;col<count;col++){
   const stagger=rows===1&&count>2?(col%2-.5)*Math.min(192,540/aspect):0;
   slots.push({id:hubs[slots.length],x:(col-(count-1)/2)*gapX,y:(row-(rows-1)/2)*gapY+stagger});
  }
 }
 return slots;
}

// Minimize the distance between repositories sharing the same resources.
// This is a layout heuristic, independent of the server's resource selection.
function arrange(slots:Slot[],groups:Overview){
 if(slots.length<3||slots.length>32)return;
 const weights=new Map(slots.map(s=>[s.id,new Map<string,number>()]));
 for(const id of groups.shared){
  const owners=groups.owners.get(id)!;
  for(const a of owners)for(const b of owners){
   if(a!==b)weights.get(a)!.set(b,(weights.get(a)!.get(b)??0)+1/(owners.size-1));
  }
 }
 const cost=(id:string,at:Point,skip:Slot)=>slots.reduce((total,s)=>{
  const weight=weights.get(id)!.get(s.id);
  return total+(s!==skip&&weight?weight*distance(at,s)**2:0);
 },0);
 for(let step=0;step<slots.length;step++){
  let gain=0,pair:[Slot,Slot]|undefined;
  for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
   const a=slots[i],b=slots[j];
   const saving=cost(a.id,a,b)+cost(b.id,b,a)-cost(a.id,b,b)-cost(b.id,a,a);
   if(saving>gain+.01){gain=saving;pair=[a,b]}
  }
  if(!pair)break;
  const [a,b]=pair;
  [a.id,b.id]=[b.id,a.id];
 }
}

export function overviewLayout(groups:Overview,aspect:number){
 const slots=slotsFor(groups.hubs,aspect);
 arrange(slots,groups);
 const positions=new Map<string,Point>(slots.map(s=>[s.id,s]));
 const leaves=new Map<string,string[]>();
 const bridges=new Map<string,{points:Point[];items:string[]}>();
 for(const [id,owners] of groups.owners){
  const ids=[...owners].sort();
  if(ids.length===1){
   if(!leaves.has(ids[0]))leaves.set(ids[0],[]);
   leaves.get(ids[0])!.push(id);
  }else{
   const key=ids.join('|');
   if(!bridges.has(key))bridges.set(key,{points:ids.map(k=>positions.get(k)!),items:[]});
   bridges.get(key)!.items.push(id);
  }
 }
 // Fan shared resources across the corridor between their repositories.
 for(const {points,items} of bridges.values()){
  const x=points.reduce((v,p)=>v+p.x,0)/points.length;
  const y=points.reduce((v,p)=>v+p.y,0)/points.length;
  const angle=Math.atan2(points[1].y-points[0].y,points[1].x-points[0].x);
  items.forEach((id,i)=>{
   const offset=(i-(items.length-1)/2)*Math.min(45,196/Math.max(1,items.length-1));
   positions.set(id,{x:x-Math.sin(angle)*offset,y:y+Math.cos(angle)*offset});
  });
 }
 // Fill the least crowded arcs first, reserving space for the repository label.
 const occupied=[...positions.values()];
 for(const hub of slots){
  const items=leaves.get(hub.id)??[];
  const count=Math.min(32,Math.max(16,items.length*2));
  items.forEach((id,i)=>{
   const radius=(slots.length<=4?115:98)+Math.floor(i/12)*52;
   let best:Point=hub,score=-Infinity;
   for(let k=0;k<count;k++){
    const angle=2*Math.PI*k/count;
    const pt={x:hub.x+radius*Math.cos(angle),y:hub.y+radius*Math.sin(angle)};
    if(pt.y>hub.y+24&&pt.y<hub.y+82&&Math.abs(pt.x-hub.x)<94)continue;
    let clearance=1000;
    for(const p of occupied)if(p!==hub)clearance=Math.min(clearance,distance(pt,p));
    const rank=clearance+.01*Math.sin(angle*3);
    if(rank>score){score=rank;best=pt}
   }
   positions.set(id,best);occupied.push(best);
  });
 }
 const cols=Math.max(1,Math.ceil(Math.sqrt(groups.others.length*aspect)));
 const bottom=slots.length?Math.max(...occupied.map(p=>p.y))+107:0;
 groups.others.forEach((id,i)=>positions.set(id,{x:(i%cols-(cols-1)/2)*104,y:bottom+Math.floor(i/cols)*90}));
 return positions;
}
