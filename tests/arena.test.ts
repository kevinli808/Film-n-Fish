import { describe, expect, it } from "vitest";
import {
  createBoss, createFight, launchPower, NEUTRAL, STAR_TARGET, starPoint, stepBoss, stepFight, waveRadii,
} from "../src/app/duels/arena/simulation";

const tick = 1 / 120;

describe("Starfall fighter", () => {
  it("builds knockback from damage, and a jump can only be followed by one air jump", () => {
    expect(launchPower(100)).toBeGreaterThan(launchPower(25));
    const grounded = createFight();
    const first = stepFight(grounded, tick, { ...NEUTRAL, jump: true });
    expect(first.player.vy).toBeLessThan(0);
    expect(first.player.air).toBe(true);
    const second = stepFight(first, tick, { ...NEUTRAL, jump: true });
    expect(second.player.air).toBe(false);
    const third = stepFight(second, tick, { ...NEUTRAL, jump: true });
    expect(third.player.vy).toBeGreaterThan(second.player.vy);
  });

  it("lets the fish spend its air jump to recover toward a lily pad", () => {
    const state = createFight();
    state.fish = { ...state.fish, x: 869, y: 379, vx: 350, vy: 160, grounded: false };
    const next = stepFight(state, tick, NEUTRAL);
    expect(next.fish.vx).toBeLessThan(0);
    expect(next.fish.vy).toBeLessThan(0);
    expect(next.fish.air).toBe(false);
  });
  it("respawns exactly once after a ring-out with an extra life", () => {
    const next = stepFight({ ...createFight(false, true), player: { ...createFight().player, y: 520 } }, tick, NEUTRAL);
    expect(next.outcome).toBeUndefined();
    expect(next.lives).toBe(1);
    expect(next.player.grounded).toBe(true);
    expect(stepFight({ ...next, player: { ...next.player, y: 520 } }, tick, NEUTRAL).outcome).toBe("loss");
  });

  it("loses by ring-out if idle and can win with attacks and recovery", () => {
    let idle = createFight();
    for (let i = 0; i < 1500 && !idle.outcome; i++) idle = stepFight(idle, tick, NEUTRAL);
    expect(idle.outcome).toBe("loss");
    expect(idle.player.damage).toBeGreaterThan(0);
    let active = createFight();
    for (let i = 0; i < 2400 && !active.outcome; i++) {
      const { player: p, fish: f } = active;
      const dx = f.x - p.x;
      const recovery = !p.grounded && p.vy > 28 && (p.x < 197 || p.x > 763 || p.y > 337);
      const x = recovery ? Math.sign(480 - p.x) : Math.abs(dx) > 82 || p.facing !== Math.sign(dx) ? Math.sign(dx) : 0;
      active = stepFight(active, tick, {
        ...NEUTRAL, x,
        jump: recovery || p.grounded && f.y < p.y - 72 && Math.abs(dx) < 129,
        attack: Math.abs(dx) < 100 && Math.abs(f.y - p.y) < 68 && p.facing === Math.sign(dx) && p.cooldown === 0,
      });
    }
    expect(active.outcome).toBe("win");
    expect(active.fish.damage).toBeGreaterThan(0);
  });
});

describe("Starfall boss", () => {
  it("delays attacks with Slow Current and allows a fourth hit with an extra life", () => {
    const normal = createBoss();
    const slowed = createBoss(false, .72);
    expect(stepBoss(slowed, tick, NEUTRAL).elapsed).toBeLessThan(stepBoss(normal, tick, NEUTRAL).elapsed);
    let state = createBoss(true);
    for (let i = 0; i < 2400 && !state.outcome; i++) state = stepBoss(state, tick, NEUTRAL);
    expect(state.hits).toBe(4);
    expect(state.outcome).toBe("loss");
  });
  it("telegraphs waves and charges and loses on the third hit", () => {
    let state = createBoss();
    const phases = new Set<string>();
    for (let i = 0; i < 1800 && !state.outcome; i++) {
      phases.add(state.phase);
      state = stepBoss(state, tick, NEUTRAL);
    }
    expect(phases).toEqual(new Set(["rest", "waveTell", "wave", "chargeTell", "charge"]));
    expect(state.hits).toBe(3);
    expect(state.outcome).toBe("loss");
  });

  it("lets a player dodge waves and step out of charges to collect the target", () => {
    let state = createBoss();
    for (let i = 0; i < 2300 && !state.outcome; i++) {
      const p = state.player;
      const target = state.stars.length ? starPoint(state.stars[0]) : p;
      let x = target.x - p.x, y = target.y - p.y;
      const vx = p.x - state.fish.x, vy = p.y - state.fish.y;
      const cross = state.direction.x * vy - state.direction.y * vx;
      const along = state.direction.x * vx + state.direction.y * vy;
      if ((state.phase === "charge" || state.phase === "chargeTell" && state.elapsed > .17) && Math.abs(cross) < 65 && along >= -50) {
        x = -state.direction.y * Math.sign(cross || 1);
        y = state.direction.x * Math.sign(cross || 1);
      }
      const dodge = waveRadii(state).some(r => Math.abs(r - Math.hypot(vx, vy)) < 20);
      state = stepBoss(state, tick, { ...NEUTRAL, x, y, dodge });
    }
    expect(state.collected).toBe(STAR_TARGET);
    expect(state.hits).toBeLessThan(3);
    expect(state.outcome).toBe("win");
  });
});
