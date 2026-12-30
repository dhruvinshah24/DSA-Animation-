# DSA Quest — Visual Striver A2Z Studio

[![Release](https://img.shields.io/badge/Release-v2.2.0%20Full--Stack-emerald?style=for-the-badge)](#verification-v220)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-38bdf8?style=for-the-badge)](https://dhruvinshah24.github.io/DSA-Animation-/)
[![Problems](https://img.shields.io/badge/Striver%20A2Z-397%20Problems-34d399?style=for-the-badge)](#features)
[![Visualizers](https://img.shields.io/badge/Studio%20Visualizers-44%20Animated-a78bfa?style=for-the-badge)](#features)
[![Foundation Labs](https://img.shields.io/badge/Foundation%20Labs-19%20Interactive-fbbf24?style=for-the-badge)](#features)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)](https://react.dev)
[![Vite 6](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite)](https://vite.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

An interactive, animation-first Data Structures & Algorithms learning studio built around **Striver's A2Z DSA Sheet** — pairing visual analogies, step-by-step code-synced dry runs across **all 18 steps**, a Foundations Academy, a Logic Gym, and a live in-browser Code Arena.

> **Live Demo:** https://dhruvinshah24.github.io/DSA-Animation-/

## Features

- **Overview Dashboard (Bento Command Center)**: Aurora obsidian hero with live 4-mode Showcase (**Sorting, Binary Search, DP Cache & Graph BFS wave**), **Continue Session** resume card, configurable **Daily Goal (`3/5/10`)**, **25-Min Deep Focus Timer**, gradient mastery ring, Easy/Medium/Hard progress bars, XP rank progression, **Today's 10-Min Brain Warmup** (SM-2 spaced repetition `1d → 3d → 7d → 14d` pulling from missed Pattern Arcade questions, failed Bug Bosses, SQL Arcade misses, Mock rounds, and problems marked Need Review), **5-Track Placement Readiness Bento** (Core Patterns `44/44`, Bug Hunter `15`, Aha! Ladders `12`, SQL Arcade `20`, Mock Rounds), **28-day Study Consistency Heatmap** (local timezone synced), Daily Random Challenge Spinner, filterable 18-step roadmap, and **validated JSON Backup/Restore**.
- **Foundations Academy (19 Interactive Labs)**: Hands-on animated playgrounds with analogies, logic breakdowns, Big-O tables, copyable C++/Java/Python patterns, common traps, and an interactive **Spot the Pattern** drill quiz:
  - 1D Arrays, 2D Arrays & Spiral Matrix (4-wall peeler)
  - Two Pointers, Sliding Window, Sorting Race (all 5 side-by-side), Binary Search (1–64 game)
  - Linked Lists, Stack (LIFO), Queue (FIFO)
  - Recursion & Call Stack (+ Power Set Pick/Skip Binary Tree), Backtracking Maze, N-Queens (4×4 live board)
  - Greedy Activity Selection, DP Memoization Tree, Bit Manipulation (8-bit switchboard), Tries (live autocomplete)
  - Big-O Growth Curves (SVG), Disjoint Set Union (Union-Find), Kahn's Topological Sort (DAG)
- **Complete Striver A2Z Sheet Tracker (18 Steps · 52 Sections · 397 Problems)**:
  - Sticky syllabus sidebar with per-step progress bars
  - Instant search (`/`), difficulty & status filters (`All / Todo / Solved / Saved / Interactive`)
  - Full-screen Split-Pane Study Workspace for every problem with Key Insight, Mental Model, 4-Step Thinking Blueprint, Edge Cases & Traps, **multi-language reusable pattern editorial (`C++`, `Python`, `Java` + `SQL` analogues)**, **Similar Pattern Cluster recommender** (3 sibling problems), practice links, auto-saved personal notes, and `←` / `→` keyboard stepping
- **Step-by-Step Dry-Run Visualizer (44 Studio Problems)**:
  - Play, Pause, Step Forward/Back, Reset, timeline scrubber, speed slider (`0.5x`–`2x`), custom inputs with inline validation, live Variables & State watch, and synced **C++ / Java / Python** syntax-highlighted code
  - **Predict the Next Step Mode** pauses at decision points to quiz you before revealing the animation
  - **Brute → Better → Optimal “Aha!” Slider** on 12 core interview problems with pulsing wasted/re-scan work visualization, op-count comparisons, and bottleneck reveal cards
  - **Shareable Deep Links** sync active visualizer, module, and language to URL query parameters
  - **Full Pillar Coverage**:
    - Basics & Math: Count Digits, Euclidean GCD, Frequency Hashing
    - Sorting: Selection, Bubble, Insertion, Merge, Quick Sort
    - Arrays & Intervals: Largest Element, Two Sum, Kadane's, DNF (0/1/2), Majority Element, 3Sum, Container With Most Water, Merge Intervals
    - Bit Manipulation: **Single Number (XOR Cancellation)**, **Power Set (Bitmask)**
    - Binary Search: Standard BS, Lower Bound, Upper Bound, Rotated Sorted BS, Koko Eating Bananas
    - Sliding Window: Longest Unique Substring
    - Greedy: **N Meetings in One Room**
    - Linked Lists & Cache: Reverse LL, Detect Cycle (Tortoise & Hare), **LRU Cache (HashMap + Doubly LL GET/PUT)**
    - Stacks & Queues: Valid Parentheses, Next Greater Element (Monotonic Stack), Trapping Rainwater
    - Trees & BST: BFS Level Order, Tree Height (DFS), **Lowest Common Ancestor (LCA)**, **Validate BST (`[min, max]` bounds)**
    - Graphs: Rotten Oranges (Multi-Source BFS), **Dijkstra's Shortest Path (Min-Heap + Distance Table)**, **Kahn's Topological Sort (DAG)**, **Disjoint Set Union (Path Compression & Rank)**
    - Dynamic Programming: Climbing Stairs, **0/1 Knapsack (with Backtracked Items)**, **LCS 2D Grid (with Reconstructed String)**
    - Tries & Strings: **Trie Insert / Search / StartsWith**, **KMP Pattern Matching (LPS Jump Table)**
- **Active Logic Gym & Placement Prep Suite**:
  - **Pattern Recognition Arcade (397-problem pool)**: Timed `15s` mode, constraint badges, 4 candidate patterns, combo streaks, XP saved to `localStorage`, Constraint Clues, and direct visualizer launch
  - **“Break the Code” Edge-Case Boss Fights (15 bosses)**: Classic C++ (`5`), Java (`5`), and Python (`5`) Striver A2Z traps — defeat by clicking the buggy line OR picking the breaking test case, then step through the 3-frame break replay & 1-line fix
  - **SQL / DBMS Query Visualizer & Arcade (20 challenges)**: LeetCode SQL 50 style JOINs, GROUP BY/HAVING, conditional aggregation, date filters, CTEs & Window Functions with step-by-step execution row highlighting and SM-2 miss tracking
  - **Timed Mock Interview Simulator**: Distraction-free `45-min` Full & `15-min` Sprint rounds across 4 tracks (SWE Arrays, Graphs & DP, Mixed A2Z, Analyst Arrays + SQL) with phase checklist timers, progressive hints (`−15 XP`), edge-case checklist, and post-round scorecard
  - **Constraint-to-Complexity “Speed Decoder”**: `60s` drill with visual **`10⁸` ops/sec TLE Bar** (`Safe` vs `TLE`) across `14` real interview constraints
  - **Constraint → Algorithm Decoder**, Brute → Optimal Ladders, and Edge-Case Armor checklist
- **Multi-Language Code Arena (`20` DSA + `5` SQLite Challenges + Custom Test Cases)**:
  - **Python (Live Pyodide WASM)** — real in-browser Python 3 execution against test cases (lazy-loaded on first run, `0 kB` added to bundle)
  - **SQL (Live SQLite WASM via `sql.js`)** — execute real queries on seeded interview tables with rendered result tables & exact-match checks
  - **C++ (Editorial Workbench)** — blank starter stubs, hidden optimal solution toggle, Copy, and 1-click external compiler launch
  - **JavaScript (Instant)** — native in-browser runner with `stdout` logs, `Tab` indent, `Ctrl+Enter` run, blank starter stubs & **Show/Load Solution** toggle
- **Global Command Palette (`Ctrl+K` / `Cmd+K`)** & optional synthesized **Web Audio micro-SFX** with mute toggle

## Tech Stack

- **React 19** + **Vite 6** (code splitting via `React.lazy` & `manualChunks`)
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React** & **canvas-confetti**

## Getting Started — Daily 15-Min Loop

1. **Min 0–5 · Brain Warmup (`Overview`):** Clear your `5` SM-2 due items (`1d → 3d → 7d → 14d`) pulling from missed Arcade rounds, failed Bug Bosses, SQL misses, and problems marked **Need Review**.
2. **Min 5–9 · Speed Instincts (`Logic Gym`):** Run `3–5` rounds of **Pattern Recognition Arcade** (`15s` timer) or a `60s` **Speed Decoder** drill against the `10⁸ ops/sec` TLE bar.
3. **Min 9–12 · Visual Intuition (`Visualizer`):** Toggle **Predict Mode** and drag the **Brute → Better → Optimal “Aha!” Slider** on one flagship Striver A2Z problem.
4. **Min 12–15 · Edge-Case Armor (`Bug Bosses` / `SQL Arcade`):** Defeat `1` Bug Boss (click the buggy line or pick the breaking test case) or step through `1` SQL execution pipeline — feeds your **28-day Study Heatmap** automatically!

## Full-Stack Backend (`server/`) — Zero External Dependencies

Start the real Node.js + native SQLite (`node:sqlite`) backend API alongside Vite:

```bash
npm run fullstack   # Launches BOTH SQLite API (4000) + Vite Frontend (5173) together
npm run server      # Starts API at http://127.0.0.1:4000 (auto-proxied via Vite /api)
npm run test:api    # Runs 25 end-to-end backend integration tests
```

- **Auth & Security:** `scryptSync` + 16-byte random salt + `timingSafeEqual`, CSPRNG revocable session tokens (SHA-256 hashed in SQLite), rate limiting, `128 KB` body cap, security headers
- **Database (`server/data/dsaquest.db`):** WAL-mode SQLite (`users`, `sessions`, `progress_snapshots`, `submissions`) with prepared statements only
- **Endpoints:** `GET /api/health`, `POST /api/auth/{register,login,logout}`, `GET /api/auth/me`, `GET/PUT /api/progress`, `POST /api/execute` (`node:vm` JS w/ timeout, `:memory:` SQLite, host Python w/ timeout, honest `501` for unavailable `g++`), `GET /api/submissions`, `GET /api/leaderboard`, `GET /api/analytics`, `GET /api/export`, `GET /api/u/:username`
- **Graceful Static Fallback:** On GitHub Pages without a backend, the app seamlessly uses `localStorage`, auto-saved editor drafts, Pyodide WASM, and `sql.js` WASM with zero console errors.

## Run Locally

**Prerequisites:**
- **Node.js `22.5+`** (required for the built-in `node:sqlite` backend API; frontend-only mode works on Node `18+`)
- *(Optional)* Python 3 on `PATH` for host Python execution (otherwise Pyodide WASM runs Python automatically in the browser)

```bash
# 1. Clone and install dependencies
git clone https://github.com/dhruvinshah24/DSA-Animation-.git
cd DSA-Animation-
npm install

# 2a. Start FULL-STACK (SQLite API :4000 + Vite Frontend :5173)
npm run fullstack

# 2b. OR start frontend only (local / WASM mode)
npm run dev
```

Open these URLs in your browser:
- **App URL:** `http://127.0.0.1:5173/DSA-Animation-/` *(note the `/DSA-Animation-/` subpath)*
- **API Health (when running `fullstack` / `server`):** `http://127.0.0.1:4000/api/health`

Run tests & production build:

```bash
npm run test:api    # 25 end-to-end backend API integration tests
npm run build       # Builds optimized production bundle to dist/
npm run preview     # Previews dist/ at http://localhost:4173/DSA-Animation-/
```

## Verification (v2.2.0)

- **597/597 automated full-stack checks**: `25/25` backend API integration tests + `70/70` Studio trace & integrity checks + `502/502` Trainer, Placement, Arena (`20` DSA + `5` SQLite), Editorial & v2.2.0 regression tests (`Object.keys(PROBLEMS)` Core Patterns `44/44`, modal `Escape` handlers, Command Palette counts)
- **Production build:** `✓ 2062 modules transformed.` — `0` errors, `0` warnings, `0` chunks over `500 kB` (`18` assets, `1,252.6 kB` total, main bundle `402.95 kB` / `127.83 kB` gzipped)
- **Subpath integrity:** Verified `7` HTML refs + `16` lazy chunk refs under `base: '/DSA-Animation-/'` — `0` missing assets
- **GitHub Pages Auto-Deploy**: `.github/workflows/deploy.yml` builds cleanly on every push to `main` (requires **Settings → Pages → Source: GitHub Actions** enabled once in the repository)
