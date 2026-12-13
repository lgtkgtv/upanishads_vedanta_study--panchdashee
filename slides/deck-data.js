window.PANCHADASHI_DECK = [
  {
    id: 1,
    pillar: "sat",
    hudNode: null,
    time: "00:00",
    beatLabel: "Hook",
    eyebrow: "PROLOGUE · THE CONSTANT SCREEN",
    title: "Panchadashi Explained: <em>One Map</em>",
    subtitle: "What survives waking, dream, and deep sleep—and passes the test of logic?",
    retentionNote: "Spatial contrast hook: 3 states appear and vanish, while 1 unbroken horizontal line remains steady.",
    sourceBasis: "Book 1 (Tattwa Viveka), vv. 1.3–1.7",
    narration: "Every night, something quietly extraordinary happens to your identity. While dreaming, your waking body and bedroom disappear completely. Hours later, in deep dreamless sleep, even your thoughts and fears turn off. Yet the moment you wake up, you remember with total certainty: 'I slept happily, and I knew nothing.' Notice the paradox: how can you remember an experience of 'knowing nothing' unless a silent witness remained lit inside that darkness? Today, we walk through one of India's sharpest philosophical texts—Swami Vidyaranya's 14th-century Panchadashi—keeping strictly what stands up to clear logic, mapping all its insights onto a single visual diagram you will still remember tomorrow.",
    renderBody: () => `
      <div class="slide-hero-bg" style="background-image:url('assets/slide01_three_states.jpg');"></div>
      <div class="slide-hero-vignette"></div>
      <div style="position:relative; z-index:4; max-width:650px; margin-top:0.5rem;">
        <p class="slide-lead" style="font-size:1.18rem; line-height:1.55;">
          Your body vanished in last night's dream.<br/>
          Even your thoughts vanished in deep sleep.<br/>
          Yet someone woke up saying: <em>"I knew nothing."</em>
        </p>
        <div class="editorial-callout" style="max-width:560px;">
          <strong>Central Inquiry</strong>
          How does a 15-book Vedantic classic isolate what is logically invariant underneath waking, dream, and mental suffering?
        </div>
      </div>
    `
  },
  {
    id: 2,
    pillar: "sat",
    hudNode: null,
    time: "01:00",
    beatLabel: "Context & Rules",
    eyebrow: "PROLOGUE · CONTEXT & LOGICAL FILTER",
    title: "What <em>Panchadashi</em> Is—And Our Ground Rules",
    subtitle: "Separating clear philosophy of mind from 14th-century cultural limits.",
    retentionNote: "Builds trust early by stating both what this talk keeps and what we examine critically.",
    sourceBasis: "14th-c. Vijayanagara (~1334–1386 CE); Swami Vidyaranya's Original Sanskrit Verses (Chs. 1–6 & 15-Chapter Map)",
    narration: "Written in 14th-century Vijayanagara by Swami Vidyaranya—'Panchadashi' simply means 'the fifteen chapters.' Across Vidyaranya's original Sanskrit verses, timeless insights into the mind sit alongside 14th-century social ideas and harsh debate attacks. So before we begin, here are our four promises: first, one clear staircase map before any Sanskrit terms. Second, we keep only ideas that pass clear reason and daily observation. Third, we compare those claims honestly with modern psychology. And fourth, we openly mark the line where practical evidence ends and personal inquiry begins.",
    renderBody: () => `
      <div class="slide-split art-left">
        <div class="art-frame">
          <img src="assets/slide02_manuscript.jpg" alt="Antique palm-leaf manuscript beside brass lamp" />
          <div class="art-caption">14th-century Vijayanagara Advaita Vedanta synthesis (1,571 classical verses).</div>
        </div>
        <div>
          <p class="slide-lead">Four promises for a clear, honest walkthrough:</p>
          <div class="card-grid-2">
            <div class="doc-card">
              <h4>1. One Coherent Map</h4>
              <p>See how the whole treatise fits together before unpacking technical terms.</p>
            </div>
            <div class="doc-card">
              <h4>2. Clear Logic First</h4>
              <p>Keep arguments that pass daily tests and avoid endless-chain traps.</p>
            </div>
            <div class="doc-card">
              <h4>3. Science Bridge</h4>
              <p>Compare ancient insights fairly with modern psychology and brain science.</p>
            </div>
            <div class="doc-card">
              <h4>4. Honest Review</h4>
              <p>Plainly mark scripture-only leaps, harsh debate attacks, and 14th-century limits.</p>
            </div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 3,
    pillar: "sat",
    hudNode: null,
    time: "02:00",
    beatLabel: "Master Map",
    eyebrow: "ARCHITECTURE · THE WHOLE SHAPE FIRST",
    title: "Master Map: 15 Chapters in <em>Three Flights</em>",
    subtitle: "Panchadashi climbs from Existence (Sat), to Awareness (Chit), to Freedom (Ananda).",
    retentionNote: "Macro-scaffold before micro-details: gives viewers a visual 'handrail' tracked by the HUD across Slides 4–17.",
    sourceBasis: "Part 1 (Viveka, Books 1–5), Part 2 (Deepa, Books 6–10), Part 3 (Ananda, Books 11–15)",
    narration: "To remember a big book, learn the structure first. Panchadashi arranges its 15 Sanskrit chapters into three flights of five: Sat (Being), Chit (Awareness), and Ananda (Peace). Flight One, Sat—Reality—uses clear logic across Chapters 1 to 5 to separate what is steady from changing labels. Flight Two, Chit—Awareness—lights the lamp in Chapter 6, Chitra Deepa, using the painted-cloth picture to explain mind, appearance, and rival schools. Flight Three, Ananda, explores steady inner freedom in Chapters 11 to 15. Keep your eyes on the top-right mini-map across our slides: our deep dive focuses on Chapters 1 through 6—the logical foundation of Swami Vidyaranya's original text.",
    renderBody: () => `
      <div class="svg-stage-box" style="padding:0.9rem 1.1rem;">
        <svg viewBox="0 0 880 300" width="100%" style="max-height:310px;">
          <!-- Flight 1: SAT (Gold) -->
          <rect x="20" y="195" width="255" height="86" rx="8" fill="rgba(212,155,56,0.12)" stroke="#9e540c" stroke-width="1.8"/>
          <text x="36" y="218" fill="#9e540c" font-size="11" font-weight="700" letter-spacing="1.4">FLIGHT 1 · SAT (सत् · REALITY)</text>
          <text x="36" y="240" fill="#211509" font-size="15" font-weight="700">Books 1–4 · Vivekās</text>
          <text x="36" y="262" fill="#6b533b" font-size="11.5">1 Reality · 2 Elements · 3 Sheaths · 4 Duality</text>

          <!-- Arrow 1->2 -->
          <path d="M 278 215 L 312 165" stroke="#6b533b" stroke-width="1.5" stroke-dasharray="4,3"/>

          <!-- Flight 2: CHIT (Terracotta) -->
          <rect x="312" y="106" width="265" height="92" rx="8" fill="rgba(200,109,68,0.14)" stroke="#a63d20" stroke-width="1.8"/>
          <text x="328" y="129" fill="#a63d20" font-size="11" font-weight="700" letter-spacing="1.4">FLIGHT 2 · CHIT (चित् · AWARENESS)</text>
          <text x="328" y="152" fill="#211509" font-size="15" font-weight="700">Book 6 · Chitra Deepa (चित्रदीप)</text>
          <text x="328" y="174" fill="#6b533b" font-size="11.5">Canvas, 4-Fold Sky, 7 Rivals, &amp; Books 7–10</text>

          <!-- Arrow 2->3 -->
          <path d="M 580 125 L 614 75" stroke="#6b533b" stroke-width="1.5" stroke-dasharray="4,3"/>

          <!-- Flight 3: ANANDA (Sage Teal) -->
          <rect x="614" y="18" width="246" height="96" rx="8" fill="rgba(79,157,140,0.14)" stroke="#236b5e" stroke-width="1.8"/>
          <text x="630" y="41" fill="#236b5e" font-size="11" font-weight="700" letter-spacing="1.4">FLIGHT 3 · ANANDA (आनन्द · UNITY)</text>
          <text x="630" y="64" fill="#211509" font-size="15" font-weight="700">Book 5 + Practice &amp; Critiques</text>
          <text x="630" y="86" fill="#6b533b" font-size="11.5">4 Mahāvākyas + Science + Books 11–15</text>

          <!-- Baseline floor annotation -->
          <text x="36" y="48" fill="#6b533b" font-size="12">Deep-dive original Sanskrit chapters covered in full:</text>
          <text x="36" y="68" fill="#211509" font-size="13.5" font-weight="600">Swami Vidyaranya's Chapters 1–6 (Verses in Full)</text>
          <text x="36" y="88" fill="#6b533b" font-size="11.5">(Chapters 7–15 mapped at overview level so the full 15-chapter journey stays clear.)</text>
        </svg>
      </div>
    `
  },
  {
    id: 4,
    pillar: "sat",
    hudNode: "b1",
    time: "03:30",
    beatLabel: "Book 1 · Invariance",
    eyebrow: "FLIGHT 1 · BOOK 1 (TATTWA VIVEKA तत्त्वविवेक)",
    title: "The Three-State Invariance Test (<em>Anvaya-Vyatireka</em> अन्वय-व्यतिरेक)",
    subtitle: "What comes and goes across waking and sleep cannot be your essential self.",
    retentionNote: "Turns metaphysics into an empirical table you can verify every morning—plus transparently flags where Book 1 leans on sage testimony.",
    sourceBasis: "Chapter 1, vv. 1.3–1.7 & 1.37–1.42",
    narration: "Book One opens with a remarkably clean logical rule called Anvaya-Vyatireka: presence-and-absence testing. Ask yourself what stays present across every state of consciousness. In waking, you experience a solid body and external room. In dreaming, your body and room disappear, yet thoughts remain. In deep sleep, even anxious thoughts vanish—yet memory shows waking awareness never fully switched off. Therefore, fluctuating objects cannot be your invariant Self. Now, here is a fair logical pause: in verse 1.41, the text adds a fourth mystical state, Turiya, to claim ignorance vanishes—while admitting ordinary people haven't verified it and take sages' words on trust. Notice how the 3-state observation already stands firmly on its own!",
    renderBody: () => `
      <div class="svg-stage-box">
        <table class="slide-matrix">
          <thead>
            <tr>
              <th>Component of Experience</th>
              <th>Waking (जाग्रत्)</th>
              <th>Dream (स्वप्न)</th>
              <th>Deep Sleep (सुषुप्ति)</th>
              <th>Logical Verdict</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Physical Body &amp; External World</strong></td>
              <td class="pill-yes">Present</td>
              <td class="pill-no">Absent</td>
              <td class="pill-no">Absent</td>
              <td>Variable (<em>Vyatireka</em>)</td>
            </tr>
            <tr>
              <td><strong>Mind, Emotions &amp; Thoughts</strong></td>
              <td class="pill-yes">Present</td>
              <td class="pill-yes">Present</td>
              <td class="pill-no">Absent</td>
              <td>Variable (<em>Vyatireka</em>)</td>
            </tr>
            <tr>
              <td><strong>Witnessing Awareness (<em>Sākṣī</em> साक्षी)</strong></td>
              <td class="pill-yes">Present</td>
              <td class="pill-yes">Present</td>
              <td class="pill-yes">Inferred ("I knew nothing")</td>
              <td><span style="color:#9e540c; font-weight:700;">Invariant (<em>Anvaya</em>)</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="caution-callout">
        <strong>Logical Boundary Flagged (v. 1.41)</strong>
        To remove even deep sleep's quiet dullness, Chapter 1 points to a 4th state (<em>Turīya</em> तुरीय) beyond ordinary experience, relying on realized sages' words. Yet the 3-state observation above already holds on its own without any leap of faith.
      </div>
    `
  },
  {
    id: 5,
    pillar: "sat",
    hudNode: "b1",
    time: "04:45",
    beatLabel: "Book 1 · Pratibandha",
    eyebrow: "FLIGHT 1 · BOOK 1 · OBSTRUCTION (PRATIBANDHA प्रतिबन्ध)",
    title: "Why Peace Feels Blocked: <em>Noise Over Signal</em>",
    subtitle: "Mental noise doesn't erase inner stability—it drowns it out and creates a counter-feeling of lack.",
    retentionNote: "One visual analogy (100 noisy voices drowning 1 quiet voice) makes Pratibandha unforgettable.",
    sourceBasis: "Book 1, vv. 1.11–1.14 (Chanting Chorus illustration)",
    narration: "Wait—if steady awareness is already here, why do we so often feel restless or incomplete? Book One introduces a sharp psychological mechanism called Pratibandha, meaning double-action obstruction. Think of a father watching his young son sing inside a choir of a hundred loud children. He sees his son's lips moving, so he knows the boy is singing—yet all he hears is the thunder of the chorus. In the same way, quiet contentment isn't absent; noisy cravings—'I need this approval, I fear losing that'—flood your attention, drowning out signal with noise and generating a contrary feeling of lack.",
    renderBody: () => `
      <div class="slide-split">
        <div>
          <p class="slide-lead">
            <strong>Pratibandha (प्रतिबन्ध)</strong> does two things at once (vv. 1.13–1.14):
          </p>
          <ul class="slide-points">
            <li><strong>Suppresses signal (<em>Nirasya</em>):</strong> Quiet baseline contentment drops out of notice.</li>
            <li><strong>Generates opposite feeling (<em>Viruddhasya</em>):</strong> Produces an active sense of "Something is missing!"</li>
          </ul>
          <div class="editorial-callout">
            <strong>Remember This Image</strong>
            One boy's singing isn't gone—it's drowned out by 100 louder voices in the same room.
          </div>
        </div>
        <div class="svg-stage-box">
          <svg viewBox="0 0 380 220" width="100%">
            <text x="14" y="24" fill="#9e540c" font-size="10.5" font-weight="700" letter-spacing="1.2">SIGNAL vs. EGO-NOISE</text>
            <!-- Smooth underlying signal -->
            <path d="M 15 110 Q 55 75, 95 110 T 175 110 T 255 110 T 365 110" fill="none" stroke="#9e540c" stroke-width="3"/>
            <text x="15" y="148" fill="#9e540c" font-size="10.5">Steady Signal (Quiet Awareness)</text>
            <!-- Jagged noise wave overlay -->
            <path d="M 15 108 L 30 58 L 45 152 L 62 42 L 78 164 L 94 55 L 112 150 L 130 48 L 146 168 L 165 62 L 182 148 L 198 38 L 216 158 L 234 52 L 252 162 L 268 45 L 286 150 L 304 60 L 322 158 L 340 50 L 365 108" fill="none" stroke="#a63d20" stroke-width="1.6" opacity="0.85"/>
            <text x="15" y="196" fill="#a63d20" font-size="10.5">Loud Craving &amp; Worry Chorus ("Not enough yet!")</text>
          </svg>
        </div>
      </div>
    `
  },
  {
    id: 6,
    pillar: "sat",
    hudNode: "b1",
    time: "05:45",
    beatLabel: "Book 1 · Logic v. 1.50",
    eyebrow: "FLIGHT 1 · CHAPTER 1 · EVERYDAY LOGIC PUZZLE (VERSE 1.50)",
    title: "Four Endless-Chain Traps: <em>Football Passing Logic</em>",
    subtitle: "If every basic thing must depend on properties (which themselves need properties), explanation loops or runs forever.",
    retentionNote: "Four simple dot-and-arrow diagrams + the football passing picture make Panchadashi's hardest verse easy to grasp.",
    sourceBasis: "Chapter 1, v. 1.50 (Four Logical Traps · Compared to Bradley's Endless Chain)",
    narration: "Here is the most famous logic puzzle in Panchadashi: verse 1.50. A critic objects: 'You cannot have an attribute-free reality! Everything real must carry properties.' Vidyaranya turns that objection upside down. Suppose basic Reality needs Property V1 to exist—then what holds V1 up? You would need another helper property, which needs another base behind it! Think of football practice. One player passing to his own foot? Self-dependence. Two passing only to each other? Mutual dependence. Three in a triangle? A closed circle. An endless line of players passing forward forever? An infinite chain with no solid ground. So deepest reality cannot depend on an endless stack of labels—a point echoed centuries later by philosopher F.H. Bradley.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="display:flex; align-items:center; gap:0.9rem;">
          <svg viewBox="0 0 90 70" width="90" height="70" style="flex-shrink:0;">
            <circle cx="35" cy="36" r="14" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="35" y="40" text-anchor="middle" fill="#211509" font-size="11" font-weight="700">V1</text>
            <path d="M 48 25 C 74 8, 74 62, 48 45" fill="none" stroke="#a63d20" stroke-width="2"/>
          </svg>
          <div>
            <h4>1. Self-Dependence (<em>Ātmā-Āśraya</em>)</h4>
            <p>1 player passes foot-to-foot: V1 rests on itself.</p>
          </div>
        </div>
        <div class="doc-card" style="display:flex; align-items:center; gap:0.9rem;">
          <svg viewBox="0 0 90 70" width="90" height="70" style="flex-shrink:0;">
            <circle cx="22" cy="36" r="12" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="22" y="40" text-anchor="middle" fill="#211509" font-size="10" font-weight="700">V1</text>
            <circle cx="68" cy="36" r="12" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="68" y="40" text-anchor="middle" fill="#211509" font-size="10" font-weight="700">V2</text>
            <line x1="35" y1="30" x2="55" y2="30" stroke="#a63d20" stroke-width="2"/>
            <line x1="55" y1="42" x2="35" y2="42" stroke="#a63d20" stroke-width="2"/>
          </svg>
          <div>
            <h4>2. Mutual (<em>Anyonya-Āśraya</em>)</h4>
            <p>2 players pass back &amp; forth with no ground.</p>
          </div>
        </div>
        <div class="doc-card" style="display:flex; align-items:center; gap:0.9rem;">
          <svg viewBox="0 0 90 70" width="90" height="70" style="flex-shrink:0;">
            <circle cx="45" cy="14" r="10" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="45" y="18" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">V1</text>
            <circle cx="20" cy="54" r="10" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="20" y="58" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">V2</text>
            <circle cx="70" cy="54" r="10" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="70" y="58" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">V3</text>
            <line x1="38" y1="22" x2="26" y2="44" stroke="#a63d20" stroke-width="1.8"/>
            <line x1="31" y1="54" x2="59" y2="54" stroke="#a63d20" stroke-width="1.8"/>
            <line x1="64" y1="44" x2="52" y2="22" stroke="#a63d20" stroke-width="1.8"/>
          </svg>
          <div>
            <h4>3. Circularity (<em>Chakraka</em>)</h4>
            <p>3+ players loop in a closed ring forever.</p>
          </div>
        </div>
        <div class="doc-card" style="display:flex; align-items:center; gap:0.9rem;">
          <svg viewBox="0 0 90 70" width="90" height="70" style="flex-shrink:0;">
            <circle cx="14" cy="36" r="9" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="14" y="39" text-anchor="middle" fill="#211509" font-size="8.5" font-weight="700">V1</text>
            <circle cx="42" cy="36" r="9" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="42" y="39" text-anchor="middle" fill="#211509" font-size="8.5" font-weight="700">V2</text>
            <circle cx="76" cy="36" r="9" fill="rgba(212,155,56,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="76" y="39" text-anchor="middle" fill="#211509" font-size="8.5" font-weight="700">Vn</text>
            <line x1="23" y1="36" x2="32" y2="36" stroke="#a63d20" stroke-width="1.8"/>
            <line x1="51" y1="36" x2="66" y2="36" stroke="#a63d20" stroke-width="1.8" stroke-dasharray="3,2"/>
          </svg>
          <div>
            <h4>4. Endless Chain (<em>Anavasthā</em> · Infinite Regress)</h4>
            <p>A never-ending line passing onward—never reaches solid ground.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 7,
    pillar: "sat",
    hudNode: "b2",
    time: "07:00",
    beatLabel: "Book 2 · Existence",
    eyebrow: "FLIGHT 1 · BOOK 2 (PANCHA MAHA BHOOTA VIVEKA पञ्चमहाभूतविवेक)",
    title: "Subtracting <em>Existence</em> from Empty Space",
    subtitle: "Matter and mind belong to 'This' (knowables); Reality has no parts and cancels no safety rule.",
    retentionNote: "Mental subtraction test ('take Exists out of Space') + the charging elephant boundary keeps practicality intact.",
    sourceBasis: "Book 2, vv. 2.18, 2.20, 2.68, 2.99",
    narration: "In Book Two, Vidyaranya examines five physical elements—and even the thinking mind, noting how a simple fast weakens recall—and places everything observable in one category: 'Idam', or 'This.' Notice what remains underneath it all. Take empty Space: it has roominess, carries sound, and it exists. Now try subtracting 'exists' from Space in your imagination. Instantly, Space collapses to nothing—proving Existence supports Space, not the reverse. Crucially, Book Two avoids foolish mysticism: calling changing forms dependent appearances (Mithya) does not mean walking in front of a charging elephant! Everyday physics and safety rules still govern action.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box" style="padding:1rem;">
          <svg viewBox="0 0 360 215" width="100%">
            <text x="12" y="20" fill="#9e540c" font-size="10.5" font-weight="700" letter-spacing="1.2">THE MENTAL SUBTRACTION TEST (v. 2.68)</text>
            <rect x="14" y="34" width="332" height="54" rx="8" fill="rgba(212,155,56,0.1)" stroke="#9e540c" stroke-width="1.5"/>
            <text x="28" y="57" fill="#211509" font-size="13" font-weight="700">Empty Space (Ākāśa आकाश)</text>
            <text x="28" y="76" fill="#6b533b" font-size="11.5">= Roominess  +  Sound  +  "EXISTS" (Sat सत्)</text>

            <text x="180" y="109" text-anchor="middle" fill="#a63d20" font-size="12" font-weight="700">↓ Mentally subtract "EXISTS" (Sat) ↓</text>

            <rect x="14" y="122" width="332" height="54" rx="8" fill="rgba(200,109,68,0.1)" stroke="#a63d20" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="180" y="146" text-anchor="middle" fill="#211509" font-size="13" font-weight="700">Space Collapses to Zero (∅)</text>
            <text x="180" y="164" text-anchor="middle" fill="#6b533b" font-size="11">1 Reality (Sat) + 0 Appearance (Mithyā) = 1</text>
          </svg>
        </div>
        <div>
          <p class="slide-lead">Three kinds of division (<em>Bhedas</em>, v. 2.20) are ruled out for Existence:</p>
          <ul class="slide-points">
            <li><strong>No internal parts</strong> (leaves vs. trunk — <em>Svagata</em>)</li>
            <li><strong>No same-kind peer</strong> (apple vs. mango tree — <em>Sajātīya</em>)</li>
            <li><strong>No outside rival</strong> (tree vs. rock — <em>Vijātīya</em>)</li>
          </ul>
          <div class="caution-callout">
            <strong>Misreading to Avoid (v. 2.99)</strong>
            Calling the world <em>Mithyā</em> (dependent) does NOT mean ignoring traffic or standing before a charging elephant—practical cause-and-effect rules fully hold.
          </div>
        </div>
      </div>
    `
  },
  {
    id: 8,
    pillar: "chit",
    hudNode: "b3",
    time: "08:15",
    beatLabel: "Book 3 · 5 Koshas",
    eyebrow: "FLIGHT 2 · BOOK 3 (PANCHA KOSHA VIVEKA पञ्चकोशविवेक)",
    title: "The 5 Sheaths &amp; Why You Can't <em>Peel the Peeler</em>",
    subtitle: "You can strip away body, energy, moods, and intellect—but never the Witness noticing their absence.",
    retentionNote: "Directly disarms the 'if you negate everything, nothing is left' nihilist objection in one unforgettable sentence (v. 3.12).",
    sourceBasis: "Book 3, vv. 3.1–3.28 & 3.35",
    narration: "Book Three moves from the cosmos inward through five nested human layers—the Pancha Koshas: food-body, breath-energy, fluctuating moods, decisive intellect, and deep-sleep contentment. Each changes or shuts down. Here a sharp skeptic objects: 'If you peel every layer off an onion one by one, nothing remains at the end!' Vidyaranya's reply in verse 3.12 is timeless: True—no external object remains; yet recognize That by which all five layers were observed. Your eyeballs can't photograph themselves without a mirror, and turning the Subject into an object would require Observer #2, #3 forever. Therefore awareness knows itself immediately: Aparoksha.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box" style="align-items:center;">
          <svg viewBox="0 0 340 250" width="100%" style="max-height:260px;">
            <ellipse cx="170" cy="125" rx="158" ry="112" fill="none" stroke="#7a5e42" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="170" y="29" text-anchor="middle" fill="#6b533b" font-size="9.5">1. Annamaya (Body / Food)</text>
            <ellipse cx="170" cy="125" rx="130" ry="88" fill="none" stroke="#7a5e42" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="170" y="52" text-anchor="middle" fill="#6b533b" font-size="9.5">2. Prāṇamaya (Breath / Fuel)</text>
            <ellipse cx="170" cy="125" rx="102" ry="66" fill="none" stroke="#a63d20" stroke-width="1.6"/>
            <text x="170" y="75" text-anchor="middle" fill="#a63d20" font-size="9.5">3. Manomaya (Moods / Craving)</text>
            <ellipse cx="170" cy="125" rx="76" ry="46" fill="none" stroke="#9e540c" stroke-width="1.6"/>
            <text x="170" y="96" text-anchor="middle" fill="#9e540c" font-size="9.5">4. Vijñānamaya + 5. Ānandamaya</text>
            <circle cx="170" cy="134" r="24" fill="rgba(79,157,140,0.22)" stroke="#236b5e" stroke-width="2.4"/>
            <text x="170" y="132" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">WITNESS</text>
            <text x="170" y="145" text-anchor="middle" fill="#236b5e" font-size="8.5">Aparokṣa</text>
          </svg>
        </div>
        <div>
          <p class="slide-lead"><strong>The "Peeled Onion" Objection (vv. 3.11–3.12):</strong></p>
          <p style="font-size:0.92rem; color:var(--muted);"><em>Skeptic:</em> "Strip off all 5 layers and only empty zero remains."</p>
          <p style="font-size:0.94rem; color:var(--cream-bright);"><em>Reply:</em> "True—no <strong>object</strong> remains. Yet who noticed the layers were gone?"</p>
          <div class="editorial-callout">
            <strong>Three Marks of the Witness (v. 3.35)</strong>
            Non-negatable (<em>Satyam</em>) · Self-shining (<em>Jñānam</em>) · Unbounded by space, time, or rival objects (<em>Anantam</em>).
          </div>
        </div>
      </div>
    `
  },
  {
    id: 9,
    pillar: "chit",
    hudNode: "b4",
    time: "09:30",
    beatLabel: "Book 4 · Two Worlds",
    eyebrow: "FLIGHT 2 · BOOK 4 (DVAITA VIVEKA द्वैतविवेक)",
    title: "Two Creations: <em>Physical Facts</em> vs. <em>Mental Valuation</em>",
    subtitle: "Nature builds neutral objects (Ishwara-Srishti); your mind paints love, rage, or indifference (Jiva-Srishti).",
    retentionNote: "One radiant gem splitting into three reactions (joy/anger/calm) explains emotional relativity effortlessly.",
    sourceBasis: "Book 4, vv. 4.1 & 4.21",
    narration: "Here Book Four turns sharply practical. If you want peace of mind, do you have to fix the entire external world? Vidyaranya answers by drawing a clean line between two creations. First is Ishwara-Srishti: the shared objective world—trees, stones, rain, bodies. Second is Jiva-Srishti: the emotional significance your mind overlays onto those objects. Look at verse 4.21: a single diamond sits on a table. The winner celebrates; the loser burns with rage; a dispassionate bystander simply observes. The physical diamond didn't change by a single atom—only the inner mental adjectives changed.",
    renderBody: () => `
      <div class="slide-split">
        <div>
          <ul class="slide-points">
            <li><strong>Īśwara-Sṛṣṭi (ईश्वरसृष्टि):</strong> Shared physical reality—neutral raw facts (<em>Viśeṣya</em>).</li>
            <li><strong>Jīva-Sṛṣṭi (जीवसृष्टि):</strong> Your mind's superimposed emotional adjectives: <em>Priya</em> (clung-to), <em>Apriya</em> (hated), <em>Upekṣya</em> (ignored).</li>
          </ul>
          <div class="editorial-callout">
            <strong>Verse 4.21 Principle</strong>
            You do not suffer from raw facts alone—you suffer from the emotional labels projected over them.
          </div>
        </div>
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 220" width="100%">
            <!-- Central Neutral Gem -->
            <polygon points="180,26 206,54 180,82 154,54" fill="rgba(110,74,34,0.14)" stroke="#3b2b1a" stroke-width="2"/>
            <text x="180" y="18" text-anchor="middle" fill="#6b533b" font-size="10.5" font-weight="700">1 NEUTRAL OBJECT (v. 4.21)</text>
            <!-- 3 Rays -->
            <line x1="160" y1="74" x2="70" y2="145" stroke="#236b5e" stroke-width="2"/>
            <line x1="180" y1="84" x2="180" y2="145" stroke="#a63d20" stroke-width="2"/>
            <line x1="200" y1="74" x2="290" y2="145" stroke="#9e540c" stroke-width="2"/>
            <!-- 3 Observers -->
            <rect x="20" y="148" width="98" height="52" rx="7" fill="rgba(79,157,140,0.14)" stroke="#236b5e"/>
            <text x="69" y="170" text-anchor="middle" fill="#236b5e" font-size="11" font-weight="700">Winner</text>
            <text x="69" y="187" text-anchor="middle" fill="#211509" font-size="10">"Joy!" (Priya)</text>

            <rect x="131" y="148" width="98" height="52" rx="7" fill="rgba(200,109,68,0.14)" stroke="#a63d20"/>
            <text x="180" y="170" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">Rival</text>
            <text x="180" y="187" text-anchor="middle" fill="#211509" font-size="10">"Rage!" (Apriya)</text>

            <rect x="242" y="148" width="98" height="52" rx="7" fill="rgba(212,155,56,0.14)" stroke="#9e540c"/>
            <text x="291" y="170" text-anchor="middle" fill="#9e540c" font-size="11" font-weight="700">Witness</text>
            <text x="291" y="187" text-anchor="middle" fill="#211509" font-size="10">Calm (Upekṣya)</text>
          </svg>
        </div>
      </div>
    `
  },
  {
    id: 10,
    pillar: "chit",
    hudNode: "b4",
    time: "10:30",
    beatLabel: "Book 4 · Two Pots",
    eyebrow: "FLIGHT 2 · BOOK 4 · STRESS TEST (vv. 4.31–4.37)",
    title: "Clay Pot vs. Thought Pot: <em>Father &amp; Son Abroad</em>",
    subtitle: "Emotional pain follows the story inside your mind, not the outer object alone.",
    retentionNote: "Pairs our 'Two Pots' artwork with Vidyaranya's original Father & Son verses (vv. 4.34–4.35)—making outer reality vs. inner stress crystal clear.",
    sourceBasis: "Chapter 4 (Dvaita Viveka), vv. 4.31–4.37",
    narration: "How do we test whether stress lives in outer objects or inside the mind's story? Chapter Four compares the Clay Pot—Mrinmaya Ghata—with the Thought Pot—Dheemaya Ghata. Unlike a 'dream-only' view that denies the outside world, Vidyaranya explicitly affirms in verses 4.36 and 4.37 that real physical pots exist outside your head. Still, suffering follows the Thought Pot. In verses 4.34 and 4.35, a father hears a false rumor that his son died far away: though the son is safe abroad, the father weeps in agony. Conversely, if true bad news has not reached him yet, he feels no grief at all. Pain tracks mental belief—showing freedom comes from seeing our thoughts clearly.",
    renderBody: () => `
      <div class="slide-split art-left">
        <div class="art-frame">
          <img src="assets/slide10_two_pots.jpg" alt="Terracotta Clay Pot contrasted with swirling Thought Pot in mind" />
          <div class="art-caption">Mṛṇmaya (Physical Clay Pot) vs. Dhīmaya (Internal Thought Pot, vv. 4.31–4.37).</div>
        </div>
        <div>
          <div class="doc-card" style="margin-bottom:0.7rem; border-left:3px solid #a63d20;">
            <h4>Case A · False Rumor of Loss</h4>
            <p>External fact: Safe. Mental belief: "Lost." → <strong>Extreme Grief.</strong></p>
          </div>
          <div class="doc-card" style="margin-bottom:0.75rem; border-left:3px solid #236b5e;">
            <h4>Case B · Real Loss, No News Yet</h4>
            <p>External fact: Loss occurred. Mental belief: "Safe." → <strong>Calm Cheer.</strong></p>
          </div>
          <div class="editorial-callout">
            <strong>Not "Everything Is Just a Dream" (vv. 4.36–4.37)</strong>
            Advaita accepts that outer objects exist as real shared facts—yet locates mental suffering in clingy <em>inner thoughts</em> about them.
          </div>
        </div>
      </div>
    `
  },
  {
    id: 11,
    pillar: "chit",
    hudNode: "b4",
    time: "11:30",
    beatLabel: "Book 4 · Cascade & Hypocrisy",
    eyebrow: "FLIGHT 2 · BOOK 4 · BEHAVIORAL PSYCHOLOGY (vv. 4.52–4.69)",
    title: "Why Daydreams Become Rage—&amp; <em>Why Philosophy Isn't an Excuse</em>",
    subtitle: "Tiny mental rumination (Manda) rolls downhill into passion (Teevra); never confuse Witnessing with moral license.",
    retentionNote: "Prevents the #1 misapplication of non-duality (spiritual bypassing) alongside an unforgettable downhill domino cascade.",
    sourceBasis: "Book 4, vv. 4.52–4.63 & 4.67; Gita 2.62–63",
    narration: "Book Four also diagnoses two psychological traps we still fall into today. First, people assume harmless daydreaming—Manda—doesn't matter as long as we avoid violent outbursts—Teevra. Yet verse 4.60 traces Gita 2.62 like a ball rolling down stairs: idle brooding sparks craving; blocked craving explodes into anger and clouded judgment. Second, chapter nine calls out spiritual hypocrisy: pretending 'I am the detached Witness, so rules don't touch me!' Calling that 'drinking nectar and poison from the same cup,' Vidyaranya insists genuine clarity burns up selfish clinging, leaving an ego shaped like burnt paper—harmless ash that cannot bind anyone.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 225" width="100%">
            <text x="12" y="20" fill="#a63d20" font-size="10.5" font-weight="700" letter-spacing="1.2">MANDA → TEEVRA ESCALATION (vv. 4.60.1–2)</text>
            <!-- Stairs -->
            <polyline points="24,52 95,52 95,88 166,88 166,124 237,124 237,160 325,160" fill="none" stroke="#6b533b" stroke-width="2"/>
            <circle cx="58" cy="40" r="10" fill="#9e540c"/>
            <circle cx="130" cy="76" r="11" fill="#9e540c" opacity="0.9"/>
            <circle cx="201" cy="112" r="12" fill="#a63d20"/>
            <circle cx="278" cy="144" r="15" fill="#a63d20"/>
            <text x="58" y="68" text-anchor="middle" fill="#6b533b" font-size="9.5">1. Brooding</text>
            <text x="130" y="104" text-anchor="middle" fill="#6b533b" font-size="9.5">2. Craving</text>
            <text x="201" y="140" text-anchor="middle" fill="#211509" font-size="9.5">3. Rage</text>
            <text x="282" y="178" text-anchor="middle" fill="#a63d20" font-size="10.5" font-weight="700">4. Collapse</text>
            <text x="180" y="206" text-anchor="middle" fill="#6b533b" font-size="10.5">Simple breath-holding stops thought only "while holding your nose" (v. 4.38).</text>
          </svg>
        </div>
        <div>
          <div class="caution-callout" style="margin-top:0;">
            <strong>Spiritual Bypassing Warning (vv. 4.52–4.56)</strong>
            Using "I am the Witness / all Karma is burnt" to excuse selfish or harmful behavior is condemned as "drinking nectar and poison from the same cup."
          </div>
          <div class="editorial-callout" style="margin-top:0.85rem;">
            <strong>Realized Ego = Burnt Paper (<em>Bādhit Ahaṅkāra</em>, v. 4.67)</strong>
            Still shows functional outlines outwardly, yet has zero binding tensile force inside.
          </div>
        </div>
      </div>
    `
  },
  {
    id: 12,
    pillar: "chit",
    hudNode: "b6",
    time: "12:30",
    beatLabel: "Book 6.1 · Canvas & Sky",
    eyebrow: "FLIGHT 2 · BOOK 6.1 (CHITRA DEEPA चित्रदीप · vv. 1–24)",
    title: "The Painted Canvas &amp; <em>Fourfold Sky</em>",
    subtitle: "How one unstained Awareness appears simultaneously as cosmos, cosmic order, witness, and ego.",
    retentionNote: "Pairs the visual cloth scroll illustration directly with the 2×2 Sky symmetry table for instant conceptual clarity.",
    sourceBasis: "Book 6.1, vv. 6.1–6.9 & 6.18",
    narration: "Book Six—Chitra Deepa, the Lamp of the Picture—gives us Panchadashi's signature cosmic metaphor. Think of a long white woven cloth stretched cleanly before an artist begins. First come starch and guidelines; then landscapes and towns in vivid paint; then miniature garments painted onto human figures; and finally shifting hues of triumph and sorrow on those garments. Yet the white cloth underneath never once stains or tears. Verse 6.18 maps that exact symmetry onto space in four ways: infinite open sky is Brahman; sky reflected in cloud droplets is Ishwara; quiet sky inside an empty pot is Kootastha, your steady witness; and sky shimmering inside disturbed water is Jeeva, the anxious ego.",
    renderBody: () => `
      <div class="art-frame" style="margin-bottom:0.75rem;">
        <img src="assets/slide12_canvas.jpg" style="max-height:175px;" alt="Clean linen scroll painted with outlines and landscapes, backlit cleanly" />
        <div class="art-caption">1. Clean Cloth (Pure Chit) → 2. Sketch (Cosmic Mind) → 3. Painted Forms (World &amp; Jeeva) · Light shines untouched behind all.</div>
      </div>
      <div class="card-grid-2">
        <div class="doc-card">
          <h4>Macrocosm (<em>Samaṣṭi</em> समष्टि)</h4>
          <p><strong>Brahman (ब्रह्मन्):</strong> Infinite Sky (unconditioned)<br/><strong>Īśwara (ईश्वर):</strong> Sky in Cloud-Droplets (via Cosmic Law / <em>Māyā</em>)</p>
        </div>
        <div class="doc-card">
          <h4>Microcosm (<em>Vyaṣṭi</em> व्यष्टि)</h4>
          <p><strong>Kūṭastha (कूटस्थ):</strong> Empty Pot-Space (unchanging anvil Witness)<br/><strong>Jīva (जीव):</strong> Sky shimmering in Pot-Water (flickering mind-ego)</p>
        </div>
      </div>
    `
  },
  {
    id: 13,
    pillar: "chit",
    hudNode: "b6",
    time: "13:30",
    beatLabel: "Book 6.1 · 7 Suspects & Fan",
    eyebrow: "FLIGHT 2 · BOOK 6.1 (CHITRA DEEPA · vv. 53–101)",
    title: "Testing 7 Suspects for <em>\"Who Am I?\"</em> &amp; Life After Insight",
    subtitle: "Why discrete film-frames and 'pure void' still need an observer—and why wisdom doesn't stop daily life.",
    retentionNote: "Condenses 48 technical verses of rival-school debate into an intuitive detective lineup + the coasting ceiling fan.",
    sourceBasis: "Book 6.1, vv. 6.53, 6.58–6.101; Book 2, v. 2.104",
    narration: "How does Vedanta compare against seven rival Indian theories of the self? Book Six tests each suspect in turn. Not the body, which lies inert at death; not scattered senses; not thoughtless breath; not fleeting moods. When momentary-mind theorists compare thoughts to flickering film frames creating fake continuity, Vidyaranya asks: what stable time-screen holds separate frames together? When void theorists say emptiness is all there is, he notes in verse 6.76 that even observing 'nothing' requires a witness. And once ego-delusion ends, why does a sage's body still live? Like flipping off a ceiling fan: power stops at once, yet blades coast smoothly until past momentum finishes.",
    renderBody: () => `
      <div class="slide-split">
        <div class="doc-card" style="padding:0.9rem 1rem;">
          <h4>7 Eliminated Candidates (vv. 6.58–6.77)</h4>
          <ul class="slide-points" style="font-size:0.84rem;">
            <li><strong>1–4. Body, Senses, Breath, Moods:</strong> Inert, partial, or fickle.</li>
            <li><strong>5. Flash Mental Moments (Yogācāra):</strong> Like 24-fps film frames—requires a continuous screen.</li>
            <li><strong>6. Pure Void (v. 6.76):</strong> Even claiming "nothing exists" needs a real base and a witness noticing emptiness.</li>
            <li><strong>7. Sleep Blankness:</strong> Merely veiled awareness, not pure absence.</li>
          </ul>
          <p style="font-size:0.8rem; color:var(--muted); margin-top:0.35rem;">Also rejects atom-sized or body-sized separable souls (v. 6.85): anything composed of parts eventually breaks.</p>
        </div>
        <div class="svg-stage-box" style="align-items:center;">
          <svg viewBox="0 0 320 195" width="100%">
            <text x="12" y="20" fill="#a63d20" font-size="10.5" font-weight="700" letter-spacing="1.2">COASTING CEILING FAN (vv. 2.104 / 6.53)</text>
            <!-- Switch Off -->
            <rect x="20" y="42" width="88" height="44" rx="6" fill="rgba(200,109,68,0.12)" stroke="#a63d20"/>
            <text x="64" y="61" text-anchor="middle" fill="#211509" font-size="11" font-weight="700">SWITCH OFF</text>
            <text x="64" y="77" text-anchor="middle" fill="#6b533b" font-size="9.5">Delusion ends</text>
            <!-- Fan Blades -->
            <circle cx="220" cy="95" r="10" fill="#9e540c"/>
            <ellipse cx="220" cy="62" rx="10" ry="24" fill="rgba(212,155,56,0.28)" stroke="#9e540c"/>
            <ellipse cx="249" cy="112" rx="22" ry="10" transform="rotate(-25 249 112)" fill="rgba(212,155,56,0.28)" stroke="#9e540c"/>
            <ellipse cx="191" cy="112" rx="22" ry="10" transform="rotate(25 191 112)" fill="rgba(212,155,56,0.28)" stroke="#9e540c"/>
            <path d="M 174 52 A 58 58 0 0 1 266 52" fill="none" stroke="#236b5e" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="160" y="164" text-anchor="middle" fill="#236b5e" font-size="11" font-weight="700">Prārabdha Momentum (प्रारब्ध)</text>
            <text x="160" y="182" text-anchor="middle" fill="#6b533b" font-size="10">Body-mind coasts smoothly without ego-clinging.</text>
          </svg>
        </div>
      </div>
    `
  },
  {
    id: 14,
    pillar: "ananda",
    hudNode: "b5",
    time: "14:30",
    beatLabel: "Book 5 · Mahavakyas",
    eyebrow: "FLIGHT 3 · BOOK 5 (MAHAVAKYA VIVEKA महावाक्यविवेक)",
    title: "Four Vedic Statements, <em>One Semantic Rule</em>",
    subtitle: "Separating external limiters (Upadhi like pot-space) from intrinsic stains (Visheshana like red cloth).",
    retentionNote: "Demystifies 'Tat Twam Asi' via Devadatta semantics and Book 5's brilliant anti-ego 'Husk vs. Grain' warning.",
    sourceBasis: "Chapter 5 (Mahavakya Viveka), vv. 5.1–5.8; Chapter 1, v. 1.47",
    narration: "Now we reach Flight Three: unifying individual experience with wider reality in Book Five, Mahavakya Viveka. How can ancient statements like 'Tat Twam Asi'—'That Thou Art'—equate a tiny anxious human with cosmic order without sounding absurd? Look at Pot-Space versus Red Cloth. Dye stains red cloth intrinsically, while a clay jar merely bounds empty space from outside—Upadhi—without changing the space inside. Apply Bhaga-Tyaga Lakshana: just as recognizing an old friend 'This is that Devadatta' drops young clothes vs. silver hair to spot one person, drop finite ego labels and cosmic ruler costumes to recognize one shared Awareness. And guard against spiritual boasting—celebrating 'I know Brahman!' is selling the empty husk after throwing away the wheat grain.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box" style="padding:0.95rem;">
          <svg viewBox="0 0 360 215" width="100%">
            <text x="14" y="20" fill="#236b5e" font-size="10.5" font-weight="700" letter-spacing="1.2">OUTER LIMIT (UPĀDHI) vs. INNER STAIN (VIŚEṢAṆA)</text>
            <!-- Pot Space -->
            <path d="M 46 65 L 40 135 Q 78 152 116 135 L 110 65" fill="rgba(79,157,140,0.12)" stroke="#9e540c" stroke-width="2"/>
            <text x="78" y="106" text-anchor="middle" fill="#236b5e" font-size="11" font-weight="700">Space Inside</text>
            <text x="78" y="122" text-anchor="middle" fill="#6b533b" font-size="9.5">(Unstained!)</text>
            <text x="78" y="172" text-anchor="middle" fill="#211509" font-size="11" font-weight="700">Upādhi (उपाधि)</text>
            <text x="78" y="188" text-anchor="middle" fill="#6b533b" font-size="9.5">Body limits Sākṣī</text>
            <!-- Dyed Cloth -->
            <rect x="208" y="65" width="98" height="76" rx="4" fill="rgba(166,61,32,0.18)" stroke="#a63d20" stroke-width="2"/>
            <text x="257" y="106" text-anchor="middle" fill="#211509" font-size="11" font-weight="700">Dyed Red</text>
            <text x="257" y="122" text-anchor="middle" fill="#211509" font-size="9.5">(Stained fibers)</text>
            <text x="257" y="172" text-anchor="middle" fill="#211509" font-size="11" font-weight="700">Viśeṣaṇa (विशेषण)</text>
            <text x="257" y="188" text-anchor="middle" fill="#6b533b" font-size="9.5">Ego fused w/ pain</text>
          </svg>
        </div>
        <div>
          <div class="card-grid-2" style="gap:0.6rem;">
            <div class="doc-card">
              <h4>1. Prajñānam Brahma</h4>
              <p>Awareness enabling all senses is shared.</p>
            </div>
            <div class="doc-card">
              <h4>2. Aham Brahmāsmi</h4>
              <p>Inner Witness—not proud ego ("Husk vs. Grain").</p>
            </div>
            <div class="doc-card">
              <h4>3. Tat Twam Asi</h4>
              <p>Drop conflicting adjuncts (<em>Bhāga-Tyāga</em>).</p>
            </div>
            <div class="doc-card">
              <h4>4. Ayam Ātmā Brahma</h4>
              <p>Verified directly (<em>Aparokṣa</em> अपरोक्ष).</p>
            </div>
          </div>
          <div class="editorial-callout" style="margin-top:0.65rem;">
            <strong>Shared Worth &amp; Humility (vv. 5.1–5.8)</strong>
            One shared Consciousness undermines spiritual bragging and treats all beings as sharing the same silent center.
          </div>
        </div>
      </div>
    `
  },
  {
    id: 15,
    pillar: "ananda",
    hudNode: "b5",
    time: "15:30",
    beatLabel: "Ethics & Dialogue",
    eyebrow: "FLIGHT 3 · APPLIED ETHICS & PUBLIC REASON",
    title: "Dialogue Ethics (<em>Vaada</em> वाद) &amp; Interdependence (<em>Saptaanna</em>)",
    subtitle: "Seeking truth beats scoring ego points—and no human accomplishment is self-made.",
    retentionNote: "Connects non-dual insight directly to modern civil discourse and ecological stewardship.",
    sourceBasis: "Chapter 1 (Katha Dialogue Rule); Chapter 4, vv. 4.10–4.16 (Saptaanna); Chapter 6, v. 6.168",
    narration: "Notice how Panchadashi links inner clarity to public ethics. Book One classifies conversations into three types still recognizable in any newsroom or comment section: Vaada, collaborative truth-seeking where both minds stay open; Jalpa, competitive debate fought merely to defeat a rival; and Vithanda, bad-faith trolling with no positive position of its own. Meanwhile, Book Four cites Saptaanna—the 'sevenfold food'—reminding us every meal and achievement distributes across humanity, ecosystems, and animal life. Far from solitary selfishness, clarity dismantles the myth of the isolated 'self-made' ego.",
    renderBody: () => `
      <div class="card-grid-3" style="margin-bottom:0.85rem;">
        <div class="doc-card" style="border-top:3px solid #236b5e;">
          <h4>1. Vāda (वाद · Truth-Seeking)</h4>
          <p><strong>Goal:</strong> Find what is true together.<br/>Both speakers stay open to revision (Sattwic dialogue).</p>
        </div>
        <div class="doc-card" style="border-top:3px solid #9e540c;">
          <h4>2. Jalpa (जल्प · Victory Debate)</h4>
          <p><strong>Goal:</strong> Win for one's camp.<br/>Pre-decided tribes arguing for status (Rajasic ego).</p>
        </div>
        <div class="doc-card" style="border-top:3px solid #a63d20;">
          <h4>3. Vitaṇḍā (वितण्डा · Pure Attack)</h4>
          <p><strong>Goal:</strong> Tear down with zero thesis.<br/>Ancient name for bad-faith trolling (Tamasic attack).</p>
        </div>
      </div>
      <div class="editorial-callout">
        <strong>Saptānna (सप्तान्न) &amp; Ecological Stewardship (Books 4 &amp; 6.2)</strong>
        One person's work sustains 7 interdependent shares (humanity, cosmic cycles, creatures, and inner mind-breath)—critiquing both self-centered hoarding and industrial ecological harm.
      </div>
    `
  },
  {
    id: 16,
    pillar: "chit",
    hudNode: "b4",
    time: "16:15",
    beatLabel: "Ch. 7 · Tenth Man",
    eyebrow: "PART 2 COMPLETION · TRIPTI DEEPA (CHAPTER 7)",
    title: "The Forgotten <em>Tenth Man</em> &amp; Seven Stages of Relief",
    subtitle: "Why second-hand theory ('the 10th lives') brings hope, yet direct self-recognition ends anxiety.",
    retentionNote: "Classic parable bridging intellectual knowledge (Paroksha) to lived contentment (Aparoksha).",
    sourceBasis: "Swami Vidyaranya's Original Sanskrit Ch. 7 (Tripti Deepa), vv. 7.1, 7.24–7.27, 7.33–7.34",
    narration: "Right after Chapter 6 finishes painting the cosmic picture, Chapter 7 asks a sharp psychological question: why do we still feel anxious even after understanding Advaita in our head? Vidyaranya tells the beloved story of ten friends who swim across a flooded river. Counting each other on the shore, every boy forgets to count himself—getting nine and sitting down to weep over a missing tenth friend. Hearing a stranger say 'he is alive' is Paroksha, indirect comfort. Only tapping your own chest—'Wait, I am number ten!'—is Aparoksha, direct seeing that shifts from worry into unshakeable contentment, Tripti.",
    renderBody: () => `
      <div class="slide-split">
        <div>
          <ul class="slide-points">
            <li><strong>Āvaraṇa &amp; Vikṣepa (vv. 7.24–25):</strong> Forgetting to count the Observer sparks a false emergency ("We lost #10!").</li>
            <li><strong>Parokṣa vs. Aparokṣa (vv. 7.26–27):</strong> Book trust comforts; pointing "YOU are the 10th!" ends sorrow at the root.</li>
            <li><strong>7 Stages (v. 7.34):</strong> 3 binding loops (ignorance, hiding, worry) vs. 4 freeing steps culminating in <em>Tṛpti</em> (तृप्ति).</li>
          </ul>
          <div class="editorial-callout">
            <strong>Verse 7.1 (citing Bṛhadāraṇyaka 4.4.12)</strong>
            Once you see the Counter was never missing, chasing status loses its panic: "Desiring what should one burn over changing roles?"
          </div>
        </div>
        <div class="doc-card" style="display:flex; flex-direction:column; justify-content:center; gap:0.65rem; padding:1.1rem;">
          <h4 style="color:var(--gold-glow);">Ten Travelers Flow</h4>
          <p style="font-size:0.88rem; margin:0;">1–9 Friends Counted · Counter Forgot Self (#10)</p>
          <p style="font-size:0.86rem; margin:0; color:var(--pillar-ananda);">→ Indirect Trust (परोक्ष): "He didn't drown!"</p>
          <p style="font-size:0.9rem; margin:0; color:var(--cream-bright); font-weight:700;">→ Direct Seeing (अपरोक्ष): "Wait—I am #10!"</p>
        </div>
      </div>
    `
  },
  {
    id: 17,
    pillar: "chit",
    hudNode: "b6",
    time: "17:15",
    beatLabel: "Ch. 10 · Stage Lamp",
    eyebrow: "PART 2 · NATAKA DEEPA (CHAPTER 10, 21–26 VERSES)",
    title: "The Theatre <em>Stage Lamp</em>: Witnessing Daily Drama Calmly",
    subtitle: "One bright overhead light illuminates the patron, dancer, audience, and empty hall equally.",
    retentionNote: "Single highest insight-to-length ratio metaphor in the whole book for daily mindfulness.",
    sourceBasis: "Swami Vidyaranya's Original Sanskrit Ch. 10 (Nataka Deepa), vv. 10.10–10.14",
    narration: "Chapter 10, Nataka Deepa, is tiny—just twenty-one to twenty-six verses—yet gives one of meditation's easiest everyday pictures. Picture a crowded theater hall: sitting in the front seat is your ego, the worried Patron demanding prestige; center-stage is the spinning Dancer of fast-changing moods and intellect; keeping rhythm around them are the musicians of senses and outer events. Hanging quietly above all of them is one bright Stage Lamp—witnessing Awareness, Sakshi. It illuminates comedy, tragedy, and even the quiet empty stage during deep sleep equally, without ever getting bruised when characters shout.",
    renderBody: () => `
      <div class="card-grid-3" style="margin-bottom:0.85rem;">
        <div class="doc-card" style="border-top:3px solid #9e540c;">
          <h4>Patron · Ego (अहङ्कार)</h4>
          <p>Front-row sponsor fretting over praise, insults, and reputation.</p>
        </div>
        <div class="doc-card" style="border-top:3px solid #a63d20;">
          <h4>Dancer · Intellect (मति)</h4>
          <p>Fast-spinning thoughts, worries, and changing emotions center stage.</p>
        </div>
        <div class="doc-card" style="border-top:3px solid #236b5e;">
          <h4>Stage Lamp · Witness (साक्षी)</h4>
          <p>Overhead light shining calmly on the busy show AND the empty hall in sleep (v. 10.12).</p>
        </div>
      </div>
      <div class="editorial-callout">
        <strong>Practical Balcony Shift (v. 10.11)</strong>
        Step out of the panicked actor role up into the Stage Lamp: clarity lights what happens next without ego panic driving.
      </div>
    `
  },
  {
    id: 18,
    pillar: "ananda",
    hudNode: "b5",
    time: "18:15",
    beatLabel: "Ch. 11 · Ananda",
    eyebrow: "PART 3 COMPLETION · YOGANANDA (CHAPTER 11) & VISHAYANANDA (CH. 15)",
    title: "Three Flavors of Joy: <em>Why Treats Only Reflect Stillness</em>",
    subtitle: "Brahmananda, Vasanananda, and Vishayananda show built-in calm is the sun behind every smile.",
    retentionNote: "Completes Sat-Chit-Ananda by bridging Yoga stillness with everyday dopamine reward pauses.",
    sourceBasis: "Swami Vidyaranya's Original Sanskrit Ch. 11 (Yogananda), vv. 11.11, 11.65, 11.88 & Ch. 15",
    narration: "How does the Panchadashi close its third pillar, Ananda? In Chapter 11, Yogananda, Vidyaranya splits joy into three flavors. First, Brahmananda—worry-free peace built into awareness itself. Second, Vasanananda—the calm rest felt in stillness or deep sleep. And third, Vishayananda—the quick thrill when you finally eat a favorite mango or win a prize. Here is the punchline echoed in Chapter 15: the mango doesn't hold permanent happiness inside it! Rather, getting what you chased silences craving for three calm seconds—long enough for your own still inner pond to mirror built-in peace.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:3px solid #236b5e;">
          <h4>1. Brahmānanda &amp; Vāsanānanda</h4>
          <p>Foundational calm (the steady sun) and its peaceful reflection when choppy desire-ripples settle in stillness or deep rest (vv. 11.65, 11.88).</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #9e540c;">
          <h4>2. Viṣayānanda (Treat-Joy · v. 11.11)</h4>
          <p>Getting a wish pauses nagging wanting for 3 seconds—letting your own calm reflect briefly before the next craving starts (Ch. 15 spark).</p>
        </div>
      </div>
      <div class="editorial-callout" style="margin-top:0.85rem;">
        <strong>Why Chs. 8, 9 &amp; 12–14 Sit in Our Panorama Digest</strong>
        Keeping the core studio at 10 deep chapters (Chs. 1–6, 7, 10, 11) plus a 2-minute Digest of Kūṭastha's anvil and Ocean waves avoids bloat while covering all three pillars cleanly.
      </div>
    `
  },
  {
    id: 19,
    pillar: "ananda",
    hudNode: "b5",
    time: "19:15",
    beatLabel: "Science Bridge",
    eyebrow: "FLIGHT 3 · MODERN PSYCHOLOGY & CLEAR THINKING",
    title: "The Laboratory Check: <em>Where Mind Science Agrees</em>",
    subtitle: "How mental framing, habit loops, deep focus, and endless-chain logic support Panchadashi's psychology—while staying honest about scientific limits.",
    retentionNote: "Academic citation card layout mirrors the reference Gita video's laboratory beat while marking what science can and cannot test.",
    sourceBasis: "Swami Vidyaranya's Chs. 1–11 vs. F.H. Bradley (1893), Lazarus (1991), Csikszentmihalyi (1990)",
    narration: "How does Panchadashi hold up inside modern psychology and logic? Strikingly well on how the mind works—as long as we stay honest about where lab science stops. Chapter Four's 'Thought Pot' matches Lazarus's appraisal theory: stress depends on how our brain interprets events through old habits. Verse 1.55's quiet absorption maps cleanly onto Csikszentmihalyi's Flow states. And verse 1.50's Four Traps match philosopher F.H. Bradley's famous 1893 endless-chain argument. Here is our boundary: brain science confirms that stepping back from reactive thoughts lowers stress, whereas cosmic oneness remains a philosophical view rather than a physics lab measurement.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:3px solid #236b5e;">
          <h4>Mental Framing (<em>Dhīmaya</em> Thought Pot)</h4>
          <p><strong>Panchadashi Ch. 4:</strong> Suffering follows the mind's added story.<br/><strong>Psychology:</strong> Lazarus appraisal theory confirms emotions follow how we judge events.</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #236b5e;">
          <h4>Attribute Chain (Verse 1.50 · <em>4 Doṣas</em>)</h4>
          <p><strong>Panchadashi Ch. 1:</strong> Stacking endless properties creates circularity or an infinite chain.<br/><strong>Philosophy:</strong> Matches F.H. Bradley's 1893 argument (<em>Appearance and Reality</em>).</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #9e540c;">
          <h4>Habit Rewiring &amp; Flow (vv. 1.55, 2.72)</h4>
          <p><strong>Panchadashi:</strong> Repetition deepens habits (<em>Vāsanās</em>); quiet focus softens ego separation.<br/><strong>Psychology:</strong> Hebbian habit loops &amp; Csikszentmihalyi's Flow states.</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #a63d20;">
          <h4>Science Boundary Guardrail</h4>
          <p>Psychology validates mental step-back for stress relief; cosmic non-duality (<em>Ātman = Brahman</em>) stays philosophy, not lab physics.</p>
        </div>
      </div>
    `
  },
  {
    id: 20,
    pillar: "ananda",
    hudNode: "b5",
    time: "20:00",
    beatLabel: "Critical Audit",
    eyebrow: "FLIGHT 3 · HONEST CRITICAL FILTER",
    title: "What Does <em>Not</em> Pass Logic: Keeping Signal Clean",
    subtitle: "Great texts can hold brilliant philosophy alongside pre-modern science and social bias. We separate the two.",
    retentionNote: "Directly fulfills the user's goal of honest critical rigor without throwing away the profound core.",
    sourceBasis: "Honest Review of Swami Vidyaranya's Original Sanskrit Verses (Chs. 1–11)",
    narration: "Any honest study of a 14th-century classic must apply the exact same critical lens inside the text as outside it. Even in Swami Vidyaranya's original Sanskrit verses, real limits show up: placing scripture automatically above independent reason in verse 2.108, calling Buddhist thinkers 'dull-minded' and 'foolish' in verse 2.31, relying on big unverified jumps like an invisible fourth state or soul rebirth rules, assuming 14th-century gender roles and caste duties in verses 4.18 to 4.23 and 6.163, and repeating pre-modern nature lore like 'sweat-born' creatures. Naming these plainly lets us keep what is universal—clear reasoning and freedom from mental clutter—without pretending ancient verses were perfect.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-top:3px solid #236b5e;">
          <h4>Keep · Passes Everyday Logic</h4>
          <ul class="slide-points" style="font-size:0.82rem; margin-top:0.4rem;">
            <li>3-state witnessing test (<em>Anvaya-Vyatireka</em>)</li>
            <li>Peeled onion subject-object check (v. 3.12)</li>
            <li>Four Endless-Chain Traps (v. 1.50)</li>
            <li>Clay Pot vs. Thought Pot emotional framing</li>
            <li><em>Upādhi</em> vs. <em>Viśeṣaṇa</em> &amp; <em>Manda → Teevra</em> steps</li>
            <li>Truth-seeking <em>Vāda</em> ethics &amp; interdependence</li>
          </ul>
        </div>
        <div class="doc-card" style="border-top:3px solid #a63d20;">
          <h4>Question &amp; Contextualize · Verse Limits</h4>
          <ul class="slide-points" style="font-size:0.82rem; margin-top:0.4rem;">
            <li>Scripture put above open logic (v. 2.108 &amp; v. 6.32)</li>
            <li>Harsh name-calling against Buddhists (v. 2.31: <em>tamasvinaḥ / maurkhyāt</em>)</li>
            <li>Unverified jumps (4th state v. 1.41; Karma/rebirth v. 6.85)</li>
            <li>14th-century family &amp; birth-duty views (vv. 4.18–4.23, 6.163)</li>
            <li>Pre-modern nature ideas ("sweat-born" creatures &amp; 5-element mixing)</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 21,
    pillar: "ananda",
    hudNode: null,
    time: "21:00",
    beatLabel: "Full Map Recap",
    eyebrow: "SYNTHESIS · RE-CLIMBING THE WHOLE STAIRCASE",
    title: "Core Pictures to Remember <em>Months From Today</em>",
    subtitle: "Every high-impact chapter anchored to one unforgettable visual metaphor across Sat, Chit, and Ananda.",
    retentionNote: "Complete spaced-repetition wrap-up of the curated 10-module + Digest map before closing.",
    sourceBasis: "Complete Synthesis of Chs. 1–6, 7, 10, 11 & Panorama Digest",
    narration: "Let's re-climb the entire map in forty-five seconds so it stays with you. Chapters 1–3: witness awareness outlasts sleep, empty space, and five nested sheaths. Chapter 4: stress follows your Thought Pot rather than the physical Clay Pot alone. Chapters 5–6: drop tiny labels like 'This is that Devadatta' and see the white canvas under shifting paint. Chapter 7: tap your own chest—you are the missing Tenth Man. Chapter 10: watch daily drama from the quiet overhead Theatre Stage Lamp. And Chapter 11: even earthly treats work by quieting craving for three seconds so your own still pond mirrors peace.",
    renderBody: () => `
      <div class="card-grid-3">
        <div class="doc-card" style="border-left:3px solid #9e540c;">
          <h4>Chs. 1–3 · Choir &amp; Sheaths</h4>
          <p>Noise hides calm; strip changing layers and attribute loops (v. 1.50).</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #a63d20;">
          <h4>Ch. 4 · Clay vs. Thought Pot</h4>
          <p>Emotional heat tracks mental stories; spot daydreams before rage hits.</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #a63d20;">
          <h4>Chs. 5–6 · Canvas &amp; Sky</h4>
          <p>Drop clashing outer tags (<em>Upādhi</em>); pure white cloth stays unstained.</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #236b5e;">
          <h4>Ch. 7 · The Tenth Man</h4>
          <p>Direct seeing (<em>Aparokṣa</em>) ends the missing-self panic in <em>Tṛpti</em>.</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #236b5e;">
          <h4>Ch. 10 · Stage Lamp</h4>
          <p>Illuminates patron, dancer, crowd &amp; empty sleep hall calmly (v. 10.12).</p>
        </div>
        <div class="doc-card" style="border-left:3px solid #236b5e;">
          <h4>Ch. 11 · Still Pond</h4>
          <p>Treats pause craving briefly—still focus mirrors lasting inner joy.</p>
        </div>
      </div>
    `
  },
  {
    id: 22,
    pillar: "ananda",
    hudNode: null,
    time: "22:00",
    beatLabel: "24-Hour Experiment",
    eyebrow: "TRANSFER · ONE PRACTICAL HABIT",
    title: "Your <em>24-Hour Experiment</em> for Tomorrow",
    subtitle: "Information fades; testing two questions during tomorrow's first wave of stress rewires memory.",
    retentionNote: "Behavioral transfer lock modeled directly on the reference video's '30-minute experiment for tomorrow'.",
    sourceBasis: "Applied Nididhyasana (vv. 1.53–1.65) + Clay/Thought Pot (vv. 4.33–4.60)",
    narration: "Philosophy only changes your life when tested outside a quiet room. So here is a simple five-minute experiment for tomorrow. The next time irritation, worry, or doom-scrolling hits—maybe over a tense email or delay—pause for thirty seconds and ask just two questions from Panchadashi. Question One from Book Four: how much of this stress is in the Clay Pot of actual facts, and how much is extra heat in my Thought Pot story? Question Two from Books One and Three: notice the quiet awareness that just spotted that emotion—did the anger stain the watcher, or merely pass across the screen? Try it once tomorrow.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:4px solid #a63d20; padding:1.15rem 1.2rem;">
          <h4>Question 1 (Book 4 Test)</h4>
          <p style="font-size:0.95rem; line-height:1.55;">When stress hits tomorrow: <em>How much of this is the objective <strong>Clay Pot</strong>—and how much is commentary inside my <strong>Thought Pot</strong>?</em></p>
        </div>
        <div class="doc-card" style="border-left:4px solid #236b5e; padding:1.15rem 1.2rem;">
          <h4>Question 2 (Books 1 &amp; 3 Test)</h4>
          <p style="font-size:0.95rem; line-height:1.55;">Shift from "I am furious" to: <em>"Who is quietly noticing this burst of anger passing across awareness?"</em></p>
        </div>
      </div>
      <div class="editorial-callout" style="margin-top:1rem;">
        <strong>Why This Works</strong>
        Breaking automatic <em>Tādātmya</em> ("That is ME") interrupts the <em>Manda → Teevra</em> cascade before rumination becomes regret.
      </div>
    `
  },
  {
    id: 23,
    pillar: "ananda",
    hudNode: null,
    time: "23:00",
    beatLabel: "Credits & Close",
    eyebrow: "EPILOGUE · SOURCES & REFLECTION",
    title: "Explore the Interactive Studio &amp; <em>Full Texts</em>",
    subtitle: "Version 2 Deck Complete · Covers Chs. 1–6, 7, 10, 11 + Panorama Digest.",
    retentionNote: "Low-friction final reflection question reinforces viewer synthesis right after finishing.",
    sourceBasis: "Swami Vidyaranya's Original Sanskrit Panchadashi (10 Core Modules + 6-Chapter Digest)",
    narration: "The book that began by asking who keeps watching while your body and thoughts vanish in sleep leaves us with a calm practical compass: notice what fluctuates, question the stories your mind adds, spot the forgotten Tenth Man in your own awareness, light daily life from the overhead Stage Lamp, and rest in built-in stillness. Swami Vidyaranya's original Sanskrit chapters, Guided Story Wizards, interactive labs, flashcards, and full English, Hindi, and Marathi guides await inside Panchadashi Study Studio.",
    renderBody: () => `
      <div class="slide-split">
        <div class="doc-card" style="padding:1rem 1.15rem;">
          <h4>Sources &amp; Study Companion</h4>
          <ul class="slide-points" style="font-size:0.84rem;">
            <li><strong>Primary Classic:</strong> <em>Panchadashi</em> (पञ्चदशी) — Swami Vidyaranya's original Sanskrit verses</li>
            <li><strong>Curated Study Focus:</strong> Guided Story Wizards for Chs. 1–6, 7, 10 &amp; 11 + Panorama Digest of Chs. 8, 9 &amp; 12–15</li>
            <li><strong>Trilingual Studio:</strong> 10 Story Modules + 5 Logic Labs + 44 Flashcards + 15 Quizzes in EN / HI / MR</li>
          </ul>
        </div>
        <div>
          <div class="editorial-callout" style="margin-top:0; padding:1rem 1.15rem;">
            <strong>Closing Question</strong>
            <span style="font-family:var(--font-serif); font-size:1.1rem; color:var(--cream-bright); display:block; margin-top:0.25rem;">
              "Which picture—the Tenth Man, the Overhead Stage Lamp, or the Still Pond—shifted how you see your own mind most today?"
            </span>
          </div>
          <p class="muted-text" style="margin-top:0.9rem; font-size:0.82rem;">
            Version 2 Deck Complete (Version 1 preserved at <code>slides-version1/</code>).
          </p>
        </div>
      </div>
    `
  }
];
