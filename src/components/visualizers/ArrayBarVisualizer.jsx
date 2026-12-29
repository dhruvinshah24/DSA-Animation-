import React from 'react';
import { motion } from 'framer-motion';

export function ArrayBarVisualizer({ step, compact = false }) {
  if (!step || !Array.isArray(step.arr)) return null;
  const { arr, pointers = {}, comparing = [], swapping = [], sorted = [], pivot = -1 } = step;
  const maxVal = Math.max(...arr, 1);

  return (
    <div className="w-full">
      <div
        className={`relative flex items-end justify-center gap-1.5 sm:gap-2.5 rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots px-3 sm:px-5 ${
          compact ? 'h-[135px] pt-6 pb-7' : 'h-[250px] pt-10 pb-10'
        }`}
      >
        {arr.map((val, idx) => {
          const isSwap = swapping.includes(idx);
          const isComp = comparing.includes(idx);
          const isSorted = sorted.includes(idx);
          const isPivot = pivot === idx;
          const pct = Math.max(14, Math.round((val / maxVal) * 100));
          const ptrLabels = pointers[idx] || [];

          let barClass = 'from-slate-600/90 to-slate-700/80 border-slate-500/40';
          let shadow = '';
          if (isSwap) {
            barClass = 'from-rose-400 to-rose-600 border-rose-300/70';
            shadow = 'shadow-lg shadow-rose-500/35';
          } else if (isPivot) {
            barClass = 'from-violet-400 to-violet-600 border-violet-300/70';
            shadow = 'shadow-lg shadow-violet-500/35';
          } else if (isComp) {
            barClass = 'from-amber-300 to-amber-500 border-amber-200/70';
            shadow = 'shadow-lg shadow-amber-500/30';
          } else if (isSorted) {
            barClass = 'from-emerald-400 to-emerald-600 border-emerald-300/70';
            shadow = 'shadow-md shadow-emerald-500/25';
          }

          return (
            <div
              key={idx}
              className="relative flex h-full flex-1 max-w-[54px] flex-col items-center justify-end"
            >
              {/* Value label above bar */}
              <motion.span
                layout
                className={`mb-1 font-mono font-bold transition-colors ${
                  compact ? 'text-[10px]' : 'text-xs'
                } ${
                  isSwap
                    ? 'text-rose-300'
                    : isComp
                    ? 'text-amber-300'
                    : isSorted
                    ? 'text-emerald-300'
                    : isPivot
                    ? 'text-violet-300'
                    : 'text-slate-300'
                }`}
              >
                {val}
              </motion.span>

              {/* Bar */}
              <motion.div
                animate={{
                  height: `${pct}%`,
                  scaleX: isSwap ? 1.08 : 1,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className={`w-full rounded-t-lg border bg-gradient-to-t transition-colors duration-200 ${barClass} ${shadow}`}
              />

              {/* Index + pointer pills */}
              <div className="absolute -bottom-6 flex flex-col items-center">
                <span className="font-mono text-[10px] text-slate-500">{idx}</span>
              </div>

              {!compact && ptrLabels.length > 0 && (
                <div className="absolute -top-7 flex gap-0.5 whitespace-nowrap">
                  {ptrLabels.map((lbl) => (
                    <motion.span
                      key={lbl}
                      initial={{ y: -4, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="rounded-md bg-cyan-500/20 border border-cyan-400/50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-cyan-200"
                    >
                      {lbl}
                    </motion.span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!compact && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" /> Pointer
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" /> Comparing
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> Swapping / Shifting
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-violet-400" /> Pivot
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" /> Sorted
          </span>
        </div>
      )}
    </div>
  );
}
