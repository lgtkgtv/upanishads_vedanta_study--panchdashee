(function () {
  "use strict";

  const DECK = window.PANCHADASHI_DECK || [];
  const STORAGE_KEY = "panchadashi_slides_state_v1";

  const HUD_FLIGHTS = [
    { pillar: "sat", label: "SAT", nodes: ["b1", "b2"] },
    { pillar: "chit", label: "CHIT", nodes: ["b3", "b4", "b6"] },
    { pillar: "ananda", label: "ANANDA", nodes: ["b5"] }
  ];
  const NODE_ORDER = ["b1", "b2", "b3", "b4", "b6", "b5"];

  const deckState = {
    idx: 0,
    showSubs: true,
    showNotes: true,
    gridMode: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(deckState, parsed);
      }
    } catch {
      // ignore storage errors
    }
    const h = window.location.hash;
    const m = /^#slide-(\d+)$/.exec(h);
    if (m) {
      const n = Number(m[1]) - 1;
      if (n >= 0 && n < DECK.length) deckState.idx = n;
    }
    if (deckState.idx < 0 || deckState.idx >= DECK.length) deckState.idx = 0;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deckState));
    } catch {
      // ignore storage errors
    }
  }

  function buildHudHtml(slide) {
    if (!slide.hudNode) return "";
    const curRank = NODE_ORDER.indexOf(slide.hudNode);
    return `
      <div class="mini-map-hud" aria-label="Three-Pillar Map Position">
        ${HUD_FLIGHTS.map(fl => {
          const isFlightActive = fl.nodes.includes(slide.hudNode);
          return `
            <div class="hud-flight ${isFlightActive ? "is-flight-active" : ""}">
              <span class="hud-flight-lbl">${fl.label}</span>
              <div class="hud-steps">
                ${fl.nodes.map(nd => {
                  const r = NODE_ORDER.indexOf(nd);
                  const cls = nd === slide.hudNode ? `active ${fl.pillar}` : (r < curRank ? "done" : "");
                  return `<span class="hud-step ${cls}" title="${nd.toUpperCase()}"></span>`;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDuration(words) {
    const secs = Math.max(20, Math.round((words / 150) * 60));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function renderStage() {
    const slide = DECK[deckState.idx];
    if (!slide) return;

    const stage = document.getElementById("slideStage");
    stage.setAttribute("data-pillar", slide.pillar);

    stage.innerHTML = `
      ${buildHudHtml(slide)}
      <div style="position:relative; z-index:4;">
        <div class="slide-eyebrow">${slide.eyebrow}</div>
        <h2 class="slide-title">${slide.title}</h2>
      </div>
      <div class="slide-body">
        ${slide.renderBody()}
      </div>
      ${deckState.showSubs ? `<div class="subtitle-band">${escapeHtml(slide.subtitle)}</div>` : ""}
      <div class="watermark-sigil">ॐ</div>
    `;

    // Timeline dots
    const dotsBox = document.getElementById("timelineDots");
    dotsBox.innerHTML = DECK.map((s, i) => `
      <button
        class="t-dot ${i === deckState.idx ? "active" : (i < deckState.idx ? "visited" : "")}"
        data-p="${s.pillar}"
        data-jump-slide="${i}"
        title="Slide ${s.id}: ${escapeHtml(s.beatLabel)}"
        aria-label="Go to slide ${s.id}"
      ></button>
    `).join("");

    dotsBox.querySelectorAll("[data-jump-slide]").forEach(btn => {
      btn.addEventListener("click", () => goToSlide(Number(btn.dataset.jumpSlide)));
    });

    // Meta counters
    document.getElementById("slideCounterLabel").textContent = `Slide ${slide.id} / ${DECK.length}`;
    document.getElementById("slideTimeLabel").textContent = `${slide.time} · ${slide.beatLabel}`;

    document.getElementById("prevSlideBtn").disabled = deckState.idx === 0;
    document.getElementById("nextSlideBtn").disabled = deckState.idx === DECK.length - 1;

    // Script & Notes Drawer
    const wordCount = slide.narration.trim().split(/\s+/).length;
    document.getElementById("scriptStatsBadge").textContent = `~${wordCount} words · ~${formatDuration(wordCount)} spoken`;
    document.getElementById("narrationText").textContent = slide.narration;
    document.getElementById("retentionNoteText").textContent = slide.retentionNote;
    document.getElementById("sourceBasisText").textContent = slide.sourceBasis;

    const notesDrawer = document.getElementById("notesDrawer");
    notesDrawer.classList.toggle("hidden", !deckState.showNotes);
    document.getElementById("toggleNotesBtn").classList.toggle("active", deckState.showNotes);
    document.getElementById("toggleSubsBtn").classList.toggle("active", deckState.showSubs);

    const gridWorkspace = document.getElementById("gridMode");
    const stageWorkspace = document.getElementById("stageMode");
    gridWorkspace.classList.toggle("hidden", !deckState.gridMode);
    stageWorkspace.classList.toggle("hidden", deckState.gridMode);
    document.getElementById("viewModeGridBtn").classList.toggle("active", deckState.gridMode);

    if (deckState.gridMode) renderGrid();

    if (window.location.hash !== `#slide-${slide.id}`) {
      history.replaceState(null, "", `#slide-${slide.id}`);
    }
  }

  function renderGrid() {
    const grid = document.getElementById("storyboardGrid");
    grid.innerHTML = DECK.map((s, i) => {
      const color = s.pillar === "sat" ? "var(--pillar-sat)" : (s.pillar === "chit" ? "var(--pillar-chit)" : "var(--pillar-ananda)");
      return `
        <button class="thumb-card ${i === deckState.idx ? "active" : ""}" data-open-thumb="${i}">
          <div class="thumb-top">
            <span><span class="thumb-pillar-dot" style="background:${color};"></span> Slide ${s.id}</span>
            <span>${s.time} · ${escapeHtml(s.beatLabel)}</span>
          </div>
          <div class="thumb-title">${s.title}</div>
          <div class="thumb-sub">${escapeHtml(s.subtitle)}</div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-thumb]").forEach(btn => {
      btn.addEventListener("click", () => {
        deckState.idx = Number(btn.dataset.openThumb);
        deckState.gridMode = false;
        saveState();
        renderStage();
      });
    });
  }

  function goToSlide(n) {
    if (n < 0 || n >= DECK.length) return;
    deckState.idx = n;
    saveState();
    renderStage();
  }

  function bindEvents() {
    document.getElementById("prevSlideBtn").addEventListener("click", () => goToSlide(deckState.idx - 1));
    document.getElementById("nextSlideBtn").addEventListener("click", () => goToSlide(deckState.idx + 1));

    document.getElementById("toggleSubsBtn").addEventListener("click", () => {
      deckState.showSubs = !deckState.showSubs;
      saveState();
      renderStage();
    });

    document.getElementById("toggleNotesBtn").addEventListener("click", () => {
      deckState.showNotes = !deckState.showNotes;
      saveState();
      renderStage();
    });

    document.getElementById("viewModeGridBtn").addEventListener("click", () => {
      deckState.gridMode = !deckState.gridMode;
      saveState();
      renderStage();
    });

    document.getElementById("backToStageBtn").addEventListener("click", () => {
      deckState.gridMode = false;
      saveState();
      renderStage();
    });

    document.getElementById("fullscreenBtn").addEventListener("click", () => {
      const stage = document.getElementById("slideStage");
      if (!document.fullscreenElement) {
        stage.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.();
      }
    });

    document.addEventListener("keydown", e => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToSlide(deckState.idx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(deckState.idx - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(DECK.length - 1);
      } else if (e.key.toLowerCase() === "g") {
        deckState.gridMode = !deckState.gridMode;
        saveState();
        renderStage();
      } else if (e.key.toLowerCase() === "c") {
        deckState.showSubs = !deckState.showSubs;
        saveState();
        renderStage();
      } else if (e.key.toLowerCase() === "s") {
        deckState.showNotes = !deckState.showNotes;
        saveState();
        renderStage();
      } else if (e.key.toLowerCase() === "f") {
        document.getElementById("fullscreenBtn").click();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    bindEvents();
    renderStage();
  });
})();
