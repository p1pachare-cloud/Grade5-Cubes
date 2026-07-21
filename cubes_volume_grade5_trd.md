# Technical Requirements Document (TRD)

## Cubes & Volume — Building with Unit Cubes | Grade 5 Math
### Intellia 360 | Global Primary Mathematics Curriculum

---

## 1. Technical Overview

This document specifies the architecture, component design, state management, data models, simulation logic, gamification implementation, audio pipeline, and quality standards for the **"Cubes & Volume"** interactive lesson module within Intellia 360's Grade 5 Math program.

The module is a **React 18 application (Vite + JSX)**, structured identically to the reference repository **`https://github.com/dsamyak/equal`**, and styled to match **`https://equal-tau.vercel.app/`**. It will be embedded in WordPress at:

`https://intelliasg.com/courses/grade-5-math/lessons/cubes-and-volume/`

Audio narration uses **ElevenLabs exclusively** (no browser Web Speech API fallback), mirroring the pipeline from the **Number Bonds Audio & Narration Pipeline** reference document, adapted for this lesson's scripts and per-style voice settings.

---

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite) | Matches `equal` repo structure |
| State Management | `useState` + `useReducer` | Sufficient for single-module complexity |
| Styling | CSS Modules + Tailwind | Matches existing repo CSS approach |
| Icons | Lucide React | Available in artifact environment |
| Animation | CSS keyframes + transitions | No external dependency needed |
| 3D/Isometric Diagrams | Inline SVG (React) | For cube-stack isometric diagrams |
| Persistence | `localStorage` | Session state, no backend needed |
| Audio (Primary) | ElevenLabs API | Premium, consistent voice (Alice) |
| Audio (Playback) | HTML5 Audio API (`new Audio()`) | Browser-native, no library needed |
| Math | Vanilla JS | No library required |
| Build Tool | Vite | Matches repo (`vite.config.js` present) |

---

## 3. Project Structure (mirrors the `equal` repo)

