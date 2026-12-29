import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  CheckCircle2,
  RotateCcw,
  Play,
  Bug,
  Zap,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { ALL_A2Z_PROBLEMS, A2Z_BY_ID } from '../data/a2zCatalog';
import { buildDailyWarmup, formatIntervalLabel, getNextIntervalDays, todayISO } from '../utils/sm2';
import { sfx } from '../utils/soundFx';
import { fireCelebration } from '../hooks/useProgress';

export function BrainWarmupCard({
  progress,
  onCompleteWarmup,
  onOpenProblemDrawer,
  onLaunchViz,
  onOpenLogicTab,
}) {
  const today = todayISO();
  const warmupItems = useMemo(
    () =>
      buildDailyWarmup(
        progress?.reviewQueue || {},
        ALL_A2Z_PROBLEMS,
        progress?.solved || {},
        progress?.starred || {},
        today,
        5
      ),
    [progress?.reviewQueue, progress?.solved, progress?.starred, today]
  );

  const weakCount = Object.values(progress?.reviewQueue || {}).filter(
    (x) => x && x.dueDate <= today
  ).length;

  const doneToday = Object.values(progress?.reviewQueue || {}).filter(
    (x) => x && x.lastReviewed === today && x.dueDate > today
  ).length;

  const handleGrade = (item, outcome) => {
    onCompleteWarmup?.(item, outcome);
    if (outcome === 'good') {
      sfx.success();
      if (warmupItems.length === 1) fireCelebration(false);
    } else {
      sfx.step();
    }
  };

  const handleJump = (item) => {
    if (item.type === 'bug') {
      onOpenLogicTab?.('bugs', item.bugId);
    } else if (item.type === 'sql') {
      onOpenLogicTab?.('sql', item.sqlId);
    } else if (item.type === 'arcade') {
      onOpenLogicTab?.('arcade');
    } else if (item.vizId) {
      onLaunchViz?.('studio', item.moduleId, item.vizId);
    } else if (item.problemId && A2Z_BY_ID[item.problemId]) {
      onOpenProblemDrawer?.(A2Z_BY_ID[item.problemId]);
    }
  };

  const sourceBadge = (item) => {
    if (item.type === 'arcade') return 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35';
    if (item.type === 'bug') return 'bg-rose-500/15 text-rose-200 border-rose-400/35';
    if (item.type === 'sql') return 'bg-sky-500/15 text-sky-200 border-sky-400/35';
    if (item.isWeakSpot) return 'bg-amber-500/15 text-amber-200 border-amber-400/35';
    return 'bg-white/[0.05] text-zinc-400 border-white/[0.1]';
  };

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Brain className="h-4 w-4 text-violet-400" /> Today’s 10-Min Brain Warmup
            <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-200">
              SM-2 · 1d → 3d → 7d → 14d
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            {weakCount > 0
              ? `${weakCount} weak spot${weakCount === 1 ? '' : 's'} due from Arcade misses, Bug Bosses & Need Review.`
              : 'All weak spots cleared! Here are 5 crisp recall picks to feed your streak.'}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-300">
            Cleared today: {doneToday}
          </span>
          <button
            type="button"
            onClick={() => onOpenLogicTab?.('arcade')}
            className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-bold text-cyan-200 hover:bg-cyan-500/20"
          >
            <Zap className="h-3 w-3" /> Arcade
          </button>
          <button
            type="button"
            onClick={() => onOpenLogicTab?.('bugs')}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-400/35 bg-rose-500/10 px-2.5 py-1 font-bold text-rose-200 hover:bg-rose-500/20"
          >
            <Bug className="h-3 w-3" /> Bosses
          </button>
        </div>
      </div>

      {warmupItems.length === 0 ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-5 text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-200">
            <Sparkles className="h-4 w-4" /> Brain Warmup Complete for Today!
          </div>
          <p className="text-xs text-zinc-300">
            Come back tomorrow or run Pattern Arcade to keep your streak climbing.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-2.5">
          {warmupItems.map((item) => {
            const nextGoodDays = getNextIntervalDays(
              progress?.reviewQueue?.[item.key] ? (item.stage || 0) + 1 : 0
            );
            return (
              <motion.div
                key={item.key}
                layout
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0b0e14] p-3.5 hover:border-white/[0.16] transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className={`rounded-md border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${sourceBadge(item)}`}>
                      {item.sourceLabel}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {formatIntervalLabel(item.intervalDays || 1)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJump(item)}
                    className="block w-full text-left text-[13px] font-bold text-white hover:text-sky-300 transition-colors line-clamp-2"
                  >
                    {item.title}
                  </button>
                  <div className="text-[11px] text-zinc-500 truncate">{item.subtitle}</div>
                </div>

                <div className="flex items-center gap-1.5 pt-1 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => handleJump(item)}
                    title="Open item"
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-1.5 text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                  >
                    {item.type === 'bug' ? <Bug className="h-3.5 w-3.5" /> : item.vizId ? <Play className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade(item, 'again')}
                    title="Keep in 1d queue"
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-rose-400/25 bg-rose-500/10 px-2 py-1 text-[10px] font-bold text-rose-200 hover:bg-rose-500/20"
                  >
                    <RotateCcw className="h-3 w-3" /> 1d
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGrade(item, 'good')}
                    title={`Mark recalled — next review in ${nextGoodDays}d`}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2 py-1 text-[10px] font-bold text-emerald-200 hover:bg-emerald-500/25"
                  >
                    <CheckCircle2 className="h-3 w-3" /> {nextGoodDays}d
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
