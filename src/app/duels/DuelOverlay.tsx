import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { ReelMeter, TicTacToe, type GameProps } from "./Games";
import { primary, paperButton, Speech } from "./duelMaterials";
import { RockPaperScissors, MemoryMatch, TimingBar, Simon, Whack, Tug, CardFlip } from "./PartyGames";
import { PlatformFighter, StarBoss } from "./arena/ArenaGames";
import { ArenaScenery, DEFAULT_LIGHT } from "./arena/Scenery";
import type { GameId } from "./pool";
import { ADVANTAGES, STAKES, type Duel, type Outcome } from "./rules";
import { ADVANTAGE_IDS, type AdvantageId, type Rarity } from "../save";
import { fishLine } from "./personality";
import { fishPersonality } from "../species";
import FishPortrait from "../FishPortrait";

const GAMES = {
  reel: { name: "Reel Rally", type: "Timing", Play: ReelMeter },
  grid: { name: "Tic-Tac-Toe", type: "Strategy", Play: TicTacToe },
  rps: { name: "Rock Paper Scissors", type: "Prediction", Play: RockPaperScissors },
  memory: { name: "Memory Match", type: "Memory", Play: MemoryMatch },
  timing: { name: "Timing Bar", type: "Timing", Play: TimingBar },
  simon: { name: "Simon Ripples", type: "Sequence", Play: Simon },
  whack: { name: "Whack-a-Splash", type: "Reaction", Play: Whack },
  tug: { name: "Tug of War", type: "Speed", Play: Tug },
  cards: { name: "Card-Flip Duel", type: "Chance", Play: CardFlip },
  fighter: { name: "Lily Pad Rumble", type: "Ring-out fighter", Play: PlatformFighter },
  stars: { name: "Starfall Scramble", type: "Star hunt", Play: StarBoss },
} satisfies Record<GameId, { name: string; type: string; Play: ComponentType<GameProps> }>;
const RARITIES = {
  common: { venue: "pond", banner: "bg-[#d2dfbf] text-[#234738]", rival: "bg-[#467566]", label: "Common" },
  rare: { venue: "pond", banner: "bg-[#efd0bc] text-[#703c31]", rival: "bg-[#846156]", label: "Rare" },
  legendary: { venue: "arena", banner: "bg-[#edc478] text-[#49311d]", rival: "bg-[#233f4e]", label: "Legendary" },
} satisfies Record<Rarity, { venue: string; banner: string; rival: string; label: string }>;

const ANGLER = [
    ["23,110 41,84 86,83 103,110", "#c48039"], ["43,64 84,59 86,78 70,94 52,88", "#e7a877"],
    ["40,57 47,30 76,29 91,50 79,58", "#dcae5e"], ["40,57 76,44 91,50 104,62 58,69 28,65", "#efd080"],
    ["76,44 104,62 81,63 65,55", "#b77a40"], ["51,86 70,94 62,107 43,95", "#b54c35"],
    ["40,86 51,86 46,110 24,110", "#547959"], ["76,87 88,83 103,110 83,110", "#688b5b"],
] as const;

function Portrait({ species, gear }: { species?: string; gear?: string }) {
  if (species) return <FishPortrait id={species} gear={gear} closeup className="relative h-full w-full" />;
  return <svg className="relative h-full w-full" viewBox="0 0 132 120" aria-hidden="true">
    <path d="M0 74 38 41l14 13 26-25 54 44v47H0Z" fill="#203e42" opacity=".43" />
    <path d="M0 84q16-4 32 0t32 0 32 0 36 0v36H0Z" fill="#244a44" />
    <path d="M7 98h22m67 6h26M12 109h10m78-19h15" stroke="#b9d2b9" strokeOpacity=".63" strokeLinecap="round" />
    <ellipse cx="66" cy="105" rx="47" ry="6" fill="#261d15" opacity=".35" />
    <g stroke="#362720" strokeWidth="1.5" strokeLinejoin="round">
      {ANGLER.map(([points, fill]) => <polygon key={points} points={points} fill={fill} />)}
    </g>
    <rect x="68" y="70" width="5" height="5" rx="1" fill="#2d241d" />
  </svg>;
}

