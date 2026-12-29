# DSA Quest — Visual Striver A2Z Studio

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

- **Overview Dashboard**: Live looping Hero Visualizer (Sorting, Binary Search, DP Cache), mastery ring, Easy/Medium/Hard progress bars, XP rank progression, **Today's 10-Min Brain Warmup** (SM-2 spaced repetition `1d → 3d → 7d → 14d` pulling from missed Pattern Arcade questions, failed Bug Bosses, and problems marked Need Review), **28-day Study Consistency Heatmap**, Daily Random Challenge Spinner, and JSON Backup/Restore.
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
  - Full-screen Split-Pane Study Workspace for every problem with Key Insight, Mental Model, 4-Step Thinking Blueprint, Edge Cases & Traps, reusable template, practice links, auto-saved personal notes, and `←` / `→` keyboard stepping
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
- **Active Logic Gym**:
  - **Pattern Recognition Arcade (397-problem pool)**: Timed `15s` mode, constraint badges, 4 candidate patterns, combo streaks, XP saved to `localStorage`, Constraint Clues, and direct visualizer launch
  - **“Break the Code” Edge-Case Boss Fights (15 bosses)**: Classic C++ (`5`), Java (`5`), and Python (`5`) Striver A2Z traps — defeat by clicking the buggy line OR picking the breaking test case, then step through the 3-frame break replay & 1-line fix
  - **Constraint → Algorithm Decoder**, Brute → Optimal Ladders, and Edge-Case Armor checklist
- **Live Code Arena (10 Runnable JS Challenges)**: In-browser editor with line-number gutter, `Tab` indent, `Ctrl+Enter` run shortcut, real test cases, runtime in `ms`, and `console.log` output
- **Global Command Palette (`Ctrl+K` / `Cmd+K`)** & optional synthesized **Web Audio micro-SFX** with mute toggle

## Tech Stack

- **React 19** + **Vite 6** (code splitting via `React.lazy` & `manualChunks`)
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React** & **canvas-confetti**

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Verification

- **218/218 automated Node unit & integrity checks**: `70/70` Studio trace & integrity checks (`0` out-of-bounds `activeLine` highlights across C++/Java/Python, `0` duplicate IDs, `0` broken A2Z ↔ Studio links) + `148/148` Trainer tests (Pattern Arcade across all `397` A2Z problems / `22` patterns, `15` Bug Bosses, `12` Aha! Ladders, SM-2 `1d → 3d → 7d → 14d` scheduling)
- **GitHub Pages Auto-Deploy**: Configured via `.github/workflows/deploy.yml` and `base: '/DSA-Animation-/'` in `vite.config.js`
