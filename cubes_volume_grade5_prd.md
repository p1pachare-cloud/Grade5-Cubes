# Product Requirements Document (PRD)

## Cubes & Volume — Building with Unit Cubes | Grade 5 Math
### Intellia 360 | Global Primary Mathematics Curriculum

---

## 1. Executive Summary

This document defines product requirements for the **"Cubes & Volume"** interactive lesson module, delivered within Intellia 360's Grade 5 Math program, Measurement & Geometry strand. The module targets Grade 5 students (age 10–11) worldwide and introduces **volume of cubes and rectangular prisms** as the concrete-pictorial-abstract (CPA) bridge from counting unit cubes to the formula `V = l × w × h` (and `V = s³` for cubes), aligned simultaneously with the major global math frameworks: **US Common Core (CCSS.MATH.CONTENT.5.MD.C.3–5)**, **Singapore MOE Primary Mathematics**, **UK National Curriculum Key Stage 2 (Year 5/6)**, **CBSE/NCERT Class 5**, and the **Australian Curriculum (Measurement and Geometry, Year 5)**.

The product is a standalone web page to be hosted at:

`https://intelliasg.com/courses/grade-5-math/lessons/cubes-and-volume/`

It is built using **React (Vite + JSX, JavaScript/CSS)** and designed to **strictly mirror the visual and UX structure** established at **https://equal-tau.vercel.app/** and the repository **https://github.com/dsamyak/equal**. No structural, layout, or interaction-pattern deviation from that reference is permitted — only the content, math domain, illustrations, and question bank change.

Audio narration uses **ElevenLabs exclusively** (Voice: Alice, Voice ID `Xb7hH8MSUJpSbSDYk0k2`, Model `eleven_multilingual_v2`), with pre-generated static `.mp3` files for all phase narration and dynamic generation as fallback for practice questions — matching the pipeline documented in the **Number Bonds Audio & Narration Pipeline** reference document (`audio_generation_pipeline.md`), adapted for the Cubes & Volume script set.

The module follows Intellia's **5-phase learner journey**, framed as a **round-the-world volume expedition** (tying into the "global countries" gamification requirement and the existing Intellia leaderboard, which already displays student country flags):

- **Phase 1 — INTRO** → Welcome screen + phase progress map + world-passport visual
- **Phase 2 — WONDER** → Curiosity hook
- **Phase 3 — STORY** → Narrative-based concept introduction (global cast of characters)
- **Phase 4 — SIMULATE** → Sandbox-style interactive simulation (3 stations)
- **Phase 5 — PRACTICE** → IntelliPlay™ gamified practice (100 randomised questions across 10 country-themed "worlds")
- **Phase 6 — REFLECT** → Journal / LearnFlow AI prompt + completion badge + global leaderboard entry

---

## 2. Product Vision & Goals

### Vision
To make **volume** — a genuinely three-dimensional, often-abstract idea — feel tangible, visual, and joyful for 10–11 year old learners everywhere, by letting them physically "stack" unit cubes inside an interactive simulation before ever seeing the formula, then travel the world solving volume puzzles tied to real global contexts (shipping crates, market boxes, toy factories, skyscraper blocks).

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 5 phases |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average challenge score ≥75% on first attempt |
| Session Duration | Average engagement ≥18 minutes per session |
| Curriculum Alignment | 100% aligned to Common Core 5.MD.C.3–5 + mapped equivalents (SG MOE, UK NC, CBSE, AU) |
| Phase Progression | ≥80% reach Play phase in a single session |
| Simulation Interaction Rate | ≥95% attempt all 3 simulation stations |
| Global Engagement | ≥70% of students complete at least 6 of the 10 country-themed worlds |

---

## 3. Target Users

**Primary: Grade 5 Students (Age 10–11), Global**

- Comfortable with 2D area/perimeter; ready to extend into 3D reasoning
- Learn best moving from **concrete** (physically counting/stacking cubes) → **pictorial** (isometric cube diagrams) → **abstract** (formula, missing-dimension algebra)
- Motivated by competition, exploration themes, and visible progress (streaks, XP, world maps)
- Global audience: content must avoid country-specific idioms in the *core* math language, while country-themed simulation "worlds" celebrate cultural variety intentionally

**Secondary: Parents & Teachers**

