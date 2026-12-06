// Scroll choreography for the Starmind post.
// Progressive enhancement: the markup is fully readable without this file.

const roots = [...document.querySelectorAll(".sm")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (roots.length > 0) {
  roots.forEach((root) => root.classList.add("sm-js"));
  initReveal();
  initStarfield();
  initHeroParallax();
  initWords();
  initScenes();
  initCounters();
  initTabs();
  initJobFilter();
}

function initReveal() {
  const items = document.querySelectorAll(".sm [data-sm-reveal], .sm-cost");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
}

function initStarfield() {
  const canvas = document.querySelector("[data-sm-stars]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let stars = [];
  let width = 0;
  let height = 0;
  let visible = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((width * height) / 2600);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.1 + 0.2,
      z: Math.random() * 0.8 + 0.2,
      p: Math.random() * Math.PI * 2,
    }));
  };

  const draw = (t) => {
    ctx.clearRect(0, 0, width, height);
    const scroll = window.scrollY;
    for (const s of stars) {
      const twinkle = reduceMotion ? 1 : 0.55 + Math.sin(t / 900 + s.p) * 0.45;
      const y = (s.y - scroll * s.z * 0.25) % height;
      ctx.globalAlpha = s.z * twinkle;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc((s.x + (reduceMotion ? 0 : t * 0.004 * s.z)) % width, y < 0 ? y + height : y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const loop = (t) => {
    if (visible) draw(t);
    if (!reduceMotion) requestAnimationFrame(loop);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }).observe(canvas);
  }
  requestAnimationFrame(loop);
}

function initHeroParallax() {
  const hero = document.querySelector(".sm-hero");
  if (!hero || reduceMotion) return;
  const update = () => {
    const rect = hero.getBoundingClientRect();
    const p = Math.min(Math.max(-rect.top / rect.height, 0), 1);
    hero.style.setProperty("--sm-hero-p", p.toFixed(3));
  };
  onScroll(update);
}

function initWords() {
  document.querySelectorAll("[data-sm-words]").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true">${escapeHtml(w)}</span>`).join(" ");
    const spans = [...el.querySelectorAll(".w")];
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block enters at 85% of the viewport, 1 when it reaches 35%.
      const p = clamp01((vh * 0.85 - rect.top) / (vh * 0.5 + rect.height * 0.6));
      const lit = reduceMotion ? spans.length : Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < lit));
    };
    onScroll(update);
  });
}

function initScenes() {
  document.querySelectorAll("[data-sm-scene]").forEach((scene) => {
    const steps = [...scene.querySelectorAll("[data-sm-step]")];
    const stage = scene.querySelector("[data-sm-stage]");
    if (steps.length === 0) return;
    let current = -1;
    const update = () => {
      const rect = scene.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? clamp01(-rect.top / travel) : 0;
      const index = Math.min(steps.length - 1, Math.floor(p * steps.length));
      if (index === current) return;
      current = index;
      steps.forEach((s, i) => s.classList.toggle("is-active", i === index));
      if (stage) stage.dataset.active = String(index);
    };
    onScroll(update);
  });
}

function initCounters() {
  const counters = document.querySelectorAll("[data-sm-count]");
  if (counters.length === 0) return;
  const run = (el) => {
    const to = Number(el.dataset.smCount);
    const decimals = Number(el.dataset.decimals || 0);
    const format = (n) => n.toLocaleString("es-CL", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    if (reduceMotion) {
      el.textContent = format(to);
      return;
    }
    const start = performance.now();
    const duration = 1800;
    const tick = (now) => {
      const t = clamp01((now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = format(to * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!("IntersectionObserver" in window)) return;
  counters.forEach((el) => {
    el.textContent = "0";
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => io.observe(el));
}

function initTabs() {
  document.querySelectorAll("[data-sm-tabs]").forEach((group) => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        select(next);
      });
    });
    select(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
  });
}

function initJobFilter() {
  const chips = [...document.querySelectorAll("[data-sm-filter]")];
  const jobs = [...document.querySelectorAll("[data-sm-job]")];
  const status = document.querySelector("[data-sm-job-status]");
  if (chips.length === 0) return;
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const group = chip.dataset.smFilter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      let shown = 0;
      jobs.forEach((job, i) => {
        const match = group === "all" || job.dataset.smJob === group;
        job.hidden = !match;
        if (!match) return;
        shown += 1;
        if (reduceMotion) return;
        job.classList.add("is-entering");
        setTimeout(() => job.classList.remove("is-entering"), 30 + Math.min(i, 20) * 25);
      });
      if (status) status.textContent = `${shown} ${shown === 1 ? "rol visible" : "roles visibles"}`;
    });
  });
}

function onScroll(fn) {
  let queued = false;
  const run = () => {
    queued = false;
    fn();
  };
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(run);
  };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request, { passive: true });
  fn();
}

function clamp01(n) {
  return Math.min(Math.max(n, 0), 1);
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
