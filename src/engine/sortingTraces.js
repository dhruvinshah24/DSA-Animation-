// Trace generators for Sorting Techniques & Module 1 (Basics)
// Every step shape: { arr, pointers, comparing, swapping, sorted, pivot, activeLine, vars, message, range }

export function generateSelectionSortTrace(inputArr) {
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const sorted = [];
  let compares = 0;
  let swaps = 0;

  const push = (opts) => steps.push({
    arr: [...a],
    pointers: {},
    comparing: [],
    swapping: [],
    sorted: [...sorted],
    pivot: -1,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { n, compares, swaps },
    message: '',
    ...opts,
  });

  push({ message: 'Start Selection Sort: find the smallest item in the unsorted right zone each pass.', activeLine: { cpp: 1, java: 1, python: 1 } });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    push({
      pointers: { [i]: ['i', 'min'] },
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { i, minIdx, minVal: a[minIdx], compares, swaps },
      message: `Pass ${i + 1}: Assume index ${i} (${a[i]}) is the minimum.`,
    });

    for (let j = i + 1; j < n; j++) {
      compares++;
      push({
        pointers: { [i]: ['i'], [minIdx]: ['min'], [j]: ['j'] },
        comparing: [j, minIdx],
        activeLine: { cpp: 5, java: 5, python: 5 },
        vars: { i, j, minIdx, 'a[j]': a[j], 'a[min]': a[minIdx], compares, swaps },
        message: `Compare a[${j}] = ${a[j]} with current min a[${minIdx}] = ${a[minIdx]}.`,
      });
      if (a[j] < a[minIdx]) {
        minIdx = j;
        push({
          pointers: { [i]: ['i'], [minIdx]: ['min'] },
          comparing: [minIdx],
          activeLine: { cpp: 5, java: 5, python: 6 },
          vars: { i, j, minIdx, minVal: a[minIdx], compares, swaps },
          message: `New smallest found! Update minIdx = ${minIdx} (${a[minIdx]}).`,
        });
      }
    }

    if (minIdx !== i) {
      swaps++;
      push({
        pointers: { [i]: ['i'], [minIdx]: ['min'] },
        swapping: [i, minIdx],
        activeLine: { cpp: 7, java: 7, python: 7 },
        vars: { i, minIdx, compares, swaps },
        message: `Swap a[${i}] (${a[i]}) and a[${minIdx}] (${a[minIdx]})!`,
      });
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
    }
    sorted.push(i);
    push({
      activeLine: { cpp: 2, java: 2, python: 2 },
      vars: { i, sortedCount: sorted.length, compares, swaps },
      message: `Element ${a[i]} is locked into its final sorted slot [${i}]!`,
    });
  }
  sorted.push(n - 1);
  push({
    activeLine: { cpp: 8, java: 8, python: 7 },
    vars: { compares, swaps, status: 'Sorted!' },
    message: `Done! Sorted in ${compares} comparisons and only ${swaps} swaps.`,
    isDone: true,
  });
  return steps;
}

export function generateBubbleSortTrace(inputArr) {
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const sorted = [];
  let compares = 0;
  let swaps = 0;

  const push = (opts) => steps.push({
    arr: [...a],
    pointers: {},
    comparing: [],
    swapping: [],
    sorted: [...sorted],
    pivot: -1,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { n, compares, swaps },
    message: '',
    ...opts,
  });

  push({ message: 'Start Bubble Sort: bigger values bubble right through neighbor swaps.', activeLine: { cpp: 1, java: 1, python: 1 } });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      compares++;
      push({
        pointers: { [j]: ['j'], [j + 1]: ['j+1'] },
        comparing: [j, j + 1],
        activeLine: { cpp: 5, java: 5, python: 5 },
        vars: { pass: i + 1, j, swapped, compares, swaps },
        message: `Compare neighbors a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}.`,
      });
      if (a[j] > a[j + 1]) {
        swaps++;
        swapped = true;
        push({
          pointers: { [j]: ['j'], [j + 1]: ['j+1'] },
          swapping: [j, j + 1],
          activeLine: { cpp: 6, java: 6, python: 6 },
          vars: { pass: i + 1, j, swapped, compares, swaps },
          message: `${a[j]} > ${a[j + 1]} — swap them so the bigger value moves right!`,
        });
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
    sorted.push(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k < n; k++) if (!sorted.includes(k)) sorted.push(k);
      push({
        activeLine: { cpp: 10, java: 10, python: 9 },
        vars: { pass: i + 1, swapped, compares, swaps, status: 'Early Exit!' },
        message: `Zero swaps in pass ${i + 1}! Array is already sorted — break early!`,
        isDone: true,
      });
      return steps;
    }
  }
  sorted.push(0);
  push({
    activeLine: { cpp: 11, java: 11, python: 9 },
    vars: { compares, swaps, status: 'Sorted!' },
    message: `Done! Bubbled everything into order (${compares} compares, ${swaps} swaps).`,
    isDone: true,
  });
  return steps;
}

