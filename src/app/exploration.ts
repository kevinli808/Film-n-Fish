export type Point = readonly [number, number];
type Waypoint = readonly [number, number, number];
export const MAP_BOUNDS = { minX:-30, maxX:84, minZ:-62, maxZ:20 };
export const HOME = { x:0, z:1.7 };
export const CLEARING_LAKE = { x:51, z:5, rx:6.8, rz:4.8, y:1.1 };
export const SUMMIT_LAKE = { x:65, z:-43, rx:7.1, rz:5, y:20.55 };
export const EXTRA_LAKES = [CLEARING_LAKE, SUMMIT_LAKE] as const;
export type Lake = typeof EXTRA_LAKES[number];

export const ROUTES = [
  [[5,5],[11,6],[18,6],[23,7],[29,8],[35,8],[40,4],[44,-2],[49,-2]],
  [[23,7],[24,3],[25,-1],[28,-1],[29,-5]],
  [[49,-2],[50,-6],[57,-9],[69,-14],[56,-20],[72,-26],[59,-33],[75,-38],[72,-49],[64,-50]],
] as const satisfies readonly (readonly Point[])[];

const summitGrade: readonly Waypoint[] = [
  [49,-2,1.5],[50,-6,1.6],[57,-9,3.5],[69,-14,6],[56,-20,9.5],
  [72,-26,12.6],[59,-33,16.5],[75,-38,19.6],[72,-49,21.7],[64,-50,21.8],
];
export const CREEK: readonly Point[] = [[28,-2],[29,1],[27,4],[28,8],[25,12],[22,14]];
export const GROTTO_SHELF: Point = [21.5,-9.5];
export const WIND_SHELF: Point = [47,-39];

const smooth = (v: number) => { const t = Math.max(0,Math.min(1,v)); return t*t*(3-2*t); };
const mix = (a: number,b: number,v: number) => a+(b-a)*v;
const radius = (x: number,z: number,cx: number,cz: number,rx: number,rz: number) => Math.hypot((x-cx)/rx,(z-cz)/rz);
function project(x: number,z: number,a: Point,b: Point) {
  const dx=b[0]-a[0], dz=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));
  return { t, d:Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz) };
}
export function trailDistance(x: number,z: number,route: readonly Point[]) {
  let d=Infinity;
  for(let i=1;i<route.length;i++) d=Math.min(d,project(x,z,route[i-1],route[i]).d);
  return d;
}
export function lakeDistance(x:number,z:number,lake:Lake) { return radius(x,z,lake.x,lake.z,lake.rx,lake.rz); }
export function extraLakeAt(x:number,z:number,padding=0) {
  return EXTRA_LAKES.find(lake=>lakeDistance(x,z,lake)<1+padding);
}
export function nearLake(x:number,z:number) { return extraLakeAt(x,z,.64); }
export function clampExtraWater(x:number,z:number,lake:Lake) {
  const r=Math.max(1,lakeDistance(x,z,lake)/.88);
  return {x:lake.x+(x-lake.x)/r,z:lake.z+(z-lake.z)/r};
}

export function expeditionHeight(x:number,z:number,home:number) {
  if(x<=10) return home;
  let h=mix(home,1.6+Math.sin(z*.17+x*.13)*.34+Math.sin(x*.31)*.2,smooth((x-10)/8));
  const peak=radius(x,z,65,-43,23,29);
  h=mix(h,21.65,1-smooth((peak-.45)/.62));
  const creek=trailDistance(x,z,CREEK);
  h=mix(h,.05,1-smooth((creek-.95)/1.65));
  for(const lake of EXTRA_LAKES) h=mix(h,lake.y-.44,1-smooth((lakeDistance(x,z,lake)-.87)/.28));
  let best=Infinity, grade=0;
  for(let i=1;i<summitGrade.length;i++){
    const a=summitGrade[i-1],b=summitGrade[i];
    const cross=project(x,z,[a[0],a[1]],[b[0],b[1]]);
    if(cross.d<best){best=cross.d;grade=mix(a[2],b[2],cross.t);}
  }
  h=mix(h,grade,1-smooth((best-1.55)/2.7));
  const heron=radius(x,z,...GROTTO_SHELF,4.8,4.3);
  h=mix(h,8.35,1-smooth((heron-.47)/.48));
  const needle=radius(x,z,...WIND_SHELF,3.3,3.2);
  if(needle<1.45){
    h=mix(h,4.4,1-smooth((needle-.83)/.58));
    h=mix(h,13.0,1-smooth((needle-.51)/.42));
  }
  return h;
}

