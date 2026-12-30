import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  CheckCircle2,
  Code2,
  Lightbulb,
  Copy,
  Check,
  Terminal,
  SlidersHorizontal,
  Brain,
  Share2,
} from 'lucide-react';
import { PROBLEMS, DIFFICULTY_STYLES } from '../data/problems';
import { buildTrace } from '../engine/getTrace';
import { usePlayback } from '../hooks/usePlayback';
import { ArrayBarVisualizer } from './visualizers/ArrayBarVisualizer';
import { ArrayCellsVisualizer, KokoVisualizer } from './visualizers/ArrayCellsVisualizer';
import {
  StackBracketsVisualizer,
  MonotonicNGEVisualizer,
  LRUVisualizer,
} from './visualizers/StackQueueVisualizer';
import {
  DigitsVisualizer,
  GcdVisualizer,
  LinkedListReverseVisualizer,
  LinkedListCycleVisualizer,
  TreeTraversalVisualizer,
  DPStairsVisualizer,
} from './visualizers/ExtraVisualizers';
import { SlidingWindowVisualizer } from './visualizers/ExtraPlaygrounds';
import { RainwaterVisualizer, LCSGridVisualizer } from './visualizers/ShowcaseVisualizers';
import { ContainerWaterVisualizer } from './visualizers/MoreShowcases';
import { RottenOrangesVisualizer, MergeIntervalsVisualizer } from './visualizers/GraphIntervalVisualizers';
import {
  SingleXorVisualizer,
  BitmaskSubsetsVisualizer,
  NMeetingsVisualizer,
  LRUOpsVisualizer,
  LCAVisualizer,
  BSTValidateVisualizer,
} from './visualizers/AdvancedPillarsA';
import {
  DijkstraVisualizer,
  KahnVisualizer,
  DSUVisualizer,
  KnapsackFullVisualizer,
  TrieVisualizer,
  KMPVisualizer,
} from './visualizers/AdvancedPillarsB';
import { HighlightedCode } from '../utils/syntaxHighlight';
import { sfx } from '../utils/soundFx';
import { AhaSliderPanel } from './AhaSliderPanel';

function formatInputToText(problem, input) {
  if (problem.inputType === 'array' || problem.inputType === 'array-target') {
    return (input?.arr || []).join(', ');
  }
  if (problem.inputType === 'string' || problem.inputType === 'pair-string') return input?.str || '';
  if (problem.inputType === 'single-number') return String(input?.n ?? '');
  if (problem.inputType === 'pair-number') return `${input?.a ?? 48}, ${input?.b ?? 18}`;
  return '';
}

function renderVisualizer(problem, step) {
  switch (problem.visualizer) {
    case 'sort':
      return <ArrayBarVisualizer step={step} />;
    case 'array-cells':
    case 'array-hash':
      return <ArrayCellsVisualizer step={step} />;
    case 'koko':
      return <KokoVisualizer step={step} />;
    case 'stack-brackets':
      return <StackBracketsVisualizer step={step} />;
    case 'stack-nge':
      return <MonotonicNGEVisualizer step={step} />;
    case 'lru-demo':
      return <LRUVisualizer step={step} />;
    case 'digits':
      return <DigitsVisualizer step={step} />;
    case 'gcd':
      return <GcdVisualizer step={step} />;
    case 'linked-list-reverse':
      return <LinkedListReverseVisualizer step={step} />;
    case 'linked-list-cycle':
      return <LinkedListCycleVisualizer step={step} />;
    case 'tree-traversal':
      return <TreeTraversalVisualizer step={step} />;
    case 'dp-stairs':
      return <DPStairsVisualizer step={step} />;
    case 'dp-knapsack':
      return <KnapsackFullVisualizer step={step} />;
    case 'sliding-window':
      return <SlidingWindowVisualizer step={step} />;
    case 'rainwater':
      return <RainwaterVisualizer step={step} />;
    case 'lcs-grid':
      return <LCSGridVisualizer step={step} />;
    case 'container-water':
      return <ContainerWaterVisualizer step={step} />;
    case 'rotten-oranges':
      return <RottenOrangesVisualizer step={step} />;
    case 'merge-intervals':
      return <MergeIntervalsVisualizer step={step} />;
    case 'single-xor':
      return <SingleXorVisualizer step={step} />;
    case 'bitmask-subsets':
      return <BitmaskSubsetsVisualizer step={step} />;
    case 'n-meetings':
      return <NMeetingsVisualizer step={step} />;
    case 'lru-ops':
      return <LRUOpsVisualizer step={step} />;
    case 'tree-lca':
      return <LCAVisualizer step={step} />;
    case 'bst-validate':
      return <BSTValidateVisualizer step={step} />;
    case 'dijkstra':
      return <DijkstraVisualizer step={step} />;
    case 'kahn-topo':
      return <KahnVisualizer step={step} />;
    case 'dsu-union-find':
      return <DSUVisualizer step={step} />;
    case 'trie-ops':
      return <TrieVisualizer step={step} />;
    case 'kmp-lps':
      return <KMPVisualizer step={step} />;
    default:
      return <ArrayCellsVisualizer step={step} />;
  }
}

