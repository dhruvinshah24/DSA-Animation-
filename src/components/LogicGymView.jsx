import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bug,
  CheckCircle2,
  XCircle,
  Zap,
  ArrowRight,
  Gauge,
  Flame,
  ShieldAlert,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { fireCelebration } from '../hooks/useProgress';
import { HighlightedCode } from '../utils/syntaxHighlight';
import { sfx } from '../utils/soundFx';

// ── 1. CONSTRAINT DECODER DATA ───────────────────────────────────────────────
const CONSTRAINTS = [
  {
    label: 'n ≤ 10',
    nVal: 10,
    target: 'O(n!) or O(2ⁿ)',
    safeOps: '3.6M',
    color: 'text-rose-300 border-rose-400/40 bg-rose-500/10',
    weapons: ['Backtracking', 'Permutations', 'N-Queens', 'Travelling Salesman'],
    note: 'Small enough to literally try EVERY arrangement! Reach for recursion & backtracking.',
  },
  {
    label: 'n ≤ 20',
    nVal: 20,
    target: 'O(2ⁿ · n)',
    safeOps: '20M',
    color: 'text-amber-300 border-amber-400/40 bg-amber-500/10',
    weapons: ['Pick / Skip Subsets', 'Bitmask DP', 'Meet in the Middle'],
    note: 'Huge clue! Whenever you see n ≤ 20, subsets or bitmask DP is almost certainly intended.',
  },
  {
    label: 'n ≤ 500',
    nVal: 500,
    target: 'O(n³)',
    safeOps: '125M',
    color: 'text-orange-300 border-orange-400/40 bg-orange-500/10',
    weapons: ['Floyd-Warshall', 'Interval / MCM DP', 'Burst Balloons'],
    note: 'Cubic DP and All-Pairs Shortest Path fit comfortably inside 1 second.',
  },
  {
    label: 'n ≤ 5,000',
    nVal: 5000,
    target: 'O(n²)',
    safeOps: '25M',
    color: 'text-yellow-300 border-yellow-400/40 bg-yellow-500/10',
    weapons: ['2D Grid / String DP', 'LCS / Edit Distance', 'Nested Loops', '3Sum'],
    note: 'Two nested loops pass cleanly — ideal for 2D DP tables and pair comparisons.',
  },
  {
    label: 'n ≤ 10⁵',
    nVal: 100000,
    target: 'O(n log n) or O(n)',
    safeOps: '1.7M',
    color: 'text-sky-300 border-sky-400/40 bg-sky-500/10',
    weapons: ['Sorting', 'Two Pointers', 'Sliding Window', 'Heap', 'Merge Sort', 'Dijkstra'],
    note: 'MOST interview problems live here! O(n²) immediately TLEs (10¹⁰ ops!).',
  },
  {
    label: 'n ≤ 10⁹',
    nVal: 1000000000,
    target: 'O(log n) or O(1)',
    safeOps: '30 ops!',
    color: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10',
    weapons: ['Binary Search', 'BS on Answers', 'Fast Math / Pow', 'Bit Tricks'],
    note: 'Even a single O(n) loop times out! You MUST cut the space in half or use math.',
  },
];