export function generateInsertionSortTrace(inputArr) {
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  let compares = 0;
  let shifts = 0;

  const push = (opts) => steps.push({
    arr: [...a],
    pointers: {},
    comparing: [],
    swapping: [],
    sorted: [],
    pivot: -1,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { n, compares, shifts },
    message: '',
    ...opts,
  });

  push({
    sorted: [0],
    message: 'Index 0 is trivially sorted. Slide every next card left into place.',
    activeLine: { cpp: 1, java: 1, python: 1 },
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    const sortedSoFar = Array.from({ length: i }, (_, k) => k);
    push({
      pointers: { [i]: ['key'] },
      sorted: sortedSoFar,
      comparing: [i],
      activeLine: { cpp: 2, java: 2, python: 2 },
      vars: { i, key, j, compares, shifts },
      message: `Pick key = ${key} from index ${i}. Slide it into the sorted left hand.`,
    });

    while (j >= 0 && a[j] > key) {
      compares++;
      shifts++;
      push({
        pointers: { [j]: ['j'], [j + 1]: ['j+1'] },
        sorted: sortedSoFar,
        swapping: [j, j + 1],
        activeLine: { cpp: 5, java: 5, python: 5 },
        vars: { i, key, j, 'a[j]': a[j], compares, shifts },
        message: `${a[j]} > key (${key}) — shift ${a[j]} one slot right.`,
      });
      a[j + 1] = a[j];
      j--;
    }
    if (j >= 0) compares++;
    a[j + 1] = key;
    push({
      pointers: { [j + 1]: ['key'] },
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      activeLine: { cpp: 8, java: 8, python: 7 },
      vars: { i, key, placedAt: j + 1, compares, shifts },
      message: `Drop key (${key}) into slot [${j + 1}]. Left side [0..${i}] is sorted!`,
    });
  }
  push({
    sorted: Array.from({ length: n }, (_, k) => k),
    activeLine: { cpp: 9, java: 9, python: 7 },
    vars: { compares, shifts, status: 'Sorted!' },
    message: `Done! Inserted all cards cleanly (${compares} compares, ${shifts} shifts).`,
    isDone: true,
  });
  return steps;
}

export function generateMergeSortTrace(inputArr) {
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  let compares = 0;
  let merges = 0;

  const push = (opts) => steps.push({
    arr: [...a],
    pointers: {},
    comparing: [],
    swapping: [],
    sorted: [],
    pivot: -1,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { n, compares, merges },
    message: '',
    ...opts,
  });

  push({ message: 'Divide & Conquer: keep splitting in half until size 1, then zip sorted halves!', activeLine: { cpp: 0, java: 0, python: 0 } });

  function sort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    push({
      pointers: { [l]: ['l'], [m]: ['m'], [r]: ['r'] },
      comparing: Array.from({ length: r - l + 1 }, (_, k) => l + k),
      activeLine: { cpp: 2, java: 2, python: 3 },
      vars: { l, m, r, compares, merges },
      message: `Split [${l}..${r}] at mid=${m} into [${l}..${m}] and [${m + 1}..${r}].`,
    });
    sort(l, m);
    sort(m + 1, r);

    const tmp = [];
    let i = l;
    let j = m + 1;
    while (i <= m && j <= r) {
      compares++;
      if (a[i] <= a[j]) {
        tmp.push(a[i]);
        i++;
      } else {
        tmp.push(a[j]);
        j++;
      }
    }
    while (i <= m) tmp.push(a[i++]);
    while (j <= r) tmp.push(a[j++]);
    merges++;

    for (let k = 0; k < tmp.length; k++) {
      a[l + k] = tmp[k];
    }
    push({
      pointers: { [l]: ['l'], [r]: ['r'] },
      swapping: Array.from({ length: r - l + 1 }, (_, k) => l + k),
      activeLine: { cpp: 11, java: 11, python: 10 },
      vars: { merged: `[${l}..${r}]`, values: tmp.join(','), compares, merges },
      message: `Zip & merge [${l}..${m}] + [${m + 1}..${r}] → [${tmp.join(', ')}]`,
    });
  }

  sort(0, n - 1);
  push({
    sorted: Array.from({ length: n }, (_, k) => k),
    activeLine: { cpp: 11, java: 11, python: 10 },
    vars: { compares, merges, status: 'Sorted!' },
    message: `Done! Guaranteed O(n log n) with ${compares} compares and ${merges} merges.`,
    isDone: true,
  });
  return steps;
}

