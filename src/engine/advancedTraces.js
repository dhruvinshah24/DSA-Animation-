// Advanced trace generators covering Steps 6, 8, 12, 13, 14, 15, 16, 17, 18.
// Every activeLine index is strictly bounded to the matching C++ / Java / Python snippets.

const toBin = (n, bits = 6) => ((n >>> 0).toString(2)).padStart(bits, '0').slice(-bits);

// ── 1. Bit Manipulation: Single Number (XOR Cancellation) ────────────────────
export function generateSingleXorTrace(rawArr) {
  const arr = (Array.isArray(rawArr) && rawArr.length > 0 ? rawArr : [4, 1, 2, 1, 2])
    .map((x) => Math.max(0, Math.min(63, Math.floor(Math.abs(Number(x) || 0)))));
  let acc = 0;
  const steps = [{
    arr, cursor: -1, prevAcc: 0, acc: 0, currVal: null,
    bitsPrev: toBin(0), bitsCurr: toBin(0), bitsAcc: toBin(0),
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { ans: 0, binary: toBin(0) },
    message: 'XOR rule: a ^ a = 0 and a ^ 0 = a. Start ans = 0 and XOR every number!',
  }];

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    const prevAcc = acc;
    acc = prevAcc ^ val;
    const cancelled = arr.slice(0, i).includes(val);
    steps.push({
      arr, cursor: i, prevAcc, acc, currVal: val,
      bitsPrev: toBin(prevAcc), bitsCurr: toBin(val), bitsAcc: toBin(acc),
      cancelled,
      activeLine: { cpp: 3, java: 3, python: 3 },
      vars: { i, 'a[i]': val, prev: prevAcc, ans: acc, bin: toBin(acc) },
      message: cancelled
        ? `XOR ${val} (${toBin(val)}) again → its matching bits CANCEL to 0! ans = ${acc} (${toBin(acc)}).`
        : `XOR ans(${prevAcc}) ^ ${val} = ${acc} (${toBin(acc)}).`,
      decision: {
        question: `What is ${prevAcc} ^ ${val}?`,
        options: [String(acc), String(prevAcc + val), String(prevAcc & val)],
        answer: String(acc),
        reason: `Bitwise XOR sets a bit to 1 ONLY where the two numbers differ (${toBin(prevAcc)} ^ ${toBin(val)} = ${toBin(acc)}).`,
      },
    });
  }

  steps.push({
    arr, cursor: arr.length, prevAcc: acc, acc, currVal: null,
    bitsPrev: toBin(acc), bitsCurr: toBin(0), bitsAcc: toBin(acc),
    activeLine: { cpp: 5, java: 5, python: 4 },
    vars: { singleNumber: acc, binary: toBin(acc), space: 'O(1)' },
    message: `Done! All duplicate pairs vanished — lone survivor is ${acc} (${toBin(acc)})!`,
    isDone: true,
  });
  return steps;
}

// ── 2. Bit Manipulation: Power Set via Bitmask ───────────────────────────────
export function generateBitmaskSubsetsTrace(rawArr) {
  const arr = (Array.isArray(rawArr) && rawArr.length > 0 ? rawArr : [1, 2, 3]).slice(0, 4);
  const n = arr.length;
  const total = 1 << n;
  const subsets = [];
  const steps = [{
    arr, n, mask: -1, maskBits: '0'.repeat(n), pickedIdx: [], current: [], subsets: [],
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { n, totalMasks: total },
    message: `Each integer mask from 0 to ${total - 1} encodes a unique subset via its ${n} bits!`,
  }];

  for (let mask = 0; mask < total; mask++) {
    const pickedIdx = [];
    const current = [];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) {
        pickedIdx.push(i);
        current.push(arr[i]);
      }
    }
    subsets.push([...current]);
    const maskBits = mask.toString(2).padStart(n, '0');
    steps.push({
      arr, n, mask, maskBits, pickedIdx, current, subsets: [...subsets],
      activeLine: { cpp: 4, java: 4, python: 5 },
      vars: { mask, bits: maskBits, subset: `[${current.join(',')}]`, count: subsets.length },
      message: `mask = ${mask} (${maskBits}) → include indices where bit is 1 → [${current.join(', ')}].`,
    });
  }

  steps.push({
    arr, n, mask: total - 1, maskBits: '1'.repeat(n), pickedIdx: Array.from({ length: n }, (_, k) => k),
    current: [...arr], subsets: [...subsets],
    activeLine: { cpp: 7, java: 7, python: 6 },
    vars: { totalSubsets: subsets.length, complexity: 'O(n·2ⁿ)' },
    message: `Generated all ${subsets.length} subsets using pure bitmasks — zero recursion stack!`,
    isDone: true,
  });
  return steps;
}

