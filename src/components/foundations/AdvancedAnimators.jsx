import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Link2 } from 'lucide-react';

// ── 1. BIG-O LIVE INTERACTIVE SVG GROWTH CURVES ──────────────────────────────
export function BigOCurveLesson() {
  const [n, setN] = useState(20);

  const W = 460;
  const H = 220;
  const PAD = 32;
  const maxN = 40;
  const maxY = 1600; // cap curve height cleanly at n^2 = 1600

  const toX = (x) => PAD + ((x / maxN) * (W - PAD * 2));
  const toY = (y) => H - PAD - (Math.min(y, maxY) / maxY) * (H - PAD * 2);

  const buildPath = (fn) => {
    const pts = [];
    for (let x = 1; x <= maxN; x++) {
      pts.push(`${x === 1 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(fn(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const curves = [
    { id: 'O(1)', fn: () => 8, val: 1, color: '#34d399', label: 'Instant' },
    { id: 'O(log n)', fn: (x) => Math.log2(x) * 8, val: Math.max(1, Math.round(Math.log2(n))), color: '#38bdf8', label: 'Dictionary' },
    { id: 'O(n)', fn: (x) => x * 4, val: n, color: '#fbbf24', label: 'Single scan' },
    { id: 'O(n log n)', fn: (x) => x * Math.log2(x) * 1.8, val: Math.round(n * Math.log2(n)), color: '#fb923c', label: 'Merge/Quick' },
    { id: 'O(n²)', fn: (x) => x * x, val: n * n, color: '#fb7185', label: 'Nested loops' },
  ];

  const estTime = (ops) => {
    // assume 10^7 ops/sec scale visualization for big intuition
    if (ops <= 100) return '< 0.01 ms';
    if (ops <= 1000) return '~0.1 ms';
    return `${(ops / 10000).toFixed(2)} ms`;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-zinc-300">
          Drag <span className="font-mono text-sky-400 font-bold">n</span> and watch the red <strong className="text-rose-300">O(n²)</strong> curve rocket straight off the chart!
        </p>
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.1] bg-[#0b0e14] px-3.5 py-1.5">
          <span className="font-mono text-xs text-zinc-400">n =</span>
          <input type="range" min={2} max={40} value={n} onChange={(e) => setN(Number(e.target.value))} className="speed-slider w-32" />
          <span className="font-mono text-sm font-bold text-sky-300 w-7 text-right">{n}</span>
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-4 items-center">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          {/* Axes */}
          <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="#334155" strokeWidth="1.5" />
          <line x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} stroke="#334155" strokeWidth="1.5" />
          {/* Current n guide line */}
          <line x1={toX(n)} y1={PAD} x2={toX(n)} y2={H - PAD} stroke="#38bdf8" strokeDasharray="4 4" opacity="0.45" />

          {curves.map((c) => (
            <g key={c.id}>
              <path d={buildPath(c.fn)} fill="none" stroke={c.color} strokeWidth="2.5" opacity="0.92" />
              <circle cx={toX(n)} cy={toY(c.fn(n))} r="5" fill={c.color} stroke="#070a11" strokeWidth="1.5" />
            </g>
          ))}

          <text x={W / 2} y={H - 8} textAnchor="middle" className="font-mono text-[10px] fill-zinc-500">
            Input Size (n) →
          </text>
          <text x={14} y={H / 2} textAnchor="middle" transform={`rotate(-90 14 ${H / 2})`} className="font-mono text-[10px] fill-zinc-500">
            Operations →
          </text>
        </svg>

        <div className="space-y-2">
          {curves.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#10131a] px-3 py-2 text-xs">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                <span className="font-mono font-bold text-white">{c.id}</span>
                <span className="text-[10px] text-zinc-500 hidden sm:inline">{c.label}</span>
              </span>
              <span className="font-mono font-bold" style={{ color: c.color }}>
                {c.val.toLocaleString()} ops <span className="text-[10px] text-zinc-500">({estTime(c.val)})</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 2. DISJOINT SET UNION (UNION-FIND) INTERACTIVE MERGER ────────────────────
const GROUP_COLORS = ['#38bdf8', '#34d399', '#fbbf24', '#a78bfa', '#fb7185', '#2dd4bf'];

export function DSUUnionFindLesson() {
  const [parent, setParent] = useState([0, 1, 2, 3, 4, 5]);
  const [selected, setSelected] = useState([]);
  const [msg, setMsg] = useState('Click ANY two nodes to run union(u, v) and watch them merge into one team!');

  const find = (p, x) => {
    let cur = x;
    while (p[cur] !== cur) cur = p[cur];
    return cur;
  };

  const handleClick = (id) => {
    if (selected.includes(id)) {
      setSelected([]);
      return;
    }
    const nextSel = [...selected, id];
    if (nextSel.length === 2) {
      const [u, v] = nextSel;
      const nextP = [...parent];
      const ru = find(nextP, u);
      const rv = find(nextP, v);
      if (ru === rv) {
        setMsg(`Node ${u} and Node ${v} ALREADY share root #${ru}! (Adding edge ${u}-${v} would create a CYCLE!)`);
      } else {
        // Path compression + union
        nextP[rv] = ru;
        for (let i = 0; i < nextP.length; i++) {
          if (find(nextP, i) === ru) nextP[i] = ru;
        }
        setParent(nextP);
        setMsg(`UNION(${u}, ${v})! Merged root #${rv} under boss #${ru} with Path Compression → O(α(n)) ≈ O(1)!`);
      }
      setSelected([]);
    } else {
      setSelected(nextSel);
      setMsg(`Selected node ${id}. Click a second node to merge their groups!`);
    }
  };

  const uniqueRoots = Array.from(new Set(parent.map((_, i) => find(parent, i))));

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-zinc-400">
            Connected Components: <strong className="text-sky-300 text-sm">{uniqueRoots.length}</strong>
          </span>
          <button
            type="button"
            onClick={() => { setParent([0, 1, 2, 3, 4, 5]); setSelected([]); setMsg('Reset! All 6 nodes are separate teams again.'); }}
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-2.5 py-1 text-zinc-400 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {parent.map((_, i) => {
            const root = find(parent, i);
            const color = GROUP_COLORS[root % GROUP_COLORS.length];
            const isSel = selected.includes(i);
            const isBoss = root === i;
            return (
              <motion.button
                key={i}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => handleClick(i)}
                style={{
                  borderColor: isSel ? '#fff' : color,
                  backgroundColor: `${color}20`,
                }}
                className="rounded-xl border-2 p-3 flex flex-col items-center gap-1 transition-all"
              >
                <span className="font-mono text-xl font-extrabold text-white">{i}</span>
                <span className="font-mono text-[10px] font-semibold" style={{ color }}>
                  {isBoss ? 'BOSS' : `root=${root}`}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Grouped view */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
          {uniqueRoots.map((root) => {
            const members = parent.map((_, i) => i).filter((i) => find(parent, i) === root);
            const color = GROUP_COLORS[root % GROUP_COLORS.length];
            return (
              <div
                key={root}
                style={{ borderColor: `${color}55`, backgroundColor: `${color}12` }}
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs text-white"
              >
                <Link2 className="h-3 w-3" style={{ color }} />
                <span>Team {root}:</span>
                <strong>{`{ ${members.join(', ')} }`}</strong>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] px-4 py-2.5 font-mono text-[12.5px] text-sky-200">
        {msg}
      </div>
    </div>
  );
}

// ── 3. KAHN'S TOPOLOGICAL SORT (COURSE PREREQUISITES DAG) ────────────────────
const COURSES = [
  { id: 0, name: 'Basics', x: 65, y: 80 },
  { id: 1, name: 'Arrays', x: 185, y: 40 },
  { id: 2, name: 'Recursion', x: 185, y: 120 },
  { id: 3, name: 'Trees', x: 310, y: 80 },
  { id: 4, name: 'DP', x: 425, y: 80 },
];
const PREREQS = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 4]];

const KAHN_STEPS = [
  { indeg: [0, 1, 1, 2, 2], taken: [], q: [0], msg: 'Only "Basics" has indegree 0 (zero prerequisites!). Enqueue it!' },
  { indeg: [0, 0, 0, 2, 2], taken: [0], q: [1, 2], msg: 'Finish Basics → unlock Arrays & Recursion! Both drop to indegree 0!' },
  { indeg: [0, 0, 0, 1, 2], taken: [0, 1], q: [2], msg: 'Finish Arrays → Trees drops from 2 prereqs to 1.' },
  { indeg: [0, 0, 0, 0, 1], taken: [0, 1, 2], q: [3], msg: 'Finish Recursion → Trees hits indegree 0 (UNLOCKED!), DP drops to 1.' },
  { indeg: [0, 0, 0, 0, 0], taken: [0, 1, 2, 3], q: [4], msg: 'Finish Trees → DP finally hits indegree 0!' },
  { indeg: [0, 0, 0, 0, 0], taken: [0, 1, 2, 3, 4], q: [], done: true, msg: 'All 5 courses ordered safely: Basics → Arrays → Recursion → Trees → DP! Zero cycles!' },
];

export function KahnTopoLesson() {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    if (!auto) return;
    if (idx >= KAHN_STEPS.length - 1) { setAuto(false); return; }
    const t = setTimeout(() => setIdx((i) => i + 1), 1100);
    return () => clearTimeout(t);
  }, [auto, idx]);

  const st = KAHN_STEPS[idx];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 space-y-3">
        <svg viewBox="0 0 490 165" className="w-full max-w-[560px] mx-auto block">
          <defs>
            <marker id="kahnArr" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
            </marker>
          </defs>
          {PREREQS.map(([u, v], i) => {
            const a = COURSES[u];
            const b = COURSES[v];
            const done = st.taken.includes(u);
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={done ? '#34d399' : '#334155'}
                strokeWidth={done ? 2.5 : 2}
                markerEnd="url(#kahnArr)"
              />
            );
          })}
          {COURSES.map((c) => {
            const isTaken = st.taken.includes(c.id);
            const isReady = st.q.includes(c.id);
            return (
              <g key={c.id}>
                {isReady && <circle cx={c.x} cy={c.y} r={30} fill="#38bdf8" opacity="0.2" />}
                <rect
                  x={c.x - 36}
                  y={c.y - 20}
                  width={72}
                  height={40}
                  rx={10}
                  fill={isTaken ? '#064e3b' : isReady ? '#0c4a6e' : '#111827'}
                  stroke={isTaken ? '#34d399' : isReady ? '#38bdf8' : '#475569'}
                  strokeWidth={2}
                />
                <text x={c.x} y={c.y - 2} textAnchor="middle" className="font-sans text-[11px] font-bold fill-white">
                  {c.name}
                </text>
                <text x={c.x} y={c.y + 12} textAnchor="middle" className="font-mono text-[9px] fill-zinc-300">
                  {isTaken ? 'DONE ✓' : `in=${st.indeg[c.id]}`}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
          <span className="text-zinc-500">Order:</span>
          {st.taken.length === 0 ? (
            <span className="text-zinc-600">none yet</span>
          ) : (
            st.taken.map((id) => (
              <span key={id} className="rounded-md bg-emerald-500/15 border border-emerald-400/40 px-2 py-0.5 text-emerald-200 font-bold">
                {COURSES[id].name}
              </span>
            ))
          )}
        </div>
      </div>

      <div className={`rounded-xl border px-4 py-2.5 text-[13px] font-medium ${st.done ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200' : 'border-white/[0.08] bg-[#0b0e14] text-zinc-200'}`}>
        {st.msg}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { if (idx >= KAHN_STEPS.length - 1) setIdx(0); setAuto((a) => !a); }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-bold text-[#090b10] hover:bg-sky-300"
        >
          <Play className="h-3.5 w-3.5 fill-current" /> {auto ? 'Pause' : 'Run Kahn’s BFS'}
        </button>
        <button
          type="button"
          onClick={() => { setAuto(false); setIdx((i) => Math.min(KAHN_STEPS.length - 1, i + 1)); }}
          disabled={idx >= KAHN_STEPS.length - 1}
          className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] disabled:opacity-40"
        >
          Next Wave
        </button>
        <button
          type="button"
          onClick={() => { setAuto(false); setIdx(0); }}
          className="rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs text-zinc-400 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
