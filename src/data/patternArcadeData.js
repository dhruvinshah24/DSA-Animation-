// Pure Pattern Recognition Arcade mapper & Constraint Clue generator
// Works across ALL 397 Striver A2Z problems with zero missing mappings.

export const CANONICAL_PATTERNS = [
  'Two Pointers',
  'Sliding Window',
  'Binary Search',
  'Binary Search on Answer',
  'Monotonic Stack',
  'Hash Map / Prefix Sum',
  'Greedy & Intervals',
  'Kadane / Running State',
  'Sorting & Divide/Conquer',
  'Linked List Pointers',
  'Recursion & Backtracking',
  'Bit Manipulation',
  'Tree DFS / BFS',
  'BST Range / Inorder',
  'Heap / Priority Queue',
  'Graph BFS / DFS',
  'Shortest Path (Dijkstra)',
  'Topological Sort (DAG)',
  'Union-Find (DSU)',
  'Dynamic Programming (0/1 & Grid)',
  'Trie / Prefix Tree',
  'String Matching (KMP / Rolling)',
  'Math & Basics',
];

const PATTERN_CLUES = {
  'Two Pointers': {
    clue: 'Sorted order or opposite-end symmetry lets two pointers shrink the search space from O(n²) down to O(n) in O(1) extra space.',
    keywords: ['Sorted', 'Opposite Ends', 'O(1) space'],
    defaultN: 'n ≤ 10⁵',
  },
  'Sliding Window': {
    clue: 'Contiguous "subarray" or "substring" with a grow/shrink validity rule screams Sliding Window — each element enters and leaves at most once.',
    keywords: ['Subarray', 'Substring', 'Window'],
    defaultN: 'n ≤ 10⁵',
  },
  'Binary Search': {
    clue: 'Sorted input or logarithmic O(log n) target means cut the search range in half every iteration.',
    keywords: ['Sorted', 'O(log n)', 'Halving'],
    defaultN: 'n ≤ 10⁶',
  },
  'Binary Search on Answer': {
    clue: '"Minimize the maximum" or "Maximize the minimum" over a monotonic YES/NO answer space is the classic signature of BS on Answer!',
    keywords: ['Min-Max', 'Monotonic', 'n ≤ 10⁹'],
    defaultN: 'range ≤ 10⁹',
  },
  'Monotonic Stack': {
    clue: '"Next greater/smaller", "span", or "nearest boundary" asks for the closest larger/smaller neighbor — maintain a sorted stack for O(n)!',
    keywords: ['Next Greater', 'Span', 'O(n)'],
    defaultN: 'n ≤ 10⁵',
  },
  'Hash Map / Prefix Sum': {
    clue: 'Instant partner lookup ("target − x") or arbitrary subarray sum (including negatives!) maps directly to a Hash Map + running prefix.',
    keywords: ['Lookup O(1)', 'Prefix', 'Subarray'],
    defaultN: 'n ≤ 10⁵',
  },
  'Greedy & Intervals': {
    clue: 'Scheduling, merging overlaps, or picking the best local choice after sorting by end/start time points straight to Greedy.',
    keywords: ['Intervals', 'Sort First', 'Local Choice'],
    defaultN: 'n ≤ 10⁵',
  },
  'Kadane / Running State': {
    clue: 'When a running subarray aggregate can reset if it hurts future sums, keep only the best suffix ending here in O(1) space.',
    keywords: ['Subarray', 'Negatives', 'O(1) space'],
    defaultN: 'n ≤ 10⁵',
  },
  'Sorting & Divide/Conquer': {
    clue: 'Ordering items first or splitting recursively into sorted halves (inversions, merge, partition) unlocks O(n log n) speed.',
    keywords: ['O(n log n)', 'Partition', 'Ordering'],
    defaultN: 'n ≤ 10⁵',
  },
  'Linked List Pointers': {
    clue: 'No random index access — use fast/slow (Tortoise & Hare) or prev/curr/next rewiring in O(1) extra space.',
    keywords: ['No Indexing', 'Fast / Slow', 'O(1) space'],
    defaultN: 'n ≤ 10⁵',
  },
  'Recursion & Backtracking': {
    clue: 'Tiny constraints (n ≤ 10–20) asking for ALL subsets, permutations, or valid boards scream Pick/Skip recursion + undo.',
    keywords: ['All Combos', 'Pick / Skip', 'Undo State'],
    defaultN: 'n ≤ 15',
  },
  'Bit Manipulation': {
    clue: 'Pairs cancelling out (x^x=0), single unique number, powers of 2, or bitmasks under n ≤ 20 are classic bit-level shortcuts.',
    keywords: ['XOR / Mask', 'O(1) space', 'Binary'],
    defaultN: 'n ≤ 20 / 10⁵',
  },
  'Tree DFS / BFS': {
    clue: 'Hierarchical parent-child queries combine left & right subtree answers via DFS postorder or process level-by-level with a BFS queue.',
    keywords: ['Subtree', 'Height / LCA', 'Queue / Stack'],
    defaultN: 'n ≤ 10⁵',
  },
  'BST Range / Inorder': {
    clue: 'BST guarantees Left < Root < Right — inorder traversal is sorted and every subtree obeys a strict (min, max) corridor.',
    keywords: ['Sorted Inorder', '(min, max)', 'O(H)'],
    defaultN: 'n ≤ 10⁵',
  },
  'Heap / Priority Queue': {
    clue: 'Repeatedly fetching the "Kth largest/smallest", "top K", or merging K sorted streams calls for an O(log K) Priority Queue.',
    keywords: ['Top K', 'Min/Max Stream', 'O(log k)'],
    defaultN: 'n ≤ 10⁵',
  },
  'Graph BFS / DFS': {
    clue: 'Grid islands, connected components, unweighted shortest steps, or cycles explore nodes with a visited array + BFS/DFS.',
    keywords: ['Grid / Graph', 'Visited', 'Unweighted'],
    defaultN: 'V+E ≤ 10⁵',
  },
  'Shortest Path (Dijkstra)': {
    clue: 'Weighted edges (non-negative) asking for minimum cost/distance from a source use a Min-Heap + edge relaxation.',
    keywords: ['Weighted', 'Min Cost', 'Relaxation'],
    defaultN: 'E log V',
  },
  'Topological Sort (DAG)': {
    clue: 'Course prerequisites or task ordering with dependencies form a DAG — peel indegree-0 nodes with Kahn’s BFS.',
    keywords: ['DAG', 'Indegree', 'Ordering'],
    defaultN: 'V+E ≤ 10⁵',
  },
  'Union-Find (DSU)': {
    clue: 'Dynamic "merge groups", "are u & v connected?", or Kruskal MST edges run in nearly O(1) amortized with Path Compression.',
    keywords: ['Components', 'Merge Sets', 'α(n) ≈ O(1)'],
    defaultN: 'n ≤ 10⁵',
  },
  'Dynamic Programming (0/1 & Grid)': {
    clue: 'Overlapping subproblems asking for optimal count/min/max over choices (pick/skip, grid paths, two strings) map to memo/tabulation DP.',
    keywords: ['Overlapping', 'Optimal Choice', 'Table'],
    defaultN: 'n·W ≤ 10⁶',
  },
  'Trie / Prefix Tree': {
    clue: 'Shared word prefixes, autocomplete, or word-dictionary lookup in O(word length) beats hashing every prefix separately.',
    keywords: ['Prefix', 'Dictionary', 'O(L) Query'],
    defaultN: 'L ≤ 10³',
  },
  'String Matching (KMP / Rolling)': {
    clue: 'Substring search without rewinding the text pointer reuses matched prefix-suffix overlap via LPS or hashing.',
    keywords: ['Pattern Match', 'LPS / Hash', 'O(n+m)'],
    defaultN: 'n ≤ 10⁵',
  },
  'Math & Basics': {
    clue: 'Divisors, digits, primes, GCD, or foundational syntax lean on crisp mathematical identities instead of brute loops.',
    keywords: ['Math Trick', 'Loop / O(√n)', 'Foundations'],
    defaultN: 'n ≤ 10⁹',
  },
};

