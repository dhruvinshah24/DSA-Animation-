import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Grid3X3,
  ArrowLeftRight,
  ScanLine,
  BarChart3,
  Search,
  Link2,
  Layers,
  ArrowLeft,
  ArrowRight,
  GitBranch,
  Undo2,
  Zap,
  CheckCircle2,
  Copy,
  Check,
  AlertTriangle,
  Compass,
  Play,
  ListChecks,
  Crown,
  Sparkles,
  Binary,
  FolderTree,
  TrendingUp,
  Share2,
  GitMerge,
} from 'lucide-react';
import { FOUNDATION_GROUPS, ALL_FOUNDATIONS } from '../../data/foundationsData';
import {
  Array1DLesson,
  SpiralMatrixLesson,
  TwoPointersLesson,
  SlidingWindowLesson,
  RecursionLesson,
  BacktrackingLesson,
} from './FoundationAnimatorsA';
import {
  GreedyLesson,
  LinkedListLesson,
  StackLesson,
  QueueLesson,
} from './FoundationAnimatorsB';
import {
  NQueensLesson,
  DPMemoTreeLesson,
  BitManipulationLesson,
  TrieLesson,
} from './FlagshipAnimators';
import {
  BigOCurveLesson,
  DSUUnionFindLesson,
  KahnTopoLesson,
} from './AdvancedAnimators';
import { PatternQuiz } from './PatternQuiz';
import { ModulePlayground } from '../visualizers/Playgrounds';
import { SubsetTreePlayground } from '../visualizers/MoreShowcases';
import { fireCelebration } from '../../hooks/useProgress';
import { HighlightedCode } from '../../utils/syntaxHighlight';

const ICON_MAP = {
  Box,
  Grid3X3,
  ArrowLeftRight,
  ScanLine,
  BarChart3,
  Search,
  Link2,
  Layers,
  ArrowRight,
  GitBranch,
  Undo2,
  Zap,
  Crown,
  Sparkles,
  Binary,
  FolderTree,
  TrendingUp,
  Share2,
  GitMerge,
};

function renderInteractiveDemo(id) {
  switch (id) {
    case '1d-array': return <Array1DLesson />;
    case '2d-spiral': return <SpiralMatrixLesson />;
    case 'two-pointers': return <TwoPointersLesson />;
    case 'sliding-window': return <SlidingWindowLesson />;
    case 'sorting-basics': return <ModulePlayground type="sorting-race" />;
    case 'binary-search': return <ModulePlayground type="binary-search" />;
    case 'linked-list': return <LinkedListLesson />;
    case 'stack': return <StackLesson />;
    case 'queue': return <QueueLesson />;
    case 'recursion':
      return (
        <div className="space-y-4">
          <RecursionLesson />
          <SubsetTreePlayground />
        </div>
      );
    case 'backtracking': return <BacktrackingLesson />;
    case 'greedy': return <GreedyLesson />;
    case 'n-queens': return <NQueensLesson />;
    case 'dp-memo-tree': return <DPMemoTreeLesson />;
    case 'bit-manipulation': return <BitManipulationLesson />;
    case 'trie-prefix': return <TrieLesson />;
    case 'big-o-curves': return <BigOCurveLesson />;
    case 'dsu-union-find': return <DSUUnionFindLesson />;
    case 'kahn-topo': return <KahnTopoLesson />;
    default: return <Array1DLesson />;
  }
}

