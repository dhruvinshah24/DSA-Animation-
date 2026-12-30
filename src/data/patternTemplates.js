// Multi-language reusable pattern templates (C++, Python, Java + SQL analogy where relevant)
// Used by ProblemDrawer so all 397 Striver A2Z problems show C++ & Python & Java editorials!

export const PATTERN_TEMPLATES_MULTI = {
  'Two Pointers': {
    python: `# Opposite-ends template (sorted array)
l, r = 0, len(a) - 1
while l < r:
    val = compute(a[l], a[r])
    if val == target:
        return [l, r]
    if val < target:
        l += 1
    else:
        r -= 1`,
    java: `// Opposite-ends template (sorted array)
int l = 0, r = a.length - 1;
while (l < r) {
  int val = compute(a[l], a[r]);
  if (val == target) return new int[]{l, r};
  if (val < target) l++;
  else r--;
}`,
    sql: `-- SQL equivalent: pair / neighbor comparison via Self-Join
SELECT a.id, b.id
FROM Items a
JOIN Items b ON a.val < b.val AND a.val + b.val = :target;`,
  },
  'Sliding Window': {
    python: `l, best = 0, 0
for r, x in enumerate(a):
    add(x)
    while not valid():
        remove(a[l])
        l += 1
    best = max(best, r - l + 1)`,
    java: `int l = 0, best = 0;
for (int r = 0; r < a.length; r++) {
  add(a[r]);
  while (!valid()) {
    remove(a[l++]);
  }
  best = Math.max(best, r - l + 1);
}`,
    sql: `-- SQL equivalent: rolling 7-row window frame
SELECT dt, SUM(amt) OVER (
  ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
) AS rolling_sum FROM Sales;`,
  },
  'Hash Map': {
    python: `seen = {}
for i, x in enumerate(a):
    need = target - x
    if need in seen:
        return [seen[need], i]
    seen[x] = i`,
    java: `Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < a.length; i++) {
  int need = target - a[i];
  if (seen.containsKey(need)) return new int[]{seen.get(need), i};
  seen.put(a[i], i);
}`,
    sql: `-- SQL equivalent: O(1) hash grouping / aggregation
SELECT category, COUNT(*) AS freq
FROM Items
GROUP BY category
HAVING COUNT(*) > 1;`,
  },
  'Binary Search': {
    python: `lo, hi, ans = 0, len(a) - 1, -1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if feasible(mid):
        ans = mid
        hi = mid - 1  # minimize answer
    else:
        lo = mid + 1`,
    java: `int lo = 0, hi = a.length - 1, ans = -1;
while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (feasible(mid)) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}`,
  },
  'Monotonic Stack': {
    python: `st, nge = [], [-1] * len(a)
for i in range(len(a) - 1, -1, -1):
    while st and st[-1] <= a[i]:
        st.pop()
    if st:
        nge[i] = st[-1]
    st.append(a[i])`,
    java: `Deque<Integer> st = new ArrayDeque<>();
int[] nge = new int[a.length];
Arrays.fill(nge, -1);
for (int i = a.length - 1; i >= 0; i--) {
  while (!st.isEmpty() && st.peek() <= a[i]) st.pop();
  if (!st.isEmpty()) nge[i] = st.peek();
  st.push(a[i]);
}`,
    sql: `-- SQL equivalent: peek next/prev row with LEAD / LAG
SELECT id, val,
       LEAD(val) OVER (ORDER BY id) AS next_val
FROM Series;`,
  },
  'Backtracking': {
    python: `def dfs(i, path):
    if i == len(a):
        ans.append(path[:])
        return
    path.append(a[i])
    dfs(i + 1, path)
    path.pop()  # undo!
    dfs(i + 1, path)`,
    java: `void dfs(int i, int[] a, List<Integer> path) {
  if (i == a.length) {
    ans.add(new ArrayList<>(path));
    return;
  }
  path.add(a[i]);
  dfs(i + 1, a, path);
  path.remove(path.size() - 1); // undo!
  dfs(i + 1, a, path);
}`,
  },
  'Linked List': {
    python: `prev, cur = None, head
while cur:
    nxt = cur.next
    cur.next = prev
    prev, cur = cur, nxt
return prev`,
    java: `ListNode prev = null, cur = head;
while (cur != null) {
  ListNode nxt = cur.next;
  cur.next = prev;
  prev = cur;
  cur = nxt;
}
return prev;`,
  },
  'Tree DFS': {
    python: `def dfs(node):
    if not node:
        return 0
    left = dfs(node.left)
    right = dfs(node.right)
    return 1 + max(left, right)`,
    java: `int dfs(TreeNode node) {
  if (node == null) return 0;
  int left = dfs(node.left);
  int right = dfs(node.right);
  return 1 + Math.max(left, right);
}`,
    sql: `-- SQL equivalent: hierarchical traversal via Recursive CTE
WITH RECURSIVE Tree AS (
  SELECT id, parent_id, 0 AS depth FROM Nodes WHERE parent_id IS NULL
  UNION ALL
  SELECT n.id, n.parent_id, t.depth + 1
  FROM Nodes n JOIN Tree t ON n.parent_id = t.id
) SELECT * FROM Tree;`,
  },
  'Graph Traversal': {
    python: `from collections import deque
q = deque([src])
vis = {src}
while q:
    u = q.popleft()
    for v in adj[u]:
        if v not in vis:
            vis.add(v)
            q.append(v)`,
    java: `Queue<Integer> q = new ArrayDeque<>();
boolean[] vis = new boolean[V];
q.add(src); vis[src] = true;
while (!q.isEmpty()) {
  int u = q.poll();
  for (int v : adj.get(u)) {
    if (!vis[v]) { vis[v] = true; q.add(v); }
  }
}`,
  },
  'Dynamic Programming': {
    python: `dp = [0] * (n + 1)
dp[0], dp[1] = base0, base1
for i in range(2, n + 1):
    dp[i] = combine(dp[i - 1], dp[i - 2])
return dp[n]`,
    java: `int[] dp = new int[n + 1];
dp[0] = base0; dp[1] = base1;
for (int i = 2; i <= n; i++) {
  dp[i] = combine(dp[i - 1], dp[i - 2]);
}
return dp[n];`,
  },
  'Heap': {
    python: `import heapq
min_h = []
for x in nums:
    heapq.heappush(min_h, x)
    if len(min_h) > k:
        heapq.heappop(min_h)
return min_h[0]  # kth largest!`,
    java: `PriorityQueue<Integer> minH = new PriorityQueue<>();
for (int x : nums) {
  minH.offer(x);
  if (minH.size() > k) minH.poll();
}
return minH.peek(); // kth largest!`,
    sql: `-- SQL equivalent: Top-K ranking via DENSE_RANK()
WITH Ranked AS (
  SELECT *, DENSE_RANK() OVER (ORDER BY salary DESC) AS rk FROM Emp
) SELECT * FROM Ranked WHERE rk <= :k;`,
  },
  'Greedy': {
    python: `intervals.sort(key=lambda x: x[1])
end, kept = float('-inf'), 0
for s, e in intervals:
    if s >= end:
        kept += 1
        end = e`,
    java: `Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
int end = Integer.MIN_VALUE, kept = 0;
for (int[] it : intervals) {
  if (it[0] >= end) { kept++; end = it[1]; }
}`,
  },
};

