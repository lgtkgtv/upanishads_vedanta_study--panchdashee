# Panchadashi (पञ्चदशी) Interactive Study Studio

**Live Website:** https://lgtkgtv.github.io/upanishads_vedanta_study--panchdashee/  
**Story Slide Deck:** https://lgtkgtv.github.io/upanishads_vedanta_study--panchdashee/slides/

An interactive, zero-dependency static study studio built directly from **Swami Vidyaranya's original 14th-century Sanskrit *Panchadashi* (पञ्चदशी) verses**. Designed to explain Advaita Vedanta (अद्वैत वेदान्त) concepts in plain, easy-to-grasp everyday language with stories, illustrations, modern science and psychology context, and candid critical reflection.

## Source Verses & Curated Study Map

All Sanskrit terms, verse citations, and analogies (*Dṛṣṭāntas* दृष्टान्त) follow Swami Vidyaranya's original 15-chapter Sanskrit treatise (grouped into three parts of five chapters: *Sat* सत्, *Chit* चित्, *Ananda* आनन्द):

| Module / Companion | Verses | Key Stories & Concepts Covered |
| --- | --- | --- |
| Chapter 1: *Tattwa Viveka* (तत्त्वविवेक) | 65 vv. | Three-state movie screen (*Anvaya-Vyatireka* अन्वय-व्यतिरेक), *Pratibandha* (प्रतिबन्ध · 99-kid choir), 4 Logic Traps (v. 1.50 football passing), *Bhāga-Tyāga* (भाग-त्याग) |
| Chapter 2: *Pancha Maha Bhoota Viveka* (पञ्चमहाभूतविवेक) | 109 vv. | Subtracting "Is Real" from empty space, 5 elements & senses, 3 types of difference (*Bheda* भेद), common-sense safety boundary (v. 2.99) |
| Chapter 3: *Pancha Kosha Viveka* (पञ्चकोशविवेक) | 43 vv. | The 5 Nested Coats (*Pancha Kosha* पञ्चकोश), why you cannot peel the observer (*Aparokṣa* अपरोक्ष), *Satyam-Jñānam-Anantam* |
| Chapter 4: *Dvaita Viveka* (द्वैतविवेक) | 69 vv. | One Trophy / Three Reactions (*Īśwara-Sṛṣṭi* vs. *Jīva-Sṛṣṭi*), Clay Pot vs. Thought Pot (Father & Son abroad), *Manda → Teevra* daydream spiral, zero spiritual-bypassing excuses |
| Chapter 5: *Mahāvākya Viveka* (महावाक्यविवेक) | 8 vv. | Old Friend Devadatta 10 years later (*Tat Twam Asi* तत्त्वमसि), outer Jar Frame (*Upādhi* उपाधि) vs. inner Stain (*Viśeṣaṇa* विशेषण), wheat-grain vs. empty-husk humility warning |
| Chapter 6 (Parts 1 & 2): *Chitra Dīpa* (चित्रदीप) | 290 vv. | Painted Linen Cloth, Fourfold Sky (*Brahman / Īśwara / Kūṭastha / Jīva*), 24-fps Flipbook Cinema vs. Void, Coasting Ceiling Fan (*Prārabdha* प्रारब्ध), Cosmic Order & *Vāsanās* |
| Chapter 7: *Tṛpti Dīpa* (तृप्तिदीप) | Selected Core | The Forgotten 10th Friend crossing the river (*Parokṣa* परोक्ष vs. *Aparokṣa* अपरोक्ष) and unshakeable contentment (*Tṛpti* तृप्ति) |
| Chapter 10: *Nāṭaka Dīpa* (नाटकदीप) | Selected Core | The Overhead Theatre Stage Lamp lighting wins, losses, and sleep equally without shaking (*Sākṣī Bhāva* साक्षी भाव) |
| Chapter 11: *Yogānanda* (योगानन्द) | Selected Core | Why treats calm craving briefly, Still Pond reflection (*Vāsanānanda* वासनानन्द), and three flavors of joy |
| Chapters 8, 9 & 12–15 Panorama Digest | 471 vv. | Concise 1-page digest covering the remaining 6 chapters cleanly without bloat |

## Key Features

- **Guided Story-First Studio (`index.html`)**: 10 Guided Story Modules pairing everyday analogies and SVG diagrams with authentic Sanskrit verses, followed by Modern Relevance and Honest Critical Checks.
- **Trilingual Support (`English` / `हिन्दी` / `मराठी`)**: Full interactive interface, chapters, labs, flashcards, and quizzes across English, Hindi, and Marathi (`data/chapters-i18n*.js`, `data/extras-i18n.js`, `data/i18n-ui.js`).
- **6 Interactive Concept Labs**:
  1. *Anvaya-Vyatireka* (अन्वय-व्यतिरेक) State Scanner
  2. *Pancha Kosha* (पञ्चकोश) Layer Explorer & Diagnostic
  3. Consciousness Architecture, Painted Cloth & *Pancheekarana* (पञ्चीकरण) Mixer
  4. *Mahāvākya* (महावाक्य) & *Bhāga-Tyaaga* Meaning Stripper
  5. Four Logic Traps (v. 1.50) Visualizer & Fair-Debate (*Vaada / Jalpa / Vithanda*) Classifier
  6. **Panchadashi × Bhagavad Gita × Patanjali Ashtanga Yoga** Side-by-Side Comparison Lab
- **44 Sanskrit Flashcards & 15 Practice Quizzes**: Dual Roman + Devanagari (देवनागरी) terminology cards, adaptive quizzes, and browser-saved personal study notes (`localStorage`).
- **32-Slide Progressive Trilingual Story Edition & Synced Video (`slides/`)**: English, हिन्दी, and मराठी sentence-by-sentence progressive visual walkthrough modeled on *#chapters*, featuring bespoke manuscript artwork, animated SVG logic diagrams, a persistent 15-chapter staircase HUD, live synced captions, mastered documentary narration (`slides/audio/*.mp3` + Web Speech), and downloadable **1280×720 narrated MP4 video (`slides/panchadashi_story_en.mp4`)** (`slides-version1/` preserved as an archive baseline alongside git tag `v1-en-baseline`).

## Running & Publishing on GitHub Pages

Zero build tools are required (`index.html`, `styles.css`, `app.js`, `data/*.js`, and `slides/*` run directly in any modern browser and on GitHub Pages):

1. Deploy from branch **`main`** and folder **`/ (root)`** under **Settings → Pages**.
2. Study Studio: https://lgtkgtv.github.io/upanishads_vedanta_study--panchdashee/
3. Story Slide Deck: https://lgtkgtv.github.io/upanishads_vedanta_study--panchdashee/slides/
