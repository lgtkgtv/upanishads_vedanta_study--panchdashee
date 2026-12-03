(function () {
  "use strict";

  const DATA = window.VEDANTA_DATA || {};
  const STORAGE_KEY = "panchadashi_studio_state_v1";

  const DEFAULT_STATE = {
    theme: "light",
    lens: "science", // science | psychology | ethics | beginner
    pace: "deep", // quick | deep
    chapterLang: "en", // en | hi | mr (prototype for Book 1)
    activeView: "dashboard",
    activeChapterId: "ch1",
    activeLab: "anvaya",
    completedChapters: [],
    notes: {},
    quizAnswers: {},
    microChecks: {},
    cardIndex: 0,
    cardFlipped: false,
    knownCards: [],
    modernFilter: "all",
    critiqueCategory: "all",
    critiqueSearch: "",
    glossarySearch: "",
    quizFilter: "All"
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  let state = loadState();

  // Ephemeral UI state for interactive labs
  const labState = {
    anvayaMode: "koshas", // koshas | dvaita
    selectedStates: ["waking", "dream", "sleep", "turiya"],
    peeledKoshas: [],
    selectedKosha: "annamaya",
    selectedThoughtIdx: 0,
    cosmoTab: "fourfold", // fourfold | panchee | canvas
    pancheeElement: "space",
    canvasStage: 1,
    mahavakyaIdx: 2, // default Tat Twam Asi
    mahavakyaStep: 1,
    mahavakyaDepth: "advanced",
    doshaIdx: 0,
    debateIdx: 0
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    updateSidebarProgress();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const SANSKRIT_TERMS = [
    ["Abhinna Nimitta Upadana Karana", "अभिन्न-निमित्त-उपादान कारण"],
    ["Abhinna Upadana-Nimitta Karana", "अभिन्न-निमित्त-उपादान कारण"],
    ["Abhinna Nimitta-Upadana", "अभिन्न-निमित्त-उपादान"],
    ["Pancha Maha Bhoota Viveka", "पञ्चमहाभूतविवेक"],
    ["Bhaaga-Tyaaga Lakshana", "भाग-त्याग लक्षणा"],
    ["Bhaaga Tyaaga Lakshana", "भाग-त्याग लक्षणा"],
    ["Jahad-Ajahal Lakshana", "जहदजहल्लक्षणा"],
    ["Satyam-Jnanam-Anantam", "सत्यं ज्ञानम् अनन्तम्"],
    ["Satyam-Jnaanam-Anantam", "सत्यं ज्ञानम् अनन्तम्"],
    ["Satyam Jnaanam Anantam", "सत्यं ज्ञानम् अनन्तम्"],
    ["Anubandha Chatushtaya", "अनुबन्धचतुष्टय"],
    ["Sadhana Chatushtaya", "साधनचतुष्टय"],
    ["Pancha Kosha Viveka", "पञ्चकोशविवेक"],
    ["Prarabdha Sahita Vikshepa", "प्रारब्ध सहित विक्षेप"],
    ["Shruti Anusarini Yukti", "श्रुत्यनुसारिणी युक्ति"],
    ["Shastra Aanarthakya Dosha", "शास्त्रानर्थक्य दोष"],
    ["Swa-Visesha Guna", "स्वविशेष गुण"],
    ["Swa-Karana Guna", "स्वकारण गुण"],
    ["Swa-Visesha Gunas", "स्वविशेष गुण"],
    ["Swa-Karana Gunas", "स्वकारण गुण"],
    ["Guna-Dosha Vichaara", "गुण-दोष विचार"],
    ["Tattwa Bubhutsu Katha", "तत्त्वबुभुत्सु कथा"],
    ["Nirvikalpa Samadhi", "निर्विकल्प समाधि"],
    ["Savikalpa Samadhi", "सविकल्प समाधि"],
    ["Sahaja Samadhi", "सहज समाधि"],
    ["Sat-Chit-Ananda", "सच्चिदानन्द"],
    ["Satchidananda", "सच्चिदानन्द"],
    ["Anvaya-Vyatireka", "अन्वय-व्यतिरेक"],
    ["Viparita Bhavana", "विपरीत भावना"],
    ["Viparita Bhaavana", "विपरीत भावना"],
    ["Brahmakara Vritti", "ब्रह्माकार वृत्ति"],
    ["Brahmaakaara Vritti", "ब्रह्माकार वृत्ति"],
    ["Prajnanam Brahma", "प्रज्ञानं ब्रह्म"],
    ["Aham Brahmasmi", "अहं ब्रह्मास्मि"],
    ["Aham Brahmaasmi", "अहं ब्रह्मास्मि"],
    ["Ayam Atma Brahman", "अयमात्मा ब्रह्म"],
    ["Ayam Aatmaa Brahma", "अयमात्मा ब्रह्म"],
    ["Mahavakya Viveka", "महावाक्यविवेक"],
    ["Mahavakya Vivekah", "महावाक्यविवेकः"],
    ["Mithyaatva Nishchaya", "मिथ्यात्व निश्चय"],
    ["Baadhit Ahamkara", "बाधित अहङ्कार"],
    ["Baadita Ahamkara", "बाधित अहङ्कार"],
    ["Akrita-Abhyaagama", "अकृत-अभ्यागम"],
    ["Akrita Abhyaagama", "अकृत-अभ्यागम"],
    ["Krita-Vinaasha", "कृत-विनाश"],
    ["Anandamaya Kosha", "आनन्दमय कोश"],
    ["Vijnanamaya Kosha", "विज्ञानमय कोश"],
    ["Manomaya Kosha", "मनोमय कोश"],
    ["Pranamaya Kosha", "प्राणमय कोश"],
    ["Annamaya Kosha", "अन्नमय कोश"],
    ["Pancha Kosha", "पञ्चकोश"],
    ["Pancha Koshas", "पञ्चकोश"],
    ["Jnatritva Bhava", "ज्ञातृत्व भाव"],
    ["Chitta Ekagrata", "चित्तैकाग्रता"],
    ["Chitta Shuddhi", "चित्तशुद्धि"],
    ["Pratipaksha Bhavana", "प्रतिपक्ष भावना"],
    ["Upadana Karana", "उपादान कारण"],
    ["Upaadaana Kaarana", "उपादान कारण"],
    ["Nimitta Karana", "निमित्त कारण"],
    ["Nimitta Kaarana", "निमित्त कारण"],
    ["Linga Shareera", "लिङ्गशरीर"],
    ["Linga Sharira", "लिङ्गशरीर"],
    ["Dharma Megham", "धर्ममेघ"],
    ["Ishwara-Srishti", "ईश्वरसृष्टि"],
    ["Jiva-Srishti", "जीवसृष्टि"],
    ["Swaroopa", "स्वरूप"],
    ["Anirvachaneeya", "अनिर्वचनीय"],
    ["Tattwa Viveka", "तत्त्वविवेक"],
    ["Dvaita Viveka", "द्वैतविवेक"],
    ["Dvaita Vivekah", "द्वैतविवेकः"],
    ["Chitra Deepa", "चित्रदीप"],
    ["Advaita Vedanta", "अद्वैत वेदान्त"],
    ["Visishtadvaita", "विशिष्टाद्वैत"],
    ["Panchadashee", "पञ्चदशी"],
    ["Panchadashi", "पञ्चदशी"],
    ["Tat Twam Asi", "तत्त्वमसि"],
    ["Lakshana Vakya", "लक्षणवाक्य"],
    ["Anubhava Vakya", "अनुभववाक्य"],
    ["Upadesha Vakya", "उपदेशवाक्य"],
    ["Anusandhana Vakya", "अनुसन्धानवाक्य"],
    ["Pancheekarana", "पञ्चीकरण"],
    ["Vyavahaarika", "व्यावहारिक"],
    ["Vyavaharic", "व्यावहारिक"],
    ["Praatibhaasika", "प्रातिभासिक"],
    ["Pratibhashika", "प्रातिभासिक"],
    ["Paaramaarthika", "पारमार्थिक"],
    ["Paramarthic", "पारमार्थिक"],
    ["Hiranyagarbha", "हिरण्यगर्भ"],
    ["Megha-akasha", "मेघाकाश"],
    ["Ghata-akasha", "घटाकाश"],
    ["Jala-akasha", "जलाकाश"],
    ["Maha-akasha", "महाकाश"],
    ["Tusharakasha", "तुषाराकाश"],
    ["Pratibandha", "प्रतिबन्ध"],
    ["Antahkarana", "अन्तःकरण"],
    ["Nididhyasana", "निदिध्यासन"],
    ["Swaprakasha", "स्वप्रकाश"],
    ["Svaprakaasha", "स्वप्रकाश"],
    ["Swayam Prabha", "स्वयंप्रभा"],
    ["Sthithaprajna", "स्थितप्रज्ञ"],
    ["Sthitaprajna", "स्थितप्रज्ञ"],
    ["Krita Naasha", "कृत-नाश"],
    ["Shad-Ripus", "षड्रिपु"],
    ["Manoraajya", "मनोराज्य"],
    ["Dosha-Drishti", "दोषदृष्टि"],
    ["Dosha Drishti", "दोषदृष्टि"],
    ["Indriyaatmavadins", "इन्द्रियात्मवादी"],
    ["Vijnanavadins", "विज्ञानवादी"],
    ["Vijnanavada", "विज्ञानवाद"],
    ["Shunyavadins", "शून्यवादी"],
    ["Shunyavada", "शून्यवाद"],
    ["Shoonyavada", "शून्यवाद"],
    ["Maadhyamikas", "माध्यमिक"],
    ["Maadhyamika", "माध्यमिक"],
    ["Yogachara", "योगाचार"],
    ["Aatmaa-Aashraya", "आत्माश्रय"],
    ["Anyonya-Aashraya", "अन्योन्याश्रय"],
    ["Anavasthaa", "अनवस्था"],
    ["Chakraka", "चक्रक"],
    ["Taadaatmya", "तादात्म्य"],
    ["Chidaabhaasa", "चिदाभास"],
    ["Chidabhasa", "चिदाभास"],
    ["Vaachyaartha", "वाच्यार्थ"],
    ["Lakshyaartha", "लक्ष्यार्थ"],
    ["Jnanendriyas", "ज्ञानेन्द्रिय"],
    ["Karmendriyas", "कर्मेन्द्रिय"],
    ["Jivanmukti", "जीवन्मुक्ति"],
    ["Jeevanmukti", "जीवन्मुक्ति"],
    ["Jivanmukta", "जीवन्मुक्त"],
    ["Jeevanmukta", "जीवन्मुक्त"],
    ["Drishtaantas", "दृष्टान्त"],
    ["Drishtaanta", "दृष्टान्त"],
    ["Vaishvanara", "वैश्वानर"],
    ["Vaishwanara", "वैश्वानर"],
    ["Sootraatmaa", "सूत्रात्मा"],
    ["Sushupti", "सुषुप्ति"],
    ["Vijnanamaya", "विज्ञानमय"],
    ["Anandamaya", "आनन्दमय"],
    ["Annamaya", "अन्नमय"],
    ["Pranamaya", "प्राणमय"],
    ["Manomaya", "मनोमय"],
    ["Mahavakyas", "महावाक्य"],
    ["Mahavakya", "महावाक्य"],
    ["Visheshana", "विशेषण"],
    ["Visheshya", "विशेष्य"],
    ["Paramatman", "परमात्मन्"],
    ["Ahamkara", "अहङ्कार"],
    ["Kootastha", "कूटस्थ"],
    ["Pratyaksha", "प्रत्यक्ष"],
    ["Aparoksha", "अपरोक्ष"],
    ["Arthapatti", "अर्थापत्ति"],
    ["Arthaapatti", "अर्थापत्ति"],
    ["Anupalabdhi", "अनुपलब्धि"],
    ["Saptaanna", "सप्तान्न"],
    ["Prakriti", "प्रकृति"],
    ["Pradhana", "प्रधान"],
    ["Tanmatras", "तन्मात्रा"],
    ["Prarabdha", "प्रारब्ध"],
    ["Sanchita", "सञ्चित"],
    ["Adhyaropa", "अध्यारोप"],
    ["Naisargika", "नैसर्गिक"],
    ["Nishedha", "निषेध"],
    ["Kartritva", "कर्तृत्व"],
    ["Bhoktritva", "भोक्तृत्व"],
    ["Vimarsha", "विमर्श"],
    ["Nischaya", "निश्चय"],
    ["Sajaatiya", "सजातीय"],
    ["Vijaatiya", "विजातीय"],
    ["Adhikari", "अधिकारी"],
    ["Adhikaris", "अधिकारी"],
    ["Antaryami", "अन्तर्यामी"],
    ["Vairagya", "वैराग्य"],
    ["Vairaagya", "वैराग्य"],
    ["Meemamsakas", "मीमांसक"],
    ["Pranayama", "प्राणायाम"],
    ["Vaastavee", "वास्तवी"],
    ["Tucchaa", "तुच्छा"],
    ["Katham", "कथम्"],
    ["Kimartham", "किमर्थम्"],
    ["Bhedas", "भेद"],
    ["Bheda", "भेद"],
    ["Devadatta", "देवदत्त"],
    ["Naiyayika", "नैयायिक"],
    ["Naiyayikas", "नैयायिक"],
    ["Charvaka", "चार्वाक"],
    ["Charvakas", "चार्वाक"],
    ["Chaarvaakas", "चार्वाक"],
    ["Saankhya", "साङ्ख्य"],
    ["Sankhya", "साङ्ख्य"],
    ["Pramanas", "प्रमाण"],
    ["Pramana", "प्रमाण"],
    ["Samskaras", "संस्कार"],
    ["Samskara", "संस्कार"],
    ["Samashti", "समष्टि"],
    ["Vyashti", "व्यष्टि"],
    ["Sravana", "श्रवण"],
    ["Manana", "मनन"],
    ["Samadhi", "समाधि"],
    ["Sadhana", "साधना"],
    ["Sattwic", "सात्त्विक"],
    ["Rajasic", "राजसिक"],
    ["Tamasic", "तामसिक"],
    ["Sattwa", "सत्त्व"],
    ["Rajas", "रजस्"],
    ["Tamas", "तमस्"],
    ["Vasanas", "वासना"],
    ["Vasana", "वासना"],
    ["Upadhis", "उपाधि"],
    ["Upadhi", "उपाधि"],
    ["Avarana", "आवरण"],
    ["Vikshepa", "विक्षेप"],
    ["Adhyasa", "अध्यास"],
    ["Apavada", "अपवाद"],
    ["Neti Neti", "नेति नेति"],
    ["Paroksha", "परोक्ष"],
    ["Anumana", "अनुमान"],
    ["Anubhuti", "अनुभूति"],
    ["Brahman", "ब्रह्मन्"],
    ["Ishwara", "ईश्वर"],
    ["Purusha", "पुरुष"],
    ["Avidya", "अविद्या"],
    ["Ajnana", "अज्ञान"],
    ["Mithya", "मिथ्या"],
    ["Samsara", "संसार"],
    ["Samsaara", "संसार"],
    ["Mrinmaya", "मृण्मय"],
    ["Dheemaya", "धीमय"],
    ["Pralaya", "प्रलय"],
    ["Swagata", "स्वगत"],
    ["Svagata", "स्वगत"],
    ["Vithanda", "वितण्डा"],
    ["Swaroopa", "स्वरूप"],
    ["Lakshana", "लक्षणा"],
    ["Jaagrat", "जाग्रत्"],
    ["Svapna", "स्वप्न"],
    ["Turiya", "तुरीय"],
    ["Taijasa", "तैजस"],
    ["Prajna", "प्राज्ञ"],
    ["Vishwa", "विश्व"],
    ["Atman", "आत्मन्"],
    ["Buddhi", "बुद्धि"],
    ["Chitta", "चित्त"],
    ["Pranas", "प्राण"],
    ["Prana", "प्राण"],
    ["Shruti", "श्रुति"],
    ["Dharma", "धर्म"],
    ["Karmas", "कर्म"],
    ["Karma", "कर्म"],
    ["Moksha", "मोक्ष"],
    ["Sakshi", "साक्षी"],
    ["Saakshi", "साक्षी"],
    ["Teevra", "तीव्र"],
    ["Kleshas", "क्लेश"],
    ["Punya", "पुण्य"],
    ["Paapa", "पाप"],
    ["Bhaane", "भाने"],
    ["Abhaane", "अभाने"],
    ["Anvaya", "अन्वय"],
    ["Vyatireka", "व्यतिरेक"],
    ["Doshas", "दोष"],
    ["Dosha", "दोष"],
    ["Koshas", "कोश"],
    ["Kosha", "कोश"],
    ["Gunas", "गुण"],
    ["Virat", "विराट्"],
    ["Manas", "मनस्"],
    ["Yukti", "युक्ति"],
    ["Jivas", "जीव"],
    ["Jeevas", "जीव"],
    ["Jiva", "जीव"],
    ["Jeeva", "जीव"],
    ["Maya", "माया"],
    ["Asat", "असत्"],
    ["Chit", "चित्"],
    ["Sat", "सत्"],
    ["Vaada", "वाद"],
    ["Jalpa", "जल्प"],
    ["Katha", "कथा"],
    ["Priya", "प्रिय"],
    ["Pramoda", "प्रमोद"],
    ["Moda", "मोद"],
    ["Kama", "काम"],
    ["Krodha", "क्रोध"],
    ["Lobha", "लोभ"],
    ["Moha", "मोह"],
    ["Matsarya", "मात्सर्य"],
    ["Mada", "मद"],
    ["Manda", "मन्द"],
    ["Nyaya", "न्याय"],
    ["Viveka", "विवेक"],
    ["Idam", "इदम्"],
    ["Aham", "अहम्"],
    ["Twam", "त्वम्"]
  ].sort((a, b) => b[0].length - a[0].length);

  const SANSKRIT_LOOKUP = Object.fromEntries(SANSKRIT_TERMS);
  const SANSKRIT_REGEX = new RegExp(
    "(?<![A-Za-z\\-])(" +
      SANSKRIT_TERMS.map(([t]) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") +
    ")(?![A-Za-z])",
    "g"
  );

  function annotateDevanagariInDom(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("code, pre, script, style, textarea, input, select, option, svg, .translit, .sanskrit-dev, .dev-script, .dev-explicit, .no-dev-annotate, [data-lang='hi'], [data-lang='mr']")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let cur;
    while ((cur = walker.nextNode())) textNodes.push(cur);

    textNodes.forEach(node => {
      const txt = node.nodeValue;
      SANSKRIT_REGEX.lastIndex = 0;
      let match;
      let lastIdx = 0;
      let changed = false;
      const frag = document.createDocumentFragment();

      while ((match = SANSKRIT_REGEX.exec(txt)) !== null) {
        const term = match[1];
        const dev = SANSKRIT_LOOKUP[term];
        const endIdx = match.index + term.length;
        const tail = txt.slice(endIdx);
        // Skip if already followed by Devanagari in parentheses or text
        if (/^\s*[\(\[]?\s*[\u0900-\u097F]/.test(tail)) continue;
        // Avoid annotating 'Sat' inside 'Sat.' or similar edge cases; check valid lookup
        if (!dev) continue;

        changed = true;
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(txt.slice(lastIdx, match.index)));
        }
        frag.appendChild(document.createTextNode(term));
        const span = document.createElement("span");
        span.className = "dev-script";
        span.textContent = ` (${dev})`;
        frag.appendChild(span);
        lastIdx = endIdx;
      }

      if (changed) {
        if (lastIdx < txt.length) {
          frag.appendChild(document.createTextNode(txt.slice(lastIdx)));
        }
        node.parentNode.replaceChild(frag, node);
      }
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function getLensObj() {
    return (DATA.meta.lenses || []).find(l => l.id === state.lens) || DATA.meta.lenses[0];
  }

  function updateSidebarProgress() {
    const doneCount = state.completedChapters.length;
    const total = (DATA.chapters || []).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const txt = document.getElementById("sidebarProgressText");
    const fill = document.getElementById("sidebarProgressFill");
    const badge = document.getElementById("activeLensBadge");
    if (txt) txt.textContent = `${doneCount} / ${total}`;
    if (fill) fill.style.width = `${pct}%`;
    if (badge) badge.textContent = getLensObj().label;

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.activeView);
    });
  }

  function navigateTo(view, chapterId) {
    state.activeView = view;
    if (chapterId) state.activeChapterId = chapterId;
    if (window.location.hash !== `#${view}`) {
      history.replaceState(null, "", `#${view}`);
    }
    saveState();
    render();
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getRecommendedNextChapter() {
    const orderByLens = {
      science: ["ch1", "ch3", "ch4", "ch2", "ch5", "ch6_1", "ch6_2"],
      psychology: ["ch4", "ch3", "ch1", "ch5", "ch6_1", "ch2", "ch6_2"],
      ethics: ["ch4", "ch3", "ch6_2", "ch1", "ch6_1", "ch2", "ch5"],
      beginner: ["ch5", "ch1", "ch3", "ch4", "ch2", "ch6_1", "ch6_2"]
    };
    const seq = orderByLens[state.lens] || orderByLens.science;
    const nextId = seq.find(id => !state.completedChapters.includes(id)) || seq[0];
    return DATA.chapters.find(c => c.id === nextId) || DATA.chapters[0];
  }

  // ==================== VIEW 1: DASHBOARD ====================
  function renderDashboard() {
    const lens = getLensObj();
    const rec = getRecommendedNextChapter();
    const totalQuizzes = DATA.quizzes.length;
    const answeredRight = DATA.quizzes.filter(q => state.quizAnswers[q.id] === q.correct).length;
    const totalCritiques = DATA.critiques.categories.reduce((acc, c) => acc + c.items.length, 0);

    return `
      <section class="hero-card">
        <div class="hero-eyebrow">Personalized Study Path • ${escapeHtml(lens.label)} • ${state.pace === "quick" ? "Quick Overview Mode" : "Deep Scholarly Mode"}</div>
        <h2>Master Swami Vidyaranya's <em>Panchadashi</em> — Fast, Interactive &amp; Critically Grounded</h2>
        <p class="muted">
          Synthesizes all 9 original Vedantic study texts (Books 1–6.2 + the 2013 <em>Mahavakya Viveka</em> companion) with direct links to their original Zoho WorkDrive source PDFs.
          Explore timeless philosophy of consciousness and psychology alongside modern science, social ethics, and candid critical analysis.
        </p>
        <div class="hero-actions">
          <button class="primary-btn" data-go-chapter="${rec.id}">Continue: ${escapeHtml(rec.number)} — ${escapeHtml(rec.title)}</button>
          <button class="secondary-btn" data-go-view="labs">Launch 5 Interactive Visualizers</button>
          <button class="secondary-btn" id="dashPersonalizeBtn">Change Study Lens</button>
        </div>
        <div style="margin-top:0.85rem; padding-top:0.75rem; border-top:1px solid var(--border); display:flex; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <span class="badge teal">New Experiment</span>
          <span class="tiny-muted" style="font-size:0.84rem;">Explore <strong>Book 1 (Tattwa Viveka)</strong> in 3 languages:</span>
          <button class="lang-pill ${state.chapterLang === "en" ? "active" : ""}" data-open-ch1-lang="en">English</button>
          <button class="lang-pill ${state.chapterLang === "hi" ? "active" : ""}" data-open-ch1-lang="hi">हिन्दी (Hindi)</button>
          <button class="lang-pill ${state.chapterLang === "mr" ? "active" : ""}" data-open-ch1-lang="mr">मराठी (Marathi)</button>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-box">
          <div class="stat-num">${state.completedChapters.length} / ${DATA.chapters.length}</div>
          <div class="stat-label">Study Modules Completed</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">5</div>
          <div class="stat-label">Interactive Logic &amp; Mind Labs</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${answeredRight} / ${totalQuizzes}</div>
          <div class="stat-label">Quiz Mastery Score</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${totalCritiques}</div>
          <div class="stat-label">Documented Critical Analyses</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <span class="badge indigo">Tailored For You</span>
          <h3 style="margin-top:0.5rem;">Your Active Study Focus: ${escapeHtml(lens.label)}</h3>
          <p class="muted">${escapeHtml(lens.description)}</p>
          <p><strong>Recommended Next Module:</strong> ${escapeHtml(rec.number)}: ${escapeHtml(rec.title)} (${escapeHtml(state.pace === "quick" ? rec.readTimeQuick : rec.readTimeDeep)})</p>
          <button class="secondary-btn small" data-go-chapter="${rec.id}">Open ${escapeHtml(rec.number)} →</button>
        </div>

        <div class="card">
          <span class="badge teal">60-Second Architecture</span>
          <h3 style="margin-top:0.5rem;">How the 15-Book <em>Panchadashee</em> Fits Together</h3>
          <ul style="padding-left:1.15rem; margin:0.5rem 0;">
            ${DATA.meta.panchadashiArchitecture.map(p => `
              <li style="margin-bottom:0.4rem;">
                <strong>${escapeHtml(p.part)}</strong> (${p.verses} vv.): ${escapeHtml(p.focus)}
                <div class="tiny-muted">${escapeHtml(p.chapters)}</div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h3>All 7 Interactive Study Modules</h3>
          <p class="tiny-muted">Click any module to read its self-contained 60-second summary, interactive verses, analogies, modern context, and critical pauses.</p>
        </div>
      </div>

      <div class="grid-3">
        ${DATA.chapters.map(ch => {
          const isDone = state.completedChapters.includes(ch.id);
          return `
            <div class="card" style="display:flex; flex-direction:column; gap:0.55rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge ${isDone ? "teal" : "primary"}">${escapeHtml(ch.number)}</span>
                <span class="tiny-muted">${isDone ? "✓ Completed" : (state.pace === "quick" ? ch.readTimeQuick : ch.readTimeDeep)}</span>
              </div>
              <h4 style="margin:0;">${escapeHtml(ch.title)}</h4>
              <div class="tiny-muted">${escapeHtml(ch.verses)} • <code>${escapeHtml(ch.pdfFile)}</code></div>
              <p style="font-size:0.86rem; margin:0.2rem 0; color:var(--text-muted);">${escapeHtml(ch.tldr.slice(0, 145))}...</p>
              <div style="margin-top:auto; padding-top:0.4rem;">
                <button class="secondary-btn small full-width" data-go-chapter="${ch.id}">${isDone ? "Review Module" : "Start Tutorial"} →</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="section-header">
        <div>
          <h3>Original Source Documents &amp; Audit (9 PDFs)</h3>
          <p class="tiny-muted">PDFs are not hosted here; click any filename to open the original source document on Zoho WorkDrive.</p>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Original Source PDF</th>
              <th>Text &amp; Scope</th>
              <th>Status</th>
              <th>Key Observations</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.meta.pdfInventory.map(f => `
              <tr>
                <td>
                  <a href="${escapeHtml(f.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; text-decoration:none;">
                    <code>${escapeHtml(f.filename)}</code> ↗
                  </a>
                  <div class="tiny-muted">${escapeHtml(f.code)} • ${escapeHtml(f.pages)}</div>
                </td>
                <td><strong>${escapeHtml(f.book)}</strong><div class="tiny-muted">${escapeHtml(f.verses)}</div></td>
                <td><span class="badge ${f.status.includes("Duplicate") || f.status.includes("Incomplete") ? "rose" : "teal"}">${escapeHtml(f.status)}</span></td>
                <td>${escapeHtml(f.notes)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <div class="card" style="margin-top:1rem;">
        <strong>Authorship &amp; Chronology Note:</strong> ${escapeHtml(DATA.meta.authorsNote.chronologyNote)}
      </div>
    `;
  }

  // ==================== VIEW 2: CHAPTER TUTORIALS ====================
  function getPdfLinkObj(filename) {
    return (DATA.meta.pdfInventory || []).find(f => f.filename === filename);
  }

  function hasChapterTranslation(chapterId, lang) {
    if (lang === "en") return true;
    const all = DATA.chapterTranslations || {};
    return Boolean(all[chapterId] && all[chapterId][lang]);
  }

  function getEffectiveChapterLang(chapterId) {
    return hasChapterTranslation(chapterId, state.chapterLang) ? state.chapterLang : "en";
  }

  function getLocalizedChapter(baseCh, lang) {
    if (!lang || lang === "en") return baseCh;
    const tr = (DATA.chapterTranslations || {})[baseCh.id]?.[lang];
    if (!tr) return baseCh;
    return {
      ...baseCh,
      ...tr,
      quickSummary: tr.quickSummary ? { ...baseCh.quickSummary, ...tr.quickSummary } : baseCh.quickSummary,
      modernContext: tr.modernContext ? { ...baseCh.modernContext, ...tr.modernContext } : baseCh.modernContext,
      microCheck: tr.microCheck ? { ...baseCh.microCheck, ...tr.microCheck } : baseCh.microCheck
    };
  }

  function getChapterUi(lang) {
    const uiMap = DATA.chapterUiLabels || {};
    return uiMap[lang] || uiMap.en || {
      sourceLabel: "Source:",
      companionLabel: "Text 33 Companion",
      quickReadSuffix: "quick read",
      deepReadSuffix: "deep read",
      markedComplete: "✓ Marked Complete (Undo)",
      markComplete: "Mark Module Complete",
      execSummaryTitle: "60-Second Executive Summary",
      execSummaryBadge: "Self-Contained Plain-English Guide",
      coreQuestionLabel: "Core Question:",
      throughLensPrefix: "Through Your",
      throughLensSuffix: "Lens:",
      corePrinciplesTitle: "Core Principles to Remember",
      walkthroughTitle: "Step-by-Step Section Walkthrough & Key Sanskrit Verses",
      walkthroughHint: "Click any section to expand/collapse",
      meaningLabel: "Meaning:",
      quickModeNotice: "Quick Overview Mode Active: Detailed Sanskrit verse breakdowns are collapsed to help you move fast.",
      showFullWalkthrough: "Show Full Verse Walkthrough",
      analogiesTitle: "Memorable Analogies (Drishtaantas)",
      modernTitle: "Modern Context Applications",
      tabScience: "Science & Philosophy of Mind",
      tabPsychology: "Psychology & Inner Peace",
      tabEthics: "Ethics & Society",
      criticalPausePrefix: "⚖ Critical Pause — Questionable or Debatable Elements in",
      microCheckBadge: "Quick Micro-Check",
      correctLabel: "Correct!",
      reviewLabel: "Review:",
      notesBadge: "Personal Study Notes",
      notesHeadingPrefix: "Your Reflections on",
      notesPlaceholderPrefix: "Jot down insights, questions, or modern parallels for",
      notesAutoSave: "Auto-saves locally as you type",
      goLabsLabel: "Practice in Interactive Labs →",
      lensNames: {
        science: "Science & Philosophy of Mind",
        psychology: "Psychology & Inner Wellbeing",
        ethics: "Ethics, Society & Critique",
        beginner: "Quick & Clear Overview"
      }
    };
  }

  function renderChapters() {
    const baseCh = DATA.chapters.find(c => c.id === state.activeChapterId) || DATA.chapters[0];
    const effectiveLang = getEffectiveChapterLang(baseCh.id);
    const ch = getLocalizedChapter(baseCh, effectiveLang);
    const ui = getChapterUi(effectiveLang);
    const pdfMeta = getPdfLinkObj(ch.pdfFile);
    const companionMeta = ch.id === "ch5" ? getPdfLinkObj("33_Mahavakya_Viveka_-_Panchadashi.pdf") : null;
    const isDone = state.completedChapters.includes(ch.id);
    const lens = getLensObj();
    const localizedLensLabel = (ui.lensNames && ui.lensNames[lens.id]) || lens.label;
    const noteText = state.notes[ch.id] || "";

    let lensSnippet = ch.modernContext.science;
    if (state.lens === "psychology") lensSnippet = ch.modernContext.psychology;
    else if (state.lens === "ethics") lensSnippet = ch.modernContext.ethics;
    else if (state.lens === "beginner") lensSnippet = ch.coreTakeaways[0] + " " + ch.coreTakeaways[1];

    const microChoice = state.microChecks[ch.id];
    const supportsMultilingual = ch.id === "ch1";

    return `
      <div class="chapter-strip" role="tablist" aria-label="Select Chapter">
        ${DATA.chapters.map(c => `
          <button class="chapter-pill ${c.id === ch.id ? "active" : ""} ${state.completedChapters.includes(c.id) ? "done" : ""}" data-select-chapter="${c.id}">
            ${escapeHtml(c.number)}: ${escapeHtml(c.title)}${c.id === "ch1" ? ` <span class="badge teal" style="font-size:0.68rem; padding:0.05rem 0.35rem;">EN/हि/म</span>` : ""}
          </button>
        `).join("")}
      </div>

      ${supportsMultilingual ? `
        <div class="lang-switcher-bar no-dev-annotate" role="group" aria-label="Book 1 Language Selector">
          <div class="lang-switcher-info">
            <span class="badge teal">Multilingual Experiment • Book 1</span>
            <span>${effectiveLang === "hi"
              ? "अध्याय १ (तत्त्व विवेक) हिन्दी में प्रदर्शित है — भाषा बदलकर तुलना करें:"
              : effectiveLang === "mr"
                ? "अध्याय १ (तत्त्व विवेक) मराठीत दाखवला आहे — भाषा बदलून तुलना करा:"
                : "Exploring Hindi & Marathi prototype on Book 1 — switch language anytime:"}</span>
          </div>
          <div class="lang-pill-group">
            <button class="lang-pill ${effectiveLang === "en" ? "active" : ""}" data-set-lang="en">English</button>
            <button class="lang-pill ${effectiveLang === "hi" ? "active" : ""}" data-set-lang="hi">हिन्दी (Hindi)</button>
            <button class="lang-pill ${effectiveLang === "mr" ? "active" : ""}" data-set-lang="mr">मराठी (Marathi)</button>
          </div>
        </div>
      ` : (state.chapterLang !== "en" ? `
        <div class="lang-notice-banner no-dev-annotate">
          <span>
            <strong>${state.chapterLang === "hi" ? "हिन्दी" : "मराठी"} prototype</strong> is currently enabled for <strong>Book 1 (Tattwa Viveka)</strong>. Showing ${escapeHtml(ch.number)} in English.
          </span>
          <div class="lang-pill-group">
            <button class="secondary-btn small" data-open-ch1-lang="${escapeHtml(state.chapterLang)}">Open Book 1 in ${state.chapterLang === "hi" ? "हिन्दी" : "मराठी"}</button>
            <button class="lang-pill" data-set-lang="en">Switch Preference to English</button>
          </div>
        </div>
      ` : "")}

      <div class="card" style="margin-bottom:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem;">
          <div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.45rem;">
              <span class="badge primary">${escapeHtml(ch.number)}</span>
              <span class="badge">${escapeHtml(ch.verses)}</span>
              ${pdfMeta ? `<a class="badge" style="text-decoration:none; color:var(--primary);" href="${escapeHtml(pdfMeta.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.sourceLabel)} <code>${escapeHtml(ch.pdfFile)}</code> ↗</a>` : `<span class="badge">${escapeHtml(ui.sourceLabel)} <code>${escapeHtml(ch.pdfFile)}</code></span>`}
              ${companionMeta ? `<a class="badge" style="text-decoration:none; color:var(--primary);" href="${escapeHtml(companionMeta.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.companionLabel)} ↗</a>` : ""}
              <span class="badge teal">${state.pace === "quick" ? escapeHtml(ch.readTimeQuick + " " + ui.quickReadSuffix) : escapeHtml(ch.readTimeDeep + " " + ui.deepReadSuffix)}</span>
            </div>
            <h2 style="margin-bottom:0.2rem;">${escapeHtml(ch.title)} — <span class="muted" style="font-weight:400;">${escapeHtml(ch.subtitle)}</span></h2>
          </div>
          <button id="toggleCompleteBtn" class="${isDone ? "secondary-btn" : "primary-btn"}">
            ${escapeHtml(isDone ? ui.markedComplete : ui.markComplete)}
          </button>
        </div>

        <div class="tldr-box" style="margin-top:1rem;">
          <div class="tldr-header">
            <strong>${escapeHtml(ui.execSummaryTitle)}</strong>
            <span class="badge primary">${escapeHtml(ui.execSummaryBadge)}</span>
          </div>
          ${ch.quickSummary ? `
            <p class="tldr-question"><strong>${escapeHtml(ui.coreQuestionLabel)}</strong> <em>${escapeHtml(ch.quickSummary.question)}</em></p>
            <div class="tldr-points">
              ${ch.quickSummary.points.map(pt => `
                <div class="tldr-point">
                  <div class="tldr-point-title">${escapeHtml(pt.label)}</div>
                  <p style="margin:0.2rem 0 0; font-size:0.93rem;">${escapeHtml(pt.text)}</p>
                </div>
              `).join("")}
            </div>
            <p class="tldr-bottom">${escapeHtml(ch.quickSummary.bottomLine)}</p>
          ` : `<p style="margin:0.35rem 0 0;">${escapeHtml(ch.tldr)}</p>`}
        </div>

        <div class="lens-banner">
          <strong>${escapeHtml(ui.throughLensPrefix)} "${escapeHtml(localizedLensLabel)}" ${escapeHtml(ui.throughLensSuffix)}</strong>
          <p style="margin:0.35rem 0 0;">${escapeHtml(lensSnippet)}</p>
        </div>

        <h4>${escapeHtml(ui.corePrinciplesTitle)}</h4>
        <ul style="padding-left:1.2rem; margin:0.4rem 0 0;">
          ${ch.coreTakeaways.map(t => `<li style="margin-bottom:0.35rem;">${escapeHtml(t)}</li>`).join("")}
        </ul>
      </div>

      ${state.pace === "deep" ? `
        <div class="section-header" data-lang="${escapeHtml(effectiveLang)}">
          <h3>${escapeHtml(ui.walkthroughTitle)}</h3>
          <span class="tiny-muted">${escapeHtml(ui.walkthroughHint)}</span>
        </div>
        ${ch.sections.map((sec, idx) => `
          <div class="accordion-item" data-lang="${escapeHtml(effectiveLang)}">
            <button class="accordion-trigger" data-acc-toggle="sec-${ch.id}-${idx}" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span>${escapeHtml(sec.heading)}</span>
              <span>${idx === 0 ? "−" : "+"}</span>
            </button>
            <div class="accordion-panel ${idx === 0 ? "" : "hidden"}" id="sec-${ch.id}-${idx}">
              <p style="margin-top:0.85rem;">${escapeHtml(sec.summary)}</p>
              <div style="margin:0.65rem 0;">
                ${sec.keyTerms.map(k => `<button class="term-chip" data-term-jump="${escapeHtml(k.search || k)}">${escapeHtml(k.label || k)}</button>`).join("")}
              </div>
              <div class="verse-card">
                <div class="badge primary">${escapeHtml(sec.verseHighlight.ref)}</div>
                <div class="sanskrit-dev">${escapeHtml(sec.verseHighlight.sanskrit)}</div>
                <div class="translit">${escapeHtml(sec.verseHighlight.translit)}</div>
                <div><strong>${escapeHtml(ui.meaningLabel)}</strong> ${escapeHtml(sec.verseHighlight.meaning)}</div>
              </div>
            </div>
          </div>
        `).join("")}
      ` : `
        <div class="card" style="margin-bottom:1.15rem; border-style:dashed;" data-lang="${escapeHtml(effectiveLang)}">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem;">
            <div>
              <strong>${escapeHtml(ui.quickModeNotice)}</strong>
            </div>
            <button id="switchDeepModeBtn" class="secondary-btn small">${escapeHtml(ui.showFullWalkthrough)}</button>
          </div>
        </div>
      `}

      <div class="section-header" data-lang="${escapeHtml(effectiveLang)}">
        <h3>${escapeHtml(ui.analogiesTitle)}</h3>
      </div>
      <div class="grid-2" style="margin-bottom:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        ${ch.analogies.map(a => `
          <div class="card">
            <h4 style="margin-bottom:0.35rem; color:var(--primary);">${escapeHtml(a.name)}</h4>
            <p style="margin:0; font-size:0.9rem;">${escapeHtml(a.point)}</p>
          </div>
        `).join("")}
      </div>

      <div class="card" style="margin-bottom:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        <h3 style="margin-bottom:0.65rem;">${escapeHtml(ui.modernTitle)}</h3>
        <div class="tab-bar" data-modern-tabs>
          <button class="tab-btn active" data-ch-mod-tab="science">${escapeHtml(ui.tabScience)}</button>
          <button class="tab-btn" data-ch-mod-tab="psychology">${escapeHtml(ui.tabPsychology)}</button>
          <button class="tab-btn" data-ch-mod-tab="ethics">${escapeHtml(ui.tabEthics)}</button>
        </div>
        <div id="chModContent">
          <p style="margin:0;">${escapeHtml(ch.modernContext.science)}</p>
        </div>
      </div>

      <div class="critique-box" data-lang="${escapeHtml(effectiveLang)}">
        <h4>${escapeHtml(ui.criticalPausePrefix)} ${escapeHtml(ch.number)}</h4>
        <ul style="padding-left:1.2rem; margin:0;">
          ${ch.criticalPause.map(cp => `<li style="margin-bottom:0.4rem;">${escapeHtml(cp)}</li>`).join("")}
        </ul>
      </div>

      <div class="grid-2" style="margin-top:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        <div class="card">
          <span class="badge indigo">${escapeHtml(ui.microCheckBadge)}</span>
          <h4 style="margin-top:0.45rem;">${escapeHtml(ch.microCheck.question)}</h4>
          <div class="quiz-options">
            ${ch.microCheck.options.map((opt, idx) => {
              let cls = "quiz-option";
              if (microChoice !== undefined) {
                if (idx === ch.microCheck.correctIndex) cls += " correct";
                else if (idx === microChoice) cls += " wrong";
              }
              return `<button class="${cls}" data-micro-opt="${idx}">${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>
          ${microChoice !== undefined ? `
            <p class="tiny-muted" style="font-size:0.84rem; color:var(--text);">
              <strong>${escapeHtml(microChoice === ch.microCheck.correctIndex ? ui.correctLabel : ui.reviewLabel)}</strong> ${escapeHtml(ch.microCheck.explanation)}
            </p>
          ` : ""}
        </div>

        <div class="card">
          <span class="badge">${escapeHtml(ui.notesBadge)}</span>
          <h4 style="margin-top:0.45rem;">${escapeHtml(ui.notesHeadingPrefix)} ${escapeHtml(ch.number)}</h4>
          <textarea id="chapterNoteArea" class="notes-area" placeholder="${escapeHtml(ui.notesPlaceholderPrefix)} ${escapeHtml(ch.title)}...">${escapeHtml(noteText)}</textarea>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
            <span id="noteSaveStatus" class="tiny-muted">${escapeHtml(ui.notesAutoSave)}</span>
            <button id="goLabsFromChBtn" class="text-link-btn">${escapeHtml(ui.goLabsLabel)}</button>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== VIEW 3: INTERACTIVE LABS ====================
  function renderLabs() {
    const labs = [
      { id: "anvaya", label: "1. Anvaya-Vyatireka Scanner" },
      { id: "kosha", label: "2. Kosha Peeler & Ego Diagnostic" },
      { id: "cosmo", label: "3. Consciousness & Pancheekarana" },
      { id: "mahavakya", label: "4. Mahavakya Meaning Stripper" },
      { id: "dosha", label: "5. Four Doshas & Debate Lab" }
    ];

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Interactive Vedantic Concept Labs</h2>
          <p class="muted">Experiment directly with Panchadashi's core logical methods, cognitive maps, and semantic tools.</p>
        </div>
      </div>

      <div class="lab-tabs">
        ${labs.map(l => `
          <button class="chapter-pill ${state.activeLab === l.id ? "active" : ""}" data-select-lab="${l.id}">${escapeHtml(l.label)}</button>
        `).join("")}
      </div>

      <div class="card">
        ${renderActiveLabContent()}
      </div>
    `;
  }

  function renderActiveLabContent() {
    if (state.activeLab === "anvaya") return renderAnvayaLab();
    if (state.activeLab === "kosha") return renderKoshaLab();
    if (state.activeLab === "cosmo") return renderCosmoLab();
    if (state.activeLab === "mahavakya") return renderMahavakyaLab();
    return renderDoshaLab();
  }

  function renderAnvayaLab() {
    const statesList = [
      { id: "waking", label: "Waking (Jaagrat)" },
      { id: "dream", label: "Dream (Svapna)" },
      { id: "sleep", label: "Deep Sleep (Sushupti)" },
      { id: "turiya", label: "Turiya / Samadhi" }
    ];

    const koshaRows = [
      { name: "1. Annamaya (Gross Body)", vals: { waking: true, dream: false, sleep: false, turiya: false } },
      { name: "2. Pranamaya (Vital Energy)", vals: { waking: true, dream: true, sleep: false, turiya: false } },
      { name: "3. Manomaya (Mind)", vals: { waking: true, dream: true, sleep: false, turiya: false } },
      { name: "4. Vijnanamaya (Intellect/Ego)", vals: { waking: true, dream: true, sleep: false, turiya: false } },
      { name: "5. Anandamaya (Causal Ignorance)", vals: { waking: true, dream: true, sleep: true, turiya: false } },
      { name: "6. Witnessing Self (Atman / Chit)", vals: { waking: true, dream: true, sleep: true, turiya: true } }
    ];

    const dvaitaRows = [
      { name: "Material Object (Clay Pot / Physical World)", vals: { waking: true, dream: false, sleep: false } },
      { name: "Mental Object (Thought Pot / Belief)", vals: { waking: true, dream: true, sleep: false } },
      { name: "Suffering & Elation (Sukha-Duhkha)", vals: { waking: true, dream: true, sleep: false } }
    ];

    const activeCols = labState.anvayaMode === "koshas"
      ? statesList.filter(s => labState.selectedStates.includes(s.id))
      : statesList.slice(0, 3).filter(s => labState.selectedStates.includes(s.id));

    const rows = labState.anvayaMode === "koshas" ? koshaRows : dvaitaRows;

    return `
      <h3>Lab 1: The <em>Anvaya-Vyatireka</em> Invariance Scanner</h3>
      <p class="muted">
        Proposed by Sureshwaracharya and central to Books 1, 3, and 4: if a factor is present in some states (<em>Bhaane</em>) and absent in others (<em>Abhaane</em>), it is variable (<em>Vyatireka</em>). Only what remains invariant across all selected states is <em>Anvaya</em>.
      </p>

      <div class="tab-bar">
        <button class="tab-btn ${labState.anvayaMode === "koshas" ? "active" : ""}" data-anvaya-mode="koshas">Book 1 Mode: 5 Koshas vs. Self (4 States)</button>
        <button class="tab-btn ${labState.anvayaMode === "dvaita" ? "active" : ""}" data-anvaya-mode="dvaita">Book 4 Mode: Clay Pot vs. Thought Pot (3 States)</button>
      </div>

      <p class="tiny-muted">Toggle states on/off to see how the invariance verdict updates dynamically:</p>
      <div class="state-btn-row">
        ${(labState.anvayaMode === "koshas" ? statesList : statesList.slice(0, 3)).map(st => `
          <button class="state-toggle ${labState.selectedStates.includes(st.id) ? "active" : ""}" data-toggle-state="${st.id}">
            ${labState.selectedStates.includes(st.id) ? "✓ " : ""}${escapeHtml(st.label)}
          </button>
        `).join("")}
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Principle Examined</th>
              ${activeCols.map(c => `<th>${escapeHtml(c.label)}</th>`).join("")}
              <th>Live Verdict</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => {
              const presentAll = activeCols.length > 0 && activeCols.every(c => r.vals[c.id]);
              const absentAll = activeCols.length > 0 && activeCols.every(c => !r.vals[c.id]);
              const verdict = activeCols.length === 0 ? "Select ≥1 state" : (presentAll ? "ANVAYA (Invariant)" : (absentAll ? "Absent in selection" : "VYATIREKA (Variable)"));
              return `
                <tr class="${presentAll ? "row-anvaya" : ""}">
                  <td><strong>${escapeHtml(r.name)}</strong></td>
                  ${activeCols.map(c => `
                    <td class="${r.vals[c.id] ? "cell-bhaane" : "cell-abhaane"}">
                      ${r.vals[c.id] ? "Bhaane (Present)" : "Abhaane (Absent)"}
                    </td>
                  `).join("")}
                  <td><span class="badge ${presentAll ? "teal" : "rose"}">${verdict}</span></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="critique-box" style="margin-top:1rem;">
        <h4>Critical Observation:</h4>
        <p style="margin:0; font-size:0.88rem;">
          Try unchecking <strong>Turiya</strong> in Book 1 mode! Without Turiya, <em>both</em> Anandamaya (Causal Ignorance) and Self appear invariant across Waking, Dream, and Deep Sleep. Book 1 (v. 1.41, PDF pp. 62–63) explicitly admits ordinary seekers cannot verify Turiya themselves and must "take the words of the realised sages for granted." Meanwhile, Book 4 mode cleanly proves without any mystical state that Suffering co-varies with <strong>Mental Objects</strong>, not Physical Objects!
        </p>
      </div>
    `;
  }

  function renderKoshaLab() {
    const koshas = [
      { id: "annamaya", name: "1. Annamaya Kosha (Food Sheath)", guna: "Tamas (Gross)", role: "Physical body sustained by food; absent in dream & deep sleep.", negation: "I exist in dreams without awareness of this physical body; cells change continuously from childhood to old age." },
      { id: "pranamaya", name: "2. Pranamaya Kosha (Vital Energy Sheath)", guna: "Rajas (Subtle)", role: "5 Pranas (respiration, excretion, circulation, digestion, ejection) + 5 organs of action.", negation: "Insentient by itself (like petrol in a car); we are unaware of it in deep sleep." },
      { id: "manomaya", name: "3. Manomaya Kosha (Mind Sheath)", guna: "Sattwa + Rajas (Subtle)", role: "5 senses of knowledge + oscillating Mind (Vimarsha) & memory; creates 'I' & 'mine'.", negation: "Fickle and reactive ('good in the morning, furious by evening'); disappears in deep sleep." },
      { id: "vijnanamaya", name: "4. Vijnanamaya Kosha (Intellect Sheath)", guna: "Sattwa (Subtle)", role: "Decisive Intellect (Nischaya) + Ego-doer (Kartaa); carries reflected awareness (Chidabhasa).", negation: "Cannot analyze or steer dreams while dreaming; shuts down in deep sleep." },
      { id: "anandamaya", name: "5. Anandamaya Kosha (Bliss / Causal Sheath)", guna: "Sullied Sattwa / Avidya", role: "Priya, Moda, Pramoda joy-thoughts & deep sleep ignorance.", negation: "Episodic and conditional ('Kaadaachitka'); vanishes in clear self-knowledge." }
    ];

    const thoughts = [
      { text: "\"I have a terrible backache and I look too old.\"", kosha: "Annamaya Kosha", analysis: "Body-level Taadaatmya ('That is ME'). Cognitive reframe (Book 3 p. 30): shift from 'I am broken' to 'There is pain sensation in the body.'" },
      { text: "\"My energy is drained and my blood pressure spiked.\"", kosha: "Pranamaya Kosha", analysis: "Identifying with physiological energy/Pranic regulation rather than witnessing physical vitality fluctuations." },
      { text: "\"I'm furious at what they said—I can't stop replaying it!\"", kosha: "Manomaya Kosha", analysis: "Book 1 calls Manomaya the trickiest sheath: Ego fuses with a transient emotional thought, making us playthings of anger or craving." },
      { text: "\"I am a lifelong Democrat / Republican / rationalist—my opinion IS me.\"", kosha: "Vijnanamaya Kosha", analysis: "Book 1 (p. 50) explicitly highlights political/ideological tribalism ('We have many political parties inside us!') as Ego hiding in the Intellect." },
      { text: "\"I slept so deeply last night—I knew nothing!\"", kosha: "Anandamaya Kosha", analysis: "Resting in causal Avidya with a brief reflection of peace, yet still unaware of the underlying Witness." },
      { text: "\"I observe thoughts rising and passing, without being defined by them.\"", kosha: "Witness (Saakshi / Self)", analysis: "Dis-identification (Viveka): treating the 5 sheaths as observed instruments ('Idam') rather than the observing Subject ('Asmat')." }
    ];

    const currentK = koshas.find(k => k.id === labState.selectedKosha) || koshas[0];
    const activeThought = thoughts[labState.selectedThoughtIdx];

    return `
      <h3>Lab 2: The 5-Kosha Layer Peeler &amp; False-Identity Diagnostic</h3>
      <p class="muted">Click layers from outside in to inspect and 'peel' them (Book 3's Cave &amp; Book 1's Munja Grass), then diagnose everyday thoughts.</p>

      <div class="kosha-layout" style="margin-top:1rem;">
        <div>
          ${koshas.map(k => {
            const isPeeled = labState.peeledKoshas.includes(k.id);
            const isSel = labState.selectedKosha === k.id;
            return `
              <div class="kosha-ring ${isSel ? "selected" : ""} ${isPeeled ? "peeled" : ""}" data-select-kosha="${k.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong>${escapeHtml(k.name)}</strong>
                  <span class="badge">${isPeeled ? "Peeled" : "Active"}</span>
                </div>
                <div class="tiny-muted">${escapeHtml(k.guna)}</div>
              </div>
            `;
          }).join("")}
          <div class="kosha-ring" style="border-color:var(--teal); background:var(--teal-soft); cursor:default;">
            <strong>6. Inner Witness (Atman / Brahman)</strong>
            <div class="tiny-muted">Invariant across all peeled layers (${labState.peeledKoshas.length}/5 peeled)</div>
          </div>
          <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
            <button id="peelNextBtn" class="primary-btn small">Peel Next Outer Layer</button>
            <button id="resetPeelBtn" class="secondary-btn small">Reset Layers</button>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div class="card" style="background:var(--bg-subtle);">
            <span class="badge primary">${escapeHtml(currentK.guna)}</span>
            <h4 style="margin:0.4rem 0;">${escapeHtml(currentK.name)}</h4>
            <p style="margin:0.35rem 0;"><strong>Function (Swaroopa):</strong> ${escapeHtml(currentK.role)}</p>
            <p style="margin:0.35rem 0;"><strong>Why It Isn't the Self (Nishedha):</strong> ${escapeHtml(currentK.negation)}</p>
            <button class="secondary-btn small" data-toggle-peel="${currentK.id}">
              ${labState.peeledKoshas.includes(currentK.id) ? "Restore This Sheath" : "Peel / Negate This Sheath"}
            </button>
          </div>

          <div class="card">
            <h4 style="margin-bottom:0.4rem;">"Which Kosha Is Speaking?" — Everyday Thought Classifier</h4>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.8rem;">
              ${thoughts.map((t, i) => `
                <button class="chapter-pill ${labState.selectedThoughtIdx === i ? "active" : ""}" data-pick-thought="${i}">
                  Thought #${i + 1}
                </button>
              `).join("")}
            </div>
            <blockquote style="margin:0 0 0.6rem; padding:0.6rem 0.9rem; border-left:3px solid var(--primary); background:var(--bg-subtle); border-radius:6px;">
              ${escapeHtml(activeThought.text)}
            </blockquote>
            <div><span class="badge teal">${escapeHtml(activeThought.kosha)}</span></div>
            <p style="margin:0.5rem 0 0; font-size:0.9rem;">${escapeHtml(activeThought.analysis)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderCosmoLab() {
    const elements = {
      space: { name: "Space (Aakaasha)", svg: "Sound", skg: "None (first element)", guna: "Max Sattwa, Min Tamas", organ: "Ear / Speech", colors: ["#0f766e", "#2563eb", "#dc2626", "#0284c7", "#ca8a04"] },
      air: { name: "Air (Vaayu)", svg: "Touch", skg: "Sound", guna: "High Sattwa, Growing Rajas", organ: "Skin / Hands", colors: ["#2563eb", "#0f766e", "#dc2626", "#0284c7", "#ca8a04"] },
      fire: { name: "Fire (Agni / Tejas)", svg: "Form / Colour", skg: "Sound + Touch", guna: "Max Rajas", organ: "Eye / Feet", colors: ["#dc2626", "#0f766e", "#2563eb", "#0284c7", "#ca8a04"] },
      water: { name: "Water (Apas / Jalam)", svg: "Taste", skg: "Sound + Touch + Form", guna: "Increasing Tamas", organ: "Tongue / Genitals", colors: ["#0284c7", "#0f766e", "#2563eb", "#dc2626", "#ca8a04"] },
      earth: { name: "Earth (Prithvee)", svg: "Smell", skg: "Sound + Touch + Form + Taste", guna: "Max Tamas, Min Sattwa", organ: "Nose / Excretion", colors: ["#ca8a04", "#0f766e", "#2563eb", "#dc2626", "#0284c7"] }
    };
    const elKeys = Object.keys(elements);
    const curEl = elements[labState.pancheeElement] || elements.space;
    const otherEls = elKeys.filter(k => k !== labState.pancheeElement);

    const canvasStages = [
      { stage: 1, label: "1. Clean White Cloth (Dhautah)", vedanta: "Pure Brahman / Chit", desc: "Unconditioned, spotless, unaffected Consciousness before any overlay." },
      { stage: 2, label: "2. Starched Cloth (Ghattitah)", vedanta: "Antaryami / Ishwara", desc: "Brahman associated with Maya—stiffened and ready as the causal blueprint of cosmic law." },
      { stage: 3, label: "3. Charcoal/Pencil Sketch (Laanchhitah)", vedanta: "Sootraatmaa / Hiranyagarbha", desc: "The subtle cosmic mind (Tanmatras & Linga Sharira) outlining all potential forms." },
      { stage: 4, label: "4. Painted Colours (Ranjitah)", vedanta: "Virat (Gross World)", desc: "Quintuplicated gross elements creating visible bodies—stars, oceans, mountains, humans." },
      { stage: 5, label: "5. Painted Clothes on Humans (Vastraah)", vedanta: "Jeeva / Chidaabhaasa", desc: "Reflected consciousness inside human intellects (not rocks/mountains) creating individual agency." },
      { stage: 6, label: "6. Changing Hues on Clothes (Varnaah)", vedanta: "Samsara (Karma & Fortune)", desc: "Ever-shifting joys, sorrows, praise, and blame—mistaken by the painted figure for its true nature." }
    ];
    const curStage = canvasStages[labState.canvasStage - 1];

    return `
      <h3>Lab 3: Consciousness Architecture, Painted Canvas &amp; <em>Pancheekarana</em></h3>
      <div class="tab-bar">
        <button class="tab-btn ${labState.cosmoTab === "fourfold" ? "active" : ""}" data-cosmo-tab="fourfold">Fourfold Consciousness (Book 6.1)</button>
        <button class="tab-btn ${labState.cosmoTab === "canvas" ? "active" : ""}" data-cosmo-tab="canvas">6-Stage Painted Canvas (Book 6.1)</button>
        <button class="tab-btn ${labState.cosmoTab === "panchee" ? "active" : ""}" data-cosmo-tab="panchee">Pancheekarana 5-into-5 Mixer (Books 1 &amp; 2)</button>
      </div>

      ${labState.cosmoTab === "fourfold" ? `
        <p class="muted">Verse 6.18 &amp; Book 1's Samashti/Vyashti chart map macrocosm and microcosm symmetrically via Space &amp; Reflection:</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Standpoint</th>
                <th>Macrocosm (Samashti / "That")</th>
                <th>Microcosm (Vyashti / "Thou")</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Unconditioned Essence (Lakshyaartha)</strong></td>
                <td><strong>Brahman</strong> ↔ <em>Maha-akasha</em> (Infinite Sky)<div class="tiny-muted">No Upadhi; pure Sat-Chit-Ananda</div></td>
                <td><strong>Kootastha</strong> ↔ <em>Ghata-akasha</em> (Pot-Space)<div class="tiny-muted">Unchanging anvil witnessing body/mind</div></td>
              </tr>
              <tr>
                <td><strong>Conditioned Appearance (Vaachyaartha)</strong></td>
                <td><strong>Ishwara</strong> ↔ <em>Megha-akasha</em> (Sky in Cloud Droplets)<div class="tiny-muted">Upadhi: Pure Maya (Causal; Hiranyagarbha subtle; Virat gross)</div></td>
                <td><strong>Jeeva</strong> ↔ <em>Jala-akasha</em> (Sky in Pot Water)<div class="tiny-muted">Upadhi: Avidya + Intellect (Prajna causal; Taijasa subtle; Vishwa gross)</div></td>
              </tr>
            </tbody>
          </table>
        </div>
      ` : ""}

      ${labState.cosmoTab === "canvas" ? `
        <p class="muted">Drag through the 6 stages of <em>Chitra Deepa</em> (vv. 6.1–6.9) to see how one white cloth appears as a whole world of drama:</p>
        <div class="state-btn-row">
          ${canvasStages.map(s => `
            <button class="state-toggle ${labState.canvasStage === s.stage ? "active" : ""}" data-canvas-stage="${s.stage}">Stage ${s.stage}</button>
          `).join("")}
        </div>
        <div class="card" style="background:var(--bg-subtle);">
          <span class="badge primary">Stage ${curStage.stage} of 6</span>
          <h4 style="margin:0.4rem 0;">${escapeHtml(curStage.label)} → <span style="color:var(--teal);">${escapeHtml(curStage.vedanta)}</span></h4>
          <p style="margin:0;">${escapeHtml(curStage.desc)}</p>
        </div>
      ` : ""}

      ${labState.cosmoTab === "panchee" ? `
        <p class="muted">Select a Gross Element (v. 1.27) to inspect its 50% + 4×12.5% subtle-element recipe and inherited properties:</p>
        <div class="state-btn-row">
          ${elKeys.map(k => `
            <button class="state-toggle ${labState.pancheeElement === k ? "active" : ""}" data-panchee-el="${k}">${escapeHtml(elements[k].name)}</button>
          `).join("")}
        </div>
        <div class="ratio-bar">
          <div class="ratio-seg" style="width:50%; background:${curEl.colors[0]};">50% ${escapeHtml(labState.pancheeElement.toUpperCase())}</div>
          ${otherEls.map((ok, i) => `
            <div class="ratio-seg" style="width:12.5%; background:${curEl.colors[i + 1]};">12.5% ${escapeHtml(ok)}</div>
          `).join("")}
        </div>
        <div class="grid-2" style="margin-top:0.8rem;">
          <div class="card" style="background:var(--bg-subtle);">
            <div><strong>Unique Property (Swa-Visesha Guna):</strong> ${escapeHtml(curEl.svg)}</div>
            <div><strong>Inherited Properties (Swa-Karana):</strong> ${escapeHtml(curEl.skg)}</div>
          </div>
          <div class="card" style="background:var(--bg-subtle);">
            <div><strong>Guna Profile:</strong> ${escapeHtml(curEl.guna)}</div>
            <div><strong>Linked Faculties:</strong> ${escapeHtml(curEl.organ)}</div>
          </div>
        </div>
      ` : ""}
    `;
  }

  function renderMahavakyaLab() {
    const mvs = [
      {
        title: "1. Prajnanam Brahma",
        veda: "Rig Veda • Aitareya Upanishad (vv. 5.1–5.2)",
        type: "Lakshana Vakya (Definition)",
        literal: "'Prajnanam' = ordinary mental information/sensory acts; 'Brahma' = giant distant Creator.",
        strip: "Reject sensory instruments and individual ego (Visheshana); treat body-mind as an external limiter (Upadhi like a pot around space).",
        implied: "The invariant knowing Awareness (Sakshi) behind seeing, hearing, smelling, speaking, and tasting is identical across all beings.",
        text33Note: "Text 33 distinguishes body consciousness, ego, and group consciousness ('I am an Indian / male') from limitless Brahman."
      },
      {
        title: "2. Aham Brahmasmi",
        veda: "Yajur Veda • Brihadaranyaka Upanishad (vv. 5.3–5.4)",
        type: "Anubhava Vakya (Experience)",
        literal: "'I (this fragile, mortal body-ego) am the Infinite Creator!' — absurd or blasphemous literally.",
        strip: "Drop the superficial body-mind ego ('Aham Jeevosmi') and trace 'Aham' to the witnessing intellect-illuminator.",
        implied: "My innermost subjective Awareness ('I') shares the exact same non-dual essence as infinite Reality ('Asmi').",
        text33Note: "Book 5 warns against 'Jnatritva Bhava' (ego boasting 'I know Brahman!'), while Text 33 notes even Witness-thought is temporary."
      },
      {
        title: "3. Tat Twam Asi",
        veda: "Sama Veda • Chandogya Upanishad (vv. 5.5–5.6)",
        type: "Upadesha Vakya (Instruction)",
        literal: "'That' (omniscient, cosmic Ishwara in Maya) = 'Thou' (ignorant, tiny Jiva in Avidya) — 'David = Goliath!'",
        strip: "Apply Bhaaga-Tyaaga / Jahad-Ajahal Lakshana (like 'This is that Devadatta'): drop conflicting Upadhis of Maya and Avidya.",
        implied: "What remains on both sides of 'Asi' ('art') is one indivisible Sat-Chit-Ananda (`1 + 0 = 1`).",
        text33Note: "Text 33 stresses 'That' cannot mean a sectarian God of a 'chosen race, community, or clan.'"
      },
      {
        title: "4. Ayam Atma Brahman",
        veda: "Atharva Veda • Mandukya Upanishad (vv. 5.7–5.8)",
        type: "Anusandhana Vakya (Self-Discovery)",
        literal: "'This' (perceived ego-body object) is the entire visible universe.",
        strip: "Look past the sheaths (from ego down to body) and past cosmic labels (Virat/Hiranyagarbha/Ishwara).",
        implied: "Self-shining (Swaprakasha), directly known (Aparoksha) innermost Awareness is the single essence of the visible world.",
        text33Note: "Book 5 maps all 4 Mandukya Padas onto A-U-M + Silence (Amaatra) and explains why all 6 Pramanas are indirect compared to Aparoksha."
      }
    ];

    const mv = mvs[labState.mahavakyaIdx];

    return `
      <h3>Lab 4: The Mahavakya &amp; <em>Bhaaga-Tyaaga Lakshana</em> Analyzer</h3>
      <p class="muted">Compare all four Mahavakyas across Books 1, 5, and Text 33 by stepping through literal, stripped, and implied meanings.</p>

      <div class="state-btn-row">
        ${mvs.map((m, i) => `
          <button class="state-toggle ${labState.mahavakyaIdx === i ? "active" : ""}" data-mv-idx="${i}">${escapeHtml(m.title)}</button>
        `).join("")}
      </div>

      <div class="card" style="background:var(--bg-subtle);">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
          <span class="badge primary">${escapeHtml(mv.veda)}</span>
          <span class="badge teal">${escapeHtml(mv.type)}</span>
        </div>

        <div class="tab-bar">
          <button class="tab-btn ${labState.mahavakyaStep === 1 ? "active" : ""}" data-mv-step="1">Step 1: Literal Contradiction (Vaachyaartha)</button>
          <button class="tab-btn ${labState.mahavakyaStep === 2 ? "active" : ""}" data-mv-step="2">Step 2: Strip Upadhis (Bhaaga-Tyaaga)</button>
          <button class="tab-btn ${labState.mahavakyaStep === 3 ? "active" : ""}" data-mv-step="3">Step 3: Implied Identity (Lakshyaartha)</button>
        </div>

        <div style="min-height:85px; font-size:0.96rem;">
          ${labState.mahavakyaStep === 1 ? `<p><strong>Literal Conflict:</strong> ${escapeHtml(mv.literal)}</p>` : ""}
          ${labState.mahavakyaStep === 2 ? `<p><strong>Semantic Surgery:</strong> ${escapeHtml(mv.strip)}</p>` : ""}
          ${labState.mahavakyaStep === 3 ? `<p><strong>Direct Implication:</strong> ${escapeHtml(mv.implied)}</p>` : ""}
        </div>

        <div style="margin-top:0.8rem; padding-top:0.8rem; border-top:1px solid var(--border); font-size:0.86rem;">
          <strong>Text 33 (2013) vs. Book 5 (2018) Nuance:</strong> ${escapeHtml(mv.text33Note)}
        </div>
      </div>
    `;
  }

  function renderDoshaLab() {
    const doshas = [
      {
        name: "1. Aatmaa-Aashraya (Self-Dependence)",
        logic: "Attribute V1 rests on a substrate whose defining attribute is V1 itself (V1 → V1).",
        football: "One player arrives alone and passes the ball from his right foot to his left foot.",
        svg: `<circle cx="160" cy="80" r="24" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="160" y="85" text-anchor="middle" fill="currentColor" font-weight="700">V1</text><path d="M 180 65 C 225 20, 225 140, 180 95" fill="none" stroke="var(--rose)" stroke-width="2.5" marker-end="url(#arr)"/>`
      },
      {
        name: "2. Anyonya-Aashraya (Mutual Dependence)",
        logic: "V1 depends on substrate with V2, while V2 depends on substrate with V1 (V1 ↔ V2).",
        football: "Two players pass the ball back and forth to each other with no independent ground.",
        svg: `<circle cx="95" cy="80" r="22" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="95" y="85" text-anchor="middle" fill="currentColor" font-weight="700">V1</text><circle cx="225" cy="80" r="22" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="225" y="85" text-anchor="middle" fill="currentColor" font-weight="700">V2</text><path d="M 118 70 L 200 70" stroke="var(--rose)" stroke-width="2.5"/><path d="M 200 90 L 118 90" stroke="var(--rose)" stroke-width="2.5"/>`
      },
      {
        name: "3. Chakraka Dosha (Circularity)",
        logic: "V1 rests on V2, V2 rests on V3, and V3 loops back to V1—a closed ring of dependencies.",
        football: "Three or more players stand in a triangle/hexagon passing the ball in a fixed loop.",
        svg: `<circle cx="160" cy="30" r="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="160" y="35" text-anchor="middle" fill="currentColor" font-weight="700">V1</text><circle cx="90" cy="125" r="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="90" y="130" text-anchor="middle" fill="currentColor" font-weight="700">V2</text><circle cx="230" cy="125" r="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="230" y="130" text-anchor="middle" fill="currentColor" font-weight="700">V3</text><line x1="145" y1="45" x2="102" y2="107" stroke="var(--rose)" stroke-width="2.5"/><line x1="112" y1="125" x2="208" y2="125" stroke="var(--rose)" stroke-width="2.5"/><line x1="218" y1="107" x2="175" y2="45" stroke="var(--rose)" stroke-width="2.5"/>`
      },
      {
        name: "4. Anavasthaa Dosha (Infinite Regress)",
        logic: "Every attribute needs a new distinct substrate attribute ad infinitum (V1 → V2 → V3 → ... → Vn).",
        football: "An infinite line of players passing the ball onward forever—it never reaches a foundation.",
        svg: `<circle cx="40" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="40" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V1</text><circle cx="105" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="105" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V2</text><circle cx="170" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="170" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V3</text><circle cx="275" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="275" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Vn</text><line x1="56" y1="80" x2="88" y2="80" stroke="var(--rose)" stroke-width="2"/><line x1="121" y1="80" x2="153" y2="80" stroke="var(--rose)" stroke-width="2"/><line x1="188" y1="80" x2="257" y2="80" stroke="var(--rose)" stroke-width="2" stroke-dasharray="5,4"/>`
      }
    ];

    const debates = [
      { mode: "VAADA (Sattwic — Truth-Seeking)", desc: "Both speakers hold open minds ('Tattwa Bubhutsu Katha') and collaboratively test ideas to discover what is true—nobody tries to 'win' for ego." },
      { mode: "JALPA (Rajasic — Competitive Victory)", desc: "Both speakers come with pre-decided camps and argue solely to defeat the rival and defend their own faction ('Vijigeeshu Katha')." },
      { mode: "VITHANDA (Tamasic — Purely Destructive)", desc: "A debater presents no constructive thesis of their own and seeks only to tear down the other's position—like the critic in v. 1.49." }
    ];

    const d = doshas[labState.doshaIdx];
    const deb = debates[labState.debateIdx];

    return `
      <h3>Lab 5: The Four Logical Fallacies (v. 1.50) &amp; Debate Ethics</h3>
      <p class="muted">Explore Vidyaranya's famous regress argument ('the most difficult verse in Panchadashee') and Book 1's 3 modes of philosophical debate (<em>Katha</em>).</p>

      <div class="state-btn-row">
        ${doshas.map((item, i) => `
          <button class="state-toggle ${labState.doshaIdx === i ? "active" : ""}" data-dosha-idx="${i}">${escapeHtml(item.name.split(" (")[0])}</button>
        `).join("")}
      </div>

      <div class="grid-2">
        <div class="card" style="background:var(--bg-subtle); display:grid; place-items:center;">
          <svg viewBox="0 0 320 160" width="100%" style="max-width:340px; color:var(--text);">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rose)"/>
              </marker>
            </defs>
            ${d.svg}
          </svg>
        </div>
        <div class="card" style="background:var(--bg-subtle);">
          <h4 style="margin-bottom:0.4rem;">${escapeHtml(d.name)}</h4>
          <p><strong>Formal Structure:</strong> ${escapeHtml(d.logic)}</p>
          <p style="margin:0;"><strong>Football Training Analogy:</strong> ${escapeHtml(d.football)}</p>
        </div>
      </div>

      <div class="card" style="margin-top:1rem;">
        <h4>Debate Mode Classifier (<em>Katha</em>, Book 1 pp. 65–66)</h4>
        <div class="state-btn-row">
          ${debates.map((db, i) => `
            <button class="chapter-pill ${labState.debateIdx === i ? "active" : ""}" data-debate-idx="${i}">${escapeHtml(db.mode.split(" (")[0])}</button>
          `).join("")}
        </div>
        <p style="margin:0;"><strong>${escapeHtml(deb.mode)}:</strong> ${escapeHtml(deb.desc)}</p>
      </div>
    `;
  }

  // ==================== VIEW 4: MODERN RELEVANCE MATRIX ====================
  function renderModern() {
    const domains = [
      { id: "all", label: "All Domains" },
      { id: "science", label: "Science & Philosophy of Mind" },
      { id: "psychology", label: "Psychology & Wellbeing" },
      { id: "ethics", label: "Ethics, Ecology & Society" }
    ];

    const cards = [];
    DATA.chapters.forEach(ch => {
      cards.push({ domain: "science", book: ch.number, chapterId: ch.id, title: `${ch.title} — Mind & Epistemology`, body: ch.modernContext.science });
      cards.push({ domain: "psychology", book: ch.number, chapterId: ch.id, title: `${ch.title} — Psychology & Habits`, body: ch.modernContext.psychology });
      cards.push({ domain: "ethics", book: ch.number, chapterId: ch.id, title: `${ch.title} — Ethics & Society`, body: ch.modernContext.ethics });
    });

    const filtered = state.modernFilter === "all" ? cards : cards.filter(c => c.domain === state.modernFilter);

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Modern Relevance Matrix</h2>
          <p class="muted">How classical Advaita insights translate into cognitive science, clinical/behavioral psychology, and contemporary ethics.</p>
        </div>
      </div>

      <div class="chapter-strip">
        ${domains.map(d => `
          <button class="chapter-pill ${state.modernFilter === d.id ? "active" : ""}" data-mod-filter="${d.id}">${escapeHtml(d.label)}</button>
        `).join("")}
      </div>

      <div class="grid-2">
        ${filtered.map(item => `
          <div class="card" style="display:flex; flex-direction:column; gap:0.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="badge ${item.domain === "science" ? "indigo" : item.domain === "psychology" ? "teal" : "primary"}">${escapeHtml(item.domain.toUpperCase())}</span>
              <span class="tiny-muted">${escapeHtml(item.book)}</span>
            </div>
            <h4 style="margin:0;">${escapeHtml(item.title)}</h4>
            <p style="margin:0; font-size:0.9rem;">${escapeHtml(item.body)}</p>
            <div style="margin-top:auto; padding-top:0.35rem;">
              <button class="text-link-btn" data-go-chapter="${item.chapterId}">Explore in ${escapeHtml(item.book)} →</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ==================== VIEW 5: CRITICAL ANALYSIS ====================
  function renderCritiques() {
    const cats = DATA.critiques.categories;
    const query = (state.critiqueSearch || "").trim().toLowerCase();

    const visibleCats = cats
      .filter(c => state.critiqueCategory === "all" || c.id === state.critiqueCategory)
      .map(c => ({
        ...c,
        items: c.items.filter(it => {
          if (!query) return true;
          return (
            it.citation.toLowerCase().includes(query) ||
            it.claim.toLowerCase().includes(query) ||
            it.modernCritique.toLowerCase().includes(query)
          );
        })
      }))
      .filter(c => c.items.length > 0);

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Critical Analysis &amp; Questionable Teachings</h2>
          <p class="muted">${escapeHtml(DATA.critiques.intro)}</p>
        </div>
      </div>

      <div class="filter-bar">
        <input id="critiqueSearchInput" class="input-field" type="search" placeholder="Search citations, claims, caste, gender, Buddhism, science..." value="${escapeHtml(state.critiqueSearch)}" />
        <select id="critiqueCatSelect" class="select-field" aria-label="Filter Critique Category">
          <option value="all" ${state.critiqueCategory === "all" ? "selected" : ""}>All 6 Critique Categories</option>
          ${cats.map(c => `<option value="${c.id}" ${state.critiqueCategory === c.id ? "selected" : ""}>${escapeHtml(c.title)}</option>`).join("")}
        </select>
      </div>

      ${visibleCats.length === 0 ? `<div class="card"><p class="muted">No matching critical entries found. Try clearing your filter.</p></div>` : ""}

      ${visibleCats.map(cat => `
        <div style="margin-bottom:1.6rem;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
            <h3 style="margin:0;">${escapeHtml(cat.title)}</h3>
            <span class="badge rose">${escapeHtml(cat.severity)}</span>
          </div>
          <p class="muted" style="margin-top:0;">${escapeHtml(cat.summary)}</p>

          <div style="display:flex; flex-direction:column; gap:0.85rem;">
            ${cat.items.map(it => `
              <div class="card" style="border-left:4px solid var(--rose);">
                <div style="margin-bottom:0.45rem;">
                  <span class="badge primary">${escapeHtml(it.citation)}</span>
                </div>
                <p style="margin:0.3rem 0;"><strong>Observed Claim / Passage:</strong> ${escapeHtml(it.claim)}</p>
                <p style="margin:0.3rem 0; font-size:0.88rem; color:var(--text-muted);"><strong>Traditional Rationale:</strong> ${escapeHtml(it.traditionalContext)}</p>
                <p style="margin:0.35rem 0 0; font-size:0.9rem;"><strong>Critical Assessment:</strong> ${escapeHtml(it.modernCritique)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    `;
  }

  // ==================== VIEW 6: GLOSSARY, FLASHCARDS & QUIZ ====================
  function renderPractice() {
    const cards = DATA.glossary;
    const card = cards[state.cardIndex % cards.length];
    const isKnown = state.knownCards.includes(card.term);

    const gQuery = (state.glossarySearch || "").trim().toLowerCase();
    const filteredGlossary = cards.filter(g =>
      !gQuery ||
      g.term.toLowerCase().includes(gQuery) ||
      (g.devanagari || "").includes(gQuery) ||
      g.short.toLowerCase().includes(gQuery) ||
      g.detail.toLowerCase().includes(gQuery)
    );

    const quizCats = ["All", "Core Philosophy", "Modern & Psychological", "Critical Thinking", "Corpus Navigation"];
    const filteredQuizzes = state.quizFilter === "All"
      ? DATA.quizzes
      : DATA.quizzes.filter(q => q.category === state.quizFilter);

    const rightCount = DATA.quizzes.filter(q => state.quizAnswers[q.id] === q.correct).length;

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Sanskrit Flashcards, Glossary &amp; Adaptive Quiz</h2>
          <p class="muted">Drill key terms in Roman and Devanagari across all 8 source documents and test conceptual, modern, and critical mastery.</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        <div>
          <h3>Active Recall Flashcards (${state.knownCards.length}/${cards.length} Mastered)</h3>
          <div class="flashcard" id="flashcardBox" role="button" tabindex="0" aria-label="Flip flashcard">
            <span class="badge primary" style="margin-bottom:0.6rem;">${escapeHtml(card.book)} • ${state.cardFlipped ? "Definition" : "Click to Reveal"}</span>
            ${!state.cardFlipped ? `
              <h2 class="dev-explicit" style="margin:0.2rem 0;">${escapeHtml(card.term)}</h2>
              <div class="sanskrit-dev" style="margin:0.1rem 0 0.45rem; font-size:1.18rem;">${escapeHtml(card.devanagari || "")}</div>
              <p class="muted" style="margin:0;">${escapeHtml(card.short)}</p>
            ` : `
              <h4 class="dev-explicit" style="margin:0.2rem 0; color:var(--primary);">${escapeHtml(card.term)} <span class="dev-script">(${escapeHtml(card.devanagari || "")})</span></h4>
              <p style="margin:0.4rem 0 0; font-size:0.93rem;">${escapeHtml(card.detail)}</p>
            `}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-top:0.7rem;">
            <div style="display:flex; gap:0.45rem;">
              <button id="prevCardBtn" class="secondary-btn small">← Prev</button>
              <button id="nextCardBtn" class="secondary-btn small">Next →</button>
            </div>
            <button id="toggleKnownCardBtn" class="${isKnown ? "secondary-btn" : "primary-btn"} small">
              ${isKnown ? "✓ Mastered (Unmark)" : "Mark Mastered"}
            </button>
          </div>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
            <h3 style="margin:0;">Glossary Search</h3>
            <span class="tiny-muted">${filteredGlossary.length} terms</span>
          </div>
          <input id="glossarySearchInput" class="input-field full-width" style="width:100%; margin-bottom:0.75rem;" type="search" placeholder="Search Sanskrit, Devanagari, or English concept..." value="${escapeHtml(state.glossarySearch)}" />
          <div style="max-height:245px; overflow-y:auto; display:flex; flex-direction:column; gap:0.55rem;">
            ${filteredGlossary.map(g => `
              <div style="padding:0.55rem 0.7rem; background:var(--bg-subtle); border-radius:8px;">
                <div style="display:flex; justify-content:space-between; gap:0.5rem;">
                  <strong class="dev-explicit">${escapeHtml(g.term)} <span class="dev-script">(${escapeHtml(g.devanagari || "")})</span></strong>
                  <span class="tiny-muted">${escapeHtml(g.book)}</span>
                </div>
                <div style="font-size:0.82rem; color:var(--primary);">${escapeHtml(g.short)}</div>
                <div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(g.detail)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h3>Mastery Quiz (${rightCount} / ${DATA.quizzes.length} Correct)</h3>
          <p class="tiny-muted">Filter by topic to test philosophy, modern context, or critical blind spots.</p>
        </div>
        <button id="resetQuizBtn" class="secondary-btn small">Reset Quiz Answers</button>
      </div>

      <div class="chapter-strip">
        ${quizCats.map(qc => `
          <button class="chapter-pill ${state.quizFilter === qc ? "active" : ""}" data-quiz-filter="${escapeHtml(qc)}">${escapeHtml(qc)}</button>
        `).join("")}
      </div>

      <div style="display:flex; flex-direction:column; gap:0.9rem;">
        ${filteredQuizzes.map((q, idx) => {
          const picked = state.quizAnswers[q.id];
          return `
            <div class="card">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.4rem;">
                <span class="badge indigo">${escapeHtml(q.category)}</span>
                <span class="tiny-muted">${escapeHtml(q.book)} • Q${idx + 1}</span>
              </div>
              <h4 style="margin-bottom:0.5rem;">${escapeHtml(q.question)}</h4>
              <div class="quiz-options">
                ${q.options.map((opt, oi) => {
                  let cls = "quiz-option";
                  if (picked !== undefined) {
                    if (oi === q.correct) cls += " correct";
                    else if (oi === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-quiz-id="${q.id}" data-quiz-opt="${oi}">${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${picked !== undefined ? `
                <div style="padding:0.65rem 0.85rem; background:var(--bg-subtle); border-radius:8px; font-size:0.86rem;">
                  <strong>${picked === q.correct ? "✓ Correct:" : "✗ Explanation:"}</strong> ${escapeHtml(q.explanation)}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ==================== MODAL & GLOBAL EVENTS ====================
  function renderPersonalizeModal() {
    const lensBox = document.getElementById("lensChoices");
    if (lensBox) {
      lensBox.innerHTML = DATA.meta.lenses.map(l => `
        <button class="choice-chip ${state.lens === l.id ? "selected" : ""}" data-modal-lens="${l.id}">
          <strong>${escapeHtml(l.label)}</strong>
          <span>${escapeHtml(l.badge)}</span>
        </button>
      `).join("");
    }
    document.querySelectorAll("#paceChoices .choice-chip").forEach(btn => {
      btn.classList.toggle("selected", btn.dataset.pace === state.pace);
    });
  }

  function openPersonalizeModal() {
    renderPersonalizeModal();
    document.getElementById("personalizeModal").classList.remove("hidden");
  }

  function closePersonalizeModal() {
    document.getElementById("personalizeModal").classList.add("hidden");
  }

  function exportStudyBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: "Panchadashi Interactive Study Studio",
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "panchadashi-study-notes.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ==================== MAIN RENDER & BINDING ====================
  function render() {
    applyTheme();
    updateSidebarProgress();
    const container = document.getElementById("viewContainer");
    if (!container) return;

    if (state.activeView === "dashboard") container.innerHTML = renderDashboard();
    else if (state.activeView === "chapters") container.innerHTML = renderChapters();
    else if (state.activeView === "labs") container.innerHTML = renderLabs();
    else if (state.activeView === "modern") container.innerHTML = renderModern();
    else if (state.activeView === "critiques") container.innerHTML = renderCritiques();
    else if (state.activeView === "practice") container.innerHTML = renderPractice();

    annotateDevanagariInDom(container);
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    document.querySelectorAll("[data-go-view]").forEach(el => {
      el.addEventListener("click", () => navigateTo(el.dataset.goView));
    });

    document.querySelectorAll("[data-go-chapter]").forEach(el => {
      el.addEventListener("click", () => navigateTo("chapters", el.dataset.goChapter));
    });

    document.querySelectorAll("[data-select-chapter]").forEach(el => {
      el.addEventListener("click", () => {
        state.activeChapterId = el.dataset.selectChapter;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-set-lang]").forEach(el => {
      el.addEventListener("click", () => {
        const lang = el.dataset.setLang;
        if (["en", "hi", "mr"].includes(lang)) {
          state.chapterLang = lang;
          saveState();
          render();
        }
      });
    });

    document.querySelectorAll("[data-open-ch1-lang]").forEach(el => {
      el.addEventListener("click", () => {
        const lang = el.dataset.openCh1Lang;
        if (["en", "hi", "mr"].includes(lang)) {
          state.chapterLang = lang;
        }
        navigateTo("chapters", "ch1");
      });
    });

    const dashPers = document.getElementById("dashPersonalizeBtn");
    if (dashPers) dashPers.addEventListener("click", openPersonalizeModal);

    const toggleComplete = document.getElementById("toggleCompleteBtn");
    if (toggleComplete) {
      toggleComplete.addEventListener("click", () => {
        const id = state.activeChapterId;
        if (state.completedChapters.includes(id)) {
          state.completedChapters = state.completedChapters.filter(x => x !== id);
        } else {
          state.completedChapters.push(id);
        }
        saveState();
        render();
      });
    }

    const switchDeep = document.getElementById("switchDeepModeBtn");
    if (switchDeep) {
      switchDeep.addEventListener("click", () => {
        state.pace = "deep";
        saveState();
        render();
      });
    }

    document.querySelectorAll("[data-acc-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.accToggle);
        if (!target) return;
        const willOpen = target.classList.contains("hidden");
        target.classList.toggle("hidden", !willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
        btn.lastElementChild.textContent = willOpen ? "−" : "+";
      });
    });

    document.querySelectorAll("[data-term-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.glossarySearch = btn.dataset.termJump.split(" ")[0].replace(/[()]/g, "");
        navigateTo("practice");
      });
    });

    document.querySelectorAll("[data-ch-mod-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const baseCh = DATA.chapters.find(c => c.id === state.activeChapterId);
        if (!baseCh) return;
        const effectiveLang = getEffectiveChapterLang(baseCh.id);
        const ch = getLocalizedChapter(baseCh, effectiveLang);
        document.querySelectorAll("[data-ch-mod-tab]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const box = document.getElementById("chModContent");
        if (box) {
          box.innerHTML = `<p style="margin:0;">${escapeHtml(ch.modernContext[btn.dataset.chModTab])}</p>`;
          if (effectiveLang === "en") annotateDevanagariInDom(box);
        }
      });
    });

    document.querySelectorAll("[data-micro-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.microChecks[state.activeChapterId] = Number(btn.dataset.microOpt);
        saveState();
        render();
      });
    });

    const noteArea = document.getElementById("chapterNoteArea");
    if (noteArea) {
      noteArea.addEventListener("input", () => {
        state.notes[state.activeChapterId] = noteArea.value;
        saveState();
        const st = document.getElementById("noteSaveStatus");
        if (st) st.textContent = "Saved ✓";
      });
    }

    const goLabs = document.getElementById("goLabsFromChBtn");
    if (goLabs) goLabs.addEventListener("click", () => navigateTo("labs"));

    // Labs
    document.querySelectorAll("[data-select-lab]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeLab = btn.dataset.selectLab;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-anvaya-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.anvayaMode = btn.dataset.anvayaMode;
        render();
      });
    });

    document.querySelectorAll("[data-toggle-state]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleState;
        if (labState.selectedStates.includes(id)) {
          labState.selectedStates = labState.selectedStates.filter(x => x !== id);
        } else {
          labState.selectedStates.push(id);
        }
        render();
      });
    });

    document.querySelectorAll("[data-select-kosha]").forEach(el => {
      el.addEventListener("click", () => {
        labState.selectedKosha = el.dataset.selectKosha;
        render();
      });
    });

    document.querySelectorAll("[data-toggle-peel]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.togglePeel;
        if (labState.peeledKoshas.includes(id)) {
          labState.peeledKoshas = labState.peeledKoshas.filter(x => x !== id);
        } else {
          labState.peeledKoshas.push(id);
        }
        render();
      });
    });

    const peelNext = document.getElementById("peelNextBtn");
    if (peelNext) {
      peelNext.addEventListener("click", () => {
        const order = ["annamaya", "pranamaya", "manomaya", "vijnanamaya", "anandamaya"];
        const next = order.find(id => !labState.peeledKoshas.includes(id));
        if (next) {
          labState.peeledKoshas.push(next);
          labState.selectedKosha = next;
          render();
        }
      });
    }

    const resetPeel = document.getElementById("resetPeelBtn");
    if (resetPeel) {
      resetPeel.addEventListener("click", () => {
        labState.peeledKoshas = [];
        render();
      });
    }

    document.querySelectorAll("[data-pick-thought]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.selectedThoughtIdx = Number(btn.dataset.pickThought);
        render();
      });
    });

    document.querySelectorAll("[data-cosmo-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.cosmoTab = btn.dataset.cosmoTab;
        render();
      });
    });

    document.querySelectorAll("[data-panchee-el]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.pancheeElement = btn.dataset.pancheeEl;
        render();
      });
    });

    document.querySelectorAll("[data-canvas-stage]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.canvasStage = Number(btn.dataset.canvasStage);
        render();
      });
    });

    document.querySelectorAll("[data-mv-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.mahavakyaIdx = Number(btn.dataset.mvIdx);
        render();
      });
    });

    document.querySelectorAll("[data-mv-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.mahavakyaStep = Number(btn.dataset.mvStep);
        render();
      });
    });

    document.querySelectorAll("[data-dosha-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.doshaIdx = Number(btn.dataset.doshaIdx);
        render();
      });
    });

    document.querySelectorAll("[data-debate-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        labState.debateIdx = Number(btn.dataset.debateIdx);
        render();
      });
    });

    // Modern filter
    document.querySelectorAll("[data-mod-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.modernFilter = btn.dataset.modFilter;
        saveState();
        render();
      });
    });

    // Critiques filter
    const critSearch = document.getElementById("critiqueSearchInput");
    if (critSearch) {
      critSearch.addEventListener("input", () => {
        const pos = critSearch.selectionStart;
        state.critiqueSearch = critSearch.value;
        saveState();
        render();
        const fresh = document.getElementById("critiqueSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    const critCat = document.getElementById("critiqueCatSelect");
    if (critCat) {
      critCat.addEventListener("change", () => {
        state.critiqueCategory = critCat.value;
        saveState();
        render();
      });
    }

    // Practice: Flashcards, Glossary & Quizzes
    const cardBox = document.getElementById("flashcardBox");
    if (cardBox) {
      const flip = () => {
        state.cardFlipped = !state.cardFlipped;
        saveState();
        render();
      };
      cardBox.addEventListener("click", flip);
      cardBox.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      });
    }

    const prevCard = document.getElementById("prevCardBtn");
    if (prevCard) {
      prevCard.addEventListener("click", () => {
        const len = DATA.glossary.length;
        state.cardIndex = (state.cardIndex - 1 + len) % len;
        state.cardFlipped = false;
        saveState();
        render();
      });
    }

    const nextCard = document.getElementById("nextCardBtn");
    if (nextCard) {
      nextCard.addEventListener("click", () => {
        state.cardIndex = (state.cardIndex + 1) % DATA.glossary.length;
        state.cardFlipped = false;
        saveState();
        render();
      });
    }

    const toggleKnown = document.getElementById("toggleKnownCardBtn");
    if (toggleKnown) {
      toggleKnown.addEventListener("click", () => {
        const term = DATA.glossary[state.cardIndex % DATA.glossary.length].term;
        if (state.knownCards.includes(term)) {
          state.knownCards = state.knownCards.filter(t => t !== term);
        } else {
          state.knownCards.push(term);
        }
        saveState();
        render();
      });
    }

    const glSearch = document.getElementById("glossarySearchInput");
    if (glSearch) {
      glSearch.addEventListener("input", () => {
        const pos = glSearch.selectionStart;
        state.glossarySearch = glSearch.value;
        saveState();
        render();
        const fresh = document.getElementById("glossarySearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    document.querySelectorAll("[data-quiz-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.quizFilter = btn.dataset.quizFilter;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-quiz-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.quizAnswers[btn.dataset.quizId] = Number(btn.dataset.quizOpt);
        saveState();
        render();
      });
    });

    const resetQuiz = document.getElementById("resetQuizBtn");
    if (resetQuiz) {
      resetQuiz.addEventListener("click", () => {
        state.quizAnswers = {};
        saveState();
        render();
      });
    }
  }

  function initGlobalEvents() {
    document.querySelectorAll("#mainNav .nav-item").forEach(btn => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.view));
    });

    const toggleTheme = () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
    };
    document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);
    document.getElementById("themeToggleMobile")?.addEventListener("click", toggleTheme);

    const menuBtn = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    menuBtn?.addEventListener("click", () => {
      const open = sidebar.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    document.getElementById("openPersonalizeBtn")?.addEventListener("click", openPersonalizeModal);
    document.getElementById("closePersonalizeBtn")?.addEventListener("click", closePersonalizeModal);
    document.getElementById("savePersonalizeBtn")?.addEventListener("click", () => {
      closePersonalizeModal();
      render();
    });

    document.getElementById("personalizeModal")?.addEventListener("click", e => {
      const lensBtn = e.target.closest("[data-modal-lens]");
      if (lensBtn) {
        state.lens = lensBtn.dataset.modalLens;
        saveState();
        renderPersonalizeModal();
      }
      const paceBtn = e.target.closest("[data-pace]");
      if (paceBtn) {
        state.pace = paceBtn.dataset.pace;
        saveState();
        renderPersonalizeModal();
      }
    });

    document.getElementById("exportNotesBtn")?.addEventListener("click", exportStudyBackup);

    const importBtn = document.getElementById("importBtn");
    const importInput = document.getElementById("importFileInput");
    importBtn?.addEventListener("click", () => importInput.click());
    importInput?.addEventListener("change", () => {
      const file = importInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.state) {
            state = { ...DEFAULT_STATE, ...parsed.state };
            saveState();
            renderPersonalizeModal();
            render();
            closePersonalizeModal();
          }
        } catch {
          alert("Could not parse backup JSON file.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
      if (confirm("Reset all completed modules, quiz answers, and personal notes?")) {
        state = { ...DEFAULT_STATE };
        saveState();
        renderPersonalizeModal();
        render();
        closePersonalizeModal();
      }
    });
  }

  function syncFromHash() {
    const validViews = ["dashboard", "chapters", "labs", "modern", "critiques", "practice"];
    const rawHash = window.location.hash.replace("#", "").trim();
    const [viewPart, queryPart] = rawHash.split("?");
    if (validViews.includes(viewPart)) {
      state.activeView = viewPart;
    }
    const params = new URLSearchParams(queryPart || window.location.search);
    const langParam = params.get("lang");
    if (["en", "hi", "mr"].includes(langParam)) {
      state.chapterLang = langParam;
    }
    const chParam = params.get("ch");
    if (chParam && (DATA.chapters || []).some(c => c.id === chParam)) {
      state.activeChapterId = chParam;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncFromHash();
    initGlobalEvents();
    window.addEventListener("hashchange", () => {
      syncFromHash();
      render();
    });
    render();
  });
})();
