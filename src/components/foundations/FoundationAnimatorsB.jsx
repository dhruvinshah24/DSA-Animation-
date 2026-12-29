import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight, RotateCcw, Play } from 'lucide-react';

// ── 7. Greedy Activity Selection (Sort by End Time!) ─────────────────────────
const MEETINGS = [
  { id: 'M1', start: 1, end: 3, pick: true },
  { id: 'M2', start: 2, end: 5, pick: false },
  { id: 'M3', start: 4, end: 6, pick: true },
  { id: 'M4', start: 5, end: 9, pick: false },
  { id: 'M5', start: 7, end: 8, pick: true },
  { id: 'M6', start: 8, end: 10, pick: true },
];

export function GreedyLesson() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    if (!auto) return;
    if (step >= MEETINGS.length) { setAuto(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), 850);
    return () => clearTimeout(t);
  }, [auto, step]);

  const maxTime = 10;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] p-5 space-y-3">
        <div className="flex justify-between text-[11px] font-mono text-zinc-500">
          <span>Sorted by END time (earliest finish first!)</span>
          <span>Hours 0 → 10</span>
        </div>

        <div className="space-y-2">
          {MEETINGS.map((m, idx) => {
            const evaluated = idx < step;
            const current = idx === step;
            const leftPct = (m.start / maxTime) * 100;
            const widthPct = ((m.end - m.start) / maxTime) * 100;

            return (
              <div key={m.id} className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-zinc-400 w-7">{m.id}</span>
                <div className="relative h-8 flex-1 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <motion.div
                    initial={false}
                    animate={{ scaleY: current ? 1.12 : 1 }}
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    className={`absolute top-1 bottom-1 rounded-md border flex items-center justify-center font-mono text-[10px] font-bold transition-colors ${
                      evaluated
                        ? m.pick
                          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                          : 'bg-rose-500/15 border-rose-500/40 text-rose-300 line-through opacity-75'
                        : current
                        ? 'bg-sky-500/30 border-sky-400 text-white'
                        : 'bg-zinc-800/80 border-zinc-700 text-zinc-300'
                    }`}
                  >
                    {m.start}–{m.end}
                  </motion.div>
                </div>
                <span className="w-16 text-right font-mono text-[10px] font-bold">
                  {evaluated ? (
                    m.pick ? <span className="text-emerald-400">BOOK ✓</span> : <span className="text-rose-400">SKIP ✕</span>
                  ) : ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] px-4 py-2.5 text-[13px] text-zinc-200">
        {step === 0
          ? 'Rule: Always book the meeting that FINISHES earliest — freeing the room maximizes future meetings!'
          : step === MEETINGS.length
          ? 'Done! Booked 4 non-overlapping meetings (M1, M3, M5, M6) — mathematically optimal!'
          : MEETINGS[step - 1].pick
          ? `${MEETINGS[step - 1].id} (${MEETINGS[step - 1].start}–${MEETINGS[step - 1].end}) doesn't overlap last booked meeting → BOOK IT!`
          : `${MEETINGS[step - 1].id} (${MEETINGS[step - 1].start}–${MEETINGS[step - 1].end}) overlaps the room → SKIP!`}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { if (step >= MEETINGS.length) setStep(0); setAuto((a) => !a); }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-sky-300"
        >
          <Play className="h-3.5 w-3.5 fill-current" /> {auto ? 'Pause' : 'Run Greedy'}
        </button>
        <button
          type="button"
          onClick={() => { setAuto(false); setStep((s) => Math.min(MEETINGS.length, s + 1)); }}
          className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08]"
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => { setAuto(false); setStep(0); }}
          className="rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs text-zinc-400 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

// ── 8. Interactive Linked List Basics ────────────────────────────────────────
export function LinkedListLesson() {
  const [nodes, setNodes] = useState([12, 24, 36, 48]);
  const [curr, setCurr] = useState(-1);
  const [msg, setMsg] = useState('Click "Walk Pointer" to hop node-by-node via `curr = curr.next`!');

  const walk = () => {
    const next = curr + 1 >= nodes.length ? 0 : curr + 1;
    setCurr(next);
    setMsg(`Pointer hopped to node ${nodes[next]}. Reaching index ${next} took ${next + 1} hop(s) — O(n)!`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { if (nodes.length < 6) { const v = Math.floor(Math.random() * 80) + 10; setNodes([v, ...nodes]); setCurr(0); setMsg(`Prepended ${v} at HEAD in O(1)! Just rewired one arrow!`); } }} className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
          + Insert Head O(1)
        </button>
        <button type="button" onClick={walk} className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-200">
          Walk `curr = curr.next`
        </button>
        <button type="button" onClick={() => { setNodes([...nodes].reverse()); setCurr(-1); setMsg('Reversed every arrow in the chain!'); }} className="rounded-lg border border-violet-400/35 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-200">
          Flip All Arrows
        </button>
        <button type="button" onClick={() => { if (nodes.length > 1) { setNodes(nodes.slice(1)); setCurr(-1); setMsg('Deleted head in O(1) by moving HEAD = HEAD.next!'); } }} className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200">
          Delete Head
        </button>
      </div>

      <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] grid-dots px-4 py-8 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
          {nodes.map((val, i) => (
            <React.Fragment key={`${i}-${val}`}>
              <motion.div layout className="flex flex-col items-center">
                <div className="h-5 mb-1 font-mono text-[10px] font-bold text-sky-400">
                  {i === curr ? 'curr' : i === 0 ? 'HEAD' : ''}
                </div>
                <div className={`flex h-12 w-16 rounded-lg border-2 overflow-hidden font-mono text-xs font-bold ${i === curr ? 'border-sky-400 bg-sky-500/20 text-white' : 'border-white/[0.14] bg-[#141923] text-zinc-200'}`}>
                  <span className="flex-1 flex items-center justify-center">{val}</span>
                  <span className="w-4 border-l border-white/[0.1] flex items-center justify-center text-zinc-500">•</span>
                </div>
              </motion.div>
              <ArrowRight className="h-4 w-4 text-zinc-500 mt-4" />
            </React.Fragment>
          ))}
          <div className="mt-4 rounded-md border border-dashed border-white/[0.15] px-2 py-1.5 font-mono text-[11px] text-zinc-500">
            null
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] px-4 py-2.5 text-[13px] text-zinc-300 font-mono">
        {msg}
      </div>
    </div>
  );
}

