import { useEffect, useRef, useState } from "react";
import type { AdvantageId, Creature } from "../save";
import { fishPace } from "../species";
import type { ArenaLight } from "./arena/Scenery";
import { SLOW_AI_RATE, boardResult, fishMove, markCell, type Board, type Outcome } from "./rules";
import { FilmTrack, primary, Speech } from "./duelMaterials";

export type GameProps = {
  fish: Creature;
  finish: (outcome: Outcome) => void;
  net: boolean;
  assist: boolean;
  holdToReel: boolean;
  advantage?: AdvantageId;
  arenaLight?: ArenaLight;
  onImpact?: () => void;
  heldGear?: string;
};

export function advanceReelMarker(marker: number, dt: number, reeling: boolean) {
  return Math.max(0, Math.min(1, marker + dt * (reeling ? 0.24 : -0.23)));
}

export function ReelMeter({ fish, finish, net, assist, holdToReel, advantage }: GameProps) {
  const held = useRef(false);
  const marker = useRef(0.5);
  const [frame, setFrame] = useState({ marker: 0.5, target: 0.54, bank: 0, time: 14 });
  const difficulty = fish.rarity === "legendary" ? 2 : fish.rarity === "rare" ? 1 : 0;
  const width = 0.30 - 0.06 * difficulty + (net ? 0.05 : 0) + (assist ? 0.08 : 0);
  const hold = 1.35 + 0.4 * difficulty;
  const current = fishPace(fish.id) * (advantage === "slow_ai" ? SLOW_AI_RATE : 1);
  const bump = () => { marker.current = Math.min(1, marker.current + 0.10); };
  const stop = () => { held.current = false; };

  useEffect(() => {
    let id: number, previous = performance.now(), elapsed = 0, bank = 0, stall = 0;
    const loop = (now: number) => {
      const dt = document.hidden ? 0 : Math.min(0.05, (now - previous) / 1000);
      previous = now;
      elapsed += dt;
      const target = 0.54 + 0.13 * Math.sin(elapsed * (1.35 + .25 * difficulty) * current);
      marker.current = advanceReelMarker(marker.current, dt, held.current && holdToReel);
      const inside = Math.abs(marker.current - target) <= width / 2;
      bank = Math.max(0, bank + dt * (inside ? 1 : -0.5));
      stall = inside ? 0 : stall + dt;
      setFrame({ marker: marker.current, target, bank: Math.min(1, bank / hold), time: Math.max(0, 14 - elapsed) });
      if (bank >= hold) finish("win");
      else if (stall >= 5 || elapsed >= 14) finish("loss");
      else id = requestAnimationFrame(loop);
    };
    window.addEventListener("blur", stop);
    id = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(id); window.removeEventListener("blur", stop); };
  }, [finish, holdToReel, width, difficulty, hold, current]);

  return <div className="grid gap-4">
    <p className="text-lg leading-tight">Keep the gold marker in the green zone to land the catch. {holdToReel ? "Tap or hold to move it right; release to let it drift back." : "Tap to move it right; let it drift back between taps."}</p>
    <div className="duel-turn flex justify-between gap-3 px-2 py-1.5 text-base leading-tight tracking-wider"><span>LINE TENSION</span><span>{Math.ceil(frame.time)}s</span></div>
    <FilmTrack>
      <div className="absolute inset-y-0 border-x-2 border-dashed border-[#254f3d] bg-[#8fa874]" style={{ left: `${100 * (frame.target - width / 2)}%`, width: `${100 * width}%` }} />
      <div data-reel-marker className="absolute inset-y-1 w-3 -translate-x-1/2 border-2 border-[#563416] bg-[#efb756]" style={{ left: `${100 * frame.marker}%` }} />
    </FilmTrack>
    <div className="grid gap-1">
      <span className="text-lg leading-none">Catch progress</span>
      <progress aria-label="Catch progress" value={frame.bank} max={1} className="h-3 w-full accent-[#527f4b]" />
    </div>
    <button className={`${primary} w-full touch-none select-none`} type="button" data-duel-focus
      onPointerDown={e => { if (e.button !== 0) return; if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId); held.current = true; bump(); }}
      onLostPointerCapture={stop} onPointerUp={stop} onPointerCancel={stop} onBlur={stop}
      onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) { held.current = true; bump(); } } }}
      onKeyUp={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); stop(); } }}
      onClick={e => { if (e.detail === 0) bump(); }}>REEL</button>
  </div>;
}

