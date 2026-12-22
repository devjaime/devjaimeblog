// Headless arena simulation: movement, bots, combat, pickups and match flow.
// No rendering or DOM, so whole bot-vs-bot matches can run in tests.

import { CHEST_HEIGHT, chooseObjective, EYE_HEIGHT, pickTarget, type Role } from "./bots.ts";
import { groundHeight, hasLineOfSight, moveHorizontal, raycast, rayBox } from "./collision.ts";
import { LEVEL, type Team, type Vec3 } from "./level.ts";
import { buildNavGraph, findPath, nearestNode, walkable, type NavGraph } from "./nav.ts";
import { createMatch, dropCarriedFlag, updateMatch, type Match, type MatchEvent } from "./rules.ts";

export const RADIUS = 0.4;
export const HEIGHT = 1.8;
export const MAX_HP = 100;
const GRAVITY = 22;
export const JUMP_SPEED = 7.6;
const PLAYER_SPEED = 7.6;
const BOT_SPEED = 6.1;
const CARRY_FACTOR = 0.88;
export const RESPAWN_SECONDS = 4;
const SPAWN_SHIELD = 1.5;
const PLAYER_GUN = { cooldown: 0.13, damage: 11 };
const BOT_GUN = { damage: 8, reaction: 0.4, range: 45 };
const HEALTH_PACK = { amount: 40, respawn: 20 };

export interface Fighter {
  id: string;
  name: string;
  team: Team;
  isPlayer: boolean;
  role: Role;
  pos: Vec3;
  vx: number;
  vz: number;
  vy: number;
  onGround: boolean;
  yaw: number;
  pitch: number;
  hp: number;
  alive: boolean;
  respawnIn: number;
  deadFor: number;
  shield: number;
  cooldown: number;
  path: number[];
  pathTimer: number;
  direct: boolean;
  targetId: string | null;
  targetTimer: number;
  seen: number;
  strafe: number;
  strafeTimer: number;
  stuckTimer: number;
  lastPos: Vec3;
  patrolIndex: number;
  patrolTimer: number;
  kills: number;
  deaths: number;
  captures: number;
}

export interface SimHooks {
  /** A shot was fired; `to` is where it ended (wall, body or max range). */
  shot(shooter: Fighter, from: Vec3, to: Vec3): void;
  hit(victim: Fighter, attacker: Fighter, headshot: boolean): void;
  killed(victim: Fighter, killer: Fighter): void;
  events(events: MatchEvent[]): void;
  pickup(fighter: Fighter): void;
  respawned(fighter: Fighter): void;
}

export interface PlayerInput {
  /** Normalized horizontal direction the player wants to move in. */
  wishX: number;
  wishZ: number;
  jump: boolean;
}

export interface Roster {
  id: string;
  name: string;
  team: Team;
  role: Role;
  isPlayer?: boolean;
}

export interface Simulation {
  readonly graph: NavGraph;
  readonly fighters: Fighter[];
  readonly match: Match;
  readonly packs: Array<{ pos: Vec3; cooldown: number }>;
  byId(id: string | null): Fighter | null;
  carries(f: Fighter): boolean;
  reset(): void;
  step(dt: number, input?: PlayerInput): void;
  /** Fires the player's weapon if it is ready; returns true when it fired. */
  playerFire(origin: Vec3, dir: Vec3, muzzle: Vec3): boolean;
}

export const DEFAULT_ROSTER: Roster[] = [
  { id: "player", name: "You", team: "blue", role: "attack", isPlayer: true },
  { id: "nova", name: "Nova", team: "blue", role: "attack" },
  { id: "rios", name: "Ríos", team: "blue", role: "defend" },
  { id: "kestrel", name: "Kestrel", team: "red", role: "attack" },
  { id: "vega", name: "Vega", team: "red", role: "attack" },
  { id: "onyx", name: "Onyx", team: "red", role: "defend" },
];

