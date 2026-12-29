import React from 'react';
import { motion } from 'framer-motion';

export function ArrayCellsVisualizer({ step }) {
  if (!step || !Array.isArray(step.arr)) return null;
  const {
    arr,
    pointers = {},
    active = [],
    found = [],
    swapping = [],
    discarded = [],
    map = null,
  } = step;

  return (
    <div className="w-full space-y-4">
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots px-3 py-8 sm:px-5 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
          {arr.map((val, idx) => {
            const isFound = found.includes(idx);
            const isSwap = swapping.includes(idx);
            const isActive = active.includes(idx);
            const isDiscarded = discarded.includes(idx);
            const ptrLabels = pointers[idx] || [];

            let boxClass = 'bg-slate-900/90 border-slate-700/80 text-slate-100';
            if (isFound) {
              boxClass = 'bg-emerald-500/20 border-emerald-400/80 text-emerald-100 shadow-lg shadow-emerald-500/25';
            } else if (isSwap) {
              boxClass = 'bg-rose-500/20 border-rose-400/80 text-rose-100 shadow-lg shadow-rose-500/25';
            } else if (isActive) {
              boxClass = 'bg-cyan-500/20 border-cyan-400/80 text-cyan-100 shadow-lg shadow-cyan-500/25';
            } else if (isDiscarded) {
              boxClass = 'bg-slate-900/35 border-slate-800/50 text-slate-600 opacity-45';
            }

            return (
              <div key={idx} className="relative flex flex-col items-center">
                {/* Floating pointers */}
                <div className="h-6 mb-1 flex items-end gap-0.5">
                  {ptrLabels.map((lbl) => (
                    <motion.span
                      key={lbl}
                      initial={{ y: -5, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold border ${
                        lbl === 'FOUND' || lbl === 'MAX' || lbl === 'ANS'
                          ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                          : lbl === 'mid'
                          ? 'bg-amber-500/25 text-amber-200 border-amber-400/60'
                          : 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                      }`}
                    >
                      {lbl}
                    </motion.span>
                  ))}
                </div>

                {/* Cell */}
                <motion.div
                  layout
                  animate={{
                    scale: isFound || isSwap || isActive ? 1.08 : isDiscarded ? 0.94 : 1,
                    y: isSwap ? -6 : isFound ? -3 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                  className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl border-2 font-mono text-base sm:text-lg font-bold transition-colors ${boxClass}`}
                >
                  {val}
                </motion.div>

                {/* Index */}
                <span className="mt-1.5 font-mono text-[10px] text-slate-500">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Hash Map visualizer (Two Sum / Frequency Hashing) */}
      {map !== null && (
        <div className="rounded-xl border border-violet-500/25 bg-violet-950/20 p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
              Live Hash Map (O(1) Lookup)
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {Object.keys(map).length} entries
            </span>
          </div>
          {Object.keys(map).length === 0 ? (
            <p className="font-mono text-xs text-slate-500">Empty {`{ }`}</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(map).map(([k, v]) => (
                <motion.div
                  key={k}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-1 rounded-lg border border-violet-400/35 bg-violet-500/15 px-2.5 py-1 font-mono text-xs"
                >
                  <span className="text-violet-200 font-bold">{k}</span>
                  <span className="text-slate-400">→</span>
                  <span className="text-cyan-300 font-bold">{v}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function KokoVisualizer({ step }) {
  if (!step || !Array.isArray(step.piles)) return null;
  const { piles, h, lo, hi, mid, hrs, feasible, maxSpeed } = step;
  const speeds = Array.from({ length: maxSpeed }, (_, i) => i + 1);

  return (
    <div className="w-full space-y-4">
      {/* Banana piles */}
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
          <span>Banana Piles (target ≤ {h} hrs)</span>
          {mid !== null && (
            <span className={`font-mono font-bold ${feasible ? 'text-emerald-300' : 'text-rose-300'}`}>
              Speed {mid}/hr → {hrs} hrs {feasible ? '✓' : '✗'}
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {piles.map((p, idx) => {
            const hrsThis = mid ? Math.ceil(p / mid) : '—';
            return (
              <div
                key={idx}
                className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-center"
              >
                <div className="text-xl mb-0.5">🍌</div>
                <div className="font-mono text-lg font-bold text-amber-200">{p}</div>
                <div className="text-[11px] font-mono text-slate-400 mt-1">
                  {mid ? `${hrsThis} hr${hrsThis === 1 ? '' : 's'}` : 'Pile ' + (idx + 1)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monotonic answer search space */}
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Binary Search on Speed Range [1..{maxSpeed}]
        </div>
        <div className="flex flex-wrap gap-1.5">
          {speeds.map((s) => {
            const isMid = s === mid;
            const inRange = s >= lo && s <= hi;
            const cls = isMid
              ? feasible
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100 scale-110'
                : 'bg-rose-500/25 border-rose-400 text-rose-100 scale-110'
              : inRange
              ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200'
              : 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-45';
            return (
              <motion.div
                key={s}
                layout
                className={`flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-all ${cls}`}
              >
                {s}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
