import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Target, History, ArrowRight } from 'lucide-react';
import { todayISO } from '../utils/sm2';
import { sfx } from '../utils/soundFx';

const GOAL_KEY = 'dsa_quest_daily_goal_v1';
const LAST_KEY = 'dsa_quest_last_session_v1';

export function saveLastSession(info) {
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify({ ...info, ts: Date.now() }));
  } catch {
    // ignore
  }
}

export function FocusGoalStrip({ progress, onResume }) {
  const [goal, setGoal] = useState(() => {
    try { return Number(localStorage.getItem(GOAL_KEY)) || 5; } catch { return 5; }
  });
  const [last] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LAST_KEY) || 'null'); } catch { return null; }
  });
  const [timerSec, setTimerSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const todayCount = Number(progress?.activity?.[todayISO()]) || 0;
  const pct = Math.min(100, Math.round((todayCount / Math.max(1, goal)) * 100));

  useEffect(() => {
    if (!running) return;
    if (timerSec <= 0) {
      setRunning(false);
      sfx.success();
      return;
    }
    const id = setTimeout(() => setTimerSec((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [running, timerSec]);

  const cycleGoal = () => {
    const next = goal === 3 ? 5 : goal === 5 ? 10 : 3;
    setGoal(next);
    try { localStorage.setItem(GOAL_KEY, String(next)); } catch {}
  };

  const mm = String(Math.floor(timerSec / 60)).padStart(2, '0');
  const ss = String(timerSec % 60).padStart(2, '0');

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      {/* 1. Resume Last Session */}
      <div className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1">
            <History className="h-3 w-3 text-sky-400" /> Continue Session
          </div>
          <div className="text-[13px] font-bold text-white truncate mt-1">
            {last?.label || 'Start Two Sum Dry-Run'}
          </div>
          <div className="text-[11px] text-zinc-500 truncate">{last?.sub || 'Visualizer · Arrays'}</div>
        </div>
        <button
          type="button"
          onClick={() => onResume?.(last || { view: 'studio', moduleId: 'arrays', problemId: 'two-sum' })}
          className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-sky-400/35 bg-sky-500/12 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/25"
        >
          Resume <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* 2. Daily Action Goal */}
      <div className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-1">
              <Target className="h-3 w-3 text-emerald-400" /> Daily Goal
            </span>
            <button type="button" onClick={cycleGoal} className="font-mono text-[10px] font-bold text-emerald-300 hover:text-white">
              {todayCount}/{goal} · Change
            </button>
          </div>
          <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="text-[11px] text-zinc-400">
            {todayCount >= goal ? 'Goal crushed today! 🔥' : `${goal - todayCount} more action${goal - todayCount === 1 ? '' : 's'} to hit target`}
          </div>
        </div>
      </div>

      {/* 3. Deep Focus 25m Timer */}
      <div className="studio-card rounded-2xl p-4 flex items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">Deep Focus Timer</div>
          <div className={`font-mono text-xl font-extrabold mt-0.5 ${running ? 'text-amber-300' : 'text-white'}`}>
            {mm}:{ss}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#06080d] hover:bg-zinc-200"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {running ? 'Pause' : 'Focus'}
          </button>
          <button
            type="button"
            onClick={() => { setRunning(false); setTimerSec(25 * 60); }}
            className="rounded-xl border border-white/[0.1] p-1.5 text-zinc-400 hover:text-white"
            title="Reset 25m timer"
            aria-label="Reset focus timer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
