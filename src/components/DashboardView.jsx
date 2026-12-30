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
  Terminal,
  Sparkles,
  Timer,
  Database,
  Bug,
  Zap,
} from 'lucide-react';
import { A2Z_STEPS, ALL_A2Z_PROBLEMS, TOTAL_COUNTS, getLevelInfo } from '../data/a2zCatalog';
import { DIFFICULTY_STYLES } from '../data/problems';
import { HeroLiveShowcase } from './HeroLiveShowcase';
import { StudyHeatmap } from './StudyHeatmap';
import { BrainWarmupCard } from './BrainWarmupCard';
import { FocusGoalStrip } from './FocusGoalStrip';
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
  const [stepFilter, setStepFilter] = useState('all'); // 'all' | 'viz' | 'done'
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

  const filteredSteps = A2Z_STEPS.filter((step) => {
    if (stepFilter === 'viz') return step.vizCount > 0;
    if (stepFilter === 'done') {
      const all = step.sections.flatMap((s) => s.problems);
      return all.length > 0 && all.every((p) => progress.solved[p.id]);
    }
    return true;
  });

  const ringC = 2 * Math.PI * 44;
  const ringOffset = ringC - (pct / 100) * ringC;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* ── Flagship Architectural Aurora Hero ─────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0a0d16] hero-grid-surface p-6 sm:p-8 lg:p-10 shadow-[0_30px_90px_-30px_rgba(56,189,248,0.22)]">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-sky-500/18 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-violet-500/14 blur-[90px]" />

        <div className="relative grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-8 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono font-semibold text-sky-300">
              <Sparkles className="h-3 w-3" />
              Visual DSA · Live Python & SQL · Interview Simulator
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.08] hero-glow-text">
              Master Striver’s A2Z with real intuition, live code & visual dry runs.
            </h1>

            <p className="text-[14.5px] text-zinc-400 max-w-2xl leading-relaxed">
              Every problem across all 18 official steps pairs <strong className="text-zinc-200">C++/Python/Java/SQL editorials</strong>, step-synced animations, brute→optimal <strong className="text-zinc-200">“Aha!” sliders</strong>, timed mock interviews, and SM-2 spaced repetition.
            </p>

            {/* Primary CTA Strip */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenSheetFilter('all')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4.5 py-2.5 text-[13px] font-extrabold text-[#06080d] hover:bg-zinc-200 transition-colors shadow-[0_0_28px_-6px_rgba(255,255,255,0.45)]"
              >
                Open A2Z Sheet <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onLaunchViz('arena')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-4 py-2.5 text-[13px] font-bold text-emerald-200 hover:bg-emerald-500/20 transition-colors"
              >
                <Terminal className="h-3.5 w-3.5" /> Code Arena (Py/SQL/C++)
              </button>
              <button
                type="button"
                onClick={() => onOpenLogicTab?.('mock')}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-2.5 text-[13px] font-bold text-amber-200 hover:bg-amber-500/20 transition-colors"
              >
                <Timer className="h-3.5 w-3.5" /> Mock Interview
              </button>
              <button
                type="button"
                onClick={() => onLaunchViz('foundations')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-[13px] font-semibold text-zinc-200 hover:bg-white/[0.09] transition-colors"
              >
                <Play className="h-3.5 w-3.5 fill-current text-sky-400" /> 19 Labs
              </button>
            </div>

            {/* Live Metric Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
              {[
                { val: TOTAL_COUNTS.problems, label: 'A2Z Probs' },
                { val: TOTAL_COUNTS.visualizers || 44, label: 'Dry Runs' },
                { val: 19, label: 'Labs' },
                { val: 15, label: 'Bug Bosses' },
                { val: 20, label: 'SQL Drills' },
                { val: '480', label: 'Tests Pass' },
              ].map((st) => (
                <div key={st.label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-2.5 py-2 text-center">
                  <div className="font-mono text-sm font-extrabold text-white">{st.val}</div>
                  <div className="text-[10px] text-zinc-500">{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          <HeroLiveShowcase onTryFoundations={() => onLaunchViz('foundations')} />
        </div>
      </section>

      {/* ── Resume Session · Daily Goal · 25m Focus Timer ──────────────── */}
      <FocusGoalStrip
        progress={progress}
        onResume={(s) => onLaunchViz(s.view || 'studio', s.moduleId || 'arrays', s.problemId || 'two-sum')}
      />

      {/* ── 2-Column Bento: Mastery Progress + 28-Day Heatmap ─────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-5">
        <section className="studio-card rounded-2xl p-5 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 104 104">
                <circle cx="52" cy="52" r="44" stroke="rgba(255,255,255,0.08)" strokeWidth="7" fill="none" />
                <motion.circle
                  cx="52"
                  cy="52"
                  r="44"
                  stroke="url(#masteryGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={ringC}
                  initial={{ strokeDashoffset: ringC }}
                  animate={{ strokeDashoffset: ringOffset }}
                  transition={{ duration: 0.7 }}
                />
                <defs>
                  <linearGradient id="masteryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <div className="font-mono text-lg font-extrabold text-white">{pct}%</div>
                <div className="font-mono text-[10px] text-zinc-500">{solvedCount}/{TOTAL_COUNTS.problems}</div>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Current Rank</div>
                  <div className="text-lg font-extrabold text-white">{level.name}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenSheetFilter('starred')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/20"
                >
                  <Star className="h-3 w-3 fill-amber-400/30" /> Saved ({starredCount})
                </button>
              </div>
              <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400" style={{ width: `${levelPct}%` }} />
              </div>
              <div className="font-mono text-[11px] text-sky-300">
                {progress.xp} XP · {nextLevel ? `${levelPct}% to ${nextLevel.name}` : 'MAX RANK ACHIEVED'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            {[
              { label: 'Easy', done: easyDone, total: TOTAL_COUNTS.easy, bar: 'bg-emerald-400' },
              { label: 'Medium', done: medDone, total: TOTAL_COUNTS.medium, bar: 'bg-amber-400' },
              { label: 'Hard', done: hardDone, total: TOTAL_COUNTS.hard, bar: 'bg-rose-400' },
            ].map((d) => (
              <div key={d.label} className="rounded-xl border border-white/[0.06] bg-[#070a11] p-3 space-y-2">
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
        </section>

        <StudyHeatmap activity={progress.activity || {}} streak={progress.streak || 0} />
      </div>

      {/* ── Today's 10-Min Brain Warmup (SM-2) ─────────────────────────── */}
      <BrainWarmupCard
        progress={progress}
        onCompleteWarmup={onCompleteWarmup}
        onOpenProblemDrawer={onOpenProblemDrawer}
        onLaunchViz={onLaunchViz}
        onOpenLogicTab={onOpenLogicTab}
      />

      {/* ── Placement Readiness Bento (5 Tracks) ───────────────────────── */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-zinc-200">
            Placement Readiness Tracks
          </h2>
          <span className="font-mono text-[11px] text-zinc-500">Click any track to drill immediately</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            {
              label: 'Core Patterns',
              icon: Zap,
              iconCls: 'text-cyan-400',
              done: Object.keys(progress.problems || {}).filter((k) => progress.problems[k] && !k.startsWith('arena-')).length,
              total: TOTAL_COUNTS.visualizers || 44,
              bar: 'bg-cyan-400',
              onClick: () => onLaunchViz('studio'),
            },
            {
              label: 'Bug Hunter',
              icon: Bug,
              iconCls: 'text-rose-400',
              done: BUG_BOSSES.filter((b) => progress.defeatedBugs?.[b.id]).length,
              total: BUG_BOSSES.length,
              bar: 'bg-rose-400',
              onClick: () => onOpenLogicTab?.('bugs'),
            },
            {
              label: 'Aha! Ladders',
              icon: Sparkles,
              iconCls: 'text-amber-400',
              done: Object.keys(AHA_LADDERS).filter((pid) => progress.problems?.[pid]).length,
              total: Object.keys(AHA_LADDERS).length,
              bar: 'bg-amber-400',
              onClick: () => onLaunchViz('studio', 'arrays', 'two-sum'),
            },
            {
              label: 'SQL Arcade',
              icon: Database,
              iconCls: 'text-sky-400',
              done: SQL_CHALLENGES.filter((c) => progress.sqlStats?.solved?.[c.id]).length,
              total: SQL_CHALLENGES.length,
              bar: 'bg-sky-400',
              onClick: () => onOpenLogicTab?.('sql'),
            },
            {
              label: 'Mock Rounds',
              icon: Timer,
              iconCls: 'text-emerald-400',
              done: Math.min(5, progress.mockStats?.rounds || 0),
              total: 5,
              extra: `${progress.mockStats?.rounds || 0} done`,
              bar: 'bg-emerald-400',
              onClick: () => onOpenLogicTab?.('mock'),
            },
          ].map((m) => {
            const Icon = m.icon;
            const mpct = m.total ? Math.min(100, Math.round((m.done / m.total) * 100)) : 0;
            return (
              <button
                key={m.label}
                type="button"
                onClick={m.onClick}
                className="bento-card rounded-2xl p-4 text-left space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Icon className={`h-4 w-4 ${m.iconCls}`} />
                  <span className="font-mono text-[11px] font-bold text-zinc-300">{m.extra || `${m.done}/${m.total}`}</span>
                </div>
                <div className="text-[13px] font-bold text-white">{m.label}</div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${m.bar}`} style={{ width: `${mpct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Random Challenge + Local Sync Utility Row ──────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4">
        <div className="studio-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500">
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
                Spin a random unsolved problem from all 397 A2Z items to stress-test recall.
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {picked && !spinning && (
              <button
                type="button"
                onClick={() => onOpenProblemDrawer(picked)}
                className="rounded-xl border border-sky-400/40 bg-sky-500/12 px-3.5 py-2 text-xs font-bold text-sky-200 hover:bg-sky-500/20"
              >
                Study Now
              </button>
            )}
            <button
              type="button"
              onClick={handleSpin}
              disabled={spinning}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.05] px-3.5 py-2 text-xs font-bold text-zinc-100 hover:bg-white/[0.1] disabled:opacity-50"
            >
              <Dices className={`h-3.5 w-3.5 ${spinning ? 'animate-spin' : ''}`} />
              {picked ? 'Roll Again' : 'Roll Problem'}
            </button>
          </div>
        </div>

        <div className="studio-card rounded-2xl p-5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500">Local Sync</div>
            <div className="text-[12px] text-zinc-300 mt-0.5 truncate">{importMsg || 'Backup / restore JSON progress'}</div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button type="button" onClick={onExport} className="rounded-lg border border-white/[0.1] bg-white/[0.03] p-2 text-zinc-300 hover:bg-white/[0.08]" title="Export JSON backup">
              <Download className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => fileRef.current?.click()} className="rounded-lg border border-white/[0.1] bg-white/[0.03] p-2 text-zinc-300 hover:bg-white/[0.08]" title="Import JSON backup">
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
              className="rounded-lg border border-white/[0.1] bg-white/[0.03] p-2 text-zinc-400 hover:text-rose-300 hover:border-rose-500/35"
              title="Reset progress"
              aria-label="Reset all progress"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Filterable 18-Step Official Roadmap Bento ──────────────────── */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-white">All 18 Official Steps</h2>
            <span className="font-mono text-[11px] text-zinc-500">{TOTAL_COUNTS.problems} total problems · {TOTAL_COUNTS.visualizers} linked animations</span>
          </div>
          <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0c0f17] p-0.5 text-[11px] font-semibold">
            {[
              { id: 'all', label: 'All 18' },
              { id: 'viz', label: 'Has Animations' },
              { id: 'done', label: 'Completed' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStepFilter(f.id)}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  stepFilter === f.id ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredSteps.length === 0 ? (
          <div className="studio-card rounded-2xl p-8 text-center text-xs text-zinc-400">
            No steps match this filter yet — keep solving!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {filteredSteps.map((step) => {
              const all = step.sections.flatMap((s) => s.problems);
              const done = all.filter((p) => progress.solved[p.id]).length;
              const stepPct = all.length ? Math.round((done / all.length) * 100) : 0;
              const complete = done === all.length && done > 0;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onOpenStepInSheet(step.id)}
                  className="bento-card group rounded-2xl p-4 text-left flex flex-col justify-between min-h-[152px]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-400 group-hover:text-sky-300 transition-colors">
                        STEP {String(step.step).padStart(2, '0')}
                      </span>
                      {complete ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : step.vizCount > 0 ? (
                        <span className="rounded-md border border-sky-400/25 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-sky-300">
                          {step.vizCount} viz
                        </span>
                      ) : null}
                    </div>
                    <h3 className="text-[14px] font-bold text-zinc-100 group-hover:text-white transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-[12px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                      {step.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${complete ? 'bg-emerald-400' : 'bg-gradient-to-r from-sky-400 to-cyan-300'}`}
                        style={{ width: `${stepPct}%` }}
                      />
                    </div>
                    <div className="flex justify-between font-mono text-[10.5px] text-zinc-500">
                      <span>{done}/{all.length} solved</span>
                      <span className={complete ? 'text-emerald-400 font-bold' : ''}>{stepPct}%</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ── Crisp Keyboard Shortcut Footer HUD ─────────────────────────── */}
      <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-5 pb-2 text-[11px] text-zinc-500">
        <span className="inline-flex items-center gap-1.5"><kbd className="kbd-pill">Ctrl</kbd><kbd className="kbd-pill">K</kbd> Search 397 problems</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="kbd-pill">Space</kbd> Play / Pause viz</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="kbd-pill">←</kbd><kbd className="kbd-pill">→</kbd> Step frames</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="kbd-pill">1–4</kbd> Arcade answer</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="kbd-pill">Ctrl</kbd><kbd className="kbd-pill">Enter</kbd> Run Python / SQL / JS</span>
      </footer>
    </motion.div>
  );
}