const TAUNTS = {
  common: ["Bet you can’t get three!", "That square looked tasty.", "I meant to do that."],
  rare: ["I can see where this is going.", "You’ll have to work for it.", "That was no accident."],
  legendary: ["The pond remembers every move.", "Read the ripples, angler.", "I have waited ages for this."],
};

export function TicTacToe({ fish, finish, advantage }: GameProps) {
  const pace = fishPace(fish.id);
  const [board, setBoard] = useState<Board>(() => Array(9).fill(null));
  const peek = advantage === "peek";
  const [plan, setPlan] = useState(() => peek ? fishMove(board, fish.rarity) : -1);
  const [thinking, setThinking] = useState(false);
  const { mark, line } = boardResult(board);
  const turns = board.filter(cell => cell === "O").length;
  useEffect(() => {
    if (mark) {
      finish(mark === "X" ? "win" : mark === "O" ? "loss" : "draw");
      return;
    }
    if (!thinking) return;
    const timer = window.setTimeout(() => {
      const next = markCell(board, plan >= 0 && !board[plan] ? plan : fishMove(board, fish.rarity), "O");
      setBoard(next);
      if (peek) setPlan(fishMove(next, fish.rarity));
      setThinking(false);
    }, 420 / pace);
    return () => window.clearTimeout(timer);
  }, [board, finish, fish.rarity, mark, thinking, plan, peek, pace]);

  return <div className="grid items-center gap-4 sm:grid-cols-[1fr_1.05fr]">
    <div className="space-y-3">
      <Speech species={fish.name}>{TAUNTS[fish.rarity][turns % 3]}</Speech>
      <p className="text-lg leading-tight">You’re X. Get three in a row before the fish does.</p>
      <p role="status" className="duel-turn px-2 py-1.5 text-xl leading-none">{mark ? (mark === "draw" ? "Draw!" : mark === "X" ? "Three in a row!" : "Fish wins!") : thinking ? "Fish is thinking…" : "Your turn"}</p>
      {!mark && !thinking && plan >= 0 && <p className="text-base font-bold">Fish Peek: row {Math.floor(plan / 3) + 1}, column {plan % 3 + 1}, unless you block it.</p>}
    </div>
    <div className="duel-board mx-auto grid w-full max-w-66 grid-cols-3" role="group" aria-label="Tic-tac-toe board">
      {board.map((cell, i) => <button key={i} type="button" data-duel-focus={i === 0 ? true : undefined}
        aria-label={`Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}: ${cell ?? "empty"}`}
        aria-disabled={Boolean(cell || thinking || mark)}
        className={`grid aspect-square min-h-11 place-items-center focus-visible:z-10 ${line.includes(i) ? "bg-[#e9c480]" : "hover:bg-[#f1dfb7]"} ${cell === "O" ? "text-[#913b2e]" : "text-[#234e3b]"}`}
        onClick={() => { if (!cell && !thinking && !mark) { setBoard(markCell(board, i, "X")); setThinking(true); } }}>
        {cell && <svg viewBox="0 0 48 48" className="size-10 sm:size-13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
          {cell === "X" ? <path d="M9 10q13 15 29 27M38 9 9 39" /> : <path d="M25 7C7 8 4 30 16 37c12 8 26-3 23-16C37 12 33 10 25 7Z" />}
        </svg>}
      </button>)}
    </div>
  </div>;
}
