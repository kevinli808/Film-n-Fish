import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import type { GameProps } from "../Games";
import { paperButton, primary, Speech } from "../duelMaterials";
import { Angler, ArenaScenery, DEFAULT_LIGHT } from "./Scenery";
import { FishMesh } from "../../FishPortrait";
import {
  chargeEnd, createBoss, createFight, NEUTRAL, STAR_TARGET, starPoint, stepBoss, stepFight, swingPhase, waveRadii,
  type Boss, type Controls, type Fighter, type Point,
} from "./simulation";
import { SLOW_AI_RATE, type Outcome } from "../rules";

type Action = "left" | "right" | "up" | "down" | "jump" | "attack" | "dodge";
const BINDINGS: Record<string, Action> = {
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
  Space: "jump", KeyZ: "jump", KeyX: "attack", KeyK: "attack", ShiftLeft: "dodge", ShiftRight: "dodge",
};

function useArena<S extends { outcome?: Outcome }>(
  initial: () => S, step: (state: S, dt: number, input: Controls) => S,
  finish: GameProps["finish"], boss: boolean, impactScore: (state: S) => number, onImpact?: () => void,
) {
  const [armed, setArmed] = useState(false);
  const [frame, setFrame] = useState(initial);
  const state = useRef(frame);
  const keys = useRef(new Map<string, Action>());
  const actions = useRef({ jump: false, attack: false, dodge: false });
  const stage = useRef<HTMLDivElement>(null);

  const press = (action: Action, source: string) => {
    if (!armed || keys.current.has(source)) return;
    keys.current.set(source, action);
    if (action === "jump" || action === "attack" || action === "dodge") actions.current[action] = true;
  };
  const release = (source: string) => { keys.current.delete(source); };

  useEffect(() => {
    if (!armed) return;
    stage.current?.focus({ preventScroll: true });
    const reset = () => { keys.current.clear(); actions.current = { jump: false, attack: false, dodge: false }; };
    const down = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLButtonElement && e.code === "Space") return;
      let action = BINDINGS[e.code];
      if (boss && action === "jump") action = "dodge";
      if (!boss && action === "up") action = "jump";
      if (!action || (boss && action === "attack") || (!boss && (action === "dodge" || action === "down"))) return;
      e.preventDefault();
      if (e.repeat || keys.current.has(e.code)) return;
      keys.current.set(e.code, action);
      if (action === "jump" || action === "attack" || action === "dodge") actions.current[action] = true;
    };
    const up = (e: KeyboardEvent) => { keys.current.delete(e.code); };
    document.addEventListener("keydown", down);
    document.addEventListener("keyup", up);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("blur", reset);
    let id: number, last = performance.now(), elapsed = 0;
    const delta = 1 / 120;
    const loop = (now: number) => {
      elapsed = document.hidden ? 0 : Math.min(.072, elapsed + Math.max(0, (now - last) / 1000));
      last = now;
      while (elapsed >= delta && !state.current.outcome) {
        const held = [...keys.current.values()];
        const control = {
          ...NEUTRAL, ...actions.current,
          x: Number(held.includes("right")) - Number(held.includes("left")),
          y: Number(held.includes("down")) - Number(held.includes("up")),
        };
        const next = step(state.current, delta, control);
        if (impactScore(next) > impactScore(state.current)) onImpact?.();
        state.current = next;
        actions.current = { jump: false, attack: false, dodge: false };
        elapsed -= delta;
      }
      setFrame(state.current);
      if (state.current.outcome) finish(state.current.outcome);
      else id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("keydown", down);
      document.removeEventListener("keyup", up);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [armed, boss, finish, step, impactScore, onImpact]);

  return { frame, armed, arm: () => setArmed(true), stage, press, release };
}

const MOVE_GLYPH = { up: "▲", left: "◀", down: "▼", right: "▶" };
const PAD_POSITION = { up: "col-start-2 row-start-1", left: "col-start-1 row-start-2", down: "col-start-2 row-start-2", right: "col-start-3 row-start-2" };
const ACTION_LABEL = { jump: "Jump", attack: "Strike", dodge: "Dodge" };
type InputSource = Pick<ReturnType<typeof useArena>, "press" | "release" | "armed">;

