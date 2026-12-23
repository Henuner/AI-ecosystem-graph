import type {Core,SingularElementArgument} from 'cytoscape';

// Work in graph coordinates so the offsets also apply to PNG exports. Keep
// node positions fixed and give the inspected relationships first choice.
export function placeEdgeLabels(c:Core){
 if(c.destroyed())return;
 const rank=(edge:SingularElementArgument)=>edge.hasClass('selected-edge')?0:edge.hasClass('hovered')?1:2;
 const edges=c.edges().filter(e=>!!e.style('label')).sort((a,b)=>rank(a)-rank(b));
 if(!edges.length)return;
 const occupied=c.nodes().map(n=>n.boundingBox({includeOverlays:false}));
 const view=c.extent();
 const gap=4;
 for(const edge of edges){
  const box=edge.boundingBox({includeEdges:false,includeOverlays:false,includeUnderlays:false});
  if(!box.w||!box.h)continue;
  const mid=edge.midpoint(),a=edge.source().position(),b=edge.target().position();
  const hw=box.w/2,hh=box.h/2;
  const dx=b.x-a.x,dy=b.y-a.y;
  const onScreen=mid.x>=view.x1&&mid.x<=view.x2&&mid.y>=view.y1&&mid.y<=view.y2;
  let x=mid.x,y=mid.y,best=Infinity;
  const tryAt=(cx:number,cy:number)=>{
   const distance=(cx-mid.x)**2+(cy-mid.y)**2;
   if(distance>=best)return;
   // Prefer moving along the edge. Penalize labels cut by the viewport.
   const offLine=((cx-mid.x)*dy-(cy-mid.y)*dx)**2/Math.max(1,dx*dx+dy*dy);
   const clipped=onScreen&&(cx-hw<view.x1||cx+hw>view.x2||cy-hh<view.y1||cy+hh>view.y2);
   const score=distance+offLine*2+(clipped?10000:0);
   if(score>=best||occupied.some(r=>cx+hw+gap>r.x1&&cx-hw-gap<r.x2&&cy+hh+gap>r.y1&&cy-hh-gap<r.y2))return;
   x=cx;y=cy;best=score;
  };
  tryAt(x,y);
  if(best>0){
   for(const k of [-.1,.1,-.2,.2,-.3,.3])tryAt(mid.x+dx*k,mid.y+dy*k);
   // Short edges often have no free midpoint. Try the nearest sides of
   // surrounding labels and nodes, including corners of narrow gaps.
   const xs=[mid.x],ys=[mid.y];
   for(const r of occupied){
    if(r.x2<mid.x-hw-140||r.x1>mid.x+hw+140||r.y2<mid.y-hh-140||r.y1>mid.y+hh+140)continue;
    xs.push(r.x1-hw-gap-1,r.x2+hw+gap+1);
    ys.push(r.y1-hh-gap-1,r.y2+hh+gap+1);
   }
   if(onScreen){
    xs.push(view.x1+hw+gap,view.x2-hw-gap);
    ys.push(view.y1+hh+gap,view.y2-hh-gap);
   }
   for(const cx of xs)for(const cy of ys)tryAt(cx,cy);
  }
  occupied.push({x1:x-hw,x2:x+hw,y1:y-hh,y2:y+hh,w:box.w,h:box.h});
  if(Math.abs(edge.numericStyle('text-margin-x')-(x-mid.x))>.01||Math.abs(edge.numericStyle('text-margin-y')-(y-mid.y))>.01){
   edge.style({'text-margin-x':x-mid.x,'text-margin-y':y-mid.y});
  }
 }
}
