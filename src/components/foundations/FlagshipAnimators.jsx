import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Sparkles, Zap, Search, Crown, Plus } from 'lucide-react';

// ── 1. N-QUEENS LIVE 4×4 BACKTRACKING BOARD (Animated attack rays!) ──────────
function buildNQueensSteps() {
  const N = 4;
  const steps = [];
  const board = []; // array of col indices placed in row 0..r-1

  const isSafe = (r, c) => {
    for (let pr = 0; pr < r; pr++) {
      const pc = board[pr];
      if (pc === c || Math.abs(pr - r) === Math.abs(pc - c)) {
        return { safe: false, conflict: [pr, pc] };
      }
    }
    return { safe: true, conflict: null };
  };

  steps.push({
    queens: [],
    trying: null,
    conflict: null,
    status: 'start',
    msg: 'Goal: Place 4 Queens on a 4×4 board so NO two share a row, column, or diagonal.',
  });

  let solved = false;
  const solve = (r) => {
    if (solved) return;
    if (r === N) {
      solved = true;
      steps.push({
        queens: board.map((c, rr) => [rr, c]),
        trying: null,
        conflict: null,
        status: 'solved',
        done: true,
        msg: 'BOOM! All 4 Queens safely placed — zero attacks! Backtracking found the exact valid layout!',
      });
      return;
    }
    for (let c = 0; c < N; c++) {
      if (solved) return;
      const check = isSafe(r, c);
      steps.push({
        queens: board.map((col, rr) => [rr, col]),
        trying: [r, c],
        conflict: check.conflict,
        status: check.safe ? 'place' : 'attack',
        msg: check.safe
          ? `Row ${r}, Col ${c}: No queen attacks here → PLACE Queen #${r + 1}!`
          : `CONFLICT! Queen at (${check.conflict[0]}, ${check.conflict[1]}) attacks (${r}, ${c}) — skip immediately!`,
      });
      if (check.safe) {
        board.push(c);
        solve(r + 1);
        if (!solved) {
          board.pop();
          steps.push({
            queens: board.map((col, rr) => [rr, col]),
            trying: [r, c],
            conflict: null,
            status: 'undo',
            msg: `Dead end ahead! BACKTRACK — remove Queen from (${r}, ${c}) and try next column.`,
          });
        }
      }
    }
  };

  solve(0);
  return steps;
}

