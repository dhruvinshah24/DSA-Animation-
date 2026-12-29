import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Play,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { SQL_CHALLENGES } from '../data/sqlData';
import { DIFFICULTY_STYLES } from '../data/problems';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

const CATEGORIES = ['All', 'JOINs', 'GROUP BY / HAVING', 'Conditional Agg', 'Date Filtering', 'Subqueries / CTE', 'Window Functions'];

export function SqlArcade({ progress, initialSqlId = null, onRecordResult }) {
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState(() => {
    if (initialSqlId) {
      const i = SQL_CHALLENGES.findIndex((c) => c.id === initialSqlId);
      if (i >= 0) return i;
    }
    return 0;
  });
  const [stepIdx, setStepIdx] = useState(0);
  const [picked, setPicked] = useState(null);

  const solvedMap = progress?.sqlStats?.solved || {};
  const filtered = useMemo(
    () => (cat === 'All' ? SQL_CHALLENGES : SQL_CHALLENGES.filter((c) => c.category === cat)),
    [cat]
  );

  useEffect(() => {
    if (initialSqlId) {
      setCat('All');
      const i = SQL_CHALLENGES.findIndex((c) => c.id === initialSqlId);
      if (i >= 0) {
        setIdx(i);
        setStepIdx(0);
        setPicked(null);
      }
    }
  }, [initialSqlId]);

  const safeIdx = idx % Math.max(1, filtered.length);
  const ch = filtered[safeIdx] || SQL_CHALLENGES[0];
  const curStep = ch.steps[stepIdx] || ch.steps[0];
  const isCorrect = picked === ch.answerIndex;
  const solvedCount = SQL_CHALLENGES.filter((c) => solvedMap[c.id]).length;

  const goChallenge = (next) => {
    setIdx(next);
    setStepIdx(0);
    setPicked(null);
  };

  const handleAnswer = (optIdx) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const ok = optIdx === ch.answerIndex;
    if (ok) {
      sfx.success();
      if (!solvedMap[ch.id]) fireCelebration(false);
    } else {
      sfx.error();
    }
    onRecordResult?.({
      key: `sql:${ch.id}`,
      type: 'sql',
      title: ch.title,
      subtitle: `SQL · ${ch.category} · ${ch.difficulty}`,
      correct: ok,
      xpDelta: ok ? (solvedMap[ch.id] ? 10 : 30) : 0,
      sqlId: ch.id,
    });
  };

  const getCellVal = (row, col) => {
    const val = col === 'id' && row.id2 !== undefined ? row.id2 : row[col];
    return val === null || val === undefined ? 'NULL' : String(val);
  };

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
            <Database className="h-4 w-4 text-sky-400" /> SQL / DBMS Query Visualizer & Arcade
            <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-200">
              {solvedCount}/{SQL_CHALLENGES.length} Solved
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Step through exact SQL execution order (<span className="font-mono text-zinc-300">FROM → WHERE → GROUP BY → HAVING → SELECT</span>) and catch classic SQL 50 traps.
          </p>
        </div>
        <div className="text-[11px] font-mono text-zinc-400">
          Challenge {safeIdx + 1}/{filtered.length}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCat(c);
              goChallenge(0);
            }}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              cat === c
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                : 'border-white/[0.08] bg-[#0b0e14] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-500"
          style={{ width: `${Math.round((solvedCount / SQL_CHALLENGES.length) * 100)}%` }}
        />
      </div>

      {/* Main Challenge Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] gap-5 items-start">
        {/* LEFT: Execution Pipeline Table Visualizer */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-white">{ch.title}</span>
            <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${DIFFICULTY_STYLES[ch.difficulty]}`}>
              {ch.difficulty}
            </span>
            {solvedMap[ch.id] && (
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                <CheckCircle2 className="h-3 w-3" /> Solved
              </span>
            )}
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed">{ch.prompt}</p>

          {/* Execution Pipeline Stepper */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {ch.steps.map((s, i) => (
                <button
                  key={s.clause}
                  type="button"
                  onClick={() => {
                    sfx.step();
                    setStepIdx(i);
                  }}
                  className={`rounded-lg border px-2 py-1 font-mono text-[10px] font-bold transition-all ${
                    i === stepIdx
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                      : i < stepIdx
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-white/[0.08] bg-white/[0.03] text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {i + 1}. {s.clause}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-cyan-400/25 bg-cyan-500/[0.07] px-3 py-2 text-xs text-cyan-100">
              <span><Play className="inline h-3 w-3 mr-1 text-cyan-400 fill-current" />{curStep.detail}</span>
              <button
                type="button"
                onClick={() => setStepIdx((s) => (s + 1) % ch.steps.length)}
                className="shrink-0 font-mono text-[10px] font-bold text-cyan-300 hover:text-white"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Mobile-safe Sample Table */}
          <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
            <table className="w-full min-w-[300px] border-collapse font-mono text-xs">
              <thead>
                <tr className="bg-white/[0.04] text-left text-[10px] uppercase tracking-wider text-zinc-400">
                  {ch.table.columns.map((col) => (
                    <th key={col} className="px-3 py-2 border-b border-white/[0.08]">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ch.table.rows.map((row) => {
                  const active = curStep.activeRows.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors ${
                        active
                          ? 'bg-emerald-500/[0.13] text-white'
                          : 'bg-transparent text-zinc-600 line-through opacity-55'
                      }`}
                    >
                      {ch.table.columns.map((col) => {
                        const val = getCellVal(row, col);
                        return (
                          <td
                            key={col}
                            className={`px-3 py-2 border-b border-white/[0.05] ${val === 'NULL' ? 'italic text-amber-300/80' : ''}`}
                          >
                            {val}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="text-[10.5px] font-mono text-zinc-500">
            Green rows survive <strong className="text-zinc-300">{curStep.clause}</strong> · dimmed rows are filtered or grouped out.
          </div>
        </div>

        {/* RIGHT: Broken Query + Bug/Clue Quiz */}
        <div className="space-y-3.5">
          <div className="rounded-xl border border-white/[0.08] bg-[#06070b] p-3.5 overflow-x-auto">
            <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400 mb-2 font-bold">
              Spot the SQL Trap
            </div>
            <pre className="font-mono text-[12px] leading-6 text-zinc-200 whitespace-pre">
              {ch.brokenQuery}
            </pre>
          </div>

          <div className="text-xs font-bold text-zinc-100">{ch.question}</div>

          <div className="space-y-2">
            {ch.options.map((opt, i) => {
              const isSel = picked === i;
              const isAns = i === ch.answerIndex;
              let cls = 'border-white/[0.1] bg-[#0b0e14] text-zinc-200 hover:border-sky-400/50 hover:bg-sky-500/[0.08]';
              if (picked !== null) {
                if (isAns) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                else if (isSel) cls = 'border-rose-400 bg-rose-500/20 text-rose-100';
                else cls = 'border-white/[0.06] bg-[#090b10] text-zinc-500 opacity-70';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleAnswer(i)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all disabled:cursor-default ${cls}`}
                >
                  <span>{opt}</span>
                  {picked !== null && isAns && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                  {picked !== null && isSel && !isAns && <XCircle className="h-4 w-4 shrink-0 text-rose-400" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {picked !== null && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${
                  isCorrect
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                    : 'border-rose-400/35 bg-rose-500/10 text-rose-100'
                }`}
              >
                <div className="font-bold flex items-center gap-1.5">
                  {isCorrect ? <Sparkles className="h-3.5 w-3.5 text-emerald-400" /> : <Lightbulb className="h-3.5 w-3.5 text-amber-400" />}
                  {isCorrect ? 'Nailed it! Why it works:' : 'Logged to Brain Warmup! Why it works:'}
                </div>
                <p className="text-zinc-200 leading-relaxed">{ch.why}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => goChallenge((safeIdx - 1 + filtered.length) % filtered.length)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.09]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Previous
        </button>
        <button
          type="button"
          onClick={() => goChallenge((safeIdx + 1) % filtered.length)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-zinc-200"
        >
          Next SQL Challenge <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