function Control({ action, inputs, dpad = false }: { action: Action; inputs: InputSource; dpad?: boolean }) {
  const direction = action in MOVE_GLYPH;
  const label = direction ? `Move ${action}` : ACTION_LABEL[action as keyof typeof ACTION_LABEL];
  const key = (e: ReactKeyboardEvent<HTMLButtonElement>, hold: boolean) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (hold) inputs.press(action, `key-${action}`);
    else inputs.release(`key-${action}`);
  };
  return <button type="button" aria-label={label} data-arena-control={action}
    disabled={!inputs.armed} onKeyDown={e => key(e, true)} onKeyUp={e => key(e, false)}
    onBlur={() => inputs.release(`key-${action}`)}
    onPointerDown={e => {
      if (e.button !== 0) return;
      if (e.pointerType === "touch") e.preventDefault();
      if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
      inputs.press(action, `ptr-${e.pointerId}`);
    }}
    onPointerUp={e => inputs.release(`ptr-${e.pointerId}`)}
    onPointerCancel={e => inputs.release(`ptr-${e.pointerId}`)}
    onLostPointerCapture={e => inputs.release(`ptr-${e.pointerId}`)}
    onClick={e => {
      if (e.detail || direction) return;
      inputs.press(action, `click-${action}`); inputs.release(`click-${action}`);
    }}
    className={`${direction ? paperButton : primary} min-w-11 !touch-none select-none disabled:cursor-default ${dpad && direction ? PAD_POSITION[action as keyof typeof PAD_POSITION] : ""}`}>
    {direction ? MOVE_GLYPH[action as keyof typeof MOVE_GLYPH] : label}
  </button>;
}

function ControlsBar({ boss, inputs }: { boss: boolean; inputs: InputSource }) {
  return <div className="duel-turn flex flex-wrap items-center justify-between gap-2 px-2 py-2 sm:px-3">
    <div className={boss ? "grid shrink-0 grid-cols-3 gap-1" : "flex shrink-0 gap-1"} role="group" aria-label="Movement">
      {(boss ? ["up", "left", "down", "right"] as const : ["left", "right"] as const)
        .map(action => <Control key={action} action={action} inputs={inputs} dpad={boss} />)}
    </div>
    <p className="hidden flex-1 px-2 text-center text-base leading-tight sm:block">
      {boss ? "WASD / Arrows to move · Space to dodge" : "A / D to move · Space to jump · X to strike"}
    </p>
    <div className="flex gap-1" role="group" aria-label="Actions">
      {(boss ? ["dodge"] as const : ["jump", "attack"] as const)
        .map(action => <Control key={action} action={action} inputs={inputs} />)}
    </div>
    <p className="basis-full text-center text-base leading-tight sm:hidden">
      {boss ? "WASD / Arrows + Space" : "A / D · Space · X"}
    </p>
  </div>;
}

function ArenaUI({ children, boss = false, inputs, duck, fish, taunt, callout, stats }: {
  children: ReactNode; boss?: boolean; inputs: ReturnType<typeof useArena>;
  duck: boolean; fish: string; taunt: string; callout: string; stats: ReactNode;
}) {
  return <div className="duel-note" data-arena-active={inputs.armed || undefined} tabIndex={-1} ref={inputs.stage}>
    <div className="grid grid-cols-2 gap-x-2 px-2 py-1.5 text-lg leading-none sm:px-4">
      {stats}
    </div>
    <div className="duel-film-picture bg-[#182b36]">
      {children}
      {!inputs.armed && <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="duel-note duel-tape pointer-events-auto relative grid justify-items-center gap-1 px-3 py-2 text-center sm:px-6">
          <span className="text-base leading-tight tracking-wider text-[#5b3829]">YOU <span className="mx-1">VS</span> {duck ? "DUCK" : "KOI"}</span>
          <button type="button" data-duel-focus className={primary} onClick={inputs.arm}>{boss ? "Start star hunt" : "Start fight"}</button>
        </div>
      </div>}
    </div>
    <div className="grid gap-x-3 gap-y-1 px-2 py-2 sm:grid-cols-[1.18fr_1fr] sm:px-3">
      <Speech species={fish}>{taunt}</Speech>
      <p role="status" className="self-center text-lg leading-tight text-[#244f43]">{callout}</p>
    </div>
    <ControlsBar boss={boss} inputs={inputs} />
  </div>;
}

function ArenaFish({ id, facing, gear }: { id: string; facing: -1 | 1; gear?: string }) {
  return <g transform={`scale(${facing * .86} .86) translate(-120 -143)`}><FishMesh id={id} gear={gear} /></g>;
}

