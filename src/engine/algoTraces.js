// Trace generators for Arrays, Binary Search, Stacks/Queues, Linked Lists, Trees & DP

export function generateFrequencyHashTrace(arr) {
  const steps = [];
  const map = {};
  steps.push({
    arr: [...arr],
    pointers: {},
    active: [],
    found: [],
    map: {},
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { n: arr.length, uniqueKeys: 0 },
    message: 'Create an empty Hash Map to count each value in one O(n) pass.',
  });
  for (let i = 0; i < arr.length; i++) {
    const x = arr[i];
    map[x] = (map[x] || 0) + 1;
    steps.push({
      arr: [...arr],
      pointers: { [i]: ['i'] },
      active: [i],
      found: [],
      map: { ...map },
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { i, x, [`mp[${x}]`]: map[x], uniqueKeys: Object.keys(map).length },
      message: `Seen ${x} at index ${i} → increment mp[${x}] to ${map[x]}.`,
    });
  }
  steps.push({
    arr: [...arr],
    pointers: {},
    active: [],
    found: Array.from({ length: arr.length }, (_, k) => k),
    map: { ...map },
    activeLine: { cpp: 5, java: 5, python: 4 },
    vars: { uniqueKeys: Object.keys(map).length, status: 'Complete!' },
    message: `All ${arr.length} items tallied in O(n) time! Any frequency lookup is now O(1).`,
    isDone: true,
  });
  return steps;
}

export function generateLargestElementTrace(arr) {
  if (!arr.length) return [];
  const steps = [];
  let maxVal = arr[0];
  let maxIdx = 0;
  steps.push({
    arr: [...arr],
    pointers: { 0: ['max'] },
    active: [0],
    found: [0],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { maxVal, maxIdx },
    message: `Crown arr[0] = ${maxVal} as our starting champion.`,
  });
  for (let i = 1; i < arr.length; i++) {
    steps.push({
      arr: [...arr],
      pointers: { [maxIdx]: ['max'], [i]: ['i'] },
      active: [i],
      found: [maxIdx],
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { i, 'arr[i]': arr[i], maxVal },
      message: `Compare challenger arr[${i}] = ${arr[i]} against maxVal = ${maxVal}.`,
    });
    if (arr[i] > maxVal) {
      maxVal = arr[i];
      maxIdx = i;
      steps.push({
        arr: [...arr],
        pointers: { [maxIdx]: ['max'] },
        active: [],
        found: [maxIdx],
        activeLine: { cpp: 4, java: 4, python: 4 },
        vars: { i, maxVal, maxIdx },
        message: `New champion! Update maxVal = ${maxVal} at index ${maxIdx}.`,
      });
    }
  }
  steps.push({
    arr: [...arr],
    pointers: { [maxIdx]: ['MAX'] },
    active: [],
    found: [maxIdx],
    activeLine: { cpp: 7, java: 7, python: 5 },
    vars: { answer: maxVal, index: maxIdx },
    message: `Done! Largest element is ${maxVal} (index ${maxIdx}).`,
    isDone: true,
  });
  return steps;
}

export function generateTwoSumTrace(arr, target) {
  const steps = [];
  const seen = {};
  steps.push({
    arr: [...arr],
    pointers: {},
    active: [],
    found: [],
    map: {},
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { target, mapSize: 0 },
    message: `Target = ${target}. We'll store each value → index in a Hash Map as we scan.`,
  });
  for (let i = 0; i < arr.length; i++) {
    const x = arr[i];
    const need = target - x;
    steps.push({
      arr: [...arr],
      pointers: { [i]: ['i'] },
      active: [i],
      found: [],
      map: { ...seen },
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { i, 'a[i]': x, target, need },
      message: `At a[${i}] = ${x}. We need partner ${target} − ${x} = ${need}. Is it in seen?`,
    });
    if (Object.prototype.hasOwnProperty.call(seen, need)) {
      const j = seen[need];
      steps.push({
        arr: [...arr],
        pointers: { [j]: ['seen'], [i]: ['i'] },
        active: [],
        found: [j, i],
        map: { ...seen },
        activeLine: { cpp: 5, java: 5, python: 5 },
        vars: { pair: `[${j}, ${i}]`, sum: `${arr[j]} + ${x} = ${target}` },
        message: `MATCH! ${need} is at index ${j}. Return [${j}, ${i}] in O(n) time!`,
        isDone: true,
      });
      return steps;
    }
    seen[x] = i;
    steps.push({
      arr: [...arr],
      pointers: { [i]: ['i'] },
      active: [i],
      found: [],
      map: { ...seen },
      activeLine: { cpp: 7, java: 7, python: 6 },
      vars: { i, saved: `${x} → ${i}`, need },
      message: `${need} not found yet. Store seen[${x}] = ${i} for future lookups.`,
    });
  }
  steps.push({
    arr: [...arr],
    pointers: {},
    active: [],
    found: [],
    map: { ...seen },
    activeLine: { cpp: 9, java: 9, python: 7 },
    vars: { result: '[-1, -1]' },
    message: `No pair adds up to ${target}. Return [-1, -1].`,
    isDone: true,
  });
  return steps;
}

export function generateKadaneTrace(arr) {
  const steps = [];
  let sum = 0;
  let best = -Infinity;
  let start = 0;
  let bestRange = [0, 0];

  steps.push({
    arr: [...arr],
    pointers: {},
    active: [],
    found: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { sum: 0, best: '−∞' },
    message: 'Carry a running sum. Whenever it drops below 0, toss the negative baggage and reset!',
  });

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    const windowIdx = Array.from({ length: i - start + 1 }, (_, k) => start + k);
    steps.push({
      arr: [...arr],
      pointers: { [start]: ['start'], [i]: ['i'] },
      active: windowIdx,
      found: best !== -Infinity ? Array.from({ length: bestRange[1] - bestRange[0] + 1 }, (_, k) => bestRange[0] + k) : [],
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { i, 'a[i]': arr[i], sum, best: best === -Infinity ? '−∞' : best },
      message: `Add a[${i}] = ${arr[i]} → running sum = ${sum}.`,
    });
    if (sum > best) {
      best = sum;
      bestRange = [start, i];
      steps.push({
        arr: [...arr],
        pointers: { [start]: ['L'], [i]: ['R'] },
        active: [],
        found: Array.from({ length: i - start + 1 }, (_, k) => start + k),
        activeLine: { cpp: 4, java: 4, python: 5 },
        vars: { sum, best, bestSubarray: `[${start}..${i}]` },
        message: `New record! best = ${best} from indices [${start}..${i}].`,
      });
    }
    if (sum < 0) {
      sum = 0;
      start = i + 1;
      steps.push({
        arr: [...arr],
        pointers: { [i]: ['reset'] },
        swapping: [i],
        active: [],
        found: Array.from({ length: bestRange[1] - bestRange[0] + 1 }, (_, k) => bestRange[0] + k),
        activeLine: { cpp: 5, java: 5, python: 7 },
        vars: { sum: 0, best, nextStart: start },
        message: `sum dipped below 0! Reset sum = 0 and start fresh at index ${start}.`,
      });
    }
  }
  steps.push({
    arr: [...arr],
    pointers: { [bestRange[0]]: ['L'], [bestRange[1]]: ['R'] },
    active: [],
    found: Array.from({ length: bestRange[1] - bestRange[0] + 1 }, (_, k) => bestRange[0] + k),
    activeLine: { cpp: 7, java: 7, python: 8 },
    vars: { maxSum: best, subarray: arr.slice(bestRange[0], bestRange[1] + 1).join(', ') },
    message: `Done! Maximum subarray sum is ${best} (highlighted in emerald).`,
    isDone: true,
  });
  return steps;
}

