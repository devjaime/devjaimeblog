// Three.js scene construction for the arena: lighting, map geometry,
// characters, flags, pickups and the first-person weapon.

import * as THREE from "three";
import type { Box, Level, Team } from "./level.ts";

export const TEAM_COLOR: Record<Team, number> = { blue: 0x3b82f6, red: 0xe5484d };
const FOG_COLOR = 0x1a2140;

function gridTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d") as CanvasRenderingContext2D;
  g.fillStyle = "#4a5168";
  g.fillRect(0, 0, size, size);
  // Subtle concrete speckle.
  for (let i = 0; i < 1400; i++) {
    const shade = 70 + Math.random() * 20;
    g.fillStyle = `rgba(${shade},${shade + 4},${shade + 18},0.35)`;
    g.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  g.strokeStyle = "rgba(20,24,40,0.55)";
  g.lineWidth = 3;
  g.strokeRect(0, 0, size, size);
  g.strokeStyle = "rgba(160,175,220,0.08)";
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(size / 2, 0);
  g.lineTo(size / 2, size);
  g.moveTo(0, size / 2);
  g.lineTo(size, size / 2);
  g.stroke();
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const MATERIALS = {
  outer: new THREE.MeshStandardMaterial({ color: 0x2f3650, roughness: 0.95 }),
  wall: new THREE.MeshStandardMaterial({ color: 0x5d6684, roughness: 0.85 }),
  cover: new THREE.MeshStandardMaterial({ color: 0x8a7458, roughness: 0.8 }),
  platform: new THREE.MeshStandardMaterial({ color: 0x6f7896, roughness: 0.75 }),
  step: new THREE.MeshStandardMaterial({ color: 0x7c86a6, roughness: 0.75 }),
  pillar: new THREE.MeshStandardMaterial({ color: 0x8b95b3, roughness: 0.6, metalness: 0.15 }),
};

export function buildWorld(scene: THREE.Scene, level: Level) {
  scene.background = new THREE.Color(FOG_COLOR);
  scene.fog = new THREE.Fog(FOG_COLOR, 35, 125);

  scene.add(new THREE.HemisphereLight(0xb9c8ff, 0x2a2438, 1.1));
  const sun = new THREE.DirectionalLight(0xffd7a8, 1.9);
  sun.position.set(28, 48, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const cam = sun.shadow.camera;
  cam.left = -45;
  cam.right = 45;
  cam.top = 75;
  cam.bottom = -75;
  cam.near = 1;
  cam.far = 140;
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const { minX, maxX, minZ, maxZ } = level.bounds;
  const floorTex = gridTexture();
  floorTex.repeat.set((maxX - minX) / 4, (maxZ - minZ) / 4);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(maxX - minX, maxZ - minZ),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.92 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Team-tinted floor halos so each base reads at a glance.
  for (const team of ["blue", "red"] as const) {
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(15, 48),
      new THREE.MeshBasicMaterial({ color: TEAM_COLOR[team], transparent: true, opacity: 0.09, depthWrite: false }),
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(level.flags[team].x, 0.02, level.flags[team].z);
    scene.add(halo);
  }

  for (const b of level.boxes) scene.add(boxMesh(b));

  // Glowing team strips along the top of base walls.
  for (const b of level.boxes) {
    if (!b.team || b.kind !== "wall") continue;
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(b.max.x - b.min.x + 0.02, 0.18, b.max.z - b.min.z + 0.02),
      new THREE.MeshStandardMaterial({ color: TEAM_COLOR[b.team], emissive: TEAM_COLOR[b.team], emissiveIntensity: 1.4 }),
    );
    strip.position.set((b.min.x + b.max.x) / 2, b.max.y - 0.5, (b.min.z + b.max.z) / 2);
    scene.add(strip);
  }

  // Soft colored fill at each base.
  for (const team of ["blue", "red"] as const) {
    const light = new THREE.PointLight(TEAM_COLOR[team], 40, 26, 2);
    const f = level.flags[team];
    light.position.set(f.x, 5, f.z);
    scene.add(light);
  }
}

function boxMesh(b: Box): THREE.Mesh {
  const w = b.max.x - b.min.x;
  const h = b.max.y - b.min.y;
  const d = b.max.z - b.min.z;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATERIALS[b.kind]);
  mesh.position.set(b.min.x + w / 2, b.min.y + h / 2, b.min.z + d / 2);
  mesh.castShadow = b.kind !== "outer";
  mesh.receiveShadow = true;
  return mesh;
}

export interface CharacterModel {
  group: THREE.Group;
  body: THREE.Mesh;
}

const bodyGeometry = new THREE.CapsuleGeometry(0.34, 0.85, 6, 12);
const headGeometry = new THREE.SphereGeometry(0.22, 16, 12);
const visorGeometry = new THREE.BoxGeometry(0.3, 0.08, 0.12);
const gunGeometry = new THREE.BoxGeometry(0.1, 0.12, 0.6);