- Assign as classwork or enrichment homework
- Expect alignment statements mapped to their local curriculum (US/UK/SG/IN/AU)
- Monitor via phase completion indicators and the global leaderboard (country flag shown against each learner, matching the existing Intellia 360 leaderboard pattern)

---

## 4. Curriculum Alignment — Global Grade 5 Mathematics

**Topic:** Cubes & Volume (Measurement and Geometry strand)
**Programme:** Intellia 360 Grade 5 Math — Section 7: Measurement — Volume
**Lesson URL:** `https://intelliasg.com/courses/grade-5-math/lessons/cubes-and-volume/`

### Source References & Cross-Mapping

| Framework | Reference Standard | Coverage |
|---|---|---|
| US Common Core | CCSS.MATH.CONTENT.5.MD.C.3 (concept of volume) | Recognise volume as an attribute of solid figures; unit cubes |
| US Common Core | CCSS.MATH.CONTENT.5.MD.C.4 | Measure volumes by counting unit cubes (cubic cm, cubic in, cubic ft) |
| US Common Core | CCSS.MATH.CONTENT.5.MD.C.5 | Apply `V = l × w × h` and `V = B × h`; volume in real-world problems |
| Singapore MOE Primary Mathematics | Primary 5 — Measurement: Volume | Volume of cubes/cuboids, cubic units, formula application |
| UK National Curriculum (KS2, Year 5/6) | Measurement — Volume | Estimate volume, use formulae for cuboids |
| CBSE / NCERT (Class 5) | Chapter: Measurement — Volume & Capacity | Cubic units, counting cubes, volume of cuboids |
| Australian Curriculum | Measurement and Geometry (Year 5, ACMMG108/109) | Volume and capacity using cubic units |

### Global Learning Objectives Covered

- **LO1** — Recognise volume as the amount of space a 3D solid occupies, measured in cubic units
- **LO2** — Count unit cubes to find the volume of a rectangular prism or cube built from cubes
- **LO3** — Represent volume using isometric/layered cube diagrams (pictorial stage)
- **LO4** — Derive and apply the formula `V = l × w × h` for rectangular prisms
- **LO5** — Derive and apply `V = s³` for cubes (special case where l = w = h)
- **LO6** — Use the "layers method": Volume = (base area) × height
- **LO7** — Solve for a missing dimension given volume and two known dimensions
- **LO8** — Solve real-world word problems involving volume (boxes, crates, containers, tanks)
- **LO9** — Compare volumes of two or more solids
- **LO10** — Use correct cubic unit notation (cm³, m³, in³, ft³) and distinguish from area (units²)

### CPA Progression for This Lesson

| Stage | Representation |
|---|---|
| Concrete | Digitally "stack" 1×1×1 unit cubes to build a prism inside the simulation |
| Pictorial | Isometric cube-stack diagrams with visible layers, dashed hidden edges |
| Abstract | `V = l × w × h`; `V = s³`; solving for a missing dimension |

### Number Ranges

| Level | Dimensions | Volume Range |
|---|---|---|
| Easy | l, w, h from 2–5 | Volume ≤ 60 cubic units |
| Medium | l, w, h from 2–8 | Volume ≤ 200 cubic units |
| Hard | l, w, h from 3–12; includes reverse (missing dimension) and cube-only (`s³`) problems | Volume ≤ 1000 cubic units |

### Vocabulary Focus

"volume", "cubic units", "unit cube", "length × width × height", "base area", "layers", "cube" vs "cuboid/rectangular prism", "capacity", "cm³ / m³ / in³", "how many cubes altogether"

---