export const canClimbAt=(x:number,z:number)=>radius(x,z,...GROTTO_SHELF,5.8,5.4)<1 || (x>57&&x<80&&z<-13&&z>-35);
export function zoneAt(x:number,z:number) {
  if(x<15) return "Home Pond";
  if(z<-34&&x>43) return "Summit Lake";
  if(x>48&&z<-11) return "Mountain Trail";
  if(x>=39) return "Alder Clearing";
  return "Fernfall Grotto";
}

export const PICKUPS = [
  {id:"trail-quill",kind:"feather",x:12,z:6}, {id:"heron-quill",kind:"feather",x:21.6,z:-9.2},
  {id:"bough-quill",kind:"feather",x:45.5,z:-2.4}, {id:"switchback-quill",kind:"feather",x:69,z:-14},
  {id:"summit-quill",kind:"feather",x:72.5,z:-49.5}, {id:"wind-quill",kind:"feather",x:46.7,z:-39.3},
  {id:"shingle-shell",kind:"shell",x:23.6,z:7.35}, {id:"creek-shell",kind:"shell",x:26,z:11.85},
  {id:"alder-shell",kind:"shell",x:54.5,z:10}, {id:"summit-shell",kind:"shell",x:70.4,z:-47.25},
  {id:"grotto-print",kind:"sticker",x:28.7,z:-5.05,sticker:"💧",name:"Fernfall stamp"},
  {id:"heron-print",kind:"sticker",x:20.5,z:-10.55,sticker:"🪶",name:"Heron Shelf stamp"},
  {id:"wind-print",kind:"sticker",x:47.7,z:-38.7,sticker:"🍃",name:"Wind Needle stamp"},
  {id:"lost-hat",kind:"hat",x:33.4,z:-3.6},
] as const;
export const VISITORS = [
  {id:"pip",name:"Pip",role:"Creekside frog",x:24.6,z:4.55,
    intro:"I keep the creek tidy. The creek keeps bringing me shells. It’s a very slow argument.",
    asking:"Bring me two shells and I’ll pack you three bait. That seems fair to everyone except the worms.",
    done:"Thanks for the shells. They’re holding down a perfectly good pile of other shells."},
  {id:"mara",name:"Mara",role:"Alder Clearing camper",x:46,z:0.3,
    intro:"Lovely hike. Terrible wind. Somewhere near the falls, there’s a hat enjoying a better holiday than I am.",
    asking:"If you find a rust-red hat by Fernfall, would you bring it back? I kept a little camp sticker for you.",
    done:"My hat! It says the falls were nice. Here’s a camp sticker for the journal."},
] as const;
export type Visitor = typeof VISITORS[number];
export type TrailProgress = { collected: string[]; completed: string[] };
export const EMPTY_TRAIL: TrailProgress = {collected:[],completed:[]};
export const featherCapacity=(p:TrailProgress)=>3+PICKUPS.filter(i=>i.kind==="feather"&&p.collected.includes(i.id)).length;
export const shellCount=(p:TrailProgress)=>PICKUPS.filter(i=>i.kind==="shell"&&p.collected.includes(i.id)).length-(p.completed.includes("pip")?2:0);
export const trailStickers=(p:TrailProgress)=>[
  ...PICKUPS.flatMap(i=>i.kind==="sticker"&&p.collected.includes(i.id)?[i.sticker]:[]),
  ...(p.completed.includes("mara")?["🏕️"]:[]),
];
export function completeFavor(p:TrailProgress,id:Visitor["id"]) {
  if(p.completed.includes(id) || (id==="pip"?shellCount(p)<2:!p.collected.includes("lost-hat"))) return p;
  return {...p,completed:[...p.completed,id]};
}