// ── 2. BRUTE → BETTER → OPTIMAL LADDER DATA ──────────────────────────────────
const LADDERS = [
  {
    id: 'two-sum',
    title: 'Two Sum (n = 100,000)',
    stages: [
      {
        tier: 'Brute Force',
        bigO: 'O(n²) · O(1)',
        ops: 10000000000,
        barPct: 100,
        color: 'bg-rose-500',
        thought: 'Loop i from 0..n, loop j from i+1..n checking a[i] + a[j] == target.',
        bottleneck: 'Re-scans the entire array 100,000 times = 10 BILLION checks (TLE!).',
      },
      {
        tier: 'Better',
        bigO: 'O(n log n) · O(n)',
        ops: 1700000,
        barPct: 24,
        color: 'bg-amber-400',
        thought: 'Save (val, origIdx), sort, then squeeze two pointers L & R inward.',
        bottleneck: 'Sorting costs O(n log n) + extra pair array just to find one partner.',
      },
      {
        tier: 'Optimal',
        bigO: 'O(n) · O(n)',
        ops: 100000,
        barPct: 3,
        color: 'bg-emerald-400',
        thought: 'Store seen[val] = idx in a Hash Map. Ask "is (target − x) already seen?" in O(1)!',
        bottleneck: 'Zero redundant work — 100,000× faster than Brute Force!',
      },
    ],
  },
  {
    id: 'subarray-k',
    title: 'Subarrays with Sum = K (n = 100,000)',
    stages: [
      {
        tier: 'Brute Force',
        bigO: 'O(n³) · O(1)',
        ops: 100000000000,
        barPct: 100,
        color: 'bg-rose-500',
        thought: 'Pick every (start, end), then run a 3rd loop summing elements inside.',
        bottleneck: 'Re-adds the same overlapping middle elements millions of times!',
      },
      {
        tier: 'Better',
        bigO: 'O(n²) · O(1)',
        ops: 10000000000,
        barPct: 58,
        color: 'bg-amber-400',
        thought: 'Keep a running sum as `end` moves right for each fixed `start`.',
        bottleneck: 'Still tries every `start` index separately — TLEs on n = 10⁵.',
      },
      {
        tier: 'Optimal',
        bigO: 'O(n) · O(n)',
        ops: 100000,
        barPct: 3,
        color: 'bg-emerald-400',
        thought: 'Prefix Sum + Hash Map! Seed mp[0]=1; add mp[currSum − K] at every index.',
        bottleneck: 'Handles negatives too! Instant single O(n) sweep!',
      },
    ],
  },
  {
    id: 'koko',
    title: 'Koko Eating Bananas (maxPile = 10⁹)',
    stages: [
      {
        tier: 'Brute Force',
        bigO: 'O(n · M) · O(1)',
        ops: 100000000000,
        barPct: 100,
        color: 'bg-rose-500',
        thought: 'Test eating speed k = 1, 2, 3, ... one by one until total hours ≤ h.',
        bottleneck: 'With a pile of 1 billion bananas, testing linearly takes forever!',
      },
      {
        tier: 'Optimal',
        bigO: 'O(n log M) · O(1)',
        ops: 300000,
        barPct: 4,
        color: 'bg-emerald-400',
        thought: 'Speeds form [FALSE, FALSE, ..., TRUE, TRUE]! Binary search speed k directly!',
        bottleneck: 'Just ~30 checks instead of 1,000,000,000 — mind-blowing speedup!',
      },
    ],
  },
];

