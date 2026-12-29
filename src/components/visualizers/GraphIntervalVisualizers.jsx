import React from 'react';
import { motion } from 'framer-motion';

// ── ROTTEN ORANGES (Multi-Source BFS spreading wave across a grid!) ─────────
export function RottenOrangesVisualizer({ step }) {
  if (!step || !Array.isArray(step.grid)) return null;
  const { grid, minute = 0, newlyRotted = [], freshLeft = 0, queueLen = 0 } = step;

  const isFreshRotted = (r, c) => newlyRotted.some(([nr, nc]) => nr === r && nc === c);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-5 flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
          <span className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1 font-bold text-sky-200">
            Minute: {minute}
          </span>
          <span className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-bold text-emerald-200">
            Fresh Left: {freshLeft}
          </span>
          <span className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-bold text-amber-200">
            BFS Queue: {queueLen}
          </span>
        </div>

        <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))` }}>
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const justInfected = isFreshRotted(r, c);
              return (
                <motion.div
                  key={`${r}-${c}`}
                  animate={{
                    scale: justInfected ? [1, 1.18, 1] : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className={`flex h-14 w-14 sm:h-16 sm:w-16 flex-col items-center justify-center rounded-xl border-2 text-2xl transition-colors ${
                    cell === 0
                      ? 'border-white/[0.05] bg-white/[0.02]'
                      : cell === 1
                      ? 'border-emerald-400/50 bg-emerald-500/15 shadow-[0_0_16px_rgba(52,211,153,0.2)]'
                      : justInfected
                      ? 'border-rose-400 bg-rose-500/30 shadow-[0_0_24px_rgba(244,63,94,0.5)]'
                      : 'border-amber-500/50 bg-amber-500/15'
                  }`}
                >
                  {cell === 0 ? (
                    <span className="font-mono text-[10px] text-zinc-700">·</span>
                  ) : cell === 1 ? (
                    <span>🍊</span>
                  ) : (
                    <span className="grayscale opacity-75">🤢</span>
                  )}
                  <span className="font-mono text-[9px] text-zinc-500 mt-0.5">
                    ({r},{c})
                  </span>
                </motion.div>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-[11px] text-zinc-400">
          <span>🍊 Fresh (1)</span>
          <span>🤢 Rotten (2)</span>
          <span className="text-rose-300 font-semibold">Glow = Infected this minute</span>
        </div>
      </div>
    </div>
  );
}

// ── MERGE INTERVALS (Animated timeline bars fusing together!) ────────────────
export function MergeIntervalsVisualizer({ step }) {
  if (!step || !Array.isArray(step.input)) return null;
  const { input = [], merged = [], cursor = -1, action = 'start', maxEnd = 18 } = step;
  const safeMax = Math.max(maxEnd, 1);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 space-y-5">
        {/* Input Sorted Intervals */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
            <span>Sorted Input Intervals</span>
            <span>0 → {safeMax}</span>
          </div>
          <div className="space-y-1.5">
            {input.map(([s, e], i) => {
              const isCur = i === cursor;
              const isPast = i < cursor;
              const leftPct = (s / safeMax) * 100;
              const widthPct = Math.max(6, ((e - s) / safeMax) * 100);
              return (
                <div key={i} className="relative h-7 rounded-md bg-white/[0.03] border border-white/[0.05]">
                  <motion.div
                    animate={{ scaleY: isCur ? 1.15 : 1, opacity: isPast ? 0.35 : 1 }}
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    className={`absolute top-0.5 bottom-0.5 rounded-md border flex items-center justify-center font-mono text-[10px] font-bold transition-colors ${
                      isCur
                        ? action === 'merge'
                          ? 'bg-amber-400/35 border-amber-300 text-white shadow-[0_0_16px_rgba(251,191,36,0.4)]'
                          : 'bg-sky-400/35 border-sky-300 text-white shadow-[0_0_16px_rgba(56,189,248,0.4)]'
                        : 'bg-white/[0.12] border-white/[0.18] text-zinc-200'
                    }`}
                  >
                    [{s},{e}]
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Merged Result Timeline */}
        <div className="space-y-2 pt-3 border-t border-white/[0.07]">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-400">
            Merged Result ({merged.length} interval{merged.length === 1 ? '' : 's'})
          </div>
          <div className="relative h-10 rounded-lg bg-[#0c111a] border border-emerald-500/25">
            {merged.map(([s, e], idx) => {
              const leftPct = (s / safeMax) * 100;
              const widthPct = Math.max(7, ((e - s) / safeMax) * 100);
              return (
                <motion.div
                  layout
                  key={`${idx}-${s}`}
                  initial={{ opacity: 0, scaleX: 0.6 }}
                  animate={{ opacity: 1, scaleX: 1, left: `${leftPct}%`, width: `${widthPct}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="absolute top-1.5 bottom-1.5 rounded-md border border-emerald-300 bg-emerald-500/30 flex items-center justify-center font-mono text-[10px] font-extrabold text-emerald-50 shadow-[0_0_16px_rgba(52,211,153,0.3)]"
                >
                  [{s},{e}]
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
