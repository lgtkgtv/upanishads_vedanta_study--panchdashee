window.VEDANTA_DATA = window.VEDANTA_DATA || {};

window.VEDANTA_DATA.renderChapterDiagram = function (svgKey, lang) {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ALL_LANGS = {
    en: {
      // Ch 1
      csBar: "STEADY WATCHER (Sākṣī साक्षी) — Stays ON through all 3 scenes (Anvaya अन्वय)",
      csS1: "SCENE 1 · WAKING (जाग्रत्)",
      csS1A: "Body + Room: ON",
      csS1B: "Thoughts: ON",
      csS2: "SCENE 2 · DREAM (स्वप्न)",
      csS2A: "Body + Room: OFF",
      csS2B: "Thoughts: ON",
      csS3: "SCENE 3 · DEEP SLEEP (सुषुप्ति)",
      csS3A: "Body + Room: OFF",
      csS3B: "Thoughts: OFF",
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
      f1: "1. Self (Ātmā-āśraya)", f1s: "Passes to own foot",
      f2: "2. Mutual (Anyonya)", f2s: "2 players · No ground",
      f3: "3. Circle (Chakraka)", f3s: "Loops round forever",
      f4: "4. Endless Chain (Anavasthā)", f4s: "Never hits solid ground!",
      dSun: "Clarity (Sun)",
      dCloud: "Dharma Megham (Rain-Cloud)",
      dRain: "Natural fairness & kindness — no applause needed!",
      dGreen: "Dry fields nourished",
      // Ch 2
      ch2fTitle: "SHWETAKETU'S 15-DAY FAST · WHY MIND IS AN OBJECT ('THIS')",
      ch2fFood: "Food & Elements",
      ch2fMind: "Thinking Mind (Manas)",
      ch2fWeak: "Fasting weakens memory!",
      ch2fObj: "Measured by 6 Pramanas = 'This' (Idam)",
      ch2fObs: "Unchanging Observer (Behind all instruments)",
      ch2tTitle: "TREE OF THREE SPLITS (v. 2.20) & FIRE + HEAT (v. 2.47)",
      ch2t1: "✕ Inner parts (Leaves)",
      ch2t2: "✕ Peer (Another tree)",
      ch2t3: "✕ Outsider (Stone)",
      ch2tRes: "Existence has ZERO splits!",
      ch2hFire: "Existence (Fire)",
      ch2hHeat: "Māyā (Heat · adds 0 weight: 1 + 0 = 1)",
      ch2sSub: "MENTAL SUBTRACTION IN SPACE (v. 2.68)",
      ch2sFull: "[Roominess + Sound + EXISTS]",
      ch2sMinus: "− [EXISTS] = 0 Left!",
      ch2sFan: "Switch Off (Confusion Ends)",
      ch2sCoast: "Blades coast safely (Prārabdha) — Daily caution stays!",
      // Ch 3
      ch3oTitle: "PEEL THE 5 NESTED COATS — WHO SAW THEM VANISH? (v. 3.12)",
      ch3oCritic: "Critic: 'Nothing left!'",
      ch3oReply: "Who watched all 5 peel? Self-sweet Sugar / Self-lit Lamp!",
      ch3gTitle: "TRUE, AWARE & UNLIMITED GOLD SHAPES (vv. 3.29–3.36)",
      ch3gBar: "1 Pure Gold (Witness)",
      ch3gShapes: "Ring + Bracelet + Chain (Names change, Gold stays 1)",
      ch3gUnbox: "Unboxed by Place, Time, or Separate Objects (Anantam)",
      ch3faTitle: "ONE MAN, TWO RELATIONSHIP LABELS (vv. 3.41–3.42)",
      ch3faSon: "Son calls him: 'FATHER' (Jīva via 5 Sheaths)",
      ch3faOne: "One Undivided Person",
      ch3faGrand: "Grandson calls him: 'GRANDPA' (Īśwara via Māyā)",
      // Ch 4
      ch4gTitle: "ONE GEM, THREE REACTIONS (v. 4.21) & 7 SHARED SHARES (SAPTĀNNA)",
      ch4gGem: "Shared Gem (Fact)",
      ch4gJoy: "Winner: Joy!",
      ch4gRage: "Rival: Rage!",
      ch4gCalm: "Calm Watcher: Steady",
      ch4gSapta: "Your effort feeds 7 shared partners: Society, Cosmos, Creatures, Breath/Mind",
      ch4pTitle: "CLAY POT vs. THOUGHT POT: FATHER & SON ABROAD (vv. 4.31–4.37)",
      ch4pA1: "Outer Fact: Son Safe", ch4pA2: "Thought Pot: 'Lost!' → GRIEF",
      ch4pB1: "Outer Fact: Real Loss", ch4pB2: "Thought Pot: 'Safe!' → CALM",
      ch4pFoot: "Physical Clay Pots exist outside—yet suffering tracks your Thought Pot!",
      ch4cTitle: "DAYDREAM → RAGE STAIRS (Gita 2.62) & BURNT-PAPER EGO",
      ch4cSteps: ["1. Brooding", "2. Craving", "3. Rage", "4. Crash"],
      ch4cGrain: "Keep Grain, Drop Husk (v. 4.46) · Burnt Ash-Paper (Outline, 0 Grip)",
      // Ch 5
      ch5pTitle: "ALL 5 SENSES POINT INWARD · POT-SPACE vs. RED CLOTH (vv. 5.1–5.2)",
      ch5pSense: "See · Hear · Smell · Speak · Taste ← Pure Knowing (Prajñāna)",
      ch5pUpa: "Pot around Air = Upādhi (Unstained Witness)",
      ch5pVis: "Red Dye in Cloth = Viśeṣaṇa (Stained Ego)",
      ch5oTitle: "OCEAN & WAVES (1 + 0 = 1) · FORGOTTEN NECKLACE ON YOUR NECK",
      ch5oWave: "Waves come & go inside ONE Ocean Water (Tat = Twam)",
      ch5oNeck: "Self-shining right now (Swaprakāśa) — Don't hunt far or boast with husks!",
      // Ch 6 Part 1
      ch61cTitle: "4-STEP PAINTED LINEN CLOTH (vv. 6.1–6.5) & FOURFOLD SKY (v. 6.18)",
      ch61cSteps: ["1. Clean Cloth (Pure)", "2. Starched (Īśwara)", "3. Outlined (Subtle Mind)", "4. Painted (World & Lives)"],
      ch61cGrid: ["Open Sky (Brahman)", "Cloud Sky (Īśwara)", "Pot Sky (Kūṭastha)", "Water Ripple (Jīva)"],
      ch61rTitle: "DUSK SHELL ILLUSION (vv. 6.25–6.57) & COASTING ARROW",
      ch61rHide: "1. Dim Light (Āvaraṇa: Can't see)", ch61rProj: "2. Brain Guess (Vikṣepa: Snake!)", ch61rLight: "3. Torch: Just a Rope!",
      ch61rArr: "Released arrow coasts softly until momentum stops (Prārabdha)",
      ch61fTitle: "WHY FLICKERING FILM FRAMES NEED 1 STEADY SCREEN (vv. 6.58–6.101)",
      ch61fStrip: "Thought 1 | Thought 2 | Thought 3 → Steady Witness Screen",
      ch61fNote: "Also rejects atom-sized or breakable pot-sized souls (v. 6.85)",
      // Ch 6 Part 2
      ch62mTitle: "THREE LENSES ON MAYA (v. 6.130) — ONE WORLD SEEN THREE WAYS",
      ch62m1: "1. Everyday Eyes: '100% Solid!' (Vāstavī)",
      ch62m2: "2. Logician: 'Puzzling Riddle!' (Anirvacanīyā)",
      ch62m3: "3. Sage: 'Weighs Gold, not Ring!' (Tucchā)",
      ch62tTitle: "TINY SEED → BANYAN · SLEEP DEWDROPS · THREADS IN CLOTH (vv. 6.143–165)",
      ch62tSeed: "Tiny Seed → Giant Tree",
      ch62tDew: "Mist Drops hold Sleep Seeds (Vāsanās)",
      ch62tCloth: "Woven Threads = Antaryāmī (v. 6.165)",
      // Ch 7
      ch7mTitle: "THE TEN TRAVELERS & THE FORGOTTEN 10TH MAN (vv. 7.24–7.27)",
      ch7mYou: "YOU (#10)",
      ch7mCount: "Counted 9 friends on shore · Forgot self (#10)!",
      ch7mStages: ["1. Āvaraṇa ('Missing!')", "2. Vikṣepa (Weeping)", "3. Parokṣa ('He lives!')", "4. Aparokṣa ('YOU are #10!')"],
      ch7sTitle: "SEVEN STAGES OF AWARENESS (vv. 7.33–7.34) — FROM WORRY TO CONTENTMENT",
      ch7sBindHead: "1. Ignorance → 2. Hiding → 3. Worry Story",
      ch7sBindSub: "\"I am incomplete & something is missing!\"",
      ch7sBind: "3 Binding Steps: Ignorance → Hiding → Anxious Story",
      ch7sFreeHead: "4. Hearing → 5. Direct Seeing → 6–7. Tṛpti",
      ch7sFreeSub: "\"Wait—I was never lost! Worry ends.\"",
      ch7sFree: "4 Freeing Steps: Hearing → Direct Seeing → End of Grief → Unshakeable Tṛpti (Contentment)",
      // Ch 10
      ch10lTitle: "THE THEATRE STAGE LAMP (NĀṬAKA DĪPA · vv. 10.10–10.14)",
      ch10lLamp: "Steady Witness Lamp (Sākṣī)",
      ch10lBadge: "LAMP",
      ch10lKing: "Patron (Ego 'I')",
      ch10lDancer: "Dancer (Intellect & Moods)",
      ch10lCrowd: "Musicians (Senses & World)",
      ch10lNote: "Lights the busy show AND the empty stage equally without getting scratched!",
      ch10tTitle: "THREE SHOWTIMES, ONE CALM STAGE LIGHT (v. 10.12)",
      ch10tWake: "Act 1: Waking Drama",
      ch10tDream: "Act 2: Dream Theater",
      ch10tSleep: "Intermission: Empty Stage (Sleep)",
      ch10tBottom: "Actors come and leave · The Stage Lamp shines calmly through all three!",
      // Ch 11
      ch11jTitle: "THREE FLAVORS OF JOY FROM ONE SUN (vv. 11.11 & 11.88)",
      ch11jSun: "Brahmānanda (Built-In Calm Sun)",
      ch11jVas: "Vāsanānanda (Peaceful Sleep / Stillness Echo)",
      ch11jVis: "Viṣayānanda (Brief Object-Joy = Quiet Craving)",
      ch11jNote: "Outer treats don't manufacture happiness—getting them pauses craving for a second so inner calm shines!",
      ch11pTitle: "CHOPPY POND vs. STILL WATER REFLECTING INNER PEACE (v. 11.65)",
      ch11pChoppy: "Racing Wishes & Craving (Choppy Surface → Broken Light)",
      ch11pCalm: "Settled Quiet Focus (Still Water → Clear Calm Reflection)"
    },
    hi: {
      csBar: "अचल साक्षी (साक्षी) — तीनों दृश्यों के नीचे लगातार चालू रहता है (अन्वय)",
      csS1: "दृश्य 1 · जाग्रत् (जागना)",
      csS1A: "शरीर व कमरा: चालू",
      csS1B: "विचार: चालू",
      csS2: "दृश्य 2 · स्वप्न (सपना)",
      csS2A: "शरीर व कमरा: बंद",
      csS2B: "विचार: चालू",
      csS3: "दृश्य 3 · सुषुप्ति (गहरी नींद)",
      csS3A: "शरीर व कमरा: बंद",
      csS3B: "विचार: बंद",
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
      f1: "1. आत्माश्रय (खुद को)", f1s: "खुद अपने पैर को पास",
      f2: "2. अन्योन्याश्रय", f2s: "2 खिलाड़ी · कोई ज़मीन नहीं",
      f3: "3. चक्रक (गोल घेरा)", f3s: "बंद चक्कर कभी न टूटे",
      f4: "4. अनवस्था (अनंत कतार)", f4s: "कभी ठोस ज़मीन न मिले!",
      dSun: "स्पष्ट समझ",
      dCloud: "धर्ममेघ (वर्षा-बादल)",
      dRain: "सहज न्याय व करुणा — बिना किसी प्रशंसा की चाह के!",
      dGreen: "सूखे खेत हरियाले हुए",
      // Ch 2
      ch2fTitle: "श्वेतकेतु का 15-दिन उपवास · मन भी दृश्य वस्तु ('इदम्') क्यों है",
      ch2fFood: "अन्न व महाभूत",
      ch2fMind: "सोचता मन (मनस्)",
      ch2fWeak: "उपवास से स्मृति घटती है!",
      ch2fObj: "6 प्रमाणों से मापा जाने वाला = 'यह' (इदम्)",
      ch2fObs: "अचल दर्शक साक्षी (हर साधन के पीछे)",
      ch2tTitle: "तीन भेदों का वृक्ष (श्लोक 2.20) व अग्नि + ऊष्मा (श्लोक 2.47)",
      ch2t1: "✕ अंदर के हिस्से (पत्ते)",
      ch2t2: "✕ दूसरा पेड़ (सजातीय)",
      ch2t3: "✕ बाहर की चट्टान (विजातीय)",
      ch2tRes: "शुद्ध अस्तित्व (सत्) में कोई भेद नहीं!",
      ch2hFire: "अस्तित्व (अग्नि)",
      ch2hHeat: "माया (ऊष्मा · 0 अलग भार: 1 + 0 = 1)",
      ch2sSub: "आकाश से 'अस्तित्व' घटाना (श्लोक 2.68)",
      ch2sFull: "[फैलाव + शब्द + अस्तित्व ('है')]",
      ch2sMinus: "− ['है' हटाएँ] = 0 बचा!",
      ch2sFan: "स्विच बंद (भ्रम समाप्त)",
      ch2sCoast: "पंखा धीरे घूमे (प्रारब्ध) — सावधानी जारी रहती है!",
      // Ch 3
      ch3oTitle: "पाँच परतें उतारें — उनके हटने को किसने देखा? (श्लोक 3.12)",
      ch3oCritic: "आलोचक: 'कुछ नहीं बचा!'",
      ch3oReply: "पाँचों को जाते किसने देखा? स्वयं-मीठी शक्कर / स्वयं-जला दीपक!",
      ch3gTitle: "सत्य, चेतन व असीम सोने के गहने (श्लोक 3.29–3.36)",
      ch3gBar: "1 शुद्ध सोना (साक्षी)",
      ch3gShapes: "अँगूठी + कंगन + चेन (आकार बदले, सोना एक)",
      ch3gUnbox: "देश, काल व अलग वस्तु की सीमा से परे (अनन्तम्)",
      ch3faTitle: "एक व्यक्ति, रिश्तों के दो नाम (श्लोक 3.41–3.42)",
      ch3faSon: "बेटा कहे: 'पिताजी' (5 कोश वाला जीव)",
      ch3faOne: "एक अखंड व्यक्ति",
      ch3faGrand: "पोता कहे: 'दादाजी' (माया सहित ईश्वर)",
      // Ch 4
      ch4gTitle: "एक मणि, तीन प्रतिक्रियाएँ (4.21) व 7 साझा हिस्से (सप्तान्न)",
      ch4gGem: "साझा मणि (तथ्य)",
      ch4gJoy: "पाने वाला: खुश!",
      ch4gRage: "प्रतिद्वंद्वी: क्रोध!",
      ch4gCalm: "शांत दर्शक: स्थिर",
      ch4gSapta: "आपका श्रम 7 हिस्सों को पोसता है: समाज, प्रकृति, प्राणी, प्राण/मन",
      ch4pTitle: "मिट्टी बनाम विचार का घड़ा: विदेश में पिता-पुत्र (श्लोक 4.31–4.37)",
      ch4pA1: "बाहरी तथ्य: पुत्र सुरक्षित", ch4pA2: "विचार-घड़ा: 'खोया!' → शोक",
      ch4pB1: "बाहरी तथ्य: वास्तविक हानि", ch4pB2: "विचार-घड़ा: 'ठीक!' → शांत",
      ch4pFoot: "मिट्टी का घड़ा बाहर रहता है—पर दुख मन के विचार-घड़े से चलता है!",
      ch4cTitle: "दिवास्वप्न → क्रोध की सीढ़ी (गीता 2.62) व जला कागज़",
      ch4cSteps: ["1. सोचना", "2. लालसा", "3. क्रोध", "4. पतन"],
      ch4cGrain: "दाना रखें, छिलका छोड़ें (4.46) · जली राख (आकार है, पकड़ शून्य)",
      // Ch 5
      ch5pTitle: "पाँचों इंद्रियाँ भीतर संकेत करें · घड़ा आकाश बनाम लाल कपड़ा (5.1–5.2)",
      ch5pSense: "देखना · सुनना · सूँघना · बोलना · चखना ← शुद्ध ज्ञान (प्रज्ञानम्)",
      ch5pUpa: "घड़े में हवा = उपाधि (बेदाग़ साक्षी)",
      ch5pVis: "कपड़े में लाल रंग = विशेषण (रंगा अहंकार)",
      ch5oTitle: "समुद्र और लहरें (1 + 0 = 1) · गले में ही पड़ा भूला हार",
      ch5oWave: "लहरें एक ही समुद्र जल में उठती-गिरती हैं (तत् = त्वम्)",
      ch5oNeck: "अभी स्वयं-प्रभा (स्वप्रकाश) — दूर मत खोजें, शब्दों की शेखी छोड़ें!",
      // Ch 6 Part 1
      ch61cTitle: "4-चरणीय चित्रित कपड़ा (6.1–6.5) व चार प्रकार का आकाश (6.18)",
      ch61cSteps: ["1. स्वच्छ कपड़ा (शुद्ध)", "2. माँड़ लगा (ईश्वर)", "3. रेखाचित्र (सूक्ष्म मन)", "4. रंगीन चित्र (जग व जीव)"],
      ch61cGrid: ["खुला आकाश (ब्रह्म)", "बादल आकाश (ईश्वर)", "घड़ा आकाश (कूटस्थ)", "पानी प्रतिबिंब (जीव)"],
      ch61rTitle: "अँधेरे में सीप-भ्रम (6.25–6.57) व छूटा हुआ तीर",
      ch61rHide: "1. धुंधला प्रकाश (आवरण)", ch61rProj: "2. मन की कल्पना (विक्षेप: साँप!)", ch61rLight: "3. रोशनी: केवल रस्सी!",
      ch61rArr: "छूटा तीर वेग खत्म होने तक धीरे चलता है (प्रारब्ध)",
      ch61fTitle: "बिखरे फ़िल्म-फ़्रेम को 1 स्थिर परदे की ज़रूरत क्यों? (6.58–6.101)",
      ch61fStrip: "विचार 1 | विचार 2 | विचार 3 → एक स्थिर साक्षी परदा",
      ch61fNote: "परमाणु-आकार या टूटने वाले शरीर-आकार आत्मा का भी खंडन (6.85)",
      // Ch 6 Part 2
      ch62mTitle: "माया को देखने के तीन चश्मे (श्लोक 6.130) — एक दुनिया, तीन दृष्टियाँ",
      ch62m1: "1. सामान्य आँखें: 'पक्का ठोस!' (वास्तवी)",
      ch62m2: "2. तर्कशील: 'अद्भुत पहेली!' (अनिर्वचनीय)",
      ch62m3: "3. ज्ञानी: 'सोना तौलें, डिज़ाइन नहीं!' (तुच्छा)",
      ch62tTitle: "छोटा बीज → वटवृक्ष · नींद की ओस · कपड़े में धागे (6.143–165)",
      ch62tSeed: "सूक्ष्म बीज → विशाल वट",
      ch62tDew: "ओस की बूँदों में नींद-बीज (वासना)",
      ch62tCloth: "ताने-बाने के धागे = अन्तर्यामी (6.165)",
      // Ch 7
      ch7mTitle: "दस मुसाफ़िर और भूला हुआ 10वाँ मित्र (श्लोक 7.24–7.27)",
      ch7mYou: "तुम (#10)",
      ch7mCount: "किनारे पर 9 साथी गिने · खुद को (#10) गिनना भूल गए!",
      ch7mStages: ["1. आवरण ('गायब!')", "2. विक्षेप (रोना)", "3. परोक्ष ('वह ज़िंदा है!')", "4. अपरोक्ष ('तुम ही #10 हो!')"],
      ch7sTitle: "चेतना के सात चरण (श्लोक 7.33–7.34) — चिंता से संतोष तक",
      ch7sBindHead: "1. अज्ञान → 2. छिपना → 3. दुख की कहानी",
      ch7sBindSub: "\"मैं अधूरा हूँ और कुछ कम है!\"",
      ch7sBind: "बाँधने वाले 3 कदम: अज्ञान → आवरण → घबराहट",
      ch7sFreeHead: "4. सुनना → 5. प्रत्यक्ष देखना → 6–7. तृप्ति",
      ch7sFreeSub: "\"अरे—मैं कभी खोया ही नहीं! चिंता मिटी।\"",
      ch7sFree: "मुक्त करने वाले 4 कदम: श्रवण → साक्षात्कार → शोक-मुक्ति → अटूट तृप्ति",
      // Ch 10
      ch10lTitle: "रंगमंच का दीपक (नाटकदीप · श्लोक 10.10–10.14)",
      ch10lLamp: "शांत साक्षी दीपक (साक्षी)",
      ch10lBadge: "दीपक",
      ch10lKing: "स्वामी (अहंकार 'मैं')",
      ch10lDancer: "नर्तकी (बुद्धि व मूड)",
      ch10lCrowd: "वादक (इंद्रियाँ व संसार)",
      ch10lNote: "भरे नाटक और खाली मंच दोनों को बिना छुए समान रूप से रोशन करता है!",
      ch10tTitle: "तीन दृश्य, एक ही शांत मंच-प्रकाश (श्लोक 10.12)",
      ch10tWake: "अंक 1: जाग्रत नाटक",
      ch10tDream: "अंक 2: स्वप्न रंगमंच",
      ch10tSleep: "मध्यांतर: खाली मंच (निद्रा)",
      ch10tBottom: "पात्र आते-जाते हैं · स्टेज लैंप तीनों में शांत चमकता रहता है!",
      // Ch 11
      ch11jTitle: "एक सूरज से खुशी के तीन स्वाद (श्लोक 11.11 व 11.88)",
      ch11jSun: "ब्रह्मानन्द (भीतर का सहज शांत सूर्य)",
      ch11jVas: "वासनानन्द (शांत नींद / ध्यान का सुकून)",
      ch11jVis: "विषयानन्द (क्षणिक सुख = चाहत का विराम)",
      ch11jNote: "बाहरी चीज़ें खुशी नहीं बनातीं — उन्हें पाकर चाहत पल भर रुकती है और भीतरी शांति चमक उठती है!",
      ch11pTitle: "लहरों वाला तालाब बनाम शांत पानी में झलकता सुख (श्लोक 11.65)",
      ch11pChoppy: "तेज़ इच्छाएँ व लालच (हिलता पानी → टूटी रोशनी)",
      ch11pCalm: "स्थिर शांत एकाग्रता (शांत जल → स्वच्छ प्रतिबिंब)"
    },
    mr: {
      csBar: "अचल साक्षी (साक्षी) — तिन्ही प्रसंगांखाली सतत सुरू राहतो (अन्वय)",
      csS1: "प्रसंग 1 · जाग्रत् (जागेपणा)",
      csS1A: "शरीर व खोली: सुरू",
      csS1B: "विचार: सुरू",
      csS2: "प्रसंग 2 · स्वप्न (स्वप्न)",
      csS2A: "शरीर व खोली: बंद",
      csS2B: "विचार: सुरू",
      csS3: "प्रसंग 3 · सुषुप्ति (गाढ झोप)",
      csS3A: "शरीर व खोली: बंद",
      csS3B: "विचार: बंद",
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
      f1: "1. आत्माश्रय (स्वतःलाच)", f1s: "स्वतःच्याच पायाला पास",
      f2: "2. अन्योन्याश्रय", f2s: "2 खेळाडू · आधार नाही",
      f3: "3. चक्रक (गोलाकार)", f3s: "बंद वर्तुळ कायमचे",
      f4: "4. अनवस्था (अंतहीन रांग)", f4s: "कधीच स्थिर जमीन नाही!",
      dSun: "स्पष्ट जाणीव",
      dCloud: "धर्ममेघ (पावसाळी ढग)",
      dRain: "सहज प्रामाणिकपणा व दया — कोणत्याही कौतुकाविना!",
      dGreen: "सुकलेली शेते बहरली",
      // Ch 2
      ch2fTitle: "श्वेतकेतूचा 15-दिवसांचा उपवास · मन ही दृश्य वस्तू ('इदम्') का आहे",
      ch2fFood: "अन्न व महाभूते",
      ch2fMind: "विचार करणारे मन (मनस्)",
      ch2fWeak: "उपवासाने स्मृती कमी होते!",
      ch2fObj: "6 प्रमाणांनी मोजलेले सर्व = 'हे' (इदम्)",
      ch2fObs: "अचल पाहणारा साक्षी (साधनांमागे)",
      ch2tTitle: "तीन भेदांचे झाड (श्लोक 2.20) व अग्नी + उष्णता (श्लोक 2.47)",
      ch2t1: "✕ आतले भाग (पाने)",
      ch2t2: "✕ दुसरे झाड (सजातीय)",
      ch2t3: "✕ बाहेरचा दगड (विजातीय)",
      ch2tRes: "शुद्ध अस्तित्वात (सत्) कोणतेही भेद नाहीत!",
      ch2hFire: "अस्तित्व (अग्नी)",
      ch2hHeat: "माया (उष्णता · 0 वेगळे वजन: 1 + 0 = 1)",
      ch2sSub: "आकाशातून 'अस्तित्व' वजा करणे (श्लोक 2.68)",
      ch2sFull: "[पोकळी + शब्द + अस्तित्व ('आहे')]",
      ch2sMinus: "− ['आहे' काढा] = 0 उरले!",
      ch2sFan: "बटण बंद (गोंधळ संपला)",
      ch2sCoast: "पाती हळू फिरतात (प्रारब्ध) — व्यवहाराची काळजी कायम!",
      // Ch 3
      ch3oTitle: "पाच थर सोला — ते नाहीसे झालेले कोणी पाहिले? (श्लोक 3.12)",
      ch3oCritic: "टीकाकार: 'काहीच उरले नाही!'",
      ch3oReply: "पाचही थर जाताना कोणी पाहिले? स्वतः गोड साखर / स्वयंप्रकाश दिवा!",
      ch3gTitle: "सत्य, जाणीव व असीम सोन्याचे दागिने (श्लोक 3.29–3.36)",
      ch3gBar: "1 शुद्ध सोने (साक्षी)",
      ch3gShapes: "अंगठी + बांगडी + साखळी (आकार बदलतो, सोने 1)",
      ch3gUnbox: "स्थळ, काळ आणि वेगळ्या वस्तूंच्या मर्यादेबाहेर (अनन्तम्)",
      ch3faTitle: "एकच माणूस, नात्यांची दोन नावे (श्लोक 3.41–3.42)",
      ch3faSon: "मुलगा म्हणतो: 'वडील' (5 कोशांचा जीव)",
      ch3faOne: "एकच अखंड व्यक्ती",
      ch3faGrand: "नातू म्हणतो: 'आजोबा' (मायायुक्त ईश्वर)",
      // Ch 4
      ch4gTitle: "एक रत्न, तीन प्रतिक्रिया (4.21) व 7 सामायिक वाटे (सप्तान्न)",
      ch4gGem: "सामायिक रत्न (तथ्य)",
      ch4gJoy: "मिळालेला: खुश!",
      ch4gRage: "स्पर्धक: रागावला!",
      ch4gCalm: "शांत साक्षी: स्थिर",
      ch4gSapta: "तुमचे श्रम 7 घटकांना पोसतात: समाज, निसर्ग, प्राणी, प्राण/मन",
      ch4pTitle: "मातीचे विरुद्ध विचारांचे मडके: परदेशातील पिता-पुत्र (4.31–4.37)",
      ch4pA1: "बाह्य सत्य: मुलगा सुखरूप", ch4pA2: "विचार-मडके: 'गेला!' → दुःख",
      ch4pB1: "बाह्य सत्य: खरी हानी", ch4pB2: "विचार-मडके: 'सुखरूप!' → शांत",
      ch4pFoot: "मातीचे मडके बाहेर असते—पण दुःख मनातील विचार-मडक्यानुसार चालते!",
      ch4cTitle: "दिवास्वप्न → रागाची पायरी (गीता 2.62) व जळलेला कागद",
      ch4cSteps: ["1. घोळवणे", "2. हाव", "3. राग", "4. पडझड"],
      ch4cGrain: "दाणे घ्या, भुसा सोडा (4.46) · जळालेली राख (आकार आहे, पकड शून्य)",
      // Ch 5
      ch5pTitle: "पाचही इंद्रिये आत बोट दाखवतात · मडके आकाश विरुद्ध लाल कापड (5.1–5.2)",
      ch5pSense: "पाहणे · ऐकणे · हुंगणे · बोलणे · चव ← शुद्ध जाणीव (प्रज्ञानम्)",
      ch5pUpa: "मडक्यातील हवा = उपाधी (निष्कलंक साक्षी)",
      ch5pVis: "कापडातला लाल रंग = विशेषण (रंगलेला अहंकार)",
      ch5oTitle: "समुद्र आणि लाटा (1 + 0 = 1) · स्वतःच्या गळ्यात विसरलेला हार",
      ch5oWave: "लाटा एकाच समुद्र पाण्यात उठतात-विरतात (तत् = त्वम्)",
      ch5oNeck: "आत्ता स्वयंप्रकाश (स्वप्रकाश) — लांब शोधू नका, फुशारकी सोडा!",
      // Ch 6 Part 1
      ch61cTitle: "4-टप्प्यांचे चित्रित कापड (6.1–6.5) व चार प्रकारचे आकाश (6.18)",
      ch61cSteps: ["1. स्वच्छ कापड (शुद्ध)", "2. पेज लावलेले (ईश्वर)", "3. रेखाटन (सूक्ष्म मन)", "4. रंगीत चित्र (जग व जीव)"],
      ch61cGrid: ["मोकळे आकाश (ब्रह्म)", "ढगातील आकाश (ईश्वर)", "मडके आकाश (कूटस्थ)", "पाणी प्रतिबिंब (जीव)"],
      ch61rTitle: "संध्याकाळचा शिंपला भ्रम (6.25–6.57) व सुटलेला बाण",
      ch61rHide: "1. धूसर अंधार (आवरण)", ch61rProj: "2. मनाची कल्पना (विक्षेप: साप!)", ch61rLight: "3. दिवा: फक्त दोरी!",
      ch61rArr: "सुटलेला बाण वेग संपेपर्यंत हळू पुढे जातो (प्रारब्ध)",
      ch61fTitle: "सुट्या फिल्म-फ्रेम्सना 1 स्थिर पडद्याची गरज का? (6.58–6.101)",
      ch61fStrip: "विचार 1 | विचार 2 | विचार 3 → एक स्थिर साक्षी पडदा",
      ch61fNote: "अणू-आकार वा फुटणाऱ्या देह-आकाराचा आत्माही नाकारला (6.85)",
      // Ch 6 Part 2
      ch62mTitle: "माया पाहण्याचे तीन चष्मे (श्लोक 6.130) — एक जग, तीन दृष्टी",
      ch62m1: "1. सामान्य नजर: 'पक्के खरे!' (वास्तवी)",
      ch62m2: "2. तर्कशास्त्रज्ञ: 'कठीण कोडे!' (अनिर्वचनीय)",
      ch62m3: "3. ज्ञानी: 'सोने पहा, आकार नको!' (तुच्छा)",
      ch62tTitle: "लहान बी → वटवृक्ष · झोपेचे दवबिंदू · कापडातले धागे (6.143–165)",
      ch62tSeed: "सूक्ष्म बी → मोठे झाड",
      ch62tDew: "दवबिंदूत झोपेच्या सवयी (वासना)",
      ch62tCloth: "विणलेले धागे = अन्तर्यामी (6.165)",
      // Ch 7
      ch7mTitle: "दहा प्रवासी आणि विसरलेला 10 वा मित्र (श्लोक 7.24–7.27)",
      ch7mYou: "तू (#10)",
      ch7mCount: "काठावर 9 मित्र मोजले · स्वतःला (#10) मोजायचे विसरला!",
      ch7mStages: ["1. आवरण ('हरवला!')", "2. विक्षेप (रडणे)", "3. परोक्ष ('तो जिवंत!')", "4. अपरोक्ष ('तूच #10 आहेस!')"],
      ch7sTitle: "जाणिवेच्या सात पायऱ्या (श्लोक 7.33–7.34) — चिंतेतून समाधानाकडे",
      ch7sBindHead: "1. अज्ञान → 2. झाकणे → 3. भीतीची कथा",
      ch7sBindSub: "\"मी अपुरा आहे आणि काहीतरी कमी आहे!\"",
      ch7sBind: "अडकवणारे 3 टप्पे: अज्ञान → आवरण → घबराट",
      ch7sFreeHead: "4. ऐकणे → 5. थेट पाहणे → 6–7. तृप्ती",
      ch7sFreeSub: "\"अरे—मी कधीच हरवलो नव्हतो! चिंता संपली.\"",
      ch7sFree: "मोकळे करणारे 4 टप्पे: श्रवण → साक्षात्कार → शोकमुक्ती → अढळ तृप्ती",
      // Ch 10
      ch10lTitle: "नाट्यगृहाचा दिवा (नाटकदीप · श्लोक 10.10–10.14)",
      ch10lLamp: "शांत साक्षी दिवा (साक्षी)",
      ch10lBadge: "दिवा",
      ch10lKing: "मालक (अहंकार 'मी')",
      ch10lDancer: "नर्तकी (बुद्धी व भावना)",
      ch10lCrowd: "वादक (इंद्रिये व जग)",
      ch10lNote: "भरलेला खेळ आणि रिकामा मंच दोघांनाही न चिकटता सारखाच उजळतो!",
      ch10tTitle: "तीन प्रयोग, एकच शांत रंगमंच-प्रकाश (श्लोक 10.12)",
      ch10tWake: "अंक 1: जागेपणीचे नाटक",
      ch10tDream: "अंक 2: स्वप्न रंगमंच",
      ch10tSleep: "मध्यंतर: रिकामा मंच (झोप)",
      ch10tBottom: "पात्रे येतात-जातात · स्टेज दिवा तिन्हींमध्ये शांत चमकतो!",
      // Ch 11
      ch11jTitle: "एका सूर्यापासून आनंदाचे तीन प्रकार (श्लोक 11.11 व 11.88)",
      ch11jSun: "ब्रह्मानन्द (आतला सहज शांत सूर्य)",
      ch11jVas: "वासनानन्द (शांत झोप / ध्यानाचे सुख)",
      ch11jVis: "विषयानन्द (क्षणिक सुख = इच्छेचा विराम)",
      ch11jNote: "बाह्य वस्तू आनंद तयार करत नाहीत — त्या मिळाल्यावर इच्छा क्षणभर थांबते आणि आतली शांती झळकते!",
      ch11pTitle: "खळबळणारे तळे विरुद्ध शांत पाण्यातले प्रतिबिंब (श्लोक 11.65)",
      ch11pChoppy: "धावणारी हाव (खळबळणारे पाणी → विखुरलेला प्रकाश)",
      ch11pCalm: "स्थिर शांत लक्ष (शांत पाणी → स्वच्छ प्रतिबिंब)"
    }
  };

  const t = Object.assign({}, ALL_LANGS.en, ALL_LANGS[lang] || {});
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

  // ---------- CH 1 ----------
  if (svgKey === "cinemaStrip") {
    return `
      <svg viewBox="0 0 640 206" width="100%" role="img" aria-label="${esc(t.csBar)}">
        <rect x="12" y="14" width="194" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="109" y="40" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${esc(t.csS1)}</text>
        <text x="109" y="72" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${esc(t.csS1A)}</text>
        <text x="109" y="98" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${esc(t.csS1B)}</text>

        <rect x="223" y="14" width="194" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="320" y="40" text-anchor="middle" fill="var(--rose)" font-size="11.5" font-weight="700">${esc(t.csS2)}</text>
        <text x="320" y="72" text-anchor="middle" fill="var(--muted)" font-size="12">${esc(t.csS2A)}</text>
        <text x="320" y="98" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${esc(t.csS2B)}</text>

        <rect x="434" y="14" width="194" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="531" y="40" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${esc(t.csS3)}</text>
        <text x="531" y="72" text-anchor="middle" fill="var(--muted)" font-size="12">${esc(t.csS3A)}</text>
        <text x="531" y="98" text-anchor="middle" fill="var(--muted)" font-size="12">${esc(t.csS3B)}</text>

        <rect x="12" y="144" width="616" height="48" rx="10" fill="rgba(217,119,6,0.14)" stroke="var(--primary)" stroke-width="2"/>
        <text x="320" y="173" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${esc(t.csBar)}</text>
      </svg>
    `;
  }

  if (svgKey === "chorus") {
    return `
      <svg viewBox="0 0 640 232" width="100%" role="img" aria-label="${esc(t.cSon)}">
        ${markerDef}
        <rect x="8" y="8" width="624" height="166" rx="12" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="20" y="27" fill="var(--muted)" font-size="10.5" font-weight="700" letter-spacing="0.04em">${esc(t.cTitle)}</text>
        <circle cx="52" cy="90" r="14" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="2"/>
        <path d="M 32 132 C 32 112, 72 112, 72 132" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="2"/>
        <text x="58" y="152" text-anchor="middle" fill="var(--indigo)" font-size="10.5" font-weight="700">${esc(t.cFather)}</text>
        <rect x="148" y="34" width="468" height="126" rx="10" fill="rgba(220,38,38,0.06)" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="382" y="53" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${esc(t.cLoud)}</text>
        ${[192, 250, 495, 558].map(cx => `
          <circle cx="${cx}" cy="84" r="12" fill="rgba(220,38,38,0.14)" stroke="var(--primary)" stroke-width="1.5"/>
          <ellipse cx="${cx}" cy="88" rx="4.5" ry="3.5" fill="var(--primary)"/>
          <path d="M ${cx - 18} 68 Q ${cx} 54 ${cx + 18} 68" fill="none" stroke="var(--primary)" stroke-width="1.6" opacity="0.7"/>
        `).join("")}
        <path d="M 164 118 Q 210 92 260 118 T 355 118 T 450 118 T 598 118" fill="none" stroke="var(--primary)" stroke-width="2" opacity="0.45"/>
        <rect x="315" y="64" width="134" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="382" cy="92" r="15" fill="rgba(13,148,136,0.18)" stroke="var(--teal)" stroke-width="2"/>
        <ellipse cx="382" cy="98" rx="5" ry="3" fill="var(--teal)"/>
        <text x="412" y="88" fill="var(--teal)" font-size="18" font-weight="700">♪</text>
        <text x="382" y="124" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">${esc(t.cSon)}</text>
        <text x="382" y="140" text-anchor="middle" fill="var(--muted)" font-size="9.5">${esc(t.cMasked)}</text>
        <line x1="70" y1="90" x2="358" y2="96" stroke="var(--teal)" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arr-t)"/>
        <rect x="8" y="182" width="624" height="42" rx="8" fill="rgba(13,148,136,0.09)" stroke="var(--teal)"/>
        <text x="320" y="208" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${esc(t.cNote)}</text>
      </svg>
    `;
  }

  if (svgKey === "ladder") {
    return `
      <svg viewBox="0 0 640 245" width="100%" role="img" aria-label="${esc(t.lSource)}">
        ${markerDef}
        <rect x="110" y="8" width="420" height="36" rx="10" fill="rgba(217,119,6,0.16)" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="320" y="31" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${esc(t.lSource)}</text>
        <path d="M 225 44 L 155 76" fill="none" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-t)"/>
        <path d="M 415 44 L 485 76" fill="none" stroke="var(--indigo)" stroke-width="2"/>
        <rect x="18" y="78" width="275" height="84" rx="10" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.8"/>
        <circle cx="64" cy="112" r="20" fill="rgba(250,204,21,0.25)" stroke="var(--teal)" stroke-width="2"/>
        <path d="M 56 128 L 72 128 L 70 138 L 58 138 Z" fill="var(--muted)"/>
        <path d="M 56 112 Q 64 100 72 112" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <line x1="36" y1="100" x2="42" y2="104" stroke="var(--primary)" stroke-width="1.8"/>
        <line x1="92" y1="100" x2="86" y2="104" stroke="var(--primary)" stroke-width="1.8"/>
        <line x1="64" y1="84" x2="64" y2="90" stroke="var(--primary)" stroke-width="1.8"/>
        <text x="188" y="110" text-anchor="middle" fill="var(--teal)" font-size="12" font-weight="700">${esc(t.lMaya)}</text>
        <text x="188" y="132" text-anchor="middle" fill="var(--text)" font-size="11.5">${esc(t.lIshwara)}</text>
        <rect x="347" y="78" width="275" height="84" rx="10" fill="rgba(99,102,241,0.08)" stroke="var(--indigo)" stroke-width="1.8"/>
        <circle cx="393" cy="112" r="20" fill="rgba(100,116,139,0.24)" stroke="var(--indigo)" stroke-dasharray="4,3" stroke-width="2"/>
        <path d="M 385 128 L 401 128 L 399 138 L 387 138 Z" fill="var(--muted)"/>
        <circle cx="387" cy="106" r="3" fill="var(--muted)" opacity="0.6"/>
        <circle cx="399" cy="117" r="3.5" fill="var(--muted)" opacity="0.6"/>
        <text x="515" y="110" text-anchor="middle" fill="var(--indigo)" font-size="12" font-weight="700">${esc(t.lAvidya)}</text>
        <text x="515" y="132" text-anchor="middle" fill="var(--text)" font-size="11.5">${esc(t.lJiva)}</text>
        <rect x="18" y="178" width="320" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="178" y="210" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${esc(t.lRecipe)}</text>
        <rect x="352" y="178" width="270" height="54" rx="8" fill="rgba(217,119,6,0.10)" stroke="var(--primary)"/>
        <line x1="370" y1="224" x2="386" y2="186" stroke="var(--primary)" stroke-width="2.4"/>
        <line x1="388" y1="224" x2="404" y2="186" stroke="var(--primary)" stroke-width="2.4"/>
        <line x1="374" y1="214" x2="392" y2="214" stroke="var(--primary)" stroke-width="2"/>
        <line x1="379" y1="202" x2="397" y2="202" stroke="var(--primary)" stroke-width="2"/>
        <line x1="384" y1="190" x2="402" y2="190" stroke="var(--primary)" stroke-width="2"/>
        <text x="512" y="209" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${esc(t.lLadder)}</text>
      </svg>
    `;
  }

  if (svgKey === "munja") {
    return `
      <svg viewBox="0 0 640 278" width="100%" role="img" aria-label="${esc(t.mCore)}">
        ${markerDef}
        <text x="16" y="20" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.mStrip)}</text>
        <path d="M 48 64 C 48 52, 66 52, 66 64 C 66 78, 36 78, 36 62 C 36 42, 76 42, 76 64" fill="none" stroke="var(--indigo)" stroke-width="2"/>
        <text x="56" y="96" text-anchor="middle" fill="var(--indigo)" font-size="10" font-weight="700">${esc(t.mWhirl)}</text>
        ${(t.mLayers || []).map((lbl, idx) => {
          const x = 98 + idx * 72;
          return `
            <path d="M ${x + 12} 84 Q ${x + 34} 58 ${x + 60} 84 L ${x + 66} 44 Q ${x + 34} 28 ${x + 6} 44 Z" fill="rgba(16,185,129,0.10)" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="3,2"/>
            <text x="${x + 36}" y="62" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="600">${esc(lbl)}</text>
            <line x1="${x + 14}" y1="40" x2="${x + 56}" y2="82" stroke="var(--primary)" stroke-width="1.5" opacity="0.65"/>
          `;
        }).join("")}
        <rect x="466" y="34" width="160" height="58" rx="10" fill="rgba(13,148,136,0.15)" stroke="var(--teal)" stroke-width="2"/>
        <rect x="478" y="54" width="18" height="18" rx="4" fill="#ffffff" stroke="var(--teal)" stroke-width="1.5"/>
        <text x="560" y="60" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.mCore)}</text>
        <line x1="16" y1="112" x2="624" y2="112" stroke="var(--border)"/>
        <text x="16" y="134" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.mDevTitle)}</text>
        <rect x="16" y="146" width="164" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <circle cx="98" cy="176" r="14" fill="var(--text)" opacity="0.88"/>
        <path d="M 76 208 C 76 192, 120 192, 120 208" fill="var(--text)" opacity="0.3"/>
        <text x="98" y="226" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(t.mDev1)}</text>
        <text x="98" y="244" text-anchor="middle" fill="var(--muted)" font-size="10">${esc(t.mTag1)}</text>
        <line x1="36" y1="220" x2="160" y2="246" stroke="var(--primary)" stroke-width="2.2"/>
        <rect x="196" y="146" width="164" height="114" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <circle cx="278" cy="176" r="14" fill="var(--muted)" opacity="0.55"/>
        <path d="M 256 208 C 256 192, 300 192, 300 208" fill="var(--muted)" opacity="0.25"/>
        <text x="278" y="226" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(t.mDev2)}</text>
        <text x="278" y="244" text-anchor="middle" fill="var(--muted)" font-size="10">${esc(t.mTag2)}</text>
        <line x1="216" y1="220" x2="340" y2="246" stroke="var(--primary)" stroke-width="2.2"/>
        <line x1="366" y1="204" x2="430" y2="204" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-t)"/>
        <rect x="440" y="146" width="184" height="114" rx="10" fill="rgba(13,148,136,0.14)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="532" cy="178" r="15" fill="var(--teal)"/>
        <text x="532" y="222" text-anchor="middle" fill="var(--teal)" font-size="12" font-weight="700">${esc(t.mSame)}</text>
        <text x="532" y="242" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${esc(t.mSameSub)}</text>
      </svg>
    `;
  }

  if (svgKey === "football") {
    const ball = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#ffffff" stroke="var(--text)" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="2" fill="var(--text)"/>`;
    return `
      <svg viewBox="0 0 640 195" width="100%" role="img" aria-label="${esc(t.f4)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">${esc(t.fHead)}</text>
        <rect x="8" y="28" width="148" height="156" rx="8" fill="rgba(16,185,129,0.06)" stroke="var(--border)"/>
        <line x1="16" y1="126" x2="148" y2="126" stroke="var(--teal)" stroke-width="1.5" opacity="0.5"/>
        <circle cx="62" cy="78" r="14" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
        <text x="62" y="82" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">V1</text>
        <path d="M 78 66 C 118 42, 118 114, 80 90" fill="none" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        ${ball(106, 78)}
        <text x="82" y="150" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(t.f1)}</text>
        <text x="82" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${esc(t.f1s)}</text>
        <rect x="166" y="28" width="148" height="156" rx="8" fill="rgba(16,185,129,0.06)" stroke="var(--border)"/>
        <circle cx="204" cy="84" r="14" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
        <text x="204" y="88" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">V1</text>
        <circle cx="276" cy="84" r="14" fill="rgba(217,119,6,0.18)" stroke="var(--primary)" stroke-width="2"/>
        <text x="276" y="88" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">V2</text>
        <path d="M 220 74 L 258 74" fill="none" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        <path d="M 260 94 L 222 94" fill="none" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        ${ball(240, 64)}
        <text x="240" y="150" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(t.f2)}</text>
        <text x="240" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${esc(t.f2s)}</text>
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
        <text x="398" y="150" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(t.f3)}</text>
        <text x="398" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${esc(t.f3s)}</text>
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
        <text x="557" y="150" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${esc(t.f4)}</text>
        <text x="557" y="168" text-anchor="middle" fill="var(--muted)" font-size="9.5">${esc(t.f4s)}</text>
      </svg>
    `;
  }

  if (svgKey === "dharma") {
    return `
      <svg viewBox="0 0 640 165" width="100%" role="img" aria-label="${esc(t.dCloud)}">
        ${markerDef}
        <circle cx="78" cy="64" r="24" fill="rgba(250,204,21,0.32)" stroke="var(--primary)" stroke-width="2"/>
        <text x="78" y="106" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.dSun)}</text>
        <path d="M 110 64 L 185 64" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-t)"/>
        <path d="M 225 78 C 206 78, 200 54, 218 48 C 224 28, 256 24, 272 40 C 292 34, 314 54, 304 78 Z" fill="rgba(13,148,136,0.18)" stroke="var(--teal)" stroke-width="2"/>
        <text x="256" y="100" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${esc(t.dCloud)}</text>
        ${[228, 246, 264, 282].map(rx => `<line x1="${rx}" y1="108" x2="${rx - 6}" y2="128" stroke="var(--teal)" stroke-width="2" stroke-linecap="round"/>`).join("")}
        <line x1="196" y1="142" x2="316" y2="142" stroke="var(--teal)" stroke-width="2"/>
        <text x="256" y="158" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${esc(t.dGreen)}</text>
        <rect x="342" y="34" width="286" height="92" rx="10" fill="var(--bg-subtle)" stroke="var(--teal)"/>
        <text x="485" y="84" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">${esc(t.dRain)}</text>
      </svg>
    `;
  }

  // ---------- CH 2 ----------
  if (svgKey === "fast") {
    return `
      <svg viewBox="0 0 640 205" width="100%" role="img" aria-label="${esc(t.ch2fTitle)}">
        ${markerDef}
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch2fTitle)}</text>
        <rect x="16" y="34" width="155" height="92" rx="10" fill="rgba(217,119,6,0.10)" stroke="var(--primary)" stroke-width="1.6"/>
        <text x="93" y="66" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${esc(t.ch2fFood)}</text>
        <text x="93" y="92" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="600">${esc(t.ch2fWeak)}</text>
        <line x1="176" y1="80" x2="218" y2="80" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        <rect x="224" y="34" width="190" height="92" rx="10" fill="var(--bg-subtle)" stroke="var(--indigo)" stroke-width="1.8"/>
        <text x="319" y="72" text-anchor="middle" fill="var(--indigo)" font-size="12" font-weight="700">${esc(t.ch2fMind)}</text>
        <text x="319" y="98" text-anchor="middle" fill="var(--text)" font-size="10.5">${esc(t.ch2fObj)}</text>
        <line x1="458" y1="80" x2="420" y2="80" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-t)"/>
        <rect x="462" y="34" width="162" height="92" rx="10" fill="rgba(13,148,136,0.14)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="543" cy="64" r="14" fill="var(--teal)"/>
        <text x="543" y="102" text-anchor="middle" fill="var(--teal)" font-size="10.5" font-weight="700">${esc(t.ch2fObs)}</text>
        <rect x="16" y="142" width="608" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="170" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">${esc(t.ch2fObj)}</text>
      </svg>
    `;
  }

  if (svgKey === "tree") {
    return `
      <svg viewBox="0 0 640 215" width="100%" role="img" aria-label="${esc(t.ch2tTitle)}">
        ${markerDef}
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch2tTitle)}</text>
        <rect x="14" y="32" width="350" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <rect x="86" y="114" width="16" height="46" rx="3" fill="var(--primary)" opacity="0.65"/>
        <circle cx="94" cy="92" r="30" fill="rgba(13,148,136,0.18)" stroke="var(--teal)" stroke-width="2"/>
        <text x="195" y="70" fill="var(--text)" font-size="11" font-weight="600">${esc(t.ch2t1)}</text>
        <text x="195" y="98" fill="var(--text)" font-size="11" font-weight="600">${esc(t.ch2t2)}</text>
        <text x="195" y="126" fill="var(--text)" font-size="11" font-weight="600">${esc(t.ch2t3)}</text>
        <text x="188" y="184" text-anchor="middle" fill="var(--teal)" font-size="12" font-weight="700">${esc(t.ch2tRes)}</text>
        <rect x="380" y="32" width="246" height="170" rx="10" fill="rgba(217,119,6,0.08)" stroke="var(--primary)" stroke-width="1.8"/>
        <path d="M 488 122 C 470 92, 504 52, 504 52 C 504 52, 536 92, 518 122 Z" fill="rgba(220,38,38,0.22)" stroke="var(--primary)" stroke-width="2"/>
        <path d="M 456 80 Q 464 68 456 56 M 548 80 Q 556 68 548 56" fill="none" stroke="var(--primary)" stroke-width="2"/>
        <text x="503" y="148" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${esc(t.ch2hFire)}</text>
        <text x="503" y="176" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${esc(t.ch2hHeat)}</text>
      </svg>
    `;
  }

  if (svgKey === "space") {
    return `
      <svg viewBox="0 0 640 205" width="100%" role="img" aria-label="${esc(t.ch2sSub)}">
        ${markerDef}
        <rect x="14" y="12" width="612" height="84" rx="10" fill="var(--bg-subtle)" stroke="var(--indigo)"/>
        <text x="320" y="34" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch2sSub)}</text>
        <rect x="30" y="46" width="265" height="36" rx="8" fill="var(--bg-elevated)" stroke="var(--teal)"/>
        <text x="162" y="69" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${esc(t.ch2sFull)}</text>
        <line x1="304" y1="64" x2="348" y2="64" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        <rect x="356" y="46" width="252" height="36" rx="8" fill="rgba(220,38,38,0.08)" stroke="var(--primary)"/>
        <text x="482" y="69" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">${esc(t.ch2sMinus)}</text>
        <rect x="14" y="110" width="612" height="82" rx="10" fill="rgba(13,148,136,0.08)" stroke="var(--teal)"/>
        <circle cx="90" cy="151" r="10" fill="var(--teal)"/>
        <ellipse cx="90" cy="127" rx="8" ry="16" fill="rgba(13,148,136,0.28)" stroke="var(--teal)"/>
        <ellipse cx="111" cy="162" rx="16" ry="8" transform="rotate(-28 111 162)" fill="rgba(13,148,136,0.28)" stroke="var(--teal)"/>
        <ellipse cx="69" cy="162" rx="16" ry="8" transform="rotate(28 69 162)" fill="rgba(13,148,136,0.28)" stroke="var(--teal)"/>
        <text x="365" y="142" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">${esc(t.ch2sFan)}</text>
        <text x="365" y="166" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${esc(t.ch2sCoast)}</text>
      </svg>
    `;
  }

  // ---------- CH 3 ----------
  if (svgKey === "onion") {
    return `
      <svg viewBox="0 0 640 210" width="100%" role="img" aria-label="${esc(t.ch3oTitle)}">
        ${markerDef}
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch3oTitle)}</text>
        <circle cx="96" cy="108" r="56" fill="rgba(217,119,6,0.07)" stroke="var(--primary)" stroke-dasharray="4,2"/>
        <circle cx="96" cy="108" r="44" fill="rgba(217,119,6,0.09)" stroke="var(--primary)" stroke-dasharray="3,2"/>
        <circle cx="96" cy="108" r="32" fill="rgba(217,119,6,0.12)" stroke="var(--primary)"/>
        <circle cx="96" cy="108" r="20" fill="rgba(217,119,6,0.16)" stroke="var(--primary)"/>
        <circle cx="96" cy="108" r="9" fill="var(--bg-elevated)" stroke="var(--teal)" stroke-width="2"/>
        <text x="96" y="186" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">${esc(t.ch3oCritic)}</text>
        <line x1="168" y1="108" x2="232" y2="108" stroke="var(--teal)" stroke-width="2.2" marker-end="url(#arr-t)"/>
        <rect x="242" y="42" width="382" height="136" rx="12" fill="rgba(13,148,136,0.11)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="433" cy="84" r="18" fill="rgba(250,204,21,0.3)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="433" cy="84" r="6" fill="var(--teal)"/>
        <text x="433" y="128" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${esc(t.ch3oReply)}</text>
      </svg>
    `;
  }

  if (svgKey === "gold") {
    return `
      <svg viewBox="0 0 640 205" width="100%" role="img" aria-label="${esc(t.ch3gTitle)}">
        ${markerDef}
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch3gTitle)}</text>
        <rect x="200" y="34" width="240" height="42" rx="8" fill="rgba(250,204,21,0.28)" stroke="var(--primary)" stroke-width="2"/>
        <text x="320" y="60" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700">${esc(t.ch3gBar)}</text>
        <path d="M 245 76 L 145 104 M 320 76 L 320 104 M 395 76 L 495 104" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-t)"/>
        <circle cx="145" cy="126" r="18" fill="none" stroke="var(--primary)" stroke-width="4"/>
        <circle cx="320" cy="126" r="22" fill="none" stroke="var(--primary)" stroke-width="3" stroke-dasharray="5,2"/>
        <path d="M 465 126 Q 495 106 525 126" fill="none" stroke="var(--primary)" stroke-width="4"/>
        <text x="320" y="166" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${esc(t.ch3gShapes)}</text>
        <rect x="24" y="176" width="592" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--teal)"/>
        <text x="320" y="193" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch3gUnbox)}</text>
      </svg>
    `;
  }

  if (svgKey === "father") {
    return `
      <svg viewBox="0 0 640 190" width="100%" role="img" aria-label="${esc(t.ch3faTitle)}">
        ${markerDef}
        <text x="320" y="20" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch3faTitle)}</text>
        <rect x="16" y="46" width="185" height="96" rx="10" fill="rgba(99,102,241,0.08)" stroke="var(--indigo)"/>
        <text x="108" y="98" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch3faSon)}</text>
        <line x1="205" y1="94" x2="245" y2="94" stroke="var(--indigo)" stroke-width="2" marker-end="url(#arr-p)"/>
        <rect x="252" y="38" width="136" height="114" rx="12" fill="rgba(13,148,136,0.14)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="320" cy="78" r="16" fill="var(--teal)"/>
        <text x="320" y="122" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${esc(t.ch3faOne)}</text>
        <line x1="435" y1="94" x2="395" y2="94" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        <rect x="440" y="46" width="184" height="96" rx="10" fill="rgba(217,119,6,0.08)" stroke="var(--primary)"/>
        <text x="532" y="98" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch3faGrand)}</text>
      </svg>
    `;
  }

  // ---------- CH 4 ----------
  if (svgKey === "gem") {
    return `
      <svg viewBox="0 0 640 215" width="100%" role="img" aria-label="${esc(t.ch4gTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch4gTitle)}</text>
        <polygon points="320,30 344,50 320,76 296,50" fill="rgba(13,148,136,0.28)" stroke="var(--teal)" stroke-width="2"/>
        <text x="320" y="92" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(t.ch4gGem)}</text>
        <line x1="292" y1="54" x2="128" y2="112" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#arr-t)"/>
        <line x1="320" y1="96" x2="320" y2="114" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arr-p)"/>
        <line x1="348" y1="54" x2="512" y2="112" stroke="var(--indigo)" stroke-width="1.8" marker-end="url(#arr-t)"/>
        <rect x="20" y="116" width="180" height="42" rx="8" fill="rgba(13,148,136,0.12)" stroke="var(--teal)"/>
        <text x="110" y="142" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${esc(t.ch4gJoy)}</text>
        <rect x="230" y="116" width="180" height="42" rx="8" fill="rgba(220,38,38,0.10)" stroke="var(--primary)"/>
        <text x="320" y="142" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${esc(t.ch4gRage)}</text>
        <rect x="440" y="116" width="180" height="42" rx="8" fill="var(--bg-subtle)" stroke="var(--indigo)"/>
        <text x="530" y="142" text-anchor="middle" fill="var(--indigo)" font-size="11.5" font-weight="700">${esc(t.ch4gCalm)}</text>
        <rect x="20" y="172" width="600" height="32" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="193" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="600">${esc(t.ch4gSapta)}</text>
      </svg>
    `;
  }

  if (svgKey === "twopots") {
    return `
      <svg viewBox="0 0 640 215" width="100%" role="img" aria-label="${esc(t.ch4pTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch4pTitle)}</text>
        <rect x="16" y="34" width="296" height="118" rx="10" fill="rgba(220,38,38,0.06)" stroke="var(--primary)"/>
        <path d="M 60 66 L 54 114 Q 76 126 98 114 L 92 66 Z" fill="rgba(217,119,6,0.22)" stroke="var(--primary)" stroke-width="2"/>
        <text x="206" y="76" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch4pA1)}</text>
        <text x="206" y="106" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${esc(t.ch4pA2)}</text>
        <rect x="328" y="34" width="296" height="118" rx="10" fill="rgba(13,148,136,0.08)" stroke="var(--teal)"/>
        <circle cx="378" cy="90" r="22" fill="none" stroke="var(--teal)" stroke-width="2" stroke-dasharray="3,2"/>
        <text x="506" y="76" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch4pB1)}</text>
        <text x="506" y="106" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${esc(t.ch4pB2)}</text>
        <rect x="16" y="164" width="608" height="38" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="188" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${esc(t.ch4pFoot)}</text>
      </svg>
    `;
  }

  if (svgKey === "cascade") {
    const st = t.ch4cSteps || ["1","2","3","4"];
    return `
      <svg viewBox="0 0 640 205" width="100%" role="img" aria-label="${esc(t.ch4cTitle)}">
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch4cTitle)}</text>
        <polyline points="42,56 155,56 155,86 285,86 285,116 420,116 420,146 585,146" fill="none" stroke="var(--muted)" stroke-width="2.4"/>
        <circle cx="96" cy="44" r="10" fill="var(--teal)"/>
        <text x="96" y="74" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(st[0])}</text>
        <circle cx="220" cy="74" r="12" fill="var(--indigo)"/>
        <text x="220" y="104" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(st[1])}</text>
        <circle cx="352" cy="102" r="14" fill="var(--primary)"/>
        <text x="352" y="134" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(st[2])}</text>
        <circle cx="496" cy="128" r="17" fill="#dc2626"/>
        <text x="496" y="166" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">${esc(st[3])}</text>
        <rect x="20" y="174" width="600" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="191" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="600">${esc(t.ch4cGrain)}</text>
      </svg>
    `;
  }

  // ---------- CH 5 ----------
  if (svgKey === "potspace") {
    return `
      <svg viewBox="0 0 640 210" width="100%" role="img" aria-label="${esc(t.ch5pTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch5pTitle)}</text>
        <rect x="20" y="28" width="600" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--teal)"/>
        <text x="320" y="51" text-anchor="middle" fill="var(--teal)" font-size="11.5" font-weight="700">${esc(t.ch5pSense)}</text>
        <rect x="20" y="76" width="290" height="122" rx="10" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.8"/>
        <path d="M 78 96 L 72 152 Q 108 166 144 152 L 138 96" fill="none" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="108" y="130" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">Air OK!</text>
        <text x="165" y="184" text-anchor="middle" fill="var(--teal)" font-size="10.5" font-weight="700">${esc(t.ch5pUpa)}</text>
        <rect x="330" y="76" width="290" height="122" rx="10" fill="rgba(220,38,38,0.06)" stroke="var(--primary)" stroke-width="1.8"/>
        <rect x="425" y="96" width="100" height="58" rx="6" fill="rgba(220,38,38,0.28)" stroke="var(--primary)" stroke-width="2"/>
        <text x="475" y="184" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${esc(t.ch5pVis)}</text>
      </svg>
    `;
  }

  if (svgKey === "ocean") {
    return `
      <svg viewBox="0 0 640 195" width="100%" role="img" aria-label="${esc(t.ch5oTitle)}">
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch5oTitle)}</text>
        <rect x="16" y="34" width="350" height="148" rx="10" fill="rgba(13,148,136,0.08)" stroke="var(--teal)"/>
        <path d="M 32 84 Q 72 52 112 84 T 192 84 T 272 84 T 350 84 L 350 132 L 32 132 Z" fill="rgba(13,148,136,0.22)" stroke="var(--teal)" stroke-width="2"/>
        <text x="191" y="162" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch5oWave)}</text>
        <rect x="382" y="34" width="242" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--primary)"/>
        <ellipse cx="503" cy="84" rx="34" ry="20" fill="none" stroke="var(--primary)" stroke-width="3"/>
        <circle cx="503" cy="104" r="6" fill="var(--teal)"/>
        <text x="503" y="146" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${esc(t.ch5oNeck)}</text>
      </svg>
    `;
  }

  // ---------- CH 6 PART 1 ----------
  if (svgKey === "canvas") {
    const cs = t.ch61cSteps || ["1","2","3","4"];
    const gr = t.ch61cGrid || ["1","2","3","4"];
    return `
      <svg viewBox="0 0 640 225" width="100%" role="img" aria-label="${esc(t.ch61cTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch61cTitle)}</text>
        ${cs.map((lbl, idx) => {
          const x = 16 + idx * 156;
          return `
            <rect x="${x}" y="30" width="142" height="58" rx="8" fill="${idx === 0 ? "var(--bg-elevated)" : idx === 3 ? "rgba(217,119,6,0.15)" : "var(--bg-subtle)"}" stroke="${idx === 0 ? "var(--teal)" : "var(--border)"}" stroke-width="${idx === 0 ? "2" : "1.4"}"/>
            <text x="${x + 71}" y="63" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(lbl)}</text>
          `;
        }).join("")}
        <rect x="16" y="106" width="296" height="50" rx="8" fill="rgba(13,148,136,0.10)" stroke="var(--teal)"/>
        <text x="164" y="135" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(gr[0])}</text>
        <rect x="328" y="106" width="296" height="50" rx="8" fill="rgba(99,102,241,0.10)" stroke="var(--indigo)"/>
        <text x="476" y="135" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(gr[1])}</text>
        <rect x="16" y="166" width="296" height="50" rx="8" fill="rgba(13,148,136,0.16)" stroke="var(--teal)" stroke-width="1.8"/>
        <text x="164" y="195" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(gr[2])}</text>
        <rect x="328" y="166" width="296" height="50" rx="8" fill="rgba(220,38,38,0.08)" stroke="var(--primary)"/>
        <text x="476" y="195" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(gr[3])}</text>
      </svg>
    `;
  }

  if (svgKey === "rope") {
    return `
      <svg viewBox="0 0 640 195" width="100%" role="img" aria-label="${esc(t.ch61rTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch61rTitle)}</text>
        <rect x="16" y="34" width="190" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="111" y="78" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">${esc(t.ch61rHide)}</text>
        <line x1="210" y1="74" x2="230" y2="74" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        <rect x="234" y="34" width="190" height="80" rx="8" fill="rgba(220,38,38,0.08)" stroke="var(--primary)"/>
        <text x="329" y="78" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch61rProj)}</text>
        <line x1="428" y1="74" x2="448" y2="74" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-t)"/>
        <rect x="452" y="34" width="172" height="80" rx="8" fill="rgba(13,148,136,0.14)" stroke="var(--teal)" stroke-width="2"/>
        <text x="538" y="78" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch61rLight)}</text>
        <rect x="16" y="130" width="608" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--teal)"/>
        <line x1="42" y1="156" x2="118" y2="156" stroke="var(--teal)" stroke-width="2.4" marker-end="url(#arr-t)"/>
        <text x="370" y="160" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="600">${esc(t.ch61rArr)}</text>
      </svg>
    `;
  }

  if (svgKey === "frames") {
    return `
      <svg viewBox="0 0 640 185" width="100%" role="img" aria-label="${esc(t.ch61fTitle)}">
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch61fTitle)}</text>
        <rect x="24" y="34" width="592" height="84" rx="10" fill="rgba(13,148,136,0.10)" stroke="var(--teal)" stroke-width="2"/>
        <rect x="44" y="48" width="146" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)"/>
        <rect x="206" y="48" width="146" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)"/>
        <rect x="368" y="48" width="146" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)"/>
        <text x="320" y="80" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${esc(t.ch61fStrip)}</text>
        <rect x="24" y="132" width="592" height="38" rx="8" fill="var(--bg-subtle)" stroke="var(--primary)"/>
        <text x="320" y="156" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="600">${esc(t.ch61fNote)}</text>
      </svg>
    `;
  }

  // ---------- CH 6 PART 2 ----------
  if (svgKey === "mayalenses") {
    return `
      <svg viewBox="0 0 640 185" width="100%" role="img" aria-label="${esc(t.ch62mTitle)}">
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch62mTitle)}</text>
        <rect x="16" y="36" width="194" height="132" rx="10" fill="rgba(217,119,6,0.08)" stroke="var(--primary)"/>
        <text x="113" y="106" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(t.ch62m1)}</text>
        <rect x="223" y="36" width="194" height="132" rx="10" fill="rgba(99,102,241,0.08)" stroke="var(--indigo)"/>
        <text x="320" y="106" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch62m2)}</text>
        <rect x="430" y="36" width="194" height="132" rx="10" fill="rgba(13,148,136,0.12)" stroke="var(--teal)" stroke-width="2"/>
        <text x="527" y="106" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch62m3)}</text>
      </svg>
    `;
  }

  if (svgKey === "threads") {
    return `
      <svg viewBox="0 0 640 190" width="100%" role="img" aria-label="${esc(t.ch62tTitle)}">
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch62tTitle)}</text>
        <rect x="16" y="34" width="194" height="140" rx="10" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <circle cx="62" cy="108" r="6" fill="var(--primary)"/>
        <circle cx="152" cy="88" r="32" fill="rgba(13,148,136,0.18)" stroke="var(--teal)"/>
        <text x="113" y="154" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(t.ch62tSeed)}</text>
        <rect x="223" y="34" width="194" height="140" rx="10" fill="rgba(99,102,241,0.08)" stroke="var(--indigo)"/>
        ${[282, 320, 358].map(dx => `<circle cx="${dx}" cy="92" r="14" fill="rgba(99,102,241,0.22)" stroke="var(--indigo)"/>`).join("")}
        <text x="320" y="154" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch62tDew)}</text>
        <rect x="430" y="34" width="194" height="140" rx="10" fill="rgba(13,148,136,0.10)" stroke="var(--teal)" stroke-width="1.8"/>
        ${[52, 72, 92, 112].map(y => `<line x1="462" y1="${y}" x2="592" y2="${y}" stroke="var(--teal)" stroke-width="1.5"/>`).join("")}
        ${[482, 512, 542, 572].map(x => `<line x1="${x}" y1="46" x2="${x}" y2="120" stroke="var(--teal)" stroke-width="1.5"/>`).join("")}
        <text x="527" y="154" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch62tCloth)}</text>
      </svg>
    `;
  }

  // ---------- CH 7: TRIPTI DEEPA ----------
  if (svgKey === "tenthman") {
    return `
      <svg viewBox="0 0 640 215" width="100%" role="img" aria-label="${esc(t.ch7mTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch7mTitle)}</text>
        <rect x="16" y="30" width="608" height="76" rx="10" fill="rgba(13,148,136,0.06)" stroke="var(--border)"/>
        ${[0,1,2,3,4,5,6,7,8].map(i => `
          <circle cx="${46 + i * 44}" cy="56" r="10" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="1.6"/>
          <text x="${46 + i * 44}" y="60" text-anchor="middle" fill="var(--indigo)" font-size="9.5" font-weight="700">${i + 1}</text>
        `).join("")}
        <circle cx="525" cy="56" r="16" fill="rgba(180,83,9,0.16)" stroke="var(--primary)" stroke-width="2.2"/>
        <text x="525" y="60" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${esc(t.ch7mYou)}</text>
        <text x="320" y="94" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${esc(t.ch7mCount)}</text>
        ${(t.ch7mStages || []).map((st, idx) => {
          const x = 16 + idx * 154;
          const isFinal = idx === 3;
          return `
            <rect x="${x}" y="122" width="144" height="74" rx="9" fill="${isFinal ? "rgba(13,148,136,0.14)" : "var(--bg-subtle)"}" stroke="${isFinal ? "var(--teal)" : "var(--border)"}" stroke-width="${isFinal ? "2" : "1.2"}"/>
            <text x="${x + 72}" y="162" text-anchor="middle" fill="${isFinal ? "var(--teal)" : "var(--text)"}" font-size="10" font-weight="700">${esc(st)}</text>
          `;
        }).join("")}
      </svg>
    `;
  }

  if (svgKey === "sevenstages") {
    return `
      <svg viewBox="0 0 640 190" width="100%" role="img" aria-label="${esc(t.ch7sTitle)}">
        ${markerDef}
        <text x="320" y="20" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch7sTitle)}</text>
        <rect x="18" y="38" width="278" height="132" rx="10" fill="rgba(159,18,57,0.06)" stroke="var(--rose)" stroke-width="1.5"/>
        <text x="157" y="64" text-anchor="middle" fill="var(--rose)" font-size="11" font-weight="700">${esc(t.ch7sBindHead)}</text>
        <text x="157" y="106" text-anchor="middle" fill="var(--text)" font-size="10.5">${esc(t.ch7sBindSub)}</text>
        <text x="157" y="144" text-anchor="middle" fill="var(--muted)" font-size="10">${esc(t.ch7sBind)}</text>
        <line x1="300" y1="104" x2="340" y2="104" stroke="var(--teal)" stroke-width="2.4" marker-end="url(#arr-t)"/>
        <rect x="346" y="38" width="276" height="132" rx="10" fill="rgba(13,148,136,0.10)" stroke="var(--teal)" stroke-width="2"/>
        <text x="484" y="64" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch7sFreeHead)}</text>
        <text x="484" y="106" text-anchor="middle" fill="var(--text)" font-size="10.5">${esc(t.ch7sFreeSub)}</text>
        <text x="484" y="144" text-anchor="middle" fill="var(--teal)" font-size="10" font-weight="600">${esc(t.ch7sFree)}</text>
      </svg>
    `;
  }

  // ---------- CH 10: NATAKA DEEPA ----------
  if (svgKey === "stagelamp") {
    return `
      <svg viewBox="0 0 640 240" width="100%" role="img" aria-label="${esc(t.ch10lTitle)}">
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch10lTitle)}</text>
        <text x="320" y="38" text-anchor="middle" fill="var(--primary)" font-size="10.5" font-weight="700">${esc(t.ch10lLamp)}</text>
        <circle cx="320" cy="70" r="24" fill="rgba(245,158,11,0.25)" stroke="var(--primary)" stroke-width="2.4"/>
        <text x="320" y="74" text-anchor="middle" fill="var(--primary)" font-size="10" font-weight="700">${esc(t.ch10lBadge)}</text>
        <line x1="300" y1="88" x2="120" y2="136" stroke="var(--primary)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="320" y1="94" x2="320" y2="136" stroke="var(--primary)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="340" y1="88" x2="520" y2="136" stroke="var(--primary)" stroke-width="1.5" stroke-dasharray="4,3"/>
        <rect x="20" y="136" width="184" height="52" rx="9" fill="var(--indigo-soft)" stroke="var(--indigo)"/>
        <text x="112" y="166" text-anchor="middle" fill="var(--indigo)" font-size="10.5" font-weight="700">${esc(t.ch10lKing)}</text>
        <rect x="228" y="136" width="184" height="52" rx="9" fill="rgba(245,158,11,0.1)" stroke="var(--primary)"/>
        <text x="320" y="166" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(t.ch10lDancer)}</text>
        <rect x="436" y="136" width="184" height="52" rx="9" fill="rgba(13,148,136,0.1)" stroke="var(--teal)"/>
        <text x="528" y="166" text-anchor="middle" fill="var(--teal)" font-size="10" font-weight="700">${esc(t.ch10lCrowd)}</text>
        <rect x="20" y="202" width="600" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="219" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600">${esc(t.ch10lNote)}</text>
      </svg>
    `;
  }

  if (svgKey === "showtimes") {
    return `
      <svg viewBox="0 0 640 190" width="100%" role="img" aria-label="${esc(t.ch10tTitle)}">
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch10tTitle)}</text>
        <rect x="18" y="34" width="192" height="104" rx="10" fill="rgba(245,158,11,0.09)" stroke="var(--primary)"/>
        <text x="114" y="88" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(t.ch10tWake)}</text>
        <rect x="224" y="34" width="192" height="104" rx="10" fill="var(--indigo-soft)" stroke="var(--indigo)"/>
        <text x="320" y="88" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch10tDream)}</text>
        <rect x="430" y="34" width="192" height="104" rx="10" fill="rgba(13,148,136,0.10)" stroke="var(--teal)" stroke-width="1.8"/>
        <text x="526" y="88" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch10tSleep)}</text>
        <rect x="18" y="148" width="604" height="30" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="167" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">${esc(t.ch10tBottom)}</text>
      </svg>
    `;
  }

  // ---------- CH 11: YOGANANDA ----------
  if (svgKey === "threejoys") {
    return `
      <svg viewBox="0 0 640 225" width="100%" role="img" aria-label="${esc(t.ch11jTitle)}">
        ${markerDef}
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch11jTitle)}</text>
        <rect x="170" y="32" width="300" height="44" rx="10" fill="rgba(245,158,11,0.16)" stroke="var(--primary)" stroke-width="2"/>
        <text x="320" y="58" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">${esc(t.ch11jSun)}</text>
        <line x1="250" y1="76" x2="165" y2="114" stroke="var(--teal)" stroke-width="2" marker-end="url(#arr-t)"/>
        <line x1="390" y1="76" x2="475" y2="114" stroke="var(--primary)" stroke-width="2" marker-end="url(#arr-p)"/>
        <rect x="20" y="118" width="286" height="58" rx="10" fill="rgba(13,148,136,0.12)" stroke="var(--teal)" stroke-width="1.8"/>
        <text x="163" y="151" text-anchor="middle" fill="var(--teal)" font-size="11" font-weight="700">${esc(t.ch11jVas)}</text>
        <rect x="334" y="118" width="286" height="58" rx="10" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="1.8"/>
        <text x="477" y="151" text-anchor="middle" fill="var(--indigo)" font-size="11" font-weight="700">${esc(t.ch11jVis)}</text>
        <rect x="20" y="186" width="600" height="28" rx="8" fill="var(--bg-subtle)" stroke="var(--border)"/>
        <text x="320" y="204" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="600">${esc(t.ch11jNote)}</text>
      </svg>
    `;
  }

  if (svgKey === "stillpond") {
    return `
      <svg viewBox="0 0 640 190" width="100%" role="img" aria-label="${esc(t.ch11pTitle)}">
        <text x="320" y="18" text-anchor="middle" fill="var(--primary)" font-size="11" font-weight="700">${esc(t.ch11pTitle)}</text>
        <rect x="18" y="34" width="290" height="136" rx="10" fill="rgba(159,18,57,0.06)" stroke="var(--rose)"/>
        <path d="M 48 92 Q 78 72, 108 92 T 168 92 T 228 92 T 278 92" fill="none" stroke="var(--rose)" stroke-width="2.2"/>
        <path d="M 58 112 Q 88 92, 118 112 T 178 112 T 238 112" fill="none" stroke="var(--rose)" stroke-width="1.8" opacity="0.65"/>
        <text x="163" y="150" text-anchor="middle" fill="var(--rose)" font-size="10" font-weight="700">${esc(t.ch11pChoppy)}</text>
        <rect x="332" y="34" width="290" height="136" rx="10" fill="rgba(13,148,136,0.12)" stroke="var(--teal)" stroke-width="2"/>
        <circle cx="477" cy="76" r="18" fill="rgba(245,158,11,0.3)" stroke="var(--primary)" stroke-width="2"/>
        <line x1="368" y1="112" x2="586" y2="112" stroke="var(--teal)" stroke-width="2.2"/>
        <text x="477" y="150" text-anchor="middle" fill="var(--teal)" font-size="10" font-weight="700">${esc(t.ch11pCalm)}</text>
      </svg>
    `;
  }

  return "";
};
