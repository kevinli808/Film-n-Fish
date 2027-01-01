import type { Outcome } from "../rules";

export type Point = { x: number; y: number };
export type Controls = { x: number; y: number; jump: boolean; attack: boolean; dodge: boolean };
export const NEUTRAL: Controls = { x: 0, y: 0, jump: false, attack: false, dodge: false };
export const FIELD = { width: 960, height: 490 };
export const PLATFORMS = [
  { x: 165, right: 795, y: 332 },
  { x: 76, right: 221, y: 248 },
  { x: 385, right: 575, y: 214 },
  { x: 739, right: 884, y: 248 },
] as const;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(v, b));
const approach = (v: number, goal: number, step: number) => v < goal ? Math.min(goal, v + step) : Math.max(goal, v - step);
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const sign = (n: number): -1 | 1 => n < 0 ? -1 : 1;

export type Fighter = Point & {
  vx: number; vy: number; facing: -1 | 1; damage: number; grounded: boolean; air: boolean;
  stun: number; cooldown: number; swing: number; connected: boolean;
};
export type Fight = { player: Fighter; fish: Fighter; time: number; think: number; evade: number; nextEvade: number; accent: "koi" | "duck"; lives: number; aiRate: number; outcome?: Outcome };
const fighter = (x: number, facing: -1 | 1): Fighter =>
  ({ x, y: PLATFORMS[0].y, vx: 0, vy: 0, facing, damage: 0, grounded: true, air: true, stun: 0, cooldown: 0, swing: 0, connected: false });

const ARENA_AI_RATE = .94;
export const createFight = (duck = false, extraLife = false, rate = 1): Fight =>
  ({ player: fighter(325, 1), fish: fighter(635, -1), time: 0, think: .48, evade: 0, nextEvade: .9, accent: duck ? "duck" : "koi", lives: extraLife ? 2 : 1, aiRate: ARENA_AI_RATE * rate });

const ATTACK = {
  player: { len: .30, opens: .19, closes: .065, reach: 98, cooldown: .58, damage: 17 },
  fish: { len: .48, opens: .21, closes: .065, reach: 115, cooldown: .91, damage: 21 },
};
type Side = keyof typeof ATTACK;
export function swingPhase(body: Fighter, side: Side) {
  const a = ATTACK[side];
  return body.swing > a.opens ? "windup" : body.swing > a.closes ? "hit" : "off";
}
export const launchPower = (damage: number) => Math.min(900, 218 + damage * 3.65);

function stepFighter(body: Fighter, side: Side, dt: number, input: Pick<Controls, "x" | "jump" | "attack">, rate = 1): Fighter {
  const b = { ...body };
  b.cooldown = Math.max(0, b.cooldown - dt * rate);
  b.swing = Math.max(0, b.swing - dt * rate);
  b.stun = Math.max(0, b.stun - dt);
  if (b.stun === 0) {
    // Windup fixes attack direction; the fish cannot snap its hitbox behind itself.
    if (input.x && b.swing === 0) b.facing = sign(input.x);
    const speed = side === "player" ? 300 : 278;
    const sluggish = b.swing > 0 ? .48 : 1;
    const lunging = side === "fish" && b.swing > ATTACK.fish.closes && b.swing <= ATTACK.fish.opens + .045;
    b.vx = approach(b.vx, (lunging ? b.facing * 456 : input.x * speed * sluggish) * rate, (lunging ? 3930 : b.grounded ? 2580 : 1470) * dt);
    if (input.jump && (b.grounded || b.air)) {
      if (!b.grounded) b.air = false;
      b.vy = b.grounded ? -538 : side === "fish" ? -535 : -475;
      b.grounded = false;
    }
    if (input.attack && b.cooldown === 0) {
      b.swing = ATTACK[side].len;
      b.cooldown = ATTACK[side].cooldown;
      b.connected = false;
    }
  }
  b.vy += 1270 * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.grounded = false;
  if (b.vy >= 0) {
    const land = PLATFORMS.find(p => body.y <= p.y + .25 && b.y >= p.y && b.x >= p.x && b.x <= p.right);
    if (land) {
      b.y = land.y;
      b.vy = 0;
      b.grounded = b.air = true;
    }
  }
  return b;
}

function covers(a: Fighter, b: Fighter, side: Side) {
  const dx = (b.x - a.x) * a.facing;
  return !a.connected && swingPhase(a, side) === "hit" && dx >= -17 && dx <= ATTACK[side].reach &&
    Math.abs(a.y - b.y) < (side === "fish" ? 64 : 72);
}

