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
    debateIdx: 0,
    chModTab: {},
    chVerseOpen: {}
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

  function getLang() {
    return ["en", "hi", "mr"].includes(state.chapterLang) ? state.chapterLang : "en";
  }

  function getUi() {
    const lang = getLang();
    return (DATA.uiStrings && DATA.uiStrings[lang]) || (DATA.uiStrings && DATA.uiStrings.en) || {};
  }

  function getLocalizedMeta() {
    const lang = getLang();
    const base = DATA.meta;
    if (lang === "en") return base;
    const tr = (DATA.metaTranslations || {})[lang];
    if (!tr) return base;
    return {
      ...base,
      authorsNote: { ...base.authorsNote, chronologyNote: tr.chronologyNote || base.authorsNote.chronologyNote },
      panchadashiArchitecture: base.panchadashiArchitecture.map((p, i) => ({
        ...p,
        ...(tr.panchadashiArchitecture[i] || {})
      })),
      lenses: base.lenses.map(l => ({
        ...l,
        ...(tr.lenses[l.id] || {})
      })),
      pdfInventory: base.pdfInventory.map(f => ({
        ...f,
        ...(tr.pdfInventory[f.filename] || {}),
        isDuplicateOrIncomplete: f.status.includes("Duplicate") || f.status.includes("Incomplete")
      }))
    };
  }

  function getLocalizedCritiques() {
    const lang = getLang();
    const base = DATA.critiques;
    if (lang === "en") return base;
    const tr = (DATA.critiquesTranslations || {})[lang];
    if (!tr) return base;
    return {
      intro: tr.intro || base.intro,
      categories: base.categories.map(cat => {
        const cTr = tr.categories[cat.id];
        if (!cTr) return cat;
        return {
          ...cat,
          title: cTr.title || cat.title,
          severity: cTr.severity || cat.severity,
          summary: cTr.summary || cat.summary,
          items: cat.items.map((it, idx) => ({
            ...it,
            ...(cTr.items[idx] || {})
          }))
        };
      })
    };
  }

  function getLocalizedGlossary() {
    const lang = getLang();
    const base = DATA.glossary || [];
    if (lang === "en") return base;
    const tr = (DATA.glossaryTranslations || {})[lang] || {};
    return base.map(g => ({
      ...g,
      ...(tr[g.term] || {})
    }));
  }

  function getLocalizedQuizzes() {
    const lang = getLang();
    const base = DATA.quizzes || [];
    if (lang === "en") return base;
    const tr = (DATA.quizTranslations || {})[lang] || {};
    return base.map(q => ({
      ...q,
      canonicalCategory: q.category,
      ...(tr[q.id] || {})
    }));
  }

  function getLensObj() {
    const meta = getLocalizedMeta();
    return (meta.lenses || []).find(l => l.id === state.lens) || meta.lenses[0];
  }

  function updateShellStrings() {
    const lang = getLang();
    document.documentElement.lang = lang;
    const sh = getUi().shell;
    if (!sh) return;
    const setText = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
    setText("mobileBrandTitle", sh.mobileTitle);
    setText("sidebarBrandSub", sh.brandSub);
    setText("sidebarLangLabel", sh.langLabel);
    setText("sidebarLensLabel", sh.activeLensLabel);
    setText("openPersonalizeBtn", sh.customizeBtn);
    setText("sidebarProgressLabel", sh.progressLabel);
    setText("slidesDeckLabel", sh.slidesDeckLabel);
    setText("exportNotesBtn", sh.exportBtn);
    setText("sidebarFooterNote", sh.footerNote);
    setText("personalizeTitle", sh.modalTitle);
    setText("personalizeSub", sh.modalSub);
    setText("modalStep1Label", sh.modalStep1);
    setText("modalStep2Label", sh.modalStep2);
    setText("paceQuickTitle", sh.paceQuickTitle);
    setText("paceQuickDesc", sh.paceQuickDesc);
    setText("paceDeepTitle", sh.paceDeepTitle);
    setText("paceDeepDesc", sh.paceDeepDesc);
    setText("importBtn", sh.importBtn);
    setText("resetProgressBtn", sh.resetBtn);
    setText("savePersonalizeBtn", sh.applyBtn);

    document.querySelectorAll("#mainNav .nav-item").forEach(btn => {
      const labelEl = btn.querySelector(".nav-label");
      if (labelEl && sh.nav && sh.nav[btn.dataset.view]) {
        labelEl.textContent = sh.nav[btn.dataset.view];
      }
    });

    document.querySelectorAll("[data-set-lang]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.setLang === lang);
    });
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
    updateShellStrings();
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
    const lang = getLang();
    const dUi = getUi().dashboard;
    const meta = getLocalizedMeta();
    const lens = getLensObj();
    const recBase = getRecommendedNextChapter();
    const rec = getLocalizedChapter(recBase, lang);
    const totalQuizzes = DATA.quizzes.length;
    const answeredRight = DATA.quizzes.filter(q => state.quizAnswers[q.id] === q.correct).length;
    const totalCritiques = DATA.critiques.categories.reduce((acc, c) => acc + c.items.length, 0);

    return `
      <section class="hero-card">
        <div class="hero-eyebrow">${escapeHtml(dUi.eyebrowPrefix)} • ${escapeHtml(lens.label)} • ${escapeHtml(state.pace === "quick" ? dUi.quickMode : dUi.deepMode)}</div>
        <h2>${escapeHtml(dUi.heroTitle)}</h2>
        <p class="muted">${escapeHtml(dUi.heroDesc)}</p>
        <div class="hero-actions">
          <button class="primary-btn" data-go-chapter="${rec.id}">${escapeHtml(dUi.btnContinue)} ${escapeHtml(rec.number)} — ${escapeHtml(rec.title)}</button>
          <button class="secondary-btn" data-go-view="labs">${escapeHtml(dUi.btnLabs)}</button>
          <button class="secondary-btn" id="dashPersonalizeBtn">${escapeHtml(dUi.btnLens)}</button>
        </div>
        <div class="no-dev-annotate" style="margin-top:0.85rem; padding-top:0.75rem; border-top:1px solid var(--border); display:flex; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <span class="badge teal">${escapeHtml(dUi.langBannerBadge)}</span>
          <span class="tiny-muted" style="font-size:0.84rem;">${escapeHtml(dUi.langBannerText)}</span>
          <button class="lang-pill ${lang === "en" ? "active" : ""}" data-set-lang="en">English</button>
          <button class="lang-pill ${lang === "hi" ? "active" : ""}" data-set-lang="hi">हिन्दी (Hindi)</button>
          <button class="lang-pill ${lang === "mr" ? "active" : ""}" data-set-lang="mr">मराठी (Marathi)</button>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-box">
          <div class="stat-num">${state.completedChapters.length} / ${DATA.chapters.length}</div>
          <div class="stat-label">${escapeHtml(dUi.stats[0])}</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">5</div>
          <div class="stat-label">${escapeHtml(dUi.stats[1])}</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${answeredRight} / ${totalQuizzes}</div>
          <div class="stat-label">${escapeHtml(dUi.stats[2])}</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${totalCritiques}</div>
          <div class="stat-label">${escapeHtml(dUi.stats[3])}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <span class="badge indigo">${escapeHtml(dUi.tailoredBadge)}</span>
          <h3 style="margin-top:0.5rem;">${escapeHtml(dUi.activeFocusPrefix)} ${escapeHtml(lens.label)}</h3>
          <p class="muted">${escapeHtml(lens.description)}</p>
          <p><strong>${escapeHtml(dUi.recNextLabel)}</strong> ${escapeHtml(rec.number)}: ${escapeHtml(rec.title)} (${escapeHtml(state.pace === "quick" ? rec.readTimeQuick : rec.readTimeDeep)})</p>
          <button class="secondary-btn small" data-go-chapter="${rec.id}">${escapeHtml(dUi.openBtnPrefix)} ${escapeHtml(rec.number)} →</button>
        </div>

        <div class="card">
          <span class="badge teal">${escapeHtml(dUi.archBadge)}</span>
          <h3 style="margin-top:0.5rem;">${escapeHtml(dUi.archTitle)}</h3>
          <ul style="padding-left:1.15rem; margin:0.5rem 0;">
            ${meta.panchadashiArchitecture.map(p => `
              <li style="margin-bottom:0.4rem;">
                <strong>${escapeHtml(p.part)}</strong> (${p.verses} ${escapeHtml(dUi.vvSuffix)}): ${escapeHtml(p.focus)}
                <div class="tiny-muted">${escapeHtml(p.chapters)}</div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h3>${escapeHtml(dUi.modulesTitle)}</h3>
          <p class="tiny-muted">${escapeHtml(dUi.modulesSub)}</p>
        </div>
      </div>

      <div class="grid-3">
        ${DATA.chapters.map(baseCh => {
          const ch = getLocalizedChapter(baseCh, lang);
          const isDone = state.completedChapters.includes(ch.id);
          return `
            <div class="card" style="display:flex; flex-direction:column; gap:0.55rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge ${isDone ? "teal" : "primary"}">${escapeHtml(ch.number)}</span>
                <span class="tiny-muted">${isDone ? escapeHtml(dUi.completedBadge) : escapeHtml(state.pace === "quick" ? ch.readTimeQuick : ch.readTimeDeep)}</span>
              </div>
              <h4 style="margin:0;">${escapeHtml(ch.title)}</h4>
              <div class="tiny-muted">${escapeHtml(ch.verses)} • <code>${escapeHtml(ch.pdfFile)}</code></div>
              <p style="font-size:0.86rem; margin:0.2rem 0; color:var(--text-muted);">${escapeHtml((ch.tldr || "").slice(0, 145))}...</p>
              <div style="margin-top:auto; padding-top:0.4rem;">
                <button class="secondary-btn small full-width" data-go-chapter="${ch.id}">${isDone ? escapeHtml(dUi.reviewModuleBtn) : escapeHtml(dUi.startModuleBtn)}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="section-header">
        <div>
          <h3>${escapeHtml(dUi.sourcesTitle)}</h3>
          <p class="tiny-muted">${escapeHtml(dUi.sourcesSub)}</p>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${escapeHtml(dUi.thFile)}</th>
              <th>${escapeHtml(dUi.thScope)}</th>
              <th>${escapeHtml(dUi.thStatus)}</th>
              <th>${escapeHtml(dUi.thObs)}</th>
            </tr>
          </thead>
          <tbody>
            ${meta.pdfInventory.map(f => `
              <tr>
                <td>
                  <a href="${escapeHtml(f.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary); font-weight:600; text-decoration:none;">
                    <code>${escapeHtml(f.filename)}</code> ↗
                  </a>
                  <div class="tiny-muted">${escapeHtml(f.code)} • ${escapeHtml(f.pages)}</div>
                </td>
                <td><strong>${escapeHtml(f.book)}</strong><div class="tiny-muted">${escapeHtml(f.verses)}</div></td>
                <td><span class="badge ${(f.isDuplicateOrIncomplete || f.status.includes("Duplicate") || f.status.includes("Incomplete")) ? "rose" : "teal"}">${escapeHtml(f.status)}</span></td>
                <td>${escapeHtml(f.notes)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <div class="card" style="margin-top:1rem;">
        <strong>${escapeHtml(dUi.authNoteLabel)}</strong> ${escapeHtml(meta.authorsNote.chronologyNote)}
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
      sourceLabel: "Sanskrit Verses:",
      companionLabel: "Swami Vidyaranya's Verses",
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

  function renderCh1Diagram(svgKey, lang) {
    const L = {
      en: {
        cTitle: "INSIDE ONE HALL · FATHER WATCHING THE CHOIR",
        cLoud: "Choir Noise: 'NEED MORE!' · 'WORRY!'",
        cFather: "Father sees lips move",
        cSon: "Quiet Child",
        cMasked: "Noise hides song ≠ Song stopped",
        cNote: "Quiet peace is already inside you—reactive noise just drowns it out.",
        lSource: "One Pure Awareness (Chit चित्) · Like Electricity",
        lMaya: "Clean Bulb · Māyā (माया)",
        lIshwara: "Cosmic Order (Īśwara ईश्वर)",
        lAvidya: "Dusty Bulb · Avidyā (अविद्या)",
        lJiva: "Foggy Ego (Jīva जीव)",
        lRecipe: "Space, Air, Fire, Water, Earth · 50% + 4×12.5%",
        lLadder: "Training Ladder: Learn, then fold away!",
        mWhirl: "Whirlpools",
        mStrip: "1. PEEL THE 5 NESTED LAYERS AROUND ONE REED (MUNJA GRASS)",
        mLayers: ["1. Food", "2. Energy", "3. Moods", "4. Intellect", "5. Sleep"],
        mCore: "Inner Reed: Steady Witness",
        mDevTitle: "2. CROSS OUT CLASHING OUTER LABELS ('DEVADATTA' → 'TAT TWAM ASI')",
        mDev1: "1996 · Black Hair",
        mDev2: "2026 · Silver Hair",
        mTag1: "Youth & Hostel",
        mTag2: "Suit & Airport",
        mSame: "Same Friend Inside",
        mSameSub: "(= Shared Awareness!)",
        fHead: "Suppose nothing exists without a Helper Property V1 — what holds V1 up?",
        f1: "1. Self (Ātmā-āśraya)",
        f1s: "Passes to own foot",
        f2: "2. Mutual (Anyonya)",
        f2s: "2 players · No ground",
        f3: "3. Circle (Chakraka)",
        f3s: "Loops round forever",
        f4: "4. Endless Chain (Anavasthā)",
        f4s: "Never hits solid ground!",
        dSun: "Clarity (Sun)",
        dCloud: "Dharma Megham (Rain-Cloud)",
        dRain: "Natural fairness & kindness — no applause needed!",
        dGreen: "Dry fields nourished"
      },
      hi: {
        cTitle: "एक ही हॉल में · समूह-गान देखते पिता",
        cLoud: "तेज़ शोर: 'और चाहिए!' · 'चिंता!'",
        cFather: "पिता होंठ हिलते देखते हैं",
        cSon: "शांत बच्चा",
        cMasked: "शोर से दबा ≠ गाना बंद हुआ",
        cNote: "भीतरी शांति पहले से मौजूद है—मन का शोर बस उसे दबा देता है।",
        lSource: "एक शुद्ध चेतना (चित्) · बिजली के समान",
        lMaya: "साफ़ बल्ब · माया",
        lIshwara: "सृष्टि-नियम (ईश्वर)",
        lAvidya: "धूल भरा बल्ब · अविद्या",
        lJiva: "सीमित जीव (जीव)",
        lRecipe: "आकाश, वायु, अग्नि, जल, पृथ्वी · 50% + 4×12.5%",
        lLadder: "प्रशिक्षण सीढ़ी: समझकर हटा दें!",
        mWhirl: "भँवर",
        mStrip: "1. एक तिनके के चारों ओर लिपटी 5 परतें छीलें (मूंज घास)",
        mLayers: ["1. अन्न", "2. प्राण", "3. मन", "4. बुद्धि", "5. नींद"],
        mCore: "भीतरी तिनका: अचल साक्षी",
        mDevTitle: "2. विरोधी ऊपरी लेबल काटें ('देवदत्त' → 'तत्त्वमसि')",
        mDev1: "1996 · काले बाल",
        mDev2: "2026 · सफेद बाल",
        mTag1: "युवा व हॉस्टल",
        mTag2: "सूट व एयरपोर्ट",
        mSame: "दोनों में वही मित्र",
        mSameSub: "(= एक ही चेतना!)",
        fHead: "मान लें हर वस्तु को सहायक गुण V1 चाहिए — तो V1 को कौन टिकाएगा?",
        f1: "1. आत्माश्रय (खुद को)",
        f1s: "खुद अपने पैर को पास",
        f2: "2. अन्योन्याश्रय",
        f2s: "2 खिलाड़ी · कोई ज़मीन नहीं",
        f3: "3. चक्रक (गोल घेरा)",
        f3s: "बंद चक्कर कभी न टूटे",
        f4: "4. अनवस्था (अनंत कतार)",
        f4s: "कभी ठोस ज़मीन न मिले!",
        dSun: "स्पष्ट समझ",
        dCloud: "धर्ममेघ (वर्षा-बादल)",
        dRain: "सहज न्याय व करुणा — बिना किसी प्रशंसा की चाह के!",
        dGreen: "सूखे खेत हरियाले हुए"
      },
      mr: {
        cTitle: "एकाच सभागृहात · गायक-समूह पाहणारे वडील",
        cLoud: "मोठा गोंगाट: 'आणखी हवे!' · 'चिंता!'",
        cFather: "वडिलांना ओठ हलताना दिसतात",
        cSon: "शांत मुलगा",
        cMasked: "गोंगाटात दडले ≠ गाणे थांबले",
        cNote: "आतील शांतता आधीच आहे—मनाचा गोंगाट फक्त तिला झाकतो.",
        lSource: "एक शुद्ध जाणीव (चित्) · विजेप्रमाणे",
        lMaya: "स्वच्छ बल्ब · माया",
        lIshwara: "विश्वनियम (ईश्वर)",
        lAvidya: "धुळीचा बल्ब · अविद्या",
        lJiva: "मर्यादित जीव (जीव)",
        lRecipe: "आकाश, वायू, अग्नी, जल, पृथ्वी · 50% + 4×12.5%",
        lLadder: "शिकवण्याची शिडी: समजून बाजूला ठेवा!",
        mWhirl: "भोवरे",
        mStrip: "1. एका गाभ्याभोवतीचे 5 थर सोला (मुंजा गवत)",
        mLayers: ["1. अन्न", "2. प्राण", "3. मन", "4. बुद्धी", "5. झोप"],
        mCore: "आतील गाभा: अचल साक्षी",
        mDevTitle: "2. विरोधी बाह्य लेबले खोडून काढा ('देवदत्त' → 'तत्त्वमसि')",
        mDev1: "1996 · काळे केस",
        mDev2: "2026 · पांढरे केस",
        mTag1: "तरुण व हॉस्टेल",
        mTag2: "सूट व विमानतळ",
        mSame: "दोन्हींत तोच मित्र",
        mSameSub: "(= एकच जाणीव!)",
        fHead: "समजा प्रत्येक गोष्टीला गुण V1 हवा — तर V1 ला खाली कोण सावरणार?",
        f1: "1. आत्माश्रय (स्वतःलाच)",
        f1s: "स्वतःच्याच पायाला पास",
        f2: "2. अन्योन्याश्रय",
        f2s: "2 खेळाडू · आधार नाही",
        f3: "3. चक्रक (गोलाकार)",
        f3s: "बंद वर्तुळ कायमचे",
        f4: "4. अनवस्था (अंतहीन रांग)",
        f4s: "कधीच स्थिर जमीन नाही!",
        dSun: "स्पष्ट जाणीव",
        dCloud: "धर्ममेघ (पावसाळी ढग)",
        dRain: "सहज प्रामाणिकपणा व दया — कोणत्याही कौतुकाविना!",
        dGreen: "सुकलेली शेते बहरली"
      }
    }[lang] || {};

    const t = L.cLoud ? L : {
      cTitle: "CHORUS", cLoud: "LOUD NOISE", cFather: "Father watches", cSon: "Child", cMasked: "Masked", cNote: "",
      lSource: "Awareness", lMaya: "Maya", lIshwara: "Ishwara", lAvidya: "Avidya", lJiva: "Jiva", lRecipe: "5 Elements", lLadder: "Ladder",
      mWhirl: "Cravings", mStrip: "Peel 5 layers", mLayers: ["1","2","3","4","5"], mCore: "Witness", mDevTitle: "Devadatta", mDev1: "1996", mDev2: "2026", mTag1: "Youth", mTag2: "Suit", mSame: "Same Friend", mSameSub: "One Awareness",
      fHead: "What supports V1?", f1: "1. Self", f1s: "", f2: "2. Mutual", f2s: "", f3: "3. Circle", f3s: "", f4: "4. Chain", f4s: "",
      dSun: "Clarity", dCloud: "Dharma Megham", dRain: "Natural kindness", dGreen: "Nourished"
    };

    const markerDef = `
      <defs>
        <marker id="arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--primary)"/>
        </marker>
        <marker id="arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--teal)"/>
        </marker>
      </defs>
    `;

    if (svgKey === "chorus") {
      return `
        <svg viewBox="0 0 640 232" width="100%" role="img" aria-label="${escapeHtml(t.cSon)}">
          ${markerDef}
          <rect x="8" y="8" width="624" height="166" rx="12" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <text x="20" y="27" fill="var(--muted)" font-size="10.5" font-weight="700" letter-spacing="0.04em">${escapeHtml(t.cTitle)}</text>

          <!-- Father watching from left with dotted sightline -->
          <circle cx="52" cy="90" r="14" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="2"/>
          <path d="M 32 132 C 32 112, 72 112, 72 132" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="2"/>
          <text x="58" y="152" text-anchor="middle" fill="var(--indigo)" font-size="10.5" font-weight="700">${escapeHtml(t.cFather)}</text>

          <!-- Loud Chorus Stage Box containing BOTH noisy singers AND the quiet child inside -->
          <rect x="148" y="34" width="468" height="126" rx="10" fill="rgba(220,38,38,0.06)" stroke="var(--primary)" stroke-width="1.5"/>
          <text x="382" y="53" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${escapeHtml(t.cLoud)}</text>

          <!-- Shouting Choir Figures & Sound Waves -->
          ${[192, 250, 495, 558].map(cx => `
            <circle cx="${cx}" cy="84" r="12" fill="rgba(220,38,38,0.14)" stroke="var(--primary)" stroke-width="1.5"/>
            <ellipse cx="${cx}" cy="88" rx="4.5" ry="3.5" fill="var(--primary)"/>
            <path d="M ${cx - 18} 68 Q ${cx} 54 ${cx + 18} 68" fill="none" stroke="var(--primary)" stroke-width="1.6" opacity="0.7"/>
          `).join("")}
          <path d="M 164 118 Q 210 92 260 118 T 355 118 T 450 118 T 598 118" fill="none" stroke="var(--primary)" stroke-width="2" opacity="0.45"/>

          <!-- Quiet Child standing INSIDE the crowd -->
          <rect x="315" y="64" width="134" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" stroke-width="2"/>
          <circle cx="382" cy="92" r="15" fill="rgba(13,148,136,0.18)" stroke="var(--teal)" stroke-width="2"/>
          <ellipse cx="382" cy="98" rx="5" ry="3" fill="var(--teal)"/>
          <text x="412" y="88" fill="var(--teal)" font-size="18" font-weight="700">♪</text>
          <text x="382" y="124" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">${escapeHtml(t.cSon)}</text>
          <text x="382" y="140" text-anchor="middle" fill="var(--muted)" font-size="9.5">${escapeHtml(t.cMasked)}</text>

          <!-- Father's eye-line cutting past noise to son's lips -->
          <line x1="70" y1="90" x2="358" y2="96" stroke="var(--teal)" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arr-t)"/>

          <rect x="8" y="182" width="624" height="42" rx="8" fill="rgba(13,148,136,0.09)" stroke="var(--teal)"/>
          <text x="320" y="208" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${escapeHtml(t.cNote)}</text>
        </svg>
      `;
    }

    if (svgKey === "ladder") {
      return `
        <svg viewBox="0 0 640 245" width="100%" role="img" aria-label="${escapeHtml(t.lSource)}">
          ${markerDef}
          <!-- Top Power Source -->
          <rect x="110" y="8" width="420" height="36" rx="10" fill="rgba(217,119,6,0.16)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="320" y="31" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${escapeHtml(t.lSource)}</text>
          <path d="M 225 44 L 155 76" fill="none" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-t)"/>
          <path d="M 415 44 L 485 76" fill="none" stroke="var(--indigo)" stroke-width="2"/>

          <!-- Left Clean Lightbulb (Maya -> Ishwara) -->
          <rect x="18" y="78" width="275" height="84" rx="10" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.8"/>
          <circle cx="64" cy="112" r="20" fill="rgba(250,204,21,0.25)" stroke="var(--teal)" stroke-width="2"/>
          <path d="M 56 128 L 72 128 L 70 138 L 58 138 Z" fill="var(--muted)"/>
          <path d="M 56 112 Q 64 100 72 112" fill="none" stroke="var(--primary)" stroke-width="2"/>
          <line x1="36" y1="100" x2="42" y2="104" stroke="var(--primary)" stroke-width="1.8"/>
          <line x1="92" y1="100" x2="86" y2="104" stroke="var(--primary)" stroke-width="1.8"/>
          <line x1="64" y1="84" x2="64" y2="90" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="188" y="110" text-anchor="middle" fill="var(--teal)" font-size="12" font-weight="700">${escapeHtml(t.lMaya)}</text>
          <text x="188" y="132" text-anchor="middle" fill="var(--text)" font-size="11.5">${escapeHtml(t.lIshwara)}</text>

          <!-- Right Dusty Lightbulb (Avidya -> Jiva) -->
          <rect x="347" y="78" width="275" height="84" rx="10" fill="rgba(99,102,241,0.08)" stroke="var(--indigo)" stroke-width="1.8"/>
          <circle cx="393" cy="112" r="20" fill="rgba(100,116,139,0.24)" stroke="var(--indigo)" stroke-dasharray="4,3" stroke-width="2"/>
          <path d="M 385 128 L 401 128 L 399 138 L 387 138 Z" fill="var(--muted)"/>
          <circle cx="387" cy="106" r="3" fill="var(--muted)" opacity="0.6"/>
          <circle cx="399" cy="117" r="3.5" fill="var(--muted)" opacity="0.6"/>
          <text x="515" y="110" text-anchor="middle" fill="var(--indigo)" font-size="12" font-weight="700">${escapeHtml(t.lAvidya)}</text>
          <text x="515" y="132" text-anchor="middle" fill="var(--text)" font-size="11.5">${escapeHtml(t.lJiva)}</text>

          <!-- Bottom Row: 5 Elements Recipe + Visual Folding Ladder -->
          <rect x="18" y="178" width="320" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <text x="178" y="210" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${escapeHtml(t.lRecipe)}</text>

          <rect x="352" y="178" width="270" height="54" rx="8" fill="rgba(217,119,6,0.10)" stroke="var(--primary)"/>
          <!-- Mini Ladder Icon -->
          <line x1="370" y1="224" x2="386" y2="186" stroke="var(--primary)" stroke-width="2.4"/>
          <line x1="388" y1="224" x2="404" y2="186" stroke="var(--primary)" stroke-width="2.4"/>
          <line x1="374" y1="214" x2="392" y2="214" stroke="var(--primary)" stroke-width="2"/>
          <line x1="379" y1="202" x2="397" y2="202" stroke="var(--primary)" stroke-width="2"/>
          <line x1="384" y1="190" x2="402" y2="190" stroke="var(--primary)" stroke-width="2"/>
          <text x="512" y="209" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${escapeHtml(t.lLadder)}</text>
        </svg>
      `;
    }

    if (svgKey === "munja") {
      return `
        <svg viewBox="0 0 640 278" width="100%" role="img" aria-label="${escapeHtml(t.mCore)}">
          ${markerDef}
          <!-- Top Panel: Whirlpools + Nested Munja Grass Sheaths -->
          <text x="16" y="20" fill="var(--primary)" font-size="11" font-weight="700">${escapeHtml(t.mStrip)}</text>

          <!-- River Whirlpool Spiral on far left -->
          <path d="M 48 64 C 48 52, 66 52, 66 64 C 66 78, 36 78, 36 62 C 36 42, 76 42, 76 64" fill="none" stroke="var(--indigo)" stroke-width="2"/>
          <text x="56" y="96" text-anchor="middle" fill="var(--indigo)" font-size="10" font-weight="700">${escapeHtml(t.mWhirl)}</text>

          <!-- Concentric Peeled Grass Blades wrapped around center stalk -->
          ${t.mLayers.map((lbl, idx) => {
            const x = 98 + idx * 72;
            return `
              <path d="M ${x + 12} 84 Q ${x + 34} 58 ${x + 60} 84 L ${x + 66} 44 Q ${x + 34} 28 ${x + 6} 44 Z" fill="rgba(16,185,129,0.10)" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="3,2"/>
              <text x="${x + 36}" y="62" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="600">${escapeHtml(lbl)}</text>
              <line x1="${x + 14}" y1="40" x2="${x + 56}" y2="82" stroke="var(--primary)" stroke-width="1.5" opacity="0.65"/>
            `;
          }).join("")}

          <rect x="466" y="34" width="160" height="58" rx="10" fill="rgba(13,148,136,0.15)" stroke="var(--teal)" stroke-width="2"/>
          <rect x="478" y="54" width="18" height="18" rx="4" fill="#ffffff" stroke="var(--teal)" stroke-width="1.5"/>
          <text x="560" y="60" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${escapeHtml(t.mCore)}</text>

          <line x1="16" y1="112" x2="624" y2="112" stroke="var(--border)"/>
          <text x="16" y="134" fill="var(--indigo)" font-size="11" font-weight="700">${escapeHtml(t.mDevTitle)}</text>

          <!-- Bottom Panel: Devadatta 1996 vs 2026 with clear strikethrough on surface tags -->
          <rect x="16" y="146" width="164" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <circle cx="98" cy="176" r="14" fill="var(--text)" opacity="0.88"/>
          <path d="M 76 208 C 76 192, 120 192, 120 208" fill="var(--text)" opacity="0.3"/>
          <text x="98" y="226" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${escapeHtml(t.mDev1)}</text>
          <text x="98" y="244" text-anchor="middle" fill="var(--muted)" font-size="10">${escapeHtml(t.mTag1)}</text>
          <line x1="36" y1="220" x2="160" y2="246" stroke="var(--primary)" stroke-width="2.2"/>

          <rect x="196" y="146" width="164" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
          <circle cx="278" cy="176" r="14" fill="var(--muted)" opacity="0.55"/>
          <path d="M 256 208 C 256 192, 300 192, 300 208" fill="var(--muted)" opacity="0.25"/>
          <text x="278" y="226" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${escapeHtml(t.mDev2)}</text>
          <text x="278" y="244" text-anchor="middle" fill="var(--muted)" font-size="10">${escapeHtml(t.mTag2)}</text>
          <line x1="216" y1="220" x2="340" y2="246" stroke="var(--primary)" stroke-width="2.2"/>

          <line x1="366" y1="204" x2="430" y2="204" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-t)"/>

          <rect x="440" y="146" width="184" height="114" rx="10" fill="rgba(13,148,136,0.14)" stroke="var(--teal)" stroke-width="2"/>
          <circle cx="532" cy="178" r="15" fill="var(--teal)"/>
          <text x="532" y="222" text-anchor="middle" fill="var(--teal)" font-size="12" font-weight="700">${escapeHtml(t.mSame)}</text>
          <text x="532" y="242" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${escapeHtml(t.mSameSub)}</text>
        </svg>
      `;
    }

    if (svgKey === "football") {
      const ball = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#ffffff" stroke="var(--text)" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="2" fill="var(--text)"/>`;
      return `
        <svg viewBox="0 0 640 195" width="100%" role="img" aria-label="${escapeHtml(t.f4)}">
          ${markerDef}
          <text x="320" y="18" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">${escapeHtml(t.fHead)}</text>

          <!-- 1. Self -->
          <rect x="8" y="28" width="148" height="156" rx="8" fill="rgba(16,185,129,0.06)" stroke="var(--border)"/>
          <line x1="16" y1="126" x2="148" y2="126" stroke="var(--teal)" stroke-width="1.5" opacity="0.5"/>
          <circle cx="62" cy="78" r="14" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
          <text x="62" y="82" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">V1</text>
          <path d="M 78 66 C 118 42, 118 114, 80 90" fill="none" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
          ${ball(106, 78)}
          <text x="82" y="150" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${escapeHtml(t.f1)}</text>
          <text x="82" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${escapeHtml(t.f1s)}</text>

          <!-- 2. Mutual -->
          <rect x="166" y="28" width="148" height="156" rx="8" fill="rgba(16,185,129,0.06)" stroke="var(--border)"/>
          <circle cx="204" cy="84" r="14" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
          <text x="204" y="88" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">V1</text>
          <circle cx="276" cy="84" r="14" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
          <text x="276" y="88" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">V2</text>
          <path d="M 220 74 L 258 74" fill="none" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
          <path d="M 260 94 L 222 94" fill="none" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
          ${ball(240, 64)}
          <text x="240" y="150" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${escapeHtml(t.f2)}</text>
          <text x="240" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${escapeHtml(t.f2s)}</text>

          <!-- 3. Circle -->
          <rect x="324" y="28" width="148" height="156" rx="8" fill="rgba(16,185,129,0.06)" stroke="var(--border)"/>
          <circle cx="398" cy="54" r="12" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
          <text x="398" y="58" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">V1</text>
          <circle cx="360" cy="108" r="12" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
          <text x="360" y="112" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">V2</text>
          <circle cx="436" cy="108" r="12" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
          <text x="436" y="112" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700">V3</text>
          <line x1="388" y1="65" x2="368" y2="94" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arr-p)"/>
          <line x1="374" y1="108" x2="420" y2="108" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arr-p)"/>
          <line x1="428" y1="95" x2="408" y2="66" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arr-p)"/>
          ${ball(398, 92)}
          <text x="398" y="150" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${escapeHtml(t.f3)}</text>
          <text x="398" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${escapeHtml(t.f3s)}</text>

          <!-- 4. Endless Chain off cliff -->
          <rect x="482" y="28" width="150" height="156" rx="8" fill="rgba(220,38,38,0.06)" stroke="var(--primary)"/>
          <circle cx="502" cy="84" r="10" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="502" y="88" text-anchor="middle" fill="var(--text)" font-size="9" font-weight="700">V1</text>
          <circle cx="536" cy="84" r="10" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="536" y="88" text-anchor="middle" fill="var(--text)" font-size="9" font-weight="700">V2</text>
          <circle cx="570" cy="84" r="10" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="570" y="88" text-anchor="middle" fill="var(--text)" font-size="9" font-weight="700">V3</text>
          <circle cx="608" cy="84" r="10" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="608" y="88" text-anchor="middle" fill="var(--text)" font-size="9" font-weight="700">∞</text>
          <line x1="513" y1="84" x2="524" y2="84" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)"/>
          <line x1="547" y1="84" x2="558" y2="84" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)"/>
          <line x1="581" y1="84" x2="596" y2="84" stroke="var(--primary)" stroke-width="1.6" stroke-dasharray="2,2" marker-end="url(#arr-p)"/>
          <line x1="490" y1="126" x2="568" y2="126" stroke="var(--teal)" stroke-width="2"/>
          <line x1="568" y1="126" x2="622" y2="126" stroke="var(--primary)" stroke-width="2" stroke-dasharray="4,3"/>
          ${ball(608, 108)}
          <text x="557" y="150" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${escapeHtml(t.f4)}</text>
          <text x="557" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${escapeHtml(t.f4s)}</text>
        </svg>
      `;
    }

    if (svgKey === "dharma") {
      return `
        <svg viewBox="0 0 640 165" width="100%" role="img" aria-label="${escapeHtml(t.dCloud)}">
          ${markerDef}
          <!-- Warm Sun -->
          <circle cx="78" cy="64" r="24" fill="rgba(250,204,21,0.32)" stroke="var(--primary)" stroke-width="2"/>
          <text x="78" y="106" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${escapeHtml(t.dSun)}</text>
          <path d="M 110 64 L 185 64" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-t)"/>

          <!-- Rain Cloud -->
          <path d="M 225 78 C 206 78, 200 54, 218 48 C 224 28, 256 24, 272 40 C 292 34, 314 54, 304 78 Z" fill="rgba(13,148,136,0.18)" stroke="var(--teal)" stroke-width="2"/>
          <text x="256" y="100" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${escapeHtml(t.dCloud)}</text>

          <!-- Falling Rain -->
          ${[228, 246, 264, 282].map(rx => `<line x1="${rx}" y1="108" x2="${rx - 6}" y2="128" stroke="var(--teal)" stroke-width="2" stroke-linecap="round"/>`).join("")}

          <!-- Sprouting Earth -->
          <line x1="196" y1="142" x2="316" y2="142" stroke="var(--teal)" stroke-width="2"/>
          <text x="256" y="158" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${escapeHtml(t.dGreen)}</text>

          <!-- Explanation Pill -->
          <rect x="342" y="34" width="286" height="92" rx="10" fill="var(--bg-subtle)" stroke="var(--teal)"/>
          <text x="485" y="84" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${escapeHtml(t.dRain)}</text>
        </svg>
      `;
    }
    return "";
  }

  function renderChapters() {
    const baseCh = DATA.chapters.find(c => c.id === state.activeChapterId) || DATA.chapters[0];
    const effectiveLang = getEffectiveChapterLang(baseCh.id);
    const ch = getLocalizedChapter(baseCh, effectiveLang);
    const ui = getChapterUi(effectiveLang);
    const pdfMeta = getPdfLinkObj(ch.pdfFile);
    const isDone = state.completedChapters.includes(ch.id);
    const lens = getLensObj();
    const localizedLensLabel = (ui.lensNames && ui.lensNames[lens.id]) || lens.label;
    const noteText = state.notes[ch.id] || "";

    let lensSnippet = ch.modernContext.science;
    if (state.lens === "psychology") lensSnippet = ch.modernContext.psychology;
    else if (state.lens === "ethics") lensSnippet = ch.modernContext.ethics;
    else if (state.lens === "beginner") lensSnippet = ch.coreTakeaways[0] + " " + ch.coreTakeaways[1];

    const microChoice = state.microChecks[ch.id];

    const isVisualFlow = Array.isArray(ch.modules) && ch.modules.length > 0;
    const defaultModTab = ["science", "psychology", "ethics"].includes(state.lens) ? state.lens : "science";
    const activeModTab = labState.chModTab[ch.id] || defaultModTab;
    const solvedModChecks = isVisualFlow
      ? ch.modules.filter(m => m.check && state.microChecks[`${ch.id}_${m.id}`] === m.check.correctIndex).length
      : 0;
    const totalModChecks = isVisualFlow ? ch.modules.filter(m => m.check).length : 0;

    return `
      <div class="chapter-strip" role="tablist" aria-label="Select Chapter">
        ${DATA.chapters.map(baseC => {
          const locC = getLocalizedChapter(baseC, getLang());
          return `
            <button class="chapter-pill ${baseC.id === ch.id ? "active" : ""} ${state.completedChapters.includes(baseC.id) ? "done" : ""}" data-select-chapter="${baseC.id}">
              ${escapeHtml(locC.number)}: ${escapeHtml(locC.title)}
            </button>
          `;
        }).join("")}
      </div>

      <div class="lang-switcher-bar no-dev-annotate" role="group" aria-label="Chapter Language Selector">
        <div class="lang-switcher-info">
          <strong>${effectiveLang === "hi" ? "अध्ययन भाषा:" : effectiveLang === "mr" ? "अभ्यास भाषा:" : "Study Language:"}</strong>
        </div>
        <div class="lang-pill-group">
          <button class="lang-pill ${effectiveLang === "en" ? "active" : ""}" data-set-lang="en">English</button>
          <button class="lang-pill ${effectiveLang === "hi" ? "active" : ""}" data-set-lang="hi">हिन्दी (Hindi)</button>
          <button class="lang-pill ${effectiveLang === "mr" ? "active" : ""}" data-set-lang="mr">मराठी (Marathi)</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem;">
          <div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.45rem;">
              <span class="badge primary">${escapeHtml(ch.number)}</span>
              <span class="badge">${escapeHtml(ch.verses)}</span>
              ${pdfMeta ? `<a class="badge" style="text-decoration:none; color:var(--primary);" href="${escapeHtml(pdfMeta.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.sourceLabel)} ${escapeHtml(ch.pdfFile)} ↗</a>` : `<span class="badge">${escapeHtml(ui.sourceLabel)} ${escapeHtml(ch.pdfFile)}</span>`}
              <span class="badge teal">${state.pace === "quick" ? escapeHtml(ch.readTimeQuick + " " + ui.quickReadSuffix) : escapeHtml(ch.readTimeDeep + " " + ui.deepReadSuffix)}</span>
            </div>
            <h2 style="margin-bottom:0.2rem;">${escapeHtml(ch.title)} — <span class="muted" style="font-weight:400;">${escapeHtml(ch.subtitle)}</span></h2>
          </div>
          <button id="toggleCompleteBtn" class="${isDone ? "secondary-btn" : "primary-btn"}">
            ${escapeHtml(isDone ? ui.markedComplete : ui.markComplete)}
          </button>
        </div>

        ${isVisualFlow && ch.lensCues ? `
          <div class="lens-cue-strip">
            <span class="badge indigo">${escapeHtml(localizedLensLabel)}</span>
            <span>${escapeHtml(ch.lensCues[state.lens] || ch.lensCues.science)}</span>
          </div>
        ` : ""}

        <div class="tldr-box" style="margin-top:1rem;">
          <div class="tldr-header">
            <strong>${escapeHtml(ui.execSummaryTitle)}</strong>
            <span class="badge primary">${escapeHtml(ui.execSummaryBadge)}</span>
          </div>
          ${ch.quickSummary ? `
            <p class="tldr-question"><strong>${escapeHtml(ui.coreQuestionLabel)}</strong> <em>${escapeHtml(ch.quickSummary.question)}</em></p>
            ${ch.quickSummary.stateTable ? `
              <div class="table-wrap" style="margin-bottom:0.85rem;">
                <table class="data-table compact-table">
                  <thead>
                    <tr>${ch.quickSummary.stateTable.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                  </thead>
                  <tbody>
                    ${ch.quickSummary.stateTable.rows.map((r, rIdx) => `
                      <tr class="${rIdx === 2 ? "highlight-row" : ""}">
                        ${r.map((cell, cIdx) => `<td>${cIdx === 0 || (rIdx === 2 && cIdx >= 3) ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell)}</td>`).join("")}
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}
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

        ${!isVisualFlow ? `
          <div class="lens-banner">
            <strong>${escapeHtml(ui.throughLensPrefix)} "${escapeHtml(localizedLensLabel)}" ${escapeHtml(ui.throughLensSuffix)}</strong>
            <p style="margin:0.35rem 0 0;">${escapeHtml(lensSnippet)}</p>
          </div>

          <h4>${escapeHtml(ui.corePrinciplesTitle)}</h4>
          <ul style="padding-left:1.2rem; margin:0.4rem 0 0;">
            ${ch.coreTakeaways.map(t => `<li style="margin-bottom:0.35rem;">${escapeHtml(t)}</li>`).join("")}
          </ul>
        ` : ""}
      </div>

      ${isVisualFlow ? `
        <div class="section-header" data-lang="${escapeHtml(effectiveLang)}">
          <div>
            <h3>${escapeHtml(ui.modulesTitle || "Core Ideas With Pictures & Quick Checks")}</h3>
            ${ui.modulesHint ? `<span class="tiny-muted">${escapeHtml(ui.modulesHint)}</span>` : ""}
          </div>
          <span class="badge ${solvedModChecks === totalModChecks ? "teal" : "indigo"}">${escapeHtml(ui.checkpointsLabel || "Checks Solved:")} ${solvedModChecks} / ${totalModChecks}</span>
        </div>

        ${ch.modules.map((mod, mIdx) => {
          const chkKey = `${ch.id}_${mod.id}`;
          const picked = state.microChecks[chkKey];
          const showDeep = state.pace === "deep" || Boolean(labState.chVerseOpen[mod.id]);
          return `
            <div class="card module-card" style="margin-bottom:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
              <div class="module-head">
                <h3 style="margin:0; font-size:1.12rem;">${escapeHtml(mod.heading)}</h3>
              </div>

              <div class="skeptic-q-box">
                <strong>${escapeHtml(ui.skepticLabel || "Key Question:")}</strong> <em>${escapeHtml(mod.skepticQuestion)}</em>
              </div>

              <div class="module-logic-deep">
                <ul style="margin:0.45rem 0 0.75rem; padding-left:1.2rem;">
                  ${(mod.logicPoints || []).map(lp => `<li style="margin-bottom:0.35rem; font-size:0.93rem;">${escapeHtml(lp)}</li>`).join("")}
                </ul>
              </div>

              <div class="module-visual-panel">
                ${mod.svgKey ? `
                  <div class="svg-diagram-wrap">
                    ${renderCh1Diagram(mod.svgKey, effectiveLang)}
                  </div>
                ` : ""}
                ${(mod.analogies || []).map(a => `
                  ${a.svgKey ? `
                    <div class="svg-diagram-wrap">
                      ${renderCh1Diagram(a.svgKey, effectiveLang)}
                    </div>
                  ` : ""}
                  <div class="analogy-deep-box">
                    <h4 style="margin:0 0 0.35rem; color:var(--primary); font-size:0.96rem;">${escapeHtml(a.title)}</h4>
                    <p style="margin:0 0 0.5rem; font-size:0.93rem;">${escapeHtml(a.story)}</p>
                    <div class="mapping-box">
                      <div class="tiny-muted" style="font-weight:700; text-transform:uppercase; letter-spacing:0.03em; margin-bottom:0.25rem;">${escapeHtml(ui.mappingLabel || "How It Maps:")}</div>
                      <ul style="margin:0; padding-left:1.15rem; font-size:0.9rem;">
                        ${(a.mapping || []).map(mp => `<li style="margin-bottom:0.22rem;">${escapeHtml(mp)}</li>`).join("")}
                      </ul>
                    </div>
                    <p style="margin:0.45rem 0 0; font-size:0.9rem;"><strong>${escapeHtml(ui.takeawayLabel || "What This Shows:")}</strong> ${escapeHtml(a.takeaway)}</p>
                  </div>
                `).join("")}
              </div>

              ${showDeep ? `
                <div>
                  <div style="margin:0.5rem 0;">
                    ${(mod.keyTerms || []).map(k => `<button class="term-chip" data-term-jump="${escapeHtml(k.search || k)}">${escapeHtml(k.label || k)}</button>`).join("")}
                  </div>
                  ${mod.verseHighlight ? `
                    <div class="verse-card">
                      <div class="badge primary">${escapeHtml(mod.verseHighlight.ref)}</div>
                      <div class="sanskrit-dev">${escapeHtml(mod.verseHighlight.sanskrit)}</div>
                      <div class="translit">${escapeHtml(mod.verseHighlight.translit)}</div>
                      <div><strong>${escapeHtml(ui.meaningLabel)}</strong> ${escapeHtml(mod.verseHighlight.meaning)}</div>
                    </div>
                  ` : ""}
                </div>
              ` : ""}

              ${state.pace === "quick" ? `
                <div style="margin-top:0.65rem;">
                  <button class="secondary-btn small" data-mod-verse-toggle="${mod.id}">
                    ${escapeHtml(showDeep ? (ui.verseToggleHide || "Hide Sanskrit Verse") : (ui.verseToggleShow || "Show Sanskrit Verse"))}
                  </button>
                </div>
              ` : ""}

              ${mod.check ? `
                <div class="module-quiz-box">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">
                    <span class="badge indigo">${escapeHtml(ui.checkpointBadge || "Checkpoint Quiz")} ${mIdx + 1} / ${totalModChecks}</span>
                  </div>
                  <h4 style="margin:0.2rem 0 0.5rem; font-size:0.95rem;">${escapeHtml(mod.check.question)}</h4>
                  <div class="quiz-options">
                    ${mod.check.options.map((opt, oIdx) => {
                      let cls = "quiz-option";
                      if (picked !== undefined) {
                        if (oIdx === mod.check.correctIndex) cls += " correct";
                        else if (oIdx === picked) cls += " wrong";
                      }
                      return `<button class="${cls}" data-mod-opt="${escapeHtml(chkKey)}:${oIdx}">${escapeHtml(opt)}</button>`;
                    }).join("")}
                  </div>
                  ${picked !== undefined ? `
                    <p class="tiny-muted" style="font-size:0.86rem; color:var(--text); margin:0.45rem 0 0;">
                      <strong>${escapeHtml(picked === mod.check.correctIndex ? ui.correctLabel : ui.reviewLabel)}</strong> ${escapeHtml(mod.check.explanation)}
                    </p>
                  ` : ""}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      ` : `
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
      `}

      <div class="card" id="chModSection" style="margin-bottom:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
          <h3 style="margin:0;">${escapeHtml(ui.modernTitle)}</h3>
        </div>
        <div class="tab-bar" data-modern-tabs>
          <button class="tab-btn ${activeModTab === "science" ? "active" : ""}" data-ch-mod-tab="science">${escapeHtml(ui.tabScience)}</button>
          <button class="tab-btn ${activeModTab === "psychology" ? "active" : ""}" data-ch-mod-tab="psychology">${escapeHtml(ui.tabPsychology)}</button>
          <button class="tab-btn ${activeModTab === "ethics" ? "active" : ""}" data-ch-mod-tab="ethics">${escapeHtml(ui.tabEthics)}</button>
        </div>
        <div id="chModContent">
          <p style="margin:0;">${escapeHtml(ch.modernContext[activeModTab] || ch.modernContext.science)}</p>
        </div>
      </div>

      <div class="critique-box" data-lang="${escapeHtml(effectiveLang)}">
        <h4>${escapeHtml(ui.criticalPausePrefix)} ${escapeHtml(ch.number)}</h4>
        <ul style="padding-left:1.2rem; margin:0;">
          ${ch.criticalPause.map(cp => `<li style="margin-bottom:0.4rem;">${escapeHtml(cp)}</li>`).join("")}
        </ul>
      </div>

      <div class="grid-2" style="margin-top:1.25rem;" data-lang="${escapeHtml(effectiveLang)}">
        ${isVisualFlow && ch.experiment ? `
          <div class="card" style="border-left:4px solid var(--teal);">
            <span class="badge teal">${escapeHtml(ch.experiment.title)}</span>
            <p style="margin:0.65rem 0 0.5rem; font-size:0.94rem;">${escapeHtml(ch.experiment.prompt)}</p>
            <p class="tiny-muted" style="margin:0; font-size:0.86rem; color:var(--text);"><strong>${escapeHtml(ui.takeawayLabel || "Why It Works:")}</strong> ${escapeHtml(ch.experiment.whyItWorks)}</p>
          </div>
        ` : `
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
        `}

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
    const lUi = getUi().labs;
    const labs = [
      { id: "anvaya", label: lUi.tabs.anvaya },
      { id: "kosha", label: lUi.tabs.kosha },
      { id: "cosmo", label: lUi.tabs.cosmo },
      { id: "mahavakya", label: lUi.tabs.mahavakya },
      { id: "dosha", label: lUi.tabs.dosha }
    ];

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>${escapeHtml(lUi.title)}</h2>
          <p class="muted">${escapeHtml(lUi.subtitle)}</p>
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
    const l1 = getUi().labs.lab1;
    const statesList = l1.statesList;
    const koshaRows = l1.koshaRows;
    const dvaitaRows = l1.dvaitaRows;

    const activeCols = labState.anvayaMode === "koshas"
      ? statesList.filter(s => labState.selectedStates.includes(s.id))
      : statesList.slice(0, 3).filter(s => labState.selectedStates.includes(s.id));

    const rows = labState.anvayaMode === "koshas" ? koshaRows : dvaitaRows;

    return `
      <h3>${escapeHtml(l1.title)}</h3>
      <p class="muted">${escapeHtml(l1.desc)}</p>

      <div class="tab-bar">
        <button class="tab-btn ${labState.anvayaMode === "koshas" ? "active" : ""}" data-anvaya-mode="koshas">${escapeHtml(l1.modeKoshas)}</button>
        <button class="tab-btn ${labState.anvayaMode === "dvaita" ? "active" : ""}" data-anvaya-mode="dvaita">${escapeHtml(l1.modeDvaita)}</button>
      </div>

      <p class="tiny-muted">${escapeHtml(l1.toggleHint)}</p>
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
              <th>${escapeHtml(l1.thPrinciple)}</th>
              ${activeCols.map(c => `<th>${escapeHtml(c.label)}</th>`).join("")}
              <th>${escapeHtml(l1.thVerdict)}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => {
              const presentAll = activeCols.length > 0 && activeCols.every(c => r.vals[c.id]);
              const absentAll = activeCols.length > 0 && activeCols.every(c => !r.vals[c.id]);
              const verdict = activeCols.length === 0 ? l1.vSelect : (presentAll ? l1.vAnvaya : (absentAll ? l1.vAbsent : l1.vVyatireka));
              return `
                <tr class="${presentAll ? "row-anvaya" : ""}">
                  <td><strong>${escapeHtml(r.name)}</strong></td>
                  ${activeCols.map(c => `
                    <td class="${r.vals[c.id] ? "cell-bhaane" : "cell-abhaane"}">
                      ${escapeHtml(r.vals[c.id] ? l1.bhaane : l1.abhaane)}
                    </td>
                  `).join("")}
                  <td><span class="badge ${presentAll ? "teal" : "rose"}">${escapeHtml(verdict)}</span></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="critique-box" style="margin-top:1rem;">
        <h4>${escapeHtml(l1.critTitle)}</h4>
        <p style="margin:0; font-size:0.88rem;">${escapeHtml(l1.critBody)}</p>
      </div>
    `;
  }

  function renderKoshaLab() {
    const l2 = getUi().labs.lab2;
    const koshas = l2.koshas;
    const thoughts = l2.thoughts;

    const currentK = koshas.find(k => k.id === labState.selectedKosha) || koshas[0];
    const activeThought = thoughts[labState.selectedThoughtIdx];

    return `
      <h3>${escapeHtml(l2.title)}</h3>
      <p class="muted">${escapeHtml(l2.desc)}</p>

      <div class="kosha-layout" style="margin-top:1rem;">
        <div>
          ${koshas.map(k => {
            const isPeeled = labState.peeledKoshas.includes(k.id);
            const isSel = labState.selectedKosha === k.id;
            return `
              <div class="kosha-ring ${isSel ? "selected" : ""} ${isPeeled ? "peeled" : ""}" data-select-kosha="${k.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong>${escapeHtml(k.name)}</strong>
                  <span class="badge">${escapeHtml(isPeeled ? l2.peeled : l2.active)}</span>
                </div>
                <div class="tiny-muted">${escapeHtml(k.guna)}</div>
              </div>
            `;
          }).join("")}
          <div class="kosha-ring" style="border-color:var(--teal); background:var(--teal-soft); cursor:default;">
            <strong>${escapeHtml(l2.witnessTitle)}</strong>
            <div class="tiny-muted">${escapeHtml(l2.witnessSubPrefix)} (${labState.peeledKoshas.length}/5 ${escapeHtml(l2.witnessSubSuffix)})</div>
          </div>
          <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
            <button id="peelNextBtn" class="primary-btn small">${escapeHtml(l2.peelNextBtn)}</button>
            <button id="resetPeelBtn" class="secondary-btn small">${escapeHtml(l2.resetBtn)}</button>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:1rem;">
          <div class="card" style="background:var(--bg-subtle);">
            <span class="badge primary">${escapeHtml(currentK.guna)}</span>
            <h4 style="margin:0.4rem 0;">${escapeHtml(currentK.name)}</h4>
            <p style="margin:0.35rem 0;"><strong>${escapeHtml(l2.funcLabel)}</strong> ${escapeHtml(currentK.role)}</p>
            <p style="margin:0.35rem 0;"><strong>${escapeHtml(l2.negLabel)}</strong> ${escapeHtml(currentK.negation)}</p>
            <button class="secondary-btn small" data-toggle-peel="${currentK.id}">
              ${escapeHtml(labState.peeledKoshas.includes(currentK.id) ? l2.restoreBtn : l2.peelThisBtn)}
            </button>
          </div>

          <div class="card">
            <h4 style="margin-bottom:0.4rem;">${escapeHtml(l2.thoughtTitle)}</h4>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.8rem;">
              ${thoughts.map((t, i) => `
                <button class="chapter-pill ${labState.selectedThoughtIdx === i ? "active" : ""}" data-pick-thought="${i}">
                  ${escapeHtml(l2.thoughtPrefix)}${i + 1}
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
    const l3 = getUi().labs.lab3;
    const elements = l3.elements;
    const elKeys = Object.keys(elements);
    const curEl = elements[labState.pancheeElement] || elements.space;
    const otherEls = elKeys.filter(k => k !== labState.pancheeElement);
    const canvasStages = l3.canvasStages;
    const curStage = canvasStages[labState.canvasStage - 1];

    return `
      <h3>${escapeHtml(l3.title)}</h3>
      <div class="tab-bar">
        <button class="tab-btn ${labState.cosmoTab === "fourfold" ? "active" : ""}" data-cosmo-tab="fourfold">${escapeHtml(l3.tabFourfold)}</button>
        <button class="tab-btn ${labState.cosmoTab === "canvas" ? "active" : ""}" data-cosmo-tab="canvas">${escapeHtml(l3.tabCanvas)}</button>
        <button class="tab-btn ${labState.cosmoTab === "panchee" ? "active" : ""}" data-cosmo-tab="panchee">${escapeHtml(l3.tabPanchee)}</button>
      </div>

      ${labState.cosmoTab === "fourfold" ? `
        <p class="muted">${escapeHtml(l3.fourfoldDesc)}</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${escapeHtml(l3.thStandpoint)}</th>
                <th>${escapeHtml(l3.thMacro)}</th>
                <th>${escapeHtml(l3.thMicro)}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${escapeHtml(l3.rowUncond)}</strong></td>
                <td><strong>${escapeHtml(l3.macroUncondTitle)}</strong><div class="tiny-muted">${escapeHtml(l3.macroUncondSub)}</div></td>
                <td><strong>${escapeHtml(l3.microUncondTitle)}</strong><div class="tiny-muted">${escapeHtml(l3.microUncondSub)}</div></td>
              </tr>
              <tr>
                <td><strong>${escapeHtml(l3.rowCond)}</strong></td>
                <td><strong>${escapeHtml(l3.macroCondTitle)}</strong><div class="tiny-muted">${escapeHtml(l3.macroCondSub)}</div></td>
                <td><strong>${escapeHtml(l3.microCondTitle)}</strong><div class="tiny-muted">${escapeHtml(l3.microCondSub)}</div></td>
              </tr>
            </tbody>
          </table>
        </div>
      ` : ""}

      ${labState.cosmoTab === "canvas" ? `
        <p class="muted">${escapeHtml(l3.canvasDesc)}</p>
        <div class="state-btn-row">
          ${canvasStages.map(s => `
            <button class="state-toggle ${labState.canvasStage === s.stage ? "active" : ""}" data-canvas-stage="${s.stage}">${escapeHtml(l3.stageLabel)} ${s.stage}</button>
          `).join("")}
        </div>
        <div class="card" style="background:var(--bg-subtle);">
          <span class="badge primary">${escapeHtml(l3.stageLabel)} ${curStage.stage} ${escapeHtml(l3.stageOf)}</span>
          <h4 style="margin:0.4rem 0;">${escapeHtml(curStage.label)} → <span style="color:var(--teal);">${escapeHtml(curStage.vedanta)}</span></h4>
          <p style="margin:0;">${escapeHtml(curStage.desc)}</p>
        </div>
      ` : ""}

      ${labState.cosmoTab === "panchee" ? `
        <p class="muted">${escapeHtml(l3.pancheeDesc)}</p>
        <div class="state-btn-row">
          ${elKeys.map(k => `
            <button class="state-toggle ${labState.pancheeElement === k ? "active" : ""}" data-panchee-el="${k}">${escapeHtml(elements[k].name)}</button>
          `).join("")}
        </div>
        <div class="ratio-bar">
          <div class="ratio-seg" style="width:50%; background:${curEl.colors[0]};">50% ${escapeHtml(curEl.short)}</div>
          ${otherEls.map((ok, i) => `
            <div class="ratio-seg" style="width:12.5%; background:${curEl.colors[i + 1]};">12.5% ${escapeHtml(elements[ok].short)}</div>
          `).join("")}
        </div>
        <div class="grid-2" style="margin-top:0.8rem;">
          <div class="card" style="background:var(--bg-subtle);">
            <div><strong>${escapeHtml(l3.lblSvg)}</strong> ${escapeHtml(curEl.svg)}</div>
            <div><strong>${escapeHtml(l3.lblSkg)}</strong> ${escapeHtml(curEl.skg)}</div>
          </div>
          <div class="card" style="background:var(--bg-subtle);">
            <div><strong>${escapeHtml(l3.lblGuna)}</strong> ${escapeHtml(curEl.guna)}</div>
            <div><strong>${escapeHtml(l3.lblOrgan)}</strong> ${escapeHtml(curEl.organ)}</div>
          </div>
        </div>
      ` : ""}
    `;
  }

  function renderMahavakyaLab() {
    const l4 = getUi().labs.lab4;
    const mvs = l4.mvs;
    const mv = mvs[labState.mahavakyaIdx];

    return `
      <h3>${escapeHtml(l4.title)}</h3>
      <p class="muted">${escapeHtml(l4.desc)}</p>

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
          <button class="tab-btn ${labState.mahavakyaStep === 1 ? "active" : ""}" data-mv-step="1">${escapeHtml(l4.step1Tab)}</button>
          <button class="tab-btn ${labState.mahavakyaStep === 2 ? "active" : ""}" data-mv-step="2">${escapeHtml(l4.step2Tab)}</button>
          <button class="tab-btn ${labState.mahavakyaStep === 3 ? "active" : ""}" data-mv-step="3">${escapeHtml(l4.step3Tab)}</button>
        </div>

        <div style="min-height:85px; font-size:0.96rem;">
          ${labState.mahavakyaStep === 1 ? `<p><strong>${escapeHtml(l4.step1Label)}</strong> ${escapeHtml(mv.literal)}</p>` : ""}
          ${labState.mahavakyaStep === 2 ? `<p><strong>${escapeHtml(l4.step2Label)}</strong> ${escapeHtml(mv.strip)}</p>` : ""}
          ${labState.mahavakyaStep === 3 ? `<p><strong>${escapeHtml(l4.step3Label)}</strong> ${escapeHtml(mv.implied)}</p>` : ""}
        </div>

        <div style="margin-top:0.8rem; padding-top:0.8rem; border-top:1px solid var(--border); font-size:0.86rem;">
          <strong>${escapeHtml(l4.nuanceLabel)}</strong> ${escapeHtml(mv.text33Note)}
        </div>
      </div>
    `;
  }

  function renderDoshaLab() {
    const l5 = getUi().labs.lab5;
    const svgs = [
      `<circle cx="160" cy="80" r="24" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="160" y="85" text-anchor="middle" fill="currentColor" font-weight="700">V1</text><path d="M 180 65 C 225 20, 225 140, 180 95" fill="none" stroke="var(--rose)" stroke-width="2.5" marker-end="url(#arr)"/>`,
      `<circle cx="95" cy="80" r="22" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="95" y="85" text-anchor="middle" fill="currentColor" font-weight="700">V1</text><circle cx="225" cy="80" r="22" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="225" y="85" text-anchor="middle" fill="currentColor" font-weight="700">V2</text><path d="M 118 70 L 200 70" stroke="var(--rose)" stroke-width="2.5"/><path d="M 200 90 L 118 90" stroke="var(--rose)" stroke-width="2.5"/>`,
      `<circle cx="160" cy="30" r="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="160" y="35" text-anchor="middle" fill="currentColor" font-weight="700">V1</text><circle cx="90" cy="125" r="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="90" y="130" text-anchor="middle" fill="currentColor" font-weight="700">V2</text><circle cx="230" cy="125" r="20" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5"/><text x="230" y="130" text-anchor="middle" fill="currentColor" font-weight="700">V3</text><line x1="145" y1="45" x2="102" y2="107" stroke="var(--rose)" stroke-width="2.5"/><line x1="112" y1="125" x2="208" y2="125" stroke="var(--rose)" stroke-width="2.5"/><line x1="218" y1="107" x2="175" y2="45" stroke="var(--rose)" stroke-width="2.5"/>`,
      `<circle cx="40" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="40" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V1</text><circle cx="105" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="105" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V2</text><circle cx="170" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="170" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">V3</text><circle cx="275" cy="80" r="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/><text x="275" y="85" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Vn</text><line x1="56" y1="80" x2="88" y2="80" stroke="var(--rose)" stroke-width="2"/><line x1="121" y1="80" x2="153" y2="80" stroke="var(--rose)" stroke-width="2"/><line x1="188" y1="80" x2="257" y2="80" stroke="var(--rose)" stroke-width="2" stroke-dasharray="5,4"/>`
    ];

    const d = l5.doshaMeta[labState.doshaIdx];
    const deb = l5.debates[labState.debateIdx];

    return `
      <h3>${escapeHtml(l5.title)}</h3>
      <p class="muted">${escapeHtml(l5.desc)}</p>

      <div class="state-btn-row">
        ${l5.doshaMeta.map((item, i) => `
          <button class="state-toggle ${labState.doshaIdx === i ? "active" : ""}" data-dosha-idx="${i}">${escapeHtml(item.short)}</button>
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
            ${svgs[labState.doshaIdx]}
          </svg>
        </div>
        <div class="card" style="background:var(--bg-subtle);">
          <h4 style="margin-bottom:0.4rem;">${escapeHtml(d.name)}</h4>
          <p><strong>${escapeHtml(l5.logicLabel)}</strong> ${escapeHtml(d.logic)}</p>
          <p style="margin:0;"><strong>${escapeHtml(l5.footballLabel)}</strong> ${escapeHtml(d.football)}</p>
        </div>
      </div>

      <div class="card" style="margin-top:1rem;">
        <h4>${escapeHtml(l5.debateTitle)}</h4>
        <div class="state-btn-row">
          ${l5.debates.map((db, i) => `
            <button class="chapter-pill ${labState.debateIdx === i ? "active" : ""}" data-debate-idx="${i}">${escapeHtml(db.short)}</button>
          `).join("")}
        </div>
        <p style="margin:0;"><strong>${escapeHtml(deb.mode)}:</strong> ${escapeHtml(deb.desc)}</p>
      </div>
    `;
  }

  // ==================== VIEW 4: MODERN RELEVANCE MATRIX ====================
  function renderModern() {
    const lang = getLang();
    const mUi = getUi().modern;
    const domains = [
      { id: "all", label: mUi.domains.all },
      { id: "science", label: mUi.domains.science },
      { id: "psychology", label: mUi.domains.psychology },
      { id: "ethics", label: mUi.domains.ethics }
    ];

    const cards = [];
    DATA.chapters.forEach(baseCh => {
      const ch = getLocalizedChapter(baseCh, lang);
      cards.push({ domain: "science", book: ch.number, chapterId: ch.id, title: `${ch.title} — ${mUi.suffixes.science}`, body: ch.modernContext.science });
      cards.push({ domain: "psychology", book: ch.number, chapterId: ch.id, title: `${ch.title} — ${mUi.suffixes.psychology}`, body: ch.modernContext.psychology });
      cards.push({ domain: "ethics", book: ch.number, chapterId: ch.id, title: `${ch.title} — ${mUi.suffixes.ethics}`, body: ch.modernContext.ethics });
    });

    const filtered = state.modernFilter === "all" ? cards : cards.filter(c => c.domain === state.modernFilter);

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>${escapeHtml(mUi.title)}</h2>
          <p class="muted">${escapeHtml(mUi.subtitle)}</p>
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
              <span class="badge ${item.domain === "science" ? "indigo" : item.domain === "psychology" ? "teal" : "primary"}">${escapeHtml(mUi.domainBadges[item.domain] || item.domain.toUpperCase())}</span>
              <span class="tiny-muted">${escapeHtml(item.book)}</span>
            </div>
            <h4 style="margin:0;">${escapeHtml(item.title)}</h4>
            <p style="margin:0; font-size:0.9rem;">${escapeHtml(item.body)}</p>
            <div style="margin-top:auto; padding-top:0.35rem;">
              <button class="text-link-btn" data-go-chapter="${item.chapterId}">${escapeHtml(mUi.explorePrefix)} ${escapeHtml(item.book)} →</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ==================== VIEW 5: CRITICAL ANALYSIS ====================
  function renderCritiques() {
    const cUi = getUi().critiques;
    const critData = getLocalizedCritiques();
    const cats = critData.categories;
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
            it.traditionalContext.toLowerCase().includes(query) ||
            it.modernCritique.toLowerCase().includes(query)
          );
        })
      }))
      .filter(c => c.items.length > 0);

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>${escapeHtml(cUi.title)}</h2>
          <p class="muted">${escapeHtml(critData.intro)}</p>
        </div>
      </div>

      <div class="filter-bar">
        <input id="critiqueSearchInput" class="input-field" type="search" placeholder="${escapeHtml(cUi.searchPlaceholder)}" value="${escapeHtml(state.critiqueSearch)}" />
        <select id="critiqueCatSelect" class="select-field" aria-label="Filter Critique Category">
          <option value="all" ${state.critiqueCategory === "all" ? "selected" : ""}>${escapeHtml(cUi.allCategories)}</option>
          ${cats.map(c => `<option value="${c.id}" ${state.critiqueCategory === c.id ? "selected" : ""}>${escapeHtml(c.title)}</option>`).join("")}
        </select>
      </div>

      ${visibleCats.length === 0 ? `<div class="card"><p class="muted">${escapeHtml(cUi.emptyMsg)}</p></div>` : ""}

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
                <p style="margin:0.3rem 0;"><strong>${escapeHtml(cUi.claimLabel)}</strong> ${escapeHtml(it.claim)}</p>
                <p style="margin:0.3rem 0; font-size:0.88rem; color:var(--text-muted);"><strong>${escapeHtml(cUi.tradLabel)}</strong> ${escapeHtml(it.traditionalContext)}</p>
                <p style="margin:0.35rem 0 0; font-size:0.9rem;"><strong>${escapeHtml(cUi.critLabel)}</strong> ${escapeHtml(it.modernCritique)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    `;
  }

  // ==================== VIEW 6: GLOSSARY, FLASHCARDS & QUIZ ====================
  function renderPractice() {
    const pUi = getUi().practice;
    const cards = getLocalizedGlossary();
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

    const quizCatKeys = ["All", "Core Philosophy", "Modern & Psychological", "Critical Thinking", "Book Structure"];
    const allQuizzes = getLocalizedQuizzes();
    const filteredQuizzes = state.quizFilter === "All"
      ? allQuizzes
      : allQuizzes.filter(q => (q.canonicalCategory || q.category) === state.quizFilter);

    const rightCount = allQuizzes.filter(q => state.quizAnswers[q.id] === q.correct).length;

    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>${escapeHtml(pUi.title)}</h2>
          <p class="muted">${escapeHtml(pUi.subtitle)}</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        <div>
          <h3>${escapeHtml(pUi.cardsHeadingPrefix)} (${state.knownCards.length}/${cards.length} ${escapeHtml(pUi.masteredWord)})</h3>
          <div class="flashcard" id="flashcardBox" role="button" tabindex="0" aria-label="Flip flashcard">
            <span class="badge primary" style="margin-bottom:0.6rem;">${escapeHtml(card.book)} • ${escapeHtml(state.cardFlipped ? pUi.badgeDef : pUi.badgeReveal)}</span>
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
              <button id="prevCardBtn" class="secondary-btn small">${escapeHtml(pUi.prevBtn)}</button>
              <button id="nextCardBtn" class="secondary-btn small">${escapeHtml(pUi.nextBtn)}</button>
            </div>
            <button id="toggleKnownCardBtn" class="${isKnown ? "secondary-btn" : "primary-btn"} small">
              ${escapeHtml(isKnown ? pUi.unmarkMastered : pUi.markMastered)}
            </button>
          </div>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
            <h3 style="margin:0;">${escapeHtml(pUi.glossaryTitle)}</h3>
            <span class="tiny-muted">${filteredGlossary.length} ${escapeHtml(pUi.termsWord)}</span>
          </div>
          <input id="glossarySearchInput" class="input-field full-width" style="width:100%; margin-bottom:0.75rem;" type="search" placeholder="${escapeHtml(pUi.glossaryPlaceholder)}" value="${escapeHtml(state.glossarySearch)}" />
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
          <h3>${escapeHtml(pUi.quizHeadingPrefix)} (${rightCount} / ${allQuizzes.length} ${escapeHtml(pUi.correctWord)})</h3>
          <p class="tiny-muted">${escapeHtml(pUi.quizSub)}</p>
        </div>
        <button id="resetQuizBtn" class="secondary-btn small">${escapeHtml(pUi.resetQuizBtn)}</button>
      </div>

      <div class="chapter-strip">
        ${quizCatKeys.map(qc => `
          <button class="chapter-pill ${state.quizFilter === qc ? "active" : ""}" data-quiz-filter="${escapeHtml(qc)}">${escapeHtml((pUi.quizCatLabels && pUi.quizCatLabels[qc]) || qc)}</button>
        `).join("")}
      </div>

      <div style="display:flex; flex-direction:column; gap:0.9rem;">
        ${filteredQuizzes.map((q, idx) => {
          const picked = state.quizAnswers[q.id];
          return `
            <div class="card">
              <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.4rem;">
                <span class="badge indigo">${escapeHtml(q.category)}</span>
                <span class="tiny-muted">${escapeHtml(q.book)} • ${escapeHtml(pUi.qPrefix)}${idx + 1}</span>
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
                  <strong>${escapeHtml(picked === q.correct ? pUi.quizCorrectLabel : pUi.quizExplainLabel)}</strong> ${escapeHtml(q.explanation)}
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
    updateShellStrings();
    const meta = getLocalizedMeta();
    const lensBox = document.getElementById("lensChoices");
    if (lensBox) {
      lensBox.innerHTML = meta.lenses.map(l => `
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

    if (getLang() === "en") {
      annotateDevanagariInDom(container);
    }
    bindDynamicEvents(container);
  }

  function bindDynamicEvents(container) {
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

    if (container) {
      container.querySelectorAll("[data-set-lang]").forEach(el => {
        el.addEventListener("click", () => {
          const lang = el.dataset.setLang;
          if (["en", "hi", "mr"].includes(lang)) {
            state.chapterLang = lang;
            saveState();
            render();
          }
        });
      });
    }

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
        labState.chModTab[baseCh.id] = btn.dataset.chModTab;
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

    document.querySelectorAll("[data-mod-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [chkKey, optStr] = btn.dataset.modOpt.split(":");
        state.microChecks[chkKey] = Number(optStr);
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-mod-verse-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.modVerseToggle;
        labState.chVerseOpen[id] = !labState.chVerseOpen[id];
        render();
      });
    });

    document.querySelectorAll("[data-jump-modern]").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.jumpModern);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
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

    document.querySelectorAll(".sidebar [data-set-lang], .mobile-header [data-set-lang]").forEach(btn => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.setLang;
        if (["en", "hi", "mr"].includes(lang)) {
          state.chapterLang = lang;
          saveState();
          render();
        }
      });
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