// ── 3. Greedy: N Meetings in One Room ────────────────────────────────────────
export function generateNMeetingsTrace(preset = 'classic') {
  const presets = {
    classic: [[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]],
    tight: [[1, 3], [2, 5], [4, 6], [5, 8], [7, 9], [8, 10]],
    allOverlap: [[1, 10], [2, 6], [3, 5], [4, 9]],
  };
  const raw = presets[preset] || presets.classic;
  const meetings = raw
    .map(([start, end], i) => ({ id: `M${i + 1}`, start, end }))
    .sort((a, b) => a.end - b.end || a.start - b.start);
  const maxEnd = Math.max(...meetings.map((m) => m.end), 10);

  const decisions = meetings.map(() => 'pending');
  const booked = [];
  let lastEnd = -1;

  const steps = [{
    meetings, decisions: [...decisions], booked: [], cursor: -1, lastEnd: -1, maxEnd,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { total: meetings.length, booked: 0, lastEnd: '—' },
    message: 'Greedy key: SORT by END time ascending — earliest finish frees the room fastest!',
  }];

  for (let i = 0; i < meetings.length; i++) {
    const m = meetings[i];
    const canBook = m.start > lastEnd;
    if (canBook) {
      decisions[i] = 'pick';
      booked.push(m);
      lastEnd = m.end;
    } else {
      decisions[i] = 'skip';
    }
    steps.push({
      meetings, decisions: [...decisions], booked: [...booked], cursor: i, lastEnd, maxEnd,
      activeLine: { cpp: canBook ? 5 : 4, java: canBook ? 5 : 4, python: canBook ? 5 : 4 },
      vars: { meeting: `${m.id} (${m.start}-${m.end})`, action: canBook ? 'BOOK ✓' : 'SKIP ✕', lastEnd, booked: booked.length },
      message: canBook
        ? `${m.id} (${m.start}→${m.end}) starts after lastEnd → BOOK onto Room 1!`
        : `${m.id} (${m.start}→${m.end}) overlaps room busy until ${lastEnd} → SKIP!`,
      decision: {
        question: `Room free after t=${lastEnd}. Book ${m.id} (${m.start}→${m.end})?`,
        options: ['BOOK ✓', 'SKIP ✕'],
        answer: canBook ? 'BOOK ✓' : 'SKIP ✕',
        reason: canBook
          ? `${m.start} > ${lastEnd}, so it fits cleanly with zero overlap!`
          : `${m.start} ≤ ${lastEnd}, so it clashes with the currently booked meeting.`,
      },
    });
  }

  steps.push({
    meetings, decisions: [...decisions], booked: [...booked], cursor: meetings.length, lastEnd, maxEnd,
    activeLine: { cpp: 8, java: 8, python: 6 },
    vars: { maxMeetings: booked.length, schedule: booked.map((m) => m.id).join(' → ') },
    message: `Optimal! Fit ${booked.length} meetings in one room: ${booked.map((m) => m.id).join(' → ')}.`,
    isDone: true,
  });
  return steps;
}

