import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Dices,
  ArrowRight,
  Play,
  Download,
  Upload,
  RotateCcw,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { A2Z_STEPS, ALL_A2Z_PROBLEMS, TOTAL_COUNTS, getLevelInfo } from '../data/a2zCatalog';
import { DIFFICULTY_STYLES } from '../data/problems';
import { HeroLiveShowcase } from './HeroLiveShowcase';
import { StudyHeatmap } from './StudyHeatmap';
import { BrainWarmupCard } from './BrainWarmupCard';
import { AHA_LADDERS } from '../data/ahaLadders';
import { BUG_BOSSES } from '../data/bugBosses';
import { SQL_CHALLENGES } from '../data/sqlData';

export function DashboardView({
  progress,
  onOpenStepInSheet,
  onOpenSheetFilter,
  onLaunchViz,
  onOpenProblemDrawer,
  onOpenLogicTab,
  onCompleteWarmup,
  onExport,
  onImport,
  onReset,
}) {
  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState(null);
  const [importMsg, setImportMsg] = useState('');
  const fileRef = useRef(null);

  const solvedCount = ALL_A2Z_PROBLEMS.filter((p) => progress.solved[p.id]).length;
  const starredCount = ALL_A2Z_PROBLEMS.filter((p) => progress.starred[p.id]).length;
  const pct = TOTAL_COUNTS.problems ? Math.round((solvedCount / TOTAL_COUNTS.problems) * 100) : 0;

  const easyDone = ALL_A2Z_PROBLEMS.filter((p) => p.difficulty === 'Easy' && progress.solved[p.id]).length;
  const medDone = ALL_A2Z_PROBLEMS.filter((p) => p.difficulty === 'Medium' && progress.solved[p.id]).length;
  const hardDone = ALL_A2Z_PROBLEMS.filter((p) => p.difficulty === 'Hard' && progress.solved[p.id]).length;

  const { current: level, next: nextLevel, progressPct: levelPct } = getLevelInfo(progress.xp);

  const handleSpin = () => {
    const unsolved = ALL_A2Z_PROBLEMS.filter((p) => !progress.solved[p.id]);
    const pool = unsolved.length ? unsolved : ALL_A2Z_PROBLEMS;
    setSpinning(true);
    let ticks = 0;
    const id = setInterval(() => {
      setPicked(pool[Math.floor(Math.random() * pool.length)]);
      ticks++;
      if (ticks >= 10) {
        clearInterval(id);
        setSpinning(false);
      }
    }, 60);
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImport(String(reader.result || ''));
      setImportMsg(ok ? '✓ Progress restored cleanly.' : '✕ Invalid backup JSON — existing progress kept safe.');
      setTimeout(() => setImportMsg(''), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const ringC = 2 * Math.PI * 44;
  const ringOffset = ringC - (pct / 100) * ringC;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Calm Architectural Hero */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-8 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-400">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              TakeUForward · Striver’s A2Z DSA Course Sheet
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
              Learn all {TOTAL_COUNTS.problems} problems with visual intuition, not memorization.
            </h1>
            <p className="text-[14px] text-zinc-400 max-w-2xl leading-relaxed">
              Every problem across all 18 official steps comes with a step-by-step thinking blueprint, analogy, brute-force trap analysis, reusable code template, and personal revision notes — plus {TOTAL_COUNTS.visualizers} interactive animated dry runs.
            </p>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenSheetFilter('all')}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13px] font-bold text-[#090b10] hover:bg-zinc-200 transition-colors"
              >
                Open Full A2Z Sheet <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onLaunchViz('foundations')}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-500/10 px-4 py-2.5 text-[13px] font-semibold text-sky-300 hover:bg-sky-500/20 transition-colors"
              >
                <Play className="h-3.5 w-3.5 fill-current" /> Learn Basics (19 Labs)
              </button>
              <button
                type="button"
                onClick={() => onOpenLogicTab?.('arcade')}
                className="inline-flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-[13px] font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors"
              >
                Pattern Arcade & Bug Bosses
              </button>
              <button
                type="button"
                onClick={() => onLaunchViz('arena')}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-[13px] font-semibold text-emerald-200 hover:bg-emerald-500/20 transition-colors"
              >
                Code Arena (10)
              </button>
              <button
                type="button"
                onClick={() => onOpenSheetFilter('starred')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] px-4 py-2.5 text-[13px] font-medium text-zinc-300 hover:bg-white/[0.05] transition-colors"
              >
                <Star className="h-3.5 w-3.5 text-amber-400" /> Revision ({starredCount})
              </button>
            </div>
          </div>

          {/* Live Running Hero Showcase */}
          <HeroLiveShowcase onTryFoundations={() => onLaunchViz('foundations')} />
        </div>
      </section>

      {/* Mastery Ring & Difficulty Summary Strip */}
      <section className="rounded-2xl border border-white/[0.07] bg-[#10131a] p-5 flex flex-col md:flex-row items-center gap-6">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
          <svg className="h-24 w-24 -rotate-90" viewBox="0 0 104 104">
            <circle cx="52" cy="52" r="44" stroke="rgba(255,255,255,0.08)" strokeWidth="7" fill="none" />
            <motion.circle
              cx="52"
              cy="52"
              r="44"
              stroke="#38bdf8"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={ringC}
              initial={{ strokeDashoffset: ringC }}
              animate={{ strokeDashoffset: ringOffset }}
              transition={{ duration: 0.7 }}
            />
          </svg>
          <div className="absolute text-center">
            <div className="font-mono text-lg font-bold text-white">{pct}%</div>
            <div className="font-mono text-[10px] text-zinc-500">{solvedCount}/{TOTAL_COUNTS.problems}</div>
          </div>
        </div>

        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          {[
            { label: 'Easy', done: easyDone, total: TOTAL_COUNTS.easy, bar: 'bg-emerald-400' },
            { label: 'Medium', done: medDone, total: TOTAL_COUNTS.medium, bar: 'bg-amber-400' },
            { label: 'Hard', done: hardDone, total: TOTAL_COUNTS.hard, bar: 'bg-rose-400' },
          ].map((d) => (
            <div key={d.label} className="rounded-xl border border-white/[0.06] bg-[#0b0e14] p-3.5 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-300 font-semibold">{d.label}</span>
                <span className="font-mono text-zinc-200">{d.done}/{d.total}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div className={`h-full rounded-full ${d.bar}`} style={{ width: `${d.total ? Math.round((d.done / d.total) * 100) : 0}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="shrink-0 text-center md:text-right border-t md:border-t-0 md:border-l border-white/[0.07] pt-3 md:pt-0 md:pl-6">
          <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Current Rank</div>
          <div className="text-sm font-bold text-white mt-0.5">{level.name}</div>
          <div className="font-mono text-xs text-sky-400 mt-0.5">{nextLevel ? `${levelPct}% to ${nextLevel.name}` : 'MAX RANK'}</div>
        </div>
      </section>

      {/* Today's 10-Min Brain Warmup (SM-2 Spaced Repetition) */}
      <BrainWarmupCard
        progress={progress}
        onCompleteWarmup={onCompleteWarmup}
        onOpenProblemDrawer={onOpenProblemDrawer}
        onLaunchViz={onLaunchViz}
        onOpenLogicTab={onOpenLogicTab}
      />

      {/* Placement Readiness Breakdown */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-zinc-200">
            Placement Readiness Breakdown
          </h2>
          <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
            <button type="button" onClick={() => onOpenLogicTab?.('sql')} className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 font-bold text-sky-200 hover:bg-sky-500/20">SQL Arcade</button>
            <button type="button" onClick={() => onOpenLogicTab?.('mock')} className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 font-bold text-amber-200 hover:bg-amber-500/20">Mock Round</button>
            <button type="button" onClick={() => onOpenLogicTab?.('complexity')} className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-200 hover:bg-emerald-500/20">Speed Decoder</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            {
              label: 'Core Patterns',
              done: Object.keys(progress.problems || {}).filter((k) => progress.problems[k] && !k.startsWith('arena-')).length,
              total: TOTAL_COUNTS.visualizers || 44,
              bar: 'bg-cyan-400',
              onClick: () => onLaunchViz('studio'),
            },
            {
              label: 'Bug Hunter',
              done: BUG_BOSSES.filter((b) => progress.defeatedBugs?.[b.id]).length,
              total: BUG_BOSSES.length,
              bar: 'bg-rose-400',
              onClick: () => onOpenLogicTab?.('bugs'),
            },
            {
              label: 'Aha! Ladders',
              done: Object.keys(AHA_LADDERS).filter((pid) => progress.problems?.[pid]).length,
              total: Object.keys(AHA_LADDERS).length,
              bar: 'bg-amber-400',
              onClick: () => onLaunchViz('studio', 'arrays', 'two-sum'),
            },
            {
              label: 'SQL Arcade',
              done: SQL_CHALLENGES.filter((c) => progress.sqlStats?.solved?.[c.id]).length,
              total: SQL_CHALLENGES.length,
              bar: 'bg-sky-400',
              onClick: () => onOpenLogicTab?.('sql'),
            },
            {
              label: 'Mock Rounds',
              done: Math.min(5, progress.mockStats?.rounds || 0),
              total: 5,
              extra: `${progress.mockStats?.rounds || 0} done`,
              bar: 'bg-emerald-400',
              onClick: () => onOpenLogicTab?.('mock'),
            },
          ].map((m) => {
            const mpct = m.total ? Math.min(100, Math.round((m.done / m.total) * 100)) : 0;
            return (
              <button
                key={m.label}
                type="button"
                onClick={m.onClick}
                className="rounded-xl border border-white/[0.07] bg-[#0b0e14] p-3.5 text-left hover:border-white/[0.18] transition-colors space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-200">{m.label}</span>
                  <span className="font-mono text-[11px] text-zinc-400">{m.extra || `${m.done}/${m.total}`}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <div className={`h-full rounded-full ${m.bar}`} style={{ width: `${mpct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 28-Day Study Consistency Heatmap */}
      <StudyHeatmap activity={progress.activity || {}} streak={progress.streak || 0} />

      {/* Random Practice Picker + Quick Backup Row */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">
        <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Daily Random Challenge
            </div>
            {picked ? (
              <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                <span className={`text-sm font-bold text-white ${spinning ? 'opacity-60' : ''}`}>
                  {picked.title}
                </span>
                <span className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${DIFFICULTY_STYLES[picked.difficulty]}`}>
                  {picked.difficulty}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  Step {picked.stepNum} · {picked.pattern}
                </span>
              </div>
            ) : (
              <p className="text-[13px] text-zinc-400 mt-1">
                Pick a random unsolved problem from the official A2Z roadmap to sharpen recall.
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {picked && !spinning && (
              <button
                type="button"
                onClick={() => onOpenProblemDrawer(picked)}
                className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
              >
                Study Now
              </button>
            )}
            <button
              type="button"
              onClick={handleSpin}
              disabled={spinning}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-zinc-100 hover:bg-white/[0.09] disabled:opacity-50"
            >
              <Dices className={`h-3.5 w-3.5 ${spinning ? 'animate-spin' : ''}`} />
              {picked ? 'Roll Again' : 'Roll Problem'}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-5 flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Local Sync</div>
            <div className="text-[12px] text-zinc-400 mt-0.5">{importMsg || 'Backup or restore progress'}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={onExport} className="rounded-lg border border-white/[0.08] p-2 text-zinc-300 hover:bg-white/[0.07]" title="Export JSON backup">
              <Download className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => fileRef.current?.click()} className="rounded-lg border border-white/[0.08] p-2 text-zinc-300 hover:bg-white/[0.07]" title="Import JSON backup">
              <Upload className="h-4 w-4" />
            </button>
            <input ref={fileRef} type="file" accept=".json" onChange={handleFileImport} className="hidden" />
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset ALL saved progress, bookmarks, notes, and XP? This cannot be undone.')) {
                  onReset();
                  setImportMsg('All local progress reset.');
                  setTimeout(() => setImportMsg(''), 3000);
                }
              }}
              className="rounded-lg border border-white/[0.08] p-2 text-zinc-400 hover:text-rose-300 hover:border-rose-500/30"
              title="Reset progress"
              aria-label="Reset all progress"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Clean 18-Step Syllabus Grid */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-bold text-white">All 18 Official Steps</h2>
          <span className="font-mono text-[11px] text-zinc-500">{TOTAL_COUNTS.problems} total problems</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {A2Z_STEPS.map((step) => {
            const all = step.sections.flatMap((s) => s.problems);
            const done = all.filter((p) => progress.solved[p.id]).length;
            const stepPct = all.length ? Math.round((done / all.length) * 100) : 0;
            const complete = done === all.length && done > 0;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onOpenStepInSheet(step.id)}
                className="group rounded-xl border border-white/[0.07] bg-[#10131a] p-4 text-left hover:border-white/[0.18] hover:bg-[#141821] transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-semibold text-zinc-500 group-hover:text-sky-400 transition-colors">
                    STEP {String(step.step).padStart(2, '0')}
                  </span>
                  {complete ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : step.vizCount > 0 ? (
                    <span className="font-mono text-[10px] text-sky-400/90">{step.vizCount} viz</span>
                  ) : null}
                </div>
                <h3 className="text-[13.5px] font-bold text-zinc-100 group-hover:text-white transition-colors">
                  {step.title}
                </h3>
                <p className="text-[12px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                  {step.summary}
                </p>
                <div className="mt-4 space-y-1.5">
                  <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${complete ? 'bg-emerald-400' : 'bg-sky-400'}`}
                      style={{ width: `${stepPct}%` }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[10.5px] text-zinc-500">
                    <span>{done}/{all.length}</span>
                    <span>{stepPct}%</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