export function generateDNFTrace(inputArr) {
  const a = inputArr.map((x) => (x <= 0 ? 0 : x === 1 ? 1 : 2));
  let lo = 0;
  let mid = 0;
  let hi = a.length - 1;
  const steps = [{
    arr: [...a],
    pointers: { [lo]: ['lo', 'mid'], [hi]: ['hi'] },
    active: [],
    found: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { lo, mid, hi },
    message: '3 zones: [0..lo-1]=0s, [lo..mid-1]=1s, [mid..hi]=unknown, [hi+1..end]=2s.',
  }];

  while (mid <= hi) {
    const val = a[mid];
    if (val === 0) {
      steps.push({
        arr: [...a],
        pointers: { [lo]: ['lo'], [mid]: ['mid'], [hi]: ['hi'] },
        swapping: [lo, mid],
        activeLine: { cpp: 3, java: 3, python: 4 },
        vars: { lo, mid, hi, 'a[mid]': 0 },
        message: `a[mid] == 0 → swap with a[lo] (${a[lo]}), then advance both lo and mid!`,
      });
      [a[lo], a[mid]] = [a[mid], a[lo]];
      lo++;
      mid++;
    } else if (val === 1) {
      steps.push({
        arr: [...a],
        pointers: { [lo]: ['lo'], [mid]: ['mid'], [hi]: ['hi'] },
        active: [mid],
        activeLine: { cpp: 4, java: 4, python: 6 },
        vars: { lo, mid, hi, 'a[mid]': 1 },
        message: `a[mid] == 1 → already belongs in the middle! Just advance mid.`,
      });
      mid++;
    } else {
      steps.push({
        arr: [...a],
        pointers: { [lo]: ['lo'], [mid]: ['mid'], [hi]: ['hi'] },
        swapping: [mid, hi],
        activeLine: { cpp: 5, java: 5, python: 8 },
        vars: { lo, mid, hi, 'a[mid]': 2 },
        message: `a[mid] == 2 → toss to the right by swapping with a[hi] (${a[hi]}), shrink hi!`,
      });
      [a[mid], a[hi]] = [a[hi], a[mid]];
      hi--;
    }
  }
  steps.push({
    arr: [...a],
    pointers: {},
    found: Array.from({ length: a.length }, (_, k) => k),
    activeLine: { cpp: 6, java: 6, python: 8 },
    vars: { lo, mid, hi, status: 'Sorted!' },
    message: 'mid crossed hi — unknown zone is empty! All 0s, 1s, and 2s sorted in ONE pass!',
    isDone: true,
  });
  return steps;
}

export function generateMajorityTrace(arr) {
  let cand = 0;
  let count = 0;
  const steps = [{
    arr: [...arr],
    pointers: {},
    active: [],
    found: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { cand: '—', count: 0 },
    message: 'Boyer-Moore Voting: matching votes boost count; different votes cancel each other out!',
  }];
  for (let i = 0; i < arr.length; i++) {
    if (count === 0) {
      cand = arr[i];
      steps.push({
        arr: [...arr],
        pointers: { [i]: ['i'] },
        active: [i],
        activeLine: { cpp: 3, java: 3, python: 4 },
        vars: { i, cand, count },
        message: `count is 0 → pick new candidate cand = ${cand}.`,
      });
    }
    if (arr[i] === cand) {
      count++;
      steps.push({
        arr: [...arr],
        pointers: { [i]: ['+1'] },
        found: [i],
        activeLine: { cpp: 4, java: 4, python: 5 },
        vars: { i, 'a[i]': arr[i], cand, count },
        message: `a[${i}] matches candidate ${cand} → vote count rises to ${count}!`,
      });
    } else {
      count--;
      steps.push({
        arr: [...arr],
        pointers: { [i]: ['−1'] },
        swapping: [i],
        activeLine: { cpp: 5, java: 5, python: 5 },
        vars: { i, 'a[i]': arr[i], cand, count },
        message: `a[${i}] (${arr[i]}) cancels one vote of ${cand} → count drops to ${count}.`,
      });
    }
  }
  steps.push({
    arr: [...arr],
    pointers: {},
    found: arr.map((v, idx) => (v === cand ? idx : -1)).filter((x) => x >= 0),
    activeLine: { cpp: 7, java: 7, python: 6 },
    vars: { winner: cand, finalCount: count },
    message: `Majority survivor is ${cand}! The true > n/2 element can never be eliminated.`,
    isDone: true,
  });
  return steps;
}