```
cubes-volume/
├── public/
│   ├── assets/
│   │   ├── audio/                      # Pre-generated .mp3 files (ElevenLabs)
│   │   │   ├── audio_wonder_hook_0.mp3
│   │   │   ├── audio_story_panel1_0.mp3
│   │   │   ├── audio_story_panel2_0.mp3
│   │   │   ├── audio_story_panel3_0.mp3
│   │   │   ├── audio_story_panel4_0.mp3
│   │   │   ├── audio_story_panel5_0.mp3
│   │   │   ├── audio_story_panel6_0.mp3
│   │   │   ├── audio_station_a_instruction_0.mp3
│   │   │   ├── audio_station_b_instruction_0.mp3
│   │   │   ├── audio_station_c_instruction_0.mp3
│   │   │   ├── audio_correct_0.mp3
│   │   │   ├── audio_reflect_prompt_0.mp3
│   │   │   └── ... (all phase phrases pre-generated)
│   │   └── images/
│   │       ├── mascot-idle.svg
│   │       ├── mascot-happy.svg
│   │       ├── mascot-thinking.svg
│   │       ├── mascot-celebrate.svg
│   │       └── world-map-bg.svg           # Globe backdrop for the world map
├── src/
│   ├── main.jsx                           # React entry point
│   ├── App.jsx                            # Root component, global state (useReducer)
│   ├── App.css                            # Global styles (mirrors equal-tau CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx                # Welcome + lesson overview + phase dot tracker
│   │   ├── ProgressMap.jsx                # 5-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx            # Phase 1: Hook animation + ElevenLabs narration
│   │   │   ├── StoryPhase.jsx             # Phase 2: Illustrated narrative panels
│   │   │   ├── SimulatePhase.jsx          # Phase 3: Simulation station wrapper
│   │   │   ├── PlayPhase.jsx              # Phase 4: IntelliPlay™ quiz engine
│   │   │   └── ReflectPhase.jsx           # Phase 5: Journal + completion badge + passport
│   │   ├── simulations/
│   │   │   ├── CubeStackerStation.jsx     # Station A: Build a box from unit cubes
│   │   │   ├── LayerDetectiveStation.jsx  # Station B: Pictorial layer-counting
│   │   │   └── FormulaVaultStation.jsx    # Station C: Fill "V = ___ × ___ × ___"
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx       # Polymorphic dispatcher → type-specific component
│   │   │   ├── CountCubesQ.jsx            # Q1: Count unit cubes → find volume
│   │   │   ├── PictureVolumeQ.jsx         # Q2: Tap the stack matching a stated volume
│   │   │   ├── FillTotalQ.jsx             # Q3: Fill blank — find volume
│   │   │   ├── FillDimensionQ.jsx         # Q4: Fill blank — find missing dimension
│   │   │   ├── CubeSideQ.jsx              # Q5: Find side length of a cube (s³)
│   │   │   ├── WordProbVolumeQ.jsx        # Q6: Word problem — volume of a container
│   │   │   ├── WordProbCompareQ.jsx       # Q7: Word problem — comparing volumes
│   │   │   ├── TrueFalseVolumeQ.jsx       # Q8: True/False — is this the correct volume?
│   │   │   ├── SpotStackMCQ.jsx           # Q9: Which picture shows volume X? (4 choices)
│   │   │   ├── LayersMethodQ.jsx          # Q10: Base area × height reasoning
│   │   │   └── HintOverlay.jsx            # Hint 1 & 2 + animated explanation after 3 fails
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx              # XP bar + floating XP animation
│   │   │   ├── StarRating.jsx             # 1–3 star rating per world
│   │   │   ├── BadgePanel.jsx             # Badge unlock toast + panel
│   │   │   ├── StreakCounter.jsx          # Fire streak counter
│   │   │   ├── WorldMap.jsx               # 10-world (country-themed) progress map
│   │   │   └── GlobalLeaderboard.jsx      # XP leaderboard with name + country flag
│   │   └── shared/
│   │       ├── Mascot.jsx                 # LearnFlow robot with mood states
│   │       ├── CubeStackDiagram.jsx       # Reusable SVG isometric cube-stack diagram
│   │       ├── CubePool.jsx               # Draggable unit-cube token source tray
│   │       ├── GridCell.jsx               # Single droppable cell within the 3D build grid
│   │       ├── NumberPad.jsx              # Large tap-friendly digit input (0–9)
│   │       └── FeedbackOverlay.jsx        # Correct/incorrect overlay with animation
│   ├── data/
│   │   ├── questionBank.js                # 100 question objects (all types)
│   │   ├── storyContent.js                # Story phase panel data (text + visuals)
│   │   └── worldMapData.js                # 10 country-themed world definitions
│   ├── hooks/
│   │   ├── useAudio.js                    # ElevenLabs + HTML5 Audio playback hook
│   │   ├── useGameState.js                # Gamification state hook
│   │   └── useLocalStorage.js             # Session persistence hook (24hr resume)
│   └── utils/
│       ├── audioMap.js                    # AUTO-GENERATED: text → .mp3 path map
│       ├── shuffle.js                     # Fisher-Yates randomisation
│       ├── scoring.js                     # XP + star calculation + distractor gen
│       └── badgeEngine.js                 # Badge unlock condition logic
├── scripts/
│   ├── generate_audio.js                  # Offline ElevenLabs audio pre-generation
│   └── clean_audio.js                     # Remove orphaned .mp3 files
├── api/
│   └── elevenlabs.js                      # ElevenLabs proxy (if server-side key needed)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

---

## 4. Application State Architecture

### 4.1 Global State (`App.jsx` — `useReducer`)

```javascript
const initialState = {
  // Navigation
  phase: 'intro', // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'|'results'
  storyPanel: 0, // 0–5 (6 story panels)
  currentSimStation: 0, // 0=CubeStacker, 1=LayerDetective, 2=FormulaVault
  simStationsComplete: [false, false, false],
  simRound: 0, // Round index within current station (0–3)

  // Play / Challenge phase
  questionSet: [], // 100 shuffled Question objects
  currentQuestion: 0, // 0–99
  currentWorld: 0, // 0–9 (10 worlds)
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0, // Attempts on current question (max 3)

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [], // Array of unlocked badge IDs
  worldsStamped: [], // Passport stamps for completed worlds

  // Session metadata
  phaseComplete: {
    wonder: false, story: false, simulate: false,
    play: false, reflect: false,
  },
  sessionId: crypto.randomUUID(),

  // Settings
  audioEnabled: true, // ElevenLabs narration on/off
  musicEnabled: false, // Background ambient music (off by default)
  unitSystem: 'metric', // 'metric' | 'imperial' toggle
};
```

### 4.2 Reducer Action Types

```javascript
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  STAMP_WORLD: 'STAMP_WORLD',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  TOGGLE_UNIT_SYSTEM: 'TOGGLE_UNIT_SYSTEM',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```javascript
// ANSWER_CORRECT dispatch
case ACTIONS.ANSWER_CORRECT: {
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const worldIndex = Math.floor(state.currentQuestion / 10);
  const newWorldScore = (state.worldScores[worldIndex] || 0) + 1;
  const updatedWorldScores = [...state.worldScores];
  updatedWorldScores[worldIndex] = newWorldScore;
  return {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores: updatedWorldScores,
    totalStars: calcTotalStars(updatedWorldScores),
    hintsUsed: 0,
    attemptCount: 0,
  };
}

// ANSWER_INCORRECT dispatch
case ACTIONS.ANSWER_INCORRECT: {
  return {
    ...state,
    streak: 0,
    attemptCount: state.attemptCount + 1,
  };
}
```

