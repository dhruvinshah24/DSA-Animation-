import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Activity, Flame, Loader2, CheckCircle2 } from 'lucide-react';
import { api } from '../utils/apiClient';

export function LeaderboardModal({ open, onClose, apiStatus, user }) {
  const [tab, setTab] = useState('board'); // 'board' | 'analytics'
  const [rows, setRows] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !apiStatus?.online) return;
    setLoading(true);
    Promise.all([
      api.getLeaderboard(),
      user ? api.getAnalytics() : Promise.resolve({ ok: false }),
    ]).then(([lb, an]) => {
      if (lb.ok) setRows(lb.data.leaderboard || []);
      if (an.ok) setAnalytics(an.data);
      setLoading(false);
    });
  }, [open, apiStatus?.online, user]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            role="dialog"
            data-palette="true"
            aria-label="Leaderboard and Analytics"
            className="relative w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0c0f17] p-6 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] space-y-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                <h2 className="text-lg font-extrabold text-white">Leaderboard & Server Analytics</h2>
              </div>
              <button type="button" onClick={onClose} className="rounded-lg p-1 text-zinc-500 hover:bg-white/[0.06] hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#070a11] p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setTab('board')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 ${tab === 'board' ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                <Trophy className="h-3.5 w-3.5" /> Global XP
              </button>
              <button
                type="button"
                onClick={() => setTab('analytics')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 ${tab === 'analytics' ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                <Activity className="h-3.5 w-3.5" /> My Submissions
              </button>
            </div>

            {!apiStatus?.online ? (
              <div className="rounded-xl border border-white/[0.08] bg-[#070a11] p-6 text-center text-xs text-zinc-400">
                Start the backend with <code className="font-mono text-sky-300">npm run server</code> to unlock live SQLite leaderboards and submission analytics.
              </div>
            ) : loading ? (
              <div className="py-10 flex items-center justify-center gap-2 text-xs text-zinc-400">
                <Loader2 className="h-4 w-4 animate-spin text-sky-400" /> Loading live SQLite data...
              </div>
            ) : tab === 'board' ? (
              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/[0.04] text-left font-mono text-[10px] uppercase text-zinc-400">
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2">Coder</th>
                      <th className="px-3 py-2">XP</th>
                      <th className="px-3 py-2">Accepted</th>
                      <th className="px-3 py-2">Streak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.length === 0 ? (
                      <tr><td colSpan={5} className="px-3 py-8 text-center text-zinc-500">No accounts yet — create one to claim #1!</td></tr>
                    ) : (
                      rows.map((r, i) => (
                        <tr key={r.id} className={`border-t border-white/[0.06] ${user?.id === r.id ? 'bg-sky-500/10' : ''}`}>
                          <td className="px-3 py-2.5 font-mono font-bold text-amber-300">{i + 1}</td>
                          <td className="px-3 py-2.5 font-semibold text-white">@{r.username}</td>
                          <td className="px-3 py-2.5 font-mono text-sky-300">{r.xp}</td>
                          <td className="px-3 py-2.5 font-mono text-emerald-300">{r.accepted_problems || 0}</td>
                          <td className="px-3 py-2.5 font-mono text-orange-300 inline-flex items-center gap-1">
                            <Flame className="h-3 w-3" /> {r.streak || 0}d
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : !user ? (
              <div className="rounded-xl border border-white/[0.08] bg-[#070a11] p-6 text-center text-xs text-zinc-400">
                Sign in to track your server-side acceptance rate, average runtime, and submission history.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="rounded-xl border border-white/[0.08] bg-[#070a11] p-3 text-center">
                    <div className="font-mono text-lg font-extrabold text-emerald-300">{analytics?.acceptedDistinct || 0}</div>
                    <div className="text-[10px] text-zinc-500">Distinct Solved</div>
                  </div>
                  {(analytics?.byLanguage || []).map((l) => (
                    <div key={l.lang} className="rounded-xl border border-white/[0.08] bg-[#070a11] p-3 text-center">
                      <div className="font-mono text-sm font-bold text-white uppercase">{l.lang}</div>
                      <div className="font-mono text-[11px] text-sky-300">{l.accepted}/{l.total} OK</div>
                      <div className="text-[10px] text-zinc-500">avg {l.avg_ms || 0}ms</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">Recent Submissions</div>
                  {(analytics?.recent || []).length === 0 ? (
                    <div className="rounded-xl border border-white/[0.06] bg-[#070a11] p-4 text-center text-xs text-zinc-500">
                      Run any challenge in Code Arena while signed in to log history here!
                    </div>
                  ) : (
                    analytics.recent.map((s) => (
                      <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#070a11] px-3 py-2 font-mono text-[11px]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className={`h-3.5 w-3.5 ${s.status === 'ACCEPTED' ? 'text-emerald-400' : 'text-rose-400'}`} />
                          <span className="text-white font-semibold">{s.problem_id}</span>
                          <span className="text-zinc-500 uppercase">{s.lang}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={s.status === 'ACCEPTED' ? 'text-emerald-300' : 'text-rose-300'}>{s.status}</span>
                          <span className="text-zinc-500">{s.runtime_ms}ms</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