// ── Binary Search ────────────────────────────────────────────────────────────
export function generateStandardBSTrace(arrInit, target) {
  const arr = [...arrInit].sort((x, y) => x - y);
  let low = 0;
  let high = arr.length - 1;
  const steps = [{
    arr,
    pointers: { [low]: ['low'], [high]: ['high'] },
    discarded: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { target, low, high },
    message: `Binary Search on sorted array for target = ${target}.`,
  }];

  const discarded = new Set();
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    steps.push({
      arr,
      pointers: { [low]: ['lo'], [mid]: ['mid'], [high]: ['hi'] },
      active: [mid],
      discarded: Array.from(discarded),
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { target, low, mid, high, 'a[mid]': arr[mid] },
      message: `Check mid = ${mid} → a[${mid}] = ${arr[mid]}.`,
    });
    if (arr[mid] === target) {
      steps.push({
        arr,
        pointers: { [mid]: ['FOUND'] },
        found: [mid],
        discarded: Array.from(discarded),
        activeLine: { cpp: 4, java: 4, python: 5 },
        vars: { target, foundAt: mid, value: arr[mid] },
        message: `BULLSEYE! Found ${target} at index ${mid} in O(log n)!`,
        isDone: true,
      });
      return steps;
    } else if (arr[mid] < target) {
      for (let k = low; k <= mid; k++) discarded.add(k);
      low = mid + 1;
      steps.push({
        arr,
        pointers: low <= high ? { [low]: ['lo'], [high]: ['hi'] } : {},
        discarded: Array.from(discarded),
        activeLine: { cpp: 5, java: 5, python: 7 },
        vars: { target, nextLow: low, high },
        message: `${arr[mid]} < ${target} → throw away the entire LEFT half! Set low = ${low}.`,
      });
    } else {
      for (let k = mid; k <= high; k++) discarded.add(k);
      high = mid - 1;
      steps.push({
        arr,
        pointers: low <= high ? { [low]: ['lo'], [high]: ['hi'] } : {},
        discarded: Array.from(discarded),
        activeLine: { cpp: 6, java: 6, python: 9 },
        vars: { target, low, nextHigh: high },
        message: `${arr[mid]} > ${target} → throw away the entire RIGHT half! Set high = ${high}.`,
      });
    }
  }
  steps.push({
    arr,
    pointers: {},
    discarded: Array.from(discarded),
    activeLine: { cpp: 8, java: 8, python: 10 },
    vars: { target, result: -1 },
    message: `low crossed high — ${target} is not in the array. Return -1.`,
    isDone: true,
  });
  return steps;
}

export function generateBoundTrace(arrInit, target, isUpper = false) {
  const arr = [...arrInit].sort((x, y) => x - y);
  let low = 0;
  let high = arr.length - 1;
  let ans = arr.length;
  const label = isUpper ? '>' : '>=';
  const steps = [{
    arr,
    pointers: { [low]: ['lo'], [high]: ['hi'] },
    discarded: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { target, low, high, ans },
    message: `Find first index where arr[i] ${label} ${target}. Default ans = ${ans}.`,
  }];
  const discarded = new Set();

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const cond = isUpper ? arr[mid] > target : arr[mid] >= target;
    steps.push({
      arr,
      pointers: { [low]: ['lo'], [mid]: ['mid'], [high]: ['hi'] },
      active: [mid],
      found: ans < arr.length ? [ans] : [],
      discarded: Array.from(discarded),
      activeLine: { cpp: 4, java: 4, python: 4 },
      vars: { target, low, mid, high, 'a[mid]': arr[mid], ans },
      message: `Is a[${mid}] (${arr[mid]}) ${label} ${target}? ${cond ? 'YES!' : 'No.'}`,
    });
    if (cond) {
      ans = mid;
      for (let k = mid; k <= high; k++) discarded.add(k);
      high = mid - 1;
      steps.push({
        arr,
        pointers: low <= high ? { [low]: ['lo'], [high]: ['hi'] } : { [ans]: ['ans'] },
        found: [ans],
        discarded: Array.from(discarded),
        activeLine: { cpp: 6, java: 6, python: 6 },
        vars: { ans, nextHigh: high },
        message: `Save candidate ans = ${ans}, then keep searching LEFT for an earlier match!`,
      });
    } else {
      for (let k = low; k <= mid; k++) discarded.add(k);
      low = mid + 1;
      steps.push({
        arr,
        pointers: low <= high ? { [low]: ['lo'], [high]: ['hi'] } : {},
        found: ans < arr.length ? [ans] : [],
        discarded: Array.from(discarded),
        activeLine: { cpp: 7, java: 7, python: 8 },
        vars: { ans, nextLow: low },
        message: `Too small — eliminate left half and set low = ${low}.`,
      });
    }
  }
  steps.push({
    arr,
    pointers: ans < arr.length ? { [ans]: ['ANS'] } : {},
    found: ans < arr.length ? [ans] : [],
    discarded: Array.from(discarded),
    activeLine: { cpp: 9, java: 9, python: 9 },
    vars: { answerIndex: ans, value: ans < arr.length ? arr[ans] : 'end' },
    message: ans < arr.length
      ? `${isUpper ? 'Upper' : 'Lower'} Bound is index ${ans} (value ${arr[ans]})!`
      : `All values are smaller — return end index ${ans}.`,
    isDone: true,
  });
  return steps;
}

export function generateRotatedBSTrace(arr, target) {
  let lo = 0;
  let hi = arr.length - 1;
  const steps = [{
    arr: [...arr],
    pointers: { [lo]: ['lo'], [hi]: ['hi'] },
    discarded: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { target, lo, hi },
    message: `Rotated array: at every step, either [lo..mid] OR [mid..hi] is cleanly sorted!`,
  }];
  const discarded = new Set();

  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    steps.push({
      arr: [...arr],
      pointers: { [lo]: ['lo'], [mid]: ['mid'], [hi]: ['hi'] },
      active: [mid],
      discarded: Array.from(discarded),
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { target, lo, mid, hi, 'a[mid]': arr[mid] },
      message: `Inspect mid = ${mid} (${arr[mid]}).`,
    });
    if (arr[mid] === target) {
      steps.push({
        arr: [...arr],
        pointers: { [mid]: ['FOUND'] },
        found: [mid],
        discarded: Array.from(discarded),
        activeLine: { cpp: 4, java: 4, python: 5 },
        vars: { foundAt: mid, value: arr[mid] },
        message: `Target ${target} found at index ${mid}!`,
        isDone: true,
      });
      return steps;
    }
    if (arr[lo] <= arr[mid]) {
      if (arr[lo] <= target && target < arr[mid]) {
        for (let k = mid; k <= hi; k++) discarded.add(k);
        hi = mid - 1;
        steps.push({
          arr: [...arr],
          pointers: lo <= hi ? { [lo]: ['lo'], [hi]: ['hi'] } : {},
          discarded: Array.from(discarded),
          activeLine: { cpp: 6, java: 6, python: 7 },
          vars: { sortedHalf: 'LEFT', nextHi: hi },
          message: `Left half sorted & holds ${target} → drop right half! hi = ${hi}.`,
        });
      } else {
        for (let k = lo; k <= mid; k++) discarded.add(k);
        lo = mid + 1;
        steps.push({
          arr: [...arr],
          pointers: lo <= hi ? { [lo]: ['lo'], [hi]: ['hi'] } : {},
          discarded: Array.from(discarded),
          activeLine: { cpp: 7, java: 7, python: 8 },
          vars: { sortedHalf: 'LEFT', nextLo: lo },
          message: `Left half sorted, doesn't hold ${target} → drop left half! lo = ${lo}.`,
        });
      }
    } else {
      if (arr[mid] < target && target <= arr[hi]) {
        for (let k = lo; k <= mid; k++) discarded.add(k);
        lo = mid + 1;
        steps.push({
          arr: [...arr],
          pointers: lo <= hi ? { [lo]: ['lo'], [hi]: ['hi'] } : {},
          discarded: Array.from(discarded),
          activeLine: { cpp: 9, java: 9, python: 10 },
          vars: { sortedHalf: 'RIGHT', nextLo: lo },
          message: `Right half sorted & holds ${target} → drop left half! lo = ${lo}.`,
        });
      } else {
        for (let k = mid; k <= hi; k++) discarded.add(k);
        hi = mid - 1;
        steps.push({
          arr: [...arr],
          pointers: lo <= hi ? { [lo]: ['lo'], [hi]: ['hi'] } : {},
          discarded: Array.from(discarded),
          activeLine: { cpp: 10, java: 10, python: 11 },
          vars: { sortedHalf: 'RIGHT', nextHi: hi },
          message: `Right half sorted, doesn't hold ${target} → drop right half! hi = ${hi}.`,
        });
      }
    }
  }
  steps.push({
    arr: [...arr],
    pointers: {},
    discarded: Array.from(discarded),
    activeLine: { cpp: 13, java: 13, python: 12 },
    vars: { result: -1 },
    message: `Target ${target} is not present. Return -1.`,
    isDone: true,
  });
  return steps;
}

