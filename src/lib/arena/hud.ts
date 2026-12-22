// DOM overlay for the arena: HUD, menus and copy in both site languages.

import type { Team } from "./level.ts";
import type { FlagStatus } from "./rules.ts";

export type Lang = "es" | "en";

const COPY = {
  es: {
    title: "Bandera Enemiga",
    kicker: "Encontraste la arena oculta",
    intro: "Robá la bandera roja de la base enemiga y traela a la tuya. Tu bandera tiene que estar en casa para anotar. Gana el primero en llegar a 3 capturas.",
    controls: [
      ["W A S D", "moverse"],
      ["Mouse", "apuntar"],
      ["Click", "disparar"],
      ["Espacio", "saltar"],
      ["M", "silenciar"],
      ["Esc", "pausa"],
    ],
    start: "Entrar a la arena",
    resume: "Seguir jugando",
    exit: "Volver al blog",
    paused: "Pausa",
    rematch: "Revancha",
    victory: "Victoria",
    defeat: "Derrota",
    blue: "Azul",
    red: "Rojo",
    you: "Vos",
    ownFlag: "Tu bandera",
    enemyFlag: "Bandera enemiga",
    status: { home: "en base", carried: "robada", dropped: "en el piso" } as Record<FlagStatus, string>,
    objectiveSteal: "Bandera enemiga",
    objectiveHome: "Llevala a tu base",
    objectiveRecover: "Recuperá tu bandera",
    objectiveWait: "Esperá que vuelva tu bandera",
    respawn: (s: number) => `Te eliminaron. Volvés en ${s}…`,
    killed: (a: string, b: string) => `${a} eliminó a ${b}`,
    taken: (who: string, team: string) => `${who} robó la bandera ${team}`,
    dropped: (team: string) => `La bandera ${team} quedó en el piso`,
    returned: (team: string) => `La bandera ${team} volvió a su base`,
    captured: (who: string, team: string) => `${who} capturó para el equipo ${team}`,
    teamName: { blue: "azul", red: "roja" } as Record<Team, string>,
    teamLabel: { blue: "azul", red: "rojo" } as Record<Team, string>,
    stats: (c: number, k: number, d: number) => `Capturas ${c} · Eliminaciones ${k} · Muertes ${d}`,
    desktopOnly: "Necesitás teclado y mouse para jugar.",
    muted: "Sonido apagado",
    unmuted: "Sonido encendido",
    carrying: "¡Tenés la bandera!",
  },
  en: {
    title: "Enemy Flag",
    kicker: "You found the hidden arena",
    intro: "Steal the red flag from the enemy base and bring it back to yours. Your own flag must be at home to score. First to 3 captures wins.",
    controls: [
      ["W A S D", "move"],
      ["Mouse", "aim"],
      ["Click", "shoot"],
      ["Space", "jump"],
      ["M", "mute"],
      ["Esc", "pause"],
    ],
    start: "Enter the arena",
    resume: "Keep playing",
    exit: "Back to the blog",
    paused: "Paused",
    rematch: "Rematch",
    victory: "Victory",
    defeat: "Defeat",
    blue: "Blue",
    red: "Red",
    you: "You",
    ownFlag: "Your flag",
    enemyFlag: "Enemy flag",
    status: { home: "at base", carried: "stolen", dropped: "dropped" } as Record<FlagStatus, string>,
    objectiveSteal: "Enemy flag",
    objectiveHome: "Take it to your base",
    objectiveRecover: "Recover your flag",
    objectiveWait: "Wait for your flag to return",
    respawn: (s: number) => `You were eliminated. Back in ${s}…`,
    killed: (a: string, b: string) => `${a} eliminated ${b}`,
    taken: (who: string, team: string) => `${who} took the ${team} flag`,
    dropped: (team: string) => `The ${team} flag was dropped`,
    returned: (team: string) => `The ${team} flag returned to base`,
    captured: (who: string, team: string) => `${who} scored for ${team}`,
    teamName: { blue: "blue", red: "red" } as Record<Team, string>,
    teamLabel: { blue: "blue", red: "red" } as Record<Team, string>,
    stats: (c: number, k: number, d: number) => `Captures ${c} · Eliminations ${k} · Deaths ${d}`,
    desktopOnly: "You need a keyboard and mouse to play.",
    muted: "Sound off",
    unmuted: "Sound on",
    carrying: "You have the flag!",
  },
};

