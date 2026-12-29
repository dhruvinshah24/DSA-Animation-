import React, { useState } from 'react';
import { motion } from 'framer-motion';

// ── CONTAINER WITH MOST WATER (Glowing water box between L & R walls!) ───────
export function ContainerWaterVisualizer({ step }) {
  if (!step || !Array.isArray(step.heights)) return null;
  const { heights, left = 0, right = heights.length - 1, currArea = 0, bestArea = 0, bestPair = [0, 0] } = step;
  const maxH = Math.max(...heights, 1);
  const waterLevel = Math.min(heights[left], heights[right]);

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots px-4 pt-10 pb-8">
        <div className="flex items-end justify-center gap-1.5 sm:gap-2.5 h-[220px]">
          {heights.map((h, i) => {
            const isL = i === left;
            const isR = i === right;
            const inside = i > left && i < right;
            const isBestWall = i === bestPair[0] || i === bestPair[1];
            const barPct = (h / maxH) * 100;
            const waterPct = (waterLevel / maxH) * 100;

            return (
              <div key={i} className="relative flex-1 max-w-[46px] h-full flex flex-col items-center justify-end">
                <div className="absolute -top-7 flex gap-0.5">
                  {isL && <span className="rounded bg-sky-500/25 border border-sky-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-sky-200">L</span>}
                  {isR && <span className="rounded bg-amber-500/25 border border-amber-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-200">R</span>}
                </div>

                {/* Translucent water curtain inside [L..R] */}
                {(inside || isL || isR) && (
                  <motion.div
                    initial={false}
                    animate={{ height: `${waterPct}%`, opacity: 0.38 }}
                    className="absolute bottom-0 w-full bg-gradient-to-t from-sky-600 via-cyan-400 to-sky-300 pointer-events-none"
                  />
                )}

                {/* Vertical wall */}
                <motion.div
                  layout
                  style={{ height: `${Math.max(6, barPct)}%` }}
                  className={`relative z-10 w-3 sm:w-3.5 rounded-t-sm border transition-colors ${
                    isL || isR
                      ? 'bg-sky-300 border-white shadow-[0_0_16px_rgba(56,189,248,0.55)]'
                      : isBestWall
                      ? 'bg-emerald-400/80 border-emerald-200'
                      : 'bg-zinc-600 border-white/15'
                  }`}
                />
                <div className="absolute -bottom-6 font-mono text-[10px] text-zinc-400">{h}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs px-1">
        <span className="text-zinc-400">
          Current: <strong className="text-sky-300">{currArea}</strong> = ({right}−{left}) × min({heights[left]}, {heights[right]})
        </span>
        <span className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-bold text-emerald-200">
          Best Area = {bestArea}
        </span>
      </div>
    </div>
  );
}

// ── PICK / SKIP SUBSETS RECURSION TREE (Visualizes all 8 subsets of [1,2,3]!) ─
export function SubsetTreePlayground() {
  const [step, setStep] = useState(0);
  const leaves = [
    { path: '[1,2,3]', bits: '111' },
    { path: '[1,2]', bits: '110' },
    { path: '[1,3]', bits: '101' },
    { path: '[1]', bits: '100' },
    { path: '[2,3]', bits: '011' },
    { path: '[2]', bits: '010' },
    { path: '[3]', bits: '001' },
    { path: '[]', bits: '000' },
  ];

  const revealed = leaves.slice(0, step);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#070a11] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white">Power Set Tree for [1, 2, 3] → 2³ = 8 Subsets</h4>
          <p className="text-[11px] text-zinc-400">Every item gets 2 branches: <span className="text-emerald-300 font-bold">PICK (1)</span> or <span className="text-amber-300 font-bold">SKIP (0)</span>!</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => (s >= leaves.length ? 0 : s + 1))}
            className="rounded-lg bg-sky-400 px-3 py-1.5 text-xs font-bold text-[#090b10] hover:bg-sky-300"
          >
            {step >= leaves.length ? 'Restart Tree' : `Reveal Next (${step}/${leaves.length})`}
          </button>
          <button
            type="button"
            onClick={() => setStep(leaves.length)}
            className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08]"
          >
            Reveal All 8
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {leaves.map((lf, i) => {
          const shown = i < step;
          return (
            <motion.div
              key={lf.bits}
              initial={false}
              animate={{ opacity: shown ? 1 : 0.28, scale: i === step - 1 ? 1.05 : 1 }}
              className={`rounded-xl border p-3 text-center font-mono transition-colors ${
                shown
                  ? 'border-emerald-400/45 bg-emerald-500/12 text-white'
                  : 'border-white/[0.07] bg-white/[0.02] text-zinc-600'
              }`}
            >
              <div className="flex justify-center gap-1 mb-1.5">
                {lf.bits.split('').map((b, k) => (
                  <span
                    key={k}
                    className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                      !shown
                        ? 'bg-zinc-800 text-zinc-600'
                        : b === '1'
                        ? 'bg-emerald-500/25 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {b === '1' ? `+${k + 1}` : `−${k + 1}`}
                  </span>
                ))}
              </div>
              <div className="text-sm font-bold">{shown ? lf.path : '???'}</div>
            </motion.div>
          );
        })}
      </div>

      {revealed.length === leaves.length && (
        <div className="text-center font-mono text-xs text-emerald-300 font-bold">
          Notice the secret pattern: every subset is just a 3-bit binary number from 000 to 111!
        </div>
      )}
    </div>
  );
}
