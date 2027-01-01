import type { AdvantageId, Creature, Rarity, SavedGame } from "../save";
import type { GameId } from "./pool";

export const STAKES: Record<Rarity, number> = { common: 5, rare: 20, legendary: 75 };
export const BAIT = { price: 5, pack: 3, waitMultiplier: 0.55, rareMultiplier: 1.65, legendaryMultiplier: 1.9 };
export const SLOW_AI_RATE = .72;
export const ADVANTAGES: Record<AdvantageId, { name: string; price: number; icon: string; description: string; games: readonly GameId[] }> = {
  extra_life: { name: "Arena Life", price: 25, icon: "♥", description: "Survive one extra ring-out or hit in a legendary arena.", games: ["fighter", "stars"] },
  slow_ai: { name: "Slow Current", price: 8, icon: "≈", description: "Slow the fish by 28% in one eligible timing, reflex, or arena duel.", games: ["reel", "timing", "whack", "simon", "tug", "fighter", "stars"] },
  peek: { name: "Fish Peek", price: 10, icon: "◈", description: "See the fish’s next move in one turn-based duel.", games: ["grid", "rps", "memory", "cards"] },
};
export function buySupplies(game: SavedGame, supply: "bait" | AdvantageId): SavedGame | null {
  const price = supply === "bait" ? BAIT.price : ADVANTAGES[supply].price;
  if (game.fishCoins < price) return null;
  const duels = supply === "bait" ? { ...game.duels, bait: game.duels.bait + BAIT.pack }
    : { ...game.duels, advantages: { ...game.duels.advantages, [supply]: game.duels.advantages[supply] + 1 } };
  return { ...game, fishCoins: game.fishCoins - price, duels };
}
export function spendAdvantage(game: SavedGame, id: AdvantageId, gameId: GameId): SavedGame | null {
  if (game.duels.advantages[id] < 1 || !ADVANTAGES[id].games.includes(gameId)) return null;
  return { ...game, duels: { ...game.duels, advantages: { ...game.duels.advantages, [id]: game.duels.advantages[id] - 1 } } };
}
export type Outcome = "win" | "loss" | "draw";
export type Duel = { creature: Creature; gameId: GameId; baited: boolean; riskItem?: string; reclaim: string[] };

export function duelRecordFor(records: SavedGame["duels"]["records"], id: string) {
  return Object.hasOwn(records, id) ? records[id] : { wins: 0, losses: 0, draws: 0 };
}

export function settleDuel(game: SavedGame, duel: Duel, outcome: Outcome): SavedGame {
  const { id, rarity } = duel.creature;
  const record = { ...duelRecordFor(game.duels.records, id) };
  record[outcome === "win" ? "wins" : outcome === "loss" ? "losses" : "draws"]++;
  const stolenItems = { ...game.duels.stolenItems };
  const owned = new Set(game.ownedItems);
  if (outcome === "win") {
    for (const [item, species] of Object.entries(stolenItems)) {
      if (species === id) {
        delete stolenItems[item];
        owned.add(item);
      }
    }
  } else if (outcome === "loss" && rarity !== "common" && duel.riskItem && owned.delete(duel.riskItem)) {
    stolenItems[duel.riskItem] = id;
  }
  return {
    ...game,
    fishCoins: outcome === "loss" ? Math.max(-Number.MAX_SAFE_INTEGER, game.fishCoins - STAKES[rarity]) : game.fishCoins,
    ownedItems: [...owned],
    duels: {
      ...game.duels,
      bait: Math.max(0, game.duels.bait - (duel.baited && outcome === "loss" ? 1 : 0)),
      stolenItems,
      records: { ...game.duels.records, [id]: record },
    },
  };
}

export type Mark = "X" | "O";
export type Board = (Mark | null)[];
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export function boardResult(board: Board): { mark: Mark | "draw" | null; line: number[] } {
  const line = LINES.find(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
  return line ? { mark: board[line[0]], line } : { mark: board.every(Boolean) ? "draw" as const : null, line: [] };
}

export function markCell(board: Board, cell: number, mark: Mark): Board {
  return board.map((value, i) => i === cell ? mark : value);
}

function moveScore(board: Board, mark: Mark, depth: number): number {
  const result = boardResult(board).mark;
  if (result) return result === "O" ? 10 - depth : result === "X" ? depth - 10 : 0;
  const scores = board.flatMap((cell, i) => cell ? [] :
    [moveScore(markCell(board, i, mark), mark === "O" ? "X" : "O", depth + 1)]);
  return mark === "O" ? Math.max(...scores) : Math.min(...scores);
}

export function fishMove(board: Board, rarity: Rarity, random = Math.random): number {
  const open = board.flatMap((cell, i) => cell ? [] : [i]);
  if (!open.length || boardResult(board).mark) return -1;
  const pick = (moves: number[]) => moves[Math.floor(random() * moves.length)];
  const skill = random();
  if (rarity === "legendary" && skill < 0.82) {
    const scores = open.map(i => moveScore(markCell(board, i, "O"), "X", 0));
    return pick(open.filter((_, i) => scores[i] === Math.max(...scores)));
  }
  if ((rarity === "rare" && skill < 0.64) || (rarity === "common" && skill < 0.22)) {
    const win = open.find(i => boardResult(markCell(board, i, "O")).mark === "O");
    if (win !== undefined) return win;
    if (rarity === "rare") {
      const block = open.find(i => boardResult(markCell(board, i, "X")).mark === "X");
      if (block !== undefined) return block;
      if (open.includes(4)) return 4;
    }
  }
  return pick(open);
}
