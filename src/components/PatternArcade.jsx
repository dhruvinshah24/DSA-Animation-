import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Timer,
  Flame,
  Play,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import { ALL_A2Z_PROBLEMS } from '../data/a2zCatalog';
import { buildArcadeQuestion } from '../data/patternArcadeData';
import { DIFFICULTY_STYLES } from '../data/problems';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

const TIMER_SECONDS = 15;

export function PatternArcade({ progress, onRecordResult, onLaunchViz, onOpenProblemDrawer }) {
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [streak, setStreak] = useState(0);
  const [sessionRight, setSessionRight] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [picked, setPicked] = useState(null);
  const [timedOut, setTimedOut] = useState(false);
  const [question, setQuestion] = useState(() => {
    const idx = Math.floor(Math.random() * ALL_A2Z_PROBLEMS.length);
    return buildArcadeQuestion(ALL_A2Z_PROBLEMS[idx]);
  });

  const answered = picked !== null || timedOut;
  const isCorrect = picked === question.answer;
  const stats = progress?.arcadeStats || { bestStreak: 0, totalCorrect: 0, totalPlayed: 0 };

  const loadNext = useCallback(() => {
    const pool = ALL_A2Z_PROBLEMS;
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && next.id === question.problem.id) {
      next = pool[(pool.indexOf(next) + 7) % pool.length];
    }
    setQuestion(buildArcadeQuestion(next));
    setPicked(null);
    setTimedOut(false);
    setTimeLeft(TIMER_SECONDS);
  }, [question.problem.id]);

  const handleAnswer = useCallback(
    (opt) => {
      if (answered) return;
      const ok = opt === question.answer;
      setPicked(opt);
      setSessionTotal((t) => t + 1);

      if (ok) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setSessionRight((r) => r + 1);
        const bonus = Math.min(30, nextStreak * 5);
        sfx.success();
        if (nextStreak % 3 === 0) fireCelebration(false);
        onRecordResult?.({
          key: `arcade:${question.problem.id}`,
          type: 'arcade',
          title: question.problem.title,
          subtitle: `Pattern: ${question.answer}`,
          correct: true,
          xpDelta: 15 + bonus,
          nextStreak,
          problemId: question.problem.id,
          vizId: question.problem.vizId || null,
          moduleId: question.problem.moduleId || null,
        });
      } else {
        setStreak(0);
        sfx.error();
        onRecordResult?.({
          key: `arcade:${question.problem.id}`,
          type: 'arcade',
          title: question.problem.title,
          subtitle: `Missed pattern: ${question.answer}`,
          correct: false,
          xpDelta: 0,
          nextStreak: 0,
          problemId: question.problem.id,
          vizId: question.problem.vizId || null,
          moduleId: question.problem.moduleId || null,
        });
      }
    },
    [answered, question, streak, onRecordResult]
  );

  // 15-second optional countdown timer
  useEffect(() => {
    if (!timerEnabled || answered) return;
    if (timeLeft <= 0) {
      setTimedOut(true);
      setStreak(0);
      setSessionTotal((t) => t + 1);
      sfx.error();
      onRecordResult?.({
        key: `arcade:${question.problem.id}`,
        type: 'arcade',
        title: question.problem.title,
        subtitle: `Timed out · ${question.answer}`,
        correct: false,
        xpDelta: 0,
        nextStreak: 0,
        problemId: question.problem.id,
        vizId: question.problem.vizId || null,
        moduleId: question.problem.moduleId || null,
      });
      return;
    }
    const id = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [timerEnabled, answered, timeLeft, question, onRecordResult]);

  // Keyboard shortcuts: 1-4 pick option, Enter/N next, T toggle timer
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (['1', '2', '3', '4'].includes(e.key) && !answered) {
        const opt = question.options[Number(e.key) - 1];
        if (opt) handleAnswer(opt);
      } else if ((e.key === 'Enter' || e.key.toLowerCase() === 'n') && answered) {
        e.preventDefault();
        loadNext();
      } else if (e.key.toLowerCase() === 't') {
        setTimerEnabled((v) => !v);
        setTimeLeft(TIMER_SECONDS);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answered, question.options, handleAnswer, loadNext]);

  const timerPct = Math.max(0, Math.min(100, (timeLeft / TIMER_SECONDS) * 100));
  const timerColor =
    timeLeft <= 3 ? 'bg-rose-500' : timeLeft <= 6 ? 'bg-amber-400' : 'bg-cyan-400';

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-5">
      {/* Arcade Header & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
            <Zap className="h-4 w-4 text-cyan-400" /> Pattern Recognition Arcade
            <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
              397 A2Z Pool
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Spot the winning pattern from constraints before coding. Keys: <kbd className="rounded bg-white/[0.07] px-1 font-mono text-[10px]">1–4</kbd> answer · <kbd className="rounded bg-white/[0.07] px-1 font-mono text-[10px]">Enter</kbd> next · <kbd className="rounded bg-white/[0.07] px-1 font-mono text-[10px]">T</kbd> timer
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-amber-200 font-bold">
            <Flame className={`h-3.5 w-3.5 ${streak >= 3 ? 'text-orange-400 animate-pulse' : 'text-amber-400'}`} />
            {streak}x
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0b0e14] px-2.5 py-1 text-zinc-300">
            <Trophy className="h-3.5 w-3.5 text-emerald-400" />
            Best {Math.max(stats.bestStreak || 0, streak)}
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#0b0e14] px-2.5 py-1 text-zinc-300">
            {sessionRight}/{sessionTotal}
          </div>
          <button
            type="button"
            onClick={() => {
              setTimerEnabled((v) => !v);
              setTimeLeft(TIMER_SECONDS);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-bold transition-colors ${
              timerEnabled
                ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                : 'border-white/[0.08] bg-[#0b0e14] text-zinc-500'
            }`}
          >
            <Timer className="h-3.5 w-3.5" />
            {timerEnabled ? `${timeLeft}s` : 'Timer Off'}
          </button>
        </div>
      </div>

      {/* Countdown bar */}
      {timerEnabled && (
        <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className={`h-full rounded-full transition-colors ${timerColor}`}
            animate={{ width: `${timerPct}%` }}
            transition={{ duration: 0.35, ease: 'linear' }}
          />
        </div>
      )}

      {/* Problem Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.problem.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="rounded-2xl border border-white/[0.09] bg-[#070a11] p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-400">
              Step {question.problem.stepNum} · {question.problem.sectionName}
            </span>
            <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${DIFFICULTY_STYLES[question.problem.difficulty]}`}>
              {question.problem.difficulty}
            </span>
            {question.problem.vizId && (
              <span className="rounded-md border border-violet-400/35 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-200">
                HAS ANIMATION
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            {question.problem.title}
          </h3>

          {/* Constraint Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-zinc-500">Constraints:</span>
            {question.badges.map((b) => (
              <span
                key={b}
                className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200"
              >
                {b}
              </span>
            ))}
          </div>

          {/* 4 Candidate Pattern Choices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {question.options.map((opt, idx) => {
              const isPicked = picked === opt;
              const isAns = opt === question.answer;
              let cls =
                'border-white/[0.1] bg-[#10131a] text-zinc-200 hover:border-cyan-400/50 hover:bg-cyan-500/[0.08]';
              if (answered) {
                if (isAns) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                else if (isPicked && !isAns) cls = 'border-rose-400 bg-rose-500/20 text-rose-100';
                else cls = 'border-white/[0.06] bg-[#0c0f16] text-zinc-500 opacity-70';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={answered}
                  onClick={() => handleAnswer(opt)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/[0.07] font-mono text-[10px] text-zinc-400">
                      {idx + 1}
                    </span>
                    <span className="truncate">{opt}</span>
                  </span>
                  {answered && isAns && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                  {answered && isPicked && !isAns && <XCircle className="h-4 w-4 shrink-0 text-rose-400" />}
                </button>
              );
            })}
          </div>

          {/* Constraint Clue Reveal */}
          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl border p-4 space-y-3 ${
                  isCorrect
                    ? 'border-emerald-400/35 bg-emerald-500/10'
                    : 'border-rose-400/35 bg-rose-500/10'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Lightbulb className={`h-4 w-4 ${isCorrect ? 'text-emerald-400' : 'text-amber-400'}`} />
                    {isCorrect
                      ? `Spot on! +${15 + Math.min(30, streak * 5)} XP`
                      : timedOut
                      ? `Time’s up! Pattern: ${question.answer}`
                      : `Logged to Brain Warmup · Pattern: ${question.answer}`}
                  </div>
                </div>

                <p className="text-[13px] text-zinc-200 leading-relaxed">
                  <strong className="text-cyan-300">Constraint Clue:</strong> {question.clueInfo.clue}
                </p>

                {question.clueInfo.problemHint && (
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <strong className="text-zinc-200">Key Hint:</strong> {question.clueInfo.problemHint}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={loadNext}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#090b10] hover:bg-zinc-200 transition-colors"
                  >
                    Next Problem <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {question.problem.vizId && onLaunchViz && (
                    <button
                      type="button"
                      onClick={() => onLaunchViz('studio', question.problem.moduleId, question.problem.vizId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-3.5 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" /> Launch Animated Visualizer
                    </button>
                  )}
                  {onOpenProblemDrawer && (
                    <button
                      type="button"
                      onClick={() => onOpenProblemDrawer(question.problem)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] transition-colors"
                    >
                      <BookOpen className="h-3.5 w-3.5" /> Study Blueprint
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Bottom quick reset */}
      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>Lifetime Arcade accuracy: {stats.totalPlayed ? Math.round(((stats.totalCorrect || 0) / stats.totalPlayed) * 100) : 0}% ({stats.totalCorrect || 0}/{stats.totalPlayed || 0})</span>
        <button
          type="button"
          onClick={() => {
            setSessionRight(0);
            setSessionTotal(0);
            setStreak(0);
            loadNext();
          }}
          className="inline-flex items-center gap-1 hover:text-zinc-300 transition-colors"
        >
          <RotateCcw className="h-3 w-3" /> Reset Session
        </button>
      </div>
    </section>
  );
}