export function mapProblemToCanonicalPattern(problem) {
  const txt = `${problem?.pattern || ''} ${problem?.title || ''} ${problem?.sectionName || ''}`.toLowerCase();
  const step = problem?.stepNum || 1;

  if (txt.includes('kmp') || txt.includes('rabin') || txt.includes('z-func') || txt.includes('pattern match') || txt.includes('lps') || txt.includes('str')) {
    if (step === 18 || txt.includes('kmp') || txt.includes('rabin') || txt.includes('z-function')) return 'String Matching (KMP / Rolling)';
  }
  if (txt.includes('trie') || txt.includes('prefix tree') || txt.includes('autocomplete') || step === 17) return 'Trie / Prefix Tree';
  if (txt.includes('union') || txt.includes('dsu') || txt.includes('disjoint') || txt.includes('kruskal') || txt.includes('accounts merge')) return 'Union-Find (DSU)';
  if (txt.includes('topo') || txt.includes('kahn') || txt.includes('course schedule') || txt.includes('alien dictionary')) return 'Topological Sort (DAG)';
  if (txt.includes('dijkstra') || txt.includes('bellman') || txt.includes('floyd') || txt.includes('shortest path') || txt.includes('cheapest flight')) return 'Shortest Path (Dijkstra)';
  if (txt.includes('bit') || txt.includes('xor') || txt.includes('power set') || step === 8) return 'Bit Manipulation';
  if (txt.includes('bst') || step === 14) return 'BST Range / Inorder';
  if (txt.includes('dp') || txt.includes('knapsack') || txt.includes('lcs') || txt.includes('subsequence') && step === 16 || txt.includes('memo') || step === 16) return 'Dynamic Programming (0/1 & Grid)';
  if (txt.includes('monotonic') || txt.includes('next greater') || txt.includes('histogram') || txt.includes('rainwater') || txt.includes('stock span')) return 'Monotonic Stack';
  if (txt.includes('binary search on answer') || txt.includes('koko') || txt.includes('bouquet') || txt.includes('aggressive cow') || txt.includes('allocate') || txt.includes('painter') || txt.includes('ship package')) return 'Binary Search on Answer';
  if (txt.includes('binary search') || txt.includes('lower bound') || txt.includes('upper bound') || txt.includes('rotated') || step === 4) return 'Binary Search';
  if (txt.includes('sliding window') || txt.includes('window') || step === 10) return 'Sliding Window';
  if (txt.includes('two pointer') || txt.includes('3sum') || txt.includes('4sum') || txt.includes('container') || txt.includes('dutch national')) return 'Two Pointers';
  if (txt.includes('kadane') || txt.includes('maximum subarray')) return 'Kadane / Running State';
  if (txt.includes('interval') || txt.includes('meeting') || txt.includes('greedy') || txt.includes('activity') || step === 12) return 'Greedy & Intervals';
  if (txt.includes('heap') || txt.includes('priority') || txt.includes('kth') || txt.includes('median from') || step === 11) return 'Heap / Priority Queue';
  if (txt.includes('linked list') || txt.includes('tortoise') || txt.includes('cycle') || txt.includes('lru') || txt.includes('lfu') || step === 6) return 'Linked List Pointers';
  if (txt.includes('backtrack') || txt.includes('queen') || txt.includes('sudoku') || txt.includes('permut') || txt.includes('subset') || txt.includes('combination') || step === 7) return 'Recursion & Backtracking';
  if (txt.includes('graph') || txt.includes('bfs') || txt.includes('island') || txt.includes('rotten') || txt.includes('bipartite') || step === 15) return 'Graph BFS / DFS';
  if (txt.includes('tree') || txt.includes('lca') || txt.includes('traversal') || step === 13) return 'Tree DFS / BFS';
  if (txt.includes('hash') || txt.includes('prefix') || txt.includes('two sum') || txt.includes('majority')) return 'Hash Map / Prefix Sum';
  if (txt.includes('sort') || txt.includes('merge') || txt.includes('quick') || txt.includes('inversion') || step === 2) return 'Sorting & Divide/Conquer';
  if (step === 9) return 'Monotonic Stack';
  return 'Math & Basics';
}

