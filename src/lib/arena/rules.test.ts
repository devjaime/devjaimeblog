import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { v } from "./level.ts";
import { createMatch, dropCarriedFlag, RETURN_TIME, SCORE_LIMIT, updateMatch, type Actor } from "./rules.ts";

const homes = { blue: v(0, 1.2, 54), red: v(0, 1.2, -54) };
const actor = (id: string, team: "blue" | "red", pos = v(0, 0, 0)): Actor => ({ id, team, pos, alive: true });

describe("capture-the-flag rules", () => {
  it("lets an enemy pick up a flag at its base", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    const events = updateMatch(match, [thief], 0.016);
    assert.equal(match.flags.red.status, "carried");
    assert.equal(match.flags.red.carrierId, "p");
    assert.deepEqual(events, [{ type: "taken", team: "red", actorId: "p" }]);
  });

  it("ignores a team touching its own flag at home", () => {
    const match = createMatch(homes);
    const events = updateMatch(match, [actor("b", "blue", v(0, 1.2, 54))], 0.016);
    assert.equal(match.flags.blue.status, "home");
    assert.deepEqual(events, []);
  });

  it("moves a carried flag with its carrier", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    updateMatch(match, [thief], 0.016);
    thief.pos = v(5, 0, -20);
    updateMatch(match, [thief], 0.016);
    assert.deepEqual(match.flags.red.pos, v(5, 0, -20));
  });

  it("scores when the carrier reaches its own flag at home", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    updateMatch(match, [thief], 0.016);
    thief.pos = v(0.5, 1.2, 54);
    const events = updateMatch(match, [thief], 0.016);
    assert.equal(match.score.blue, 1);
    assert.equal(match.flags.red.status, "home");
    assert.deepEqual(match.flags.red.pos, homes.red);
    assert.deepEqual(events, [{ type: "captured", team: "blue", actorId: "p" }]);
  });

  it("does not score while the carrier's own flag is away", () => {
    const match = createMatch(homes);
    const blueThief = actor("p", "blue", v(0, 1.2, -54));
    const redThief = actor("r", "red", v(0, 1.2, 54));
    updateMatch(match, [blueThief, redThief], 0.016);
    redThief.pos = v(0, 0, 0);
    blueThief.pos = v(0, 1.2, 54);
    updateMatch(match, [blueThief, redThief], 0.016);
    assert.equal(match.score.blue, 0);
    assert.equal(match.flags.red.status, "carried");
  });

  it("drops the flag where the carrier dies", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    updateMatch(match, [thief], 0.016);
    const events = dropCarriedFlag(match, "p", v(3, 0, -30));
    assert.equal(match.flags.red.status, "dropped");
    assert.equal(match.flags.red.carrierId, null);
    assert.deepEqual(match.flags.red.pos, v(3, 0, -30));
    assert.deepEqual(events, [{ type: "dropped", team: "red", actorId: "p" }]);
    assert.deepEqual(dropCarriedFlag(match, "nobody", v(0, 0, 0)), []);
  });

  it("returns a dropped flag when its own team touches it", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    updateMatch(match, [thief], 0.016);
    dropCarriedFlag(match, "p", v(3, 0, -30));
    thief.alive = false;
    const events = updateMatch(match, [thief, actor("r", "red", v(3, 0, -30))], 0.016);
    assert.equal(match.flags.red.status, "home");
    assert.deepEqual(match.flags.red.pos, homes.red);
    assert.deepEqual(events, [{ type: "returned", team: "red", actorId: "r" }]);
  });

  it("lets the enemy pick up a dropped flag again", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    updateMatch(match, [thief], 0.016);
    dropCarriedFlag(match, "p", v(3, 0, -30));
    updateMatch(match, [actor("b2", "blue", v(3, 0, -30))], 0.016);
    assert.equal(match.flags.red.status, "carried");
    assert.equal(match.flags.red.carrierId, "b2");
  });

  it("auto-returns a dropped flag after the timeout", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue", v(0, 1.2, -54));
    updateMatch(match, [thief], 0.016);
    dropCarriedFlag(match, "p", v(3, 0, -30));
    thief.alive = false;
    assert.deepEqual(updateMatch(match, [thief], RETURN_TIME - 1), []);
    const events = updateMatch(match, [thief], 1);
    assert.equal(match.flags.red.status, "home");
    assert.deepEqual(events, [{ type: "returned", team: "red" }]);
  });

  it("ignores dead actors", () => {
    const match = createMatch(homes);
    const ghost = actor("p", "blue", v(0, 1.2, -54));
    ghost.alive = false;
    assert.deepEqual(updateMatch(match, [ghost], 0.016), []);
    assert.equal(match.flags.red.status, "home");
  });

  it("ends the match at the score limit", () => {
    const match = createMatch(homes);
    const thief = actor("p", "blue");
    let last: ReturnType<typeof updateMatch> = [];
    for (let i = 0; i < SCORE_LIMIT; i++) {
      thief.pos = v(0, 1.2, -54);
      updateMatch(match, [thief], 0.016);
      thief.pos = v(0, 1.2, 54);
      last = updateMatch(match, [thief], 0.016);
    }
    assert.equal(match.winner, "blue");
    assert.deepEqual(last, [
      { type: "captured", team: "blue", actorId: "p" },
      { type: "won", team: "blue" },
    ]);
    thief.pos = v(0, 1.2, -54);
    assert.deepEqual(updateMatch(match, [thief], 0.016), []);
  });
});
