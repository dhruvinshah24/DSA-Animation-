import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Plus, Trash2 } from 'lucide-react';

// ── Dry-run Visualizer for Longest Substring Without Repeating Characters ──
export function SlidingWindowVisualizer({ step }) {
  if (!step) return null;
  const { str = '', left = 0, right = -1, bestRange = [0, -1], seen = {} } = step;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots px-4 py-8 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
          {str.split('').map((ch, idx) => {
            const inWin = idx >= left && idx <= right;
            const inBest = bestRange[1] >= bestRange[0] && idx >= bestRange[0] && idx <= bestRange[1];
            const isL = idx === left;
            const isR = idx === right;
            return (
              <div key={idx} className="relative flex flex-col items-center">
                <div className="h-6 mb-1 flex gap-0.5">
                  {isL && (
                    <span className="rounded bg-amber-500/25 border border-amber-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-200">
                      L
                    </span>
                  )}
                  {isR && (
                    <span className="rounded bg-cyan-500/25 border border-cyan-400/60 px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan-200">
                      R
                    </span>
                  )}
                </div>
                <motion.div
                  animate={{
                    scale: inWin ? 1.08 : 0.96,
                    y: inWin ? -3 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 font-mono text-lg font-bold transition-colors ${
                    inWin
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100 shadow-lg shadow-cyan-500/25'
                      : inBest
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-900/50 border-slate-800 text-slate-500'
                  }`}
                >
                  {ch}
                </motion.div>
                <span className="mt-1 font-mono text-[10px] text-slate-500">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Seen characters last-index map */}
      <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Last-Seen Index Map
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            Best: {bestRange[1] >= bestRange[0] ? `"${str.slice(bestRange[0], bestRange[1] + 1)}" (${bestRange[1] - bestRange[0] + 1})` : '—'}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(seen).length === 0 ? (
            <span className="font-mono text-xs text-slate-500">Empty</span>
          ) : (
            Object.entries(seen).map(([ch, pos]) => (
              <div
                key={ch}
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs"
              >
                <span className="font-bold text-white">'{ch}'</span>
                <span className="text-slate-400">→</span>
                <span className="font-bold text-emerald-300">{pos}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ── Interactive Dijkstra Weighted Graph Lab ──────────────────────────────────
const DIJ_NODES = [
  { id: 0, label: 'A', x: 60, y: 100 },
  { id: 1, label: 'B', x: 170, y: 38 },
  { id: 2, label: 'C', x: 170, y: 162 },
  { id: 3, label: 'D', x: 290, y: 38 },
  { id: 4, label: 'E', x: 290, y: 162 },
  { id: 5, label: 'F', x: 390, y: 100 },
];

const DIJ_EDGES = [
  { u: 0, v: 1, w: 4 },
  { u: 0, v: 2, w: 2 },
  { u: 1, v: 2, w: 1 },
  { u: 1, v: 3, w: 5 },
  { u: 2, v: 4, w: 8 },
  { u: 2, v: 3, w: 10 },
  { u: 3, v: 4, w: 2 },
  { u: 3, v: 5, w: 6 },
  { u: 4, v: 5, w: 3 },
];

const DIJ_STEPS = [
  { dist: [0, '∞', '∞', '∞', '∞', '∞'], settled: [], active: 0, edge: null, msg: 'Start at source A with dist[A] = 0. Push (0, A) into Min-Heap!' },
  { dist: [0, 4, 2, '∞', '∞', '∞'], settled: [0], active: 0, edge: [0, 2], msg: 'Relax from A: B=4, C=2. Min-Heap picks closest unsettled node: C (dist 2)!' },
  { dist: [0, 3, 2, 12, 10, '∞'], settled: [0, 2], active: 2, edge: [1, 2], msg: 'Shortcut! Via C → B costs 2+1=3 (beats 4!). Also D=12, E=10.' },
  { dist: [0, 3, 2, 8, 10, '∞'], settled: [0, 2, 1], active: 1, edge: [1, 3], msg: 'Pop B (3): relax B → D = 3+5=8 (beats 12!). Next closest is D (8).' },
  { dist: [0, 3, 2, 8, 10, 14], settled: [0, 2, 1, 3], active: 3, edge: [3, 5], msg: 'Pop D (8): D → E stays 10, D → F = 14.' },
  { dist: [0, 3, 2, 8, 10, 13], settled: [0, 2, 1, 3, 4], active: 4, edge: [4, 5], msg: 'Pop E (10): shortcut E → F = 10+3=13 (beats 14!)!' },
  { dist: [0, 3, 2, 8, 10, 13], settled: [0, 2, 1, 3, 4, 5], active: -1, edge: null, msg: 'All shortest paths locked! Optimal route A → C → B → D → F = 13 (or via E = 13).' },
];

export function DijkstraPlayground() {
  const [stepIdx, setStepIdx] = useState(0);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    if (!auto) return;
    if (stepIdx >= DIJ_STEPS.length - 1) {
      setAuto(false);
      return;
    }
    const id = setTimeout(() => setStepIdx((s) => s + 1), 1150);
    return () => clearTimeout(id);
  }, [auto, stepIdx]);

  const frame = DIJ_STEPS[stepIdx];

  return (
    <div className="space-y-3 rounded-2xl border border-cyan-500/25 bg-slate-950/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white">Dijkstra’s Shortest Path Live Relaxation</h4>
          <p className="text-[11px] text-slate-400">Greedy Min-Heap picks the closest node and relaxes outgoing weighted edges.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= DIJ_STEPS.length - 1) setStepIdx(0);
              setAuto((a) => !a);
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-cyan-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
          >
            <Play className="h-3 w-3 fill-current" /> {auto ? 'Pause' : 'Run Dijkstra'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAuto(false);
              setStepIdx((s) => (s + 1) % DIJ_STEPS.length);
            }}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
          >
            Step
          </button>
          <button
            type="button"
            onClick={() => {
              setAuto(false);
              setStepIdx(0);
            }}
            className="rounded-xl border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <svg viewBox="0 0 450 205" className="w-full max-w-[520px] mx-auto block">
        {DIJ_EDGES.map((e, i) => {
          const n1 = DIJ_NODES[e.u];
          const n2 = DIJ_NODES[e.v];
          const isLit = frame.edge && ((frame.edge[0] === e.u && frame.edge[1] === e.v) || (frame.edge[0] === e.v && frame.edge[1] === e.u));
          const mx = (n1.x + n2.x) / 2;
          const my = (n1.y + n2.y) / 2;
          return (
            <g key={i}>
              <line
                x1={n1.x}
                y1={n1.y}
                x2={n2.x}
                y2={n2.y}
                stroke={isLit ? '#22d3ee' : '#334155'}
                strokeWidth={isLit ? 4 : 2}
                className="transition-all duration-300"
              />
              <rect x={mx - 10} y={my - 9} width={20} height={18} rx={5} fill="#090f1d" stroke={isLit ? '#22d3ee' : '#475569'} />
              <text x={mx} y={my + 4} textAnchor="middle" className="font-mono text-[10px] font-bold fill-amber-300">
                {e.w}
              </text>
            </g>
          );
        })}

        {DIJ_NODES.map((node) => {
          const settled = frame.settled.includes(node.id);
          const active = frame.active === node.id;
          return (
            <g key={node.id}>
              {active && <circle cx={node.x} cy={node.y} r={27} fill="#22d3ee" opacity="0.22" />}
              <circle
                cx={node.x}
                cy={node.y}
                r={20}
                fill={active ? '#0891b2' : settled ? '#059669' : '#0f172a'}
                stroke={active ? '#67e8f9' : settled ? '#6ee7b7' : '#64748b'}
                strokeWidth={2.5}
              />
              <text x={node.x} y={node.y + 4} textAnchor="middle" className="font-mono text-xs font-extrabold fill-white">
                {node.label}
              </text>
              <text x={node.x} y={node.y + 34} textAnchor="middle" className="font-mono text-[10px] font-bold fill-cyan-300">
                d={frame.dist[node.id]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2 text-xs font-mono text-cyan-200 text-center">
        {frame.msg}
      </div>
    </div>
  );
}

// ── Interactive Min-Heap Playground ──────────────────────────────────────────
export function MinHeapPlayground() {
  const [heap, setHeap] = useState([5, 12, 9, 24, 18, 15]);
  const [input, setInput] = useState(3);
  const [msg, setMsg] = useState('Every parent is ≤ its children! Min is always at root index [0].');

  const pushVal = () => {
    if (heap.length >= 7) return setMsg('Max 7 nodes so tree stays crisp!');
    const next = [...heap, Number(input) || 1];
    let i = next.length - 1;
    let swaps = 0;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (next[p] <= next[i]) break;
      [next[p], next[i]] = [next[i], next[p]];
      i = p;
      swaps++;
    }
    setHeap(next);
    setInput(Math.floor(Math.random() * 25) + 1);
    setMsg(`Pushed value & bubbled up ${swaps} time(s) in O(log n)! New min = ${next[0]}.`);
  };

  const popMin = () => {
    if (!heap.length) return;
    const removed = heap[0];
    if (heap.length === 1) {
      setHeap([]);
      setMsg(`Popped min ${removed}. Heap is empty!`);
      return;
    }
    const next = [...heap];
    next[0] = next.pop();
    let i = 0;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let sm = i;
      if (l < next.length && next[l] < next[sm]) sm = l;
      if (r < next.length && next[r] < next[sm]) sm = r;
      if (sm === i) break;
      [next[i], next[sm]] = [next[sm], next[i]];
      i = sm;
    }
    setHeap(next);
    setMsg(`Popped min ${removed} & sifted down in O(log n)! New min = ${next[0]}.`);
  };

  const coords = [
    { x: 180, y: 30 },
    { x: 100, y: 92 },
    { x: 260, y: 92 },
    { x: 55, y: 155 },
    { x: 145, y: 155 },
    { x: 215, y: 155 },
    { x: 305, y: 155 },
  ];

  return (
    <div className="space-y-3 rounded-2xl border border-amber-500/25 bg-slate-950/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white">Interactive Min-Heap (Priority Queue)</h4>
          <p className="text-[11px] text-slate-400">Push or Pop Min and watch heapify restore order in O(log n)!</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-16 rounded-xl border border-slate-700 bg-slate-900 px-2 py-1.5 font-mono text-xs text-white"
          />
          <button type="button" onClick={pushVal} className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30">
            <Plus className="h-3.5 w-3.5" /> Push
          </button>
          <button type="button" onClick={popMin} className="inline-flex items-center gap-1 rounded-xl bg-rose-500/20 border border-rose-400/40 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/30">
            <Trash2 className="h-3.5 w-3.5" /> Pop Min
          </button>
        </div>
      </div>

      <svg viewBox="0 0 360 190" className="w-full max-w-[380px] mx-auto block">
        {heap.map((_, idx) => {
          if (idx === 0) return null;
          const p = Math.floor((idx - 1) / 2);
          return (
            <line
              key={`e-${idx}`}
              x1={coords[p].x}
              y1={coords[p].y}
              x2={coords[idx].x}
              y2={coords[idx].y}
              stroke="#475569"
              strokeWidth="2.5"
            />
          );
        })}
        {heap.map((v, idx) => (
          <g key={`n-${idx}`}>
            <circle
              cx={coords[idx].x}
              cy={coords[idx].y}
              r={19}
              fill={idx === 0 ? '#d97706' : '#0f172a'}
              stroke={idx === 0 ? '#fcd34d' : '#64748b'}
              strokeWidth="2.5"
            />
            <text x={coords[idx].x} y={coords[idx].y + 5} textAnchor="middle" className="font-mono text-xs font-bold fill-white">
              {v}
            </text>
          </g>
        ))}
      </svg>
      <div className="text-center font-mono text-[11px] text-amber-200">{msg}</div>
    </div>
  );
}
