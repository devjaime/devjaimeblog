import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { groundHeight, hasLineOfSight, moveHorizontal, raycast, STEP_HEIGHT } from "./collision.ts";
import { LEVEL, v } from "./level.ts";
import { buildNavGraph, findPath, nearestNode } from "./nav.ts";

const graph = buildNavGraph(LEVEL.navNodes, LEVEL.navLinks, LEVEL.boxes);

describe("arena level", () => {
  it("is point-symmetric so both teams get the same map", () => {
    const key = (b: (typeof LEVEL.boxes)[number]) =>
      [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z].map((n) => n.toFixed(2)).join(",");
    const keys = new Set(LEVEL.boxes.map(key));
    for (const b of LEVEL.boxes) {
      const rotated = { min: v(-b.max.x, b.min.y, -b.max.z), max: v(-b.min.x, b.max.y, -b.min.z) };
      assert.ok(keys.has(key({ ...rotated, kind: b.kind })), `missing twin for ${key(b)}`);
    }
  });

  it("keeps spawns, flags and health packs out of walls", () => {
    const points = [...LEVEL.spawns.blue, ...LEVEL.spawns.red, LEVEL.flags.blue, LEVEL.flags.red, ...LEVEL.healthPacks];
    for (const p of points) {
      const inside = LEVEL.boxes.some(
        (b) => p.x > b.min.x && p.x < b.max.x && p.z > b.min.z && p.z < b.max.z && b.max.y > p.y + STEP_HEIGHT,
      );
      assert.equal(inside, false, `point ${JSON.stringify(p)} is inside a box`);
    }
  });

  it("connects every waypoint to both flags", () => {
    const blue = nearestNode(graph, LEVEL.flags.blue, LEVEL.boxes);
    const red = nearestNode(graph, LEVEL.flags.red, LEVEL.boxes);
    for (let i = 0; i < graph.nodes.length; i++) {
      assert.ok(findPath(graph, i, blue), `node ${i} cannot reach the blue flag`);
      assert.ok(findPath(graph, i, red), `node ${i} cannot reach the red flag`);
    }
  });

  it("routes from base to base without walking through walls", () => {
    const path = findPath(
      graph,
      nearestNode(graph, LEVEL.spawns.blue[0] ?? v(0, 0, 0), LEVEL.boxes),
      nearestNode(graph, LEVEL.flags.red, LEVEL.boxes),
    );
    assert.ok(path && path.length > 3);
  });
});

describe("collision", () => {
  const wall = [{ min: v(0, 0, -5), max: v(1, 4, 5), kind: "wall" as const }];
  const step = [{ min: v(0, 0, -5), max: v(1, 0.4, 5), kind: "step" as const }];

  it("hits the nearest box along a ray", () => {
    assert.equal(raycast(wall, v(-3, 1, 0), v(1, 0, 0), 10), 3);
    assert.equal(raycast(wall, v(-3, 1, 0), v(-1, 0, 0), 10), null);
    assert.equal(raycast(wall, v(-3, 5, 0), v(1, 0, 0), 10), null);
  });

  it("blocks sight through walls but not over low steps", () => {
    assert.equal(hasLineOfSight(wall, v(-3, 1, 0), v(3, 1, 0)), false);
    assert.equal(hasLineOfSight(step, v(-3, 1, 0), v(3, 1, 0)), true);
  });

  it("stops a body at a wall and lets it slide along", () => {
    const moved = moveHorizontal(wall, v(-1, 0, 0), 2, 1, 0.4, 1.8);
    assert.ok(moved.x < -0.4 + 1e-3 && moved.x > -0.41);
    assert.equal(moved.z, 1);
  });

  it("walks onto steps and stands on them", () => {
    const moved = moveHorizontal(step, v(-1, 0, 0), 1.5, 0, 0.4, 1.8);
    assert.equal(moved.x, 0.5);
    assert.equal(groundHeight(step, moved.x, 0, 0.4, 0), 0.4);
    assert.equal(groundHeight(wall, 0.5, 0, 0.4, 0), 0);
  });
});