---

## 5. Question Data Model

### 5.1 Question Schema

```typescript
interface Question {
  id: string;             // e.g. "Q1_003", "Q7_008"
  type: QuestionType;     // One of 10 enum values (see below)
  world: number;          // 0–9 (which country-themed world this belongs to)
  difficulty: 1 | 2 | 3;  // 1=easy(≤60), 2=medium(≤200), 3=hard(≤1000)

  // Core math values
  length: number;
  width: number;
  height: number;
  volume: number;         // length × width × height
  missingSlot: 'length' | 'width' | 'height' | 'volume';
  unit: 'cm' | 'm' | 'in' | 'ft';

  // Rendering
  questionText: string;      // Full narrated question text (ElevenLabs reads this)
  visual: VisualType;        // 'cubeStack' | 'picture' | 'equation' | 'trueFalse'
  cubeColor?: string;        // Theme colour of unit cubes for this world

  // MCQ
  options?: (number|string)[]; // 4 MCQ options (always includes correctAnswer)

  // Hints
  hint1: string;          // Shown after 1 wrong attempt
  hint2: string;          // Shown after 2 wrong attempts (animation trigger)
  explanation: string;    // Full text explanation after 3 fails (read aloud)

  // Word problems only
  characterName?: string;
  containerName?: string; // 'crate', 'box', 'bin', 'tank', 'chest'

  // True/False only
  isTrue?: boolean;

  // Answer
  correctAnswer: number | string;
}

type QuestionType =
  | 'count_cubes'       // Q1: Count unit cubes → find volume
  | 'picture_volume'    // Q2: Tap the stack matching a stated volume
  | 'fill_total'        // Q3: l × w × h = ___
  | 'fill_dimension'    // Q4: l × ___ × h = volume
  | 'cube_side'         // Q5: Find side length of a cube given its volume
  | 'word_problem_vol'  // Q6: container-volume word problem
  | 'word_problem_cmp'  // Q7: comparing-volumes word problem
  | 'true_false_volume' // Q8: Is "l × w × h = X" true or false?
  | 'spot_stack_mcq'    // Q9: Which picture shows volume X?
  | 'layers_method';    // Q10: base area × height reasoning

type VisualType =
  | 'cubeStack'  // SVG isometric cube-stack (CubeStackDiagram)
  | 'picture'    // Static arrangement picture card
  | 'equation'   // "___ × ___ × ___ = ___" with highlighted blank
  | 'trueFalse'; // Statement + True/False buttons
```

### 5.2 Sample Question Objects

```javascript
// Q1 — Count Unit Cubes
{
  id: "Q1_001",
  type: "count_cubes",
  world: 0,
  difficulty: 1,
  length: 3, width: 2, height: 2, volume: 12,
  missingSlot: "volume",
  unit: "cm",
  questionText: "A box is built from unit cubes: 3 long, 2 wide, and 2 tall. What is the volume?",
  visual: "cubeStack",
  cubeColor: "#E8B04B",
  hint1: "Count how many cubes are in one layer. Then count the layers.",
  hint2: "One layer has 3 × 2 = 6 cubes. There are 2 layers. 6 + 6 = 12!",
  explanation: "3 × 2 × 2 = 12. The volume is 12 cubic centimetres.",
  options: [10, 11, 12, 14],
  correctAnswer: 12,
}

// Q6 — Word Problem (Volume of a Container)
{
  id: "Q6_004",
  type: "word_problem_vol",
  world: 3,
  difficulty: 2,
  length: 5, width: 4, height: 3, volume: 60,
  missingSlot: "volume",
  unit: "cm",
  questionText: "John is building a shipping crate 5 cm long, 4 cm wide, and 3 cm tall. What is its volume?",
  visual: "picture",
  characterName: "John",
  containerName: "crate",
  hint1: "Multiply length × width first, then multiply by height.",
  hint2: "5 × 4 = 20. Then 20 × 3 = 60!",
  explanation: "5 × 4 × 3 = 60. The crate has a volume of 60 cubic centimetres.",
  options: [45, 55, 60, 65],
  correctAnswer: 60,
}

// Q5 — Cube Side Length
{
  id: "Q5_002",
  type: "cube_side",
  world: 9,
  difficulty: 3,
  length: 3, width: 3, height: 3, volume: 27,
  missingSlot: "length",
  unit: "cm",
  questionText: "A cube has a volume of 27 cubic centimetres. What is the length of each side?",
  visual: "equation",
  hint1: "Think: what number multiplied by itself three times gives 27?",
  hint2: "3 × 3 × 3 = 27. Each side is 3 cm!",
  explanation: "Since 3 × 3 × 3 = 27, each side of the cube is 3 cm.",
  options: [2, 3, 4, 9],
  correctAnswer: 3,
}

// Q10 — Layers Method
{
  id: "Q10_005",
  type: "layers_method",
  world: 5,
  difficulty: 3,
  length: 4, width: 3, height: 3, volume: 36,
  missingSlot: "volume",
  unit: "cm",
  questionText: "A box has a base of 12 unit cubes and is 3 layers tall. What is the volume?",
  visual: "equation",
  hint1: "Multiply the base area by the number of layers.",
  hint2: "12 × 3 = 36!",
  explanation: "Base area (12) × height (3 layers) = 36 cubic units.",
  options: [15, 24, 36, 39],
  correctAnswer: 36,
}
```

