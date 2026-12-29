import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Terminal,
  Lightbulb,
  Clock,
  Sparkles,
} from 'lucide-react';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

const CHALLENGES = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    fnName: 'twoSum',
    prompt: 'Return the two indices [i, j] such that nums[i] + nums[j] === target. Aim for O(n) using a Map!',
    hint: 'Store each visited value → index. At index i, check if (target - nums[i]) is already in the map!',
    starter: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [-1, -1];
}`,
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: 'kadane',
    title: 'Maximum Subarray (Kadane’s)',
    difficulty: 'Medium',
    fnName: 'maxSubArray',
    prompt: 'Return the largest possible sum of any contiguous subarray in O(n) time and O(1) space.',
    hint: 'Update best BEFORE resetting running sum to 0 when it dips negative (handles all-negative inputs!).',
    starter: `function maxSubArray(nums) {
  let sum = 0;
  let best = -Infinity;
  for (const x of nums) {
    sum += x;
    best = Math.max(best, sum);
    if (sum < 0) sum = 0;
  }
  return best;
}`,
    tests: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[-5, -2, -8, -1]], expected: -1 },
    ],
  },
  {
    id: 'valid-parens',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    fnName: 'isValid',
    prompt: 'Given a string containing (), {}, [], return true if every opener is closed in the exact right order.',
    hint: 'Push openers onto a stack. When a closer arrives, pop top and verify it matches!',
    starter: `function isValid(s) {
  const stack = [];
  const match = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else {
      if (stack.pop() !== match[ch]) return false;
    }
  }
  return stack.length === 0;
}`,
    tests: [
      { args: ['{[()()]}'], expected: true },
      { args: ['([)]'], expected: false },
      { args: ['(([]){})'], expected: true },
      { args: ['('], expected: false },
    ],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    fnName: 'search',
    prompt: 'Find target inside a sorted array in O(log n) time. Return -1 if not found.',
    hint: 'Keep closed range [lo, hi], test mid = lo + Math.floor((hi - lo) / 2), discard half each iteration.',
    starter: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
    ],
  },
  {
    id: 'climb-stairs',
    title: 'Climbing Stairs (DP)',
    difficulty: 'Easy',
    fnName: 'climbStairs',
    prompt: 'Count distinct ways to climb n stairs taking 1 or 2 steps at a time in O(1) space!',
    hint: 'Only keep the last 2 answers: prev2 and prev1. Update both in a simple loop!',
    starter: `function climbStairs(n) {
  let prev2 = 1, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`,
    tests: [
      { args: [2], expected: 2 },
      { args: [5], expected: 8 },
      { args: [10], expected: 89 },
    ],
  },
  {
    id: 'single-number',
    title: 'Single Number (XOR)',
    difficulty: 'Easy',
    fnName: 'singleNumber',
    prompt: 'Every element appears twice except one. Find the lone number in O(n) time and O(1) space!',
    hint: 'XOR everything together — a ^ a = 0 cancels all pairs!',
    starter: `function singleNumber(nums) {
  let ans = 0;
  for (const x of nums) {
    ans ^= x;
  }
  return ans;
}`,
    tests: [
      { args: [[2, 2, 1]], expected: 1 },
      { args: [[4, 1, 2, 1, 2]], expected: 4 },
      { args: [[9]], expected: 9 },
    ],
  },
  {
    id: 'stock-profit',
    title: 'Buy & Sell Stock',
    difficulty: 'Easy',
    fnName: 'maxProfit',
    prompt: 'Given daily stock prices, return the maximum profit from ONE buy followed by ONE sell.',
    hint: 'Track minPrice seen so far; maximize (price - minPrice) on every day!',
    starter: `function maxProfit(prices) {
  let minPrice = Infinity, best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}`,
    tests: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 },
      { args: [[2, 4, 1, 9]], expected: 8 },
    ],
  },
  {
    id: 'move-zeroes',
    title: 'Move Zeroes',
    difficulty: 'Easy',
    fnName: 'moveZeroes',
    prompt: 'Move all 0s to the end of the array while keeping non-zero order intact. Return the array!',
    hint: 'Slow pointer j marks the next write slot for non-zeros; swap whenever nums[i] !== 0!',
    starter: `function moveZeroes(nums) {
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[j], nums[i]] = [nums[i], nums[j]];
      j++;
    }
  }
  return nums;
}`,
    tests: [
      { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { args: [[0]], expected: [0] },
      { args: [[1, 0, 2, 0, 3]], expected: [1, 2, 3, 0, 0] },
    ],
  },
  {
    id: 'majority-element',
    title: 'Majority Element (Moore)',
    difficulty: 'Easy',
    fnName: 'majorityElement',
    prompt: 'Find the element appearing more than n/2 times using O(1) extra space!',
    hint: 'Matching votes +1, different votes -1; when count hits 0 adopt the new candidate!',
    starter: `function majorityElement(nums) {
  let cand = 0, count = 0;
  for (const x of nums) {
    if (count === 0) cand = x;
    count += (x === cand) ? 1 : -1;
  }
  return cand;
}`,
    tests: [
      { args: [[3, 2, 3]], expected: 3 },
      { args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2 },
    ],
  },
  {
    id: 'lcs-dp',
    title: 'Longest Common Subsequence (DP)',
    difficulty: 'Medium',
    fnName: 'longestCommonSubsequence',
    prompt: 'Return the length of the longest subsequence shared by text1 and text2 using a 2D DP grid.',
    hint: 'If chars match: 1 + diagonal. Otherwise: max(cell above, cell left).',
    starter: `function longestCommonSubsequence(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}`,
    tests: [
      { args: ['abcde', 'ace'], expected: 3 },
      { args: ['abc', 'abc'], expected: 3 },
      { args: ['abc', 'def'], expected: 0 },
    ],
  },
];

export function CodeArenaView({ onSolveChallenge }) {
  const [selectedId, setSelectedId] = useState(CHALLENGES[0].id);
  const [code, setCode] = useState(CHALLENGES[0].starter);
  const [results, setResults] = useState(null);
  const [logs, setLogs] = useState([]);
  const [runtimeMs, setRuntimeMs] = useState(null);
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);

  const ch = CHALLENGES.find((c) => c.id === selectedId) || CHALLENGES[0];

  useEffect(() => {
    setCode(ch.starter);
    setResults(null);
    setLogs([]);
    setError('');
    setRuntimeMs(null);
    setShowHint(false);
  }, [ch.id, ch.starter]);

  const runTests = () => {
    setError('');
    setLogs([]);
    setResults(null);
    const captured = [];
    const mockConsole = {
      log: (...args) => captured.push(args.map((a) => JSON.stringify(a)).join(' ')),
    };

    try {
      const start = performance.now();
      // Compile user code with shadowed console in isolated function scope
      const factory = new Function('console', `${code}\nreturn typeof ${ch.fnName} === 'function' ? ${ch.fnName} : null;`);
      const userFn = factory(mockConsole);
      if (!userFn) {
        setError(`Could not find function "${ch.fnName}". Keep its name intact!`);
        return;
      }

      const out = ch.tests.map((t, i) => {
        const clonedArgs = t.args.map((a) => (Array.isArray(a) ? [...a] : a));
        const actual = userFn(...clonedArgs);
        const passed = JSON.stringify(actual) === JSON.stringify(t.expected);
        return { index: i + 1, args: t.args, expected: t.expected, actual, passed };
      });
      const elapsed = Math.max(0.01, performance.now() - start);
      setRuntimeMs(elapsed.toFixed(2));
      setLogs(captured);
      setResults(out);

      if (out.every((r) => r.passed)) {
        sfx.success();
        fireCelebration(true);
        onSolveChallenge?.(`arena-${ch.id}`, ch.difficulty, true);
      } else {
        sfx.error();
      }
    } catch (err) {
      setError(err?.message || 'Runtime error while executing code.');
    }
  };

  const allPassed = results && results.every((r) => r.passed);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
            In-Browser Practice Runner
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Live Code Arena
          </h1>
          <p className="text-[13px] text-zinc-400 mt-0.5">
            Edit real JavaScript, hit <strong className="text-zinc-200">Run Tests</strong>, inspect outputs, and earn confetti + XP right inside the browser!
          </p>
        </div>
      </div>

      {/* Challenge Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CHALLENGES.map((item) => {
          const active = item.id === ch.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-sky-400/50 bg-sky-500/15 text-white'
                  : 'border-white/[0.08] bg-[#10131a] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>{item.title}</span>
              <span className={`text-[10px] font-mono ${item.difficulty === 'Easy' ? 'text-emerald-400' : 'text-amber-400'}`}>
                {item.difficulty}
              </span>
            </button>
          );
        })}
      </div>

      {/* Split IDE */}
      <div className="grid grid-cols-1 xl:grid-cols-[0.85fr_1.15fr] gap-5 items-start">
        {/* Left: Prompt & Test Cases */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">{ch.title}</h2>
              <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-sky-300">
                {ch.fnName}()
              </span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-zinc-300">{ch.prompt}</p>

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHint ? 'Hide Hint' : 'Show Intuition Hint'}
            </button>
            {showHint && (
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-3 text-xs leading-relaxed text-amber-100">
                {ch.hint}
              </div>
            )}
          </div>

          {/* Test Results Panel */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" /> Test Cases
              </span>
              {runtimeMs && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300">
                  <Clock className="h-3 w-3" /> {runtimeMs} ms
                </span>
              )}
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 p-3 font-mono text-xs text-rose-200">
                Error: {error}
              </div>
            )}

            {allPassed && (
              <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-bold text-emerald-200 flex items-center gap-2">
                <Sparkles className="h-4 w-4" /> All {results.length} test cases PASSED! Clean execution!
              </div>
            )}

            <div className="space-y-2">
              {ch.tests.map((t, idx) => {
                const res = results?.[idx];
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3 font-mono text-xs space-y-1 ${
                      !res
                        ? 'border-white/[0.06] bg-[#0b0e14]'
                        : res.passed
                        ? 'border-emerald-400/35 bg-emerald-500/[0.06]'
                        : 'border-rose-400/35 bg-rose-500/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Case {idx + 1}</span>
                      {res && (
                        res.passed
                          ? <span className="inline-flex items-center gap-1 text-emerald-300 font-bold"><CheckCircle2 className="h-3.5 w-3.5" /> PASS</span>
                          : <span className="inline-flex items-center gap-1 text-rose-300 font-bold"><XCircle className="h-3.5 w-3.5" /> FAIL</span>
                      )}
                    </div>
                    <div className="text-zinc-300 break-all">in: {JSON.stringify(t.args)}</div>
                    <div className="text-emerald-300/90">expected: {JSON.stringify(t.expected)}</div>
                    {res && !res.passed && (
                      <div className="text-rose-300">actual: {JSON.stringify(res.actual)}</div>
                    )}
                  </div>
                );
              })}
            </div>

            {logs.length > 0 && (
              <div className="rounded-xl border border-white/[0.07] bg-[#06070b] p-3 font-mono text-[11px] text-sky-300 space-y-1">
                <div className="text-zinc-500 uppercase text-[10px]">console.log output</div>
                {logs.map((l, i) => <div key={i}>{l}</div>)}
              </div>
            )}
          </div>
        </div>

        {/* Right: Code Editor (with line numbers, Tab indent & Ctrl+Enter run!) */}
        <div className="rounded-2xl border border-white/[0.1] bg-[#070a11] overflow-hidden shadow-xl">
          <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0c0f16] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 text-zinc-300 font-semibold">{ch.id}.js</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => { setCode(ch.starter); setResults(null); setError(''); }}
                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-2.5 py-1 text-[11px] text-zinc-400 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
              <button
                type="button"
                onClick={runTests}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-1.5 text-xs font-extrabold text-[#090b10] hover:bg-emerald-300 transition-colors"
              >
                <Play className="h-3 w-3 fill-current" /> Run Tests
              </button>
            </div>
          </div>

          <div className="flex bg-[#070a11] font-mono text-[13px] leading-6 max-h-[480px] overflow-auto">
            {/* Synchronized Line-Number Gutter */}
            <div
              aria-hidden="true"
              className="select-none py-5 pl-3 pr-3 text-right text-zinc-600 border-r border-white/[0.05] shrink-0"
            >
              {code.split('\n').map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                  e.preventDefault();
                  runTests();
                  return;
                }
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const { selectionStart, selectionEnd, value } = e.target;
                  const next = value.slice(0, selectionStart) + '  ' + value.slice(selectionEnd);
                  setCode(next);
                  requestAnimationFrame(() => {
                    e.target.selectionStart = e.target.selectionEnd = selectionStart + 2;
                  });
                }
              }}
              spellCheck={false}
              rows={Math.max(18, code.split('\n').length + 1)}
              className="flex-1 min-w-0 bg-transparent py-5 px-4 text-zinc-100 focus:outline-none resize-none whitespace-pre overflow-x-auto"
              aria-label={`Code editor for ${ch.title}`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#0a0d14] px-4 py-2 text-[11px] text-zinc-500 font-mono">
            <span>Tab indents 2 spaces · console.log(...) supported</span>
            <span className="text-zinc-400">Ctrl + Enter to Run</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
