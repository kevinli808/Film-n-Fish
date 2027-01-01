import * as THREE from "three";
import { CREEK, EXTRA_LAKES, GROTTO_SHELF, PICKUPS, ROUTES, VISITORS, WIND_SHELF, extraLakeAt, trailDistance, type Point } from "./exploration";

export type TrailCollider = {x:number;z:number;radius:number};
const foliage = [0x385e47,0x536f44,0x668750,0x8f9b57];
const stone = [0x575f68,0x767b77,0x687367,0x899486];

export function buildTrailScenery(scene:THREE.Scene,height:(x:number,z:number)=>number,colliders:TrailCollider[]) {
  const group=new THREE.Group();
  group.name="Alpine Trail";
  scene.add(group);
  const occluders:THREE.Mesh[]=[];
  const walls:THREE.Box3[]=[];
  const platforms:THREE.Box3[]=[];
  const cached=new Map<number,THREE.MeshLambertMaterial>();
  const mat=(color:number)=>{
    if(!cached.has(color)) cached.set(color,new THREE.MeshLambertMaterial({color,flatShading:true}));
    return cached.get(color)!;
  };
  const mesh=(geometry:THREE.BufferGeometry,color:number,x:number,y:number,z:number,parent:THREE.Object3D=group)=>{
    const o=new THREE.Mesh<THREE.BufferGeometry,THREE.Material>(geometry,mat(color));
    o.position.set(x,y,z); o.receiveShadow=true; parent.add(o);
    return o;
  };
  const box=(w:number,h:number,d:number,c:number,x:number,y:number,z:number,parent?:THREE.Object3D)=>
    mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,parent);
  const slab=(w:number,h:number,d:number,c:number,x:number,y:number,z:number,blocks=true)=>{
    const o=box(w,h,d,c,x,y,z); o.castShadow=true; occluders.push(o);
    if(blocks) walls.push(new THREE.Box3(new THREE.Vector3(x-w/2,y-h/2,z-d/2),new THREE.Vector3(x+w/2,y+h/2,z+d/2)));
    return o;
  };
  let seed=987123;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};

  // Ribbon triangles follow the same heightfield used for movement.
  const ribbon=(route:readonly Point[],width:number,level:(x:number,z:number)=>number,material:THREE.Material)=>{
    const data:number[]=[];
    for(let i=1;i<route.length;i++){
      const a=route[i-1],b=route[i], dx=b[0]-a[0],dz=b[1]-a[1], len=Math.hypot(dx,dz);
      const n=Math.ceil(len/.43), sx=-dz/len*width,sz=dx/len*width;
      const vertex=(t:number,s:number)=>{
        const x=a[0]+dx*t+sx*s,z=a[1]+dz*t+sz*s;
        data.push(x,level(x,z),z);
      };
      for(let j=0;j<n;j++){
        const t=j/n,k=(j+1)/n;
        vertex(t,-1);vertex(t,1);vertex(k,1);vertex(t,-1);vertex(k,1);vertex(k,-1);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute("position",new THREE.Float32BufferAttribute(data,3));geo.computeVertexNormals();
    const strip=new THREE.Mesh(geo,material);
    group.add(strip); strip.receiveShadow=true; return strip;
  };
  const pathMaterial=new THREE.MeshLambertMaterial({color:0xb29a71,side:THREE.DoubleSide});
  ROUTES.forEach((r,i)=>ribbon(r,i===1?.77:1.03,(x,z)=>height(x,z)+.065,pathMaterial));
  const water=new THREE.MeshPhongMaterial({color:0x427d87,shininess:95,specular:0xcfe6e5,side:THREE.DoubleSide});
  ribbon(CREEK,1.22,()=>.30,water);
  const pools:THREE.Mesh[]=[];
  const pool=(x:number,z:number,y:number,rx:number,rz:number)=>{
    const shape=new THREE.Shape();
    for(let i=0;i<28;i++){
      const a=i*Math.PI*2/28,f=1+.032*Math.sin(a*5);
      const px=Math.cos(a)*rx*f,pz=Math.sin(a)*rz*f;
      if(i===0) shape.moveTo(px,pz); else shape.lineTo(px,pz);
    }
    shape.closePath();
    const plane=new THREE.Mesh(new THREE.ShapeGeometry(shape),water);
    plane.rotation.x=-Math.PI/2;plane.position.set(x,y,z);group.add(plane);pools.push(plane);
    for(let i=0;i<7;i++){
      const a=i*2.41;
      const shimmer=mesh(new THREE.PlaneGeometry(.5+(i%3)*.46,.045),0xb2d5c4,x+Math.cos(a)*rx*.74,y+.017,z+Math.sin(a)*rz*.72);
      shimmer.rotation.x=-Math.PI/2;
    }
  };
  pool(28.1,-.85,.32,3.9,2.2);
  EXTRA_LAKES.forEach(l=>pool(l.x,l.z,l.y,l.rx,l.rz));

  // Fernfall: the transparent curtain is not a wall. Solid sides and the
  // overhang frame a walk-in cave behind it.
  slab(1.3,5.55,5.1,0x545f60,25.45,2.75,-4.65);
  slab(1.35,5.4,5.1,0x64716b,31.65,2.7,-4.65);
  slab(7.5,1.62,5.7,0x748278,28.55,5.12,-4.55);
  platforms.push(walls[walls.length-1]);
  slab(6.6,4.8,1.42,0x4c565b,28.6,2.4,-7.08);
  slab(5.6,.34,4.5,0x697458,28.55,5.99,-4.6);
  platforms.push(walls[walls.length-1]);
  const caveLight=new THREE.PointLight(0xffc888,15,6,2);
  caveLight.position.set(28.8,2.2,-5.7);group.add(caveLight);
  const falling=new THREE.MeshPhongMaterial({color:0x9cdcd9,emissive:0x315258,emissiveIntensity:.45,transparent:true,opacity:.69,depthWrite:false,side:THREE.DoubleSide,shininess:65});
  const curtain=new THREE.Mesh(new THREE.PlaneGeometry(3.6,5.65,5,3),falling);
  curtain.position.set(28.2,3.04,-2.14);curtain.rotation.x=-.12;group.add(curtain);
  const streaks=Array.from({length:14},(_,i)=>{
    const drop=mesh(new THREE.PlaneGeometry(.045+(i%3)*.025,.65+(i%4)*.14),0xc9f9ec,26.6+i*.24,1,-1.78);
    drop.material=new THREE.MeshBasicMaterial({color:0xc5f1e6,transparent:true,opacity:.57,depthWrite:false,side:THREE.DoubleSide});
    return drop;
  });
  const foam=Array.from({length:8},(_,i)=>{
    const drop=mesh(new THREE.IcosahedronGeometry(.14+i%3*.055,0),0xcee6dc,26.6+i*.47,.38,-1.5);
    return drop;
  });

  const treeGeo=new THREE.ConeGeometry(1,1,5);
  const trunkGeo=new THREE.CylinderGeometry(.13,.24,1,5);
  for(let i=0;i<140;i++){
    const x=15+random()*67,z=15-random()*68;
    const y=height(x,z);
    if(y>17.6||extraLakeAt(x,z,.17)||trailDistance(x,z,CREEK)<2.35||
      ROUTES.some(r=>trailDistance(x,z,r)<2.6)||Math.hypot(x-28.5,z+4.7)<6.4||
      Math.hypot(x-GROTTO_SHELF[0],z-GROTTO_SHELF[1])<6||
      Math.hypot(x-WIND_SHELF[0],z-WIND_SHELF[1])<6||
      VISITORS.some(n=>Math.hypot(x-n.x,z-n.z)<2.4)||PICKUPS.some(p=>Math.hypot(x-p.x,z-p.z)<1.4)) continue;
    const size=2.6+random()*3.5, r=.95+random()*.65;
    const trunk=mesh(trunkGeo,0x714e38,x,y+size*.40,z);
    trunk.scale.set(1,size*.76,1);colliders.push({x,z,radius:.34});occluders.push(trunk);
    const crown=mesh(treeGeo,foliage[i%foliage.length],x,y+size*.74,z);
    crown.scale.set(r,size*.81,r);crown.rotation.y=random()*6;occluders.push(crown);
    const tip=mesh(treeGeo,foliage[(i+1)%foliage.length],x+.13,y+size*1.02,z-.07);
    tip.scale.set(r*.66,size*.62,r*.66);
  }
  const rockGeometry=new THREE.DodecahedronGeometry(1,0);
  for(let i=0;i<58;i++){
    const x=17+random()*66,z=13-random()*69, y=height(x,z);
    if(extraLakeAt(x,z,.08)||ROUTES.some(r=>trailDistance(x,z,r)<2.3)||
      Math.hypot(x-28.5,z+4.7)<6.2||PICKUPS.some(p=>Math.hypot(x-p.x,z-p.z)<1.3))continue;
    const r=.32+random()*.73, rock=mesh(rockGeometry,stone[i%stone.length],x,y+r*.45,z);
    rock.scale.set(r,r*(y>15?1.5:.75),r*.9);rock.rotation.y=random()*6;
    if(r>.65) colliders.push({x,z,radius:r*.68});
  }
  // Arena sits on the north bank; standing stones remain scenery, not gates.
  for(let i=0;i<8;i++){
    const a=Math.PI*.12+i*Math.PI*.76/7,x=65+Math.cos(a)*6.1,z=-47.5-Math.sin(a)*3.9;
    const y=height(x,z);
    const p=mesh(rockGeometry,stone[i%stone.length],x,y+.93,z);p.scale.set(.52,1.23,.49);p.rotation.z=(i%3-1)*.14;
    colliders.push({x,z,radius:.48});
    if(i%2===0) {
      const cap=mesh(new THREE.OctahedronGeometry(.22),0xffda8e,x,y+2.05,z);
      cap.material=new THREE.MeshBasicMaterial({color:0xffda8e});
    }
  }

  const sign=(x:number,z:number,text:string,arrow:string)=>{
    const y=height(x,z);
    box(.15,1.94,.17,0x785437,x,y+.97,z);
    box(2.03,.51,.13,0x67432e,x,y+1.64,z);
    const canvas=document.createElement("canvas");canvas.width=384;canvas.height=96;
    const ctx=canvas.getContext("2d")!;
    ctx.fillStyle="#69472f";ctx.fillRect(0,0,384,96);
    ctx.strokeStyle="#c59c68";ctx.lineWidth=5;ctx.strokeRect(7,7,370,82);
    ctx.fillStyle="#fff0cc";ctx.font="bold 31px monospace";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText(`${text} ${arrow}`,192,50,344);
    const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
    const panel=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),new THREE.MeshBasicMaterial({map:texture}));
    panel.position.set(x,y+1.64,z+.073);group.add(panel);
  };
  sign(9.1,7.4,"Fernfall","→");sign(22.5,5.45,"Grotto","↑");
  sign(35.3,9.65,"Alder Clearing","→");sign(48,-3.8,"Summit Trail","↑");
  sign(67.7,-47.4,"Starfall Arena","←");sign(58.2,-47.7,"Leaf Launch","←");
  sign(20.1,-5.5,"Climb · F","↑");

  const models=VISITORS.map(n=>{
    const actor=new THREE.Group();actor.position.set(n.x,height(n.x,n.z),n.z);group.add(actor);
    if(n.id==="pip"){
      const body=mesh(new THREE.IcosahedronGeometry(.64,0),0x85a955,0,.59,0,actor);body.scale.set(1.16,.82,1);
      for(const side of [-1,1]){
        mesh(new THREE.DodecahedronGeometry(.18,0),0xbccc76,side*.32,1.02,.24,actor);
        box(.10,.10,.06,0x201a25,side*.32,1.045,.39,actor);
        box(.32,.18,.42,0x65944c,side*.48,.18,.21,actor);
      }
      box(.42,.14,.6,0xe4bc67,0,.57,.35,actor);
    } else {
      box(.64,.74,.45,0xc77b59,0,.81,0,actor);
      box(.53,.43,.43,0xe0aa83,0,1.37,.03,actor);
      box(.52,.13,.45,0x673f3a,0,1.62,0,actor);
      for(const side of [-1,1]){
        box(.075,.074,.025,0x2b2031,side*.12,1.43,.252,actor);
        box(.19,.46,.23,0x485c66,side*.16,.28,0,actor);
      }
      box(.5,.55,.22,0x8a6a47,0,.9,-.27,actor);
    }
    colliders.push({x:n.x,z:n.z,radius:.45});
    return actor;
  });

  const items=PICKUPS.map((p,i)=>{
    const node=new THREE.Group(), y=height(p.x,p.z)+.53;
    node.position.set(p.x,y,p.z);group.add(node);node.name=p.id;
    if(p.kind==="feather"){
      const leaf=mesh(new THREE.OctahedronGeometry(.43),0xffd274,0,0,0,node);leaf.scale.set(.52,1.43,.44);leaf.rotation.z=-.47;
      const shaft=box(.036,.79,.05,0xffedb1,-.05,-.15,.07,node);shaft.rotation.z=-.47;
    } else if(p.kind==="shell"){
      const shell=mesh(new THREE.DodecahedronGeometry(.36,0),0xf1c1a4,0,0,0,node);shell.scale.set(1.05,.58,.81);
      [-.14,0,.14].forEach(x=>box(.04,.20,.04,0xffe8c7,x,.02,.28,node));
    } else if(p.kind==="sticker"){
      box(.48,.45,.058,0xffe5b0,0,0,0,node);
      mesh(new THREE.OctahedronGeometry(.17),i%2?0x779959:0x69b2b9,0,0,.061,node);
    } else {
      const rim=mesh(new THREE.CylinderGeometry(.38,.38,.09,7),0xb54e39,0,0,0,node);
      rim.rotation.z=.22;
      mesh(new THREE.CylinderGeometry(.21,.26,.25,7),0xcc6348,0,.13,0,node);
    }
    return {node,y,info:p};
  });

  const tick=(time:number,tint:number,night:number,collected:readonly string[])=>{
    water.color.setHex(tint).lerp(expeditionWaterTint,.29);
    falling.opacity=.59+.10*Math.sin(time*2.75);
    caveLight.intensity=12+night*8;
    streaks.forEach((drop,i)=>{drop.position.y=.44+((i*.61-time*(3.4+(i%3)*.5))%5.2+5.2)%5.2;});
    foam.forEach((drop,i)=>{drop.position.y=.34+Math.pow(Math.sin(time*2+i*.68),2)*.35;});
    items.forEach(({node,y,info},i)=>{
      node.visible=!collected.includes(info.id);
      if(node.visible){node.rotation.y=time*1.15+i*.9;node.position.y=y+Math.sin(time*2+i*.73)*.105;}
    });
  };
  return {group,occluders,walls,platforms,pools,models,items,tick};
}

const expeditionWaterTint=new THREE.Color(0x559d9f);

export function buildLeafGlider() {
  const shape=new THREE.Shape();
  shape.moveTo(-1.9,-.35);shape.lineTo(-1.15,.52);shape.lineTo(-.21,.78);shape.lineTo(1.65,.15);shape.lineTo(2.04,-.21);
  shape.lineTo(.92,-.64);shape.lineTo(-.48,-.78);shape.closePath();
  const group=new THREE.Group();
  const canopy=new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshLambertMaterial({color:0x95b95c,side:THREE.DoubleSide,flatShading:true}));
  canopy.rotation.x=-1.23;group.add(canopy);
  const rib=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.86,.13,.34),new THREE.Vector3(.3,.09,0),new THREE.Vector3(2.0,-.02,-.2)]),new THREE.LineBasicMaterial({color:0x486f46}));
  group.add(rib);
  const ropes=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-1.28,.03,0),new THREE.Vector3(-.48,-1.02,.15),new THREE.Vector3(1.28,.03,0),new THREE.Vector3(.48,-1.02,.15),
  ]),new THREE.LineBasicMaterial({color:0xe8cc98}));group.add(ropes);
  group.position.y=2.94;group.visible=false;return group;
}