## 5. The 5-Phase Learner Journey (Intellia Model — "World Volume Expedition")

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN → World Passport + Progress Map (5-step visual tracker)       │
│ Welcome: "Hi explorer! Ready to build with cubes and travel the world?"    │
│ Passport badge shown (locked). 5 glowing phase dots visible.               │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈ 2 min)                                                  │
│                                                                             │
│ Hook: "Sarah is packing a toy box shaped like a cube. Each side is 4       │
│ centimetres. How many tiny 1 cm cubes would it take to fill it up?"        │
│                                                                             │
│ Visual: Animated unit cubes flying in one by one, stacking into a box      │
│ Narration (ElevenLabs): Alice voice reads the hook warmly                  │
│ → Mascot (LearnFlow robot, wearing an explorer hat) appears thinking       │
│ → "Let's find out what VOLUME really means!"                              │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈ 3 min) — "The Great Cube Expedition"                    │
│                                                                             │
│ Panel 1: John and his friend Mike are building a model shipping crate for │
│          a school project. 📦                                              │
│ Panel 2: "The crate is 3 cubes long, 2 cubes wide, and 2 cubes tall."      │
│ Panel 3: 3D isometric diagram appears — cubes stack layer by layer         │
│ Panel 4: "Layer 1 has 3 × 2 = 6 cubes. There are 2 layers. 6 + 6 = 12!"    │
│ Panel 5: "So the volume is 12 cubic units — that's how many tiny cubes    │
│          fit inside!"                                                     │
│ Panel 6: "Now Mike's cousin Yuki in Tokyo checks a perfect cube box —      │
│          every side is 3 cm. 3 × 3 × 3 = 27 cubic centimetres!"           │
│                                                                             │
│ → Illustrated story panels (animated slide-in), ElevenLabs narration       │
│ → Key vocabulary highlighted: "volume", "layers", "cubic units"            │
│ → Isometric cube-stack diagram introduced visually                        │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈ 6–7 min)                                             │
│                                                                             │
│ 3 Interactive Stations — student must complete all 3 to advance            │
│                                                                             │
│ Station A — "Cube Stacker" (Concrete)                                     │
│   Drag/tap unit cubes to build a 3D box of a given l × w × h.              │
│                                                                             │
│ Station B — "Layer Detective" (Pictorial)                                 │
│   Given an isometric cube-stack picture, count layers × base to find V.   │
│                                                                             │
│ Station C — "Formula Vault" (Abstract)                                    │
│   "V = ___ × ___ × ___" — fill one blank using number pad                 │
│                                                                             │
│ → Mascot reacts to each completed station                                 │
│ → ElevenLabs narrates each station instruction and feedback               │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4 — PLAY (≈ 8–10 min)                                                │
│                                                                             │
│ IntelliPlay™ Level: 100 randomised questions across 10 country-themed      │
│ "worlds" (Tokyo, Cairo, Paris, Rio, Mumbai, London, New York, Sydney,      │
│ Cape Town, Rome). 10 questions per world; world unlocks at ≥6/10 correct.  │
│ Stars (1–3), XP, badges, streak fire counter, and global leaderboard       │
│ (with country flag) all active.                                           │
│ → Mastery gates the world map; encouragement-first feedback                │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈ 2 min)                                                │
│                                                                             │
│ Journal prompt: "Can you build a box of volume 24 in your head? What       │
│ dimensions did you pick?"                                                  │
│ Or: LearnFlow AI chat — type/speak your understanding                     │
│ Lesson complete badge unlocks here. Summary of XP + badges + world stamps  │
│ shown as a stamped "passport". → "Share with your teacher!" button        │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Phase 3 — Simulation Design (Detailed)

### 6.1 Station A — "Cube Stacker" (Concrete)

**Visual:**
- A 3D build zone (isometric grid) where unit cubes can be placed
- A pool of draggable unit-cube tokens on the side
- Instruction: "Build a box that is 3 long, 2 wide, and 2 tall!" (narrated by Alice)

**Interaction:**
- Student drags cubes into the 3D grid, one layer at a time
- OR taps a cube + taps a grid cell (accessibility mode)
- Live counter shows "Cubes placed: 8 / 12"
- A running isometric preview builds up as cubes are placed

**Feedback:**
- Correct final shape → mascot cheers, "Perfect! You built a box with volume 12!" 🎉
- Wrong count/shape on submit → gentle shake + "Not quite the right size — check each layer!"

**Variants per round (randomised):**
- Round 1: 2 × 2 × 2 (volume 8)
- Round 2: 3 × 2 × 2 (volume 12)
- Round 3: 3 × 3 × 2 (volume 18)
- Round 4: 4 × 2 × 3 (volume 24)

### 6.2 Station B — "Layer Detective" (Pictorial)

**Visual:**
- 4 isometric cube-stack cards displayed on screen (2×2 grid)
- Each card shows a 3D arrangement of stacked unit cubes with visible layers

**Interaction:**
- Student taps the card matching a stated volume, OR types the volume for each card
- Correct cards glow green, wrong cards glow red on submit
- "Show me the layers" hint splits the stack into individual horizontal layers with a count each

**Teaching goal:**
- Reinforces "layers method": count cubes in one layer, multiply by number of layers
- Builds spatial reasoning for hidden cubes (some are not directly visible)

