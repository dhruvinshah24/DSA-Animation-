// Timed Mock Interview Simulator Presets, Phase Timers & Scoring Logic

export const MOCK_TRACKS = [
  {
    id: 'swe-arrays',
    label: 'SWE · Arrays & Two Pointers',
    desc: 'Sliding window, hash maps, intervals & 2-pointer classics.',
    steps: [1, 3, 10, 12],
    includeSql: false,
  },
  {
    id: 'graphs-dp',
    label: 'Graphs & Dynamic Programming',
    desc: 'BFS/DFS, Dijkstra, Topo Sort, Knapsack & LCS patterns.',
    steps: [13, 14, 15, 16],
    includeSql: false,
  },
  {
    id: 'mixed-a2z',
    label: 'Mixed Striver A2Z',
    desc: 'Surprise interview round sampled across all 18 steps.',
    steps: null,
    includeSql: false,
  },
  {
    id: 'analyst-sql',
    label: 'Analyst (Arrays + SQL)',
    desc: '1 DSA problem (Arrays/Hashing) + 1 SQL Arcade challenge.',
    steps: [3, 10, 12],
    includeSql: true,
  },
];

export const MOCK_PHASES_45 = [
  { id: 'read', label: 'Read & Clarify', minutes: 5, tip: 'Confirm input types, constraints, empty/negative edge cases, and expected output format.' },
  { id: 'brute', label: 'Brute Force', minutes: 5, tip: 'State the simplest working baseline aloud + its Time/Space Big-O.' },
  { id: 'optimize', label: 'Optimize', minutes: 10, tip: 'Spot repeated work. Apply Hash Map, Two Pointers, Binary Search, Heap, or DP.' },
  { id: 'code', label: 'Code & Dry-Run', minutes: 20, tip: 'Write clean modular code and dry-run line-by-line on a normal + tricky example.' },
  { id: 'edges', label: 'Edge Cases', minutes: 5, tip: 'Verify n=0, n=1, duplicates, all negatives, overflow, and disconnected graphs.' },
];

export const MOCK_PHASES_15 = [
  { id: 'read', label: 'Read & Clarify', minutes: 2, tip: 'Scan constraints fast (10⁵ vs 10⁹ vs 20).' },
  { id: 'brute', label: 'Brute Force', minutes: 2, tip: 'Name the baseline Big-O quickly.' },
  { id: 'optimize', label: 'Optimize', minutes: 4, tip: 'Lock down the optimal pattern & invariant.' },
  { id: 'code', label: 'Code & Dry-Run', minutes: 5, tip: 'Draft core loop & trace indices carefully.' },
  { id: 'edges', label: 'Edge Cases', minutes: 2, tip: 'Check off-by-one, empty & duplicate inputs.' },
];

export const MOCK_EDGE_CHECKLIST = [
  'Empty input (n = 0)',
  'Single element (n = 1)',
  'All duplicates ([5, 5, 5])',
  'Negative numbers / zeros',
  'Integer overflow (10⁹ sums)',
  'Disconnected graph / NULL rows',
];

export function computeMockXP({ confidence = 'nailed', hintsUsed = 0, durationMode = '45' }) {
  const base = durationMode === '45' ? 120 : 60;
  const mult = confidence === 'nailed' ? 1 : confidence === 'shaky' ? 0.65 : 0.3;
  const penalty = Math.min(base * 0.5, hintsUsed * 15);
  return Math.max(15, Math.round(base * mult - penalty));
}

export function pickMockRound(trackId, allProblems, sqlChallenges, rng = Math.random) {
  const track = MOCK_TRACKS.find((t) => t.id === trackId) || MOCK_TRACKS[0];
  const pool = track.steps
    ? allProblems.filter((p) => track.steps.includes(p.stepNum))
    : allProblems;

  const medPool = pool.filter((p) => p.difficulty === 'Medium');
  const easyPool = pool.filter((p) => p.difficulty === 'Easy' || p.difficulty === 'Medium');
  const pick = (arr) => arr[Math.floor(rng() * Math.max(1, arr.length))] || allProblems[0];

  const first = pick(medPool.length ? medPool : pool);

  if (track.includeSql && sqlChallenges?.length) {
    const sqlPick = pick(sqlChallenges);
    return {
      track,
      items: [
        { kind: 'dsa', id: first.id, title: first.title, difficulty: first.difficulty, pattern: first.pattern, hint: first.hint, time: first.time, space: first.space, problem: first },
        { kind: 'sql', id: sqlPick.id, title: sqlPick.title, difficulty: sqlPick.difficulty, pattern: sqlPick.category, hint: sqlPick.why, time: 'SQL', space: sqlPick.category, sql: sqlPick },
      ],
    };
  }

  let second = pick(easyPool.filter((p) => p.id !== first.id));
  if (!second || second.id === first.id) {
    second = allProblems.find((p) => p.id !== first.id) || first;
  }

  return {
    track,
    items: [
      { kind: 'dsa', id: first.id, title: first.title, difficulty: first.difficulty, pattern: first.pattern, hint: first.hint, time: first.time, space: first.space, problem: first },
      { kind: 'dsa', id: second.id, title: second.title, difficulty: second.difficulty, pattern: second.pattern, hint: second.hint, time: second.time, space: second.space, problem: second },
    ],
  };
}