---

## 6. Cube-Stack Diagram SVG Component

```javascript
// CubeStackDiagram.jsx — reusable isometric SVG for l × w × h unit-cube stacks
const CubeStackDiagram = ({
  length,
  width,
  height,
  missingSlot,
  cubeColor = '#E8B04B',
  animated = false,
  size = 'medium', // 'small' | 'medium' | 'large'
}) => {
  const cubeEdge = size === 'large' ? 34 : size === 'medium' ? 26 : 18;
  // Isometric projection constants
  const isoX = (x, y, z) => (x - y) * cubeEdge * 0.87;
  const isoY = (x, y, z) => (x + y) * cubeEdge * 0.5 - z * cubeEdge;

  const cubes = [];
  for (let z = 0; z < height; z++) {
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < length; x++) {
        cubes.push({ x, y, z });
      }
    }
  }
  // Painter's algorithm: draw back-to-front, bottom-to-top
  cubes.sort((a, b) => (a.x + a.y - a.z) - (b.x + b.y - b.z));

  const svgWidth = (length + width) * cubeEdge * 0.87 + 40;
  const svgHeight = (length + width) * cubeEdge * 0.5 + height * cubeEdge + 60;

  return (
    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`}
         xmlns="http://www.w3.org/2000/svg"
         style={{ maxWidth: '100%', height: 'auto' }}>
      <g transform={`translate(${svgWidth / 2}, ${svgHeight - 40})`}>
        {cubes.map((c, i) => {
          const px = isoX(c.x, c.y, c.z);
          const py = isoY(c.x, c.y, c.z);
          return (
            <g key={i} className={animated ? 'cube-pop' : ''}
               style={animated ? { animationDelay: `${i * 25}ms` } : {}}>
              {/* Top face */}
              <polygon points={topFacePoints(px, py, cubeEdge)}
                       fill={shade(cubeColor, 20)} stroke="#0002" />
              {/* Left face */}
              <polygon points={leftFacePoints(px, py, cubeEdge)}
                       fill={shade(cubeColor, -10)} stroke="#0002" />
              {/* Right face */}
              <polygon points={rightFacePoints(px, py, cubeEdge)}
                       fill={cubeColor} stroke="#0002" />
            </g>
          );
        })}
      </g>
      {/* Equation label underneath */}
      <text x={svgWidth / 2} y={svgHeight - 8}
            textAnchor="middle" fontSize="15" fill="#333" fontWeight="bold">
        {`${missingSlot === 'length' ? '?' : length} × ${missingSlot === 'width' ? '?' : width} × ${missingSlot === 'height' ? '?' : height} = ${missingSlot === 'volume' ? '?' : length * width * height}`}
      </text>
    </svg>
  );
};
```

**Animation variants:**
- `animated=true` → CSS `cubePop` keyframe: each cube appears with a staggered 25ms delay (bottom layer first)
- `shake` variant → CSS `shake` keyframe applied to the `<svg>` wrapper on wrong answer
- `bounce` variant → CSS `bounceIn` keyframe applied to the `<svg>` wrapper on correct answer
- Hidden/back cubes (in Layer Detective "hard" round) rendered with reduced opacity + dashed outline

---

## 7. Simulation Station Component Specs

### 7.1 `CubeStackerStation.jsx` — Station A (Concrete)

```javascript
const [boxConfig, setBoxConfig] = useState(getStationARound(state.simRound));
// boxConfig: { length: 3, width: 2, height: 2, cubeColor: '#E8B04B' }

