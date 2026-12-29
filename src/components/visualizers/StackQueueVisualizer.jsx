import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function StackBracketsVisualizer({ step }) {
  if (!step) return null;
  const { str = '', cursor = -1, stack = [], status = 'scanning' } = step;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-4">
      {/* String scanner */}
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-5 flex flex-col justify-center">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3 text-center">
          Input Expression
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {str.split('').map((ch, idx) => {
            const isCur = idx === cursor;
            const isPast = idx < cursor;
            const cls = isCur
              ? status === 'fail'
                ? 'bg-rose-500/30 border-rose-400 text-rose-100 scale-110 shadow-lg shadow-rose-500/30'
                : status === 'match'
                ? 'bg-emerald-500/30 border-emerald-400 text-emerald-100 scale-110 shadow-lg shadow-emerald-500/30'
                : 'bg-cyan-500/30 border-cyan-400 text-cyan-100 scale-110 shadow-lg shadow-cyan-500/30'
              : isPast
              ? 'bg-slate-800/50 border-slate-700/60 text-slate-500'
              : 'bg-slate-900 border-slate-700 text-slate-200';
            return (
              <motion.div
                key={idx}
                layout
                className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 font-mono text-lg font-bold transition-all ${cls}`}
              >
                {ch}
              </motion.div>
            );
          })}
        </div>
        {status === 'valid' && (
          <p className="mt-4 text-center text-sm font-bold text-emerald-300">
            ✓ Balanced & Valid!
          </p>
        )}
        {status === 'fail' && (
          <p className="mt-4 text-center text-sm font-bold text-rose-300">
            ✗ Unbalanced!
          </p>
        )}
      </div>

      {/* Pancake Stack */}
      <div className="rounded-2xl border border-cyan-500/25 bg-slate-950/70 p-4 flex flex-col items-center">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300 mb-3">
          Stack (LIFO — Top ↑)
        </span>
        <div className="w-full max-w-[160px] min-h-[170px] rounded-b-2xl border-x-2 border-b-2 border-slate-700 bg-slate-900/50 p-2 flex flex-col-reverse gap-1.5">
          <AnimatePresence>
            {stack.map((item, idx) => (
              <motion.div
                key={`${idx}-${item}`}
                initial={{ y: -28, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -28, opacity: 0, scale: 0.85 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`flex h-10 items-center justify-center rounded-lg border font-mono text-base font-bold ${
                  idx === stack.length - 1
                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100 shadow-md shadow-cyan-500/20'
                    : 'bg-slate-800 border-slate-600 text-slate-300'
                }`}
              >
                {item}
                {idx === stack.length - 1 && (
                  <span className="ml-2 text-[9px] uppercase text-cyan-300">TOP</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && (
            <div className="m-auto text-xs font-mono text-slate-600">empty</div>
          )}
        </div>
      </div>
    </div>
  );
}

export function MonotonicNGEVisualizer({ step }) {
  if (!step || !Array.isArray(step.arr)) return null;
  const { arr, ans = [], stack = [], cursor = -1 } = step;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-4">
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-4 overflow-x-auto">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Array & Next Greater Result (Scanning Right → Left)
        </div>
        <div className="flex gap-2 min-w-max">
          {arr.map((val, idx) => {
            const isCur = idx === cursor;
            const res = ans[idx];
            return (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[10px] text-slate-500">[{idx}]</span>
                <motion.div
                  animate={{ scale: isCur ? 1.12 : 1, y: isCur ? -4 : 0 }}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 font-mono text-sm font-bold ${
                    isCur
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100 shadow-lg shadow-cyan-500/25'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  {val}
                </motion.div>
                <span className="text-[10px] text-slate-500">↓</span>
                <div
                  className={`flex h-9 w-11 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                    res === null
                      ? 'bg-slate-900/40 border-slate-800 text-slate-600'
                      : res === -1
                      ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                      : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  }`}
                >
                  {res === null ? '?' : res}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-amber-500/25 bg-slate-950/70 p-4 flex flex-col items-center">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-3">
          Monotonic Stack
        </span>
        <div className="w-full max-w-[140px] min-h-[150px] rounded-b-2xl border-x-2 border-b-2 border-slate-700 bg-slate-900/50 p-2 flex flex-col-reverse gap-1.5">
          <AnimatePresence>
            {stack.map((v, idx) => (
              <motion.div
                key={`${idx}-${v}`}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className={`flex h-9 items-center justify-center rounded-lg border font-mono text-sm font-bold ${
                  idx === stack.length - 1
                    ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                    : 'bg-slate-800 border-slate-600 text-slate-300'
                }`}
              >
                {v}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && (
            <div className="m-auto text-xs font-mono text-slate-600">empty</div>
          )}
        </div>
      </div>
    </div>
  );
}

export function LRUVisualizer({ step }) {
  if (!step) return null;
  const { seq = [], cursor = -1, cache = [], capacity = 3, event, evicted } = step;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Incoming Access Sequence
        </div>
        <div className="flex flex-wrap gap-2">
          {seq.map((k, idx) => (
            <div
              key={idx}
              className={`h-9 w-9 rounded-lg border flex items-center justify-center font-mono text-sm font-bold transition-all ${
                idx === cursor
                  ? event === 'hit'
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100 scale-110'
                    : 'bg-cyan-500/25 border-cyan-400 text-cyan-100 scale-110'
                  : idx < cursor
                  ? 'bg-slate-900/40 border-slate-800 text-slate-600'
                  : 'bg-slate-900 border-slate-700 text-slate-300'
              }`}
            >
              {k}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-5">
        <div className="flex items-center justify-between text-[11px] font-semibold mb-3">
          <span className="text-emerald-300">← HEAD (Most Recently Used)</span>
          <span className="text-rose-300">TAIL (Evict Next) →</span>
        </div>
        <div className="flex items-center justify-center gap-3 min-h-[76px]">
          <AnimatePresence>
            {cache.map((item, idx) => (
              <motion.div
                layout
                key={item}
                initial={{ scale: 0.7, opacity: 0, x: -20 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.7, opacity: 0, x: 20 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className={`relative flex h-14 w-16 items-center justify-center rounded-xl border-2 font-mono text-lg font-bold ${
                  idx === 0
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-500/20'
                    : idx === cache.length - 1 && cache.length === capacity
                    ? 'bg-rose-500/15 border-rose-400/60 text-rose-200'
                    : 'bg-slate-900 border-slate-700 text-slate-200'
                }`}
              >
                {item}
                {idx < cache.length - 1 && (
                  <span className="absolute -right-3 text-slate-500 text-xs">⇄</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {cache.length === 0 && (
            <span className="font-mono text-xs text-slate-500">Cache empty (capacity {capacity})</span>
          )}
        </div>
        {evicted !== null && evicted !== undefined && (
          <div className="mt-3 text-center text-xs font-mono text-rose-300">
            Evicted least-recently-used key: {evicted}
          </div>
        )}
      </div>
    </div>
  );
}