const secondary = "min-h-11 px-3 font-pond text-lg leading-tight text-[#744133] decoration-dashed underline underline-offset-4 hover:text-[#482c21]";

function MatchPhotos({ species, name, rival, gear }: { species: string; name: string; rival: string; gear?: string }) {
  return <div className="relative grid grid-cols-2 gap-3 p-2 sm:gap-5">
    {[
      { tag: "01 / ANGLER", title: "You", bg: "bg-[#28564f]", species: undefined },
      { tag: "02 / CHALLENGER", title: name, bg: rival, species },
    ].map(({ tag, title, bg, species: id }, i) => <figure key={tag}
      style={{ "--entry": i ? "18%" : "-18%", "--tilt": i ? "1.6deg" : "-1.6deg" } as CSSProperties}
      className="duel-photo min-w-0 motion-safe:animate-[duel-slide_.32s_ease-out_both]">
      <div className={`duel-film-picture h-24 sm:h-40 ${bg}`}><Portrait species={id} gear={id ? gear : undefined} /></div>
      <figcaption className="pt-1 text-center">
        <span className="block text-sm leading-tight tracking-wider text-[#5b4931]">{tag}</span>
        <span className="duel-photo-caption block text-2xl sm:text-[1.8rem]">{title}</span>
      </figcaption>
    </figure>)}
    <span aria-label="versus" className="duel-photo-caption pointer-events-none absolute top-[38%] left-1/2 z-2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center bg-[#f4e8ca] text-2xl text-[#853e32] sm:size-15">
      <svg className="absolute inset-0 size-full" viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M50 16C38 3 15 9 9 22 2 38 13 53 33 51c19-2 28-19 16-35M45 11C24 2 8 17 8 33c0 16 24 22 38 13" /></svg>
      VS
    </span>
  </div>;
}

const stakeArt = {
  coin: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v10m-3-8 3-2",
  bait: "M5 16c0-5 5-2 5-6s3-6 6-4 4 6 1 9-8 6-11 4c-1-.6-1-1.5-1-3Zm11-7h.01",
  gear: "M5 9h14v11H5Zm4 0V6a3 3 0 0 1 6 0v3M5 13h14m-7 0v3",
} as const;

function StakeIcon({ kind }: { kind: keyof typeof stakeArt }) {
  return <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={stakeArt[kind]} /></svg>;
}

const confetti = Array.from({ length: 20 }, (_, i) => ({
  x: 11 + (i * 41 % 80), y: 14 + (i * 17 % 70), color: ["#edbb69", "#a6c6b5", "#de9c84", "#fff1ce", "#bccd8e"][i % 5],
  dx: `${(i % 2 ? 1 : -1) * (14 + i % 7 * 11)}px`, dy: `${-(15 + i % 8 * 8)}px`, spin: `${90 + i * 19}deg`,
}));

function ResultArt({ win, species, rival, gear }: { win: boolean; species: string; rival: string; gear?: string }) {
  return <div aria-hidden="true" className={`duel-film-picture isolate grid h-24 place-items-center sm:h-31 ${rival}`}>
    <div className="absolute inset-0 overflow-hidden">
    <svg viewBox="0 0 360 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
      <path d="M0 75Q50 62 100 75T200 75T300 75T400 75V100H0Z" fill="#173f4b" opacity=".7" />
      <path d="M0 85Q50 77 100 85T200 85T300 85T400 85M0 94Q50 86 100 94T200 94T300 94T400 94" fill="none" stroke="#b0dfdb" strokeWidth="2" opacity=".65" />
      <ellipse cx={win ? 180 : 234} cy="83" rx="29" ry="7" fill="none" stroke="#d2f2ea" strokeWidth="2" className="origin-center [transform-box:fill-box] motion-safe:animate-[duel-ripple_.85s_ease-out_both]" />
    </svg>
    <div className={`relative mx-auto h-full w-32 sm:w-44 ${win ? "motion-safe:animate-[duel-bounce_.62s_ease-out]" : "motion-safe:animate-[duel-escape_.85s_cubic-bezier(.42,0,.68,1)_forwards]"}`}><Portrait species={species} gear={gear} /></div>
    {win && confetti.map(({ x, y, color, dx, dy, spin }, i) => <span key={i} className="absolute size-2 motion-safe:animate-[duel-confetti_.95s_ease-out_both]"
      style={{ left: `${x}%`, top: `${y}%`, backgroundColor: color, borderRadius: i % 3 ? 1 : "50%", "--dx": dx, "--dy": dy, "--spin": spin } as CSSProperties} />)}
    </div>
  </div>;
}

