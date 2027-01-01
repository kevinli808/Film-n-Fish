import type { Creature, Rarity } from "../save";
import { fishPersonality } from "../species";

export const GAME_POOLS = {
  common: ["reel", "grid", "rps", "memory", "timing"],
  rare: ["grid", "simon", "whack", "tug", "cards"],
  legendary: ["fighter", "stars"],
} as const satisfies Record<Rarity, readonly string[]>;

export type GameId = typeof GAME_POOLS[Rarity][number];

export function chooseGame(
  species: Pick<Creature, "id" | "rarity">,
  lastGames: Readonly<Record<string, string>>,
  random = Math.random,
): GameId {
  const pool: readonly GameId[] = GAME_POOLS[species.rarity];
  const options = pool.filter(id => id !== lastGames[species.id]);
  const preferred = fishPersonality(species.id)?.preferredGames;
  const weighted = preferred ? [...options, ...options.filter(id => preferred.includes(id))] : options;
  return weighted[Math.floor(random() * weighted.length)];
}