function knock(body: Fighter, from: Fighter, side: Side) {
  body.damage += ATTACK[side].damage;
  body.vx = from.facing * launchPower(body.damage);
  body.vy = -205 - Math.min(220, body.damage * 1.25);
  body.swing = 0;
  body.stun = .13 + Math.min(.27, body.damage * .002);
  body.grounded = false;
}

export function stepFight(state: Fight, dt: number, input: Controls): Fight {
  if (state.outcome) return state;
  const { player: p, fish: f } = state;
  const time = state.time + dt;
  const dx = p.x - f.x;
  const edge = f.x < 193 || f.x > 767;
  const recovering = !f.grounded && (f.y > 302 || f.x < 150 || f.x > 810) && edge;
  const close = Math.abs(dx) < 125 && Math.abs(p.y - f.y) < 75;
  let think = state.think - dt * state.aiRate;
  let evade = Math.max(0, state.evade - dt);
  let nextEvade = state.nextEvade;
  let ai: Pick<Controls, "x" | "jump" | "attack"> = {
    x: recovering ? sign(480 - f.x) : evade ? -sign(dx) : Math.abs(dx) > 78 ? sign(dx) : 0,
    jump: recovering && (f.vy > 20 || f.y > 345) && f.y < 481 && f.air && f.stun <= dt,
    attack: false,
  };
  if (!recovering && !evade && time >= nextEvade && f.stun <= dt && f.swing === 0 &&
      p.swing > .19 && Math.abs(dx) < 125 && f.grounded && !edge && Math.abs(p.y - f.y) < 61) {
    evade = .24;
    nextEvade = time + (state.accent === "duck" ? 1.28 : 1.08) / state.aiRate;
    ai = { x: -sign(dx), jump: true, attack: false };
    think = .22;
  } else if (think <= 0 && !recovering && !evade && f.stun <= dt && f.swing === 0) {
    const inLungeRange = Math.abs(dx) < 165 && Math.abs(p.y - f.y) < 62;
    ai = {
      x: inLungeRange ? sign(dx) : ai.x,
      jump: f.grounded && p.y < f.y - 75 && Math.abs(dx) < 240,
      attack: (close || inLungeRange) && f.cooldown <= dt,
    };
    think = ai.attack ? .37 : .10 + (state.accent === "duck" ? .025 : .06);
  }
  // Turn before firing, even when the rival is within the distance at which the AI normally brakes.
  const recoveringBody = recovering && ai.jump ? { ...f, vx: sign(480 - f.x) * 251 } : f;
  const fish = stepFighter(recoveringBody, "fish", dt, ai, recovering ? 1 : state.aiRate);
  const player = stepFighter(p, "player", dt, input);
  const landedPlayer = covers(player, fish, "player");
  const landedFish = covers(fish, player, "fish");
  if (landedPlayer) { player.connected = true; knock(fish, player, "player"); }
  if (landedFish) { fish.connected = true; knock(player, fish, "fish"); }
  const out = (b: Fighter) => b.y > 513 || b.x < -64 || b.x > 1024;
  if (out(player) && !out(fish) && state.lives > 1) {
    const respawnX = fish.x < 480 ? 640 : 320;
    return { ...state, player: fighter(respawnX, sign(fish.x - respawnX)), fish, time, think: Math.max(.75, think), evade, nextEvade, lives: state.lives - 1 };
  }
  const outcome = out(player) ? out(fish) ? "draw" : "loss" : out(fish) ? "win" : undefined;
  return { ...state, player, fish, time, think, evade, nextEvade, outcome };
}

const CENTER = { x: 480, y: 301 };
const RAD = { x: 358, y: 140 };
export const STAR_TARGET = 6;
const STAR_SITES = [
  { x: 247, y: 342 }, { x: 722, y: 291 }, { x: 293, y: 239 },
  { x: 640, y: 379 }, { x: 325, y: 387 }, { x: 605, y: 212 },
];

