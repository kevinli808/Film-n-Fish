import { describe, expect, it } from "vitest";
import { canClimbAt, completeFavor, EMPTY_TRAIL, expeditionHeight, extraLakeAt, featherCapacity, findWalkPath, GROTTO_SHELF, readTrail, ROUTES, shellCount, SUMMIT_LAKE, trailStickers, uphillGrade, WIND_SHELF } from "../src/app/exploration";
import { DEFAULT_SETTINGS, EMPTY_DUELS, loadSavedGame, writeSavedGame } from "../src/app/save";

describe("Alpine trail",()=>{
  it("preserves the home height, grades the summit trail, and keeps the wind shelf non-climbable",()=>{
    const height=(x:number,z:number)=>expeditionHeight(x,z,1.6);
    expect(expeditionHeight(2,-4,.43)).toBe(.43);
    expect(extraLakeAt(SUMMIT_LAKE.x,SUMMIT_LAKE.z)).toBe(SUMMIT_LAKE);
    expect(height(65,-50)).toBeGreaterThan(20);
    expect(height(GROTTO_SHELF[0],GROTTO_SHELF[1])).toBeGreaterThan(8);
    expect(height(WIND_SHELF[0],WIND_SHELF[1])).toBeGreaterThan(12);
    expect(canClimbAt(GROTTO_SHELF[0],GROTTO_SHELF[1])).toBe(true);
    expect(canClimbAt(WIND_SHELF[0],WIND_SHELF[1])).toBe(false);
    const route=ROUTES[2];
    for(let i=1;i<route.length;i++){
      const a=route[i-1],b=route[i];
      const slope=(height(b[0],b[1])-height(a[0],a[1]))/Math.hypot(b[0]-a[0],b[1]-a[1]);
      expect(Math.abs(slope)).toBeLessThan(.65);
    }
    expect(uphillGrade([21.5,-5.9],[21.5,-6.2],height)).toBeGreaterThan(.93);
  });

  it("routes clicks around an obstacle and leaves an inaccessible destination alone",()=>{
    const route=findWalkPath([0,0],[8,0],(_,b)=>Math.hypot(b[0]-4,b[1])>1.25);
    expect(route.length).toBeGreaterThan(1);
    expect(route.at(-1)).toEqual([8,0]);
    expect(findWalkPath([0,0],[2,0],(_,b)=>b[0]<1)).toEqual([]);
  });

  it("awards optional favors a single time and filters impossible saves",()=>{
    expect(featherCapacity(EMPTY_TRAIL)).toBe(3);
    expect(completeFavor(EMPTY_TRAIL,"pip")).toBe(EMPTY_TRAIL);
    const progress=readTrail({collected:["trail-quill","trail-quill","creek-shell","shingle-shell","lost-hat","invalid"],completed:[]});
    expect(featherCapacity(progress)).toBe(4);
    expect(shellCount(progress)).toBe(2);
    const traded=completeFavor(progress,"pip");
    expect(shellCount(traded)).toBe(0);
    expect(completeFavor(traded,"pip")).toBe(traded);
    expect(trailStickers(completeFavor(traded,"mara"))).toEqual(["🏕️"]);
    expect(readTrail({completed:["mara","pip"]})).toEqual(EMPTY_TRAIL);
  });

  it("round-trips trail progress with the existing v4 game data",()=>{
    const store=new Map<string,string>();
    const storage={getItem:(key:string)=>store.get(key)??null,setItem:(key:string,value:string)=>{store.set(key,value);}};
    const existing={photos:[],fishCoins:23,ownedItems:[],settings:DEFAULT_SETTINGS,duels:EMPTY_DUELS};
    writeSavedGame(storage,existing);
    expect(loadSavedGame(storage).game).toEqual(existing);
    const progress={collected:["trail-quill","wind-print"],completed:[]};
    writeSavedGame(storage,{...existing,trail:progress});
    expect(loadSavedGame(storage).game).toEqual({...existing,trail:progress});
  });
});