type Props = Omit<GameProps, "fish" | "finish" | "advantage" | "heldGear"> & {
  duel: Duel;
  inventory: Record<AdvantageId, number>;
  onActivate: (id: AdvantageId) => boolean;
  itemName: (id: string) => string;
  onResolve: (result: Outcome) => void;
  onReturn: (result: Outcome) => void;
};

export default function DuelOverlay({ duel, inventory, onActivate, itemName, onResolve, onReturn, ...options }: Props) {
  const { creature, baited, riskItem, reclaim } = duel;
  const { label, banner, venue, rival } = RARITIES[creature.rarity];
  const { name, type, Play } = GAMES[duel.gameId];
  const [stage, setStage] = useState<"intro" | "play" | "result">("intro");
  const [advantage, setAdvantage] = useState<AdvantageId>();
  const [result, setResult] = useState<Outcome | null>(null);
  const [travel, setTravel] = useState<"in" | "out" | null>(null);
  const [inArena, setInArena] = useState(false);
  const arenaPlay = inArena && stage === "play";
  const light = options.arenaLight ?? DEFAULT_LIGHT;
  const dialog = useRef<HTMLDialogElement>(null);
  const settled = useRef(false);
  const started = useRef(false);
  const travelTimers = useRef<number[]>([]);
  const heading = stage === "intro" ? "Fish on!" : stage === "play" ? name : result === "win" ? "You won!" : result === "loss" ? "Fish escaped!" : "It’s a draw!";

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => {
      node?.close();
      travelTimers.current.forEach(timer => window.clearTimeout(timer));
    };
  }, []);
  useEffect(() => {
    if (travel) dialog.current?.querySelector<HTMLElement>("[data-duel-travel]")?.focus();
    else dialog.current?.querySelector<HTMLElement>("[data-duel-focus]")?.focus({ preventScroll: true });
  }, [stage, travel]);

  const finish = useCallback((outcome: Outcome) => {
    if (settled.current) return;
    settled.current = true;
    onResolve(outcome);
    setResult(outcome);
    setStage("result");
  }, [onResolve]);

  const transport = (direction: "in" | "out", swap: () => void, done: () => void) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { swap(); done(); return; }
    setTravel(direction);
    travelTimers.current = [window.setTimeout(swap, 280), window.setTimeout(() => { setTravel(null); done(); }, 580)];
  };
  const start = () => {
    if (started.current || (advantage && !onActivate(advantage))) return;
    started.current = true;
    if (venue === "arena") transport("in", () => setInArena(true), () => setStage("play"));
    else setStage("play");
  };
  const leave = () => {
    if (!result) return;
    if (inArena) transport("out", () => setInArena(false), () => onReturn(result));
    else onReturn(result);
  };
  const stakeLabels = [
    { kind: "coin", label: "Coin stake", value: `${STAKES[creature.rarity]} coins`, lost: true },
    { kind: "bait", label: "On the hook", value: baited ? "1 bait" : "No bait", lost: baited },
    { kind: "gear", label: "Gear at risk", value: riskItem ? itemName(riskItem) : "None", lost: Boolean(riskItem) },
  ] as const;

  return <dialog ref={dialog} aria-labelledby="duel-title" onCancel={e => e.preventDefault()}
    onPointerDown={e => e.stopPropagation()} onPointerMove={e => e.stopPropagation()} onPointerUp={e => e.stopPropagation()}
    className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto overscroll-contain border-0 bg-transparent p-0 font-pond backdrop:bg-[#1a1814]/80">
    {inArena && <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#182b36]" aria-hidden="true">
      {!arenaPlay && <div className="absolute top-1/2 left-1/2 w-[max(100vw,196dvh)] -translate-x-1/2 -translate-y-1/2 opacity-65">
        <ArenaScenery mode={duel.gameId === "fighter" ? "fighter" : "boss"} light={light}>{null}</ArenaScenery>
      </div>}
    </div>}
    <div className="relative flex min-h-full items-center justify-center px-2 py-3 sm:px-6 sm:py-5">
      <div data-venue={arenaPlay ? "arena-play" : undefined} className={`duel-sheet w-full min-w-0 motion-safe:animate-[duel-arrive_.25s_ease-out] ${arenaPlay
        ? "max-w-[min(62rem,max(37rem,calc((100dvh_-_14rem)*1.92)))]" : "max-w-190"}`}>
        <div className="duel-page">
          <header className="duel-plank flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 sm:px-5 sm:py-3">
            <div className="min-w-0">
              <p className="text-sm leading-none tracking-[.15em] text-[#f0cd97]">{inArena ? "STARFALL ARENA" : "ALPINE POND"} / FIELD JOURNAL</p>
              <h2 id="duel-title" tabIndex={stage === "intro" ? -1 : undefined} data-duel-focus={stage === "intro" ? true : undefined} className="duel-title mt-1">{heading}</h2>
            </div>
            <div className="flex items-center gap-2">
              {stage === "play" && !arenaPlay && <FishPortrait id={creature.id} gear={reclaim[0]} className="h-11 w-16 border border-[#e1b879]" />}
              <span key={stage} className={`duel-sticker inline-block px-2 py-1 motion-safe:animate-[duel-banner_.38s_ease-out_both] ${banner}`}>{label.toUpperCase()}</span>
            </div>
          </header>
          <div className={arenaPlay ? "p-2" : "px-3 py-4 sm:px-6 sm:py-5"}>

          {stage === "intro" && <>
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
              <div className="min-w-0 space-y-3">
                <MatchPhotos species={creature.id} name={creature.name} rival={rival} gear={reclaim[0]} />
                <Speech species={creature.name}>{fishLine(creature.id, "start")}</Speech>
              </div>
              <section className="duel-note duel-tape relative self-start p-3.5 sm:mt-2">
                <p className="text-sm leading-tight tracking-[.12em] text-[#64472c]">{type.toUpperCase()} / {venue === "arena" ? "ARENA MATCH" : "POND MATCH"}</p>
                <h3 className="duel-photo-caption mb-3 mt-1 text-[1.9rem] text-[#4c3020]">{name}</h3>
                {fishPersonality(creature.id) && <p className="mb-2 text-base leading-tight text-[#315a4f]">Fish style: {fishPersonality(creature.id)?.style}</p>}
                <p id="duel-stakes" className="border-t border-dashed border-[#a88a5f] pt-2 text-lg leading-none text-[#5b3829]">Stakes on a loss</p>
                <dl aria-labelledby="duel-stakes" className="mt-2 space-y-1.5">
                  {stakeLabels.map(stake => <div key={stake.label} className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,.85fr)] items-center gap-x-2">
                    <dt className="flex min-w-0 items-center gap-1.5 text-base leading-none"><span className="duel-sticker shrink-0 bg-[#e9ce9d] p-0.5 text-[#5b3829]"><StakeIcon kind={stake.kind} /></span><span>{stake.label}</span></dt>
                    <dd className="self-center text-right text-lg leading-none text-[#2f4e41] wrap-break-word">{stake.value}</dd>
                  </div>)}
                </dl>
                <p className="mt-3 text-base leading-tight">Win to land the catch. On a draw, the fish leaves and you keep your stakes.</p>
                {reclaim.length > 0 && <p className="mt-1 text-lg leading-tight">Win to reclaim {reclaim.map(itemName).join(", ")}.</p>}
              </section>
            </div>
            {ADVANTAGE_IDS.some(id => inventory[id] > 0 && ADVANTAGES[id].games.includes(duel.gameId)) &&
              <fieldset className="mt-3 flex flex-wrap gap-2">
                <legend className="mb-1 text-base font-bold">Optional advantage · spend one on start</legend>
                {ADVANTAGE_IDS.filter(id => inventory[id] > 0 && ADVANTAGES[id].games.includes(duel.gameId)).map(id =>
                  <button key={id} type="button" aria-pressed={advantage === id}
                    onClick={() => setAdvantage(value => value === id ? undefined : id)}
                    className={paperButton}>
                    {ADVANTAGES[id].name} ({inventory[id]})
                  </button>)}
              </fieldset>}
          </>}

          {stage === "play" && <Play fish={creature} finish={finish} advantage={advantage} heldGear={reclaim[0]} {...options} />}
          {stage === "result" && <div className={`grid gap-4 ${result !== "draw" ? "sm:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]" : ""}`} role="status">
            {result !== "draw" && <figure className="duel-photo self-start sm:mt-2">
              <ResultArt win={result === "win"} species={creature.id} rival={rival} gear={result === "loss" ? riskItem ?? reclaim[0] : undefined} />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 pt-2">
                <span className="duel-photo-caption text-2xl">{creature.name}</span>
                <span className="duel-stamp" data-win={result === "win"} aria-hidden="true">{result === "win" ? "Win" : "Lose"}</span>
              </figcaption>
            </figure>}
            <div className="space-y-3 text-left text-xl leading-tight">
            <Speech species={creature.name}>{fishLine(creature.id, result === "win" ? "fishLoses" : result === "loss" ? "fishWins" : "draw")}</Speech>
            {((result === "win" && reclaim.length > 0) || (result === "loss" && riskItem)) &&
              <Speech species={creature.name}>{fishLine(creature.id, result === "win" ? "returns" : "steals")}</Speech>}
            {result === "loss" && <ul aria-hidden="true" className="flex flex-wrap gap-2">
              {stakeLabels.filter(s => s.lost).map((stake, i) => <li key={stake.kind}
                style={{ animationDelay: `${i * .12}s` }}
                className="duel-sticker flex min-w-0 items-center gap-1 bg-[#edd0bd] px-2 py-0.5 text-[#733728]">
                <span className="motion-safe:animate-[duel-stake_.65s_ease-out_both]" style={{ animationDelay: "inherit" }}><StakeIcon kind={stake.kind} /></span>
                <span>− {stake.value}</span>{stake.kind === "gear" && <span className="duel-stamp !text-base">Stolen</span>}
              </li>)}
            </ul>}
            {result === "win" && <p>{creature.name} is yours! Snap a photo or release it to earn {STAKES[creature.rarity]} coins.</p>}
            {result === "win" && reclaim.length > 0 && <p className="font-bold">Recovered: {reclaim.map(itemName).join(", ")}.</p>}
            {result === "loss" && <p>Lost {STAKES[creature.rarity]} coins{baited ? " and 1 bait" : ""}.{riskItem ? ` ${creature.name} took your ${itemName(riskItem)}. Beat this species to reclaim it.` : ""}</p>}
            {result === "draw" && <p>{creature.name} slipped away. No coins, bait, or gear lost.</p>}
            </div>
          </div>}
          </div>
        <footer className="mx-3 flex flex-wrap items-center justify-end gap-x-3 gap-y-2 border-t border-dashed border-[#ab8a5e] py-2 sm:mx-6">
          {stage !== "result" && <button type="button" aria-label="Forfeit challenge and lose stakes" className={`${secondary} mr-auto`} onClick={() => finish("loss")}>Forfeit</button>}
          {stage === "intro" && <button type="button" className={primary} onClick={start}>{venue === "arena" ? "Enter arena" : "Start duel"} <span className="ml-2" aria-hidden="true">➜</span></button>}
          {stage === "result" && <button type="button" className={primary} data-duel-focus onClick={leave}>{result === "win" ? "View catch" : "Back to pond"} <span className="ml-2" aria-hidden="true">➜</span></button>}
        </footer>
        </div>
      </div>
    </div>
    {travel && <div tabIndex={-1} data-duel-travel role="status" className="duel-plank fixed inset-0 z-10 grid place-items-center p-4 text-center text-xl tracking-wider animate-[duel-travel_.58s_linear_both]">
      {travel === "in" ? "✦  Starfall Arena  ✦" : "Returning to Alpine Pond…"}
    </div>}
  </dialog>;
}
