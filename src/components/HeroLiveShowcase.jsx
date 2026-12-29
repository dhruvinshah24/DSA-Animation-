import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const DEMO_MODES = [
  { id: 'sort', label: 'Sorting', color: 'text-sky-300' },
  { id: 'search', label: 'Binary Search', color: 'text-amber-300' },
  { id: 'dp', label: 'DP Cache', color: 'text-emerald-300' },
];

export function HeroLiveShowcase({ onTryFoundations }) {
  const [mode, setMode] = useState('sort');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 650);
    return () => clearInterval(id);
  }, []);

  // Crisp looping frames for each demo mode
  const sortFrames = [
    { arr: [42, 18, 65, 29, 54, 12, 37], hi: [0, 1] },
    { arr: [18, 42, 65, 29, 54, 12, 37], hi: [2, 3] },
    { arr: [18, 42, 29, 65, 54, 12, 37], hi: [3, 4] },
    { arr: [18, 29, 42, 54, 12, 37, 65], hi: [4, 5] },
    { arr: [18, 29, 12, 42, 37, 54, 65], hi: [1, 2] },
    { arr: [12, 18, 29, 37, 42, 54, 65], hi: [], done: true },
  ];

  const bsFrames = [
    { lo: 0, hi: 6, mid: 3, msg: 'Check mid = 3 → 23 < 38 (cut left half!)' },
    { lo: 4, hi: 6, mid: 5, msg: 'Check mid = 5 → 56 > 38 (cut right half!)' },
    { lo: 4, hi: 4, mid: 4, msg: 'BULLSEYE! Found 38 in 3 steps!', done: true },
  ];
  const bsArr = [5, 11, 17, 23, 38, 56, 72];

  const dpFrame = (tick % 6);
  const dpVals = [1, 1, 2, 3, 5, 8];

  const sf = sortFrames[tick % sortFrames.length];
  const bf = bsFrames[Math.floor(tick / 2) % bsFrames.length];

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#070a11] p-4 shadow-[0_20px_60px_-20px_rgba(56,189,248,0.22)] flex flex-col justify-between gap-4 min-h-[245px]">
      {/* Mode switch bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5">
          {DEMO_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all ${
                mode === m.id ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE
        </span>
      </div>

      {/* Live Visual Stage */}
      <div className="flex-1 flex flex-col justify-center">
        {mode === 'sort' && (
          <div className="flex items-end justify-center gap-2 h-[126px] px-2">
            {sf.arr.map((val, i) => {
              const active = sf.hi.includes(i);
              return (
                <motion.div
                  key={i}
                  animate={{ height: `${Math.round((val / 68) * 100)}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className={`flex-1 max-w-[34px] rounded-t-md border transition-colors ${
                    sf.done
                      ? 'bg-emerald-400/80 border-emerald-200/60 shadow-[0_0_16px_rgba(52,211,153,0.35)]'
                      : active
                      ? 'bg-sky-400 border-sky-200/80 shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                      : 'bg-white/[0.12] border-white/[0.12]'
                  }`}
                />
              );
            })}
          </div>
        )}

        {mode === 'search' && (
          <div className="space-y-3 py-2">
            <div className="flex items-center justify-center gap-1.5">
              {bsArr.map((v, i) => {
                const isMid = i === bf.mid;
                const active = i >= bf.lo && i <= bf.hi;
                return (
                  <motion.div
                    key={i}
                    animate={{ scale: isMid ? 1.12 : 1, opacity: active ? 1 : 0.25 }}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                      isMid && bf.done
                        ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_16px_rgba(52,211,153,0.4)]'
                        : isMid
                        ? 'border-amber-400 bg-amber-500/25 text-white'
                        : 'border-white/[0.12] bg-white/[0.04] text-zinc-200'
                    }`}
                  >
                    {v}
                  </motion.div>
                );
              })}
            </div>
            <p className="text-center font-mono text-[11px] text-amber-300">{bf.msg}</p>
          </div>
        )}

        {mode === 'dp' && (
          <div className="space-y-3 py-2">
            <div className="flex items-center justify-center gap-1.5">
              {dpVals.map((v, i) => {
                const filled = i <= dpFrame;
                const curr = i === dpFrame;
                return (
                  <motion.div
                    key={i}
                    animate={{ scale: curr ? 1.12 : 1 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <span className="font-mono text-[9px] text-zinc-500">dp[{i}]</span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                        curr
                          ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_16px_rgba(52,211,153,0.4)]'
                          : filled
                          ? 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                          : 'border-white/[0.06] bg-white/[0.02] text-zinc-700'
                      }`}
                    >
                      {filled ? v : '?'}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <p className="text-center font-mono text-[11px] text-emerald-300">
              dp[i] = dp[i-1] + dp[i-2] · O(n) instant cache!
            </p>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <button
        type="button"
        onClick={onTryFoundations}
        className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] py-2 text-[11.5px] font-semibold text-zinc-200 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-sky-200 transition-colors"
      >
        Explore all 19 Interactive Animations →
      </button>
    </div>
  );
}