export type Copy = (typeof COPY)["es"];
export const copyFor = (lang: Lang): Copy => COPY[lang];

const STYLE = `
.arena-root{position:fixed;inset:0;z-index:2147483000;background:#0d1222;color:#eef2ff;font-family:var(--font-sans,system-ui,sans-serif);user-select:none;-webkit-user-select:none;cursor:default}
.arena-root canvas{display:block;width:100%;height:100%}
.arena-hud{position:absolute;inset:0;pointer-events:none}
.arena-score{position:absolute;top:18px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:8px 18px;border-radius:999px;background:rgba(10,14,28,.62);backdrop-filter:blur(8px);font-weight:700;letter-spacing:.02em;font-size:15px}
.arena-score b{font-size:22px;font-variant-numeric:tabular-nums}
.arena-score .blue{color:#7fb0ff}.arena-score .red{color:#ff8a8f}.arena-score .sep{opacity:.4}
.arena-flags{position:absolute;top:66px;left:50%;transform:translateX(-50%);display:flex;gap:18px;font-size:12.5px;color:rgba(238,242,255,.78);white-space:nowrap}
.arena-flags span[data-state=carried],.arena-flags span[data-state=dropped]{color:#ffd166;font-weight:600}
.arena-objective{position:absolute;top:92px;left:50%;transform:translateX(-50%);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:rgba(238,242,255,.6)}
.arena-crosshair{position:absolute;left:50%;top:50%;width:22px;height:22px;transform:translate(-50%,-50%)}
.arena-crosshair i{position:absolute;background:rgba(255,255,255,.9);box-shadow:0 0 2px rgba(0,0,0,.8)}
.arena-crosshair i:nth-child(1){left:10px;top:0;width:2px;height:7px}.arena-crosshair i:nth-child(2){left:10px;bottom:0;width:2px;height:7px}
.arena-crosshair i:nth-child(3){top:10px;left:0;height:2px;width:7px}.arena-crosshair i:nth-child(4){top:10px;right:0;height:2px;width:7px}
.arena-hitmarker{position:absolute;left:50%;top:50%;width:26px;height:26px;transform:translate(-50%,-50%) rotate(45deg);opacity:0;transition:opacity 120ms ease-out}
.arena-hitmarker::before,.arena-hitmarker::after{content:"";position:absolute;background:#fff;left:12px;top:0;width:2px;height:26px;clip-path:polygon(0 0,100% 0,100% 30%,0 30%,0 70%,100% 70%,100% 100%,0 100%)}
.arena-hitmarker::after{transform:rotate(90deg)}
.arena-hitmarker.on{opacity:1;transition:none}.arena-hitmarker.head::before,.arena-hitmarker.head::after{background:#ffd166}
.arena-health{position:absolute;left:24px;bottom:22px;display:flex;align-items:center;gap:12px;padding:10px 16px;border-radius:14px;background:rgba(10,14,28,.62);backdrop-filter:blur(8px)}
.arena-health span{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;min-width:3ch}
.arena-health .bar{width:160px;height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.arena-health .bar i{display:block;height:100%;background:linear-gradient(90deg,#34d399,#a7f3d0);transition:width 180ms ease-out}
.arena-health.low .bar i{background:linear-gradient(90deg,#ef4444,#fca5a5)}
.arena-feed{position:absolute;right:22px;top:18px;display:flex;flex-direction:column;align-items:flex-end;gap:6px;font-size:13px}
.arena-feed div{padding:5px 11px;border-radius:8px;background:rgba(10,14,28,.62);animation:arena-in 220ms cubic-bezier(.22,1,.36,1)}
.arena-banner{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);font-family:var(--font-display,Georgia,serif);font-size:clamp(28px,4vw,46px);text-align:center;text-shadow:0 2px 18px rgba(0,0,0,.6);opacity:0;transition:opacity 260ms ease-out}
.arena-banner.on{opacity:1}
.arena-vignette{position:absolute;inset:0;box-shadow:inset 0 0 160px rgba(239,68,68,.75);opacity:0;transition:opacity 300ms ease-out}
.arena-vignette.on{opacity:1;transition:none}
.arena-carry{position:absolute;left:50%;bottom:30px;transform:translateX(-50%);padding:8px 16px;border-radius:999px;background:rgba(229,72,77,.9);font-weight:700;font-size:14px;display:none}
.arena-carry.on{display:block;animation:arena-pulse 1.2s ease-in-out infinite}
.arena-toast{position:absolute;right:22px;bottom:22px;font-size:12px;color:rgba(238,242,255,.7)}
.arena-screen{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse at center,rgba(13,18,34,.55),rgba(5,8,18,.9));pointer-events:auto}
.arena-screen[hidden]{display:none}
.arena-card{width:min(520px,calc(100vw - 32px));padding:34px 34px 28px;border-radius:22px;background:rgba(17,23,42,.86);border:1px solid rgba(148,163,255,.18);box-shadow:0 30px 80px rgba(0,0,0,.45);animation:arena-in 320ms cubic-bezier(.22,1,.36,1)}
.arena-card .kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#7fb0ff;margin:0 0 8px}
.arena-card h2{font-family:var(--font-display,Georgia,serif);font-weight:400;font-size:44px;line-height:1.05;margin:0 0 12px;color:#fff;letter-spacing:-.01em}
.arena-card p{margin:0 0 18px;font-size:15px;line-height:1.6;color:rgba(238,242,255,.8)}
.arena-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 24px;padding:0;list-style:none}
.arena-keys li{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05);font-size:12px;color:rgba(238,242,255,.65)}
.arena-keys kbd{font-family:var(--font-mono,monospace);font-size:12.5px;color:#fff}
.arena-actions{display:flex;gap:10px;flex-wrap:wrap}
.arena-actions button{appearance:none;border:0;border-radius:12px;padding:12px 18px;font:600 14px/1 var(--font-sans,system-ui,sans-serif);cursor:pointer;transition:transform 160ms cubic-bezier(.22,1,.36,1),background-color 160ms}
.arena-actions .primary{background:#2563eb;color:#fff}.arena-actions .primary:hover{background:#1d4ed8;transform:translateY(-1px)}
.arena-actions .ghost{background:rgba(255,255,255,.08);color:#eef2ff}.arena-actions .ghost:hover{background:rgba(255,255,255,.14)}
.arena-actions button:focus-visible{outline:2px solid #93c5fd;outline-offset:2px}
@keyframes arena-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes arena-pulse{50%{opacity:.75}}
@media (prefers-reduced-motion:reduce){.arena-card,.arena-feed div{animation:none}.arena-carry.on{animation:none}}
`;

