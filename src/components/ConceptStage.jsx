import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Gauge,
  Sparkles,
} from 'lucide-react';
import { COMPLEXITY_BADGE_STYLES } from '../data/curriculum';
import { ModulePlayground } from './visualizers/Playgrounds';

export function ConceptStage({ module, isMastered, onToggleMastered, onGoToProblems }) {
  return (
    <motion.div
      key={module.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Hero Analogy Card */}
      <section className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-slate-900/90 border border-slate-700/80 text-4xl shadow-inner">
            {module.analogy.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-2">
              <Lightbulb className="h-3 w-3" /> Real-World Analogy
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {module.analogy.title}
            </h3>
            <p className="text-sm font-medium text-cyan-200/90 mt-1">
              {module.analogy.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-300 mt-3 max-w-3xl">
              {module.analogy.body}
            </p>
          </div>
        </div>

        {/* Punchy takeaways */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {module.takeaways.map((tip, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-300"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan-500/15 font-mono text-[10px] font-bold text-cyan-300">
                {idx + 1}
              </span>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Playground */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Interactive Concept Playground</h3>
          </div>
          <span className="hidden sm:inline text-[11px] font-mono text-slate-500">
            Hands-on Lab · Stage 1
          </span>
        </div>
        <ModulePlayground type={module.playgroundType} />
      </section>

      {/* Complexity Cheat Sheet */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Gauge className="h-4 w-4 text-emerald-400" />
          <h3 className="text-base font-bold text-white">Time & Space Complexity Cheat Sheet</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {module.complexitySheet.map((row) => (
            <div
              key={row.op}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-xs font-bold text-slate-100">{row.op}</div>
                <p className="text-[11px] text-slate-400 mt-0.5">{row.note}</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${
                    COMPLEXITY_BADGE_STYLES[row.level] || COMPLEXITY_BADGE_STYLES.good
                  }`}
                >
                  {row.time}
                </span>
                <span className="rounded-lg border border-slate-700/80 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                  Space {row.space}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/60 px-5 py-4">
        <button
          type="button"
          onClick={onToggleMastered}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all ${
            isMastered
              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
              : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
          }`}
        >
          <CheckCircle2 className={`h-4 w-4 ${isMastered ? 'text-emerald-400' : 'text-slate-400'}`} />
          {isMastered ? 'Concept Mastered (+50 XP)' : 'Mark Concept Mastered'}
        </button>

        <button
          type="button"
          onClick={onGoToProblems}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20"
        >
          Start Striver A2Z Walkthroughs
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