const [placedCubes, setPlacedCubes] = useState([]); // Array of {x,y,z} placed positions
const totalTarget = boxConfig.length * boxConfig.width * boxConfig.height;
```

**Interaction (Drag):**
- `CubePool` renders draggable unit-cube tokens
- `GridCell` renders droppable 3D grid cells (rendered isometrically, layer-selectable via a layer tab UI: "Layer 1 of 2")
- `onDrop`: adds `{x,y,z}` to `placedCubes`; removes a token from the pool
- Live counter: "Cubes placed: 8 / 12"

**Interaction (Tap fallback):**
- Tap a cube in the pool → cube becomes "selected" (glows)
- Tap a grid cell → cube moves into that cell

**Completion Check:**
- `placedCubes.length === totalTarget` AND all target coordinates filled → correct shape
- Submit button appears only when the cube count matches the target
- On submit correct: mascot celebrates, ElevenLabs plays celebration audio
- On submit incorrect shape: shake + narration "Not quite the right size — check each layer!"

**Station A Rounds (4 rounds, randomised order):**
```javascript
{ length: 2, width: 2, height: 2, cubeColor: '#E8B04B' } // volume 8
{ length: 3, width: 2, height: 2, cubeColor: '#5B8DEF' } // volume 12
{ length: 3, width: 3, height: 2, cubeColor: '#6FCF97' } // volume 18
{ length: 4, width: 2, height: 3, cubeColor: '#F2994A' } // volume 24
```

### 7.2 `LayerDetectiveStation.jsx` — Station B (Pictorial)

```javascript
const [stackCards, setStackCards] = useState(generateStackCards(round));
const [selected, setSelected] = useState(null); // Index of tapped card
const [submitted, setSubmitted] = useState(false);
```

**Card Generation (`generateStackCards`):**
- Creates 4 isometric cube-stack cards with varying `l × w × h`
- One card matches the stated target volume; 3 are plausible distractors (±1 row/column/layer)
- Cards rendered via `CubeStackDiagram` with `missingSlot: null` (fully shown) but **no numeric label** — student must count

**Interaction:**
- Tap a card → border highlights (selected state)
- "Check" button submits selection
- On submit: correct card glows green, wrong cards glow red (1.5s), then advance
- "Show me the layers" hint splits the stack into separated horizontal layers with per-layer counts

**Rounds (3 rounds per station):**
- Round 1: 2-layer stacks (easy)
- Round 2: 3-layer stacks (medium)
- Round 3: stacks with a partially hidden back row (hard — tests spatial reasoning)

### 7.3 `FormulaVaultStation.jsx` — Station C (Abstract)

```javascript
const [problem, setProblem] = useState(getEquationProblem(state.simRound));
// problem: { length, width, height, volume, missingSlot }
const [inputValue, setInputValue] = useState('');
const [showDiagram, setShowDiagram] = useState(false);
```

**Layout:**
```jsx
<div class="equation-row">
  {missingSlot === 'length'
    ? <BlankInput value={inputValue} />
    : <span class="given-value">{length}</span>}
  <span class="operator">×</span>
  {missingSlot === 'width'
    ? <BlankInput value={inputValue} />
    : <span class="given-value">{width}</span>}
  <span class="operator">×</span>
  {missingSlot === 'height'
    ? <BlankInput value={inputValue} />
    : <span class="given-value">{height}</span>}
  <span class="equals">=</span>
  {missingSlot === 'volume'
    ? <BlankInput value={inputValue} />
    : <span class="given-value">{volume}</span>}
</div>
<NumberPad max={1000} value={inputValue} onChange={setInputValue} onSubmit={handleSubmit} />
<button onClick={() => setShowDiagram(!showDiagram)}>Show me the box 🧊</button>
{showDiagram && <CubeStackDiagram length={length} width={width} height={height}
                                    missingSlot={missingSlot} animated />}
