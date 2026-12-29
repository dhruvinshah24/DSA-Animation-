// Definitions for the 9 brand-new Studio Visualizers covering Steps 8, 12, 13, 14, 15, 17 & 18.
export const ADVANCED_PROBLEMS = {
  'single-xor': {
    id: 'single-xor',
    moduleId: 'basics',
    title: 'Single Number (XOR)',
    difficulty: 'Easy',
    tag: 'Bit Manipulation',
    visualizer: 'single-xor',
    defaultInput: { arr: [4, 1, 2, 1, 2] },
    presets: [
      { label: '[4,1,2,1,2]', value: { arr: [4, 1, 2, 1, 2] } },
      { label: '[9,3,7,3,9]', value: { arr: [9, 3, 7, 3, 9] } },
      { label: '[6,6,11]', value: { arr: [6, 6, 11] } },
    ],
    inputType: 'array',
    intuition: [
      { stage: 'Brute', title: 'Frequency Hash Map', complexity: 'O(n) time · O(n) space', summary: 'Counts occurrences but uses O(n) extra memory.' },
      { stage: 'Optimal', title: 'XOR Cancellation', complexity: 'O(n) time · O(1) space', summary: 'a ^ a = 0 and a ^ 0 = a. Every paired number wipes itself out bit-by-bit!' },
    ],
    code: {
      cpp: `int singleNumber(vector<int>& a) {
  int ans = 0;
  for (int x : a) {
    ans ^= x;
  }
  return ans;
}`,
      java: `int singleNumber(int[] a) {
  int ans = 0;
  for (int x : a) {
    ans ^= x;
  }
  return ans;
}`,
      python: `def single_number(a):
    ans = 0
    for x in a:
        ans ^= x
    return ans`,
    },
  },
  'bitmask-subsets': {
    id: 'bitmask-subsets',
    moduleId: 'basics',
    title: 'Power Set (Bitmask)',
    difficulty: 'Medium',
    tag: 'Bitmasking',
    visualizer: 'bitmask-subsets',
    defaultInput: { arr: [1, 2, 3] },
    presets: [
      { label: '[1,2,3]', value: { arr: [1, 2, 3] } },
      { label: '[10,20,30]', value: { arr: [10, 20, 30] } },
    ],
    inputType: 'array',
    intuition: [
      { stage: 'Better', title: 'Recursive Pick / Skip', complexity: 'O(n·2ⁿ) · O(n) stack', summary: 'Builds subsets via recursion tree.' },
      { stage: 'Optimal', title: 'Iterate Bitmasks 0..2ⁿ−1', complexity: 'O(n·2ⁿ) · O(1) aux', summary: 'Every bit pattern selects a unique subset cleanly in two loops — zero recursion!' },
    ],
    code: {
      cpp: `vector<vector<int>> subsets(vector<int>& a) {
  int n = a.size();
  vector<vector<int>> out;
  for (int m = 0; m < (1 << n); m++) {
    vector<int> cur;
    for (int i = 0; i < n; i++)
      if (m & (1 << i)) cur.push_back(a[i]);
    out.push_back(cur);
  }
  return out;
}`,
      java: `List<List<Integer>> subsets(int[] a) {
  int n = a.length;
  List<List<Integer>> out = new ArrayList<>();
  for (int m = 0; m < (1 << n); m++) {
    List<Integer> cur = new ArrayList<>();
    for (int i = 0; i < n; i++)
      if ((m & (1 << i)) != 0) cur.add(a[i]);
    out.add(cur);
  }
  return out;
}`,
      python: `def subsets(a):
    n, out = len(a), []
    for m in range(1 << n):
        cur = []
        for i in range(n):
            if m & (1 << i): cur.append(a[i])
        out.append(cur)
    return out`,
    },
  },
  'n-meetings': {
    id: 'n-meetings',
    moduleId: 'arrays',
    title: 'N Meetings in One Room',
    difficulty: 'Easy',
    tag: 'Greedy',
    visualizer: 'n-meetings',
    defaultInput: { str: 'classic' },
    presets: [
      { label: 'Classic 6', value: { str: 'classic' } },
      { label: 'Tight Schedule', value: { str: 'tight' } },
      { label: 'Heavy Overlap', value: { str: 'allOverlap' } },
    ],
    inputType: 'none',
    intuition: [
      { stage: 'Brute', title: 'Try all subsets of meetings', complexity: 'O(2ⁿ)', summary: 'Far too slow for 10⁵ meetings.' },
      { stage: 'Optimal', title: 'Sort by END Time Ascending', complexity: 'O(n log n) · O(1)', summary: 'Always book the earliest-finishing meeting — frees the room fastest for maximum future bookings!' },
    ],
    code: {
      cpp: `int maxMeetings(vector<pair<int,int>>& m) {
  sort(m.begin(), m.end(), [](auto& a, auto& b){ return a.second < b.second; });
  int count = 0, lastEnd = -1;
  for (auto& [s, e] : m) {
    if (s <= lastEnd) continue;
    count++;
    lastEnd = e;
  }
  return count;
}`,
      java: `int maxMeetings(int[][] m) {
  Arrays.sort(m, (a, b) -> Integer.compare(a[1], b[1]));
  int count = 0, lastEnd = -1;
  for (int[] cur : m) {
    if (cur[0] <= lastEnd) continue;
    count++;
    lastEnd = cur[1];
  }
  return count;
}`,
      python: `def max_meetings(m):
    m.sort(key=lambda x: x[1])
    count, last_end = 0, -1
    for s, e in m:
        if s <= last_end: continue
        count += 1; last_end = e
    return count`,
    },
  },
  'tree-lca': {
    id: 'tree-lca',
    moduleId: 'trees-graphs',
    title: 'Lowest Common Ancestor',
    difficulty: 'Medium',
    tag: 'Tree DFS',
    visualizer: 'tree-lca',
    defaultInput: { str: 'split' },
    presets: [
      { label: 'p=5, q=1 (Root)', value: { str: 'split' } },
      { label: 'p=6, q=2 (Mid)', value: { str: 'deep' } },
      { label: 'p=5, q=2 (Self)', value: { str: 'ancestor' } },
    ],
    inputType: 'none',
    intuition: [
      { stage: 'Better', title: 'Record Root→p & Root→q Paths', complexity: 'O(n) time · O(n) space', summary: 'Compare paths from root until they diverge.' },
      { stage: 'Optimal', title: 'Single Postorder Bubble-Up', complexity: 'O(n) time · O(H) stack', summary: 'If both left and right return non-null, current node IS the split point (LCA)!' },
    ],
    code: {
      cpp: `Node* lca(Node* r, int p, int q) {
  if (!r) return nullptr;
  if (r->val == p || r->val == q) return r;
  Node* L = lca(r->left, p, q);
  Node* R = lca(r->right, p, q);
  if (L && R) return r;
  return L ? L : R;
}`,
      java: `Node lca(Node r, int p, int q) {
  if (r == null) return null;
  if (r.val == p || r.val == q) return r;
  Node L = lca(r.left, p, q);
  Node R = lca(r.right, p, q);
  if (L != null && R != null) return r;
  return L != null ? L : R;
}`,
      python: `def lca(r, p, q):
    if not r: return None
    if r.val in (p, q): return r
    L = lca(r.left, p, q)
    R = lca(r.right, p, q)
    if L and R: return r
    return L or R`,
    },
  },
  'bst-validate': {
    id: 'bst-validate',
    moduleId: 'trees-graphs',
    title: 'Validate BST',
    difficulty: 'Medium',
    tag: 'BST Ranges',
    visualizer: 'bst-validate',
    defaultInput: { str: 'valid' },
    presets: [
      { label: 'Valid BST ✓', value: { str: 'valid' } },
      { label: 'Hidden Bug ✕', value: { str: 'invalid' } },
    ],
    inputType: 'none',
    intuition: [
      { stage: 'Brute', title: 'Check only immediate children', complexity: 'WRONG!', summary: 'Misses deep nodes violating an ancestor’s bound!' },
      { stage: 'Optimal', title: 'Pass strict (min, max) corridor', complexity: 'O(n) time · O(H) stack', summary: 'Going left tightens max = val; going right raises min = val.' },
    ],
    code: {
      cpp: `bool isValid(Node* r, long lo, long hi) {
  if (!r) return true;
  if (r->val <= lo || r->val >= hi)
    return false;
  return isValid(r->left, lo, r->val)
      && isValid(r->right, r->val, hi);
}`,
      java: `boolean isValid(Node r, long lo, long hi) {
  if (r == null) return true;
  if (r.val <= lo || r.val >= hi)
    return false;
  return isValid(r.left, lo, r.val)
      && isValid(r.right, r.val, hi);
}`,
      python: `def is_valid(r, lo, hi):
    if not r: return True
    if not (lo < r.val < hi):
        return False
    return (is_valid(r.left, lo, r.val)
        and is_valid(r.right, r.val, hi))`,
    },
  },
  'kahn-topo': {
    id: 'kahn-topo',
    moduleId: 'trees-graphs',
    title: 'Topological Sort (Kahn’s)',
    difficulty: 'Medium',
    tag: 'DAG BFS',
    visualizer: 'kahn-topo',
    defaultInput: { str: 'classic' },
    presets: [{ label: 'Course DAG', value: { str: 'classic' } }],
    inputType: 'none',
    intuition: [
      { stage: 'Optimal', title: 'BFS Indegree Peeling', complexity: 'O(V + E) · O(V)', summary: 'Start with indegree==0 nodes. Decrement neighbors on pop. If order.size() < V, a directed cycle exists!' },
    ],
    code: {
      cpp: `vector<int> topoSort(int V, vector<vector<int>>& adj) {
  queue<int> q; // push all indeg == 0
  vector<int> order;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u])
      if (--indeg[v] == 0) q.push(v);
  }
  return order;
}`,
      java: `List<Integer> topoSort(int V, List<List<Integer>> adj) {
  Queue<Integer> q = new ArrayDeque<>(); // indeg == 0
  List<Integer> order = new ArrayList<>();
  while (!q.isEmpty()) {
    int u = q.poll();
    order.add(u);
    for (int v : adj.get(u))
      if (--indeg[v] == 0) q.add(v);
  }
  return order;
}`,
      python: `def topo_sort(V, adj):
    q = deque() # push all indeg == 0
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order`,
    },
  },
  'dsu-union-find': {
    id: 'dsu-union-find',
    moduleId: 'trees-graphs',
    title: 'Disjoint Set Union (DSU)',
    difficulty: 'Medium',
    tag: 'Union-Find',
    visualizer: 'dsu-union-find',
    defaultInput: { str: 'classic' },
    presets: [{ label: '6 Nodes / 6 Ops', value: { str: 'classic' } }],
    inputType: 'none',
    intuition: [
      { stage: 'Optimal', title: 'Path Compression + Union by Rank', complexity: 'O(α(n)) ≈ O(1)', summary: 'Flattens parent chains on find() and attaches smaller trees under larger roots!' },
    ],
    code: {
      cpp: `int find(int x) {
  return p[x] == x ? x : p[x] = find(p[x]);
}
bool unite(int u, int v) {
  int ru = find(u), rv = find(v);
  if (ru == rv) return false; // cycle!
  if (rk[ru] < rk[rv]) p[ru] = rv;
  else { p[rv] = ru; if (rk[ru]==rk[rv]) rk[ru]++; }
  return true;
}`,
      java: `int find(int x) {
  return p[x] == x ? x : (p[x] = find(p[x]));
}
boolean unite(int u, int v) {
  int ru = find(u), rv = find(v);
  if (ru == rv) return false; // cycle!
  if (rk[ru] < rk[rv]) p[ru] = rv;
  else { p[rv] = ru; if (rk[ru]==rk[rv]) rk[ru]++; }
  return true;
}`,
      python: `def find(x):
    if p[x] != x: p[x] = find(p[x])
    return p[x]
def unite(u, v):
    ru, rv = find(u), find(v)
    if ru == rv: return False
    if rk[ru] < rk[rv]: p[ru] = rv
    else: p[rv] = ru; rk[ru] += (rk[ru] == rk[rv])
    return True`,
    },
  },
  'trie-ops': {
    id: 'trie-ops',
    moduleId: 'basics',
    title: 'Trie Insert / Search / Prefix',
    difficulty: 'Medium',
    tag: 'Prefix Tree',
    visualizer: 'trie-ops',
    defaultInput: { str: 'app' },
    presets: [
      { label: 'app (Exact ★)', value: { str: 'app' } },
      { label: 'ap (Prefix)', value: { str: 'ap' } },
      { label: 'apple (Exact ★)', value: { str: 'apple' } },
      { label: 'axe (Missing)', value: { str: 'axe' } },
    ],
    inputType: 'string',
    intuition: [
      { stage: 'Optimal', title: 'Shared Prefix Character Nodes', complexity: 'O(L) per query', summary: 'Lookup time depends only on word length L — never on how many words exist in the dictionary!' },
    ],
    code: {
      cpp: `bool search(Node* root, string w) {
  Node* cur = root;
  for (char c : w) {
    if (!cur->links[c - 'a'])
      return false;
    cur = cur->links[c - 'a'];
  }
  return cur->isEnd;
}`,
      java: `boolean search(Node root, String w) {
  Node cur = root;
  for (char c : w.toCharArray()) {
    if (cur.links[c - 'a'] == null)
      return false;
    cur = cur.links[c - 'a'];
  }
  return cur.isEnd;
}`,
      python: `def search(root, w):
    cur = root
    for c in w:
        if c not in cur.links:
            return False
        cur = cur.links[c]
    return cur.is_end`,
    },
  },
  'kmp-lps': {
    id: 'kmp-lps',
    moduleId: 'arrays',
    title: 'KMP Pattern Matching (LPS)',
    difficulty: 'Hard',
    tag: 'String Algo',
    visualizer: 'kmp-lps',
    defaultInput: { str: 'ababcabcabababd, ababd' },
    presets: [
      { label: 'ababd match', value: { str: 'ababcabcabababd, ababd' } },
      { label: 'abab match', value: { str: 'aabaaababac, abab' } },
      { label: 'no match', value: { str: 'abcdeabcdf, xyz' } },
    ],
    inputType: 'pair-string',
    intuition: [
      { stage: 'Brute', title: 'Restart pattern & text on mismatch', complexity: 'O(n · m)', summary: 'Re-scans characters you already matched!' },
      { stage: 'Optimal', title: 'LPS Fallback Jump Table', complexity: 'O(n + m) · O(m)', summary: 'Never rewind text pointer i! Jump j straight to lps[j − 1] reusing matched prefix=suffix!' },
    ],
    code: {
      cpp: `int kmp(string text, string pat) {
  vector<int> lps = buildLPS(pat);
  int i = 0, j = 0;
  while (i < text.size()) {
    if (text[i] == pat[j]) { i++; j++; }
    if (j == pat.size()) return i - j;
    else if (i < text.size() && text[i] != pat[j]) {
      if (j > 0) j = lps[j - 1];
      else i++;
    }
  }
  return -1;
}`,
      java: `int kmp(String text, String pat) {
  int[] lps = buildLPS(pat);
  int i = 0, j = 0;
  while (i < text.length()) {
    if (text.charAt(i) == pat.charAt(j)) { i++; j++; }
    if (j == pat.length()) return i - j;
    else if (i < text.length() && text.charAt(i) != pat.charAt(j)) {
      if (j > 0) j = lps[j - 1];
      else i++;
    }
  }
  return -1;
}`,
      python: `def kmp(text, pat):
    lps = build_lps(pat)
    i = j = 0
    while i < len(text):
        if text[i] == pat[j]:
            i += 1; j += 1
        if j == len(pat): return i - j
        elif i < len(text) and text[i] != pat[j]:
            if j > 0: j = lps[j - 1]
            else: i += 1
    return -1`,
    },
  },
};
