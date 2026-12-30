import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const DEMO_MODES = [
  { id: 'sort', label: 'Sort' },
  { id: 'search', label: 'BS' },
  { id: 'dp', label: 'DP' },
  { id: 'bfs', label: 'BFS' },
];

const BFS_NODES = [
  { id: 0, x: 110, y: 20, label: 'S' },
  { id: 1, x: 52, y: 66, label: 'A' },
  { id: 2, x: 168, y: 66, label: 'B' },
  { id: 3, x: 24, y: 110, label: 'C' },
  { id: 4, x: 86, y: 110, label: 'D' },
  { id: 5, x: 146, y: 110, label: 'E' },
  { id: 6, x: 202, y: 110, label: 'T' },
];
const BFS_EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

export function HeroLiveShowcase({ onTryFoundations }) {
  const [mode, setMode] = useState('sort');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 620);
    return () => clearInterval(id);
  }, []);

  const sortFrames = [
    { arr: [42, 18, 65, 29, 54, 12, 37], hi: [0, 1], msg: 'Compare 42 vs 18 → swap!' },
    { arr: [18, 42, 65, 29, 54, 12, 37], hi: [2, 3], msg: 'Compare 65 vs 29 → swap!' },
    { arr: [18, 42, 29, 65, 54, 12, 37], hi: [3, 4], msg: 'Compare 65 vs 54 → swap!' },
    { arr: [18, 29, 42, 54, 12, 37, 65], hi: [4, 5], msg: 'Bubble smallest left → 12' },
    { arr: [18, 29, 12, 42, 37, 54, 65], hi: [1, 2], msg: 'Settling final position...' },
    { arr: [12, 18, 29, 37, 42, 54, 65], hi: [], done: true, msg: 'Sorted! O(n log n) with Merge/Quick' },
  ];

  const bsFrames = [
    { lo: 0, hi: 6, mid: 3, msg: 'mid = 3 → 23 < 38 (drop left half!)' },
    { lo: 4, hi: 6, mid: 5, msg: 'mid = 5 → 56 > 38 (drop right half!)' },
    { lo: 4, hi: 4, mid: 4, msg: 'Found 38 in just 3 steps! O(log n)', done: true },
  ];
  const bsArr = [5, 11, 17, 23, 38, 56, 72];

  const dpFrame = tick % 6;
  const dpVals = [1, 1, 2, 3, 5, 8];

  const bfsStep = tick % 7;
  const bfsOrder = [0, 1, 2, 3, 4, 5, 6];
  const bfsVisited = new Set(bfsOrder.slice(0, bfsStep + 1));

  const sf = sortFrames[tick % sortFrames.length];
  const bf = bsFrames[Math.floor(tick / 2) % bsFrames.length];

  return (
    <div className="relative rounded-2xl border border-white/[0.11] bg-[#070a11]/95 p-4 shadow-[0_24px_70px_-20px_rgba(56,189,248,0.28)] flex flex-col justify-between gap-3.5 min-h-[268px] overflow-hidden">
      <div className="pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full bg-sky-500/15 blur-2xl" />

      {/* Chrome Bar */}
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5 rounded-lg border border-white/[0.07] bg-white/[0.03] p-0.5">
          {DEMO_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`relative rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                mode === m.id ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {mode === m.id && (
                <motion.span
                  layoutId="heroShowcasePill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 -z-0 rounded-md bg-white/[0.12] border border-white/[0.08]"
                />
              )}
              <span className="relative z-10">{m.label}</span>
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          60 FPS
        </span>
      </div>

      {/* Stage */}
      <div className="relative flex-1 flex flex-col justify-center">
        {mode === 'sort' && (
          <div className="space-y-2.5">
            <div className="flex items-end justify-center gap-1.5 h-[116px] px-2">
              {sf.arr.map((val, i) => {
                const active = sf.hi.includes(i);
                return (
                  <motion.div
                    key={i}
                    animate={{ height: `${Math.round((val / 68) * 100)}%` }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className={`flex-1 max-w-[34px] rounded-t-md border transition-colors flex items-start justify-center pt-1 font-mono text-[9px] font-bold ${
                      sf.done
                        ? 'bg-emerald-400/80 border-emerald-200/60 text-[#052e16] shadow-[0_0_18px_rgba(52,211,153,0.35)]'
                        : active
                        ? 'bg-sky-400 border-sky-200/80 text-[#082f49] shadow-[0_0_18px_rgba(56,189,248,0.48)]'
                        : 'bg-white/[0.1] border-white/[0.1] text-zinc-400'
                    }`}
                  >
                    {val}
                  </motion.div>
                );
              })}
            </div>
            <p className={`text-center font-mono text-[10.5px] ${sf.done ? 'text-emerald-300' : 'text-sky-300'}`}>{sf.msg}</p>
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
                    animate={{ scale: isMid ? 1.14 : 1, opacity: active ? 1 : 0.22 }}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                      isMid && bf.done
                        ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_18px_rgba(52,211,153,0.45)]'
                        : isMid
                        ? 'border-amber-400 bg-amber-500/25 text-white shadow-[0_0_14px_rgba(251,191,36,0.35)]'
                        : 'border-white/[0.12] bg-white/[0.04] text-zinc-200'
                    }`}
                  >
                    {v}
                  </motion.div>
                );
              })}
            </div>
            <p className={`text-center font-mono text-[10.5px] ${bf.done ? 'text-emerald-300' : 'text-amber-300'}`}>{bf.msg}</p>
          </div>
        )}

        {mode === 'dp' && (
          <div className="space-y-3 py-2">
            <div className="flex items-center justify-center gap-1.5">
              {dpVals.map((v, i) => {
                const filled = i <= dpFrame;
                const curr = i === dpFrame;
                return (
                  <motion.div key={i} animate={{ scale: curr ? 1.14 : 1 }} className="flex flex-col items-center gap-1">
                    <span className="font-mono text-[9px] text-zinc-500">dp[{i}]</span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                        curr
                          ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_18px_rgba(52,211,153,0.45)]'
                          : filled
                          ? 'border-sky-400/45 bg-sky-500/15 text-sky-200'
                          : 'border-white/[0.06] bg-white/[0.02] text-zinc-700'
                      }`}
                    >
                      {filled ? v : '?'}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <p className="text-center font-mono text-[10.5px] text-emerald-300">dp[i] = dp[i-1] + dp[i-2] · O(n) cache</p>
          </div>
        )}

        {mode === 'bfs' && (
          <div className="space-y-1">
            <svg viewBox="0 0 226 128" className="w-full max-w-[260px] mx-auto block">
              {BFS_EDGES.map(([u, v], i) => {
                const active = bfsVisited.has(u) && bfsVisited.has(v);
                return (
                  <line
                    key={i}
                    x1={BFS_NODES[u].x}
                    y1={BFS_NODES[u].y}
                    x2={BFS_NODES[v].x}
                    y2={BFS_NODES[v].y}
                    stroke={active ? '#38bdf8' : 'rgba(255,255,255,0.12)'}
                    strokeWidth={active ? 2.2 : 1.3}
                  />
                );
              })}
              {BFS_NODES.map((n) => {
                const vis = bfsVisited.has(n.id);
                const cur = n.id === bfsOrder[bfsStep];
                return (
                  <g key={n.id}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={cur ? 13 : 11}
                      fill={cur ? '#34d399' : vis ? 'rgba(56,189,248,0.28)' : '#0f1420'}
                      stroke={cur ? '#a7f3d0' : vis ? '#38bdf8' : 'rgba(255,255,255,0.16)'}
                      strokeWidth={1.8}
                    />
                    <text x={n.x} y={n.y + 4} textAnchor="middle" fill={cur ? '#052e16' : '#f1f5f9'} fontSize="10" fontWeight="800" fontFamily="monospace">
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="text-center font-mono text-[10.5px] text-cyan-300">
              Level-order BFS wave · visiting {BFS_NODES[bfsOrder[bfsStep]].label}
            </p>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <button
        type="button"
        onClick={onTryFoundations}
        className="relative w-full rounded-xl border border-white/[0.09] bg-white/[0.04] py-2 text-[11.5px] font-semibold text-zinc-200 hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-sky-100 transition-all"
      >
        Explore all 19 Interactive Labs →
      </button>
    </div>
  );
}