```

**Variants (rotated across 3 rounds):**
- Round 1: Find total volume → `4 × 3 × 2 = ___`
- Round 2: Find missing dimension → `5 × ___ × 2 = 30`
- Round 3: Cube special case → `___ × ___ × ___ = 27` (find the repeated side value)

ElevenLabs reads the full equation aloud when displayed: *"Four times three times two equals what? Type the answer!"*

---

## 8. Audio Pipeline (ElevenLabs — Matching Reference Architecture)

### 8.1 Voice Configuration

- **Voice Name:** Alice
- **Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **API Key Var:** `VITE_ELEVENLABS_API_KEY` (in `.env.local`)

### 8.2 Speech Style Settings (matching the Number Bonds pipeline exactly)

| Style | stability | similarity_boost | style | use_speaker_boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | true |
| `encouragement` | 0.16 | 0.50 | 0.65 | true |
| `question` | 0.20 | 0.55 | 0.55 | true |
| `emphasis` | 0.16 | 0.50 | 0.60 | true |
| `thinking` | 0.24 | 0.60 | 0.35 | true |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | true |

### 8.3 Offline Pre-generation Script (`scripts/generate_audio.js`)

```javascript
const phrases = [
  // Phase 1 — Wonder
  { text: "Sarah is packing a toy box shaped like a cube. Each side is four centimetres.", style: 'thinking' },
  { text: "How many tiny one centimetre cubes would it take to fill it up?", style: 'question' },
  { text: "Let us find out what volume really means!", style: 'encouragement' },

  // Phase 2 — Story Panels
  { text: "John and his friend Mike are building a model shipping crate for a school project.", style: 'statement' },
  { text: "The crate is three cubes long, two cubes wide, and two cubes tall.", style: 'statement' },
  { text: "Layer one has three times two, which is six cubes. There are two layers. Six plus six is twelve!", style: 'statement' },
  { text: "So the volume is twelve cubic units — that is how many tiny cubes fit inside!", style: 'emphasis' },
  { text: "Now Mike's cousin Yuki in Tokyo checks a perfect cube box. Every side is three centimetres.", style: 'statement' },
  { text: "Three times three times three is twenty seven cubic centimetres!", style: 'emphasis' },

  // Phase 3 — Simulation Instructions
  { text: "Drag the cubes to build a box that is three long, two wide, and two tall!", style: 'instruction' },
  { text: "Make sure every layer is complete. Can you do it?", style: 'question' },
  { text: "Look at these stacks. Which one has a volume of eighteen? Tap to choose!", style: 'instruction' },
  { text: "Now fill in the missing number. Four times three times two equals what?", style: 'question' },

  // Phase 4 — Feedback
  { text: "Amazing! You stacked it perfectly! You are a volume superstar!", style: 'celebration' },
  { text: "Not quite! Let us check the layers again.", style: 'encouragement' },
  { text: "Watch me count the layers! Can you count with me?", style: 'thinking' },

  // Phase 5 — Reflect
  { text: "Wow, what an expedition today! Can you build a box of volume twenty four in your head?", style: 'thinking' },
  { text: "Lesson complete! You are a Cubes and Volume Champion!", style: 'celebration' },

  // Badge unlocks
  { text: "Badge unlocked! You are a Cube Explorer!", style: 'celebration' },
  { text: "Badge unlocked! Cube Builder! You completed all three stations!", style: 'celebration' },
  { text: "Badge unlocked! Volume Champion! You scored over eighty percent!", style: 'celebration' },
  { text: "Badge unlocked! World Traveler! You completed all ten worlds!", style: 'celebration' },
];

// Script hits ElevenLabs API for each phrase (500ms rate limit between calls),
// saves to public/assets/audio/, and auto-generates src/utils/audioMap.js
// mapping text → .mp3 path. Titles, headings, and world names are NEVER included here.
```

### 8.4 Frontend Audio Engine (`src/hooks/useAudio.js`)

```javascript
// Step 1: Check audioMap for pre-generated static asset
// Step 2: If not found + API key present → fetch from ElevenLabs dynamically
// Step 3: Cache dynamic result in elevenLabsCache (in-memory Map)
// Step 4: Play via HTML5 Audio API (new Audio(url))
// Step 5: While segment i plays → preload segment i+1 (eager preload)

const elevenLabsCache = new Map(); // In-memory; cleared on page refresh

export async function getAudioUrl(text, style = 'statement', apiKey) {
  // 1. Static map check (fastest path)
  if (audioMap[text]) return audioMap[text];

  // 2. Memory cache check
  const cacheKey = `${text}::${style}`;
  if (elevenLabsCache.has(cacheKey)) return elevenLabsCache.get(cacheKey);

  // 3. Dynamic generation (requires API key)
  if (!apiKey) return null; // Silent skip — no fallback

  const styleSettings = STYLE_SETTINGS[style] ?? STYLE_SETTINGS.statement;
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: styleSettings,
      }),
    }
  );
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  elevenLabsCache.set(cacheKey, url);
  return url;
}

export async function narrate(segments, apiKey, onSegmentStart) {
  for (let i = 0; i < segments.length; i++) {
    const { text, style } = segments[i];
    const url = await getAudioUrl(text, style, apiKey);
    if (!url) continue; // Silent skip if no audio available

    // Eager preload next segment
    if (i + 1 < segments.length) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style, apiKey);
    }
    if (onSegmentStart) onSegmentStart(i);
    await playAudio(url); // Resolves on 'ended' event
  }
}