export function generateKokoTrace(piles, h) {
  const maxP = Math.max(...piles, 1);
  let lo = 1;
  let hi = maxP;
  const steps = [{
    piles: [...piles],
    h,
    lo,
    hi,
    mid: null,
    hrs: null,
    feasible: null,
    maxSpeed: maxP,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { h, lo, hi },
    message: `Binary search eating speed k in [1..${maxP}] so total hours ≤ ${h}.`,
  }];

  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const hrs = piles.reduce((acc, p) => acc + Math.ceil(p / mid), 0);
    const ok = hrs <= h;
    steps.push({
      piles: [...piles],
      h,
      lo,
      hi,
      mid,
      hrs,
      feasible: ok,
      maxSpeed: maxP,
      activeLine: { cpp: 5, java: 5, python: 4 },
      vars: { lo, mid, hi, hrsUsed: `${hrs}/${h}`, ok: ok ? 'YES ✓' : 'NO ✗' },
      message: ok
        ? `Speed ${mid}/hr takes ${hrs}h (≤ ${h}h) ✓ — try eating slower! (hi = ${mid - 1})`
        : `Speed ${mid}/hr takes ${hrs}h (> ${h}h) ✗ — too slow! Speed up! (lo = ${mid + 1})`,
    });
    if (ok) hi = mid - 1;
    else lo = mid + 1;
  }
  steps.push({
    piles: [...piles],
    h,
    lo,
    hi,
    mid: lo,
    hrs: piles.reduce((acc, p) => acc + Math.ceil(p / lo), 0),
    feasible: true,
    maxSpeed: maxP,
    activeLine: { cpp: 9, java: 9, python: 9 },
    vars: { minSpeed: lo, status: 'Optimal!' },
    message: `Minimum eating speed is ${lo} bananas/hour!`,
    isDone: true,
  });
  return steps;
}

// ── Stacks & Queues ──────────────────────────────────────────────────────────
export function generateValidParensTrace(str) {
  const s = (str || '').trim();
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const steps = [{
    str: s,
    cursor: -1,
    stack: [],
    status: 'scanning',
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { stackSize: 0 },
    message: 'Scan left-to-right: push openers, pop & match closers!',
  }];

  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ('([{'.includes(c)) {
      stack.push(c);
      steps.push({
        str: s,
        cursor: i,
        stack: [...stack],
        status: 'push',
        activeLine: { cpp: 3, java: 3, python: 4 },
        vars: { i, char: c, top: c, stackSize: stack.length },
        message: `Opening '${c}' → PUSH onto stack.`,
      });
    } else if (')]}'.includes(c)) {
      if (!stack.length) {
        steps.push({
          str: s,
          cursor: i,
          stack: [],
          status: 'fail',
          activeLine: { cpp: 5, java: 5, python: 6 },
          vars: { i, char: c, result: 'FALSE' },
          message: `Closer '${c}' arrived with an EMPTY stack! Invalid!`,
          isDone: true,
        });
        return steps;
      }
      const top = stack.pop();
      if (pairs[c] !== top) {
        steps.push({
          str: s,
          cursor: i,
          stack: [...stack],
          popped: top,
          status: 'fail',
          activeLine: { cpp: 7, java: 7, python: 8 },
          vars: { i, popped: top, char: c, result: 'FALSE' },
          message: `Mismatch! Popped '${top}' does not match '${c}'. Invalid!`,
          isDone: true,
        });
        return steps;
      }
      steps.push({
        str: s,
        cursor: i,
        stack: [...stack],
        popped: top,
        status: 'match',
        activeLine: { cpp: 6, java: 6, python: 7 },
        vars: { i, matched: `${top}${c}`, stackSize: stack.length },
        message: `POP '${top}' — pairs cleanly with '${c}' ✓`,
      });
    }
  }
  const ok = stack.length === 0;
  steps.push({
    str: s,
    cursor: s.length,
    stack: [...stack],
    status: ok ? 'valid' : 'fail',
    activeLine: { cpp: 10, java: 10, python: 9 },
    vars: { stackSize: stack.length, result: ok ? 'TRUE ✓' : 'FALSE ✗' },
    message: ok
      ? 'Stack is completely empty — every bracket matched perfectly! Valid!'
      : `Stack still has unclosed bracket(s): [${stack.join(', ')}]. Invalid!`,
    isDone: true,
  });
  return steps;
}

