window.PANCHADASHI_DECK = [
  {
    id: 1,
    accent: "gold",
    stepLabel: "Prologue · The Mystery",
    beatLabel: "Sleep Riddle",
    eyebrow: "PROLOGUE · THE CONSTANT WITNESS",
    title: "Where Did <em>You</em> Go During Deep Sleep?",
    takeaway: "Everything around you—and even your thoughts—turns off at night, yet quiet awareness stayed awake.",
    retentionNote: "Starts with an everyday test a 12-year-old already ran last night: deep sleep ends, yet you wake up knowing 'I knew nothing.'",
    sourceBasis: "Swami Vidyaranya's Panchadashi · Book 1 (Tattwa Viveka), vv. 1.3–1.7",
    narration: "Think about last night. When you dreamed, your real bed and school vanished, and you walked inside a dream story. Then in deep sleep, even your dreams turned completely off! Yet when your alarm rang this morning, you didn't feel erased—you woke up saying, 'I slept great, I didn't notice a thing.' Wait: how can you know that nothing happened unless a quiet watcher inside you stayed awake the whole time? That single puzzle kicks off Swami Vidyaranya's classic book, Panchadashi.",
    renderBody: () => `
      <div class="slide-hero-bg" style="background-image:url('assets/slide01_three_states.jpg');"></div>
      <div class="slide-hero-vignette"></div>
      <div style="position:relative; z-index:4; max-width:610px;">
        <div class="story-lines" style="margin-bottom:0.95rem;">
          <p class="story-line">1. In a dream, your real bedroom disappears.</p>
          <p class="story-line">2. In deep sleep, even your thoughts disappear.</p>
          <p class="story-line">3. Yet <strong>you</strong> woke up remembering: <em>"Nothing happened—I slept well."</em></p>
        </div>
        <div class="story-callout" style="max-width:520px;">
          <strong>One Big Question</strong>
          If your body and thoughts keep turning off, what steady light watched all three states?
        </div>
      </div>
    `
  },
  {
    id: 2,
    accent: "gold",
    stepLabel: "The 3-Part Map",
    beatLabel: "Adventure Map",
    eyebrow: "THE ROADMAP · ZERO NUMBERS NEEDED",
    title: "Your 3-Step <em>Adventure Map</em>",
    takeaway: "Panchadashi answers three human questions: What lasts? Why do thoughts stress us? Where does calm joy live?",
    retentionNote: "Replaces overwhelming chapter numbers with 3 simple plain-English questions before introducing any deep philosophy.",
    sourceBasis: "Overall 15-Chapter Architecture · Sat (Existence), Chit (Awareness), Ananda (Peace)",
    narration: "Instead of memorizing fifteen chapter names or confusing numbers, keep just three simple steps in mind. Step One asks what stays real when clothes, moods, and dreams keep changing—called Sat (सत्). Step Two lights up why tiny worries turn into stress inside your head—called Chit (चित्). Step Three reveals why lasting happiness isn't hiding inside a new gadget or trophy, because it is already sitting quietly inside you—called Ananda (आनन्द).",
    renderBody: () => `
      <div class="svg-stage-box" style="padding:0.75rem 0.9rem;">
        <svg viewBox="0 0 760 220" width="100%">
          <!-- Card 1 -->
          <rect x="12" y="18" width="224" height="182" rx="12" fill="rgba(158,84,12,0.10)" stroke="#9e540c" stroke-width="2"/>
          <text x="28" y="46" fill="#9e540c" font-size="11.5" font-weight="700" letter-spacing="1.2">STEP 1 · SAT (सत्)</text>
          <text x="28" y="78" fill="#211509" font-size="17" font-weight="700">Spot What Stays</text>
          <text x="28" y="106" fill="#3b2b1a" font-size="12.5">What never disappears</text>
          <text x="28" y="125" fill="#3b2b1a" font-size="12.5">even when dreams and</text>
          <text x="28" y="144" fill="#3b2b1a" font-size="12.5">thoughts switch off?</text>

          <!-- Arrow 1->2 -->
          <line x1="240" y1="108" x2="264" y2="108" stroke="#6b533b" stroke-width="2.2"/>

          <!-- Card 2 -->
          <rect x="268" y="18" width="224" height="182" rx="12" fill="rgba(166,61,32,0.10)" stroke="#a63d20" stroke-width="2"/>
          <text x="284" y="46" fill="#a63d20" font-size="11.5" font-weight="700" letter-spacing="1.2">STEP 2 · CHIT (चित्)</text>
          <text x="284" y="78" fill="#211509" font-size="17" font-weight="700">Catch Mind Tricks</text>
          <text x="284" y="106" fill="#3b2b1a" font-size="12.5">Why do stories in our head</text>
          <text x="284" y="125" fill="#3b2b1a" font-size="12.5">make us upset faster than</text>
          <text x="284" y="144" fill="#3b2b1a" font-size="12.5">real facts outside?</text>

          <!-- Arrow 2->3 -->
          <line x1="496" y1="108" x2="520" y2="108" stroke="#6b533b" stroke-width="2.2"/>

          <!-- Card 3 -->
          <rect x="524" y="18" width="224" height="182" rx="12" fill="rgba(35,107,94,0.11)" stroke="#236b5e" stroke-width="2"/>
          <text x="540" y="46" fill="#236b5e" font-size="11.5" font-weight="700" letter-spacing="1.2">STEP 3 · ANANDA (आनन्द)</text>
          <text x="540" y="78" fill="#211509" font-size="17" font-weight="700">Find Built-In Calm</text>
          <text x="540" y="106" fill="#3b2b1a" font-size="12.5">Why calm joy was never</text>
          <text x="540" y="125" fill="#3b2b1a" font-size="12.5">missing—only drowned out</text>
          <text x="540" y="144" fill="#3b2b1a" font-size="12.5">by noisy cravings.</text>
        </svg>
      </div>
    `
  },
  {
    id: 3,
    accent: "gold",
    stepLabel: "Part 1 · Come & Go Test",
    beatLabel: "3-Scene Test",
    eyebrow: "PART 1 · THE MOVIE SCREEN RULE",
    title: "The Come-and-Go Test: <em>Changing Movies, One Screen</em>",
    takeaway: "Whatever shows up in one scene and vanishes in the next cannot be the real steady you (Sākṣī साक्षी).",
    retentionNote: "Replaces dry logic tables with a bright 3-panel cinema strip so Anvaya-Vyatireka (अन्वय-व्यतिरेक) makes instant visual sense.",
    sourceBasis: "Book 1 (Tattwa Viveka), vv. 1.3–1.7 & 1.37–1.42",
    narration: "Imagine sitting in a dark cinema watching three scenes play on one wall screen. Scene One is Waking: loud classroom, friends, your physical body. Scene Two is Dream: your body vanishes, only thoughts run wild. Scene Three is Deep Sleep: the projector goes black and thoughts pause! Yet one steady screen stayed underneath all three scenes—otherwise you wouldn't know nothing played. Testing what comes and goes versus what always stays is called Anvaya-Vyatireka (अन्वय-व्यतिरेक), and the quiet watcher is Sākṣī (साक्षी).",
    renderBody: () => `
      <div class="svg-stage-box" style="padding:0.7rem 0.85rem;">
        <svg viewBox="0 0 760 225" width="100%">
          <!-- Continuous Screen Bar along bottom -->
          <rect x="20" y="158" width="720" height="46" rx="10" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2"/>
          <text x="380" y="186" text-anchor="middle" fill="#211509" font-size="14" font-weight="700">STEADY WATCHER (Sākṣī साक्षी) — Stays ON through all 3 scenes (Anvaya अन्वय)</text>

          <!-- Scene 1: Waking -->
          <rect x="20" y="16" width="224" height="122" rx="10" fill="rgba(255,250,238,0.9)" stroke="#6b533b" stroke-width="1.5"/>
          <text x="132" y="44" text-anchor="middle" fill="#9e540c" font-size="12" font-weight="700">SCENE 1 · WAKING (जाग्रत्)</text>
          <text x="132" y="76" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="600">Body + World: ON</text>
          <text x="132" y="102" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="600">Thoughts: ON</text>

          <!-- Scene 2: Dream -->
          <rect x="268" y="16" width="224" height="122" rx="10" fill="rgba(255,250,238,0.9)" stroke="#6b533b" stroke-width="1.5"/>
          <text x="380" y="44" text-anchor="middle" fill="#a63d20" font-size="12" font-weight="700">SCENE 2 · DREAM (स्वप्न)</text>
          <text x="380" y="76" text-anchor="middle" fill="#6b533b" font-size="13">Body + World: OFF</text>
          <text x="380" y="102" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="600">Thoughts: ON</text>

          <!-- Scene 3: Deep Sleep -->
          <rect x="516" y="16" width="224" height="122" rx="10" fill="rgba(255,250,238,0.9)" stroke="#6b533b" stroke-width="1.5"/>
          <text x="628" y="44" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">SCENE 3 · SLEEP (सुषुप्ति)</text>
          <text x="628" y="76" text-anchor="middle" fill="#6b533b" font-size="13">Body + World: OFF</text>
          <text x="628" y="102" text-anchor="middle" fill="#6b533b" font-size="13">Thoughts: OFF</text>
        </svg>
      </div>
      <p class="story-line" style="text-align:center; font-size:0.93rem;"><strong>Come-and-Go Rule:</strong> Things that switch OFF (body &amp; thoughts) are visitors—only the silent Witness stays.</p>
    `
  },
  {
    id: 4,
    accent: "terra",
    stepLabel: "Pratibandha · Part 1",
    beatLabel: "Blocked Signal #1",
    eyebrow: "PART 1 · WHAT IS PRATIBANDHA (प्रतिबन्ध)?",
    title: "Blocked Signal: <em>Why Can't We Feel That Calm?</em>",
    takeaway: "Pratibandha means quiet inner peace gets drowned out—not erased—by loud mental chatter.",
    retentionNote: "Defines Pratibandha clearly in two clean non-overlapping lanes (1 quiet child's voice vs. 99 shouting voices).",
    sourceBasis: "Book 1 (Tattwa Viveka), vv. 1.11–1.13 (Choir Example)",
    narration: "Wait: if calm awareness is always here, why do we feel anxious or moody all day? Vidyaranya names this problem Pratibandha (प्रतिबन्ध), which simply means Signal Blocking. What causes it? Non-stop selfish thoughts: 'Did they like my post? What if I fail?' Think of one hundred kids singing in a packed music room. You see one quiet boy's lips moving softly, so you know he's singing—but ninety-nine shouting voices drown his note out completely.",
    renderBody: () => `
      <div class="slide-split">
        <div class="story-lines">
          <p class="story-line"><strong>What it means:</strong> <em>Pratibandha</em> (प्रतिबन्ध) = signal blocked by louder noise.</p>
          <p class="story-line"><strong>What causes it:</strong> Restless mental chatter—<em>"I want this! What if I lose?"</em></p>
          <p class="story-line"><strong>Example #1 (The School Choir):</strong> One quiet kid is still singing, even when 99 shouting voices drown him out.</p>
        </div>
        <div class="svg-stage-box">
          <svg viewBox="0 0 380 230" width="100%">
            <!-- Top Clean Lane: Calm Signal -->
            <rect x="12" y="12" width="356" height="84" rx="8" fill="rgba(35,107,94,0.09)" stroke="#236b5e" stroke-width="1.3"/>
            <text x="24" y="32" fill="#236b5e" font-size="11" font-weight="700">LANE 1 · QUIET SIGNAL (Always Playing)</text>
            <path d="M 26 65 Q 66 46, 106 65 T 186 65 T 266 65 T 352 65" fill="none" stroke="#236b5e" stroke-width="3"/>

            <!-- Bottom Clean Lane: Loud Ego Noise -->
            <rect x="12" y="112" width="356" height="106" rx="8" fill="rgba(166,61,32,0.09)" stroke="#a63d20" stroke-width="1.3"/>
            <text x="24" y="132" fill="#a63d20" font-size="11" font-weight="700">LANE 2 · 99-KID CHORUS (Worries &amp; Craving)</text>
            <path d="M 26 172 L 42 142 L 58 198 L 74 140 L 90 202 L 106 142 L 122 198 L 138 140 L 154 202 L 170 144 L 186 196 L 202 140 L 218 202 L 234 142 L 250 198 L 266 140 L 282 200 L 298 144 L 314 196 L 330 142 L 352 172" fill="none" stroke="#a63d20" stroke-width="2"/>
          </svg>
        </div>
      </div>
    `
  },
  {
    id: 5,
    accent: "terra",
    stepLabel: "Pratibandha · Part 2",
    beatLabel: "Blocked Signal #2",
    eyebrow: "PART 1 · PRATIBANDHA ILL EFFECTS",
    title: "How Blocking Tricks You <em>Twice</em>",
    takeaway: "Pratibandha first hides your built-in peace, then invents a false alarm crying 'I need more to feel whole!'",
    retentionNote: "Second dedicated slide explains Pratibandha's harmful psychological effects plus an unforgettable Thumb-vs-Sun example.",
    sourceBasis: "Book 1 (Tattwa Viveka), vv. 1.13–1.14 (Nirasya + Viruddhasya)",
    narration: "Here is why Pratibandha (प्रतिबन्ध) hurts so much in daily life—it triggers two harmful effects at once. Effect One: it hides the calm already inside you. Effect Two: it creates the exact opposite feeling—an active panic saying 'Something is missing! Buy more, get more likes!' Think of holding your tiny thumb two inches from your eye: it blocks out a giant star ten million miles away! Nothing happened to the sun—only your tiny noisy thumb jumped right in front.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 380 225" width="100%">
            <!-- Eye -->
            <ellipse cx="48" cy="112" rx="22" ry="14" fill="#fffaf0" stroke="#211509" stroke-width="2"/>
            <circle cx="52" cy="112" r="7" fill="#211509"/>
            <text x="48" y="144" text-anchor="middle" fill="#6b533b" font-size="10.5" font-weight="700">EYE</text>

            <!-- Close Thumb -->
            <rect x="115" y="72" width="26" height="80" rx="12" fill="rgba(166,61,32,0.22)" stroke="#a63d20" stroke-width="2.2"/>
            <text x="128" y="54" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">NOISY THUMB</text>
            <text x="128" y="172" text-anchor="middle" fill="#6b533b" font-size="10">(Tiny Worry Close Up)</text>

            <!-- Blocked view lines stopping cleanly at the Thumb edges -->
            <line x1="70" y1="108" x2="115" y2="88" stroke="#6b533b" stroke-width="1.5"/>
            <line x1="70" y1="116" x2="115" y2="136" stroke="#6b533b" stroke-width="1.5"/>
            <line x1="141" y1="84" x2="262" y2="54" stroke="#6b533b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <line x1="141" y1="140" x2="262" y2="170" stroke="#6b533b" stroke-width="1.4" stroke-dasharray="4,3"/>

            <!-- Big Sun -->
            <circle cx="305" cy="112" r="46" fill="rgba(212,155,56,0.24)" stroke="#9e540c" stroke-width="2.4"/>
            <text x="305" y="109" text-anchor="middle" fill="#9e540c" font-size="12" font-weight="700">GIANT SUN</text>
            <text x="305" y="126" text-anchor="middle" fill="#211509" font-size="10">(Peace Never Left)</text>
          </svg>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="doc-card" style="border-left:4px solid #a63d20;">
            <h4>Ill Effect 1 · Hides Your Calm</h4>
            <p>Like a thumb hiding the sun, close-up worries block out steady peace behind them.</p>
          </div>
          <div class="doc-card" style="border-left:4px solid #9e540c;">
            <h4>Ill Effect 2 · Fakes "Something Is Missing!"</h4>
            <p>Forces you to chase grades, toys, or praise to cure an emptiness that was just noise.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 6,
    accent: "gold",
    stepLabel: "Part 1 · Football Logic",
    beatLabel: "Football Traps",
    eyebrow: "PART 1 · SIMPLE LOGIC PUZZLE (VERSE 1.50)",
    title: "Four Football Passing Mistakes: <em>Why Base Reality Needs Zero Labels</em>",
    takeaway: "If every basic thing needed another helper tag to exist, explanation would loop or run forever without stopping.",
    retentionNote: "Turns verse 1.50's heavy Sanskrit terms into four memorable soccer passing fails any 12-year-old spots instantly.",
    sourceBasis: "Book 1 (Tattwa Viveka), v. 1.50 (Ātmāśraya, Anyonyāśraya, Chakraka, Anavasthā)",
    narration: "Suppose a classmate argues: 'Nothing can just exist cleanly without extra tags—every deep thing needs special rules holding it up!' Swami Vidyaranya compares that claim to four silly football drills. Kick the ball to your own left foot? Self-pass! Two players pass only to each other forever? Ping-pong loop! Three pass in a closed triangle? Circle trap! Or an endless line passes down the field forever? Endless chain—Anavasthā (अनवस्था)! Since an endless stack never hits solid ground, deepest awareness simply is—no extra prop needed.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="display:flex; align-items:center; gap:0.85rem;">
          <svg viewBox="0 0 86 64" width="86" height="64" style="flex-shrink:0;">
            <circle cx="32" cy="32" r="13" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="32" y="36" text-anchor="middle" fill="#211509" font-size="11" font-weight="700">A</text>
            <path d="M 44 21 C 70 6, 70 58, 44 43" fill="none" stroke="#a63d20" stroke-width="2"/>
          </svg>
          <div>
            <h4>1. Self-Pass (<em>Ātmā-Āśraya</em>)</h4>
            <p>One player kicks the ball to his own foot.</p>
          </div>
        </div>
        <div class="doc-card" style="display:flex; align-items:center; gap:0.85rem;">
          <svg viewBox="0 0 86 64" width="86" height="64" style="flex-shrink:0;">
            <circle cx="20" cy="32" r="11" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="20" y="36" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">A</text>
            <circle cx="66" cy="32" r="11" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="2"/>
            <text x="66" y="36" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">B</text>
            <line x1="32" y1="27" x2="54" y2="27" stroke="#a63d20" stroke-width="2"/>
            <line x1="54" y1="37" x2="32" y2="37" stroke="#a63d20" stroke-width="2"/>
          </svg>
          <div>
            <h4>2. Ping-Pong Loop (<em>Anyonya</em>)</h4>
            <p>Two players hold each other up with zero floor.</p>
          </div>
        </div>
        <div class="doc-card" style="display:flex; align-items:center; gap:0.85rem;">
          <svg viewBox="0 0 86 64" width="86" height="64" style="flex-shrink:0;">
            <circle cx="43" cy="13" r="9.5" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="43" y="16.5" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">A</text>
            <circle cx="20" cy="50" r="9.5" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="20" y="53.5" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">B</text>
            <circle cx="66" cy="50" r="9.5" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="66" y="53.5" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">C</text>
            <line x1="36" y1="20" x2="26" y2="41" stroke="#a63d20" stroke-width="1.7"/>
            <line x1="30" y1="50" x2="56" y2="50" stroke="#a63d20" stroke-width="1.7"/>
            <line x1="60" y1="41" x2="50" y2="20" stroke="#a63d20" stroke-width="1.7"/>
          </svg>
          <div>
            <h4>3. Triangle Ring (<em>Chakraka</em>)</h4>
            <p>Three players pass in an endless closed circle.</p>
          </div>
        </div>
        <div class="doc-card" style="display:flex; align-items:center; gap:0.85rem;">
          <svg viewBox="0 0 86 64" width="86" height="64" style="flex-shrink:0;">
            <circle cx="13" cy="32" r="9" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="13" y="35.5" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">1</text>
            <circle cx="40" cy="32" r="9" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="40" y="35.5" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">2</text>
            <circle cx="71" cy="32" r="9" fill="rgba(158,84,12,0.16)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="71" y="35.5" text-anchor="middle" fill="#211509" font-size="9" font-weight="700">∞</text>
            <line x1="22" y1="32" x2="31" y2="32" stroke="#a63d20" stroke-width="1.7"/>
            <line x1="49" y1="32" x2="62" y2="32" stroke="#a63d20" stroke-width="1.7" stroke-dasharray="3,2"/>
          </svg>
          <div>
            <h4>4. Endless Line (<em>Anavasthā</em>)</h4>
            <p>Passing onward forever—the ball never lands!</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 7,
    accent: "gold",
    stepLabel: "Part 1 · Empty Space Test",
    beatLabel: "Space & Exists",
    eyebrow: "PART 1 · BOOK 2 IMAGINATION TEST",
    title: "What Happens If You Erase <em>\"Is Real\"</em> From Empty Space?",
    takeaway: "Being real (Sat सत्) holds up empty space itself—yet you must still look both ways before crossing a busy street!",
    retentionNote: "Pairs a clean subtraction box with Vidyaranya's sharp common-sense rule (never jump in front of danger!).",
    sourceBasis: "Book 2 (Pancha Maha Bhoota Viveka), vv. 2.68 & 2.99",
    narration: "Look at an empty cardboard box. What is inside it? Open space—plus one quiet fact: that space EXISTS. Now try a thought game from Book Two: subtract 'exists' from empty space while keeping the space. Impossible! Everything collapses to zero—so Existence, Sat (सत्), supports space, not the other way around. And Vidyaranya adds a common-sense safety check in verse 2.99: calling shapes temporary does NOT mean stepping in front of a charging elephant—or a speeding school bus!",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 210" width="100%">
            <rect x="16" y="16" width="328" height="58" rx="9" fill="rgba(158,84,12,0.11)" stroke="#9e540c" stroke-width="1.8"/>
            <text x="180" y="40" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="700">Empty Space (Ākāśa आकाश)</text>
            <text x="180" y="60" text-anchor="middle" fill="#6b533b" font-size="11.5">= Open Room + "IS REAL" (Sat सत्)</text>

            <text x="180" y="101" text-anchor="middle" fill="#a63d20" font-size="12.5" font-weight="700">↓ Subtract "IS REAL" ↓</text>

            <rect x="16" y="122" width="328" height="62" rx="9" fill="rgba(166,61,32,0.1)" stroke="#a63d20" stroke-width="1.8" stroke-dasharray="5,4"/>
            <text x="180" y="148" text-anchor="middle" fill="#211509" font-size="13.5" font-weight="700">Zero Left (Nothing Remains)</text>
            <text x="180" y="168" text-anchor="middle" fill="#6b533b" font-size="11.5">"Is Real" was holding up empty space!</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>The Test:</strong> You can empty a room of furniture—not of <em>"It exists"</em> (<em>Sat</em> सत्).</p>
          <p class="story-line"><strong>Safety First (v. 2.99):</strong> Seeing objects change never excuses ignoring a real charging elephant—or traffic!</p>
        </div>
      </div>
    `
  },
  {
    id: 8,
    accent: "terra",
    stepLabel: "Part 1 · 5 Winter Coats",
    beatLabel: "5 Winter Coats",
    eyebrow: "PART 1 · BOOK 3 RIDDLE (PANCHA KOSHA पञ्चकोश)",
    title: "The 5 Winter Coats: <em>Why Can't You Peel the Peeler?</em>",
    takeaway: "You can notice your body, moods, and brain changing—because the real Watcher is the eye doing the looking!",
    retentionNote: "Five winter coats + 'why eyeballs don't need an eyeball #2' instantly solves the 'nothing left at the center' riddle.",
    sourceBasis: "Book 3 (Pancha Kosha Viveka), vv. 3.1–3.12 & 3.35",
    narration: "Suppose you wear five winter coats: food-body, breath-energy, grumpy moods, smart brain, and sleepy comfort. One day a clever friend says, 'If you peel off all five coats like onion skins, nothing will be left!' Swami Vidyaranya smiles in verse 3.12: True—no coat or thing will remain. But WHO just noticed the pile of five empty coats on the floor? Your own eyeball can see every poster in your room without needing a second eyeball behind it. Likewise, quiet awareness knows itself directly!",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 225" width="100%">
            <ellipse cx="180" cy="114" rx="164" ry="100" fill="rgba(158,84,12,0.06)" stroke="#7a5e42" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="180" y="31" text-anchor="middle" fill="#6b533b" font-size="10.5" font-weight="600">Coat 1: Physical Body (Annamaya)</text>

            <ellipse cx="180" cy="116" rx="134" ry="78" fill="rgba(158,84,12,0.08)" stroke="#7a5e42" stroke-width="1.5" stroke-dasharray="4,3"/>
            <text x="180" y="55" text-anchor="middle" fill="#6b533b" font-size="10.5" font-weight="600">Coat 2: Breath &amp; Energy (Prāṇamaya)</text>

            <ellipse cx="180" cy="118" rx="104" ry="56" fill="rgba(166,61,32,0.08)" stroke="#a63d20" stroke-width="1.5"/>
            <text x="180" y="79" text-anchor="middle" fill="#a63d20" font-size="10.5" font-weight="600">Coat 3: Moods (Manomaya)</text>

            <ellipse cx="180" cy="120" rx="76" ry="37" fill="rgba(158,84,12,0.10)" stroke="#9e540c" stroke-width="1.6"/>
            <text x="180" y="101" text-anchor="middle" fill="#9e540c" font-size="10" font-weight="600">4. Brain + 5. Sleep</text>

            <circle cx="180" cy="128" r="21" fill="rgba(35,107,94,0.22)" stroke="#236b5e" stroke-width="2.2"/>
            <text x="180" y="132" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">YOU</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Friend's Riddle:</strong> "If you take off every coat, doesn't nothing remain?"</p>
          <p class="story-line"><strong>Smart Answer:</strong> Yes—zero objects remain. Yet <strong>who</strong> is looking at the empty coats?</p>
          <p class="story-line">Your eye doesn't need a second eyeball behind it to see!</p>
        </div>
      </div>
    `
  },
  {
    id: 9,
    accent: "terra",
    stepLabel: "Part 2 · Mind Stickers",
    beatLabel: "1 Trophy, 3 Moods",
    eyebrow: "PART 2 · BOOK 4 MIND vs. FACT",
    title: "Same Shiny Trophy, <em>Three Opposite Moods</em>",
    takeaway: "Nature makes neutral objects (Īśwara-Sṛṣṭi ईश्वरसृष्टि); our brains slap emotional stickers on them (Jīva-Sṛṣṭi जीवसृष्टि).",
    retentionNote: "Crystal-clear triangle shows how the same trophy triggers cheers, jealousy, or calm purely inside three viewers' minds.",
    sourceBasis: "Book 4 (Dvaita Viveka), vv. 4.1 & 4.21 (One Diamond / Three Reactions)",
    narration: "Put one shiny gold trophy on a table after a school race. The winner cheers with joy! The second-place kid scowls in jealousy! Meanwhile, a stray sparrow sitting on the windowsill feels zero excitement or anger—it just sees metal. Did the physical trophy change by a single atom? Not at all! Nature built the neutral trophy, but our minds painted invisible stickers on it: 'Love it!', 'Hate it!', or 'Whatever.'",
    renderBody: () => `
      <div class="slide-split">
        <div class="story-lines">
          <p class="story-line"><strong>World Fact (<em>Īśwara-Sṛṣṭi</em>):</strong> One shiny metal trophy sitting on a table.</p>
          <p class="story-line"><strong>Brain Stickers (<em>Jīva-Sṛṣṭi</em>):</strong> Invisible mental tags saying <em>"Best day ever!"</em> or <em>"So unfair!"</em></p>
          <p class="story-line">Change your mental sticker, and the exact same object stops hurting.</p>
        </div>
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 218" width="100%">
            <text x="180" y="20" text-anchor="middle" fill="#6b533b" font-size="10.5" font-weight="700">1 NEUTRAL OBJECT (v. 4.21)</text>
            <polygon points="180,32 206,58 180,84 154,58" fill="rgba(158,84,12,0.18)" stroke="#9e540c" stroke-width="2.2"/>
            <line x1="160" y1="78" x2="66" y2="142" stroke="#236b5e" stroke-width="2"/>
            <line x1="180" y1="86" x2="180" y2="142" stroke="#a63d20" stroke-width="2"/>
            <line x1="200" y1="78" x2="294" y2="142" stroke="#9e540c" stroke-width="2"/>

            <rect x="16" y="144" width="100" height="58" rx="8" fill="rgba(35,107,94,0.12)" stroke="#236b5e"/>
            <text x="66" y="168" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">Winner</text>
            <text x="66" y="187" text-anchor="middle" fill="#211509" font-size="11">"Joy!" (Priya)</text>

            <rect x="130" y="144" width="100" height="58" rx="8" fill="rgba(166,61,32,0.12)" stroke="#a63d20"/>
            <text x="180" y="168" text-anchor="middle" fill="#a63d20" font-size="12" font-weight="700">Rival</text>
            <text x="180" y="187" text-anchor="middle" fill="#211509" font-size="11">"Rage!" (Apriya)</text>

            <rect x="244" y="144" width="100" height="58" rx="8" fill="rgba(158,84,12,0.12)" stroke="#9e540c"/>
            <text x="294" y="168" text-anchor="middle" fill="#9e540c" font-size="12" font-weight="700">Bird</text>
            <text x="294" y="187" text-anchor="middle" fill="#211509" font-size="11">Calm (Upekṣya)</text>
          </svg>
        </div>
      </div>
    `
  },
  {
    id: 10,
    accent: "terra",
    stepLabel: "Part 2 · Two Pots Story",
    beatLabel: "Clay vs. Thought",
    eyebrow: "PART 2 · STRESS TEST (vv. 4.31–4.37)",
    title: "The Clay Pot vs. The Thought Pot: <em>Father &amp; Son</em>",
    takeaway: "Real physical facts exist—yet emotional suffering tracks the story inside your head (Dhīmaya धीमय), not the fact alone.",
    retentionNote: "Uses Vidyaranya's unforgettable Father & Son abroad test alongside Two Pots artwork.",
    sourceBasis: "Book 4 (Dvaita Viveka), vv. 4.31–4.37",
    narration: "Wait—is Panchadashi saying the outside world isn't real? No! Verse 4.36 says clearly: physical Clay Pots exist outside your head. Still, feelings follow your Thought Pot inside. Imagine a dad whose son is studying safely abroad. Someone sends a fake scary message: 'Your son is lost!' Even though the boy is totally fine, the dad bursts into tears. Meanwhile, if something bad really happens far away before news arrives, the dad still smiles happily. Pain follows our mental story!",
    renderBody: () => `
      <div class="slide-split art-left">
        <div class="art-frame">
          <img src="assets/slide10_two_pots.jpg" alt="Clay Pot contrasted with Thought Pot in the mind" />
          <div class="art-caption">Real Clay Pot (Mṛṇmaya) vs. Story Inside Head (Dhīmaya)</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="doc-card" style="border-left:4px solid #a63d20;">
            <h4>Case A · Fake Scary Rumor</h4>
            <p>Son is 100% safe abroad. Mind hears "Lost!" → <strong>Dad cries right now.</strong></p>
          </div>
          <div class="doc-card" style="border-left:4px solid #236b5e;">
            <h4>Case B · Real Trouble, No Message Yet</h4>
            <p>Trouble happened. Mind thinks "Safe!" → <strong>Dad feels calm.</strong></p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 11,
    accent: "terra",
    stepLabel: "Part 2 · Snowball Trap",
    beatLabel: "Daydream → Rage",
    eyebrow: "PART 2 · HABITS & HONESTY (vv. 4.52–4.63)",
    title: "How Tiny Daydreams Roll Into Anger—<em>&amp; No Cheap Excuses</em>",
    takeaway: "Little brooding thoughts (Manda मन्द) snowball into outbursts (Teevra तीव्र)—and never excuse bad behavior.",
    retentionNote: "Downhill staircase makes habit escalation visual; directly blocks 'spiritual bypassing' excuses.",
    sourceBasis: "Book 4 (Dvaita Viveka), vv. 4.52–4.63 & 4.67 (Gita 2.62 cascade)",
    narration: "Many people think tiny grumpy daydreams are harmless as long as they don't yell. Look at this four-step staircase from Book Four: one idle daydream creates strong craving; blocked craving explodes into anger; anger scrambles clear thinking! And Vidyaranya calls out fake spiritual excuses too: saying 'I am just the detached Witness so unkindness doesn't matter!' is like mixing honey and poison in one cup. Real clarity burns selfish anger down like burnt paper—harmless ash!",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 218" width="100%">
            <text x="14" y="20" fill="#a63d20" font-size="11" font-weight="700">TINY SPARKS SNOWBALL DOWNHILL</text>
            <polyline points="20,52 96,52 96,90 172,90 172,128 248,128 248,166 338,166" fill="none" stroke="#6b533b" stroke-width="2.2"/>
            <circle cx="58" cy="40" r="10" fill="#9e540c"/>
            <circle cx="134" cy="78" r="11" fill="#9e540c"/>
            <circle cx="210" cy="116" r="13" fill="#a63d20"/>
            <circle cx="292" cy="150" r="16" fill="#a63d20"/>
            <text x="58" y="70" text-anchor="middle" fill="#6b533b" font-size="10.5">1. Daydream</text>
            <text x="134" y="108" text-anchor="middle" fill="#6b533b" font-size="10.5">2. Want Badly</text>
            <text x="210" y="146" text-anchor="middle" fill="#211509" font-size="10.5" font-weight="700">3. Blocked! Rage</text>
            <text x="292" y="188" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">4. Regret</text>
          </svg>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div class="story-callout terra">
            <strong>Catch It at Step 1</strong>
            It takes ten times less energy to pause a small daydream than to stop a full blowout at Step 3.
          </div>
          <div class="story-callout">
            <strong>Zero Fake Excuses (v. 4.52)</strong>
            "I'm just watching!" never excuses being cruel or unfair—real wisdom leaves selfishness like harmless burnt-paper ash.
          </div>
        </div>
      </div>
    `
  },
  {
    id: 12,
    accent: "terra",
    stepLabel: "Part 2 · Painted Cloth",
    beatLabel: "Painted Cloth",
    eyebrow: "PART 2 · BOOK 6 SIGNATURE PICTURE (CHITRA DĪPA चित्रदीप)",
    title: "Painted Rainstorms Never <em>Wet the Canvas</em>",
    takeaway: "All life's bright drama paints itself across Awareness—yet changing events never stain what holds them.",
    retentionNote: "Gives Chitra Deepa's famous canvas scroll its own dedicated, uncrowded slide before introducing the 4 Sky comparisons.",
    sourceBasis: "Book 6 (Chitra Deepa), vv. 6.1–6.9",
    narration: "Book Six—Chitra Deepa (चित्रदीप), the Lamp of the Picture—gives us a picture you will remember all week. Watch an artist unroll a clean white linen scroll. First come faint pencil outlines, then glowing towns, tiny people wearing colorful jackets, and even dark thunderclouds painted across the sky! Now ask yourself: when dark rainstorms are painted on top, does the white cloth underneath ever get wet or torn? Never! Changing moods move across awareness just like paint across clean cloth.",
    renderBody: () => `
      <div class="slide-split art-left">
        <div class="art-frame">
          <img src="assets/slide12_canvas.jpg" alt="Backlit white linen scroll painted with outlines and towns" />
          <div class="art-caption">1. Clean Cloth → 2. Sketch → 3. Painted Towns &amp; Storms</div>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Look Behind the Paint:</strong> An artist paints bright sunshine and scary storms on the exact same white scroll.</p>
          <p class="story-line">Painted fire never burns the cloth; painted rain never wets it.</p>
          <p class="story-line">Your <strong>Watcher (<em>Sākṣī</em> साक्षी)</strong> stays clean behind every shifting day.</p>
        </div>
      </div>
    `
  },
  {
    id: 13,
    accent: "terra",
    stepLabel: "Part 2 · Four Skies",
    beatLabel: "One Sky, 4 Views",
    eyebrow: "PART 2 · FOUR SKIES TEST (VERSE 6.18)",
    title: "Is the Sky Inside a Bucket <em>Cut Off From Outside?</em>",
    takeaway: "Your anxious mood is just shaky water in a bucket reflecting the sky—nothing ever cracked the open sky above.",
    retentionNote: "Dedicated visual container diagram shows how open sky, cloud-sky, jar-sky, and bucket-puddle sky are really one continuous sky.",
    sourceBasis: "Book 6 (Chitra Deepa), v. 6.18 (Chaturvidha Ākāśa)",
    narration: "Verse 6.18 swaps canvas paint for four places you see the sky. One: wide open sky outdoors—Brahman (ब्रह्मन्). Two: sky shining inside towering clouds—cosmic order, Īśwara (ईश्वर). Three: calm open space sitting quietly inside an empty jar—your steady Witness, Kūṭastha (कूटस्थ). Four: sky jiggling wildly in a puddle inside a carried bucket—your stressed everyday self, Jīva (जीव)! When the bucket sloshes, only the water wiggles—the real sky never shook!",
    renderBody: () => `
      <div class="svg-stage-box" style="padding:0.75rem 0.9rem;">
        <svg viewBox="0 0 760 225" width="100%">
          <!-- Outer Open Sky frame -->
          <rect x="14" y="10" width="732" height="205" rx="14" fill="rgba(35,107,94,0.06)" stroke="#9e540c" stroke-width="2" stroke-dasharray="6,4"/>
          <text x="380" y="34" text-anchor="middle" fill="#9e540c" font-size="13" font-weight="700">1. WIDE OPEN SKY · Brahman (ब्रह्मन्) — Everywhere Without Borders</text>

          <!-- Box 2: Clouds -->
          <rect x="34" y="54" width="218" height="142" rx="11" fill="rgba(35,107,94,0.10)" stroke="#236b5e" stroke-width="1.7"/>
          <text x="143" y="84" text-anchor="middle" fill="#236b5e" font-size="12.5" font-weight="700">2. SKY IN CLOUDS</text>
          <text x="143" y="106" text-anchor="middle" fill="#211509" font-size="12" font-weight="600">Īśwara (ईश्वर)</text>
          <text x="143" y="138" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Sky mirrored across</text>
          <text x="143" y="156" text-anchor="middle" fill="#3b2b1a" font-size="11.5">nature's giant rules</text>

          <!-- Box 3: Empty Jar -->
          <rect x="271" y="54" width="218" height="142" rx="11" fill="rgba(158,84,12,0.10)" stroke="#9e540c" stroke-width="1.7"/>
          <text x="380" y="84" text-anchor="middle" fill="#9e540c" font-size="12.5" font-weight="700">3. QUIET JAR SPACE</text>
          <text x="380" y="106" text-anchor="middle" fill="#211509" font-size="12" font-weight="600">Kūṭastha (कूटस्थ)</text>
          <text x="380" y="138" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Calm unmoving space</text>
          <text x="380" y="156" text-anchor="middle" fill="#3b2b1a" font-size="11.5">inside an empty jar</text>

          <!-- Box 4: Shaky Puddle Bucket -->
          <rect x="508" y="54" width="218" height="142" rx="11" fill="rgba(166,61,32,0.10)" stroke="#a63d20" stroke-width="1.7"/>
          <text x="617" y="84" text-anchor="middle" fill="#a63d20" font-size="12.5" font-weight="700">4. SHAKY WATER</text>
          <text x="617" y="106" text-anchor="middle" fill="#211509" font-size="12" font-weight="600">Jīva (जीव)</text>
          <text x="617" y="138" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Sky wiggling in a bucket:</text>
          <text x="617" y="156" text-anchor="middle" fill="#3b2b1a" font-size="11.5">only the water shakes!</text>
        </svg>
      </div>
    `
  },
  {
    id: 14,
    accent: "terra",
    stepLabel: "Part 2 · Flipbook Clue",
    beatLabel: "Flipbook Cinema",
    eyebrow: "PART 2 · BOOK 6.1 DETECTIVE PUZZLE (vv. 6.58–6.76)",
    title: "If Thoughts Flash Like a Flipbook, <em>Who Sees the Movie?</em>",
    takeaway: "Separate 24-frames-per-second cartoon pages need one steady Viewer watching them turn—or you would never spot motion!",
    retentionNote: "Turns Book 6.1's Yogācāra vs. Void debate into an awesome flipbook cartoon test a 12-year-old immediately grasps.",
    sourceBasis: "Book 6 (Chitra Deepa), vv. 6.58–6.77 & 6.85",
    narration: "Some thinkers say: 'There is no steady watcher at all—you are just one flashing thought after another!' Think of a pocket flipbook drawing. Frame One shows a ball on the left; Frame Two shows it in the middle; Frame Three shows it on the right. If Frame One completely died before Frame Two flashed—with nobody watching both—who could ever see the ball move? Even saying 'Nothing exists!' takes someone awake to spot the emptiness!",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 212" width="100%">
            <text x="180" y="22" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">FLASHING FRAMES NEED 1 STEADY EYE</text>
            <rect x="20" y="42" width="90" height="72" rx="7" fill="rgba(255,250,238,0.95)" stroke="#6b533b"/>
            <circle cx="44" cy="78" r="10" fill="#a63d20"/>
            <text x="65" y="132" text-anchor="middle" fill="#6b533b" font-size="10">Thought 1</text>

            <rect x="135" y="42" width="90" height="72" rx="7" fill="rgba(255,250,238,0.95)" stroke="#6b533b"/>
            <circle cx="180" cy="78" r="10" fill="#a63d20"/>
            <text x="180" y="132" text-anchor="middle" fill="#6b533b" font-size="10">Thought 2</text>

            <rect x="250" y="42" width="90" height="72" rx="7" fill="rgba(255,250,238,0.95)" stroke="#6b533b"/>
            <circle cx="316" cy="78" r="10" fill="#a63d20"/>
            <text x="295" y="132" text-anchor="middle" fill="#6b533b" font-size="10">Thought 3</text>

            <rect x="34" y="150" width="292" height="42" rx="8" fill="rgba(158,84,12,0.14)" stroke="#9e540c" stroke-width="1.7"/>
            <text x="180" y="175" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">1 Steady Watcher strings all flashes together!</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Flipbook Puzzle (v. 6.72):</strong> Flashy thoughts disappear in half a second—something steady must watch them pass.</p>
          <p class="story-line"><strong>Pure Zero Test (v. 6.76):</strong> Even noticing "Wait, my mind is blank!" proves the Watcher is awake.</p>
        </div>
      </div>
    `
  },
  {
    id: 15,
    accent: "terra",
    stepLabel: "Part 2 · Coasting Fan",
    beatLabel: "Coasting Fan",
    eyebrow: "PART 2 · LIFE AFTER CLARITY (VERSE 6.53)",
    title: "Flip the Wall Switch Off: <em>Why Does the Fan Still Spin?</em>",
    takeaway: "Letting go of fear doesn't freeze life—your body-mind coasts smoothly like a fan after the switch turns off (Prārabdha प्रारब्ध).",
    retentionNote: "Dedicated slide answers a key kid question: 'If wise people stop worrying so much, why don't they turn into statues?'",
    sourceBasis: "Book 6, v. 6.53 & Book 2, v. 2.104 (Prārabdha Karma)",
    narration: "Kids often ask a great question: 'If wise people stop worrying about ego, why don't they just freeze like statues?' Think about a ceiling fan spinning fast. Click the wall switch OFF—no new power enters the motor. Yet do the blades slam to a dead stop mid-air? No! They glide quietly in circles using leftover breeze—what Sanskrit calls Prārabdha (प्रारब्ध). Once fear switches off, normal life finishes smoothly without panic.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 215" width="100%">
            <rect x="24" y="54" width="106" height="62" rx="8" fill="rgba(166,61,32,0.12)" stroke="#a63d20" stroke-width="2"/>
            <text x="77" y="81" text-anchor="middle" fill="#a63d20" font-size="12" font-weight="700">SWITCH: OFF</text>
            <text x="77" y="100" text-anchor="middle" fill="#6b533b" font-size="10.5">(Ego Worry Ends)</text>

            <line x1="130" y1="85" x2="178" y2="85" stroke="#6b533b" stroke-width="2" stroke-dasharray="4,3"/>

            <!-- Ceiling fan cleanly spaced on right -->
            <circle cx="255" cy="94" r="12" fill="#9e540c"/>
            <ellipse cx="255" cy="54" rx="11" ry="26" fill="rgba(158,84,12,0.28)" stroke="#9e540c" stroke-width="1.6"/>
            <ellipse cx="289" cy="113" rx="25" ry="11" transform="rotate(-28 289 113)" fill="rgba(158,84,12,0.28)" stroke="#9e540c" stroke-width="1.6"/>
            <ellipse cx="221" cy="113" rx="25" ry="11" transform="rotate(28 221 113)" fill="rgba(158,84,12,0.28)" stroke="#9e540c" stroke-width="1.6"/>
            <path d="M 204 42 A 64 64 0 0 1 306 42" fill="none" stroke="#236b5e" stroke-width="2.2" stroke-dasharray="5,3"/>
            <text x="180" y="176" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">Still Gliding Smoothly (Prārabdha प्रारब्ध)</text>
            <text x="180" y="196" text-anchor="middle" fill="#6b533b" font-size="10.5">Leftover breeze keeps daily life moving without stress.</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Switch Off:</strong> Seeing clearly cuts off fresh fear and selfish clinging right away.</p>
          <p class="story-line"><strong>Leftover Breeze:</strong> Existing skills, humor, and friendships keep coasting naturally.</p>
          <p class="story-line">You still play, learn, and help others—just without constant panic.</p>
        </div>
      </div>
    `
  },
  {
    id: 16,
    accent: "teal",
    stepLabel: "Part 3 · Same Friend Rule",
    beatLabel: "Devadatta Rule",
    eyebrow: "PART 3 · BOOK 5 SAME-PERSON RULE",
    title: "Meeting Your Old Friend <em>Ten Years Later</em>",
    takeaway: "Just as you drop old height and new glasses to say 'Same friend!', drop outer outfits to spot one shared Awareness (Tat Twam Asi तत्त्वमसि).",
    retentionNote: "Explains Bhāga-Tyāga Lakṣaṇa (भाग-त्याग लक्षणा) cleanly using the famous Devadatta reunion story.",
    sourceBasis: "Book 5 (Mahavakya Viveka), vv. 5.1–5.8 & Book 1, v. 1.47",
    narration: "How can an ancient sentence like 'Tat Twam Asi' (तत्त्वमसि)—'You Are That'—compare one small kid with the giant universe? Use a smart word trick called Bhāga-Tyāga Lakṣaṇa (भाग-त्याग लक्षणा): Drop the Clashing Parts! Imagine bumping into your third-grade classmate Devadatta ten years later. Back then he wore a red cap and stood four feet tall. Now he's six feet tall in glasses! Do you panic because caps don't match glasses? No—you drop the changing outfits and say, 'Hey, same friend!'",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 212" width="100%">
            <rect x="14" y="18" width="144" height="86" rx="9" fill="rgba(158,84,12,0.11)" stroke="#9e540c" stroke-width="1.6"/>
            <text x="86" y="42" text-anchor="middle" fill="#9e540c" font-size="11.5" font-weight="700">10 YEARS AGO</text>
            <text x="86" y="65" text-anchor="middle" fill="#6b533b" font-size="11">4 ft tall · Red cap</text>
            <text x="86" y="85" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">+ Same Friend</text>

            <text x="180" y="66" text-anchor="middle" fill="#236b5e" font-size="16" font-weight="700">=</text>

            <rect x="202" y="18" width="144" height="86" rx="9" fill="rgba(35,107,94,0.11)" stroke="#236b5e" stroke-width="1.6"/>
            <text x="274" y="42" text-anchor="middle" fill="#236b5e" font-size="11.5" font-weight="700">TODAY</text>
            <text x="274" y="65" text-anchor="middle" fill="#6b533b" font-size="11">6 ft tall · Glasses</text>
            <text x="274" y="85" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">+ Same Friend</text>

            <rect x="34" y="128" width="292" height="62" rx="10" fill="rgba(255,250,238,0.95)" stroke="#236b5e" stroke-width="1.8"/>
            <text x="180" y="153" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">DROP OUTFITS (Bhāga-Tyāga भाग-त्याग)</text>
            <text x="180" y="174" text-anchor="middle" fill="#211509" font-size="11.5">Keep what matches: "Hey! Same Awareness!"</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Ignore Clashing Outfits:</strong> Tiny kid body vs. huge cosmos are just different jackets.</p>
          <p class="story-line"><strong>Keep What Matches:</strong> The exact same silent <em>Awareness</em> lives inside every being.</p>
        </div>
      </div>
    `
  },
  {
    id: 17,
    accent: "teal",
    stepLabel: "Part 3 · Jar vs. Dye",
    beatLabel: "Jar vs. Red Cloth",
    eyebrow: "PART 3 · BOOK 5 OUTER LIMIT vs. STAIN",
    title: "A Jar Borders the Air—<em>It Never Paints the Air Inside</em>",
    takeaway: "Your body marks a border around awareness like an empty jar (Upādhi उपाधि)—and boasting about Truth is bragging over empty wheat husks!",
    retentionNote: "Gives Book 5's Upādhi vs. Viśeṣaṇa visual and anti-arrogance 'Husk vs. Grain' warning its own crisp unhurried slide.",
    sourceBasis: "Book 5 (Mahavakya Viveka), vv. 5.1–5.8",
    narration: "Book Five uses a clever comparison to keep pride out. Red dye soaks deep into cotton threads, staining every fiber permanently—called Viśeṣaṇa (विशेषण). By contrast, a painted clay jar merely wraps around empty air from the outside—called Upādhi (उपाधि)—never dyeing the air inside red or square! Likewise, body pains don't dye quiet awareness. And Vidyaranya adds a sharp laugh in Book Five: bragging 'Look how enlightened I am!' is throwing away wheat grain to show off empty chaff!",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 212" width="100%">
            <!-- Jar Left -->
            <path d="M 48 56 L 40 132 Q 80 152 120 132 L 112 56" fill="rgba(35,107,94,0.10)" stroke="#9e540c" stroke-width="2.4"/>
            <text x="80" y="98" text-anchor="middle" fill="#236b5e" font-size="12" font-weight="700">Clean Air</text>
            <text x="80" y="116" text-anchor="middle" fill="#6b533b" font-size="10.5">(Unstained!)</text>
            <text x="80" y="172" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">Upādhi (उपाधि)</text>
            <text x="80" y="190" text-anchor="middle" fill="#6b533b" font-size="10">Outer frame only</text>

            <!-- Dyed Cloth Right -->
            <rect x="210" y="56" width="104" height="80" rx="5" fill="rgba(166,61,32,0.20)" stroke="#a63d20" stroke-width="2.2"/>
            <text x="262" y="98" text-anchor="middle" fill="#a63d20" font-size="12" font-weight="700">Dyed Red</text>
            <text x="262" y="116" text-anchor="middle" fill="#211509" font-size="10.5">(Soaked threads)</text>
            <text x="262" y="172" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">Viśeṣaṇa (विशेषण)</text>
            <text x="262" y="190" text-anchor="middle" fill="#6b533b" font-size="10">Deeply stained</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Outer Frame Only:</strong> Sad days surround calm awareness like jar walls—they never soak in.</p>
          <p class="story-line"><strong>Zero Ego Bragging (Book 5):</strong> Showing off spiritual pride is selling empty grain husks after dropping the wheat!</p>
        </div>
      </div>
    `
  },
  {
    id: 18,
    accent: "teal",
    stepLabel: "10th Swimmer · Part 1",
    beatLabel: "10th Friend Story",
    eyebrow: "PART 3 · BOOK 7 CLASSIC STORY (TṚPTI DĪPA तृप्तिदीप)",
    title: "The Mystery of the <em>Missing 10th Friend</em>",
    takeaway: "Sometimes we panic looking everywhere outside for what is literally holding the counting clipboard—yourself!",
    retentionNote: "Devotes a clean visual slide strictly to counting 1..9 across the river so the twist lands powerfully on Slide 19.",
    sourceBasis: "Book 7 (Tripti Dipa), vv. 7.22–7.27 (Daśamaḥ Tvam Asi Story)",
    narration: "Ten best friends swim across a rushing river together. Safe on the far grassy bank, the group leader starts counting to make sure nobody got swept away: 'One, two, three, four, five, six, seven, eight, nine!' His heart sinks. Nine?! He checks twice, three times—still only nine! All nine friends start crying for poor missing friend number ten. Why couldn't any of them see who was missing? Because every single counter kept forgetting to count HIMSELF!",
    renderBody: () => `
      <div class="svg-stage-box" style="padding:0.8rem 1rem;">
        <svg viewBox="0 0 760 218" width="100%">
          <!-- River Left -->
          <rect x="14" y="16" width="136" height="186" rx="10" fill="rgba(35,107,94,0.14)" stroke="#236b5e" stroke-width="1.6"/>
          <path d="M 32 52 Q 56 38, 82 52 T 132 52" fill="none" stroke="#236b5e" stroke-width="2"/>
          <path d="M 32 98 Q 56 84, 82 98 T 132 98" fill="none" stroke="#236b5e" stroke-width="2"/>
          <path d="M 32 144 Q 56 130, 82 144 T 132 144" fill="none" stroke="#236b5e" stroke-width="2"/>
          <text x="82" y="182" text-anchor="middle" fill="#236b5e" font-size="11.5" font-weight="700">SWIFT RIVER</text>

          <!-- Bank Right: 9 Counted Friends + 1 Counter -->
          <rect x="172" y="16" width="574" height="186" rx="10" fill="rgba(255,250,238,0.92)" stroke="#6b533b" stroke-width="1.6"/>
          <text x="459" y="44" text-anchor="middle" fill="#9e540c" font-size="12" font-weight="700">ON THE FAR BANK: COUNTING EVERYONE EXCEPT YOURSELF</text>

          <circle cx="215" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="215" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">1</text>
          <circle cx="262" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="262" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">2</text>
          <circle cx="309" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="309" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">3</text>
          <circle cx="356" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="356" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">4</text>
          <circle cx="403" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="403" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">5</text>
          <circle cx="450" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="450" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">6</text>
          <circle cx="497" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="497" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">7</text>
          <circle cx="544" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="544" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">8</text>
          <circle cx="591" cy="96" r="17" fill="rgba(35,107,94,0.18)" stroke="#236b5e" stroke-width="1.8"/><text x="591" y="101" text-anchor="middle" fill="#211509" font-size="12" font-weight="700">9</text>

          <circle cx="668" cy="96" r="24" fill="rgba(166,61,32,0.2)" stroke="#a63d20" stroke-width="2.4" stroke-dasharray="4,3"/>
          <text x="668" y="101" text-anchor="middle" fill="#a63d20" font-size="14" font-weight="700">?</text>
          <text x="668" y="142" text-anchor="middle" fill="#a63d20" font-size="11" font-weight="700">The Counter!</text>

          <text x="400" y="172" text-anchor="middle" fill="#3b2b1a" font-size="13">"1, 2, 3... 9! Oh no—#10 is gone!" (Forgot to count himself!)</text>
        </svg>
      </div>
    `
  },
  {
    id: 19,
    accent: "teal",
    stepLabel: "10th Swimmer · Part 2",
    beatLabel: "You Are #10!",
    eyebrow: "PART 3 · BOOK 7 CONTENTMENT (TṚPTI तृप्ति)",
    title: "One Tap on the Chest: <em>\"Wait—YOU Are #10!\"</em>",
    takeaway: "Peace isn't hiding in some far-off goal—seeing right here (Aparokṣa अपरोक्ष) stops the frantic search instantly.",
    retentionNote: "Contrasts endless external searching ('Parokṣa' = hearing about #10) with instant direct seeing ('Aparokṣa' = spotting yourself).",
    sourceBasis: "Book 7 (Tripti Dipa), vv. 7.26–7.45 & 7.253–7.298",
    narration: "Then a passerby walks past and hears them crying. He asks them to count again. 'One... nine!' The stranger gently taps the leader's chest: 'You are the Tenth!' Instantly, nobody jumps back into the river to rescue a stranger—everyone starts laughing! Book Seven uses this to explain human worry: hearing 'Happiness exists!' is indirect knowledge, Parokṣa (परोक्ष)—helpful for stopping despair, yet not enough until you notice right here, Aparokṣa (अपरोक्ष): the quiet observer was never lost!",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:4px solid #9e540c; padding:1.05rem;">
          <h4>Step 1 · Hearing It's True (<em>Parokṣa</em> परोक्ष)</h4>
          <p style="margin-top:0.3rem;">"Someone wise says #10 survived." You feel hopeful—yet still keep looking around.</p>
        </div>
        <div class="doc-card" style="border-left:4px solid #236b5e; padding:1.05rem;">
          <h4>Step 2 · Pointing to Yourself (<em>Aparokṣa</em> अपरोक्ष)</h4>
          <p style="margin-top:0.3rem;">"Tap—YOU are #10!" The search ends in one second because #10 never drowned.</p>
        </div>
      </div>
      <div class="story-callout teal">
        <strong>Lasting Relief (<em>Tṛpti</em> तृप्ति)</strong>
        Just like #10 didn't appear out of thin air, calm contentment wasn't missing—you stopped overlooking the counter!
      </div>
    `
  },
  {
    id: 20,
    accent: "teal",
    stepLabel: "Part 3 · Stage Lamp",
    beatLabel: "Stage Lamp",
    eyebrow: "PART 3 · BOOK 10 WITNESS IN DAILY LIFE (NĀṬAKA DĪPA नाटकदीप)",
    title: "The Overhead Theatre Lamp: <em>Shining Without Drama</em>",
    takeaway: "Notice daily wins, losses, and quiet breaks like an overhead stage lamp—bright, fair, and never swept away.",
    retentionNote: "Warm theatre diagram clearly separates the calm overhead Lamp from the actors and audience below.",
    sourceBasis: "Book 10 (Nataka Dipa), vv. 10.10–10.22",
    narration: "How do you carry calm focus into a loud school cafeteria or stressful test? Book Ten—Nāṭaka Dīpa (नाटकदीप), the Lamp of the Theatre—points up at the bright lamp hanging above a theatre stage. That lamp lights up the hero cheering, the villain plotting, the audience clapping, and even the empty stage after everyone goes home! Does the lamp cry when the hero gets hurt or jump off its ceiling hook when someone boos? No—it stays bright, clear, and untouched.",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 220" width="100%">
            <!-- Stage Lamp Top -->
            <line x1="180" y1="6" x2="180" y2="26" stroke="#6b533b" stroke-width="2.5"/>
            <circle cx="180" cy="36" r="14" fill="#9e540c"/>
            <text x="158" y="21" text-anchor="end" fill="#9e540c" font-size="11" font-weight="700">STAGE LAMP (Sākṣī)</text>

            <!-- Light Beam -->
            <polygon points="168,48 192,48 332,168 28,168" fill="rgba(212,155,56,0.17)"/>

            <!-- Actors & Audience -->
            <rect x="36" y="128" width="84" height="44" rx="7" fill="rgba(35,107,94,0.16)" stroke="#236b5e"/>
            <text x="78" y="154" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">Hero Wins</text>

            <rect x="138" y="128" width="84" height="44" rx="7" fill="rgba(166,61,32,0.16)" stroke="#a63d20"/>
            <text x="180" y="154" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">Villain Plots</text>

            <rect x="240" y="128" width="84" height="44" rx="7" fill="rgba(110,74,34,0.14)" stroke="#6b533b"/>
            <text x="282" y="154" text-anchor="middle" fill="#211509" font-size="11.5" font-weight="700">Empty Hall</text>

            <text x="180" y="200" text-anchor="middle" fill="#3b2b1a" font-size="11.5">Illuminates ALL scenes equally—never leaves the ceiling!</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>One Lamp, All Scenes:</strong> It lights up loud arguments, victory parties, and silent sleep alike.</p>
          <p class="story-line"><strong>Zero Panic:</strong> Spotlight doesn't panic when an actor forgets a line.</p>
          <p class="story-line">Practice noticing tough moods from <strong>up at the lamp</strong>!</p>
        </div>
      </div>
    `
  },
  {
    id: 21,
    accent: "teal",
    stepLabel: "Part 3 · Still Pond Joy",
    beatLabel: "Pizza & Still Pond",
    eyebrow: "PART 3 · BOOK 11 SECRET OF JOY (YOGĀNANDA योगानन्द)",
    title: "Why Does the First Bite of Pizza <em>Feel So Good?</em>",
    takeaway: "Treats just make hungry cravings stop for three seconds—letting your own calm pond reflect natural peace.",
    retentionNote: "Breaks down Book 11's joy science using pizza/video-game craving versus a still pond mirror.",
    sourceBasis: "Book 11 (Yogananda), vv. 11.1–11.15 & 11.65–11.88",
    narration: "Ever notice how huge the gap is between wanting your favorite pizza—and actually feeling bored after four slices? Book Eleven explains why! Joy isn't baked inside cheese. Before you ate, a nagging crave-wave shook your mind: 'I want pizza NOW!' The moment you take that first bite, the noisy craving shuts up for three peaceful seconds! When the pond stops rippling, your own calm awareness mirrors joy cleanly. So treats only give borrowed calm—stillness gives steady joy!",
    renderBody: () => `
      <div class="slide-split">
        <div class="svg-stage-box">
          <svg viewBox="0 0 360 212" width="100%">
            <!-- Top: Rippled craving -->
            <rect x="14" y="14" width="332" height="84" rx="9" fill="rgba(166,61,32,0.09)" stroke="#a63d20" stroke-width="1.4"/>
            <text x="26" y="34" fill="#a63d20" font-size="11" font-weight="700">BEFORE TREAT · CRAVING RIPPLES</text>
            <path d="M 28 64 Q 44 48, 60 64 T 92 64 T 124 64 T 156 64 T 188 64 T 220 64 T 252 64 T 284 64 T 330 64" fill="none" stroke="#a63d20" stroke-width="2.2"/>
            <text x="180" y="88" text-anchor="middle" fill="#6b533b" font-size="10.5">"I want it!" shakes the pond—blurry mirror.</text>

            <!-- Bottom: Still pond -->
            <rect x="14" y="114" width="332" height="84" rx="9" fill="rgba(35,107,94,0.10)" stroke="#236b5e" stroke-width="1.6"/>
            <text x="26" y="135" fill="#236b5e" font-size="11" font-weight="700">CRAVING PAUSES · STILL INNER POND</text>
            <line x1="28" y1="160" x2="332" y2="160" stroke="#236b5e" stroke-width="3"/>
            <text x="180" y="185" text-anchor="middle" fill="#211509" font-size="11" font-weight="600">Peace shines right back from YOU—not the pizza!</text>
          </svg>
        </div>
        <div class="story-lines">
          <p class="story-line"><strong>Step 1:</strong> Craving makes your inner pond choppy and restless.</p>
          <p class="story-line"><strong>Step 2:</strong> Getting a treat pauses craving briefly—the water goes flat.</p>
          <p class="story-line"><strong>Smart Shortcut:</strong> Train stillness directly instead of chasing infinite snacks!</p>
        </div>
      </div>
    `
  },
  {
    id: 22,
    accent: "gold",
    stepLabel: "Part 4 · Modern Science",
    beatLabel: "Science Check",
    eyebrow: "SCIENCE & PSYCHOLOGY TODAY · DOES IT HOLD UP?",
    title: "How Do Brain Scientists Explain <em>These Same Ideas Today?</em>",
    takeaway: "Modern psychology and brain scans confirm key pieces: stories drive stress, and noisy self-chatter hides calm.",
    retentionNote: "Connects Panchadashi cleanly to cognitive appraisal ('Thought Pot') and mind-wandering brain research without overclaiming physics.",
    sourceBasis: "Cognitive Appraisal Theory + Mindfulness / Default Mode Network Research",
    narration: "How well does a 700-year-old book stand up against modern psychology? Surprisingly well on how human feelings work! Brain therapists today teach something very close to Book Four's Thought Pot: events alone don't stress us—the scary stories we label onto them do! Meanwhile, brain scans show a chatter network that spikes whenever you daydream about 'me, me, me'—quietly mimicking Pratibandha (प्रतिबन्ध), that noisy 99-kid choir drowning out stillness.",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:4px solid #a63d20; padding:1rem;">
          <h4>Thought Pot = Brain Appraisal</h4>
          <p style="margin-top:0.35rem;">Modern therapy confirms stress tracks your <strong>mental story</strong> about a setback, not raw events alone.</p>
        </div>
        <div class="doc-card" style="border-left:4px solid #236b5e; padding:1rem;">
          <h4>99-Kid Choir = Self-Chatter Network</h4>
          <p style="margin-top:0.35rem;">Brain scans find a worrying daydream loop that quiets down when people simply observe thoughts calmly.</p>
        </div>
      </div>
      <div class="story-callout">
        <strong>Honest Science Boundary</strong>
        Brain science maps mind patterns well—while whether pure Awareness exists apart from brains remains an open puzzle.
      </div>
    `
  },
  {
    id: 23,
    accent: "terra",
    stepLabel: "Part 4 · Question Fairly",
    beatLabel: "Honest Check",
    eyebrow: "THINK LIKE A SCIENTIST · CRITICAL QUESTIONS",
    title: "Wait—Should We <em>Question Old Books</em> Too?",
    takeaway: "Keep sharp psychology and logic that work in real life—and leave behind 14th-century bias or blind claims.",
    retentionNote: "Models healthy critical thinking for a 12-year-old: honoring timeless mind-science without memorizing outdated baggage.",
    sourceBasis: "Honest Historical Audit of 14th-Century Verse Context & Logic Boundaries",
    narration: "Good science never asks you to swallow an entire book with your eyes shut—even a famous 700-year-old classic! Keep everything here you can test on your own mind today: checking waking versus sleep, watching Thought Pots fool your mood, catching anger early. At the same time, politely leave old baggage at the door: 1300s unfair social rules, harsh digs at rival schools, or mystical leaps like the 4th state that nobody around you can test in class.",
    renderBody: () => `
      <div class="card-grid-3">
        <div class="doc-card" style="border-top:4px solid #a63d20;">
          <h4>1. Old Social Roles</h4>
          <p style="margin-top:0.35rem;">1300s verses sometimes treated strict social roles as fixed—leave unfair rules behind.</p>
        </div>
        <div class="doc-card" style="border-top:4px solid #9e540c;">
          <h4>2. Mean Debate Digs</h4>
          <p style="margin-top:0.35rem;">Sometimes rival thinkers are teased instead of argued with fairly—stay respectful!</p>
        </div>
        <div class="doc-card" style="border-top:4px solid #236b5e;">
          <h4>3. Beyond-Test Leaps</h4>
          <p style="margin-top:0.35rem;">Claims like a mystical 4th state go past daily proof—keep what you can actually verify.</p>
        </div>
      </div>
    `
  },
  {
    id: 24,
    accent: "teal",
    stepLabel: "Part 4 · Visual Rewind",
    beatLabel: "4 Key Pictures",
    eyebrow: "MEMORY REWIND · FOUR UNFORGETTABLE PICTURES",
    title: "Four Pictures You Will <em>Still Remember Next Year</em>",
    takeaway: "Recite the whole core philosophy in twenty seconds using just four everyday pictures.",
    retentionNote: "Pure visual synthesis deck — lets any student explain Sat, Chit, and Ananda to a friend from four vivid stories.",
    sourceBasis: "Visual Summary · Choir (Ch. 1), Thought Pot (Ch. 4), 10th Friend (Ch. 7), Stage Lamp (Ch. 10)",
    narration: "Forget trying to memorize hundreds of Sanskrit verses! If you remember only these four simple pictures next month, you still hold the heart of Panchadashi. One: 99 shouting kids drowning out one quiet voice—noise hides calm. Two: Father's Thought Pot—our mind story drives pain. Three: The Forgotten 10th Swimmer—what you seek is watching right now. Four: The Overhead Stage Lamp & Still Pond—watch daily drama calmly!",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:4px solid #9e540c;">
          <h4>1. The 99-Kid Choir</h4>
          <p>Loud worries drown out quiet peace—peace itself never vanished.</p>
        </div>
        <div class="doc-card" style="border-left:4px solid #a63d20;">
          <h4>2. Father's Thought Pot</h4>
          <p>Suffering tracks the story inside your head, not neutral facts alone.</p>
        </div>
        <div class="doc-card" style="border-left:4px solid #236b5e;">
          <h4>3. The 10th Swimmer</h4>
          <p>Stop hunting everywhere else—the quiet observer was never lost!</p>
        </div>
        <div class="doc-card" style="border-left:4px solid #236b5e;">
          <h4>4. Stage Lamp &amp; Still Pond</h4>
          <p>Watch emotions from overhead; calm water reflects built-in joy.</p>
        </div>
      </div>
    `
  },
  {
    id: 25,
    accent: "teal",
    stepLabel: "Tomorrow's Test",
    beatLabel: "30-Sec Experiment",
    eyebrow: "TRY THIS TOMORROW · ONE SIMPLE HABIT",
    title: "Your <em>30-Second Experiment</em> Tomorrow Morning",
    takeaway: "Next time Wi-Fi lags or someone snaps at you, test Clay Pot vs. Thought Pot—and look up at the calm Stage Lamp.",
    retentionNote: "Closes on an action-oriented behavioral experiment rather than passive reading.",
    sourceBasis: "Applied Practice · Clay/Thought Pots (Book 4) + Stage Lamp (Book 10) + 10th Friend (Book 7)",
    narration: "Ideas fade fast unless you test them tomorrow morning! The next time slow Wi-Fi, a tough quiz, or an annoying comment stresses you out, hit pause for thirty seconds and ask two quick questions. Question One: 'What is the physical Clay Pot fact—and what extra drama did my Thought Pot just add?' Question Two: 'Who is calmly watching this burst of annoyance—like the overhead Stage Lamp?' Try it once tomorrow and watch what shifts!",
    renderBody: () => `
      <div class="card-grid-2">
        <div class="doc-card" style="border-left:4px solid #a63d20; padding:1.05rem 1.15rem;">
          <h4>Question 1 · Split Fact from Story</h4>
          <p style="margin-top:0.35rem; font-size:0.95rem;">What is the neutral <strong>Clay Pot</strong> fact here—and what extra drama is my <strong>Thought Pot</strong> adding?</p>
        </div>
        <div class="doc-card" style="border-left:4px solid #236b5e; padding:1.05rem 1.15rem;">
          <h4>Question 2 · Look Up at the Lamp</h4>
          <p style="margin-top:0.35rem; font-size:0.95rem;">Notice the quiet <strong>Stage Lamp</strong> watching that angry mood—did it shake or burn?</p>
        </div>
      </div>
      <div class="story-callout teal">
        <strong>Ready for Deeper Practice?</strong>
        Jump back to Study Studio anytime for Guided Chapter Stories, Logic Labs, Flashcards &amp; Quizzes!
      </div>
    `
  }
];
