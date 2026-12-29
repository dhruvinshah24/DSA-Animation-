import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, RotateCcw, Plus, ArrowRight, Crosshair } from 'lucide-react';

// Shared sleek playback bar for step-driven lessons
function StepControls({ playing, onPlayToggle, onStep, onReset, stepIdx, total, msg, done }) {
  return (
    <div className="space-y-3 mt-4">
      <div
        className={`rounded-xl border px-4 py-2.5 text-[13px] font-medium flex items-center justify-between gap-3 ${
          done
            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
            : 'border-white/[0.08] bg-[#0b0e14] text-zinc-200'
        }`}
      >
        <span>{msg}</span>
        <span className="font-mono text-[11px] text-zinc-500 shrink-0">
          {stepIdx + 1}/{total}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPlayToggle}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-sky-300 transition-colors"
        >
          {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          {playing ? 'Pause' : stepIdx >= total - 1 ? 'Replay' : 'Auto Play'}
        </button>
        <button
          type="button"
          onClick={onStep}
          disabled={stepIdx >= total - 1}
          className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] disabled:opacity-40"
        >
          <SkipForward className="h-3.5 w-3.5" /> Next Step
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-zinc-400 hover:bg-white/[0.06] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}

// ── 1. 1D Array: Memory Address Math, O(1) Access & Shift Insert ─────────────
export function Array1DLesson() {
  const [arr, setArr] = useState([14, 29, 7, 42, 18, 35]);
  const [selected, setSelected] = useState(2);
  const [shiftFrom, setShiftFrom] = useState(-1);
  const [msg, setMsg] = useState('Click any box to see why arr[i] jumps directly to memory in O(1)!');
  const baseAddr = 1000;

  const access = (idx) => {
    setSelected(idx);
    setShiftFrom(-1);
    setMsg(`Address = 1000 + (${idx} × 4 bytes) = ${baseAddr + idx * 4}. Zero looping needed — pure O(1)!`);
  };

  const insertAtStart = () => {
    if (arr.length >= 8) return setMsg('Playground full (max 8 slots) — click Reset!');
    setShiftFrom(0);
    const val = Math.floor(Math.random() * 89) + 10;
    const next = [val, ...arr];
    setArr(next);
    setSelected(0);
    setMsg(`Inserted ${val} at index 0 → every other element shifted RIGHT (+1 slot) = O(n) work!`);
  };

  const appendEnd = () => {
    if (arr.length >= 8) return setMsg('Playground full (max 8 slots) — click Reset!');
    const val = Math.floor(Math.random() * 89) + 10;
    const next = [...arr, val];
    setArr(next);
    setSelected(next.length - 1);
    setShiftFrom(-1);
    setMsg(`Appended ${val} at the end [${next.length - 1}] → nobody shifted! O(1) amortized!`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={insertAtStart} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20">
          <Plus className="h-3.5 w-3.5" /> Insert at Front · O(n)
        </button>
        <button type="button" onClick={appendEnd} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20">
          <Plus className="h-3.5 w-3.5" /> Append at End · O(1)
        </button>
        <button type="button" onClick={() => { setArr([14, 29, 7, 42, 18, 35]); setSelected(2); setShiftFrom(-1); setMsg('Reset! Click any memory slot to inspect its exact byte address.'); }} className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs text-zinc-400 hover:text-white">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] grid-dots px-4 py-7 overflow-x-auto">
        <div className="flex items-end justify-center gap-2 min-w-max mx-auto">
          <AnimatePresence>
            {arr.map((val, idx) => {
              const isSel = idx === selected;
              const shifted = shiftFrom >= 0 && idx > shiftFrom;
              return (
                <motion.button
                  layout
                  type="button"
                  key={`${idx}-${val}`}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: isSel ? 1.08 : 1, opacity: 1, y: isSel ? -4 : 0 }}
                  onClick={() => access(idx)}
                  className="flex flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span className="font-mono text-[10px] text-zinc-500">[{idx}]</span>
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-mono text-base font-bold transition-colors ${
                      isSel
                        ? 'border-sky-400 bg-sky-500/20 text-white shadow-lg shadow-sky-500/20'
                        : shifted
                        ? 'border-rose-400/50 bg-rose-500/10 text-rose-100'
                        : 'border-white/[0.12] bg-[#141923] text-zinc-200 hover:border-white/[0.3]'
                    }`}
                  >
                    {val}
                  </div>
                  <span className={`font-mono text-[10px] ${isSel ? 'text-sky-400 font-bold' : 'text-zinc-600'}`}>
                    @{baseAddr + idx * 4}
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="rounded-xl border border-sky-400/20 bg-sky-500/[0.06] px-4 py-2.5 text-[13px] font-mono text-sky-200 flex items-center gap-2">
        <Crosshair className="h-4 w-4 shrink-0 text-sky-400" />
        <span>{msg}</span>
      </div>
    </div>
  );
}

// ── 2. 2D Array & Spiral Matrix (4-Wall Animated Walker!) ────────────────────
const SPIRAL_GRID = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

function buildSpiralSteps() {
  const m = SPIRAL_GRID.length;
  const n = SPIRAL_GRID[0].length;
  let top = 0, bottom = m - 1, left = 0, right = n - 1;
  const visited = [];
  const steps = [{
    top, bottom, left, right,
    curr: null,
    dir: '→',
    visited: [],
    msg: 'Set 4 shrinking walls: top=0, right=3, bottom=3, left=0. Walk clockwise peeling each border!',
  }];

  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) {
      visited.push([top, c]);
      steps.push({ top, bottom, left, right, curr: [top, c], dir: '→ RIGHT', visited: [...visited], msg: `Walk RIGHT along TOP wall (row ${top}, col ${c}) → collect ${SPIRAL_GRID[top][c]}.` });
    }
    top++;
    for (let r = top; r <= bottom; r++) {
      visited.push([r, right]);
      steps.push({ top, bottom, left, right, curr: [r, right], dir: '↓ DOWN', visited: [...visited], msg: `Top wall done! Walk DOWN along RIGHT wall (row ${r}, col ${right}) → collect ${SPIRAL_GRID[r][right]}.` });
    }
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) {
        visited.push([bottom, c]);
        steps.push({ top, bottom, left, right, curr: [bottom, c], dir: '← LEFT', visited: [...visited], msg: `Walk LEFT along BOTTOM wall (row ${bottom}, col ${c}) → collect ${SPIRAL_GRID[bottom][c]}.` });
      }
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) {
        visited.push([r, left]);
        steps.push({ top, bottom, left, right, curr: [r, left], dir: '↑ UP', visited: [...visited], msg: `Walk UP along LEFT wall (row ${r}, col ${left}) → collect ${SPIRAL_GRID[r][left]}.` });
      }
      left++;
    }
  }
  steps.push({ top, bottom, left, right, curr: null, dir: 'DONE', visited: [...visited], done: true, msg: 'All 4 walls crossed! Every single cell visited exactly once in O(m × n)!' });
  return steps;
}

export function SpiralMatrixLesson() {
  const steps = useMemo(() => buildSpiralSteps(), []);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (idx >= steps.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setIdx((i) => i + 1), 480);
    return () => clearTimeout(t);
  }, [playing, idx, steps.length]);

  const st = steps[idx];
  const isVisited = (r, c) => st.visited.some(([vr, vc]) => vr === r && vc === c);
  const isCurr = (r, c) => st.curr && st.curr[0] === r && st.curr[1] === c;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 items-center rounded-xl border border-white/[0.07] bg-[#0b0e14] p-5">
        {/* Matrix */}
        <div className="mx-auto grid grid-cols-4 gap-2">
          {SPIRAL_GRID.map((row, r) =>
            row.map((val, c) => {
              const cur = isCurr(r, c);
              const vis = isVisited(r, c);
              const inWalls = r >= st.top && r <= st.bottom && c >= st.left && c <= st.right;
              return (
                <motion.div
                  key={`${r}-${c}`}
                  animate={{ scale: cur ? 1.12 : 1 }}
                  className={`relative flex h-13 w-13 sm:h-14 sm:w-14 flex-col items-center justify-center rounded-lg border-2 font-mono font-bold transition-colors ${
                    cur
                      ? 'border-sky-400 bg-sky-500/30 text-white shadow-lg shadow-sky-500/30'
                      : vis
                      ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-200'
                      : inWalls
                      ? 'border-white/[0.12] bg-[#141923] text-zinc-200'
                      : 'border-white/[0.05] bg-white/[0.02] text-zinc-600'
                  }`}
                >
                  <span className="text-sm">{val}</span>
                  <span className="text-[9px] text-zinc-500 font-normal">({r},{c})</span>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Live Walls & Output */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
            {[
              { k: 'top', v: st.top, cls: 'text-sky-300' },
              { k: 'right', v: st.right, cls: 'text-amber-300' },
              { k: 'bottom', v: st.bottom, cls: 'text-rose-300' },
              { k: 'left', v: st.left, cls: 'text-emerald-300' },
            ].map((w) => (
              <div key={w.k} className="rounded-lg border border-white/[0.07] bg-[#10131a] p-2.5 text-center">
                <div className="text-[10px] text-zinc-500 uppercase">{w.k}</div>
                <div className={`text-base font-bold ${w.cls}`}>{w.v}</div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-[#10131a] p-3">
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 mb-2">
              <span>SPIRAL OUTPUT</span>
              <span className="text-sky-400 font-bold">{st.dir}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 min-h-[28px]">
              {st.visited.map(([r, c], k) => (
                <span key={k} className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono text-xs font-bold text-emerald-200">
                  {SPIRAL_GRID[r][c]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <StepControls
        playing={playing}
        onPlayToggle={() => { if (idx >= steps.length - 1) setIdx(0); setPlaying((p) => !p); }}
        onStep={() => { setPlaying(false); setIdx((i) => Math.min(steps.length - 1, i + 1)); }}
        onReset={() => { setPlaying(false); setIdx(0); }}
        stepIdx={idx}
        total={steps.length}
        msg={st.msg}
        done={st.done}
      />
    </div>
  );
}

// ── 3. Two Pointers (Sorted Pair Sum) ────────────────────────────────────────
const TP_ARR = [1, 3, 4, 6, 8, 11, 15];
const TP_TARGET = 14;

function buildTwoPointerSteps() {
  let l = 0, r = TP_ARR.length - 1;
  const steps = [{ l, r, sum: TP_ARR[l] + TP_ARR[r], msg: `Sorted array, target = ${TP_TARGET}. Start L at smallest (${TP_ARR[l]}) and R at largest (${TP_ARR[r]}).` }];
  while (l < r) {
    const sum = TP_ARR[l] + TP_ARR[r];
    if (sum === TP_TARGET) {
      steps.push({ l, r, sum, done: true, msg: `MATCH! ${TP_ARR[l]} + ${TP_ARR[r]} = ${TP_TARGET}. Found in O(n) instead of checking all pairs!` });
      return steps;
    }
    if (sum < TP_TARGET) {
      steps.push({ l, r, sum, msg: `${TP_ARR[l]} + ${TP_ARR[r]} = ${sum} < ${TP_TARGET} → too small! Move L RIGHT for a bigger sum.` });
      l++;
    } else {
      steps.push({ l, r, sum, msg: `${TP_ARR[l]} + ${TP_ARR[r]} = ${sum} > ${TP_TARGET} → too big! Move R LEFT for a smaller sum.` });
      r--;
    }
  }
  return steps;
}

export function TwoPointersLesson() {
  const steps = useMemo(() => buildTwoPointerSteps(), []);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (idx >= steps.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setIdx((i) => i + 1), 1100);
    return () => clearTimeout(t);
  }, [playing, idx, steps.length]);

  const st = steps[idx];

  return (
    <div>
      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] grid-dots px-4 py-9 overflow-x-auto">
        <div className="flex items-center justify-center gap-2.5 min-w-max mx-auto">
          {TP_ARR.map((val, i) => {
            const isL = i === st.l;
            const isR = i === st.r;
            const out = i < st.l || i > st.r;
            return (
              <div key={i} className="flex flex-col items-center">
                <div className="h-6 mb-1">
                  {isL && <span className="rounded bg-sky-500/25 border border-sky-400/60 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-200">L</span>}
                  {isR && <span className="rounded bg-amber-500/25 border border-amber-400/60 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">R</span>}
                </div>
                <motion.div
                  animate={{ scale: isL || isR ? 1.1 : 1 }}
                  className={`flex h-13 w-13 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                    st.done && (isL || isR)
                      ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-lg shadow-emerald-500/30'
                      : isL
                      ? 'border-sky-400 bg-sky-500/20 text-white'
                      : isR
                      ? 'border-amber-400 bg-amber-500/20 text-white'
                      : out
                      ? 'border-white/[0.05] bg-white/[0.02] text-zinc-600'
                      : 'border-white/[0.12] bg-[#141923] text-zinc-200'
                  }`}
                >
                  {val}
                </motion.div>
              </div>
            );
          })}
        </div>
        <div className="mt-5 text-center font-mono text-xs text-zinc-400">
          {TP_ARR[st.l]} + {TP_ARR[st.r]} = <strong className={st.done ? 'text-emerald-300' : 'text-white'}>{st.sum}</strong> (target {TP_TARGET})
        </div>
      </div>

      <StepControls
        playing={playing}
        onPlayToggle={() => { if (idx >= steps.length - 1) setIdx(0); setPlaying((p) => !p); }}
        onStep={() => { setPlaying(false); setIdx((i) => Math.min(steps.length - 1, i + 1)); }}
        onReset={() => { setPlaying(false); setIdx(0); }}
        stepIdx={idx}
        total={steps.length}
        msg={st.msg}
        done={st.done}
      />
    </div>
  );
}

// ── 4. Sliding Window (Fixed K = 3 Max Sum Camera Frame) ─────────────────────
const SW_ARR = [2, 1, 5, 1, 3, 2, 4];
const SW_K = 3;

function buildSWSteps() {
  let sum = SW_ARR[0] + SW_ARR[1] + SW_ARR[2];
  let best = sum;
  const steps = [{ l: 0, r: 2, sum, best, outIdx: -1, inIdx: -1, msg: `Build first window [0..2]: 2+1+5 = ${sum}. Best = ${best}.` }];
  for (let r = SW_K; r < SW_ARR.length; r++) {
    const outIdx = r - SW_K;
    sum = sum - SW_ARR[outIdx] + SW_ARR[r];
    best = Math.max(best, sum);
    steps.push({
      l: outIdx + 1,
      r,
      sum,
      best,
      outIdx,
      inIdx: r,
      done: r === SW_ARR.length - 1,
      msg: `Slide right! Subtract outgoing ${SW_ARR[outIdx]} + add incoming ${SW_ARR[r]} → sum = ${sum} (best = ${best}). O(1) update!`,
    });
  }
  return steps;
}

export function SlidingWindowLesson() {
  const steps = useMemo(() => buildSWSteps(), []);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (idx >= steps.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setIdx((i) => i + 1), 1100);
    return () => clearTimeout(t);
  }, [playing, idx, steps.length]);

  const st = steps[idx];

  return (
    <div>
      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] grid-dots px-4 py-8 overflow-x-auto">
        <div className="flex items-center justify-center gap-2.5 min-w-max mx-auto">
          {SW_ARR.map((val, i) => {
            const inWin = i >= st.l && i <= st.r;
            const isOut = i === st.outIdx;
            const isIn = i === st.inIdx;
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="h-5 font-mono text-[10px] font-bold">
                  {isOut && <span className="text-rose-400">−{val}</span>}
                  {isIn && <span className="text-emerald-400">+{val}</span>}
                </div>
                <motion.div
                  animate={{ scale: inWin ? 1.08 : 0.94 }}
                  className={`flex h-13 w-13 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                    inWin
                      ? 'border-sky-400 bg-sky-500/20 text-white shadow-lg shadow-sky-500/20'
                      : isOut
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                      : 'border-white/[0.08] bg-[#141923] text-zinc-500'
                  }`}
                >
                  {val}
                </motion.div>
                <span className="font-mono text-[10px] text-zinc-600">[{i}]</span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex justify-center gap-6 font-mono text-xs">
          <span className="text-sky-300">Window sum = <strong>{st.sum}</strong></span>
          <span className="text-emerald-300">Max sum = <strong>{st.best}</strong></span>
        </div>
      </div>

      <StepControls
        playing={playing}
        onPlayToggle={() => { if (idx >= steps.length - 1) setIdx(0); setPlaying((p) => !p); }}
        onStep={() => { setPlaying(false); setIdx((i) => Math.min(steps.length - 1, i + 1)); }}
        onReset={() => { setPlaying(false); setIdx(0); }}
        stepIdx={idx}
        total={steps.length}
        msg={st.msg}
        done={st.done}
      />
    </div>
  );
}

// ── 5. Recursion & Call Stack (factorial(4)) ─────────────────────────────────
const REC_STEPS = [
  { stack: ['fact(4)'], ret: null, msg: 'Call fact(4): needs 4 × fact(3). Paused & pushed onto the Call Stack!' },
  { stack: ['fact(4)', 'fact(3)'], ret: null, msg: 'Call fact(3): needs 3 × fact(2). Pushed on top!' },
  { stack: ['fact(4)', 'fact(3)', 'fact(2)'], ret: null, msg: 'Call fact(2): needs 2 × fact(1). Stack grows downward!' },
  { stack: ['fact(4)', 'fact(3)', 'fact(2)', 'fact(1)'], ret: '1', msg: 'BASE CASE HIT! fact(1) returns 1 immediately — stops infinite recursion!' },
  { stack: ['fact(4)', 'fact(3)', 'fact(2)'], ret: '2 × 1 = 2', msg: 'Pop fact(1)! fact(2) wakes up, computes 2 × 1 = 2, returns 2.' },
  { stack: ['fact(4)', 'fact(3)'], ret: '3 × 2 = 6', msg: 'Pop fact(2)! fact(3) wakes up, computes 3 × 2 = 6, returns 6.' },
  { stack: ['fact(4)'], ret: '4 × 6 = 24', done: true, msg: 'Pop fact(3)! fact(4) returns final answer 24! Call Stack unwinds cleanly.' },
];

export function RecursionLesson() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (idx >= REC_STEPS.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setIdx((i) => i + 1), 1150);
    return () => clearTimeout(t);
  }, [playing, idx]);

  const st = REC_STEPS[idx];

  return (
    <div>
      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] p-6 grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-5 items-center">
        <div>
          <div className="text-[11px] font-mono uppercase text-zinc-500 mb-2 text-center">Call Stack Memory (LIFO)</div>
          <div className="mx-auto max-w-[240px] min-h-[190px] rounded-b-xl border-x-2 border-b-2 border-white/[0.15] bg-[#10131a] p-2.5 flex flex-col-reverse gap-2">
            <AnimatePresence>
              {st.stack.map((frame, i) => (
                <motion.div
                  key={frame}
                  initial={{ y: -24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className={`rounded-lg border px-4 py-2.5 font-mono text-sm font-bold text-center ${
                    i === st.stack.length - 1
                      ? st.ret
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-sky-400 bg-sky-500/20 text-white'
                      : 'border-white/[0.08] bg-white/[0.03] text-zinc-400'
                  }`}
                >
                  {frame}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-3 text-center">
          <div className="text-[11px] font-mono uppercase text-zinc-500">Current Phase</div>
          <div className={`text-lg font-extrabold ${st.ret ? 'text-emerald-300' : 'text-sky-300'}`}>
            {st.ret ? '↑ Unwinding (Returning)' : '↓ Winding Down (Calling)'}
          </div>
          {st.ret && (
            <div className="inline-block rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 font-mono text-sm font-bold text-emerald-200">
              Return: {st.ret}
            </div>
          )}
        </div>
      </div>

      <StepControls
        playing={playing}
        onPlayToggle={() => { if (idx >= REC_STEPS.length - 1) setIdx(0); setPlaying((p) => !p); }}
        onStep={() => { setPlaying(false); setIdx((i) => Math.min(REC_STEPS.length - 1, i + 1)); }}
        onReset={() => { setPlaying(false); setIdx(0); }}
        stepIdx={idx}
        total={REC_STEPS.length}
        msg={st.msg}
        done={st.done}
      />
    </div>
  );
}

// ── 6. Backtracking (Choose → Explore → Dead End → Undo!) ────────────────────
// 0 = open, 1 = wall
const MAZE = [
  [0, 0, 1, 0],
  [1, 0, 0, 1],
  [0, 0, 1, 0],
  [0, 0, 0, 0],
];

const BT_STEPS = [
  { path: [[0, 0]], dead: [], msg: 'Start at (0,0). Goal is bottom-right (3,3). Try moving RIGHT first!' },
  { path: [[0, 0], [0, 1]], dead: [], msg: 'CHOOSE (0,1) → open! Right is blocked by a wall, so go DOWN to (1,1).' },
  { path: [[0, 0], [0, 1], [1, 1]], dead: [], msg: 'CHOOSE (1,1) → test RIGHT branch (1,2) first.' },
  { path: [[0, 0], [0, 1], [1, 1], [1, 2]], dead: [], msg: 'CHOOSE (1,2) → OH NO! Surrounded by walls on all sides!' },
  { path: [[0, 0], [0, 1], [1, 1]], dead: [[1, 2]], msg: 'BACKTRACK! Mark (1,2) dead (rose) & UNDO step back to (1,1)!' },
  { path: [[0, 0], [0, 1], [1, 1], [2, 1]], dead: [[1, 2]], msg: 'Try next doorway DOWN → (2,1) is open!' },
  { path: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1]], dead: [[1, 2]], msg: 'Continue DOWN → (3,1) is open! Almost there!' },
  { path: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], dead: [[1, 2]], msg: 'Move RIGHT → (3,2)!' },
  { path: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3]], dead: [[1, 2]], done: true, msg: 'EXIT FOUND at (3,3)! Choose → Explore → Undo solved the maze!' },
];

export function BacktrackingLesson() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (idx >= BT_STEPS.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setIdx((i) => i + 1), 950);
    return () => clearTimeout(t);
  }, [playing, idx]);

  const st = BT_STEPS[idx];
  const has = (list, r, c) => list.some(([lr, lc]) => lr === r && lc === c);

  return (
    <div>
      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] p-6 flex flex-col items-center">
        <div className="grid grid-cols-4 gap-2">
          {MAZE.map((row, r) =>
            row.map((cell, c) => {
              const onPath = has(st.path, r, c);
              const isHead = st.path.at(-1)[0] === r && st.path.at(-1)[1] === c;
              const isDead = has(st.dead, r, c);
              const isGoal = r === 3 && c === 3;
              return (
                <motion.div
                  key={`${r}-${c}`}
                  animate={{ scale: isHead ? 1.09 : 1 }}
                  className={`flex h-14 w-14 items-center justify-center rounded-lg border-2 font-mono text-xs font-bold ${
                    cell === 1
                      ? 'border-white/[0.05] bg-zinc-900 text-zinc-700'
                      : isDead
                      ? 'border-rose-500/50 bg-rose-500/20 text-rose-200'
                      : onPath
                      ? isHead
                        ? 'border-sky-400 bg-sky-500/30 text-white shadow-lg shadow-sky-500/25'
                        : 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                      : isGoal
                      ? 'border-emerald-400/50 border-dashed bg-emerald-500/5 text-emerald-300'
                      : 'border-white/[0.1] bg-[#141923] text-zinc-500'
                  }`}
                >
                  {cell === 1 ? '█' : isGoal ? 'END' : isDead ? '✕' : onPath ? '●' : `${r},${c}`}
                </motion.div>
              );
            })
          )}
        </div>
        <div className="mt-4 flex gap-4 text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/60" /> Active Path</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-rose-500/60" /> Dead End (Undone!)</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-zinc-800" /> Wall</span>
        </div>
      </div>

      <StepControls
        playing={playing}
        onPlayToggle={() => { if (idx >= BT_STEPS.length - 1) setIdx(0); setPlaying((p) => !p); }}
        onStep={() => { setPlaying(false); setIdx((i) => Math.min(BT_STEPS.length - 1, i + 1)); }}
        onReset={() => { setPlaying(false); setIdx(0); }}
        stepIdx={idx}
        total={BT_STEPS.length}
        msg={st.msg}
        done={st.done}
      />
    </div>
  );
}

export { ArrowRight };
