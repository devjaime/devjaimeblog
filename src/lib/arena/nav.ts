// Waypoint graph and A* path search used by the arena bots.

import { hasLineOfSight } from "./collision.ts";
import type { Box, Vec3 } from "./level.ts";

export interface NavGraph {
  nodes: Vec3[];
  edges: number[][];
}

/** Longest automatic link between two nodes on the same floor. */
export const AUTO_LINK_RANGE = 16;

const flatDistance = (a: Vec3, b: Vec3) => Math.hypot(a.x - b.x, a.z - b.z);

/** True when a body could walk straight between two floor points. */
export function walkable(boxes: readonly Box[], a: Vec3, b: Vec3): boolean {
  if (Math.abs(a.y - b.y) > 0.5) return false;
  const len = flatDistance(a, b);
  if (len < 1e-6) return true;
  // Side offsets approximate the body width so links do not graze corners.
  const sx = (-(b.z - a.z) / len) * 0.35;
  const sz = ((b.x - a.x) / len) * 0.35;
  for (const side of [-1, 0, 1]) {
    const from = { x: a.x + sx * side, y: a.y + 0.6, z: a.z + sz * side };
    const to = { x: b.x + sx * side, y: b.y + 0.6, z: b.z + sz * side };
    if (!hasLineOfSight(boxes, from, to)) return false;
  }
  return true;
}

export function buildNavGraph(
  nodes: readonly Vec3[],
  explicitLinks: ReadonlyArray<readonly [number, number]>,
  boxes: readonly Box[],
): NavGraph {
  const edges: number[][] = nodes.map(() => []);
  const link = (i: number, j: number) => {
    if (!edges[i]?.includes(j)) edges[i]?.push(j);
    if (!edges[j]?.includes(i)) edges[j]?.push(i);
  };
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      if (a && b && flatDistance(a, b) <= AUTO_LINK_RANGE && walkable(boxes, a, b)) link(i, j);
    }
  }
  for (const [i, j] of explicitLinks) link(i, j);
  return { nodes: [...nodes], edges };
}

/** Closest node that can be seen from `pos`; falls back to the closest node. */
export function nearestNode(graph: NavGraph, pos: Vec3, boxes: readonly Box[]): number {
  let best = -1;
  let bestDist = Infinity;
  let fallback = 0;
  let fallbackDist = Infinity;
  const eye = { x: pos.x, y: pos.y + 1, z: pos.z };
  graph.nodes.forEach((n, i) => {
    const d = Math.hypot(n.x - pos.x, (n.y - pos.y) * 2, n.z - pos.z);
    if (d < fallbackDist) {
      fallbackDist = d;
      fallback = i;
    }
    if (d < bestDist && hasLineOfSight(boxes, eye, { x: n.x, y: n.y + 1, z: n.z })) {
      bestDist = d;
      best = i;
    }
  });
  return best === -1 ? fallback : best;
}

/** A* over the graph; returns node indexes from start to goal, or null. */
export function findPath(graph: NavGraph, start: number, goal: number): number[] | null {
  const goalNode = graph.nodes[goal];
  if (!goalNode || !graph.nodes[start]) return null;
  const h = (i: number) => {
    const n = graph.nodes[i];
    return n ? Math.hypot(n.x - goalNode.x, n.y - goalNode.y, n.z - goalNode.z) : Infinity;
  };
  const g = new Map<number, number>([[start, 0]]);
  const came = new Map<number, number>();
  const open = new Set<number>([start]);
  while (open.size > 0) {
    let current = -1;
    let bestF = Infinity;
    for (const i of open) {
      const f = (g.get(i) ?? Infinity) + h(i);
      if (f < bestF) {
        bestF = f;
        current = i;
      }
    }
    if (current === goal) {
      const path = [goal];
      while (came.has(path[0] as number)) path.unshift(came.get(path[0] as number) as number);
      return path;
    }
    open.delete(current);
    const from = graph.nodes[current];
    for (const next of graph.edges[current] ?? []) {
      const to = graph.nodes[next];
      if (!from || !to) continue;
      const cost = (g.get(current) ?? Infinity) + Math.hypot(to.x - from.x, to.y - from.y, to.z - from.z);
      if (cost < (g.get(next) ?? Infinity)) {
        g.set(next, cost);
        came.set(next, current);
        open.add(next);
      }
    }
  }
  return null;
}