export function characterModel(team: Team): CharacterModel {
  const group = new THREE.Group();
  const color = TEAM_COLOR[team];
  const suit = new THREE.MeshStandardMaterial({ color: 0x2b3145, roughness: 0.55, metalness: 0.2 });
  const accent = new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: color, emissiveIntensity: 0.35 });
  const body = new THREE.Mesh(bodyGeometry, suit);
  body.position.y = 0.78;
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.32, 0.36), accent);
  chest.position.y = 1.05;
  chest.castShadow = true;
  const head = new THREE.Mesh(headGeometry, suit);
  head.position.y = 1.58;
  head.castShadow = true;
  const visor = new THREE.Mesh(
    visorGeometry,
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 2.2 }),
  );
  visor.position.set(0, 1.6, -0.17);
  const gun = new THREE.Mesh(gunGeometry, new THREE.MeshStandardMaterial({ color: 0x1b1f2b, roughness: 0.4 }));
  gun.position.set(0.26, 1.1, -0.35);
  gun.castShadow = true;
  group.add(body, chest, head, visor, gun);
  return { group, body };
}

export interface FlagModel {
  group: THREE.Group;
  cloth: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
  beam: THREE.Mesh;
  base: THREE.Mesh;
  restX: Float32Array;
}

export function flagModel(team: Team): FlagModel {
  const color = TEAM_COLOR[team];
  const group = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 2.4, 8),
    new THREE.MeshStandardMaterial({ color: 0xd6dbe8, metalness: 0.6, roughness: 0.3 }),
  );
  pole.position.y = 1.2;
  pole.castShadow = true;
  const clothGeometry = new THREE.PlaneGeometry(1.1, 0.7, 10, 4);
  clothGeometry.translate(0.55, 0, 0);
  const cloth = new THREE.Mesh(
    clothGeometry,
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.45, side: THREE.DoubleSide }),
  );
  cloth.position.y = 2.0;
  cloth.castShadow = true;
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.35, 40, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  beam.position.y = 20;
  group.add(pole, cloth, beam);
  const base = new THREE.Mesh(
    new THREE.TorusGeometry(1.1, 0.06, 8, 40),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.6 }),
  );
  base.rotation.x = Math.PI / 2;
  const position = clothGeometry.attributes.position as THREE.BufferAttribute;
  const restX = new Float32Array(position.count);
  for (let i = 0; i < position.count; i++) restX[i] = position.getX(i);
  return { group, cloth, beam, base, restX };
}

/** Waves the flag cloth; amplitude grows away from the pole. */
export function waveFlag(flag: FlagModel, time: number) {
  const position = flag.cloth.geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const x = flag.restX[i] ?? 0;
    position.setZ(i, Math.sin(x * 5 - time * 6) * 0.09 * x);
  }
  position.needsUpdate = true;
}

export function healthPackModel(): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.9 });
  const a = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.18), mat);
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.18), mat);
  group.add(a, b);
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.8, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0x2b3145, roughness: 0.6 }),
  );
  pad.position.y = -0.75;
  pad.receiveShadow = true;
  group.add(pad);
  return group;
}

export interface Viewmodel {
  group: THREE.Group;
  muzzle: THREE.Object3D;
  flash: THREE.Mesh;
  light: THREE.PointLight;
}

export function viewmodel(): Viewmodel {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x252a38, roughness: 0.35, metalness: 0.55 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.5), metal);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.09), metal);
  grip.position.set(0, -0.12, 0.12);
  grip.rotation.x = 0.25;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.34, 10), metal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.02, -0.4);
  const glow = new THREE.Mesh(
    new THREE.BoxGeometry(0.015, 0.03, 0.38),
    new THREE.MeshStandardMaterial({ color: TEAM_COLOR.blue, emissive: TEAM_COLOR.blue, emissiveIntensity: 2.5 }),
  );
  glow.position.set(0.062, 0.02, -0.02);
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.02, -0.6);
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xbfd8ff, transparent: true, opacity: 0.95 }),
  );
  flash.position.copy(muzzle.position);
  flash.visible = false;
  const light = new THREE.PointLight(0x9cc2ff, 0, 6, 2);
  light.position.copy(muzzle.position);
  group.add(body, grip, barrel, glow, muzzle, flash, light);
  group.position.set(0.22, -0.2, -0.42);
  group.scale.setScalar(0.8);
  return { group, muzzle, flash, light };
}

export interface TracerPool {
  fire(from: THREE.Vector3, to: THREE.Vector3, color: number): void;
  update(dt: number): void;
}

export function tracerPool(scene: THREE.Scene, size = 32): TracerPool {
  const items = Array.from({ length: size }, () => {
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const material = new THREE.LineBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    const line = new THREE.Line(geometry, material);
    line.frustumCulled = false;
    scene.add(line);
    return { line, material, life: 0 };
  });
  let next = 0;
  return {
    fire(from, to, color) {
      const item = items[next];
      next = (next + 1) % items.length;
      if (!item) return;
      const pos = item.line.geometry.attributes.position as THREE.BufferAttribute;
      pos.setXYZ(0, from.x, from.y, from.z);
      pos.setXYZ(1, to.x, to.y, to.z);
      pos.needsUpdate = true;
      item.material.color.setHex(color);
      item.life = 0.09;
      item.material.opacity = 0.9;
    },
    update(dt) {
      for (const item of items) {
        if (item.life <= 0) continue;
        item.life -= dt;
        item.material.opacity = Math.max(0, item.life / 0.09) * 0.9;
      }
    },
  };
}

/** Frees GPU resources held by everything under `root`. */
export function disposeTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    mesh.geometry?.dispose();
    const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(material)) material.forEach((m) => m.dispose());
    else if (material) {
      (material as THREE.MeshStandardMaterial).map?.dispose();
      material.dispose();
    }
  });
}
