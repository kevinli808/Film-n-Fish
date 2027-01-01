import type { FishId } from "./fishModels";
import type { GameId } from "./duels/pool";
import { BAIT, STAKES } from "./duels/rules";
import type { Creature, Rarity } from "./save";

export type FishLine = "start" | "fishWins" | "fishLoses" | "steals" | "returns" | "draw";
type SpeciesEntry = Omit<Creature, "id"> & {
  sizeCm: readonly [number, number];
  personality?: {
    preferredGames: readonly GameId[];
    pace: number;
    style: string;
    voice: Record<FishLine, string>;
  };
};

const roster = {
  soggy_frog: { name: "Soggy Frog", rarity: "common", flavor: "Found tangled in pondweed. Seems unbothered.", weight: .12, sizeCm: [5,16] },
  sunset_guppy: { name: "Sunset Guppy", rarity: "common", flavor: "Scales shimmer like a tiny setting sun.", weight: .11, sizeCm: [4,13] },
  pebble_dace: {
    name: "Pebble Dace", rarity: "common", flavor: "Mistook it for a skipping stone. So did a heron.", weight: .09, sizeCm: [7,19],
    personality: { preferredGames: ["reel","timing"], pace: .88, style: "Steady drift",
      voice: {
        start: "Hold still. I’m trying to look like a rock.",
        fishWins: "Not bad for something you nearly skipped across the pond.",
        fishLoses: "A rock would’ve won. I blinked.",
        steals: "I’ll put it with my good pebbles. That’s a compliment.",
        returns: "Here. It wasn’t heavy enough to be a paperweight.",
        draw: "Let’s both stay very still and call it a result.",
      },
    },
  },
  button_perch: {
    name: "Button Perch", rarity: "common", flavor: "Three stripes, no pockets. This bothers it immensely.", weight: .09, sizeCm: [9,24],
    personality: { preferredGames: ["grid","memory"], pace: .91, style: "Deliberate turns",
      voice: {
        start: "One move at a time, please. I’m counting.",
        fishWins: "One for me, none for you. Shall I count it again?",
        fishLoses: "Oh. I counted the wrong squares.",
        steals: "I’ll sew it on when I find a pocket.",
        returns: "All yours. I’ve double-checked.",
        draw: "Same on both sides. Very tidy.",
      },
    },
  },
  reed_minnow: {
    name: "Reed Minnow", rarity: "common", flavor: "All tail. Frequently mistaken for a reed with somewhere to be.", weight: .085, sizeCm: [4,11],
    personality: { preferredGames: ["timing","reel"], pace: 1.12, style: "Quick flicks",
      voice: {
        start: "I have half a second. Is that enough?",
        fishWins: "Done! I can make it to the next reed before lunch.",
        fishLoses: "I may have started before I finished thinking.",
        steals: "Borrowing this for the trip upriver!",
        returns: "Here! Sorry about the journey.",
        draw: "A tie. Great. Can I go now?",
      },
    },
  },
  ember_koi: {
    name: "Ember Koi", rarity: "common", flavor: "Looks warm. To the touch, decisively pond temperature.", weight: .085, sizeCm: [11,27],
    personality: { preferredGames: ["reel","rps"], pace: 1.08, style: "Restless current",
      voice: {
        start: "Careful with that line. It looks flammable.",
        fishWins: "That’s the kind of spark I like to see.",
        fishLoses: "A little smoke. We’re fine.",
        steals: "I’m keeping it by the coals. Not in them. Probably.",
        returns: "Here. The singe marks were already there.",
        draw: "A warm-up, then. No one got burned.",
      },
    },
  },
  derpy_axolotl: { name: "Derpy Axolotl", rarity: "rare", flavor: "Perpetually surprised. Perpetually adorable.", weight: .09, sizeCm: [14,32] },
  mossy_turtle: { name: "Mossy Turtle", rarity: "rare", flavor: "An entire ecosystem on its back. Respectable.", weight: .08, sizeCm: [18,46] },
  crystal_trout: {
    name: "Crystal Trout", rarity: "rare", flavor: "A shard of creek ice that forgot to melt.", weight: .075, sizeCm: [19,45],
    personality: { preferredGames: ["simon","whack"], pace: 1.13, style: "Sharp, brisk cues",
      voice: {
        start: "Watch the ripples, not the shine. Everyone watches the shine.",
        fishWins: "A clean little victory. No polishing needed.",
        fishLoses: "Well read. I thought the glare would hide that one.",
        steals: "I’ll keep this somewhere it catches the light.",
        returns: "There you go. I wiped off the fingerprints. Fin prints.",
        draw: "Two reflections. Neither one moved first.",
      },
    },
  },
  moonlit_catfish: {
    name: "Moonlit Catfish", rarity: "rare", flavor: "Keeps late hours and wears the night on its whiskers.", weight: .075, sizeCm: [23,55],
    personality: { preferredGames: ["tug","cards"], pace: .92, style: "Patient pressure",
      voice: {
        start: "I heard that cast two bends ago. Take your time.",
        fishWins: "No need to shout. The moon saw it.",
        fishLoses: "Well played. I’ll be thinking about it until dawn.",
        steals: "Consider it tucked away for the night.",
        returns: "Back where it belongs. Mind the whiskers.",
        draw: "Even, then. Let’s leave the pond quiet.",
      },
    },
  },
  cosmic_koi: { name: "Cosmic Koi", rarity: "legendary", flavor: "Swims between the stars. Or maybe just the lily pads.", weight: .06, sizeCm: [28,68] },
  glitchy_duck: { name: "Glitchy Duck", rarity: "legendary", flavor: "ERROR: CUTE DETECTED. RENDERING ANYWAY.", weight: .04, sizeCm: [22,52] },
} satisfies Record<FishId, SpeciesEntry>;

