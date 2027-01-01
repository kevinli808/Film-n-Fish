import { useEffect, useRef, useState, useCallback, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import TitleScreenBridge from "./TitleScreenBridge";
import DuelOverlay from "./duels/DuelOverlay";
import FishPortrait, { captureFishPhoto, FishPrint } from "./FishPortrait";
import { CREATURES, fishValue, pickCreature, pickSummitCreature, rollCreatureSize } from "./species";
import { canClimbAt, clampExtraWater, completeFavor, EMPTY_TRAIL, expeditionHeight, extraLakeAt, featherCapacity, findWalkPath, HOME, MAP_BOUNDS, nearLake, shellCount, SUMMIT_LAKE, trailStickers, uphillGrade, VISITORS, zoneAt, type Lake, type Point, type Visitor } from "./exploration";
import { buildLeafGlider, buildTrailScenery } from "./trailScenery";
import TrailDialogue from "./TrailDialogue";
import { chooseGame } from "./duels/pool";
import { ADVANTAGES, BAIT, buySupplies, duelRecordFor, settleDuel, spendAdvantage, type Duel, type Outcome } from "./duels/rules";
import {
  ADVANTAGE_IDS,
  ALBUM_SLOT_COUNT,
  BACKUP_SAVE_KEY,
  DEFAULT_SETTINGS,
  EMPTY_DUELS,
  LEGACY_SAVE_KEYS,
  SAVE_KEY,
  loadSavedGame,
  writeSavedGame,
  type AdvantageId,
  type Creature,
  type GameSettings,
  type JournalPhoto,
  type Rarity,
  type SavedGame,
} from "./save";

// ══════════════════════════════════════════════════════════════
// TYPES
// ══════════════════════════════════════════════════════════════

type Phase = "idle"|"charging"|"casting"|"fishing"|"bite"|"challenge"|"caught"|"snapping"|"developing";

interface P3 { x:number; y:number; z:number; vx:number; vy:number; vz:number; life:number; maxLife:number; r:number; g:number; b:number; sz:number; type:string; trailPhase?:number; trailCurv?:number; trailTargetX?:number; trailTargetZ?:number; }
interface FT { wx:number; wy:number; wz:number; vy:number; text:string; color:string; life:number; maxLife:number; scale:number; sx:number; sy:number; element:HTMLDivElement|null }
interface GS {
  phase:Phase; time:number;
  chargeLevel:number; chargeStartTime:number; castAnimT:number; bobberLanded:boolean;
  biteTimer:number; biteDelay:number; biteWindow:number;
  currentCreature:Creature|null; currentSizeCm:number; creatureT:number;
  flashAlpha:number; shakeAmt:number; snapTriggered:boolean;
  particles:P3[]; floatTexts:FT[];
  slash:{x:number;z:number;dir:number;life:number;maxLife:number}|null;
  mouseDown:boolean;
}

// ══════════════════════════════════════════════════════════════
// CATALOG
// ══════════════════════════════════════════════════════════════

const RC:Record<Rarity,string> = { common:"#7ec88a", rare:"#5ab4e0", legendary:"#c880f0" };
const RL:Record<Rarity,string> = { common:"Common", rare:"★ Rare", legendary:"✦ LEGENDARY" };
const RARITY_ORDER = ["common","rare","legendary"] as const;

// ══════════════════════════════════════════════════════════════
// STORE
// ══════════════════════════════════════════════════════════════

interface ShopItem { id:string; name:string; desc:string; icon:string; cost:number; owned?:boolean; }
const SHOP_ITEMS:ShopItem[]=[
  {id:"lucky_lure",   name:"Lucky Lure",   icon:"🎣", cost:15,  desc:"Increases rare fish odds."},
  {id:"comfy_chair",  name:"Comfy Chair",  icon:"🪑", cost:30,  desc:"Bite window lasts 50% longer."},
  {id:"bigger_net",   name:"Bigger Net",   icon:"🥅", cost:50,  desc:"Reel zone is slightly wider."},
  {id:"night_lamp",   name:"Night Lamp",   icon:"🏮", cost:40,  desc:"Brighter campfire at night."},
  {id:"ancient_rod",  name:"Ancient Rod",  icon:"⚱️", cost:100, desc:"Legendary fish appear more often."},
  {id:"cozy_blanket", name:"Cozy Blanket", icon:"🧣", cost:20,  desc:"Fish bite 20% sooner while you stay cozy."},
];
const itemName = (id:string) => SHOP_ITEMS.find(item=>item.id===id)?.name ?? id;
const rollBiteDelay = (blanket:boolean,baited:boolean) =>
  (5+Math.random()*25)*(blanket?0.8:1)*(baited?BAIT.waitMultiplier:1);

// ══════════════════════════════════════════════════════════════
// AUDIO ENGINE
// ══════════════════════════════════════════════════════════════

function mkAudio() {
  let actx:AudioContext|null=null;
  let masterGain:GainNode|null=null;
  let sfxGain:GainNode|null=null;
  let ambienceGain:GainNode|null=null;
  let musicGain:GainNode|null=null;
  let volumes={master:0.72,music:0.6,sfx:0.78,ambience:0.34,muted:false};
  let waterSounds=true;
  let disposed=false;
  let ambientTimer:ReturnType<typeof setTimeout>|null=null;
  const cx=()=>{
    if(!actx){
      actx=new (window.AudioContext||(window as any).webkitAudioContext)();
      if(actx.state==="suspended") void actx.resume();
      masterGain=actx.createGain(); sfxGain=actx.createGain(); ambienceGain=actx.createGain(); musicGain=actx.createGain();
      masterGain.connect(actx.destination); sfxGain.connect(masterGain); ambienceGain.connect(masterGain); musicGain.connect(masterGain);
      setVolumes(volumes);
    }
    return actx;
  };
  const setVolumes=(next:Partial<typeof volumes>)=>{
    volumes={...volumes,...next};
    if(masterGain&&sfxGain&&ambienceGain&&musicGain){
      masterGain.gain.value=volumes.muted?0:volumes.master;
      sfxGain.gain.value=volumes.sfx;
      ambienceGain.gain.value=volumes.ambience;
      musicGain.gain.value=volumes.music;
    }
  };
  const O=(f:number,type:OscillatorType,dur:number,vol:number,fEnd?:number,dl=0)=>{
    const c=cx(),o=c.createOscillator(),g=c.createGain();
    o.type=type; o.frequency.setValueAtTime(f,c.currentTime+dl);
    if(fEnd) o.frequency.exponentialRampToValueAtTime(fEnd,c.currentTime+dl+dur);
    g.gain.setValueAtTime(vol,c.currentTime+dl); g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+dl+dur);
    o.connect(g); g.connect(sfxGain!); o.start(c.currentTime+dl); o.stop(c.currentTime+dl+dur);
  };
  const N=(dur:number,freq:number,q:number,vol:number,ft:BiquadFilterType="bandpass",dl=0,destination?:GainNode|null)=>{
    const c=cx(),sz=Math.floor(c.sampleRate*dur),buf=c.createBuffer(1,sz,c.sampleRate);
    const d=buf.getChannelData(0); for(let i=0;i<sz;i++) d[i]=Math.random()*2-1;
    const src=c.createBufferSource(),flt=c.createBiquadFilter(),g=c.createGain();
    src.buffer=buf; flt.type=ft; flt.frequency.value=freq; flt.Q.value=q;
    g.gain.setValueAtTime(vol,c.currentTime+dl); g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+dl+dur);
    src.connect(flt); flt.connect(g); g.connect(destination??sfxGain!); src.start(c.currentTime+dl);
  };
  let ambRunning=false;
  const startAmbient=()=>{
    if(ambRunning) return; ambRunning=true;
    const c=cx();
    [174.6,220,261.6].forEach(f=>{
      const o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();
      o.type="sine"; o.frequency.value=f; fl.type="lowpass"; fl.frequency.value=380;
      g.gain.value=0.014; o.connect(fl); fl.connect(g); g.connect(musicGain!); o.start();
    });
    const crackle=()=>{
      if(disposed) return;
      N(0.025,3000+Math.random()*2000,0.3,0.007,"highpass",0,ambienceGain);
      ambientTimer=setTimeout(crackle,100+Math.random()*450);
    };
    ambientTimer=setTimeout(crackle,1200);
  };
  return {
    startAmbient,
    setVolumes,
    dispose:()=>{
      disposed=true;
      if(ambientTimer!==null) clearTimeout(ambientTimer);
      if(actx) void actx.close();
    },
    playCast:()=>{ O(130,"sine",0.38,0.22,48); N(0.2,700,0.3,0.06,"highpass"); },
    playSplash:()=>{ if(waterSounds){ N(0.14,2600,0.4,0.45); N(0.22,800,0.7,0.14); } },
    playBite:()=>{ [0,0.07,0.14].forEach((dl,i)=>O(880+i*220,"sine",0.1,0.18,undefined,dl)); },
    playShutter:()=>{ N(0.022,4000,0.2,0.7,"highpass"); O(80,"sawtooth",0.38,0.12,28,0.03); },
    playPageTurn:()=>{ N(0.24,3500,0.5,0.13,"highpass"); },
    playReel:()=>{ O(440,"square",0.04,0.06); },
    playSuccess:()=>{ [440,550,660].forEach((f,i)=>O(f,"triangle",0.24,0.13,undefined,i*0.1)); },
    playLegendary:()=>{ [523,659,784,1047].forEach((f,i)=>O(f,"sine",0.32,0.15,undefined,i*0.12)); },
    playMiss:()=>{ O(200,"square",0.16,0.07,100); },
    playDuel:(cue:"vs"|"win"|"lose"|"steal"|"impact", rarity:Rarity="common")=>{
      if(disposed||volumes.muted||!volumes.master||!volumes.sfx) return;
      if(cue==="vs"){
        const root=rarity==="legendary"?261.63:rarity==="rare"?293.66:329.63;
        [1,1.5,2].forEach((ratio,i)=>O(root*ratio,i===0?"square":"triangle",.2,.105,undefined,i*.075));
      } else if(cue==="win"){
        [392,493.88,587.33,783.99].forEach((f,i)=>O(f,"triangle",.3,.13,undefined,i*.075));
        if(waterSounds) N(.15,1700,.65,.055);
      } else if(cue==="lose"){
        [329.63,261.63,196].forEach((f,i)=>O(f,"triangle",.2,.11,f*.82,i*.1));
        if(waterSounds) N(.18,950,.7,.07,"bandpass",.16);
      } else if(cue==="steal"){
        O(392,"square",.105,.07,196,.32);
        O(784,"sine",.16,.12,1100,.41);
      } else {
        O(125,"triangle",.15,.18,43);
        N(.075,950,.85,.11);
      }
    },
    playSticker:()=>{ O(660,"sine",0.08,0.1); },
    setWaterSounds:(enabled:boolean)=>{ waterSounds=enabled; },
  };
}

// ══════════════════════════════════════════════════════════════
// DAY / NIGHT CYCLE
// ══════════════════════════════════════════════════════════════

type RGB3 = [number,number,number];
function lerp3(a:number,b:number,t:number){return a+(b-a)*t;}
function lerpRGB(a:RGB3,b:RGB3,t:number):RGB3{return[lerp3(a[0],b[0],t),lerp3(a[1],b[1],t),lerp3(a[2],b[2],t)];}
function hexToRGB3(h:number):RGB3{return[(h>>16)&255,(h>>8)&255,h&255];}
function rgb3Hex([r,g,b]:RGB3):number{return((r|0)<<16)|((g|0)<<8)|(b|0);}
interface DayKF {
  t:number;sTop:RGB3;sUp:RGB3;sMid:RGB3;sBot:RGB3;
  ambC:RGB3;ambI:number;hemiSky:RGB3;hemiGround:RGB3;hemiI:number;
  sunC:RGB3;sunI:number;sx:number;sy:number;sz:number;
  fogC:RGB3;fogD:number;waterC:RGB3;starOp:number;exposure:number;foam:number;caustics:number;glint:number;
  mist:number;rays:number;fireflies:number;lantern:number;pollen:number;leafGlow:number;clouds:number;
  sunDisc:number;moonDisc:number;
  moonX:number;moonY:number;moonZ:number;
  shadowRadius:number;
}

const DAY_KF:DayKF[]=[
  {t:0.000,sTop:[8,17,42],sUp:[13,29,63],sMid:[27,48,81],sBot:[48,68,92],ambC:[80,111,163],ambI:0.9,hemiSky:[53,81,139],hemiGround:[38,48,55],hemiI:0.56,sunC:[162,190,255],sunI:0.22,sx:-10,sy:13,sz:-4,fogC:[26,42,70],fogD:0.010,waterC:[22,54,82],starOp:1,exposure:0.98,foam:0.34,caustics:0.06,glint:0.38,mist:0.25,rays:0,fireflies:1,lantern:1,pollen:0,leafGlow:0,clouds:0.05,sunDisc:0,moonDisc:1,moonX:-12,moonY:5,moonZ:8,shadowRadius:1.8},
  {t:0.250,sTop:[42,47,92],sUp:[111,101,145],sMid:[224,145,139],sBot:[255,194,156],ambC:[246,163,139],ambI:0.78,hemiSky:[157,163,207],hemiGround:[94,73,73],hemiI:0.53,sunC:[255,173,128],sunI:1.7,sx:-16,sy:7,sz:-8,fogC:[231,169,158],fogD:0.016,waterC:[184,166,141],starOp:0.22,exposure:1.05,foam:0.68,caustics:0.16,glint:0.46,mist:1,rays:0.6,fireflies:0.12,lantern:0.72,pollen:0.08,leafGlow:0.36,clouds:0.24,sunDisc:0.95,moonDisc:0.28,moonX:-18,moonY:5,moonZ:-12,shadowRadius:2.6},
  {t:0.380,sTop:[39,103,177],sUp:[91,162,213],sMid:[165,207,225],sBot:[203,220,207],ambC:[207,236,211],ambI:0.84,hemiSky:[151,204,231],hemiGround:[88,119,72],hemiI:0.64,sunC:[255,232,190],sunI:1.9,sx:-10,sy:17,sz:-8,fogC:[139,185,185],fogD:0.009,waterC:[77,154,164],starOp:0,exposure:1.1,foam:0.5,caustics:0.36,glint:0.52,mist:0.08,rays:0.32,fireflies:0,lantern:0.1,pollen:1,leafGlow:0.92,clouds:0.52,sunDisc:1,moonDisc:0,moonX:-14,moonY:-5,moonZ:-15,shadowRadius:1.2},
  {t:0.500,sTop:[38,109,199],sUp:[101,176,228],sMid:[175,217,236],sBot:[203,226,216],ambC:[230,246,231],ambI:0.92,hemiSky:[176,218,242],hemiGround:[101,130,81],hemiI:0.72,sunC:[255,250,228],sunI:2.2,sx:5,sy:27,sz:-8,fogC:[163,205,212],fogD:0.006,waterC:[72,151,190],starOp:0,exposure:1.08,foam:0.58,caustics:0.65,glint:0.82,mist:0,rays:0.12,fireflies:0,lantern:0.08,pollen:0.3,leafGlow:0.54,clouds:0.42,sunDisc:1,moonDisc:0,moonX:6,moonY:-18,moonZ:-10,shadowRadius:0.8},
  {t:0.650,sTop:[51,68,117],sUp:[142,132,160],sMid:[232,164,122],sBot:[255,197,132],ambC:[255,188,142],ambI:0.77,hemiSky:[218,170,137],hemiGround:[101,84,67],hemiI:0.59,sunC:[255,184,112],sunI:1.9,sx:16,sy:12,sz:6,fogC:[207,150,122],fogD:0.012,waterC:[113,139,145],starOp:0,exposure:1.06,foam:0.48,caustics:0.32,glint:0.62,mist:0.22,rays:0.46,fireflies:0.18,lantern:0.38,pollen:0.55,leafGlow:0.67,clouds:0.45,sunDisc:1,moonDisc:0,moonX:18,moonY:-6,moonZ:3,shadowRadius:2.8},
  {t:0.750,sTop:[30,36,89],sUp:[101,77,136],sMid:[205,136,135],sBot:[243,168,122],ambC:[235,145,159],ambI:0.61,hemiSky:[130,115,176],hemiGround:[72,63,83],hemiI:0.47,sunC:[255,144,116],sunI:1.15,sx:20,sy:6,sz:8,fogC:[116,83,132],fogD:0.014,waterC:[64,91,129],starOp:0.2,exposure:0.98,foam:0.4,caustics:0.2,glint:0.48,mist:0.48,rays:0.12,fireflies:0.62,lantern:0.82,pollen:0.18,leafGlow:0.12,clouds:0.22,sunDisc:0.88,moonDisc:0.32,moonX:16,moonY:5,moonZ:8,shadowRadius:2.2},
  {t:0.875,sTop:[8,16,40],sUp:[14,30,64],sMid:[29,51,84],sBot:[49,68,92],ambC:[81,111,162],ambI:0.9,hemiSky:[55,82,141],hemiGround:[39,48,56],hemiI:0.56,sunC:[161,190,255],sunI:0.2,sx:-8,sy:15,sz:-5,fogC:[25,41,69],fogD:0.010,waterC:[20,51,78],starOp:1,exposure:0.98,foam:0.34,caustics:0.06,glint:0.38,mist:0.28,rays:0,fireflies:1,lantern:1,pollen:0,leafGlow:0,clouds:0.05,sunDisc:0,moonDisc:1,moonX:8,moonY:5,moonZ:12,shadowRadius:1.8},
  {t:1.000,sTop:[8,17,42],sUp:[13,29,63],sMid:[27,48,81],sBot:[48,68,92],ambC:[80,111,163],ambI:0.9,hemiSky:[53,81,139],hemiGround:[38,48,55],hemiI:0.56,sunC:[162,190,255],sunI:0.22,sx:-10,sy:13,sz:-4,fogC:[26,42,70],fogD:0.010,waterC:[22,54,82],starOp:1,exposure:0.98,foam:0.34,caustics:0.06,glint:0.38,mist:0.25,rays:0,fireflies:1,lantern:1,pollen:0,leafGlow:0,clouds:0.05,sunDisc:0,moonDisc:1,moonX:-12,moonY:5,moonZ:8,shadowRadius:1.8},
];
const WATER_RIM_HIGHLIGHT=new THREE.Color(0xc3f1de);
const CLOUD_NEUTRAL=new THREE.Color(0xffffff);

export function getDayState(t:number){
  let lo=DAY_KF[0],hi=DAY_KF[DAY_KF.length-1];
  for(let i=0;i<DAY_KF.length-1;i++){if(t>=DAY_KF[i].t&&t<=DAY_KF[i+1].t){lo=DAY_KF[i];hi=DAY_KF[i+1];break;}}
  const linear=(hi.t===lo.t)?0:Math.max(0,Math.min(1,(t-lo.t)/(hi.t-lo.t)));
  const f=linear*linear*(3-2*linear);
  const lr=(a:RGB3,b:RGB3)=>lerpRGB(a,b,f);
  const ln=(a:number,b:number)=>lerp3(a,b,f);
  const sTop=lr(lo.sTop,hi.sTop),sUp=lr(lo.sUp,hi.sUp),sMid=lr(lo.sMid,hi.sMid),sBot=lr(lo.sBot,hi.sBot);
  const sunC=lr(lo.sunC,hi.sunC);
  const sunDisc=ln(lo.sunDisc,hi.sunDisc),moonDisc=ln(lo.moonDisc,hi.moonDisc);
  return{
    skyTop:rgb3Hex(sTop),skyUp:rgb3Hex(sUp),skyMid:rgb3Hex(sMid),skyBot:rgb3Hex(sBot),
    starOp:ln(lo.starOp,hi.starOp),
    ambCol:rgb3Hex(lr(lo.ambC,hi.ambC)), ambInt:ln(lo.ambI,hi.ambI),
    hemiSky:rgb3Hex(lr(lo.hemiSky,hi.hemiSky)),hemiGround:rgb3Hex(lr(lo.hemiGround,hi.hemiGround)),hemiInt:ln(lo.hemiI,hi.hemiI),
    sunCol:rgb3Hex(lr(lo.sunC,hi.sunC)), sunInt:ln(lo.sunI,hi.sunI),
    sunX:ln(lo.sx,hi.sx), sunY:ln(lo.sy,hi.sy), sunZ:ln(lo.sz,hi.sz),
    fogCol:rgb3Hex(lr(lo.fogC,hi.fogC)),fogDensity:ln(lo.fogD,hi.fogD),
    waterCol:rgb3Hex(lr(lo.waterC,hi.waterC)),exposure:ln(lo.exposure,hi.exposure),
    foam:ln(lo.foam,hi.foam),caustics:ln(lo.caustics,hi.caustics),glint:ln(lo.glint,hi.glint),
    mist:ln(lo.mist,hi.mist),rays:ln(lo.rays,hi.rays),fireflies:ln(lo.fireflies,hi.fireflies),
    lantern:ln(lo.lantern,hi.lantern),pollen:ln(lo.pollen,hi.pollen),leafGlow:ln(lo.leafGlow,hi.leafGlow),clouds:ln(lo.clouds,hi.clouds),
    sunDisc,moonDisc,shadowRadius:ln(lo.shadowRadius,hi.shadowRadius),
    moonX:ln(lo.moonX,hi.moonX),moonY:ln(lo.moonY,hi.moonY),moonZ:ln(lo.moonZ,hi.moonZ),
  };
}

// ══════════════════════════════════════════════════════════════
// SCENE CONSTANTS
// ══════════════════════════════════════════════════════════════

// Character starts on the land clearing beside the dock, facing toward the pond.
const ROD_TIP    = new THREE.Vector3(0.6, 3.5, -4.2);
const POND_SHAPE_POINTS:[number,number][] = [
  [7,1.5],[7.5,-1],[6.5,-4],[5,-7.5],[2.5,-10.5],[0,-12.5],[-3,-13],
  [-6,-12],[-8,-9.5],[-9,-6],[-8.5,-2.5],[-7,0],[-4.5,2],[-1,3],[3,3],[6,2],
];
const POND_MIN_X = -8, POND_MAX_X = 7, POND_MIN_Z = -12, POND_MAX_Z = 0;
const SHORE_BOUNDS={minX:-8.2,maxX:7.6,minZ:-10.8,maxZ:5.4};
const FISH_LINE_MAX_DISTANCE=28.0; // long enough to walk far from the pond before the line snaps
function isDockArea(x:number,z:number,pad=0){
  return x>=-1.45-pad && x<=1.45+pad && z>=-1.75-pad && z<=2.85+pad;
}
function isNearTent():boolean {
  return Math.hypot(CHAR_POS.x+7.2,CHAR_POS.z-3.0)<=4.2;
}
function pointInPolygon(x:number,z:number,poly:[number,number][]) {
  const ptX=x;
  const ptY=-z;
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [xi,zi]=poly[i];
    const [xj,zj]=poly[j];
    const yi=-zi;
    const yj=-zj;
    const intersect = ((yi>ptY)!=(yj>ptY)) && (ptX < ((xj-xi)*(ptY-yi)/(yj-yi))+xi);
    if(intersect) inside=!inside;
  }
  return inside;
}
function nearestPointOnSegment(px:number,py:number,x1:number,y1:number,x2:number,y2:number){
  const dx=x2-x1;
  const dy=y2-y1;
  const l2=dx*dx+dy*dy;
  if(l2===0) return {x:x1,y:y1};
  const t=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/l2));
  return {x:x1+t*dx,y:y1+t*dy};
}
function distanceToPondBoundary(x:number,z:number){
  const px=x;
  const py=-z;
  let best=Infinity;
  for(let i=0,j=POND_SHAPE_POINTS.length-1;i<POND_SHAPE_POINTS.length;j=i++){
    const [xi,zi]=POND_SHAPE_POINTS[i];
    const [xj,zj]=POND_SHAPE_POINTS[j];
    const a={x:xi,y:-zi};
    const b={x:xj,y:-zj};
    const nearest=nearestPointOnSegment(px,py,a.x,a.y,b.x,b.y);
    const dx=px-nearest.x;
    const dy=py-nearest.y;
    best=Math.min(best,Math.hypot(dx,dy));
  }
  return best;
}
function clampToPond(x:number,z:number){
  if(pointInPolygon(x,z,POND_SHAPE_POINTS)) return {x,z};
  const px=x;
  const py=-z;
  let best={x:0,y:0,dist:Infinity};
  for(let i=0,j=POND_SHAPE_POINTS.length-1;i<POND_SHAPE_POINTS.length;j=i++){
    const [xi,zi]=POND_SHAPE_POINTS[i];
    const [xj,zj]=POND_SHAPE_POINTS[j];
    const a={x:xi,y:-zi};
    const b={x:xj,y:-zj};
    const nearest=nearestPointOnSegment(px,py,a.x,a.y,b.x,b.y);
    const dx=px-nearest.x;
    const dy=py-nearest.y;
    const dist=dx*dx+dy*dy;
    if(dist<best.dist){ best={x:nearest.x,y:nearest.y,dist}; }
  }
  return {x:best.x, z:-best.y};
}
function clampToWater(x:number,z:number){
  const target=pointInPolygon(x,z,POND_SHAPE_POINTS)?{x,z}:clampToPond(x,z);
  const margin=0.6;
  const distToEdge=distanceToPondBoundary(target.x,target.z);
  if(distToEdge>=margin) return target;
  const centerX=0;
  const centerZ=-5;
  const dx=target.x-centerX;
  const dz=target.z-centerZ;
  const len=Math.hypot(dx,dz);
  if(len<0.0001) return target;
  const move=margin-distToEdge;
  return {x:target.x - dx/len*move, z:target.z - dz/len*move};
}
function getTerrainHeight(x:number,z:number){
  const PCX=0, PCZ=-6, PRX=9.2, PRZ=7.2;
  const ex=(x-PCX)/PRX, ez=(z-PCZ)/PRZ;
  const eld=Math.sqrt(ex*ex+ez*ez);
  const base=Math.sin(x*0.21)*0.9+Math.cos(z*0.17)*0.7+Math.sin(x*0.48+z*0.35)*0.35;
  let y:number;
  if(eld<1.0){
    y=-0.08;
  } else if(eld<1.38){
    const t=Math.max(0,Math.min(1,(eld-1.0)/0.38));
    const te=t*t*(3-2*t);
    y=-0.08*(1-te)+base*te;
  } else {
    y=base;
  }
  return expeditionHeight(x,z,y);
}
const CHAR_FOOT_HEIGHT=0.48;
const CHAR_POS   = new THREE.Vector3(-2.2, getTerrainHeight(-2.2,3.0)-CHAR_FOOT_HEIGHT, 3.0);

// ══════════════════════════════════════════════════════════════
// THREE.JS SCENE BUILDER
// ══════════════════════════════════════════════════════════════

type SceneObjects = ReturnType<typeof buildScene>;

// Pond shape (pondPts) spans x≈-9..7, z≈-13..3 → centre ~(0,-5), rx≈9, rz≈8
function inPondXZ(x:number,z:number,pad=0){
  if(pad===0) return pointInPolygon(x,z,POND_SHAPE_POINTS);
  return (x/(9+pad))**2+((z+5)/(8+pad))**2<1;
}
function onLand(x:number,z:number,pad=2){ return !inPondXZ(x,z,pad) || isDockArea(x,z,pad); }
function isShoreArea(x:number,z:number,pad=0.35){
  if(inPondXZ(x,z,pad) && !isDockArea(x,z,pad)) return false;
  return x>=SHORE_BOUNDS.minX && x<=SHORE_BOUNDS.maxX && z>=SHORE_BOUNDS.minZ && z<=SHORE_BOUNDS.maxZ;
}
function clampToShore(x:number,z:number){
  return {
    x:Math.max(SHORE_BOUNDS.minX,Math.min(SHORE_BOUNDS.maxX,x)),
    z:Math.max(SHORE_BOUNDS.minZ,Math.min(SHORE_BOUNDS.maxZ,z)),
  };
}
function clampToMap(x:number,z:number){
  return {
    x:Math.max(MAP_BOUNDS.minX,Math.min(MAP_BOUNDS.maxX,x)),
    z:Math.max(MAP_BOUNDS.minZ,Math.min(MAP_BOUNDS.maxZ,z)),
  };
}

function clearGround(sc:SceneObjects| null,x:number,z:number,y:number) {
  if(sc?.trail.walls.some(b=>x>b.min.x-.26&&x<b.max.x+.26&&z>b.min.z-.26&&z<b.max.z+.26&&y+1.4>b.min.y&&y<b.max.y)) return false;
  return !sc?.worldColliders.some(c=>Math.abs(c.x-x)<c.radius+.34&&Math.abs(c.z-z)<c.radius+.34&&
    (c.x<10||y<getTerrainHeight(c.x,c.z)+2.6)&&Math.hypot(x-c.x,z-c.z)<c.radius+.34);
}
function supportHeight(sc:SceneObjects|null,x:number,z:number,foot:number) {
  let height=getTerrainHeight(x,z);
  const dockTop=getTerrainHeight(0,2.6);
  if(x>=-1.3&&x<=1.3&&z>=-0.18&&z<=2.81&&foot>=dockTop-.075) height=Math.max(height,dockTop);
  for(const b of sc?.trail.platforms??[]){
    if(x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z&&foot>=b.max.y-.075)height=Math.max(height,b.max.y);
  }
  return height;
}
function canGroundStep(sc:SceneObjects|null,from:Point,to:Point,climbing=false,foot=-Infinity) {
  const [x,z]=to;
  if(extraLakeAt(x,z,-.045)||!onLand(x,z,0)||!clearGround(sc,x,z,supportHeight(sc,x,z,foot))) return false;
  if(x<=10&&from[0]<=10) return true;
  const grade=uphillGrade(from,to,getTerrainHeight);
  return climbing?(grade<4.65&&grade>-2.8):Math.abs(grade)<.93;
}

