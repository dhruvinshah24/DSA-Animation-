// Constraint-to-Complexity "Speed Decoder" (10^8 ops/sec intuition drill)

export const OPS_BUDGET = 1e8; // ~1 second in competitive/interview judges

export const TC_OPTIONS = ['O(2ⁿ)', 'O(n³)', 'O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'];

export function estimateOps(tc, n) {
  const safeN = Math.max(1, n);
  switch (tc) {
    case 'O(2ⁿ)':
      return safeN > 40 ? 1e15 : Math.pow(2, safeN);
    case 'O(n³)':
      return safeN * safeN * safeN;
    case 'O(n²)':
      return safeN * safeN;
    case 'O(n log n)':
      return Math.round(safeN * Math.log2(safeN + 1));
    case 'O(n)':
      return safeN;
    case 'O(log n)':
      return Math.max(1, Math.ceil(Math.log2(safeN + 1)));
    default:
      return safeN;
  }
}

export function isSafeUnderBudget(tc, n, budget = OPS_BUDGET) {
  return estimateOps(tc, n) <= budget;
}

export function formatOpsCompact(ops) {
  if (ops >= 1e12) return `${(ops / 1e12).toFixed(1)}T`;
  if (ops >= 1e9) return `${(ops / 1e9).toFixed(1)}B`;
  if (ops >= 1e6) return `${(ops / 1e6).toFixed(1)}M`;
  if (ops >= 1e3) return `${(ops / 1e3).toFixed(1)}K`;
  return String(Math.round(ops));
}

export const COMPLEXITY_DRILLS = [
  { id: 'cd-10', label: 'n ≤ 18', n: 18, maxSafe: 'O(2ⁿ)', clue: '2¹⁸ = 262K ops — Bitmask DP, Pick/Skip subsets, and Meet-in-the-Middle fly!' },
  { id: 'cd-20', label: 'n ≤ 22', n: 22, maxSafe: 'O(2ⁿ)', clue: '2²² ≈ 4.2M ops — still well under 10⁸! Classic subset / TSP bitmask range.' },
  { id: 'cd-400', label: 'n ≤ 400', n: 400, maxSafe: 'O(n³)', clue: '400³ = 64M ops — Floyd-Warshall and Matrix Chain / Interval DP pass safely!' },
  { id: 'cd-450', label: 'n ≤ 450', n: 450, maxSafe: 'O(n³)', clue: '450³ = 91M ops — right at the ceiling of O(n³)!' },
  { id: 'cd-3000', label: 'n ≤ 3,000', n: 3000, maxSafe: 'O(n²)', clue: '3000² = 9M ops — 2D DP tables (LCS, Edit Distance) and 3Sum pass effortlessly!' },
  { id: 'cd-5000', label: 'n ≤ 5,000', n: 5000, maxSafe: 'O(n²)', clue: '5000² = 25M ops — two nested loops are safe; O(n³) explodes to 125B (TLE!).' },
  { id: 'cd-10k', label: 'n ≤ 10⁴', n: 10000, maxSafe: 'O(n²)', clue: '10⁴ squared = 10⁸ — borderline O(n²); safe with simple inner work!' },
  { id: 'cd-100k', label: 'n ≤ 10⁵', n: 100000, maxSafe: 'O(n log n)', clue: '10⁵ log₂(10⁵) ≈ 1.7M ops! O(n²) hits 10B (instant TLE!). Reach for Sort / Heap / Two Pointers.' },
  { id: 'cd-200k', label: 'n ≤ 2×10⁵', n: 200000, maxSafe: 'O(n log n)', clue: 'Sorting, Dijkstra (E log V), and Segment Trees shine here — never quadratic loops!' },
  { id: 'cd-1m', label: 'n ≤ 10⁶', n: 1000000, maxSafe: 'O(n log n)', clue: '10⁶ log₂(10⁶) ≈ 20M ops — tight O(n log n) or clean O(n) single pass!' },
  { id: 'cd-10m', label: 'n ≤ 10⁷', n: 10000000, maxSafe: 'O(n)', clue: 'Even sorting (230M ops) risks TLE! Aim for linear O(n) (Sieve / Counting / Two Pointers).' },
  { id: 'cd-1e9', label: '1 ≤ arr[i] ≤ 10⁹', n: 1000000000, maxSafe: 'O(log n)', clue: 'Even ONE O(n) loop over the value range hits 1B ops! Binary Search on Answers (~30 ops!).' },
  { id: 'cd-1e12', label: 'N ≤ 10¹²', n: 1000000000000, maxSafe: 'O(log n)', clue: 'Binary Search or Math formula ONLY (~40 ops!).' },
  { id: 'cd-1e5-sub', label: 'n ≤ 10⁵ (Subarrays)', n: 100000, maxSafe: 'O(n log n)', clue: 'Subarray constraints at 10⁵ scream Sliding Window O(n), Prefix HashMap O(n), or BS!' },
];
