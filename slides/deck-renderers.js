(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function beatClass(idx, activeBeat) {
    if (idx < activeBeat) return "beat-past";
    if (idx === activeBeat) return "beat-active";
    return "beat-pending";
  }

  function renderBeatList(beats, activeBeat, opts) {
    const startIdx = (opts && typeof opts.startIdx === "number") ? opts.startIdx : 0;
    const dimPast = !(opts && opts.keepPast);
    return beats
      .map((b, i) => {
        if (i < startIdx) return "";
        const cls = beatClass(i, activeBeat);
        const pastAttr = dimPast ? ' data-past="dim"' : "";
        return `
          <div class="prog-beat-item ${cls}" data-beat="${i}"${pastAttr}>
            ${b.label ? `<span class="prog-beat-tag">${esc(b.label)}</span>` : ""}
            <span class="prog-beat-text">${b.text}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderMiniHud(chapterStep) {
    if (!chapterStep || chapterStep <= 0) return "";
    let bars = "";
    for (let s = 1; s <= 15; s++) {
      const h = 5 + Math.round((s / 15) * 14);
      const flight = s <= 5 ? "sat" : s <= 10 ? "chit" : "ananda";
      const gap = s === 6 || s === 11 ? " flight-gap" : "";
      const state = s < chapterStep ? "done" : s === chapterStep ? "active" : "";
      bars += `<span class="hud-step ${flight}${gap} ${state}" style="height:${h}px" title="Chapter ${s}"></span>`;
    }
    return `<div class="mini-staircase-hud" aria-label="Chapter ${chapterStep} of 15">${bars}</div>`;
  }

  function renderStaircaseMap(slide, activeBeat) {
    const isRecap = slide.id === 31;
    const beats = slide.beats || [];
    const f1State = isRecap
      ? (activeBeat >= 1 ? "lit" : "dim")
      : activeBeat === 1 ? "lit" : activeBeat > 1 ? "past" : "dim";
    const f2State = isRecap
      ? (activeBeat >= 2 ? "lit" : "dim")
      : activeBeat === 2 ? "lit" : activeBeat > 2 ? "past" : "dim";
    const f3State = activeBeat >= 3 ? "lit" : "dim";

    let stepsSvg = "";
    const baseY = 182;
    const startX = 42;
    const stepW = 45;
    const stepH = 8.4;
    for (let i = 1; i <= 15; i++) {
      const x = startX + (i - 1) * stepW;
      const y = baseY - i * stepH;
      const fillOpacity =
        i <= 5
          ? f1State === "lit" ? 0.24 : f1State === "past" ? 0.1 : 0.04
          : i <= 10
          ? f2State === "lit" ? 0.24 : f2State === "past" ? 0.1 : 0.04
          : f3State === "lit" ? 0.24 : 0.04;
      const stroke =
        i <= 5
          ? f1State === "dim" ? "#8d785f" : "#9e540c"
          : i <= 10
          ? f2State === "dim" ? "#8d785f" : "#a63d20"
          : f3State === "dim" ? "#8d785f" : "#236b5e";
      const textOp =
        i <= 5
          ? f1State === "dim" ? 0.45 : 1
          : i <= 10
          ? f2State === "dim" ? 0.45 : 1
          : f3State === "dim" ? 0.45 : 1;
      stepsSvg += `
        <rect x="${x}" y="${y}" width="${stepW}" height="${baseY - y}" fill="${stroke}" fill-opacity="${fillOpacity}" stroke="none"/>
        <polyline points="${x},${y + stepH} ${x},${y} ${x + stepW},${y}" fill="none" stroke="${stroke}" stroke-width="${stroke === '#8d785f' ? 1.4 : 2.2}"/>
        <text x="${x + stepW / 2}" y="${y - 4}" text-anchor="middle" fill="${stroke}" fill-opacity="${textOp}" font-size="10" font-weight="700">${i}</text>
      `;
    }

    const b1Op = f1State === "lit" ? 1 : f1State === "past" ? 0.42 : 0.2;
    const b2Op = f2State === "lit" ? 1 : f2State === "past" ? 0.42 : 0.18;
    const b3Op = f3State === "lit" ? 1 : 0.18;

    return `
      <div class="svg-stage-box" style="padding:0.5rem 0.7rem;">
        <svg viewBox="0 0 760 225" width="100%" aria-label="15-Chapter Panchadashi Staircase">
          <g opacity="${b1Op}">
            <text x="154" y="28" text-anchor="middle" fill="#9e540c" font-size="10.5" font-weight="700" letter-spacing="1.1">FLIGHT 1 · CH. 1–5</text>
            <text x="154" y="48" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="15.5" font-weight="700">Sat (सत् · Reality)</text>
            <text x="154" y="65" text-anchor="middle" fill="#6b533b" font-size="11" font-style="italic">Spot what never vanishes</text>
          </g>
          <g opacity="${b2Op}">
            <text x="379" y="20" text-anchor="middle" fill="#a63d20" font-size="10.5" font-weight="700" letter-spacing="1.1">FLIGHT 2 · CH. 6–10</text>
            <text x="379" y="40" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="15.5" font-weight="700">Chit (चित् · Awareness)</text>
            <text x="379" y="56" text-anchor="middle" fill="#6b533b" font-size="11" font-style="italic">Canvas, 10th Friend &amp; Stage Lamp</text>
          </g>
          <g opacity="${b3Op}">
            <text x="604" y="15" text-anchor="middle" fill="#236b5e" font-size="10.5" font-weight="700" letter-spacing="1.1">FLIGHT 3 · CH. 11–15</text>
            <text x="604" y="34" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="15" font-weight="700">Ananda (आनन्द · Calm Joy)</text>
          </g>
          ${stepsSvg}
          <line x1="36" y1="${baseY}" x2="722" y2="${baseY}" stroke="#6b533b" stroke-width="1.4"/>
          <line x1="708" y1="${baseY - 15 * stepH}" x2="708" y2="${baseY}" stroke="#236b5e" stroke-width="1.6"/>
          <text x="380" y="207" text-anchor="middle" fill="#3b2b1a" font-size="12.5" font-weight="600">${(beats[activeBeat] && beats[activeBeat].text.replace(/<[^>]+>/g, "")) || ""}</text>
        </svg>
      </div>
    `;
  }

  function renderMythStrike(slide, activeBeat) {
    const b = slide.beats;
    const m1Struck = activeBeat >= 3 ? " struck" : "";
    const m2Struck = activeBeat >= 3 ? " struck" : "";
    return `
      <div class="myth-strike-stage">
        <div class="myth-eyebrow ${beatClass(0, activeBeat)}" data-beat="0">${b[0].text}</div>
        <div class="myth-quote-row ${beatClass(1, activeBeat)}" data-beat="1" data-past="${activeBeat >= 3 ? "dim" : "keep"}">
          <span class="strike-claim${m1Struck}">${b[1].text}</span>
        </div>
        <div class="myth-quote-row ${beatClass(2, activeBeat)}" data-beat="2" data-past="${activeBeat >= 3 ? "dim" : "keep"}">
          <span class="strike-claim${m2Struck}">${b[2].text}</span>
        </div>
        <div class="story-callout gold-hero ${beatClass(3, activeBeat)}" data-beat="3" style="margin-top:0.35rem; max-width:680px;">
          <strong>Core Promise</strong>
          ${b[3].text}
        </div>
      </div>
    `;
  }

  function renderSplitArt(slide, activeBeat) {
    return `
      <div class="slide-split art-left">
        <div class="art-panel-wrap">
          <div class="art-frame">
            <img src="${esc(slide.art)}" alt="${esc(slide.artCaption || slide.beatLabel)}" />
          </div>
          ${slide.artCaption ? `<div class="art-caption-note">${esc(slide.artCaption)}</div>` : ""}
        </div>
        <div class="prog-beat-stack">
          ${renderBeatList(slide.beats, activeBeat)}
        </div>
      </div>
    `;
  }

  function renderThreeCards(slide, activeBeat) {
    const lead = slide.beats[0];
    const cards = slide.beats.slice(1);
    return `
      <div class="three-cards-stage">
        <div class="lead-prompt-strip ${beatClass(0, activeBeat)}" data-beat="0" data-past="dim">
          ${lead.text}
        </div>
        <div class="card-grid-3">
          ${cards
            .map((c, idx) => {
              const bIdx = idx + 1;
              return `
                <div class="doc-card prog-card ${beatClass(bIdx, activeBeat)}" data-beat="${bIdx}" data-past="dim">
                  <h4>${esc(c.label)}</h4>
                  <p>${c.text}</p>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCinemaStrip(slide, activeBeat) {
    return `
      <div class="prog-beat-stack" style="gap:0.55rem;">
        <div class="lead-prompt-strip ${beatClass(0, activeBeat)}" data-beat="0" data-past="dim">
          ${slide.beats[0].text}
        </div>
        <div class="svg-stage-box" style="padding:0.55rem 0.75rem;">
          <svg viewBox="0 0 760 198" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="18" y="12" width="222" height="110" rx="10" fill="#fffaf0" stroke="#9e540c" stroke-width="1.8"/>
              <text x="129" y="38" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">1 · WAKING (जाग्रत्)</text>
              <text x="129" y="68" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="600">Body &amp; World: ON</text>
              <text x="129" y="92" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="600">Thoughts: ON</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <rect x="269" y="12" width="222" height="110" rx="10" fill="#fffaf0" stroke="#a63d20" stroke-width="1.8"/>
              <text x="380" y="38" text-anchor="middle" fill="#a63d20" font-size="11.5" font-weight="700">2 · DREAM (स्वप्न)</text>
              <text x="380" y="68" text-anchor="middle" fill="#8b7355" font-size="13.5">Real Body: OFF</text>
              <text x="380" y="92" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="600">Thoughts: ON</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="520" y="12" width="222" height="110" rx="10" fill="#fffaf0" stroke="#236b5e" stroke-width="1.8"/>
              <text x="631" y="38" text-anchor="middle" fill="#236b5e" font-size="11.5" font-weight="700">3 · DEEP SLEEP (सुषुप्ति)</text>
              <text x="631" y="68" text-anchor="middle" fill="#8b7355" font-size="13.5">Real Body: OFF</text>
              <text x="631" y="92" text-anchor="middle" fill="#8b7355" font-size="13.5">Thoughts: OFF</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="18" y="138" width="724" height="46" rx="10" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2.2"/>
              <text x="380" y="166" text-anchor="middle" fill="#211509" font-size="14" font-weight="700">STEADY SCREEN (Sākṣī साक्षी) — Constant Across All 3 Scenes (Anvaya अन्वय)</text>
            </g>
          </svg>
        </div>
      </div>
    `;
  }

  function renderDiagramAndBeats(slide, activeBeat, svgContent) {
    return `
      <div class="slide-split">
        <div class="svg-stage-box" style="padding:0.55rem 0.65rem;">
          ${svgContent}
        </div>
        <div class="prog-beat-stack">
          ${renderBeatList(slide.beats, activeBeat)}
        </div>
      </div>
    `;
  }

  function renderVisualLayout(slide, activeBeat) {
    const b = slide.beats || [];
    switch (slide.layout) {
      case "split_art":
        return renderSplitArt(slide, activeBeat);
      case "myth_strike":
        return renderMythStrike(slide, activeBeat);
      case "staircase_map":
        return renderStaircaseMap(slide, activeBeat);
      case "three_cards":
        return renderThreeCards(slide, activeBeat);
      case "cinema_strip":
        return renderCinemaStrip(slide, activeBeat);
      case "two_bulbs":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 230" width="100%">
            <g class="${beatClass(0, activeBeat)}" data-beat="0">
              <rect x="85" y="10" width="190" height="36" rx="8" fill="rgba(158,84,12,0.15)" stroke="#9e540c" stroke-width="1.8"/>
              <text x="180" y="33" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">1 PURE CURRENT (Chit चित्)</text>
              <line x1="140" y1="46" x2="90" y2="74" stroke="#6b533b" stroke-width="1.8"/>
              <line x1="220" y1="46" x2="270" y2="74" stroke="#6b533b" stroke-width="1.8"/>
            </g>
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <circle cx="90" cy="108" r="32" fill="#fffdf5" stroke="#9e540c" stroke-width="2.2"/>
              <text x="90" y="104" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">Māyā (माया)</text>
              <text x="90" y="121" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Īśwara (ईश्वर)</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <circle cx="270" cy="108" r="32" fill="#dfd2bc" stroke="#a63d20" stroke-width="2" stroke-dasharray="4 3"/>
              <text x="270" y="104" text-anchor="middle" fill="#a63d20" font-size="11.5" font-weight="700">Avidyā (अविद्या)</text>
              <text x="270" y="121" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Jīva (जीव)</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="26" y="164" width="308" height="52" rx="9" fill="rgba(35,107,94,0.1)" stroke="#236b5e" stroke-width="1.6"/>
              <text x="180" y="185" text-anchor="middle" fill="#236b5e" font-size="11" font-weight="700">FOLDING TRAINING LADDER (अध्यारोप–अपवाद)</text>
              <text x="180" y="203" text-anchor="middle" fill="#3b2b1a" font-size="11">5 Elements (50% + 4×12.5%) · Concept only, not chemistry</text>
            </g>
          </svg>
        `);
      case "munja_layers":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 225" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="18" y="16" width="324" height="190" rx="18" fill="rgba(158,84,12,0.08)" stroke="#9e540c" stroke-width="1.4"/>
              <text x="32" y="34" fill="#6b533b" font-size="10.5" font-weight="700">1. Food Body (अन्नमय)</text>
              <rect x="34" y="42" width="292" height="154" rx="15" fill="rgba(158,84,12,0.09)" stroke="#9e540c" stroke-width="1.4"/>
              <text x="48" y="60" fill="#6b533b" font-size="10.5" font-weight="700">2. Breath Energy (प्राणमय)</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <rect x="50" y="68" width="260" height="118" rx="13" fill="rgba(166,61,32,0.09)" stroke="#a63d20" stroke-width="1.4"/>
              <text x="64" y="85" fill="#a63d20" font-size="10.5" font-weight="700">3. Moods (मनोमय) · 4. Intellect (विज्ञानमय)</text>
              <rect x="70" y="94" width="220" height="80" rx="11" fill="rgba(35,107,94,0.09)" stroke="#236b5e" stroke-width="1.4"/>
              <text x="180" y="112" text-anchor="middle" fill="#236b5e" font-size="10.5" font-weight="700">5. Sleep Rest (आनन्दमय)</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="102" y="122" width="156" height="40" rx="9" fill="#9e540c"/>
              <text x="180" y="146" text-anchor="middle" fill="#fffaf0" font-size="12" font-weight="700">STEADY REED (Sākṣī साक्षी)</text>
            </g>
          </svg>
        `);
      case "devadatta":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 220" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="16" y="20" width="146" height="90" rx="10" fill="#fffaf0" stroke="#9e540c" stroke-width="1.6"/>
              <text x="89" y="42" text-anchor="middle" fill="#9e540c" font-size="11" font-weight="700">THAT (तत् · 1996)</text>
              <text x="89" y="64" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Hostel Student · Dark Hair</text>
              <text x="89" y="88" text-anchor="middle" fill="#6b533b" font-size="10.5">(Drop year &amp; place tags)</text>
              <rect x="198" y="20" width="146" height="90" rx="10" fill="#fffaf0" stroke="#a63d20" stroke-width="1.6"/>
              <text x="271" y="42" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">THIS (त्वम् · 2026)</text>
              <text x="271" y="64" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Airport Traveler · Silver Hair</text>
              <text x="271" y="88" text-anchor="middle" fill="#6b533b" font-size="10.5">(Drop body &amp; coat tags)</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <line x1="28" y1="60" x2="150" y2="60" stroke="#a63d20" stroke-width="2.4"/>
              <line x1="210" y1="60" x2="332" y2="60" stroke="#a63d20" stroke-width="2.4"/>
              <text x="180" y="136" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">Bhāga-Tyāga Lakṣaṇa (भाग-त्याग लक्षणा)</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="44" y="150" width="272" height="52" rx="10" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2"/>
              <text x="180" y="172" text-anchor="middle" fill="#211509" font-size="12.5" font-weight="700">SAME LIVING FRIEND = TAT TWAM ASI</text>
              <text x="180" y="191" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">तत्त्वमसि · One Undivided Awareness</text>
            </g>
          </svg>
        `);
      case "fallacies_rain":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 225" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="14" y="12" width="160" height="52" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.5"/>
              <text x="94" y="34" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">1. Self (आत्माश्रय)</text>
              <text x="94" y="51" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Passes ball to self</text>
              <rect x="186" y="12" width="160" height="52" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.5"/>
              <text x="266" y="34" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">2. Mutual (अन्योन्य)</text>
              <text x="266" y="51" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Two pass endlessly</text>
              <rect x="14" y="74" width="160" height="52" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.5"/>
              <text x="94" y="96" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">3. Circle (चक्रक)</text>
              <text x="94" y="113" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Trapped in a loop</text>
              <rect x="186" y="74" width="160" height="52" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.5"/>
              <text x="266" y="96" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">4. Endless Chain (अनवस्था)</text>
              <text x="266" y="113" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Never hits solid ground</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="14" y="142" width="332" height="68" rx="10" fill="rgba(35,107,94,0.12)" stroke="#236b5e" stroke-width="1.8"/>
              <text x="180" y="166" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">DHARMA MEGHAM (धर्ममेघ · v. 1.65)</text>
              <text x="180" y="186" text-anchor="middle" fill="#211509" font-size="11.5">Quiet Rain-Cloud: natural fairness with zero applause needed</text>
            </g>
          </svg>
        `);
      case "fast_scale":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 220" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="20" y="16" width="320" height="62" rx="10" fill="#fffaf0" stroke="#9e540c" stroke-width="1.6"/>
              <text x="180" y="38" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">SHWETAKETU'S 15-DAY FAST (vv. 2.12–2.18)</text>
              <text x="180" y="60" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Food Drops → Verse Memory Fades → Meal Restores It!</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <rect x="20" y="94" width="152" height="106" rx="10" fill="rgba(166,61,32,0.10)" stroke="#a63d20" stroke-width="1.8"/>
              <text x="96" y="118" text-anchor="middle" fill="#a63d20" font-size="12" font-weight="700">IDAM (इदम् · “This”)</text>
              <text x="96" y="144" text-anchor="middle" fill="#3b2b1a" font-size="11">Elements · Brains</text>
              <text x="96" y="163" text-anchor="middle" fill="#3b2b1a" font-size="11">Memory &amp; Thinking Mind</text>
              <text x="96" y="184" text-anchor="middle" fill="#a63d20" font-size="10.5" font-weight="700">= Observed Object</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="188" y="94" width="152" height="106" rx="10" fill="rgba(35,107,94,0.13)" stroke="#236b5e" stroke-width="1.8"/>
              <text x="264" y="118" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">ASMAT (अस्मत् · “I”)</text>
              <text x="264" y="144" text-anchor="middle" fill="#3b2b1a" font-size="11">Quiet Witness</text>
              <text x="264" y="163" text-anchor="middle" fill="#3b2b1a" font-size="11">Watching Mind Fade</text>
              <text x="264" y="184" text-anchor="middle" fill="#236b5e" font-size="10.5" font-weight="700">= Steady Observer</text>
            </g>
          </svg>
        `);
      case "tree_room":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 220" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="20" y="14" width="320" height="84" rx="10" fill="#fffaf0" stroke="#9e540c" stroke-width="1.6"/>
              <text x="180" y="36" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">ZERO 3 SPLITS IN EXISTENCE (v. 2.20)</text>
              <text x="180" y="57" text-anchor="middle" fill="#3b2b1a" font-size="11">✕ Inner Parts (leaves) · ✕ Twin Peer · ✕ Outside Stone</text>
              <text x="180" y="79" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">Fire + Heat (v. 2.47) = 1 + 0 = 1 Undivided Reality</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="20" y="114" width="320" height="90" rx="10" fill="rgba(35,107,94,0.11)" stroke="#236b5e" stroke-width="1.8"/>
              <text x="180" y="138" text-anchor="middle" fill="#236b5e" font-size="11.5" font-weight="700">EMPTY SPACE SUBTRACTION (v. 2.68)</text>
              <text x="180" y="162" text-anchor="middle" fill="#211509" font-size="13" font-weight="700">[Room + Sound + Exists] − Exists = 0</text>
              <text x="180" y="185" text-anchor="middle" fill="#3b2b1a" font-size="11">Existence supports Space — practical care still holds!</text>
            </g>
          </svg>
        `);
      case "onion_gold":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 225" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <circle cx="96" cy="84" r="56" fill="rgba(166,61,32,0.09)" stroke="#a63d20" stroke-width="1.6" stroke-dasharray="5 3"/>
              <circle cx="96" cy="84" r="36" fill="rgba(166,61,32,0.12)" stroke="#a63d20" stroke-width="1.5"/>
              <circle cx="96" cy="84" r="14" fill="#211509"/>
              <text x="96" y="156" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">WHO SAW ALL 5 PEEL?</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <rect x="184" y="24" width="160" height="86" rx="10" fill="#fffaf0" stroke="#9e540c" stroke-width="1.6"/>
              <text x="264" y="48" text-anchor="middle" fill="#9e540c" font-size="11" font-weight="700">APAROKṢA (अपरोक्ष)</text>
              <text x="264" y="69" text-anchor="middle" fill="#3b2b1a" font-size="11">Sugar tastes sweet directly</text>
              <text x="264" y="87" text-anchor="middle" fill="#3b2b1a" font-size="11">without extra spoons!</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="20" y="170" width="320" height="44" rx="9" fill="rgba(158,84,12,0.14)" stroke="#9e540c" stroke-width="1.6"/>
              <text x="180" y="196" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">1 Gold (Rings + Chains) · 1 Man = “Dad” &amp; “Grandpa”</text>
            </g>
          </svg>
        `);
      case "spark_cascade":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 225" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="20" y="14" width="320" height="102" rx="10" fill="rgba(166,61,32,0.09)" stroke="#a63d20" stroke-width="1.6"/>
              <text x="180" y="36" text-anchor="middle" fill="#a63d20" font-size="11.5" font-weight="700">GITA 2.62 RUMINATION CHAIN</text>
              <rect x="34" y="52" width="66" height="42" rx="6" fill="#fffaf0" stroke="#a63d20"/><text x="67" y="77" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">1. Brood</text>
              <rect x="108" y="52" width="66" height="42" rx="6" fill="#fffaf0" stroke="#a63d20"/><text x="141" y="77" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">2. Crave</text>
              <rect x="182" y="52" width="66" height="42" rx="6" fill="#fffaf0" stroke="#a63d20"/><text x="215" y="77" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">3. Rage</text>
              <rect x="256" y="52" width="70" height="42" rx="6" fill="#a63d20"/><text x="291" y="77" text-anchor="middle" fill="#fffaf0" font-size="10.5" font-weight="700">4. Crash</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="20" y="132" width="320" height="78" rx="10" fill="rgba(35,107,94,0.11)" stroke="#236b5e" stroke-width="1.8"/>
              <text x="180" y="158" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">BURNT ASH-PAPER EGO (v. 4.67)</text>
              <text x="180" y="182" text-anchor="middle" fill="#211509" font-size="11.5">Keeps helpful social shape · Carries ZERO selfish sting</text>
            </g>
          </svg>
        `);
      case "waves_neck":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 220" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="18" y="14" width="154" height="86" rx="10" fill="#fffaf0" stroke="#9e540c" stroke-width="1.6"/>
              <text x="95" y="38" text-anchor="middle" fill="#9e540c" font-size="11" font-weight="700">UPĀDHI (उपाधि)</text>
              <text x="95" y="60" text-anchor="middle" fill="#3b2b1a" font-size="11">Jar frames air</text>
              <text x="95" y="78" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Unstained container</text>
              <rect x="188" y="14" width="154" height="86" rx="10" fill="#fffaf0" stroke="#a63d20" stroke-width="1.6"/>
              <text x="265" y="38" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">VIŚEṢAṆA (विशेषण)</text>
              <text x="265" y="60" text-anchor="middle" fill="#3b2b1a" font-size="11">Red dye stains cotton</text>
              <text x="265" y="78" text-anchor="middle" fill="#3b2b1a" font-size="10.5">No ego-bragging husks!</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="18" y="118" width="324" height="86" rx="10" fill="rgba(35,107,94,0.11)" stroke="#236b5e" stroke-width="1.8"/>
              <text x="180" y="144" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">WAVES &amp; OCEAN WATER (1 + 0 = 1)</text>
              <path d="M 38 172 Q 70 156 102 172 T 166 172 T 230 172 T 294 172 T 326 172" fill="none" stroke="#236b5e" stroke-width="2.5"/>
              <text x="180" y="194" text-anchor="middle" fill="#211509" font-size="11">Forgotten Necklace already on your neck (Swaprakāśa स्वप्रकाश)</text>
            </g>
          </svg>
        `);
      case "fourfold_sky":
        return `
          <div class="svg-stage-box" style="padding:0.5rem 0.7rem;">
            <svg viewBox="0 0 760 222" width="100%">
              <g class="${beatClass(0, activeBeat)}" data-beat="0">
                <rect x="18" y="16" width="172" height="190" rx="12" fill="rgba(35,107,94,0.10)" stroke="#236b5e" stroke-width="2"/>
                <text x="104" y="44" text-anchor="middle" fill="#236b5e" font-size="11.5" font-weight="700">1 · OPEN SKY</text>
                <text x="104" y="78" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="18" font-weight="700">Brahman</text>
                <text x="104" y="102" text-anchor="middle" fill="#236b5e" font-size="14" font-weight="700">(ब्रह्मन्)</text>
                <text x="104" y="144" text-anchor="middle" fill="#3b2b1a" font-size="12">Pure undivided</text>
                <text x="104" y="164" text-anchor="middle" fill="#3b2b1a" font-size="12">Awareness everywhere</text>
              </g>
              <g class="${beatClass(1, activeBeat)}" data-beat="1">
                <rect x="202" y="16" width="172" height="190" rx="12" fill="rgba(158,84,12,0.10)" stroke="#9e540c" stroke-width="2"/>
                <text x="288" y="44" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">2 · CLOUD SKY</text>
                <text x="288" y="78" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="18" font-weight="700">Īśwara</text>
                <text x="288" y="102" text-anchor="middle" fill="#9e540c" font-size="14" font-weight="700">(ईश्वर)</text>
                <text x="288" y="144" text-anchor="middle" fill="#3b2b1a" font-size="12">Sky inside mist</text>
                <text x="288" y="164" text-anchor="middle" fill="#3b2b1a" font-size="12">Cosmic natural order</text>
              </g>
              <g class="${beatClass(2, activeBeat)}" data-beat="2">
                <rect x="386" y="16" width="172" height="190" rx="12" fill="#fffaf0" stroke="#9e540c" stroke-width="2"/>
                <text x="472" y="44" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">3 · EMPTY POT AIR</text>
                <text x="472" y="78" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="18" font-weight="700">Kūṭastha</text>
                <text x="472" y="102" text-anchor="middle" fill="#9e540c" font-size="14" font-weight="700">(कूटस्थ)</text>
                <text x="472" y="144" text-anchor="middle" fill="#3b2b1a" font-size="12">Still air in jar</text>
                <text x="472" y="164" text-anchor="middle" fill="#3b2b1a" font-size="12">Steady inner Witness</text>
              </g>
              <g class="${beatClass(3, activeBeat)}" data-beat="3">
                <rect x="570" y="16" width="172" height="190" rx="12" fill="rgba(166,61,32,0.11)" stroke="#a63d20" stroke-width="2"/>
                <text x="656" y="44" text-anchor="middle" fill="#a63d20" font-size="11.5" font-weight="700">4 · SHAKY WATER</text>
                <text x="656" y="78" text-anchor="middle" fill="#211509" font-family="Fraunces,Georgia,serif" font-size="18" font-weight="700">Jīva</text>
                <text x="656" y="102" text-anchor="middle" fill="#a63d20" font-size="14" font-weight="700">(जीव)</text>
                <text x="656" y="144" text-anchor="middle" fill="#3b2b1a" font-size="12">Rippling water sky</text>
                <text x="656" y="164" text-anchor="middle" fill="#3b2b1a" font-size="12">Anxious everyday ego</text>
              </g>
            </svg>
          </div>
        `;
      case "rope_arrow":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 225" width="100%">
            <g class="${beatClass(1, activeBeat)}" data-beat="1">
              <rect x="18" y="12" width="324" height="52" rx="9" fill="#dfd2bc" stroke="#6b533b" stroke-width="1.5"/>
              <text x="180" y="34" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">1. ĀVARAṆA (आवरण · Hiding)</text>
              <text x="180" y="52" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Dim dusk hides what lies on the path ahead</text>
            </g>
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <rect x="18" y="76" width="324" height="54" rx="9" fill="rgba(166,61,32,0.12)" stroke="#a63d20" stroke-width="1.8"/>
              <text x="180" y="99" text-anchor="middle" fill="#a63d20" font-size="11.5" font-weight="700">2. VIKṢEPA (विक्षेप · Projecting Panic)</text>
              <text x="180" y="117" text-anchor="middle" fill="#211509" font-size="10.5">Brain fills the blank: “Whoa — a poisonous snake!”</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="18" y="142" width="324" height="70" rx="9" fill="rgba(35,107,94,0.12)" stroke="#236b5e" stroke-width="1.8"/>
              <text x="180" y="166" text-anchor="middle" fill="#236b5e" font-size="11.5" font-weight="700">3. TORCH → HARMLESS ROPE · RELEASED ARROW</text>
              <path d="M 54 192 Q 180 176 300 188" fill="none" stroke="#9e540c" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="180" y="203" text-anchor="middle" fill="#3b2b1a" font-size="10.5">Prārabdha (प्रारब्ध): action coasts gently till spent</text>
            </g>
          </svg>
        `);
      case "film_frames":
        return renderDiagramAndBeats(slide, activeBeat, `
          <svg viewBox="0 0 360 220" width="100%">
            <g class="${beatClass(2, activeBeat)}" data-beat="2">
              <rect x="20" y="20" width="96" height="72" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.6"/>
              <text x="68" y="54" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">Frame 1</text>
              <text x="68" y="72" text-anchor="middle" fill="#3b2b1a" font-size="10">Thought A</text>
              <rect x="132" y="20" width="96" height="72" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.6"/>
              <text x="180" y="54" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">Frame 2</text>
              <text x="180" y="72" text-anchor="middle" fill="#3b2b1a" font-size="10">Thought B</text>
              <rect x="244" y="20" width="96" height="72" rx="8" fill="#fffaf0" stroke="#a63d20" stroke-width="1.6"/>
              <text x="292" y="54" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">Frame 3</text>
              <text x="292" y="72" text-anchor="middle" fill="#3b2b1a" font-size="10">Thought C</text>
            </g>
            <g class="${beatClass(3, activeBeat)}" data-beat="3">
              <rect x="20" y="114" width="320" height="44" rx="9" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2"/>
              <text x="180" y="140" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">1 STEADY SCREEN CONNECTS ALL FRAMES</text>
              <text x="180" y="182" text-anchor="middle" fill="#6b533b" font-size="11">Rejects Void (needs observer v. 6.76) &amp; breakable part-souls (v. 6.85)</text>
            </g>
          </svg>
        `);
      case "three_lenses":
        return renderThreeCards(slide, activeBeat);
      default:
        return `<div class="prog-beat-stack">${renderBeatList(b, activeBeat)}</div>`;
    }
  }

  window.RENDER_PANCHADASHI_STAGE = function (slide, activeBeat, uiStrings) {
    const activeSpeech = (slide.beats && slide.beats[activeBeat] && slide.beats[activeBeat].speech) || "";
    const isFinalBeat = slide.beats && activeBeat >= slide.beats.length - 1;
    const footerHtml = uiStrings.showCaptions
      ? `
        <div class="live-caption-ribbon">
          <span class="cap-beat-tag">${activeBeat + 1}/${slide.beats.length}</span>
          <span>${esc(activeSpeech)}</span>
        </div>
        ${isFinalBeat ? `<div class="takeaway-band"><span class="takeaway-tag">${esc(uiStrings.takeawayTag)}</span><span class="takeaway-text">${esc(slide.takeaway)}</span></div>` : ""}
      `
      : "";

    return `
      <div class="slide-header-block">
        <div class="slide-eyebrow-row">
          <div class="slide-eyebrow">${slide.eyebrow}</div>
          <div class="hud-right-group">
            ${renderMiniHud(slide.chapterStep)}
            <span class="slide-step-pill">${esc(slide.stepLabel)}</span>
          </div>
        </div>
        <h2 class="slide-title">${slide.title}</h2>
      </div>
      <div class="slide-body">
        ${renderVisualLayout(slide, activeBeat)}
      </div>
      ${footerHtml}
      <div class="watermark-sigil">ॐ</div>
    `;
  };
})();
