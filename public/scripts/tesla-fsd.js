// Tesla FSD post: wires the interactive figures. Content stays readable without this script.
for (const root of document.querySelectorAll(".tf")) {
  root.classList.add("tf-js");
}

// Camera coverage: model switch and camera-group focus.
for (const cover of document.querySelectorAll("[data-tf-cover]")) {
  const modelBtns = cover.querySelectorAll("[data-model-btn]");
  const specs = cover.querySelectorAll("[data-spec]");
  const setModel = (model) => {
    cover.dataset.model = model;
    modelBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modelBtn === model)));
    specs.forEach((s) => s.classList.toggle("is-active", s.dataset.spec === model));
  };
  modelBtns.forEach((b) => b.addEventListener("click", () => setModel(b.dataset.modelBtn)));
  setModel(cover.dataset.model || "3");

  for (const btn of cover.querySelectorAll("[data-focus-btn]")) {
    const group = btn.dataset.focusBtn;
    const on = () => (cover.dataset.focus = group);
    const off = () => delete cover.dataset.focus;
    btn.addEventListener("mouseenter", on);
    btn.addEventListener("focus", on);
    btn.addEventListener("mouseleave", off);
    btn.addEventListener("blur", off);
    btn.addEventListener("click", () => (cover.dataset.focus === group ? off() : on()));
  }
}

// Network view: toggle between the human view and the network's representation.
for (const scene of document.querySelectorAll("[data-tf-scene]")) {
  const btns = scene.querySelectorAll("[data-view-btn]");
  const setView = (view) => {
    scene.dataset.view = view;
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.viewBtn === view)));
  };
  btns.forEach((b) => b.addEventListener("click", () => setView(b.dataset.viewBtn)));
  setView(scene.dataset.view || "human");
}

// SAE levels: tab behaviour with arrow-key navigation.
for (const sae of document.querySelectorAll("[data-tf-sae]")) {
  const tabs = [...sae.querySelectorAll("[role='tab']")];
  const panels = sae.querySelectorAll("[data-level-panel]");
  const select = (i, focus = false) => {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    panels.forEach((p) => p.classList.toggle("is-active", p.dataset.levelPanel === tabs[i].dataset.level));
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") select((i + 1) % tabs.length, true);
      if (e.key === "ArrowLeft") select((i - 1 + tabs.length) % tabs.length, true);
    });
  });
  select(Math.max(0, tabs.findIndex((t) => t.dataset.level === "2")));
}
