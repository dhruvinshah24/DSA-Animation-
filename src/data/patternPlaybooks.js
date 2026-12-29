// Deep, crystal-clear Pattern Playbooks powering the Study Workspace for EVERY Striver A2Z problem.
// Every pattern teaches: Analogy -> Why Naive Fails -> Step-by-Step Blueprint -> Traps -> Reusable Template.

export const PATTERN_PLAYBOOKS = {
  'Two Pointers': {
    analogy: 'Two scouts walking from opposite ends (or same end at different speeds) narrowing down the search without ever re-checking dead pairs.',
    whyNaiveFails: 'Nested loops test every (i, j) pair in O(n²). Most pairs are provably worse or duplicate work you already checked.',
    blueprint: [
      'Decide pointer movement: opposite ends (sorted pairs, palindromes, rainwater) OR slow/fast (dedupe, move zeros, cycle).',
      'Write the invariant — what must always be true on the left of `slow` or outside `[left, right]`?',
      'Move only the pointer that cannot possibly improve the answer from its current spot.',
      'Terminate cleanly when `left >= right` (or `fast` hits the end).',
    ],
    traps: [
      'Forgetting to skip duplicate values when unique triplets/quadruplets are required (3Sum/4Sum).',
      'Using opposite-end pointers on an unsorted array without proving monotonicity.',
    ],
    template: `// Opposite-ends template (sorted array)
int l = 0, r = n - 1;
while (l < r) {
  int val = compute(a[l], a[r]);
  if (val == target) return {l, r};
  if (val < target) l++;
  else r--;
}`,
  },
  'Sliding Window': {
    analogy: 'A camera viewfinder gliding left-to-right over a film strip. Expand the right edge to include new frames; pull the left edge forward only when the frame breaks your rule.',
    whyNaiveFails: 'Rebuilding every subarray from scratch wastes O(n) per start index = O(n²). Sliding window adds/removes each element at most twice = O(n)!',
    blueprint: [
      'Initialize window `[l = 0, r = 0]` plus a lightweight state (sum, freq map, zero count).',
      'Expand `r` by adding `a[r]` to your state.',
      'While the window violates the constraint, shrink from `l` and update state.',
      'Record the best valid window `(r - l + 1)` (or add count `r - l + 1` for AtMost-K problems!).',
    ],
    traps: [
      'Sliding window for sum ONLY works when elements are non-negative (negatives break monotonicity — use Prefix Sum + Hash Map instead!).',
      'For "EXACTLY K" distinct/sum problems, compute `AtMost(K) - AtMost(K - 1)`.',
    ],
    template: `int l = 0, best = 0;
for (int r = 0; r < n; r++) {
  add(a[r]);
  while (!valid()) {
    remove(a[l++]);
  }
  best = max(best, r - l + 1);
}`,
  },
  'Hash Map': {
    analogy: 'A sticky-note index on the wall: instead of re-reading the entire book to ask "have I seen X before?", glance at the note in O(1).',
    whyNaiveFails: 'Linear lookup inside a loop silently turns O(n) into O(n²). Trading O(n) RAM for O(1) lookup cuts runtime by 1000× on large inputs.',
    blueprint: [
      'Ask: "As I stand at index i, what exact partner/value from the past would instantly solve this?"',
      'Check if that partner exists in `mp` BEFORE inserting `a[i]` (prevents pairing an element with itself).',
      'Store value → index (or count) depending on whether you need positions or frequencies.',
    ],
    traps: [
      'Prefix-sum maps need `mp[0] = 1` (for counting) or `mp[0] = -1` (for max length) seeded before index 0!',
      'Overwrite vs keep-first: for LONGEST subarray, NEVER overwrite an existing key’s index.',
    ],
    template: `unordered_map<int, int> seen;
for (int i = 0; i < n; i++) {
  int need = target - a[i];
  if (seen.count(need)) return {seen[need], i};
  seen[a[i]] = i;
}`,
  },
  'Binary Search': {
    analogy: 'Opening a dictionary straight to the middle — one comparison throws away HALF the remaining universe forever.',
    whyNaiveFails: 'Scanning left-to-right takes up to 1,000,000,000 steps. Binary search destroys 1 billion elements in just 30 guesses!',
    blueprint: [
      'Verify monotonicity: either sorted values OR a clean `[false, false, ..., true, true]` answer space.',
      'Define closed bounds `[lo, hi]` and loop `while (lo <= hi)`.',
      'Always use `mid = lo + (hi - lo) / 2` to prevent 32-bit overflow.',
      'Record candidate `ans = mid` when valid, then push further to tighten the bound.',
    ],
    traps: [
      'Infinite loop when mixing `hi = mid` with `lo = mid`! Stick cleanly to `lo = mid + 1` and `hi = mid - 1` with an `ans` variable.',
      'For BS on Answers, double-check the minimum possible `lo` (0 or 1 or max(arr)) and maximum `hi`.',
    ],
    template: `int lo = 0, hi = n - 1, ans = -1;
while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (feasible(mid)) {
    ans = mid;
    hi = mid - 1; // minimize answer
  } else {
    lo = mid + 1;
  }
}`,
  },
  'Monotonic Stack': {
    analogy: 'People standing in line looking right: any shorter person blocked behind a giant can never be seen again, so pop them off forever!',
    whyNaiveFails: 'Scanning right from every element takes O(n²). Because every element is pushed ONCE and popped AT MOST ONCE, a monotonic stack guarantees O(n) total work!',
    blueprint: [
      'Pick scan direction (right→left for Next Greater/Smaller; left→right for Previous).',
      'While stack top violates the monotonic order relative to `a[i]`, pop it.',
      'After popping, the surviving stack top IS your answer (or −1 / n if empty).',
      'Push `a[i]` (or its index `i` when you need distances/widths like Histogram!).',
    ],
    traps: [
      'Confusing `<` vs `<=` creates duplicate-counting bugs in Subarray Minimums/Maximums — use strict on ONE side and non-strict on the other!',
      'Store indices, not values, whenever width/span matters.',
    ],
    template: `stack<int> st;
vector<int> ans(n, -1);
for (int i = n - 1; i >= 0; i--) {
  while (!st.empty() && a[st.top()] <= a[i]) st.pop();
  if (!st.empty()) ans[i] = a[st.top()];
  st.push(i);
}`,
  },
  'Backtracking': {
    analogy: 'Exploring a maze with a spool of chalk string: step forward, test a choice, if it hits a wall undo the step and try the next doorway.',
    whyNaiveFails: 'Generating all combinations blindly wastes massive time on impossible prefixes. Pruning invalid branches early shrinks search trees exponentially.',
    blueprint: [
      'Identify the choice at each recursion depth (pick/skip, loop next index, or place row/col).',
      'Write the base case first — when is a complete valid answer formed?',
      'Apply the 3-step dance: **Choose → Explore (recurse) → Undo (backtrack)**.',
      'Add pruning (sort + skip duplicate siblings, constraint arrays for O(1) conflict checks).',
    ],
    traps: [
      'Forgetting to undo state mutations (pop from path, restore grid cell from `#` back to original char).',
      'Generating duplicate combinations when input has repeats — sort and skip `if (j > i && a[j] == a[j-1]) continue`.',
    ],
    template: `void dfs(int idx, vector<int>& path) {
  if (idx == n) { res.push_back(path); return; }
  // pick
  path.push_back(a[idx]);
  dfs(idx + 1, path);
  path.pop_back(); // backtrack!
  // skip
  dfs(idx + 1, path);
}`,
  },
  'Linked List': {
    analogy: 'A treasure hunt of scattered clues linked by `next` arrows. You never shift elements — you just re-tie sticky-note arrows in O(1)!',
    whyNaiveFails: 'Converting to an array wastes O(n) extra memory. Pointer surgery solves reversals, cycle detection, and merges in O(1) auxiliary space.',
    blueprint: [
      'Use a **dummy head node** whenever head itself might change or be deleted — removes 90% of edge-case bugs!',
      'Before redirecting ANY `curr.next`, always stash `nextNode = curr.next` first.',
      'Use Tortoise (`+1`) and Hare (`+2`) for middle, cycles, and palindrome splits.',
      'Trace 0-node, 1-node, and 2-node lists on paper before calling it done.',
    ],
    traps: [
      'Null-pointer dereference on `fast->next->next` — always guard `while (fast && fast->next)`.',
      'Losing the rest of the chain by flipping `curr->next = prev` before saving `curr->next`!',
    ],
    template: `Node *prev = nullptr, *curr = head;
while (curr) {
  Node* nxt = curr->next;
  curr->next = prev;
  prev = curr;
  curr = nxt;
}
return prev;`,
  },
  'Tree DFS': {
    analogy: 'Ask your left and right children to solve the exact same tiny problem on their subtrees, then combine their two answers at your node.',
    whyNaiveFails: 'Global searches recompute subtree heights/sums over and over (O(n²)). Bottom-up postorder DFS computes every property in one clean O(n) sweep!',
    blueprint: [
      'Handle the base case `if (!root) return baseVal;` (0 for height/sum, null for LCA, true for balanced).',
      'Recurse left (`L`) and right (`R`) trusting they return exact subtree answers.',
      'Combine `L` and `R` at `root` (and update any global best like `diameter` or `maxPathSum`).',
      'Return the single upward summary value your parent needs.',
    ],
    traps: [
      'Confusing what to UPDATE globally (both left+right arch) vs what to RETURN upward (single best branch)!',
      'In Max Path Sum, clamp negative child sums with `max(0, childGain)`.',
    ],
    template: `int dfs(Node* root) {
  if (!root) return 0;
  int l = dfs(root->left);
  int r = dfs(root->right);
  globalAns = max(globalAns, l + r + root->val);
  return root->val + max(l, r);
}`,
  },
  'Graph Traversal': {
    analogy: 'BFS spreads like ripples in a pond (shortest hops!); DFS dives deep down one subway line before backtracking.',
    whyNaiveFails: 'Graphs allow cycles! Without marking nodes visited the instant they enter the queue/stack, algorithms loop infinitely or blow up exponentially.',
    blueprint: [
      'Build adjacency list `adj[u]`. Always check if edges are directed or undirected.',
      'Pick tool: **Queue (BFS)** for shortest unweighted path / multi-source waves; **Min-Heap (Dijkstra)** for non-negative weights; **Kahn’s** for DAG ordering.',
      'Mark `visited[v] = true` right when PUSHING into the queue (not when popping!).',
    ],
    traps: [
      'Dijkstra breaks on negative edge weights — switch to Bellman-Ford!',
      'Cycle check differs: undirected needs `(neighbor != parent)`, directed needs a separate `onCurrentPath` array!',
    ],
    template: `queue<int> q;
q.push(src); vis[src] = 1;
while (!q.empty()) {
  int u = q.front(); q.pop();
  for (int v : adj[u]) {
    if (!vis[v]) {
      vis[v] = 1;
      q.push(v);
    }
  }
}`,
  },
  'Dynamic Programming': {
    analogy: 'A cheat-sheet notebook: whenever recursion asks a question you already solved, read the answer straight from memory in O(1) instead of recomputing!',
    whyNaiveFails: 'Naive pick/skip recursion explodes to O(2ⁿ) because identical subproblems repeat millions of times. Caching reduces states to polynomial time (O(n) or O(n·W)).',
    blueprint: [
      '1. **Define State**: What minimal parameters uniquely identify a subproblem? (e.g., `(index, remainingCapacity)`).',
      '2. **Write Recurrence**: How does today’s answer depend on smaller already-solved states?',
      '3. **Base Case**: Stop cleanly at index `0` / `n` or capacity `0`.',
      '4. **Optimize**: Recursion + Memo → Bottom-up Tabulation → Rolling 1D row / O(1) vars!',
    ],
    traps: [
      'Off-by-one indexing between 0-indexed input `a[i-1]` and 1-indexed DP table `dp[i]`.',
      '0/1 Knapsack iterates capacity RIGHT→LEFT in 1D space; Unbounded Knapsack iterates LEFT→RIGHT!',
    ],
    template: `// Tabulation blueprint
vector<int> dp(n + 1, 0);
dp[0] = base0; dp[1] = base1;
for (int i = 2; i <= n; i++) {
  dp[i] = combine(dp[i - 1], dp[i - 2]);
}`,
  },
  'Heap': {
    analogy: 'A VIP bouncer who always keeps the smallest (or largest) element standing right at the front door in O(1), reorganizing in O(log n).',
    whyNaiveFails: 'Sorting after every insertion costs O(n log n) each time! A heap keeps Top-K / running min/max fresh in just O(log k).',
    blueprint: [
      'For **Kth LARGEST**, use a **MIN-Heap** capped at size `k` (kick out small fry so the top K remain!).',
      'For **Kth SMALLEST**, flip it: **MAX-Heap** capped at size `k`.',
      'For **Merge K Sorted**, push 1 head from each list; pop min and push its next sibling.',
    ],
    traps: [
      'Mixing up Min-Heap vs Max-Heap syntax (C++ `priority_queue` is MAX by default; Python `heapq` is MIN by default!).',
    ],
    template: `priority_queue<int, vector<int>, greater<int>> minH;
for (int x : nums) {
  minH.push(x);
  if (minH.size() > k) minH.pop();
}
return minH.top(); // kth largest!`,
  },
  'Greedy': {
    analogy: 'Taking the best move right in front of you at every turn — works whenever a mathematical proof guarantees a short-term win never ruins the long-term prize.',
    whyNaiveFails: 'Exploring every future branch takes O(2ⁿ) DP. When sorting + local optimal choice provably holds (like earliest meeting end-time), Greedy wins in O(n log n)!',
    blueprint: [
      'Ask: "What ordering exposes the obvious best next move?" (earliest end time, highest value/weight ratio, smallest requirement).',
      'Sort by that key, then make one linear commit pass.',
      'Sanity-check with a counterexample! If Greedy breaks (e.g., coins `[1, 3, 4]` for sum `6`), switch to DP immediately.',
    ],
    traps: [
      'Sorting Meetings by START time fails! Always sort by END time so the room frees up earliest.',
      'Never assume Greedy works for arbitrary coin denominations — that requires DP.',
    ],
    template: `sort(intervals.begin(), intervals.end(),
  [](auto& a, auto& b){ return a[1] < b[1]; });
int end = INT_MIN, kept = 0;
for (auto& it : intervals) {
  if (it[0] >= end) { kept++; end = it[1]; }
}`,
  },
};

