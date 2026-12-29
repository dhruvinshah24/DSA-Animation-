import React from 'react';
import { motion } from 'framer-motion';

// ── 7. Real Dijkstra Weighted Graph + Min-Heap PQ + Distance Table ───────────
export function DijkstraVisualizer({ step }) {
  if (!step || !Array.isArray(step.nodes)) return null;
  const { nodes = [], edges = [], dist = [], settled = [], active = -1, activeEdge = null, pq = [] } = step;

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-4">
        <svg viewBox="0 0 450 205" className="w-full max-w-[500px] mx-auto block">
          {edges.map((e, i) => {
            const n1 = nodes[e.u];
            const n2 = nodes[e.v];
            const isLit = activeEdge && ((activeEdge[0] === e.u && activeEdge[1] === e.v) || (activeEdge[0] === e.v && activeEdge[1] === e.u));
            const mx = (n1.x + n2.x) / 2;
            const my = (n1.y + n2.y) / 2;
            return (
              <g key={i}>
                <line
                  x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                  stroke={isLit ? '#38bdf8' : '#334155'}
                  strokeWidth={isLit ? 4 : 2}
                />
                <rect x={mx - 10} y={my - 9} width={20} height={18} rx={5} fill="#090f1d" stroke={isLit ? '#38bdf8' : '#475569'} />
                <text x={mx} y={my + 4} textAnchor="middle" className="font-mono text-[10px] font-bold fill-amber-300">
                  {e.w}
                </text>
              </g>
            );
          })}
          {nodes.map((node) => {
            const isSettled = settled.includes(node.id);
            const isAct = active === node.id;
            return (
              <g key={node.id}>
                {isAct && <circle cx={node.x} cy={node.y} r={27} fill="#38bdf8" opacity="0.24" />}
                <circle
                  cx={node.x} cy={node.y} r={20}
                  fill={isAct ? '#0284c7' : isSettled ? '#059669' : '#111827'}
                  stroke={isAct ? '#7dd3fc' : isSettled ? '#6ee7b7' : '#64748b'}
                  strokeWidth={2.5}
                />
                <text x={node.x} y={node.y + 4} textAnchor="middle" className="font-mono text-xs font-extrabold fill-white">
                  {node.label}
                </text>
                <text x={node.x} y={node.y + 34} textAnchor="middle" className="font-mono text-[10px] font-bold fill-sky-300">
                  d={dist[node.id]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Distance Table + Min-Heap Priority Queue */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/[0.08] bg-[#0b0e14] p-3">
          <div className="text-[10px] font-mono uppercase text-zinc-500 mb-2">Distance Table (from A)</div>
          <div className="flex flex-wrap gap-1.5">
            {nodes.map((n, i) => (
              <span key={n.id} className={`rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${settled.includes(n.id) ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200' : 'border-white/[0.08] bg-white/[0.03] text-zinc-300'}`}>
                {n.label}:{dist[i]}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-amber-500/25 bg-amber-950/15 p-3">
          <div className="text-[10px] font-mono uppercase text-amber-300 font-bold mb-2">Min-Heap Priority Queue</div>
          <div className="flex flex-wrap gap-1.5 min-h-[24px]">
            {pq.length === 0 ? (
              <span className="font-mono text-xs text-zinc-600">empty</span>
            ) : (
              pq.map((item, i) => (
                <span key={`${i}-${item}`} className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${i === 0 ? 'border-amber-400 bg-amber-500/25 text-amber-100' : 'border-white/[0.08] bg-white/[0.04] text-zinc-300'}`}>
                  {item}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 8. Kahn's Topological Sort (DAG) ─────────────────────────────────────────
export function KahnVisualizer({ step }) {
  if (!step || !Array.isArray(step.nodes)) return null;
  const { nodes = [], edges = [], indeg = [], queue = [], order = [], active = -1 } = step;

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4">
        <svg viewBox="0 0 490 170" className="w-full max-w-[540px] mx-auto block">
          <defs>
            <marker id="kArrViz" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
            </marker>
          </defs>
          {edges.map(([u, v], i) => (
            <line
              key={i}
              x1={nodes[u].x} y1={nodes[u].y} x2={nodes[v].x} y2={nodes[v].y}
              stroke={order.includes(u) ? '#34d399' : '#334155'}
              strokeWidth={order.includes(u) ? 2.5 : 2}
              markerEnd="url(#kArrViz)"
            />
          ))}
          {nodes.map((n) => {
            const done = order.includes(n.id);
            const inQ = queue.includes(n.id);
            const isAct = active === n.id;
            return (
              <g key={n.id}>
                {(isAct || inQ) && <rect x={n.x - 41} y={n.y - 25} width={82} height={50} rx={12} fill="#38bdf8" opacity="0.16" />}
                <rect
                  x={n.x - 36} y={n.y - 20} width={72} height={40} rx={10}
                  fill={done ? '#064e3b' : inQ ? '#0c4a6e' : '#111827'}
                  stroke={done ? '#34d399' : inQ ? '#38bdf8' : '#475569'}
                  strokeWidth={2}
                />
                <text x={n.x} y={n.y - 2} textAnchor="middle" className="font-sans text-[11px] font-bold fill-white">
                  {n.label}
                </text>
                <text x={n.x} y={n.y + 12} textAnchor="middle" className="font-mono text-[9.5px] fill-zinc-300">
                  {done ? 'DONE ✓' : `in=${indeg[n.id]}`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="rounded-xl border border-sky-400/25 bg-sky-500/[0.06] p-3">
          <span className="text-[10px] uppercase text-sky-300 font-bold block mb-1">BFS Queue (in == 0)</span>
          <div className="flex flex-wrap gap-1.5 min-h-[22px]">
            {queue.length === 0 ? <span className="text-zinc-600">empty</span> : queue.map((id) => (
              <span key={id} className="rounded bg-sky-500/25 border border-sky-400/40 px-2 py-0.5 text-sky-100 font-bold">{nodes[id].label}</span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-3">
          <span className="text-[10px] uppercase text-emerald-300 font-bold block mb-1">Topological Order</span>
          <div className="flex flex-wrap gap-1.5 min-h-[22px]">
            {order.length === 0 ? <span className="text-zinc-600">none yet</span> : order.map((id) => (
              <span key={id} className="rounded bg-emerald-500/25 border border-emerald-400/40 px-2 py-0.5 text-emerald-100 font-bold">{nodes[id].label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 9. Disjoint Set Union (DSU / Union-Find) ─────────────────────────────────
const DSU_COLORS = ['#38bdf8', '#34d399', '#fbbf24', '#a78bfa', '#fb7185', '#2dd4bf'];

export function DSUVisualizer({ step }) {
  if (!step || !Array.isArray(step.parent)) return null;
  const { parent = [], rank = [], pair = null, result = '' } = step;

  const find = (x) => {
    let cur = x;
    while (parent[cur] !== cur) cur = parent[cur];
    return cur;
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] grid-dots p-5 space-y-4">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {parent.map((par, i) => {
          const root = find(i);
          const color = DSU_COLORS[root % DSU_COLORS.length];
          const isPair = pair && (pair[0] === i || pair[1] === i);
          return (
            <motion.div
              key={i}
              animate={{ scale: isPair ? 1.09 : 1 }}
              style={{ borderColor: isPair ? (result === 'cycle' ? '#fb7185' : '#fff') : color, backgroundColor: `${color}1e` }}
              className="rounded-xl border-2 p-3 text-center font-mono"
            >
              <div className="text-xl font-extrabold text-white">{i}</div>
              <div className="text-[10px] font-bold mt-0.5" style={{ color }}>
                {par === i ? 'ROOT' : `p=${par}`}
              </div>
              <div className="text-[9px] text-zinc-500">r={rank[i]}</div>
            </motion.div>
          );
        })}
      </div>
      <div className="text-center font-mono text-[11px] text-zinc-400">
        Same border color = same connected component (Path Compression flattens `p` straight to ROOT!)
      </div>
    </div>
  );
}

// ── 10. Upgraded 0/1 Knapsack (Pick/Skip Badges + Backtrack Chosen Items!) ───
export function KnapsackFullVisualizer({ step }) {
  if (!step || !Array.isArray(step.dp)) return null;
  const { wt = [], val = [], W = 6, dp = [], activeCell = null, decision = '', chosenCells = [], chosenItems = [] } = step;

  const isChosen = (r, c) => chosenCells.some(([cr, cc]) => cr === r && cc === c);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 overflow-x-auto space-y-3">
      <div className="flex flex-wrap justify-center gap-2 text-[11px] font-mono">
        {wt.map((w, i) => {
          const picked = chosenItems.includes(i + 1);
          return (
            <span key={i} className={`rounded-lg border px-2.5 py-1 font-bold ${picked ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.3)]' : 'border-white/[0.08] bg-white/[0.03] text-zinc-400'}`}>
              {picked ? '✓ ' : ''}Item #{i + 1}: wt={w}, val={val[i]}
            </span>
          );
        })}
      </div>

      <table className="mx-auto border-collapse font-mono text-xs">
        <thead>
          <tr>
            <th className="px-2 py-1 text-zinc-500">i \ w</th>
            {Array.from({ length: W + 1 }, (_, w) => (
              <th key={w} className="px-2.5 py-1 text-sky-400">{w}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dp.map((row, i) => (
            <tr key={i}>
              <td className="px-2 py-1 text-zinc-400 font-bold">{i === 0 ? '0' : `#${i}`}</td>
              {row.map((cell, w) => {
                const isAct = activeCell && activeCell[0] === i && activeCell[1] === w;
                const onPath = isChosen(i, w);
                return (
                  <td
                    key={w}
                    className={`h-9 w-10 text-center border border-white/[0.08] font-bold transition-colors ${
                      onPath
                        ? 'bg-emerald-500/30 border-emerald-400 text-white'
                        : isAct
                        ? decision === 'pick'
                          ? 'bg-amber-500/35 border-amber-400 text-white'
                          : 'bg-sky-500/30 border-sky-400 text-white'
                        : cell > 0
                        ? 'bg-white/[0.04] text-zinc-200'
                        : 'bg-[#0b0e14] text-zinc-600'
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

// ── 11. Trie Traversal Visualizer ────────────────────────────────────────────
export function TrieVisualizer({ step }) {
  if (!step) return null;
  const { words = [], query = '', path = [''], status = 'start', nodes = {}, failedChar } = step;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-zinc-400">Dictionary: [{words.join(', ')}]</span>
          <span className={`font-bold ${status === 'miss' ? 'text-rose-300' : status === 'exact' ? 'text-emerald-300' : 'text-sky-300'}`}>
            query = "{query}"
          </span>
        </div>

        {/* Character chain walk */}
        <div className="flex items-center justify-center flex-wrap gap-2 py-2">
          {path.map((prefix, idx) => {
            const node = nodes[prefix];
            const isLast = idx === path.length - 1;
            const isEnd = Boolean(node?.isEnd);
            return (
              <React.Fragment key={`${prefix}-${idx}`}>
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: isLast ? 1.12 : 1, opacity: 1 }}
                  className={`flex flex-col items-center justify-center h-14 min-w-[54px] px-2 rounded-xl border-2 font-mono ${
                    isLast && status === 'exact'
                      ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_20px_rgba(52,211,153,0.4)]'
                      : isEnd
                      ? 'border-amber-400/70 bg-amber-500/15 text-amber-100'
                      : 'border-sky-400/60 bg-sky-500/15 text-sky-100'
                  }`}
                >
                  <span className="text-sm font-extrabold">{node?.ch || 'ROOT'}</span>
                  <span className="text-[8.5px] font-bold opacity-80">{isEnd ? 'isEnd ★' : prefix || 'start'}</span>
                </motion.div>
                {(idx < path.length - 1 || failedChar) && <span className="text-zinc-500 font-mono">→</span>}
              </React.Fragment>
            );
          })}
          {failedChar && (
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              className="flex flex-col items-center justify-center h-14 min-w-[54px] rounded-xl border-2 border-dashed border-rose-400 bg-rose-500/20 font-mono text-rose-200"
            >
              <span className="text-sm font-extrabold">'{failedChar}'</span>
              <span className="text-[8.5px] font-bold">MISSING</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── 12. KMP Pattern Matching + LPS Table Jump ────────────────────────────────
export function KMPVisualizer({ step }) {
  if (!step) return null;
  const { text = '', pat = '', lps = [], i = 0, j = 0, status = 'start', matchStart = -1 } = step;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-[#070a11] p-4 sm:p-5 overflow-x-auto space-y-4">
        {/* Text row */}
        <div className="space-y-1.5 min-w-max">
          <div className="font-mono text-[10px] uppercase text-zinc-500">Text (pointer i NEVER moves backward!)</div>
          <div className="flex gap-1">
            {text.split('').map((c, idx) => {
              const inFound = matchStart >= 0 && idx >= matchStart && idx < matchStart + pat.length;
              const isI = idx === i && matchStart < 0;
              return (
                <div key={idx} className="flex flex-col items-center gap-0.5">
                  <span className="h-4 font-mono text-[9px] font-bold text-sky-400">{isI ? 'i' : ''}</span>
                  <div className={`flex h-9 w-8 items-center justify-center rounded-md border font-mono text-xs font-bold ${
                    inFound
                      ? 'border-emerald-400 bg-emerald-500/30 text-white'
                      : isI
                      ? status === 'match'
                        ? 'border-emerald-400 bg-emerald-500/20 text-white'
                        : 'border-rose-400 bg-rose-500/20 text-rose-100'
                      : 'border-white/[0.1] bg-[#141923] text-zinc-300'
                  }`}>
                    {c}
                  </div>
                  <span className="font-mono text-[8.5px] text-zinc-600">{idx}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pattern + LPS table */}
        <div className="space-y-1.5 min-w-max pt-2 border-t border-white/[0.07]">
          <div className="font-mono text-[10px] uppercase text-amber-300">Pattern & LPS Jump Table</div>
          <div className="flex gap-1.5">
            {pat.split('').map((c, idx) => {
              const isJ = idx === j && matchStart < 0;
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-md border-2 font-mono text-xs font-bold ${
                    isJ
                      ? status === 'jump'
                        ? 'border-amber-400 bg-amber-500/25 text-white'
                        : 'border-sky-400 bg-sky-500/25 text-white'
                      : 'border-white/[0.12] bg-[#10131a] text-zinc-300'
                  }`}>
                    {c}
                  </div>
                  <div className="font-mono text-[10px] text-amber-300 font-bold">
                    {lps[idx]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