**Distractor design:**
- Distractor stacks differ by one row, one column, or one layer (plausible near-miss)
- One card always looks "bigger" but has fewer total cubes due to fewer layers (catches skimmers)

**3 rounds with increasing complexity:**
- Round 1: 2-layer stacks (easy)
- Round 2: 3-layer stacks (medium)
- Round 3: Stacks with a partially hidden back row (hard — tests spatial reasoning)

### 6.3 Station C — "Formula Vault" (Abstract)

**Visual:**
```
V = ___ × ___ × ___
```
(one blank highlighted for input; the other values visible, plus the resulting volume shown or blank depending on round)

**Interaction:**
- Number pad (large, tap-friendly, 0–9 displayed)
- Isometric diagram shown above as visual scaffold
- "Show diagram" hint button always visible
- On submit: correct → bounce animation; incorrect → shake + hint

**Variants (which blank is missing, rotated per round):**
- Find total: `4 × 3 × 2 = ___`
- Find missing dimension: `5 × ___ × 2 = 30`
- Cube special case: `s × s × s = 27` → find `s`

ElevenLabs narrates each equation aloud when displayed.

---

## 7. Phase 4 — Question Bank (100 Randomised Questions)

### 7.1 Question Types (10 types × 10 questions = 100 total)

| Type | Description | Example |
|---|---|---|
| Q1 | Count unit cubes — find volume (concrete) | A box is built from unit cubes: 3 long, 2 wide, 2 tall. What is the volume? |
| Q2 | Isometric picture — tap the stack matching a volume | [Picture] Which stack has a volume of 18? |
| Q3 | Fill blank — find total volume | 4 × 3 × 2 = ___ |
| Q4 | Fill blank — find missing dimension | 5 × ___ × 2 = 30 |
| Q5 | Cube volume — find the side length | A cube has volume 27 cm³. What is the length of each side? |
| Q6 | Global word problem (box/crate volume) | John is building a shipping crate 4 cm long, 3 cm wide, and 2 cm tall. What is its volume? |
| Q7 | Global word problem (comparing volumes) | Sarah's box is 3×3×3. Mike's box is 4×2×2. Whose box has the larger volume? |
| Q8 | True or False — is this the correct volume? | "A box that is 5 × 2 × 2 has a volume of 22 cubic units." True or False? |
| Q9 | Spot the matching stack (pictorial MCQ) | Which picture shows a box with volume 24? (4 choices) |
| Q10 | Layers method reasoning | A box has a base of 12 unit cubes and is 3 layers tall. What is the volume? |

### 7.2 Question Distribution by Difficulty

| Type | Count | Easy (≤60) | Medium (≤200) | Hard (≤1000) |
|---|---|---|---|---|
| Q1 | 10 | 5 | 3 | 2 |
| Q2 | 10 | 5 | 3 | 2 |
| Q3 | 10 | 4 | 4 | 2 |
| Q4 | 10 | 3 | 4 | 3 |
| Q5 | 10 | 3 | 4 | 3 |
| Q6 | 10 | 3 | 4 | 3 |
| Q7 | 10 | 3 | 4 | 3 |
| Q8 | 10 | 5 | 3 | 2 |
| Q9 | 10 | 4 | 4 | 2 |
| Q10 | 10 | 3 | 4 | 3 |
| **TOT** | **100** | **38** | **37** | **25** |

### 7.3 Global Cast — Names & Contexts Used in Word Problems

**Names (global, diverse):** John, Mike, Sarah, Emma, Lucas, Yuki, Priya, Ahmed, Sofia, Liam, Noah, Mia, Carlos, Fatima, Chen, Olivia

**Objects/Contexts:** shipping crates, toy boxes, gift boxes, storage bins, fish tanks, sugar cube boxes, cereal boxes, moving boxes, sandcastle blocks, science-fair models

**"World" Settings (tied to the 10 country-themed worlds below):** Tokyo toy factory, Cairo market stalls, Paris perfume boxes, Rio carnival crates, Mumbai spice boxes, London toy bricks, New York delivery blocks, Sydney shipping containers, Cape Town cargo cubes, Rome vault chests

### 7.4 Global-Aligned Language Requirements

All questions use internationally clear vocabulary (avoiding country-specific idiom):
- "volume", "cubic units", "how many unit cubes", "altogether", "each layer"
- "length", "width", "height", "cube", "rectangular prism / cuboid"
- Metric units (cm³, m³) used as default; imperial units (in³, ft³) available as a toggle for US-curriculum classrooms