// ── 4. Linked List / Design: Upgraded LRU Cache (GET & PUT + HashMap + DLL) ──
export function generateLRUOpsTrace(preset = 'classic') {
  const presets = {
    classic: [
      { op: 'PUT', k: 1, v: 'A' },
      { op: 'PUT', k: 2, v: 'B' },
      { op: 'PUT', k: 3, v: 'C' },
      { op: 'GET', k: 1 },
      { op: 'PUT', k: 4, v: 'D' },
      { op: 'GET', k: 2 },
      { op: 'PUT', k: 5, v: 'E' },
    ],
    hits: [
      { op: 'PUT', k: 10, v: 'X' },
      { op: 'PUT', k: 20, v: 'Y' },
      { op: 'GET', k: 10 },
      { op: 'PUT', k: 30, v: 'Z' },
      { op: 'GET', k: 20 },
      { op: 'PUT', k: 40, v: 'W' },
    ],
  };
  const ops = presets[preset] || presets.classic;
  const capacity = 3;
  const dll = []; // [{k, v}] head = index 0 (MRU), tail = end (LRU)

  const snap = (extra) => ({
    ops, capacity,
    dll: dll.map((n) => ({ ...n })),
    mapKeys: Object.fromEntries(dll.map((n, i) => [n.k, `node@${i}`])),
    evicted: null,
    activeKey: null,
    ...extra,
  });

  const steps = [snap({
    cursor: -1, event: 'start',
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { capacity, size: 0, hits: 0, misses: 0 },
    message: `LRU Cache capacity = ${capacity}. HashMap gives O(1) lookup; Doubly LL promotes MRU to HEAD & evicts LRU from TAIL!`,
  })];

  let hits = 0, misses = 0;
  for (let i = 0; i < ops.length; i++) {
    const act = ops[i];
    const foundIdx = dll.findIndex((n) => n.k === act.k);
    if (act.op === 'GET') {
      if (foundIdx !== -1) {
        hits++;
        const [node] = dll.splice(foundIdx, 1);
        dll.unshift(node);
        steps.push(snap({
          cursor: i, event: 'hit', activeKey: act.k,
          activeLine: { cpp: 2, java: 2, python: 2 },
          vars: { op: `GET(${act.k})`, result: node.v, status: 'HIT ✓', hits, misses },
          message: `Cache HIT on key ${act.k} ("${node.v}")! Promote to HEAD (most recently used).`,
        }));
      } else {
        misses++;
        steps.push(snap({
          cursor: i, event: 'miss', activeKey: act.k,
          activeLine: { cpp: 1, java: 1, python: 1 },
          vars: { op: `GET(${act.k})`, result: -1, status: 'MISS ✕', hits, misses },
          message: `Cache MISS on key ${act.k} (was evicted or absent) → return -1.`,
        }));
      }
    } else {
      let evicted = null;
      if (foundIdx !== -1) {
        hits++;
        const [node] = dll.splice(foundIdx, 1);
        node.v = act.v;
        dll.unshift(node);
      } else {
        misses++;
        if (dll.length >= capacity) evicted = dll.pop();
        dll.unshift({ k: act.k, v: act.v });
      }
      steps.push(snap({
        cursor: i, event: evicted ? 'evict' : 'put', activeKey: act.k, evicted,
        activeLine: { cpp: evicted ? 5 : 4, java: evicted ? 5 : 4, python: evicted ? 5 : 4 },
        vars: { op: `PUT(${act.k},${act.v})`, evicted: evicted ? evicted.k : 'none', size: dll.length, hits, misses },
        message: evicted
          ? `Cache FULL! Evict LRU tail key ${evicted.k} ("${evicted.v}"), insert ${act.k} ("${act.v}") at HEAD!`
          : `Insert (${act.k}: "${act.v}") at HEAD in O(1)!`,
      }));
    }
  }

  steps.push(snap({
    cursor: ops.length, event: 'done',
    activeLine: { cpp: 6, java: 6, python: 6 },
    vars: { hits, misses, mru: dll[0]?.k ?? '—', lru: dll.at(-1)?.k ?? '—' },
    message: `Done! Every GET & PUT ran in O(1) (${hits} hit(s), ${misses} miss(es)).`,
    isDone: true,
  }));
  return steps;
}

// ── 5. Binary Trees: Lowest Common Ancestor (LCA) ────────────────────────────
// Tree: [3, 5, 1, 6, 2, 0, 8]
export function generateLCATrace(preset = 'split') {
  const nodes = [3, 5, 1, 6, 2, 0, 8];
  const targetsMap = {
    split: [5, 1],
    deep: [6, 2],
    ancestor: [5, 2],
  };
  const [p, q] = targetsMap[preset] || targetsMap.split;
  const returns = {};
  const steps = [{
    nodes, p, q, active: -1, visited: [], returns: {}, lcaIdx: -1,
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { p, q, status: 'Searching' },
    message: `Find LCA of p = ${p} and q = ${q}. A node is LCA when BOTH subtrees return non-null (or itself matches)!`,
  }];

  const visited = [];
  function dfs(idx) {
    if (idx >= nodes.length) return null;
    const val = nodes[idx];
    visited.push(idx);
    steps.push({
      nodes, p, q, active: idx, visited: [...visited], returns: { ...returns }, lcaIdx: -1,
      activeLine: { cpp: 1, java: 1, python: 1 },
      vars: { node: val, p, q },
      message: `Visit node ${val}. Is it null, ${p}, or ${q}?`,
    });

    if (val === p || val === q) {
      returns[idx] = val;
      steps.push({
        nodes, p, q, active: idx, visited: [...visited], returns: { ...returns }, lcaIdx: -1,
        activeLine: { cpp: 2, java: 2, python: 2 },
        vars: { node: val, returning: val },
        message: `MATCH! Node ${val} equals target → return ${val} upward!`,
      });
      return val;
    }

    const left = dfs(2 * idx + 1);
    const right = dfs(2 * idx + 2);

    if (left !== null && right !== null) {
      returns[idx] = val;
      steps.push({
        nodes, p, q, active: idx, visited: [...visited], returns: { ...returns }, lcaIdx: idx,
        activeLine: { cpp: 5, java: 5, python: 5 },
        vars: { node: val, left, right, LCA: val },
        message: `SPLIT NODE! Left returned ${left} & Right returned ${right} → LCA IS ${val}!`,
      });
      return val;
    }

    const res = left !== null ? left : right;
    returns[idx] = res === null ? 'null' : res;
    steps.push({
      nodes, p, q, active: idx, visited: [...visited], returns: { ...returns }, lcaIdx: -1,
      activeLine: { cpp: 6, java: 6, python: 6 },
      vars: { node: val, left: left ?? 'null', right: right ?? 'null', returning: res ?? 'null' },
      message: `Bubble up ${res === null ? 'null' : res} from node ${val}.`,
    });
    return res;
  }

  const ans = dfs(0);
  const ansIdx = nodes.indexOf(ans);
  steps.push({
    nodes, p, q, active: ansIdx, visited: [...visited], returns: { ...returns }, lcaIdx: ansIdx,
    activeLine: { cpp: 6, java: 6, python: 6 },
    vars: { p, q, LCA: ans },
    message: `Done! Lowest Common Ancestor of ${p} and ${q} is ${ans}!`,
    isDone: true,
  });
  return steps;
}

