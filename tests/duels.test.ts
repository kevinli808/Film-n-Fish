import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, EMPTY_DUELS, type Creature, type Rarity, type SavedGame } from "../src/app/save";
import { boardResult, buySupplies, fishMove, settleDuel, spendAdvantage, type Board, type Duel } from "../src/app/duels/rules";
import { GAME_POOLS, chooseGame } from "../src/app/duels/pool";
import { advanceReelMarker } from "../src/app/duels/Games";

const game: SavedGame = { fishCoins: 2, ownedItems: ["cozy_blanket"], photos: [], settings: DEFAULT_SETTINGS, duels: { ...EMPTY_DUELS, bait: 3 } };
const creature = (rarity: Rarity): Creature => ({ rarity, id: `${rarity}_fish`, name: "Test Fish", flavor: "", weight: 1 });
const duel = (rarity: Rarity, baited = true): Duel => ({ creature: creature(rarity), gameId: "grid", baited, riskItem: "cozy_blanket", reclaim: [] });

describe("reel marker movement", () => {
  it("moves forward while held and drifts back after release", () => {
    const held = advanceReelMarker(0.5, 1, true);
    expect(held).toBeGreaterThan(0.5);
    expect(advanceReelMarker(held, 1, false)).toBeLessThan(held);
    expect(advanceReelMarker(0.95, 1, true)).toBe(1);
    expect(advanceReelMarker(0.05, 1, false)).toBe(0);
  });
});

describe("game rotation", () => {
  it.each(["common", "rare", "legendary"] as const)("rules out the last %s game but leaves all other pool entries available", rarity => {
    const fish = creature(rarity);
    const pool = GAME_POOLS[rarity];
    for (const last of pool) {
      const available = pool.filter(game => game !== last);
      expect(available.map((_, i) => chooseGame(fish, { [fish.id]: last }, () => (i + .5) / available.length))).toEqual(available);
    }
  });
  it("tracks rotation by species, not by rarity", () => {
    expect(chooseGame({ rarity: "common", id: "guppy" }, { frog: "reel" }, () => 0)).toBe("reel");
    expect(chooseGame({ rarity: "common", id: "frog" }, { frog: "reel" }, () => 0)).toBe("grid");
  });
});

describe("duel settlement", () => {
  it.each([["common", -3], ["rare", -18], ["legendary", -73]] as const)("charges a %s loss even into debt", (rarity, balance) => {
    const next = settleDuel(game, duel(rarity), "loss");
    expect(next.fishCoins).toBe(balance);
    expect(next.duels.bait).toBe(2);
    expect(next.duels.records[`${rarity}_fish`]).toEqual({ wins: 0, losses: 1, draws: 0 });
    expect(next.ownedItems).toEqual(rarity === "common" ? ["cozy_blanket"] : []);
  });
  it("leaves bait alone for unbaited losses, wins, and draws, and returns gear only to the winning species", () => {
    const lost = settleDuel(game, duel("rare", false), "loss");
    expect(lost.duels.bait).toBe(3);
    expect(lost.duels.stolenItems).toEqual({ cozy_blanket: "rare_fish" });
    const drew = settleDuel(lost, duel("rare"), "draw");
    expect(drew.fishCoins).toBe(-18);
    expect(drew.duels.bait).toBe(3);
    const otherWin = settleDuel(drew, duel("legendary"), "win");
    expect(otherWin.ownedItems).toEqual([]);
    const reclaim = settleDuel(otherWin, duel("rare"), "win");
    expect(reclaim.duels.stolenItems).toEqual({});
    expect(reclaim.ownedItems).toEqual(["cozy_blanket"]);
    expect(reclaim.duels.records.rare_fish).toEqual({ wins: 1, losses: 1, draws: 1 });
    expect(reclaim.fishCoins).toBe(-18); // The existing catch flow awards coins.
  });
  it("loses exactly one bait and one owned item on a baited rare loss; no more if supplies run out", () => {
    const stock = { ...game, duels: { ...game.duels, bait: 1 } };
    const lost = settleDuel(stock, duel("rare"), "loss");
    const lostAgain = settleDuel(lost, duel("rare"), "loss");
    expect(lostAgain.fishCoins).toBe(-38);
    expect(lostAgain.duels.bait).toBe(0);
    expect(lostAgain.duels.stolenItems).toEqual({ cozy_blanket: "rare_fish" });
    expect(settleDuel(lostAgain, duel("rare", false), "win").ownedItems).toEqual(["cozy_blanket"]);
  });
});

describe("shop supplies", () => {
  it("restocks bait and rejects purchases the player cannot afford", () => {
    expect(buySupplies(game, "bait")).toBeNull();
    const first = buySupplies({ ...game, fishCoins: 10 }, "bait")!;
    expect(buySupplies(first, "bait")).toMatchObject({ fishCoins: 0, duels: { bait: 9 } });
  });
  it.each([["extra_life", 25, "fighter", "grid"], ["slow_ai", 8, "reel", "rps"], ["peek", 10, "grid", "fighter"]] as const)(
    "charges %s once at activation and preserves unspent stock on losses", (id, price, eligible, ineligible) => {
      const bought = buySupplies({ ...game, fishCoins: price }, id)!;
      expect(bought.fishCoins).toBe(0);
      expect(bought.duels.advantages[id]).toBe(1);
      expect(spendAdvantage(bought, id, ineligible)).toBeNull();
      const started = spendAdvantage(bought, id, eligible)!;
      expect(started.duels.advantages[id]).toBe(0);
      expect(spendAdvantage(started, id, eligible)).toBeNull();
      expect(settleDuel(bought, duel("rare"), "loss").duels.advantages[id]).toBe(1);
    },
  );
});

describe("tic-tac-toe", () => {
  it("detects wins, draws, and unfinished boards", () => {
    expect(boardResult(["X", "X", "X", null, null, null, null, "O", "O"])).toEqual({ mark: "X", line: [0, 1, 2] });
    expect(boardResult(["X", "O", "X", "X", "O", "O", "O", "X", "X"]).mark).toBe("draw");
    expect(boardResult(Array(9).fill(null)).mark).toBeNull();
  });
  it("uses rarity to change whether the fish blocks, and sees a fork at legendary", () => {
    const threat: Board = ["X", "X", null, null, "O", null, null, null, null];
    expect(fishMove(threat, "rare", () => 0.3)).toBe(2);
    expect(fishMove(threat, "common", () => 0.3)).not.toBe(2);
    const fork: Board = ["X", null, null, null, "O", null, null, null, "X"];
    expect([1, 3, 5, 7]).toContain(fishMove(fork, "legendary", () => 0));
  });
});
