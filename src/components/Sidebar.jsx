import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  BarChart3,
  LayoutGrid,
  Search,
  Link2,
  Layers,
  GitFork,
  Grid3X3,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  Trophy,
  X,
  RotateCcw,
} from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { PROBLEMS } from '../data/problems';

const ICON_MAP = {
  Compass,
  BarChart3,
  LayoutGrid,
  Search,
  Link2,
  Layers,
  GitFork,
  Grid3X3,
};

const ACCENT_RING = {
  cyan: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
  emerald: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
  amber: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
  rose: 'text-rose-400 bg-rose-500/15 border-rose-500/30',
  violet: 'text-violet-400 bg-violet-500/15 border-violet-500/30',
};

export function Sidebar({
  activeModuleId,
  activeStage,
  activeProblemId,
  expandedModules,
  onToggleExpand,
  onSelectConcept,
  onSelectProblem,
  progress,
  onResetProgress,
  isOpenMobile,
  onCloseMobile,
}) {
  const totalItems = MODULES.reduce((sum, m) => sum + 1 + m.problemIds.length, 0);
  const doneConcepts = Object.values(progress.concepts).filter(Boolean).length;
  const doneProblems = Object.values(progress.problems).filter(Boolean).length;
  const completedCount = doneConcepts + doneProblems;
  const pct = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  const content = (
    <div className="flex h-full flex-col bg-[#0a101e]/95 border-r border-slate-800/80 backdrop-blur-xl">
      {/* Brand */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800/70">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-500 shadow-lg shadow-cyan-500/25">
            <Sparkles className="h-5 w-5 text-slate-950" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-white leading-none">
              DSA <span className="text-cyan-400">Quest</span>
            </h1>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">
              Visual Striver A2Z Sheet
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Overall progress card */}
      <div className="mx-3 mt-3 rounded-xl bg-slate-900/80 border border-slate-800/80 p-3">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="flex items-center gap-1.5 font-semibold text-slate-200">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            Quest Progress
          </span>
          <span className="font-mono font-bold text-cyan-300">{pct}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
          <span>
            <span className="text-slate-200 font-semibold">{completedCount}</span>/{totalItems} mastered
          </span>
          <span className="font-mono text-amber-300 font-semibold">{progress.xp} XP</span>
        </div>
      </div>

      {/* Modules list */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1.5" aria-label="Curriculum modules">
        {MODULES.map((mod) => {
          const Icon = ICON_MAP[mod.icon] || Compass;
          const isExpanded = Boolean(expandedModules[mod.id]);
          const isActiveMod = activeModuleId === mod.id;
          const conceptDone = Boolean(progress.concepts[mod.id]);
          const probsDone = mod.problemIds.filter((id) => progress.problems[id]).length;
          const modTotal = 1 + mod.problemIds.length;
          const modDone = (conceptDone ? 1 : 0) + probsDone;
          const allDone = modDone === modTotal;

          return (
            <div key={mod.id} className="rounded-xl border border-transparent transition-colors">
              <button
                type="button"
                onClick={() => onToggleExpand(mod.id)}
                className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-all ${
                  isActiveMod
                    ? 'bg-slate-800/80 text-white border border-slate-700/80 shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/45 border border-transparent'
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                    ACCENT_RING[mod.accent] || ACCENT_RING.cyan
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-semibold text-slate-500">
                      {mod.number}
                    </span>
                    <span className="truncate text-[13px] font-semibold">
                      {mod.shortTitle}
                    </span>
                    {allDone && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1 flex-1 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-400/90 transition-all duration-300"
                        style={{ width: `${Math.round((modDone / modTotal) * 100)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-slate-500">
                      {modDone}/{modTotal}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 mt-1 mb-1 pl-3 border-l border-slate-800 space-y-0.5">
                      {/* Stage 1 Concept item */}
                      <button
                        type="button"
                        onClick={() => {
                          onSelectConcept(mod.id);
                          onCloseMobile?.();
                        }}
                        className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-all ${
                          isActiveMod && activeStage === 'concept'
                            ? 'bg-cyan-500/15 text-cyan-200 font-semibold border border-cyan-500/30'
                            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                        }`}
                      >
                        <span className="truncate">✦ Stage 1: Visual Concept</span>
                        {conceptDone && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        )}
                      </button>

                      {/* Stage 2 Problem items */}
                      {mod.problemIds.map((pid) => {
                        const p = PROBLEMS[pid];
                        if (!p) return null;
                        const isActiveProb = isActiveMod && activeStage === 'problem' && activeProblemId === pid;
                        const isDone = Boolean(progress.problems[pid]);
                        const dotColor =
                          p.difficulty === 'Easy'
                            ? 'bg-emerald-400'
                            : p.difficulty === 'Medium'
                            ? 'bg-amber-400'
                            : 'bg-rose-400';

                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => {
                              onSelectProblem(mod.id, pid);
                              onCloseMobile?.();
                            }}
                            className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-all ${
                              isActiveProb
                                ? 'bg-slate-800 text-white font-semibold border border-slate-700'
                                : 'text-slate-400 hover:bg-slate-800/45 hover:text-slate-200 border border-transparent'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
                              <span className="truncate">{p.title}</span>
                            </span>
                            {isDone && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800/70 px-3 py-2.5 flex items-center justify-between text-[11px] text-slate-500">
        <span>Space: Play · ←/→: Step</span>
        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-400 hover:bg-slate-800 hover:text-rose-300 transition-colors"
          title="Reset saved progress"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 h-screen sticky top-0 z-20">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {isOpenMobile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -290 }}
              animate={{ x: 0 }}
              exit={{ x: -290 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
