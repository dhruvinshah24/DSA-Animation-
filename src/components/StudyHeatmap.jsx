import React from 'react';
import { Flame } from 'lucide-react';
import { todayISO } from '../utils/sm2';

export function StudyHeatmap({ activity = {}, streak = 0 }) {
  const days = [];
  const today = new Date();
  for (let i = 27; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = todayISO(d);
    const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    days.push({ key, label, count: Number(activity[key]) || 0 });
  }

  const totalActions = days.reduce((s, d) => s + d.count, 0);

  const cellClass = (count) => {
    if (count === 0) return 'bg-white/[0.04] border-white/[0.05]';
    if (count === 1) return 'bg-sky-500/25 border-sky-400/35';
    if (count <= 3) return 'bg-sky-500/55 border-sky-400/60';
    return 'bg-emerald-400/85 border-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.4)]';
  };

  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#10131a] p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            28-Day Study Consistency
          </div>
          <div className="text-xs text-zinc-300 mt-0.5">
            <strong className="text-white">{totalActions}</strong> actions logged in the last 4 weeks
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/25 bg-orange-500/10 px-2.5 py-1 font-mono text-xs font-bold text-orange-300">
          <Flame className="h-3.5 w-3.5 fill-orange-400/30" />
          {streak} day streak
        </div>
      </div>

      <div className="grid grid-cols-7 sm:grid-cols-14 gap-1.5">
        {days.map((d) => (
          <div
            key={d.key}
            title={`${d.label}: ${d.count} completed action${d.count === 1 ? '' : 's'}`}
            className={`aspect-square rounded-[5px] border transition-transform hover:scale-125 ${cellClass(d.count)}`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
        <span>28 days ago</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <span className="h-2.5 w-2.5 rounded-[3px] bg-white/[0.04] border border-white/[0.08]" />
          <span className="h-2.5 w-2.5 rounded-[3px] bg-sky-500/30" />
          <span className="h-2.5 w-2.5 rounded-[3px] bg-sky-500/60" />
          <span className="h-2.5 w-2.5 rounded-[3px] bg-emerald-400" />
          <span>More</span>
        </div>
        <span>Today</span>
      </div>
    </div>
  );
}
