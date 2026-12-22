// Axis-aligned collision helpers for the arena: ray casts, ground height and
// horizontal movement against static boxes. Pure functions, no rendering.

import type { Box, Vec3 } from "./level.ts";

/** Highest ledge a character can walk onto without jumping. */
export const STEP_HEIGHT = 0.45;

/** Distance along a normalized ray to a box, or null when it misses. */
export function rayBox(min: Vec3, max: Vec3, origin: Vec3, dir: Vec3, maxDist: number): number | null {
  let tMin = 0;
  let tMax = maxDist;
  for (const axis of ["x", "y", "z"] as const) {
    const o = origin[axis];
    const d = dir[axis];
    if (Math.abs(d) < 1e-9) {
      if (o < min[axis] || o > max[axis]) return null;
      continue;
    }
    let t1 = (min[axis] - o) / d;
    let t2 = (max[axis] - o) / d;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }
  return tMin;
}

/** Distance to the nearest box hit along a normalized ray, or null. */
export function raycast(boxes: readonly Box[], origin: Vec3, dir: Vec3, maxDist: number): number | null {
  let best: number | null = null;
  for (const b of boxes) {
    const t = rayBox(b.min, b.max, origin, dir, best ?? maxDist);
    if (t !== null && (best === null || t < best)) best = t;
  }
  return best;
}

export function hasLineOfSight(boxes: readonly Box[], a: Vec3, b: Vec3): boolean {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 1e-6) return true;
  const dir = { x: dx / dist, y: dy / dist, z: dz / dist };
  const t = raycast(boxes, a, dir, dist);
  return t === null || t >= dist - 1e-3;
}

const overlapsXZ = (x: number, z: number, r: number, b: Box) =>
  x + r > b.min.x && x - r < b.max.x && z + r > b.min.z && z - r < b.max.z;

/** Height of the surface under a character whose feet are at `feetY`. */
export function groundHeight(boxes: readonly Box[], x: number, z: number, radius: number, feetY: number): number {
  let ground = 0;
  for (const b of boxes) {
    if (b.max.y > ground && b.max.y <= feetY + STEP_HEIGHT && overlapsXZ(x, z, radius, b)) ground = b.max.y;
  }
  return ground;
}

const blocks = (b: Box, feetY: number, height: number) => b.max.y > feetY + STEP_HEIGHT && b.min.y < feetY + height;

/**
 * Moves a vertical cylinder horizontally, one axis at a time, so it slides
 * along walls instead of stopping dead.
 */
export function moveHorizontal(
  boxes: readonly Box[],
  pos: Vec3,
  dx: number,
  dz: number,
  radius: number,
  height: number,
): { x: number; z: number } {
  let x = pos.x + dx;
  for (const b of boxes) {
    if (dx === 0 || !blocks(b, pos.y, height) || !overlapsXZ(x, pos.z, radius, b)) continue;
    x = dx > 0 ? Math.min(x, b.min.x - radius - 1e-4) : Math.max(x, b.max.x + radius + 1e-4);
  }
  let z = pos.z + dz;
  for (const b of boxes) {
    if (dz === 0 || !blocks(b, pos.y, height) || !overlapsXZ(x, z, radius, b)) continue;
    z = dz > 0 ? Math.min(z, b.min.z - radius - 1e-4) : Math.max(z, b.max.z + radius + 1e-4);
  }
  return { x, z };
}
