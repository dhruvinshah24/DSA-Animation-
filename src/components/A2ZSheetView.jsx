import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  CheckCircle2,
  Circle,
  Star,
  Play,
  FileText,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { A2Z_STEPS, TOTAL_COUNTS } from '../data/a2zCatalog';
import { DIFFICULTY_STYLES } from '../data/problems';

export function A2ZSheetView({
  progress,
  initialStepId,
  initialFilter = 'all',
  searchTrigger = 0,
  onToggleSolved,
  onToggleStar,
  onOpenDrawer,
  onLaunchVisualizer,
}) {
  const [selectedStepId, setSelectedStepId] = useState(initialStepId || 'step-1');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(initialFilter);
  const [diffFilter, setDiffFilter] = useState('All');
  const searchRef = useRef(null);

  useEffect(() => {
    if (initialStepId) setSelectedStepId(initialStepId);
  }, [initialStepId]);

  useEffect(() => {
    setStatusFilter(initialFilter);
  }, [initialFilter]);

  useEffect(() => {
    if (searchTrigger > 0) searchRef.current?.focus();
  }, [searchTrigger]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === '/') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isGlobalFiltering =
    query.trim() !== '' || statusFilter !== 'all' || diffFilter !== 'All';

  const visibleSteps = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = isGlobalFiltering
      ? A2Z_STEPS
      : A2Z_STEPS.filter((s) => s.id === selectedStepId);

    return base
      .map((step) => {
        const sections = step.sections
          .map((sec) => {
            const problems = sec.problems.filter((p) => {
              if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
              if (statusFilter === 'solved' && !progress.solved[p.id]) return false;
              if (statusFilter === 'unsolved' && progress.solved[p.id]) return false;
              if (statusFilter === 'starred' && !progress.starred[p.id]) return false;
              if (statusFilter === 'viz' && !p.vizId) return false;
              if (q) {
                const hay = `${p.title} ${p.pattern} ${p.hint} ${step.title} ${sec.name}`.toLowerCase();
                if (!hay.includes(q)) return false;
              }
              return true;
            });
            return { ...sec, problems };
          })
          .filter((sec) => sec.problems.length > 0);
        return { ...step, sections };
      })
      .filter((step) => step.sections.length > 0);
  }, [isGlobalFiltering, selectedStepId, query, statusFilter, diffFilter, progress.solved, progress.starred]);

  const solvedTotal = A2Z_STEPS.reduce(
    (sum, s) => sum + s.sections.flatMap((sec) => sec.problems).filter((p) => progress.solved[p.id]).length,
    0
  );

  const matchingCount = visibleSteps.reduce(
    (sum, s) => sum + s.sections.reduce((ss, sec) => ss + sec.problems.length, 0),
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[288px_1fr] gap-6 items-start">
      {/* LEFT STICKY SYLLABUS SIDEBAR (18 Real Steps) */}
      <aside className="lg:sticky lg:top-[76px] lg:max-h-[calc(100vh-96px)] flex flex-col rounded-xl border border-white/[0.07] bg-[#10131a] overflow-hidden">
        <div className="px-4 py-3.5 border-b border-white/[0.07] flex items-center justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Official Syllabus
            </div>
            <div className="text-sm font-bold text-white mt-0.5">
              {solvedTotal} / {TOTAL_COUNTS.problems} Solved
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-sky-400">
            {Math.round((solvedTotal / TOTAL_COUNTS.problems) * 100)}%
          </span>
        </div>

        <div className="overflow-y-auto divide-y divide-white/[0.04] max-h-[300px] lg:max-h-none">
          {A2Z_STEPS.map((step) => {
            const all = step.sections.flatMap((sec) => sec.problems);
            const done = all.filter((p) => progress.solved[p.id]).length;
            const pct = all.length ? Math.round((done / all.length) * 100) : 0;
            const active = !isGlobalFiltering && selectedStepId === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setQuery('');
                  setStatusFilter('all');
                  setDiffFilter('All');
                  setSelectedStepId(step.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full px-4 py-2.5 text-left transition-colors flex items-center gap-3 ${
                  active
                    ? 'bg-sky-500/[0.1] border-l-2 border-sky-400'
                    : 'border-l-2 border-transparent hover:bg-white/[0.03]'
                }`}
              >
                <span className={`font-mono text-[11px] font-bold w-5 shrink-0 ${active ? 'text-sky-400' : 'text-zinc-600'}`}>
                  {String(step.step).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className={`text-[12.5px] font-semibold truncate ${active ? 'text-white' : 'text-zinc-300'}`}>
                    {step.title}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1 flex-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pct === 100 ? 'bg-emerald-400' : 'bg-sky-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {done}/{all.length}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* RIGHT: Clean Problem Table View */}
      <section className="space-y-4 min-w-0">
        {/* Search & Filter Toolbar */}
        <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-3.5 space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search all ${TOTAL_COUNTS.problems} Striver A2Z problems, patterns, or concepts...`}
                className="w-full rounded-lg border border-white/[0.08] bg-[#090b10] pl-9 pr-8 py-2 text-[13px] text-white placeholder:text-zinc-500 focus:border-sky-400/60 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 overflow-x-auto">
              {[
                { id: 'all', label: 'All' },
                { id: 'unsolved', label: 'Todo' },
                { id: 'solved', label: 'Solved' },
                { id: 'starred', label: 'Saved' },
                { id: 'viz', label: 'Interactive' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`shrink-0 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    statusFilter === f.id
                      ? 'bg-white text-[#090b10]'
                      : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.05]">
            <div className="flex items-center gap-1.5">
              {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDiffFilter(d)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    diffFilter === d
                      ? 'border-white/[0.2] bg-white/[0.08] text-white'
                      : 'border-transparent text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[11px] text-zinc-500">
              {isGlobalFiltering && (
                <span>
                  <strong className="text-zinc-200">{matchingCount}</strong> matching across all steps
                </span>
              )}
              <a
                href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
              >
                TUF Reference <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Step Content */}
        {visibleSteps.length === 0 ? (
          <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-12 text-center space-y-2">
            <p className="text-sm font-semibold text-zinc-200">No problems match your filters</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStatusFilter('all');
                setDiffFilter('All');
              }}
              className="text-xs font-semibold text-sky-400 hover:text-sky-300"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          visibleSteps.map((step) => (
            <div key={step.id} className="space-y-4">
              {/* Clean Step Header */}
              <div className="px-1 pt-1">
                <div className="font-mono text-[11px] font-semibold text-sky-400 uppercase tracking-wider">
                  Step {step.step} of {TOTAL_COUNTS.steps}
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight text-white mt-0.5">
                  {step.title}
                </h1>
                <p className="text-[13px] text-zinc-400 mt-1 max-w-3xl">{step.summary}</p>
              </div>

              {/* Lectures / Sub-sections */}
              {step.sections.map((sec) => (
                <div
                  key={sec.name}
                  className="rounded-xl border border-white/[0.07] bg-[#10131a] overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                    <h2 className="text-[12.5px] font-bold text-zinc-100">{sec.name}</h2>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {sec.problems.filter((p) => progress.solved[p.id]).length}/{sec.problems.length}
                    </span>
                  </div>

                  {/* Table Rows */}
                  <div className="divide-y divide-white/[0.05]">
                    {sec.problems.map((p, rIdx) => {
                      const isSolved = Boolean(progress.solved[p.id]);
                      const isStarred = Boolean(progress.starred[p.id]);
                      const hasNote = Boolean(progress.notes[p.id]?.trim());

                      return (
                        <div
                          key={p.id}
                          className={`group flex items-center gap-3 px-4 sm:px-5 py-3 transition-colors hover:bg-white/[0.03] ${
                            isSolved ? 'bg-emerald-500/[0.02]' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onToggleSolved(p.id, p.difficulty)}
                            className="shrink-0 text-zinc-600 hover:text-emerald-400 transition-colors"
                            aria-label={isSolved ? `Unmark ${p.title}` : `Mark ${p.title} solved`}
                          >
                            {isSolved ? (
                              <CheckCircle2 className="h-[18px] w-[18px] text-emerald-400" />
                            ) : (
                              <Circle className="h-[18px] w-[18px]" />
                            )}
                          </button>

                          <span className="hidden sm:inline font-mono text-[11px] text-zinc-600 w-5 shrink-0">
                            {String(rIdx + 1).padStart(2, '0')}
                          </span>

                          <button
                            type="button"
                            onClick={() => onOpenDrawer(p)}
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-[13.5px] font-medium truncate group-hover:text-sky-300 transition-colors ${
                                  isSolved ? 'text-zinc-400 line-through decoration-white/20' : 'text-zinc-100'
                                }`}
                              >
                                {p.title}
                              </span>
                              {hasNote && <FileText className="h-3 w-3 shrink-0 text-sky-400" />}
                            </div>
                          </button>

                          <span className="hidden md:inline-flex rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[11px] text-zinc-400 shrink-0">
                            {p.pattern}
                          </span>

                          <span className="hidden xl:inline font-mono text-[11px] text-zinc-500 w-24 text-right shrink-0">
                            {p.time}
                          </span>

                          <span className={`rounded-md border px-2 py-0.5 text-[10.5px] font-semibold shrink-0 w-16 text-center ${DIFFICULTY_STYLES[p.difficulty]}`}>
                            {p.difficulty}
                          </span>

                          <button
                            type="button"
                            onClick={() => onToggleStar(p.id)}
                            className="shrink-0 text-zinc-700 hover:text-amber-400 transition-colors"
                            aria-label="Toggle revision bookmark"
                          >
                            <Star className={`h-3.5 w-3.5 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                          </button>

                          {p.vizId ? (
                            <button
                              type="button"
                              onClick={() => onLaunchVisualizer(p.moduleId, p.vizId)}
                              className="shrink-0 inline-flex items-center gap-1 rounded-md border border-sky-400/35 bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/20 transition-colors"
                              title="Open interactive animation"
                            >
                              <Play className="h-2.5 w-2.5 fill-current" /> Viz
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onOpenDrawer(p)}
                              className="shrink-0 rounded-md border border-white/[0.07] px-2.5 py-1 text-[11px] font-medium text-zinc-400 hover:border-white/[0.2] hover:text-white transition-colors"
                            >
                              Study
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </section>
    </div>
  );
}