export function generateNGETrace(arr) {
  const n = arr.length;
  const ans = Array(n).fill(null);
  const stack = [];
  const steps = [{
    arr: [...arr],
    ans: [...ans],
    stack: [],
    cursor: n,
    activeLine: { cpp: 3, java: 3, python: 1 },
    vars: { direction: 'right → left', stackSize: 0 },
    message: 'Walk right-to-left keeping a strictly decreasing Monotonic Stack!',
  }];

  for (let i = n - 1; i >= 0; i--) {
    const popped = [];
    while (stack.length && stack[stack.length - 1] <= arr[i]) {
      popped.push(stack.pop());
    }
    if (popped.length) {
      steps.push({
        arr: [...arr],
        ans: [...ans],
        stack: [...stack],
        cursor: i,
        activeLine: { cpp: 6, java: 6, python: 6 },
        vars: { i, 'a[i]': arr[i], popped: popped.join(','), top: stack.at(-1) ?? 'empty' },
        message: `Pop [${popped.join(', ')}] — they are ≤ ${arr[i]} so ${arr[i]} shadows them forever!`,
      });
    }
    ans[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(arr[i]);
    steps.push({
      arr: [...arr],
      ans: [...ans],
      stack: [...stack],
      cursor: i,
      activeLine: { cpp: 8, java: 8, python: 8 },
      vars: { i, 'a[i]': arr[i], 'ans[i]': ans[i], stackTop: arr[i] },
      message: `ans[${i}] = ${ans[i]}. Push ${arr[i]} onto the monotonic stack.`,
    });
  }
  steps.push({
    arr: [...arr],
    ans: [...ans],
    stack: [...stack],
    cursor: -1,
    activeLine: { cpp: 10, java: 10, python: 9 },
    vars: { result: `[${ans.join(', ')}]` },
    message: `Done! Next Greater Elements computed in O(n) total time!`,
    isDone: true,
  });
  return steps;
}

export function generateLRUTrace(seq, capacity = 3) {
  let cache = []; // head = most recent, tail = least recent
  const steps = [{
    seq,
    cursor: -1,
    cache: [],
    capacity,
    event: 'start',
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { capacity, size: 0 },
    message: `LRU Cache capacity = ${capacity}. Left = Most Recent (MRU), Right = Evict Next (LRU).`,
  }];

  for (let i = 0; i < seq.length; i++) {
    const key = seq[i];
    const idx = cache.indexOf(key);
    if (idx !== -1) {
      cache.splice(idx, 1);
      cache.unshift(key);
      steps.push({
        seq,
        cursor: i,
        cache: [...cache],
        capacity,
        event: 'hit',
        activeKey: key,
        activeLine: { cpp: 1, java: 1, python: 1 },
        vars: { access: key, status: 'HIT', mru: cache[0], lru: cache.at(-1) },
        message: `Cache HIT on ${key}! Move ${key} to HEAD (most recently used).`,
      });
    } else {
      let evicted = null;
      if (cache.length >= capacity) {
        evicted = cache.pop();
      }
      cache.unshift(key);
      steps.push({
        seq,
        cursor: i,
        cache: [...cache],
        capacity,
        event: evicted !== null ? 'evict' : 'miss',
        activeKey: key,
        evicted,
        activeLine: { cpp: evicted !== null ? 3 : 2, java: evicted !== null ? 3 : 2, python: evicted !== null ? 3 : 2 },
        vars: { access: key, status: 'MISS', evicted: evicted ?? 'none', mru: cache[0] },
        message: evicted !== null
          ? `Cache FULL! Evict LRU (${evicted}) from tail, insert ${key} at head.`
          : `Cache MISS on ${key}. Insert ${key} at head.`,
      });
    }
  }
  steps.push({
    seq,
    cursor: seq.length,
    cache: [...cache],
    capacity,
    event: 'done',
    activeLine: { cpp: 4, java: 4, python: 4 },
    vars: { finalCache: `[${cache.join(', ')}]` },
    message: 'Done! Hash Map + Doubly Linked List made every operation O(1)!',
    isDone: true,
  });
  return steps;
}

// ── Linked Lists ─────────────────────────────────────────────────────────────
export function generateReverseLLTrace(arr) {
  const n = arr.length;
  const steps = [{
    arr: [...arr],
    prev: -1,
    curr: 0,
    next: 1 < n ? 1 : -1,
    flipped: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { prev: 'null', curr: arr[0], next: '—' },
    message: 'Start with prev = null, curr = head. We will flip arrows one node at a time!',
  }];
  const flipped = [];
  for (let i = 0; i < n; i++) {
    const nextIdx = i + 1 < n ? i + 1 : -1;
    flipped.push(i);
    steps.push({
      arr: [...arr],
      prev: i,
      curr: nextIdx,
      next: nextIdx + 1 < n ? nextIdx + 1 : -1,
      flipped: [...flipped],
      activeLine: { cpp: 4, java: 4, python: 4 },
      vars: {
        prev: arr[i],
        curr: nextIdx >= 0 ? arr[nextIdx] : 'null',
        flippedEdges: flipped.length,
      },
      message: `Flip node ${arr[i]}'s arrow backward to ${i === 0 ? 'null' : arr[i - 1]}! Slide prev & curr forward.`,
    });
  }
  steps.push({
    arr: [...arr],
    prev: n - 1,
    curr: -1,
    next: -1,
    flipped: [...flipped],
    activeLine: { cpp: 8, java: 8, python: 7 },
    vars: { newHead: arr[n - 1], status: 'Reversed!' },
    message: `curr reached null! Return prev (${arr[n - 1]}) as the new head!`,
    isDone: true,
  });
  return steps;
}

export function generateCycleLLTrace(arr) {
  const n = arr.length;
  const cycleEntry = Math.min(1, n - 1);
  const nextOf = (i) => (i + 1 < n ? i + 1 : cycleEntry);
  let slow = 0;
  let fast = 0;
  const steps = [{
    arr: [...arr],
    slow,
    fast,
    cycleEntry,
    met: false,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { slow: `${arr[slow]} (idx 0)`, fast: `${arr[fast]} (idx 0)` },
    message: `Tail wraps back to index ${cycleEntry} (${arr[cycleEntry]}). Slow moves +1, Fast moves +2!`,
  }];
  for (let tick = 1; tick <= n * 2; tick++) {
    slow = nextOf(slow);
    fast = nextOf(nextOf(fast));
    const met = slow === fast;
    steps.push({
      arr: [...arr],
      slow,
      fast,
      cycleEntry,
      met,
      activeLine: { cpp: met ? 5 : 4, java: met ? 5 : 4, python: met ? 5 : 4 },
      vars: { tick, slow: `${arr[slow]} (idx ${slow})`, fast: `${arr[fast]} (idx ${fast})` },
      message: met
        ? `COLLISION at node ${arr[slow]} (idx ${slow})! Fast lapped Slow → Cycle detected!`
        : `Tick ${tick}: slow → ${arr[slow]}, fast → ${arr[fast]}.`,
      isDone: met,
    });
    if (met) break;
  }
  return steps;
}

// ── Trees BFS / DFS ──────────────────────────────────────────────────────────
export function generateTreeTrace(mode = 'bfs') {
  const nodes = [1, 2, 3, 4, 5, 6, 7];
  const order = mode === 'bfs' ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 3, 4, 2, 5, 6];
  const visited = [];
  const steps = [{
    nodes,
    active: -1,
    visited: [],
    frontier: [0],
    mode,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { mode: mode.toUpperCase(), visited: '[]' },
    message: mode === 'bfs'
      ? 'BFS expands level by level using a Queue!'
      : 'DFS dives deep down the left branch first using Recursion!',
  }];
  for (const idx of order) {
    visited.push(idx);
    steps.push({
      nodes,
      active: idx,
      visited: [...visited],
      frontier: [],
      mode,
      activeLine: { cpp: mode === 'bfs' ? 5 : 2, java: mode === 'bfs' ? 5 : 2, python: mode === 'bfs' ? 4 : 3 },
      vars: { current: nodes[idx], visited: visited.map((i) => nodes[i]).join(' → ') },
      message: `Visit node ${nodes[idx]} (${mode.toUpperCase()} order: ${visited.map((i) => nodes[i]).join(' → ')}).`,
    });
  }
  steps.push({
    nodes,
    active: -1,
    visited: [...visited],
    frontier: [],
    mode,
    activeLine: { cpp: mode === 'bfs' ? 6 : 5, java: mode === 'bfs' ? 6 : 5, python: mode === 'bfs' ? 5 : 5 },
    vars: { totalVisited: nodes.length, order: visited.map((i) => nodes[i]).join(' → ') },
    message: `${mode.toUpperCase()} traversal complete! Every node visited once in O(n).`,
    isDone: true,
  });
  return steps;
}

