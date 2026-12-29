import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bug,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldAlert,
  Crosshair,
  FlaskConical,
  Wrench,
} from 'lucide-react';
import { BUG_BOSSES } from '../data/bugBosses';
import { DIFFICULTY_STYLES } from '../data/problems';
import { HighlightedCode } from '../utils/syntaxHighlight';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

const LANG_LABEL = { cpp: 'C++', java: 'Java', python: 'Python' };

export function BugHunter({ progress, initialBossId = null, onRecordResult }) {
  const [langFilter, setLangFilter] = useState('all');
  const [attackMode, setAttackMode] = useState('line'); // 'line' | 'test'
  const [bossIdx, setBossIdx] = useState(() => {
    if (initialBossId) {
      const i = BUG_BOSSES.findIndex((b) => b.id === initialBossId);
      if (i >= 0) return i;
    }
    return 0;
  });
  const [clickedLine, setClickedLine] = useState(null);
  const [pickedTest, setPickedTest] = useState(null);
  const [replayStep, setReplayStep] = useState(0);

  const defeated = progress?.defeatedBugs || {};
  const filtered = useMemo(
    () => (langFilter === 'all' ? BUG_BOSSES : BUG_BOSSES.filter((b) => b.lang === langFilter)),
    [langFilter]
  );

  useEffect(() => {
    if (initialBossId) {
      setLangFilter('all');
      const i = BUG_BOSSES.findIndex((b) => b.id === initialBossId);
      if (i >= 0) {
        setBossIdx(i);
        setClickedLine(null);
        setPickedTest(null);
        setReplayStep(0);
      }
    }
  }, [initialBossId]);

  const safeIdx = bossIdx % Math.max(1, filtered.length);
  const boss = filtered[safeIdx] || BUG_BOSSES[0];
  const defeatedCount = BUG_BOSSES.filter((b) => defeated[b.id]).length;

  const wonByLine = clickedLine === boss.bugLine;
  const wonByTest = pickedTest === boss.breakingInput;
  const bossDefeated = wonByLine || wonByTest;

  const resetRound = (nextIdx) => {
    setBossIdx(nextIdx);
    setClickedLine(null);
    setPickedTest(null);
    setReplayStep(0);
  };

  const handlePickLine = (i) => {
    if (bossDefeated) return;
    setClickedLine(i);
    if (i === boss.bugLine) {
      setReplayStep(1);
      sfx.success();
      fireCelebration(false);
      onRecordResult?.({
        key: `bug:${boss.id}`,
        type: 'bug',
        title: boss.title,
        subtitle: `${LANG_LABEL[boss.lang]} · ${boss.step}`,
        correct: true,
        xpDelta: defeated[boss.id] ? 10 : 35,
        bugId: boss.id,
      });
    } else {
      sfx.error();
      onRecordResult?.({
        key: `bug:${boss.id}`,
        type: 'bug',
        title: boss.title,
        subtitle: `Missed bug line · ${LANG_LABEL[boss.lang]}`,
        correct: false,
        xpDelta: 0,
        bugId: boss.id,
      });
    }
  };

  const handlePickTest = (opt) => {
    if (bossDefeated) return;
    setPickedTest(opt);
    if (opt === boss.breakingInput) {
      setReplayStep(1);
      sfx.success();
      fireCelebration(false);
      onRecordResult?.({
        key: `bug:${boss.id}`,
        type: 'bug',
        title: boss.title,
        subtitle: `${LANG_LABEL[boss.lang]} · ${boss.step}`,
        correct: true,
        xpDelta: defeated[boss.id] ? 10 : 35,
        bugId: boss.id,
      });
    } else {
      sfx.error();
      onRecordResult?.({
        key: `bug:${boss.id}`,
        type: 'bug',
        title: boss.title,
        subtitle: `Missed breaking case · ${LANG_LABEL[boss.lang]}`,
        correct: false,
        xpDelta: 0,
        bugId: boss.id,
      });
    }
  };

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
            <Bug className="h-4 w-4 text-rose-400" /> “Break the Code” Edge-Case Boss Fights
            <span className="rounded-full border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
              {defeatedCount}/{BUG_BOSSES.length} Defeated
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Defeat each Striver A2Z trap by clicking the <strong className="text-zinc-200">buggy line</strong> OR picking the <strong className="text-zinc-200">breaking test case</strong>.
          </p>
        </div>

        {/* Language filter */}
        <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0b0e14] p-0.5 text-[11px] font-mono">
          {['all', 'cpp', 'java', 'python'].map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLangFilter(l);
                resetRound(0);
              }}
              className={`rounded-md px-2.5 py-1 font-bold transition-colors ${
                langFilter === l ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {l === 'all' ? 'All (15)' : LANG_LABEL[l]}
            </button>
          ))}
        </div>
      </div>

      {/* Boss HP Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-400 transition-all duration-500"
          style={{ width: `${Math.round((defeatedCount / BUG_BOSSES.length) * 100)}%` }}
        />
      </div>

      {/* Boss Title Strip + Attack Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0b0e14] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0" />
          <span className="font-mono text-xs text-zinc-500">
            Boss {safeIdx + 1}/{filtered.length}
          </span>
          <span className="text-sm font-bold text-white">{boss.title}</span>
          <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${DIFFICULTY_STYLES[boss.difficulty]}`}>
            {boss.difficulty}
          </span>
          <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">
            {LANG_LABEL[boss.lang]}
          </span>
          {defeated[boss.id] && (
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              <CheckCircle2 className="h-3 w-3" /> Defeated
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAttackMode('line')}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors ${
              attackMode === 'line'
                ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                : 'border-white/[0.08] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Crosshair className="h-3 w-3" /> Click Line
          </button>
          <button
            type="button"
            onClick={() => setAttackMode('test')}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors ${
              attackMode === 'test'
                ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                : 'border-white/[0.08] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <FlaskConical className="h-3 w-3" /> Break Test
          </button>
        </div>
      </div>

      {/* Code Block */}
      <div className="rounded-xl border border-white/[0.08] bg-[#06070b] py-2 overflow-x-auto">
        <pre className="font-mono text-[12.5px] leading-7">
          {boss.lines.map((line, i) => {
            const isClicked = clickedLine === i;
            const isTheBug = i === boss.bugLine;
            let cls = 'text-zinc-300 border-l-2 border-transparent';
            if (bossDefeated && isTheBug) cls = 'bg-emerald-500/15 text-emerald-200 border-l-2 border-emerald-400 font-semibold';
            else if (isClicked && !isTheBug) cls = 'bg-rose-500/15 text-rose-200 border-l-2 border-rose-400';
            else if (attackMode === 'line' && !bossDefeated) cls += ' hover:bg-white/[0.05] cursor-pointer';

            return (
              <button
                key={i}
                type="button"
                disabled={attackMode !== 'line' || bossDefeated}
                onClick={() => handlePickLine(i)}
                className={`w-full flex items-center text-left px-3 transition-colors disabled:cursor-default ${cls}`}
              >
                <span className="w-7 shrink-0 text-right pr-3 text-zinc-600 select-none">
                  {i + 1}
                </span>
                <code className="whitespace-pre flex-1"><HighlightedCode code={line} /></code>
                {bossDefeated && isTheBug && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 ml-2" />}
                {isClicked && !isTheBug && <XCircle className="h-4 w-4 text-rose-400 shrink-0 ml-2" />}
              </button>
            );
          })}
        </pre>
      </div>

      {/* Test Case Attack Picker */}
      {attackMode === 'test' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {boss.testOptions.map((opt) => {
            const isSel = pickedTest === opt;
            const isAns = opt === boss.breakingInput;
            let cls = 'border-white/[0.1] bg-[#0b0e14] text-zinc-200 hover:border-amber-400/50 hover:bg-amber-500/10';
            if (bossDefeated && isAns) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
            else if (isSel && !isAns) cls = 'border-rose-400 bg-rose-500/20 text-rose-100';

            return (
              <button
                key={opt}
                type="button"
                disabled={bossDefeated}
                onClick={() => handlePickTest(opt)}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 font-mono text-xs text-left transition-all ${cls}`}
              >
                <span className="truncate">{opt}</span>
                {bossDefeated && isAns && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                {isSel && !isAns && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Result & Animated Mini Dry-Run Reveal */}
      <AnimatePresence mode="wait">
        {(bossDefeated || clickedLine !== null || pickedTest !== null) && (
          <motion.div
            key={`${boss.id}-${bossDefeated ? 'win' : `${clickedLine}-${pickedTest}`}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl border p-4 space-y-3 text-[13px] ${
              bossDefeated
                ? 'border-emerald-400/35 bg-emerald-500/10'
                : 'border-amber-400/35 bg-amber-500/10'
            }`}
          >
            {bossDefeated ? (
              <>
                <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" /> Boss Defeated! Line {boss.bugLine + 1} · Killer input: <span className="font-mono text-white">{boss.breakingInput}</span>
                </div>
                <p className="text-zinc-200 leading-relaxed">{boss.why}</p>

                {/* Animated 3-Step Dry-Run Replay */}
                <div className="rounded-xl border border-white/[0.1] bg-[#070a11] p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      Animated Break Replay
                    </span>
                    <div className="flex items-center gap-1">
                      {boss.dryRun.map((d, idx) => (
                        <button
                          key={d.label}
                          type="button"
                          onClick={() => setReplayStep(idx)}
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                            replayStep === idx
                              ? idx === 1
                                ? 'bg-rose-500/25 text-rose-200 border border-rose-400/50'
                                : idx === 2
                                ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
                                : 'bg-sky-500/25 text-sky-200 border border-sky-400/50'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <motion.div
                    key={replayStep}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`rounded-lg border px-3 py-2 font-mono text-xs ${
                      replayStep === 1
                        ? 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                        : replayStep === 2
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-zinc-200'
                    }`}
                  >
                    {boss.dryRun[replayStep]?.state}
                  </motion.div>
                </div>

                {/* 1-Line Fix */}
                <div className="flex items-start gap-2 rounded-lg border border-emerald-400/30 bg-[#06070b] px-3 py-2 font-mono text-xs text-emerald-300">
                  <Wrench className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>{boss.fix}</span>
                </div>
              </>
            ) : (
              <div className="text-amber-200">
                <strong>Not quite!</strong> That {attackMode === 'line' ? 'line looks safe' : 'test case passes by luck'}. Check boundary conditions, sorting, overflow, or state resets — logged to Brain Warmup!
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prev / Next Boss Controls */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => resetRound((safeIdx - 1 + filtered.length) % filtered.length)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.09]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Previous Boss
        </button>
        <div className="hidden sm:flex items-center gap-1">
          {filtered.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => resetRound(i)}
              title={b.title}
              className={`h-2 w-2 rounded-full transition-all ${
                i === safeIdx
                  ? 'w-5 bg-rose-400'
                  : defeated[b.id]
                  ? 'bg-emerald-400/70'
                  : 'bg-white/[0.16] hover:bg-white/[0.35]'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => resetRound((safeIdx + 1) % filtered.length)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-zinc-200"
        >
          Next Boss <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