function Combatant({ body, species, gear }: { body: Fighter; species?: string; gear?: string }) {
  const rival = Boolean(species);
  const phase = swingPhase(body, rival ? "fish" : "player");
  return <g transform={`translate(${body.x} ${body.y})`} data-arena-actor={rival ? "fish" : "player"}
    data-x={body.x.toFixed(2)} data-y={body.y.toFixed(2)} data-facing={body.facing}
    data-windup={phase === "windup" || undefined} data-stun={body.stun > 0 || undefined}>
    {body.grounded && <ellipse cy="1" rx={rival ? 49 : 26} ry="6" fill="#1d3c39" opacity=".59" />}
    {phase === "windup" && <g transform={`scale(${body.facing} 1)`} fill="none" stroke={rival ? "#fcb2a0" : "#ffdb80"} strokeWidth="4" strokeDasharray="9 8">
      <path d={rival ? "M22-92Q110-89 113-37 107-12 45-11" : "M21-82Q78-82 90-40 82-16 38-13"} />
    </g>}
    <g opacity={body.stun > 0 ? .69 : 1}>
      {species ? <ArenaFish facing={body.facing} id={species} gear={gear} /> : <Angler facing={body.facing} />}
    </g>
    {phase === "hit" && <g transform={`scale(${body.facing} 1)`} fill={rival ? "#ffd0b3" : "#ffefb3"}>
      <path d={rival ? "M27-94Q151-89 107-26l-46 10 33-24q23-36-67-54Z" : "M28-81Q116-77 83-27l-43 12 32-25q19-30-44-41Z"} />
      <path d="m62-78 8 8 19 2-18 4-5 9-3-10-12-5 12-1Z" />
    </g>}
  </g>;
}

const fighterImpact = (s: ReturnType<typeof createFight>) => s.player.damage + s.fish.damage;
const bossImpact = (s: Boss) => s.hits;

export function PlatformFighter({ fish, finish, advantage, arenaLight = DEFAULT_LIGHT, onImpact, heldGear }: GameProps) {
  const duck = fish.id === "glitchy_duck";
  const inputs = useArena(() => createFight(duck, advantage === "extra_life", advantage === "slow_ai" ? SLOW_AI_RATE : 1), stepFight, finish, false, fighterImpact, onImpact);
  const { frame: s, armed } = inputs;
  const telegraph = swingPhase(s.fish, "fish") === "windup";
  const callout = !armed ? "Knock the rival into the water. Jump again in the air to recover."
    : telegraph ? "Incoming strike! Jump clear or hit first."
    : s.player.stun > 0 ? "Launched! Steer back and save your air jump."
    : "Build damage to launch the fish farther.";
  return <ArenaUI inputs={inputs} duck={duck} fish={fish.name} callout={callout}
    taunt={!armed ? (duck ? "QUACK. Fight mode loaded." : "I’ve waited a lifetime for this.") :
      s.fish.stun > 0 ? "That one actually landed!" : telegraph ? "Try and stay on your pad!" : "Can you keep your footing?"}
    stats={<>
      <span><small className="block text-sm leading-tight tracking-wider text-[#315a4f]">P1 · ANGLER</small>
        <strong className="text-2xl leading-none" aria-label={`Your damage ${s.player.damage} percent`}>{s.player.damage}%</strong>
        {advantage === "extra_life" && <span className="ml-2">{s.lives} {s.lives === 1 ? "life" : "lives"} left</span>}</span>
      <span className="text-right"><small className="block text-sm leading-tight tracking-wider text-[#744133]">P2 · {fish.name.toUpperCase()}</small>
        <strong className="text-2xl leading-none" aria-label={`Fish damage ${s.fish.damage} percent`}>{s.fish.damage}%</strong></span>
    </>}>
    <ArenaScenery mode="fighter" light={arenaLight}>
      <Combatant body={s.player} /><Combatant body={s.fish} species={fish.id} gear={heldGear} />
    </ArenaScenery>
  </ArenaUI>;
}

function Star({ spot, index }: { spot: Point; index: number }) {
  return <g transform={`translate(${spot.x} ${spot.y})`} data-arena-star={index} data-x={spot.x} data-y={spot.y}>
    <circle cy="-7" r="23" fill="#fddb7b" opacity=".24" />
    <ellipse cy="7" rx="17" ry="6" fill="#386659" opacity=".63" />
    <path d="m0-28 5 13 15 1-11 9 4 15L0 2l-13 8 4-15-11-9 15-1Z" fill="#ffda79" stroke="#5e471e" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="m0-28 0 17 20-3-15-1ZM0-11l13 21L0 2l-13 8Z" fill="#e3a753" />
    <path d="m-7-13 7-15 3 12L0-11Z" fill="#fff3b4" />
  </g>;
}

