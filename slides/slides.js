(function () {
  "use strict";

  const BASE_DECK = window.PANCHADASHI_DECK || [];
  const I18N_SLIDES = window.PANCHADASHI_DECK_I18N || {};
  const UI_STR = window.PANCHADASHI_DECK_UI || {};
  const DECK_TIMINGS = window.PANCHADASHI_DECK_TIMINGS || [];

  const SPEEDS = [1.0, 1.15, 0.9];

  const deckState = {
    idx: 0,
    beatIdx: 0,
    lang: "en",
    showCaptions: true,
    showScript: true,
    mode: "stage",
    isPlaying: false,
    speedIdx: 0
  };

  let activeAudio = null;
  let activeTimer = null;
  let progressInterval = null;
  let utterWatchdog = null;

  function getUi() {
    return UI_STR[deckState.lang] || UI_STR.en || {};
  }

  function getSlide(idx) {
    const base = BASE_DECK[idx];
    if (!base) return null;
    if (deckState.lang === "en") return base;
    const trList = I18N_SLIDES[deckState.lang];
    const tr = trList && trList[idx];
    if (!tr) return base;
    const mergedBeats = base.beats.map((b, bi) => {
      const tb = tr.beats && tr.beats[bi];
      return tb ? Object.assign({}, b, tb) : b;
    });
    return Object.assign({}, base, tr, { beats: mergedBeats });
  }

  function clampIdx(i) {
    if (!BASE_DECK.length) return 0;
    return Math.max(0, Math.min(BASE_DECK.length - 1, i));
  }

  function clampBeat(slide, b) {
    const maxB = slide && slide.beats ? slide.beats.length - 1 : 0;
    return Math.max(0, Math.min(maxB, b));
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

  function getFullNarration(slide) {
    if (!slide) return "";
    if (slide.narration) return slide.narration;
    return (slide.beats || []).map((b) => b.speech).join(" ");
  }

  function estimateWordCount(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    const tpl = getUi().wordsCount || "~{w} words";
    return tpl.replace("{w}", words);
  }

  function formatUi(tpl, vars) {
    let out = String(tpl || "");
    Object.entries(vars || {}).forEach(([k, v]) => {
      out = out.replace(`{${k}}`, v);
    });
    return out;
  }

  function syncUrlHash() {
    const num = deckState.idx + 1;
    if (window.history && window.history.replaceState) {
      const langPart = deckState.lang === "en" ? "" : `lang=${deckState.lang}&`;
      const buildPart = deckState.beatIdx > 0 ? `&build=${deckState.beatIdx}` : "";
      const videoPart = document.body.classList.contains("video-capture-mode") ? "&video=1" : "";
      window.history.replaceState(null, "", `#${langPart}slide=${num}${buildPart}${videoPart}`);
    }
  }

  function applyHashFromBrowser() {
    const hash = window.location.hash || "";
    const qs = window.location.search || "";
    if (/video=1/i.test(hash) || /video=1/i.test(qs)) {
      document.body.classList.add("video-capture-mode");
    }
    const langMatch = hash.match(/lang=(en|hi|mr)/i);
    if (langMatch) {
      deckState.lang = langMatch[1].toLowerCase();
    } else {
      try {
        const saved = JSON.parse(localStorage.getItem("panchadashi_study_v1") || "{}");
        if (saved && ["en", "hi", "mr"].includes(saved.lang)) {
          deckState.lang = saved.lang;
        }
      } catch {
        // ignore storage errors
      }
    }

    const slideMatch = hash.match(/slide=(\d+)/i);
    if (slideMatch) {
      const n = parseInt(slideMatch[1], 10);
      if (!isNaN(n) && n >= 1 && n <= BASE_DECK.length) {
        deckState.idx = n - 1;
      }
    }

    const buildMatch = hash.match(/build=(\d+)/i);
    if (buildMatch) {
      const b = parseInt(buildMatch[1], 10);
      if (!isNaN(b)) {
        const sl = getSlide(deckState.idx);
        deckState.beatIdx = clampBeat(sl, b);
      }
    } else {
      deckState.beatIdx = 0;
    }
  }

  function stopPlayback() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch {
        // ignore
      }
      activeAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
    if (activeTimer) { clearTimeout(activeTimer); activeTimer = null; }
    if (progressInterval) { clearInterval(progressInterval); progressInterval = null; }
    if (utterWatchdog) { clearTimeout(utterWatchdog); utterWatchdog = null; }

    const track = document.getElementById("audioProgressTrack");
    const fill = document.getElementById("audioProgressFill");
    if (track) track.classList.toggle("hidden", !deckState.isPlaying);
    if (fill) fill.style.width = "0%";
  }

  function resolveBeatFromTime(slideIdx, currentSec, beatsLen) {
    const tInfo = DECK_TIMINGS[slideIdx];
    if (tInfo && Array.isArray(tInfo.beatStarts) && tInfo.beatStarts.length === beatsLen) {
      let matched = 0;
      for (let i = 0; i < tInfo.beatStarts.length; i++) {
        if (currentSec + 0.08 >= tInfo.beatStarts[i]) matched = i;
      }
      return matched;
    }
    return 0;
  }

  function startPlaybackForCurrentSlide(seekToBeatIdx) {
    stopPlayback();
    if (!deckState.isPlaying) return;

    const slide = getSlide(deckState.idx);
    if (!slide) return;
    const rate = SPEEDS[deckState.speedIdx] || 1.0;
    const track = document.getElementById("audioProgressTrack");
    const fill = document.getElementById("audioProgressFill");
    if (track) track.classList.remove("hidden");
    if (fill) fill.style.width = "0%";

    const numStr = String(deckState.idx + 1).padStart(2, "0");

    if (deckState.lang === "en") {
      const audio = new Audio(`audio/slide_${numStr}.mp3`);
      audio.playbackRate = rate;
      activeAudio = audio;

      const tInfo = DECK_TIMINGS[deckState.idx];
      if (typeof seekToBeatIdx === "number" && tInfo && tInfo.beatStarts && tInfo.beatStarts[seekToBeatIdx] > 0) {
        audio.addEventListener("loadedmetadata", () => {
          try {
            audio.currentTime = tInfo.beatStarts[seekToBeatIdx];
          } catch { /* ignore */ }
        }, { once: true });
      }

      audio.addEventListener("timeupdate", () => {
        if (!deckState.isPlaying || activeAudio !== audio) return;
        if (audio.duration && isFinite(audio.duration) && fill) {
          fill.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
        }
        const nextBeat = resolveBeatFromTime(deckState.idx, audio.currentTime, slide.beats.length);
        if (nextBeat !== deckState.beatIdx) {
          deckState.beatIdx = nextBeat;
          renderStage();
        }
      });

      audio.addEventListener("ended", () => {
        if (!deckState.isPlaying || activeAudio !== audio) return;
        advanceSlideInPlay();
      });

      audio.addEventListener("error", () => {
        if (!deckState.isPlaying || activeAudio !== audio) return;
        activeAudio = null;
        startFallbackBeatCycle(slide, rate);
      });

      const p = audio.play();
      if (p && p.catch) {
        p.catch(() => {
          if (!deckState.isPlaying) return;
          activeAudio = null;
          startFallbackBeatCycle(slide, rate);
        });
      }
    } else {
      startFallbackBeatCycle(slide, rate);
    }
  }

  function startFallbackBeatCycle(slide, rate) {
    const beats = slide.beats || [];
    const fullText = getFullNarration(slide);
    const words = fullText.trim().split(/\s+/).filter(Boolean).length;
    const totalMs = Math.max(5500, Math.round((words / 2.3 / rate) * 1000));
    const fill = document.getElementById("audioProgressFill");
    const startTs = Date.now();

    // Proportional beat schedule from speech word counts
    const beatWords = beats.map((b) => Math.max(4, String(b.speech || "").split(/\s+/).length));
    const totalW = beatWords.reduce((a, c) => a + c, 0);
    const startsMs = [];
    let acc = 0;
    beatWords.forEach((w) => {
      startsMs.push((acc / totalW) * totalMs);
      acc += w;
    });

    progressInterval = setInterval(() => {
      if (!deckState.isPlaying) return;
      const elapsed = Date.now() - startTs;
      if (fill) fill.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;
      let matched = 0;
      for (let i = 0; i < startsMs.length; i++) {
        if (elapsed >= startsMs[i]) matched = i;
      }
      if (matched !== deckState.beatIdx) {
        deckState.beatIdx = matched;
        renderStage();
      }
    }, 150);

    if (window.speechSynthesis && typeof SpeechSynthesisUtterance !== "undefined") {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(fullText);
        utter.lang = deckState.lang === "hi" ? "hi-IN" : (deckState.lang === "mr" ? "mr-IN" : "en-US");
        utter.rate = rate;
        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          if (deckState.isPlaying) advanceSlideInPlay();
        };
        utter.onend = done;
        utter.onerror = () => {
          if (!finished && deckState.isPlaying) {
            activeTimer = setTimeout(done, Math.max(1500, totalMs - (Date.now() - startTs)));
          }
        };
        window.speechSynthesis.speak(utter);
        utterWatchdog = setTimeout(() => {
          if (!finished && deckState.isPlaying && !window.speechSynthesis.speaking) done();
        }, totalMs + 3500);
        return;
      } catch {
        // fall through
      }
    }

    activeTimer = setTimeout(() => {
      if (deckState.isPlaying) advanceSlideInPlay();
    }, totalMs);
  }

  function advanceSlideInPlay() {
    if (deckState.idx < BASE_DECK.length - 1) {
      deckState.idx += 1;
      deckState.beatIdx = 0;
      renderStage();
      syncUrlHash();
      startPlaybackForCurrentSlide(0);
    } else {
      deckState.isPlaying = false;
      stopPlayback();
      syncPlayUi();
    }
  }

  function togglePlay() {
    deckState.isPlaying = !deckState.isPlaying;
    if (deckState.isPlaying && deckState.mode === "grid") {
      setMode("stage");
    }
    syncPlayUi();
    if (deckState.isPlaying) {
      startPlaybackForCurrentSlide(deckState.beatIdx);
    } else {
      stopPlayback();
    }
  }

  function cycleSpeed() {
    deckState.speedIdx = (deckState.speedIdx + 1) % SPEEDS.length;
    document.getElementById("speedBtn").textContent = `${SPEEDS[deckState.speedIdx]}×`;
    if (deckState.isPlaying) {
      startPlaybackForCurrentSlide(deckState.beatIdx);
    }
  }

  function syncPlayUi() {
    const ui = getUi();
    const btn = document.getElementById("playPauseBtn");
    if (!btn) return;
    btn.classList.toggle("playing", deckState.isPlaying);
    btn.textContent = deckState.isPlaying ? (ui.pauseBtn || "❚❚ Pause") : (ui.playBtn || "▶ Play");
  }

  function syncToolbarUi() {
    const ui = getUi();
    document.getElementById("backStudioLink").textContent = ui.backStudio;
    document.getElementById("topbarBadge").textContent = ui.badge;
    document.getElementById("viewModeGridBtn").textContent = ui.gridBtn;
    document.getElementById("toggleSubsBtn").textContent = ui.takeawayBtn;
    document.getElementById("toggleNotesBtn").textContent = ui.scriptBtn;
    document.getElementById("fullscreenBtn").textContent = ui.fullBtn;
    const mp4 = document.getElementById("mp4DownloadLink");
    if (mp4) {
      mp4.textContent = ui.mp4Btn;
      mp4.title = ui.mp4Tip;
    }
    document.getElementById("notesTitlePill").textContent = ui.scriptTitle;
    document.getElementById("whySticksLabel").textContent = ui.whySticks;
    document.getElementById("sourceVerseLabel").textContent = ui.sourceVerse;
    document.getElementById("prevSlideBtn").textContent = ui.prevBtn;
    document.getElementById("keysHintLabel").textContent = ui.keysHint;
    document.getElementById("gridHeading").textContent = ui.gridTitle;
    document.getElementById("gridSubheading").textContent = ui.gridSub;
    document.getElementById("backToStageBtn").textContent = ui.gridBack;

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === deckState.lang);
    });
    syncPlayUi();
  }

  function goToSlide(newIdx, targetBeat) {
    deckState.idx = clampIdx(newIdx);
    const sl = getSlide(deckState.idx);
    deckState.beatIdx = clampBeat(sl, typeof targetBeat === "number" ? targetBeat : 0);
    renderStage();
    syncUrlHash();
    if (deckState.isPlaying) {
      startPlaybackForCurrentSlide(deckState.beatIdx);
    }
  }

  function stepForward() {
    const slide = getSlide(deckState.idx);
    const maxB = slide && slide.beats ? slide.beats.length - 1 : 0;
    if (deckState.beatIdx < maxB) {
      deckState.beatIdx += 1;
      renderStage();
      syncUrlHash();
      if (deckState.isPlaying) startPlaybackForCurrentSlide(deckState.beatIdx);
    } else if (deckState.idx < BASE_DECK.length - 1) {
      goToSlide(deckState.idx + 1, 0);
    }
  }

  function stepBackward() {
    if (deckState.beatIdx > 0) {
      deckState.beatIdx -= 1;
      renderStage();
      syncUrlHash();
      if (deckState.isPlaying) startPlaybackForCurrentSlide(deckState.beatIdx);
    } else if (deckState.idx > 0) {
      const prevSlide = getSlide(deckState.idx - 1);
      const lastBeat = prevSlide && prevSlide.beats ? prevSlide.beats.length - 1 : 0;
      goToSlide(deckState.idx - 1, lastBeat);
    }
  }

  function renderStage() {
    const slide = getSlide(deckState.idx);
    if (!slide) return;
    const ui = getUi();
    deckState.beatIdx = clampBeat(slide, deckState.beatIdx);

    const stage = document.getElementById("slideStage");
    stage.setAttribute("data-accent", slide.accent || "gold");
    stage.innerHTML = window.RENDER_PANCHADASHI_STAGE(slide, deckState.beatIdx, {
      showCaptions: deckState.showCaptions,
      takeawayTag: ui.takeawayTag || "Key Takeaway"
    });

    // Clickable progressive beats in interactive stage
    stage.querySelectorAll("[data-beat]").forEach((el) => {
      el.style.cursor = "pointer";
      el.addEventListener("click", () => {
        const b = parseInt(el.getAttribute("data-beat"), 10);
        if (!isNaN(b) && b !== deckState.beatIdx) {
          deckState.beatIdx = b;
          renderStage();
          syncUrlHash();
          if (deckState.isPlaying) startPlaybackForCurrentSlide(b);
        }
      });
    });

    // Bottom counters
    const totalBeats = slide.beats ? slide.beats.length : 1;
    document.getElementById("slideCounterLabel").textContent = formatUi(ui.slideOf, {
      i: deckState.idx + 1,
      n: BASE_DECK.length
    });
    const beatEl = document.getElementById("beatCounterLabel");
    if (beatEl) {
      beatEl.textContent = `${ui.beatLabelWord || "Beat"} ${deckState.beatIdx + 1} / ${totalBeats}`;
    }
    document.getElementById("slideTimeLabel").textContent = slide.beatLabel || "";

    // Side script drawer with synced sentence highlighting
    const narrationBox = document.getElementById("narrationText");
    narrationBox.innerHTML = (slide.beats || [])
      .map((b, bi) => {
        const cls = bi === deckState.beatIdx ? "active-spoken" : bi < deckState.beatIdx ? "past-spoken" : "";
        return `<span class="narration-beat-span ${cls}" data-jump-beat="${bi}">${escapeHtml(b.speech)}</span>`;
      })
      .join(" ");

    narrationBox.querySelectorAll("[data-jump-beat]").forEach((sp) => {
      sp.style.cursor = "pointer";
      sp.addEventListener("click", () => {
        const b = parseInt(sp.getAttribute("data-jump-beat"), 10);
        if (!isNaN(b)) {
          deckState.beatIdx = b;
          renderStage();
          syncUrlHash();
          if (deckState.isPlaying) startPlaybackForCurrentSlide(b);
        }
      });
    });

    document.getElementById("scriptStatsBadge").textContent = estimateWordCount(getFullNarration(slide));
    document.getElementById("retentionNoteText").textContent = slide.retentionNote || "";
    document.getElementById("sourceBasisText").textContent = slide.sourceBasis || "";

    // Nav button state
    document.getElementById("prevSlideBtn").disabled = deckState.idx === 0 && deckState.beatIdx === 0;
    const nextBtn = document.getElementById("nextSlideBtn");
    const isVeryEnd = deckState.idx === BASE_DECK.length - 1 && deckState.beatIdx >= totalBeats - 1;
    if (isVeryEnd) {
      nextBtn.textContent = ui.finishBtn;
      nextBtn.disabled = true;
    } else {
      nextBtn.textContent = deckState.beatIdx < totalBeats - 1 ? (ui.nextBeatBtn || "Next Step →") : ui.nextBtn;
      nextBtn.disabled = false;
    }

    // Timeline dots (jump directly to slide start)
    const dotsEl = document.getElementById("timelineDots");
    dotsEl.innerHTML = BASE_DECK.map((_, idx) => {
      const s = getSlide(idx);
      const cls = [
        "t-dot",
        s.accent || "gold",
        idx < deckState.idx ? "done" : "",
        idx === deckState.idx ? "active" : ""
      ].filter(Boolean).join(" ");
      return `<button class="${cls}" data-slide-idx="${idx}" title="${idx + 1}: ${escapeHtml(s.beatLabel)}" aria-label="Slide ${idx + 1}"></button>`;
    }).join("");

    dotsEl.querySelectorAll(".t-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(parseInt(dot.getAttribute("data-slide-idx"), 10), 0);
      });
    });

    const mainGrid = document.getElementById("stageMainGrid");
    const notesDrawer = document.getElementById("notesDrawer");
    mainGrid.classList.toggle("script-hidden", !deckState.showScript);
    notesDrawer.classList.toggle("hidden", !deckState.showScript);
  }

  function renderGrid() {
    const ui = getUi();
    const grid = document.getElementById("storyboardGrid");
    grid.innerHTML = BASE_DECK.map((_, idx) => {
      const s = getSlide(idx);
      return `
        <button class="grid-card ${idx === deckState.idx ? "current" : ""}" data-grid-idx="${idx}">
          <div class="grid-card-top">
            <span>${escapeHtml(formatUi(ui.gridCardTop, { i: idx + 1, n: BASE_DECK.length }))}</span>
            <span>${escapeHtml(s.beatLabel)}</span>
          </div>
          <h3>${stripHtml(s.title)}</h3>
          <p>${escapeHtml(s.takeaway)}</p>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".grid-card").forEach((card) => {
      card.addEventListener("click", () => {
        const target = parseInt(card.getAttribute("data-grid-idx"), 10);
        setMode("stage");
        goToSlide(target, 0);
      });
    });
  }

  function setMode(mode) {
    deckState.mode = mode;
    const isGrid = mode === "grid";
    if (isGrid && deckState.isPlaying) {
      deckState.isPlaying = false;
      stopPlayback();
      syncPlayUi();
    }
    document.getElementById("stageMode").classList.toggle("hidden", isGrid);
    document.getElementById("gridMode").classList.toggle("hidden", !isGrid);
    document.getElementById("viewModeGridBtn").classList.toggle("active", isGrid);
    if (isGrid) renderGrid();
  }

  function setLanguage(lang) {
    if (!["en", "hi", "mr"].includes(lang) || deckState.lang === lang) return;
    deckState.lang = lang;
    syncUrlHash();
    syncToolbarUi();
    renderStage();
    if (deckState.mode === "grid") renderGrid();
    if (deckState.isPlaying) {
      startPlaybackForCurrentSlide(deckState.beatIdx);
    }
  }

  function toggleCaptions() {
    deckState.showCaptions = !deckState.showCaptions;
    document.getElementById("toggleSubsBtn").classList.toggle("active", deckState.showCaptions);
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
    document.getElementById("prevSlideBtn").addEventListener("click", stepBackward);
    document.getElementById("nextSlideBtn").addEventListener("click", stepForward);
    document.getElementById("playPauseBtn").addEventListener("click", togglePlay);
    document.getElementById("speedBtn").addEventListener("click", cycleSpeed);
    document.getElementById("viewModeGridBtn").addEventListener("click", () => {
      setMode(deckState.mode === "grid" ? "stage" : "grid");
    });
    document.getElementById("backToStageBtn").addEventListener("click", () => setMode("stage"));
    document.getElementById("toggleSubsBtn").addEventListener("click", toggleCaptions);
    document.getElementById("toggleNotesBtn").addEventListener("click", toggleScript);
    document.getElementById("fullscreenBtn").addEventListener("click", toggleFullscreen);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
    });

    window.addEventListener("hashchange", () => {
      applyHashFromBrowser();
      syncToolbarUi();
      renderStage();
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        if (deckState.mode === "grid") setMode("stage");
        stepForward();
      } else if (e.key === " ") {
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        if (deckState.mode === "grid") setMode("stage");
        stepForward();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        if (deckState.mode === "grid") setMode("stage");
        stepBackward();
      } else if (e.key === "g" || e.key === "G") {
        setMode(deckState.mode === "grid" ? "stage" : "grid");
      } else if (e.key === "c" || e.key === "C") {
        toggleCaptions();
      } else if (e.key === "s" || e.key === "S") {
        toggleScript();
      } else if (e.key === "p" || e.key === "P") {
        togglePlay();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0, 0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(BASE_DECK.length - 1, 0);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyHashFromBrowser();
    bindEvents();
    syncToolbarUi();
    renderStage();
  });
})();