const flat = (a: Vec3, b: Vec3) => Math.hypot(a.x - b.x, a.z - b.z);
const copyVec = (p: Vec3): Vec3 => ({ x: p.x, y: p.y, z: p.z });
const noop = () => {};

function newFighter(r: Roster): Fighter {
  return {
    id: r.id,
    name: r.name,
    team: r.team,
    isPlayer: !!r.isPlayer,
    role: r.role,
    pos: { x: 0, y: 0, z: 0 },
    vx: 0,
    vz: 0,
    vy: 0,
    onGround: true,
    yaw: 0,
    pitch: 0,
    hp: MAX_HP,
    alive: false,
    respawnIn: 0,
    deadFor: 0,
    shield: 0,
    cooldown: 0,
    path: [],
    pathTimer: 0,
    direct: false,
    targetId: null,
    targetTimer: 0,
    seen: 0,
    strafe: 0,
    strafeTimer: 0,
    stuckTimer: 0,
    lastPos: { x: 0, y: 0, z: 0 },
    patrolIndex: 0,
    patrolTimer: 0,
    kills: 0,
    deaths: 0,
    captures: 0,
  };
}

export function createSimulation(options: {
  roster?: Roster[];
  hooks?: Partial<SimHooks>;
  random?: () => number;
}): Simulation {
  const random = options.random ?? Math.random;
  const hooks: SimHooks = {
    shot: noop,
    hit: noop,
    killed: noop,
    events: noop,
    pickup: noop,
    respawned: noop,
    ...options.hooks,
  };
  const graph = buildNavGraph(LEVEL.navNodes, LEVEL.navLinks, LEVEL.boxes);
  const fighters = (options.roster ?? DEFAULT_ROSTER).map(newFighter);
  const packs = LEVEL.healthPacks.map((pos) => ({ pos, cooldown: 0 }));
  const sim = {
    graph,
    fighters,
    packs,
    match: createMatch(LEVEL.flags),
  };

  const byId = (id: string | null) => fighters.find((f) => f.id === id) ?? null;
  const carries = (f: Fighter) =>
    Object.values(sim.match.flags).some((flag) => flag.status === "carried" && flag.carrierId === f.id);

  function spawn(f: Fighter) {
    const spots = LEVEL.spawns[f.team];
    const spot = spots[Math.floor(random() * spots.length)] ?? LEVEL.flags[f.team];
    Object.assign(f, {
      pos: copyVec(spot),
      vx: 0,
      vz: 0,
      vy: 0,
      onGround: true,
      yaw: f.team === "blue" ? 0 : Math.PI,
      pitch: 0,
      hp: MAX_HP,
      alive: true,
      deadFor: 0,
      shield: SPAWN_SHIELD,
      cooldown: 0.5,
      path: [],
      pathTimer: 0,
      targetId: null,
      seen: 0,
      stuckTimer: 0,
      lastPos: copyVec(spot),
      patrolIndex: Math.floor(random() * LEVEL.patrol[f.team].length),
    });
    hooks.respawned(f);
  }

  function reset() {
    sim.match = createMatch(LEVEL.flags);
    for (const f of fighters) {
      f.kills = f.deaths = f.captures = 0;
      spawn(f);
    }
    for (const pack of packs) pack.cooldown = 0;
  }

  // ---- Physics -----------------------------------------------------------
  function move(f: Fighter, wishX: number, wishZ: number, speed: number, dt: number) {
    const response = 1 - Math.exp(-dt * (f.onGround ? 14 : 3));
    f.vx += (wishX * speed - f.vx) * response;
    f.vz += (wishZ * speed - f.vz) * response;
    const next = moveHorizontal(LEVEL.boxes, f.pos, f.vx * dt, f.vz * dt, RADIUS, HEIGHT);
    f.pos.x = next.x;
    f.pos.z = next.z;
    f.vy -= GRAVITY * dt;
    const ground = groundHeight(LEVEL.boxes, f.pos.x, f.pos.z, RADIUS, f.pos.y);
    const y = f.pos.y + f.vy * dt;
    if (y <= ground) {
      f.pos.y = ground;
      f.vy = 0;
      f.onGround = true;
    } else {
      f.pos.y = y;
      f.onGround = false;
    }
  }

  function separate() {
    for (let i = 0; i < fighters.length; i++) {
      for (let j = i + 1; j < fighters.length; j++) {
        const a = fighters[i];
        const b = fighters[j];
        if (!a?.alive || !b?.alive || Math.abs(a.pos.y - b.pos.y) > 1.5) continue;
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const d = Math.hypot(dx, dz);
        const min = RADIUS * 2;
        if (d >= min || d < 1e-4) continue;
        const push = (min - d) / 2;
        const nx = (dx / d) * push;
        const nz = (dz / d) * push;
        Object.assign(a.pos, moveHorizontal(LEVEL.boxes, a.pos, -nx, -nz, RADIUS, HEIGHT));
        Object.assign(b.pos, moveHorizontal(LEVEL.boxes, b.pos, nx, nz, RADIUS, HEIGHT));
      }
    }
  }

  // ---- Combat ------------------------------------------------------------
  function shoot(shooter: Fighter, origin: Vec3, dir: Vec3, damage: number, muzzle: Vec3) {
    let t = raycast(LEVEL.boxes, origin, dir, 140) ?? 140;
    let victim: Fighter | null = null;
    for (const f of fighters) {
      if (!f.alive || f.team === shooter.team) continue;
      const hit = rayBox(
        { x: f.pos.x - 0.38, y: f.pos.y, z: f.pos.z - 0.38 },
        { x: f.pos.x + 0.38, y: f.pos.y + HEIGHT, z: f.pos.z + 0.38 },
        origin,
        dir,
        t,
      );
      if (hit !== null && hit < t) {
        t = hit;
        victim = f;
      }
    }
    const end = { x: origin.x + dir.x * t, y: origin.y + dir.y * t, z: origin.z + dir.z * t };
    hooks.shot(shooter, muzzle, end);
    if (!victim) return;
    const headshot = end.y - victim.pos.y > 1.4;
    damage *= headshot ? 2 : 1;
    if (victim.shield > 0 || !victim.alive) return;
    victim.hp -= damage;
    hooks.hit(victim, shooter, headshot);
    if (!victim.isPlayer && !victim.targetId) {
      victim.targetId = shooter.id;
      victim.seen = 0;
    }
    if (victim.hp <= 0) kill(victim, shooter);
  }

  function kill(victim: Fighter, killer: Fighter) {
    victim.alive = false;
    victim.hp = 0;
    victim.respawnIn = RESPAWN_SECONDS;
    victim.deadFor = 0;
    victim.deaths += 1;
    killer.kills += 1;
    hooks.killed(victim, killer);
    emit(dropCarriedFlag(sim.match, victim.id, victim.pos));
  }

  function emit(events: MatchEvent[]) {
    for (const event of events) {
      if (event.type === "captured") {
        const who = byId(event.actorId ?? null);
        if (who) who.captures += 1;
      }
    }
    if (events.length) hooks.events(events);
  }

  // ---- Bots --------------------------------------------------------------
  function updateBot(bot: Fighter, dt: number) {
    bot.cooldown -= dt;
    bot.targetTimer -= dt;
    if (bot.targetTimer <= 0) {
      bot.targetTimer = 0.25;
      const target = pickTarget(bot, fighters, LEVEL.boxes, BOT_GUN.range);
      if (target?.id !== bot.targetId) bot.seen = 0;
      bot.targetId = target?.id ?? null;
    }
    const target = byId(bot.targetId);
    const eye = { x: bot.pos.x, y: bot.pos.y + EYE_HEIGHT, z: bot.pos.z };
    const visible =
      !!target?.alive &&
      hasLineOfSight(LEVEL.boxes, eye, { x: target.pos.x, y: target.pos.y + CHEST_HEIGHT, z: target.pos.z });
    if (visible) bot.seen += dt;

    // Defenders linger at each patrol point before moving on.
    const patrol = LEVEL.patrol[bot.team];
    const patrolPoint = patrol[bot.patrolIndex % patrol.length] ?? LEVEL.flags[bot.team];
    if (bot.role === "defend" && flat(bot.pos, patrolPoint) < 2) {
      bot.patrolTimer -= dt;
      if (bot.patrolTimer <= 0) {
        bot.patrolIndex = Math.floor(random() * patrol.length);
        bot.patrolTimer = 2 + random() * 3;
      }
    }
    const objective = chooseObjective(bot, sim.match, patrolPoint);

    bot.pathTimer -= dt;
    if (bot.pathTimer <= 0) {
      bot.pathTimer = 0.6 + random() * 0.4;
      bot.direct =
        flat(bot.pos, objective) < 14 &&
        Math.abs(objective.y - bot.pos.y) < 0.6 &&
        hasLineOfSight(LEVEL.boxes, { ...bot.pos, y: bot.pos.y + 0.6 }, { ...objective, y: objective.y + 0.6 });
      bot.path = bot.direct
        ? []
        : (findPath(graph, nearestNode(graph, bot.pos, LEVEL.boxes), nearestNode(graph, objective, LEVEL.boxes)) ?? []);
      // Skip nodes already behind us: without this, replanning from the
      // nearest node keeps pulling the bot back and it never progresses.
      while (bot.path.length >= 2) {
        const first = graph.nodes[bot.path[0] as number];
        const second = graph.nodes[bot.path[1] as number];
        if (!first || !second) break;
        const between = flat(bot.pos, first) < 4 && flat(bot.pos, second) <= flat(first, second);
        if (!between && !walkable(LEVEL.boxes, bot.pos, second)) break;
        bot.path.shift();
      }
    }
    let steer = objective;
    const nextIndex = bot.path[0];
    const nextNode = nextIndex !== undefined ? graph.nodes[nextIndex] : undefined;
    if (!bot.direct && nextNode) {
      steer = nextNode;
      if (flat(bot.pos, nextNode) < 1.1 && Math.abs(nextNode.y - bot.pos.y) < 1) bot.path.shift();
    }
    let wx = steer.x - bot.pos.x;
    let wz = steer.z - bot.pos.z;
    let len = Math.hypot(wx, wz);
    if ((steer === objective && len < 0.8) || len < 1e-3) {
      wx = wz = 0;
    } else {
      wx /= len;
      wz /= len;
    }

    if (visible && target) {
      const tx = target.pos.x - bot.pos.x;
      const tz = target.pos.z - bot.pos.z;
      const dist = Math.hypot(tx, tz) || 1;
      bot.yaw = Math.atan2(-tx, -tz);
      bot.strafeTimer -= dt;
      if (bot.strafeTimer <= 0) {
        bot.strafe = [-1, 0, 1][Math.floor(random() * 3)] ?? 0;
        bot.strafeTimer = 0.5 + random() * 0.8;
      }
      const px = -tz / dist;
      const pz = tx / dist;
      const holding = bot.role === "defend" && dist < 30 && sim.match.flags[bot.team].status === "home";
      if (holding) {
        wx = px * bot.strafe;
        wz = pz * bot.strafe;
      } else {
        wx += px * bot.strafe * 0.7;
        wz += pz * bot.strafe * 0.7;
        len = Math.hypot(wx, wz);
        if (len > 1) {
          wx /= len;
          wz /= len;
        }
      }
      if (bot.seen > BOT_GUN.reaction && bot.cooldown <= 0) {
        bot.cooldown = 0.45 + random() * 0.3;
        const aim = { x: target.pos.x, y: target.pos.y + CHEST_HEIGHT, z: target.pos.z };
        const range = Math.hypot(aim.x - eye.x, aim.y - eye.y, aim.z - eye.z) || 1;
        const spread = 0.03 + range * 0.0009 + Math.hypot(target.vx, target.vz) * 0.004;
        const dir = {
          x: (aim.x - eye.x) / range + (random() - 0.5) * spread * 2,
          y: (aim.y - eye.y) / range + (random() - 0.5) * spread * 2,
          z: (aim.z - eye.z) / range + (random() - 0.5) * spread * 2,
        };
        const n = Math.hypot(dir.x, dir.y, dir.z);
        dir.x /= n;
        dir.y /= n;
        dir.z /= n;
        const muzzle = {
          x: eye.x - Math.sin(bot.yaw) * 0.6,
          y: eye.y - 0.45,
          z: eye.z - Math.cos(bot.yaw) * 0.6,
        };
        shoot(bot, eye, dir, BOT_GUN.damage, muzzle);
      }
    } else if (wx !== 0 || wz !== 0) {
      const desired = Math.atan2(-wx, -wz);
      let delta = desired - bot.yaw;
      delta = Math.atan2(Math.sin(delta), Math.cos(delta));
      bot.yaw += delta * Math.min(1, dt * 8);
    }

    const wants = wx !== 0 || wz !== 0;
    move(bot, wx, wz, BOT_SPEED * (carries(bot) ? CARRY_FACTOR : 1), dt);

    // Unstick: jump and replan when barely moving for a second.
    if (wants) {
      bot.stuckTimer += dt;
      if (bot.stuckTimer > 1) {
        if (flat(bot.lastPos, bot.pos) < 0.5) {
          if (bot.onGround) bot.vy = JUMP_SPEED;
          bot.pathTimer = 0;
          bot.strafe = -bot.strafe || 1;
        }
        bot.stuckTimer = 0;
        bot.lastPos = copyVec(bot.pos);
      }
    }
  }

  // ---- Step --------------------------------------------------------------
  function step(dt: number, input?: PlayerInput) {
    if (sim.match.winner) return;
    for (const f of fighters) {
      if (f.alive) {
        f.shield = Math.max(0, f.shield - dt);
        f.cooldown -= f.isPlayer ? dt : 0;
        continue;
      }
      f.respawnIn -= dt;
      f.deadFor += dt;
      if (f.respawnIn <= 0) spawn(f);
    }
    for (const f of fighters) {
      if (!f.alive) continue;
      if (!f.isPlayer) {
        updateBot(f, dt);
        continue;
      }
      if (input?.jump && f.onGround) f.vy = JUMP_SPEED;
      move(f, input?.wishX ?? 0, input?.wishZ ?? 0, PLAYER_SPEED * (carries(f) ? CARRY_FACTOR : 1), dt);
    }
    separate();
    emit(updateMatch(sim.match, fighters, dt));

    for (const pack of packs) {
      if (pack.cooldown > 0) {
        pack.cooldown -= dt;
        continue;
      }
      const taker = fighters.find(
        (f) => f.alive && f.hp < MAX_HP && flat(f.pos, pack.pos) <= 1.2 && Math.abs(f.pos.y - pack.pos.y) <= 1,
      );
      if (!taker) continue;
      taker.hp = Math.min(MAX_HP, taker.hp + HEALTH_PACK.amount);
      pack.cooldown = HEALTH_PACK.respawn;
      hooks.pickup(taker);
    }
  }

  function playerFire(origin: Vec3, dir: Vec3, muzzle: Vec3): boolean {
    const player = fighters.find((f) => f.isPlayer);
    if (!player?.alive || player.cooldown > 0 || sim.match.winner) return false;
    player.cooldown = PLAYER_GUN.cooldown;
    shoot(player, origin, dir, PLAYER_GUN.damage, muzzle);
    return true;
  }

  reset();
  return {
    graph,
    fighters,
    packs,
    get match() {
      return sim.match;
    },
    byId,
    carries,
    reset,
    step,
    playerFire,
  };
}
