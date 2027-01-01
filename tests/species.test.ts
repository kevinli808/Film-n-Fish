import { describe, expect, it } from "vitest";
import { bitePool, CREATURES, fishPersonality, fishValue, pickCreature, rollCreatureSize } from "../src/app/species";
import { projectFish } from "../src/app/fishModels";
import { chooseGame, GAME_POOLS } from "../src/app/duels/pool";
import { BAIT, duelRecordFor, settleDuel } from "../src/app/duels/rules";
import { ALBUM_SLOT_COUNT, DEFAULT_SETTINGS, EMPTY_DUELS, loadSavedGame, SAVE_KEY, type SavedGame, type SaveStorage, writeSavedGame } from "../src/app/save";

describe("expanded species roster", () => {
  it("retains original IDs, 6/4/2 rarity balance, and complete art for every entry", () => {
    const ids = CREATURES.map(c => c.id);
    expect(new Set(ids).size).toBe(12);
    expect(ids).toEqual(expect.arrayContaining(["soggy_frog", "sunset_guppy", "derpy_axolotl", "mossy_turtle", "cosmic_koi", "glitchy_duck"]));
    for (const [rarity, count, value, weight] of [["common",6,5,.58],["rare",4,20,.32],["legendary",2,75,.10]] as const) {
      const group = CREATURES.filter(c => c.rarity === rarity);
      expect(group).toHaveLength(count);
      expect(group.reduce((sum,c)=>sum+c.weight,0)).toBeCloseTo(weight);
      for (const fish of group) {
        expect(fishValue(fish)).toBe(value);
        expect(rollCreatureSize(fish, () => 0)).toBeLessThan(rollCreatureSize(fish, () => 1));
        const faces = projectFish(fish.id, 1.2);
        expect(faces.length).toBeGreaterThan(35);
        expect(faces.every(face => face.points.flat().every(Number.isFinite))).toBe(true);
      }
    }
  });

  it("keeps all six commons in Shallows and applies bait to every rare and legendary", () => {
    expect(bitePool(false,false,false,true)).toHaveLength(6);
    const plain = bitePool(false,false,false,false);
    const baited = bitePool(false,false,true,false);
    plain.forEach((fish,i) => {
      const factor = fish.rarity === "rare" ? BAIT.rareMultiplier : fish.rarity === "legendary" ? BAIT.legendaryMultiplier : 1;
      expect(baited[i].weight).toBeCloseTo(fish.weight * factor);
    });
    expect(pickCreature(false,false,false,false,()=>.27).id).toBe("pebble_dace");
    expect(pickCreature(false,false,false,false,()=>.78).id).toBe("crystal_trout");
  });

  it("weights new favorites without excluding other games or repeating the last game", () => {
    for (const fish of CREATURES.filter(c => fishPersonality(c.id))) {
      const profile = fishPersonality(fish.id)!;
      const pool = GAME_POOLS[fish.rarity] as readonly string[];
      expect(profile.preferredGames.every(id => pool.includes(id))).toBe(true);
      const weighted = pool.length + profile.preferredGames.length;
      const rolls = Array.from({length: weighted}, (_,i)=>chooseGame(fish, {}, ()=> (i+.5)/weighted));
      expect(new Set(rolls)).toEqual(new Set(pool));
      for (const id of profile.preferredGames) {
        expect(rolls.filter(game=>game===id)).toHaveLength(2);
        expect(Array.from({length:100},(_,i)=>chooseGame(fish,{[fish.id]:id},()=>i/100))).not.toContain(id);
      }
    }
  });

  it("loads an old album slot and sparse records, then persists new catches and records", () => {
    const [oldFish] = CREATURES;
    const newFish = CREATURES.find(c => c.id === "crystal_trout")!;
    const oldPhoto = { id: 1, creature: oldFish, sizeCm: 8, photoUrl: "data:image/png;base64,AA==", slot: 5, stickers: [] };
    const original: SavedGame = { photos: [oldPhoto], fishCoins: 100, ownedItems: ["cozy_blanket"], settings: DEFAULT_SETTINGS, duels: EMPTY_DUELS };
    const store = new Map([[SAVE_KEY, JSON.stringify({version:4,data:original})]]);
    const storage: SaveStorage = {getItem:key=>store.get(key)??null,setItem:(key,value)=>{store.set(key,value);}};
    const loaded = loadSavedGame(storage).game!;
    expect(loaded.photos).toEqual([oldPhoto]);
    expect(duelRecordFor(loaded.duels.records, newFish.id)).toEqual({wins:0,losses:0,draws:0});
    const settled = settleDuel(loaded,{ creature:newFish, gameId:"simon", baited:false, riskItem:"cozy_blanket", reclaim:[] },"loss");
    expect(settled.fishCoins).toBe(80);
    expect(settled.duels.stolenItems.cozy_blanket).toBe(newFish.id);
    const next = {...settled, photos:[...loaded.photos,{...oldPhoto, id:2, creature:newFish, sizeCm:24, slot:ALBUM_SLOT_COUNT-1}]};
    expect(writeSavedGame(storage,next).ok).toBe(true);
    expect(loadSavedGame(storage).game).toMatchObject({photos:next.photos,duels:{records:{[newFish.id]:{wins:0,losses:1,draws:0}}}});
  });
});
