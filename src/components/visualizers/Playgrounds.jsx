import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Shuffle,
  RotateCcw,
  Plus,
  Minus,
  ArrowRight,
  Zap,
  Search,
  Trophy,
} from 'lucide-react';
import { getSortTraceByAlgo } from '../../engine/getTrace';
import { ArrayBarVisualizer } from './ArrayBarVisualizer';
import { DijkstraPlayground, MinHeapPlayground } from './ExtraPlaygrounds';

// 1. Basics Playground — Big-O Growth Visualizer
function BasicsPlayground() {
  const [n, setN] = useState(16);
  const metrics = [
    { name: 'O(1)', label: 'Constant', ops: 1, color: 'bg-emerald-400', text: 'text-emerald-300' },
    { name: 'O(log n)', label: 'Logarithmic', ops: Math.max(1, Math.round(Math.log2(n))), color: 'bg-cyan-400', text: 'text-cyan-300' },
    { name: 'O(n)', label: 'Linear', ops: n, color: 'bg-amber-400', text: 'text-amber-300' },
    { name: 'O(n log n)', label: 'Linearithmic', ops: Math.round(n * Math.log2(n)), color: 'bg-orange-400', text: 'text-orange-300' },
    { name: 'O(n²)', label: 'Quadratic', ops: n * n, color: 'bg-rose-500', text: 'text-rose-300' },
  ];
  const maxOps = n * n;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-white">Interactive Big-O Operation Counter</h4>
          <p className="text-xs text-slate-400">Drag input size <span className="font-mono text-cyan-300">n</span> and feel how fast O(n²) explodes!</p>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-700/80 px-3 py-1.5">
          <span className="font-mono text-xs text-slate-400">n =</span>
          <input
            type="range"
            min={2}
            max={64}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="speed-slider w-28 sm:w-40"
          />
          <span className="font-mono text-sm font-bold text-cyan-300 w-7 text-right">{n}</span>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
        {metrics.map((m) => {
          const pct = Math.max(2, Math.round((m.ops / maxOps) * 100));
          return (
            <div key={m.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className={`font-mono font-bold ${m.text}`}>{m.name}</span>
                  <span className="text-slate-500">{m.label}</span>
                </span>
                <span className="font-mono font-bold text-slate-200">{m.ops.toLocaleString()} ops</span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-900 overflow-hidden">
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                  className={`h-full rounded-full ${m.color}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 2. Sorting Race Mode — All 5 animated side-by-side!
function SortingRacePlayground() {
  const [baseArr, setBaseArr] = useState([34, 14, 29, 8, 42, 19, 12, 26]);
  const [tick, setTick] = useState(0);
  const [racing, setRacing] = useState(false);

  const algos = useMemo(
    () => [
      { id: 'selection', name: 'Selection Sort', tag: 'O(n²)' },
      { id: 'bubble', name: 'Bubble Sort', tag: 'O(n²)' },
      { id: 'insertion', name: 'Insertion Sort', tag: 'O(n²)' },
      { id: 'merge', name: 'Merge Sort', tag: 'O(n log n)' },
      { id: 'quick', name: 'Quick Sort', tag: 'O(n log n)' },
    ],
    []
  );

  const traces = useMemo(() => {
    const out = {};
    for (const a of algos) {
      out[a.id] = getSortTraceByAlgo(a.id, baseArr);
    }
    return out;
  }, [algos, baseArr]);

  const maxSteps = Math.max(...algos.map((a) => traces[a.id].length));

  useEffect(() => {
    if (!racing) return;
    if (tick >= maxSteps - 1) {
      setRacing(false);
      return;
    }
    const id = setTimeout(() => setTick((t) => t + 1), 240);
    return () => clearTimeout(id);
  }, [racing, tick, maxSteps]);

  const handleShuffle = () => {
    setRacing(false);
    setTick(0);
    const next = Array.from({ length: 8 }, () => Math.floor(Math.random() * 42) + 6);
    setBaseArr(next);
  };

  const handleRace = () => {
    if (tick >= maxSteps - 1) setTick(0);
    setRacing((r) => !r);
  };

  const finishedWinner = useMemo(() => {
    const sortedByLen = [...algos].sort((x, y) => traces[x.id].length - traces[y.id].length);
    return sortedByLen[0]?.id;
  }, [algos, traces]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            Side-by-Side Sorting Race
            <span className="rounded-full bg-cyan-500/15 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
              LIVE
            </span>
          </h4>
          <p className="text-xs text-slate-400">Watch all 5 Striver A2Z sorting algorithms race on the exact same input!</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <Shuffle className="h-3.5 w-3.5" /> Shuffle
          </button>
          <button
            type="button"
            onClick={() => {
              setRacing(false);
              setTick(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleRace}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-4 py-1.5 text-xs font-bold text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {racing ? 'Pause Race' : tick >= maxSteps - 1 ? 'Race Again' : 'Race All 5!'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {algos.map((algo) => {
          const list = traces[algo.id];
          const frameIdx = Math.min(tick, list.length - 1);
          const done = frameIdx === list.length - 1 && tick > 0;
          const isWinner = done && algo.id === finishedWinner;
          return (
            <div
              key={algo.id}
              className={`rounded-2xl border p-3 transition-colors ${
                done
                  ? 'border-emerald-500/45 bg-emerald-950/15'
                  : 'border-slate-800/80 bg-slate-900/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-white">
                  {algo.name}
                  {isWinner && <Trophy className="h-3.5 w-3.5 text-amber-400" />}
                </span>
                <span
                  className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    done
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {done ? `Done (${list.length} steps)` : `${frameIdx + 1}/${list.length}`}
                </span>
              </div>
              <ArrayBarVisualizer step={list[frameIdx]} compact />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 3. Arrays Playground — Push/Pop/Swap/Search
function ArraysPlayground() {
  const [arr, setArr] = useState([12, 27, 8, 42, 19, 35]);
  const [valInput, setValInput] = useState(50);
  const [highlight, setHighlight] = useState(-1);
  const [msg, setMsg] = useState('Try pushing, popping, swapping, or searching for a value!');

  const handlePush = () => {
    if (arr.length >= 10) return setMsg('Max 10 train cars in the playground!');
    const next = [...arr, Number(valInput) || 0];
    setArr(next);
    setHighlight(next.length - 1);
    setMsg(`Appended ${Number(valInput) || 0} at index [${next.length - 1}] in O(1)!`);
  };

  const handlePop = () => {
    if (!arr.length) return setMsg('Array is already empty!');
    const removed = arr[arr.length - 1];
    setArr(arr.slice(0, -1));
    setHighlight(-1);
    setMsg(`Popped ${removed} from the end in O(1)!`);
  };

  const handleSwap = () => {
    if (arr.length < 2) return;
    const i = Math.floor(Math.random() * arr.length);
    let j = Math.floor(Math.random() * arr.length);
    while (j === i) j = Math.floor(Math.random() * arr.length);
    const next = [...arr];
    [next[i], next[j]] = [next[j], next[i]];
    setArr(next);
    setHighlight(j);
    setMsg(`Swapped index [${i}] and [${j}] in O(1)!`);
  };

  const handleSearch = () => {
    const target = Number(valInput);
    const idx = arr.indexOf(target);
    setHighlight(idx);
    setMsg(
      idx >= 0
        ? `Found ${target} at index [${idx}]!`
        : `${target} not found in the array.`
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          value={valInput}
          onChange={(e) => setValInput(e.target.value)}
          className="w-20 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-white focus:border-cyan-400 focus:outline-none"
        />
        <button type="button" onClick={handlePush} className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30 transition-colors">
          <Plus className="h-3.5 w-3.5" /> Push
        </button>
        <button type="button" onClick={handlePop} className="inline-flex items-center gap-1 rounded-xl bg-rose-500/20 border border-rose-400/40 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/30 transition-colors">
          <Minus className="h-3.5 w-3.5" /> Pop
        </button>
        <button type="button" onClick={handleSwap} className="inline-flex items-center gap-1 rounded-xl bg-amber-500/20 border border-amber-400/40 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/30 transition-colors">
          <Shuffle className="h-3.5 w-3.5" /> Swap Random
        </button>
        <button type="button" onClick={handleSearch} className="inline-flex items-center gap-1 rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/30 transition-colors">
          <Search className="h-3.5 w-3.5" /> Search
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-5 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
          <AnimatePresence>
            {arr.map((v, idx) => (
              <motion.div
                layout
                key={`${idx}-${v}`}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: highlight === idx ? 1.12 : 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${
                    highlight === idx
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100 shadow-lg shadow-cyan-500/25'
                      : 'bg-slate-900 border-slate-700 text-slate-100'
                  }`}
                >
                  {v}
                </div>
                <span className="font-mono text-[10px] text-slate-500">[{idx}]</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <p className="mt-4 text-center text-xs font-mono text-cyan-300">{msg}</p>
      </div>
    </div>
  );
}

// 4. Binary Search Interactive Guess Game
function BinarySearchPlayground() {
  const [secret, setSecret] = useState(() => Math.floor(Math.random() * 64) + 1);
  const [lo, setLo] = useState(1);
  const [hi, setHi] = useState(64);
  const [guesses, setGuesses] = useState(0);
  const [found, setFound] = useState(false);

  const mid = Math.floor((lo + hi) / 2);

  const stepGuess = () => {
    if (found) return;
    setGuesses((g) => g + 1);
    if (mid === secret) setFound(true);
    else if (mid < secret) setLo(mid + 1);
    else setHi(mid - 1);
  };

  const reset = () => {
    setSecret(Math.floor(Math.random() * 64) + 1);
    setLo(1);
    setHi(64);
    setGuesses(0);
    setFound(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-white">Find the Hidden Number in 1..64</h4>
          <p className="text-xs text-slate-400">Worst case is just <span className="font-mono text-amber-300">log₂(64) = 6</span> guesses!</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={stepGuess}
            disabled={found}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-50 transition-colors"
          >
            <Zap className="h-3.5 w-3.5" />
            {found ? `Found ${secret}!` : `Guess mid = ${mid}`}
          </button>
          <button type="button" onClick={reset} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800">
            New Secret
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
        <div className="grid grid-cols-8 sm:grid-cols-16 gap-1">
          {Array.from({ length: 64 }, (_, i) => {
            const num = i + 1;
            const inRange = num >= lo && num <= hi;
            const isMid = num === mid && !found;
            const isSecret = found && num === secret;
            return (
              <div
                key={num}
                className={`h-7 rounded-md flex items-center justify-center font-mono text-[10px] font-bold border transition-all ${
                  isSecret
                    ? 'bg-emerald-500 border-emerald-300 text-slate-950 scale-110'
                    : isMid
                    ? 'bg-amber-400 border-amber-200 text-slate-950 scale-105'
                    : inRange
                    ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-200'
                    : 'bg-slate-900/30 border-slate-800/40 text-slate-700'
                }`}
              >
                {num}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex justify-between text-xs font-mono text-slate-400">
          <span>Active range: [{lo}..{hi}] ({Math.max(0, hi - lo + 1)} left)</span>
          <span className="text-emerald-300 font-bold">Guesses: {guesses} / 6 max</span>
        </div>
      </div>
    </div>
  );
}

// 5. Linked List Interactive Chain
function LinkedListPlayground() {
  const [nodes, setNodes] = useState([10, 20, 30, 40]);
  const [val, setVal] = useState(50);

  const prepend = () => {
    if (nodes.length >= 7) return;
    setNodes([Number(val) || 0, ...nodes]);
  };
  const append = () => {
    if (nodes.length >= 7) return;
    setNodes([...nodes, Number(val) || 0]);
  };
  const delHead = () => setNodes(nodes.slice(1));
  const reverse = () => setNodes([...nodes].reverse());

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="w-20 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-white"
        />
        <button type="button" onClick={prepend} className="rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30">
          + Head O(1)
        </button>
        <button type="button" onClick={append} className="rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/30">
          + Tail
        </button>
        <button type="button" onClick={delHead} className="rounded-xl bg-rose-500/20 border border-rose-400/40 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/30">
          Delete Head
        </button>
        <button type="button" onClick={reverse} className="rounded-xl bg-violet-500/20 border border-violet-400/40 px-3 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/30">
          Reverse Chain
        </button>
      </div>
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 grid-dots p-5 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto">
          {nodes.map((n, i) => (
            <React.Fragment key={`${i}-${n}`}>
              <motion.div
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center"
              >
                {i === 0 && <span className="text-[10px] font-mono text-rose-300 font-bold mb-1">HEAD</span>}
                <div className="flex h-12 w-14 items-center justify-center rounded-xl border-2 border-rose-400/60 bg-rose-500/15 font-mono text-sm font-bold text-white">
                  {n}
                </div>
              </motion.div>
              <ArrowRight className="h-4 w-4 text-slate-500 mt-4" />
            </React.Fragment>
          ))}
          <div className="rounded-lg border border-dashed border-slate-700 px-2.5 py-2 font-mono text-xs text-slate-500 mt-4">
            null
          </div>
        </div>
      </div>
    </div>
  );
}

// 6. Dual Stack & Queue Interactive Sandbox
function StackQueuePlayground() {
  const [stack, setStack] = useState([10, 20, 30]);
  const [queue, setQueue] = useState(['A', 'B', 'C']);
  const [counter, setCounter] = useState(40);
  const [letterIdx, setLetterIdx] = useState(3);
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Stack */}
      <div className="rounded-2xl border border-cyan-500/25 bg-slate-950/60 p-4 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-cyan-300">Stack (LIFO — Pancakes)</span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (stack.length >= 6) return;
                setStack([...stack, counter]);
                setCounter((c) => c + 10);
              }}
              className="rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-2.5 py-1 text-[11px] font-bold text-cyan-200 hover:bg-cyan-500/30"
            >
              Push
            </button>
            <button
              type="button"
              onClick={() => setStack(stack.slice(0, -1))}
              className="rounded-lg bg-rose-500/20 border border-rose-400/40 px-2.5 py-1 text-[11px] font-bold text-rose-200 hover:bg-rose-500/30"
            >
              Pop
            </button>
          </div>
        </div>
        <div className="mx-auto w-36 min-h-[150px] rounded-b-xl border-x-2 border-b-2 border-slate-700 bg-slate-900/50 p-2 flex flex-col-reverse gap-1.5">
          <AnimatePresence>
            {stack.map((v, i) => (
              <motion.div
                key={`s-${i}-${v}`}
                initial={{ y: -18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                className={`h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold border ${
                  i === stack.length - 1
                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100'
                    : 'bg-slate-800 border-slate-600 text-slate-300'
                }`}
              >
                {v}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Queue */}
      <div className="rounded-2xl border border-emerald-500/25 bg-slate-950/60 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-emerald-300">Queue (FIFO — Café Line)</span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (queue.length >= 6) return;
                setQueue([...queue, letters[letterIdx % 26]]);
                setLetterIdx((x) => x + 1);
              }}
              className="rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/30"
            >
              Enqueue
            </button>
            <button
              type="button"
              onClick={() => setQueue(queue.slice(1))}
              className="rounded-lg bg-rose-500/20 border border-rose-400/40 px-2.5 py-1 text-[11px] font-bold text-rose-200 hover:bg-rose-500/30"
            >
              Dequeue
            </button>
          </div>
        </div>
        <div className="my-auto flex items-center gap-2 border-y-2 border-slate-700 bg-slate-900/50 rounded-lg px-3 py-4 min-h-[76px] overflow-x-auto">
          <AnimatePresence>
            {queue.map((v, i) => (
              <motion.div
                layout
                key={`q-${i}-${v}`}
                initial={{ x: 24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -24, opacity: 0 }}
                className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center font-mono text-sm font-bold border ${
                  i === 0
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                    : 'bg-slate-800 border-slate-600 text-slate-300'
                }`}
              >
                {v}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
          <span>← FRONT (served next)</span>
          <span>REAR (joins here) →</span>
        </div>
      </div>
    </div>
  );
}

// 7. Trees Glowing BFS/DFS Sandbox
function TreesPlayground() {
  const [visited, setVisited] = useState([]);
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);

  const coords = [
    { x: 180, y: 30 },
    { x: 100, y: 92 },
    { x: 260, y: 92 },
    { x: 55, y: 155 },
    { x: 145, y: 155 },
    { x: 215, y: 155 },
    { x: 305, y: 155 },
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

  const run = (mode) => {
    if (running) return;
    setRunning(true);
    setVisited([]);
    const order = mode === 'bfs' ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 3, 4, 2, 5, 6];
    order.forEach((node, step) => {
      setTimeout(() => {
        setActive(node);
        setVisited((prev) => [...prev, node]);
        if (step === order.length - 1) {
          setTimeout(() => {
            setActive(-1);
            setRunning(false);
          }, 420);
        }
      }, step * 420);
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-slate-400">Trigger a glowing wave (BFS) or deep dive (DFS):</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => run('bfs')} disabled={running} className="rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30 disabled:opacity-50">
            Run BFS Wave
          </button>
          <button type="button" onClick={() => run('dfs')} disabled={running} className="rounded-xl bg-cyan-500/20 border border-cyan-400/40 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30 disabled:opacity-50">
            Run DFS Dive
          </button>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3 flex justify-center">
        <svg viewBox="0 0 360 190" className="w-full max-w-[380px]">
          {edges.map(([u, v], i) => (
            <line
              key={i}
              x1={coords[u].x}
              y1={coords[u].y}
              x2={coords[v].x}
              y2={coords[v].y}
              stroke={visited.includes(u) && visited.includes(v) ? '#34d399' : '#334155'}
              strokeWidth="2.5"
            />
          ))}
          {coords.map((c, idx) => (
            <g key={idx}>
              <circle
                cx={c.x}
                cy={c.y}
                r={19}
                fill={active === idx ? '#06b6d4' : visited.includes(idx) ? '#059669' : '#0f172a'}
                stroke={active === idx ? '#a5f3fc' : visited.includes(idx) ? '#6ee7b7' : '#475569'}
                strokeWidth="2.5"
              />
              <text x={c.x} y={c.y + 5} textAnchor="middle" className="font-mono text-xs font-bold fill-white">
                {idx + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
        <DijkstraPlayground />
        <MinHeapPlayground />
      </div>
    </div>
  );
}

// 8. DP Recursion vs Tabulation savings calculator
function DPPlayground() {
  const [n, setN] = useState(12);
  const fibNaiveCalls = (k) => (k <= 1 ? 1 : 1 + fibNaiveCalls(k - 1) + fibNaiveCalls(k - 2));
  const naive = fibNaiveCalls(Math.min(n, 20));
  const dpCalls = n + 1;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-white">Why Memoization Saves Your CPU</h4>
          <p className="text-xs text-slate-400">Compare work done computing Climbing Stairs for <span className="font-mono text-violet-300">n = {n}</span>:</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-700 px-3 py-1.5">
          <span className="font-mono text-xs text-slate-400">n</span>
          <input type="range" min={3} max={20} value={n} onChange={(e) => setN(Number(e.target.value))} className="speed-slider w-28" />
          <span className="font-mono text-sm font-bold text-violet-300">{n}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-rose-300">Plain Recursion O(2ⁿ)</div>
          <div className="font-mono text-3xl font-extrabold text-rose-200 mt-1">{naive.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">redundant function calls</div>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">DP Table O(n)</div>
          <div className="font-mono text-3xl font-extrabold text-emerald-200 mt-1">{dpCalls}</div>
          <div className="text-xs text-slate-400 mt-1">unique cells filled ({Math.round(naive / dpCalls)}× faster!)</div>
        </div>
      </div>
    </div>
  );
}

export function ModulePlayground({ type }) {
  switch (type) {
    case 'basics': return <BasicsPlayground />;
    case 'sorting-race': return <SortingRacePlayground />;
    case 'arrays': return <ArraysPlayground />;
    case 'binary-search': return <BinarySearchPlayground />;
    case 'linked-list': return <LinkedListPlayground />;
    case 'stack-queue': return <StackQueuePlayground />;
    case 'trees-graphs': return <TreesPlayground />;
    case 'dp-grid': return <DPPlayground />;
    default: return <BasicsPlayground />;
  }
}
