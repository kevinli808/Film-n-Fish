import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Creature, Rarity } from "../save";
import { fishPace } from "../species";
import type { GameProps } from "./Games";
import { FilmTrack, paperButton as PICK, primary, Speech } from "./duelMaterials";
import { SLOW_AI_RATE, type Outcome } from "./rules";

const LEVEL: Record<Rarity, number> = { common: 0, rare: 1, legendary: 2 };
const sample = <T,>(values: readonly T[]): T => values[Math.floor(Math.random() * values.length)];
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const resultFor = (you: number, fish: number): Outcome => you > fish ? "win" : you < fish ? "loss" : "draw";

function shuffle<T>(values: T[]) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function useDelay(wait: number | null, run: () => void, key?: unknown) {
  const newest = useRef(run);
  newest.current = run;
  useEffect(() => {
    if (wait === null) return;
    const id = window.setTimeout(() => newest.current(), wait);
    return () => window.clearTimeout(id);
  }, [wait, key]);
}

/** Visual time advances only while a frame is being presented. */
function useClock(active: boolean, key?: unknown) {
  const live = useRef(0);
  const [time, setTime] = useState(0);
  useEffect(() => {
    live.current = 0;
    setTime(0);
    if (!active) return;
    let last = performance.now();
    let id: number;
    const tick = (now: number) => {
      if (!document.hidden) live.current += Math.min(.05, (now - last) / 1000);
      last = now;
      setTime(live.current);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, key]);
  return { time, live };
}

function Table({ fish, taunt, turn, instruction, meter, children }: {
  fish: Creature; taunt: string; turn: string; instruction: string; meter?: ReactNode; children: ReactNode;
}) {
  return <div className="grid gap-3">
    <Speech species={fish.name}>{taunt}</Speech>
    <div className="duel-turn flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-2 py-1.5">
      <p role="status" className="text-xl leading-tight font-bold">{turn}</p>
      {meter && <div className="text-lg leading-tight">{meter}</div>}
    </div>
    <p className="text-lg leading-tight">{instruction}</p>
    {children}
  </div>;
}

function Score({ you, fish, label }: { you: number; fish: number; label: string }) {
  return <div aria-label={`${label}; you ${you}, fish ${fish}`} className="flex flex-wrap gap-2">
    <span className="duel-sticker bg-[#d5e3bc] px-1 text-[#264437]">You {you}</span>
    <span className="duel-sticker bg-[#edcfb1] px-1 text-[#683925]">Fish {fish}</span>
    <span>{label}</span>
  </div>;
}

function useRounds(finish: GameProps["finish"]) {
  const [round, setRound] = useState(1);
  const [score, setScore] = useState({ you: 0, fish: 0 });
  const [reveal, setReveal] = useState<{ outcome: Outcome; note: string } | null>(null);
  const locked = useRef(false);
  const submit = (outcome: Outcome, note: string) => {
    if (locked.current) return;
    locked.current = true;
    setScore(p => ({ you: p.you + Number(outcome === "win"), fish: p.fish + Number(outcome === "loss") }));
    setReveal({ outcome, note });
  };
  useDelay(reveal ? 1500 : null, () => {
    if (round === 3 || score.you === 2 || score.fish === 2) finish(resultFor(score.you, score.fish));
    else {
      locked.current = false;
      setRound(i => i + 1);
      setReveal(null);
    }
  }, reveal);
  return { round, score, reveal, submit, locked };
}

function RoundNote({ reveal }: { reveal: ReturnType<typeof useRounds>["reveal"] }) {
  return <p aria-live="polite" className="min-h-6 text-lg leading-tight">
    {reveal && <><strong>{reveal.outcome === "win" ? "You take the round. " : reveal.outcome === "loss" ? "Fish takes the round. " : "Round tied. "}</strong>{reveal.note}</>}
  </p>;
}

const HANDS = ["Rock", "Paper", "Scissors"] as const;
const HAND_ART = ["m7 25 3-12 11-6 11 5 4 13-6 7H13Z", "M9 7h18l6 7v19H9Zm18 0v8h6M14 21h14m-14 5h14", "M15 24 31 8M24 24 10 8M15 24a5 5 0 1 0-1 8 5 5 0 0 0 1-8Zm9 0a5 5 0 1 1 1 8 5 5 0 0 1-1-8Z"];

export function RockPaperScissors({ fish, finish, advantage }: GameProps) {
  const { round, score, reveal, submit, locked } = useRounds(finish);
  const previous = useRef<number[]>([]);
  const [plan, setPlan] = useState<{ round: number; rival: number; excluded: number }>();
  const level = LEVEL[fish.rarity];
  useEffect(() => {
    const last = previous.current.at(-1);
    const rival = last !== undefined && Math.random() < [.18, .48, .73][level]
      ? (last + 1) % 3 : sample([0, 1, 2]);
    setPlan({ round, rival, excluded: sample([0, 1, 2].filter(hand => hand !== rival)) });
  }, [level, round]);
  const throwHand = (hand: number) => {
    if (locked.current || plan?.round !== round) return;
    const other = plan.rival;
    previous.current.push(hand);
    submit(hand === other ? "draw" : (hand - other + 3) % 3 === 1 ? "win" : "loss",
      `You threw ${HANDS[hand]}; fish threw ${HANDS[other]}.`);
  };
  useDelay(reveal ? null : 10000, () => submit("loss", `No throw. Fish picked ${HANDS[plan?.rival ?? 0]}.`), round);
  return <Table fish={fish} taunt={reveal ? "Again? I’ve got more fins than you have fingers." : "I’ve already picked. Let’s see yours."}
    turn={reveal ? "Both throws revealed" : "Your throw • fish is ready"} instruction="Choose a hand. Rock beats scissors, scissors beats paper, and paper beats rock. Best of three."
    meter={<Score {...score} label={`Round ${round}/3`} />}>
    {!reveal && plan?.round === round && (advantage === "peek" || level === 0) && <p className="text-base font-bold">
      {advantage === "peek" ? `Fish Peek: ${HANDS[plan.rival]}.` : `Pond tell: the fish didn’t pick ${HANDS[plan.excluded]}.`}
    </p>}
    <div className="grid grid-cols-3 gap-2">{HANDS.map((hand, i) => <button type="button" key={hand} data-duel-focus={i === 0 || undefined}
      aria-disabled={Boolean(reveal)} className={`${PICK} duel-note grid justify-items-center gap-1`} onClick={() => throwHand(i)}>
      <svg viewBox="0 0 40 40" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={HAND_ART[i]} /></svg>
      {hand}
    </button>)}</div>
    <RoundNote reveal={reveal} />
  </Table>;
}

const TOKENS = [
  { name: "Leaf", glyph: "❧", color: "text-[#356247]" }, { name: "Star", glyph: "✦", color: "text-[#80501a]" },
  { name: "Shell", glyph: "◈", color: "text-[#8c4239]" }, { name: "Ripple", glyph: "≈", color: "text-[#315b80]" },
] as const;

export function MemoryMatch({ fish, finish, advantage }: GameProps) {
  const [deck] = useState(() => shuffle([...range(4), ...range(4)]));
  const [owner, setOwner] = useState<"you" | "fish">("you");
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Record<number, "you" | "fish">>({});
  const [time, setTime] = useState(36);
  const [peekOrder] = useState(() => advantage === "peek" ? shuffle(range(8)) : []);
  const [message, setMessage] = useState("Flip two cards.");
  const seen = useRef(new Map<number, number>());
  const level = LEVEL[fish.rarity];
  const you = Object.values(matched).filter(side => side === "you").length / 2;
  const theirs = Object.values(matched).filter(side => side === "fish").length / 2;
  const nextFishCard = peekOrder.find(i => !(i in matched));
  const flip = (i: number) => {
    if (open.includes(i) || i in matched || open.length >= 2) return;
    seen.current.set(i, deck[i]);
    setOpen([...open, i]);
  };
  useDelay(time > 0 ? 1000 : null, () => setTime(i => i - 1), time);
  useDelay(time > 0 && owner === "fish" && open.length < 2 ? [670, 470, 340][level] / fishPace(fish.id) : null, () => {
    const available = range(deck.length).filter(i => !(i in matched) && !open.includes(i));
    if (!available.length) return;
    if (!open.length && nextFishCard !== undefined) { flip(nextFishCard); return; }
    const smart = Math.random() < [.35, .83, .98][level];
    const known = available.filter(i => seen.current.has(i));
    if (smart && open.length) {
      const hit = known.find(i => seen.current.get(i) === deck[open[0]]);
      if (hit !== undefined) { flip(hit); return; }
    }
    if (smart && !open.length) {
      const hit = known.find(i => known.some(j => j !== i && seen.current.get(i) === seen.current.get(j)));
      if (hit !== undefined) { flip(hit); return; }
    }
    const unknown = available.filter(i => !seen.current.has(i));
    flip(sample(smart && unknown.length ? unknown : available));
  }, open);
  useDelay(open.length === 2 ? 840 : null, () => {
    const [a, b] = open;
    if (deck[a] === deck[b]) {
      setMatched({ ...matched, [a]: owner, [b]: owner });
      setMessage(`${owner === "you" ? "You" : "Fish"} found a pair.`);
    } else setMessage("No match. Next turn.");
    setOpen([]);
    setOwner(owner === "you" ? "fish" : "you");
  }, open);
  useEffect(() => {
    if (you + theirs === 4 || you === 3 || theirs === 3 || (time === 0 && open.length !== 2)) finish(resultFor(you, theirs));
  }, [finish, you, theirs, time, open.length]);
  return <Table fish={fish} taunt={owner === "fish" ? "I remember what floated past." : "Was that a star or a shell?"}
    turn={open.length === 2 ? (owner === "you" ? "Checking your cards" : "Checking the fish’s cards") : owner === "you" ? "Your turn" : "Fish’s turn"}
    instruction="Take turns flipping two cards. Whoever claims more pairs wins." meter={<Score you={you} fish={theirs} label={`${time}s`} />}>
    {owner === "you" && nextFishCard !== undefined && <p className="text-base font-bold">
      Fish Peek: the fish plans to flip card {nextFishCard + 1} ({TOKENS[deck[nextFishCard]].name}) first.
    </p>}
    <div className="grid grid-cols-4 gap-1.5 sm:gap-3" role="group" aria-label="Memory cards">
      {deck.map((id, i) => {
        const claimed = matched[i];
        const shown = Boolean(claimed || open.includes(i));
        const token = TOKENS[id];
        return <button type="button" key={i} className="duel-card grid min-h-16 min-w-11 place-items-center touch-manipulation" data-side={claimed}
          data-duel-focus={i === 0 || undefined} aria-label={`Card ${i + 1}: ${shown ? token.name : "face down"}${claimed ? `, claimed by ${claimed}` : ""}`}
          aria-disabled={shown || owner !== "you" || open.length >= 2 || time === 0}
          onClick={() => { if (owner === "you" && time > 0) flip(i); }}><span aria-hidden="true" className={`duel-card-face text-2xl leading-none ${shown ? token.color : ""}`}>{shown ? token.glyph : "◇"}</span></button>;
      })}
    </div>
    <p className="text-lg leading-none" aria-live="polite">{message}</p>
  </Table>;
}

function Lane({ value, center, width = 0, tug = false }: { value: number; center?: number; width?: number; tug?: boolean }) {
  return <FilmTrack>
    {center !== undefined && <div data-target className="absolute inset-y-0 border-x-2 border-dashed border-[#254f3d] bg-[#8fa874]"
      style={{ left: `${100 * (center - width / 2)}%`, width: `${100 * width}%` }} />}
    {tug && <><div className="absolute inset-y-0 left-0 w-[12%] bg-[#8fa874]" /><div className="absolute inset-y-0 right-0 w-[12%] bg-[#c78f79]" /><div className="absolute inset-y-1 left-1/2 border-l-2 border-dashed border-[#786546]" /><div className="absolute inset-x-0 top-[calc(50%-2px)] h-1 bg-[#805d39]" /></>}
    <div data-marker className="absolute inset-y-1 w-3 -translate-x-1/2 border-2 border-[#563416] bg-[#efb756]" style={{ left: `${100 * value}%` }} />
  </FilmTrack>;
}

export function TimingBar({ fish, finish, advantage }: GameProps) {
  const { round, score, reveal, submit } = useRounds(finish);
  const { time, live } = useClock(!reveal, round);
  const [stopped, setStopped] = useState(0);
  const level = LEVEL[fish.rarity];
  const center = [0.58, 0.36, 0.69][round - 1];
  const width = [.34, .26, .19][round - 1] - .025 * level;
  const speed = (.76 + round * .21 + level * .16) * fishPace(fish.id) * (advantage === "slow_ai" ? SLOW_AI_RATE : 1);
  const position = (elapsed: number) => 1 - Math.abs(1 - (elapsed * speed + .04) % 2);
  const stop = () => {
    if (reveal) return;
    const at = position(live.current);
    setStopped(at);
    const error = Math.abs(at - center);
    const rival = Math.abs(Math.random() - .5) * [.54, .36, .23][level];
    const youHit = error <= width / 2;
    const fishHit = rival <= width / 2;
    submit(youHit && fishHit ? resultFor(rival, error) : resultFor(Number(youHit), Number(fishHit)),
      `You ${youHit ? "hit" : "missed"} the zone. Fish ${fishHit ? "hit" : "missed"}.${youHit && fishHit ? " Closest to center wins." : ""}`);
  };
  useEffect(() => {
    if (!reveal && time >= 8) {
      setStopped(position(time));
      submit("loss", "You ran out of time to stop the marker.");
    }
  }, [time, reveal, speed, submit]);
  return <Table fish={fish} taunt={reveal ? "That ripple was close!" : "Wait for it… the green gets smaller."}
    turn={reveal ? "Both stops scored" : "Your stop • fish aims too"} instruction="Stop your marker inside the green zone. If both land inside, closest to the center wins. Best of three."
    meter={<Score {...score} label={`Round ${round}/3 · ${Math.max(0, Math.ceil(8 - time))}s`} />}>
    <Lane value={reveal ? stopped : position(time)} center={center} width={width} />
    <button type="button" data-duel-focus className={`${primary} touch-manipulation`} aria-disabled={Boolean(reveal)} onClick={stop}>Stop marker</button>
    <RoundNote reveal={reveal} />
  </Table>;
}

const PADS = [
  { name: "Lily", glyph: "❧", color: "!bg-[#bbd596] !text-[#204433]" },
  { name: "Sun", glyph: "✦", color: "!bg-[#f9cf78] !text-[#613c22]" },
  { name: "Shell", glyph: "◈", color: "!bg-[#edb7a5] !text-[#652d2c]" },
  { name: "Wave", glyph: "≈", color: "!bg-[#add7de] !text-[#214957]" },
];
function nextPad(last?: number) { return sample(range(4).filter(i => i !== last)); }

export function Simon({ fish, finish, advantage }: GameProps) {
  const level = LEVEL[fish.rarity];
  const lengths = [2, 3, 4].map(n => n + level);
  const [target] = useState(() => {
    const pattern: number[] = [];
    for (let i = 0; i < 4 + level; i++) pattern.push(nextPad(pattern.at(-1)));
    return pattern;
  });
  const [round, setRound] = useState(0);
  const [step, setStep] = useState(-1);
  const [input, setInput] = useState(0);
  const [mode, setMode] = useState<"show" | "repeat" | "clear">("show");
  const beat = [760, 625, 430][level] / (fishPace(fish.id) * (advantage === "slow_ai" ? SLOW_AI_RATE : 1));
  const length = lengths[round];
  const lit = mode === "show" && step >= 0 && step % 2 === 0 ? target[step / 2] : -1;
  useDelay(mode === "show" ? step < 0 ? 600 : step % 2 === 0 ? beat * .72 : beat * .28 : null, () => {
    if (step === length * 2 - 1) setMode("repeat");
    else setStep(step + 1);
  }, step);
  useDelay(mode === "repeat" ? [4600, 3600, 2500][level] : null, () => finish("loss"), input);
  useDelay(mode === "clear" ? 650 : null, () => {
    if (round === lengths.length - 1) finish("win");
    else { setRound(round + 1); setStep(-1); setInput(0); setMode("show"); }
  }, round);
  function repeat(i: number) {
    if (mode !== "repeat") return;
    if (target[input] !== i) finish("loss");
    else if (input + 1 === length) { setInput(input + 1); setMode("clear"); }
    else setInput(input + 1);
  }
  return <Table fish={fish} taunt={mode === "repeat" ? "Go on. Show me you were watching." : "Watch what I tap. The pattern gets longer."}
    turn={mode === "show" ? "Fish’s turn • watch" : mode === "repeat" ? "Your turn • repeat" : "Pattern copied!"}
    instruction="Copy three growing patterns without a mistake. Tap the pads, or use keys 1–4 with a pad focused." meter={`Pattern ${round + 1}/3 · ${input}/${length} copied`}>
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Simon pads" onKeyDown={e=>{
      if(!e.repeat&&/^[1-4]$/.test(e.key)){e.preventDefault();repeat(Number(e.key)-1);}
    }}>
      {PADS.map((pad, i) => <button type="button" key={pad.name} aria-disabled={mode !== "repeat"} data-duel-focus={i === 0 || undefined}
        aria-keyshortcuts={String(i+1)}
        data-lit={lit === i || undefined} onClick={() => repeat(i)}
        className={`${PICK} ${pad.color} min-h-15 ${lit === i ? "ring-4 ring-inset ring-[#422b1c] underline underline-offset-4" : ""}`}>
        <span aria-hidden="true" className="mr-1 text-2xl leading-none">{pad.glyph}</span>{pad.name}<span aria-hidden="true" className="ml-2 text-base">{i+1}</span>
      </button>)}
    </div>
    <p role="status" className="min-h-5 text-lg leading-none">{lit >= 0 ? `Fish taps: ${PADS[lit].name}` : mode === "repeat" ? "Choose the next pad." : ""}</p>
  </Table>;
}