// ── 6. BST: Validate BST with [min, max] Range Bounds ────────────────────────
export function generateBSTValidateTrace(preset = 'valid') {
  const trees = {
    valid: [10, 5, 15, 2, 7, 12, 20],
    invalid: [10, 5, 15, 2, 12, 13, 20], // 12 > root(10) inside left subtree!
  };
  const nodes = trees[preset] || trees.valid;
  const bounds = {};
  const status = {}; // idx -> 'ok' | 'bad'
  const steps = [{
    nodes, active: -1, bounds: {}, status: {}, isValid: null,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { root: nodes[0], range: '(-∞, +∞)' },
    message: 'Every node must strictly lie inside (min, max). Left shrinks max; Right raises min!',
  }];

  let failedAt = -1;
  function validate(idx, lo, hi) {
    if (idx >= nodes.length) return true;
    const val = nodes[idx];
    const loStr = lo === -Infinity ? '−∞' : lo;
    const hiStr = hi === Infinity ? '+∞' : hi;
    bounds[idx] = `(${loStr}, ${hiStr})`;
    const ok = val > lo && val < hi;
    status[idx] = ok ? 'ok' : 'bad';
    if (!ok) failedAt = idx;

    steps.push({
      nodes, active: idx, bounds: { ...bounds }, status: { ...status }, isValid: ok,
      activeLine: { cpp: ok ? 4 : 3, java: ok ? 4 : 3, python: ok ? 4 : 3 },
      vars: { node: val, allowed: `(${loStr}, ${hiStr})`, ok: ok ? 'VALID ✓' : 'VIOLATION ✕' },
      message: ok
        ? `Node ${val} fits cleanly inside (${loStr}, ${hiStr}) ✓`
        : `VIOLATION! Node ${val} is NOT inside (${loStr}, ${hiStr}) → NOT a valid BST!`,
      decision: !ok ? undefined : {
        question: `Going LEFT from node ${val} inside (${loStr}, ${hiStr}): new upper bound?`,
        options: [String(val), hiStr, loStr],
        answer: String(val),
        reason: `Every node in the left subtree must be strictly less than ${val}, so max becomes ${val}!`,
      },
    });
    if (!ok) return false;
    return validate(2 * idx + 1, lo, val) && validate(2 * idx + 2, val, hi);
  }

  const allOk = validate(0, -Infinity, Infinity);
  steps.push({
    nodes, active: failedAt, bounds: { ...bounds }, status: { ...status }, isValid: allOk,
    activeLine: { cpp: allOk ? 5 : 3, java: allOk ? 5 : 3, python: allOk ? 5 : 3 },
    vars: { result: allOk ? 'VALID BST ✓' : 'INVALID BST ✕' },
    message: allOk
      ? 'Every single node honored its (min, max) corridor → VALID BST!'
      : `BST broken at node ${nodes[failedAt]}! Parent-only checks miss this bug — range bounds catch it instantly!`,
    isDone: true,
  });
  return steps;
}

