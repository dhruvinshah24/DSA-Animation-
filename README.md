# DSA Quest — Visual Striver A2Z Studio

An interactive, animation-first Data Structures & Algorithms learning studio built around **Striver's A2Z DSA Sheet** — pairing visual analogies, step-by-step code-synced dry runs, a Foundations Academy, a Logic Gym, and an in-browser Code Arena.

## Features

- **Overview Dashboard**: Live looping Hero Visualizer (Sorting, Binary Search, DP Cache), mastery ring, Easy/Medium/Hard progress bars, XP rank progression, **28-day Study Consistency Heatmap**, Daily Random Challenge Spinner, and JSON Backup/Restore.
- **Foundations Academy (19 Interactive Labs)**: Hands-on animated playgrounds with analogies, logic breakdowns, Big-O tables, copyable C++/Java/Python patterns, and common traps covering:
  - 1D Arrays (memory address math & O(n) vs O(1) insert), 2D Arrays & Spiral Matrix (4-wall peeler)
  - Two Pointers, Sliding Window, Sorting Race (all 5 side-by-side), Binary Search (1–64 game)
  - Linked Lists, Stack (LIFO), Queue (FIFO)
  - Recursion & Call Stack (+ Power Set Pick/Skip Binary Tree), Backtracking Maze, N-Queens (4×4 live board)
  - Greedy Activity Selection, DP Memoization Tree, Bit Manipulation (8-bit switchboard), Tries (live autocomplete)
  - Big-O Growth Curves (interactive SVG), Disjoint Set Union (Union-Find), Kahn's Topological Sort (DAG)
  - Interactive **Spot the Pattern** drill quiz
- **Complete Striver A2Z Sheet Tracker (18 Steps · 52 Sections · 397 Problems)**:
  - Sticky syllabus sidebar with per-step progress bars
  - Instant search (`/`), difficulty & status filters (`All / Todo / Solved / Saved / Interactive`)
  - Full-screen Split-Pane Study Workspace for every problem with Key Insight, Mental Model, 4-Step Thinking Blueprint, Edge Cases & Traps, reusable template, practice links, auto-saved personal notes, and `←` / `→` keyboard stepping
- **Step-by-Step Dry-Run Visualizer (35 Studio Problems)**:
  - Play, Pause, Step Forward/Back, Reset, timeline scrubber, speed slider (`0.5x`–`2x`), custom inputs, live Variables & State watch, and synced **C++ / Java / Python** code highlighting
  - Includes Sorting (all 5), Two Sum, Kadane's, DNF, Majority Element, 3Sum, Longest Unique Substring, Container With Most Water, Merge Intervals, Standard/Bound/Rotated BS, Koko Eating Bananas, Reverse & Cycle LL, Valid Parentheses, Monotonic NGE, LRU Cache, Trapping Rainwater, Tree BFS/DFS, **Rotten Oranges (Multi-Source BFS)**, Climbing Stairs DP, 0/1 Knapsack, and LCS 2D DP Grid (custom pair strings)
- **Logic Gym**:
  - **Bug Hunter**: 6 real interview code snippets — click the exact buggy line to catch it!
  - **Constraint → Algorithm Decoder** (`n ≤ 10` to `n ≤ 10⁹`)
  - **Brute → Better → Optimal Ladder** & **Edge-Case Armor** checklist
- **Live Code Arena (10 Runnable JS Challenges)**: In-browser editor with line-number gutter, `Tab` indentation, `Ctrl+Enter` run shortcut, real test cases, runtime in `ms`, and `console.log` output
- **Global Command Palette (`Ctrl+K` / `Cmd+K`)** & optional synthesized **Web Audio micro-SFX** with mute toggle

## Tech Stack

- **React 19** + **Vite 6** (route-level code splitting via `React.lazy` & `manualChunks`)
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

## Notes

- Progress, streaks, 28-day activity heatmap, bookmarks, and personal notes persist locally in `localStorage`.
- All 397 problems align with the 18-step Striver A2Z roadmap structure. Use the Backup/Restore buttons on the Overview page to export your progress anytime.