const entries: Record<string, SpeciesEntry> = roster;
export const CREATURES: readonly Creature[] = Object.entries(roster).map(([id, { name, rarity, flavor, weight }]) => ({ id, name, rarity, flavor, weight }));

function speciesEntry(id: string) {
  return Object.hasOwn(roster, id) ? entries[id] : undefined;
}

export function fishPersonality(id: string) { return speciesEntry(id)?.personality; }
export function fishPace(id: string) { return fishPersonality(id)?.pace ?? 1; }
export function fishValue({rarity}: Pick<Creature, "rarity">) { return STAKES[rarity]; }

export function creatureSizeRange(id: string): readonly [number, number] {
  return speciesEntry(id)?.sizeCm ?? [5, 49];
}

export function rollCreatureSize(creature: Creature, random = Math.random) {
  const [min,max] = creatureSizeRange(creature.id);
  return Number((min + random() * (max - min)).toFixed(1));
}

export function bitePool(rareboost: boolean, legendBoost: boolean, baited: boolean, shallows: boolean) {
  const boosts: Record<Rarity, number> = {
    common: 1,
    rare: (rareboost ? 2 : 1) * (baited ? BAIT.rareMultiplier : 1),
    legendary: (legendBoost ? 3 : rareboost ? 1.5 : 1) * (baited ? BAIT.legendaryMultiplier : 1),
  };
  return CREATURES.filter(c => !shallows || c.rarity === "common").map(c => ({...c, weight: c.weight * boosts[c.rarity]}));
}

export function pickCreature(rareboost: boolean, legendBoost: boolean, baited: boolean, shallows: boolean, random = Math.random) {
  const pool = bitePool(rareboost, legendBoost, baited, shallows);
  let roll = random() * pool.reduce((sum, c) => sum + c.weight, 0);
  for (const c of pool) {
    roll -= c.weight;
    if (roll <= 0) return c;
  }
  return pool[pool.length - 1];
}

export function pickSummitCreature(random = Math.random) {
  const pool=CREATURES.filter(fish=>fish.rarity==="legendary");
  let roll=random()*pool.reduce((sum,fish)=>sum+fish.weight,0);
  for(const fish of pool){roll-=fish.weight;if(roll<=0)return fish;}
  return pool[0];
}