---

## 8. Gamification Design

### 8.1 Reward System

- **Stars (⭐):** Earned per 10-question world (1–3 stars based on score)
- **XP Points:** 10 XP correct first try | 7 XP second try | 5 XP with hint used
- **Streak 🔥:** Fire counter for consecutive correct answers
- **Streak Bonus:** +5 XP per correct answer when streak ≥ 5
- **Passport Stamps 🌍:** One stamp per completed world, shown on the Reflect-phase passport summary

### 8.2 Badges (Unlockable)

| Badge | Unlock Condition |
|---|---|
| 🏅 Cube Explorer | Complete Wonder + Story phases |
| 🥈 Cube Builder | Complete all 3 Simulation stations |
| 🥇 Volume Champion | Score ≥80% on Play phase (≥80 questions correct) |
| 💎 Perfect Stack | Score 10/10 in any world |
| 🔥 Streak Star | Achieve a streak of 10 consecutive correct answers |
| 🌟 Full Journey | Complete all 5 phases |
| 🎯 Sharp Eye | Complete Station B without any wrong selection |
| 🌍 World Traveler | Complete all 10 country-themed worlds |
| 🧊 Cube Master | Answer 5 cube-only (`s³`) questions (Q5) correctly |

### 8.3 Feedback Mechanics

- **✅ Correct:** Bounce animation, ElevenLabs celebration audio ("Amazing! You stacked it perfectly! 🎉"), XP floats up, streak increments
- **❌ Incorrect (Attempt 1):** Gentle shake + ElevenLabs gentle voice ("Not quite! Let's check the layers again 🔢") + Hint 1 (diagram highlighted)
- **❌ Incorrect (Attempt 2):** Stronger shake + Hint 2 (animated layer-by-layer counting) + ElevenLabs ("Watch me count the layers! Can you count with me?")
- **❌ Incorrect (Attempt 3):** Answer revealed with animated explanation; no score penalty — encouragement only

No negative scoring. Encouragement-first approach always.

### 8.4 World Map (IntelliPlay™ Level Progression — "Global Volume Expedition")

| World | Theme | Questions | Difficulty |
|---|---|---|---|
| World 1 | Tokyo Toy Factory 🇯🇵 | Q1–10 | Easy |
| World 2 | Cairo Market Stalls 🇪🇬 | Q11–20 | Easy–Medium |
| World 3 | Paris Perfume Boxes 🇫🇷 | Q21–30 | Medium |
| World 4 | Rio Carnival Crates 🇧🇷 | Q31–40 | Medium |
| World 5 | Mumbai Spice Market 🇮🇳 | Q41–50 | Medium–Hard |
| World 6 | London Toy Bricks 🇬🇧 | Q51–60 | Hard, includes reverse |
| World 7 | New York Delivery Blocks 🇺🇸 | Q61–70 | Hard, word problems |
| World 8 | Sydney Shipping Containers 🇦🇺 | Q71–80 | Hard, mixed types |
| World 9 | Cape Town Cargo Cubes 🇿🇦 | Q81–90 | Hard, all types |
| World 10 | Rome Vault Championship 🇮🇹 | Q91–100 | Hardest — reverse + layers + cube-only |

**Unlock gate:** ≥6/10 correct (1-star minimum) required to advance to next world. 3 stars in a world unlocks a hidden "Bonus Challenge" (3 extra questions).

**Global Leaderboard:** Total XP displayed on a leaderboard alongside the student's name and country flag (matching the existing Intellia 360 leaderboard pattern), reinforcing the "global countries" framing without exposing any other personal data.

### 8.5 Mascot (LearnFlow AI Companion)

- **Character:** Friendly robot — "LearnFlow" (Intellia branding), wearing an explorer hat + backpack for this module
- **Mood States:** idle | curious | happy | thinking | celebrating | encouraging
- **Appearances:** Wonder hook, Story narration, Simulation feedback, Reflect phase
- **Audio:** All mascot speech via ElevenLabs Alice voice (pre-generated `.mp3`)

---

## 9. Audio & Narration Design

### 9.1 ElevenLabs Pipeline (per Number Bonds Audio & Narration Pipeline reference)

