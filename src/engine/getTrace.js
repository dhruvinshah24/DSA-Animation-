import {
  generateSelectionSortTrace,
  generateBubbleSortTrace,
  generateInsertionSortTrace,
  generateMergeSortTrace,
  generateQuickSortTrace,
  generateDigitsTrace,
  generateGcdTrace,
} from './sortingTraces';
import {
  generateFrequencyHashTrace,
  generateLargestElementTrace,
  generateTwoSumTrace,
  generateKadaneTrace,
  generateDNFTrace,
  generateMajorityTrace,
  generateStandardBSTrace,
  generateBoundTrace,
  generateRotatedBSTrace,
  generateKokoTrace,
  generateValidParensTrace,
  generateNGETrace,
  generateLRUTrace,
  generateReverseLLTrace,
  generateCycleLLTrace,
  generateTreeTrace,
  generateDPStairsTrace,
  generateKnapsackTrace,
  generateSlidingWindowUniqueTrace,
  generateRainwaterTrace,
  generateLCSTrace,
  generateContainerWaterTrace,
  generateThreeSumTrace,
  generateRottenOrangesTrace,
  generateMergeIntervalsTrace,
} from './algoTraces';

export function buildTrace(problem, input) {
  const safeArr = Array.isArray(input?.arr) && input.arr.length > 0 ? input.arr : [5, 2, 8, 1, 9];
  const target = Number.isFinite(Number(input?.target)) ? Number(input.target) : 0;

  switch (problem.id) {
    case 'count-digits':
      return generateDigitsTrace(input?.n ?? 77894);
    case 'gcd-euclid':
      return generateGcdTrace(input?.a ?? 48, input?.b ?? 18);
    case 'frequency-hash':
      return generateFrequencyHashTrace(safeArr);

    case 'selection-sort':
      return generateSelectionSortTrace(safeArr);
    case 'bubble-sort':
      return generateBubbleSortTrace(safeArr);
    case 'insertion-sort':
      return generateInsertionSortTrace(safeArr);
    case 'merge-sort':
      return generateMergeSortTrace(safeArr);
    case 'quick-sort':
      return generateQuickSortTrace(safeArr);

    case 'largest-element':
      return generateLargestElementTrace(safeArr);
    case 'two-sum':
      return generateTwoSumTrace(safeArr, target);
    case 'kadanes-algo':
      return generateKadaneTrace(safeArr);
    case 'dutch-national-flag':
      return generateDNFTrace(safeArr);
    case 'majority-element':
      return generateMajorityTrace(safeArr);
    case 'longest-unique-substr':
      return generateSlidingWindowUniqueTrace(input?.str ?? 'abcabcbb');

    case 'standard-bs':
      return generateStandardBSTrace(safeArr, target);
    case 'lower-bound':
      return generateBoundTrace(safeArr, target, false);
    case 'upper-bound':
      return generateBoundTrace(safeArr, target, true);
    case 'rotated-bs':
      return generateRotatedBSTrace(safeArr, target);
    case 'koko-bananas':
      return generateKokoTrace(safeArr.map((x) => Math.max(1, Math.abs(x))), Math.max(safeArr.length, Math.abs(target) || 8));

    case 'valid-parentheses':
      return generateValidParensTrace(input?.str ?? '{[()()]}');
    case 'next-greater-element':
      return generateNGETrace(safeArr);
    case 'lru-cache':
      return generateLRUTrace(safeArr, 3);

    case 'reverse-ll':
      return generateReverseLLTrace(safeArr);
    case 'detect-cycle-ll':
      return generateCycleLLTrace(safeArr);

    case 'tree-bfs':
    case 'dijkstra-overview':
      return generateTreeTrace('bfs');
    case 'tree-height':
      return generateTreeTrace('dfs');

    case 'climbing-stairs':
      return generateDPStairsTrace(input?.n ?? 7);
    case 'knapsack-01':
      return generateKnapsackTrace();
    case 'trapping-rainwater':
      return generateRainwaterTrace(safeArr);
    case 'lcs-grid': {
      const [s1 = 'abcde', s2 = 'ace'] = String(input?.str ?? 'abcde, ace').split(',').map((x) => x.trim());
      return generateLCSTrace(s1 || 'abcde', s2 || 'ace');
    }
    case 'container-water':
      return generateContainerWaterTrace(safeArr);
    case 'three-sum':
      return generateThreeSumTrace(safeArr);
    case 'rotten-oranges':
      return generateRottenOrangesTrace(input?.str ?? 'classic');
    case 'merge-intervals':
      return generateMergeIntervalsTrace(input?.str ?? 'classic');

    default:
      return generateSelectionSortTrace(safeArr);
  }
}

export function getSortTraceByAlgo(algo, arr) {
  switch (algo) {
    case 'selection': return generateSelectionSortTrace(arr);
    case 'bubble': return generateBubbleSortTrace(arr);
    case 'insertion': return generateInsertionSortTrace(arr);
    case 'merge': return generateMergeSortTrace(arr);
    case 'quick': return generateQuickSortTrace(arr);
    default: return generateSelectionSortTrace(arr);
  }
}