export function getConstraintBadges(problem, canonicalPattern) {
  const meta = PATTERN_CLUES[canonicalPattern] || PATTERN_CLUES['Math & Basics'];
  const badges = [];
  if (problem?.time && problem.time !== '-') badges.push(`Target ${problem.time}`);
  if (problem?.space === 'O(1)') badges.push('O(1) space');
  else if (problem?.space && problem.space !== '-') badges.push(`Space ${problem.space}`);
  if (!badges.some((b) => b.includes('n ≤') || b.includes('≤'))) {
    badges.unshift(meta.defaultN);
  }
  const kw = meta.keywords.find((k) => !badges.includes(k));
  if (kw) badges.push(kw);
  return badges.slice(0, 4);
}

export function getArcadeClue(problem, canonicalPattern) {
  const meta = PATTERN_CLUES[canonicalPattern] || PATTERN_CLUES['Math & Basics'];
  return {
    pattern: canonicalPattern,
    clue: meta.clue,
    problemHint: problem?.hint || '',
    keywords: meta.keywords,
  };
}

export function buildArcadeQuestion(problem, rng = Math.random) {
  const answer = mapProblemToCanonicalPattern(problem);
  const distractors = CANONICAL_PATTERNS.filter((p) => p !== answer);
  // Shuffle distractors deterministically with rng
  const shuffled = [...distractors];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const options = [answer, ...shuffled.slice(0, 3)];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }

  return {
    problem,
    answer,
    options,
    badges: getConstraintBadges(problem, answer),
    clueInfo: getArcadeClue(problem, answer),
  };
}