- **Voice Provider:** ElevenLabs (exclusively — no browser Web Speech API fallback)
- **Voice Name:** Alice (Clear, Engaging Educator)
- **Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **API Key Env Var:** `VITE_ELEVENLABS_API_KEY`

### 9.2 Speech Styles Mapped to ElevenLabs Settings (matching the reference pipeline exactly)

| Style | Stability | Similarity Boost | Style | Speaker Boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ |
| `question` | 0.20 | 0.55 | 0.55 | ✅ |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ |

### 9.3 Content Policy: Paragraphs & Questions ONLY

> Audio is generated ONLY for paragraph text and questions. Titles, headings, and section labels (e.g. "Tokyo Toy Factory", "World 3") are NEVER narrated — this prevents repetitive title-reading and keeps narration focused on educational content, exactly as specified in the reference pipeline.

### 9.4 Pre-generated Audio (Offline — `scripts/generate_audio.js`)

All phase narration lines (Wonder hook, Story panels, Simulate station instructions, Reflect prompt, badge-unlock messages, world-completion messages) are pre-generated offline and stored as static `.mp3` in `public/assets/audio/`. `audioMap.js` is auto-generated and maps exact text strings → file paths. The frontend checks `audioMap` first; dynamic generation is used only for Play-phase practice questions not already present in the map.

### 9.5 Dynamic Fallback

Practice questions (Phase 4) are generated dynamically via the ElevenLabs API if not pre-cached. Requires `VITE_ELEVENLABS_API_KEY` in `.env.local`. If the key is absent, narration is silently skipped (no browser TTS fallback). Rate-limited at 500ms between calls during offline generation.

### 9.6 Segment Synchronisation

Narration is parsed as an array of segments (one per sentence). While segment *i* plays, segment *i+1* is eagerly preloaded via `getAudioUrl`, guaranteeing seamless, gap-free narration across multi-sentence scripts. Playback uses the HTML5 Audio API (`new Audio()`).

### 9.7 Narration Script Examples

**Phase 1 (Wonder) — style: `thinking`**
> "Sarah is packing a toy box shaped like a cube. Each side is four centimetres."
> "How many tiny one centimetre cubes would it take to fill it up?"
> "Let us find out what volume really means!"

**Phase 2 (Story, Panel 1) — style: `statement`**
> "John and his friend Mike are building a model shipping crate for a school project."
> "The crate is three cubes long, two cubes wide, and two cubes tall."

**Phase 3 (Station A) — style: `instruction`**
> "Drag the cubes to build a box that is three long, two wide, and two tall!"
> "Make sure every layer is complete. Can you do it?"

**Phase 4 (Correct feedback) — style: `celebration`**
> "Amazing! You stacked it perfectly! You are a volume superstar!"

**Phase 5 (Reflect) — style: `thinking`**
> "Wow, what an expedition today! Can you build a box of volume twenty-four in your head?"

---

## 10. UX & Visual Design Requirements

### 10.1 Visual Theme

- **Brand:** Intellia 360 — Think. Explore. Become.
- **Reference UI:** `https://equal-tau.vercel.app/` (mirror exactly — layout, spacing, motion, component structure)
- **Reference Repo:** `https://github.com/dsamyak/equal`
- **Colours:** Match `equal-tau.vercel.app` exactly — primary blue, accent gold/yellow for rewards and stars, soft coral/red for wrong-answer shake states, white card backgrounds with soft drop shadows, distinct phase-band colours per phase
- **Typography:** Rounded, playful — Nunito or Fredoka One
- **Illustrations:** Cartoon-style, globally-inclusive character designs and settings (no single-culture bias); country-themed world backdrops for each of the 10 worlds
- **Cube-Stack Visual:** Isometric SVG cube grids, colour-coded by layer

### 10.2 Layout Structure (mirrors equal-tau.vercel.app)

- **Top Bar:** Intellia logo | Lesson title "Cubes & Volume" | 5-phase dot tracker
- **Main Area:** Phase content (fills screen, responsive, smooth phase transitions)
- **Bottom Bar:** XP counter | Star count | Streak fire | Phase navigation arrows
- **Sidebar:** Hidden on mobile; shown on tablet+ as vertical phase map / world map

### 10.3 Cube-Stack Diagram Visual Component (Primary Visual)

