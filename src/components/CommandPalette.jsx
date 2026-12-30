import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Play,
  BookOpen,
  ListChecks,
  Terminal,
  LayoutDashboard,
  FlaskConical,
  CornerDownLeft,
  X,
  Brain,
} from 'lucide-react';
import { ALL_A2Z_PROBLEMS } from '../data/a2zCatalog';
import { ALL_FOUNDATIONS } from '../data/foundationsData';

const QUICK_VIEWS = [
  { id: 'v-dash', group: 'Jump to Page', title: 'Overview Dashboard', sub: 'Progress ring, live hero & 18-step roadmap', icon: LayoutDashboard, action: { type: 'view', view: 'dashboard' } },
  { id: 'v-fnd', group: 'Jump to Page', title: 'Foundations Academy (19 Labs)', sub: '1D/2D Arrays, Spiral, N-Queens, DP Tree, DSU, Kahn’s, Bits & Trie', icon: BookOpen, action: { type: 'view', view: 'foundations' } },
  { id: 'v-logic', group: 'Jump to Page', title: 'Logic Gym — Pattern Recognition Arcade', sub: 'Timed pattern spotting across all 397 A2Z problems + combo XP', icon: Brain, action: { type: 'logicTab', tab: 'arcade' } },
  { id: 'v-bugs', group: 'Jump to Page', title: 'Break the Code — 15 Bug Boss Fights', sub: 'Click the buggy line or pick the breaking test case (C++/Java/Python)', icon: Brain, action: { type: 'logicTab', tab: 'bugs' } },
  { id: 'v-sql', group: 'Jump to Page', title: 'SQL Query Visualizer & Arcade (20)', sub: 'Step through JOINs, HAVING, CTEs & Window Functions on sample tables', icon: Brain, action: { type: 'logicTab', tab: 'sql' } },
  { id: 'v-mock', group: 'Jump to Page', title: 'Timed Mock Interview Simulator', sub: '45-min / 15-min round across SWE, Graphs & DP, Mixed or Analyst SQL', icon: Brain, action: { type: 'logicTab', tab: 'mock' } },
  { id: 'v-complexity', group: 'Jump to Page', title: 'Constraint-to-Complexity Speed Decoder', sub: '60s drill vs the 10⁸ ops/sec TLE judge limit', icon: Brain, action: { type: 'logicTab', tab: 'complexity' } },
  { id: 'v-decoder', group: 'Jump to Page', title: 'Constraint Decoder & Optimization Ladders', sub: 'Map n ≤ 10⁵ / 10⁹ constraints directly to optimal algorithms', icon: Brain, action: { type: 'logicTab', tab: 'decoder' } },
  { id: 'v-sheet', group: 'Jump to Page', title: 'Complete Striver A2Z Sheet', sub: 'All 18 steps & 397 problems tracker', icon: ListChecks, action: { type: 'view', view: 'sheet' } },
  { id: 'v-arena', group: 'Jump to Page', title: 'Live Code Arena (20 DSA + 5 SQLite)', sub: 'Python (Pyodide/Server), SQLite, C++ editorial & JS w/ custom tests', icon: Terminal, action: { type: 'view', view: 'arena' } },
  { id: 'v-auth', group: 'Jump to Page', title: 'Cloud Account & Sync', sub: 'Sign in, sync progress to SQLite & manage session', icon: LayoutDashboard, action: { type: 'auth' } },
  { id: 'v-lb', group: 'Jump to Page', title: 'Global Leaderboard & Analytics', sub: 'Top XP coders, language accuracy & recent submissions', icon: ListChecks, action: { type: 'leaderboard' } },
  { id: 'v-lab', group: 'Jump to Page', title: 'Concept Labs & Sorting Race', sub: 'Playgrounds & Dijkstra / Heap labs', icon: FlaskConical, action: { type: 'view', view: 'lab' } },
  { id: 'v-viz', group: 'Jump to Page', title: 'Step-by-Step Dry-Run Visualizer', sub: 'Play/pause animations synced with C++/Java/Python', icon: Play, action: { type: 'view', view: 'studio' } },
];

export function CommandPalette({ open, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];

    for (const v of QUICK_VIEWS) {
      if (!q || `${v.title} ${v.sub}`.toLowerCase().includes(q)) {
        out.push(v);
      }
    }

    for (const f of ALL_FOUNDATIONS) {
      if (!q || `${f.title} ${f.tagline}`.toLowerCase().includes(q)) {
        out.push({
          id: `fnd-${f.id}`,
          group: 'Interactive Labs',
          title: f.title,
          sub: f.tagline,
          icon: BookOpen,
          action: { type: 'foundation', id: f.id },
        });
      }
    }

    const matchingProblems = ALL_A2Z_PROBLEMS.filter((p) => {
      if (!q) return Boolean(p.vizId);
      return `${p.title} ${p.pattern} step ${p.stepNum}`.toLowerCase().includes(q);
    }).slice(0, q ? 18 : 8);

    for (const p of matchingProblems) {
      out.push({
        id: `prob-${p.id}`,
        group: p.vizId ? 'Visualized A2Z Problems' : 'A2Z Problems',
        title: p.title,
        sub: `Step ${p.stepNum} · ${p.pattern} · ${p.difficulty}`,
        icon: p.vizId ? Play : ListChecks,
        action: { type: 'problem', problem: p },
        badge: p.vizId ? 'VIZ' : p.difficulty,
      });
    }

    return out.slice(0, 26);
  }, [query]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => Math.min(results.length - 1, c + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => Math.max(0, c - 1));
      } else if (e.key === 'Enter' && results[cursor]) {
        e.preventDefault();
        onNavigate(results[cursor].action);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, cursor, onNavigate, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[10vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            className="relative w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0e1118] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] overflow-hidden"
            role="dialog"
            data-palette="true"
            aria-label="Command palette"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-sky-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to any problem, pattern, lab, or page... (try 'n-queens', 'kadane', 'dsu')"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[420px] overflow-y-auto p-2 space-y-0.5">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-zinc-500">
                  No matches for “{query}”
                </div>
              ) : (
                results.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === cursor;
                  const showGroup = idx === 0 || results[idx - 1].group !== item.group;
                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <div className="px-3 pt-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setCursor(idx)}
                        onClick={() => {
                          onNavigate(item.action);
                          onClose();
                        }}
                        className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          active ? 'bg-sky-500/[0.14] text-white' : 'text-zinc-300 hover:bg-white/[0.04]'
                        }`}
                      >
                        <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-sky-400' : 'text-zinc-500'}`} />
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-semibold truncate">{item.title}</div>
                          <div className="text-[11px] text-zinc-500 truncate">{item.sub}</div>
                        </div>
                        {item.badge && (
                          <span
                            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold shrink-0 ${
                              item.badge === 'VIZ'
                                ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                                : 'bg-white/[0.05] text-zinc-400'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {active && <CornerDownLeft className="h-3.5 w-3.5 text-sky-400 shrink-0" />}
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#0a0c12] px-4 py-2 text-[10.5px] font-mono text-zinc-500">
              <span>↑↓ navigate · Enter open · Esc close</span>
              <span>Ctrl + K anywhere</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