// ── 7. Graphs: Real Dijkstra's Shortest Path (Min-Heap + Distance Table) ─────
export function generateDijkstraTrace() {
  const nodes = [
    { id: 0, label: 'A', x: 55, y: 100 },
    { id: 1, label: 'B', x: 165, y: 38 },
    { id: 2, label: 'C', x: 165, y: 162 },
    { id: 3, label: 'D', x: 285, y: 38 },
    { id: 4, label: 'E', x: 285, y: 162 },
    { id: 5, label: 'F', x: 395, y: 100 },
  ];
  const edges = [
    { u: 0, v: 1, w: 4 }, { u: 0, v: 2, w: 2 }, { u: 1, v: 2, w: 1 },
    { u: 1, v: 3, w: 5 }, { u: 2, v: 4, w: 8 }, { u: 2, v: 3, w: 10 },
    { u: 3, v: 4, w: 2 }, { u: 3, v: 5, w: 6 }, { u: 4, v: 5, w: 3 },
  ];
  const adj = Array.from({ length: 6 }, () => []);
  for (const e of edges) {
    adj[e.u].push({ to: e.v, w: e.w });
    adj[e.v].push({ to: e.u, w: e.w });
  }

  const dist = [0, Infinity, Infinity, Infinity, Infinity, Infinity];
  const settled = [];
  const pq = [{ d: 0, u: 0 }];
  const fmtDist = () => dist.map((x) => (x === Infinity ? '∞' : x));
  const fmtPq = () => [...pq].sort((a, b) => a.d - b.d).map((x) => `(${x.d},${nodes[x.u].label})`);

  const steps = [{
    nodes, edges, dist: fmtDist(), settled: [], active: 0, activeEdge: null, pq: fmtPq(),
    activeLine: { cpp: 2, java: 2, python: 2 },
    vars: { src: 'A', 'dist[A]': 0, pqSize: 1 },
    message: 'Initialize dist[A] = 0, others = ∞. Push (0, A) into the Min-Heap Priority Queue!',
  }];

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const { d, u } = pq.shift();
    if (d > dist[u]) continue;
    settled.push(u);

    steps.push({
      nodes, edges, dist: fmtDist(), settled: [...settled], active: u, activeEdge: null, pq: fmtPq(),
      activeLine: { cpp: 4, java: 4, python: 4 },
      vars: { popped: `(${d},${nodes[u].label})`, settled: settled.map((x) => nodes[x].label).join(',') },
      message: `Pop closest node ${nodes[u].label} (dist = ${d}) from Min-Heap and lock it!`,
    });

    for (const { to, w } of adj[u]) {
      const cand = d + w;
      if (cand < dist[to]) {
        const old = dist[to] === Infinity ? '∞' : dist[to];
        dist[to] = cand;
        pq.push({ d: cand, u: to });
        steps.push({
          nodes, edges, dist: fmtDist(), settled: [...settled], active: u, activeEdge: [u, to], pq: fmtPq(),
          activeLine: { cpp: 7, java: 7, python: 7 },
          vars: { relax: `${nodes[u].label}→${nodes[to].label} (+${w})`, newDist: cand, oldDist: old },
          message: `RELAX ${nodes[u].label}→${nodes[to].label}: ${d} + ${w} = ${cand} beats ${old}! Push (${cand}, ${nodes[to].label}).`,
        });
      }
    }
  }

  steps.push({
    nodes, edges, dist: fmtDist(), settled: [...settled], active: -1, activeEdge: null, pq: [],
    activeLine: { cpp: 9, java: 9, python: 8 },
    vars: { finalDist: fmtDist().map((d, i) => `${nodes[i].label}:${d}`).join(' ') },
    message: 'Done! Optimal shortest distances from A locked for every node in O(E log V)!',
    isDone: true,
  });
  return steps;
}

// ── 8. Graphs: Kahn's Topological Sort (DAG) ─────────────────────────────────
export function generateKahnTrace() {
  const nodes = [
    { id: 0, label: 'Basics', x: 60, y: 82 },
    { id: 1, label: 'Arrays', x: 185, y: 38 },
    { id: 2, label: 'Recursion', x: 185, y: 126 },
    { id: 3, label: 'Trees', x: 315, y: 82 },
    { id: 4, label: 'DP', x: 430, y: 82 },
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 4]];
  const indeg = [0, 1, 1, 2, 2];
  const q = [0];
  const order = [];

  const steps = [{
    nodes, edges, indeg: [...indeg], queue: [...q], order: [], active: -1,
    activeLine: { cpp: 2, java: 2, python: 2 },
    vars: { queue: '[Basics]', order: '[]' },
    message: 'Seed all nodes with indegree 0 (no prerequisites left) into the BFS queue!',
  }];

  while (q.length > 0) {
    const u = q.shift();
    order.push(u);
    const unlocked = [];
    for (const [from, to] of edges) {
      if (from === u) {
        indeg[to]--;
        if (indeg[to] === 0) {
          q.push(to);
          unlocked.push(nodes[to].label);
        }
      }
    }
    steps.push({
      nodes, edges, indeg: [...indeg], queue: [...q], order: [...order], active: u,
      activeLine: { cpp: 6, java: 6, python: 6 },
      vars: { popped: nodes[u].label, unlocked: unlocked.join(',') || 'none', queueSize: q.length },
      message: unlocked.length
        ? `Complete ${nodes[u].label} → unlocked ${unlocked.join(', ')} (indegree hit 0)!`
        : `Complete ${nodes[u].label} → decremented downstream prerequisites.`,
    });
  }

  steps.push({
    nodes, edges, indeg: [...indeg], queue: [], order: [...order], active: -1,
    activeLine: { cpp: 8, java: 8, python: 8 },
    vars: { topoOrder: order.map((id) => nodes[id].label).join(' → '), cycle: 'NO ✓' },
    message: `Done! Valid topological order: ${order.map((id) => nodes[id].label).join(' → ')}. (order.size == V → Acyclic!)`,
    isDone: true,
  });
  return steps;
}

