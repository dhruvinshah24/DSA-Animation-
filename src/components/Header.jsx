import React from 'react';
import { Menu, BookOpen, Code2, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function Header({
  module,
  stage,
  onChangeStage,
  onOpenMobile,
  isConceptDone,
  xp,
}) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-[#070b14]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobile}
            className="lg:hidden rounded-lg border border-slate-700/80 bg-slate-900 p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            aria-label="Open curriculum sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
              <span className="font-mono text-cyan-400">MODULE {module.number}</span>
              <span>•</span>
              <span className="truncate">{module.subtitle}</span>
            </div>
            <div className="flex items-center gap-2">
              <h2 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                {module.title}
              </h2>
              {isConceptDone && (
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> Mastered
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stage segmented toggle + XP pill */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 px-3 py-1 text-xs font-mono font-semibold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            {xp} XP
          </div>

          <div className="relative flex rounded-xl bg-slate-900/90 border border-slate-800 p-1">
            {[
              { id: 'concept', label: 'Concept Lab', icon: BookOpen },
              { id: 'problem', label: 'A2Z Walkthroughs', icon: Code2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = stage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeStage(tab.id)}
                  className={`relative z-10 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-slate-950' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stageTogglePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan-400 to-sky-300 shadow-sm shadow-cyan-500/30"
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