Used throughout all phases:
- Isometric SVG rendering of unit cubes stacked into an `l × w × h` box
- Each visible face shaded with a light gradient to convey depth
- Layer separators (subtle dashed lines) so the "layers method" is always visible
- Connecting label underneath: `"3 × 2 × 2 = 12 cubic units"`
- Cubes animate in with a staggered "pop" when the diagram first renders
- Missing dimension shown as a dashed-edge outline with a "?" label

### 10.4 Accessibility

- Large tap targets (minimum 44×44px on all interactive elements)
- WCAG AA colour contrast on all text elements
- All narration via ElevenLabs (premium, consistent voice)
- Keyboard navigable (Tab + Enter for all interactions)
- No mandatory time pressure (optional timer toggle in challenge mode only)
- Drag interactions have touch-equivalent tap+tap fallback

### 10.5 Responsive Design

- Primary: iPad / tablet (768px+) — classroom context
- Secondary: Desktop browser (1024px+)
- Tertiary: Mobile (375px+) — stacked single-column layout

---

## 11. Content Requirements

### 11.1 Simulation Visuals

- Cube-stack diagrams: SVG-rendered isometric grids with unit-cube tokens
- Object pool: uniform 1×1×1 cube tokens, colour-themed per world (wood-toned for Tokyo toy factory, sandstone for Cairo, etc.)
- Station B cards: 4 isometric stack cards, distinct arrangements, clean whitespace
- Abstract equations: large bold typography, one highlighted blank per round

### 11.2 Question Bank Coverage

- All 10 question types × 10 questions = 100 unique question objects in `questionBank.js`
- Questions randomised per session using Fisher–Yates shuffle
- No two sessions present the same question order
- MCQ distractors always plausible (within ±1 layer, ±1 dimension, or a common calculation slip such as adding instead of multiplying dimensions)

### 11.3 Word Problem Format (Global Style)

**Volume of a container:**
> "[Name] is building a [container] that is [length] [unit] long, [width] [unit] wide, and [height] [unit] tall. What is its volume?"

**Comparing volumes:**
> "[Name1]'s [container] is [l1] × [w1] × [h1]. [Name2]'s [container] is [l2] × [w2] × [h2]. Whose [container] has the larger volume?"

**Missing dimension:**
> "[Name] has a [container] with volume [total] cubic [unit]. It is [length] long and [width] wide. How tall is it?"

### 11.4 Audio Script Parity (1:1 Strict Parity Rule)

Every on-screen text string that is narrated must match `narration.js` exactly — same words, same punctuation. This prevents confusion for learners who are simultaneously listening and reading. Any UI text change requires updating both the `generate_audio.js` phrases array and the `narration.js` file, then re-running the audio generation and cleanup scripts.

---

## 12. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| All 100 questions randomised correctly | ✅ Required |
| All 3 simulation stations functional | ✅ Required |
| All 5 phases navigable end-to-end | ✅ Required |
| Gamification (XP, stars, 9 badges) working | ✅ Required |
| World map — 10-world progression logic correct | ✅ Required |
| ElevenLabs audio plays for all phase narration | ✅ Required |
| Audio pipeline (pre-gen + dynamic) functional | ✅ Required |
| Mobile/tablet responsive layout | ✅ Required |
| Global curriculum mapping (CCSS/SG/UK/CBSE/AU) documented | ✅ Required |
| Loads in < 3 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI matches equal-tau.vercel.app structure | ✅ Required |
| Hosted correctly at intelliasg.com lesson URL | ✅ Required |
| Global leaderboard shows country flag per learner | ✅ Required |

---

## 13. Out of Scope (v1.0)

- Teacher dashboard / backend analytics
- Student login / account persistence across devices beyond 24-hour local resume
- Multiplayer or live class competition features
- Parent progress report emails
- Print worksheet generation
- Surface area, nets, or capacity-in-litres lessons (separate modules)
- Assessment against the full curriculum (broader test engine)

---

**Document Version:** 1.0 | July 2026
**Product:** Intellia 360 — Grade 5 Math, Measurement Section
**Lesson Title:** Cubes & Volume — Building with Unit Cubes
**Curriculum:** Global Grade 5 Mathematics (Common Core, Singapore MOE, UK NC, CBSE, Australian Curriculum)
**Reference UI:** `https://equal-tau.vercel.app/`
**Reference Repo:** `https://github.com/dsamyak/equal`
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`)
**Parent Course Page:** `https://intelliasg.com/courses/grade-5-math/`
**Lesson URL:** `https://intelliasg.com/courses/grade-5-math/lessons/cubes-and-volume/`
