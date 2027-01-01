import { fishPersonality, type FishLine as Line } from "../species";
type Voice = Record<Line, string>;

const voices: Record<string, Voice> = {
  soggy_frog: {
    start: "I warmed up with three hops. That’s basically a gym membership.",
    fishWins: "Ribbit! Put THAT on a lily pad!",
    fishLoses: "Aw, heck. I zigged when I should’ve ribbited.",
    steals: "Yoink! It’s going in my tadpole treasure pile.",
    returns: "Fine! I was only sitting on it to keep it warm.",
    draw: "We tied? Great, I was due for a log nap.",
  },
  sunset_guppy: {
    start: "Hold my seaweed. I need both fins to show off.",
    fishWins: "I’d take a bow, but this angle is already my best one.",
    fishLoses: "Oof. Please tag me only in the flattering photos.",
    steals: "Borrowed for a very exclusive underwater photoshoot.",
    returns: "You can have it back. It clashed with my scales anyway.",
    draw: "A tie? Call it a duet and tell everyone I got top billing.",
  },
  derpy_axolotl: {
    start: "I practiced in a puddle! The puddle said I was ready.",
    fishWins: "I won?! Quick, somebody tell the puddle!",
    fishLoses: "I’d ask for a rematch, but my gills are buffering.",
    steals: "Finders keepers! Finally, something to hold with these tiny hands.",
    returns: "Oh! Was that yours? I already introduced it to my family.",
    draw: "Nobody won? My backup plan was snacks, so this works.",
  },
  mossy_turtle: {
    start: "You’re late. I started this warm-up in 1987.",
    fishWins: "Slow and steady wins again. Yes, I brought a stamp for that.",
    fishLoses: "Well, well. I’ll be thinking about that move all winter.",
    steals: "I’m placing this in shell storage. Ask me again in spring.",
    returns: "Here you go. Mind the complimentary layer of moss.",
    draw: "Same score? Let’s not make a whole afternoon of it.",
  },
  cosmic_koi: {
    start: "The stars foretold your arrival. They left out the hat.",
    fishWins: "The prophecy was right! I owe Saturn five coins.",
    fishLoses: "I see. Mercury was in get-rekt-grade.",
    steals: "A small offering for the cosmos. By cosmos, I mean me.",
    returns: "The universe returns what it takes. Sometimes it needs a nudge.",
    draw: "Perfect equilibrium. Horrible television.",
  },
  glitchy_duck: {
    start: "QUACK.EXE loaded. Sportsmanship not found.",
    fishWins: "HIGH SCORE SAVED. Humility skipped to conserve memory.",
    fishLoses: "ERROR 404: EXCUSE NOT FOUND.",
    steals: "ACCESSORY DETECTED. Moving to /pond/mine.",
    returns: "Undo theft? Y/N. Fine. Y. Stop looking at me.",
    draw: "Two winners? Two losers? Rebooting pond logic.",
  },
};

export function fishLine(species: string, line: Line) {
  return (fishPersonality(species)?.voice ?? (Object.hasOwn(voices, species) ? voices[species] : {
    start: "Ready when you are, angler.", fishWins: "Better luck next cast.",
    fishLoses: "Good game, angler.", steals: "I’ll be keeping this.", returns: "You’ve earned it back.", draw: "We’re even.",
  }))[line];
}