// ── 3. INTERACTIVE CODE BUG HUNTER (Click the exact buggy line!) ─────────────
const BUG_CHALLENGES = [
  {
    id: 'bug-kadane',
    title: 'Kadane’s Algorithm (Fails on [-5, -2, -8]!)',
    lines: [
      'int maxSubArray(vector<int>& a) {',
      '  int sum = 0, best = INT_MIN;',
      '  for (int x : a) {',
      '    sum += x;',
      '    if (sum < 0) sum = 0;',
      '    best = max(best, sum);',
      '  }',
      '  return best;',
      '}',
    ],
    bugLine: 4,
    why: 'Resetting `sum = 0` BEFORE updating `best` turns every negative element into 0! On [-5, -2, -8] it wrongly returns 0 instead of -2.',
    fix: 'Swap lines 5 & 6: update `best = max(best, sum);` FIRST, then `if (sum < 0) sum = 0;`.',
  },
  {
    id: 'bug-bs-overflow',
    title: 'Binary Search Midpoint Bug',
    lines: [
      'int search(vector<int>& a, int t) {',
      '  int lo = 0, hi = a.size() - 1;',
      '  while (lo <= hi) {',
      '    int mid = (lo + hi) / 2;',
      '    if (a[mid] == t) return mid;',
      '    else if (a[mid] < t) lo = mid + 1;',
      '    else hi = mid - 1;',
      '  }',
      '  return -1;',
      '}',
    ],
    bugLine: 3,
    why: 'If `lo` and `hi` are near INT_MAX (~2×10⁹), `(lo + hi)` OVERFLOWS 32-bit signed int into a negative number → crash!',
    fix: 'Always write `int mid = lo + (hi - lo) / 2;`. Zero overflow ever!',
  },
  {
    id: 'bug-subarray-seed',
    title: 'Count Subarrays With Sum = K',
    lines: [
      'int subarraySum(vector<int>& a, int k) {',
      '  unordered_map<int, int> mp;',
      '  int sum = 0, count = 0;',
      '  for (int x : a) {',
      '    sum += x;',
      '    count += mp[sum - k];',
      '    mp[sum]++;',
      '  }',
      '  return count;',
      '}',
    ],
    bugLine: 1,
    why: 'Empty prefix sum `0` was never seeded! Every valid subarray starting at index `0` (where `sum == k`) gets completely MISSED!',
    fix: 'Initialize `mp[0] = 1;` right after creating the map!',
  },
  {
    id: 'bug-backtrack',
    title: 'Generate All Subsets (Backtracking)',
    lines: [
      'void dfs(int i, vector<int>& a, vector<int>& path) {',
      '  if (i == a.size()) {',
      '    ans.push_back(path);',
      '    return;',
      '  }',
      '  path.push_back(a[i]);',
      '  dfs(i + 1, a, path);',
      '  dfs(i + 1, a, path);',
      '}',
    ],
    bugLine: 7,
    why: 'Missing the UNDO step (`path.pop_back();`)! The "skip" branch still carries `a[i]` as ghost data, corrupting every future subset!',
    fix: 'Insert `path.pop_back();` right before the second `dfs(i + 1, a, path);` call.',
  },
  {
    id: 'bug-bfs-vis',
    title: 'BFS Shortest Path (Duplicate Flood!)',
    lines: [
      'queue<int> q;',
      'q.push(src);',
      'while (!q.empty()) {',
      '  int u = q.front(); q.pop();',
      '  vis[u] = true;',
      '  for (int v : adj[u]) {',
      '    if (!vis[v]) q.push(v);',
      '  }',
      '}',
    ],
    bugLine: 4,
    why: 'Marking `vis[u] = true` AFTER popping lets 10 neighbors enqueue the exact same unvisited node `v` simultaneously → massive Memory Limit Exceeded!',
    fix: 'Mark `vis[src] = true;` when pushing initially AND `vis[v] = true;` right before `q.push(v);`!',
  },
  {
    id: 'bug-spiral',
    title: 'Spiral Matrix (Duplicates on 3×4 Grid!)',
    lines: [
      'while (top <= bottom && left <= right) {',
      '  for (int c = left; c <= right; c++) out.push_back(g[top][c]);',
      '  top++;',
      '  for (int r = top; r <= bottom; r++) out.push_back(g[r][right]);',
      '  right--;',
      '  for (int c = right; c >= left; c--) out.push_back(g[bottom][c]);',
      '  bottom--;',
      '  if (left <= right) for (int r = bottom; r >= top; r--) out.push_back(g[r][left]);',
      '  left++;',
      '}',
    ],
    bugLine: 5,
    why: 'After `top++`, `top` might have crossed `bottom` on a single-row remainder! Walking left across `bottom` re-reads cells already collected!',
    fix: 'Guard with `if (top <= bottom)` before the left-walking loop!',
  },
];

