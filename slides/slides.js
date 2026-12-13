(function () {
  "use strict";

  const DECK = window.PANCHADASHI_DECK || [];

  const deckState = {
    idx: 0,
    showTakeaway: true,
    showScript: true,
    mode: "stage"
  };

  function clampIdx(i) {
    if (!DECK.length) return 0;
    return Math.max(0, Math.min(DECK.length - 1, i));
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripHtml(html) {
    return String(html || "").replace(/<[^>]*>/g, "");
  }

  function estimateWordCount(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    return `~${words} words`;
  }

  function syncUrlHash() {
    const num = deckState.idx + 1;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#slide=${num}`);
    }
  }

  function readInitialHash() {
    const match = (window.location.hash || "").match(/slide=(\d+)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!isNaN(n) && n >= 1 && n <= DECK.length) {
        deckState.idx = n - 1;
      }
    }
  }

  function goToSlide(newIdx) {
    deckState.idx = clampIdx(newIdx);
    renderStage();
    syncUrlHash();
  }

  function renderStage() {
    const slide = DECK[deckState.idx];
    if (!slide) return;

    const stage = document.getElementById("slideStage");
    stage.setAttribute("data-accent", slide.accent || "gold");
    stage.innerHTML = `
      <div class="slide-header-block">
        <div class="slide-eyebrow-row">
          <div class="slide-eyebrow">${slide.eyebrow}</div>
          <span class="slide-step-pill">${escapeHtml(slide.stepLabel || `Slide ${deckState.idx + 1}`)}</span>
        </div>
        <h2 class="slide-title">${slide.title}</h2>
      </div>
      <div class="slide-body">
        ${slide.renderBody()}
      </div>
      ${deckState.showTakeaway ? `
        <div class="takeaway-band">
          <span class="takeaway-tag">Key Takeaway</span>
          <span class="takeaway-text">${escapeHtml(slide.takeaway)}</span>
        </div>` : ""}
      <div class="watermark-sigil">ॐ</div>
    `;

    // Bottom metadata
    document.getElementById("slideCounterLabel").textContent = `Slide ${deckState.idx + 1} / ${DECK.length}`;
    document.getElementById("slideTimeLabel").textContent = slide.beatLabel || "";

    // Story Script panel (always visible on desktop unless toggled off)
    document.getElementById("narrationText").textContent = slide.narration || "";
    document.getElementById("scriptStatsBadge").textContent = estimateWordCount(slide.narration);
    document.getElementById("retentionNoteText").textContent = slide.retentionNote || "";
    document.getElementById("sourceBasisText").textContent = slide.sourceBasis || "";

    // Nav buttons
    document.getElementById("prevSlideBtn").disabled = deckState.idx === 0;
    const nextBtn = document.getElementById("nextSlideBtn");
    if (deckState.idx === DECK.length - 1) {
      nextBtn.textContent = "Finish ✓";
      nextBtn.disabled = true;
    } else {
      nextBtn.textContent = "Next →";
      nextBtn.disabled = false;
    }

    // Timeline dots
    const dotsEl = document.getElementById("timelineDots");
    dotsEl.innerHTML = DECK.map((s, idx) => {
      const cls = [
        "t-dot",
        s.accent || "gold",
        idx < deckState.idx ? "done" : "",
        idx === deckState.idx ? "active" : ""
      ].filter(Boolean).join(" ");
      return `<button class="${cls}" data-slide-idx="${idx}" title="Slide ${idx + 1}: ${escapeHtml(s.beatLabel)}" aria-label="Go to slide ${idx + 1}"></button>`;
    }).join("");

    dotsEl.querySelectorAll(".t-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(parseInt(dot.getAttribute("data-slide-idx"), 10));
      });
    });

    // Sync right column visibility
    const mainGrid = document.getElementById("stageMainGrid");
    const notesDrawer = document.getElementById("notesDrawer");
    mainGrid.classList.toggle("script-hidden", !deckState.showScript);
    notesDrawer.classList.toggle("hidden", !deckState.showScript);
  }

  function renderGrid() {
    const grid = document.getElementById("storyboardGrid");
    grid.innerHTML = DECK.map((s, idx) => `
      <button class="grid-card ${idx === deckState.idx ? "current" : ""}" data-grid-idx="${idx}">
        <div class="grid-card-top">
          <span>SLIDE ${idx + 1} / ${DECK.length}</span>
          <span>${escapeHtml(s.beatLabel)}</span>
        </div>
        <h3>${stripHtml(s.title)}</h3>
        <p>${escapeHtml(s.takeaway)}</p>
      </button>
    `).join("");

    grid.querySelectorAll(".grid-card").forEach((card) => {
      card.addEventListener("click", () => {
        const target = parseInt(card.getAttribute("data-grid-idx"), 10);
        setMode("stage");
        goToSlide(target);
      });
    });
  }

  function setMode(mode) {
    deckState.mode = mode;
    const isGrid = mode === "grid";
    document.getElementById("stageMode").classList.toggle("hidden", isGrid);
    document.getElementById("gridMode").classList.toggle("hidden", !isGrid);
    document.getElementById("viewModeGridBtn").classList.toggle("active", isGrid);
    if (isGrid) renderGrid();
  }

  function toggleTakeaway() {
    deckState.showTakeaway = !deckState.showTakeaway;
    document.getElementById("toggleSubsBtn").classList.toggle("active", deckState.showTakeaway);
    renderStage();
  }

  function toggleScript() {
    deckState.showScript = !deckState.showScript;
    document.getElementById("toggleNotesBtn").classList.toggle("active", deckState.showScript);
    renderStage();
  }

  function toggleFullscreen() {
    const target = document.getElementById("deckApp");
    if (!document.fullscreenElement) {
      if (target.requestFullscreen) target.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function bindEvents() {
    document.getElementById("prevSlideBtn").addEventListener("click", () => goToSlide(deckState.idx - 1));
    document.getElementById("nextSlideBtn").addEventListener("click", () => goToSlide(deckState.idx + 1));
    document.getElementById("viewModeGridBtn").addEventListener("click", () => {
      setMode(deckState.mode === "grid" ? "stage" : "grid");
    });
    document.getElementById("backToStageBtn").addEventListener("click", () => setMode("stage"));
    document.getElementById("toggleSubsBtn").addEventListener("click", toggleTakeaway);
    document.getElementById("toggleNotesBtn").addEventListener("click", toggleScript);
    document.getElementById("fullscreenBtn").addEventListener("click", toggleFullscreen);

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        if (deckState.mode === "grid") setMode("stage");
        goToSlide(deckState.idx + 1);
      } else if (e.key === " ") {
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        if (deckState.mode === "grid") setMode("stage");
        goToSlide(deckState.idx + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        if (deckState.mode === "grid") setMode("stage");
        goToSlide(deckState.idx - 1);
      } else if (e.key === "g" || e.key === "G") {
        setMode(deckState.mode === "grid" ? "stage" : "grid");
      } else if (e.key === "c" || e.key === "C") {
        toggleTakeaway();
      } else if (e.key === "s" || e.key === "S") {
        toggleScript();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(DECK.length - 1);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    readInitialHash();
    bindEvents();
    renderStage();
  });
})();