// Smart resolver mapping any problem's pattern string to its deepest Playbook
export function getPlaybookForProblem(problem) {
  const p = (problem.pattern || '').toLowerCase();
  const s = (problem.stepTitle || '').toLowerCase();

  if (p.includes('window') || s.includes('sliding window')) return PATTERN_PLAYBOOKS['Sliding Window'];
  if (p.includes('monotonic') || p.includes('histogram') || p.includes('deque') || p.includes('stack')) return PATTERN_PLAYBOOKS['Monotonic Stack'];
  if (p.includes('bs') || p.includes('binary') || p.includes('bound') || p.includes('sorted half') || s.includes('binary search')) return PATTERN_PLAYBOOKS['Binary Search'];
  if (p.includes('hash') || p.includes('map') || p.includes('set') || p.includes('prefix')) return PATTERN_PLAYBOOKS['Hash Map'];
  if (p.includes('pointer') || p.includes('reversal') || p.includes('3-pointer')) return PATTERN_PLAYBOOKS['Two Pointers'];
  if (p.includes('backtrack') || p.includes('pick/skip') || s.includes('recursion')) return PATTERN_PLAYBOOKS['Backtracking'];
  if (p.includes('dll') || p.includes('ll') || p.includes('slow & fast') || p.includes('floyd') || s.includes('linked list')) return PATTERN_PLAYBOOKS['Linked List'];
  if (p.includes('heap') || s.includes('heap')) return PATTERN_PLAYBOOKS['Heap'];
  if (p.includes('greedy') || p.includes('interval') || p.includes('sweep') || s.includes('greedy')) return PATTERN_PLAYBOOKS['Greedy'];
  if (p.includes('dp') || p.includes('knapsack') || p.includes('lcs') || p.includes('lis') || p.includes('kadane') || s.includes('dynamic')) return PATTERN_PLAYBOOKS['Dynamic Programming'];
  if (p.includes('bfs') || p.includes('dijkstra') || p.includes('topo') || p.includes('kahn') || p.includes('dsu') || p.includes('mst') || s.includes('graph')) return PATTERN_PLAYBOOKS['Graph Traversal'];
  if (p.includes('tree') || p.includes('bst') || p.includes('dfs') || p.includes('inorder') || s.includes('tree')) return PATTERN_PLAYBOOKS['Tree DFS'];
  return PATTERN_PLAYBOOKS['Hash Map'];
}