function Hazards({ state }: { state: Boss }) {
  const endpoint = chargeEnd(state);
  return <>
    {state.phase === "waveTell" && <g fill="none" stroke="#fff1ae">
      <circle cx={state.fish.x} cy={state.fish.y} r={42 + state.elapsed * 47} strokeWidth="4" strokeDasharray="10 8" />
      <circle cx={state.fish.x} cy={state.fish.y} r="42" strokeWidth="3" opacity=".65" />
    </g>}
    {waveRadii(state).map((r, i) => <g key={i} fill="none" data-wave-radius={r.toFixed(1)}>
      <circle cx={state.fish.x} cy={state.fish.y} r={r} stroke="#c0eff3" opacity=".38" strokeWidth="27" />
      <circle cx={state.fish.x} cy={state.fish.y} r={r} stroke="#e8ffff" opacity=".92" strokeWidth="4" strokeDasharray="25 9 5 9" />
    </g>)}
    {state.phase === "chargeTell" && <g fill="none" strokeLinecap="round">
      <path d={`M${state.fish.x} ${state.fish.y} ${endpoint.x} ${endpoint.y}`} stroke="#8b4c4a" strokeWidth="90" opacity=".52" />
      <path d={`M${state.fish.x} ${state.fish.y} ${endpoint.x} ${endpoint.y}`} stroke="#ffccae" strokeWidth="4" strokeDasharray="16 11" />
      <circle cx={endpoint.x} cy={endpoint.y} r="24" stroke="#ffddaf" strokeWidth="3" />
    </g>}
    {state.phase === "charge" && <g transform={`translate(${state.fish.x} ${state.fish.y}) rotate(${Math.atan2(state.direction.y, state.direction.x) * 180 / Math.PI})`}>
      <path d="M-108-18-16-37 55-8 55 8-29 48-94 26-28 13-131 7-25-3Z" fill="#d2f8ee" opacity=".72" />
    </g>}
  </>;
}

export function StarBoss({ fish, finish, advantage, arenaLight = DEFAULT_LIGHT, onImpact, heldGear }: GameProps) {
  const duck = fish.id === "glitchy_duck";
  const inputs = useArena(() => createBoss(advantage === "extra_life", advantage === "slow_ai" ? SLOW_AI_RATE : 1), stepBoss, finish, true, bossImpact, onImpact);
  const { frame: s, armed } = inputs;
  const bark = s.phase === "waveTell" ? "Here comes the swell!" : s.phase === "chargeTell" ? "Clear the lane!" : duck ? "STAR HANDOVER: DENIED." : "Those stars are mine.";
  const callout = !armed ? `Collect ${STAR_TARGET} stars before taking ${s.hitLimit} hits.` : s.phase === "waveTell" ? "Splash wave incoming. Dodge through the ring."
    : s.phase === "chargeTell" ? "Charge locked. Step out of the marked lane." : s.invulnerable ? "Take a breath. You're briefly protected after a hit."
    : s.dodgeCooldown > 0 ? "Dodge recharging. Keep moving." : "Dodge ready. Grab the glowing stars.";
  return <ArenaUI inputs={inputs} duck={duck} boss fish={fish.name} callout={callout} taunt={bark}
    stats={<>
      <span><small className="block text-sm leading-tight tracking-wider text-[#315a4f]">STAR CACHE</small>
        <strong className="text-2xl leading-none" aria-label={`${s.collected} of ${STAR_TARGET} stars`}>✦ {s.collected} / {STAR_TARGET}</strong></span>
      <span className="text-right"><small className="block text-sm leading-tight tracking-wider text-[#744133]">HITS LEFT</small>
        <strong className="text-2xl leading-none" aria-label={`${s.hitLimit - s.hits} hits left`}>{s.hitLimit - s.hits} / {s.hitLimit}</strong></span>
    </>}>
    <ArenaScenery mode="boss" light={arenaLight}>
      <g data-boss-phase={s.phase} data-boss-hits={s.hits}><Hazards state={s} /></g>
      {s.stars.map(index => <Star key={index} index={index} spot={starPoint(index)} />)}
      <g transform={`translate(${s.fish.x} ${s.fish.y})`} data-arena-actor="fish" data-x={s.fish.x.toFixed(2)} data-y={s.fish.y.toFixed(2)}>
        <ellipse rx="63" ry="14" fill="#214e47" opacity=".58" />
        <g transform="scale(1.22)"><ArenaFish id={fish.id} facing={s.fishFacing} gear={heldGear} /></g>
      </g>
      <g transform={`translate(${s.player.x} ${s.player.y})`} data-arena-actor="player"
        data-x={s.player.x.toFixed(2)} data-y={s.player.y.toFixed(2)} data-boss-dodge={s.dodge > 0 || undefined}>
        <ellipse rx="23" ry="7" fill="#214e47" opacity=".6" />
        {(s.dodge > 0 || s.invulnerable > 0) && <ellipse cy="-22" rx="28" ry="41" stroke="#e7f9e5" strokeWidth="3" strokeDasharray="8 5" fill="#d5fbf5" fillOpacity=".17" />}
        <g transform="scale(.7)" opacity={s.invulnerable > 0 ? .67 : 1}><Angler facing={s.facing} /></g>
      </g>
    </ArenaScenery>
  </ArenaUI>;
}