export interface Hud {
  root: HTMLDivElement;
  setScore(blue: number, red: number): void;
  setFlags(own: FlagStatus, enemy: FlagStatus): void;
  setObjective(text: string): void;
  setHealth(hp: number): void;
  setCarrying(on: boolean): void;
  hitmarker(headshot: boolean): void;
  damage(): void;
  feed(text: string): void;
  banner(text: string, ms?: number): void;
  toast(text: string): void;
  showScreen(kind: "start" | "pause" | "end", opts?: { won?: boolean; stats?: string }): void;
  hideScreen(): void;
}

export function createHud(container: HTMLElement, copy: Copy, actions: { start(): void; exit(): void; rematch(): void }): Hud {
  const style = document.createElement("style");
  style.textContent = STYLE;
  container.append(style);

  const root = document.createElement("div");
  root.className = "arena-hud";
  root.innerHTML = `
    <div class="arena-score"><span class="blue">${copy.blue} <b data-score="blue">0</b></span><span class="sep">—</span><span class="red"><b data-score="red">0</b> ${copy.red}</span></div>
    <div class="arena-flags"><span data-flag="own"></span><span data-flag="enemy"></span></div>
    <div class="arena-objective"></div>
    <div class="arena-crosshair"><i></i><i></i><i></i><i></i></div>
    <div class="arena-hitmarker"></div>
    <div class="arena-health"><span>100</span><div class="bar"><i style="width:100%"></i></div></div>
    <div class="arena-feed"></div>
    <div class="arena-banner"></div>
    <div class="arena-vignette"></div>
    <div class="arena-carry">${copy.carrying} ${copy.objectiveHome}</div>
    <div class="arena-toast"></div>`;
  container.append(root);

  const screen = document.createElement("div");
  screen.className = "arena-screen";
  screen.setAttribute("role", "dialog");
  screen.setAttribute("aria-modal", "true");
  container.append(screen);

  const q = <T extends Element>(sel: string) => root.querySelector(sel) as T;
  const scoreBlue = q<HTMLElement>('[data-score="blue"]');
  const scoreRed = q<HTMLElement>('[data-score="red"]');
  const ownFlag = q<HTMLElement>('[data-flag="own"]');
  const enemyFlag = q<HTMLElement>('[data-flag="enemy"]');
  const objective = q<HTMLElement>(".arena-objective");
  const health = q<HTMLElement>(".arena-health");
  const healthText = q<HTMLElement>(".arena-health span");
  const healthBar = q<HTMLElement>(".arena-health .bar i");
  const hit = q<HTMLElement>(".arena-hitmarker");
  const vignette = q<HTMLElement>(".arena-vignette");
  const feedBox = q<HTMLElement>(".arena-feed");
  const bannerBox = q<HTMLElement>(".arena-banner");
  const carry = q<HTMLElement>(".arena-carry");
  const toastBox = q<HTMLElement>(".arena-toast");

  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };
  let hitTimer = 0;
  let vignetteTimer = 0;
  let bannerTimer = 0;
  let toastTimer = 0;

  const keys = copy.controls.map(([k, label]) => `<li><kbd>${k}</kbd>${label}</li>`).join("");

  return {
    root,
    setScore(blue, red) {
      scoreBlue.textContent = String(blue);
      scoreRed.textContent = String(red);
    },
    setFlags(own, enemy) {
      ownFlag.textContent = `${copy.ownFlag}: ${copy.status[own]}`;
      ownFlag.dataset.state = own;
      enemyFlag.textContent = `${copy.enemyFlag}: ${copy.status[enemy]}`;
      enemyFlag.dataset.state = enemy;
    },
    setObjective(text) {
      if (objective.textContent !== text) objective.textContent = text;
    },
    setHealth(hp) {
      const value = Math.max(0, Math.round(hp));
      healthText.textContent = String(value);
      healthBar.style.width = `${value}%`;
      health.classList.toggle("low", value <= 30);
    },
    setCarrying(on) {
      carry.classList.toggle("on", on);
    },
    hitmarker(headshot) {
      hit.classList.add("on");
      hit.classList.toggle("head", headshot);
      clearTimeout(hitTimer);
      hitTimer = later(() => hit.classList.remove("on"), 90);
    },
    damage() {
      vignette.classList.add("on");
      clearTimeout(vignetteTimer);
      vignetteTimer = later(() => vignette.classList.remove("on"), 60);
    },
    feed(text) {
      const row = document.createElement("div");
      row.textContent = text;
      feedBox.append(row);
      while (feedBox.children.length > 5) feedBox.firstElementChild?.remove();
      later(() => row.remove(), 4500);
    },
    banner(text, ms = 1800) {
      bannerBox.textContent = text;
      bannerBox.classList.add("on");
      clearTimeout(bannerTimer);
      if (ms > 0) bannerTimer = later(() => bannerBox.classList.remove("on"), ms);
    },
    toast(text) {
      toastBox.textContent = text;
      clearTimeout(toastTimer);
      toastTimer = later(() => (toastBox.textContent = ""), 1600);
    },
    showScreen(kind, opts = {}) {
      const title = kind === "start" ? copy.title : kind === "pause" ? copy.paused : opts.won ? copy.victory : copy.defeat;
      const kicker = kind === "start" ? copy.kicker : copy.title;
      const body = kind === "end" ? opts.stats ?? "" : copy.intro;
      const primary = kind === "start" ? copy.start : kind === "pause" ? copy.resume : copy.rematch;
      screen.innerHTML = `
        <div class="arena-card">
          <p class="kicker">${kicker}</p>
          <h2>${title}</h2>
          <p>${body}</p>
          ${kind === "end" ? "" : `<ul class="arena-keys">${keys}</ul>`}
          <div class="arena-actions">
            <button type="button" class="primary" data-action="primary">${primary}</button>
            <button type="button" class="ghost" data-action="exit">${copy.exit}</button>
          </div>
        </div>`;
      screen.hidden = false;
      (screen.querySelector('[data-action="primary"]') as HTMLButtonElement).addEventListener("click", () =>
        kind === "end" ? actions.rematch() : actions.start(),
      );
      (screen.querySelector('[data-action="exit"]') as HTMLButtonElement).addEventListener("click", () => actions.exit());
      (screen.querySelector('[data-action="primary"]') as HTMLButtonElement).focus();
    },
    hideScreen() {
      screen.hidden = true;
    },
  };
}
