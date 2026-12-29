import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function DigitsVisualizer({ step }) {
  if (!step) return null;
  const { n, count, peeled = [] } = step;
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-500/10 px-6 py-4 text-center min-w-[140px]">
          <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">Remaining n</div>
          <motion.div
            key={n}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            className="font-mono text-3xl font-extrabold text-white mt-1"
          >
            {n}
          </motion.div>
        </div>
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-4 text-center min-w-[140px]">
          <div className="text-[11px] uppercase tracking-wider text-emerald-300 font-semibold">Count</div>
          <motion.div
            key={count}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="font-mono text-3xl font-extrabold text-emerald-200 mt-1"
          >
            {count}
          </motion.div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 min-h-[48px]">
        <span className="text-xs text-slate-400 mr-1">Peeled digits:</span>
        {peeled.length === 0 ? (
          <span className="font-mono text-xs text-slate-600">none yet</span>
        ) : (
          peeled.map((d, i) => (
            <motion.div
              key={`${i}-${d}`}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="h-10 w-10 rounded-lg border border-amber-400/50 bg-amber-500/15 flex items-center justify-center font-mono font-bold text-amber-200"
            >
              {d}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

export function GcdVisualizer({ step }) {
  if (!step) return null;
  const { a, b, history = [] } = step;
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-5 space-y-4">
      <div className="flex items-center justify-center gap-4">
        <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-5 py-3 text-center">
          <div className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">a</div>
          <div className="font-mono text-2xl font-extrabold text-white">{a}</div>
        </div>
        <span className="font-mono text-slate-500 text-lg">%</span>
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/15 px-5 py-3 text-center">
          <div className="text-[10px] uppercase tracking-wider text-amber-300 font-bold">b</div>
          <div className="font-mono text-2xl font-extrabold text-white">{b}</div>
        </div>
      </div>
      <div className="space-y-1.5 max-w-sm mx-auto">
        {history.map((row, idx) => (
          <motion.div
            key={idx}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center justify-between rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-1.5 font-mono text-xs"
          >
            <span className="text-slate-300">
              {row.a} % {row.b}
            </span>
            <span className="text-emerald-300 font-bold">= {row.rem}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function LinkedListReverseVisualizer({ step }) {
  if (!step) return null;
  const { arr = [], prev = -1, curr = -1, flipped = [] } = step;
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-6 overflow-x-auto">
      <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
        <div className="rounded-lg border border-dashed border-slate-700 px-2.5 py-2 font-mono text-xs text-slate-500">
          null
        </div>
        {arr.map((val, idx) => {
          const isFlipped = flipped.includes(idx);
          const isPrev = prev === idx;
          const isCurr = curr === idx;
          return (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center">
                {isFlipped ? (
                  <ArrowLeft className="h-4 w-4 text-emerald-400" />
                ) : idx === 0 ? (
                  <span className="text-slate-700 text-xs">·</span>
                ) : (
                  <ArrowRight className="h-4 w-4 text-slate-500" />
                )}
              </div>
              <div className="relative flex flex-col items-center">
                <div className="h-6 mb-1 flex gap-1">
                  {isPrev && (
                    <span className="rounded bg-emerald-500/20 border border-emerald-400/50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-200">
                      prev
                    </span>
                  )}
                  {isCurr && (
                    <span className="rounded bg-cyan-500/20 border border-cyan-400/50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan-200">
                      curr
                    </span>
                  )}
                </div>
                <motion.div
                  animate={{ scale: isCurr ? 1.1 : 1 }}
                  className={`flex h-12 w-14 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                    isCurr
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100 shadow-lg shadow-cyan-500/25'
                      : isFlipped
                      ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-100'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  {val}
                </motion.div>
              </div>
            </React.Fragment>
          );
        })}
        <ArrowRight className="h-4 w-4 text-slate-600" />
        <div className="rounded-lg border border-dashed border-slate-700 px-2.5 py-2 font-mono text-xs text-slate-500">
          null
        </div>
      </div>
    </div>
  );
}

export function LinkedListCycleVisualizer({ step }) {
  if (!step) return null;
  const { arr = [], slow = 0, fast = 0, cycleEntry = 1, met = false } = step;
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-6 overflow-x-auto">
      <div className="flex flex-col items-center min-w-max mx-auto">
        <div className="flex items-center gap-3">
          {arr.map((val, idx) => {
            const isSlow = slow === idx;
            const isFast = fast === idx;
            const isBoth = isSlow && isFast;
            return (
              <React.Fragment key={idx}>
                <div className="relative flex flex-col items-center">
                  <div className="h-6 mb-1 flex gap-1">
                    {isSlow && (
                      <span className="rounded bg-amber-500/20 border border-amber-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-200">
                        🐢
                      </span>
                    )}
                    {isFast && (
                      <span className="rounded bg-cyan-500/20 border border-cyan-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan-200">
                        🐇
                      </span>
                    )}
                  </div>
                  <motion.div
                    animate={{ scale: isBoth ? 1.16 : isSlow || isFast ? 1.07 : 1 }}
                    className={`flex h-12 w-14 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                      isBoth && met
                        ? 'bg-rose-500/25 border-rose-400 text-rose-100 shadow-lg shadow-rose-500/35'
                        : isFast
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100'
                        : isSlow
                        ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                        : 'bg-slate-900 border-slate-700 text-slate-200'
                    }`}
                  >
                    {val}
                  </motion.div>
                  <span className="mt-1 font-mono text-[10px] text-slate-500">[{idx}]</span>
                </div>
                {idx < arr.length - 1 && <ArrowRight className="h-4 w-4 text-slate-500 mb-4" />}
              </React.Fragment>
            );
          })}
        </div>
        <div className="mt-2 rounded-full border border-dashed border-rose-500/40 bg-rose-500/10 px-4 py-1 font-mono text-[11px] text-rose-300">
          ↩ tail.next loops back to index {cycleEntry} (value {arr[cycleEntry]})
        </div>
      </div>
    </div>
  );
}

export function TreeTraversalVisualizer({ step }) {
  if (!step) return null;
  const { nodes = [1, 2, 3, 4, 5, 6, 7], active = -1, visited = [] } = step;
  const coords = [
    { x: 200, y: 36 },
    { x: 110, y: 108 },
    { x: 290, y: 108 },
    { x: 60, y: 184 },
    { x: 160, y: 184 },
    { x: 240, y: 184 },
    { x: 340, y: 184 },
  ];
  const edges = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6],
  ];

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-4 flex flex-col items-center">
      <svg viewBox="0 0 400 225" className="w-full max-w-[430px] h-auto overflow-visible">
        {edges.map(([u, v], idx) => {
          const lit = visited.includes(u) && visited.includes(v);
          return (
            <line
              key={idx}
              x1={coords[u].x}
              y1={coords[u].y}
              x2={coords[v].x}
              y2={coords[v].y}
              stroke={lit ? '#34d399' : '#334155'}
              strokeWidth={lit ? 3 : 2}
              className="transition-all duration-300"
            />
          );
        })}
        {nodes.map((val, idx) => {
          const isAct = active === idx;
          const isVis = visited.includes(idx);
          const fill = isAct ? '#0891b2' : isVis ? '#059669' : '#0f172a';
          const stroke = isAct ? '#67e8f9' : isVis ? '#6ee7b7' : '#475569';
          return (
            <g key={idx}>
              {isAct && (
                <circle cx={coords[idx].x} cy={coords[idx].y} r={28} fill="#22d3ee" opacity="0.22" />
              )}
              <circle
                cx={coords[idx].x}
                cy={coords[idx].y}
                r={21}
                fill={fill}
                stroke={stroke}
                strokeWidth={2.5}
                className="transition-all duration-300"
              />
              <text
                x={coords[idx].x}
                y={coords[idx].y + 5}
                textAnchor="middle"
                className="font-mono text-sm font-bold fill-white"
              >
                {val}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-xs">
        <span className="text-slate-400">Order:</span>
        {visited.map((i, k) => (
          <span
            key={k}
            className="rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 font-mono font-bold text-emerald-200"
          >
            {nodes[i]}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DPStairsVisualizer({ step }) {
  if (!step) return null;
  const { dp = [], active = -1, deps = [] } = step;
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-5 overflow-x-auto">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-300 mb-3 text-center">
        Tabulation Table: dp[i] = dp[i-1] + dp[i-2]
      </div>
      <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
        {dp.map((val, idx) => {
          const isAct = active === idx;
          const isDep = deps.includes(idx);
          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <span className="font-mono text-[10px] text-slate-500">dp[{idx}]</span>
              <motion.div
                animate={{ scale: isAct ? 1.12 : 1 }}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                  isAct
                    ? 'bg-violet-500/30 border-violet-400 text-violet-100 shadow-lg shadow-violet-500/30'
                    : isDep
                    ? 'bg-cyan-500/20 border-cyan-400/70 text-cyan-100'
                    : val !== null
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900/50 border-slate-800 text-slate-600'
                }`}
              >
                {val === null ? '?' : val}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DPKnapsackVisualizer({ step }) {
  if (!step) return null;
  const { wt = [], val = [], W = 6, dp = [], activeCell = null } = step;
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 overflow-x-auto">
      <div className="flex flex-wrap justify-center gap-3 text-[11px] font-mono text-slate-400 mb-3">
        {wt.map((w, i) => (
          <span key={i} className="rounded-md bg-slate-900 border border-slate-800 px-2 py-0.5">
            Item {i + 1}: wt={w}, val={val[i]}
          </span>
        ))}
      </div>
      <table className="mx-auto border-collapse font-mono text-xs">
        <thead>
          <tr>
            <th className="px-2 py-1 text-slate-500">i \ w</th>
            {Array.from({ length: W + 1 }, (_, w) => (
              <th key={w} className="px-2.5 py-1 text-cyan-400">{w}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dp.map((row, i) => (
            <tr key={i}>
              <td className="px-2 py-1 text-slate-400 font-semibold">{i === 0 ? '0' : `#${i}`}</td>
              {row.map((cell, w) => {
                const isAct = activeCell && activeCell[0] === i && activeCell[1] === w;
                return (
                  <td
                    key={w}
                    className={`h-9 w-10 text-center border border-slate-800 font-bold transition-colors ${
                      isAct
                        ? 'bg-violet-500/35 text-white border-violet-400'
                        : cell > 0
                        ? 'bg-emerald-500/10 text-emerald-200'
                        : 'bg-slate-900/40 text-slate-500'
                    }`}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