// ── Dynamic Programming ──────────────────────────────────────────────────────
export function generateDPStairsTrace(nInput = 7) {
  const n = Math.max(2, Math.min(10, Math.floor(Number(nInput) || 7)));
  const dp = Array(n + 1).fill(null);
  dp[0] = 1;
  dp[1] = 1;
  const steps = [{
    n,
    dp: [...dp],
    active: 1,
    deps: [0],
    activeLine: { cpp: 2, java: 2, python: 2 },
    vars: { 'dp[0]': 1, 'dp[1]': 1 },
    message: 'Base cases filled! There is 1 way to stand at step 0 or step 1.',
  }];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push({
      n,
      dp: [...dp],
      active: i,
      deps: [i - 1, i - 2],
      activeLine: { cpp: 4, java: 4, python: 4 },
      vars: { i, 'dp[i-1]': dp[i - 1], 'dp[i-2]': dp[i - 2], 'dp[i]': dp[i] },
      message: `dp[${i}] = dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]} ways!`,
    });
  }
  steps.push({
    n,
    dp: [...dp],
    active: n,
    deps: [],
    activeLine: { cpp: 6, java: 6, python: 5 },
    vars: { answer: dp[n], complexity: 'O(n)' },
    message: `Done! ${dp[n]} distinct ways to climb ${n} stairs!`,
    isDone: true,
  });
  return steps;
}

export function generateKnapsackTrace() {
  const wt = [1, 3, 4];
  const val = [15, 20, 30];
  const W = 6;
  const n = wt.length;
  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
  const steps = [{
    wt, val, W,
    dp: dp.map((r) => [...r]),
    activeCell: null,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { items: 3, capacity: W },
    message: 'Each cell dp[i][w] = max value using first i items with bag capacity w.',
  }];
  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      const skip = dp[i - 1][w];
      const pick = wt[i - 1] <= w ? val[i - 1] + dp[i - 1][w - wt[i - 1]] : 0;
      dp[i][w] = Math.max(skip, pick);
      steps.push({
        wt, val, W,
        dp: dp.map((r) => [...r]),
        activeCell: [i, w],
        activeLine: { cpp: 5, java: 5, python: 4 },
        vars: { item: `#${i} (wt=${wt[i - 1]}, val=${val[i - 1]})`, w, skip, pick, best: dp[i][w] },
        message: pick > skip
          ? `PICK item #${i}! ${val[i - 1]} + dp[${i - 1}][${w - wt[i - 1]}] = ${pick} beats skip (${skip}).`
          : `SKIP item #${i}. Keeping ${skip} is at least as good as pick (${pick}).`,
      });
    }
  }
  steps.push({
    wt, val, W,
    dp: dp.map((r) => [...r]),
    activeCell: [n, W],
    activeLine: { cpp: 6, java: 6, python: 4 },
    vars: { maxValue: dp[n][W] },
    message: `Done! Maximum knapsack value for capacity ${W} is ${dp[n][W]}!`,
    isDone: true,
  });
  return steps;
}

export function generateSlidingWindowUniqueTrace(raw = 'abcabcbb') {
  const s = (raw || 'abcabcbb').trim().slice(0, 14);
  const seen = {};
  let l = 0;
  let best = 0;
  let bestRange = [0, -1];
  const steps = [{
    str: s,
    left: 0,
    right: -1,
    bestRange: [...bestRange],
    seen: {},
    activeLine: { cpp: 2, java: 2, python: 1 },
    vars: { l: 0, best: 0 },
    message: 'Expand R across the string. Jump L past duplicates instantly using last-seen map!',
  }];

  for (let r = 0; r < s.length; r++) {
    const ch = s[r];
    if (Object.prototype.hasOwnProperty.call(seen, ch) && seen[ch] >= l) {
      const oldL = l;
      l = seen[ch] + 1;
      steps.push({
        str: s,
        left: l,
        right: r,
        bestRange: [...bestRange],
        seen: { ...seen },
        activeLine: { cpp: 5, java: 6, python: 4 },
        vars: { ch, duplicateAt: seen[ch], jumpedL: `${oldL} → ${l}`, best },
        message: `Duplicate '${ch}' inside window! Jump left pointer L directly to ${l}.`,
      });
    }
    seen[ch] = r;
    const len = r - l + 1;
    if (len > best) {
      best = len;
      bestRange = [l, r];
    }
    steps.push({
      str: s,
      left: l,
      right: r,
      bestRange: [...bestRange],
      seen: { ...seen },
      activeLine: { cpp: 8, java: 9, python: 6 },
      vars: { l, r, window: `"${s.slice(l, r + 1)}"`, len, best },
      message: `Window [${l}..${r}] = "${s.slice(l, r + 1)}" (len ${len}). Best so far: ${best}.`,
    });
  }
  steps.push({
    str: s,
    left: bestRange[0],
    right: bestRange[1],
    bestRange: [...bestRange],
    seen: { ...seen },
    activeLine: { cpp: 10, java: 11, python: 7 },
    vars: { maxLength: best, substring: s.slice(bestRange[0], bestRange[1] + 1) },
    message: `Done! Longest unique substring is "${s.slice(bestRange[0], bestRange[1] + 1)}" (length ${best}) in O(n)!`,
    isDone: true,
  });
  return steps;
}