// ── 9. Graphs: Disjoint Set Union (Union-Find + Path Compression) ────────────
export function generateDSUTrace() {
  const ops = [[0, 1], [1, 2], [3, 4], [2, 4], [0, 3], [4, 5]];
  const parent = [0, 1, 2, 3, 4, 5];
  const rank = [0, 0, 0, 0, 0, 0];

  const find = (x) => {
    while (parent[x] !== x) x = parent[x];
    return x;
  };
  const compress = (x, root) => {
    let cur = x;
    while (parent[cur] !== cur) {
      const next = parent[cur];
      parent[cur] = root;
      cur = next;
    }
  };

  const steps = [{
    parent: [...parent], rank: [...rank], pair: null, result: 'start',
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { components: 6, ops: ops.length },
    message: 'Start with 6 isolated sets: every node is its own root boss (parent[i] = i).',
  }];

  let comps = 6;
  for (const [u, v] of ops) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) {
      compress(u, ru);
      compress(v, ru);
      steps.push({
        parent: [...parent], rank: [...rank], pair: [u, v], result: 'cycle',
        activeLine: { cpp: 4, java: 4, python: 4 },
        vars: { op: `union(${u},${v})`, rootU: ru, rootV: rv, status: 'SAME SET (CYCLE!)' },
        message: `union(${u}, ${v}): both share root ${ru}! Edge (${u},${v}) would form a CYCLE!`,
      });
    } else {
      if (rank[ru] < rank[rv]) parent[ru] = rv;
      else if (rank[ru] > rank[rv]) parent[rv] = ru;
      else { parent[rv] = ru; rank[ru]++; }
      const newRoot = find(u);
      compress(u, newRoot);
      compress(v, newRoot);
      comps--;
      steps.push({
        parent: [...parent], rank: [...rank], pair: [u, v], result: 'merge',
        activeLine: { cpp: 6, java: 6, python: 6 },
        vars: { op: `union(${u},${v})`, newRoot, components: comps },
        message: `union(${u}, ${v}) merged under root ${newRoot} (Union by Rank + Path Compression)! Components = ${comps}.`,
      });
    }
  }

  steps.push({
    parent: [...parent], rank: [...rank], pair: null, result: 'done',
    activeLine: { cpp: 8, java: 8, python: 8 },
    vars: { components: comps, complexity: 'O(α(n)) ≈ O(1)' },
    message: `Done! All nodes connected into ${comps} component(s) in near-O(1) per operation!`,
    isDone: true,
  });
  return steps;
}

// ── 10. Dynamic Programming: Upgraded 0/1 Knapsack (with Backtrack Items!) ───
export function generateKnapsackFullTrace() {
  const wt = [1, 3, 4];
  const val = [15, 20, 30];
  const W = 6;
  const n = wt.length;
  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));

  const steps = [{
    wt, val, W, dp: dp.map((r) => [...r]), activeCell: null, decision: '', chosenCells: [], chosenItems: [],
    activeLine: { cpp: 0, java: 0, python: 0 },
    vars: { items: 3, capacity: W },
    message: 'Fill dp[i][w] = max(skip from above, pick val[i-1] + dp[i-1][w-wt[i-1]]). Then backtrack to recover exact items!',
  }];

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      const skip = dp[i - 1][w];
      const pick = wt[i - 1] <= w ? val[i - 1] + dp[i - 1][w - wt[i - 1]] : 0;
      const picked = pick > skip;
      dp[i][w] = Math.max(skip, pick);
      steps.push({
        wt, val, W, dp: dp.map((r) => [...r]), activeCell: [i, w],
        decision: picked ? 'pick' : 'skip',
        chosenCells: [], chosenItems: [],
        activeLine: { cpp: picked ? 4 : 3, java: picked ? 4 : 3, python: picked ? 4 : 3 },
        vars: { item: `#${i} (wt=${wt[i - 1]},v=${val[i - 1]})`, w, skip, pick, best: dp[i][w] },
        message: picked
          ? `PICK item #${i}! ${val[i - 1]} + dp[${i - 1}][${w - wt[i - 1]}] = ${pick} beats skip (${skip}).`
          : `SKIP item #${i}. Keeping ${skip} ≥ pick (${pick}).`,
      });
    }
  }

  // Backtrack to highlight chosen items!
  const chosenCells = [];
  const chosenItems = [];
  let remW = W;
  for (let i = n; i >= 1; i--) {
    chosenCells.push([i, remW]);
    if (dp[i][remW] !== dp[i - 1][remW]) {
      chosenItems.push(i);
      remW -= wt[i - 1];
    }
  }
  chosenItems.reverse();
  steps.push({
    wt, val, W, dp: dp.map((r) => [...r]), activeCell: [n, W],
    decision: 'backtrack',
    chosenCells, chosenItems,
    activeLine: { cpp: 6, java: 6, python: 4 },
    vars: { maxValue: dp[n][W], pickedItems: chosenItems.map((i) => `#${i}`).join(', ') },
    message: `Backtracked! Optimal value = ${dp[n][W]} using Item(s) ${chosenItems.map((i) => `#${i} (wt=${wt[i - 1]},val=${val[i - 1]})`).join(' + ')}!`,
    isDone: true,
  });
  return steps;
}