export function generateQuickSortTrace(inputArr) {
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const fixed = new Set();
  let compares = 0;
  let swaps = 0;

  const push = (opts) => steps.push({
    arr: [...a],
    pointers: {},
    comparing: [],
    swapping: [],
    sorted: Array.from(fixed),
    pivot: -1,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { n, compares, swaps },
    message: '',
    ...opts,
  });

  push({ message: 'Quick Sort: pick pivot = last element, toss smaller left, bigger right!', activeLine: { cpp: 0, java: 0, python: 0 } });

  function qs(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      fixed.add(lo);
      return;
    }
    const pivotVal = a[hi];
    let i = lo;
    push({
      pointers: { [lo]: ['lo', 'i'], [hi]: ['pivot'] },
      pivot: hi,
      activeLine: { cpp: 2, java: 2, python: 3 },
      vars: { lo, hi, pivot: pivotVal, i, compares, swaps },
      message: `Partition [${lo}..${hi}] using pivot = ${pivotVal}.`,
    });

    for (let j = lo; j < hi; j++) {
      compares++;
      push({
        pointers: { [i]: ['i'], [j]: ['j'], [hi]: ['piv'] },
        pivot: hi,
        comparing: [j, hi],
        activeLine: { cpp: 4, java: 4, python: 5 },
        vars: { pivot: pivotVal, i, j, 'a[j]': a[j], compares, swaps },
        message: `Is a[${j}] (${a[j]}) < pivot (${pivotVal})?`,
      });
      if (a[j] < pivotVal) {
        if (i !== j) {
          swaps++;
          push({
            pointers: { [i]: ['i'], [j]: ['j'], [hi]: ['piv'] },
            pivot: hi,
            swapping: [i, j],
            activeLine: { cpp: 5, java: 5, python: 6 },
            vars: { pivot: pivotVal, i, j, compares, swaps },
            message: `Yes! Swap ${a[j]} into the left zone at index ${i}.`,
          });
          [a[i], a[j]] = [a[j], a[i]];
        }
        i++;
      }
    }
    if (i !== hi) {
      swaps++;
      push({
        pointers: { [i]: ['i'], [hi]: ['piv'] },
        pivot: hi,
        swapping: [i, hi],
        activeLine: { cpp: 9, java: 9, python: 8 },
        vars: { pivot: pivotVal, home: i, compares, swaps },
        message: `Drop pivot ${pivotVal} into its permanent home at index ${i}!`,
      });
      [a[i], a[hi]] = [a[hi], a[i]];
    }
    fixed.add(i);
    qs(lo, i - 1);
    qs(i + 1, hi);
  }

  qs(0, n - 1);
  push({
    sorted: Array.from({ length: n }, (_, k) => k),
    activeLine: { cpp: 11, java: 11, python: 10 },
    vars: { compares, swaps, status: 'Sorted!' },
    message: `Done! Partitioned in-place (${compares} compares, ${swaps} swaps).`,
    isDone: true,
  });
  return steps;
}

export function generateDigitsTrace(num) {
  let n = Math.abs(Math.floor(Number(num) || 0));
  const orig = n;
  const steps = [];
  if (n === 0) {
    return [{
      n: 0,
      orig: 0,
      count: 1,
      peeled: [],
      activeLine: { cpp: 1, java: 1, python: 2 },
      vars: { n: 0, count: 1 },
      message: 'Zero itself has exactly 1 digit!',
      isDone: true,
    }];
  }
  let count = 0;
  const peeled = [];
  steps.push({
    n,
    orig,
    count,
    peeled: [...peeled],
    activeLine: { cpp: 2, java: 2, python: 3 },
    vars: { n, count },
    message: `Start with n = ${n}. Each step divides by 10 to peel off the last digit.`,
  });
  while (n > 0) {
    const last = n % 10;
    n = Math.floor(n / 10);
    count++;
    peeled.push(last);
    steps.push({
      n,
      orig,
      count,
      peeled: [...peeled],
      activeLine: { cpp: 4, java: 4, python: 5 },
      vars: { peeledDigit: last, n, count },
      message: `Peeled '${last}' → remaining n = ${n}, count = ${count}.`,
    });
  }
  steps.push({
    n: 0,
    orig,
    count,
    peeled: [...peeled],
    activeLine: { cpp: 7, java: 7, python: 7 },
    vars: { totalDigits: count, status: 'Done!' },
    message: `Done! ${orig} has ${count} digits.`,
    isDone: true,
  });
  return steps;
}

export function generateGcdTrace(aInit, bInit) {
  let a = Math.abs(Math.floor(Number(aInit) || 48));
  let b = Math.abs(Math.floor(Number(bInit) || 18));
  const steps = [{
    a, b, rem: null,
    history: [],
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { a, b },
    message: `Euclidean rule: GCD(a, b) = GCD(b, a % b). Keep shrinking until b == 0!`,
  }];
  const history = [];
  while (b !== 0) {
    const rem = a % b;
    history.push({ a, b, rem });
    steps.push({
      a, b, rem,
      history: [...history],
      activeLine: { cpp: 2, java: 2, python: 2 },
      vars: { a, b, rem: `${a} % ${b} = ${rem}` },
      message: `Compute remainder: ${a} % ${b} = ${rem}. Shift (a, b) → (${b}, ${rem}).`,
    });
    a = b;
    b = rem;
  }
  steps.push({
    a, b, rem: 0,
    history: [...history],
    activeLine: { cpp: 6, java: 6, python: 5 },
    vars: { GCD: a, steps: history.length },
    message: `b hit 0! The greatest common divisor is ${a}.`,
    isDone: true,
  });
  return steps;
}
