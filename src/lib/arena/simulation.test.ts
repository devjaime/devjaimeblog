import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LEVEL } from "./level.ts";
import type { MatchEvent } from "./rules.ts";
import { createSimulation, type Roster } from "./simulation.ts";

/** Small deterministic PRNG so simulated matches are reproducible. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const botsOnly: Roster[] = [
  { id: "b1", name: "B1", team: "blue", role: "attack" },
  { id: "b2", name: "B2", team: "blue", role: "attack" },
  { id: "b3", name: "B3", team: "blue", role: "defend" },
  { id: "r1", name: "R1", team: "red", role: "attack" },
  { id: "r2", name: "R2", team: "red", role: "attack" },
  { id: "r3", name: "R3", team: "red", role: "defend" },
];

function playMatch(seed: number, minutes: number) {
  const events: MatchEvent[] = [];
  const sim = createSimulation({ roster: botsOnly, random: seeded(seed), hooks: { events: (e) => events.push(...e) } });
  const travelled = new Map(sim.fighters.map((f) => [f.id, 0]));
  const dt = 1 / 30;
  for (let i = 0; i < minutes * 60 * 30 && !sim.match.winner; i++) {
    const before = sim.fighters.map((f) => ({ ...f.pos }));
    sim.step(dt);
    sim.fighters.forEach((f, k) => {
      const p = before[k];
      if (p && f.alive) travelled.set(f.id, (travelled.get(f.id) ?? 0) + Math.hypot(f.pos.x - p.x, f.pos.z - p.z));
    });
  }
  return { sim, events, travelled };
}

describe("bot-only match", () => {
  for (const seed of [1, 7, 42]) {
    it(`plays real capture-the-flag (seed ${seed})`, () => {
      const { sim, events, travelled } = playMatch(seed, 12);
      const captures = events.filter((e) => e.type === "captured").length;
      const kills = sim.fighters.reduce((n, f) => n + f.kills, 0);
      assert.ok(events.some((e) => e.type === "taken"), "nobody ever took a flag");
      assert.ok(captures >= 1, `no captures in 12 minutes (events: ${events.length})`);
      assert.ok(kills >= 5, `only ${kills} kills`);
      for (const [id, metres] of travelled) assert.ok(metres > 150, `${id} only moved ${metres.toFixed(0)} m`);
    });
  }

  it("keeps everyone inside the arena and on walkable ground", () => {
    const { sim } = playMatch(3, 4);
    const { minX, maxX, minZ, maxZ } = LEVEL.bounds;
    for (const f of sim.fighters) {
      assert.ok(f.pos.x > minX && f.pos.x < maxX && f.pos.z > minZ && f.pos.z < maxZ, `${f.id} left the arena`);
      assert.ok(f.pos.y >= 0 && f.pos.y < 4, `${f.id} is at height ${f.pos.y}`);
    }
  });
});

describe("player in the simulation", () => {
  it("moves with input and fires on cooldown", () => {
    const sim = createSimulation({ random: seeded(9) });
    const player = sim.fighters.find((f) => f.isPlayer);
    assert.ok(player);
    const startZ = player.pos.z;
    for (let i = 0; i < 30; i++) sim.step(1 / 30, { wishX: 0, wishZ: -1, jump: false });
    assert.ok(startZ - player.pos.z > 5, "player did not move forward");
    const eye = { x: player.pos.x, y: player.pos.y + 1.6, z: player.pos.z };
    const dir = { x: 0, y: 0, z: -1 };
    assert.equal(sim.playerFire(eye, dir, eye), true);
    assert.equal(sim.playerFire(eye, dir, eye), false);
  });
});