async function playAudio(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.onended = resolve;
    audio.onerror = resolve; // Silent fail — never block UX
    audio.play().catch(resolve);
  });
}
```

### 8.5 Audio Cleanup (`scripts/clean_audio.js`)

- Imports `audioMap.js` to determine all valid referenced `.mp3` paths
- Scans `public/assets/audio/` for all `.mp3` files
- Deletes any `.mp3` not present in `audioMap` (orphaned files)
- Run after any phrase deletion or text edit in `generate_audio.js`

### 8.6 Narration Synchronisation Rules (1:1 Parity)

> **CRITICAL:** Every on-screen text string that is narrated must match `narration.js` **exactly** (same words, same punctuation, same capitalisation). Any UI text change requires:
> 1. Update `generate_audio.js` phrases array
> 2. Re-run: `node scripts/generate_audio.js`
> 3. Update the corresponding text in the React UI component
> 4. Optionally run: `node scripts/clean_audio.js`

### 8.7 Content Policy Reminder

Audio generation covers **paragraph text and questions only.** World/level titles (e.g. "Tokyo Toy Factory"), section headers, and UI labels are never sent to `generate_audio.js` or narrated at runtime.

---

## 9. Randomisation Engine

### 9.1 Fisher-Yates Shuffle (`utils/shuffle.js`)

```javascript
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  const byType = {};
  bank.forEach(q => {
    if (!byType[q.type]) byType[q.type] = [];
    byType[q.type].push(q);
  });
  // Pick 10 from each type (shuffled), then shuffle the combined 100
  const selected = Object.values(byType)
    .flatMap(qs => shuffleArray(qs).slice(0, 10));
  return shuffleArray(selected);
}
```

### 9.2 MCQ Distractor Generation (`utils/scoring.js`)

```javascript
export function generateDistractors(correct, min = 0, max = 1000, count = 3) {
  const distractors = new Set();
  // Strategy: offsets from common slip-ups (adding instead of multiplying dims,
  // off-by-one-layer, off-by-one-row) — plausible wrong volumes
  const offsets = [-6, -4, -2, -1, 1, 2, 4, 6];
  shuffleArray(offsets).forEach(offset => {
    const d = correct + offset;
    if (d >= min && d <= max && d !== correct && distractors.size < count)
      distractors.add(d);
  });
  // Ensure always 4 options
  while (distractors.size < count) {
    const d = correct + (distractors.size + 1);
    if (d <= max && d !== correct) distractors.add(d);
  }
  return shuffleArray([correct, ...distractors]);
}
```

### 9.3 Session Persistence (24-hour resume)

```javascript
const SESSION_KEY = 'intellia_cubes_volume_v1';

// On app mount: restore if within 24 hours
const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && Date.now() - saved.timestamp < 86400000) {
  dispatch({ type: ACTIONS.RESTORE_SESSION, payload: saved });
}

// On every state change: persist progress
useEffect(() => {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    phase: state.phase,
    storyPanel: state.storyPanel,
    simStationsComplete: state.simStationsComplete,
    currentQuestion: state.currentQuestion,
    xp: state.xp,
    streak: state.streak,
    maxStreak: state.maxStreak,
    badges: state.badges,
    worldScores: state.worldScores,
    worldsStamped: state.worldsStamped,
    phaseComplete: state.phaseComplete,
    unitSystem: state.unitSystem,
    timestamp: Date.now(),
  }));
}, [state]);
```

---

## 10. Gamification Implementation

### 10.1 XP Calculation (`utils/scoring.js`)

```javascript
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 10.2 Star Rating (per world of 10 questions)

```javascript
export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3; // Gold: ≥90%
  if (correct >= 7) return 2; // Silver: ≥70%
  if (correct >= 5) return 1; // Bronze: ≥50% (world unlock gate)
  return 0; // Try again
}

export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 5;
}

export function calcTotalStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcStars(ws) : 0), 0);
}
```

### 10.3 Badge Engine (`utils/badgeEngine.js`)

```javascript
export const BADGES = [
  {
    id: 'cube_explorer',
    label: '🏅 Cube Explorer',
    description: 'Complete Wonder and Story phases',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story,
  },
  {
    id: 'cube_builder',
    label: '🥈 Cube Builder',
    description: 'Complete all 3 Simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean),
  },
  {
    id: 'volume_champion',
    label: '🥇 Volume Champion',
    description: 'Score 80%+ in Play phase',
    condition: (s) => {
      const totalCorrect = s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_stack',
    label: '💎 Perfect Stack',
    description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some(ws => ws === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Achieve a streak of 10 consecutive correct answers',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 5 phases',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean),
  },
  {
    id: 'sharp_eye',
    label: '🎯 Sharp Eye',
    description: 'Complete Station B without any wrong selection',
    condition: (s) => s.stationBPerfect === true,
  },
  {
    id: 'world_traveler',
    label: '🌍 World Traveler',
    description: 'Complete all 10 country-themed worlds',
    condition: (s) => s.worldsStamped.length >= 10,
  },
  {
    id: 'cube_master',
    label: '🧊 Cube Master',
    description: 'Answer 5 cube-only (s³) questions correctly',
    condition: (s) => (s.cubeSideCorrect || 0) >= 5,
  },
];

export function checkBadges(state) {
  return BADGES
    .filter(b => !state.badges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}

// Call after every state update that could unlock a badge:
const newBadges = checkBadges(newState);
if (newBadges.length > 0) {
  dispatch({ type: ACTIONS.UNLOCK_BADGE, payload: newBadges });
  newBadges.forEach(id => {
    const badge = BADGES.find(b => b.id === id);
    narrate([{ text: badge.description, style: 'celebration' }], apiKey);
  });
}
```