export function getMultiTemplates(playbook, patternName = '') {
  const match = Object.entries(PATTERN_TEMPLATES_MULTI).find(
    ([, val]) => val && patternName.toLowerCase().includes('__never__')
  );
  // Resolve directly by matching playbook.template fingerprint or fallback to Hash Map
  let key = 'Hash Map';
  if (playbook?.analogy?.includes('Two scouts')) key = 'Two Pointers';
  else if (playbook?.analogy?.includes('camera viewfinder')) key = 'Sliding Window';
  else if (playbook?.analogy?.includes('dictionary')) key = 'Binary Search';
  else if (playbook?.analogy?.includes('standing in line')) key = 'Monotonic Stack';
  else if (playbook?.analogy?.includes('branch') || playbook?.template?.includes('pop_back')) key = 'Backtracking';
  else if (playbook?.template?.includes('prev') && playbook?.template?.includes('cur->next')) key = 'Linked List';
  else if (playbook?.template?.includes('node->left')) key = 'Tree DFS';
  else if (playbook?.template?.includes('queue<int> q')) key = 'Graph Traversal';
  else if (playbook?.template?.includes('dp[i - 1]')) key = 'Dynamic Programming';
  else if (playbook?.template?.includes('priority_queue')) key = 'Heap';
  else if (playbook?.template?.includes('intervals.begin()')) key = 'Greedy';
  void match;
  const extra = PATTERN_TEMPLATES_MULTI[key] || PATTERN_TEMPLATES_MULTI['Hash Map'];
  return {
    cpp: playbook?.template || '',
    python: extra.python,
    java: extra.java,
    sql: extra.sql || null,
  };
}
