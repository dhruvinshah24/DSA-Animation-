import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bug,
  CheckCircle2,
  Zap,
  Gauge,
  Flame,
  ShieldAlert,
  RotateCcw,
  Database,
  Timer,
} from 'lucide-react';
import { PatternArcade } from './PatternArcade';
import { BugHunter } from './BugHunter';
import { SqlArcade } from './SqlArcade';
import { MockInterview } from './MockInterview';
import { ComplexityDecoder } from './ComplexityDecoder';
import { ErrorBoundary } from './ErrorBoundary';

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

// ── 3. EVIL EDGE-CASE CHECKLIST ──────────────────────────────────────────────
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

const GYM_TABS = [
  { id: 'arcade', label: 'Pattern Arcade', badge: '397', icon: Zap },
  { id: 'bugs', label: 'Bug Bosses', badge: '15', icon: Bug },
  { id: 'sql', label: 'SQL Arcade', badge: '20', icon: Database },
  { id: 'mock', label: 'Mock Round', icon: Timer },
  { id: 'complexity', label: 'Speed Decoder', icon: Gauge },
  { id: 'decoder', label: 'Constraints', icon: ShieldAlert },
];

export function LogicGymView({
  progress,
  initialTab = 'arcade',
  initialBossId = null,
  initialSqlId = null,
  onRecordResult,
  onRecordMockRound,
  onRecordComplexity,
  onLaunchViz,
  onOpenProblemDrawer,
}) {
  const [tab, setTab] = useState(initialTab);
  const [cIdx, setCIdx] = useState(4);
  const [ladderIdx, setLadderIdx] = useState(0);
  const [checkedEdges, setCheckedEdges] = useState({});

  useEffect(() => {
    setTab(initialTab || 'arcade');
  }, [initialTab]);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('view', 'logic');
      url.searchParams.set('tab', tab);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history restrictions
    }
  }, [tab]);

  const constraint = CONSTRAINTS[cIdx];
  const ladder = LADDERS[ladderIdx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
            Active Logic & Intuition Trainer
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-0.5">
            Logic Gym
          </h1>
          <p className="text-[13.5px] text-zinc-400 mt-1 max-w-2xl">
            Stop memorizing code. Train pattern recognition under a timer, defeat 15 Striver A2Z edge-case bug bosses, and decode constraints before writing line 1.
          </p>
        </div>

        <div className="flex flex-wrap sm:inline-flex items-center gap-1 max-w-full overflow-x-auto rounded-xl border border-white/[0.08] bg-[#10131a] p-1">
          {GYM_TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="logicGymTabBg"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-white/[0.11] border border-white/[0.1]"
                  />
                )}
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
                {t.badge && (
                  <span className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: PATTERN RECOGNITION ARCADE */}
      <ErrorBoundary title="This Logic Gym tab recovered from an error" resetKey={tab}>
      {tab === 'arcade' && (
        <PatternArcade
          progress={progress}
          onRecordResult={onRecordResult}
          onLaunchViz={onLaunchViz}
          onOpenProblemDrawer={onOpenProblemDrawer}
        />
      )}

      {/* TAB 2: 15 "BREAK THE CODE" BUG BOSS FIGHTS */}
      {tab === 'bugs' && (
        <BugHunter
          progress={progress}
          initialBossId={initialBossId}
          onRecordResult={onRecordResult}
        />
      )}

      {/* TAB 3: SQL / DBMS QUERY VISUALIZER & ARCADE (20) */}
      {tab === 'sql' && (
        <SqlArcade
          progress={progress}
          initialSqlId={initialSqlId}
          onRecordResult={onRecordResult}
        />
      )}

      {/* TAB 4: TIMED MOCK INTERVIEW SIMULATOR */}
      {tab === 'mock' && (
        <MockInterview
          progress={progress}
          onRecordMockRound={onRecordMockRound}
          onOpenProblemDrawer={onOpenProblemDrawer}
        />
      )}

      {/* TAB 5: 60s CONSTRAINT-TO-COMPLEXITY SPEED DECODER */}
      {tab === 'complexity' && (
        <ComplexityDecoder
          progress={progress}
          onRecordComplexity={onRecordComplexity}
        />
      )}

      {/* TAB 3: CONSTRAINT DECODER, LADDERS & EDGE-CASE ARMOR */}
      {tab === 'decoder' && (
        <div className="space-y-6">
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

          <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_0.7fr] gap-5">
            <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Zap className="h-4 w-4 text-amber-400" /> Optimization Ladder (Brute → Optimal)
                </h2>
                <div className="flex flex-wrap gap-1.5">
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
        </div>
      )}
      </ErrorBoundary>
    </motion.div>
  );
}