function buildScene(container:HTMLDivElement) {
  const W=window.innerWidth, H=window.innerHeight;
  const worldColliders:{x:number;z:number;radius:number}[]=[];
  const cameraOccluders:THREE.Object3D[]=[];
  const contactShadowSpots:{x:number;z:number;radiusX:number;radiusZ:number}[]=[];
  const addGroundContact=(x:number,z:number,radiusX:number,radiusZ=radiusX)=>{
    contactShadowSpots.push({x,z,radiusX,radiusZ});
  };
  const renderer=new THREE.WebGLRenderer({ antialias:true, alpha:true, preserveDrawingBuffer:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(W,H);
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.08;
  container.appendChild(renderer.domElement);
  Object.assign(renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"auto"});

  const scene=new THREE.Scene();
  scene.fog=new THREE.FogExp2(0x8bb9b8,0.009);

  const camera=new THREE.PerspectiveCamera(52,W/H,0.1,300);
  camera.position.set(0,15,22);
  camera.lookAt(0,0,-3);
  scene.add(camera);

  const starField=new THREE.Group();
  const starPositions:number[]=[];
  const starColors:number[]=[];
  for(let i=0;i<220;i++){
    const radius=120+Math.random()*140;
    const theta=Math.random()*Math.PI*2;
    const phi=Math.acos(2*Math.random()-1);
    const x=radius*Math.sin(phi)*Math.cos(theta);
    const y=radius*Math.cos(phi);
    const z=radius*Math.sin(phi)*Math.sin(theta);
    starPositions.push(x,y,z);
    const brightness=0.7+Math.random()*0.3;
    starColors.push(brightness,brightness,brightness);
  }
  const starGeo=new THREE.BufferGeometry();
  starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPositions,3));
  starGeo.setAttribute("color",new THREE.Float32BufferAttribute(starColors,3));
  const starMat=new THREE.PointsMaterial({
    size:0.28,
    transparent:true,
    opacity:0.95,
    vertexColors:true,
    depthWrite:false,
    sizeAttenuation:true,
  });
  const starPoints=new THREE.Points(starGeo,starMat);
  starPoints.renderOrder=-1;
  starPoints.frustumCulled=false;
  starField.add(starPoints);
  scene.add(starField);

  const skyUniforms={
    uSkyTop:{value:new THREE.Color()},
    uSkyUp:{value:new THREE.Color()},
    uSkyMid:{value:new THREE.Color()},
    uSkyBot:{value:new THREE.Color()},
    uSunDirection:{value:new THREE.Vector3(0,1,0)},
    uSunColor:{value:new THREE.Color(0xffe8be)},
    uSunGlow:{value:0},
    uMoonDirection:{value:new THREE.Vector3(0,1,0)},
    uMoonGlow:{value:0},
  };
  const skyMaterial=new THREE.ShaderMaterial({
    uniforms:skyUniforms,
    vertexShader:`varying vec3 vWorldDirection;
      void main(){
        vec4 worldPosition=modelMatrix*vec4(position,1.0);
        vWorldDirection=normalize(worldPosition.xyz);
        gl_Position=projectionMatrix*viewMatrix*worldPosition;
      }`,
    fragmentShader:`uniform vec3 uSkyTop;
      uniform vec3 uSkyUp;
      uniform vec3 uSkyMid;
      uniform vec3 uSkyBot;
      uniform vec3 uSunDirection;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      uniform vec3 uMoonDirection;
      uniform float uMoonGlow;
      varying vec3 vWorldDirection;
      void main(){
        vec3 direction=normalize(vWorldDirection);
        float height=direction.y;
        vec3 color=mix(uSkyBot,uSkyMid,smoothstep(-0.12,0.18,height));
        color=mix(color,uSkyUp,smoothstep(0.18,0.58,height));
        color=mix(color,uSkyTop,smoothstep(0.58,0.98,height));
        float sunHalo=pow(max(dot(direction,normalize(uSunDirection)),0.0),180.0)*uSunGlow;
        float moonHalo=pow(max(dot(direction,normalize(uMoonDirection)),0.0),240.0)*uMoonGlow;
        color+=uSunColor*sunHalo*0.22+vec3(0.42,0.58,0.82)*moonHalo*0.15;
        gl_FragColor=vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side:THREE.BackSide,
    depthWrite:false,
    toneMapped:false,
  });
  const skyDome=new THREE.Mesh(new THREE.SphereGeometry(220,48,32),skyMaterial);
  skyDome.renderOrder=-2;
  skyDome.frustumCulled=false;
  scene.add(skyDome);
  const discCanvas=document.createElement("canvas");
  discCanvas.width=discCanvas.height=64;
  const discContext=discCanvas.getContext("2d")!;
  const discGradient=discContext.createRadialGradient(32,32,14,32,32,32);
  discGradient.addColorStop(0,"rgba(255,255,255,1)");
  discGradient.addColorStop(0.62,"rgba(255,255,255,0.94)");
  discGradient.addColorStop(1,"rgba(255,255,255,0)");
  discContext.fillStyle=discGradient;
  discContext.fillRect(0,0,64,64);
  const discTexture=new THREE.CanvasTexture(discCanvas);
  discTexture.colorSpace=THREE.SRGBColorSpace;
  const sunDisc=new THREE.Sprite(new THREE.SpriteMaterial({map:discTexture,color:0xffe2b8,transparent:true,opacity:0,depthWrite:false,toneMapped:false,fog:false,depthTest:true}));
  sunDisc.scale.set(0.4,0.4,1);
  sunDisc.renderOrder=10;
  sunDisc.frustumCulled=false;
  scene.add(sunDisc);
  const moonDisc=new THREE.Sprite(new THREE.SpriteMaterial({map:discTexture,color:0xe1efff,transparent:true,opacity:0,depthWrite:false,toneMapped:false,fog:false,depthTest:true}));
  moonDisc.scale.set(0.32,0.32,1);
  moonDisc.renderOrder=10;
  moonDisc.frustumCulled=false;
  scene.add(moonDisc);

  const cloudShape=new THREE.Shape();
  cloudShape.moveTo(-2.8,-0.1);cloudShape.lineTo(-2.2,0.28);cloudShape.lineTo(-1.25,0.2);
  cloudShape.lineTo(-0.65,0.78);cloudShape.lineTo(0.1,0.3);cloudShape.lineTo(0.95,0.56);
  cloudShape.lineTo(1.55,0.15);cloudShape.lineTo(2.6,0.05);cloudShape.lineTo(2.25,-0.25);
  cloudShape.lineTo(-2.35,-0.3);cloudShape.closePath();
  const cloudGeometry=new THREE.ShapeGeometry(cloudShape);
  const cloudMaterials=[0,1,2].map(()=>new THREE.MeshBasicMaterial({
    color:0xf7eee4,transparent:true,opacity:0.12,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,
  }));
  const makeSkyCloud=(x:number,y:number,z:number,scale:number,index:number)=>{
    const direction=new THREE.Vector3(x,y,z).normalize();
    const cloud=new THREE.Mesh(cloudGeometry,cloudMaterials[index]);
    cloud.position.copy(direction).multiplyScalar(92);
    cloud.lookAt(0,0,0);
    cloud.scale.setScalar(scale);
    cloud.renderOrder=1;
    scene.add(cloud);
    return cloud;
  };
  const skyClouds=[
    makeSkyCloud(-0.72,0.34,-0.6,1.4,0),
    makeSkyCloud(0.15,0.46,-0.87,1.05,1),
    makeSkyCloud(0.82,0.29,0.48,0.82,2),
  ];

  // ── Orbit controls ────────────────────────────────────────
  const controls=new OrbitControls(camera, container);
  controls.mouseButtons={ LEFT:null as any, MIDDLE:THREE.MOUSE.DOLLY, RIGHT:THREE.MOUSE.ROTATE };
  controls.touches={ ONE:THREE.TOUCH.ROTATE, TWO:THREE.TOUCH.DOLLY_ROTATE };
  controls.enableDamping=true; controls.dampingFactor=0.08;
  controls.minDistance=6; controls.maxDistance=28;
  controls.minPolarAngle=0.12; controls.maxPolarAngle=Math.PI*0.44;
  controls.target.set(0,0,-3);

  // ── Lights (animated by day/night cycle) ──────────────────
  const ambientLight=new THREE.AmbientLight(0xcfead3,0.84);
  scene.add(ambientLight);
  const sun=new THREE.DirectionalLight(0xffe8be,1.9);
  sun.position.set(-10,17,-8); sun.castShadow=true; sun.shadow.bias=-0.0001; sun.shadow.normalBias=0.01;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.near=0.1; sun.shadow.camera.far=100;
  sun.shadow.camera.left=-36; sun.shadow.camera.right=36; sun.shadow.camera.top=36; sun.shadow.camera.bottom=-36;
  scene.add(sun);
  const hemiLight=new THREE.HemisphereLight(0x97ccee,0x587748,0.64);
  scene.add(hemiLight);

  const fm=(c:number,flat=true)=>new THREE.MeshLambertMaterial({color:c,flatShading:flat});
  const canopyBases=[0x253f2b,0x1d3526,0x172d22,0x13271f];
  const canopyMaterials=canopyBases.map(color=>new THREE.MeshLambertMaterial({
    color:0xffffff,vertexColors:true,flatShading:true,emissive:new THREE.Color(0x527746),emissiveIntensity:0.04,
  }));
  const treeWindTime={value:0};
  canopyMaterials.forEach(material=>{
    material.onBeforeCompile=shader=>{
      shader.uniforms.uTreeWindTime=treeWindTime;
      shader.vertexShader=shader.vertexShader
        .replace("#include <common>","#include <common>\nuniform float uTreeWindTime;")
        .replace("#include <begin_vertex>","#include <begin_vertex>\ntransformed.x += sin(uTreeWindTime * 0.42 + modelMatrix[3].x * 0.25 + modelMatrix[3].z * 0.14 + position.y * 1.7) * max(position.y, 0.0) * 0.0035;");
    };
    material.customProgramCacheKey=()=>"film-n-fish-canopy-wind-v1";
  });

  // ── Terrain (organic valley floor) ───────────────────────
  // Pond centre & radii used for slope math
  const PCX=0, PCZ=-6, PRX=9.2, PRZ=7.2;
  const terrGeo=new THREE.PlaneGeometry(140,118,140,118);
  terrGeo.rotateX(-Math.PI/2);
  terrGeo.translate(20,0,-15);
  const tp=terrGeo.attributes.position as THREE.BufferAttribute;
  const colors=new Float32Array(tp.count*3);
  for(let i=0;i<tp.count;i++){
    const tx=tp.getX(i), tz=tp.getZ(i);
    const ex=(tx-PCX)/PRX, ez=(tz-PCZ)/PRZ;
    const eld=Math.sqrt(ex*ex+ez*ez);
    const y=getTerrainHeight(tx,tz);
    tp.setY(i,y);

    const waterBlend=Math.max(0,Math.min(1,1-Math.max(0,eld-1.0)/0.75));
    const heightBlend=Math.max(0,Math.min(1,(y+0.4)/1.8));
    const pattern=0.5+0.5*Math.sin(tx*0.11+tz*0.08+y*0.6);
    const dirt=new THREE.Color(0x6f4d2f);
    const grass=new THREE.Color(0x4f6c2f);
    const moss=new THREE.Color(0x6d8140);
    const rock=new THREE.Color(0x4c4540);
    let c=new THREE.Color();
    if(y>0.9){
      c.copy(rock);
    } else if(y>0.25){
      c.copy(grass).lerp(rock,0.16+heightBlend*0.08);
    } else if(waterBlend>0.35){
      c.copy(dirt).lerp(moss,0.25+pattern*0.15);
    } else {
      c.copy(grass).lerp(moss,0.2+pattern*0.18);
    }
    c.offsetHSL((pattern-0.5)*0.035,0,waterBlend*0.025 - 0.018 + (pattern-0.5)*0.035);
    if(tx>10){
      const green=new THREE.Color(y>16?0x769063:0x6e864b);
      const ledge=new THREE.Color(y>15?0x7c8585:0x626e64);
      const grade=Math.hypot(getTerrainHeight(tx+.4,tz)-getTerrainHeight(tx-.4,tz),getTerrainHeight(tx,tz+.4)-getTerrainHeight(tx,tz-.4))/.8;
      green.lerp(ledge,Math.min(.9,grade*.65)).offsetHSL(0,0,(pattern-.5)*.11);
      c.lerp(green,Math.min(1,(tx-10)/5));
    }
    colors[i*3]=c.r; colors[i*3+1]=c.g; colors[i*3+2]=c.b;
  }
  terrGeo.setAttribute("color",new THREE.BufferAttribute(colors,3));
  terrGeo.computeVertexNormals();
  const terrMesh=new THREE.Mesh(terrGeo,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));
  terrMesh.receiveShadow=true; scene.add(terrMesh);

  // ── Mountains (natural valley ridgeline, not a ring) ──────
  // Placed asymmetrically: heavy backdrop behind pond, lighter sides
  const mkPeak=(px:number,pz:number,h:number,r:number,c:number,segs:number,snowRatio:number)=>{
    const g=new THREE.Group();
    // Jagged rock body — slightly off-axis cone
    const rockMaterial=fm(c);
    rockMaterial.emissive.setHex(0x35414c);
    rockMaterial.emissiveIntensity=0.62;
    const body=new THREE.Mesh(new THREE.ConeGeometry(r,h,segs,1),rockMaterial);
    body.position.y=0; g.add(body);
    // Secondary bump for less-perfect silhouette
    const bump=new THREE.Mesh(new THREE.ConeGeometry(r*0.55,h*0.7,segs-1,1),rockMaterial);
    bump.position.set(r*0.28,h*0.08,r*0.14); g.add(bump);
    // Snow cap
    if(snowRatio>0){
      const snow=new THREE.Mesh(new THREE.ConeGeometry(r*snowRatio,h*snowRatio*1.1,segs,1),fm(0xdce8ee));
      snow.position.y=h*(0.5-snowRatio*0.55); g.add(snow);
    }
    g.position.set(px,h/2-2,pz); g.rotation.y=Math.random()*Math.PI;
    scene.add(g); cameraOccluders.push(g);
  };

  // Far backdrop — behind the pond (large, heavy)
  mkPeak(-4,-34,32,16,0x46525d,5,0.32);
  mkPeak(12,-38,28,14,0x4b5662,5,0.28);
  mkPeak(-18,-36,30,15,0x46515d,6,0.30);
  mkPeak(37,-67,36,18,0x4c5864,5,0.25);
  mkPeak(-28,-30,26,13,0x45515e,5,0.28);
  mkPeak(3,-44,38,19,0x414d5a,5,0.35);
  mkPeak(-10,-42,34,17,0x46525f,6,0.32);
  // Side ridges (flanking the valley)
  mkPeak(88,-48,34,13,0x303848,5,0.22);
  mkPeak(-32,-20,22,11,0x2a3444,5,0.24);
  mkPeak(92,-24,25,12,0x343c4c,5,0.20);
  mkPeak(-36,-6,20,10,0x2c3644,5,0.22);
  mkPeak(91,0,27,13,0x38404e,5,0.18);
  mkPeak(-30,6,17,9,0x303848,5,0.20);
  // Near shoulders (close, smaller — frame the scene)
  mkPeak(-20,-16,14,7,0x3a4454,5,0.16);
  mkPeak(27,-43,21,10,0x3c4656,5,0.14);
  mkPeak(-16,-10,11,5,0x404a5a,5,0.12);
  mkPeak(23,-26,14,6,0x424c5c,5,0.10);

  // ── Pine tree groves (natural clusters, not ring) ─────────
  const makePine=(x:number,z:number,h:number,tilt=0,ry=0)=>{
    const g=new THREE.Group();
    const variation=Math.sin(x*1.73+z*0.83);
    const trunkColor=new THREE.Color(0x3a2010).offsetHSL(variation*0.012,0,variation*0.025);
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.14,h*0.3,5),fm(trunkColor.getHex()));
    trunk.position.y=h*0.15; g.add(trunk);
    let yOff=h*0.3,prevR=h*0.44;
    for(let t=0;t<4;t++){
      const th=h*0.4*(1-t*0.2),tr=prevR*(1-t*0.24);
      const tierGeo=new THREE.ConeGeometry(tr,th,7,1);
      const tierColor=new THREE.Color(canopyBases[t]).offsetHSL(variation*0.018,0,variation*0.035);
      const tierColors=new Float32Array(tierGeo.attributes.position.count*3);
      for(let i=0;i<tierGeo.attributes.position.count;i++){
        tierColors[i*3]=tierColor.r;tierColors[i*3+1]=tierColor.g;tierColors[i*3+2]=tierColor.b;
      }
      tierGeo.setAttribute("color",new THREE.BufferAttribute(tierColors,3));
      const tier=new THREE.Mesh(tierGeo,canopyMaterials[t]);
      tier.position.y=yOff+th*0.36; yOff+=th*0.52; prevR=tr; g.add(tier);
    }
    g.position.set(x,getTerrainHeight(x,z),z); g.rotation.set(0,ry,tilt);
    g.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
    return g;
  };
  const addPine=(x:number,z:number,h:number,tilt=0,ry=0)=>{
    const pine=makePine(x,z,h,tilt,ry);
    scene.add(pine); cameraOccluders.push(pine);
    addGroundContact(x,z,0.62,0.52);
    worldColliders.push({x,z,radius:0.48});
  };

  // Grove 1: NW bank (large dense grove)
  [[-10,3],[-12,6],[-11,10],[-13,3],[-14,7],[-10,11],[-8,12]].forEach(([x,z],i)=>{
    if(onLand(x,z,1.5)) addPine(x,z,4+Math.random()*3,0.03*(Math.random()-0.5),Math.random()*Math.PI*2);
  });
  // Grove 2: NE bank
  [[8,4],[10,2],[12,5],[9,7],[11,9],[7,6],[14,4],[13,8]].forEach(([x,z])=>{
    if(onLand(x,z,1.5)) addPine(x,z,3.5+Math.random()*2.5,0.03*(Math.random()-0.5),Math.random()*Math.PI*2);
  });
  // Grove 3: Far grass field (opposite side of pond)
  [[-6,14],[-2,15],[2,16],[6,15],[-10,13],[-4,17],[4,18],[8,16],[-8,16],[0,18],[-12,12],[10,14],[-14,14],[12,15]].forEach(([x,z])=>{
    if(onLand(x,z,1.5)) addPine(x,z,3.5+Math.random()*2.8,0.025*(Math.random()-0.5),Math.random()*Math.PI*2);
  });
  // Grove 4: Deep behind pond
  [[-5,-14],[-3,-15],[0,-16],[3,-15],[5,-14],[-7,-13],[6,-13],[-2,-17],[2,-17],[-4,-16],[4,-16]].forEach(([x,z])=>{
    if(onLand(x,z,1)) addPine(x,z,5+Math.random()*3.5,0.025*(Math.random()-0.5),Math.random()*Math.PI*2);
  });
  // Additional field trees away from the mountain ridge
  for(let i=0;i<24;i++){
    const x=(Math.random()-0.5)*36;
    const z=12+Math.random()*14;
    const height=2.8+Math.random()*3.2;
    if(onLand(x,z,0.8)) addPine(x,z,height,0.02*(Math.random()-0.5),Math.random()*Math.PI*2);
  }
  // Sparse trees along ridges and farther away from shore
  for(let i=0;i<14;i++){
    const x=(Math.random()-0.5)*28, z=-12-Math.random()*8;
    if(onLand(x,z,0)) addPine(x,z,3+Math.random()*3,0.02*(Math.random()-0.5),Math.random()*Math.PI*2);
  }
  for(let i=0;i<18;i++){
    const x=(Math.random()-0.5)*34, z=-16-Math.random()*16;
    if(onLand(x,z,0)) addPine(x,z,2.4+Math.random()*2.8,0.015*(Math.random()-0.5),Math.random()*Math.PI*2);
  }
  for(let i=0;i<12;i++){
    const x=(Math.random()-0.5)*24, z=-22-Math.random()*10;
    if(onLand(x,z,0)) addPine(x,z,1.8+Math.random()*1.8,0.01*(Math.random()-0.5),Math.random()*Math.PI*2);
  }

  // ── Shore dressing ────────────────────────────────────────
  const flowerColors=[0xff88aa,0xffdd44,0xffe0a0,0xff6688,0xffcc55,0xaaddff];
  for(let i=0;i<40;i++){
    const a=Math.random()*Math.PI*2, d=10+Math.random()*4.5;
    const fx=PCX+Math.cos(a)*d*PRX/9, fz=PCZ+Math.sin(a)*d*PRZ/9;
    if(!onLand(fx,fz,0.4)) continue;
    const g=new THREE.Group();
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.013,0.22+Math.random()*0.18,4),fm(0x3a6028));
    stem.position.y=0.11; g.add(stem);
    const bloom=new THREE.Mesh(new THREE.SphereGeometry(0.055+Math.random()*0.045,6,4),fm(flowerColors[i%6]));
    bloom.position.y=0.26+Math.random()*0.1; g.add(bloom);
    g.position.set(fx,getTerrainHeight(fx,fz),fz); g.rotation.y=Math.random()*Math.PI*2; scene.add(g);
    addGroundContact(fx,fz,0.16);
  }
  // Shore rocks
  for(let i=0;i<28;i++){
    const a=i/28*Math.PI*2,d=9.4+Math.random()*2;
    const rx=PCX+Math.cos(a)*d, rz=PCZ+Math.sin(a)*d*(PRZ/PRX);
    const radius=0.1+Math.random()*0.3;
    const rockColor=new THREE.Color(0x706860).offsetHSL((Math.random()-0.5)*0.06,0,(Math.random()-0.5)*0.12);
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(radius,0),fm(rockColor.getHex()));
    rock.position.set(rx,getTerrainHeight(rx,rz)+radius*0.82,rz); rock.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);
    rock.castShadow=true; scene.add(rock);
    addGroundContact(rx,rz,radius*1.2);
    worldColliders.push({x:rx,z:rz,radius:radius+0.1});
  }
  // Farther meadow rocks and boulders for depth
  for(let i=0;i<40;i++){
    const x=(Math.random()-0.5)*34, z=-14-Math.random()*18;
    if(!onLand(x,z,0.8)) continue;
    const radius=0.16+Math.random()*0.34;
    const rockColor=new THREE.Color(0x62584b).offsetHSL((Math.random()-0.5)*0.06,0,(Math.random()-0.5)*0.14);
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(radius,0),fm(rockColor.getHex()));
    rock.position.set(x,getTerrainHeight(x,z)+radius*0.82,z); rock.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0);
    rock.castShadow=true; scene.add(rock);
    addGroundContact(x,z,radius*1.2);
    worldColliders.push({x,z,radius:radius+0.1});
  }
  // Wide meadow flowers for distance variation
  for(let i=0;i<60;i++){
    const x=(Math.random()-0.5)*36, z=-12-Math.random()*20;
    if(!onLand(x,z,0.8)) continue;
    const g=new THREE.Group();
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.012,0.15+Math.random()*0.08,4),fm(0x355a1e));
    stem.position.y=0.08; g.add(stem);
    const bloom=new THREE.Mesh(new THREE.BoxGeometry(0.08+Math.random()*0.04,0.06,0.08+Math.random()*0.04),fm(flowerColors[i%6]));
    bloom.position.y=0.18; g.add(bloom);
    g.position.set(x,getTerrainHeight(x,z),z); g.rotation.y=Math.random()*Math.PI*2; scene.add(g);
    addGroundContact(x,z,0.14);
  }
  // Boulders on the land
  for(let i=0;i<10;i++){
    const a=Math.random()*Math.PI*2, d=12+Math.random()*5;
    const bx=PCX+Math.cos(a)*d, bz=PCZ+Math.sin(a)*d;
    if(!onLand(bx,bz,1)) continue;
    const radius=0.35+Math.random()*0.6;
    const b=new THREE.Mesh(new THREE.DodecahedronGeometry(radius,0),fm(0x646058));
    b.position.set(bx,getTerrainHeight(bx,bz)+radius*0.82,bz); b.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);
    b.castShadow=true; scene.add(b);
    addGroundContact(bx,bz,radius*1.2);
    worldColliders.push({x:bx,z:bz,radius:radius+0.1});
  }

  // ── Pond bed ──────────────────────────────────────────────
  const pondPts:THREE.Vector2[]=POND_SHAPE_POINTS.map(([px,pz])=>new THREE.Vector2(px,-pz));
  const pondShape=new THREE.Shape(); pondShape.splineThru(pondPts);
  const bedGeo=new THREE.ShapeGeometry(pondShape,40); bedGeo.rotateX(-Math.PI/2);
  const bedMesh=new THREE.Mesh(bedGeo,fm(0x14221a)); bedMesh.position.y=-1.4; scene.add(bedMesh);

  // Underwater detail
  for(let i=0;i<16;i++){
    const r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.08+Math.random()*0.24,0),fm(0x484038));
    r.position.set((Math.random()-0.5)*11,-1.3,-4+Math.random()*-8);
    r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI); scene.add(r);
  }
  for(let i=0;i<12;i++){
    const rh=0.4+Math.random()*0.9;
    const reed=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.022,rh,4),fm(0x285618));
    reed.position.set((Math.random()-0.5)*10,-1.4+rh/2,-1-Math.random()*9); scene.add(reed);
  }

  // Fish shadows
  const shadowMat=new THREE.MeshBasicMaterial({color:0x061018,transparent:true,opacity:0.16,depthWrite:false});
  const fishShadows=[...Array(8)].map((_,i)=>{
    const sm=shadowMat.clone(); sm.opacity=0.12+Math.random()*0.1;
    const shadow=new THREE.Mesh(new THREE.CircleGeometry(0.5,10),sm);
    shadow.rotation.x=-Math.PI/2; shadow.scale.set(1,1,0.3+Math.random()*0.3); shadow.position.y=-0.6;
    scene.add(shadow);
    return { mesh:shadow, cx:(Math.random()-0.5)*8, cz:-3-Math.random()*7, radius:1.6+Math.random()*3, speed:0.14+Math.random()*0.28, phase:i*0.9+Math.random() };
  });

  // ── WATER: ShapeGeometry (organic pond outline, no rectangle) ─
  // flatShading:false avoids dark triangulation glitch on irregular ShapeGeo
  const waterGeoPlane=new THREE.ShapeGeometry(pondShape,20);
  waterGeoPlane.rotateX(-Math.PI/2);
  const waterBaseY=new Float32Array(waterGeoPlane.attributes.position.count).fill(0);
  const waterUniforms={
    uPondTime:{value:0},
    uPondWave:{value:0.018},
    uPondFoam:{value:0.35},
    uPondCaustics:{value:0.28},
    uPondRimColor:{value:new THREE.Color(0xb7e8df)},
    uPondGlintColor:{value:new THREE.Color(0xfff0c4)},
    uPondSunDirection:{value:new THREE.Vector3(0,1,0)},
  };
  const waterMaterial=new THREE.MeshPhongMaterial({
    color:0x1e5ab4,
    shininess:76,
    specular:new THREE.Color(0xa8dce2),
    transparent:true,
    opacity:0.94,
    flatShading:false,
    side:THREE.FrontSide,
  });
  waterMaterial.onBeforeCompile=(shader)=>{
    Object.assign(shader.uniforms,waterUniforms);
    shader.vertexShader=shader.vertexShader
      .replace("#include <common>","#include <common>\nvarying vec3 vPondWorldPosition;\nuniform float uPondTime;\nuniform float uPondWave;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\ntransformed.y += sin(position.x * 0.72 + uPondTime * 0.72) * cos(position.z * 0.63 - uPondTime * 0.58) * uPondWave;")
      .replace("#include <worldpos_vertex>","#include <worldpos_vertex>\nvPondWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    shader.fragmentShader=shader.fragmentShader
      .replace("#include <common>","#include <common>\nvarying vec3 vPondWorldPosition;\nuniform float uPondTime;\nuniform float uPondFoam;\nuniform float uPondCaustics;\nuniform vec3 uPondRimColor;\nuniform vec3 uPondGlintColor;\nuniform vec3 uPondSunDirection;")
      .replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\nfloat pondFacing = max(dot(normal, normalize(vViewPosition)), 0.0);\nfloat pondFresnel = pow(1.0 - pondFacing, 3.0);\nfloat pondEdge = length(vec2(vPondWorldPosition.x / 8.4, (vPondWorldPosition.z + 5.0) / 7.25));\nfloat foamMotion = sin(vPondWorldPosition.x * 4.1 + vPondWorldPosition.z * 3.4 - uPondTime * 2.2) * 0.012;\nfloat pondFoam = (1.0 - smoothstep(0.008, 0.075, abs(pondEdge - 1.0 + foamMotion))) * uPondFoam;\nvec3 sunViewDirection = normalize(mat3(viewMatrix) * uPondSunDirection);\nfloat pondGlint = pow(max(dot(reflect(-sunViewDirection, normal), normalize(vViewPosition)), 0.0), 52.0);\nfloat causticA = sin(vPondWorldPosition.x * 1.7 + uPondTime * 0.48) * sin(vPondWorldPosition.z * 1.9 - uPondTime * 0.39);\nfloat causticB = sin((vPondWorldPosition.x + vPondWorldPosition.z) * 1.25 - uPondTime * 0.27);\nfloat pondCaustic = pow(max(0.0, causticA * causticB), 2.0) * uPondCaustics;\ndiffuseColor.rgb = mix(diffuseColor.rgb, uPondRimColor, pondFresnel * 0.42);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.87, 0.94, 0.84), pondFoam * 0.55);\ndiffuseColor.rgb += uPondGlintColor * (pondGlint * 0.16 + pondCaustic * 0.08);");
  };
  waterMaterial.customProgramCacheKey=()=>"film-n-fish-water-v2";
  const waterMesh=new THREE.Mesh(waterGeoPlane,waterMaterial);
  // ShapeGeometry coords already map to world XZ — no offset needed
  waterMesh.position.set(0,0.05,0); waterMesh.receiveShadow=false; scene.add(waterMesh);

  // A thin exposed outer rim reads as damp sand; the shader adds moving foam inside it.
  const foamGeo=new THREE.ShapeGeometry(pondShape,36); foamGeo.rotateX(-Math.PI/2);
  const foamMesh=new THREE.Mesh(foamGeo,new THREE.MeshBasicMaterial({color:0x514232,transparent:true,opacity:0.22,depthWrite:false}));
  foamMesh.scale.set(1.045,1,1.045); foamMesh.position.y=0.025; scene.add(foamMesh);

  // Gentle mist over night water
  const mistMeshes:THREE.Mesh[]=[];
  for(let i=0;i<6;i++){
    const mist=new THREE.Mesh(new THREE.PlaneGeometry(10+i*2,2),new THREE.MeshBasicMaterial({color:0x203858,transparent:true,opacity:0.018+i*0.004,side:THREE.DoubleSide,depthWrite:false}));
    const a=i/6*Math.PI*2;
    mist.position.set(Math.cos(a)*2.5,0.18+i*0.14,PCZ+Math.sin(a)*2.5); mist.rotation.y=a;
    scene.add(mist); mistMeshes.push(mist);
  }
  const godRays=Array.from({length:3},(_,i)=>{
    const material=new THREE.MeshBasicMaterial({color:0xffd8a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false});
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(2.4+i*0.7,18+i*2),material);
    mesh.position.set(-5+i*4.4,7.5,-10-i*1.5);mesh.rotation.z=-0.13+i*0.1;
    scene.add(mesh);
    return {mesh,material};
  });

  // Lily pads (stay on surface)
  const lilyMat=fm(0x265a20);
  const lilyPads:{group:THREE.Group;phase:number}[]=[];
  const isPointInPondShape=(x:number,z:number,pad=0.16)=>{
    const pt=new THREE.Vector2(x,-z);
    let inside=false;
    for(let i=0,j=pondPts.length-1;i<pondPts.length;j=i++){ 
      const xi=pondPts[i].x, yi=pondPts[i].y;
      const xj=pondPts[j].x, yj=pondPts[j].y;
      const intersect=((yi>pt.y)!==(yj>pt.y)) && (pt.x < ((xj-xi)*(pt.y-yi)/(yj-yi))+xi);
      if(intersect) inside=!inside;
    }
    return inside && inPondXZ(x,z,pad);
  };
  [[-2,-4],[3,-3.5],[-4,-6],[2,-7.5],[-1,-9.5],[4,-5],[5,-8],[-5,-5],[0,-11],[3,-10]]
    .filter(([lx,lz])=>isPointInPondShape(lx,lz,0.2))
    .forEach(([lx,lz],i)=>{
      const lily=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.04,14),lilyMat);
      const pad=new THREE.Group();lily.position.y=0.09;pad.add(lily);
      if(i%2===0){
        const fl=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.18,6),fm([0xff99aa,0xffdd44,0xfff0c0][i%3]));
        fl.position.set(0,0.22,0);pad.add(fl);
      }
      pad.position.set(lx,0,lz);scene.add(pad);lilyPads.push({group:pad,phase:i*0.83});
    });

  // Ripple rings
  const rippleRings=[0,1,2].map(()=>{
    const ring=new THREE.Mesh(new THREE.RingGeometry(0.06,0.2,32),new THREE.MeshBasicMaterial({color:0x80b8e0,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));
    ring.rotation.x=-Math.PI/2; ring.visible=false; scene.add(ring); return ring;
  });

  const splashSlashGeo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);
  const splashSlash=new THREE.Line(splashSlashGeo,new THREE.LineBasicMaterial({color:0xdef8ff,transparent:true,opacity:0.0,linewidth:3,depthWrite:false}));
  splashSlash.visible=false; scene.add(splashSlash);

  // ── Dock ──────────────────────────────────────────────────
  const plankMat=fm(0x9a7248), postMat=fm(0x6b4c2e);
  const dock=new THREE.Group();
  for(let i=0;i<10;i++){
    const p=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.1,0.42),plankMat);
    p.position.set(0,0.32,-i*0.47); p.castShadow=true; dock.add(p);
  }
  [[-1.3,-0.6,0],[1.3,-0.6,0],[-1.3,-0.6,-2.2],[1.3,-0.6,-2.2],[-1.3,-0.6,-4.4],[1.3,-0.6,-4.4]].forEach(([px,py,pz])=>{
    const post=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,2.4,6),postMat);
    post.position.set(px,py,pz); post.castShadow=true; dock.add(post);
    if(onLand(px,2.6+pz,0.1)) addGroundContact(px,2.6+pz,0.18,0.16);
  });
  const dockRamp=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.12,0.7),plankMat);
  dockRamp.position.set(0.0,0.32,-3.55); dockRamp.rotation.z=0.0; dock.add(dockRamp);
  dock.position.set(0.0,getTerrainHeight(0,2.6)-0.37,2.6);
  scene.add(dock);

  // ── Character — rotation.y=PI faces toward pond (-Z) ──────
  const char=new THREE.Group();
  const bodyRoot=new THREE.Group(); bodyRoot.name="bodyRoot"; char.add(bodyRoot);
  const addPart=(w:number,h:number,d:number,c:number,px:number,py:number,pz:number,rx=0,ry=0,rz=0,parent:THREE.Object3D=bodyRoot)=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fm(c));
    m.position.set(px,py,pz); m.rotation.set(rx,ry,rz); m.castShadow=true; parent.add(m); return m;
  };
  addPart(0.65,0.75,0.45,0x3a5878,0,1.38,0);      // torso
  addPart(0.6,0.58,0.54,0xf0c880,0,2.05,0);        // head
  addPart(0.82,0.07,0.82,0x543010,0,2.38,0);        // hat brim
  addPart(0.52,0.38,0.52,0x543010,0,2.63,0);        // hat crown
  addPart(0.54,0.08,0.54,0xb87020,0,2.42,0);        // hat band
  // Eyes at local z=+0.28 → after rotation.y=PI → world z faces -Z (pond)
  for(const ex of[-0.14,0.14]) addPart(0.08,0.08,0.06,0x1a1010,ex,2.04,0.28);
  // Legs are rigged as separate pivot groups so they can swing during movement.
  const leftLegRoot=new THREE.Group(); leftLegRoot.position.set(-0.2,0.82,0); leftLegRoot.name="leftLegRoot"; char.add(leftLegRoot);
  addPart(0.21,0.58,0.21,0x28283a,0,0.24,0,0,0,0,leftLegRoot);
  addPart(0.22,0.18,0.32,0x1a1208,0,-0.25,0.12,0,0,0,leftLegRoot);
  const rightLegRoot=new THREE.Group(); rightLegRoot.position.set(0.2,0.82,0); rightLegRoot.name="rightLegRoot"; char.add(rightLegRoot);
  addPart(0.21,0.58,0.21,0x28283a,0,0.24,0,0,0,0,rightLegRoot);
  addPart(0.22,0.18,0.32,0x1a1208,0,-0.25,0.12,0,0,0,rightLegRoot);
  // Arms swing in opposite phase to the legs.
  const leftArmRoot=new THREE.Group(); leftArmRoot.position.set(0.5,1.62,0); leftArmRoot.name="leftArmRoot"; bodyRoot.add(leftArmRoot);
  addPart(0.22,0.6,0.22,0x3a5878,0,0.24,0,0.18,0,-0.32,leftArmRoot);
  const rightArmRoot=new THREE.Group(); rightArmRoot.position.set(-0.5,1.42,0); rightArmRoot.name="rightArmRoot"; bodyRoot.add(rightArmRoot);
  addPart(0.22,0.5,0.22,0x3a5878,0,0.24,0,0,0,0,rightArmRoot);
  // Fishing rod — in char local space: extends +Z in local (= -Z world after rotation = toward pond)
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.038,2.8,5),fm(0x8a6028));
  rod.position.set(0.55,2.58,0.4); rod.rotation.set(0.22,0,-0.18); rod.castShadow=true; bodyRoot.add(rod);
  const leafGlider=buildLeafGlider();
  char.add(leafGlider);
  char.position.copy(CHAR_POS);
  char.rotation.y=Math.PI; // now faces -Z = toward pond
  scene.add(char);
  // Contact shadow blob under character on dock
  const contactShadow=new THREE.Mesh(
    new THREE.CircleGeometry(0.85,16),
    new THREE.ShaderMaterial({
      uniforms:{uOpacity:{value:0.34}},
      vertexShader:"varying vec2 vShadowUv; void main(){ vShadowUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
      fragmentShader:"uniform float uOpacity; varying vec2 vShadowUv; void main(){ float r=length(vShadowUv-vec2(0.5))*2.0; float a=(1.0-smoothstep(0.18,1.0,r))*uOpacity; gl_FragColor=vec4(0.025,0.035,0.024,a); }",
      transparent:true,depthWrite:false,toneMapped:false,
    })
  );
  contactShadow.rotation.x=-Math.PI/2;
  contactShadow.position.set(CHAR_POS.x,getTerrainHeight(CHAR_POS.x,CHAR_POS.z)+0.025,CHAR_POS.z);
  contactShadow.scale.set(1,1,0.55);
  scene.add(contactShadow);

  // ── Campsite: campfire on NW bank ─────────────────────────
  const campfire=new THREE.Group();
  for(let i=0;i<8;i++){
    const a=i/8*Math.PI*2;
    const s=new THREE.Mesh(new THREE.DodecahedronGeometry(0.15,0),fm(0x706a60));
    s.position.set(Math.cos(a)*0.46,0.04,Math.sin(a)*0.46); campfire.add(s);
  }
  for(let i=0;i<3;i++){
    const log=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.075,0.8,5),fm(0x4a2e18));
    log.rotation.z=Math.PI/2; log.rotation.y=i/3*Math.PI; log.position.y=0.05; campfire.add(log);
  }
  const fireMat=new THREE.MeshBasicMaterial({color:0xff6a0a});
  const fireMat2=new THREE.MeshBasicMaterial({color:0xffe048});
  const fireOuter=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.24,0.4,10),fireMat);
  fireOuter.position.y=0.42; campfire.add(fireOuter);
  const fireInner=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.16,0.28,10),fireMat2);
  fireInner.position.y=0.44; campfire.add(fireInner);
  const campLight=new THREE.PointLight(0xff5c14,6,13);
  campLight.position.y=0.95; campfire.add(campLight);
  // Campfire — visible NW bank clearing, not buried in grove
  const campfireX=-4.8,campfireZ=3.2,campfireY=getTerrainHeight(campfireX,campfireZ);
  campfire.position.set(campfireX,campfireY,campfireZ);
  campfire.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
  scene.add(campfire);addGroundContact(-4.8,3.2,0.72,0.62);
  campLight.intensity=6; campLight.distance=16;
  // Make fire visually larger
  fireOuter.scale.set(1.5,1.4,1.5); fireInner.scale.set(1.2,1.3,1.2);

  // Low-poly tent near campfire — same NW clearing, angled away from pond
  const tentG=new THREE.Group();
  const tentMat=fm(0x6a4838);
  const tentShapeGeo=new THREE.BufferGeometry();
  const tv=new Float32Array([
    0,1.7,0,  -1.3,0,0.8,  1.3,0,0.8,
    0,1.7,0,  -1.3,0,-0.8, 1.3,0,-0.8,
    0,1.7,0,  -1.3,0,0.8,  -1.3,0,-0.8,
    0,1.7,0,  1.3,0,0.8,   1.3,0,-0.8,
  ]);
  tentShapeGeo.setAttribute("position",new THREE.BufferAttribute(tv,3));
  tentShapeGeo.computeVertexNormals();
  const tentMesh=new THREE.Mesh(tentShapeGeo,tentMat);
  tentMesh.castShadow=true; tentG.add(tentMesh);
  // Tent door opening (darker panel)
  const tentDoor=new THREE.Mesh(new THREE.PlaneGeometry(0.6,0.9),fm(0x2a1808));
  tentDoor.position.set(0,0.45,0.81); tentG.add(tentDoor);
  const tentGlow=new THREE.Mesh(new THREE.PlaneGeometry(0.36,0.12),new THREE.MeshBasicMaterial({color:0xffbf64,transparent:true,opacity:0,depthWrite:false}));
  tentGlow.position.set(0,0.5,0.82);tentG.add(tentGlow);
  const tentLight=new THREE.PointLight(0xffb75f,0,8);
  tentLight.position.set(0,0.8,0.1);tentG.add(tentLight);
  const tFloor=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.05,1.6),fm(0x3a2818));
  tFloor.position.y=-0.02; tentG.add(tFloor);
  // Sleep ZZZ indicator (visual cue for interactivity)
  tentG.position.set(-7.2,getTerrainHeight(-7.2,3.0),3.0); tentG.rotation.y=0.5;
  tentG.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
  scene.add(tentG);addGroundContact(-7.2,3.0,1.4,1.0);
  worldColliders.push({x:-7.2,z:3.0,radius:1.25});

  // Tackle box near dock on land
  const tbG=new THREE.Group();
  const tbBody=new THREE.Mesh(new THREE.BoxGeometry(0.65,0.28,0.38),fm(0x688858));
  tbBody.position.y=0.14; tbG.add(tbBody);
  const tbl=new THREE.Mesh(new THREE.BoxGeometry(0.65,0.06,0.38),fm(0x587848));
  tbl.position.y=0.31; tbG.add(tbl);
  tbG.position.set(-3.2,getTerrainHeight(-3.2,3.5),3.5); scene.add(tbG);
  tbG.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
  addGroundContact(-2.2,3.0,0.42,0.3);

  // Lantern (dock entrance, on land)
  const lanternG=new THREE.Group();
  const lanternBase=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.16,0.08,6),fm(0x6f4520));
  lanternBase.position.set(0,0.04,0); lanternBase.castShadow=true; lanternG.add(lanternBase);
  const lanternBody=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.34,0.28),fm(0xb36b1e));
  lanternBody.position.set(0,0.24,0); lanternBody.castShadow=true; lanternG.add(lanternBody);
  const lanternTop=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.08,0.34),fm(0x7a4a1a));
  lanternTop.position.set(0,0.42,0); lanternTop.castShadow=true; lanternG.add(lanternTop);
  const lanternGlass=new THREE.Mesh(new THREE.BoxGeometry(0.21,0.2,0.06),new THREE.MeshPhongMaterial({color:0xfff0b8,transparent:true,opacity:0.48,emissive:new THREE.Color(0x552200),emissiveIntensity:0.35}));
  lanternGlass.position.set(0,0.24,0.16); lanternG.add(lanternGlass);
  const lanternHandle=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.018,0.24,6),fm(0x6f4520));
  lanternHandle.rotation.z=Math.PI/2.2; lanternHandle.position.set(0.2,0.24,0); lanternG.add(lanternHandle);
  const lanternHook=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.014,0.18,6),fm(0x6f4520));
  lanternHook.position.set(0,0.5,0); lanternHook.rotation.z=Math.PI/2; lanternG.add(lanternHook);
  const lanternFlame=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.12,6),new THREE.MeshBasicMaterial({color:0xffde70}));
  lanternFlame.position.set(0,0.23,0.08); lanternFlame.rotation.x=Math.PI/2; lanternG.add(lanternFlame);
  const lanternLight=new THREE.PointLight(0xff8820,3.5,7);
  lanternLight.position.set(0,0.24,0); lanternG.add(lanternLight);
  lanternG.position.set(1.6,getTerrainHeight(1.6,0.7),0.7); scene.add(lanternG);
  lanternG.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
  addGroundContact(1.6,0.7,0.24,0.2);

  // Cooler
  const coolerG=new THREE.Group();
  const cBody=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.5,0.5),fm(0x4a7a68));
  cBody.position.y=0.25; coolerG.add(cBody);
  const cLid=new THREE.Mesh(new THREE.BoxGeometry(0.77,0.09,0.52),fm(0x3a6858));
  cLid.position.y=0.54; coolerG.add(cLid);
  coolerG.position.set(-2.8,getTerrainHeight(-2.8,3.8),3.8); scene.add(coolerG);
  coolerG.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
  addGroundContact(-2.8,3.8,0.48,0.36);

  // Signpost (NE bank)
  const signG=new THREE.Group();
  const sPost=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.065,1.9,5),fm(0x8a6028));
  sPost.position.y=0.95; signG.add(sPost);
  const sBoard=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.42,0.06),fm(0xb08050));
  sBoard.position.set(0.25,1.65,0); sBoard.rotation.y=0.2; signG.add(sBoard);
  const signCanvas=document.createElement("canvas");
  signCanvas.width=512; signCanvas.height=256;
  const signCtx=signCanvas.getContext("2d");
  if(signCtx){
    signCtx.fillStyle="#1b1208";
    signCtx.fillRect(0,0,512,256);
    signCtx.strokeStyle="#a4783d";
    signCtx.lineWidth=8;
    signCtx.strokeRect(20,20,472,216);
    signCtx.fillStyle="#f7e6b0";
    signCtx.font="bold 44px 'Press Start 2P', monospace";
    signCtx.textAlign="center";
    signCtx.textBaseline="middle";
    signCtx.fillText("FILM 'N FISH",256,128);
  }
  const signTexture=new THREE.CanvasTexture(signCanvas);
  signTexture.needsUpdate=true;
  const signText=new THREE.Mesh(
    new THREE.PlaneGeometry(0.82,0.24),
    new THREE.MeshBasicMaterial({map:signTexture, transparent:true, depthWrite:false})
  );
  signText.position.set(0.22,1.66,0.031); signText.rotation.y=0.2; signText.renderOrder=10; signG.add(signText);
  signG.position.set(3.2,getTerrainHeight(3.2,3.4),3.4); scene.add(signG);
  signG.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
  addGroundContact(3.2,3.4,0.2);

  // ── Environmental details ─────────────────────────────────

  // Fallen logs (horizontal cylinder + moss layer)
  const makeLog=(lx:number,lz:number,ry:number,len:number)=>{
    if(!onLand(lx,lz,1)) return;
    const g=new THREE.Group();
    const body=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.19,len,7),fm(0x3c2010));
    body.rotation.z=Math.PI/2; g.add(body);
    const moss=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.17,len,7),fm(0x204010));
    moss.rotation.z=Math.PI/2; moss.position.y=0.1; g.add(moss);
    g.position.set(lx,getTerrainHeight(lx,lz)+0.17,lz); g.rotation.y=ry;
    g.traverse(object=>{if((object as THREE.Mesh).isMesh)(object as THREE.Mesh).castShadow=true;});
    scene.add(g);addGroundContact(lx,lz,len*0.48,0.28);
  };
  makeLog(5.5,2.5,0.6,2.4); makeLog(-2.5,5.8,2.1,3.0); makeLog(4.0,5.2,1.4,1.8);
  makeLog(-5.5,2.8,0.3,2.0); makeLog(3.5,7.2,2.8,2.6);
  worldColliders.push({x:-5.5,z:2.8,radius:1.0},{x:3.5,z:7.2,radius:1.3},{x:-4.8,z:3.2,radius:0.9});

  // Mushrooms (cap + stalk clusters)
  const makeMushroom=(mx:number,mz:number,scale=1)=>{
    if(!onLand(mx,mz,0.8)) return;
    const g=new THREE.Group();
    [[0,0],[0.28,0.2],[-0.22,0.18]].forEach(([ox,oz],ci)=>{
      const sc2=scale*(0.7+ci*0.18);
      const stalk=new THREE.Mesh(new THREE.CylinderGeometry(0.04*sc2,0.06*sc2,0.22*sc2,6),fm(0xd8c8a8));
      stalk.position.set(ox,0.11*sc2,oz); g.add(stalk);
      const cap=new THREE.Mesh(new THREE.SphereGeometry(0.15*sc2,8,5,0,Math.PI*2,0,Math.PI*0.58),fm([0xc83020,0xd05828,0xe06018][ci%3]));
      cap.scale.y=0.55; cap.position.set(ox,0.24*sc2,oz); g.add(cap);
      // white spots
      const spot=new THREE.Mesh(new THREE.CircleGeometry(0.03*sc2,5),fm(0xf8f0e8));
      spot.rotation.x=-Math.PI/2; spot.position.set(ox+0.04*sc2,0.26*sc2,oz+0.05*sc2); g.add(spot);
    });
    g.position.set(mx,getTerrainHeight(mx,mz),mz); scene.add(g);
    addGroundContact(mx,mz,0.4*scale,0.34*scale);
  };
  makeMushroom(4.5,4.0); makeMushroom(-2.0,6.2); makeMushroom(2.5,3.2);
  makeMushroom(-4.2,4.5,0.7); makeMushroom(6.2,3.8,1.3); makeMushroom(-1.5,8.5,0.8);
  makeMushroom(5.0,6.5,0.6); makeMushroom(-6.0,6.0,0.9);

  // Fern clusters (radiating blades near water edge)
  const makeFern=(fx:number,fz:number,scale=1)=>{
    if(!onLand(fx,fz,0.3)) return;
    const g=new THREE.Group();
    for(let fi=0;fi<6;fi++){
      const blade=new THREE.Mesh(new THREE.ConeGeometry(0.3*scale,0.9*scale,5,1),fm(fi%2===0?0x2a5c18:0x1e4812));
      blade.position.y=0.28*scale;
      blade.rotation.set(0, fi/6*Math.PI*2, 0);
      g.add(blade);
    }
    g.position.set(fx,getTerrainHeight(fx,fz),fz); scene.add(g);
    addGroundContact(fx,fz,0.42*scale);
  };
  [[-1.5,1.5],[2.2,0.8],[4.5,-0.5],[-4.0,-0.5],[5.5,2.0],[-3.5,2.5],[1.0,7.5],[-5.0,5.0],[6.5,5.0],[-2.5,3.5]].forEach(([x,z])=>makeFern(x,z));
  [[-6.3,0.8],[-5.4,-2.2],[6.1,-1.6],[3.8,1.2],[-2.7,2.1],[1.8,6.2],[-4.9,7.1],[5.6,4.9],[4.1,7.6],[-6.8,5.3]].forEach(([x,z])=>makeFern(x,z,0.7));

  // Low bushes and reeds along the shore
  for(let i=0;i<18;i++){
    const bx=(Math.random()-0.5)*13; const bz=-1.5-Math.random()*10; if(!onLand(bx,bz,0.7)) continue;
    const bush=new THREE.Group();
    for(let j=0;j<5;j++){
      const s=new THREE.Mesh(new THREE.SphereGeometry(0.12+Math.random()*0.08,6,4),fm(0x2d5d20));
      s.position.set((Math.random()-0.5)*0.3,0.08+Math.random()*0.1,(Math.random()-0.5)*0.3); bush.add(s);
    }
    bush.position.set(bx,getTerrainHeight(bx,bz),bz); scene.add(bush);
    addGroundContact(bx,bz,0.34);
  }
  for(let i=0;i<16;i++){
    const rx=(Math.random()-0.5)*12; const rz=-1-Math.random()*10; if(!onLand(rx,rz,1.2)) continue;
    const reedHeight=0.45+Math.random()*0.35;
    const reed=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.022,reedHeight,4),fm(0x315a1d));
    reed.position.set(rx,getTerrainHeight(rx,rz)+reedHeight*0.49,rz); reed.rotation.y=Math.random()*Math.PI; reed.castShadow=true; scene.add(reed);
    addGroundContact(rx,rz,0.12);
  }

  // One batched, wind-swaying tuft draw adds meadow density without per-tuft meshes.
  const grassPositions:number[]=[];
  const grassColors:number[]=[];
  for(let blade=0;blade<4;blade++){
    const angle=blade*Math.PI*0.5;
    const sideX=Math.cos(angle)*0.055,sideZ=Math.sin(angle)*0.055;
    const tipX=Math.cos(angle+0.75)*0.075,tipZ=Math.sin(angle+0.75)*0.075;
    const height=0.25+(blade%2)*0.08;
    grassPositions.push(-sideX,0,-sideZ,tipX,height,tipZ,sideX,0,sideZ);
    const shade=0.78+blade*0.055;
    for(let vertex=0;vertex<3;vertex++) grassColors.push(0.48*shade,0.78*shade,0.37*shade);
  }
  const grassGeo=new THREE.BufferGeometry();
  grassGeo.setAttribute("position",new THREE.Float32BufferAttribute(grassPositions,3));
  grassGeo.setAttribute("color",new THREE.Float32BufferAttribute(grassColors,3));
  grassGeo.computeVertexNormals();
  const grassMaterial=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,side:THREE.DoubleSide});
  const grassWindTime={value:0};
  grassMaterial.onBeforeCompile=shader=>{
    shader.uniforms.uGrassWindTime=grassWindTime;
    shader.vertexShader=shader.vertexShader
      .replace("#include <common>","#include <common>\nuniform float uGrassWindTime;")
      .replace("#include <begin_vertex>","#include <begin_vertex>\ntransformed.x += sin(uGrassWindTime + instanceMatrix[3].x * 0.24 + instanceMatrix[3].z * 0.17 + position.y * 5.0) * position.y * 0.08;");
  };
  grassMaterial.customProgramCacheKey=()=>"film-n-fish-grass-wind-v1";
  const grassMesh=new THREE.InstancedMesh(grassGeo,grassMaterial,180);
  const grassPlacement=new THREE.Object3D();
  const grassTint=new THREE.Color();
  let grassSeed=0x534e;
  const grassRandom=()=>{
    grassSeed=(Math.imul(grassSeed,1664525)+1013904223)>>>0;
    return grassSeed/4294967296;
  };
  let grassCount=0,grassAttempts=0;
  while(grassCount<180&&grassAttempts<1800){
    grassAttempts++;
    const x=-15+grassRandom()*30,z=-1+grassRandom()*17;
    if(!onLand(x,z,1.05)) continue;
    grassPlacement.position.set(x,getTerrainHeight(x,z),z);
    grassPlacement.rotation.y=grassRandom()*Math.PI*2;
    const scale=0.65+grassRandom()*0.65;
    grassPlacement.scale.setScalar(scale);
    grassPlacement.updateMatrix();
    grassMesh.setMatrixAt(grassCount,grassPlacement.matrix);
    grassTint.setHSL(0.24+grassRandom()*0.055,0.28+grassRandom()*0.18,0.78+grassRandom()*0.15);
    grassMesh.setColorAt(grassCount,grassTint);
    grassCount++;
  }
  grassMesh.count=grassCount;
  grassMesh.userData.maxCount=grassCount;
  grassMesh.instanceMatrix.needsUpdate=true;
  if(grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate=true;
  grassMesh.castShadow=false;grassMesh.receiveShadow=false;scene.add(grassMesh);

  // Small boulders / rocks clusters near logs
  [[5.8,3.0],[-3.0,6.5],[2.8,7.8],[-6.8,3.5],[4.8,6.8],[-5.5,1.2],[3.2,5.7],[-2.4,8.0],[6.2,2.3],[-4.1,6.4]].forEach(([rx,rz])=>{
    if(!onLand(rx,rz,1)) return;
    for(let ri=0;ri<3;ri++){
      const radius=0.12+Math.random()*0.22;
      const x=rx+(Math.random()-0.5)*0.5;
      const z=rz+(Math.random()-0.5)*0.5;
      const r=new THREE.Mesh(new THREE.DodecahedronGeometry(radius,0),fm(0x5a5248));
      r.position.set(x,getTerrainHeight(x,z)+radius*0.82,z);
      r.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0);r.castShadow=true;scene.add(r);
      addGroundContact(x,z,radius*1.15);
      worldColliders.push({x,z,radius:radius+0.1});
    }
  });

  // ── Bobber ────────────────────────────────────────────────
  const bobberGroup=new THREE.Group();
  bobberGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.14,10,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhongMaterial({color:0xd83030,shininess:80})));
  bobberGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.14,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshPhongMaterial({color:0xf0f0f0,shininess:80})));
  const ant=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.018,0.3,4),fm(0xc09040));
  ant.position.y=0.3; bobberGroup.add(ant);
  bobberGroup.visible=false; scene.add(bobberGroup);

  // ── Fishing line ──────────────────────────────────────────
  const lineGeo=new THREE.BufferGeometry().setFromPoints(Array(22).fill(null).map(()=>new THREE.Vector3()));
  const fishLine=new THREE.Line(lineGeo,new THREE.LineBasicMaterial({color:0xddc8a0,transparent:true,opacity:0.75}));
  fishLine.visible=false; scene.add(fishLine);

  // ── Trajectory arc ────────────────────────────────────────
  const arcGeo=new THREE.BufferGeometry().setFromPoints(Array(24).fill(null).map(()=>new THREE.Vector3()));
  arcGeo.setAttribute("lineDistance",new THREE.BufferAttribute(new Float32Array(24),1));
  const arcLine=new THREE.Line(arcGeo,new THREE.LineDashedMaterial({color:0xffe870,dashSize:0.22,gapSize:0.16,opacity:0.65,transparent:true}));
  arcLine.visible=false; scene.add(arcLine);
  const aimDot=new THREE.Mesh(new THREE.CircleGeometry(0.22,12),new THREE.MeshBasicMaterial({color:0xffe060,transparent:true,opacity:0.55,depthWrite:false}));
  aimDot.rotation.x=-Math.PI/2; aimDot.visible=false; scene.add(aimDot);

  // ── Particles ─────────────────────────────────────────────
  const MAX_P=300;
  const pPos=new Float32Array(MAX_P*3).fill(9999);
  const pCol=new Float32Array(MAX_P*3);
  const pSz=new Float32Array(MAX_P).fill(0.12);
  const pGeo=new THREE.BufferGeometry();
  pGeo.setAttribute("position",new THREE.BufferAttribute(pPos,3));
  pGeo.setAttribute("color",new THREE.BufferAttribute(pCol,3));
  pGeo.setAttribute("size",new THREE.BufferAttribute(pSz,1));
  const pSys=new THREE.Points(pGeo,new THREE.PointsMaterial({size:0.14,vertexColors:true,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));
  scene.add(pSys);

  const castPlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
  const raycaster=new THREE.Raycaster();

  const easterEggTarget=new THREE.Mesh(
    new THREE.ConeGeometry(7.5,12,8,1),
    new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})
  );
  easterEggTarget.position.set(-10,30,-42);
  easterEggTarget.userData.isEasterEgg=true;
  easterEggTarget.name="coin-easter-egg";
  scene.add(easterEggTarget);

  const aoPoints=[...worldColliders,{x:0,z:2.6,radius:2.7}];
  const trail=buildTrailScenery(scene,getTerrainHeight,worldColliders);
  for(let i=0;i<tp.count;i++){
    const x=tp.getX(i),z=tp.getZ(i);
    let shade=0;
    for(const point of aoPoints){
      const radius=point.radius+1.25;
      const falloff=Math.max(0,1-Math.hypot(x-point.x,z-point.z)/radius);
      shade=Math.max(shade,falloff*0.2);
    }
    if(shade>0){
      colors[i*3]*=1-shade;
      colors[i*3+1]*=1-shade;
      colors[i*3+2]*=1-shade;
    }
  }
  (terrGeo.attributes.color as THREE.BufferAttribute).needsUpdate=true;

  const contactShadowMaterial=new THREE.ShaderMaterial({
    uniforms:{uOpacity:{value:0.22}},
    vertexShader:`#include <common>
      varying vec2 vShadowUv;
      void main(){
        vShadowUv=uv;
        vec4 localPosition=vec4(position,1.0);
        #ifdef USE_INSTANCING
          localPosition=instanceMatrix*localPosition;
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*localPosition;
      }`,
    fragmentShader:`uniform float uOpacity;
      varying vec2 vShadowUv;
      void main(){
        float radius=length(vShadowUv-vec2(0.5))*2.0;
        float alpha=(1.0-smoothstep(0.18,1.0,radius))*uOpacity;
        gl_FragColor=vec4(0.025,0.03,0.022,alpha);
      }`,
    transparent:true,
    depthWrite:false,
    toneMapped:false,
    side:THREE.DoubleSide,
  });
  const contactShadows=new THREE.InstancedMesh(new THREE.CircleGeometry(1,16),contactShadowMaterial,contactShadowSpots.length);
  const shadowPlacement=new THREE.Object3D();
  contactShadowSpots.forEach((spot,index)=>{
    shadowPlacement.position.set(spot.x,getTerrainHeight(spot.x,spot.z)+0.025,spot.z);
    shadowPlacement.rotation.set(-Math.PI/2,0,0);
    shadowPlacement.scale.set(spot.radiusX,spot.radiusZ,1);
    shadowPlacement.updateMatrix();
    contactShadows.setMatrixAt(index,shadowPlacement.matrix);
  });
  contactShadows.instanceMatrix.needsUpdate=true;
  contactShadows.frustumCulled=false;
  contactShadows.renderOrder=1;
  scene.add(contactShadows);

  return {
    renderer,scene,camera,controls,bobberGroup,fishLine,lineGeo,arcLine,arcGeo,aimDot,
    rippleRings,pPos,pCol,pSz,pGeo,pSys,mistMeshes,godRays,lilyPads,starMat,grassMesh,grassMaxCount:grassCount,grassWindTime,treeWindTime,
    skyUniforms,skyClouds,cloudMaterials,contactShadows,
    sunDisc,moonDisc,
    waterMesh,waterGeoPlane,waterBaseY,waterUniforms,foamMesh,
    ambientLight,sun,hemiLight,canopyMaterials,
    charGroup:char,charShadow:contactShadow,tentG,
    campfire,fireOuter,fireInner,campLight,lanternLight,tentLight,tentGlow,fishShadows,castPlane,raycaster,easterEggTarget,worldColliders,
    splashSlash,terrMesh,trail,leafGlider,rod,cameraOccluders:[...cameraOccluders,...trail.occluders],campfireX,campfireY,campfireZ,
  };
}

// ══════════════════════════════════════════════════════════════
// CREATURE DISPLAY (camera viewfinder)
// ══════════════════════════════════════════════════════════════

function CreatureDisplay({creature,size=280}:{creature:Creature;size?:number}) {
  return <FishPortrait id={creature.id} label={creature.name} style={{width:size,height:size,maxWidth:"100%",background:"#17383e"}} />;
}

// ══════════════════════════════════════════════════════════════
// POLAROID CARD  (redesigned)
// ══════════════════════════════════════════════════════════════

function PolaroidCard({photoUrl,creature,sizeCm,rotation,onDone}:{photoUrl:string;creature:Creature;sizeCm:number;rotation:number;onDone:()=>void}) {
  const [stage,setStage]=useState(0);
  useEffect(()=>{
    const t1=setTimeout(()=>setStage(1),650);
    const t2=setTimeout(()=>setStage(2),2000);
    const t3=setTimeout(()=>onDone(),4400);
    return ()=>{ clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  },[onDone]);
  const filters=["blur(16px) brightness(0.1) saturate(0)","blur(3px) grayscale(1) brightness(1.3)","blur(0) saturate(1.2) brightness(1.05)"];
  const today=new Date();
  const dateStr=`${today.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}`;
  return (
    <div style={{transform:`rotate(${rotation}deg)`,animation:"polDrop 0.55s cubic-bezier(0.34,1.56,0.64,1) both"}}>
      <div className="sp-polaroid">
        {/* Masking tape strip at top */}
        <div className="sp-tape" />
        <div className="sp-pol-photo">
          <FishPrint id={creature.id} url={photoUrl} label={creature.name} style={{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"filter 1.4s ease",filter:filters[stage]}} />
          {stage<2&&<div className="sp-pol-dev"><span>{stage===0?"developing...":"almost ready..."}</span></div>}
        </div>
        <div className="sp-pol-label" style={{opacity:stage===2?1:0,transition:"opacity 0.9s ease 0.4s"}}>
          <div className="sp-pol-name" style={{color:RC[creature.rarity]}}>{creature.name}</div>
          <div className="sp-pol-meta">{sizeCm} cm &nbsp;·&nbsp; Alpine Pond</div>
          <div className="sp-pol-date">{dateStr}</div>
          <div className="sp-pol-flavor">{creature.flavor}</div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// GAME STATE
// ══════════════════════════════════════════════════════════════
// This section defines the shared state container for the current play session.
// It tracks the fishing phase, the bobber position, the current creature, UI
// feedback, particle effects, and the temporary text messages that appear in the world.

function applyRendererSettings(sc:SceneObjects,settings:GameSettings):void {
  const width=Math.max(1,window.innerWidth);
  const height=Math.max(1,window.innerHeight);
  const resolution=/^(\d+)x(\d+)$/.exec(settings.resolution);
  const resolutionScale=resolution
    ? Math.min(1,Number(resolution[1])/width,Number(resolution[2])/height)
    : 1;
  const qualityScale={Low:0.65,Medium:0.82,High:1,Ultra:1.25}[settings.qualityPreset];
  sc.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)*qualityScale);
  sc.renderer.setSize(width*resolutionScale,height*resolutionScale,false);
  sc.camera.aspect=width/height;
  sc.camera.fov=settings.fov;
  sc.camera.updateProjectionMatrix();
  sc.renderer.shadowMap.enabled=settings.shadows;
  const shadowSize={Low:512,Medium:768,High:1024,Ultra:1280}[settings.qualityPreset];
  if(sc.sun.shadow.mapSize.x!==shadowSize||sc.sun.shadow.mapSize.y!==shadowSize){
    sc.sun.shadow.mapSize.set(shadowSize,shadowSize);
    sc.sun.shadow.map?.dispose();
    sc.sun.shadow.map=null;
  }
}

function initGS():GS {
  return {phase:"idle",time:0,chargeLevel:0,chargeStartTime:0,castAnimT:0,bobberLanded:false,biteTimer:0,biteDelay:5,biteWindow:0,currentCreature:null,currentSizeCm:0,creatureT:0,flashAlpha:0,shakeAmt:0,snapTriggered:false,particles:[],floatTexts:[],slash:null,mouseDown:false};
}

function pushParticle(gs:GS,particle:P3):void {
  if(gs.particles.length<320) gs.particles.push(particle);
}

function countParticles(gs:GS,type:string):number {
  let count=0;
  for(const particle of gs.particles) if(particle.type===type) count++;
  return count;
}

const STICKER_PALETTE=["🌿","⭐","🍂","🌸","💫","🐚","🌊","✨","🍀","🎋"];
// ══════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════
// The main app component is the heart of the experience. It creates the Three.js
// scene, handles fishing input, updates the game loop, and renders the HUD,
// journal, shop, and settings overlays that surround the gameplay.

export default function App() {
  const containerRef=useRef<HTMLDivElement>(null);
  const rootRef=useRef<HTMLDivElement>(null);
  const journalRef=useRef<HTMLDivElement>(null);
  const threeRef=useRef<SceneObjects|null>(null);
  const gsRef=useRef<GS>(initGS());
  const audioRef=useRef<ReturnType<typeof mkAudio>|null>(null);
  const animRef=useRef(0);
  const lastTRef=useRef(0);
  const audioInited=useRef(false);
  const gamePausedRef=useRef(true);
  const compassDialRef=useRef<HTMLDivElement>(null);
  const compassHeadingRef=useRef(0);
  const dayTimeRef=useRef(0.38);
  const dayFxRef=useRef({pollen:0,fireflies:0});
  const ripplePulseRef=useRef(-1000);
  const floatTextLayerRef=useRef<HTMLDivElement>(null);
  const flashRef=useRef<HTMLDivElement>(null);
  const chargeFillRef=useRef<HTMLDivElement>(null);
  const biteBubbleRef=useRef<HTMLDivElement>(null);
  const biteProgressRef=useRef<HTMLDivElement>(null);
  const touchJoystickRef=useRef<HTMLDivElement>(null);
  const touchPointerIdRef=useRef<number|null>(null);
  const touchOriginRef=useRef({x:0,y:0});
  const returnToTitleAfterSettingsRef=useRef(false);
  const skipFirstAutosaveRef=useRef(true);
  // Character smooth movement target (lerp in render3D)
  const charLerpRef=useRef(new THREE.Vector3(CHAR_POS.x,CHAR_POS.y,CHAR_POS.z));
  const charTargetRef=useRef(new THREE.Vector3(CHAR_POS.x,CHAR_POS.y,CHAR_POS.z));
  const charFacingYawRef=useRef(Math.atan2(-CHAR_POS.x,-5-CHAR_POS.z));
  const cameraFollowTargetRef=useRef(new THREE.Vector3());
  const fpLookYawRef=useRef(0);
  const fpLookPitchRef=useRef(0);
  const fpLookActiveRef=useRef(false);
  const fpRightDragActiveRef=useRef(false);
  const fpPointerLockedRef=useRef(false);
  const moveTargetActiveRef=useRef(false);
  const waypointsRef=useRef<Point[]>([]);
  const travelRef=useRef({held:false, mode:"walk" as "walk"|"climb"|"glide"|"fall", stamina:3,
    safe:new THREE.Vector3(CHAR_POS.x,CHAR_POS.y,CHAR_POS.z), glide:new THREE.Vector3(), vertical:0});
  const orbitOffsetRef=useRef(new THREE.Vector3(0,15,22));
  const unobstructedEyeRef=useRef(new THREE.Vector3());
  const orbitTargetDeltaRef=useRef(new THREE.Vector3());
  const cameraSampleRef=useRef(new THREE.Vector3());
  const cameraRayRef=useRef(new THREE.Raycaster());
  const staminaRef=useRef<HTMLProgressElement>(null);
  const zoneRef=useRef("Home Pond");
  const visitorRef=useRef<Visitor|null>(null);
  const [zone,setZone]=useState("Home Pond");
  const [nearVisitor,setNearVisitor]=useState<Visitor|null>(null);
  const [visitor,setVisitor]=useState<Visitor|null>(null);
  const [trailProgress,setTrailProgress]=useState(EMPTY_TRAIL);
  const trailProgressRef=useRef(EMPTY_TRAIL);
  const activeLakeRef=useRef<Lake|undefined>(undefined);
  const arenaReturnRef=useRef<THREE.Vector3|null>(null);
  const moveKeysRef=useRef({forward:false,back:false,left:false,right:false});
  const sprintRef=useRef(false);
  const moveVelRef=useRef(new THREE.Vector3(0,0,0));
  const moveDirRef=useRef(new THREE.Vector3());
  const orbitDirRef=useRef(new THREE.Vector3());
  const cameraDirRef=useRef(new THREE.Vector3());
  const rightDirRef=useRef(new THREE.Vector3());
  const worldUpRef=useRef(new THREE.Vector3(0,1,0));
  const renderWalkDirRef=useRef(new THREE.Vector3());
  const projectVectorRef=useRef(new THREE.Vector3());
  const projectPointRef=useRef({x:0,y:0});
  const bobberScreenWorldRef=useRef(new THREE.Vector3());
  const eyeWorldRef=useRef(new THREE.Vector3());
  const firstPersonOffsetRef=useRef(new THREE.Vector3(0,0,-0.08));

  const clearMovementInputs=useCallback(()=>{
    moveKeysRef.current={forward:false,back:false,left:false,right:false};
    travelRef.current.held=false;
  },[]);
  const bobberPos=useRef(new THREE.Vector3(0,0,-5));
  const castTarget=useRef(new THREE.Vector3(0,0,-5));
  const scaledCastTarget=useRef(new THREE.Vector3(0,0,-5));
  const castOriginRef=useRef(new THREE.Vector3());
  const scaledTargetOriginRef=useRef(new THREE.Vector3());
  const scaledTargetDirectionRef=useRef(new THREE.Vector3());
  const scaledTargetResultRef=useRef(new THREE.Vector3());

  const [uiPhase,setUiPhase]=useState<Phase>("idle");
  const [journalOpen,setJournalOpen]=useState(false);
  const [photos,setPhotos]=useState<JournalPhoto[]>([]);
  const [duel,setDuel]=useState<Duel|null>(null);
  const [duels,setDuels]=useState(EMPTY_DUELS);
  const [baitEnabled,setBaitEnabled]=useState(false);
  const [shallows,setShallows]=useState(false);
  const castBaitRef=useRef(false);
  const [viewCreature,setViewCreature]=useState<Creature|null>(null);
  const [viewSize,setViewSize]=useState(0);
  const [photoData,setPhotoData]=useState<{url:string;creature:Creature;sizeCm:number;rotation:number}|null>(null);
  const [saveNotice,setSaveNotice]=useState("");
  const [activePage,setActivePage]=useState(0);
  const [stickerMode,setStickerMode]=useState<string|null>(null);
  const [selectedPhoto,setSelectedPhoto]=useState<number|null>(null);
  const [showSleepMenu,setShowSleepMenu]=useState(false);
  const [sleepFade,setSleepFade]=useState(false);
  const sleepFadeTimerRef=useRef<number|undefined>(undefined);
  const [showStore,setShowStore]=useState(false);
  const [showSettings,setShowSettings]=useState(false);
  const [hudVisible,setHudVisible]=useState(true);
  const [settingsTab,setSettingsTab]=useState<"audio"|"graphics"|"gameplay"|"controls"|"more">("audio");
  const [showTitleScreen,setShowTitleScreen]=useState(true);
  const [showResetConfirm,setShowResetConfirm]=useState(false);
  const [fishCoins,setFishCoins]=useState(0);
  const [ownedItems,setOwnedItems]=useState<Set<string>>(new Set());
  const [settings,setSettings]=useState<GameSettings>({...DEFAULT_SETTINGS});
  const [firstPersonMode,setFirstPersonMode]=useState(false);
  const [hasLoadedSave,setHasLoadedSave]=useState(false);
  gamePausedRef.current=showTitleScreen||showSettings||showStore||showSleepMenu||journalOpen||showResetConfirm||duel!==null||visitor!==null;
  const settingsRef=useRef(settings);
  settingsRef.current=settings;
  const saveSnapshotRef=useRef<SavedGame>({photos,fishCoins,ownedItems:Array.from(ownedItems),settings,duels,trail:trailProgress});
  saveSnapshotRef.current={photos,fishCoins,ownedItems:Array.from(ownedItems),settings,duels,trail:trailProgress};

  const updateTrail=useCallback((progress:typeof EMPTY_TRAIL)=>{
    trailProgressRef.current=progress;
    setTrailProgress(progress);
  },[]);
  const greet=useCallback((npc:Visitor)=>{
    if(gamePausedRef.current||gsRef.current.phase!=="idle"||Math.hypot(CHAR_POS.x-npc.x,CHAR_POS.z-npc.z)>3.2)return;
    clearMovementInputs();moveTargetActiveRef.current=false;waypointsRef.current=[];
    moveVelRef.current.set(0,0,0);
    setVisitor(npc);
  },[clearMovementInputs]);
  const leaveDialogue=useCallback(()=>{setVisitor(null);requestAnimationFrame(()=>rootRef.current?.focus());},[]);
  const finishFavor=useCallback(()=>{
    if(!visitor)return;
    const next=completeFavor(trailProgressRef.current,visitor.id);
    if(next===trailProgressRef.current)return;
    updateTrail(next);
    if(visitor.id==="pip")setDuels(current=>({...current,bait:current.bait+3}));
    audioRef.current?.playSuccess();
  },[visitor,updateTrail]);

  const startTravel=useCallback(()=>{
    if(gamePausedRef.current||gsRef.current.phase!=="idle") return;
    const travel=travelRef.current;
    travel.held=true;
    if(travel.mode==="glide"){
      travel.mode="fall";travel.glide.set(0,0,0);travel.held=false;return;
    }
    if(travel.stamina<.3||travel.mode==="climb")return;
    const ground=getTerrainHeight(CHAR_POS.x,CHAR_POS.z);
    const facing=charFacingYawRef.current;
    const forward=moveVelRef.current.lengthSq()>.25?moveVelRef.current:travel.glide.set(Math.sin(facing),0,Math.cos(facing));
    const aimX=forward.x,aimZ=forward.z;
    const ahead=getTerrainHeight(CHAR_POS.x+Math.sign(aimX)*.72,CHAR_POS.z+Math.sign(aimZ)*.72);
    if(travel.mode==="fall"||(ground>3.8&&ahead-ground<.56)){
      travel.mode="glide";
      travel.vertical=0;
      travel.glide.set(aimX,0,aimZ).normalize();
      CHAR_POS.y+=.92;
      moveTargetActiveRef.current=false;waypointsRef.current=[];
    }
  },[]);

  const sleepToTime=useCallback((target:number)=>{
    setShowSleepMenu(false);
    setSleepFade(true);
    if(sleepFadeTimerRef.current!==undefined) window.clearTimeout(sleepFadeTimerRef.current);
    sleepFadeTimerRef.current=window.setTimeout(()=>{
      const elapsed=(gsRef.current.time/1200)%1;
      dayTimeRef.current=((target-elapsed)%1+1)%1;
      sleepFadeTimerRef.current=window.setTimeout(()=>setSleepFade(false),140);
    },280);
  },[]);
  useEffect(()=>()=>{if(sleepFadeTimerRef.current!==undefined)window.clearTimeout(sleepFadeTimerRef.current);},[]);

  const initAudio=useCallback(()=>{
    if(audioInited.current) return;
    audioInited.current=true;
    audioRef.current=mkAudio();
    audioRef.current.startAmbient();
    const current=settingsRef.current;
    audioRef.current.setVolumes({master:current.master,music:current.music,sfx:current.sfx,ambience:current.ambience,muted:current.muted});
    audioRef.current.setWaterSounds(current.waterSounds);
  },[]);

  const saveGame=useCallback((snapshot=saveSnapshotRef.current)=>{
    if(typeof window==="undefined") return;
    let result;
    try {
      result=writeSavedGame(window.localStorage,snapshot);
    } catch(error) {
      setSaveNotice(`Save failed: ${error instanceof Error?error.message:"browser storage is unavailable."}`);
      return;
    }
    if(!result.ok){
      setSaveNotice(`Save failed: ${result.error ?? "browser storage is unavailable."}`);
    } else if(result.degraded){
      setSaveNotice(`Storage is full; only the newest ${result.photosKept} journal photos were saved.`);
    } else {
      setSaveNotice("Progress saved.");
    }
  },[]);

  const closeSettings=useCallback(()=>{
    setShowSettings(false);
    if(returnToTitleAfterSettingsRef.current){
      returnToTitleAfterSettingsRef.current=false;
      setShowTitleScreen(true);
    }
  },[]);

  const returnToTitle=useCallback(()=>{
    const gs=gsRef.current;
    gs.phase="idle";
    gs.mouseDown=false;
    gs.bobberLanded=false;
    gs.biteTimer=0;
    gs.flashAlpha=0;
    gs.floatTexts.forEach(text=>text.element?.remove());
    gs.floatTexts=[];
    clearMovementInputs();
    moveVelRef.current.set(0,0,0);
    moveTargetActiveRef.current=false;
    setUiPhase("idle");
    setViewCreature(null);
    setViewSize(0);
    setPhotoData(null);
    setShowSettings(false);
    returnToTitleAfterSettingsRef.current=false;
    setShowStore(false);
    setShowSleepMenu(false);
    setJournalOpen(false);
    setShowResetConfirm(false);
    setVisitor(null);
    setShowTitleScreen(true);
  },[clearMovementInputs]);

  const project3D=useCallback((pos:THREE.Vector3,target={x:0,y:0})=>{
    if(!threeRef.current) return target;
    const {camera,renderer}=threeRef.current;
    const p=projectVectorRef.current.copy(pos).project(camera);
    target.x=(p.x+1)/2*renderer.domElement.clientWidth;
    target.y=(-p.y+1)/2*renderer.domElement.clientHeight;
    return target;
  },[]);

  const spawnSplash3D=useCallback((x:number,z:number,n=14)=>{
    const gs=gsRef.current;
    ripplePulseRef.current=gs.time;
    for(let i=0;i<n;i++){
      const a=(Math.random()-0.5)*Math.PI*2,sp=1.5+Math.random()*4;
      pushParticle(gs,{x,y:activeLakeRef.current?.y??0,z,vx:Math.cos(a)*sp,vy:2.5+Math.random()*4.5,vz:Math.sin(a)*sp,life:0.5+Math.random()*0.65,maxLife:1.15,r:0.35+Math.random()*0.3,g:0.78+Math.random()*0.22,b:0.9,sz:0.08+Math.random()*0.14,type:"splash"});
    }
  },[]);

  const spawnFishTrail=useCallback((sx:number,sz:number,tx:number,tz:number,willBite:boolean)=>{
    const gs=gsRef.current;
    const dx=tx-sx, dz=tz-sz;
    const dist=Math.max(0.001,Math.hypot(dx,dz));
    const perpX=-dz/dist;
    const perpZ=dx/dist;
    const midX=sx+dx*0.5 + perpX*(dist*0.18)*(Math.random()<0.5?1:-1);
    const midZ=sz+dz*0.5 + perpZ*(dist*0.18)*(Math.random()<0.5?1:-1);
    const count=willBite?12:10;
    for(let i=0;i<count;i++){
      const t=i/(count-1);
      const curveT = Math.max(0, Math.min(1, t + (Math.random()-0.5)*0.08));
      const inv=1-curveT;
      const px = inv*inv*sx + 2*inv*curveT*midX + curveT*curveT*tx;
      const pz = inv*inv*sz + 2*inv*curveT*midZ + curveT*curveT*tz;
      const dvx = 2*inv*(midX-sx) + 2*curveT*(tx-midX);
      const dvz = 2*inv*(midZ-sz) + 2*curveT*(tz-midZ);
      const speed = willBite ? 0.18 + Math.random()*0.08 : 0.08 + Math.random()*0.08;
      const len=Math.max(0.001,Math.hypot(dvx,dvz));
      const vx = dvx/len*speed + (Math.random()-0.5)*0.02;
      const vz = dvz/len*speed + (Math.random()-0.5)*0.02;
      const life = willBite ? 1.4 + Math.random()*0.55 : 0.9 + Math.random()*0.45;
      pushParticle(gs,{
        x:px,
        y:(activeLakeRef.current?.y??0)+0.02 + Math.random()*0.04,
        z:pz,
        vx,vz,vy:Math.random()*0.02,
        life,maxLife:life,
        r:willBite?0.85:0.65,
        g:willBite?0.95:0.75,
        b:1,
        sz:willBite?0.06+Math.random()*0.05:0.045+Math.random()*0.04,
        type:"fishTrail",
        trailPhase:Math.random()*Math.PI*2,
        trailCurv:(Math.random()<0.5?1:-1)*(0.10+Math.random()*0.08),
        trailTargetX:tx,
        trailTargetZ:tz,
      });
    }
  },[]);

  const addFloatText=useCallback((wx:number,wy:number,wz:number,text:string,color:string)=>{
    const gs=gsRef.current;
    const {x,y}=project3D(new THREE.Vector3(wx,wy,wz));
    const element=document.createElement("div");
    element.className="sp-float-text";
    element.textContent=text;
    element.style.color=color;
    floatTextLayerRef.current?.appendChild(element);
    if(gs.floatTexts.length>=32) gs.floatTexts.shift()?.element?.remove();
    gs.floatTexts.push({wx,wy,wz,vy:-1.3,text,color,life:2.8,maxLife:2.8,scale:0,sx:x,sy:y,element});
  },[project3D]);

  const capturePhoto=useCallback((creature:Creature)=>captureFishPhoto(creature.id,0.8+Math.random()*4),[]);

  // ── Cast target scaling ───────────────────────────────────────────────
  // When the player charges a cast, the throw should travel farther. This helper
  // converts the raw pointer target into a cast destination that grows with the
  // charge amount while still staying inside the pond bounds.
  const getScaledTarget=useCallback(()=>{
    const gs=gsRef.current;
    const origin=scaledTargetOriginRef.current.set(CHAR_POS.x,0,CHAR_POS.z);
    const dir=scaledTargetDirectionRef.current.subVectors(castTarget.current,origin);
    dir.y=0;
    const rawLen=dir.length();
    // Guard: if player clicks on character, cast straight toward pond centre
    if(rawLen<0.1){ dir.set(0,0,-1); }
    else { dir.divideScalar(rawLen); }
    const maxDist=Math.max(1.5,rawLen);
    const chargedDist=1.5+(maxDist-1.5)*Math.max(0.08,gs.chargeLevel);
    const result=scaledTargetResultRef.current.copy(origin).addScaledVector(dir,chargedDist);
    const lake=activeLakeRef.current;
    const clamped=lake?clampExtraWater(result.x,result.z,lake):clampToWater(result.x,result.z);
    result.x=clamped.x;
    result.z=clamped.z;
    result.y=lake?.y??0;
    return result;
  },[]);

  const applyFpLookDelta=useCallback((deltaX:number,deltaY:number)=>{
    const yawDelta=deltaX;
    const pitchDelta=settings.invertLook ? -deltaY : deltaY;
    fpLookYawRef.current += yawDelta * 0.0035 * settings.cameraSensitivity * 2;
    fpLookPitchRef.current += pitchDelta * -0.0028 * settings.cameraSensitivity * 2;
    fpLookPitchRef.current=Math.max(-0.5,Math.min(0.65,fpLookPitchRef.current));
  },[settings.invertLook,settings.cameraSensitivity]);

  // ── Main gameplay update loop ────────────────────────────────────────
  // This runs every frame and advances the fishing state. It manages movement,
  // particles, bobber activity, bite timing, reeling, and the transitions between
  // each phase of the catch loop.
  const updateGame=useCallback((dt:number)=>{
    const gs=gsRef.current;
    const lake=activeLakeRef.current, waterY=lake?.y??0;
    gs.time+=dt;
    gs.flashAlpha=Math.max(0,gs.flashAlpha-dt*2.5);
    gs.shakeAmt*=0.78;

    const canMove=gs.phase==="idle"||gs.phase==="charging"||gs.phase==="casting"||gs.phase==="fishing"||gs.phase==="bite";
    if(canMove){
      const keys=moveKeysRef.current;
      const target=charTargetRef.current;
      const sc=threeRef.current;
      const travel=travelRef.current;
      const capacity=featherCapacity(trailProgressRef.current);
      const inputForward=(keys.forward?1:0)+(keys.back?-1:0);
      const inputSide=(keys.right?1:0)+(keys.left?-1:0);
      const inputLen=Math.hypot(inputForward,inputSide);

      const moveDir=moveDirRef.current.set(0,0,0);
      if(sc){
        if(firstPersonMode){
          moveDir.set(0,0,-1).applyAxisAngle(worldUpRef.current,fpLookYawRef.current);
        } else {
          const orbitDir=orbitDirRef.current.copy(orbitOffsetRef.current).negate().setY(0);
          if(orbitDir.lengthSq()>0.0001){
            moveDir.copy(orbitDir.normalize());
          } else {
            const camDir=cameraDirRef.current;
            sc.camera.getWorldDirection(camDir);
            camDir.y=0;
            if(camDir.lengthSq()>0.0001){
              moveDir.copy(camDir.normalize());
            } else {
              moveDir.set(0,0,-1);
            }
          }
        }
      }

      if(inputLen>0){
        moveTargetActiveRef.current=false;waypointsRef.current=[];
        const rightDir=rightDirRef.current.crossVectors(moveDir,worldUpRef.current).normalize();
        const desiredVx=(rightDir.x*(inputSide/inputLen))+(moveDir.x*(inputForward/inputLen));
        const desiredVz=(rightDir.z*(inputSide/inputLen))+(moveDir.z*(inputForward/inputLen));
        const desiredSpeed=travel.mode==="climb"?2.2:sprintRef.current?6.6:4.4;
        moveVelRef.current.x+=(desiredVx*desiredSpeed-moveVelRef.current.x)*Math.min(1,dt*13);
        moveVelRef.current.z+=(desiredVz*desiredSpeed-moveVelRef.current.z)*Math.min(1,dt*13);
        charFacingYawRef.current=Math.atan2(desiredVx,desiredVz);
      } else if(moveTargetActiveRef.current){
        const dx=target.x-CHAR_POS.x;
        const dz=target.z-CHAR_POS.z;
        const dist=Math.hypot(dx,dz);
        if(dist>0.14 || (waypointsRef.current.length===0&&dist>0.06)){
          const desiredSpeed=Math.min(4.2,dist/Math.max(dt,0.001)*0.7);
          const desiredVx=(dx/dist)*desiredSpeed;
          const desiredVz=(dz/dist)*desiredSpeed;
          moveVelRef.current.x+=(desiredVx-moveVelRef.current.x)*Math.min(1,dt*9);
          moveVelRef.current.z+=(desiredVz-moveVelRef.current.z)*Math.min(1,dt*9);
        } else if(waypointsRef.current.length){
          const [x,z]=waypointsRef.current.shift()!;
          target.set(x,getTerrainHeight(x,z),z);
        } else {
          moveTargetActiveRef.current=false;
          const brake=Math.exp(-dt*11);
          moveVelRef.current.x*=brake;
          moveVelRef.current.z*=brake;
        }
      } else {
        const brake=Math.exp(-dt*11);
        moveVelRef.current.x*=brake;
        moveVelRef.current.z*=brake;
      }

      if(travel.mode==="glide"||travel.mode==="fall"){
        if(travel.mode==="glide"){
          const steer=moveVelRef.current;
          if(inputLen>0&&steer.lengthSq()>.09)travel.glide.lerp(cameraSampleRef.current.copy(steer).normalize(),Math.min(1,dt*4)).normalize();
          travel.stamina=Math.max(0,travel.stamina-dt*.28);
          travel.vertical=-1.85;
          if(travel.stamina===0)travel.mode="fall";
          charFacingYawRef.current=Math.atan2(travel.glide.x,travel.glide.z);
        } else {
          travel.vertical=Math.max(-12,travel.vertical-10*dt);
          if(inputLen>0&&moveVelRef.current.lengthSq()>.05)travel.glide.lerp(cameraSampleRef.current.copy(moveVelRef.current).normalize(),Math.min(1,dt*3)).normalize();
        }
        const speed=travel.mode==="glide"?10.8:4.6;
        const next=clampToMap(CHAR_POS.x+travel.glide.x*dt*speed,CHAR_POS.z+travel.glide.z*dt*speed);
        const nextGround=supportHeight(sc,next.x,next.z,CHAR_POS.y+CHAR_FOOT_HEIGHT)-CHAR_FOOT_HEIGHT;
        const nextY=CHAR_POS.y+travel.vertical*dt;
        if(nextGround<=CHAR_POS.y+.44&&clearGround(sc,next.x,next.z,Math.max(nextY,nextGround)+CHAR_FOOT_HEIGHT)){
          CHAR_POS.x=next.x;CHAR_POS.z=next.z;
        }
        CHAR_POS.y=nextY;
        const floor=supportHeight(sc,CHAR_POS.x,CHAR_POS.z,CHAR_POS.y+CHAR_FOOT_HEIGHT-travel.vertical*dt)-CHAR_FOOT_HEIGHT;
        if(CHAR_POS.y<=floor){
          if(extraLakeAt(CHAR_POS.x,CHAR_POS.z,-.045)||!onLand(CHAR_POS.x,CHAR_POS.z,0)){
            const lake=extraLakeAt(CHAR_POS.x,CHAR_POS.z);
            const cx=lake?.x??0, cz=lake?.z??-5;
            const dx=CHAR_POS.x-cx,dz=CHAR_POS.z-cz;
            const len=Math.max(.1,Math.hypot(dx,dz));
            let found=false;
            for(let d=1;d<14;d+=.4){
              const x=CHAR_POS.x+dx/len*d,z=CHAR_POS.z+dz/len*d;
              if(!extraLakeAt(x,z,.015)&&onLand(x,z,0)&&clearGround(sc,x,z,getTerrainHeight(x,z))){
                CHAR_POS.set(x,getTerrainHeight(x,z)-CHAR_FOOT_HEIGHT,z);found=true;break;
              }
            }
            if(!found)CHAR_POS.copy(travel.safe);
          } else CHAR_POS.y=floor;
          travel.mode="walk";travel.vertical=0;moveVelRef.current.set(0,0,0);
        }
      } else {
        const nextX=CHAR_POS.x+moveVelRef.current.x*dt;
        const nextZ=CHAR_POS.z+moveVelRef.current.z*dt;
        const origin:Point=[CHAR_POS.x,CHAR_POS.z];
        const clamped=clampToMap(nextX,nextZ);
        const grade=uphillGrade(origin,[clamped.x,clamped.z],getTerrainHeight);
        const climbing=travel.held&&travel.stamina>.01&&grade>.6&&canClimbAt(CHAR_POS.x,CHAR_POS.z)&&gs.phase==="idle";
        const stepTo=(x:number,z:number)=>canGroundStep(sc,origin,[x,z],climbing,CHAR_POS.y+CHAR_FOOT_HEIGHT);
        if(stepTo(clamped.x,clamped.z)){
          CHAR_POS.x=clamped.x;CHAR_POS.z=clamped.z;
        } else if(grade<-.93&&inputLen>0&&gs.phase==="idle"&&CHAR_POS.x>10){
          travel.mode=travel.held&&travel.stamina>.25?"glide":"fall";
          travel.glide.copy(moveVelRef.current).normalize();
          travel.vertical=-.5;
        } else {
          const xOnly=clampToMap(nextX,CHAR_POS.z), zOnly=clampToMap(CHAR_POS.x,nextZ);
          const dx=Math.abs(xOnly.x-CHAR_POS.x),dz=Math.abs(zOnly.z-CHAR_POS.z);
          if(dx>.001&&stepTo(xOnly.x,xOnly.z)){CHAR_POS.x=xOnly.x;moveVelRef.current.z=0;}
          else if(dz>.001&&stepTo(zOnly.x,zOnly.z)){CHAR_POS.z=zOnly.z;moveVelRef.current.x=0;}
          else {moveTargetActiveRef.current=false;waypointsRef.current=[];moveVelRef.current.set(0,0,0);}
        }
        if(travel.mode!=="glide"&&travel.mode!=="fall"){
          const ground=supportHeight(sc,CHAR_POS.x,CHAR_POS.z,CHAR_POS.y+CHAR_FOOT_HEIGHT)-CHAR_FOOT_HEIGHT;
          if(CHAR_POS.y-ground>.75){travel.mode="fall";travel.glide.copy(moveVelRef.current).normalize();travel.vertical=0;}
          else CHAR_POS.y=ground;
          if(climbing){
            travel.mode="climb";travel.stamina=Math.max(0,travel.stamina-dt*.77);
          } else if(CHAR_POS.y-ground<=.75) {
            travel.mode="walk";
            travel.stamina=Math.min(capacity,travel.stamina+dt*.92);
            travel.safe.copy(CHAR_POS);
          }
        }
      }
      if(staminaRef.current){staminaRef.current.max=capacity;staminaRef.current.value=travel.stamina;}
      const area=zoneAt(CHAR_POS.x,CHAR_POS.z);
      if(area!==zoneRef.current){zoneRef.current=area;setZone(area);}
      const nearby=gs.phase==="idle"&&travel.mode==="walk"?(VISITORS.find(n=>Math.hypot(n.x-CHAR_POS.x,n.z-CHAR_POS.z)<3)??null):null;
      if(nearby!==visitorRef.current){visitorRef.current=nearby;setNearVisitor(nearby);}
      const pickup=sc?.trail.items.find(({info,y})=>!trailProgressRef.current.collected.includes(info.id)&&
        Math.abs(CHAR_POS.y+.8-y)<1.25&&Math.hypot(CHAR_POS.x-info.x,CHAR_POS.z-info.z)<1.03);
      if(pickup){
        const {info}=pickup;
        updateTrail({...trailProgressRef.current,collected:[...trailProgressRef.current.collected,info.id]});
        if(info.kind==="feather")travel.stamina=featherCapacity(trailProgressRef.current);
        addFloatText(info.x,pickup.y+1.2,info.z,info.kind==="feather"?"+1 lucky feather":info.kind==="shell"?"+1 shell":info.kind==="hat"?"Mara’s hat found":info.name,"#ffe59a");
        audioRef.current?.playSuccess();
      }
      const facing=charFacingYawRef.current;
      ROD_TIP.set(
        CHAR_POS.x+0.8*Math.cos(facing)+0.7*Math.sin(facing),
        CHAR_POS.y+3.96,
        CHAR_POS.z-0.8*Math.sin(facing)+0.7*Math.cos(facing),
      );
    }

    if(["fishing","bite"].includes(gs.phase)){
      const lineLength=ROD_TIP.distanceTo(bobberPos.current);
      if(lineLength>FISH_LINE_MAX_DISTANCE){
        gs.phase="idle";
        gs.bobberLanded=false;
        gs.currentCreature=null;
        gs.currentSizeCm=0;
        setViewCreature(null);
        setViewSize(0);
        setUiPhase("idle");
        addFloatText(CHAR_POS.x,CHAR_POS.y+3.0,CHAR_POS.z,"Line snapped!","#ff7070");
        audioRef.current?.playMiss();
      }
    }

    // Ambient particles share the capped Points buffer and fade with the time-of-day palette.
    const dayFx=dayFxRef.current;
    const quality= settingsRef.current.qualityPreset;
    const particleScale=quality==="Low"?0.45:quality==="Medium"?0.72:quality==="Ultra"?1.1:1;
    const pollenLimit=Math.round(28*particleScale*dayFx.pollen);
    const fireflyLimit=Math.round(12*particleScale*dayFx.fireflies);
    if(pollenLimit>0&&Math.random()<dt*2.5*dayFx.pollen&&countParticles(gs,"pollen")<pollenLimit){
      pushParticle(gs,{x:(Math.random()-0.5)*24,y:0.5+Math.random()*3.5,z:-1-Math.random()*14,vx:(Math.random()-0.5)*0.4,vy:0.12+Math.random()*0.22,vz:(Math.random()-0.5)*0.18,life:3+Math.random()*5,maxLife:8,r:1,g:0.96,b:0.6,sz:0.07+Math.random()*0.055,type:"pollen"});
    }
    if(fireflyLimit>0&&Math.random()<dt*dayFx.fireflies&&countParticles(gs,"firefly")<fireflyLimit){
      pushParticle(gs,{x:(Math.random()-0.5)*22,y:0.5+Math.random()*2.5,z:-0.5-Math.random()*12,vx:(Math.random()-0.5)*0.55,vy:(Math.random()-0.5)*0.28,vz:(Math.random()-0.5)*0.38,life:2+Math.random()*4,maxLife:6,r:0.55,g:1,b:0.3,sz:0.1+Math.random()*0.09,type:"firefly"});
    }
    // Campfire sparks begin just above the fire.
    if(Math.random()<dt*6){
      const fire=threeRef.current;
      if(fire) pushParticle(gs,{x:fire.campfireX+(Math.random()-0.5)*0.4,y:fire.campfireY+0.8+Math.random()*0.3,z:fire.campfireZ+(Math.random()-0.5)*0.4,vx:(Math.random()-0.5)*0.8,vy:1.5+Math.random()*2.5,vz:(Math.random()-0.5)*0.8,life:0.4+Math.random()*0.5,maxLife:0.9,r:1,g:0.45+Math.random()*0.4,b:0.05,sz:0.05+Math.random()*0.07,type:"spark"});
    }

    for(let i=0;i<gs.particles.length;){
      const p=gs.particles[i];
      p.x+=p.vx*dt*60; p.y+=p.vy*dt*60; p.z+=p.vz*dt*60;
      if(p.type==="splash"||p.type==="spark") p.vy-=0.07*dt*60;
      if(p.type==="fishTrail"){
        p.vy*=0.92;
        if(typeof p.trailPhase!=="undefined" && typeof p.trailCurv!=="undefined"){
          p.trailPhase += dt*0.75;
          const sway = Math.sin(p.trailPhase)*p.trailCurv;
          const tx = p.trailTargetX ?? p.x;
          const tz = p.trailTargetZ ?? p.z;
          const dirX = tx - p.x;
          const dirZ = tz - p.z;
          const len = Math.max(0.001, Math.hypot(dirX,dirZ));
          p.vx += dirX/len * 0.003 + (-dirZ/len) * sway * 0.08;
          p.vz += dirZ/len * 0.003 + (dirX/len) * sway * 0.08;
        } else {
          p.vx += (Math.random()-0.5)*0.005;
          p.vz += (Math.random()-0.5)*0.005;
        }
        p.vx *= 0.92;
        p.vz *= 0.92;
        p.y = Math.max(waterY+.02, Math.min(waterY+.12, p.y + (Math.random()-0.5)*0.001));
      }
      if(p.type==="pollen"){ p.vx+=Math.sin(gs.time*1.7+p.z*0.1)*0.012; }
      if(p.type==="firefly"){ p.vx+=Math.sin(gs.time*1.3+p.z*0.06)*0.018; p.vy+=Math.cos(gs.time+p.x*0.05)*0.012; }
      p.life-=dt;
      if(p.life>0&&p.y>-3) i++;
      else gs.particles.splice(i,1);
    }

    for(let i=gs.floatTexts.length-1;i>=0;i--){
      const ft=gs.floatTexts[i];
      ft.sy-=ft.vy*dt*55;
      ft.life-=dt;
      ft.scale=Math.min(1,ft.scale+dt*8);
      if(ft.life<=0){
        ft.element?.remove();
        gs.floatTexts.splice(i,1);
      } else if(ft.element){
        ft.element.style.left=`${ft.sx}px`;
        ft.element.style.top=`${ft.sy}px`;
        ft.element.style.opacity=`${Math.min(1,(ft.life/ft.maxLife)*2.5)*ft.scale}`;
        ft.element.style.transform=`translate(-50%,-50%) scale(${ft.scale})`;
      }
    }

    switch(gs.phase){
      case "charging":
        gs.chargeLevel=Math.min(1,settings.defaultCastStrength+(gs.time-gs.chargeStartTime)/1.8*(1-settings.defaultCastStrength));
        if(chargeFillRef.current){
          chargeFillRef.current.style.width=`${gs.chargeLevel*100}%`;
          chargeFillRef.current.style.background=gs.chargeLevel<0.45?"#508030":gs.chargeLevel<0.8?"#e09030":"#c83818";
        }
        scaledCastTarget.current.copy(getScaledTarget());
        break;
      case "casting":{
        gs.castAnimT+=dt*2.4;
        const p=Math.min(1,gs.castAnimT),ease=1-(1-p)*(1-p);
        bobberPos.current.lerpVectors(castOriginRef.current,scaledCastTarget.current,ease);
        bobberPos.current.y=castOriginRef.current.y*(1-ease)+scaledCastTarget.current.y*ease+Math.sin(p*Math.PI)*3.5*gs.chargeLevel;
        if(p>=1){
          gs.phase="fishing"; gs.bobberLanded=true;
          castBaitRef.current=!shallows&&baitEnabled&&duels.bait>0;
          gs.biteDelay=rollBiteDelay(ownedItems.has("cozy_blanket"),castBaitRef.current); gs.biteTimer=0;
          bobberPos.current.copy(scaledCastTarget.current);
          gs.slash={x:scaledCastTarget.current.x,z:scaledCastTarget.current.z,dir:Math.random()*Math.PI*2,life:0.22,maxLife:0.22};
          spawnSplash3D(scaledCastTarget.current.x,scaledCastTarget.current.z,16);
          audioRef.current?.playSplash(); setUiPhase("fishing");
        }
        break;
      }
      case "fishing":
        bobberPos.current.y=waterY+Math.sin(gs.time*2.1)*0.065;
        if(Math.random()<dt*1.8){
          pushParticle(gs,{x:bobberPos.current.x+(Math.random()-0.5)*0.5,y:waterY+Math.random()*0.08,z:bobberPos.current.z+(Math.random()-0.5)*0.5,vx:(Math.random()-0.5)*0.18,vy:0.35+Math.random()*0.6,vz:(Math.random()-0.5)*0.18,life:0.7+Math.random()*0.7,maxLife:1.4,r:0.35,g:0.82,b:1,sz:0.055+Math.random()*0.08,type:"bubble"});
        }
        const timeUntilBite = gs.biteDelay - gs.biteTimer;
        if(timeUntilBite < 2.2 && Math.random() < dt*1.6){
          const angle = Math.random()*Math.PI*2;
          const radius = 2.2 + Math.random()*3.2;
          const sx = bobberPos.current.x + Math.cos(angle)*radius;
          const sz = bobberPos.current.z + Math.sin(angle)*radius;
          if(lake?extraLakeAt(sx,sz)===lake:inPondXZ(sx,sz,0.3)){
            const willBite = Math.random() < 0.5 || timeUntilBite < 1.0;
            spawnFishTrail(sx,sz,bobberPos.current.x,bobberPos.current.z,willBite);
          }
        }
        gs.biteTimer+=dt;
        const biteProgress=Math.max(0,Math.min(1,gs.biteTimer/gs.biteDelay));
        if(biteProgressRef.current) biteProgressRef.current.style.transform=`scaleX(${biteProgress})`;
        if(gs.biteTimer>=gs.biteDelay){ gs.phase="bite"; gs.biteWindow=0; audioRef.current?.playBite(); if(settings.vibration) navigator.vibrate?.(90); spawnSplash3D(bobberPos.current.x,bobberPos.current.z,12); gs.shakeAmt=9; setUiPhase("bite"); }
        if(biteBubbleRef.current&& !firstPersonMode && settings.bobberIndicator){
          const pos=project3D(bobberScreenWorldRef.current.copy(bobberPos.current).setY(waterY+1.6),projectPointRef.current);
          biteBubbleRef.current.style.display="flex";
          biteBubbleRef.current.style.left=`${pos.x}px`;
          biteBubbleRef.current.style.top=`${pos.y-55}px`;
        }
        break;
      case "bite":
        gs.biteWindow+=dt;
        bobberPos.current.y=waterY-(Math.sin(gs.time*10)*0.16+0.13);
        const biteWindowLimit=(settings.fishingAssist?2.5:1.6)*(ownedItems.has("comfy_chair")?1.5:1);
        if(gs.biteWindow>biteWindowLimit){ gs.phase="fishing"; gs.biteTimer=0; gs.biteDelay=rollBiteDelay(ownedItems.has("cozy_blanket"),castBaitRef.current); addFloatText(CHAR_POS.x,CHAR_POS.y+3,CHAR_POS.z,"Too slow!","#ff7070"); audioRef.current?.playMiss(); setUiPhase("fishing"); }
        break;
      case "caught": gs.creatureT+=dt; break;
      case "snapping":
        gs.flashAlpha=Math.min(1,gs.flashAlpha+dt*8);
        if(gs.flashAlpha>=0.9&&!gs.snapTriggered){ gs.snapTriggered=true; const url=capturePhoto(gs.currentCreature!); setPhotoData({url,creature:gs.currentCreature!,sizeCm:gs.currentSizeCm,rotation:(Math.random()-0.5)*6}); gs.phase="developing"; gs.bobberLanded=false; setUiPhase("developing"); }
        break;
    }

    if(flashRef.current) flashRef.current.style.opacity=String(gs.flashAlpha);
    if(gs.phase!=="bite"&&biteBubbleRef.current) biteBubbleRef.current.style.display="none";
    if(gs.phase!=="fishing"&&biteProgressRef.current) biteProgressRef.current.style.transform="scaleX(0)";
  },[spawnSplash3D,addFloatText,capturePhoto,project3D,getScaledTarget,ownedItems,baitEnabled,shallows,duels.bait,settings.fishingAssist,settings.bobberIndicator,settings.vibration,settings.defaultCastStrength,firstPersonMode,updateTrail]);

  // ── render3D ─────────────────────────────────────────────
  const discLocalPosition=new THREE.Vector3();
  const render3D=useCallback((dt:number)=>{
    const sc=threeRef.current; if(!sc) return;
    const gs=gsRef.current,t=gs.time;
    const{renderer,scene,camera,controls,bobberGroup,fishLine,lineGeo,arcLine,arcGeo,aimDot,rippleRings,pPos,pCol,pSz,pGeo,pSys,mistMeshes,godRays,lilyPads,starMat,grassMesh,grassMaxCount,grassWindTime,treeWindTime,waterMesh,waterUniforms,foamMesh,ambientLight,sun,hemiLight,canopyMaterials,fireOuter,fireInner,campLight,lanternLight,tentLight,tentGlow,fishShadows,charGroup,charShadow,skyUniforms,cloudMaterials,sunDisc,moonDisc}=sc;

    // ── Character lerp to CHAR_POS ───────────────────────────────
    charLerpRef.current.lerp(CHAR_POS,1-Math.exp(-dt*12));
    charGroup.visible=!firstPersonMode;
    charShadow.visible=!firstPersonMode;
    sc.leafGlider.visible=travelRef.current.mode==="glide";
    sc.rod.visible=travelRef.current.mode!=="glide"&&travelRef.current.mode!=="climb";

    const walkDir=renderWalkDirRef.current.set(moveVelRef.current.x,0,moveVelRef.current.z);
    if(walkDir.lengthSq()>0.0001&&travelRef.current.mode!=="glide"){
      const targetYaw=Math.atan2(walkDir.x,walkDir.z);
      charFacingYawRef.current=THREE.MathUtils.lerp(charFacingYawRef.current,targetYaw,0.18);
    } else if(moveTargetActiveRef.current){
      const dx=charTargetRef.current.x-charLerpRef.current.x;
      const dz=charTargetRef.current.z-charLerpRef.current.z;
      const dist=Math.hypot(dx,dz);
      if(dist>0.04){
        const targetYaw=Math.atan2(dx,dz);
        charFacingYawRef.current=THREE.MathUtils.lerp(charFacingYawRef.current,targetYaw,0.12);
      }
    }
    charGroup.rotation.y=charFacingYawRef.current;

    const walkSpeed=Math.hypot(moveVelRef.current.x,moveVelRef.current.z);
    const inputMoving=Boolean(moveKeysRef.current.forward||moveKeysRef.current.back||moveKeysRef.current.left||moveKeysRef.current.right);
    const isWalking=walkSpeed>0.03 || inputMoving || moveTargetActiveRef.current;
    const walkPhase=isWalking ? t*11.5 + walkSpeed*0.8 : 0;
    charGroup.position.copy(charLerpRef.current);
    charShadow.position.set(charLerpRef.current.x,getTerrainHeight(charLerpRef.current.x,charLerpRef.current.z)+0.025,charLerpRef.current.z);

    const bodyRoot=charGroup.getObjectByName("bodyRoot") as THREE.Group|undefined;
    const leftLegRoot=charGroup.getObjectByName("leftLegRoot") as THREE.Group|undefined;
    const rightLegRoot=charGroup.getObjectByName("rightLegRoot") as THREE.Group|undefined;
    const leftArmRoot=charGroup.getObjectByName("leftArmRoot") as THREE.Group|undefined;
    const rightArmRoot=charGroup.getObjectByName("rightArmRoot") as THREE.Group|undefined;
    if(bodyRoot){
      const bodyBob=isWalking?Math.sin(walkPhase)*0.015:0;
      const bodyLean=isWalking?Math.sin(walkPhase+Math.PI/2)*0.03:0;
      bodyRoot.position.y=THREE.MathUtils.damp(bodyRoot.position.y,bodyBob,0.16,1/60);
      bodyRoot.rotation.z=THREE.MathUtils.damp(bodyRoot.rotation.z,isWalking?bodyLean:0,0.18,1/60);
      bodyRoot.rotation.x=THREE.MathUtils.damp(bodyRoot.rotation.x,isWalking?Math.sin(walkPhase+0.25)*0.025:0,0.18,1/60);
    }
    if(leftLegRoot&&rightLegRoot){
      const stride = isWalking ? Math.sin(walkPhase) * 1.3 : 0;
      const backSwing = isWalking ? 0.55 : 0;
      leftLegRoot.rotation.x=THREE.MathUtils.damp(leftLegRoot.rotation.x,isWalking?-stride-backSwing:0,0.18,1/60);
      rightLegRoot.rotation.x=THREE.MathUtils.damp(rightLegRoot.rotation.x,isWalking?stride-backSwing:0,0.18,1/60);
      leftLegRoot.position.z=THREE.MathUtils.damp(leftLegRoot.position.z,isWalking?0.09:0,0.18,1/60);
      rightLegRoot.position.z=THREE.MathUtils.damp(rightLegRoot.position.z,isWalking?-0.09:0,0.18,1/60);
      leftLegRoot.position.y=THREE.MathUtils.damp(leftLegRoot.position.y,isWalking?0.02:0,0.2,1/60);
      rightLegRoot.position.y=THREE.MathUtils.damp(rightLegRoot.position.y,isWalking?0.02:0,0.2,1/60);
    }
    if(leftArmRoot&&rightArmRoot){
      const leftArmSwing=Math.sin(walkPhase+Math.PI/2)*0.18;
      const rightArmSwing=Math.sin(walkPhase+Math.PI*1.5)*0.18;
      leftArmRoot.rotation.x=THREE.MathUtils.damp(leftArmRoot.rotation.x,isWalking?leftArmSwing:0,0.2,1/60);
      rightArmRoot.rotation.x=THREE.MathUtils.damp(rightArmRoot.rotation.x,isWalking?rightArmSwing:0,0.2,1/60);
    }

    // ── Continuous day/night palette ─────────────────────────────
    const dnt=(dayTimeRef.current+gs.time/1200)%1;
    const ds=getDayState(dnt);
    const waterY=activeLakeRef.current?.y??0;
    sc.trail.tick(t,ds.waterCol,ds.lantern,trailProgressRef.current.collected);
    dayFxRef.current.pollen=ds.pollen;
    dayFxRef.current.fireflies=ds.fireflies;
    charShadow.scale.set(0.88+ds.shadowRadius*0.08,0.88+ds.shadowRadius*0.08,0.55);
    (charShadow.material as THREE.ShaderMaterial).uniforms.uOpacity.value=0.22+ds.shadowRadius*0.025;
    ambientLight.color.setHex(ds.ambCol); ambientLight.intensity=ds.ambInt;
    sun.color.setHex(ds.sunCol); sun.intensity=ds.sunInt;
    sun.position.set(ds.sunX,ds.sunY,ds.sunZ);
    skyUniforms.uSkyTop.value.setHex(ds.skyTop);
    skyUniforms.uSkyUp.value.setHex(ds.skyUp);
    skyUniforms.uSkyMid.value.setHex(ds.skyMid);
    skyUniforms.uSkyBot.value.setHex(ds.skyBot);
    skyUniforms.uSunColor.value.setHex(ds.sunCol);
    skyUniforms.uSunDirection.value.set(ds.sunX,ds.sunY,ds.sunZ).normalize();
    skyUniforms.uSunGlow.value=ds.sunDisc;
    skyUniforms.uMoonDirection.value.set(ds.moonX,ds.moonY,ds.moonZ).normalize();
    skyUniforms.uMoonGlow.value=ds.moonDisc;
    (sunDisc.material as THREE.SpriteMaterial).color.setHex(ds.sunCol);
    (sunDisc.material as THREE.SpriteMaterial).opacity=ds.sunDisc;
    (moonDisc.material as THREE.SpriteMaterial).opacity=ds.moonDisc;
    cloudMaterials.forEach(material=>{
      material.opacity=ds.clouds*0.65;
      material.color.setHex(ds.sunCol).lerp(CLOUD_NEUTRAL,0.58);
    });
    hemiLight.color.setHex(ds.hemiSky); hemiLight.groundColor.setHex(ds.hemiGround); hemiLight.intensity=ds.hemiInt;
    const fog=scene.fog as THREE.FogExp2;
    fog.color.setHex(ds.fogCol);
    fog.density=ds.fogDensity*(1.2-settingsRef.current.fogRange*0.45);
    renderer.toneMappingExposure=ds.exposure;
    starMat.opacity=ds.starOp;
    canopyMaterials.forEach(material=>{material.emissiveIntensity=ds.leafGlow*0.72;});
    treeWindTime.value=t;
    grassWindTime.value=t*0.72;
    const quality= settingsRef.current.qualityPreset;
    grassMesh.count=Math.floor(grassMaxCount*(quality==="Low"?0.45:quality==="Medium"?0.72:1));
    godRays.forEach((ray,i)=>{
      ray.mesh.visible=i<(settingsRef.current.qualityPreset==="Low"?1:3);
      ray.material.color.setHex(ds.sunCol);
      ray.material.opacity=ds.rays*0.07;
    });

    // Vertex motion and phase-tinted Fresnel/foam/glints are carried by one water draw.
    const shimmer=0.015+Math.sin(t*0.72)*0.006+Math.sin(t*1.13)*0.004;
    const wMat=waterMesh.material as THREE.MeshPhongMaterial;
    wMat.color.setHex(ds.waterCol);
    wMat.opacity=0.92+shimmer;
    waterUniforms.uPondTime.value=t;
    waterUniforms.uPondWave.value=0.012+ds.caustics*0.009;
    waterUniforms.uPondFoam.value=ds.foam;
    waterUniforms.uPondCaustics.value=ds.caustics;
    waterUniforms.uPondRimColor.value.setHex(ds.waterCol).lerp(WATER_RIM_HIGHLIGHT,0.48);
    waterUniforms.uPondGlintColor.value.setHex(ds.sunCol);
    waterUniforms.uPondSunDirection.value.set(ds.sunX,ds.sunY,ds.sunZ).normalize();
    (foamMesh.material as THREE.MeshBasicMaterial).opacity=0.15+ds.foam*0.09;
    lilyPads.forEach(pad=>{pad.group.position.y=Math.sin(t*0.86+pad.phase)*0.035;});
    // Campfire animation
    const fs=0.88+Math.sin(t*8.2)*0.12+Math.sin(t*13.5)*0.06;
    fireOuter.scale.set(fs,0.82+Math.sin(t*7.8)*0.18,fs);
    fireInner.scale.set(fs*0.9,0.78+Math.sin(t*11)*0.22,fs*0.9);
    const lampBoost=ownedItems.has("night_lamp")?1.25:1;
    const campBase=2.0+ds.lantern*3.8;
    campLight.intensity=(campBase+Math.sin(t*8.3)*campBase*0.12+Math.sin(t*11.7)*campBase*0.06)*lampBoost;
    campLight.color.setHSL(0.07+Math.sin(t*3)*0.02,1,0.55+Math.sin(t*7)*0.05);
    lanternLight.intensity=(0.18+ds.lantern*(2.1+Math.sin(t*3.2)*0.18))*lampBoost;
    tentLight.intensity=ds.lantern*1.35;
    (tentGlow.material as THREE.MeshBasicMaterial).opacity=ds.lantern*0.85;

    // Fish shadows
    fishShadows.forEach(fs=>{
      const a=t*fs.speed+fs.phase;
      fs.mesh.position.x=fs.cx+Math.cos(a)*fs.radius;
      fs.mesh.position.z=fs.cz+Math.sin(a)*fs.radius*0.6;
      fs.mesh.rotation.y=-a+Math.PI/2;
    });

    // Bobber
    const showBobber=["casting","fishing","bite","challenge"].includes(gs.phase);
    bobberGroup.visible=showBobber;
    if(showBobber){ bobberGroup.position.copy(bobberPos.current); bobberGroup.rotation.y=t*1.2; }

    // Fishing line
    fishLine.visible=showBobber;
    if(fishLine.visible){
      const bp=bobberPos.current;
      const lineOrigin=gs.phase==="casting"?castOriginRef.current:ROD_TIP;
      const midX=(lineOrigin.x+bp.x)*0.5;
      const midY=Math.max(lineOrigin.y,bp.y+1.5)+1.4;
      const midZ=(lineOrigin.z+bp.z)*0.5;
      const positions=lineGeo.attributes.position as THREE.BufferAttribute;
      for(let i=0;i<22;i++){
        const u=i/21,v=1-u;
        positions.setXYZ(i,v*v*lineOrigin.x+2*v*u*midX+u*u*bp.x,v*v*lineOrigin.y+2*v*u*midY+u*u*bp.y,v*v*lineOrigin.z+2*v*u*midZ+u*u*bp.z);
      }
      positions.needsUpdate=true;
    }

    // Trajectory arc during charging
    const showArc=gs.phase==="charging";
    arcLine.visible=showArc; aimDot.visible=showArc;
    if(showArc){
      const sc2=scaledCastTarget.current;
      const arcH=3.5*gs.chargeLevel;
      const midX=(ROD_TIP.x+sc2.x)*0.5;
      const midY=Math.max(ROD_TIP.y,waterY)+arcH+0.5;
      const midZ=(ROD_TIP.z+sc2.z)*0.5;
      const positions=arcGeo.attributes.position as THREE.BufferAttribute;
      const distances=arcGeo.attributes.lineDistance as THREE.BufferAttribute;
      let distance=0;
      for(let i=0;i<24;i++){
        const u=i/23,v=1-u;
        const x=v*v*ROD_TIP.x+2*v*u*midX+u*u*sc2.x;
        const y=v*v*ROD_TIP.y+2*v*u*midY+u*u*sc2.y;
        const z=v*v*ROD_TIP.z+2*v*u*midZ+u*u*sc2.z;
        if(i>0) distance+=Math.hypot(x-positions.getX(i-1),y-positions.getY(i-1),z-positions.getZ(i-1));
        positions.setXYZ(i,x,y,z);
        distances.setX(i,distance);
      }
      positions.needsUpdate=true;
      distances.needsUpdate=true;
      aimDot.position.set(sc2.x,waterY+0.05,sc2.z);
      (aimDot.material as THREE.MeshBasicMaterial).opacity=0.35+gs.chargeLevel*0.5;
    }

    // Ripple rings
    const showRipples=gs.bobberLanded&&(gs.phase==="fishing"||gs.phase==="bite");
    const rippleAge=gs.time-ripplePulseRef.current;
    const rippleBurst=showRipples&&rippleAge<1.8;
    rippleRings.forEach((ring,i)=>{
      const pulseT=rippleAge-i*0.2;
      const ph=rippleBurst?Math.max(0,Math.min(1,pulseT/1.45)):((t*0.24+i/3)%1);
      ring.visible=showRipples&&(!rippleBurst||pulseT>=0);
      if(ring.visible){
        const s=0.3+ph*(rippleBurst?5.8:4.5);
        ring.scale.set(s,s,s);
        (ring.material as THREE.MeshBasicMaterial).opacity=(1-ph)*(rippleBurst?0.46:0.14)*ds.foam;
        ring.position.set(bobberPos.current.x,waterY+0.01,bobberPos.current.z);
      }
    });

    const splashSlashObj=threeRef.current?.splashSlash;
    if(gs.slash && splashSlashObj){
      const slash=gs.slash;
      const progress=1-slash.life/slash.maxLife;
      const length=0.9 + progress*0.3;
      const positions=(splashSlashObj.geometry as THREE.BufferGeometry).attributes.position as THREE.BufferAttribute;
      positions.setXYZ(0,slash.x,waterY+0.05,slash.z);
      positions.setXYZ(1,slash.x+Math.cos(slash.dir)*length,waterY+0.05,slash.z+Math.sin(slash.dir)*length);
      positions.needsUpdate=true;
      (splashSlashObj.material as THREE.LineBasicMaterial).opacity = Math.max(0,1 - progress*1.4);
      splashSlashObj.visible=true;
      gs.slash.life-=dt;
      if(gs.slash.life<=0) { gs.slash=null; splashSlashObj.visible=false; }
    } else if(splashSlashObj){
      splashSlashObj.visible=false;
    }

    // Particles
    const parts=gs.particles, n=Math.min(parts.length,300);
    for(let i=0;i<300;i++){
      if(i<n){ const p=parts[i],a=p.life/p.maxLife; pPos[i*3]=p.x; pPos[i*3+1]=p.y; pPos[i*3+2]=p.z; pCol[i*3]=p.r*a; pCol[i*3+1]=p.g*a; pCol[i*3+2]=p.b*a; pSz[i]=p.sz*(p.type==="firefly"?2.5:1); }
      else { pPos[i*3]=9999; pPos[i*3+1]=9999; pPos[i*3+2]=9999; }
    }
    pGeo.attributes.position.needsUpdate=true; pGeo.attributes.color.needsUpdate=true; pGeo.attributes.size.needsUpdate=true;
    pSys.visible=n>0;

    // Low, drifting pond mist is sparse on lower quality presets.
    const mistCount=settingsRef.current.qualityPreset==="Low"?2:settingsRef.current.qualityPreset==="Medium"?4:6;
    mistMeshes.forEach((m,i)=>{
      m.visible=i<mistCount&&ds.mist>0.01;
      m.position.x=Math.cos(i/6*Math.PI*2)*2.5+Math.sin(t*0.08+i*1.1)*0.24;
      m.position.y=0.18+i*0.14+Math.sin(t*0.17+i)*0.035;
      const material=m.material as THREE.MeshBasicMaterial;
      material.color.setHex(ds.fogCol);
      material.opacity=ds.mist*(0.018+i*0.003)*(0.85+Math.sin(t*0.12+i)*0.15);
    });

    controls.enabled=!firstPersonMode;
    if(firstPersonMode){
      const eyeWorld=eyeWorldRef.current.copy(charLerpRef.current);
      eyeWorld.y+=1.72;
      camera.position.copy(eyeWorld);
      camera.rotation.order="YXZ";
      camera.rotation.set(fpLookPitchRef.current, fpLookYawRef.current, 0);
      camera.position.add(firstPersonOffsetRef.current.set(0,0,-0.08).applyEuler(camera.rotation));
    } else {
      camera.position.copy(controls.target).add(orbitOffsetRef.current);
      // Camera shake
      if(gs.shakeAmt>0.5){ camera.position.x+=((Math.random()-0.5)*gs.shakeAmt*0.018); camera.position.z+=((Math.random()-0.5)*gs.shakeAmt*0.018); }
      cameraFollowTargetRef.current.set(charLerpRef.current.x,charLerpRef.current.y+1.0,charLerpRef.current.z);
      orbitTargetDeltaRef.current.subVectors(cameraFollowTargetRef.current,controls.target).multiplyScalar(Math.min(1,dt*6));
      controls.target.add(orbitTargetDeltaRef.current);
      camera.position.add(orbitTargetDeltaRef.current);
      controls.update();
      orbitOffsetRef.current.subVectors(camera.position,controls.target);
      const eye=unobstructedEyeRef.current.copy(camera.position);
      const ray=cameraRayRef.current, len=orbitOffsetRef.current.length();
      ray.set(controls.target,cameraSampleRef.current.copy(orbitOffsetRef.current).normalize());ray.far=len;
      let room=len;
      for(let s=.75;s<len;s+=.43){
        const p=cameraSampleRef.current.copy(ray.ray.direction).multiplyScalar(s).add(controls.target);
        if(p.y<getTerrainHeight(p.x,p.z)+.33){room=s-.22;break;}
      }
      const obstruction=ray.intersectObjects(sc.cameraOccluders,true)[0];
      if(obstruction)room=Math.min(room,obstruction.distance-.31);
      camera.position.copy(controls.target).addScaledVector(ray.ray.direction,Math.max(controls.minDistance,room));
      camera.lookAt(controls.target);
    }

    const discDistance=6;
    const discHalfHeight=discDistance*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    const placeDisc=(screenX:number,screenY:number,disc:THREE.Sprite)=>{
      camera.updateMatrixWorld(true);
      discLocalPosition.set(
        (screenX/50-1)*discHalfHeight*camera.aspect,
        (1-screenY/50)*discHalfHeight,
        -discDistance,
      );
      disc.position.copy(discLocalPosition).applyMatrix4(camera.matrixWorld);
    };
    placeDisc(50+34*Math.sin(2*Math.PI*(dnt-0.5)),15+2*Math.sin(2*Math.PI*(dnt-0.25)),sunDisc);
    placeDisc(50+34*Math.sin(2*Math.PI*(dnt-0.82)),15,moonDisc);

    if(compassDialRef.current){
      const cameraDirection=cameraDirRef.current;
      camera.getWorldDirection(cameraDirection);
      const heading=Math.atan2(cameraDirection.x,-cameraDirection.z);
      const current=compassHeadingRef.current;
      let delta=heading-current;
      if(delta>Math.PI) delta-=Math.PI*2;
      if(delta<-Math.PI) delta+=Math.PI*2;
      compassHeadingRef.current=current+delta;
      compassDialRef.current.style.transform=`rotate(${-(compassHeadingRef.current)}rad)`;
    }

    renderer.render(scene,camera);
  },[firstPersonMode,ownedItems]);

  const updateGameRef=useRef(updateGame);
  updateGameRef.current=updateGame;
  const render3DRef=useRef(render3D);
  render3DRef.current=render3D;

  // ── Input ─────────────────────────────────────────────────
  const getRawRayHit=useCallback((e:PointerEvent|ReactPointerEvent)=>{
    const sc=threeRef.current; if(!sc) return null;
    const{renderer,camera,raycaster,terrMesh,waterMesh,trail}=sc;
    const rect=renderer.domElement.getBoundingClientRect();
    const mx = firstPersonMode ? 0 : ((e.clientX-rect.left)/rect.width)*2-1;
    const my = firstPersonMode ? 0 : -((e.clientY-rect.top)/rect.height)*2+1;
    raycaster.setFromCamera(new THREE.Vector2(mx,my),camera);
    const intersections=raycaster.intersectObjects([waterMesh,terrMesh,...trail.pools],false);
    return intersections[0]?.point??null;
  },[firstPersonMode]);

  const getRayHit=useCallback((e:PointerEvent|ReactPointerEvent)=>{
    const hit=getRawRayHit(e); if(!hit) return null;
    const lake=activeLakeRef.current;
    const clamped=lake?clampExtraWater(hit.x,hit.z,lake):clampToWater(hit.x,hit.z);
    hit.x=clamped.x;
    hit.z=clamped.z;
    return hit;
  },[getRawRayHit]);

  const hookFish=useCallback(()=>{
    const gs=gsRef.current;
    if(gs.phase!=="bite"||gamePausedRef.current) return;
    const baited=castBaitRef.current;
    const creature=activeLakeRef.current===SUMMIT_LAKE&&!shallows?pickSummitCreature():pickCreature(ownedItems.has("lucky_lure"),ownedItems.has("ancient_rod"),baited,shallows);
    if(creature.rarity==="legendary"){
      arenaReturnRef.current=CHAR_POS.clone();
      // Cancel any in-progress walking so the angler does not coast away on return.
      moveTargetActiveRef.current=false;
      moveVelRef.current.set(0,0,0);
      sprintRef.current=false;
    }
    const gameId=chooseGame(creature,duels.lastGames);
    const gear=creature.rarity==="common"?[]:SHOP_ITEMS.filter(item=>ownedItems.has(item.id));
    const riskItem=gear.length ? gear[Math.floor(Math.random()*gear.length)].id : undefined;
    const reclaim=Object.keys(duels.stolenItems).filter(item=>duels.stolenItems[item]===creature.id);
    gs.phase="challenge"; gs.currentCreature=creature; gs.currentSizeCm=rollCreatureSize(creature);
    gs.mouseDown=false;
    gs.shakeAmt=0;
    clearMovementInputs();
    if(biteBubbleRef.current) biteBubbleRef.current.style.display="none";
    audioRef.current?.playDuel("vs",creature.rarity);
    const nextProgress={...duels,lastGames:{...duels.lastGames,[creature.id]:gameId}};
    setDuels(nextProgress);
    if(saveSnapshotRef.current.settings.autoSave) saveGame({...saveSnapshotRef.current,duels:nextProgress});
    setDuel({creature,gameId,baited,riskItem,reclaim});
    setUiPhase("challenge");
  },[ownedItems,duels,shallows,clearMovementInputs,saveGame]);

  const buySupply=(supply:"bait"|AdvantageId)=>{
    const next=buySupplies(saveSnapshotRef.current,supply);
    if(!next) return;
    saveSnapshotRef.current=next;
    setFishCoins(next.fishCoins);
    setDuels(next.duels);
    if(next.settings.autoSave) saveGame(next);
  };

  const activateAdvantage=(id:AdvantageId)=>{
    if(!duel) return false;
    const next=spendAdvantage(saveSnapshotRef.current,id,duel.gameId);
    if(!next) return false;
    saveSnapshotRef.current=next;
    setDuels(next.duels);
    if(next.settings.autoSave) saveGame(next);
    return true;
  };

  const resolveChallenge=useCallback((outcome:Outcome)=>{
    if(!duel) return;
    const next=settleDuel(saveSnapshotRef.current,duel,outcome);
    setDuels(next.duels);
    if(next.duels.bait===0) setBaitEnabled(false);
    setFishCoins(next.fishCoins);
    setOwnedItems(new Set(next.ownedItems));
    if(next.settings.autoSave) saveGame(next);
    if(outcome==="win"){
      audioRef.current?.playDuel("win",duel.creature.rarity);
      if(next.settings.vibration) navigator.vibrate?.([50,40,80]);
    } else if(outcome==="loss"){
      audioRef.current?.playDuel("lose");
      if(duel.riskItem&&next.duels.stolenItems[duel.riskItem]===duel.creature.id) audioRef.current?.playDuel("steal");
    }
  },[duel,saveGame]);

  const playArenaImpact=useCallback(()=>audioRef.current?.playDuel("impact"),[]);

  const returnFromChallenge=useCallback((outcome:Outcome)=>{
    const gs=gsRef.current;
    if(gs.phase!=="challenge") return;
    if(arenaReturnRef.current){
      CHAR_POS.copy(arenaReturnRef.current);
      arenaReturnRef.current=null;
    }
    gs.bobberLanded=false;
    gs.creatureT=0;
    gs.phase=outcome==="win"?"caught":"idle";
    if(outcome==="win"){
      setViewCreature(gs.currentCreature);
      setViewSize(gs.currentSizeCm);
    } else {
      gs.currentCreature=null;
      gs.currentSizeCm=0;
    }
    setDuel(null);
    setUiPhase(gs.phase);
    requestAnimationFrame(()=>{
      if(outcome==="win") rootRef.current?.querySelector<HTMLButtonElement>(".sp-snap-btn")?.focus();
      else rootRef.current?.focus();
    });
  },[]);

  const handlePointerDown=useCallback((e:ReactPointerEvent)=>{
    const target=e.target;
    const clickedGameControl=target instanceof HTMLElement&&Boolean(
      target.closest("button,input,select,textarea,a,[role='button'],.sp-hud-box,.sp-sleep-overlay,.sp-overlay,.sp-journal"),
    );
    if(clickedGameControl||gamePausedRef.current) return;
    if(e.pointerType==="touch") return;
    if(e.button===0&&gsRef.current.phase==="bite"){ hookFish(); return; }
    rootRef.current?.focus();
    const isGameArea = containerRef.current?.contains(e.target as Node);
    if (isGameArea){
      const target = e.currentTarget as HTMLElement;
      if (target.setPointerCapture) target.setPointerCapture(e.pointerId);
    }
    if(firstPersonMode && e.button===2){
      e.preventDefault();
      fpRightDragActiveRef.current=true;
      fpLookActiveRef.current=true;
      return;
    }
    if(firstPersonMode && e.button===0){
      const canvas=threeRef.current?.renderer.domElement;
      const overlayActive=showTitleScreen || journalOpen || showStore || showSettings || uiPhase==="caught" || uiPhase==="snapping" || uiPhase==="developing";
      if(overlayActive){
        fpLookActiveRef.current=false;
        fpRightDragActiveRef.current=false;
        if(canvas){ canvas.style.cursor=""; }
        document.body.style.cursor="";
        return;
      }
      if(canvas && document.pointerLockElement !== canvas){
        canvas.requestPointerLock?.();
      }
      fpLookActiveRef.current=true;
      const shouldHideCursor=firstPersonMode && fpLookActiveRef.current;
      if(canvas){ canvas.style.cursor=shouldHideCursor?"none":""; }
      document.body.style.cursor=shouldHideCursor?"none":"";
    }
    if(e.button!==0) return;
    initAudio();
    const gs=gsRef.current; gs.mouseDown=true;
    if(gs.phase==="idle"){
      const sc=threeRef.current;
      if(sc){
        const rect=sc.renderer.domElement.getBoundingClientRect();
        const mx=firstPersonMode ? 0 : ((e.clientX-rect.left)/rect.width)*2-1;
        const my=firstPersonMode ? 0 : -((e.clientY-rect.top)/rect.height)*2+1;
        const screenPos=new THREE.Vector2(mx,my);
        sc.raycaster.setFromCamera(screenPos,sc.camera);
        const visitorHit=sc.raycaster.intersectObjects(sc.trail.models,true)[0];
        if(visitorHit&&visitorRef.current){
          let actor:THREE.Object3D|null=visitorHit.object;
          while(actor&&actor.parent!==sc.trail.group)actor=actor.parent;
          if(actor===sc.trail.models[VISITORS.indexOf(visitorRef.current)]){greet(visitorRef.current);return;}
        }

        if(sc.tentG){
          const tentHits=sc.raycaster.intersectObjects(sc.tentG.children, true);
          if(tentHits.length>0){
            if(isNearTent()) setShowSleepMenu(true);
            else addFloatText(CHAR_POS.x,CHAR_POS.y+2.5,CHAR_POS.z,"Walk closer to the tent","#f0d080");
            return;
          }
        }

        const rewardHits=sc.raycaster.intersectObjects([sc.easterEggTarget], true);
        if(rewardHits.length>0){
          setFishCoins(prev=>prev+1000);
          addFloatText(sc.easterEggTarget.position.x,sc.easterEggTarget.position.y+2.2,sc.easterEggTarget.position.z,"+1000 coins","#f4d05c");
          audioRef.current?.playSuccess();
          return;
        }
      }

      const rawHit=getRawRayHit(e);
      if(!rawHit){
        addFloatText(CHAR_POS.x,CHAR_POS.y+2.5,CHAR_POS.z,"Choose a visible spot to walk or cast","#f0d080");
        return;
      }
      const lake=extraLakeAt(rawHit.x,rawHit.z);
      const canCast=travelRef.current.mode==="walk"&&Math.hypot(rawHit.x-CHAR_POS.x,rawHit.z-CHAR_POS.z)<17;
      if(canCast&&(lake||inPondXZ(rawHit.x,rawHit.z)&&!isDockArea(rawHit.x,rawHit.z))){
        activeLakeRef.current=lake;
        moveTargetActiveRef.current=false;waypointsRef.current=[];
        const hit=getRayHit(e);
        if(!hit) return;
        castTarget.current.copy(hit);
        scaledCastTarget.current.copy(hit);
        gs.phase="charging"; gs.chargeLevel=0; gs.chargeStartTime=gs.time;
        setUiPhase("charging");
      } else {
        const dx=rawHit.x-(-7.2), dz=rawHit.z-3.0;
        if(Math.sqrt(dx*dx+dz*dz)<4.2){
          if(isNearTent()) setShowSleepMenu(true);
          else addFloatText(CHAR_POS.x,CHAR_POS.y+2.5,CHAR_POS.z,"Walk closer to the tent","#f0d080");
        } else if(travelRef.current.mode==="walk"){
          const clamped=clampToMap(rawHit.x,rawHit.z);
          const dest:Point=[clamped.x,clamped.z];
          const from:Point=[CHAR_POS.x,CHAR_POS.z];
          if(onLand(...dest,0)&&!extraLakeAt(...dest,-.045)&&clearGround(sc,dest[0],dest[1],getTerrainHeight(...dest))){
            const path=findWalkPath(from,dest,(a,b)=>canGroundStep(sc,a,b));
            const step=path.shift();
            if(step){
              waypointsRef.current=path;
              charTargetRef.current.set(step[0],getTerrainHeight(...step),step[1]);
              moveTargetActiveRef.current=true;
              return;
            }
          }
          addFloatText(CHAR_POS.x,CHAR_POS.y+2.5,CHAR_POS.z,"Try the trail or a marked climbing face","#f0d080");
        }
      }
    }
  },[initAudio,getRawRayHit,getRayHit,firstPersonMode,showTitleScreen,journalOpen,showStore,showSettings,uiPhase,addFloatText,hookFish,greet]);

  const handlePointerMove=useCallback((e:ReactPointerEvent)=>{
    const gs=gsRef.current;
    if(firstPersonMode && fpLookActiveRef.current && !fpPointerLockedRef.current){
      applyFpLookDelta(e.movementX,e.movementY);
    }
    if(gs.phase==="charging"){ const hit=getRayHit(e); if(hit){ castTarget.current.copy(hit); scaledCastTarget.current.copy(getScaledTarget()); } }
  },[firstPersonMode,applyFpLookDelta,getRayHit,getScaledTarget]);

  const releaseChargingCast=useCallback(()=>{
    const gs=gsRef.current;
    gs.mouseDown=false;
    if(gs.phase!=="charging") return;
    if(gs.chargeLevel<0.05){ gs.phase="idle"; gs.chargeLevel=0; setUiPhase("idle"); return; }
    scaledCastTarget.current.copy(getScaledTarget());
    castOriginRef.current.copy(ROD_TIP);
    gs.phase="casting";
    gs.castAnimT=0;
    audioRef.current?.playCast();
    setUiPhase("casting");
  },[getScaledTarget]);

  const handlePointerUp=useCallback((e:ReactPointerEvent)=>{
    if(e.button===2 && firstPersonMode){
      fpRightDragActiveRef.current=false;
      fpLookActiveRef.current=fpPointerLockedRef.current;
      return;
    }
    if(e.button!==0 && e.button!==undefined) return;
    if(!fpPointerLockedRef.current){
      fpLookActiveRef.current=false;
    }
    releaseChargingCast();
  },[firstPersonMode,releaseChargingCast]);

  const startFacingCast=useCallback(()=>{
    const gs=gsRef.current;
    if(gamePausedRef.current||gs.phase!=="idle"||travelRef.current.mode!=="walk") return;
    const lake=nearLake(CHAR_POS.x,CHAR_POS.z);
    if(CHAR_POS.x>10&&!lake){
      addFloatText(CHAR_POS.x,CHAR_POS.y+2.5,CHAR_POS.z,"Cast from a pond or lake shore","#f0d080");
      return;
    }
    activeLakeRef.current=lake;
    moveTargetActiveRef.current=false;waypointsRef.current=[];
    initAudio();
    gs.mouseDown=true;
    const facing=charFacingYawRef.current;
    castTarget.current.set(lake?lake.x:CHAR_POS.x+Math.sin(facing)*8,lake?.y??0,lake?lake.z:CHAR_POS.z+Math.cos(facing)*8);
    scaledCastTarget.current.copy(castTarget.current);
    gs.phase="charging";
    gs.chargeLevel=0;
    gs.chargeStartTime=gs.time;
    setUiPhase("charging");
  },[initAudio,addFloatText]);

  const handleTouchPadDown=useCallback((e:ReactPointerEvent<HTMLDivElement>)=>{
    if(e.pointerType==="mouse") return;
    e.preventDefault();
    e.stopPropagation();
    touchPointerIdRef.current=e.pointerId;
    touchOriginRef.current={x:e.clientX,y:e.clientY};
    e.currentTarget.setPointerCapture(e.pointerId);
  },[]);

  const handleTouchPadMove=useCallback((e:ReactPointerEvent<HTMLDivElement>)=>{
    if(touchPointerIdRef.current!==e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    const dx=e.clientX-touchOriginRef.current.x;
    const dy=e.clientY-touchOriginRef.current.y;
    const radius=42;
    const length=Math.hypot(dx,dy);
    const scale=length>radius?radius/length:1;
    if(touchJoystickRef.current) touchJoystickRef.current.style.transform=`translate(${dx*scale}px,${dy*scale}px)`;
    const threshold=12;
    moveKeysRef.current={
      forward:dy<-threshold,
      back:dy>threshold,
      left:dx<-threshold,
      right:dx>threshold,
    };
  },[]);

  const handleTouchPadUp=useCallback((e:ReactPointerEvent<HTMLDivElement>)=>{
    if(touchPointerIdRef.current!==e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    touchPointerIdRef.current=null;
    clearMovementInputs();
    if(touchJoystickRef.current) touchJoystickRef.current.style.transform="translate(0,0)";
  },[clearMovementInputs]);

  useEffect(()=>{
    const syncFirstPersonCursor=()=>{
      const canvas=threeRef.current?.renderer.domElement;
      const shouldHideCursor=firstPersonMode && (fpPointerLockedRef.current || fpLookActiveRef.current || fpRightDragActiveRef.current);
      if(canvas){ canvas.style.cursor=shouldHideCursor?"none":""; }
      document.body.style.cursor=shouldHideCursor?"none":"";
    };
    const onPointerLockChange=()=>{
      const canvas=threeRef.current?.renderer.domElement;
      fpPointerLockedRef.current=document.pointerLockElement===canvas;
      fpLookActiveRef.current=fpPointerLockedRef.current || fpRightDragActiveRef.current;
      syncFirstPersonCursor();
    };
    const onMouseMove=(e:globalThis.MouseEvent)=>{
      if(!firstPersonMode || !fpPointerLockedRef.current || !fpLookActiveRef.current) return;
      applyFpLookDelta(e.movementX,e.movementY);
    };
    const onWindowPointerUp=(e:PointerEvent)=>{
      if(e.button!==0) return;
      const gs=gsRef.current;
      if(!gs.mouseDown) return;
      gs.mouseDown=false;
      if(gs.phase==="charging"){
        if(gs.chargeLevel<0.05){ gs.phase="idle"; gs.chargeLevel=0; setUiPhase("idle"); return; }
        scaledCastTarget.current.copy(getScaledTarget());
        castOriginRef.current.copy(ROD_TIP);
        gs.phase="casting"; gs.castAnimT=0;
        audioRef.current?.playCast(); setUiPhase("casting");
      }
    };
    document.addEventListener("mousemove",onMouseMove);
    document.addEventListener("pointerlockchange",onPointerLockChange);
    document.addEventListener("pointerlockerror",onPointerLockChange);
    window.addEventListener("pointerup",onWindowPointerUp);
    return ()=>{
      document.removeEventListener("mousemove",onMouseMove);
      document.removeEventListener("pointerlockchange",onPointerLockChange);
      document.removeEventListener("pointerlockerror",onPointerLockChange);
      window.removeEventListener("pointerup",onWindowPointerUp);
      const canvas=threeRef.current?.renderer.domElement;
      if(canvas){ canvas.style.cursor=""; }
      document.body.style.cursor="";
      if(document.pointerLockElement===canvas){ document.exitPointerLock?.(); }
    };
  },[applyFpLookDelta,firstPersonMode,getScaledTarget]);

  useEffect(()=>{
    const onWindowKeyDown=(e:KeyboardEvent)=>{
      const gs=gsRef.current;
      if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement) return;
      if(showTitleScreen||gs.phase==="challenge"||visitor) return;

      const key=e.key.toLowerCase();
      const code=e.code;
      const isMoveKey=key==="w"||key==="a"||key==="s"||key==="d"||code==="KeyW"||code==="KeyA"||code==="KeyS"||code==="KeyD";
      if(isMoveKey){
        e.preventDefault();
        e.stopPropagation();
      }

      if(e.key==="j"||e.key==="J"){ setJournalOpen(open=>!open); return; }
      if(e.key==="b"||e.key==="B"){ setShowStore(open=>!open); return; }
      if(e.key==="Escape"&&gs.phase==="fishing"){
        e.preventDefault();
        gs.phase="idle";gs.bobberLanded=false;gs.biteTimer=0;setUiPhase("idle");
        addFloatText(CHAR_POS.x,CHAR_POS.y+3,CHAR_POS.z,"Cast canceled","#ff7070");
        audioRef.current?.playMiss();
        return;
      }
      if(e.key==="Escape"){ 
        if(showSettings || showStore || showSleepMenu || journalOpen){
          if(showSettings) closeSettings();
          setShowStore(false); setShowSleepMenu(false); setJournalOpen(false);
          clearMovementInputs();
        } else if(showTitleScreen) {
          return;
        } else {
          initAudio(); setShowSettings(true);
        }
        return; 
      }
      if(e.key==="h"||e.key==="H"){ setHudVisible(visible=>!visible); return; }
      if(key==="f"&&!e.repeat&&!gamePausedRef.current){e.preventDefault();startTravel();return;}
      if(key==="e"&&!e.repeat&&visitorRef.current&&!gamePausedRef.current){e.preventDefault();greet(visitorRef.current);return;}
      if(key==="e"&&!e.repeat&&gs.phase==="idle"&&!gamePausedRef.current&&isNearTent()){
        e.preventDefault(); clearMovementInputs(); setShowSleepMenu(true); return;
      }
      if(e.key==="F2"){ e.preventDefault(); const canvas=threeRef.current?.renderer.domElement; if(canvas){ const link=document.createElement("a"); link.download=`film-n-fish-${Date.now()}.png`; link.href=canvas.toDataURL("image/png"); link.click(); } return; }
      if(e.key==="Shift"){ sprintRef.current=true; return; }
      if(e.key===" "&&!e.repeat&&gs.phase==="bite"&&!gamePausedRef.current){ e.preventDefault(); hookFish(); return; }
      if(e.key===" "&&gs.phase==="idle"&&!(e.target instanceof HTMLButtonElement)){ e.preventDefault(); startFacingCast(); return; }
      const canMoveInput=gs.phase==="idle"||gs.phase==="charging"||gs.phase==="casting"||gs.phase==="fishing"||gs.phase==="bite";
      if(!canMoveInput) return;
      if(key==="w"||code==="KeyW") moveKeysRef.current.forward=true;
      if(key==="s"||code==="KeyS") moveKeysRef.current.back=true;
      if(key==="a"||code==="KeyA") moveKeysRef.current.left=true;
      if(key==="d"||code==="KeyD") moveKeysRef.current.right=true;
    };
    const onWindowKeyUp=(e:KeyboardEvent)=>{
      const key=e.key.toLowerCase();
      const code=e.code;
      if(key==="f"){travelRef.current.held=false;return;}
      if(e.key==="Shift"){ sprintRef.current=false; return; }
      if(e.key===" "&&gsRef.current.phase==="charging"){ e.preventDefault(); releaseChargingCast(); return; }
      if(key==="w"||code==="KeyW") moveKeysRef.current.forward=false;
      if(key==="s"||code==="KeyS") moveKeysRef.current.back=false;
      if(key==="a"||code==="KeyA") moveKeysRef.current.left=false;
      if(key==="d"||code==="KeyD") moveKeysRef.current.right=false;
    };
    document.addEventListener("keydown", onWindowKeyDown);
    document.addEventListener("keyup", onWindowKeyUp);
    return ()=>{
      clearMovementInputs();
      document.removeEventListener("keydown", onWindowKeyDown);
      document.removeEventListener("keyup", onWindowKeyUp);
    };
  },[clearMovementInputs,initAudio,getScaledTarget,releaseChargingCast,startFacingCast,closeSettings,showTitleScreen,showSettings,showStore,showSleepMenu,journalOpen,hookFish,visitor,startTravel,greet,addFloatText]);

  useEffect(()=>{
    const release=()=>{clearMovementInputs();sprintRef.current=false;};
    window.addEventListener("blur",release);
    return ()=>window.removeEventListener("blur",release);
  },[clearMovementInputs]);

  // Exit pointer lock and restore the cursor when overlays or title UI are active
  useEffect(()=>{
    const canvas=threeRef.current?.renderer.domElement;
    const shouldExitPointerLock=showTitleScreen || journalOpen || showStore || showSettings || visitor || uiPhase==="challenge" || uiPhase==="caught" || uiPhase==="snapping" || uiPhase==="developing";
    if(shouldExitPointerLock){
      fpPointerLockedRef.current=false;
      fpLookActiveRef.current=false;
      fpRightDragActiveRef.current=false;
      if(canvas){ canvas.style.cursor=""; }
      document.body.style.cursor="";
      if(document.pointerLockElement===canvas){ document.exitPointerLock?.(); }
    }
  },[showTitleScreen,journalOpen,showStore,showSettings,uiPhase,visitor]);

  const handleSnap=useCallback(()=>{
    const gs=gsRef.current; if(gs.phase !== "caught") return;
    gs.phase="snapping"; gs.snapTriggered=false; gs.flashAlpha=0; gs.shakeAmt=20;
    audioRef.current?.playShutter(); setUiPhase("snapping");
  },[]);

  const handleRelease=useCallback(()=>{
    const gs=gsRef.current;
    if(gs.phase !== "caught") return;
    const earned = gs.currentCreature ? fishValue(gs.currentCreature) : 0;
    if(earned){
      setFishCoins(prev=>prev+earned);
      addFloatText(CHAR_POS.x,CHAR_POS.y+3.5,CHAR_POS.z,`+${earned}🪙`,RC[gs.currentCreature!.rarity]);
    }
    gs.phase="idle"; gs.currentCreature=null; gs.currentSizeCm=0; gs.bobberLanded=false;
    setViewCreature(null); setViewSize(0); setUiPhase("idle");
    addFloatText(CHAR_POS.x,CHAR_POS.y+3.0,CHAR_POS.z,"Released","#8fd2ff");
    audioRef.current?.playMiss();
  },[addFloatText]);

  const handlePhotoDone=useCallback(()=>{
    if(!photoData) return;
    const gs=gsRef.current;
    setPhotos(prev=>[{creature:photoData.creature,sizeCm:photoData.sizeCm,photoUrl:photoData.url,id:Date.now(),slot:null,stickers:[]}, ...prev]);
    const earned=fishValue(photoData.creature);
    setFishCoins(prev=>prev+earned);
    addFloatText(CHAR_POS.x,CHAR_POS.y+3.5,CHAR_POS.z,`+${earned}🪙`,RC[photoData.creature.rarity]);
    gs.phase="idle"; gs.currentCreature=null; gs.bobberLanded=false;
    setUiPhase("idle"); setPhotoData(null);
  },[photoData,addFloatText]);

  // ── Setup & loop ──────────────────────────────────────────
  useEffect(()=>{
    if(typeof window==="undefined") return;
    let result;
    try {
      result=loadSavedGame(window.localStorage);
    } catch(error) {
      result={game:null,status:"unavailable" as const,message:error instanceof Error?error.message:"Browser storage is unavailable."};
    }
    if(result.game){
      setPhotos(result.game.photos);
      setFishCoins(result.game.fishCoins);
      setOwnedItems(new Set(result.game.ownedItems));
      setDuels(result.game.duels);
      const trail=result.game.trail??EMPTY_TRAIL;
      updateTrail(trail);
      travelRef.current.stamina=featherCapacity(trail);
      setSettings(result.game.settings);
      setFirstPersonMode(result.game.settings.firstPerson);
    }
    if(result.message) setSaveNotice(result.message);
    setHasLoadedSave(true);
  },[updateTrail]);

  useEffect(()=>{
    if(!hasLoadedSave||!settings.autoSave) return;
    const timer=window.setTimeout(()=>{
      if(skipFirstAutosaveRef.current){
        skipFirstAutosaveRef.current=false;
        return;
      }
      saveGame();
    },700);
    return ()=>window.clearTimeout(timer);
  },[hasLoadedSave,settings.autoSave,photos,fishCoins,ownedItems,settings,duels,trailProgress,saveGame]);

  useEffect(()=>{
    if(!saveNotice) return;
    const timer=window.setTimeout(()=>setSaveNotice(""),2600);
    return ()=>window.clearTimeout(timer);
  },[saveNotice]);

  useEffect(()=>{
    if(audioRef.current) audioRef.current.setVolumes({master:settings.master,music:settings.music,sfx:settings.sfx,ambience:settings.ambience,muted:settings.muted});
    audioRef.current?.setWaterSounds(settings.waterSounds);
  },[settings.master,settings.music,settings.sfx,settings.ambience,settings.muted,settings.waterSounds]);

  useEffect(()=>{
    const journal=journalRef.current;
    if(!journal) return;
    if(journalOpen) journal.removeAttribute("inert");
    else journal.setAttribute("inert","");
  },[journalOpen]);

  useEffect(()=>{
    const container=containerRef.current; if(!container) return;
    const sc=buildScene(container);
    threeRef.current=sc;
    orbitOffsetRef.current.subVectors(sc.camera.position,sc.controls.target);
    const resize=()=>applyRendererSettings(sc,settingsRef.current);
    resize();
    window.addEventListener("resize",resize);
    const fixedStep=1/60;
    let accumulator=0;
    const loop=(ts:number)=>{
      const elapsed=Math.max(0,(ts-lastTRef.current)/1000);
      lastTRef.current=ts;
      if(gamePausedRef.current||document.hidden){
        accumulator=0;
      } else {
        accumulator+=Math.min(elapsed,.12);
        while(accumulator>=fixedStep){
          updateGameRef.current(fixedStep);
          accumulator-=fixedStep;
        }
      }
      if(gsRef.current.phase!=="challenge") render3DRef.current(Math.min(elapsed,0.1));
      animRef.current=requestAnimationFrame(loop);
    };
    lastTRef.current=performance.now();
    animRef.current=requestAnimationFrame(loop);
    return ()=>{
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize",resize);
      sc.controls.dispose();
      const geometries=new Set<THREE.BufferGeometry>();
      const materials=new Set<THREE.Material>();
      const textures=new Set<THREE.Texture>();
      sc.scene.traverse((object)=>{
        if(!(object instanceof THREE.Mesh||object instanceof THREE.Line||object instanceof THREE.Points)) return;
        if(!geometries.has(object.geometry)){
          geometries.add(object.geometry);
          object.geometry.dispose();
        }
        const objectMaterials=Array.isArray(object.material)?object.material:[object.material];
        for(const material of objectMaterials){
          if(materials.has(material)) continue;
          materials.add(material);
          for(const value of Object.values(material)){
            if(value instanceof THREE.Texture&&!textures.has(value)){
              textures.add(value);
              value.dispose();
            }
          }
          material.dispose();
        }
      });
      sc.renderer.dispose();
      if(container.contains(sc.renderer.domElement)) container.removeChild(sc.renderer.domElement);
      if(threeRef.current===sc) threeRef.current=null;
    };
  },[]);

  useEffect(()=>{
    if(threeRef.current) applyRendererSettings(threeRef.current,settings);
  },[settings.fov,settings.shadows,settings.fogRange,settings.qualityPreset,settings.resolution]);

  useEffect(()=>()=>{ audioRef.current?.dispose(); audioRef.current=null; audioInited.current=false; },[]);

  // ── Journal helpers ────────────────────────────────────────
  const handleJournalPhotoClick=(photoId:number, event?: ReactMouseEvent<HTMLButtonElement>)=>{
    if(stickerMode && event){
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
      const y = Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100));
      setPhotos(prev=>prev.map(p=>p.id===photoId?{...p,stickers:[...p.stickers,{emoji:stickerMode,x,y,angle:(Math.random()-0.5)*40}]}:p));
      audioRef.current?.playSticker();
      setStickerMode(null);
    } else {
      setSelectedPhoto(prev=>prev===photoId?null:photoId);
    }
  };
  const handleSlotClick=(slot:number)=>{
    if(selectedPhoto!==null){ setPhotos(prev=>prev.map(p=>p.id===selectedPhoto?{...p,slot}:p.slot===slot?{...p,slot:null}:p)); setSelectedPhoto(null); }
  };
  const catalogEntries=CREATURES.map(c=>({creature:c,caught:photos.find(p=>p.creature.id===c.id)}));

  // ══════════════════════════════════════════════════════════════
  // JSX
  // ══════════════════════════════════════════════════════════════

  return (
    <div ref={rootRef} className={`sp-root ${hudVisible?"":"sp-hud-hidden"}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={e=>{ if(gsRef.current.phase==="charging"){ gsRef.current.mouseDown=false; gsRef.current.phase="idle"; gsRef.current.chargeLevel=0; setUiPhase("idle"); } else if(gsRef.current.mouseDown) handlePointerUp(e); }}
      style={{cursor:uiPhase==="idle"?"crosshair":uiPhase==="charging"?"grabbing":"default"}}
      tabIndex={0}
    >
      {showTitleScreen&&(
        <div className="sp-title-overlay" style={{position:"absolute", inset:0, zIndex:60}}>
          <TitleScreenBridge
            onStart={() => { returnToTitleAfterSettingsRef.current=false; setShowTitleScreen(false); initAudio(); }}
            onOptions={() => { returnToTitleAfterSettingsRef.current=true; setShowTitleScreen(false); setSettingsTab("audio"); setShowSettings(true); }}
            onResetProgress={() => { setShowResetConfirm(true); }}
          />
        </div>
      )}

      {firstPersonMode && !showTitleScreen && !showSettings && !showStore && !journalOpen && !showResetConfirm && (
        <div className="sp-crosshair" />
      )}

      {/* Reset confirmation dialog */}
      {showResetConfirm&&(
        <div className="sp-overlay" style={{zIndex:70}}>
          <div className="sp-confirm-dialog">
            <div className="sp-confirm-title">Reset All Progress?</div>
            <div className="sp-confirm-message">This will permanently delete your photos, coins, gear, duel records, trail finds, and settings. This cannot be undone.</div>
            <div className="sp-confirm-actions">
              <button className="sp-confirm-btn sp-confirm-btn-cancel" onClick={()=>setShowResetConfirm(false)}>Cancel</button>
              <button className="sp-confirm-btn sp-confirm-btn-danger" onClick={()=>{
                try {
                  const storage=window.localStorage;
                  storage.removeItem(SAVE_KEY);
                  storage.removeItem(BACKUP_SAVE_KEY);
                  LEGACY_SAVE_KEYS.forEach(key=>storage.removeItem(key));
                  window.location.reload();
                } catch(error) {
                  setSaveNotice(`Could not reset progress: ${error instanceof Error?error.message:"browser storage is unavailable."}`);
                }
              }}>Reset</button>
            </div>
          </div>
        </div>
      )}

      <div className="sp-sky" aria-hidden="true" />
      <div ref={containerRef} className="sp-3d" />
      {visitor&&<TrailDialogue visitor={visitor} progress={trailProgress} close={leaveDialogue} complete={finishFavor} />}
      <div className={`sp-sleep-transition${sleepFade?" sp-sleep-transition-active":""}`} aria-hidden="true" />

      {/* Flash */}
      <div ref={flashRef} className="sp-flash" style={{opacity:0}} />

      {/* Float texts */}
      <div ref={floatTextLayerRef} className="sp-float-layer" />

      {/* Bite emote bubble */}
      <div ref={biteBubbleRef} className="sp-bite-bubble" style={{display:"none"}}>
        <span className="sp-bite-inner">!</span>
      </div>
      {uiPhase==="fishing"&&(
        <div className="sp-bite-progress sp-hud-box" aria-live="polite">
          <span>{castBaitRef.current?"Waiting with bait":"Waiting for a bite"}</span>
          <div className="sp-bite-progress-track"><div ref={biteProgressRef} className="sp-bite-progress-fill" /></div>
        </div>
      )}
      {uiPhase==="bite"&&(
        <div className="sp-bite-alert sp-hud-box" role="alert" style={{pointerEvents:"auto",animation:"none",padding:0}}>
          <button type="button" className="min-h-11 px-4 text-sm text-[#ffda85]" onClick={hookFish}>BITE! Hook fish <span className="ml-1 font-pond text-lg">(Space)</span></button>
        </div>
      )}
      {saveNotice&&<div className="sp-save-notice" role="status">{saveNotice}</div>}

      {/* ── STORE ───────────────────────────────────────────── */}
      {showStore&&(
        <div className="sp-sleep-overlay" onClick={()=>setShowStore(false)} onPointerDown={e=>e.stopPropagation()}>
          <div className="sp-store-panel sp-hud-box" onClick={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}>
            <div className="sp-sleep-title">🏪 POND SHOP</div>
            <div className="sp-store-balance">🪙 {fishCoins} coins</div>
            <p className="text-base leading-tight text-[#fff0cc]">Pick one stocked advantage before a supported duel. It’s spent when the duel starts. Gear can be stolen; unused supplies stay yours.</p>
            {fishCoins<0&&<p className="text-base leading-tight text-[#fff0cc]">In debt? Fish the Shallows for 5-coin common catches and watch for Reel Rally. The mountain has a repeatable coin secret, too.</p>}
            <div className="sp-store-grid">
              <div className="sp-store-item">
                <div className="sp-store-icon" aria-hidden="true">🪱</div>
                <div className="sp-store-info">
                  <div className="sp-store-name">Pond Bait</div>
                  <div className="sp-store-desc">45% shorter bite wait and better rare and legendary odds. Spend one bait only if you lose a baited duel. In stock: {duels.bait}.</div>
                </div>
                <button type="button" className="sp-store-buy min-h-11" aria-label={`Buy ${BAIT.pack} bait for ${BAIT.price} coins`}
                  disabled={fishCoins<BAIT.price} onClick={()=>buySupply("bait")}>+{BAIT.pack} / {BAIT.price}¢</button>
              </div>
              {ADVANTAGE_IDS.map(id=>{
                const {name,price,icon,description}=ADVANTAGES[id];
                return <div key={id} className="sp-store-item">
                  <div className="sp-store-icon" aria-hidden="true">{icon}</div>
                  <div className="sp-store-info">
                    <div className="sp-store-name">{name}</div>
                    <div className="sp-store-desc">{description} In stock: {duels.advantages[id]}.</div>
                  </div>
                  <button type="button" className="sp-store-buy min-h-11" aria-label={`Buy ${name} for ${price} coins`}
                    disabled={fishCoins<price} onClick={()=>buySupply(id)}>{price}¢</button>
                </div>;
              })}
              {SHOP_ITEMS.map(item=>{
                const owned=ownedItems.has(item.id);
                const stolenBy=duels.stolenItems[item.id];
                const canAfford=fishCoins>=item.cost;
                return(
                  <div key={item.id} className={`sp-store-item${owned?" sp-store-owned":""}`}>
                    <div className="sp-store-icon">{item.icon}</div>
                    <div className="sp-store-info">
                      <div className="sp-store-name">{item.name}</div>
                    <div className="sp-store-desc">{stolenBy?`Held by ${CREATURES.find(c=>c.id===stolenBy)?.name??"a challenger"}. Beat that species to recover it.`:item.desc}</div>
                    </div>
                    <button
                      className="sp-store-buy"
                      disabled={owned||Boolean(stolenBy)||!canAfford}
                      onClick={()=>{
                        if(owned||stolenBy||!canAfford) return;
                        setFishCoins(p=>p-item.cost);
                        setOwnedItems(p=>new Set([...p,item.id]));
                      }}
                    >{stolenBy?"STOLEN":owned?"OWNED":`🪙${item.cost}`}</button>
                  </div>
                );
              })}
            </div>
            <button className="sp-sleep-close" onClick={()=>setShowStore(false)}>CLOSE</button>
          </div>
        </div>
      )}

      {/* ── SETTINGS MENU ─────────────────────────────────── */}
      {showSettings&&(
        <div className="sp-sleep-overlay" onClick={closeSettings} onPointerDown={e=>e.stopPropagation()}>
          <div className="sp-settings-panel sp-hud-box" onClick={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}>
            <div className="sp-settings-header">
              <div className="sp-settings-title">☀ OPTIONS</div>
              <button className="sp-settings-close" onClick={closeSettings} aria-label="Close options">×</button>
            </div>

            <div className="sp-settings-tabs">
              {[
                {id:"audio",icon:"♫",label:"AUDIO"},
                {id:"graphics",icon:"▣",label:"GRAPHICS"},
                {id:"gameplay",icon:"◔",label:"GAMEPLAY"},
                {id:"controls",icon:"⌨",label:"CONTROLS"},
                {id:"more",icon:"⋯",label:"MORE"},
              ].map(tab => (
                <button key={tab.id} className={`sp-settings-tab ${settingsTab===tab.id?"sp-settings-tab-active":""}`} onClick={()=>setSettingsTab(tab.id as typeof settingsTab)}>
                  <span className="sp-settings-tab-icon">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="sp-settings-content">
              {settingsTab==="audio"&&(
                <div className="sp-settings-page">
                  <div className="sp-settings-section-title">VOLUME</div>
                  {[
                    {key:"master",label:"Master",hint:"overall mix"},
                    {key:"music",label:"Music",hint:"background tracks"},
                    {key:"sfx",label:"SFX",hint:"casting, reeling, catches"},
                    {key:"ambience",label:"Ambience",hint:"warm tones and fire crackle"},
                  ].map(row => (
                    <div key={row.key} className="sp-settings-form-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">{row.label}</div>
                        <div className="sp-settings-form-hint">{row.hint}</div>
                      </div>
                      <div className="sp-settings-form-value">{Math.round(settings[row.key as keyof typeof settings] as number * 100)}%</div>
                      <input aria-label={`${row.label} volume`} className="sp-settings-range" type="range" min="0" max="1" step="0.01" value={settings[row.key as keyof typeof settings] as number} onChange={e=>setSettings(s=>({...s,[row.key]:parseFloat(e.target.value)}))} />
                    </div>
                  ))}

                  <div className="sp-settings-card">
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Mute Audio</div>
                        <div className="sp-settings-form-hint">silence all game audio</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.muted ? "sp-settings-toggle-btn-on" : ""}`} aria-label={settings.muted?"Unmute audio":"Mute audio"} aria-pressed={settings.muted} onClick={() => setSettings(s=>({...s,muted:!s.muted}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Water Sounds</div>
                        <div className="sp-settings-form-hint">ripples, splashes, rain</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.waterSounds ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Water sounds" aria-pressed={settings.waterSounds} onClick={() => setSettings(s=>({...s,waterSounds:!s.waterSounds}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Vibration</div>
                        <div className="sp-settings-form-hint">haptics on bites and wins</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.vibration ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Vibration" aria-pressed={settings.vibration} onClick={() => setSettings(s=>({...s,vibration:!s.vibration}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-eq">
                      {Array.from({length:20},(_,i)=>(Math.sin(i*0.68)+1.2)/2).map((bar,idx)=>(
                        <span key={idx} className="sp-settings-eq-bar" style={{height:`${Math.max(8, bar*34)}px`}} />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {settingsTab==="graphics"&&(
                <div className="sp-settings-page">
                  <div className="sp-settings-section-title">DISPLAY</div>
                  <div className="sp-settings-form-row compact">
                    <div className="sp-settings-form-label-wrap">
                      <div className="sp-settings-form-label">Resolution</div>
                    </div>
                    <div className="sp-settings-resolution-picker">
                      <button className="sp-settings-step-btn" onClick={()=>setSettings(s=>({...s,resolution: s.resolution==="1280x720"?"1920x1080":"1280x720"}))}>‹</button>
                      <div className="sp-settings-resolution-value">{settings.resolution}</div>
                      <button className="sp-settings-step-btn" onClick={()=>setSettings(s=>({...s,resolution: s.resolution==="1920x1080"?"1280x720":"1920x1080"}))}>›</button>
                    </div>
                  </div>

                  <div className="sp-settings-form-row compact">
                    <div className="sp-settings-form-label-wrap">
                      <div className="sp-settings-form-label">Render Quality</div>
                      <div className="sp-settings-form-hint">render resolution preset</div>
                    </div>
                    <div className="sp-settings-resolution-picker">
                      <button className="sp-settings-step-btn" aria-label="Decrease render quality" onClick={()=>setSettings(s=>({...s,qualityPreset:(s.qualityPreset==="Low"?"Ultra":s.qualityPreset==="Medium"?"Low":s.qualityPreset==="High"?"Medium":"High") }))}>‹</button>
                      <div className="sp-settings-resolution-value">{settings.qualityPreset}</div>
                      <button className="sp-settings-step-btn" aria-label="Increase render quality" onClick={()=>setSettings(s=>({...s,qualityPreset:(s.qualityPreset==="Low"?"Medium":s.qualityPreset==="Medium"?"High":s.qualityPreset==="High"?"Ultra":"Low") }))}>›</button>
                    </div>
                  </div>

                  <div className="sp-settings-card">
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Shadows</div>
                        <div className="sp-settings-form-hint">dynamic shadow casting</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.shadows ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Shadows" aria-pressed={settings.shadows} onClick={() => setSettings(s=>({...s,shadows:!s.shadows}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-form-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Fog Range</div>
                        <div className="sp-settings-form-hint">reduce atmospheric haze</div>
                      </div>
                      <div className="sp-settings-form-value">{Math.round(settings.fogRange*100)}%</div>
                      <input aria-label="Fog range" className="sp-settings-range" type="range" min="0" max="1" step="0.01" value={settings.fogRange} onChange={e=>setSettings(s=>({...s,fogRange:parseFloat(e.target.value)}))} />
                    </div>
                    <div className="sp-settings-form-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">FOV</div>
                      </div>
                      <div className="sp-settings-form-value">{Math.round(settings.fov)}</div>
                      <input aria-label="Field of view" className="sp-settings-range" type="range" min="50" max="90" step="1" value={settings.fov} onChange={e=>setSettings(s=>({...s,fov:parseInt(e.target.value)}))} />
                    </div>
                    <div className="sp-settings-form-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Compass Size</div>
                        <div className="sp-settings-form-hint">resize the navigation dial</div>
                      </div>
                      <div className="sp-settings-form-value">{Math.round(settings.compassScale*100)}%</div>
                      <input aria-label="Compass size" className="sp-settings-range" type="range" min="0.6" max="1.2" step="0.05" value={settings.compassScale} onChange={e=>setSettings(s=>({...s,compassScale:parseFloat(e.target.value)}))} />
                    </div>
                  </div>
                </div>
              )}

              {settingsTab==="gameplay"&&(
                <div className="sp-settings-page">
                  <div className="sp-settings-section-title">CAMERA</div>
                  <div className="sp-settings-card">
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">First Person</div>
                        <div className="sp-settings-form-hint">immersive first-person view</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${firstPersonMode ? "sp-settings-toggle-btn-on" : ""}`} aria-label="First-person view" aria-pressed={firstPersonMode} onClick={() => { setFirstPersonMode(v=>!v); setSettings(s=>({...s,firstPerson:!s.firstPerson})); }}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Invert Y-Axis</div>
                        <div className="sp-settings-form-hint">flip vertical camera controls</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.invertLook ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Invert Y-axis" aria-pressed={settings.invertLook} onClick={() => setSettings(s=>({...s,invertLook:!s.invertLook}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-form-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Camera Sensitivity</div>
                      </div>
                      <div className="sp-settings-form-value">{Math.round(settings.cameraSensitivity*100)}%</div>
                      <input aria-label="Camera sensitivity" className="sp-settings-range" type="range" min="0" max="1" step="0.01" value={settings.cameraSensitivity} onChange={e=>setSettings(s=>({...s,cameraSensitivity:parseFloat(e.target.value)}))} />
                    </div>
                  </div>

                  <div className="sp-settings-section-title">FISHING</div>
                  <div className="sp-settings-card">
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Fishing Assist</div>
                        <div className="sp-settings-form-hint">easier bite timing window</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.fishingAssist ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Fishing assist" aria-pressed={settings.fishingAssist} onClick={() => setSettings(s=>({...s,fishingAssist:!s.fishingAssist}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Bobber Indicator</div>
                        <div className="sp-settings-form-hint">highlight bobber when fish bites</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.bobberIndicator ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Bobber indicator" aria-pressed={settings.bobberIndicator} onClick={() => setSettings(s=>({...s,bobberIndicator:!s.bobberIndicator}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Hold to Reel</div>
                        <div className="sp-settings-form-hint">hold LMB while reeling to guide the marker</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.holdToReel ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Hold to reel" aria-pressed={settings.holdToReel} onClick={() => setSettings(s=>({...s,holdToReel:!s.holdToReel}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-form-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Default Cast Strength</div>
                      </div>
                      <div className="sp-settings-form-value">{Math.round(settings.defaultCastStrength*100)}%</div>
                      <input aria-label="Default cast strength" className="sp-settings-range" type="range" min="0" max="1" step="0.01" value={settings.defaultCastStrength} onChange={e=>setSettings(s=>({...s,defaultCastStrength:parseFloat(e.target.value)}))} />
                    </div>
                  </div>

                  <div className="sp-settings-section-title">GENERAL</div>
                  <div className="sp-settings-card">
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Auto-Save</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.autoSave ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Auto-save" aria-pressed={settings.autoSave} onClick={() => setSettings(s=>({...s,autoSave:!s.autoSave}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                    <div className="sp-settings-card-row">
                      <div className="sp-settings-form-label-wrap">
                        <div className="sp-settings-form-label">Tutorial Hints</div>
                      </div>
                      <button type="button" className={`sp-settings-toggle-btn ${settings.tutorialHints ? "sp-settings-toggle-btn-on" : ""}`} aria-label="Tutorial hints" aria-pressed={settings.tutorialHints} onClick={() => setSettings(s=>({...s,tutorialHints:!s.tutorialHints}))}>
                        <span className="sp-settings-toggle-track" />
                        <span className="sp-settings-toggle-knob" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {settingsTab==="controls"&&(
                <div className="sp-settings-page">
                  <div className="sp-settings-section-title">KEYBOARD BINDINGS</div>
                  <div className="sp-settings-binding-list">
                    {[
                      ["Cast / Release","LMB / Space"],
                      ["Rotate Camera","RMB"],
                      ["Reel In","Hold LMB"],
                      ["Move","WASD"],
                      ["Sprint","Shift"],
                      ["Climb / Leaf glide","Hold F + move / F at a high edge"],
                      ["Talk nearby","E"],
                      ["Journal","J"],
                      ["Shop","B"],
                      ["Pause / Options","Esc"],
                      ["Screenshot","F2"],
                      ["Toggle HUD","H"],
                    ].map(([label, value]) => (
                      <div key={label} className="sp-settings-binding-row">
                        <div className="sp-settings-form-label">{label}</div>
                        <div className="sp-settings-binding-pill">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {settingsTab==="more"&&(
                <div className="sp-settings-page sp-settings-more-page">
                  <div className="sp-settings-section-title">GAME</div>
                  <div className="sp-settings-more-actions">
                    <button className="sp-settings-action-btn" onClick={()=>{ saveGame(); closeSettings(); }}>
                      <span className="sp-settings-action-icon">↓</span>
                      <span className="sp-settings-action-copy">
                        <strong>Save</strong>
                        <small>Save your current progress</small>
                      </span>
                    </button>
                    <button className="sp-settings-action-btn" onClick={()=>{
                      const dock=HOME;
                      clearMovementInputs();waypointsRef.current=[];
                      travelRef.current.mode="walk";travelRef.current.vertical=0;
                      travelRef.current.stamina=featherCapacity(trailProgressRef.current);
                      CHAR_POS.x=dock.x;
                      CHAR_POS.z=dock.z;
                      CHAR_POS.y=getTerrainHeight(dock.x,dock.z)-CHAR_FOOT_HEIGHT;
                      moveVelRef.current.set(0,0,0);
                      moveTargetActiveRef.current=false;
                      charLerpRef.current.set(dock.x, CHAR_POS.y, dock.z);
                      charTargetRef.current.copy(charLerpRef.current);
                      travelRef.current.safe.copy(charLerpRef.current);
                      zoneRef.current="Home Pond";setZone("Home Pond");
                      visitorRef.current=null;setNearVisitor(null);
                      addFloatText(dock.x,CHAR_POS.y+3,dock.z,"Unstuck — back at the dock!","#86fff1");
                      closeSettings();
                    }}>
                      <span className="sp-settings-action-icon">↺</span>
                      <span className="sp-settings-action-copy">
                        <strong>Unstuck</strong>
                        <small>Return to the dock</small>
                      </span>
                    </button>
                    <button className="sp-settings-action-btn sp-settings-action-danger" onClick={returnToTitle}>
                      <span className="sp-settings-action-icon">⌂</span>
                      <span className="sp-settings-action-copy">
                        <strong>Return to Main Menu</strong>
                        <small>Leave the pond and return to Film 'n Fish</small>
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ── SLEEP MENU ─────────────────────────────────────── */}
      {showSleepMenu&&(
        <div className="sp-sleep-overlay" onClick={()=>setShowSleepMenu(false)} onPointerDown={e=>e.stopPropagation()}>
          <div className="sp-sleep-panel sp-hud-box" role="dialog" aria-labelledby="sleep-title" onClick={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}>
            <div id="sleep-title" className="sp-sleep-title">REST AT TENT</div>
            <div className="sp-sleep-subtitle">Sleep through the night or choose a moment...</div>
            {([
              {label:"🌙 NIGHT",icon:"🌙",t:0.0},
              {label:"🌅 DAWN",icon:"🌅",t:0.25},
              {label:"☀️ MORNING",icon:"☀️",t:0.38},
              {label:"🌤 NOON",icon:"🌤",t:0.50},
              {label:"🌇 GOLDEN HOUR",icon:"🌇",t:0.65},
              {label:"🌆 DUSK",icon:"🌆",t:0.75},
            ] as {label:string;icon:string;t:number}[]).map(opt=>(
              <button key={opt.label} autoFocus={opt.t===0} className="sp-sleep-btn min-h-11" onClick={()=>{sleepToTime(opt.t);rootRef.current?.focus();}}>{opt.label}</button>
            ))}
            <button className="sp-sleep-close min-h-11" onClick={()=>{setShowSleepMenu(false);rootRef.current?.focus();}}>CANCEL</button>
          </div>
        </div>
      )}

      {/* ── CHARGING: Power bar ─────────────────────────────── */}
      {uiPhase==="charging"&&(
        <div className="sp-charge-wrap sp-hud-box">
          <div className="sp-charge-label">CAST POWER</div>
          <div className="sp-charge-bar">
            <div ref={chargeFillRef} className="sp-charge-fill" style={{width:`${settings.defaultCastStrength*100}%`,background:settings.defaultCastStrength<0.45?"#508030":settings.defaultCastStrength<0.8?"#e09030":"#c83818"}} />
            <div className="sp-charge-shine" />
          </div>
          <div className="sp-charge-hint">release to cast</div>
        </div>
      )}

      {duel&&(()=>{
        const day=getDayState((dayTimeRef.current+gsRef.current.time/1200)%1);
        const color=(hex:number)=>`#${hex.toString(16).padStart(6,"0")}`;
        return <DuelOverlay duel={duel} itemName={itemName} inventory={duels.advantages} onActivate={activateAdvantage} net={ownedItems.has("bigger_net")}
          assist={settings.fishingAssist} holdToReel={settings.holdToReel} onImpact={playArenaImpact}
          arenaLight={{sky:color(day.skyTop),horizon:color(day.skyBot),water:color(day.waterCol),
            glow:color(day.sunCol),night:day.starOp,sun:day.sunDisc,moon:day.moonDisc}}
          onResolve={resolveChallenge} onReturn={returnFromChallenge} />;
      })()}

      {/* ── VIEWFINDER ──────────────────────────────────────── */}
      {(uiPhase==="caught"||uiPhase==="snapping")&&viewCreature&&(
        <div className="sp-overlay">
          <div className="sp-vf-wrap">
            <div className="sp-vf-camera-body">
              <div className="sp-vf">
                <CreatureDisplay creature={viewCreature} size={300} />
                {(["tl","tr","bl","br"] as const).map(c=><div key={c} className={`sp-corner sp-corner-${c}`}/>)}
                <div className="sp-ch-h"/><div className="sp-ch-v"/>
                <div className="sp-vf-rarity" style={{color:RC[viewCreature.rarity]}}>{RL[viewCreature.rarity]}</div>
                <div className="sp-vf-tag" style={{color:RC[viewCreature.rarity]}}>{viewCreature.name.toUpperCase()}</div>
              </div>
              <div className="sp-vf-actions">
                <button className="sp-snap-btn" onClick={e=>{e.stopPropagation();handleSnap();}}>📷 SNAP</button>
                <button className="sp-release-btn" onClick={e=>{e.stopPropagation();handleRelease();}}>↺ RELEASE</button>
              </div>
              <div className="sp-vf-meta">{viewSize} cm</div>
            </div>
          </div>
        </div>
      )}

      {/* ── POLAROID ────────────────────────────────────────── */}
      {uiPhase==="developing"&&photoData&&(
        <div className="sp-overlay sp-dev-bg">
          <PolaroidCard photoUrl={photoData.url} creature={photoData.creature} sizeCm={photoData.sizeCm} rotation={photoData.rotation} onDone={handlePhotoDone}/>
        </div>
      )}

      {/* ── JOURNAL ─────────────────────────────────────────── */}
      <div ref={journalRef} className={`sp-journal ${journalOpen?"sp-journal-open":""}`} aria-hidden={!journalOpen}>
        <div className="sp-journal-header">
          <div className="sp-jh-title">Film 'n Fish</div>
          <div className="sp-jh-sub">Field Journal &nbsp;·&nbsp; {photos.length} catches &nbsp;·&nbsp; 🪙 {fishCoins} coins</div>
          <div className="flex justify-center gap-2">
            <button className="sp-store-btn sp-journal-store-btn !m-0 min-h-11" onClick={()=>setShowStore(s=>!s)} title="Shop">🏪 SHOP</button>
            <button className="sp-store-btn sp-journal-store-btn !m-0 min-h-11" onClick={()=>{setJournalOpen(false);rootRef.current?.focus();}}>Close journal</button>
          </div>
        </div>
        <div className="sp-journal-tabs">
          <button className={`sp-tab ${activePage===0?"sp-tab-active":""}`} onClick={()=>setActivePage(0)}>Collection</button>
          <button className={`sp-tab ${activePage===1?"sp-tab-active":""}`} onClick={()=>setActivePage(1)}>Album</button>
        </div>
        {activePage===0&&(
          <div className="sp-page">
            <div className="sp-page-title">Species Roster</div>
            <div className="sp-journal-summary">{catalogEntries.filter(entry=>entry.caught).length} / {CREATURES.length} species discovered</div>
            <div className="mt-3 grid gap-3" aria-label="Species roster">
              {RARITY_ORDER.map(rarity=>{
                const group=catalogEntries.filter(entry=>entry.creature.rarity===rarity);
                return <section key={rarity} aria-label={`${RL[rarity]} species`}>
                  <h3 className="mb-1 flex justify-between gap-2 font-pond text-lg" style={{color:RC[rarity]}}>
                    <span>{RL[rarity]}</span><span>{group.filter(entry=>entry.caught).length} / {group.length}</span>
                  </h3>
                  <ol className="grid grid-cols-2 gap-2">
                    {group.map(({creature:c,caught},i)=><li key={c.id} data-roster-state={caught?"discovered":"locked"}
                      className={`min-w-0 border p-1.5 font-pond text-base leading-tight ${caught?"border-[#ac7745] bg-[#382215] text-[#fff0cc]":"border-dashed border-[#806049] bg-[#291b14] text-[#dfc5a2]"}`}>
                      <FishPortrait id={c.id} animate={false} silhouette={!caught} closeup className="mb-1 h-14 w-full" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-1">
                        <strong>{caught?c.name:"Undiscovered"}</strong>
                        <span>{String(i+1).padStart(2,"0")}</span>
                      </div>
                      <p className="mt-0.5 text-sm">{caught?`${caught.sizeCm} cm · ${fishValue(c)} coins`:"No photo yet"}</p>
                    </li>)}
                  </ol>
                </section>;
              })}
            </div>
            <section aria-label="Duel records" className="my-3 border-2 border-[#9a6b43] bg-[#3b2519] p-3 font-pond text-lg leading-tight text-[#fff0cc]">
              <h3 className="mb-2 font-pixel text-xs leading-relaxed text-[#ffdb8c]">DUEL RECORDS</h3>
              <ul className="divide-y divide-[#a87954]">
                {CREATURES.map(c=>{
                  const {wins,losses,draws}=duelRecordFor(duels.records,c.id);
                  const held=Object.keys(duels.stolenItems).filter(item=>duels.stolenItems[item]===c.id);
                  return <li key={c.id} className="py-2">
                    <div className="flex items-center gap-2">
                      {held.length>0&&<FishPortrait id={c.id} gear={held[0]} animate={false} className="w-16 shrink-0 border border-[#a87954]" />}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap justify-between gap-x-3"><strong>{c.name}</strong><span>{wins+losses+draws} played · {wins} won · {losses} lost · {draws} drawn</span></div>
                        {held.length>0&&<p className="text-[#ffcf7e]">{c.name} has your {held.map(itemName).join(", ")}. Hook and beat this species to get it back.</p>}
                      </div>
                    </div>
                  </li>;
                })}
              </ul>
            </section>
            {photos.length>0&&<>
              <div className="sp-page-title" style={{marginTop:18}}>Photos</div>
              <div className="sp-loose-grid">
                {photos.map(ph=>(
                  <button type="button" key={ph.id} className={`sp-loose-ph ${selectedPhoto===ph.id?"sp-ph-sel":""}`} aria-label={`${ph.creature.name}, ${RL[ph.creature.rarity]}, ${ph.sizeCm} centimeters`} onClick={e=>handleJournalPhotoClick(ph.id,e)}>
                    <FishPrint id={ph.creature.id} url={ph.photoUrl} className="sp-loose-img" style={{aspectRatio:"1",background:"#17383e"}} />
                    <div className="sp-ph-name" style={{color:RC[ph.creature.rarity]}}>{ph.creature.name} · {RL[ph.creature.rarity]}</div>
                    {ph.stickers.map((s,si)=><div key={si} className="sp-sticker-on" style={{left:s.x+"%",top:s.y+"%",transform:`rotate(${s.angle}deg)`}}>{s.emoji}</div>)}
                  </button>
                ))}
              </div>
            </>}
            {photos.length===0&&<div className="sp-empty">Cast your line to discover the creatures of Alpine Pond!</div>}
          </div>
        )}
        {activePage===1&&(
          <div className="sp-page">
            <div className="sp-page-title">Scrapbook</div>
            <p className="sp-journal-summary mb-2">{photos.filter(photo=>photo.slot!==null).length} / {ALBUM_SLOT_COUNT} slots filled</p>
            <div className="sp-slots">
              {Array.from({length:ALBUM_SLOT_COUNT},(_,i)=>{
                const sp=photos.find(p=>p.slot===i);
                return (
                  <button type="button" key={i} className={`sp-slot ${sp?"sp-slot-full":""}${selectedPhoto!==null&&!sp?" sp-slot-target":""}`} aria-label={sp?`Album slot ${i+1}: ${sp.creature.name}, ${RL[sp.creature.rarity]}`:`Album slot ${i+1}${selectedPhoto!==null?", place selected photo here":""}`} onClick={e=>{
                    if(stickerMode&&sp) handleJournalPhotoClick(sp.id,e);
                    else if(selectedPhoto!==null) handleSlotClick(i);
                    else if(sp) handleJournalPhotoClick(sp.id,e);
                    else handleSlotClick(i);
                  }}>
                    {sp?<div className="sp-slot-ph">
                      <FishPrint id={sp.creature.id} url={sp.photoUrl} style={{width:"100%",aspectRatio:"1",display:"block",borderRadius:"2px",background:"#17383e"}} />
                      <div className="sp-slot-name" style={{color:RC[sp.creature.rarity]}}>{sp.creature.name} · {RL[sp.creature.rarity]}</div>
                      {sp.stickers.map((s,si)=><div key={si} className="sp-sticker-on" style={{left:s.x+"%",top:s.y+"%",transform:`rotate(${s.angle}deg)`}}>{s.emoji}</div>)}
                    </div>:<div className="sp-slot-empty">{selectedPhoto!==null?"↓ place here":`Slot ${i+1}`}</div>}
                  </button>
                );
              })}
            </div>
            <div className="sp-page-title" style={{marginTop:16}}>Stickers</div>
            <div className="sp-sticker-hint">{stickerMode?`placing ${stickerMode} — click a photo`:"select a sticker, then click a photo"}</div>
            <div className="sp-sticker-row">
              {[...STICKER_PALETTE,...trailStickers(trailProgress)].map(s=>(
                <button key={s} className={`sp-sticker-btn ${stickerMode===s?"sp-sticker-on-btn":""}`} onClick={()=>{setStickerMode(p=>p===s?null:s);initAudio();}}>{s}</button>
              ))}
            </div>
          </div>
        )}
        <div className="sp-journal-deco">🍂 ⭐ 🌿</div>
      </div>

      {!showTitleScreen&&(
        <>
          <div className="sp-touch-controls" aria-label="Touch controls">
            <div
              className="sp-touch-joystick"
              aria-label="Move"
              onPointerDown={handleTouchPadDown}
              onPointerMove={handleTouchPadMove}
              onPointerUp={handleTouchPadUp}
              onPointerCancel={handleTouchPadUp}
            >
              <div ref={touchJoystickRef} className="sp-touch-joystick-knob" />
            </div>
            <div className="flex gap-2">
            <button type="button" className="sp-touch-cast !text-sm !font-pond" aria-label="Hold to climb or open leaf glider"
              onPointerDown={e=>{e.preventDefault();e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);startTravel();}}
              onPointerUp={()=>{travelRef.current.held=false;}} onPointerCancel={()=>{travelRef.current.held=false;}}
              onLostPointerCapture={()=>{travelRef.current.held=false;}}
              onKeyDown={e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();if(!e.repeat)startTravel();}}}
              onKeyUp={()=>{travelRef.current.held=false;}}
            >LEAF</button>
            <button
              type="button"
              className="sp-touch-cast"
              onPointerDown={e=>{e.preventDefault();e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);startFacingCast();}}
              onPointerUp={e=>{e.preventDefault();e.stopPropagation();releaseChargingCast();}}
              onPointerCancel={e=>{e.preventDefault();e.stopPropagation();releaseChargingCast();}}
            >CAST</button>
            </div>
          </div>

          {/* Journal toggle */}
          <button className={`sp-jbtn ${journalOpen?"sp-jbtn-open":""}`} onClick={()=>{setJournalOpen(j=>!j);audioRef.current?.playPageTurn();initAudio();}} aria-expanded={journalOpen} aria-label="Field Journal" title="Field Journal">
            <span>📖</span>
            {photos.length>0&&!journalOpen&&<span className="sp-jbadge">{photos.length}</span>}
          </button>

          <button className={`sp-settings-toggle ${journalOpen?"sp-settings-toggle-journal-open":""}`} onClick={()=>{ initAudio(); setShowSettings(true); }} title="Settings">⚙</button>

          {hudVisible&&!journalOpen&&<aside aria-label="Trail status" className="pointer-events-none fixed bottom-[7.7rem] left-3 z-40 grid w-48 gap-0.5 border-2 border-[#c6985d] bg-[#2a190f] px-2.5 py-2 font-pond text-base leading-tight text-[#fff0cc] md:bottom-4">
            <strong className="font-[Caveat] text-2xl leading-none" data-zone={zone}>{zone}</strong>
            <span>Lucky feathers {featherCapacity(trailProgress)} · Shells {shellCount(trailProgress)}</span>
            <progress ref={staminaRef} max={featherCapacity(trailProgress)} defaultValue={featherCapacity(trailProgress)} aria-label="Climbing and gliding stamina" className="h-2 w-full accent-[#dfac62]" />
            <span className="text-sm text-[#f1d4a6]">{zone==="Home Pond"?"Trail starts east of the dock":"Hold F to climb · F at a high edge"}</span>
            {nearVisitor&&uiPhase==="idle"&&<button type="button" className="pointer-events-auto mt-1 min-h-11 border border-[#e4bb83] bg-[#6e4329] px-2 text-left text-[#fff3d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff1c2]" onClick={()=>greet(nearVisitor)}>Talk to {nearVisitor.name} · E</button>}
          </aside>}

          {/* Top-right HUD cluster */}
          {!journalOpen&&<div className="sp-hud-right-cluster" onPointerDown={e=>e.stopPropagation()}>
            <button className="sp-store-btn sp-hud-store-btn min-h-11" onClick={()=>setShowStore(s=>!s)} title="Shop">🏪 SHOP</button>
            <div className="sp-coin-hud sp-hud-box" onPointerDown={e=>e.stopPropagation()}>
              <span className="sp-coin-val">🪙 {fishCoins}</span>
            </div>
            <button type="button" aria-label={`Use bait on next cast (${duels.bait} available)`} aria-pressed={!shallows&&baitEnabled&&duels.bait>0}
              disabled={duels.bait===0||uiPhase!=="idle"} onClick={()=>{setShallows(false);setBaitEnabled(p=>shallows||!p);}}
              className={`sp-hud-box min-h-11 px-2 font-pond text-lg leading-tight ${baitEnabled&&duels.bait>0?"!border-[#e5b958] text-[#ffdf92]":"text-[#f8e5be]"} disabled:cursor-default`}>
              Bait {duels.bait} · {!shallows&&baitEnabled&&duels.bait>0?"On":"Off"}
            </button>
            <button type="button" aria-label="Fish the Shallows (common fish only, no bait)" aria-pressed={shallows}
              disabled={uiPhase!=="idle"} onClick={()=>{setShallows(p=>!p);setBaitEnabled(false);}}
              className={`sp-hud-box min-h-11 px-2 font-pond text-lg leading-tight focus-visible:outline-2 focus-visible:outline-offset-2 ${shallows?"!border-[#e5b958] text-[#ffdf92]":"text-[#f8e5be]"}`}>
              Shallows · {shallows?"On":"Off"}
            </button>
          </div>}

          <div className="sp-compass sp-hud-box" aria-label="Compass" style={{transform:`scale(${settings.compassScale})`,transformOrigin:"top right"}}>
            <div className="sp-compass-pointer" />
            <div ref={compassDialRef} className="sp-compass-dial">
              <span className="sp-compass-cardinal sp-compass-n">N</span>
              <span className="sp-compass-cardinal sp-compass-e">E</span>
              <span className="sp-compass-cardinal sp-compass-s">S</span>
              <span className="sp-compass-cardinal sp-compass-w">W</span>
              <i className="sp-compass-tick sp-compass-tick-1" />
              <i className="sp-compass-tick sp-compass-tick-2" />
              <i className="sp-compass-tick sp-compass-tick-3" />
              <i className="sp-compass-tick sp-compass-tick-4" />
            </div>
          </div>



          {/* Idle hint */}
          {uiPhase=="idle"&&settings.tutorialHints&&zone==="Home Pond"&&<div className="sp-hint">Hold + aim at the water &nbsp;·&nbsp; Release to cast &nbsp;·&nbsp; Right-drag to rotate camera</div>}

          {/* Watermark */}
          <div className="sp-watermark">FILM 'N FISH</div>
        </>
      )}

      <style>{`
        /* ══ Film 'n Fish palette ════════════════════════════════
           panel-dark   : #2a1608   (outer panel, darkest wood)
           panel-mid    : #3d2010   (inner panel fill)
           panel-light  : #4e2c18   (hover/raised surfaces)
           border-gold  : #c87828   (inactive border)
           border-active: #e8a030   (selected / active border — golden)
           text-cream   : #f0e0c0   (primary text)
           text-muted   : #907060   (secondary / dimmed)
           accent-orange: #d06820   (warm accent for fills)
           track-dark   : #1a0c04   (bar tracks)
           zone-green   : #508030   (safe zone color)
           cursor-amber : #e09030   (indicator cursor)
        ═════════════════════════════════════════════════════ */
        *{ box-sizing:border-box; }
        .sp-root{ position:relative; width:100vw; height:100vh; overflow:hidden; background:#0a0604; user-select:none; font-family:'VT323',monospace; }
        .sp-hud-hidden .sp-jbtn,.sp-hud-hidden .sp-settings-toggle,.sp-hud-hidden .sp-coin-hud,.sp-hud-hidden .sp-compass,.sp-hud-hidden .sp-counter,.sp-hud-hidden .sp-hint,.sp-hud-hidden .sp-watermark{ display:none; }
        .sp-sky{ position:absolute; inset:-20%; z-index:0; overflow:hidden; background:linear-gradient(to bottom,#050814 0%,#040912 35%,#060d1e 70%,#080f22 100%); transform-origin:center center; will-change:transform,background-position; }
        .sp-cloud-layer{ position:absolute; inset:0; pointer-events:none; transition:opacity 0.8s ease; }
        .sp-cloud{ position:absolute; height:7vw; min-height:34px; max-height:88px; opacity:0.48; background:linear-gradient(180deg,rgba(245,239,226,0.52),rgba(138,170,195,0.12)); clip-path:polygon(0 57%,12% 46%,22% 48%,30% 24%,42% 38%,53% 8%,66% 38%,77% 29%,88% 48%,100% 52%,94% 70%,8% 75%); animation:cloudDrift 100s linear infinite alternate; }
        .sp-cloud-one{ width:25vw; left:10%; top:16%; }
        .sp-cloud-two{ width:19vw; left:54%; top:25%; transform:scale(0.76); animation-duration:130s; animation-direction:alternate-reverse; }
        .sp-cloud-three{ width:15vw; left:77%; top:11%; transform:scale(0.62); animation-duration:115s; }
        @keyframes cloudDrift{ from{margin-left:-1.8vw} to{margin-left:2.2vw} }
        .sp-distant-bird{ position:absolute; width:18px; height:9px; background:rgba(35,48,65,0.52); clip-path:polygon(0 46%,37% 54%,50% 12%,63% 54%,100% 46%,65% 72%,50% 49%,35% 72%); animation:birdGlide 24s ease-in-out infinite alternate; }
        .sp-bird-one{ left:36%; top:31%; }
        .sp-bird-two{ left:43%; top:27%; transform:scale(0.68); animation-delay:-8s; }
        @keyframes birdGlide{ from{translate:-12px 2px} to{translate:20px -5px} }
        .sp-sleep-transition{ position:absolute; inset:0; z-index:99; pointer-events:none; background:#050916; opacity:0; transition:opacity 0.28s ease; }
        .sp-sleep-transition-active{ opacity:1; transition-duration:0.28s; }

        /* ── Stars ──────────────────────────────────────────── */
        .sp-stars{
          position:absolute; inset:-20%; z-index:0; pointer-events:none; opacity:1; transform-origin:center center; will-change:transform,background-position;
          background-image:
            radial-gradient(1.5px 1.5px at 8% 7%,rgba(255,255,255,0.9) 0%,transparent 100%),
            radial-gradient(1px 1px at 18% 3%,rgba(255,255,255,0.72) 0%,transparent 100%),
            radial-gradient(2px 2px at 29% 10%,rgba(210,225,255,0.85) 0%,transparent 100%),
            radial-gradient(1px 1px at 41% 5%,rgba(255,255,255,0.65) 0%,transparent 100%),
            radial-gradient(1px 1px at 53% 9%,rgba(255,255,255,0.78) 0%,transparent 100%),
            radial-gradient(1.5px 1.5px at 66% 4%,rgba(255,255,255,0.88) 0%,transparent 100%),
            radial-gradient(1px 1px at 76% 12%,rgba(255,255,255,0.7) 0%,transparent 100%),
            radial-gradient(2px 2px at 88% 6%,rgba(215,225,255,0.82) 0%,transparent 100%),
            radial-gradient(1px 1px at 94% 14%,rgba(255,255,255,0.62) 0%,transparent 100%),
            radial-gradient(1px 1px at 12% 19%,rgba(255,255,255,0.52) 0%,transparent 100%),
            radial-gradient(1px 1px at 34% 22%,rgba(255,255,255,0.58) 0%,transparent 100%),
            radial-gradient(1px 1px at 58% 18%,rgba(255,255,255,0.55) 0%,transparent 100%),
            radial-gradient(1.5px 1.5px at 46% 15%,rgba(205,225,255,0.8) 0%,transparent 100%),
            radial-gradient(1px 1px at 72% 20%,rgba(255,255,255,0.6) 0%,transparent 100%),
            radial-gradient(1px 1px at 25% 28%,rgba(255,255,255,0.42) 0%,transparent 100%),
            radial-gradient(1px 1px at 62% 30%,rgba(255,255,255,0.45) 0%,transparent 100%),
            radial-gradient(2px 2px at 4% 32%,rgba(215,230,255,0.68) 0%,transparent 100%),
            radial-gradient(1px 1px at 82% 24%,rgba(255,255,255,0.48) 0%,transparent 100%),
            radial-gradient(1px 1px at 50% 34%,rgba(255,255,255,0.4) 0%,transparent 100%);
          animation:starTwinkle 5s ease-in-out infinite alternate;
        }
        .sp-shooting-stars{ position:absolute; inset:-20%; z-index:0; pointer-events:none; overflow:hidden; }
        .sp-shooting-star{
          position:absolute;
          top:0;
          left:0;
          height:2px;
          border-radius:999px;
          background:linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.65) 25%, rgba(255,255,255,0.12) 60%, rgba(255,255,255,0) 100%);
          filter:drop-shadow(0 0 3px rgba(255,255,255,0.8));
          transform-origin:left center;
          will-change:transform,opacity,width;
        }
        @keyframes starTwinkle{ from{opacity:1} to{opacity:0.7} }

        .sp-3d{ position:absolute; inset:0; z-index:1; }
        .sp-flash{ position:absolute; inset:0; background:#fff; pointer-events:none; z-index:30; }
        .sp-float-text{ position:absolute; font-family:'VT323',monospace; font-size:18px; pointer-events:none; z-index:40; white-space:nowrap; text-shadow:0 2px 6px rgba(0,0,0,0.9); }

        /* ── Bite bubble ─────────────────────────────────────── */
        .sp-bite-bubble{ position:absolute; transform:translateX(-50%); z-index:42; pointer-events:none; display:flex; align-items:center; justify-content:center; animation:exclaimPop 0.42s steps(2,end) infinite alternate; filter:drop-shadow(2px 3px 0 rgba(26,12,4,0.85)); }
        .sp-bite-inner{ color:#f4c75f; font-family:'Press Start 2P',monospace; font-size:34px; line-height:1; text-shadow:2px 2px 0 #8a4b12; }
        @keyframes exclaimPop{ from{transform:translateX(-50%) translateY(2px) scale(0.94)} to{transform:translateX(-50%) translateY(-3px) scale(1.06)} }
        .sp-bite-alert{ position:absolute; top:38%; left:50%; transform:translateX(-50%); z-index:35; padding:12px 18px; color:#f4c75f; font:10px 'Press Start 2P',monospace; text-align:center; pointer-events:none; animation:exclaimPop 0.42s steps(2,end) infinite alternate; }

        /* ══ Shared HUD panel ══════════════════════════════════ */
        .sp-hud-box{
          background:#2a1608;
          border:3px solid #c87828;
          border-radius:6px;
          box-shadow:0 6px 28px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,200,100,0.08);
          image-rendering:pixelated;
        }

        /* ── Cast Power bar ──────────────────────────────────── */
        .sp-charge-wrap{ position:absolute; bottom:72px; left:50%; transform:translateX(-50%); z-index:35; padding:14px 22px 12px; min-width:280px; }
        .sp-charge-label{ font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; text-align:center; margin-bottom:12px; letter-spacing:1px; }
        .sp-charge-bar{ position:relative; height:18px; background:#1a0c04; border-radius:2px; overflow:hidden; border:2px solid #6a3810; }
        .sp-charge-fill{ height:100%; border-radius:1px; transition:width 0.06s,background 0.2s; }
        .sp-charge-shine{ display:none; }
        .sp-charge-hint{ font-family:'VT323',monospace; font-size:15px; color:#907060; text-align:center; margin-top:8px; }

        .sp-crosshair{
          position:absolute;
          top:50%;
          left:50%;
          width:18px;
          height:18px;
          transform:translate(-50%,-50%);
          pointer-events:none;
          z-index:62;
        }
        .sp-crosshair:before,
        .sp-crosshair:after{
          content:'';
          position:absolute;
          background:rgba(240,224,192,0.92);
        }
        .sp-crosshair:before{
          left:50%;
          top:0;
          width:2px;
          height:100%;
          transform:translateX(-50%);
        }
        .sp-crosshair:after{
          top:50%;
          left:0;
          width:100%;
          height:2px;
          transform:translateY(-50%);
        }
        .sp-crosshair::after{
          background:rgba(240,224,192,0.92);
        }
        .sp-crosshair::before{
          background:rgba(240,224,192,0.92);
        }

        /* ── Reel meter ──────────────────────────────────────── */

        /* ── Viewfinder / camera ─────────────────────────────── */
        .sp-overlay{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(2,4,10,0.92); z-index:50; }
        .sp-dev-bg{ background:rgba(2,4,10,0.97); }
        .sp-confirm-dialog{ background:#2a1608; border:3px solid #c87828; border-radius:4px; padding:24px; max-width:320px; text-align:center; box-shadow:0 12px 50px rgba(0,0,0,0.95); }
        .sp-confirm-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0d080; margin-bottom:12px; letter-spacing:1px; }
        .sp-confirm-message{ font-family:'VT323',monospace; font-size:13px; color:#c9a880; margin-bottom:20px; line-height:1.5; }
        .sp-confirm-actions{ display:flex; gap:8px; justify-content:center; }
        .sp-confirm-btn{ padding:8px 14px; background:#3d2010; border:2px solid #c87828; border-radius:2px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:9px; cursor:pointer; letter-spacing:0.5px; transition:transform 0.1s,background 0.1s; pointer-events:all; }
        .sp-confirm-btn:hover{ background:#4e2c18; transform:scale(1.04); }
        .sp-confirm-btn-danger{ border-color:#c85030; }
        .sp-confirm-btn-danger:hover{ background:#5a2c18; }
        .sp-vf-wrap{ position:relative; z-index:57; display:flex; align-items:center; justify-content:center; animation:vfPop 0.4s cubic-bezier(0.34,1.56,0.64,1) both; }
        @keyframes vfPop{ from{transform:scale(0.7);opacity:0} to{transform:scale(1);opacity:1} }
        .sp-vf-camera-body{ position:relative; background:#2a1608; border-radius:4px; padding:8px; border:3px solid #c87828; box-shadow:0 12px 50px rgba(0,0,0,0.95); }
        .sp-vf{ position:relative; width:248px; height:248px; border:2px solid #e8a030; border-radius:2px; overflow:hidden; }
        .sp-corner{ position:absolute; width:16px; height:16px; }
        .sp-corner-tl{ top:6px; left:6px; border-top:2px solid #e8a030; border-left:2px solid #e8a030; }
        .sp-corner-tr{ top:6px; right:6px; border-top:2px solid #e8a030; border-right:2px solid #e8a030; }
        .sp-corner-bl{ bottom:6px; left:6px; border-bottom:2px solid #e8a030; border-left:2px solid #e8a030; }
        .sp-corner-br{ bottom:6px; right:6px; border-bottom:2px solid #e8a030; border-right:2px solid #e8a030; }
        .sp-ch-h{ position:absolute; top:50%; left:0; right:0; height:1px; background:rgba(232,160,48,0.3); transform:translateY(-50%); }
        .sp-ch-v{ position:absolute; left:50%; top:0; bottom:0; width:1px; background:rgba(232,160,48,0.3); transform:translateX(-50%); }
        .sp-vf-rarity{ position:absolute; top:6px; left:6px; font-family:'Press Start 2P',monospace; font-size:7px; background:#2a1608; border:2px solid #c87828; padding:3px 7px; border-radius:2px; color:#f0e0c0; }
        .sp-vf-tag{ position:absolute; bottom:6px; left:6px; right:6px; background:#2a1608; border:2px solid #c87828; border-radius:2px; padding:5px 8px; font-family:'Press Start 2P',monospace; font-size:7px; text-align:center; color:#f0e0c0; }
        .sp-vf-actions{ display:flex; justify-content:center; gap:8px; margin-top:12px; }
        .sp-snap-btn, .sp-release-btn{ display:block; padding:10px 14px; background:#3d2010; border:3px solid #e8a030; border-radius:4px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:9px; cursor:pointer; letter-spacing:1px; transition:transform 0.1s,background 0.1s; pointer-events:all; }
        .sp-snap-btn:hover, .sp-release-btn:hover{ background:#4e2c18; transform:scale(1.04); }
        .sp-snap-btn:active, .sp-release-btn:active{ transform:scale(0.96); }
        .sp-release-btn{ border-color:#4a6a28; color:#cfe8a8; }
        .sp-vf-meta{ text-align:center; margin-top:8px; font-family:'Caveat',cursive; font-size:16px; color:#907060; }

        /* ── Polaroid ─────────────────────────────────────────── */
        .sp-polaroid{ background:#f1eadc; border-radius:16px; padding:18px 18px 72px; box-shadow:0 28px 70px rgba(0,0,0,0.24),0 0 0 1px rgba(0,0,0,0.08); width:262px; border:1px solid rgba(0,0,0,0.06); position:relative; }
        .sp-polaroid::before{ content:""; position:absolute; top:8px; left:12px; right:12px; bottom:20px; border:1px solid rgba(0,0,0,0.04); border-radius:14px; pointer-events:none; }
        .sp-tape{ position:relative; left:50%; transform:translateX(-50%) rotate(-2deg); width:72px; height:18px; background:rgba(238,225,188,0.9); margin-bottom:8px; border-radius:4px; box-shadow:0 2px 12px rgba(0,0,0,0.12); }
        .sp-pol-photo{ position:relative; width:232px; height:232px; overflow:hidden; background:#e7dcc9; border-radius:10px; border:12px solid #f1eadc; box-shadow:inset 0 0 0 1px rgba(0,0,0,0.06); }
        .sp-pol-photo img{ display:block; width:100%; height:100%; object-fit:cover; filter:contrast(0.98) brightness(0.96); }
        .sp-pol-dev{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.18); }
        .sp-pol-dev span{ font-family:'Caveat',cursive; font-size:18px; color:rgba(255,255,255,0.85); animation:devPulse 1s infinite alternate; letter-spacing:1px; }
        @keyframes devPulse{ from{opacity:0.35} to{opacity:0.85} }
        .sp-pol-label{ padding-top:14px; padding-left:6px; padding-right:6px; text-align:center; }
        .sp-pol-name{ font-family:'VT323',monospace; font-size:13px; letter-spacing:0.14em; color:#2c2313; margin-bottom:6px; text-transform:uppercase; }
        .sp-pol-meta{ font-family:'VT323',monospace; font-size:11px; color:#5b4f42; margin-bottom:4px; text-transform:uppercase; opacity:0.88; }
        .sp-pol-date{ font-family:'VT323',monospace; font-size:10px; color:#5b4f42; margin-bottom:8px; opacity:0.7; }
        .sp-pol-flavor{ font-family:'Caveat',cursive; font-size:12px; color:#685849; line-height:1.45; }
        @keyframes polDrop{ from{transform:translateY(-60px) rotate(-3deg) scale(0.75);opacity:0} to{opacity:1} }

        /* ══ Journal panel style ═══════════════════════════════ */
        .sp-journal{ position:absolute; top:0; left:-400px; width:380px; height:100%; background:#2a1608; border-right:4px solid #c87828; box-shadow:none; transition:left 0.4s cubic-bezier(0.34,1.3,0.64,1),box-shadow 0.3s; overflow-y:auto; overflow-x:hidden; z-index:60; }
        .sp-journal-open{ left:0; box-shadow:8px 0 50px rgba(0,0,0,0.85); }
        .sp-journal::-webkit-scrollbar{ width:4px; }
        .sp-journal::-webkit-scrollbar-thumb{ background:#6a3810; border-radius:2px; }
        .sp-journal-header{ padding:20px 18px 14px; border-bottom:3px solid #c87828; text-align:center; background:#1a0c04; }
        .sp-jh-title{ font-family:'Press Start 2P',monospace; font-size:12px; color:#f0e0c0; margin-bottom:6px; line-height:1.8; }
        .sp-jh-sub{ font-family:'VT323',monospace; font-size:17px; color:#c8a77f; margin-bottom:10px; }
        .sp-journal-store-btn{ display:block; margin:0 auto; font-family:'Press Start 2P',monospace; font-size:8px; padding:6px 10px; background:#3d2010; border:2px solid #c87828; border-radius:3px; color:#f0e0c0; cursor:pointer; transition:all 0.1s; }
        .sp-journal-store-btn:hover{ background:#4e2c18; border-color:#e8a030; }
        .sp-journal-tabs{ display:flex; padding:0; gap:0; background:#1a0c04; border-bottom:3px solid #c87828; }
        .sp-tab{ flex:1; padding:10px 0; border:none; border-right:2px solid #6a3810; background:#1a0c04; color:#c8a77f; font-family:'VT323',monospace; font-size:18px; cursor:pointer; transition:all 0.15s; }
        .sp-tab:last-child{ border-right:none; }
        .sp-tab-active{ background:#3d2010; color:#f0e0c0; border-bottom:3px solid #e8a030; margin-bottom:-3px; }
        .sp-page{ padding:14px 16px 60px; }
        .sp-page-title{ font-family:'Press Start 2P',monospace; font-size:8px; color:#e8a030; margin-bottom:12px; padding-bottom:8px; border-bottom:2px solid #4e2c18; letter-spacing:1px; }
        .sp-cat-row{ display:flex; align-items:center; gap:10px; padding:8px 10px; margin-bottom:3px; border-radius:3px; border:2px solid transparent; transition:all 0.15s; cursor:default; }
        .sp-cat-caught{ background:#3d2010; border-color:#6a3810; }
        .sp-cat-row:not(.sp-cat-caught){ opacity:0.65; }
        .sp-check{ width:18px; height:18px; border-radius:2px; border:2px solid; display:flex; align-items:center; justify-content:center; font-size:11px; color:#1a0c04; flex-shrink:0; transition:background 0.2s; font-weight:900; }
        .sp-cname{ font-family:'VT323',monospace; font-size:19px; line-height:1; flex:1; color:#f0e0c0; text-shadow:1px 1px 0 #1a0c04; }
        .sp-crar{ font-family:'VT323',monospace; font-size:16px; line-height:1; color:#f0d080; text-shadow:1px 1px 0 #1a0c04; }
        .sp-loose-grid{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; }
        .sp-loose-ph{ background:#3d2010; border-radius:3px; padding:6px 6px 18px; cursor:pointer; transition:border-color 0.15s; position:relative; border:2px solid #6a3810; }
        .sp-loose-ph:hover{ border-color:#c87828; }
        .sp-ph-sel{ border-color:#e8a030 !important; box-shadow:0 0 14px rgba(232,160,48,0.4); }
        .sp-loose-img{ width:100%; display:block; border-radius:1px; }
        .sp-ph-name{ font-family:'VT323',monospace; font-size:16px; text-align:center; margin-top:6px; color:#f0e0c0; }
        .sp-sticker-on{ position:absolute; font-size:16px; pointer-events:none; line-height:1; }
        .sp-empty{ font-family:'VT323',monospace; font-size:18px; color:#c8a77f; text-align:center; margin-top:32px; line-height:1.35; text-shadow:1px 1px 0 #1a0c04; }
        .sp-slots{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px; }
        .sp-slot{ border:2px dashed #6a3810; border-radius:3px; min-height:110px; cursor:pointer; transition:border-color 0.15s,background 0.15s; background:#1a0c04; display:flex; align-items:center; justify-content:center; }
        .sp-slot:hover{ border-color:#c87828; }
        .sp-slot-full{ border-style:solid; border-color:#c87828; background:#3d2010; }
        .sp-slot-target{ border-color:#e8a030; background:rgba(232,160,48,0.08); animation:slotPulse 0.8s infinite alternate; }
        @keyframes slotPulse{ from{border-color:rgba(232,160,48,0.5)} to{border-color:#e8a030} }
        .sp-slot-empty{ font-family:'VT323',monospace; font-size:16px; color:#b89572; }
        .sp-slot-ph{ width:100%; position:relative; padding:5px 5px 16px; cursor:pointer; }
        .sp-slot-name{ font-family:'VT323',monospace; font-size:16px; text-align:center; margin-top:4px; color:#f0e0c0; }
        .sp-sticker-hint{ font-family:'VT323',monospace; font-size:16px; color:#c8a77f; text-align:center; margin-bottom:10px; }
        .sp-sticker-row{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; }
        .sp-sticker-btn{ width:40px; height:40px; border:2px solid #6a3810; border-radius:3px; background:#3d2010; font-size:18px; cursor:pointer; transition:all 0.15s; display:flex; align-items:center; justify-content:center; }
        .sp-sticker-btn:hover{ border-color:#c87828; background:#4e2c18; transform:scale(1.12); }
        .sp-sticker-on-btn{ border-color:#e8a030; background:#4e2c18; box-shadow:0 0 10px rgba(232,160,48,0.4); transform:scale(1.12); }
        .sp-journal-deco{ text-align:center; padding:20px 0 16px; font-size:20px; color:#6a3810; opacity:0.5; letter-spacing:10px; }

        /* ── Journal button ───────────────────────────────────── */
        .sp-jbtn{ position:fixed; top:16px; left:16px; width:48px; height:48px; border-radius:4px; background:#2a1608; border:3px solid #c87828; font-size:20px; cursor:pointer; z-index:61; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 18px rgba(0,0,0,0.7); transition:left 0.4s cubic-bezier(0.34,1.3,0.64,1),transform 0.1s; }
        .sp-jbtn:hover{ transform:scale(1.08); border-color:#e8a030; }
        .sp-jbtn:active{ transform:scale(0.93); }
        .sp-jbtn-open{ left:388px; }
        .sp-jbadge{ position:absolute; top:-7px; right:-7px; width:20px; height:20px; border-radius:2px; background:#d06820; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:8px; display:flex; align-items:center; justify-content:center; border:2px solid #e8a030; }

        /* ── Counter (top-right) ─────────────────────────────── */
        .sp-compass{ position:fixed; top:76px; right:16px; width:82px; height:82px; padding:0; z-index:40; overflow:hidden; border-radius:50%; background:#2a1608; border:3px solid #c87828; box-shadow:0 4px 18px rgba(0,0,0,0.7),inset 0 0 0 3px #1a0c04; }
        .sp-compass::after{ content:""; position:absolute; inset:9px; border:1px solid rgba(232,160,48,0.38); border-radius:50%; pointer-events:none; }
        .sp-compass-pointer{ position:absolute; z-index:3; top:7px; left:50%; width:0; height:0; transform:translateX(-50%); border-left:6px solid transparent; border-right:6px solid transparent; border-top:11px solid #e8a030; filter:drop-shadow(1px 1px 0 #5a2800); }
        .sp-compass-dial{ position:absolute; inset:0; transform-origin:center; transition:transform 0.12s linear; }
        .sp-compass-cardinal{ position:absolute; z-index:2; font-family:'Press Start 2P',monospace; font-size:12px; color:#f0e0c0; text-shadow:1px 1px 0 #1a0c04; }
        .sp-compass-n{ top:14px; left:50%; transform:translateX(-50%); color:#f0d080; }
        .sp-compass-e{ top:50%; right:12px; transform:translateY(-50%); }
        .sp-compass-s{ bottom:13px; left:50%; transform:translateX(-50%); }
        .sp-compass-w{ top:50%; left:11px; transform:translateY(-50%); }
        .sp-compass-tick{ position:absolute; left:50%; top:7px; width:2px; height:7px; background:#a25b18; transform-origin:1px 34px; }
        .sp-compass-tick-1{ transform:rotate(45deg); }
        .sp-compass-tick-2{ transform:rotate(135deg); }
        .sp-compass-tick-3{ transform:rotate(225deg); }
        .sp-compass-tick-4{ transform:rotate(315deg); }
        .sp-counter{ position:fixed; top:166px; right:16px; padding:10px 16px; font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; z-index:40; }

        /* ── Hint & watermark ────────────────────────────────── */
        .sp-hint{ position:fixed; bottom:18px; left:50%; transform:translateX(-50%); color:rgba(200,160,100,0.5); font-family:'VT323',monospace; font-size:16px; pointer-events:none; white-space:nowrap; z-index:40; }
        .sp-watermark{ position:fixed; bottom:14px; right:18px; color:rgba(200,140,80,0.1); font-family:'Press Start 2P',monospace; font-size:9px; letter-spacing:3px; pointer-events:none; z-index:40; }
        .sp-hud-right-cluster{ position:fixed; top:16px; right:16px; display:flex; align-items:center; gap:8px; z-index:65; }
        .sp-coin-hud{ display:flex; align-items:center; gap:10px; padding:6px 12px; }
        .sp-coin-val{ font-family:'Press Start 2P',monospace; font-size:10px; color:#f0d080; white-space:nowrap; }
        .sp-store-btn{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0e0c0; background:#3a1c08; border:2px solid #c87828; border-radius:4px; padding:5px 8px; cursor:pointer; }
        .sp-hud-store-btn{ padding:6px 10px; white-space:nowrap; }
        .sp-store-btn:hover{ background:#5a2c10; border-color:#e8a030; }
        .sp-settings-toggle{ position:fixed; top:16px; left:76px; width:48px; height:48px; border-radius:4px; background:#2a1608; border:3px solid #c87828; color:#f0e0c0; cursor:pointer; font-size:20px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 18px rgba(0,0,0,0.7); z-index:61; transition:left 0.4s cubic-bezier(0.34,1.3,0.64,1),transform 0.1s,border-color 0.15s; }
        .sp-settings-toggle-journal-open{ left:448px; }
        .sp-settings-toggle:hover{ transform:scale(1.08); border-color:#e8a030; }
        .sp-settings-toggle:active{ transform:scale(0.93); }
        @media (max-width:520px){ .sp-journal{ width:min(380px,calc(100vw - 16px)); } .sp-jbtn-open{ left:calc(min(380px,100vw - 16px) + 8px); } .sp-settings-toggle-journal-open{ left:calc(min(380px,100vw - 16px) + 68px); } }
        .sp-settings-panel{ padding:18px 18px 20px; display:flex; flex-direction:column; gap:12px; min-width:640px; max-width:760px; max-height:82vh; overflow:hidden; background:#201107; }
        .sp-settings-header{ display:flex; align-items:center; justify-content:space-between; gap:10px; padding-bottom:8px; border-bottom:2px solid #6a3810; }
        .sp-settings-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0e0c0; letter-spacing:1px; }
        .sp-settings-close{ width:30px; height:30px; border:2px solid #6a3810; border-radius:4px; background:#1a0c04; color:#f0e0c0; font-size:16px; cursor:pointer; }
        .sp-settings-close:hover{ border-color:#e8a030; }
        .sp-settings-tabs{ display:grid; grid-template-columns:repeat(5,1fr); gap:8px; }
        .sp-settings-tab{ display:flex; align-items:center; justify-content:center; gap:6px; min-height:38px; padding:8px 10px; background:#1a0c04; border:2px solid #6a3810; border-radius:4px; color:#a07858; font-family:'Press Start 2P',monospace; font-size:8px; cursor:pointer; }
        .sp-settings-tab:hover{ color:#f0e0c0; border-color:#c87828; }
        .sp-settings-tab-active{ background:#3d2010; border-color:#e8a030; color:#f0e0c0; box-shadow:inset 0 0 0 1px rgba(255,220,150,0.2); }
        .sp-settings-tab-icon{ font-size:12px; }
        .sp-settings-content{ overflow:auto; padding-right:4px; display:flex; flex-direction:column; gap:14px; }
        .sp-settings-page{ display:flex; flex-direction:column; gap:10px; }
        .sp-settings-section-title{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; letter-spacing:1px; margin-top:4px; }
        .sp-settings-form-row{ display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:10px; padding:8px 10px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; }
        .sp-settings-form-row.compact{ grid-template-columns:minmax(0,1fr) auto; }
        .sp-settings-form-label-wrap{ display:flex; flex-direction:column; gap:2px; min-width:0; }
        .sp-settings-form-label{ font-family:'VT323',monospace; font-size:19px; line-height:1; color:#f0e0c0; }
        .sp-settings-form-hint{ font-family:'VT323',monospace; font-size:15px; line-height:1; color:#a07858; }
        .sp-settings-form-value{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-settings-range{ grid-column:1 / span 2; width:100%; accent-color:#e8a030; cursor:pointer; }
        .sp-settings-resolution-picker{ display:flex; align-items:center; gap:6px; }
        .sp-settings-step-btn{ width:28px; height:28px; border:2px solid #6a3810; border-radius:4px; background:#2a1608; color:#f0e0c0; font-size:14px; cursor:pointer; }
        .sp-settings-resolution-value{ min-width:100px; text-align:center; padding:6px 8px; border:2px solid #4a2808; background:#1a0c04; border-radius:4px; font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-settings-card{ display:flex; flex-direction:column; gap:8px; padding:10px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; }
        .sp-settings-card-row{ display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .sp-settings-toggle-row{ padding:8px 10px; border:2px solid #4a2808; border-radius:4px; background:#1a0c04; }
        .sp-settings-label{ font-family:'VT323',monospace; font-size:17px; color:#f0e0c0; }
        .sp-settings-value{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-settings-toggle-btn{ position:relative; width:52px; height:28px; border:2px solid #754018; border-radius:3px; background:#1a0c04; cursor:pointer; padding:0; box-shadow:inset 0 0 0 1px rgba(232,160,48,0.08),0 2px 0 #100702; transition:background 0.15s,box-shadow 0.15s,border-color 0.15s; flex-shrink:0; overflow:hidden; }
        .sp-settings-toggle-btn:hover{ border-color:#c87828; box-shadow:inset 0 0 0 1px rgba(232,160,48,0.2),0 2px 0 #100702; }
        .sp-settings-toggle-btn-on{ background:#6a3212; border-color:#e8a030; box-shadow:inset 0 0 0 1px rgba(255,220,150,0.16),0 2px 0 #100702; }
        .sp-settings-toggle-track{ position:absolute; inset:4px; border-radius:1px; background:#0f0803; pointer-events:none; }
        .sp-settings-toggle-btn-on .sp-settings-toggle-track{ background:#a95418; }
        .sp-settings-toggle-knob{ position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:1px; background:#8e5a32; border:2px solid #5e3215; box-shadow:2px 2px 0 rgba(0,0,0,0.32); transition:transform 0.15s ease,background 0.15s ease,border-color 0.15s ease; z-index:2; }
        .sp-settings-toggle-btn-on .sp-settings-toggle-knob{ background:#f4d184; border-color:#8a4b12; }
        .sp-settings-toggle-btn-on .sp-settings-toggle-knob{ transform:translateX(24px); }
        .sp-settings-eq{ display:flex; align-items:flex-end; gap:4px; justify-content:center; padding-top:4px; }
        .sp-settings-eq-bar{ width:5px; border-radius:3px 3px 0 0; background:linear-gradient(180deg,#f0d080,#a25b18); }
        .sp-settings-binding-list{ display:flex; flex-direction:column; gap:8px; }
        .sp-settings-binding-row{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; }
        .sp-settings-binding-pill{ padding:4px 10px; border:2px solid #6a3810; border-radius:4px; background:#2a1608; font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-volume-slider{ width:100%; accent-color:#e8a030; cursor:pointer; }
        .sp-settings-actions{ display:flex; justify-content:center; gap:10px; margin-top:4px; }
        .sp-settings-btn{ padding:8px 16px; background:#3d2010; border:2px solid #e8a030; border-radius:4px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:8px; cursor:pointer; }
        .sp-settings-btn:hover{ background:#4e2c18; }
        .sp-settings-more-page{ min-height:220px; }
        .sp-settings-more-actions{ display:flex; flex-direction:column; gap:10px; margin-top:4px; }
        .sp-settings-action-btn{ display:flex; align-items:center; gap:12px; width:100%; padding:13px 14px; text-align:left; background:#1a0c04; border:2px solid #6a3810; border-radius:4px; color:#f0e0c0; cursor:pointer; box-shadow:0 2px 0 #100702; transition:background 0.15s,border-color 0.15s,transform 0.1s; }
        .sp-settings-action-btn:hover{ background:#3d2010; border-color:#e8a030; }
        .sp-settings-action-btn:active{ transform:translateY(2px); box-shadow:none; }
        .sp-settings-action-danger{ border-color:#754018; }
        .sp-settings-action-icon{ display:flex; align-items:center; justify-content:center; width:34px; height:34px; flex-shrink:0; border:2px solid #a25b18; background:#2a1608; color:#f0d080; font-family:'Press Start 2P',monospace; font-size:12px; }
        .sp-settings-action-copy{ display:flex; flex-direction:column; gap:4px; }
        .sp-settings-action-copy strong{ font-family:'VT323',monospace; font-size:21px; font-weight:400; line-height:1; }
        .sp-settings-action-copy small{ font-family:'VT323',monospace; font-size:15px; line-height:1; color:#a07858; }
        .sp-store-panel{ padding:24px 28px; display:flex; flex-direction:column; gap:12px; min-width:380px; max-width:440px; max-height:85vh; overflow-y:auto; }
        .sp-store-balance{ font-family:'VT323',monospace; font-size:19px; color:#f0d080; text-align:center; }
        .sp-store-grid{ display:flex; flex-direction:column; gap:8px; }
        .sp-store-item{ display:flex; align-items:center; gap:12px; padding:10px 12px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; transition:border-color 0.15s; }
        .sp-store-item:hover{ border-color:#c87828; }
        .sp-store-owned{ border-color:#508030!important; opacity:0.7; }
        .sp-store-icon{ font-size:26px; flex-shrink:0; }
        .sp-store-info{ flex:1; }
        .sp-store-name{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0e0c0; margin-bottom:4px; }
        .sp-store-desc{ font-family:'VT323',monospace; font-size:15px; color:#a07858; }
        .sp-store-buy{ font-family:'Press Start 2P',monospace; font-size:8px; padding:7px 10px; background:#2a1608; border:2px solid #c87828; border-radius:3px; color:#f0d080; cursor:pointer; white-space:nowrap; flex-shrink:0; }
        .sp-store-buy:hover:not(:disabled){ background:#4a2810; border-color:#e8a030; }
        .sp-store-buy:disabled{ opacity:0.45; cursor:default; border-color:#4a2808; }
        .sp-sleep-overlay{ position:absolute; inset:0; background:rgba(0,0,0,0.62); display:flex; align-items:center; justify-content:center; z-index:80; }
        .sp-sleep-panel{ padding:28px 32px 24px; display:flex; flex-direction:column; gap:10px; min-width:240px; align-items:center; }
        .sp-sleep-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0e0c0; letter-spacing:0.06em; margin-bottom:2px; }
        .sp-sleep-subtitle{ font-family:'VT323',monospace; font-size:18px; color:#c8a070; margin-bottom:8px; }
        .sp-sleep-btn{ width:100%; padding:10px 0; background:#1a0c04; border:2px solid #c87828; border-radius:4px; font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; cursor:pointer; transition:background 0.15s,border-color 0.15s; }
        .sp-sleep-btn:hover{ background:#3a1c08; border-color:#e8a030; color:#ffe8b0; }
        .sp-sleep-close{ margin-top:4px; padding:8px 18px; background:transparent; border:2px solid #6a3810; border-radius:4px; font-family:'Press Start 2P',monospace; font-size:8px; color:#a07050; cursor:pointer; }
        .sp-sleep-close:hover{ border-color:#c87828; color:#f0e0c0; }
        .sp-float-layer{ position:absolute; inset:0; z-index:40; pointer-events:none; overflow:hidden; }
        .sp-bite-progress{ position:absolute; top:76px; left:50%; transform:translateX(-50%); z-index:45; display:flex; align-items:center; gap:10px; min-width:230px; padding:8px 12px; color:#f0e0c0; font:16px 'VT323',monospace; }
        .sp-bite-progress-track{ position:absolute; left:0; right:0; bottom:0; height:3px; background:#1a0c04; }
        .sp-bite-progress-fill{ width:100%; height:100%; background:#72a44d; transform:scaleX(0); transform-origin:left; }
        .sp-save-notice{ position:fixed; bottom:14px; left:50%; transform:translateX(-50%); z-index:100; max-width:calc(100vw - 24px); padding:8px 12px; border:2px solid #6a3810; border-radius:4px; background:#1a0c04; color:#f0d080; font:16px 'VT323',monospace; text-align:center; }
        .sp-loose-ph,.sp-slot{ color:inherit; font:inherit; text-align:inherit; }
        .sp-loose-ph{ appearance:none; }
        .sp-slot{ padding:0; }
        .sp-loose-ph:focus-visible,.sp-slot:focus-visible,.sp-sticker-btn:focus-visible{ outline:3px solid #f0d080; outline-offset:2px; }
        .sp-touch-controls{ display:none; }
        @media (max-width:760px){
          .sp-touch-controls{ position:fixed; inset:auto 16px 16px; z-index:45; display:flex; align-items:flex-end; justify-content:space-between; pointer-events:none; }
          .sp-touch-joystick{ display:flex; align-items:center; justify-content:center; width:96px; height:96px; border:2px solid rgba(232,160,48,0.65); border-radius:50%; background:rgba(26,12,4,0.58); touch-action:none; pointer-events:auto; }
          .sp-touch-joystick-knob{ width:42px; height:42px; border:2px solid #e8a030; border-radius:50%; background:rgba(106,56,16,0.88); transition:transform 0.04s linear; }
          .sp-touch-cast{ width:72px; height:72px; border:3px solid #e8a030; border-radius:50%; background:rgba(42,22,8,0.92); color:#f0e0c0; font:9px 'Press Start 2P',monospace; touch-action:none; pointer-events:auto; }
          .sp-hint{ bottom:116px; max-width:calc(100vw - 20px); font-size:14px; white-space:normal; text-align:center; }
          .sp-settings-panel{ width:calc(100vw - 20px); min-width:0; max-height:90dvh; padding:14px 12px; }
          .sp-settings-tabs{ grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; }
          .sp-settings-tab{ padding:7px 4px; font-size:7px; }
          .sp-settings-tab-icon{ display:none; }
          .sp-store-panel{ width:calc(100vw - 24px); min-width:0; padding:18px 14px; }
          .sp-store-item{ gap:8px; padding:8px; }
          .sp-store-name{ font-size:7px; }
          .sp-store-desc{ font-size:14px; }
          .sp-journal{ left:calc(-1 * (100vw - 12px)); width:calc(100vw - 12px); }
          .sp-journal-open{ left:0; }
          .sp-settings-toggle-journal-open{ left:calc(100vw - 56px); }
          .sp-vf{ width:min(248px,60vw); height:auto; aspect-ratio:1; }
          .sp-vf-camera-body{ max-width:calc(100vw - 20px); }
          .sp-sleep-panel{ min-width:0; width:calc(100vw - 28px); padding:22px 18px; }
        }
        @media (max-width:560px){
          .sp-hud-right-cluster{ top:72px; inset-inline:12px; display:grid; grid-template-columns:minmax(52px,.8fr) minmax(46px,1fr) minmax(60px,1.15fr) minmax(77px,1.3fr); align-items:stretch; gap:5px; }
          .sp-hud-right-cluster > *{ box-sizing:border-box; min-width:0; width:100%; }
          .sp-hud-right-cluster .sp-hud-box{ padding-inline:5px; line-height:1; }
          .sp-hud-right-cluster > .sp-coin-hud{ width:max-content; justify-self:center; }
          .sp-coin-hud{ min-height:44px; justify-content:center; }
          .sp-compass{ top:132px; }
          .sp-bite-progress{ top:222px; }
          .sp-jbtn-open,.sp-settings-toggle-journal-open{ visibility:hidden; }
        }
        @media (prefers-reduced-motion:reduce){
          *,*::before,*::after{ animation-duration:0.01ms !important; animation-iteration-count:1 !important; scroll-behavior:auto !important; transition-duration:0.01ms !important; }
        }
      `}</style>
    </div>
  );
}