export function FoundationsView({
  progress,
  initialLessonId,
  onToggleLearned,
  onLaunchVisualizer,
  onOpenStepInSheet,
}) {
  const [activeId, setActiveId] = useState(initialLessonId || '1d-array');
  const [lang, setLang] = useState('cpp');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialLessonId) setActiveId(initialLessonId);
  }, [initialLessonId]);

  const active = ALL_FOUNDATIONS.find((f) => f.id === activeId) || ALL_FOUNDATIONS[0];
  const learnedCount = ALL_FOUNDATIONS.filter((f) => progress.concepts[`fnd:${f.id}`]).length;
  const isLearned = Boolean(progress.concepts[`fnd:${active.id}`]);

  const activeIdx = ALL_FOUNDATIONS.findIndex((f) => f.id === active.id);
  const prevLesson = activeIdx > 0 ? ALL_FOUNDATIONS[activeIdx - 1] : null;
  const nextLesson = activeIdx < ALL_FOUNDATIONS.length - 1 ? ALL_FOUNDATIONS[activeIdx + 1] : null;

  const copyCode = () => {
    try {
      navigator.clipboard.writeText(active.code[lang] || active.code.cpp);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[268px_1fr] gap-6 items-start">
      {/* LEFT STICKY FOUNDATIONS SYLLABUS */}
      <aside className="lg:sticky lg:top-[76px] lg:max-h-[calc(100vh-96px)] flex flex-col rounded-xl border border-white/[0.07] bg-[#10131a] overflow-hidden">
        <div className="px-4 py-3.5 border-b border-white/[0.07]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Foundations Academy
            </span>
            <span className="font-mono text-[11px] font-bold text-sky-400">
              {learnedCount}/{ALL_FOUNDATIONS.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-sky-400 transition-all duration-300"
              style={{ width: `${Math.round((learnedCount / ALL_FOUNDATIONS.length) * 100)}%` }}
            />
          </div>
        </div>

        <nav className="overflow-y-auto p-2 space-y-4 max-h-[280px] lg:max-h-none">
          {FOUNDATION_GROUPS.map((group) => (
            <div key={group.id} className="space-y-0.5">
              <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                {group.label}
              </div>
              {group.items.map((item) => {
                const Icon = ICON_MAP[item.icon] || Box;
                const isAct = item.id === active.id;
                const done = Boolean(progress.concepts[`fnd:${item.id}`]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveId(item.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium transition-colors ${
                      isAct
                        ? 'bg-sky-500/[0.12] text-white border border-sky-400/25'
                        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${isAct ? 'text-sky-400' : 'text-zinc-500'}`} />
                      <span className="truncate">{item.title}</span>
                    </span>
                    {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      {/* RIGHT: INTERACTIVE EDITORIAL LESSON */}
      <AnimatePresence mode="wait">
        <motion.article
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="space-y-6 min-w-0"
        >
          {/* Lesson Hero */}
          <header className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                  Core Building Block · {activeIdx + 1} of {ALL_FOUNDATIONS.length}
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
                  {active.title}
                </h1>
                <p className="text-[14px] text-zinc-400 mt-1">{active.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleLearned(`fnd:${active.id}`)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
                  isLearned
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/[0.12] bg-white text-[#090b10] hover:bg-zinc-200'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isLearned ? 'Mastered (+50 XP)' : 'Mark Mastered'}
              </button>
            </div>

            <div className="rounded-xl border border-sky-400/20 bg-sky-500/[0.06] p-4 flex items-start gap-3">
              <Compass className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
              <div className="text-[13.5px] leading-relaxed text-zinc-100">
                <strong className="text-sky-300">Real-World Analogy: </strong>
                {active.analogy}
              </div>
            </div>
          </header>

          {/* Interactive Live Animation */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Play className="h-4 w-4 text-sky-400" /> Interactive Visual Playground
              </h2>
              <span className="font-mono text-[10.5px] text-zinc-500 uppercase">Try it live</span>
            </div>
            {renderInteractiveDemo(active.id)}
          </section>

          {/* How The Logic Works + Big-O Table */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-5">
            <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-6 space-y-3">
              <h2 className="text-sm font-bold text-white">How the Logic Actually Works</h2>
              <div className="space-y-2.5">
                {active.logicSteps.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0b0e14] px-4 py-3 text-[13px] leading-relaxed text-zinc-200"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/[0.07] font-mono text-[11px] font-bold text-sky-300">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-6 space-y-3">
              <h2 className="text-sm font-bold text-white">Time & Space Complexity</h2>
              <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.06] bg-[#0b0e14] overflow-hidden">
                {active.ops.map((row) => (
                  <div key={row.op} className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs">
                    <div>
                      <div className="font-semibold text-zinc-200">{row.op}</div>
                      <div className="text-[10.5px] text-zinc-500">{row.note}</div>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono shrink-0">
                      <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-emerald-300 font-bold">
                        {row.time}
                      </span>
                      <span className="rounded bg-white/[0.04] border border-white/[0.08] px-1.5 py-0.5 text-zinc-400">
                        {row.space}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Code Template + When To Use & Traps */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-5">
            <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-white">Clean Reusable Code Pattern</h2>
                <div className="flex items-center gap-1">
                  {[
                    { id: 'cpp', label: 'C++' },
                    { id: 'java', label: 'Java' },
                    { id: 'python', label: 'Python' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLang(l.id)}
                      className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        lang === l.id
                          ? 'bg-white/[0.12] text-white'
                          : 'text-zinc-500 hover:text-zinc-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={copyCode}
                    className="ml-1 rounded-md border border-white/[0.08] px-2 py-1 text-[11px] text-zinc-400 hover:text-white inline-flex items-center gap-1"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/[0.07] bg-[#06070b] p-4 font-mono text-[12.5px] leading-6 text-zinc-200">
                <code><HighlightedCode code={active.code[lang] || active.code.cpp} /></code>
              </pre>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 space-y-4">
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  When to Reach For It
                </h3>
                <ul className="space-y-1.5 text-[13px] text-zinc-300">
                  {active.whenToUse.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-emerald-400">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" /> Classic Beginner Traps
                </h3>
                <ul className="space-y-1.5 text-[13px] text-amber-100/85">
                  {active.traps.map((t, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-amber-400">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Linked Practice & Next Lesson */}
          <footer className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-zinc-400 mr-1">Practice Next:</span>
              {active.practice.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() =>
                    pr.vizId
                      ? onLaunchVisualizer(pr.moduleId, pr.vizId)
                      : onOpenStepInSheet(pr.sheetStep)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition-colors"
                >
                  {pr.vizId ? <Play className="h-3 w-3 fill-current" /> : <ListChecks className="h-3 w-3" />}
                  {pr.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {prevLesson && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(prevLesson.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> {prevLesson.title}
                </button>
              )}
              {nextLesson && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(nextLesson.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#090b10] hover:bg-zinc-200 transition-colors"
                >
                  Next: {nextLesson.title} <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </footer>

          {/* Interactive Pattern Recognition Drill */}
          <PatternQuiz onReward={() => fireCelebration(false)} />
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