export function Whack({ fish, finish, advantage }: GameProps) {
  const level = LEVEL[fish.rarity];
  const target = 6 + level;
  const duckGoal = 7 - level;
  const [hole, setHole] = useState(-1);
  const [beat, setBeat] = useState(0);
  const [you, setYou] = useState(0);
  const [ducks, setDucks] = useState(0);
  const [left, setLeft] = useState(20);
  const last = useRef(-1);
  const strike = useRef(false);
  const done = you >= target || ducks >= duckGoal || left <= 0;
  useDelay(done ? null : 1000, () => setLeft(n => n - 1), left);
  useDelay(done || hole >= 0 ? null : [540, 410, 320][level], () => {
    strike.current = false;
    last.current = sample(range(6).filter(i => i !== last.current));
    setHole(last.current);
  }, beat);
  useDelay(done || hole < 0 ? null : [1100, 825, 560][level] / (fishPace(fish.id) * (advantage === "slow_ai" ? SLOW_AI_RATE : 1)), () => {
    if (strike.current) return;
    strike.current = true;
    setDucks(n => n + 1);
    setHole(-1);
    setBeat(n => n + 1);
  }, hole);
  useEffect(() => {
    if (done) finish(you >= target ? "win" : "loss");
  }, [done, finish, target, you]);
  const whack = (i: number) => {
    if (done || strike.current || i !== hole) return;
    strike.current = true;
    setYou(n => n + 1);
    setHole(-1);
    setBeat(n => n + 1);
  };
  return <Table fish={fish} taunt={hole < 0 ? "Down here! Or am I over there?" : "Catch me before I dive!"}
    turn={hole < 0 ? "Fish is hiding" : `Your turn • splash ${hole + 1}!`} instruction={`Tag ${target} splashes before time runs out or the fish ducks ${duckGoal} times. Tap a splash or press 1–6 with a hole focused.`}
    meter={<Score you={you} fish={ducks} label={`${left}s`} />}>
    <div className="duel-note grid grid-cols-3 gap-2 p-3" role="group" aria-label="Pond holes" onKeyDown={e=>{
      if(!e.repeat&&/^[1-6]$/.test(e.key)){e.preventDefault();whack(Number(e.key)-1);}
    }}>
      {range(6).map(i => <button type="button" key={i} data-duel-focus={i === 0 || undefined}
        aria-keyshortcuts={String(i+1)}
        aria-label={`Hole ${i + 1}: ${hole === i ? "splash" : "calm"}`} data-splash={hole === i || undefined}
        onClick={() => whack(i)} className={`${PICK} h-15 !border-[#345b54] text-xl ${hole === i ? "!bg-[#f1c478] !text-[#563716]" : "!bg-[#315d51] !text-[#fff1c6]"}`}>
        {hole === i ? "✦" : "≈"}
      </button>)}
    </div>
  </Table>;
}