// ── 9. Stack (LIFO) Interactive Lesson ───────────────────────────────────────
export function StackLesson() {
  const [stack, setStack] = useState(['Edit 1', 'Edit 2', 'Edit 3']);
  const [n, setN] = useState(4);
  const [msg, setMsg] = useState('Last-In, First-Out! Ctrl+Z Undo pops the most recent edit first.');

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-5 items-center rounded-xl border border-white/[0.07] bg-[#0b0e14] p-6">
      <div className="space-y-3">
        <div className="flex gap-2">
          <button type="button" onClick={() => { if (stack.length >= 5) return; setStack([...stack, `Edit ${n}`]); setMsg(`PUSH "Edit ${n}" onto top → O(1)!`); setN((x) => x + 1); }} className="inline-flex items-center gap-1 rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-bold text-[#090b10]">
            <Plus className="h-3.5 w-3.5" /> Push
          </button>
          <button type="button" onClick={() => { if (!stack.length) return; const popped = stack.at(-1); setStack(stack.slice(0, -1)); setMsg(`POP "${popped}" from top → O(1)!`); }} className="inline-flex items-center gap-1 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3.5 py-2 text-xs font-bold text-rose-200">
            <Minus className="h-3.5 w-3.5" /> Pop (Undo)
          </button>
        </div>
        <p className="text-[13px] text-zinc-300 leading-relaxed">{msg}</p>
        <div className="font-mono text-xs text-zinc-500">
          top index = <strong className="text-sky-400">{stack.length - 1}</strong> · size = {stack.length}
        </div>
      </div>

      <div className="mx-auto w-44 min-h-[175px] rounded-b-xl border-x-2 border-b-2 border-white/[0.15] bg-[#10131a] p-2 flex flex-col-reverse gap-1.5">
        <AnimatePresence>
          {stack.map((item, i) => (
            <motion.div
              key={item}
              initial={{ y: -22, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -22, opacity: 0 }}
              className={`rounded-lg border px-3 py-2 font-mono text-xs font-bold text-center ${
                i === stack.length - 1 ? 'border-sky-400 bg-sky-500/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-zinc-400'
              }`}
            >
              {item} {i === stack.length - 1 && <span className="text-[9px] text-sky-300 ml-1">← TOP</span>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── 10. Queue (FIFO) Interactive Lesson ──────────────────────────────────────
export function QueueLesson() {
  const [q, setQ] = useState(['Job 1', 'Job 2', 'Job 3']);
  const [n, setN] = useState(4);
  const [msg, setMsg] = useState('First-In, First-Out! First request in line gets served first (BFS & printers!).');

  return (
    <div className="space-y-4 rounded-xl border border-white/[0.07] bg-[#0b0e14] p-6">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { if (q.length >= 6) return; setQ([...q, `Job ${n}`]); setMsg(`ENQUEUE "Job ${n}" at REAR → O(1)!`); setN((x) => x + 1); }} className="inline-flex items-center gap-1 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-bold text-[#090b10]">
          <Plus className="h-3.5 w-3.5" /> Enqueue (Rear)
        </button>
        <button type="button" onClick={() => { if (!q.length) return; const served = q[0]; setQ(q.slice(1)); setMsg(`DEQUEUE "${served}" from FRONT → O(1)!`); }} className="inline-flex items-center gap-1 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3.5 py-2 text-xs font-bold text-rose-200">
          <Minus className="h-3.5 w-3.5" /> Dequeue (Front)
        </button>
      </div>
      <div className="flex items-center gap-2 rounded-lg border-y-2 border-white/[0.12] bg-[#10131a] px-4 py-4 min-h-[72px] overflow-x-auto">
        <AnimatePresence>
          {q.map((item, i) => (
            <motion.div
              layout
              key={item}
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -24, opacity: 0 }}
              className={`shrink-0 rounded-lg border px-4 py-2 font-mono text-xs font-bold ${
                i === 0 ? 'border-emerald-400 bg-emerald-500/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-zinc-300'
              }`}
            >
              {item}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="flex justify-between font-mono text-[10px] text-zinc-500">
        <span>← FRONT (served next)</span>
        <span>REAR (joins here) →</span>
      </div>
      <p className="text-[13px] text-zinc-300">{msg}</p>
    </div>
  );
}
