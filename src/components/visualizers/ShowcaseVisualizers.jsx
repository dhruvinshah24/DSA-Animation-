import React from 'react';
import { motion } from 'framer-motion';

// ── TRAPPING RAINWATER (Animated water rising between slate pillars!) ────────
export function RainwaterVisualizer({ step }) {
  if (!step || !Array.isArray(step.heights)) return null;
  const { heights, water = [], left = 0, right = heights.length - 1, total = 0, active = -1 } = step;
  const maxH = Math.max(...heights, 1);

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots px-4 pt-10 pb-8">
        <div className="flex items-end justify-center gap-1.5 sm:gap-2.5 h-[220px]">
          {heights.map((h, i) => {
            const w = water[i] || 0;
            const pillarPct = (h / maxH) * 100;
            const waterPct = (w / maxH) * 100;
            const isL = i === left;
            const isR = i === right;
            const isAct = i === active;

            return (
              <div
                key={i}
                className="relative flex-1 max-w-[46px] h-full flex flex-col items-center justify-end"
              >
                {/* Floating pointers */}
                <div className="absolute -top-7 flex gap-0.5 whitespace-nowrap">
                  {isL && (
                    <span className="rounded bg-sky-500/25 border border-sky-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-sky-200">
                      L
                    </span>
                  )}
                  {isR && (
                    <span className="rounded bg-amber-500/25 border border-amber-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-200">
                      R
                    </span>
                  )}
                </div>

                {/* Water block sitting on top of stone pillar */}
                <motion.div
                  initial={false}
                  animate={{ height: `${waterPct}%`, opacity: w > 0 ? 1 : 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  className="w-full rounded-t-md bg-gradient-to-t from-sky-600/80 via-cyan-400/75 to-sky-300/70 border-x border-t border-cyan-300/60 flex items-center justify-center shadow-[0_0_18px_rgba(56,189,248,0.35)] overflow-hidden"
                >
                  {w > 0 && (
                    <span className="font-mono text-[10px] font-extrabold text-slate-950 drop-shadow">
                      +{w}
                    </span>
                  )}
                </motion.div>

                {/* Stone pillar */}
                <div
                  style={{ height: `${pillarPct}%` }}
                  className={`w-full rounded-t-sm border transition-colors ${
                    isAct
                      ? 'bg-gradient-to-t from-sky-500/50 to-slate-400 border-sky-300'
                      : isL || isR
                      ? 'bg-gradient-to-t from-zinc-700 to-zinc-500 border-white/40'
                      : 'bg-gradient-to-t from-zinc-800 to-zinc-600 border-white/15'
                  }`}
                />

                {/* Bottom height / index label */}
                <div className="absolute -bottom-6 font-mono text-[10px] text-zinc-400">
                  {h}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono px-1">
        <div className="flex items-center gap-4 text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-zinc-500" /> Pillar height
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" /> Trapped water
          </span>
        </div>
        <div className="rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 text-cyan-200 font-bold">
          Total Water = {total} units
        </div>
      </div>
    </div>
  );
}

// ── LCS 2D DP GRID (Animated emerald diagonal matches + string backtrack!) ───
export function LCSGridVisualizer({ step }) {
  if (!step || !Array.isArray(step.dp)) return null;
  const { s1 = '', s2 = '', dp = [], active = null, match = false, path = [], lcsStr = '' } = step;
  const onPath = (r, c) => path.some(([pr, pc]) => pr === r && pc === c);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 overflow-x-auto space-y-3">
      <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 text-center">
        Match → <span className="text-emerald-300">1 + diagonal</span> · Mismatch → <span className="text-sky-300">max(up, left)</span>
      </div>
      <table className="mx-auto border-collapse font-mono text-xs">
        <thead>
          <tr>
            <th className="h-9 w-9 text-zinc-600" />
            <th className="h-9 w-9 text-zinc-500">∅</th>
            {s2.split('').map((c, j) => (
              <th
                key={j}
                className={`h-9 w-9 font-bold ${
                  active && active[1] === j + 1 ? 'text-sky-300' : 'text-zinc-300'
                }`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dp.map((row, i) => (
            <tr key={i}>
              <th
                className={`h-9 w-9 font-bold ${
                  active && active[0] === i ? 'text-sky-300' : 'text-zinc-400'
                }`}
              >
                {i === 0 ? '∅' : s1[i - 1]}
              </th>
              {row.map((val, j) => {
                const isAct = active && active[0] === i && active[1] === j;
                const isBack = onPath(i, j);
                const isDiag = active && match && i === active[0] - 1 && j === active[1] - 1;
                const isRef =
                  active &&
                  !match &&
                  ((i === active[0] - 1 && j === active[1]) ||
                    (i === active[0] && j === active[1] - 1));
                return (
                  <td
                    key={j}
                    className={`h-10 w-10 text-center border border-white/[0.08] font-bold transition-all ${
                      isBack
                        ? 'bg-emerald-500/35 border-emerald-400 text-white shadow-[0_0_12px_rgba(52,211,153,0.3)]'
                        : isAct
                        ? match
                          ? 'bg-emerald-500/35 border-emerald-400 text-white scale-105'
                          : 'bg-sky-500/30 border-sky-400 text-white scale-105'
                        : isDiag
                        ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                        : isRef
                        ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                        : val > 0
                        ? 'bg-white/[0.04] text-zinc-200'
                        : 'bg-[#0b0e14] text-zinc-600'
                    }`}
                  >
                    {val}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {lcsStr && (
        <div className="text-center font-mono text-xs">
          <span className="inline-block rounded-lg border border-emerald-400/45 bg-emerald-500/15 px-3 py-1 font-bold text-emerald-200">
            Reconstructed LCS: "{lcsStr}" (length {lcsStr.length})
          </span>
        </div>
      )}
    </div>
  );
}