export function readTrail(value:unknown):TrailProgress {
  if(typeof value!=="object"||value===null) return EMPTY_TRAIL;
  const raw=value as Record<string,unknown>;
  const got=new Set(Array.isArray(raw.collected)?raw.collected:[]);
  const collected=PICKUPS.filter(p=>got.has(p.id)).map(p=>p.id);
  const favors=new Set(Array.isArray(raw.completed)?raw.completed:[]);
  return {collected,completed:VISITORS.filter(npc=>favors.has(npc.id)&&
    (npc.id==="pip"?PICKUPS.filter(i=>i.kind==="shell"&&got.has(i.id)).length>=2:got.has("lost-hat")))
    .map(npc=>npc.id)};
}

// Shared slope test; gradual grades are safe in either direction. Marked rock
// faces can be climbed, while sheer unmarked faces remain glide-only.
export function uphillGrade(from:Point,to:Point,height:(x:number,z:number)=>number) {
  const dx=to[0]-from[0],dz=to[1]-from[1],d=Math.hypot(dx,dz);
  if(d<.001) return 0;
  return (height(from[0]+dx*.42/d,from[1]+dz*.42/d)-height(...from))/.42;
}

export function findWalkPath(start:Point,end:Point,canStep:(a:Point,b:Point)=>boolean):Point[] {
  const direct=(a:Point,b:Point)=>{
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/.38));
    let last=a;
    for(let i=1;i<=n;i++){
      const next:Point=[mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)];
      if(!canStep(last,next)) return false;
      last=next;
    }
    return true;
  };
  if(direct(start,end)) return [end];
  const step=1.15;
  const key=(x:number,z:number)=>`${x},${z}`;
  const initial=[Math.round(start[0]/step),Math.round(start[1]/step)];
  type Node={point:Point;x:number;z:number;parent?:Node;cost:number};
  const queue:Node[]=[{point:start,x:initial[0],z:initial[1],cost:0}];
  const seen=new Map([[key(initial[0],initial[1]),0]]);
  for(let work=0;queue.length&&work<4500;work++){
    // Ordered by traveled distance plus remaining distance. Search only when a
    // straight click would hit a bank, tree, or cliff.
    queue.sort((a,b)=>(b.cost+Math.hypot(b.point[0]-end[0],b.point[1]-end[1]))-
      (a.cost+Math.hypot(a.point[0]-end[0],a.point[1]-end[1])));
    const n=queue.pop()!;
    if(Math.hypot(n.point[0]-end[0],n.point[1]-end[1])<step*2&&direct(n.point,end)){
      const chain:Point[]=[end];
      for(let k:Node|undefined=n;k?.parent;k=k.parent) chain.push(k.point);
      chain.reverse();
      const result:Point[]=[];
      let origin=start;
      for(let i=0;i<chain.length;){
        let next=i;
        for(let j=Math.min(chain.length-1,i+12);j>i;j--) if(direct(origin,chain[j])){next=j;break;}
        origin=chain[next];
        result.push(origin);
        i=next+1;
      }
      return result;
    }
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
      const x=n.x+dx,z=n.z+dz,p:Point=[x*step,z*step];
      const cost=n.cost+Math.hypot(dx,dz)*step;
      if(p[0]<MAP_BOUNDS.minX||p[0]>MAP_BOUNDS.maxX||p[1]<MAP_BOUNDS.minZ||p[1]>MAP_BOUNDS.maxZ||
        cost>=(seen.get(key(x,z))??Infinity)||!direct(n.point,p)) continue;
      seen.set(key(x,z),cost);
      queue.push({x,z,point:p,cost,parent:n});
    }
  }
  return [];
}