// ── 4. EVIL EDGE-CASE CHECKLIST ──────────────────────────────────────────────
const EDGE_CASES = [
  'Empty array / string (`n == 0`)',
  'Single element (`n == 1`)',
  'All negative numbers (breaks `max = 0`!)',
  'All identical duplicates (`[5, 5, 5, 5]`)',
  'Already sorted or strictly reversed input',
  'Integer overflow (`a[i] = 10⁹`, sums need `long long`)',
  'Disconnected graph or self-loops',
  '1-row or 1-col matrix (`1 × 5`, `5 × 1`)',
];

export function LogicGymView() {
  const [cIdx, setCIdx] = useState(4); // default n <= 10^5
  const [ladderIdx, setLadderIdx] = useState(0);
  const [bugIdx, setBugIdx] = useState(0);
  const [clickedLine, setClickedLine] = useState(null);
  const [bugScore, setBugScore] = useState(0);
  const [checkedEdges, setCheckedEdges] = useState({});

  const constraint = CONSTRAINTS[cIdx];
  const ladder = LADDERS[ladderIdx];
  const bug = BUG_CHALLENGES[bugIdx];
  const caught = clickedLine === bug.bugLine;

  const pickLine = (i) => {
    if (caught) return;
    setClickedLine(i);
    if (i === bug.bugLine) {
      setBugScore((s) => s + 1);
      sfx.success();
      fireCelebration(false);
    } else {
      sfx.error();
    }
  };

  const nextBug = () => {
    setClickedLine(null);
    setBugIdx((b) => (b + 1) % BUG_CHALLENGES.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
          Train Your Problem-Solving Brain
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-0.5">
          Logic Gym
        </h1>
        <p className="text-[13.5px] text-zinc-400 mt-1 max-w-2xl">
          Memorizing solutions fails in real interviews. Train the 3 skills top engineers use on every unseen problem: <strong className="text-zinc-200">decoding constraints</strong>, <strong className="text-zinc-200">crushing bottlenecks</strong>, and <strong className="text-zinc-200">catching subtle bugs</strong>.
        </p>
      </div>

      {/* SECTION 1: INTERACTIVE BUG HUNTER */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Bug className="h-4 w-4 text-rose-400" /> Interactive Bug Hunter
              <span className="rounded-full border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                Click the buggy line!
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Challenge {bugIdx + 1} of {BUG_CHALLENGES.length}: <strong className="text-zinc-200">{bug.title}</strong>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-emerald-300 font-bold">
              Bugs Caught: {bugScore}
            </span>
            <button
              type="button"
              onClick={nextBug}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.09]"
            >
              Next Bug <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#06070b] py-2 overflow-x-auto">
          <pre className="font-mono text-[12.5px] leading-7">
            {bug.lines.map((line, i) => {
              const isClicked = clickedLine === i;
              const isTheBug = i === bug.bugLine;
              let cls = 'hover:bg-white/[0.05] text-zinc-300 border-l-2 border-transparent';
              if (caught && isTheBug) cls = 'bg-emerald-500/15 text-emerald-200 border-l-2 border-emerald-400 font-semibold';
              else if (isClicked && !isTheBug) cls = 'bg-rose-500/15 text-rose-200 border-l-2 border-rose-400';

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => pickLine(i)}
                  className={`w-full flex items-center text-left px-3 transition-colors cursor-pointer ${cls}`}
                >
                  <span className="w-7 shrink-0 text-right pr-3 text-zinc-600 select-none">
                    {i + 1}
                  </span>
                  <code className="whitespace-pre flex-1"><HighlightedCode code={line} /></code>
                  {caught && isTheBug && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 ml-2" />}
                  {isClicked && !isTheBug && <XCircle className="h-4 w-4 text-rose-400 shrink-0 ml-2" />}
                </button>
              );
            })}
          </pre>
        </div>

        <AnimatePresence mode="wait">
          {clickedLine !== null && (
            <motion.div
              key={`${bug.id}-${clickedLine}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl border p-4 text-[13px] space-y-1.5 ${
                caught
                  ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                  : 'border-amber-400/35 bg-amber-500/10 text-amber-100'
              }`}
            >
              {caught ? (
                <>
                  <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" /> Nailed it! Line {bug.bugLine + 1} is the exact bug!
                  </div>
                  <p className="text-zinc-200">{bug.why}</p>
                  <p className="text-emerald-200 font-mono text-xs pt-1">FIX → {bug.fix}</p>
                </>
              ) : (
                <p>Line {clickedLine + 1} is actually fine — look closer at the loop order, initialization, or edge-case guard and try again!</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 2: CONSTRAINT DECODER */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-sky-400" />
          <h2 className="text-base font-bold text-white">Constraint → Algorithm Decoder</h2>
        </div>
        <p className="text-xs text-zinc-400">
          In real interviews, the input limit <span className="font-mono text-sky-300">n</span> practically tells you the intended solution. Click any constraint:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {CONSTRAINTS.map((c, i) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setCIdx(i)}
              className={`rounded-xl border px-3 py-2.5 font-mono text-xs font-bold transition-all ${
                i === cIdx
                  ? c.color
                  : 'border-white/[0.08] bg-[#0b0e14] text-zinc-400 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-5 grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-5 items-center">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Target Complexity</div>
            <div className="text-2xl font-extrabold text-white mt-1">{constraint.target}</div>
            <div className="font-mono text-xs text-zinc-400 mt-1">
              Max work ≈ <strong className="text-sky-300">{constraint.safeOps}</strong>
            </div>
          </div>
          <div className="space-y-2.5">
            <p className="text-[13px] text-zinc-200 leading-relaxed">{constraint.note}</p>
            <div className="flex flex-wrap gap-1.5">
              {constraint.weapons.map((w) => (
                <span key={w} className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-sky-200">
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BRUTE → BETTER → OPTIMAL LADDER + EDGE CASE CHECKLIST */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_0.7fr] gap-5">
        <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" /> Optimization Ladder (Brute → Optimal)
            </h2>
            <div className="flex gap-1.5">
              {LADDERS.map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLadderIdx(i)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    i === ladderIdx ? 'bg-white text-[#090b10]' : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {l.title.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {ladder.stages.map((st) => (
              <div key={st.tier} className="rounded-xl border border-white/[0.07] bg-[#0b0e14] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-white">{st.tier}</span>
                  <span className="font-mono font-bold text-sky-300">{st.bigO}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${st.barPct}%` }}
                    transition={{ duration: 0.55 }}
                    className={`h-full rounded-full ${st.color}`}
                  />
                </div>
                <div className="flex justify-between font-mono text-[10px] text-zinc-500">
                  <span>{st.thought}</span>
                  <span className="shrink-0 ml-2">{st.ops.toLocaleString()} ops</span>
                </div>
                <div className="text-[11.5px] text-zinc-400 flex items-start gap-1.5 pt-1">
                  <Flame className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{st.bottleneck}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-400" /> Edge-Case Armor
            </h2>
            <button
              type="button"
              onClick={() => setCheckedEdges({})}
              className="text-zinc-500 hover:text-white"
              title="Reset checklist"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-xs text-zinc-400">
            Before hitting Submit in any interview, scan these 8 silent killers:
          </p>
          <div className="space-y-1.5">
            {EDGE_CASES.map((item) => {
              const on = Boolean(checkedEdges[item]);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCheckedEdges((prev) => ({ ...prev, [item]: !prev[item] }))}
                  className={`w-full flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                    on
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200 line-through decoration-emerald-400/50'
                      : 'border-white/[0.06] bg-[#0b0e14] text-zinc-300 hover:border-white/[0.14]'
                  }`}
                >
                  <CheckCircle2 className={`h-4 w-4 shrink-0 ${on ? 'text-emerald-400' : 'text-zinc-600'}`} />
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
