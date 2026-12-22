// Capture-the-flag match rules: pick-up, drop, return, capture and victory.
// Pure state machine so the rules can be tested without the 3D scene.

import { otherTeam, type Team, type Vec3 } from "./level.ts";

export const FLAG_TOUCH_RADIUS = 1.6;
export const SCORE_LIMIT = 3;
/** Seconds a dropped flag waits before returning home by itself. */
export const RETURN_TIME = 20;

export interface Actor {
  id: string;
  team: Team;
  pos: Vec3;
  alive: boolean;
}

export type FlagStatus = "home" | "carried" | "dropped";

export interface Flag {
  team: Team;
  home: Vec3;
  pos: Vec3;
  status: FlagStatus;
  carrierId: string | null;
  droppedFor: number;
}

export interface Match {
  flags: Record<Team, Flag>;
  score: Record<Team, number>;
  winner: Team | null;
}

/**
 * `team` is the flag's team for taken/dropped/returned, and the scoring team
 * for captured/won.
 */
export interface MatchEvent {
  type: "taken" | "dropped" | "returned" | "captured" | "won";
  team: Team;
  actorId?: string;
}

const copy = (p: Vec3): Vec3 => ({ x: p.x, y: p.y, z: p.z });

const newFlag = (team: Team, home: Vec3): Flag => ({
  team,
  home: copy(home),
  pos: copy(home),
  status: "home",
  carrierId: null,
  droppedFor: 0,
});

export function createMatch(homes: Record<Team, Vec3>): Match {
  return {
    flags: { blue: newFlag("blue", homes.blue), red: newFlag("red", homes.red) },
    score: { blue: 0, red: 0 },
    winner: null,
  };
}

function sendHome(flag: Flag) {
  flag.status = "home";
  flag.pos = copy(flag.home);
  flag.carrierId = null;
  flag.droppedFor = 0;
}

const touching = (a: Vec3, b: Vec3) =>
  Math.hypot(a.x - b.x, a.z - b.z) <= FLAG_TOUCH_RADIUS && Math.abs(a.y - b.y) <= 2;

/** Drops whatever flag `actorId` carries at `pos`. */
export function dropCarriedFlag(match: Match, actorId: string, pos: Vec3): MatchEvent[] {
  for (const flag of Object.values(match.flags)) {
    if (flag.status !== "carried" || flag.carrierId !== actorId) continue;
    flag.status = "dropped";
    flag.carrierId = null;
    flag.pos = copy(pos);
    flag.droppedFor = 0;
    return [{ type: "dropped", team: flag.team, actorId }];
  }
  return [];
}

export function updateMatch(match: Match, actors: readonly Actor[], dt: number): MatchEvent[] {
  if (match.winner) return [];
  const events: MatchEvent[] = [];
  const flags = [match.flags.blue, match.flags.red];

  for (const flag of flags) {
    if (flag.status === "carried") {
      const carrier = actors.find((a) => a.id === flag.carrierId);
      if (carrier?.alive) flag.pos = copy(carrier.pos);
      else events.push(...dropCarriedFlag(match, flag.carrierId ?? "", flag.pos));
    } else if (flag.status === "dropped") {
      flag.droppedFor += dt;
      if (flag.droppedFor >= RETURN_TIME) {
        sendHome(flag);
        events.push({ type: "returned", team: flag.team });
      }
    }
  }

  for (const actor of actors) {
    if (!actor.alive) continue;
    for (const flag of flags) {
      if (flag.status === "carried" || !touching(actor.pos, flag.pos)) continue;
      if (flag.team !== actor.team) {
        flag.status = "carried";
        flag.carrierId = actor.id;
        flag.droppedFor = 0;
        events.push({ type: "taken", team: flag.team, actorId: actor.id });
      } else if (flag.status === "dropped") {
        sendHome(flag);
        events.push({ type: "returned", team: flag.team, actorId: actor.id });
      } else {
        const enemyFlag = match.flags[otherTeam(actor.team)];
        if (enemyFlag.status !== "carried" || enemyFlag.carrierId !== actor.id) continue;
        sendHome(enemyFlag);
        match.score[actor.team] += 1;
        events.push({ type: "captured", team: actor.team, actorId: actor.id });
        if (match.score[actor.team] >= SCORE_LIMIT) {
          match.winner = actor.team;
          events.push({ type: "won", team: actor.team });
          return events;
        }
      }
    }
  }
  return events;
}