export function generateRainwaterTrace(rawHeights) {
  const heights = (Array.isArray(rawHeights) && rawHeights.length >= 3
    ? rawHeights.map((x) => Math.max(0, Math.min(12, Math.floor(Number(x) || 0))))
    : [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]);
  const n = heights.length;
  const water = Array(n).fill(0);
  let l = 0, r = n - 1, leftMax = 0, rightMax = 0, total = 0;
  const steps = [{
    heights, water: [...water], left: l, right: r, total: 0, active: -1,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { l, r, leftMax, rightMax, water: 0 },
    message: 'Two pointers L & R squeeze inward: always process the shorter side first!',
  }];

  while (l < r) {
    if (heights[l] <= heights[r]) {
      if (heights[l] >= leftMax) {
        leftMax = heights[l];
        steps.push({
          heights, water: [...water], left: l, right: r, total, active: l,
          activeLine: { cpp: 4, java: 4, python: 4 },
          vars: { l, r, leftMax, rightMax, total },
          message: `Left wall rises! New leftMax = ${leftMax} at index ${l}.`,
        });
      } else {
        const add = leftMax - heights[l];
        water[l] = add;
        total += add;
        steps.push({
          heights, water: [...water], left: l, right: r, total, active: l,
          activeLine: { cpp: 5, java: 5, python: 6 },
          vars: { idx: l, trappedHere: `+${add}`, leftMax, total },
          message: `Water trapped at [${l}]! leftMax(${leftMax}) − height(${heights[l]}) = +${add} units!`,
        });
      }
      l++;
    } else {
      if (heights[r] >= rightMax) {
        rightMax = heights[r];
        steps.push({
          heights, water: [...water], left: l, right: r, total, active: r,
          activeLine: { cpp: 8, java: 8, python: 9 },
          vars: { l, r, leftMax, rightMax, total },
          message: `Right wall rises! New rightMax = ${rightMax} at index ${r}.`,
        });
      } else {
        const add = rightMax - heights[r];
        water[r] = add;
        total += add;
        steps.push({
          heights, water: [...water], left: l, right: r, total, active: r,
          activeLine: { cpp: 9, java: 9, python: 11 },
          vars: { idx: r, trappedHere: `+${add}`, rightMax, total },
          message: `Water trapped at [${r}]! rightMax(${rightMax}) − height(${heights[r]}) = +${add} units!`,
        });
      }
      r--;
    }
  }
  steps.push({
    heights, water: [...water], left: l, right: r, total, active: -1,
    activeLine: { cpp: 12, java: 12, python: 11 },
    vars: { totalWater: total, space: 'O(1)' },
    message: `Done! Total trapped rainwater = ${total} units in O(n) time & O(1) space!`,
    isDone: true,
  });
  return steps;
}

export function generateLCSTrace(s1 = 'abcde', s2 = 'ace') {
  const a = (s1 || 'abcde').slice(0, 7);
  const b = (s2 || 'ace').slice(0, 7);
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const steps = [{
    s1: a, s2: b, dp: dp.map((r) => [...r]), active: null, match: false,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { s1: a, s2: b, lcs: 0 },
    message: `Fill the DP table comparing "${a}" vs "${b}". Row 0 and Col 0 stay 0 (empty prefix).`,
  }];

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const match = a[i - 1] === b[j - 1];
      dp[i][j] = match ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
      steps.push({
        s1: a, s2: b, dp: dp.map((r) => [...r]), active: [i, j], match,
        activeLine: { cpp: match ? 4 : 5, java: match ? 4 : 5, python: match ? 4 : 5 },
        vars: { pair: `'${a[i - 1]}' vs '${b[j - 1]}'`, match: match ? 'YES (+1 diag)' : 'NO (max up/left)', val: dp[i][j] },
        message: match
          ? `MATCH '${a[i - 1]}' == '${b[j - 1]}'! Take 1 + diag (${dp[i - 1][j - 1]}) = ${dp[i][j]}!`
          : `'${a[i - 1]}' != '${b[j - 1]}'. Take max(up ${dp[i - 1][j]}, left ${dp[i][j - 1]}) = ${dp[i][j]}.`,
      });
    }
  }
  steps.push({
    s1: a, s2: b, dp: dp.map((r) => [...r]), active: [m, n], match: true,
    activeLine: { cpp: 8, java: 8, python: 6 },
    vars: { LCS_Length: dp[m][n], time: 'O(m·n)' },
    message: `Done! Longest Common Subsequence length = ${dp[m][n]}!`,
    isDone: true,
  });
  return steps;
}

export function generateContainerWaterTrace(rawHeights) {
  const heights = Array.isArray(rawHeights) && rawHeights.length >= 2
    ? rawHeights.map((x) => Math.max(1, Math.min(12, Math.floor(Number(x) || 1))))
    : [1, 8, 6, 2, 5, 4, 8, 3, 7];
  let l = 0, r = heights.length - 1, best = 0, bestPair = [0, 0];
  const steps = [{
    heights, left: l, right: r, currArea: 0, bestArea: 0, bestPair: [0, 0],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { l, r, best: 0 },
    message: 'Start widest! Always move the SHORTER wall inward hoping to find a taller boundary.',
  }];

  while (l < r) {
    const h = Math.min(heights[l], heights[r]);
    const w = r - l;
    const area = h * w;
    if (area > best) {
      best = area;
      bestPair = [l, r];
    }
    steps.push({
      heights, left: l, right: r, currArea: area, bestArea: best, bestPair: [...bestPair],
      activeLine: { cpp: 4, java: 4, python: 4 },
      vars: { l, r, width: w, minH: h, area, best },
      message: `Area(${l}, ${r}) = ${w} × min(${heights[l]}, ${heights[r]}) = ${area}. ${area === best ? 'NEW BEST!' : ''}`,
    });
    if (heights[l] < heights[r]) l++;
    else r--;
  }
  steps.push({
    heights, left: bestPair[0], right: bestPair[1], currArea: best, bestArea: best, bestPair: [...bestPair],
    activeLine: { cpp: 8, java: 8, python: 7 },
    vars: { maxArea: best, walls: `[${bestPair[0]}, ${bestPair[1]}]` },
    message: `Done! Maximum water container holds ${best} units between indices ${bestPair[0]} and ${bestPair[1]}!`,
    isDone: true,
  });
  return steps;
}

