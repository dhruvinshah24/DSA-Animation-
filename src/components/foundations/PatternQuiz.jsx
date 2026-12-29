import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2, XCircle, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

const QUESTIONS = [
  {
    clue: '“Find the longest substring with AT MOST 2 distinct characters.”',
    options: ['Binary Search', 'Sliding Window', 'Monotonic Stack', 'Greedy'],
    answer: 'Sliding Window',
    why: 'Contiguous substring + “longest with at most K” = classic elastic Sliding Window in O(n)!',
  },
  {
    clue: '“Find the minimum eating speed k so Koko finishes all banana piles in ≤ h hours.”',
    options: ['Two Pointers', 'Linked List', 'Binary Search on Answers', 'Trie'],
    answer: 'Binary Search on Answers',
    why: 'Answers form a clean monotonic pattern: ❌ ❌ ❌ ✅ ✅ ✅. Binary search the speed range!',
  },
  {
    clue: '“For every bar in a histogram, find the next shorter bar to its right in O(n).”',
    options: ['Monotonic Stack', 'Heap', 'Union Find', 'Sliding Window'],
    answer: 'Monotonic Stack',
    why: 'Any taller bar buried behind a shorter one is useless forever — pop it with a Monotonic Stack!',
  },
  {
    clue: '“Count distinct ways to climb N stairs taking 1 or 2 steps at a time.”',
    options: ['Dynamic Programming', 'Greedy', 'Binary Search', 'Bit Manipulation'],
    answer: 'Dynamic Programming',
    why: 'Overlapping subproblems: ways(n) = ways(n-1) + ways(n-2). Cache results to smash O(2ⁿ) → O(n)!',
  },
  {
    clue: '“Every number appears TWICE except ONE lonely number. Find it in O(1) space.”',
    options: ['Merge Sort', 'Bit Manipulation (XOR)', 'Queue BFS', 'Prefix Sum'],
    answer: 'Bit Manipulation (XOR)',
    why: 'a ^ a = 0! XOR everything together and every duplicate cancels out magically!',
  },
  {
    clue: '“Schedule the maximum number of non-overlapping meetings in one room.”',
    options: ['Greedy (Sort by End Time)', 'Backtracking', 'Trie', 'DFS'],
    answer: 'Greedy (Sort by End Time)',
    why: 'Picking the meeting that finishes earliest always leaves maximum time for future meetings!',
  },
];

export function PatternQuiz({ onReward }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUESTIONS[idx];
  const isCorrect = picked === q.answer;

  const choose = (opt) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) {
      setScore((s) => s + 1);
      onReward?.();
    }
  };

  const next = () => {
    if (idx + 1 >= QUESTIONS.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#10131a] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-sky-400" />
          <h3 className="text-sm font-bold text-white">“Spot the Pattern” Quick Drill</h3>
        </div>
        <span className="font-mono text-xs text-zinc-400">
          Score: <strong className="text-emerald-300">{score}</strong> / {QUESTIONS.length}
        </span>
      </div>

      {finished ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center space-y-3">
          <Sparkles className="h-7 w-7 text-emerald-300 mx-auto" />
          <div className="text-lg font-extrabold text-white">
            You spotted {score} / {QUESTIONS.length} patterns!
          </div>
          <p className="text-xs text-zinc-300 max-w-md mx-auto">
            {score === QUESTIONS.length
              ? 'Interview assassin level! You recognize the optimal weapon instantly.'
              : 'Solid run! Play through the animated labs above and try again to hit 6/6.'}
          </p>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#090b10] hover:bg-zinc-200"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Play Again
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-4"
          >
            <div className="rounded-xl border border-white/[0.07] bg-[#0b0e14] p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-sky-400 mb-1">
                Interview Clue {idx + 1} of {QUESTIONS.length}
              </div>
              <p className="text-[15px] font-semibold text-white leading-relaxed">{q.clue}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {q.options.map((opt) => {
                const isSel = picked === opt;
                const isRight = opt === q.answer;
                let cls = 'border-white/[0.09] bg-[#0b0e14] text-zinc-200 hover:border-sky-400/50 hover:bg-sky-500/[0.06]';
                if (picked) {
                  if (isRight) cls = 'border-emerald-400 bg-emerald-500/15 text-emerald-100';
                  else if (isSel) cls = 'border-rose-400 bg-rose-500/15 text-rose-100';
                  else cls = 'border-white/[0.05] bg-white/[0.02] text-zinc-600';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => choose(opt)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs sm:text-[13px] font-semibold transition-all ${cls}`}
                  >
                    <span>{opt}</span>
                    {picked && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                    {picked && isSel && !isRight && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {picked && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
                  isCorrect
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                }`}
              >
                <span className="leading-relaxed">
                  <strong>{isCorrect ? 'Spot on!' : `Best match: ${q.answer}.`}</strong> {q.why}
                </span>
                <button
                  type="button"
                  onClick={next}
                  className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 font-bold text-[#090b10] hover:bg-zinc-200"
                >
                  {idx + 1 >= QUESTIONS.length ? 'See Score' : 'Next'} <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
