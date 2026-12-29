import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── 1. Bit Manipulation: Single Number (XOR Cancellation) ────────────────────
export function SingleXorVisualizer({ step }) {
  if (!step) return null;
  const { arr = [], cursor = -1, prevAcc = 0, acc = 0, currVal = null, bitsPrev = '000000', bitsCurr = '000000', bitsAcc = '000000' } = step;

  const renderBitRow = (label, val, bits, highlightDiff = false, compareBits = null, color = 'text-sky-300') => (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0b0e14] px-3 py-2">
      <div className="min-w-[88px] font-mono text-xs">
        <span className="text-zinc-500">{label}</span>{' '}
        <span className={`font-bold ${color}`}>{val ?? '—'}</span>
      </div>
      <div className="flex gap-1">
        {bits.split('').map((b, i) => {
          const flipped = highlightDiff && compareBits && compareBits[i] === '1';
          return (
            <motion.span
              key={i}
              animate={{ scale: flipped ? [1, 1.18, 1] : 1 }}
              className={`flex h-7 w-7 items-center justify-center rounded-md border font-mono text-xs font-bold ${
                flipped
                  ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                  : b === '1'
                  ? 'border-sky-400/50 bg-sky-500/20 text-white'
                  : 'border-white/[0.06] bg-white/[0.02] text-zinc-600'
              }`}
            >
              {b}
            </motion.span>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-4 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
          {arr.map((v, i) => {
            const isCur = i === cursor;
            const isPast = i < cursor;
            return (
              <motion.div
                key={i}
                animate={{ scale: isCur ? 1.12 : 1, y: isCur ? -4 : 0 }}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                  isCur
                    ? 'border-amber-400 bg-amber-500/25 text-white shadow-[0_0_20px_rgba(251,191,36,0.35)]'
                    : isPast
                    ? 'border-white/[0.07] bg-white/[0.03] text-zinc-500'
                    : 'border-white/[0.12] bg-[#141923] text-zinc-200'
                }`}
              >
                {v}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        {renderBitRow('prev', prevAcc, bitsPrev, false, null, 'text-zinc-300')}
        {renderBitRow('^ cur', currVal ?? 0, bitsCurr, false, null, 'text-amber-300')}
        <div className="h-px bg-white/[0.1] my-1" />
        {renderBitRow('= ans', acc, bitsAcc, true, bitsCurr, 'text-emerald-300')}
      </div>
    </div>
  );
}

// ── 2. Bit Manipulation: Power Set via Bitmask ───────────────────────────────
export function BitmaskSubsetsVisualizer({ step }) {
  if (!step) return null;
  const { arr = [], mask = -1, maskBits = '000', pickedIdx = [], subsets = [] } = step;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-zinc-400">
            Active mask: <strong className="text-sky-300 text-sm">{mask >= 0 ? mask : '—'}</strong>{' '}
            <span className="text-amber-300">({maskBits})</span>
          </span>
          <span className="text-emerald-300 font-bold">{subsets.length} / {1 << arr.length} subsets</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          {arr.map((val, i) => {
            const on = pickedIdx.includes(i);
            return (
              <motion.div
                key={i}
                animate={{ scale: on ? 1.08 : 0.96, y: on ? -4 : 0 }}
                className={`flex flex-col items-center gap-1.5 rounded-xl border-2 px-5 py-3 font-mono ${
                  on
                    ? 'border-emerald-400 bg-emerald-500/20 text-white shadow-[0_0_20px_rgba(52,211,153,0.3)]'
                    : 'border-white/[0.08] bg-[#10131a] text-zinc-500'
                }`}
              >
                <span className={`text-[10px] font-bold ${on ? 'text-emerald-300' : 'text-zinc-600'}`}>
                  bit {i} = {on ? '1' : '0'}
                </span>
                <span className="text-xl font-extrabold">{val}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.07]">
          {subsets.map((s, idx) => (
            <motion.span
              key={idx}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                idx === subsets.length - 1
                  ? 'border-emerald-400 bg-emerald-500/25 text-white'
                  : 'border-white/[0.08] bg-white/[0.03] text-zinc-300'
              }`}
            >
              [{s.join(',')}]
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 3. Greedy: N Meetings in One Room ────────────────────────────────────────
export function NMeetingsVisualizer({ step }) {
  if (!step || !Array.isArray(step.meetings)) return null;
  const { meetings = [], decisions = [], booked = [], cursor = -1, maxEnd = 10 } = step;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 sm:p-5 space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between font-mono text-[10.5px] text-zinc-500 uppercase">
          <span>All Meetings (Sorted by End Time)</span>
          <span>0 → {maxEnd}</span>
        </div>
        {meetings.map((m, i) => {
          const dec = decisions[i];
          const isCur = i === cursor;
          const leftPct = (m.start / maxEnd) * 100;
          const widthPct = Math.max(8, ((m.end - m.start) / maxEnd) * 100);
          return (
            <div key={m.id} className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-zinc-400 w-7">{m.id}</span>
              <div className="relative h-7 flex-1 rounded-md bg-white/[0.03] border border-white/[0.05]">
                <motion.div
                  animate={{ scaleY: isCur ? 1.15 : 1 }}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className={`absolute top-0.5 bottom-0.5 rounded-md border flex items-center justify-center font-mono text-[10px] font-bold transition-colors ${
                    dec === 'pick'
                      ? 'bg-emerald-500/30 border-emerald-400 text-emerald-100'
                      : dec === 'skip'
                      ? 'bg-rose-500/15 border-rose-500/40 text-rose-300 line-through opacity-70'
                      : 'bg-white/[0.1] border-white/[0.2] text-zinc-300'
                  }`}
                >
                  {m.start}–{m.end}
                </motion.div>
              </div>
              <span className="w-12 text-right font-mono text-[10px] font-bold">
                {dec === 'pick' ? <span className="text-emerald-400">BOOK</span> : dec === 'skip' ? <span className="text-rose-400">SKIP</span> : ''}
              </span>
            </div>
          );
        })}
      </div>

      {/* Single Room Track */}
      <div className="pt-3 border-t border-white/[0.07] space-y-1.5">
        <div className="font-mono text-[10.5px] uppercase text-emerald-400">
          Conference Room 1 Schedule ({booked.length} booked)
        </div>
        <div className="relative h-10 rounded-lg bg-[#0c111a] border border-emerald-500/25">
          {booked.map((m) => {
            const leftPct = (m.start / maxEnd) * 100;
            const widthPct = Math.max(8, ((m.end - m.start) / maxEnd) * 100);
            return (
              <motion.div
                layout
                key={m.id}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                className="absolute top-1.5 bottom-1.5 rounded-md border border-emerald-300 bg-emerald-500/30 flex items-center justify-center font-mono text-[10px] font-extrabold text-white shadow-[0_0_14px_rgba(52,211,153,0.3)]"
              >
                {m.id}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── 4. Upgraded LRU Cache (GET/PUT + HashMap + Doubly LL) ────────────────────
export function LRUOpsVisualizer({ step }) {
  if (!step) return null;
  const { ops = [], cursor = -1, dll = [], mapKeys = {}, capacity = 3, event, activeKey, evicted } = step;

  return (
    <div className="space-y-4">
      {/* Operations strip */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-3.5 overflow-x-auto">
        <div className="text-[10.5px] font-mono uppercase text-zinc-500 mb-2">Operation Stream</div>
        <div className="flex gap-2 min-w-max">
          {ops.map((o, i) => (
            <div
              key={i}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-all ${
                i === cursor
                  ? event === 'hit'
                    ? 'border-emerald-400 bg-emerald-500/25 text-emerald-100 scale-105'
                    : event === 'miss' || event === 'evict'
                    ? 'border-rose-400 bg-rose-500/20 text-rose-100 scale-105'
                    : 'border-sky-400 bg-sky-500/25 text-white scale-105'
                  : i < cursor
                  ? 'border-white/[0.05] bg-white/[0.02] text-zinc-600'
                  : 'border-white/[0.1] bg-[#10131a] text-zinc-300'
              }`}
            >
              {o.op === 'PUT' ? `PUT(${o.k},${o.v})` : `GET(${o.k})`}
            </div>
          ))}
        </div>
      </div>

      {/* Doubly Linked List */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-5 space-y-3">
        <div className="flex items-center justify-between font-mono text-[10.5px]">
          <span className="text-emerald-300 font-bold">← HEAD (MRU)</span>
          <span className="text-zinc-500">Capacity: {dll.length}/{capacity}</span>
          <span className="text-rose-300 font-bold">TAIL (LRU) →</span>
        </div>
        <div className="flex items-center justify-center gap-3 min-h-[76px] flex-wrap">
          <AnimatePresence>
            {dll.map((node, idx) => (
              <motion.div
                layout
                key={node.k}
                initial={{ scale: 0.6, opacity: 0, x: -16 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.6, opacity: 0, x: 20 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className={`relative flex flex-col items-center justify-center h-16 w-20 rounded-xl border-2 font-mono ${
                  node.k === activeKey && event === 'hit'
                    ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_22px_rgba(52,211,153,0.45)]'
                    : idx === 0
                    ? 'border-sky-400 bg-sky-500/20 text-white'
                    : idx === dll.length - 1 && dll.length === capacity
                    ? 'border-rose-400/60 bg-rose-500/15 text-rose-100'
                    : 'border-white/[0.15] bg-[#141923] text-zinc-200'
                }`}
              >
                <span className="text-[10px] text-zinc-400">key {node.k}</span>
                <span className="text-base font-extrabold">{node.v}</span>
                {idx < dll.length - 1 && (
                  <span className="absolute -right-3 text-zinc-500 text-xs">⇄</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {dll.length === 0 && <span className="font-mono text-xs text-zinc-600">Cache empty</span>}
        </div>
        {evicted && (
          <div className="text-center font-mono text-xs text-rose-300 font-bold">
            Evicted LRU tail: key {evicted.k} ("{evicted.v}")
          </div>
        )}
      </div>

      {/* HashMap index */}
      <div className="rounded-xl border border-violet-500/25 bg-violet-950/15 p-3">
        <div className="text-[10.5px] font-mono uppercase text-violet-300 font-bold mb-1.5">
          HashMap (O(1) key → DLL node)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(mapKeys).length === 0 ? (
            <span className="font-mono text-xs text-zinc-600">empty {`{ }`}</span>
          ) : (
            Object.entries(mapKeys).map(([k, ptr]) => (
              <span key={k} className="rounded-md border border-violet-400/35 bg-violet-500/15 px-2 py-0.5 font-mono text-xs text-violet-200">
                <strong>{k}</strong> → {ptr}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ── 5. Binary Trees: Lowest Common Ancestor (LCA) ────────────────────────────
const TREE_COORDS = [
  { x: 200, y: 34 },
  { x: 105, y: 106 },
  { x: 295, y: 106 },
  { x: 55, y: 180 },
  { x: 155, y: 180 },
  { x: 245, y: 180 },
  { x: 345, y: 180 },
];
const TREE_EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

export function LCAVisualizer({ step }) {
  if (!step) return null;
  const { nodes = [], p, q, active = -1, returns = {}, lcaIdx = -1 } = step;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-4 flex flex-col items-center">
      <div className="flex gap-3 font-mono text-[11px] mb-2">
        <span className="rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-amber-200 font-bold">
          Target p = {p}
        </span>
        <span className="rounded bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 text-sky-200 font-bold">
          Target q = {q}
        </span>
      </div>
      <svg viewBox="0 0 400 220" className="w-full max-w-[440px]">
        {TREE_EDGES.map(([u, v], i) => (
          <line
            key={i}
            x1={TREE_COORDS[u].x}
            y1={TREE_COORDS[u].y}
            x2={TREE_COORDS[v].x}
            y2={TREE_COORDS[v].y}
            stroke={lcaIdx === u ? '#34d399' : '#334155'}
            strokeWidth={lcaIdx === u ? 3 : 2}
          />
        ))}
        {nodes.map((val, idx) => {
          const isLca = idx === lcaIdx;
          const isTarget = val === p || val === q;
          const isAct = idx === active;
          const retVal = returns[idx];
          return (
            <g key={idx}>
              {(isLca || isAct) && (
                <circle cx={TREE_COORDS[idx].x} cy={TREE_COORDS[idx].y} r={28} fill={isLca ? '#10b981' : '#38bdf8'} opacity="0.22" />
              )}
              <circle
                cx={TREE_COORDS[idx].x}
                cy={TREE_COORDS[idx].y}
                r={21}
                fill={isLca ? '#059669' : isAct ? '#0284c7' : isTarget ? '#b45309' : '#111827'}
                stroke={isLca ? '#6ee7b7' : isAct ? '#7dd3fc' : isTarget ? '#fcd34d' : '#475569'}
                strokeWidth={2.5}
              />
              <text x={TREE_COORDS[idx].x} y={TREE_COORDS[idx].y + 5} textAnchor="middle" className="font-mono text-sm font-bold fill-white">
                {val}
              </text>
              {retVal !== undefined && (
                <text x={TREE_COORDS[idx].x} y={TREE_COORDS[idx].y + 34} textAnchor="middle" className="font-mono text-[9.5px] font-bold fill-emerald-300">
                  ↑{retVal}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ── 6. BST: Validate BST with [min, max] Bounds ──────────────────────────────
export function BSTValidateVisualizer({ step }) {
  if (!step) return null;
  const { nodes = [], active = -1, bounds = {}, status = {} } = step;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-4 flex flex-col items-center">
      <svg viewBox="0 0 400 228" className="w-full max-w-[440px]">
        {TREE_EDGES.map(([u, v], i) => (
          <line
            key={i}
            x1={TREE_COORDS[u].x}
            y1={TREE_COORDS[u].y}
            x2={TREE_COORDS[v].x}
            y2={TREE_COORDS[v].y}
            stroke="#334155"
            strokeWidth={2}
          />
        ))}
        {nodes.map((val, idx) => {
          const st = status[idx];
          const isAct = idx === active;
          return (
            <g key={idx}>
              {isAct && (
                <circle
                  cx={TREE_COORDS[idx].x}
                  cy={TREE_COORDS[idx].y}
                  r={28}
                  fill={st === 'bad' ? '#f43f5e' : '#10b981'}
                  opacity="0.22"
                />
              )}
              <circle
                cx={TREE_COORDS[idx].x}
                cy={TREE_COORDS[idx].y}
                r={20}
                fill={st === 'bad' ? '#881337' : st === 'ok' ? '#064e3b' : '#111827'}
                stroke={st === 'bad' ? '#fb7185' : st === 'ok' ? '#34d399' : '#475569'}
                strokeWidth={2.5}
              />
              <text x={TREE_COORDS[idx].x} y={TREE_COORDS[idx].y + 5} textAnchor="middle" className="font-mono text-sm font-bold fill-white">
                {val}
              </text>
              {bounds[idx] && (
                <text
                  x={TREE_COORDS[idx].x}
                  y={TREE_COORDS[idx].y + 33}
                  textAnchor="middle"
                  className={`font-mono text-[8.5px] font-bold ${st === 'bad' ? 'fill-rose-300' : 'fill-sky-300'}`}
                >
                  {bounds[idx]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