export function generateThreeSumTrace(rawArr) {
  const arr = (Array.isArray(rawArr) && rawArr.length >= 3 ? [...rawArr] : [-1, 0, 1, 2, -1, -4]).sort((a, b) => a - b);
  const n = arr.length;
  const triplets = [];
  const steps = [{
    arr, pointers: {}, active: [], found: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { sorted: `[${arr.join(',')}]`, triplets: 0 },
    message: 'Step 1: SORT the array so Two Pointers (L, R) can squeeze cleanly for every fixed i!',
  }];

  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;
    let l = i + 1, r = n - 1;
    while (l < r) {
      const sum = arr[i] + arr[l] + arr[r];
      if (sum === 0) {
        const trip = `[${arr[i]},${arr[l]},${arr[r]}]`;
        triplets.push(trip);
        steps.push({
          arr, pointers: { [i]: ['i'], [l]: ['L'], [r]: ['R'] }, found: [i, l, r],
          activeLine: { cpp: 8, java: 8, python: 8 },
          vars: { i, l, r, sum: 0, found: triplets.join(' ') },
          message: `TRIPLET FOUND! ${arr[i]} + ${arr[l]} + ${arr[r]} = 0! Skip duplicates & squeeze inward.`,
        });
        while (l < r && arr[l] === arr[l + 1]) l++;
        while (l < r && arr[r] === arr[r - 1]) r--;
        l++;
        r--;
      } else if (sum < 0) {
        steps.push({
          arr, pointers: { [i]: ['i'], [l]: ['L'], [r]: ['R'] }, active: [i, l, r],
          activeLine: { cpp: 12, java: 12, python: 12 },
          vars: { i, l, r, sum, found: triplets.length },
          message: `${arr[i]} + ${arr[l]} + ${arr[r]} = ${sum} < 0 → too small, move L right!`,
        });
        l++;
      } else {
        steps.push({
          arr, pointers: { [i]: ['i'], [l]: ['L'], [r]: ['R'] }, active: [i, l, r],
          activeLine: { cpp: 13, java: 13, python: 13 },
          vars: { i, l, r, sum, found: triplets.length },
          message: `${arr[i]} + ${arr[l]} + ${arr[r]} = ${sum} > 0 → too big, move R left!`,
        });
        r--;
      }
    }
  }
  steps.push({
    arr, pointers: {}, found: [],
    activeLine: { cpp: 16, java: 16, python: 14 },
    vars: { uniqueTriplets: triplets.join(' ') || 'none' },
    message: `Done! Found ${triplets.length} unique zero-sum triplet(s): ${triplets.join(', ') || 'none'}.`,
    isDone: true,
  });
  return steps;
}

export function generateRottenOrangesTrace(preset = 'classic') {
  const presets = {
    classic: [
      [2, 1, 1, 0],
      [1, 1, 0, 1],
      [0, 1, 1, 1],
    ],
    dual: [
      [2, 1, 1, 1, 2],
      [1, 0, 1, 0, 1],
      [1, 1, 1, 1, 1],
    ],
    blocked: [
      [2, 1, 1],
      [0, 1, 1],
      [1, 0, 1],
    ],
  };
  const grid = (presets[preset] || presets.classic).map((r) => [...r]);
  const R = grid.length, C = grid[0].length;
  const q = [];
  let fresh = 0;
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === 2) q.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  }

  const steps = [{
    grid: grid.map((r) => [...r]),
    minute: 0,
    newlyRotted: [],
    freshLeft: fresh,
    queueLen: q.length,
    activeLine: { cpp: 2, java: 2, python: 2 },
    vars: { minute: 0, fresh, queueSize: q.length },
    message: `Seed ALL ${q.length} initially rotten orange(s) into the BFS queue at minute 0! Fresh = ${fresh}.`,
  }];

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let minute = 0;
  while (q.length > 0 && fresh > 0) {
    const size = q.length;
    const newlyRotted = [];
    for (let k = 0; k < size; k++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          q.push([nr, nc]);
          newlyRotted.push([nr, nc]);
        }
      }
    }
    if (newlyRotted.length > 0) {
      minute++;
      steps.push({
        grid: grid.map((r) => [...r]),
        minute,
        newlyRotted,
        freshLeft: fresh,
        queueLen: q.length,
        activeLine: { cpp: 8, java: 8, python: 7 },
        vars: { minute, infected: newlyRotted.length, freshLeft: fresh, queueSize: q.length },
        message: `Minute ${minute}: wave infected ${newlyRotted.length} neighbor orange(s)! ${fresh} fresh left.`,
      });
    }
  }

  const ok = fresh === 0;
  steps.push({
    grid: grid.map((r) => [...r]),
    minute: ok ? minute : -1,
    newlyRotted: [],
    freshLeft: fresh,
    queueLen: 0,
    activeLine: { cpp: 11, java: 11, python: 9 },
    vars: { answer: ok ? minute : -1, freshRemaining: fresh },
    message: ok
      ? `All oranges rotted in ${minute} minute(s) via simultaneous Multi-Source BFS!`
      : `Impossible! ${fresh} fresh orange(s) are completely walled off → return -1.`,
    isDone: true,
  });
  return steps;
}

export function generateMergeIntervalsTrace(preset = 'classic') {
  const presets = {
    classic: [[1, 3], [2, 6], [8, 10], [9, 12], [15, 18]],
    nested: [[1, 10], [2, 4], [5, 7], [12, 14], [13, 16]],
    chain: [[1, 4], [3, 7], [6, 9], [8, 12]],
  };
  const input = (presets[preset] || presets.classic).map((x) => [...x]).sort((a, b) => a[0] - b[0]);
  const maxEnd = Math.max(...input.map((x) => x[1]), 10);
  const merged = [];

  const steps = [{
    input, merged: [], cursor: -1, action: 'start', maxEnd,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { count: input.length, mergedCount: 0 },
    message: 'Step 1: Sort intervals by start time so overlaps always appear side by side!',
  }];

  for (let i = 0; i < input.length; i++) {
    const [s, e] = input[i];
    if (!merged.length || s > merged[merged.length - 1][1]) {
      merged.push([s, e]);
      steps.push({
        input, merged: merged.map((x) => [...x]), cursor: i, action: 'push', maxEnd,
        activeLine: { cpp: 4, java: 4, python: 4 },
        vars: { curr: `[${s},${e}]`, action: 'PUSH NEW', mergedCount: merged.length },
        message: `[${s},${e}] does not overlap the last interval → push it as a new range!`,
      });
    } else {
      const prevEnd = merged[merged.length - 1][1];
      merged[merged.length - 1][1] = Math.max(prevEnd, e);
      steps.push({
        input, merged: merged.map((x) => [...x]), cursor: i, action: 'merge', maxEnd,
        activeLine: { cpp: 6, java: 6, python: 6 },
        vars: { curr: `[${s},${e}]`, action: 'MERGE', newEnd: merged[merged.length - 1][1] },
        message: `Overlap (${s} ≤ ${prevEnd})! Stretch last interval end → [${merged[merged.length - 1][0]},${merged[merged.length - 1][1]}]!`,
      });
    }
  }
  steps.push({
    input, merged: merged.map((x) => [...x]), cursor: input.length, action: 'done', maxEnd,
    activeLine: { cpp: 8, java: 8, python: 7 },
    vars: { finalRanges: merged.map(([a, b]) => `[${a},${b}]`).join(' ') },
    message: `Done! Compressed ${input.length} intervals into ${merged.length} clean disjoint span(s)!`,
    isDone: true,
  });
  return steps;
}