export function ProblemStage({
  module,
  problemId,
  onSelectProblem,
  progress,
  onToggleProblem,
}) {
  const problem = PROBLEMS[problemId] || PROBLEMS[module.problemIds[0]];
  const [inputState, setInputState] = useState(problem.defaultInput);
  const [rawText, setRawText] = useState(() => formatInputToText(problem, problem.defaultInput));
  const [targetText, setTargetText] = useState(() => String(problem.defaultInput?.target ?? ''));
  const [inputError, setInputError] = useState('');
  const [lang, setLang] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      return ['cpp', 'java', 'python'].includes(q) ? q : 'cpp';
    } catch {
      return 'cpp';
    }
  });
  const [rightTab, setRightTab] = useState('code');
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [predictMode, setPredictMode] = useState(false);
  const [pickedChoice, setPickedChoice] = useState(null);
  const activeLineRef = useRef(null);

  // Sync defaults when switching problem
  useEffect(() => {
    setInputState(problem.defaultInput);
    setRawText(formatInputToText(problem, problem.defaultInput));
    setTargetText(String(problem.defaultInput?.target ?? ''));
    setInputError('');
    setPickedChoice(null);
  }, [problem]);

  // Keep shareable URL query params updated
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('view', 'studio');
      url.searchParams.set('module', problem.moduleId || module.id);
      url.searchParams.set('problem', problem.id);
      url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }, [problem.id, problem.moduleId, module.id, lang]);

  const trace = useMemo(() => buildTrace(problem, inputState), [problem, inputState]);

  const handleFinish = useCallback(() => {
    onToggleProblem(problem.id, problem.difficulty, true);
  }, [problem.id, problem.difficulty, onToggleProblem]);

  const playback = usePlayback(trace.length, { onReachEnd: handleFinish });
  const currentStep = trace[playback.stepIndex] || trace[0];

  // Clear prediction choice whenever step moves
  useEffect(() => {
    setPickedChoice(null);
  }, [playback.stepIndex]);

  // Smart fallback prediction prompt for any step in sorting/array visualizers
  const activeDecision = useMemo(() => {
    if (!predictMode || !currentStep || currentStep.isDone) return null;
    if (
      currentStep.decision &&
      typeof currentStep.decision === 'object' &&
      Array.isArray(currentStep.decision.options)
    ) {
      return currentStep.decision;
    }
    if (currentStep.decision === 'pick' || currentStep.decision === 'skip') {
      const ans = currentStep.decision === 'pick' ? 'Pick item' : 'Skip item';
      return {
        question: 'For this DP cell (i, w), should we pick or skip the current item?',
        options: ['Pick item', 'Skip item'],
        answer: ans,
        reason: currentStep.message,
      };
    }
    if (currentStep.swapping?.length === 2 && playback.stepIndex > 0) {
      return {
        question: 'On this highlighted pair, what operation happens?',
        options: ['Swap / Shift values', 'Skip & keep order', 'Return immediately'],
        answer: 'Swap / Shift values',
        reason: 'The highlighted elements are out of order, so the algorithm swaps/shifts them to restore the invariant.',
      };
    }
    if (currentStep.comparing?.length === 2 && playback.stepIndex % 2 === 1) {
      return {
        question: 'What is the algorithm doing at this step?',
        options: ['Comparing two elements', 'Allocating a new array', 'Exiting the loop'],
        answer: 'Comparing two elements',
        reason: 'Amber bars mark an active comparison used to decide the next swap or boundary move.',
      };
    }
    return null;
  }, [predictMode, currentStep, playback.stepIndex]);

  // Auto-pause on Predict Mode decision prompts so the learner can answer
  useEffect(() => {
    if (predictMode && activeDecision && !pickedChoice && playback.isPlaying) {
      playback.pause();
    }
  }, [predictMode, activeDecision, pickedChoice, playback.isPlaying, playback.pause]);

  const handleShareLink = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const isMastered = Boolean(progress.problems[problem.id]);
  const codeLines = (problem.code[lang] || problem.code.cpp).split('\n');
  const rawActiveLine = currentStep?.activeLine?.[lang] ?? -1;
  const activeLineIdx =
    rawActiveLine >= 0 ? Math.min(rawActiveLine, codeLines.length - 1) : -1;

  // Keep the currently executing line smoothly visible in long functions
  useEffect(() => {
    if (rightTab === 'code' && activeLineIdx >= 0 && activeLineRef.current) {
      activeLineRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeLineIdx, rightTab, lang]);

  const applyCustomInput = (e) => {
    e.preventDefault();
    setInputError('');
    try {
      if (problem.inputType === 'array' || problem.inputType === 'array-target') {
        const nums = rawText
          .split(/[,\s]+/)
          .filter(Boolean)
          .map(Number);
        if (!nums.length || nums.some((n) => !Number.isFinite(n))) {
          setInputError('Enter valid comma-separated numbers (e.g. 5, 2, 9, 1).');
          return;
        }
        if (problem.id === 'bitmask-subsets' && nums.length > 4) {
          setInputError('Please keep Power Set arrays to 4 items or fewer (max 16 subsets).');
          return;
        }
        if (nums.length > 12) {
          setInputError('Please keep arrays to 12 items or fewer for crisp animation.');
          return;
        }
        const next = { arr: nums };
        if (problem.inputType === 'array-target') {
          const t = Number(targetText);
          if (!Number.isFinite(t)) {
            setInputError('Enter a valid target number.');
            return;
          }
          next.target = t;
        }
        setInputState(next);
      } else if (problem.inputType === 'pair-string') {
        const parts = rawText.split(',').map((s) => s.trim().toLowerCase().replace(/[^a-z0-9]/g, '')).filter(Boolean);
        if (parts.length < 2) {
          setInputError(
            problem.id === 'kmp-lps'
              ? 'Enter text and pattern separated by a comma (e.g. ababcabcabababd, ababd).'
              : 'Enter two words separated by a comma (e.g. abcde, ace).'
          );
          return;
        }
        const maxA = problem.id === 'kmp-lps' ? 20 : 7;
        const maxB = problem.id === 'kmp-lps' ? 10 : 7;
        setInputState({ str: `${parts[0].slice(0, maxA)}, ${parts[1].slice(0, maxB)}` });
      } else if (problem.inputType === 'string') {
        const cleaned =
          problem.id === 'valid-parentheses'
            ? rawText.replace(/[^()[\]{}]/g, '')
            : problem.id === 'trie-ops'
            ? rawText.toLowerCase().replace(/[^a-z]/g, '')
            : rawText.trim();
        if (!cleaned) {
          setInputError(
            problem.id === 'valid-parentheses'
              ? 'Enter bracket characters like {[()]} or ([)]'
              : problem.id === 'trie-ops'
              ? 'Enter lowercase letters only (e.g. app, apple, axe).'
              : 'Enter a non-empty string like abcabcbb'
          );
          return;
        }
        setInputState({ str: cleaned.slice(0, problem.id === 'trie-ops' ? 10 : 14) });
      } else if (problem.inputType === 'single-number') {
        const n = Math.floor(Number(rawText));
        if (!Number.isFinite(n)) {
          setInputError('Enter a valid integer.');
          return;
        }
        setInputState({ n });
      } else if (problem.inputType === 'pair-number') {
        const pair = rawText
          .split(/[,\s]+/)
          .filter(Boolean)
          .map(Number);
        if (pair.length < 2 || pair.some((n) => !Number.isFinite(n) || n <= 0)) {
          setInputError('Enter two positive integers like 48, 18.');
          return;
        }
        setInputState({ a: pair[0], b: pair[1] });
      }
    } catch {
      setInputError('Could not parse input. Please try again.');
    }
  };

  const applyPreset = (preset) => {
    setInputError('');
    setInputState(preset.value);
    setRawText(formatInputToText(problem, preset.value));
    if (preset.value?.target !== undefined) setTargetText(String(preset.value.target));
  };

  const handleCopyCode = () => {
    try {
      navigator.clipboard.writeText(problem.code[lang] || problem.code.cpp);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <motion.div
      key={problem.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      {/* Problem Selector Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {module.problemIds.map((pid) => {
          const p = PROBLEMS[pid];
          if (!p) return null;
          const active = p.id === problem.id;
          const done = Boolean(progress.problems[pid]);
          return (
            <button
              key={pid}
              type="button"
              onClick={() => onSelectProblem(pid)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? 'bg-slate-800 border-cyan-400/60 text-white shadow-sm shadow-cyan-500/15'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <span>{p.title}</span>
              <span
                className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
                  DIFFICULTY_STYLES[p.difficulty]
                }`}
              >
                {p.difficulty}
              </span>
              {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Main Split-Pane Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.28fr_0.72fr] gap-5 items-start">
        {/* LEFT PANE: Visualizer + Controls + Variables */}
        <div className="space-y-4">
          <div className="glass-card rounded-3xl p-4 sm:p-5 space-y-4">
            {/* Problem Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-extrabold text-white tracking-tight">
                    {problem.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      DIFFICULTY_STYLES[problem.difficulty]
                    }`}
                  >
                    {problem.difficulty}
                  </span>
                  <span className="rounded-full bg-slate-800/90 border border-slate-700 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                    {problem.tag}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPredictMode((m) => !m);
                    setPickedChoice(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                    predictMode
                      ? 'bg-violet-500/20 border-violet-400/60 text-violet-200'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                  title="Pause at key decisions and test your intuition"
                >
                  <Brain className="h-3.5 w-3.5" />
                  {predictMode ? 'Predict: ON' : 'Predict Mode'}
                </button>
                <button
                  type="button"
                  onClick={handleShareLink}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
                  title="Copy shareable deep link"
                >
                  {shared ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
                  {shared ? 'Link Copied' : 'Share'}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleProblem(problem.id, problem.difficulty)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                    isMastered
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <CheckCircle2 className={`h-3.5 w-3.5 ${isMastered ? 'text-emerald-400' : 'text-slate-400'}`} />
                  {isMastered ? 'Mastered' : 'Mark Done'}
                </button>
              </div>
            </div>

            {/* Presets + Custom Input */}
            {(problem.presets?.length > 0 || problem.inputType !== 'none') && (
              <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1 inline-flex items-center gap-1">
                    <SlidersHorizontal className="h-3 w-3" /> Presets:
                  </span>
                  {problem.presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {problem.inputType !== 'none' && (
                  <form onSubmit={applyCustomInput} className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={rawText}
                      onChange={(e) => setRawText(e.target.value)}
                      placeholder="Custom input..."
                      className="flex-1 min-w-[160px] rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-1.5 font-mono text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                    {problem.inputType === 'array-target' && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono text-slate-400">
                          {problem.id === 'koko-bananas' ? 'h=' : 'target='}
                        </span>
                        <input
                          type="number"
                          value={targetText}
                          onChange={(e) => setTargetText(e.target.value)}
                          className="w-20 rounded-xl border border-slate-700 bg-slate-950/90 px-2.5 py-1.5 font-mono text-xs text-white focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    )}
                    <button
                      type="submit"
                      className="rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-3.5 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30 transition-colors"
                    >
                      Load Input
                    </button>
                  </form>
                )}
                {inputError && <p className="text-[11px] text-rose-400 font-medium">{inputError}</p>}
              </div>
            )}

            {/* Animated Dry-Run Canvas */}
            <div className="pt-1">{renderVisualizer(problem, currentStep)}</div>

            {/* Predict-the-Next-Step Interactive Card */}
            {activeDecision && (
              <div className="rounded-2xl border border-violet-400/40 bg-violet-500/10 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-violet-200">
                  <Brain className="h-4 w-4" /> Predict the Step: {activeDecision.question}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeDecision.options.map((opt) => {
                    const isSel = pickedChoice === opt;
                    const isAns = opt === activeDecision.answer;
                    let cls = 'border-white/15 bg-slate-950/70 text-slate-200 hover:border-violet-400';
                    if (pickedChoice) {
                      if (isAns) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                      else if (isSel) cls = 'border-rose-400 bg-rose-500/20 text-rose-100';
                      else cls = 'border-white/10 bg-slate-950/40 text-slate-500';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (pickedChoice) return;
                          setPickedChoice(opt);
                          if (opt === activeDecision.answer) sfx.success();
                          else sfx.error();
                        }}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {pickedChoice && (
                  <p className="text-xs text-slate-200 leading-relaxed">
                    <strong>{pickedChoice === activeDecision.answer ? 'Correct! ' : `Answer: ${activeDecision.answer}. `}</strong>
                    {activeDecision.reason}
                  </p>
                )}
              </div>
            )}

            {/* Step Narration Banner */}
            <div
              className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-colors ${
                currentStep?.isDone
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-cyan-500/25 bg-cyan-500/5 text-slate-100'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="leading-relaxed">{currentStep?.message || 'Press Play or Step Forward to start!'}</p>
                <span className="shrink-0 font-mono text-[11px] font-bold text-slate-400 mt-0.5">
                  {playback.stepIndex + 1}/{trace.length}
                </span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3.5">
              {/* Scrubber */}
              <input
                type="range"
                min={0}
                max={Math.max(0, trace.length - 1)}
                value={playback.stepIndex}
                onChange={(e) => playback.jumpTo(Number(e.target.value))}
                className="speed-slider w-full cursor-pointer"
                aria-label="Step timeline scrubber"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={playback.reset}
                    className="rounded-xl border border-slate-700 bg-slate-950 p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    title="Reset"
                    aria-label="Reset animation"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { sfx.step(); playback.stepBack(); }}
                    disabled={playback.isAtStart}
                    className="rounded-xl border border-slate-700 bg-slate-950 p-2 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 transition-colors"
                    title="Step Back (←)"
                    aria-label="Step back"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={playback.togglePlay}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20"
                  >
                    {playback.isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        {playback.isAtEnd ? 'Replay' : 'Play'}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => { sfx.step(); playback.stepForward(); }}
                    disabled={playback.isAtEnd}
                    className="rounded-xl border border-slate-700 bg-slate-950 p-2 text-slate-300 hover:bg-slate-800 hover:text-white disabled:opacity-40 transition-colors"
                    title="Step Forward (→)"
                    aria-label="Step forward"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                </div>

                {/* Speed Slider */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400 font-medium">Speed</span>
                  <input
                    type="range"
                    min={0.5}
                    max={2}
                    step={0.25}
                    value={playback.speed}
                    onChange={(e) => playback.setSpeed(Number(e.target.value))}
                    className="speed-slider w-24"
                    aria-label="Playback speed"
                  />
                  <span className="font-mono font-bold text-cyan-300 w-9 text-right">
                    {playback.speed}x
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Brute -> Better -> Optimal "Aha!" Slider (12 flagship problems) */}
          <AhaSliderPanel problemId={problem.id} />

          {/* Variables & State Watch Panel */}
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="h-4 w-4 text-amber-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Variables & State Watch
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(currentStep?.vars || {}).map(([key, val]) => (
                <motion.div
                  key={key}
                  layout
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/80 px-3 py-1.5 font-mono text-xs"
                >
                  <span className="text-slate-400">{key}</span>
                  <span className="text-slate-600">=</span>
                  <span className="font-bold text-cyan-300">{String(val)}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANE: Side-by-Side Code & "Why This Works" Intuition */}
        <div className="glass-card rounded-3xl overflow-hidden xl:sticky xl:top-[84px]">
          {/* Panel Tab Header */}
          <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/60 px-3 py-2.5">
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setRightTab('code')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  rightTab === 'code'
                    ? 'bg-slate-800 text-cyan-300 border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" /> Live Code
              </button>
              <button
                type="button"
                onClick={() => setRightTab('intuition')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  rightTab === 'intuition'
                    ? 'bg-slate-800 text-amber-300 border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" /> Why This Works
              </button>
            </div>

            {rightTab === 'code' && (
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {rightTab === 'code' ? (
              <motion.div
                key="code-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-3 sm:p-4 space-y-3"
              >
                {/* Language Switcher */}
                <div className="flex items-center gap-1.5">
                  {[
                    { id: 'cpp', label: 'C++' },
                    { id: 'java', label: 'Java' },
                    { id: 'python', label: 'Python' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLang(l.id)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold border transition-all ${
                        lang === l.id
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>

                {/* Synced Code Lines */}
                <div className="rounded-2xl border border-slate-800/90 bg-[#060911] py-2.5 overflow-x-auto">
                  <pre className="font-mono text-[12px] leading-6">
                    {codeLines.map((line, idx) => {
                      const isActive = idx === activeLineIdx;
                      return (
                        <div
                          key={idx}
                          ref={isActive ? activeLineRef : null}
                          className={`flex px-3 transition-colors duration-150 ${
                            isActive
                              ? 'code-line-active text-cyan-100 font-semibold'
                              : 'border-l-2 border-transparent text-slate-300'
                          }`}
                        >
                          <span className="w-7 shrink-0 select-none text-right pr-3 text-slate-600">
                            {idx + 1}
                          </span>
                          <code className="whitespace-pre">
                            <HighlightedCode code={line || ' '} />
                          </code>
                        </div>
                      );
                    })}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>Glowing cyan line executes in sync with the canvas.</span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <kbd className="kbd-pill">Space</kbd>
                    <kbd className="kbd-pill">←</kbd>
                    <kbd className="kbd-pill">→</kbd>
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="intuition-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 space-y-3"
              >
                <p className="text-xs text-slate-400">
                  Think like an interviewer — evolve from <strong className="text-slate-200">Brute Force</strong> to <strong className="text-emerald-300">Optimal</strong>:
                </p>
                {problem.intuition.map((item, idx) => {
                  const badge =
                    item.stage === 'Optimal'
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                      : item.stage === 'Better'
                      ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                      : 'bg-rose-500/20 border-rose-400/40 text-rose-300';
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3.5 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${badge}`}>
                          {item.stage}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {item.complexity}
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-white">{item.title}</h5>
                      <p className="text-xs leading-relaxed text-slate-300">{item.summary}</p>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
