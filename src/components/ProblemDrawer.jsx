import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Circle,
  Star,
  Play,
  ExternalLink,
  Lightbulb,
  AlertTriangle,
  Copy,
  Check,
  Clock,
  HardDrive,
  FileText,
  ArrowLeft,
  ArrowRight,
  Code2,
  Compass,
  CheckSquare,
  RotateCcw,
} from 'lucide-react';
import { A2Z_STEPS, ALL_A2Z_PROBLEMS } from '../data/a2zCatalog';
import { getPlaybookForProblem } from '../data/patternPlaybooks';
import { getMultiTemplates } from '../data/patternTemplates';
import { DIFFICULTY_STYLES } from '../data/problems';
import { HighlightedCode } from '../utils/syntaxHighlight';

export function ProblemDrawer({
  problem,
  onClose,
  isSolved,
  isStarred,
  isNeedReview = false,
  note,
  onToggleSolved,
  onToggleStar,
  onToggleNeedReview,
  onSaveNote,
  onLaunchVisualizer,
  onSelectProblem,
}) {
  const [draftNote, setDraftNote] = useState(note || '');
  const [copied, setCopied] = useState(false);
  const [tplLang, setTplLang] = useState('cpp');

  useEffect(() => {
    setDraftNote(note || '');
  }, [problem?.id, note]);

  useEffect(() => {
    const onKey = (e) => {
      if (document.querySelector('[data-palette="true"]')) return;
      if (e.key === 'Escape') onClose();
    };
    if (problem) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [problem, onClose]);

  const idx = problem ? ALL_A2Z_PROBLEMS.findIndex((p) => p.id === problem.id) : -1;
  const prevProb = idx > 0 ? ALL_A2Z_PROBLEMS[idx - 1] : null;
  const nextProb = idx >= 0 && idx < ALL_A2Z_PROBLEMS.length - 1 ? ALL_A2Z_PROBLEMS[idx + 1] : null;
  const stepMeta = problem ? A2Z_STEPS.find((s) => s.id === problem.stepId) : null;
  const playbook = problem ? getPlaybookForProblem(problem) : null;
  const multiTemplates = playbook ? getMultiTemplates(playbook, problem?.pattern || '') : null;
  const effTplLang = tplLang === 'sql' && !multiTemplates?.sql ? 'cpp' : tplLang;
  const activeTemplateCode = multiTemplates
    ? (multiTemplates[effTplLang] || multiTemplates.cpp)
    : (playbook?.template || '');

  useEffect(() => {
    if (!problem) return;
    const onNav = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (document.querySelector('[data-palette="true"]')) return;
      if (e.key === 'ArrowLeft' && prevProb) {
        e.preventDefault();
        onSelectProblem?.(prevProb);
      } else if (e.key === 'ArrowRight' && nextProb) {
        e.preventDefault();
        onSelectProblem?.(nextProb);
      }
    };
    window.addEventListener('keydown', onNav);
    return () => window.removeEventListener('keydown', onNav);
  }, [problem, prevProb, nextProb, onSelectProblem]);

  const copyTemplate = () => {
    if (!activeTemplateCode) return;
    try {
      navigator.clipboard.writeText(activeTemplateCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {problem && playbook && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#090b10]" role="dialog" aria-label={problem.title}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="flex h-full flex-col"
          >
            {/* Workspace Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0c0f16] px-4 sm:px-6 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/[0.07] hover:text-white transition-colors"
                >
                  <X className="h-3.5 w-3.5" /> Back to Sheet
                </button>
                <div className="h-4 w-px bg-white/[0.08] hidden sm:block" />
                <div className="min-w-0 hidden sm:block">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                    <span className="text-sky-400 font-semibold">Step {problem.stepNum}</span>
                    <span>/</span>
                    <span className="truncate">{problem.sectionName}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onToggleNeedReview && (
                  <button
                    type="button"
                    onClick={() => onToggleNeedReview(problem)}
                    title="Add to Today’s 10-Min Brain Warmup (SM-2 spaced repetition)"
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isNeedReview
                        ? 'border-violet-400/50 bg-violet-500/20 text-violet-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]'
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isNeedReview ? 'In Warmup' : 'Need Review'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onToggleStar(problem.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isStarred
                      ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                      : 'border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]'
                  }`}
                >
                  <Star className={`h-3.5 w-3.5 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                  <span className="hidden sm:inline">{isStarred ? 'Saved' : 'Revision'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSolved(problem.id, problem.difficulty)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSolved
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/[0.12] bg-white text-[#090b10] hover:bg-zinc-200'
                  }`}
                >
                  {isSolved ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  {isSolved ? 'Completed' : 'Mark Solved'}
                </button>
              </div>
            </div>

            {/* Split-Pane Study Area */}
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-0 min-h-full">
                {/* LEFT: Deep Editorial Explanation */}
                <article className="px-5 sm:px-8 lg:px-10 py-8 space-y-8 lg:border-r border-white/[0.07]">
                  {/* Title & Meta */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                        {problem.difficulty}
                      </span>
                      <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                        {problem.pattern}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                        <Clock className="h-3 w-3" /> {problem.time}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-sky-300">
                        <HardDrive className="h-3 w-3" /> {problem.space}
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                      {problem.title}
                    </h1>
                  </div>

                  {/* 1. Core Insight (Problem-Specific) */}
                  <section className="rounded-xl border border-sky-400/25 bg-sky-500/[0.06] p-5 space-y-2">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      <Lightbulb className="h-3.5 w-3.5" /> 1. The Key Insight (Read This First)
                    </div>
                    <p className="text-[15px] leading-relaxed text-zinc-100 font-medium">
                      {problem.hint}
                    </p>
                  </section>

                  {/* 2. Real-World Analogy & Why Naive Fails */}
                  <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-5 space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        <Compass className="h-3.5 w-3.5 text-emerald-400" /> Mental Model / Analogy
                      </div>
                      <p className="text-[13px] leading-relaxed text-zinc-300">
                        {playbook.analogy}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-5 space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        <AlertTriangle className="h-3.5 w-3.5 text-rose-400" /> Why Brute Force Fails
                      </div>
                      <p className="text-[13px] leading-relaxed text-zinc-300">
                        {playbook.whyNaiveFails}
                      </p>
                    </div>
                  </section>

                  {/* 3. Step-by-Step Thinking Blueprint */}
                  <section className="space-y-3">
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <CheckSquare className="h-4 w-4 text-sky-400" /> 2. Step-by-Step Thinking Blueprint
                    </h2>
                    <div className="space-y-2">
                      {playbook.blueprint.map((line, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#10131a] px-4 py-3"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/[0.07] font-mono text-[11px] font-bold text-sky-300">
                            {i + 1}
                          </span>
                          <p className="text-[13px] leading-relaxed text-zinc-200">{line}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 4. Interview Traps & Edge Cases */}
                  <section className="space-y-3">
                    <h2 className="text-sm font-bold text-white flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-400" /> 3. Edge Cases & Interview Traps
                    </h2>
                    <ul className="space-y-2">
                      {playbook.traps.map((trap, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 rounded-xl border border-amber-500/15 bg-amber-500/[0.04] px-4 py-3 text-[13px] leading-relaxed text-amber-100/90"
                        >
                          <span className="text-amber-400 font-bold">•</span>
                          <span>{trap}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* 5. Reusable Pattern Code Template (C++ / Python / Java / SQL) */}
                  <section className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-sm font-bold text-white flex items-center gap-2">
                        <Code2 className="h-4 w-4 text-zinc-400" /> 4. Reusable Pattern Editorial ({problem.pattern})
                      </h2>
                      <div className="flex items-center gap-1.5">
                        <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#06070b] p-0.5 font-mono text-[10px]">
                          {[
                            { id: 'cpp', label: 'C++' },
                            { id: 'python', label: 'Python' },
                            { id: 'java', label: 'Java' },
                            ...(multiTemplates?.sql ? [{ id: 'sql', label: 'SQL' }] : []),
                          ].map((l) => (
                            <button
                              key={l.id}
                              type="button"
                              onClick={() => setTplLang(l.id)}
                              className={`rounded-md px-2 py-0.5 font-bold transition-colors ${
                                effTplLang === l.id ? 'bg-sky-500/25 text-sky-200' : 'text-zinc-500 hover:text-zinc-300'
                              }`}
                            >
                              {l.label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={copyTemplate}
                          className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-white/[0.08]"
                        >
                          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>
                    <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#06070b] p-4 font-mono text-[12.5px] leading-6 text-zinc-200">
                      <code><HighlightedCode code={activeTemplateCode} /></code>
                    </pre>
                  </section>
                </article>

                {/* RIGHT: Interactive Launch, Links, Triggers & Notes */}
                <aside className="px-5 sm:px-7 py-8 space-y-6 bg-[#0b0e14]">
                  {/* Launch Visualizer Card */}
                  {problem.vizId ? (
                    <div className="rounded-xl border border-sky-400/30 bg-sky-500/[0.07] p-5 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-sky-300">
                        Interactive Animation Ready
                      </div>
                      <p className="text-[13px] leading-relaxed text-zinc-300">
                        Watch this exact algorithm run step-by-step with custom input, live pointer tracking, variable watch, and synced C++ / Java / Python code.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onLaunchVisualizer(problem.moduleId, problem.vizId);
                          onClose();
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-bold text-[#090b10] hover:bg-sky-300 transition-colors"
                      >
                        <Play className="h-4 w-4 fill-current" /> Open Interactive Dry-Run
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-5 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                        Mastery Strategy
                      </div>
                      <p className="text-[13px] leading-relaxed text-zinc-400">
                        Trace the 4-step blueprint on paper with a tiny example first, then implement from memory on LeetCode or GFG below.
                      </p>
                    </div>
                  )}

                  {/* Similar Pattern Problems Recommender */}
                  {(() => {
                    const similar = ALL_A2Z_PROBLEMS.filter(
                      (p) => p.id !== problem.id && p.pattern === problem.pattern
                    ).slice(0, 3);
                    if (!similar.length) return null;
                    return (
                      <div className="space-y-2">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                          Similar Pattern Cluster ({problem.pattern})
                        </div>
                        <div className="space-y-1.5">
                          {similar.map((sp) => (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => onSelectProblem?.(sp)}
                              className="w-full flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-[#10131a] px-3 py-2 text-left text-xs hover:border-sky-400/40 transition-colors"
                            >
                              <span className="text-zinc-200 font-semibold truncate">{sp.title}</span>
                              <span className={`shrink-0 font-mono text-[10px] ${sp.difficulty === 'Easy' ? 'text-emerald-400' : sp.difficulty === 'Hard' ? 'text-rose-400' : 'text-amber-400'}`}>
                                {sp.difficulty}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Practice Links */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      Practice Online
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      <a
                        href={`https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#10131a] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-white/[0.2] transition-colors"
                      >
                        <span>TakeUForward Official A2Z Sheet</span>
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                      </a>
                      <a
                        href={problem.leetcodeSearch}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#10131a] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-amber-400/40 hover:text-amber-200 transition-colors"
                      >
                        <span>Solve on LeetCode</span>
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                      </a>
                      <a
                        href={problem.gfgSearch}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#10131a] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-emerald-400/40 hover:text-emerald-200 transition-colors"
                      >
                        <span>Solve on GeeksforGeeks</span>
                        <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
                      </a>
                    </div>
                  </div>

                  {/* Pattern Trigger Words */}
                  {stepMeta && (
                    <div className="space-y-2.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                        Interview Spotter Clues ({stepMeta.title})
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {stepMeta.triggers.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            “{t}”
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Personal Notes */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="ws-note" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        <FileText className="h-3.5 w-3.5" /> Personal Notes
                      </label>
                      <span className="font-mono text-[10px] text-zinc-600">Saved locally</span>
                    </div>
                    <textarea
                      id="ws-note"
                      rows={6}
                      value={draftNote}
                      onChange={(e) => {
                        setDraftNote(e.target.value);
                        onSaveNote(problem.id, e.target.value);
                      }}
                      placeholder="Write your own intuition, tricky test case, or time taken..."
                      className="w-full rounded-xl border border-white/[0.08] bg-[#06070b] p-3.5 text-[13px] leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none resize-none"
                    />
                  </div>
                </aside>
              </div>
            </div>

            {/* Footer Prev / Next Stepping */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0c0f16] px-4 sm:px-6 py-2.5 text-xs">
              <button
                type="button"
                disabled={!prevProb}
                onClick={() => prevProb && onSelectProblem?.(prevProb)}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-medium text-zinc-300 hover:bg-white/[0.06] disabled:opacity-30 transition-colors max-w-[44%]"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{prevProb ? prevProb.title : 'Start of Sheet'}</span>
              </button>
              <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
                {idx + 1} / {ALL_A2Z_PROBLEMS.length}
              </span>
              <button
                type="button"
                disabled={!nextProb}
                onClick={() => nextProb && onSelectProblem?.(nextProb)}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-medium text-zinc-300 hover:bg-white/[0.06] disabled:opacity-30 transition-colors max-w-[44%]"
              >
                <span className="truncate">{nextProb ? nextProb.title : 'End of Sheet'}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
