import { ADVANCED_PROBLEMS } from './advancedProblems.js';

const BASE_PROBLEMS = {
  // ── Module 1: Basics ───────────────────────────────────────────────────────
  'count-digits': {
    id: 'count-digits',
    moduleId: 'basics',
    title: 'Count Digits',
    difficulty: 'Easy',
    tag: 'Basic Math',
    visualizer: 'digits',
    defaultInput: { n: 77894 },
    presets: [
      { label: '77894', value: { n: 77894 } },
      { label: '1024', value: { n: 1024 } },
      { label: '9', value: { n: 9 } },
    ],
    inputType: 'single-number',
    intuition: [
      {
        stage: 'Brute',
        title: 'Peel off the last digit in a loop',
        complexity: 'O(log₁₀ n) time · O(1) space',
        summary: 'Repeatedly divide n by 10 until n reaches 0, counting each division step.',
      },
      {
        stage: 'Optimal',
        title: 'Math shortcut: floor(log₁₀ n) + 1',
        complexity: 'O(1) time · O(1) space',
        summary: 'Because base-10 logarithms directly tell you the highest power of 10 in n, adding 1 gives the exact digit count instantly!',
      },
    ],
    code: {
      cpp: `int countDigits(int n) {
  if (n == 0) return 1;
  int count = 0;
  while (n > 0) {
    n /= 10;
    count++;
  }
  return count;
}`,
      java: `int countDigits(int n) {
  if (n == 0) return 1;
  int count = 0;
  while (n > 0) {
    n /= 10;
    count++;
  }
  return count;
}`,
      python: `def count_digits(n):
    if n == 0:
        return 1
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count`,
    },
  },
  'gcd-euclid': {
    id: 'gcd-euclid',
    moduleId: 'basics',
    title: 'GCD (Euclidean Algorithm)',
    difficulty: 'Easy',
    tag: 'Basic Math',
    visualizer: 'gcd',
    defaultInput: { a: 48, b: 18 },
    presets: [
      { label: '48 & 18', value: { a: 48, b: 18 } },
      { label: '52 & 10', value: { a: 52, b: 10 } },
      { label: '105 & 45', value: { a: 105, b: 45 } },
    ],
    inputType: 'pair-number',
    intuition: [
      {
        stage: 'Brute',
        title: 'Try every divisor from 1 to min(a, b)',
        complexity: 'O(min(a, b)) time · O(1) space',
        summary: 'Loop upward and track the largest number dividing both a and b cleanly.',
      },
      {
        stage: 'Optimal',
        title: 'Euclidean remainder jump',
        complexity: 'O(log min(a, b)) time · O(1) space',
        summary: 'GCD(a, b) == GCD(b, a % b). Taking modulo slashes the larger number in half almost every step!',
      },
    ],
    code: {
      cpp: `int gcd(int a, int b) {
  while (b != 0) {
    int rem = a % b;
    a = b;
    b = rem;
  }
  return a;
}`,
      java: `int gcd(int a, int b) {
  while (b != 0) {
    int rem = a % b;
    a = b;
    b = rem;
  }
  return a;
}`,
      python: `def gcd(a, b):
    while b != 0:
        rem = a % b
        a = b
        b = rem
    return a`,
    },
  },
  'frequency-hash': {
    id: 'frequency-hash',
    moduleId: 'basics',
    title: 'Count Frequencies (Hashing)',
    difficulty: 'Easy',
    tag: 'Hashing',
    visualizer: 'array-hash',
    defaultInput: { arr: [2, 3, 2, 5, 3, 2, 8] },
    presets: [
      { label: '[2,3,2,5,3,2,8]', value: { arr: [2, 3, 2, 5, 3, 2, 8] } },
      { label: '[1,1,4,4,4,2]', value: { arr: [1, 1, 4, 4, 4, 2] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Count each value by rescanning',
        complexity: 'O(n²) time · O(n) space',
        summary: 'For every element, scan the entire array again to count how many times it shows up.',
      },
      {
        stage: 'Optimal',
        title: 'One-pass Hash Map tally',
        complexity: 'O(n) time · O(n) space',
        summary: 'Maintain a sticky-note map: key = value, count += 1. Every query afterward is O(1)!',
      },
    ],
    code: {
      cpp: `unordered_map<int,int> freq(vector<int>& arr) {
  unordered_map<int,int> mp;
  for (int x : arr) {
    mp[x]++;
  }
  return mp;
}`,
      java: `Map<Integer,Integer> freq(int[] arr) {
  Map<Integer,Integer> mp = new HashMap<>();
  for (int x : arr) {
    mp.put(x, mp.getOrDefault(x, 0) + 1);
  }
  return mp;
}`,
      python: `def freq(arr):
    mp = {}
    for x in arr:
        mp[x] = mp.get(x, 0) + 1
    return mp`,
    },
  },

  // ── Module 2: Sorting Techniques ───────────────────────────────────────────
  'selection-sort': {
    id: 'selection-sort',
    moduleId: 'sorting',
    title: 'Selection Sort',
    difficulty: 'Easy',
    tag: 'O(n²)',
    visualizer: 'sort',
    sortAlgo: 'selection',
    defaultInput: { arr: [29, 10, 14, 37, 13, 22, 8] },
    presets: [
      { label: 'Random 7', value: { arr: [29, 10, 14, 37, 13, 22, 8] } },
      { label: 'Reverse', value: { arr: [45, 36, 28, 21, 15, 9, 4] } },
      { label: 'Nearly Sorted', value: { arr: [8, 12, 16, 25, 22, 31, 40] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Pick the smallest remaining card',
        complexity: 'O(n²) time · O(1) space',
        summary: 'Divide array into sorted left & unsorted right. Scan right to find minIdx and swap it into position i.',
      },
      {
        stage: 'Optimal',
        title: 'Minimal swaps advantage',
        complexity: 'O(n²) compares · ≤ n−1 swaps',
        summary: 'Even though comparisons stay quadratic, Selection Sort performs at most n−1 swaps total.',
      },
    ],
    code: {
      cpp: `void selectionSort(vector<int>& a) {
  int n = a.size();
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (a[j] < a[minIdx]) minIdx = j;
    }
    swap(a[i], a[minIdx]);
  }
}`,
      java: `void selectionSort(int[] a) {
  int n = a.length;
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (a[j] < a[minIdx]) minIdx = j;
    }
    int tmp = a[i]; a[i] = a[minIdx]; a[minIdx] = tmp;
  }
}`,
      python: `def selection_sort(a):
    n = len(a)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if a[j] < a[min_idx]:
                min_idx = j
        a[i], a[min_idx] = a[min_idx], a[i]`,
    },
  },
  'bubble-sort': {
    id: 'bubble-sort',
    moduleId: 'sorting',
    title: 'Bubble Sort',
    difficulty: 'Easy',
    tag: 'O(n²)',
    visualizer: 'sort',
    sortAlgo: 'bubble',
    defaultInput: { arr: [34, 15, 29, 8, 42, 19, 12] },
    presets: [
      { label: 'Random 7', value: { arr: [34, 15, 29, 8, 42, 19, 12] } },
      { label: 'Reverse', value: { arr: [45, 36, 28, 21, 15, 9, 4] } },
      { label: 'Already Sorted', value: { arr: [6, 11, 18, 24, 30, 38, 44] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Push the heaviest bubble right',
        complexity: 'O(n²) time · O(1) space',
        summary: 'Compare adjacent pairs and swap if out of order. After pass i, the largest remaining element settles at the end.',
      },
      {
        stage: 'Optimal',
        title: 'Early-exit swapped flag',
        complexity: 'O(n) best · O(n²) worst',
        summary: 'If a full pass makes zero swaps, the array is already sorted — break immediately!',
      },
    ],
    code: {
      cpp: `void bubbleSort(vector<int>& a) {
  int n = a.size();
  for (int i = 0; i < n - 1; i++) {
    bool swapped = false;
    for (int j = 0; j < n - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        swap(a[j], a[j + 1]);
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`,
      java: `void bubbleSort(int[] a) {
  int n = a.length;
  for (int i = 0; i < n - 1; i++) {
    boolean swapped = false;
    for (int j = 0; j < n - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        int t = a[j]; a[j] = a[j+1]; a[j+1] = t;
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`,
      python: `def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break`,
    },
  },
  'insertion-sort': {
    id: 'insertion-sort',
    moduleId: 'sorting',
    title: 'Insertion Sort',
    difficulty: 'Easy',
    tag: 'Adaptive',
    visualizer: 'sort',
    sortAlgo: 'insertion',
    defaultInput: { arr: [23, 12, 31, 8, 19, 40, 15] },
    presets: [
      { label: 'Random 7', value: { arr: [23, 12, 31, 8, 19, 40, 15] } },
      { label: 'Nearly Sorted', value: { arr: [5, 11, 14, 22, 18, 29, 36] } },
      { label: 'Reverse', value: { arr: [45, 36, 28, 21, 15, 9, 4] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Slide each new card left',
        complexity: 'O(n²) worst · O(1) space',
        summary: 'Grow a sorted hand on the left. Take element i as key and shift larger elements right until key fits.',
      },
      {
        stage: 'Optimal',
        title: 'Shines on nearly-sorted streams',
        complexity: 'O(n) best · Stable',
        summary: 'When data is almost sorted, the inner while loop barely runs — making it faster than complex algorithms for tiny chunks.',
      },
    ],
    code: {
      cpp: `void insertionSort(vector<int>& a) {
  for (int i = 1; i < a.size(); i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
      java: `void insertionSort(int[] a) {
  for (int i = 1; i < a.length; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
}`,
      python: `def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key`,
    },
  },
  'merge-sort': {
    id: 'merge-sort',
    moduleId: 'sorting',
    title: 'Merge Sort',
    difficulty: 'Medium',
    tag: 'Divide & Conquer',
    visualizer: 'sort',
    sortAlgo: 'merge',
    defaultInput: { arr: [38, 27, 43, 10, 22, 16, 31] },
    presets: [
      { label: 'Random 7', value: { arr: [38, 27, 43, 10, 22, 16, 31] } },
      { label: 'Reverse 8', value: { arr: [48, 40, 34, 28, 22, 16, 10, 5] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Problem with O(n²) sorting',
        complexity: 'O(n²) time',
        summary: 'Comparing every item against almost every other item wastes tons of effort when n grows large.',
      },
      {
        stage: 'Optimal',
        title: 'Split in half, then zip sorted halves',
        complexity: 'O(n log n) always · O(n) space',
        summary: 'Recursion splits into log₂(n) levels. Merging two sorted halves takes just one clean O(n) sweep using a temp array.',
      },
    ],
    code: {
      cpp: `void mergeSort(vector<int>& a, int l, int r) {
  if (l >= r) return;
  int m = l + (r - l) / 2;
  mergeSort(a, l, m);
  mergeSort(a, m + 1, r);
  vector<int> tmp;
  int i = l, j = m + 1;
  while (i <= m && j <= r)
    tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
  while (i <= m) tmp.push_back(a[i++]);
  while (j <= r) tmp.push_back(a[j++]);
  for (int k = 0; k < tmp.size(); k++) a[l + k] = tmp[k];
}`,
      java: `void mergeSort(int[] a, int l, int r) {
  if (l >= r) return;
  int m = l + (r - l) / 2;
  mergeSort(a, l, m);
  mergeSort(a, m + 1, r);
  int[] tmp = new int[r - l + 1];
  int i = l, j = m + 1, k = 0;
  while (i <= m && j <= r)
    tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
  while (i <= m) tmp[k++] = a[i++];
  while (j <= r) tmp[k++] = a[j++];
  System.arraycopy(tmp, 0, a, l, tmp.length);
}`,
      python: `def merge_sort(a, l, r):
    if l >= r:
        return
    m = (l + r) // 2
    merge_sort(a, l, m)
    merge_sort(a, m + 1, r)
    tmp, i, j = [], l, m + 1
    while i <= m and j <= r:
        if a[i] <= a[j]: tmp.append(a[i]); i += 1
        else: tmp.append(a[j]); j += 1
    tmp.extend(a[i:m+1]); tmp.extend(a[j:r+1])
    a[l:r+1] = tmp`,
    },
  },
  'quick-sort': {
    id: 'quick-sort',
    moduleId: 'sorting',
    title: 'Quick Sort',
    difficulty: 'Medium',
    tag: 'Partition',
    visualizer: 'sort',
    sortAlgo: 'quick',
    defaultInput: { arr: [24, 9, 29, 14, 19, 41, 18] },
    presets: [
      { label: 'Random 7', value: { arr: [24, 9, 29, 14, 19, 41, 18] } },
      { label: 'Balanced', value: { arr: [33, 12, 44, 19, 8, 27, 25] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Better',
        title: 'Merge Sort uses O(n) extra memory',
        complexity: 'O(n log n) time · O(n) space',
        summary: 'Great speed, but copying into temporary arrays adds memory overhead.',
      },
      {
        stage: 'Optimal',
        title: 'Partition in-place around a pivot',
        complexity: 'O(n log n) avg · O(log n) stack',
        summary: 'Pick a pivot (last element here), toss smaller items to the left, drop the pivot in its permanent home, and recurse on both sides!',
      },
    ],
    code: {
      cpp: `void quickSort(vector<int>& a, int lo, int hi) {
  if (lo >= hi) return;
  int pivot = a[hi], i = lo;
  for (int j = lo; j < hi; j++) {
    if (a[j] < pivot) {
      swap(a[i], a[j]);
      i++;
    }
  }
  swap(a[i], a[hi]);
  quickSort(a, lo, i - 1);
  quickSort(a, i + 1, hi);
}`,
      java: `void quickSort(int[] a, int lo, int hi) {
  if (lo >= hi) return;
  int pivot = a[hi], i = lo;
  for (int j = lo; j < hi; j++) {
    if (a[j] < pivot) {
      int t = a[i]; a[i] = a[j]; a[j] = t;
      i++;
    }
  }
  int t = a[i]; a[i] = a[hi]; a[hi] = t;
  quickSort(a, lo, i - 1);
  quickSort(a, i + 1, hi);
}`,
      python: `def quick_sort(a, lo, hi):
    if lo >= hi:
        return
    pivot, i = a[hi], lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    quick_sort(a, lo, i - 1)
    quick_sort(a, i + 1, hi)`,
    },
  },

  // ── Module 3: Arrays ───────────────────────────────────────────────────────
  'largest-element': {
    id: 'largest-element',
    moduleId: 'arrays',
    title: 'Largest Element in Array',
    difficulty: 'Easy',
    tag: 'Basics',
    visualizer: 'array-cells',
    defaultInput: { arr: [12, 35, 1, 10, 34, 48, 22] },
    presets: [
      { label: 'Default', value: { arr: [12, 35, 1, 10, 34, 48, 22] } },
      { label: 'All Negative', value: { arr: [-15, -3, -29, -8, -11] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Sort & grab the last element',
        complexity: 'O(n log n) time · O(1) space',
        summary: 'Sorting works, but reorganizes the entire array just to find one champion.',
      },
      {
        stage: 'Optimal',
        title: 'Crown a running champion',
        complexity: 'O(n) time · O(1) space',
        summary: 'Assume index 0 is maxVal, then scan left-to-right. Whenever someone beats maxVal, crown the new king!',
      },
    ],
    code: {
      cpp: `int largest(vector<int>& arr) {
  int maxVal = arr[0];
  for (int i = 1; i < arr.size(); i++) {
    if (arr[i] > maxVal) {
      maxVal = arr[i];
    }
  }
  return maxVal;
}`,
      java: `int largest(int[] arr) {
  int maxVal = arr[0];
  for (int i = 1; i < arr.length; i++) {
    if (arr[i] > maxVal) {
      maxVal = arr[i];
    }
  }
  return maxVal;
}`,
      python: `def largest(arr):
    max_val = arr[0]
    for i in range(1, len(arr)):
        if arr[i] > max_val:
            max_val = arr[i]
    return max_val`,
    },
  },
  'two-sum': {
    id: 'two-sum',
    moduleId: 'arrays',
    title: 'Two Sum',
    difficulty: 'Easy',
    tag: 'Hash Map',
    visualizer: 'array-cells',
    defaultInput: { arr: [2, 7, 11, 15, 6, 3], target: 9 },
    presets: [
      { label: 'Target 9', value: { arr: [2, 7, 11, 15, 6, 3], target: 9 } },
      { label: 'Target 14', value: { arr: [3, 8, 5, 11, 6, 1], target: 14 } },
      { label: 'Late Pair', value: { arr: [4, 1, 9, 12, 3, 7], target: 10 } },
    ],
    inputType: 'array-target',
    intuition: [
      {
        stage: 'Brute',
        title: 'Test every possible pair',
        complexity: 'O(n²) time · O(1) space',
        summary: 'Use two nested loops (i, j) to check if arr[i] + arr[j] == target.',
      },
      {
        stage: 'Better',
        title: 'Sort + Two Pointers',
        complexity: 'O(n log n) time · O(n) space',
        summary: 'Two runners walk inward from both ends, but you must preserve original indices first.',
      },
      {
        stage: 'Optimal',
        title: 'Hash Map complement lookup',
        complexity: 'O(n) time · O(n) space',
        summary: 'At each element x, ask: "Have I already seen need = target − x?" If yes, instant match! If no, store {x: i}.',
      },
    ],
    code: {
      cpp: `vector<int> twoSum(vector<int>& a, int target) {
  unordered_map<int,int> seen;
  for (int i = 0; i < a.size(); i++) {
    int need = target - a[i];
    if (seen.count(need)) {
      return {seen[need], i};
    }
    seen[a[i]] = i;
  }
  return {-1, -1};
}`,
      java: `int[] twoSum(int[] a, int target) {
  Map<Integer,Integer> seen = new HashMap<>();
  for (int i = 0; i < a.length; i++) {
    int need = target - a[i];
    if (seen.containsKey(need)) {
      return new int[]{seen.get(need), i};
    }
    seen.put(a[i], i);
  }
  return new int[]{-1, -1};
}`,
      python: `def two_sum(a, target):
    seen = {}
    for i, x in enumerate(a):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return [-1, -1]`,
    },
  },
  'kadanes-algo': {
    id: 'kadanes-algo',
    moduleId: 'arrays',
    title: 'Kadane’s Algorithm',
    difficulty: 'Medium',
    tag: 'Max Subarray',
    visualizer: 'array-cells',
    defaultInput: { arr: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
    presets: [
      { label: 'Classic LC', value: { arr: [-2, 1, -3, 4, -1, 2, 1, -5, 4] } },
      { label: 'Big Bounce', value: { arr: [5, -8, 6, 3, -1, 4, -9, 2] } },
      { label: 'All Negative', value: { arr: [-5, -2, -8, -1, -4] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Enumerate every subarray',
        complexity: 'O(n³) → O(n²) time',
        summary: 'Compute the sum of every (start, end) range and keep the maximum.',
      },
      {
        stage: 'Optimal',
        title: 'Drop negative baggage instantly',
        complexity: 'O(n) time · O(1) space',
        summary: 'Carry a running sum. Update bestSum every step. If sum ever turns negative, carrying it hurts the future — reset sum to 0!',
      },
    ],
    code: {
      cpp: `int maxSubArray(vector<int>& a) {
  int sum = 0, best = INT_MIN;
  for (int i = 0; i < a.size(); i++) {
    sum += a[i];
    if (sum > best) best = sum;
    if (sum < 0) sum = 0;
  }
  return best;
}`,
      java: `int maxSubArray(int[] a) {
  int sum = 0, best = Integer.MIN_VALUE;
  for (int i = 0; i < a.length; i++) {
    sum += a[i];
    if (sum > best) best = sum;
    if (sum < 0) sum = 0;
  }
  return best;
}`,
      python: `def max_sub_array(a):
    total, best = 0, float('-inf')
    for i in range(len(a)):
        total += a[i]
        if total > best:
            best = total
        if total < 0:
            total = 0
    return best`,
    },
  },
  'dutch-national-flag': {
    id: 'dutch-national-flag',
    moduleId: 'arrays',
    title: 'Sort 0s, 1s & 2s (DNF)',
    difficulty: 'Medium',
    tag: '3-Pointer',
    visualizer: 'array-cells',
    defaultInput: { arr: [2, 0, 2, 1, 1, 0, 2, 0, 1] },
    presets: [
      { label: 'Mixed 9', value: { arr: [2, 0, 2, 1, 1, 0, 2, 0, 1] } },
      { label: 'Twos First', value: { arr: [2, 2, 1, 0, 1, 0, 0] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Generic Sort',
        complexity: 'O(n log n) time · O(1) space',
        summary: 'Ignores the huge hint that only 3 distinct values (0, 1, 2) exist.',
      },
      {
        stage: 'Better',
        title: 'Count 0s, 1s, 2s and overwrite',
        complexity: 'O(2n) time · O(1) space',
        summary: 'Two passes: count each color, then refill the array in order.',
      },
      {
        stage: 'Optimal',
        title: 'Dutch National Flag 3-pointers',
        complexity: 'O(n) single pass · O(1) space',
        summary: '[0..low-1]=0s, [low..mid-1]=1s, [mid..high]=unknown, [high+1..n-1]=2s. Shrink the unknown zone until mid > high!',
      },
    ],
    code: {
      cpp: `void sortColors(vector<int>& a) {
  int lo = 0, mid = 0, hi = a.size() - 1;
  while (mid <= hi) {
    if (a[mid] == 0) swap(a[lo++], a[mid++]);
    else if (a[mid] == 1) mid++;
    else swap(a[mid], a[hi--]);
  }
}`,
      java: `void sortColors(int[] a) {
  int lo = 0, mid = 0, hi = a.length - 1;
  while (mid <= hi) {
    if (a[mid] == 0) { swap(a, lo, mid); lo++; mid++; }
    else if (a[mid] == 1) mid++;
    else { swap(a, mid, hi); hi--; }
  }
}`,
      python: `def sort_colors(a):
    lo, mid, hi = 0, 0, len(a) - 1
    while mid <= hi:
        if a[mid] == 0:
            a[lo], a[mid] = a[mid], a[lo]; lo += 1; mid += 1
        elif a[mid] == 1:
            mid += 1
        else:
            a[mid], a[hi] = a[hi], a[mid]; hi -= 1`,
    },
  },
  'majority-element': {
    id: 'majority-element',
    moduleId: 'arrays',
    title: 'Majority Element (> n/2)',
    difficulty: 'Easy',
    tag: 'Moore Voting',
    visualizer: 'array-cells',
    defaultInput: { arr: [2, 2, 1, 1, 1, 2, 2] },
    presets: [
      { label: 'Classic', value: { arr: [2, 2, 1, 1, 1, 2, 2] } },
      { label: '3 Wins', value: { arr: [3, 1, 3, 2, 3, 3, 2] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Better',
        title: 'Frequency Hash Map',
        complexity: 'O(n) time · O(n) space',
        summary: 'Count every value and return the one with count > n / 2.',
      },
      {
        stage: 'Optimal',
        title: 'Boyer-Moore Voting Algorithm',
        complexity: 'O(n) time · O(1) space',
        summary: 'Pair off different elements and cancel them out! Since the majority owns > 50% of the array, it can never be fully cancelled.',
      },
    ],
    code: {
      cpp: `int majorityElement(vector<int>& a) {
  int cand = 0, count = 0;
  for (int i = 0; i < a.size(); i++) {
    if (count == 0) cand = a[i];
    if (a[i] == cand) count++;
    else count--;
  }
  return cand;
}`,
      java: `int majorityElement(int[] a) {
  int cand = 0, count = 0;
  for (int i = 0; i < a.length; i++) {
    if (count == 0) cand = a[i];
    if (a[i] == cand) count++;
    else count--;
  }
  return cand;
}`,
      python: `def majority_element(a):
    cand, count = 0, 0
    for i in range(len(a)):
        if count == 0:
            cand = a[i]
        count += 1 if a[i] == cand else -1
    return cand`,
    },
  },
  'longest-unique-substr': {
    id: 'longest-unique-substr',
    moduleId: 'arrays',
    title: 'Longest Unique Substring',
    difficulty: 'Medium',
    tag: 'Sliding Window',
    visualizer: 'sliding-window',
    defaultInput: { str: 'abcabcbb' },
    presets: [
      { label: 'abcabcbb', value: { str: 'abcabcbb' } },
      { label: 'abcaefgda', value: { str: 'abcaefgda' } },
      { label: 'pwwkew', value: { str: 'pwwkew' } },
    ],
    inputType: 'string',
    intuition: [
      {
        stage: 'Brute',
        title: 'Check every substring with a Set',
        complexity: 'O(n²) time · O(n) space',
        summary: 'Generate all (i, j) pairs and restart a fresh set each time.',
      },
      {
        stage: 'Optimal',
        title: 'Sliding Window + Last-Seen Jump',
        complexity: 'O(n) time · O(1) space',
        summary: 'Slide right pointer forward. On a duplicate inside [L..R], jump L straight to lastSeen[ch] + 1 in ONE hop!',
      },
    ],
    code: {
      cpp: `int lengthOfLongestSubstring(string s) {
  unordered_map<char,int> seen;
  int l = 0, best = 0;
  for (int r = 0; r < s.size(); r++) {
    if (seen.count(s[r]) && seen[s[r]] >= l) {
      l = seen[s[r]] + 1;
    }
    seen[s[r]] = r;
    best = max(best, r - l + 1);
  }
  return best;
}`,
      java: `int lengthOfLongestSubstring(String s) {
  Map<Character,Integer> seen = new HashMap<>();
  int l = 0, best = 0;
  for (int r = 0; r < s.length(); r++) {
    char c = s.charAt(r);
    if (seen.containsKey(c) && seen.get(c) >= l) {
      l = seen.get(c) + 1;
    }
    seen.put(c, r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
      python: `def length_of_longest_substring(s):
    seen, l, best = {}, 0, 0
    for r, c in enumerate(s):
        if c in seen and seen[c] >= l:
            l = seen[c] + 1
        seen[c] = r
        best = max(best, r - l + 1)
    return best`,
    },
  },
  'three-sum': {
    id: 'three-sum',
    moduleId: 'arrays',
    title: '3Sum (Unique Triplets)',
    difficulty: 'Medium',
    tag: 'Sort + 2-Ptr',
    visualizer: 'array-cells',
    defaultInput: { arr: [-1, 0, 1, 2, -1, -4] },
    presets: [
      { label: 'Classic LC', value: { arr: [-1, 0, 1, 2, -1, -4] } },
      { label: 'Rich Mix', value: { arr: [-2, 0, 1, 1, 2, -1, -1] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Three nested loops + Set',
        complexity: 'O(n³) time',
        summary: 'Slow and painful deduplication.',
      },
      {
        stage: 'Optimal',
        title: 'Sort + Fix i + Two Pointers',
        complexity: 'O(n²) time · O(1) space',
        summary: 'Sorting puts duplicates side-by-side so you skip repeats in 1 line while L & R squeeze toward −a[i]!',
      },
    ],
    code: {
      cpp: `vector<vector<int>> threeSum(vector<int>& a) {
  sort(a.begin(), a.end());
  vector<vector<int>> res;
  for (int i = 0; i + 2 < a.size(); i++) {
    if (i > 0 && a[i] == a[i-1]) continue;
    int l = i + 1, r = a.size() - 1;
    while (l < r) {
      int sum = a[i] + a[l] + a[r];
      if (sum == 0) {
        res.push_back({a[i], a[l], a[r]});
        while (l < r && a[l] == a[l+1]) l++;
        while (l < r && a[r] == a[r-1]) r--;
        l++; r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
      java: `List<List<Integer>> threeSum(int[] a) {
  Arrays.sort(a);
  List<List<Integer>> res = new ArrayList<>();
  for (int i = 0; i + 2 < a.length; i++) {
    if (i > 0 && a[i] == a[i-1]) continue;
    int l = i + 1, r = a.length - 1;
    while (l < r) {
      int sum = a[i] + a[l] + a[r];
      if (sum == 0) {
        res.add(Arrays.asList(a[i], a[l], a[r]));
        while (l < r && a[l] == a[l+1]) l++;
        while (l < r && a[r] == a[r-1]) r--;
        l++; r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
      python: `def three_sum(a):
    a.sort(); res = []
    for i in range(len(a) - 2):
        if i > 0 and a[i] == a[i-1]: continue
        l, r = i + 1, len(a) - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == 0:
                res.append([a[i], a[l], a[r]])
                while l < r and a[l] == a[l+1]: l += 1
                while l < r and a[r] == a[r-1]: r -= 1
                l += 1; r -= 1
            elif s < 0: l += 1
            else: r -= 1
    return res`,
    },
  },
  'container-water': {
    id: 'container-water',
    moduleId: 'arrays',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    tag: '2-Pointer Visual',
    visualizer: 'container-water',
    defaultInput: { arr: [1, 8, 6, 2, 5, 4, 8, 3, 7] },
    presets: [
      { label: 'Classic LC', value: { arr: [1, 8, 6, 2, 5, 4, 8, 3, 7] } },
      { label: 'Tall Ends', value: { arr: [9, 2, 3, 1, 4, 8] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Test every pair of walls',
        complexity: 'O(n²) time',
        summary: 'Area = width × min(leftWall, rightWall).',
      },
      {
        stage: 'Optimal',
        title: 'Move the SHORTER wall inward',
        complexity: 'O(n) time · O(1) space',
        summary: 'Width shrinks either way — keeping the shorter wall can NEVER yield a bigger area, so only moving the shorter one has a chance to improve!',
      },
    ],
    code: {
      cpp: `int maxArea(vector<int>& h) {
  int l = 0, r = h.size() - 1, best = 0;
  while (l < r) {
    int area = (r - l) * min(h[l], h[r]);
    best = max(best, area);
    if (h[l] < h[r]) l++;
    else r--;
  }
  return best;
}`,
      java: `int maxArea(int[] h) {
  int l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    int area = (r - l) * Math.min(h[l], h[r]);
    best = Math.max(best, area);
    if (h[l] < h[r]) l++;
    else r--;
  }
  return best;
}`,
      python: `def max_area(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        area = (r - l) * min(h[l], h[r])
        best = max(best, area)
        if h[l] < h[r]: l += 1
        else: r -= 1
    return best`,
    },
  },

  // ── Module 4: Binary Search ────────────────────────────────────────────────
  'standard-bs': {
    id: 'standard-bs',
    moduleId: 'binary-search',
    title: 'Standard Binary Search',
    difficulty: 'Easy',
    tag: 'Log N',
    visualizer: 'array-cells',
    defaultInput: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 23 },
    presets: [
      { label: 'Find 23', value: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 23 } },
      { label: 'Find 56', value: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 56 } },
      { label: 'Not Found', value: { arr: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 19 } },
    ],
    inputType: 'array-target',
    intuition: [
      {
        stage: 'Brute',
        title: 'Linear Search',
        complexity: 'O(n) time · O(1) space',
        summary: 'Checks elements one-by-one even though the array is already sorted.',
      },
      {
        stage: 'Optimal',
        title: 'Halve the window each comparison',
        complexity: 'O(log n) time · O(1) space',
        summary: 'Peek at mid. If target is bigger, eliminate [low..mid]; if smaller, eliminate [mid..high]. 1 billion items take only 30 guesses!',
      },
    ],
    code: {
      cpp: `int binarySearch(vector<int>& a, int target) {
  int low = 0, high = a.size() - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] == target) return mid;
    else if (a[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      java: `int binarySearch(int[] a, int target) {
  int low = 0, high = a.length - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] == target) return mid;
    else if (a[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      python: `def binary_search(a, target):
    low, high = 0, len(a) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if a[mid] == target:
            return mid
        elif a[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    },
  },
  'lower-bound': {
    id: 'lower-bound',
    moduleId: 'binary-search',
    title: 'Lower Bound (>= target)',
    difficulty: 'Easy',
    tag: 'Boundary',
    visualizer: 'array-cells',
    defaultInput: { arr: [1, 2, 4, 4, 4, 7, 9, 12], target: 4 },
    presets: [
      { label: 'Target 4', value: { arr: [1, 2, 4, 4, 4, 7, 9, 12], target: 4 } },
      { label: 'Target 6', value: { arr: [1, 2, 4, 4, 4, 7, 9, 12], target: 6 } },
    ],
    inputType: 'array-target',
    intuition: [
      {
        stage: 'Brute',
        title: 'Scan left-to-right for first ≥ target',
        complexity: 'O(n) time · O(1) space',
        summary: 'Works, but ignores sorted order.',
      },
      {
        stage: 'Optimal',
        title: 'Record candidate & keep hunting left',
        complexity: 'O(log n) time · O(1) space',
        summary: 'Whenever arr[mid] >= target, save ans = mid and push high = mid - 1 to check if an earlier index also qualifies!',
      },
    ],
    code: {
      cpp: `int lowerBound(vector<int>& a, int x) {
  int low = 0, high = a.size() - 1, ans = a.size();
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] >= x) {
      ans = mid;
      high = mid - 1;
    } else low = mid + 1;
  }
  return ans;
}`,
      java: `int lowerBound(int[] a, int x) {
  int low = 0, high = a.length - 1, ans = a.length;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] >= x) {
      ans = mid;
      high = mid - 1;
    } else low = mid + 1;
  }
  return ans;
}`,
      python: `def lower_bound(a, x):
    low, high, ans = 0, len(a) - 1, len(a)
    while low <= high:
        mid = low + (high - low) // 2
        if a[mid] >= x:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans`,
    },
  },
  'upper-bound': {
    id: 'upper-bound',
    moduleId: 'binary-search',
    title: 'Upper Bound (> target)',
    difficulty: 'Easy',
    tag: 'Boundary',
    visualizer: 'array-cells',
    defaultInput: { arr: [1, 2, 4, 4, 4, 7, 9, 12], target: 4 },
    presets: [
      { label: 'Target 4', value: { arr: [1, 2, 4, 4, 4, 7, 9, 12], target: 4 } },
      { label: 'Target 7', value: { arr: [1, 2, 4, 4, 4, 7, 9, 12], target: 7 } },
    ],
    inputType: 'array-target',
    intuition: [
      {
        stage: 'Brute',
        title: 'Scan for first strictly greater item',
        complexity: 'O(n) time · O(1) space',
        summary: 'Slow on big sorted catalogs.',
      },
      {
        stage: 'Optimal',
        title: 'Same template, change >= to >',
        complexity: 'O(log n) time · O(1) space',
        summary: 'One character difference! Upper bound lands right after the last duplicate of target.',
      },
    ],
    code: {
      cpp: `int upperBound(vector<int>& a, int x) {
  int low = 0, high = a.size() - 1, ans = a.size();
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] > x) {
      ans = mid;
      high = mid - 1;
    } else low = mid + 1;
  }
  return ans;
}`,
      java: `int upperBound(int[] a, int x) {
  int low = 0, high = a.length - 1, ans = a.length;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] > x) {
      ans = mid;
      high = mid - 1;
    } else low = mid + 1;
  }
  return ans;
}`,
      python: `def upper_bound(a, x):
    low, high, ans = 0, len(a) - 1, len(a)
    while low <= high:
        mid = low + (high - low) // 2
        if a[mid] > x:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans`,
    },
  },
  'rotated-bs': {
    id: 'rotated-bs',
    moduleId: 'binary-search',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    tag: 'Sorted Half',
    visualizer: 'array-cells',
    defaultInput: { arr: [7, 8, 9, 1, 2, 3, 4, 5, 6], target: 2 },
    presets: [
      { label: 'Find 2', value: { arr: [7, 8, 9, 1, 2, 3, 4, 5, 6], target: 2 } },
      { label: 'Find 8', value: { arr: [7, 8, 9, 1, 2, 3, 4, 5, 6], target: 8 } },
      { label: 'Pivot Left', value: { arr: [4, 5, 6, 7, 0, 1, 2], target: 0 } },
    ],
    inputType: 'array-target',
    intuition: [
      {
        stage: 'Brute',
        title: 'Linear scan ignores rotation structure',
        complexity: 'O(n) time · O(1) space',
        summary: 'Works on any array, misses O(log n) speed.',
      },
      {
        stage: 'Optimal',
        title: 'One half is ALWAYS sorted',
        complexity: 'O(log n) time · O(1) space',
        summary: 'Check if arr[low] <= arr[mid]. If true, left half is sorted — test if target lives in [low..mid]. Otherwise right half is sorted!',
      },
    ],
    code: {
      cpp: `int searchRotated(vector<int>& a, int t) {
  int lo = 0, hi = a.size() - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == t) return mid;
    if (a[lo] <= a[mid]) {
      if (a[lo] <= t && t < a[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (a[mid] < t && t <= a[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
      java: `int searchRotated(int[] a, int t) {
  int lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == t) return mid;
    if (a[lo] <= a[mid]) {
      if (a[lo] <= t && t < a[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (a[mid] < t && t <= a[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
      python: `def search_rotated(a, t):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == t:
            return mid
        if a[lo] <= a[mid]:
            if a[lo] <= t < a[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if a[mid] < t <= a[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
    },
  },
  'koko-bananas': {
    id: 'koko-bananas',
    moduleId: 'binary-search',
    title: 'Koko Eating Bananas',
    difficulty: 'Medium',
    tag: 'BS on Answers',
    visualizer: 'koko',
    defaultInput: { arr: [3, 6, 7, 11], target: 8 },
    presets: [
      { label: 'h = 8 hrs', value: { arr: [3, 6, 7, 11], target: 8 } },
      { label: 'h = 5 hrs', value: { arr: [3, 6, 7, 11], target: 5 } },
      { label: 'h = 10 hrs', value: { arr: [4, 9, 12, 6], target: 10 } },
    ],
    inputType: 'array-target',
    intuition: [
      {
        stage: 'Brute',
        title: 'Test eating speed k = 1, 2, 3...',
        complexity: 'O(n · max(piles)) time',
        summary: 'Slow when a banana pile has millions of bananas!',
      },
      {
        stage: 'Optimal',
        title: 'Binary search the speed range [1..max]',
        complexity: 'O(n log max) time · O(1) space',
        summary: 'If speed mid finishes within h hours, try a slower speed (hi = mid - 1). Otherwise eat faster (lo = mid + 1)!',
      },
    ],
    code: {
      cpp: `int minEatingSpeed(vector<int>& piles, int h) {
  int lo = 1, hi = *max_element(piles.begin(), piles.end());
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    long hrs = 0;
    for (int p : piles) hrs += (p + mid - 1) / mid;
    if (hrs <= h) hi = mid - 1;
    else lo = mid + 1;
  }
  return lo;
}`,
      java: `int minEatingSpeed(int[] piles, int h) {
  int lo = 1, hi = Arrays.stream(piles).max().getAsInt();
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    long hrs = 0;
    for (int p : piles) hrs += (p + mid - 1) / mid;
    if (hrs <= h) hi = mid - 1;
    else lo = mid + 1;
  }
  return lo;
}`,
      python: `def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        hrs = sum((p + mid - 1) // mid for p in piles)
        if hrs <= h:
            hi = mid - 1
        else:
            lo = mid + 1
    return lo`,
    },
  },

  // ── Module 5: Linked Lists ─────────────────────────────────────────────────
  'reverse-ll': {
    id: 'reverse-ll',
    moduleId: 'linked-lists',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    tag: '3-Pointer',
    visualizer: 'linked-list-reverse',
    defaultInput: { arr: [1, 2, 3, 4, 5] },
    presets: [
      { label: '1→2→3→4→5', value: { arr: [1, 2, 3, 4, 5] } },
      { label: '10→20→30→40', value: { arr: [10, 20, 30, 40] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Push all values into a Stack',
        complexity: 'O(2n) time · O(n) space',
        summary: 'Pop values back into nodes — easy, but wastes O(n) memory.',
      },
      {
        stage: 'Optimal',
        title: 'Flip arrows in-place (prev, curr, next)',
        complexity: 'O(n) time · O(1) space',
        summary: 'Save nextNode first so you don’t lose the list, flip curr.next = prev, then slide both pointers forward!',
      },
    ],
    code: {
      cpp: `Node* reverseList(Node* head) {
  Node *prev = nullptr, *curr = head;
  while (curr != nullptr) {
    Node* next = curr->next;
    curr->next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
      java: `Node reverseList(Node head) {
  Node prev = null, curr = head;
  while (curr != null) {
    Node next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
      python: `def reverse_list(head):
    prev, curr = None, head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
    },
  },
  'detect-cycle-ll': {
    id: 'detect-cycle-ll',
    moduleId: 'linked-lists',
    title: 'Detect Cycle (Tortoise & Hare)',
    difficulty: 'Medium',
    tag: 'Slow & Fast',
    visualizer: 'linked-list-cycle',
    defaultInput: { arr: [3, 2, 0, -4, 7] },
    presets: [{ label: 'Cycle at idx 1', value: { arr: [3, 2, 0, -4, 7] } }],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Track visited nodes in a Hash Set',
        complexity: 'O(n) time · O(n) space',
        summary: 'If you ever land on a node you already visited, there’s a loop.',
      },
      {
        stage: 'Optimal',
        title: 'Slow (+1) & Fast (+2) runners',
        complexity: 'O(n) time · O(1) space',
        summary: 'On a circular track, a runner moving twice as fast closes the gap by 1 step every tick — guaranteed collision!',
      },
    ],
    code: {
      cpp: `bool hasCycle(Node* head) {
  Node *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
  }
  return false;
}`,
      java: `boolean hasCycle(Node head) {
  Node slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
  }
  return false;
}`,
      python: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False`,
    },
  },

  // ── Module 6: Stacks & Queues ──────────────────────────────────────────────
  'valid-parentheses': {
    id: 'valid-parentheses',
    moduleId: 'stacks-queues',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    tag: 'Stack LIFO',
    visualizer: 'stack-brackets',
    defaultInput: { str: '{[()()]}' },
    presets: [
      { label: '{[()()]} ✓', value: { str: '{[()()]}' } },
      { label: '([)] ✗', value: { str: '([)]' } },
      { label: '(([]){}) ✓', value: { str: '(([]){})' } },
    ],
    inputType: 'string',
    intuition: [
      {
        stage: 'Brute',
        title: 'Repeatedly delete "()", "[]", "{}"',
        complexity: 'O(n²) time · O(n) space',
        summary: 'Works on short strings, painfully slow on deeply nested brackets.',
      },
      {
        stage: 'Optimal',
        title: 'Stack matches the most recent opener',
        complexity: 'O(n) time · O(n) space',
        summary: 'Push every opening bracket. When a closer arrives, pop the top pancake and verify it matches. End with an empty stack!',
      },
    ],
    code: {
      cpp: `bool isValid(string s) {
  stack<char> st;
  for (char c : s) {
    if (c=='(' || c=='[' || c=='{') st.push(c);
    else {
      if (st.empty()) return false;
      char t = st.top(); st.pop();
      if (!match(t, c)) return false;
    }
  }
  return st.empty();
}`,
      java: `boolean isValid(String s) {
  Deque<Character> st = new ArrayDeque<>();
  for (char c : s.toCharArray()) {
    if (c=='(' || c=='[' || c=='{') st.push(c);
    else {
      if (st.isEmpty()) return false;
      char t = st.pop();
      if (!match(t, c)) return false;
    }
  }
  return st.isEmpty();
}`,
      python: `def is_valid(s):
    st = []
    for c in s:
        if c in '([{':
            st.append(c)
        else:
            if not st: return False
            t = st.pop()
            if not match(t, c): return False
    return len(st) == 0`,
    },
  },
  'next-greater-element': {
    id: 'next-greater-element',
    moduleId: 'stacks-queues',
    title: 'Next Greater Element',
    difficulty: 'Medium',
    tag: 'Monotonic Stack',
    visualizer: 'stack-nge',
    defaultInput: { arr: [4, 12, 5, 3, 1, 2, 5, 3] },
    presets: [
      { label: 'Classic 8', value: { arr: [4, 12, 5, 3, 1, 2, 5, 3] } },
      { label: 'Staircase', value: { arr: [2, 1, 5, 6, 2, 3] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Scan right from every index',
        complexity: 'O(n²) time · O(1) space',
        summary: 'For each i, walk j = i+1..n-1 until finding a taller bar.',
      },
      {
        stage: 'Optimal',
        title: 'Walk right-to-left with a Monotonic Stack',
        complexity: 'O(n) time · O(n) space',
        summary: 'Pop shorter elements buried behind today’s bar — they can NEVER be the next greater for anything further left! Stack stays strictly decreasing.',
      },
    ],
    code: {
      cpp: `vector<int> nextGreater(vector<int>& a) {
  int n = a.size();
  vector<int> ans(n, -1);
  stack<int> st;
  for (int i = n - 1; i >= 0; i--) {
    while (!st.empty() && st.top() <= a[i])
      st.pop();
    if (!st.empty()) ans[i] = st.top();
    st.push(a[i]);
  }
  return ans;
}`,
      java: `int[] nextGreater(int[] a) {
  int n = a.length;
  int[] ans = new int[n];
  Deque<Integer> st = new ArrayDeque<>();
  for (int i = n - 1; i >= 0; i--) {
    while (!st.isEmpty() && st.peek() <= a[i])
      st.pop();
    ans[i] = st.isEmpty() ? -1 : st.peek();
    st.push(a[i]);
  }
  return ans;
}`,
      python: `def next_greater(a):
    n, st = len(a), []
    ans = [-1] * n
    for i in range(n - 1, -1, -1):
        while st and st[-1] <= a[i]:
            st.pop()
        if st:
            ans[i] = st[-1]
        st.append(a[i])
    return ans`,
    },
  },
  'lru-cache': {
    id: 'lru-cache',
    moduleId: 'linked-lists',
    title: 'LRU Cache (HashMap + DLL)',
    difficulty: 'Hard',
    tag: 'Map + DLL',
    visualizer: 'lru-ops',
    defaultInput: { str: 'classic' },
    presets: [
      { label: 'Classic GET/PUT', value: { str: 'classic' } },
      { label: 'Frequent Hits', value: { str: 'hits' } },
    ],
    inputType: 'none',
    intuition: [
      {
        stage: 'Brute',
        title: 'Store timestamps in a plain array',
        complexity: 'O(n) get/put',
        summary: 'Finding the oldest key to evict requires scanning the entire cache.',
      },
      {
        stage: 'Optimal',
        title: 'Hash Map + Doubly Linked List',
        complexity: 'O(1) get & put',
        summary: 'Hash Map jumps straight to any node. Doubly Linked List keeps Most Recently Used at HEAD and evicts Least Recently Used from TAIL in O(1)!',
      },
    ],
    code: {
      cpp: `int get(int k) {
  if (!mp.count(k)) return -1;
  moveToHead(mp[k]);
  return mp[k]->val;
}
void put(int k, int v) {
  if (size == cap) evictTail();
  insertHead(k, v);
}`,
      java: `int get(int k) {
  if (!mp.containsKey(k)) return -1;
  moveToHead(mp.get(k));
  return mp.get(k).val;
}
void put(int k, int v) {
  if (size == cap) evictTail();
  insertHead(k, v);
}`,
      python: `def get(self, k):
    if k not in self.mp: return -1
    self.move_to_head(self.mp[k])
    return self.mp[k].val
def put(self, k, v):
    if len(self.mp) == self.cap: self.evict_tail()
    self.insert_head(k, v)`,
    },
  },
  'trapping-rainwater': {
    id: 'trapping-rainwater',
    moduleId: 'stacks-queues',
    title: 'Trapping Rainwater',
    difficulty: 'Hard',
    tag: '2-Pointer Magic',
    visualizer: 'rainwater',
    defaultInput: { arr: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] },
    presets: [
      { label: 'Classic LC', value: { arr: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] } },
      { label: 'Twin Towers', value: { arr: [4, 2, 0, 3, 2, 5] } },
      { label: 'Deep Valley', value: { arr: [5, 0, 1, 0, 2, 0, 5] } },
    ],
    inputType: 'array',
    intuition: [
      {
        stage: 'Brute',
        title: 'Scan leftMax & rightMax for every index',
        complexity: 'O(n²) time · O(1) space',
        summary: 'Water above pillar i = min(leftMax, rightMax) − height[i].',
      },
      {
        stage: 'Better',
        title: 'Precompute prefix & suffix max arrays',
        complexity: 'O(n) time · O(n) space',
        summary: 'Fast, but allocates two extra arrays.',
      },
      {
        stage: 'Optimal',
        title: 'Two Pointers squeeze shorter wall',
        complexity: 'O(n) time · O(1) space',
        summary: 'If h[L] <= h[R], right side is guaranteed tall enough to hold leftMax water! Process L instantly in O(1) space!',
      },
    ],
    code: {
      cpp: `int trap(vector<int>& h) {
  int l = 0, r = h.size() - 1, lMax = 0, rMax = 0, water = 0;
  while (l < r) {
    if (h[l] <= h[r]) {
      if (h[l] >= lMax) lMax = h[l];
      else water += lMax - h[l];
      l++;
    } else {
      if (h[r] >= rMax) rMax = h[r];
      else water += rMax - h[r];
      r--;
    }
  }
  return water;
}`,
      java: `int trap(int[] h) {
  int l = 0, r = h.length - 1, lMax = 0, rMax = 0, water = 0;
  while (l < r) {
    if (h[l] <= h[r]) {
      if (h[l] >= lMax) lMax = h[l];
      else water += lMax - h[l];
      l++;
    } else {
      if (h[r] >= rMax) rMax = h[r];
      else water += rMax - h[r];
      r--;
    }
  }
  return water;
}`,
      python: `def trap(h):
    l, r, l_max, r_max, water = 0, len(h) - 1, 0, 0, 0
    while l < r:
        if h[l] <= h[r]:
            if h[l] >= l_max: l_max = h[l]
            else: water += l_max - h[l]
            l += 1
        else:
            if h[r] >= r_max: r_max = h[r]
            else: water += r_max - h[r]
            r -= 1
    return water`,
    },
  },
  'lcs-grid': {
    id: 'lcs-grid',
    moduleId: 'dp',
    title: 'Longest Common Subsequence',
    difficulty: 'Medium',
    tag: '2D String DP',
    visualizer: 'lcs-grid',
    defaultInput: { str: 'abcde, ace' },
    presets: [
      { label: 'abcde, ace', value: { str: 'abcde, ace' } },
      { label: 'aggtab, gxtxayb', value: { str: 'aggtab, gxtxayb' } },
      { label: 'stone, longest', value: { str: 'stone, longest' } },
    ],
    inputType: 'pair-string',
    intuition: [
      {
        stage: 'Brute',
        title: 'Compare all 2ⁿ × 2ᵐ subsequences',
        complexity: 'O(2^(n+m)) time',
        summary: 'Astronomically slow even for 20-character strings.',
      },
      {
        stage: 'Optimal',
        title: '2D DP Grid (1 + diag vs max up/left)',
        complexity: 'O(m · n) time · O(m · n) space',
        summary: 'If chars match, extend the previous diagonal by +1! Otherwise inherit the best answer from above or left.',
      },
    ],
    code: {
      cpp: `int lcs(string a, string b) {
  int m = a.size(), n = b.size();
  vector<vector<int>> dp(m+1, vector<int>(n+1, 0));
  for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
      if (a[i-1] == b[j-1]) dp[i][j] = 1 + dp[i-1][j-1];
      else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
  return dp[m][n];
}`,
      java: `int lcs(String a, String b) {
  int m = a.length(), n = b.length();
  int[][] dp = new int[m+1][n+1];
  for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
      if (a.charAt(i-1) == b.charAt(j-1)) dp[i][j] = 1 + dp[i-1][j-1];
      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
  return dp[m][n];
}`,
      python: `def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            if a[i-1] == b[j-1]: dp[i][j] = 1 + dp[i-1][j-1]
            else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]`,
    },
  },

  // ── Module 7: Trees & Graphs ───────────────────────────────────────────────
  'tree-bfs': {
    id: 'tree-bfs',
    moduleId: 'trees-graphs',
    title: 'BFS Level Order Traversal',
    difficulty: 'Easy',
    tag: 'Queue Wave',
    visualizer: 'tree-traversal',
    traversalMode: 'bfs',
    defaultInput: { arr: [1, 2, 3, 4, 5, 6, 7] },
    presets: [{ label: 'Balanced Tree', value: { arr: [1, 2, 3, 4, 5, 6, 7] } }],
    inputType: 'none',
    intuition: [
      {
        stage: 'Optimal',
        title: 'Queue expands floor by floor',
        complexity: 'O(n) time · O(w) space',
        summary: 'Push root into a Queue. Pop front, record it, then push its left & right children. Ripples visit every level cleanly!',
      },
    ],
    code: {
      cpp: `void bfs(Node* root) {
  queue<Node*> q;
  q.push(root);
  while (!q.empty()) {
    Node* cur = q.front(); q.pop();
    visit(cur);
    if (cur->left) q.push(cur->left);
    if (cur->right) q.push(cur->right);
  }
}`,
      java: `void bfs(Node root) {
  Queue<Node> q = new LinkedList<>();
  q.add(root);
  while (!q.isEmpty()) {
    Node cur = q.poll();
    visit(cur);
    if (cur.left != null) q.add(cur.left);
    if (cur.right != null) q.add(cur.right);
  }
}`,
      python: `def bfs(root):
    q = deque([root])
    while q:
        cur = q.popleft()
        visit(cur)
        if cur.left: q.append(cur.left)
        if cur.right: q.append(cur.right)`,
    },
  },
  'tree-height': {
    id: 'tree-height',
    moduleId: 'trees-graphs',
    title: 'Height of Binary Tree (DFS)',
    difficulty: 'Easy',
    tag: 'Recursion',
    visualizer: 'tree-traversal',
    traversalMode: 'dfs',
    defaultInput: { arr: [1, 2, 3, 4, 5, 6, 7] },
    presets: [{ label: 'Balanced Tree', value: { arr: [1, 2, 3, 4, 5, 6, 7] } }],
    inputType: 'none',
    intuition: [
      {
        stage: 'Optimal',
        title: 'Ask both subtrees their height',
        complexity: 'O(n) time · O(H) stack',
        summary: 'Null node returns 0. Every other node simply returns 1 + max(leftHeight, rightHeight)!',
      },
    ],
    code: {
      cpp: `int height(Node* root) {
  if (!root) return 0;
  int lh = height(root->left);
  int rh = height(root->right);
  return 1 + max(lh, rh);
}`,
      java: `int height(Node root) {
  if (root == null) return 0;
  int lh = height(root.left);
  int rh = height(root.right);
  return 1 + Math.max(lh, rh);
}`,
      python: `def height(root):
    if not root:
        return 0
    lh = height(root.left)
    rh = height(root.right)
    return 1 + max(lh, rh)`,
    },
  },
  'dijkstra-overview': {
    id: 'dijkstra-overview',
    moduleId: 'trees-graphs',
    title: 'Dijkstra’s Shortest Path',
    difficulty: 'Hard',
    tag: 'Min-Heap',
    visualizer: 'dijkstra',
    defaultInput: { str: 'classic' },
    presets: [{ label: 'Weighted Graph (A→F)', value: { str: 'classic' } }],
    inputType: 'none',
    intuition: [
      {
        stage: 'Better',
        title: 'BFS works only when all edges cost 1',
        complexity: 'O(V + E)',
        summary: 'When roads have different distances/weights, fewest hops ≠ shortest distance.',
      },
      {
        stage: 'Optimal',
        title: 'Greedy Min-Heap relaxation',
        complexity: 'O(E log V) time · O(V) space',
        summary: 'Always expand the closest unvisited node using a Priority Queue, updating neighbors whenever dist[u] + w < dist[v].',
      },
    ],
    code: {
      cpp: `vector<int> dijkstra(int V, vector<vector<pair<int,int>>>& adj, int src) {
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  vector<int> dist(V, INT_MAX); dist[src] = 0; pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u])
      if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
  }
  return dist;
}`,
      java: `int[] dijkstra(int V, List<List<int[]>> adj, int src) {
  PriorityQueue<int[]> pq = new PriorityQueue<>((a,b)->a[0]-b[0]);
  int[] dist = new int[V]; Arrays.fill(dist, Integer.MAX_VALUE); dist[src] = 0; pq.add(new int[]{0, src});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll(); int d = cur[0], u = cur[1];
    if (d > dist[u]) continue;
    for (int[] e : adj.get(u))
      if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }
  }
  return dist;
}`,
      python: `def dijkstra(V, adj, src):
    dist = [float('inf')] * V
    dist[src], pq = 0, [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w; heapq.heappush(pq, (dist[v], v))
    return dist`,
    },
  },
  'rotten-oranges': {
    id: 'rotten-oranges',
    moduleId: 'trees-graphs',
    title: 'Rotten Oranges (Multi-BFS)',
    difficulty: 'Medium',
    tag: 'Grid Wave BFS',
    visualizer: 'rotten-oranges',
    defaultInput: { str: 'classic' },
    presets: [
      { label: 'Classic 3×4', value: { str: 'classic' } },
      { label: 'Dual Sources', value: { str: 'dual' } },
      { label: 'Blocked (−1)', value: { str: 'blocked' } },
    ],
    inputType: 'none',
    intuition: [
      {
        stage: 'Brute',
        title: 'Run separate BFS from each rotten orange',
        complexity: 'O((m·n)²)',
        summary: 'Slow — repeats waves across the same grid cells.',
      },
      {
        stage: 'Optimal',
        title: 'Seed ALL rotten oranges at minute 0',
        complexity: 'O(m · n) time · O(m · n) space',
        summary: 'Push every starting 2 into the queue upfront so every rotten wave expands simultaneously level by level!',
      },
    ],
    code: {
      cpp: `int orangesRotting(vector<vector<int>>& g) {
  queue<pair<int,int>> q;
  int fresh = 0, mins = 0; // seed all 2s
  while (!q.empty() && fresh > 0) {
    int sz = q.size();
    while (sz--) {
      auto [r, c] = q.front(); q.pop();
      for (auto [nr, nc] : neighbors(r, c)) {
        if (g[nr][nc] == 1) { g[nr][nc] = 2; fresh--; q.push({nr,nc}); }
      }
    }
    mins++;
  }
  return fresh == 0 ? mins : -1;
}`,
      java: `int orangesRotting(int[][] g) {
  Queue<int[]> q = new ArrayDeque<>();
  int fresh = 0, mins = 0; // seed all 2s
  while (!q.isEmpty() && fresh > 0) {
    int sz = q.size();
    while (sz-- > 0) {
      int[] cur = q.poll();
      for (int[] nb : neighbors(cur)) {
        if (g[nb[0]][nb[1]] == 1) { g[nb[0]][nb[1]] = 2; fresh--; q.add(nb); }
      }
    }
    mins++;
  }
  return fresh == 0 ? mins : -1;
}`,
      python: `def oranges_rotting(g):
    q = deque() # seed all 2s
    fresh = mins = 0
    while q and fresh > 0:
        for _ in range(len(q)):
            r, c = q.popleft()
            for nr, nc in neighbors(r, c):
                if g[nr][nc] == 1:
                    g[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
        mins += 1
    return mins if fresh == 0 else -1`,
    },
  },
  'merge-intervals': {
    id: 'merge-intervals',
    moduleId: 'arrays',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    tag: 'Timeline Merge',
    visualizer: 'merge-intervals',
    defaultInput: { str: 'classic' },
    presets: [
      { label: 'Classic 5', value: { str: 'classic' } },
      { label: 'Nested', value: { str: 'nested' } },
      { label: 'Chain Overlap', value: { str: 'chain' } },
    ],
    inputType: 'none',
    intuition: [
      {
        stage: 'Brute',
        title: 'Compare every interval pair repeatedly',
        complexity: 'O(n²) time',
        summary: 'Without sorting, overlaps can sit anywhere in the array.',
      },
      {
        stage: 'Optimal',
        title: 'Sort by start time & extend tail',
        complexity: 'O(n log n) time · O(n) space',
        summary: 'Once sorted, any overlapping interval sits right next to the last merged range — just stretch `end = max(end, curr.end)`!',
      },
    ],
    code: {
      cpp: `vector<vector<int>> merge(vector<vector<int>>& iv) {
  sort(iv.begin(), iv.end());
  vector<vector<int>> out;
  for (auto& cur : iv) {
    if (out.empty() || cur[0] > out.back()[1]) {
      out.push_back(cur);
    } else {
      out.back()[1] = max(out.back()[1], cur[1]);
    }
  }
  return out;
}`,
      java: `int[][] merge(int[][] iv) {
  Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
  List<int[]> out = new ArrayList<>();
  for (int[] cur : iv) {
    if (out.isEmpty() || cur[0] > out.get(out.size()-1)[1]) {
      out.add(cur);
    } else {
      out.get(out.size()-1)[1] = Math.max(out.get(out.size()-1)[1], cur[1]);
    }
  }
  return out.toArray(new int[0][]);
}`,
      python: `def merge(iv):
    iv.sort()
    out = []
    for s, e in iv:
        if not out or s > out[-1][1]:
            out.append([s, e])
        else:
            out[-1][1] = max(out[-1][1], e)
    return out`,
    },
  },

  // ── Module 8: Dynamic Programming ──────────────────────────────────────────
  'climbing-stairs': {
    id: 'climbing-stairs',
    moduleId: 'dp',
    title: 'Climbing Stairs (DP Grid)',
    difficulty: 'Easy',
    tag: 'Tabulation',
    visualizer: 'dp-stairs',
    defaultInput: { n: 7 },
    presets: [
      { label: 'n = 6 steps', value: { n: 6 } },
      { label: 'n = 8 steps', value: { n: 8 } },
    ],
    inputType: 'single-number',
    intuition: [
      {
        stage: 'Brute',
        title: 'Recursive tree of 1-step & 2-step jumps',
        complexity: 'O(2ⁿ) time · O(n) stack',
        summary: 'Recomputes stairs(3), stairs(2), etc. thousands of times!',
      },
      {
        stage: 'Better',
        title: 'Tabulation array dp[i] = dp[i-1] + dp[i-2]',
        complexity: 'O(n) time · O(n) space',
        summary: 'Fill cells left to right — every stair reuses the previous two answers in O(1)!',
      },
      {
        stage: 'Optimal',
        title: 'Keep only prev2 & prev1 variables',
        complexity: 'O(n) time · O(1) space',
        summary: 'Notice you never look farther back than 2 steps!',
      },
    ],
    code: {
      cpp: `int climbStairs(int n) {
  vector<int> dp(n + 1, 0);
  dp[0] = 1; dp[1] = 1;
  for (int i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}`,
      java: `int climbStairs(int n) {
  int[] dp = new int[n + 1];
  dp[0] = 1; dp[1] = 1;
  for (int i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}`,
      python: `def climb_stairs(n):
    dp = [0] * (n + 1)
    dp[0], dp[1] = 1, 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`,
    },
  },
  'knapsack-01': {
    id: 'knapsack-01',
    moduleId: 'dp',
    title: '0/1 Knapsack Table',
    difficulty: 'Hard',
    tag: '2D Grid',
    visualizer: 'dp-knapsack',
    defaultInput: { n: 6 },
    presets: [{ label: '3 items · W=6', value: { n: 6 } }],
    inputType: 'none',
    intuition: [
      {
        stage: 'Brute',
        title: 'Try pick/skip for every item',
        complexity: 'O(2ⁿ) time',
        summary: 'With 30 items that’s over a billion subsets.',
      },
      {
        stage: 'Optimal',
        title: '2D DP Grid: dp[item][capacity]',
        complexity: 'O(n · W) time · O(n · W) space',
        summary: 'Each cell takes max(skip = cell above, pick = value + dp[i-1][w - weight]).',
      },
    ],
    code: {
      cpp: `for (int i = 1; i <= n; i++) {
  for (int w = 0; w <= W; w++) {
    int skip = dp[i - 1][w];
    int pick = (wt[i-1] <= w)
      ? val[i-1] + dp[i - 1][w - wt[i-1]] : 0;
    dp[i][w] = max(skip, pick);
  }
}`,
      java: `for (int i = 1; i <= n; i++) {
  for (int w = 0; w <= W; w++) {
    int skip = dp[i - 1][w];
    int pick = (wt[i-1] <= w)
      ? val[i-1] + dp[i - 1][w - wt[i-1]] : 0;
    dp[i][w] = Math.max(skip, pick);
  }
}`,
      python: `for i in range(1, n + 1):
    for w in range(W + 1):
        skip = dp[i - 1][w]
        pick = val[i-1] + dp[i-1][w - wt[i-1]] if wt[i-1] <= w else 0
        dp[i][w] = max(skip, pick)`,
    },
  },
};

export const PROBLEMS = {
  ...BASE_PROBLEMS,
  ...ADVANCED_PROBLEMS,
};

export const DIFFICULTY_STYLES = {
  Easy: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Hard: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};