export function NQueensLesson() {
  const steps = useMemo(() => buildNQueensSteps(), []);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (idx >= steps.length - 1) { setPlaying(false); return; }
    const delay = steps[idx].status === 'attack' ? 520 : 800;
    const t = setTimeout(() => setIdx((i) => i + 1), delay);
    return () => clearTimeout(t);
  }, [playing, idx, steps]);

  const st = steps[idx];
  const hasQueen = (r, c) => st.queens.some(([qr, qc]) => qr === r && qc === c);
  const isTry = (r, c) => st.trying && st.trying[0] === r && st.trying[1] === c;
  const isConflict = (r, c) => st.conflict && st.conflict[0] === r && st.conflict[1] === c;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 flex flex-col items-center gap-4">
        <div className="relative grid grid-cols-4 gap-1.5 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08]">
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 4 }, (_, c) => {
              const dark = (r + c) % 2 === 1;
              const q = hasQueen(r, c);
              const tr = isTry(r, c);
              const cf = isConflict(r, c);
              return (
                <motion.div
                  key={`${r}-${c}`}
                  animate={{
                    scale: tr ? 1.06 : cf ? 1.04 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-lg border-2 transition-colors ${
                    cf
                      ? 'bg-rose-500/30 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.45)]'
                      : tr && st.status === 'attack'
                      ? 'bg-rose-500/20 border-rose-400/80'
                      : tr && st.status === 'undo'
                      ? 'bg-amber-500/20 border-amber-400/80'
                      : q && st.done
                      ? 'bg-emerald-500/25 border-emerald-400 shadow-[0_0_22px_rgba(16,185,129,0.4)]'
                      : q
                      ? 'bg-sky-500/25 border-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.3)]'
                      : dark
                      ? 'bg-[#121722] border-white/[0.06]'
                      : 'bg-[#192030] border-white/[0.09]'
                  }`}
                >
                  <AnimatePresence>
                    {(q || (tr && st.status === 'place')) && (
                      <motion.div
                        initial={{ scale: 0.2, rotate: -20, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        exit={{ scale: 0.2, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                      >
                        <Crown
                          className={`h-7 w-7 ${
                            st.done
                              ? 'text-emerald-300 fill-emerald-400/30'
                              : cf
                              ? 'text-rose-300 fill-rose-400/30'
                              : 'text-sky-200 fill-sky-400/30'
                          }`}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {tr && st.status === 'attack' && (
                    <span className="text-lg font-extrabold text-rose-400">✕</span>
                  )}
                  {tr && st.status === 'undo' && (
                    <span className="text-xs font-mono font-bold text-amber-300">↩</span>
                  )}
                </motion.div>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-sky-400" /> Safe Queen</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-rose-400" /> Attack Conflict</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-amber-400" /> Backtrack Undo</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" /> Valid Solution</span>
        </div>
      </div>

      <div className={`rounded-xl border px-4 py-2.5 text-[13px] font-medium flex items-center justify-between gap-3 ${st.done ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200' : st.status === 'attack' ? 'border-rose-400/35 bg-rose-500/10 text-rose-200' : 'border-white/[0.08] bg-[#0b0e14] text-zinc-200'}`}>
        <span>{st.msg}</span>
        <span className="font-mono text-[11px] text-zinc-500 shrink-0">{idx + 1}/{steps.length}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => { if (idx >= steps.length - 1) setIdx(0); setPlaying((p) => !p); }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-sky-300"
        >
          {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          {playing ? 'Pause' : idx >= steps.length - 1 ? 'Replay' : 'Watch N-Queens'}
        </button>
        <button
          type="button"
          onClick={() => { setPlaying(false); setIdx((i) => Math.min(steps.length - 1, i + 1)); }}
          disabled={idx >= steps.length - 1}
          className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] disabled:opacity-40"
        >
          Next Step
        </button>
        <button
          type="button"
          onClick={() => { setPlaying(false); setIdx(0); }}
          className="rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs text-zinc-400 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

// ── 2. DP MEMOIZATION TREE MAGIC (Naive Explosion vs Instant Cache!) ──────────
const FIB_NODES = [
  { id: 'f5', label: 'F(5)', x: 240, y: 26, dup: false },
  { id: 'f4', label: 'F(4)', x: 135, y: 82, dup: false },
  { id: 'f3r', label: 'F(3)', x: 345, y: 82, dup: true },
  { id: 'f3l', label: 'F(3)', x: 75, y: 138, dup: false },
  { id: 'f2m', label: 'F(2)', x: 195, y: 138, dup: true },
  { id: 'f2r', label: 'F(2)', x: 300, y: 138, dup: true },
  { id: 'f1r', label: 'F(1)', x: 390, y: 138, dup: false },
  { id: 'f2l', label: 'F(2)', x: 38, y: 194, dup: false },
  { id: 'f1l', label: 'F(1)', x: 112, y: 194, dup: false },
];

const FIB_EDGES = [
  ['f5', 'f4'], ['f5', 'f3r'],
  ['f4', 'f3l'], ['f4', 'f2m'],
  ['f3r', 'f2r'], ['f3r', 'f1r'],
  ['f3l', 'f2l'], ['f3l', 'f1l'],
];

export function DPMemoTreeLesson() {
  const [useMemoCache, setUseMemoCache] = useState(false);

  const nodeById = Object.fromEntries(FIB_NODES.map((n) => [n.id, n]));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[13px] text-zinc-300">
            See the exact moment <strong className="text-emerald-300">Dynamic Programming</strong> flips an impossible O(2ⁿ) tree into lightning-fast O(n)!
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUseMemoCache((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-extrabold transition-all ${
            useMemoCache
              ? 'bg-emerald-400 text-[#090b10] shadow-[0_0_24px_rgba(52,211,153,0.4)]'
              : 'bg-sky-400 text-[#090b10] shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:bg-sky-300'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {useMemoCache ? 'DP Cache ON ✓ (Click to Compare)' : 'Turn ON DP Cache (Memoize!)'}
        </button>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 grid-dots">
        <svg viewBox="0 0 460 230" className="w-full max-w-[520px] mx-auto block">
          {FIB_EDGES.map(([u, v]) => {
            const a = nodeById[u];
            const b = nodeById[v];
            const skipped = useMemoCache && (a.dup || b.dup);
            return (
              <line
                key={`${u}-${v}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={skipped ? '#10b981' : '#334155'}
                strokeDasharray={skipped ? '4 4' : undefined}
                strokeWidth={2}
                opacity={skipped ? 0.5 : 1}
              />
            );
          })}
          {FIB_NODES.map((n) => {
            const cached = useMemoCache && n.dup;
            const wasted = !useMemoCache && n.dup;
            return (
              <g key={n.id}>
                {(cached || wasted) && (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={25}
                    fill={cached ? '#10b981' : '#f43f5e'}
                    opacity={0.18}
                  />
                )}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={19}
                  fill={cached ? '#064e3b' : wasted ? '#4c0519' : '#111827'}
                  stroke={cached ? '#34d399' : wasted ? '#fb7185' : '#38bdf8'}
                  strokeWidth={2.2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold fill-white"
                >
                  {n.label}
                </text>
                {cached && (
                  <text x={n.x} y={n.y + 32} textAnchor="middle" className="font-mono text-[9px] font-bold fill-emerald-300">
                    O(1) HIT!
                  </text>
                )}
                {wasted && (
                  <text x={n.x} y={n.y + 32} textAnchor="middle" className="font-mono text-[9px] font-bold fill-rose-300">
                    RECOMPUTED!
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
          <div className={`rounded-xl border p-3 transition-colors ${!useMemoCache ? 'border-rose-400/40 bg-rose-500/10' : 'border-white/[0.06] bg-white/[0.02]'}`}>
            <div className="text-[10px] font-mono uppercase text-rose-300 font-bold">Without DP (For F(40))</div>
            <div className="font-mono text-lg font-extrabold text-white mt-0.5">331,160,281 calls</div>
            <div className="text-[11px] text-zinc-400">Freezes your laptop!</div>
          </div>
          <div className={`rounded-xl border p-3 transition-colors ${useMemoCache ? 'border-emerald-400/50 bg-emerald-500/15' : 'border-white/[0.06] bg-white/[0.02]'}`}>
            <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold">With DP Cache (For F(40))</div>
            <div className="font-mono text-lg font-extrabold text-emerald-200 mt-0.5">41 calls</div>
            <div className="text-[11px] text-zinc-300">8,000,000× faster — instant!</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 3. BIT MANIPULATION LIVE 8-BIT SWITCHBOARD ───────────────────────────────
export function BitManipulationLesson() {
  const [num, setNum] = useState(12);
  const [msg, setMsg] = useState('Click any bit switch to flip 0 ↔ 1, or run classic interview bit tricks!');

  const toggleBit = (pos) => {
    const next = num ^ (1 << pos);
    setNum(next);
    setMsg(`Toggled bit #${pos} using XOR (num ^ (1 << ${pos})) → new decimal value = ${next}!`);
  };

  const clearRightmost = () => {
    if (num === 0) return setMsg('Already 0 — no set bits left!');
    const next = num & (num - 1);
    setNum(next);
    setMsg(`Magic! ${num} & (${num} - 1) = ${next}. Vanished the rightmost 1-bit in ONE CPU cycle!`);
  };

  const isPow2 = num > 0 && (num & (num - 1)) === 0;
  const setBits = num.toString(2).split('').filter((c) => c === '1').length;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-4xl font-extrabold text-white">{num}</span>
            <span className="font-mono text-xs text-zinc-500">decimal</span>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <span className={`rounded-lg border px-2.5 py-1 font-bold ${isPow2 ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300' : 'border-white/[0.08] bg-white/[0.03] text-zinc-400'}`}>
              Power of 2? {isPow2 ? 'YES ✓' : 'NO'}
            </span>
            <span className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-1 font-bold text-sky-300">
              Set Bits: {setBits}
            </span>
            <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-zinc-300">
              {num % 2 === 0 ? 'EVEN (LSB=0)' : 'ODD (LSB=1)'}
            </span>
          </div>
        </div>

        {/* 8 Interactive Light Switches */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {[7, 6, 5, 4, 3, 2, 1, 0].map((pos) => {
            const on = Boolean((num >> pos) & 1);
            return (
              <motion.button
                key={pos}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => toggleBit(pos)}
                className={`rounded-xl border-2 py-3 flex flex-col items-center gap-1 transition-all ${
                  on
                    ? 'border-sky-400 bg-sky-500/20 text-white shadow-[0_0_18px_rgba(56,189,248,0.3)]'
                    : 'border-white/[0.08] bg-[#111621] text-zinc-500 hover:border-white/[0.2]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70">{1 << pos}</span>
                <span className="font-mono text-xl font-extrabold">{on ? '1' : '0'}</span>
                <span className="font-mono text-[9px] text-zinc-500">b{pos}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={clearRightmost} className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-sky-300">
            <Zap className="h-3.5 w-3.5 fill-current" /> Run `n & (n - 1)`
          </button>
          <button type="button" onClick={() => { const next = (num << 1) & 255; setNum(next); setMsg(`Left shift (n << 1) multiplied by 2 → ${next}!`); }} className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08]">
            Shift Left `×2`
          </button>
          <button type="button" onClick={() => { const next = num >> 1; setNum(next); setMsg(`Right shift (n >> 1) divided by 2 → ${next}!`); }} className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08]">
            Shift Right `÷2`
          </button>
          <button type="button" onClick={() => { setNum(16); setMsg('16 has only ONE glowing bit → Power of 2!'); }} className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            Try 16 (Pow2)
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] px-4 py-2.5 font-mono text-[12.5px] text-sky-200">
        {msg}
      </div>
    </div>
  );
}

// ── 4. TRIE (PREFIX TREE) LIVE AUTOCOMPLETE ──────────────────────────────────
export function TrieLesson() {
  const [words, setWords] = useState(['app', 'apple', 'apt', 'bat', 'ball']);
  const [newWord, setNewWord] = useState('');
  const [prefix, setPrefix] = useState('ap');

  const matches = words.filter((w) => w.startsWith(prefix.toLowerCase()));

  const addWord = (e) => {
    e.preventDefault();
    const cleaned = newWord.toLowerCase().replace(/[^a-z]/g, '').slice(0, 10);
    if (!cleaned || words.includes(cleaned)) return;
    setWords([...words, cleaned]);
    setNewWord('');
  };

  // Build simple layered tree structure for visualization
  const tree = useMemo(() => {
    const root = { id: 'root', ch: 'ROOT', depth: 0, isEnd: false, children: {} };
    for (const w of words) {
      let curr = root;
      for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        if (!curr.children[ch]) {
          curr.children[ch] = {
            id: `${curr.id}-${ch}`,
            ch,
            path: w.slice(0, i + 1),
            depth: i + 1,
            isEnd: false,
            children: {},
          };
        }
        curr = curr.children[ch];
      }
      curr.isEnd = true;
    }
    return root;
  }, [words]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Search className="h-4 w-4 text-sky-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={prefix}
            onChange={(e) => setPrefix(e.target.value.toLowerCase().replace(/[^a-z]/g, ''))}
            placeholder="Type prefix to autocomplete (e.g. ap)..."
            className="w-full rounded-xl border border-sky-400/40 bg-[#0b0e14] pl-9 pr-3 py-2 font-mono text-xs text-white focus:border-sky-300 focus:outline-none"
          />
        </div>
        <form onSubmit={addWord} className="flex gap-2">
          <input
            type="text"
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Add word (e.g. band)..."
            className="flex-1 rounded-xl border border-white/[0.1] bg-[#0b0e14] px-3 py-2 font-mono text-xs text-white focus:border-emerald-400 focus:outline-none"
          />
          <button type="submit" className="inline-flex items-center gap-1 rounded-xl bg-emerald-400 px-3 py-2 text-xs font-bold text-[#090b10] hover:bg-emerald-300">
            <Plus className="h-3.5 w-3.5" /> Insert
          </button>
        </form>
      </div>

      {/* Live Shared Prefix Branches */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 space-y-3 overflow-x-auto">
        <div className="text-[11px] font-mono uppercase text-zinc-500">
          Shared Branches (Notice how "app", "apple", and "apt" share "a → p" once!)
        </div>
        <div className="flex flex-wrap gap-3">
          {Object.values(tree.children).map((branch) => {
            const branchLit = prefix && branch.path.startsWith(prefix.slice(0, 1));
            return (
              <div
                key={branch.id}
                className={`rounded-xl border p-3 min-w-[180px] space-y-2 transition-colors ${
                  branchLit
                    ? 'border-sky-400/50 bg-sky-500/10'
                    : 'border-white/[0.07] bg-white/[0.02]'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                  <span className="h-6 w-6 rounded-md bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-200">
                    {branch.ch}
                  </span>
                  <span className="text-zinc-500">→</span>
                  <span className="text-[11px] text-zinc-400">prefix group</span>
                </div>
                <div className="flex flex-col gap-1 pl-2 border-l border-white/[0.12]">
                  {words
                    .filter((w) => w.startsWith(branch.ch))
                    .map((w) => {
                      const hit = prefix && w.startsWith(prefix);
                      return (
                        <div key={w} className="font-mono text-xs flex items-center gap-1">
                          <span className={hit ? 'text-emerald-300 font-bold' : 'text-zinc-400'}>
                            {prefix && hit ? (
                              <>
                                <span className="bg-sky-500/30 text-white px-0.5 rounded">{w.slice(0, prefix.length)}</span>
                                {w.slice(prefix.length)}
                              </>
                            ) : (
                              w
                            )}
                          </span>
                          {hit && <span className="text-[9px] text-emerald-400 ml-auto">✓</span>}
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
        <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-500 font-mono">Autocomplete matches ({matches.length}):</span>
          {matches.length === 0 ? (
            <span className="text-rose-300 font-mono">No words start with "{prefix}"</span>
          ) : (
            matches.map((m) => (
              <span key={m} className="rounded-md bg-emerald-500/15 border border-emerald-400/40 px-2 py-0.5 font-mono text-emerald-200 font-bold">
                {m}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
