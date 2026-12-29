import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Timer,
  Play,
  Pause,
  CheckCircle2,
  Lightbulb,
  ShieldAlert,
  Trophy,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import { ALL_A2Z_PROBLEMS } from '../data/a2zCatalog';
import { SQL_CHALLENGES } from '../data/sqlData';
import {
  MOCK_TRACKS,
  MOCK_PHASES_45,
  MOCK_PHASES_15,
  MOCK_EDGE_CHECKLIST,
  pickMockRound,
  computeMockXP,
} from '../data/mockPresets';
import { DIFFICULTY_STYLES } from '../data/problems';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

function formatClock(sec) {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockInterview({ progress, onRecordMockRound, onOpenProblemDrawer }) {
  const [trackId, setTrackId] = useState('swe-arrays');
  const [durationMode, setDurationMode] = useState('45'); // '45' | '15'
  const [stage, setStage] = useState('setup'); // 'setup' | 'live' | 'scorecard'
  const [round, setRound] = useState(null);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);
  const [phaseSeconds, setPhaseSeconds] = useState([0, 0, 0, 0, 0]);
  const [hintsOpen, setHintsOpen] = useState([false, false, false]);
  const [checkedEdges, setCheckedEdges] = useState({});
  const [confidence, setConfidence] = useState(null);

  const phases = durationMode === '45' ? MOCK_PHASES_45 : MOCK_PHASES_15;
  const hintsUsed = hintsOpen.filter(Boolean).length;

  useEffect(() => {
    if (stage !== 'live' || !running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      setStage('scorecard');
      return;
    }
    const id = setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
      setPhaseSeconds((arr) => arr.map((v, i) => (i === phaseIdx ? v + 1 : v)));
    }, 1000);
    return () => clearTimeout(id);
  }, [stage, running, secondsLeft, phaseIdx]);

  const startRound = () => {
    const picked = pickMockRound(trackId, ALL_A2Z_PROBLEMS, SQL_CHALLENGES);
    setRound(picked);
    setPhaseIdx(0);
    setSecondsLeft(durationMode === '45' ? 45 * 60 : 15 * 60);
    setPhaseSeconds([0, 0, 0, 0, 0]);
    setHintsOpen([false, false, false]);
    setCheckedEdges({});
    setConfidence(null);
    setRunning(true);
    setStage('live');
    sfx.click();
  };

  const unlockHint = (i) => {
    if (hintsOpen[i]) return;
    setHintsOpen((prev) => prev.map((v, idx) => (idx <= i ? true : v)));
    sfx.step();
  };

  const finishRound = (rating) => {
    setConfidence(rating);
    setRunning(false);
    const xp = computeMockXP({ confidence: rating, hintsUsed, durationMode });
    if (rating === 'nailed') {
      sfx.success();
      fireCelebration(true);
    } else {
      sfx.step();
    }
    onRecordMockRound?.({
      trackId,
      trackLabel: round?.track?.label || 'Mock Round',
      durationMode,
      confidence: rating,
      hintsUsed,
      xp,
      items: round?.items || [],
    });
  };

  const mockRoundsDone = progress?.mockStats?.rounds || 0;

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
            <Timer className="h-4 w-4 text-amber-400" /> Timed Mock Interview Simulator
            <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-200">
              {mockRoundsDone} Completed
            </span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Simulate real FAANG/analyst pacing with structured phases, progressive hints (−15 XP each), and confidence-based SM-2 feedback.
          </p>
        </div>
        {stage !== 'setup' && (
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> New Round
          </button>
        )}
      </div>

      {/* SETUP VIEW */}
      {stage === 'setup' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-zinc-400">Session Length:</span>
            {[
              { id: '45', label: '45-Min Full Round' },
              { id: '15', label: '15-Min Sprint' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setDurationMode(m.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  durationMode === m.id
                    ? 'border-amber-400/60 bg-amber-500/20 text-amber-100'
                    : 'border-white/[0.08] bg-[#0b0e14] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MOCK_TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTrackId(t.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  trackId === t.id
                    ? 'border-sky-400/60 bg-sky-500/10'
                    : 'border-white/[0.08] bg-[#0b0e14] hover:border-white/[0.18]'
                }`}
              >
                <div className="text-sm font-bold text-white">{t.label}</div>
                <p className="text-xs text-zinc-400 mt-1">{t.desc}</p>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-extrabold text-[#090b10] hover:bg-zinc-200 transition-colors"
          >
            <Play className="h-4 w-4 fill-current" /> Start {durationMode}-Min Mock Round
          </button>
        </div>
      )}

      {/* LIVE ROUND */}
      {stage === 'live' && round && (
        <div className="space-y-4">
          {/* Timer + Phase Strip */}
          <div className="rounded-xl border border-white/[0.08] bg-[#070a11] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`font-mono text-2xl font-extrabold ${secondsLeft < 180 ? 'text-rose-400 animate-pulse' : 'text-white'}`}>
                  {formatClock(secondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="rounded-lg border border-white/[0.12] bg-white/[0.05] px-2.5 py-1 text-xs font-bold text-zinc-200 hover:bg-white/[0.1]"
                >
                  {running ? <Pause className="inline h-3.5 w-3.5 mr-1" /> : <Play className="inline h-3.5 w-3.5 mr-1" />}
                  {running ? 'Pause' : 'Resume'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setStage('scorecard');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/45 px-3.5 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30"
              >
                Finish & Score Round <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
              {phases.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPhaseIdx(i)}
                  className={`rounded-lg border px-2.5 py-2 text-left transition-all ${
                    phaseIdx === i
                      ? 'border-cyan-400 bg-cyan-500/15 text-white'
                      : 'border-white/[0.07] bg-[#0b0e14] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <div className="font-mono text-[10px] font-bold">{p.minutes}m</div>
                  <div className="text-[11px] font-semibold truncate">{p.label}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-cyan-200/90">{phases[phaseIdx].tip}</p>
          </div>

          {/* 2 Drawn Problems */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {round.items.map((item, idx) => (
              <div key={item.id} className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400 font-bold">
                    Problem {idx + 1} · {item.kind.toUpperCase()}
                  </span>
                  <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${DIFFICULTY_STYLES[item.difficulty]}`}>
                    {item.difficulty}
                  </span>
                </div>
                <div className="text-base font-bold text-white">{item.title}</div>
                <div className="font-mono text-[11px] text-zinc-400">
                  Target: {item.time} · Space: {item.space}
                </div>
                {item.kind === 'dsa' && onOpenProblemDrawer && (
                  <button
                    type="button"
                    onClick={() => onOpenProblemDrawer(item.problem)}
                    className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-zinc-200 hover:bg-white/[0.09]"
                  >
                    Open Full Blueprint
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Progressive Hint Unlock + Edge-Case Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                  <Lightbulb className="h-3.5 w-3.5" /> Progressive Hints (−15 XP each)
                </span>
                <span className="font-mono text-[10px] text-zinc-500">{hintsUsed}/3 used</span>
              </div>
              {[
                { label: 'Hint 1: Core Idea', text: round.items[0]?.hint || 'Break down the repeated work.' },
                { label: 'Hint 2: Pattern Clue', text: `Think about: ${round.items.map((x) => x.pattern).join(' + ')}` },
                { label: 'Hint 3: Aha! Bottleneck', text: 'Write down what you re-compute in Brute Force, then cache or sort it away.' },
              ].map((h, i) => (
                <div key={h.label} className="rounded-lg border border-white/[0.07] bg-[#070a11] p-2.5 text-xs">
                  {hintsOpen[i] ? (
                    <div className="text-zinc-200"><strong className="text-amber-300">{h.label}:</strong> {h.text}</div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => unlockHint(i)}
                      className="w-full text-left font-semibold text-zinc-400 hover:text-amber-200 transition-colors"
                    >
                      Unlock {h.label} (−15 XP)
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-4 space-y-2">
              <span className="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5" /> Edge-Case Checklist
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {MOCK_EDGE_CHECKLIST.map((edge) => {
                  const on = Boolean(checkedEdges[edge]);
                  return (
                    <button
                      key={edge}
                      type="button"
                      onClick={() => setCheckedEdges((p) => ({ ...p, [edge]: !p[edge] }))}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] text-left transition-colors ${
                        on
                          ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                          : 'border-white/[0.07] bg-[#070a11] text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${on ? 'text-emerald-400' : 'text-zinc-600'}`} />
                      <span className="truncate">{edge}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* POST-ROUND SCORECARD */}
      {stage === 'scorecard' && round && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/[0.1] bg-[#070a11] p-5 space-y-4"
        >
          <div className="flex items-center gap-2 text-lg font-extrabold text-white">
            <Trophy className="h-5 w-5 text-amber-400" /> Post-Round Scorecard
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {phases.map((p, i) => (
              <div key={p.id} className="rounded-lg border border-white/[0.07] bg-[#0b0e14] p-2.5 text-center">
                <div className="text-[10px] text-zinc-500 truncate">{p.label}</div>
                <div className="font-mono text-xs font-bold text-sky-300 mt-0.5">{formatClock(phaseSeconds[i])}</div>
              </div>
            ))}
          </div>

          <div className="text-xs text-zinc-300">
            Hints used: <strong className="text-amber-300">{hintsUsed}/3</strong> · Edge cases checked: <strong className="text-emerald-300">{Object.values(checkedEdges).filter(Boolean).length}/{MOCK_EDGE_CHECKLIST.length}</strong>
          </div>

          {!confidence ? (
            <div className="space-y-2">
              <div className="text-xs font-bold text-zinc-200">Rate your confidence (logs weak rounds straight into SM-2 Brain Warmup):</div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'nailed', label: 'Nailed It (+100%)', cls: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25' },
                  { id: 'shaky', label: 'Shaky (Send to Warmup)', cls: 'border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25' },
                  { id: 'missed', label: 'Missed (SM-2 Priority)', cls: 'border-rose-400/50 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => finishRound(c.id)}
                    className={`rounded-xl border px-4 py-2 text-xs font-bold transition-colors ${c.cls}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold text-emerald-200">
                Saved! Earned +{computeMockXP({ confidence, hintsUsed, durationMode })} XP
                {confidence !== 'nailed' && ' · Added round problems to Brain Warmup!'}
              </div>
              <button
                type="button"
                onClick={startRound}
                className="rounded-lg bg-white px-4 py-1.5 text-xs font-bold text-[#090b10] hover:bg-zinc-200"
              >
                Run Another Round
              </button>
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
}