export function Tug({ fish, finish, advantage }: GameProps) {
  const level = LEVEL[fish.rarity];
  const pressure = fishPace(fish.id) * (advantage === "slow_ai" ? SLOW_AI_RATE : 1);
  const [frame, setFrame] = useState({ time: 0, position: .5, surge: false });
  const position = useRef(.5);
  const lastTap = useRef(-1000);
  const winner = useRef(false);
  useEffect(() => {
    let id: number, time = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = document.hidden ? 0 : Math.min(.05, (now - last) / 1000);
      last = now;
      time += dt;
      const surge = time % 2.5 >= 1.4;
      position.current = Math.min(.94, position.current + dt * pressure * (surge ? [.13, .19, .24][level] : [.035, .055, .075][level]));
      setFrame({ time, position: position.current, surge });
      if (position.current >= .88 || time >= 14) { winner.current = true; finish("loss"); }
      else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [finish, level, pressure]);
  const pull = () => {
    const now = performance.now();
    if (winner.current || now - lastTap.current < 90) return;
    lastTap.current = now;
    position.current = Math.max(.06, position.current - [.055, .046, .042][level]);
    if (position.current <= .12) { winner.current = true; finish("win"); }
  };
  return <Table fish={fish} taunt={frame.surge ? "Here comes the big pull!" : "Hang on to that end!"}
    turn={frame.surge ? "Fish is surging • keep pulling!" : "Your pull • fish is bracing"}
    instruction="Tap Pull repeatedly to haul the gold knot into your green end. The fish pulls harder in bursts."
    meter={`${Math.max(0, Math.ceil(14 - frame.time))}s`}>
    <div className="flex justify-between text-lg leading-none font-bold"><span>You</span><span>Fish</span></div>
    <Lane value={frame.position} tug />
    <button type="button" data-duel-focus onClick={pull} onKeyDown={e => { if (e.repeat) e.preventDefault(); }}
      className={`${primary} touch-manipulation`}>Pull rope</button>
  </Table>;
}

const cardRank = (value: number) => value === 1 ? "A" : value === 11 ? "J" : value === 12 ? "Q" : value === 13 ? "K" : String(value);
const freshDeal = () => shuffle(range(13).map(i => i + 1)).slice(0, 5);

export function CardFlip({ fish, finish, advantage }: GameProps) {
  const { round, score, reveal, submit } = useRounds(finish);
  const level = LEVEL[fish.rarity];
  const [deal, setDeal] = useState(freshDeal);
  const [swapRoll, setSwapRoll] = useState(() => Math.random());
  const [flip, setFlip] = useState<{ index: number; you: number; shown: number; rival: number; swap: boolean } | null>(null);
  const [usedSwap, setUsedSwap] = useState(false);
  const [swapping, setSwapping] = useState(false);
  useEffect(() => { if (round > 1) { setDeal(freshDeal()); setSwapRoll(Math.random()); setFlip(null); setSwapping(false); } }, [round]);
  const willSwap = !usedSwap && deal[4] > deal[3] && swapRoll < [.38, .68, 1][level];
  const choose = (index: number) => {
    if (flip || reveal) return;
    const you = deal[index];
    const shown = deal[3];
    const reserve = deal[4];
    const swap = shown < you && willSwap;
    setFlip({ index, you, shown, rival: swap ? reserve : shown, swap });
  };
  useDelay(flip && !reveal ? swapping ? 680 : 580 : null, () => {
    if (!flip) return;
    if (flip.swap && !swapping) { setUsedSwap(true); setSwapping(true); return; }
    submit(resultFor(flip.you, flip.rival), `You flipped ${cardRank(flip.you)}; fish ${flip.swap ? "swapped to" : "flipped"} ${cardRank(flip.rival)}.`);
  }, `${round}-${swapping}`);
  useDelay(flip || reveal ? null : 10000, () => submit("loss", "You didn’t flip a card in time."), round);
  return <Table fish={fish} taunt={swapping ? "Surprise! I had another card." : usedSwap ? "No swaps left. Just luck now." : "Do you believe this is my best card?"}
    turn={reveal ? "Both cards scored" : swapping ? "Fish bluff-swaps!" : flip ? "Fish reveals its card" : "Your turn • pick a card"}
    instruction="Pick a face-down card. Higher rank wins (Ace low). The fish can trade its revealed card for a reserve once per match."
    meter={<Score {...score} label={`Round ${round}/3 · ${usedSwap ? "Swap used" : "Fish has 1 swap"}`} />}>
    {advantage === "peek" && !flip && !reveal && <p className="text-base font-bold">
      Fish Peek: {cardRank(deal[3])}{willSwap ? `, swapping to ${cardRank(deal[4])} if you beat it` : " (no swap)" }.
      {" "}Your highest card is #{deal.indexOf(Math.max(...deal.slice(0, 3))) + 1}.
    </p>}
    <div className="grid grid-cols-[minmax(0,3fr)_minmax(44px,1fr)] gap-2 sm:gap-3">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2" role="group" aria-label="Your cards">
        {deal.slice(0, 3).map((value, i) => <button key={i} type="button" data-duel-focus={i === 0 || undefined}
          aria-label={`Flip card ${i + 1}${flip?.index === i ? `: ${cardRank(value)}` : ""}`} aria-disabled={Boolean(flip || reveal)}
          onClick={() => choose(i)} className="duel-card grid h-16 min-w-11 place-items-center touch-manipulation" data-side={flip?.index === i ? "you" : undefined}>
          <span aria-hidden="true" className="duel-card-face text-2xl leading-none">{flip?.index === i ? cardRank(value) : "◇"}</span>
        </button>)}
      </div>
      <div className="duel-card grid h-16 place-items-center text-[#563321]" data-side="fish" aria-label={`Fish card: ${flip ? cardRank(swapping ? flip.rival : flip.shown) : "face down"}`}>
        <span aria-hidden="true" className="duel-card-face text-2xl leading-none">{flip ? cardRank(swapping ? flip.rival : flip.shown) : "?"}</span>
      </div>
    </div>
    <RoundNote reveal={reveal} />
  </Table>;
}
