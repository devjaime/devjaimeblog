// Bot decision making: what to go for, and whom to shoot.

import { hasLineOfSight } from "./collision.ts";
import { otherTeam, type Box, type Team, type Vec3 } from "./level.ts";
import type { Match } from "./rules.ts";

export type Role = "attack" | "defend";

export interface BotMind {
  id: string;
  team: Team;
  role: Role;
  pos: Vec3;
}

export interface Combatant {
  id: string;
  team: Team;
  pos: Vec3;
  alive: boolean;
}

/** Eye height used for sight checks, matching the 3D models. */
export const EYE_HEIGHT = 1.55;
export const CHEST_HEIGHT = 1.2;

/** Where the bot wants to be right now. */
export function chooseObjective(bot: BotMind, match: Match, patrolPoint: Vec3): Vec3 {
  const own = match.flags[bot.team];
  const enemy = match.flags[otherTeam(bot.team)];
  if (enemy.status === "carried" && enemy.carrierId === bot.id) return own.home;
  if (own.status === "dropped") return own.pos;
  if (bot.role === "defend") return own.status === "carried" ? own.pos : patrolPoint;
  // Attackers escort a teammate carrying the enemy flag, otherwise go for it.
  return enemy.pos;
}

/** Nearest living, visible enemy within `range`, or null. */
export function pickTarget<T extends Combatant>(
  shooter: { team: Team; pos: Vec3 },
  others: readonly T[],
  boxes: readonly Box[],
  range: number,
): T | null {
  const eye = { x: shooter.pos.x, y: shooter.pos.y + EYE_HEIGHT, z: shooter.pos.z };
  let best: T | null = null;
  let bestDist = range;
  for (const other of others) {
    if (!other.alive || other.team === shooter.team) continue;
    const dist = Math.hypot(other.pos.x - shooter.pos.x, other.pos.y - shooter.pos.y, other.pos.z - shooter.pos.z);
    if (dist > bestDist) continue;
    const chest = { x: other.pos.x, y: other.pos.y + CHEST_HEIGHT, z: other.pos.z };
    if (!hasLineOfSight(boxes, eye, chest)) continue;
    best = other;
    bestDist = dist;
  }
  return best;
}
