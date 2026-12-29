import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, EyeOff, Zap } from 'lucide-react';
import { AHA_LADDERS } from '../data/ahaLadders';

export function AhaSliderPanel({ problemId }) {
  const ladder = AHA_LADDERS[problemId];
  const [tierIdx, setTierIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setTierIdx(0);
    setRevealed(false);
  }, [problemId]);

  if (!ladder) return null;
  const tiers = ladder.tiers;
  const active = tiers[tierIdx] || tiers[0];
  const bruteOps = tiers[0].ops;
  const bestOps = tiers[tiers.length - 1].ops;
  const speedup = bestOps > 0 ? Math.max(1, Math.round(bruteOps / bestOps)) : 1;

  return (
    <div className="rounded-2xl border border-amber-400/25 bg-[#0b0e14]/90 p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-amber-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
            Brute → Optimal “Aha!” Slider
          </span>
        </div>

        <span className="font-mono text-[11px] font-bold text-emerald-300">
          {bruteOps} ops → {bestOps} ops ({speedup}× leaner at n={ladder.sampleN})
        </span>
      </div>

      {/* Animated Segmented Slider */}
      <div className="grid gap-1 rounded-xl border border-white/[0.08] bg-[#06070b] p-1" style={{ gridTemplateColumns: `repeat(${tiers.length}, minmax(0, 1fr))` }}>
        {tiers.map((t, idx) => {
          const isAct = idx === tierIdx;
          const accent =
            t.id === 'brute'
              ? 'bg-rose-500/25 border-rose-400/50 text-rose-200'
              : t.id === 'better'
              ? 'bg-amber-500/25 border-amber-400/50 text-amber-200'
              : 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200';
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTierIdx(idx);
                setRevealed(false);
              }}
              className={`relative rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
                isAct ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isAct && (
                <motion.span
                  layoutId={`aha-pill-${problemId}`}
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className={`absolute inset-0 rounded-lg border ${accent}`}
                />
              )}
              <span className="relative z-10 flex flex-col items-center leading-tight">
                <span>{t.label}</span>
                <span className="font-mono text-[10px] opacity-80">{t.ops} ops</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Wasted Work / Re-scan Visualization */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${problemId}-${active.id}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="space-y-3"
        >
          <div className="rounded-xl border border-white/[0.08] bg-[#06070b] p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="text-zinc-300 font-medium">{active.scanDemo.label}</span>
              <span className="font-mono text-zinc-400">
                {active.bigO} · <strong className={active.id === 'brute' ? 'text-rose-300' : active.id === 'better' ? 'text-amber-300' : 'text-emerald-300'}>{ladder.scaleNote}: {active.scaleOps}</strong>
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 py-1">
              {active.scanDemo.cells.map((ch, idx) => {
                const hot = active.scanDemo.hot.includes(idx);
                let cellCls = 'border-white/[0.08] bg-white/[0.03] text-zinc-500';
                if (hot && active.scanDemo.mode === 'rescan') {
                  cellCls = 'border-rose-400/70 bg-rose-500/20 text-rose-200 animate-pulse';
                } else if (hot && active.scanDemo.mode === 'squeeze') {
                  cellCls = 'border-amber-400/60 bg-amber-500/20 text-amber-200';
                } else if (hot && active.scanDemo.mode === 'optimal') {
                  cellCls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100 shadow-[0_0_12px_rgba(52,211,153,0.3)]';
                }
                return (
                  <div
                    key={idx}
                    className={`h-8 min-w-[34px] px-2 flex items-center justify-center rounded-lg border font-mono text-[11px] font-bold ${cellCls}`}
                  >
                    {ch}
                  </div>
                );
              })}
            </div>

            {/* Op Comparison Bar */}
            <div className="space-y-1">
              <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${active.barPct}%` }}
                  transition={{ duration: 0.4 }}
                  className={`h-full rounded-full ${
                    active.id === 'brute'
                      ? 'bg-rose-500'
                      : active.id === 'better'
                      ? 'bg-amber-400'
                      : 'bg-emerald-400'
                  }`}
                />
              </div>
              <p className="text-xs text-zinc-300">{active.idea}</p>
            </div>
          </div>

          {/* Aha! Reveal Card */}
          <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                {active.id === 'optimal' ? 'Why Optimal Wins' : 'Aha! Bottleneck Unlock'}
              </span>
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className="inline-flex items-center gap-1 rounded-md border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-200 hover:bg-amber-500/25"
              >
                {revealed ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                {revealed ? 'Hide' : 'Reveal Aha!'}
              </button>
            </div>
            {revealed && (
              <p className="mt-2 text-xs text-zinc-100 leading-relaxed">{active.aha}</p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