export type BossPhase = "rest" | "waveTell" | "wave" | "chargeTell" | "charge";
export type Boss = {
  player: Point; fish: Point; facing: -1 | 1; fishFacing: -1 | 1; phase: BossPhase;
  elapsed: number; time: number; cycle: number; direction: Point; invulnerable: number;
  dodge: number; dodgeVector: Point; dodgeCooldown: number;
  collected: number; hits: number; hitLimit: number; aiRate: number; stars: number[]; nextStar: number; starDelay: number; outcome?: Outcome;
};
export const createBoss = (extraLife = false, rate = 1): Boss => ({
  player: { x: 311, y: 326 }, fish: { x: 622, y: 259 }, facing: 1, fishFacing: -1,
  phase: "rest", elapsed: 0, time: 0, cycle: 0, direction: { x: -1, y: 0 },
  invulnerable: 0, dodge: 0, dodgeVector: { x: 1, y: 0 }, dodgeCooldown: 0,
  collected: 0, hits: 0, hitLimit: extraLife ? 4 : 3, aiRate: ARENA_AI_RATE * rate, stars: [0], nextStar: 1, starDelay: 0,
});
const normalized = (x: number, y: number): Point => {
  const len = Math.hypot(x, y) || 1;
  return { x: x / len, y: y / len };
};
function padClamp(p: Point): Point {
  const len = Math.hypot((p.x - CENTER.x) / RAD.x, (p.y - CENTER.y) / RAD.y);
  return len > 1 ? { x: CENTER.x + (p.x - CENTER.x) / len, y: CENTER.y + (p.y - CENTER.y) / len } : p;
}
function advance(p: Point, d: Point, speed: number, dt: number) {
  return padClamp({ x: p.x + d.x * speed * dt, y: p.y + d.y * speed * dt });
}
export const starPoint = (index: number) => STAR_SITES[index];
export const waveRadii = (s: Boss) => s.phase === "wave" ? [s.elapsed, s.elapsed - .29]
  .filter(t => t >= 0).map(t => 38 + t * 300).filter(radius => radius < 388) : [];

export function stepBoss(state: Boss, dt: number, input: Controls): Boss {
  if (state.outcome) return state;
  const aiDt = dt * state.aiRate;
  const s = { ...state, time: state.time + dt, elapsed: state.elapsed + aiDt };
  const axes = normalized(input.x, input.y);
  s.dodgeCooldown = Math.max(0, s.dodgeCooldown - dt);
  s.dodge = Math.max(0, s.dodge - dt);
  s.invulnerable = Math.max(0, s.invulnerable - dt);
  if (input.dodge && !s.dodgeCooldown) {
    s.dodge = .22;
    s.dodgeCooldown = .94;
    s.dodgeVector = input.x || input.y ? axes : { x: s.facing, y: 0 };
  }
  if (input.x) s.facing = sign(input.x);
  s.player = advance(s.player, s.dodge ? s.dodgeVector : axes, s.dodge ? 605 : 282, dt);
  if (s.phase === "rest") {
    const aim = normalized(s.player.x - s.fish.x, s.player.y - s.fish.y);
    if (distance(s.player, s.fish) > 121) s.fish = advance(s.fish, aim, 109, aiDt);
    if (Math.abs(aim.x) > .08) s.fishFacing = sign(aim.x);
    if (s.elapsed > (s.cycle === 0 ? .92 : .62)) {
      s.phase = s.cycle % 2 === 0 ? "waveTell" : "chargeTell";
      s.direction = aim;
      s.elapsed = 0;
    }
  } else if (s.phase === "waveTell" && s.elapsed > .71) {
    s.phase = "wave"; s.elapsed = 0;
  } else if (s.phase === "chargeTell" && s.elapsed > .81) {
    s.phase = "charge"; s.elapsed = 0;
  } else if ((s.phase === "wave" && s.elapsed > 1.47) || (s.phase === "charge" && s.elapsed > .68)) {
    s.phase = "rest"; s.elapsed = 0; s.cycle++;
  }
  if (s.phase === "charge") s.fish = advance(s.fish, s.direction, 631, aiDt);
  const gap = distance(s.player, s.fish);
  const contact = (s.phase === "charge" && gap < 54) ||
    waveRadii(s).some(radius => Math.abs(gap - radius) < 14);
  if (contact && !s.invulnerable && !s.dodge) {
    s.hits++;
    s.invulnerable = 1.12;
  }
  s.starDelay = Math.max(0, s.starDelay - dt);
  if (s.stars.length === 0 && s.starDelay === 0 && s.nextStar < STAR_SITES.length) s.stars = [s.nextStar++];
  const found = s.stars.find(index => distance(s.player, starPoint(index)) < 32);
  if (found !== undefined && s.hits < s.hitLimit) {
    s.stars = s.stars.filter(index => index !== found);
    s.starDelay = .38;
    s.collected++;
  }
  if (s.hits >= s.hitLimit) s.outcome = "loss";
  else if (s.collected >= STAR_TARGET) s.outcome = "win";
  return s;
}

export const chargeEnd = (s: Boss) => advance(s.fish, s.direction, 631, .68);
