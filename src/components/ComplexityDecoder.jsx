import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Gauge, Timer, Play, RotateCcw, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import {
  COMPLEXITY_DRILLS,
  TC_OPTIONS,
  OPS_BUDGET,
  estimateOps,
  isSafeUnderBudget,
  formatOpsCompact,
} from '../data/complexityData';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

export function ComplexityDecoder({ progress, onRecordComplexity }) {
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [drillIdx, setDrillIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);

  const drill = COMPLEXITY_DRILLS[drillIdx % COMPLEXITY_DRILLS.length];
  const bestScore = progress?.complexityStats?.bestScore || 0;

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setFinished(true);
      if (score >= 5) fireCelebration(false);
      onRecordComplexity?.({ score, total });
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [running, timeLeft, score, total, onRecordComplexity]);

  const start = () => {
    setScore(0);
    setTotal(0);
    setTimeLeft(60);
    setDrillIdx(Math.floor(Math.random() * COMPLEXITY_DRILLS.length));
    setPicked(null);
    setFinished(false);
    setRunning(true);
    sfx.click();
  };

  const nextDrill = useCallback(() => {
    setPicked(null);
    setDrillIdx((i) => (i + 3) % COMPLEXITY_DRILLS.length);
  }, []);

  const answer = useCallback(
    (tc) => {
      if (picked !== null || finished) return;
      setPicked(tc);
      const ok = tc === drill.maxSafe;
      setTotal((t) => t + 1);
      if (ok) {
        setScore((s) => s + 1);
        sfx.success();
      } else {
        sfx.error();
      }
    },
    [picked, finished, drill.maxSafe]
  );

  // Keyboard shortcuts 1-6 and Enter
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (['1', '2', '3', '4', '5', '6'].includes(e.key) && picked === null && !finished) {
        answer(TC_OPTIONS[Number(e.key) - 1]);
      } else if (e.key === 'Enter' && picked !== null && !finished) {
        e.preventDefault();
        nextDrill();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked, finished, answer, nextDrill]);

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
            <Gauge className="h-4 w-4 text-emerald-400" /> Constraint-to-Complexity “Speed Decoder”
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            60-second drill against the <strong className="text-zinc-200">10⁸ ops/sec judge limit</strong>. Pick the <strong className="text-zinc-200">maximum safe</strong> Big-O! Keys: <kbd className="rounded bg-white/[0.07] px-1 font-mono text-[10px]">1–6</kbd> · <kbd className="rounded bg-white/[0.07] px-1 font-mono text-[10px]">Enter</kbd>
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="rounded-lg border border-white/[0.08] bg-[#0b0e14] px-2.5 py-1 text-emerald-300 font-bold">
            <Trophy className="inline h-3.5 w-3.5 mr-1" />Best {Math.max(bestScore, score)}
          </span>
          <span className="rounded-lg border border-white/[0.08] bg-[#0b0e14] px-2.5 py-1 text-zinc-200">
            {score}/{total}
          </span>
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1 font-bold text-[#090b10] hover:bg-zinc-200"
          >
            {running ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {running ? `${timeLeft}s` : 'Start 60s'}
          </button>
        </div>
      </div>

      {/* Drill Card */}
      <div className="rounded-2xl border border-white/[0.09] bg-[#070a11] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 font-mono text-lg sm:text-xl font-extrabold text-cyan-200">
            {drill.label}
          </span>
          {running && (
            <span className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold ${timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-amber-300'}`}>
              <Timer className="h-4 w-4" /> {timeLeft}s left
            </span>
          )}
        </div>

        {/* 6 Complexity Choices */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {TC_OPTIONS.map((tc, i) => {
            const isSel = picked === tc;
            const isAns = tc === drill.maxSafe;
            let cls = 'border-white/[0.1] bg-[#10131a] text-zinc-200 hover:border-emerald-400/50 hover:bg-emerald-500/10';
            if (picked !== null) {
              if (isAns) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
              else if (isSel) cls = 'border-rose-400 bg-rose-500/20 text-rose-100';
              else cls = 'border-white/[0.06] bg-[#0b0e14] text-zinc-500 opacity-75';
            }
            return (
              <button
                key={tc}
                type="button"
                disabled={picked !== null || finished}
                onClick={() => answer(tc)}
                className={`rounded-xl border px-2 py-3 font-mono text-xs font-bold transition-all ${cls}`}
              >
                <div className="text-[9px] text-zinc-500 mb-0.5">[{i + 1}]</div>
                <div>{tc}</div>
                {picked !== null && isAns && <CheckCircle2 className="h-3.5 w-3.5 mx-auto mt-1 text-emerald-400" />}
                {picked !== null && isSel && !isAns && <XCircle className="h-3.5 w-3.5 mx-auto mt-1 text-rose-400" />}
              </button>
            );
          })}
        </div>

        {/* 10^8 Ops/sec TLE Bar Chart */}
        {picked !== null && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2.5 rounded-xl border border-white/[0.08] bg-[#0b0e14] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <strong className={picked === drill.maxSafe ? 'text-emerald-300' : 'text-amber-300'}>
                {picked === drill.maxSafe ? 'Exact match!' : `Max safe is ${drill.maxSafe}.`} {drill.clue}
              </strong>
              <button
                type="button"
                onClick={nextDrill}
                className="rounded-lg bg-white px-3 py-1 font-bold text-[#090b10] hover:bg-zinc-200"
              >
                Next →
              </button>
            </div>

            <div className="space-y-1.5 pt-1">
              {TC_OPTIONS.map((tc) => {
                const ops = estimateOps(tc, drill.n);
                const safe = isSafeUnderBudget(tc, drill.n, OPS_BUDGET);
                const pct = Math.min(100, Math.max(4, Math.round((Math.log10(ops + 1) / Math.log10(1e12)) * 100)));
                return (
                  <div key={tc} className="grid grid-cols-[72px_1fr_76px] items-center gap-2 font-mono text-[11px]">
                    <span className="text-zinc-300 font-bold">{tc}</span>
                    <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden relative">
                      <div
                        className={`h-full rounded-full ${safe ? 'bg-emerald-400' : 'bg-rose-500'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className={`text-right font-bold ${safe ? 'text-emerald-300' : 'text-rose-400'}`}>
                      {formatOpsCompact(ops)} {safe ? 'OK' : 'TLE'}
                    </span>
                  </div>
                );
              })}
              <div className="text-[10px] font-mono text-zinc-500 text-right">
                Green ≤ 10⁸ ops/sec (Safe) · Rose &gt; 10⁸ ops/sec (TLE!)
              </div>
            </div>
          </motion.div>
        )}

        {finished && (
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-emerald-200">
            <span>Time’s up! Final score: {score}/{total} ({total ? Math.round((score / total) * 100) : 0}%)</span>
            <button type="button" onClick={start} className="rounded-lg bg-white px-4 py-1.5 text-xs font-bold text-[#090b10]">
              Play Again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