### 10.4 Global Leaderboard Data Shape

```javascript
// GlobalLeaderboard.jsx expects a sorted array from the existing Intellia
// leaderboard service (matches the pattern already live on intelliasg.com):
const leaderboardEntry = {
  rank: 1,
  displayName: "Sarah",
  countryCode: "gb",       // ISO 3166-1 alpha-2, used with flagcdn.com
  xp: 480,
  avatarUrl: "/assets/avatars/default.png",
};
// Rendered flag: https://flagcdn.com/w40/{countryCode}.png (matches existing site pattern)
```

---

## 11. CSS Animation Keyframes (matching equal-tau.vercel.app style)

```css
@keyframes bounceIn {
  0%   { transform: scale(0.3); opacity: 0; }
  50%  { transform: scale(1.05); opacity: 1; }
  70%  { transform: scale(0.9); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}

@keyframes floatUp {
  0%   { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
  50%      { box-shadow: 0 0 0 12px rgba(74, 144, 217, 0); }
}

@keyframes celebrate {
  0%   { transform: rotate(-5deg) scale(1); }
  25%  { transform: rotate(5deg) scale(1.1); }
  50%  { transform: rotate(-3deg) scale(1.05); }
  75%  { transform: rotate(3deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}

@keyframes slideInUp {
  from { transform: translateY(30px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

@keyframes cubePop {
  /* Applied to each unit cube with staggered delay (bottom layer first) */
  from { transform: scale(0); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}

@keyframes worldStamp {
  0%   { transform: scale(1.6) rotate(-15deg); opacity: 0; }
  60%  { transform: scale(0.9) rotate(5deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

/* Stagger: each cube/layer gets animation-delay: (index * 25ms) */
```

---

## 12. Component Prop Contracts

| Component | Props | Returns |
|---|---|---|
| `CubeStackDiagram` | `{ length, width, height, missingSlot?, cubeColor?, animated?, size? }` | SVG element (inline, responsive isometric render) |
| `GridCell` | `{ x, y, z, filled, onDrop, highlighted? }` | Droppable 3D grid cell with fill state |
| `CubePool` | `{ cubes, onDragStart, onTap }` | Flex row of draggable/tappable cube tokens |
| `NumberPad` | `{ max, value, onChange, onSubmit }` | Grid of digit buttons (min 44×44px), backspace, submit |
| `Mascot` | `{ mood: 'idle'\|'happy'\|'thinking'\|'celebrating'\|'encouraging' }` | img/svg + CSS animation class mapped to mood |
| `QuestionRenderer` | `{ question: Question, onAnswer: (answer) => void, hints: number }` | Type-specific question component |
| `FeedbackOverlay` | `{ isCorrect: boolean, explanation?: string, xpEarned: number, onContinue: () => void }` | Animated modal overlay (bounceIn correct / shake wrong) |
| `WorldMap` | `{ worldScores: (number\|null)[], currentWorld: number, onSelectWorld: (i) => void }` | Horizontal scrollable world list with country flags, star ratings, lock icons |
| `BadgePanel` | `{ badges: string[], newBadgeId?: string }` | Badge grid with unlock toast animation for `newBadgeId` |
| `GlobalLeaderboard` | `{ entries: LeaderboardEntry[], currentUserId: string }` | Ranked list with name + country flag + XP |

---

## 13. Performance Requirements

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG/isometric animation frame rate | 60 fps |
| Memory usage | < 60 MB |
| Bundle size (gzipped) | < 650 KB |
| Lighthouse Performance score | ≥ 90 |
| Lighthouse Accessibility score | ≥ 90 |
| ElevenLabs pre-gen audio TTFB | 0ms (static .mp3 assets) |
| ElevenLabs dynamic audio TTFB | < 2 seconds (API latency) |

---

## 14. Browser & Device Support

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

**Primary test device:** iPad (768px, touch) — classroom use context
**Secondary:** Desktop Chrome (1280px+)

---

**Document Version:** 1.0 | July 2026
**Product:** Intellia 360 — Grade 5 Math, Measurement Section
**Lesson Title:** Cubes & Volume — Building with Unit Cubes
**Reference UI:** `https://equal-tau.vercel.app/`
**Reference Repo:** `https://github.com/dsamyak/equal`
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`)
