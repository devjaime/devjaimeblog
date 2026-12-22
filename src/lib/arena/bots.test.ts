import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { chooseObjective, pickTarget } from "./bots.ts";
import { LEVEL, v } from "./level.ts";
import { createMatch, dropCarriedFlag, updateMatch } from "./rules.ts";

const patrolPoint = v(6, 0, 45);

describe("bot objectives", () => {
  it("sends attackers to the enemy flag", () => {
    const match = createMatch(LEVEL.flags);
    const bot = { id: "a", team: "blue" as const, role: "attack" as const, pos: v(0, 0, 40) };
    assert.deepEqual(chooseObjective(bot, match, patrolPoint), LEVEL.flags.red);
  });

  it("sends defenders to their patrol point while the flag is safe", () => {
    const match = createMatch(LEVEL.flags);
    const bot = { id: "d", team: "blue" as const, role: "defend" as const, pos: v(0, 0, 40) };
    assert.deepEqual(chooseObjective(bot, match, patrolPoint), patrolPoint);
  });

  it("brings a carried flag home", () => {
    const match = createMatch(LEVEL.flags);
    const bot = { id: "a", team: "blue" as const, role: "attack" as const, pos: LEVEL.flags.red };
    updateMatch(match, [{ ...bot, alive: true }], 0.016);
    assert.deepEqual(chooseObjective(bot, match, patrolPoint), LEVEL.flags.blue);
  });

  it("sends defenders after a stolen flag and to a dropped one", () => {
    const match = createMatch(LEVEL.flags);
    const thief = { id: "r", team: "red" as const, pos: v(0, 0, 20), alive: true };
    updateMatch(match, [{ ...thief, pos: LEVEL.flags.blue }], 0.016);
    updateMatch(match, [thief], 0.016);
    const bot = { id: "d", team: "blue" as const, role: "defend" as const, pos: v(0, 0, 40) };
    assert.deepEqual(chooseObjective(bot, match, patrolPoint), v(0, 0, 20));
    dropCarriedFlag(match, "r", v(1, 0, 15));
    assert.deepEqual(chooseObjective(bot, match, patrolPoint), v(1, 0, 15));
  });

  it("makes attackers escort a teammate who carries the enemy flag", () => {
    const match = createMatch(LEVEL.flags);
    updateMatch(match, [{ id: "p", team: "blue", pos: LEVEL.flags.red, alive: true }], 0.016);
    updateMatch(match, [{ id: "p", team: "blue", pos: v(4, 0, -10), alive: true }], 0.016);
    const bot = { id: "a", team: "blue" as const, role: "attack" as const, pos: v(0, 0, 40) };
    assert.deepEqual(chooseObjective(bot, match, patrolPoint), v(4, 0, -10));
  });
});

describe("bot targeting", () => {
  it("picks the nearest visible enemy and ignores hidden or dead ones", () => {
    // The lane wall at x = -15..-14 hides the closest enemy.
    const shooter = { team: "blue" as const, pos: v(-13, 0, 20) };
    const behindWall = { id: "hidden", team: "red" as const, pos: v(-16, 0, 20), alive: true };
    const dead = { id: "dead", team: "red" as const, pos: v(-12, 0, 20), alive: false };
    const ally = { id: "ally", team: "blue" as const, pos: v(-12.5, 0, 21), alive: true };
    const visible = { id: "visible", team: "red" as const, pos: v(-5, 0, 20), alive: true };
    const target = pickTarget(shooter, [behindWall, dead, ally, visible], LEVEL.boxes, 40);
    assert.equal(target?.id, "visible");
  });

  it("returns null when nobody is in range", () => {
    const shooter = { team: "blue" as const, pos: v(0, 0, 50) };
    const enemy = { id: "e", team: "red" as const, pos: v(0, 0, -50), alive: true };
    assert.equal(pickTarget(shooter, [enemy], LEVEL.boxes, 40), null);
  });
});