// ── 11. Dynamic Programming: Upgraded LCS (with String Reconstruction!) ──────
export function generateLCSFullTrace(s1 = 'abcde', s2 = 'ace') {
  const a = (s1 || 'abcde').slice(0, 7);
  const b = (s2 || 'ace').slice(0, 7);
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  const steps = [{
    s1: a, s2: b, dp: dp.map((r) => [...r]), active: null, match: false, path: [], lcsStr: '',
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { s1: a, s2: b, lcs: 0 },
    message: `Compare "${a}" vs "${b}". Match → diagonal +1; mismatch → max(up, left).`,
  }];

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const match = a[i - 1] === b[j - 1];
      dp[i][j] = match ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
      steps.push({
        s1: a, s2: b, dp: dp.map((r) => [...r]), active: [i, j], match, path: [], lcsStr: '',
        activeLine: { cpp: match ? 4 : 5, java: match ? 4 : 5, python: match ? 4 : 5 },
        vars: { pair: `'${a[i - 1]}' vs '${b[j - 1]}'`, rule: match ? '1 + diag' : 'max(up,left)', val: dp[i][j] },
        message: match
          ? `MATCH '${a[i - 1]}' == '${b[j - 1]}'! Take 1 + diag (${dp[i - 1][j - 1]}) = ${dp[i][j]}!`
          : `'${a[i - 1]}' ≠ '${b[j - 1]}' → inherit max(up ${dp[i - 1][j]}, left ${dp[i][j - 1]}) = ${dp[i][j]}.`,
      });
    }
  }

  // Reconstruct LCS string by backtracking!
  let i = m, j = n;
  const path = [];
  const chars = [];
  while (i > 0 && j > 0) {
    path.push([i, j]);
    if (a[i - 1] === b[j - 1]) {
      chars.push(a[i - 1]);
      i--; j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  const lcsStr = chars.reverse().join('');
  steps.push({
    s1: a, s2: b, dp: dp.map((r) => [...r]), active: [m, n], match: true, path, lcsStr,
    activeLine: { cpp: 6, java: 6, python: 6 },
    vars: { LCS_Length: dp[m][n], reconstructed: `"${lcsStr}"` },
    message: `Reconstructed LCS = "${lcsStr}" (length ${dp[m][n]}) by walking diagonal matches backward!`,
    isDone: true,
  });
  return steps;
}

// ── 12. Tries: Insert / Search / StartsWith Character Traversal ──────────────
export function generateTrieTrace(rawQuery = 'app') {
  const words = ['app', 'apple', 'apt', 'bat'];
  const q = (rawQuery || 'app').toLowerCase().replace(/[^a-z]/g, '').slice(0, 8) || 'app';
  const isFullWord = words.includes(q);
  const isPrefix = words.some((w) => w.startsWith(q));

  // Build trie map of prefix -> { children, isEnd }
  const nodes = { '': { prefix: '', ch: 'ROOT', isEnd: false, children: [] } };
  for (const w of words) {
    for (let i = 1; i <= w.length; i++) {
      const p = w.slice(0, i);
      const par = w.slice(0, i - 1);
      if (!nodes[p]) {
        nodes[p] = { prefix: p, ch: w[i - 1], isEnd: false, children: [] };
        if (!nodes[par].children.includes(p)) nodes[par].children.push(p);
      }
      if (i === w.length) nodes[p].isEnd = true;
    }
  }

  const steps = [{
    words, query: q, path: [''], cursor: -1, status: 'start', nodes,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { query: q, dictSize: words.length, node: 'ROOT' },
    message: `Dictionary loaded: [${words.join(', ')}]. Walk query "${q}" character-by-character!`,
  }];

  let cur = '';
  for (let i = 0; i < q.length; i++) {
    const next = cur + q[i];
    if (!nodes[next]) {
      steps.push({
        words, query: q, path: [...Array.from({ length: i + 1 }, (_, k) => q.slice(0, k))],
        cursor: i, status: 'miss', failedChar: q[i], nodes,
        activeLine: { cpp: 4, java: 4, python: 4 },
        vars: { char: q[i], prefix: cur || 'ROOT', result: 'NOT FOUND ✕' },
        message: `Door '${q[i]}' missing from node "${cur || 'ROOT'}" → search & prefix both return FALSE!`,
        isDone: true,
      });
      return steps;
    }
    cur = next;
    steps.push({
      words, query: q, path: Array.from({ length: i + 2 }, (_, k) => q.slice(0, k)),
      cursor: i, status: 'walk', nodes,
      activeLine: { cpp: 5, java: 5, python: 5 },
      vars: { char: q[i], prefix: cur, isEnd: nodes[cur].isEnd ? 'TRUE ★' : 'false' },
      message: `Step into '${q[i]}' → node "${cur}" (isEnd = ${nodes[cur].isEnd}).`,
    });
  }

  steps.push({
    words, query: q, path: Array.from({ length: q.length + 1 }, (_, k) => q.slice(0, k)),
    cursor: q.length - 1, status: isFullWord ? 'exact' : 'prefix', nodes,
    activeLine: { cpp: 7, java: 7, python: 6 },
    vars: { startsWith: isPrefix ? 'TRUE ✓' : 'FALSE', exactSearch: isFullWord ? 'TRUE ★' : 'FALSE' },
    message: isFullWord
      ? `EXACT MATCH! "${q}" reached a glowing isEnd★ node — both Search & StartsWith = TRUE!`
      : `PREFIX ONLY! "${q}" exists in Trie (StartsWith = TRUE), but isEnd is false (Exact Search = FALSE)!`,
    isDone: true,
  });
  return steps;
}

// ── 13. Strings (Hard): KMP Pattern Matching + LPS Jump Table ────────────────
function computeLPS(pat) {
  const lps = Array(pat.length).fill(0);
  let len = 0, i = 1;
  while (i < pat.length) {
    if (pat[i] === pat[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  return lps;
}

export function generateKMPTrace(rawPair = 'ababcabcabababd, ababd') {
  const [tRaw = 'ababcabcabababd', pRaw = 'ababd'] = String(rawPair).split(',').map((s) => s.trim());
  const text = (tRaw || 'ababcabcabababd').slice(0, 16);
  const pat = (pRaw || 'ababd').slice(0, 8);
  const lps = computeLPS(pat);

  const steps = [{
    text, pat, lps, i: 0, j: 0, status: 'start', jumpedFrom: -1, matchStart: -1,
    activeLine: { cpp: 1, java: 1, python: 1 },
    vars: { lps: `[${lps.join(',')}]`, i: 0, j: 0 },
    message: `LPS table built for "${pat}": [${lps.join(', ')}]. Text pointer i NEVER walks backward!`,
  }];

  let i = 0, j = 0;
  while (i < text.length) {
    if (text[i] === pat[j]) {
      steps.push({
        text, pat, lps, i, j, status: 'match', jumpedFrom: -1, matchStart: -1,
        activeLine: { cpp: 3, java: 3, python: 4 },
        vars: { i, j, 'text[i]': text[i], 'pat[j]': pat[j] },
        message: `MATCH! text[${i}] == pat[${j}] ('${text[i]}'). Advance both i & j!`,
      });
      i++; j++;
      if (j === pat.length) {
        steps.push({
          text, pat, lps, i: i - 1, j: j - 1, status: 'found', jumpedFrom: -1, matchStart: i - j,
          activeLine: { cpp: 4, java: 4, python: 6 },
          vars: { foundAtIndex: i - j, pattern: pat, complexity: 'O(n+m)' },
          message: `FULL PATTERN MATCH at index ${i - j}! Found in linear O(n + m) time!`,
          isDone: true,
        });
        return steps;
      }
    } else if (j > 0) {
      const oldJ = j;
      j = lps[j - 1];
      steps.push({
        text, pat, lps, i, j, status: 'jump', jumpedFrom: oldJ, matchStart: -1,
        activeLine: { cpp: 6, java: 6, python: 8 },
        vars: { mismatch: `'${text[i]}'≠'${pat[oldJ]}'`, jump: `j: ${oldJ} → ${j}`, i },
        message: `MISMATCH! Don’t re-scan text! LPS jump shifts j from ${oldJ} → lps[${oldJ - 1}] = ${j} while i stays at ${i}!`,
      });
    } else {
      steps.push({
        text, pat, lps, i, j, status: 'miss', jumpedFrom: -1, matchStart: -1,
        activeLine: { cpp: 7, java: 7, python: 9 },
        vars: { i, j: 0, action: 'i++' },
        message: `Mismatch at j=0 ('${text[i]}' ≠ '${pat[0]}'). Advance text pointer i → ${i + 1}.`,
      });
      i++;
    }
  }

  steps.push({
    text, pat, lps, i, j, status: 'notfound', jumpedFrom: -1, matchStart: -1,
    activeLine: { cpp: 9, java: 9, python: 10 },
    vars: { result: -1 },
    message: `Reached end of text — pattern "${pat}" not found. Return -1.`,
    isDone: true,
  });
  return steps;
}
