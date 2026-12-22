// Hidden first-person capture-the-flag arena. Loaded on demand from
// ArenaTrigger, so Three.js never ships with regular page views.
// Game rules and bots live in simulation.ts; this file renders and reads input.

import * as THREE from "three";
import { createAudio } from "./audio.ts";
import { copyFor, createHud, type Lang } from "./hud.ts";
import { LEVEL, type Vec3 } from "./level.ts";
import type { MatchEvent } from "./rules.ts";
import {
  buildWorld,
  characterModel,
  disposeTree,
  flagModel,
  healthPackModel,
  tracerPool,
  viewmodel,
  waveFlag,
} from "./scene.ts";
import { createSimulation, DEFAULT_ROSTER, type Fighter } from "./simulation.ts";

const PLAYER_EYE = 1.62;
const SENSITIVITY = 0.0022;

export interface ArenaOptions {
  lang: Lang;
  onExit(): void;
}

const flat = (a: Vec3, b: Vec3) => Math.hypot(a.x - b.x, a.z - b.z);
const toThree = (p: Vec3) => new THREE.Vector3(p.x, p.y, p.z);

export function startArena({ lang, onExit }: ArenaOptions): void {
  const copy = copyFor(lang);
  // Create the parts that can fail (no WebGL, no Web Audio) before touching
  // the page, so a failure leaves the article exactly as it was.
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  let audio: ReturnType<typeof createAudio>;
  try {
    audio = createAudio();
  } catch (error) {
    renderer.dispose();
    throw error;
  }

  const container = document.createElement("div");
  container.className = "arena-root";
  document.body.append(container);
  const previousOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.append(renderer.domElement);
  const canvas = renderer.domElement;
  canvas.tabIndex = -1;

  const scene = new THREE.Scene();
  buildWorld(scene, LEVEL);
  const camera = new THREE.PerspectiveCamera(78, window.innerWidth / window.innerHeight, 0.05, 220);
  camera.rotation.order = "YXZ";
  scene.add(camera);
  const gun = viewmodel();
  camera.add(gun.group);
  const tracers = tracerPool(scene);

  type State = "start" | "playing" | "paused" | "ended";
  let state: State = "start";

  const hud = createHud(container, copy, {
    start: () => lockPointer(),
    exit: () => exit(),
    rematch: () => {
      state = "paused";
      sim.reset();
      hud.setScore(0, 0);
      hud.banner("", 1);
      lockPointer();
    },
  });

  const handleEvents = (events: MatchEvent[]) => {
    for (const event of events) {
      const who = sim.byId(event.actorId ?? null);
      const name = who?.name ?? "";
      if (event.type === "taken") {
        hud.feed(copy.taken(name, copy.teamName[event.team]));
        audio.flagTaken(event.team === "red");
        if (who?.isPlayer) hud.banner(copy.carrying);
      } else if (event.type === "dropped") {
        hud.feed(copy.dropped(copy.teamName[event.team]));
      } else if (event.type === "returned") {
        hud.feed(copy.returned(copy.teamName[event.team]));
      } else if (event.type === "captured") {
        const text = copy.captured(name, copy.teamLabel[event.team]);
        hud.feed(text);
        hud.banner(text);
        hud.setScore(sim.match.score.blue, sim.match.score.red);
        audio.capture(event.team === "blue");
      } else if (event.type === "won") {
        state = "ended";
        firing = false;
        if (document.pointerLockElement) document.exitPointerLock();
        hud.banner("", 1);
        hud.showScreen("end", {
          won: event.team === "blue",
          stats: copy.stats(player.captures, player.kills, player.deaths),
        });
      }
    }
  };

  const sim = createSimulation({
    roster: DEFAULT_ROSTER.map((r) => (r.isPlayer ? { ...r, name: copy.you } : r)),
    hooks: {
      shot: (shooter, from, to) => {
        tracers.fire(toThree(from), toThree(to), shooter.team === "blue" ? 0x9cc2ff : 0xff9a9e);
        if (!shooter.isPlayer) audio.enemyShot(flat(shooter.pos, player.pos));
      },
      hit: (victim, attacker, headshot) => {
        if (attacker.isPlayer) {
          hud.hitmarker(headshot);
          audio.hit(headshot);
        }
        if (victim.isPlayer) {
          hud.damage();
          audio.hurt();
        }
      },
      killed: (victim, killer) => hud.feed(copy.killed(killer.name, victim.name)),
      events: handleEvents,
      pickup: (f) => {
        if (f.isPlayer) audio.pickup();
      },
      respawned: (f) => {
        if (f.isPlayer) hud.banner("", 1);
      },
    },
  });
  const player = sim.fighters.find((f) => f.isPlayer) as Fighter;

  const models = new Map(
    sim.fighters
      .filter((f) => !f.isPlayer)
      .map((f) => {
        const model = characterModel(f.team);
        scene.add(model.group);
        return [f.id, model] as const;
      }),
  );

  const flags = { blue: flagModel("blue"), red: flagModel("red") };
  for (const team of ["blue", "red"] as const) {
    scene.add(flags[team].group);
    const home = LEVEL.flags[team];
    flags[team].base.position.set(home.x, home.y + 0.04, home.z);
    scene.add(flags[team].base);
  }

  const packModels = sim.packs.map((pack) => {
    const model = healthPackModel();
    model.position.set(pack.pos.x, pack.pos.y + 0.8, pack.pos.z);
    scene.add(model);
    return model;
  });

  // ---- Input -------------------------------------------------------------
  const keys = new Set<string>();
  let firing = false;
  let jumpQueued = false;

  function lockPointer() {
    try {
      const result = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      result?.catch?.(() => startPlaying());
    } catch {
      startPlaying();
    }
  }

  function startPlaying() {
    if (state === "ended") return;
    state = "playing";
    hud.hideScreen();
    canvas.focus();
  }

  function pause() {
    if (state !== "playing") return;
    state = "paused";
    firing = false;
    keys.clear();
    hud.showScreen("pause");
  }

  const onPointerLockChange = () => {
    if (document.pointerLockElement === canvas) startPlaying();
    else pause();
  };
  const onMouseMove = (e: MouseEvent) => {
    if (state !== "playing" || document.pointerLockElement !== canvas) return;
    player.yaw -= e.movementX * SENSITIVITY;
    player.pitch = Math.max(-1.45, Math.min(1.45, player.pitch - e.movementY * SENSITIVITY));
  };
  const onMouseDown = (e: MouseEvent) => {
    if (state !== "playing") return;
    if (document.pointerLockElement !== canvas) {
      lockPointer();
      return;
    }
    if (e.button === 0) firing = true;
  };
  const onMouseUp = (e: MouseEvent) => {
    if (e.button === 0) firing = false;
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (state !== "playing") return;
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    if (e.code === "Space" && !e.repeat) jumpQueued = true;
    if (e.code === "KeyM" && !e.repeat) hud.toast(audio.toggleMute() ? copy.muted : copy.unmuted);
    keys.add(e.code);
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);
  const onResize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };
  const onVisibility = () => {
    if (document.hidden) pause();
  };

  document.addEventListener("pointerlockchange", onPointerLockChange);
  document.addEventListener("mousemove", onMouseMove);
  canvas.addEventListener("mousedown", onMouseDown);
  document.addEventListener("mouseup", onMouseUp);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);

  // ---- Frame -------------------------------------------------------------
  let recoil = 0;
  let flashTime = 0;
  let eyeY = PLAYER_EYE;
  let bob = 0;
  const forwardDir = new THREE.Vector3();
  const muzzle = new THREE.Vector3();

  function playerInput() {
    const held = (...codes: string[]) => codes.some((c) => keys.has(c));
    const forward = (held("KeyW", "ArrowUp") ? 1 : 0) - (held("KeyS", "ArrowDown") ? 1 : 0);
    const strafe = (held("KeyD", "ArrowRight") ? 1 : 0) - (held("KeyA", "ArrowLeft") ? 1 : 0);
    const sin = Math.sin(player.yaw);
    const cos = Math.cos(player.yaw);
    let wishX = -sin * forward + cos * strafe;
    let wishZ = -cos * forward - sin * strafe;
    const len = Math.hypot(wishX, wishZ);
    if (len > 0) {
      wishX /= len;
      wishZ /= len;
    }
    const jump = jumpQueued;
    jumpQueued = false;
    return { wishX, wishZ, jump };
  }

  function simulate(dt: number) {
    const input = playerInput();
    sim.step(dt, input);
    if (player.onGround && (input.wishX !== 0 || input.wishZ !== 0)) bob += dt * 10;

    if (firing && state === "playing") {
      camera.getWorldDirection(forwardDir);
      forwardDir.x += (Math.random() - 0.5) * 0.008;
      forwardDir.y += (Math.random() - 0.5) * 0.008;
      forwardDir.normalize();
      gun.muzzle.getWorldPosition(muzzle);
      if (sim.playerFire(camera.position, forwardDir, muzzle)) {
        audio.shoot();
        recoil = 1;
        flashTime = 0.05;
        player.pitch = Math.min(1.45, player.pitch + 0.004);
      }
    }

    if (!player.alive && state === "playing") {
      hud.banner(copy.respawn(Math.max(1, Math.ceil(player.respawnIn))), 0);
    }
  }

  function updateHud() {
    hud.setHealth(player.hp);
    const own = sim.match.flags.blue;
    const enemy = sim.match.flags.red;
    hud.setFlags(own.status, enemy.status);
    const carrying = enemy.status === "carried" && enemy.carrierId === player.id;
    hud.setCarrying(carrying && player.alive);
    let goal = enemy.pos;
    let label = copy.objectiveSteal;
    if (carrying) {
      goal = own.status === "home" ? own.home : own.pos;
      label = own.status === "home" ? copy.objectiveHome : copy.objectiveRecover;
    } else if (own.status !== "home") {
      goal = own.pos;
      label = copy.objectiveRecover;
    }
    hud.setObjective(`${label} · ${Math.round(flat(player.pos, goal))} m`);
  }

  function updateVisuals(dt: number, time: number) {
    for (const f of sim.fighters) {
      const model = models.get(f.id);
      if (!model) continue;
      if (f.alive) {
        model.group.visible = true;
        model.group.position.set(f.pos.x, f.pos.y, f.pos.z);
        model.group.rotation.set(0, f.yaw, 0);
        const moving = Math.hypot(f.vx, f.vz) > 0.5 && f.onGround;
        model.body.position.y = 0.78 + (moving ? Math.abs(Math.sin(time * 11 + f.pos.x)) * 0.05 : 0);
      } else {
        // Topple, then vanish until respawn.
        model.group.rotation.x = -Math.min(1, f.deadFor / 0.35) * (Math.PI / 2);
        model.group.visible = f.deadFor < 1.4;
      }
    }

    for (const team of ["blue", "red"] as const) {
      const flag = sim.match.flags[team];
      const model = flags[team];
      const carrier = flag.status === "carried" ? sim.byId(flag.carrierId) : null;
      if (carrier) {
        model.group.visible = !carrier.isPlayer;
        model.group.position.set(
          carrier.pos.x + Math.sin(carrier.yaw) * 0.35,
          carrier.pos.y + 0.35,
          carrier.pos.z + Math.cos(carrier.yaw) * 0.35,
        );
        model.group.rotation.y = carrier.yaw + Math.PI / 2;
        model.group.scale.setScalar(0.8);
      } else {
        model.group.visible = true;
        model.group.position.set(flag.pos.x, flag.pos.y, flag.pos.z);
        model.group.rotation.y = Math.PI / 2 + Math.sin(time * 0.3) * 0.4;
        model.group.scale.setScalar(1);
      }
      const beam = model.beam.material as THREE.MeshBasicMaterial;
      beam.opacity = flag.status === "home" ? 0.14 : 0.26 + Math.sin(time * 6) * 0.08;
      waveFlag(model, time + (team === "red" ? 1.3 : 0));
    }

    sim.packs.forEach((pack, i) => {
      const model = packModels[i];
      if (!model) return;
      model.visible = pack.cooldown <= 0;
      model.rotation.y = time * 1.6;
      // Only the cross floats; the pad stays on the floor.
      const lift = Math.sin(time * 2.4) * 0.08;
      model.children[0]?.position.setY(lift);
      model.children[1]?.position.setY(lift);
    });

    tracers.update(dt);

    // Camera: first person while playing, slow flyover on the title screen.
    if (state === "start") {
      const angle = time * 0.08;
      camera.position.set(Math.sin(angle) * 34, 26, Math.cos(angle) * 46);
      camera.lookAt(0, 0, 0);
      gun.group.visible = false;
      return;
    }
    gun.group.visible = player.alive;
    const targetEye = player.alive ? PLAYER_EYE : 0.4;
    eyeY += (player.pos.y + targetEye - eyeY) * (1 - Math.exp(-dt * 18));
    camera.position.set(player.pos.x, eyeY, player.pos.z);
    camera.rotation.set(player.pitch, player.yaw, player.alive ? 0 : 0.35);

    recoil = Math.max(0, recoil - dt * 9);
    flashTime = Math.max(0, flashTime - dt);
    gun.group.position.set(0.22 + Math.sin(bob) * 0.01, -0.2 - Math.abs(Math.cos(bob)) * 0.008, -0.42 + recoil * 0.05);
    gun.group.rotation.x = recoil * 0.08;
    gun.flash.visible = flashTime > 0;
    gun.light.intensity = flashTime > 0 ? 6 : 0;
  }

  let raf = 0;
  let last = performance.now();
  let time = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(1 / 30, (now - last) / 1000);
    last = now;
    time += dt;
    if (state === "playing") {
      simulate(dt);
      updateHud();
    }
    updateVisuals(dt, time);
    renderer.render(scene, camera);
  };

  hud.setFlags("home", "home");
  hud.showScreen("start");
  raf = requestAnimationFrame(frame);

  function exit() {
    cancelAnimationFrame(raf);
    document.removeEventListener("pointerlockchange", onPointerLockChange);
    document.removeEventListener("mousemove", onMouseMove);
    canvas.removeEventListener("mousedown", onMouseDown);
    document.removeEventListener("mouseup", onMouseUp);
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
    if (document.pointerLockElement) document.exitPointerLock();
    audio.dispose();
    disposeTree(scene);
    renderer.dispose();
    container.remove();
    document.documentElement.style.overflow = previousOverflow;
    onExit();
  }
}
