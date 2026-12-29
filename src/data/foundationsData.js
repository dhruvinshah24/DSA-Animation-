// Structured deep-dive lessons for the dedicated Foundations Academy page.
// Every lesson teaches: Analogy -> Interactive Lab -> Logic Breakdown -> Complexity Table -> Code (C++/Java/Python) -> Common Bugs -> Linked A2Z Practice.

export const FOUNDATION_GROUPS = [
  {
    id: 'arrays',
    label: 'Arrays & Matrices',
    items: [
      {
        id: '1d-array',
        title: '1D Arrays',
        tagline: 'Contiguous numbered boxes with O(1) teleport access',
        icon: 'Box',
        analogy: 'Imagine train cars welded bumper-to-bumper in a straight line. Because every car is the exact same width, jumping to Car #4 never walks past Cars #0–#3 — you just multiply `startAddress + (4 × carWidth)`!',
        logicSteps: [
          'Memory is allocated side-by-side in one unbroken block.',
          'Random access `arr[i]` uses simple pointer math → instant O(1) no matter if the array has 10 or 100 million items.',
          'Inserting or deleting at the FRONT forces every neighbor right/left to shift → O(n) cost.',
          'Appending to the END (dynamic vector/list) leaves everyone alone → O(1) amortized!',
        ],
        ops: [
          { op: 'Read / Write arr[i]', time: 'O(1)', space: 'O(1)', note: 'Direct address math' },
          { op: 'Search (unsorted)', time: 'O(n)', space: 'O(1)', note: 'Must scan item by item' },
          { op: 'Insert / Delete at Front', time: 'O(n)', space: 'O(1)', note: 'Shifts all neighbors' },
          { op: 'Append at End', time: 'O(1)*', space: 'O(1)', note: 'Amortized dynamic resize' },
        ],
        whenToUse: [
          'You need fast random lookups by index `i`.',
          'Cache-friendly sequential scanning or sorting.',
          'Fixed-size frequency tables (e.g., 26 letters `freq[26]`).',
        ],
        traps: [
          'Off-by-one bounds: valid indices are `0` to `n - 1`, NEVER `n`!',
          'Seeding `maxVal = 0` fails silently on all-negative arrays — always seed `arr[0]` or `INT_MIN`!',
        ],
        code: {
          cpp: `// Safe scan + reversal trick in O(1) space
int maxVal = a[0];
for (int i = 1; i < n; i++) {
  maxVal = max(maxVal, a[i]);
}
// Reverse range [l..r]
while (l < r) swap(a[l++], a[r--]);`,
          java: `// Safe scan + reversal trick in O(1) space
int maxVal = a[0];
for (int i = 1; i < n; i++) {
  maxVal = Math.max(maxVal, a[i]);
}
// Reverse range [l..r]
while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }`,
          python: `# Safe scan + reversal trick
max_val = a[0]
for x in a[1:]:
    max_val = max(max_val, x)
# Reverse range [l..r]
while l < r:
    a[l], a[r] = a[r], a[l]
    l += 1; r -= 1`,
        },
        practice: [
          { label: 'Largest Element', moduleId: 'arrays', vizId: 'largest-element' },
          { label: 'Kadane’s Max Subarray', moduleId: 'arrays', vizId: 'kadanes-algo' },
          { label: 'Dutch National Flag (0,1,2)', moduleId: 'arrays', vizId: 'dutch-national-flag' },
        ],
      },
      {
        id: '2d-spiral',
        title: '2D Arrays & Spiral Matrix',
        tagline: 'Grids, row/col bounds & peeling the 4 shrinking walls',
        icon: 'Grid3X3',
        analogy: 'Think of peeling a rectangular onion layer by layer. You place 4 chalk walls (`top`, `right`, `bottom`, `left`). Walk along a wall to collect its values, then pull that wall one step inward until the walls cross!',
        logicSteps: [
          'A 2D matrix `grid[r][c]` stores `rows × cols` elements where `r` is vertical and `c` is horizontal.',
          'Start with 4 walls enclosing the full grid: `top = 0, bottom = m-1, left = 0, right = n-1`.',
          'Cycle clockwise: RIGHT along `top` (`top++`) → DOWN along `right` (`right--`) → LEFT along `bottom` (`bottom--`) → UP along `left` (`left++`).',
          'Before walking LEFT or UP, ALWAYS re-check `if (top <= bottom)` and `if (left <= right)` so single-row or single-column leftovers aren’t double-visited!',
        ],
        ops: [
          { op: 'Access grid[r][c]', time: 'O(1)', space: 'O(1)', note: 'row * cols + col math' },
          { op: 'Spiral / Full Traversal', time: 'O(m · n)', space: 'O(1)', note: 'Visits each cell once' },
          { op: 'Rotate 90° Clockwise', time: 'O(n²)', space: 'O(1)', note: 'Transpose + reverse rows' },
          { op: 'Sorted Matrix Search', time: 'O(log(m·n))', space: 'O(1)', note: 'Treat as flattened 1D array' },
        ],
        whenToUse: [
          'Board games, image grids, mazes, and DP state tables.',
          'Layer-by-layer peeling or boundary simulation problems.',
        ],
        traps: [
          'Forgetting the `if (top <= bottom)` / `if (left <= right)` guard — causes duplicate cells on rectangular matrices like `3 × 4`!',
          'Swapping `m` (rows) and `n` (cols) when computing bounds.',
        ],
        code: {
          cpp: `int top = 0, bottom = m - 1, left = 0, right = n - 1;
while (top <= bottom && left <= right) {
  for (int c = left; c <= right; c++) ans.push_back(g[top][c]);
  top++;
  for (int r = top; r <= bottom; r++) ans.push_back(g[r][right]);
  right--;
  if (top <= bottom) {
    for (int c = right; c >= left; c--) ans.push_back(g[bottom][c]);
    bottom--;
  }
  if (left <= right) {
    for (int r = bottom; r >= top; r--) ans.push_back(g[r][left]);
    left++;
  }
}`,
          java: `int top = 0, bottom = m - 1, left = 0, right = n - 1;
while (top <= bottom && left <= right) {
  for (int c = left; c <= right; c++) ans.add(g[top][c]);
  top++;
  for (int r = top; r <= bottom; r++) ans.add(g[r][right]);
  right--;
  if (top <= bottom) {
    for (int c = right; c >= left; c--) ans.add(g[bottom][c]);
    bottom--;
  }
  if (left <= right) {
    for (int r = bottom; r >= top; r--) ans.add(g[r][left]);
    left++;
  }
}`,
          python: `top, bottom, left, right = 0, m - 1, 0, n - 1
while top <= bottom and left <= right:
    for c in range(left, right + 1): ans.append(g[top][c])
    top += 1
    for r in range(top, bottom + 1): ans.append(g[r][right])
    right -= 1
    if top <= bottom:
        for c in range(right, left - 1, -1): ans.append(g[bottom][c])
        bottom -= 1
    if left <= right:
        for r in range(bottom, top - 1, -1): ans.append(g[r][left])
        left += 1`,
        },
        practice: [
          { label: 'Jump to Step 3 (Matrix)', sheetStep: 'step-3' },
          { label: 'BS on 2D Arrays (Step 4)', sheetStep: 'step-4' },
        ],
      },
    ],
  },
  {
    id: 'patterns',
    label: 'Core Algorithmic Patterns',
    items: [
      {
        id: 'two-pointers',
        title: 'Two Pointers',
        tagline: 'Two coordinated scouts turning O(n²) pairs into O(n)',
        icon: 'ArrowLeftRight',
        analogy: 'Two runners on a sorted track: one starts at the smallest number (L), one at the biggest (R). If their combined score is too small, ONLY moving L right can raise it. Too big? ONLY moving R left can lower it!',
        logicSteps: [
          'Opposite-End Mode: Use on sorted arrays / palindromes. Start `l = 0, r = n - 1` and squeeze inward.',
          'Slow-Fast Mode: Both start at `0`. `fast` scouts every item; `slow` only advances to lock in valid items (move zeros, remove duplicates).',
          'At each step, prove mathematically why moving one pointer NEVER skips the true optimal answer.',
        ],
        ops: [
          { op: 'Pair Sum (Sorted)', time: 'O(n)', space: 'O(1)', note: 'Single inward squeeze' },
          { op: '3Sum (Fixed + 2P)', time: 'O(n²)', space: 'O(1)', note: 'Fixes i, runs 2P inside' },
          { op: 'Remove Duplicates', time: 'O(n)', space: 'O(1)', note: 'Slow & fast same dir' },
          { op: 'Reverse Array / Palindrome', time: 'O(n)', space: 'O(1)', note: 'Swap & step inward' },
        ],
        whenToUse: [
          'Sorted array asking for a pair/triplet summing to a target.',
          'In-place array partitioning or filtering with O(1) extra space.',
          'Palindrome checking or Trapping Rainwater.',
        ],
        traps: [
          'Applying opposite-end pointers to an UNSORTED array breaks the elimination logic!',
          'In 3Sum/4Sum, always skip consecutive duplicate values so you never emit repeated triplets.',
        ],
        code: {
          cpp: `int l = 0, r = n - 1;
while (l < r) {
  int sum = a[l] + a[r];
  if (sum == target) return {l, r};
  if (sum < target) l++;
  else r--;
}
return {-1, -1};`,
          java: `int l = 0, r = n - 1;
while (l < r) {
  int sum = a[l] + a[r];
  if (sum == target) return new int[]{l, r};
  if (sum < target) l++;
  else r--;
}
return new int[]{-1, -1};`,
          python: `l, r = 0, len(a) - 1
while l < r:
    s = a[l] + a[r]
    if s == target:
        return [l, r]
    if s < target:
        l += 1
    else:
        r -= 1
return [-1, -1]`,
        },
        practice: [
          { label: 'Two Sum (Hash)', moduleId: 'arrays', vizId: 'two-sum' },
          { label: 'Sort 0s, 1s & 2s (3-Ptr)', moduleId: 'arrays', vizId: 'dutch-national-flag' },
          { label: 'All Step 10 Problems', sheetStep: 'step-10' },
        ],
      },
      {
        id: 'sliding-window',
        title: 'Sliding Window',
        tagline: 'An elastic camera frame updating in O(1) per slide',
        icon: 'ScanLine',
        analogy: 'Instead of taking a brand-new photo of the entire street every second, slide your rectangular camera frame one notch right: subtract the ONE person leaving on the left, add the ONE person entering on the right!',
        logicSteps: [
          'Fixed Window (size K): Compute first K items once. Then loop `r = K..n-1`, doing `sum += a[r] - a[r-K]`.',
          'Variable Window: Expand `r` freely to grow the window. Whenever your rule breaks (e.g., duplicate char or sum > K), shrink `l` inside a `while` loop until valid again.',
          'Exact-K Subarray Magic: `Exactly(K) = AtMost(K) - AtMost(K - 1)`!',
        ],
        ops: [
          { op: 'Fixed Window Max Sum', time: 'O(n)', space: 'O(1)', note: 'Reuses previous sum' },
          { op: 'Longest Unique Substr', time: 'O(n)', space: 'O(Σ)', note: 'Last-seen jump map' },
          { op: 'Min Window Substring', time: 'O(n)', space: 'O(Σ)', note: 'Expand then shrink' },
          { op: 'Sliding Window Max', time: 'O(n)', space: 'O(k)', note: 'Monotonic deque' },
        ],
        whenToUse: [
          'Problem asks for a contiguous subarray or substring.',
          'Phrases like "longest / shortest / count with at most K".',
        ],
        traps: [
          'Sum-based shrinking FAILS with negative numbers — switch to Prefix Sum + Hash Map!',
          'Make sure `l` only ever moves forward (monotonic) to keep runtime truly O(n).',
        ],
        code: {
          cpp: `int l = 0, best = 0;
for (int r = 0; r < n; r++) {
  add(a[r]);
  while (!isValid()) {
    remove(a[l++]);
  }
  best = max(best, r - l + 1);
}`,
          java: `int l = 0, best = 0;
for (int r = 0; r < n; r++) {
  add(a[r]);
  while (!isValid()) {
    remove(a[l++]);
  }
  best = Math.max(best, r - l + 1);
}`,
          python: `l = best = 0
for r in range(len(a)):
    add(a[r])
    while not is_valid():
        remove(a[l])
        l += 1
    best = max(best, r - l + 1)`,
        },
        practice: [
          { label: 'Longest Unique Substring', moduleId: 'arrays', vizId: 'longest-unique-substr' },
          { label: 'Step 10 Sheet Problems', sheetStep: 'step-10' },
        ],
      },
      {
        id: 'sorting-basics',
        title: 'Sorting Techniques',
        tagline: 'Compare all 5 algorithms side-by-side in Race Mode',
        icon: 'BarChart3',
        analogy: 'Bubble pushes loud neighbors right. Selection hunts for the smallest card each round. Insertion slides each new card into place. Merge divides & zips cleanly. Quick picks a pivot and partitions in-place!',
        logicSteps: [
          'Learn O(n²) sorts first to master swapping, invariants, and early-exit optimization.',
          'Merge Sort splits to single elements (`log n` levels) and zips sorted halves in O(n) per level → guaranteed O(n log n)!',
          'Quick Sort picks a pivot and puts smaller items left, bigger right — blazing fast in-place O(n log n) average!',
        ],
        ops: [
          { op: 'Bubble / Selection', time: 'O(n²)', space: 'O(1)', note: 'Great for learning' },
          { op: 'Insertion (nearly sorted)', time: 'O(n)', space: 'O(1)', note: 'Adaptive & stable' },
          { op: 'Merge Sort', time: 'O(n log n)', space: 'O(n)', note: 'Stable, counts inversions' },
          { op: 'Quick Sort (avg)', time: 'O(n log n)', space: 'O(log n)', note: 'Fastest in-place' },
        ],
        whenToUse: [
          'Sorting enables Two Pointers, Binary Search, Interval Merging, and Greedy!',
          'Use Merge Sort logic whenever counting cross-pairs (Inversions, Reverse Pairs).',
        ],
        traps: [
          'Quick Sort drops to O(n²) on already-sorted input if you pick a naive fixed pivot without randomizing.',
        ],
        code: {
          cpp: `// Built-in custom comparator sorting (O(n log n))
sort(intervals.begin(), intervals.end(),
  [](const auto& a, const auto& b) {
    return a[1] < b[1]; // sort by end time
  });`,
          java: `// Built-in custom comparator sorting (O(n log n))
Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));`,
          python: `# Built-in Timsort (O(n log n), stable)
intervals.sort(key=lambda x: x[1])`,
        },
        practice: [
          { label: 'Bubble Sort Viz', moduleId: 'sorting', vizId: 'bubble-sort' },
          { label: 'Merge Sort Viz', moduleId: 'sorting', vizId: 'merge-sort' },
          { label: 'Quick Sort Viz', moduleId: 'sorting', vizId: 'quick-sort' },
        ],
      },
      {
        id: 'binary-search',
        title: 'Binary Search',
        tagline: 'Cut the search universe in half on every single guess',
        icon: 'Search',
        analogy: 'Guessing a secret number between 1 and 64? Checking 1, 2, 3 takes 64 tries. Guessing the exact middle throws away 32 numbers instantly — even 1 BILLION numbers take at most 30 guesses!',
        logicSteps: [
          'Check monotonicity: sorted array OR monotonic true/false answers (`F F F T T T`).',
          'Compute `mid = lo + (hi - lo) / 2` to prevent integer overflow.',
          'For bounds / answers, save `ans = mid` whenever valid, then squeeze left (`hi = mid - 1`) to minimize or right (`lo = mid + 1`) to maximize!',
        ],
        ops: [
          { op: 'Standard Lookup', time: 'O(log n)', space: 'O(1)', note: '30 steps for 1B items' },
          { op: 'Lower / Upper Bound', time: 'O(log n)', space: 'O(1)', note: 'Pins exact boundary' },
          { op: 'Rotated Sorted Search', time: 'O(log n)', space: 'O(1)', note: 'Check sorted half first' },
          { op: 'BS on Answers', time: 'O(n log M)', space: 'O(1)', note: 'Binary search × predicate' },
        ],
        whenToUse: [
          'Input is sorted or rotated-sorted and asks for O(log n).',
          '"Minimize the maximum" or "Maximize the minimum" optimization problems!',
        ],
        traps: [
          'Avoid infinite loops — stick to closed `[lo, hi]` with `lo = mid + 1` and `hi = mid - 1`!',
        ],
        code: {
          cpp: `int lo = 0, hi = n - 1, ans = n;
while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (a[mid] >= target) { ans = mid; hi = mid - 1; }
  else lo = mid + 1;
}
return ans;`,
          java: `int lo = 0, hi = n - 1, ans = n;
while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (a[mid] >= target) { ans = mid; hi = mid - 1; }
  else lo = mid + 1;
}
return ans;`,
          python: `lo, hi, ans = 0, len(a) - 1, len(a)
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if a[mid] >= target:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
return ans`,
        },
        practice: [
          { label: 'Standard BS Viz', moduleId: 'binary-search', vizId: 'standard-bs' },
          { label: 'Koko Eating Bananas', moduleId: 'binary-search', vizId: 'koko-bananas' },
          { label: 'Rotated Array BS', moduleId: 'binary-search', vizId: 'rotated-bs' },
        ],
      },
    ],
  },
  {
    id: 'structures',
    label: 'Linear Data Structures',
    items: [
      {
        id: 'linked-list',
        title: 'Linked List',
        tagline: 'Nodes chained by sticky-note pointers in memory',
        icon: 'Link2',
        analogy: 'A treasure hunt! Each clue holds a value plus the address of the next clue. Unlike arrays, nodes can sit anywhere in RAM — inserting at the front only re-ties ONE arrow in O(1)!',
        logicSteps: [
          'Every node contains `{ data, next }` (and `prev` in a Doubly Linked List).',
          'To avoid head edge-cases, create a `dummy` node before `head` and return `dummy.next`.',
          'Before overwriting `curr.next`, ALWAYS stash `nextNode = curr.next` first!',
          'Use Tortoise (`+1`) & Hare (`+2`) for finding the middle or detecting cycles in O(1) space.',
        ],
        ops: [
          { op: 'Insert / Delete at Head', time: 'O(1)', space: 'O(1)', note: 'Just rewire head' },
          { op: 'Access kth Node', time: 'O(k)', space: 'O(1)', note: 'Must walk clue by clue' },
          { op: 'Reverse List', time: 'O(n)', space: 'O(1)', note: 'Flip arrows in-place' },
          { op: 'Cycle Detection', time: 'O(n)', space: 'O(1)', note: 'Slow & fast runners' },
        ],
        whenToUse: [
          'Frequent O(1) front/middle insertions and deletions with node reference.',
          'LRU Cache implementation (Doubly LL + Hash Map).',
        ],
        traps: [
          'Forgetting `while (fast && fast->next)` crashes with NullPointerException!',
          'Rewiring `curr.next` before saving the rest loses half your list forever.',
        ],
        code: {
          cpp: `Node *prev = nullptr, *curr = head;
while (curr != nullptr) {
  Node* nextNode = curr->next;
  curr->next = prev;
  prev = curr;
  curr = nextNode;
}
return prev;`,
          java: `Node prev = null, curr = head;
while (curr != null) {
  Node nextNode = curr.next;
  curr.next = prev;
  prev = curr;
  curr = nextNode;
}
return prev;`,
          python: `prev, curr = None, head
while curr:
    next_node = curr.next
    curr.next = prev
    prev = curr
    curr = next_node
return prev`,
        },
        practice: [
          { label: 'Reverse LL Viz', moduleId: 'linked-lists', vizId: 'reverse-ll' },
          { label: 'Cycle Detection Viz', moduleId: 'linked-lists', vizId: 'detect-cycle-ll' },
          { label: 'All Step 6 Problems', sheetStep: 'step-6' },
        ],
      },
      {
        id: 'stack',
        title: 'Stack (LIFO)',
        tagline: 'Last-In, First-Out — pancakes, Undo & Monotonic magic',
        icon: 'Layers',
        analogy: 'A stack of pancakes! You can only add a fresh pancake on top and eat from the top. That single rule powers Ctrl+Z Undo, browser Back buttons, matching brackets, and function call memory!',
        logicSteps: [
          'Operations happen strictly at ONE end (`top`): `push`, `pop`, and `peek` are all O(1).',
          'Nested Matching: Push openers `([{`, pop & verify when a closer `)]}` arrives.',
          'Monotonic Stack: Pop elements that are permanently shadowed by today’s value to solve Next Greater Element & Histogram Area in O(n)!',
        ],
        ops: [
          { op: 'Push / Pop / Peek', time: 'O(1)', space: 'O(1)', note: 'Top of stack only' },
          { op: 'Valid Parentheses', time: 'O(n)', space: 'O(n)', note: 'Match latest opener' },
          { op: 'Next Greater Element', time: 'O(n)', space: 'O(n)', note: 'Monotonic decreasing' },
          { op: 'Search Middle', time: 'O(n)', space: 'O(1)', note: 'Not meant for lookups' },
        ],
        whenToUse: [
          'Matching nested pairs, expression parsing, or undo histories.',
          '"Next Greater / Previous Smaller" range queries in O(n).',
        ],
        traps: [
          'Calling `pop()` or `top()` on an empty stack — ALWAYS guard `if (!st.empty())` first!',
        ],
        code: {
          cpp: `stack<int> st;
for (int i = n - 1; i >= 0; i--) {
  while (!st.empty() && st.top() <= a[i]) st.pop();
  ans[i] = st.empty() ? -1 : st.top();
  st.push(a[i]);
}`,
          java: `Deque<Integer> st = new ArrayDeque<>();
for (int i = n - 1; i >= 0; i--) {
  while (!st.isEmpty() && st.peek() <= a[i]) st.pop();
  ans[i] = st.isEmpty() ? -1 : st.peek();
  st.push(a[i]);
}`,
          python: `st = []
for i in range(n - 1, -1, -1):
    while st and st[-1] <= a[i]:
        st.pop()
    ans[i] = st[-1] if st else -1
    st.append(a[i])`,
        },
        practice: [
          { label: 'Valid Parentheses Viz', moduleId: 'stacks-queues', vizId: 'valid-parentheses' },
          { label: 'Next Greater Element', moduleId: 'stacks-queues', vizId: 'next-greater-element' },
          { label: 'All Step 9 Problems', sheetStep: 'step-9' },
        ],
      },
      {
        id: 'queue',
        title: 'Queue (FIFO)',
        tagline: 'First-In, First-Out — fair lines & BFS wave expansion',
        icon: 'ArrowRight',
        analogy: 'A coffee shop line! New customers join at the REAR; the barista serves strictly from the FRONT. Fair order guarantees BFS hits every distance-1 node before distance-2!',
        logicSteps: [
          'Enqueue adds to the REAR; Dequeue removes from the FRONT — both O(1).',
          'Use a Deque (double-ended queue) when you need O(1) push/pop at BOTH ends (Sliding Window Maximum!).',
          'In BFS, ALWAYS mark a node visited WHEN enqueueing it, never wait until popping.',
        ],
        ops: [
          { op: 'Enqueue (Rear)', time: 'O(1)', space: 'O(1)', note: 'Join back of line' },
          { op: 'Dequeue (Front)', time: 'O(1)', space: 'O(1)', note: 'Serve front of line' },
          { op: 'Peek Front', time: 'O(1)', space: 'O(1)', note: 'Check who is next' },
          { op: 'BFS Level Wave', time: 'O(V + E)', space: 'O(V)', note: 'Guaranteed shortest hop' },
        ],
        whenToUse: [
          'Breadth-First Search (shortest unweighted path, Rotten Oranges, Level Order).',
          'Task scheduling, buffers, and stream processing.',
        ],
        traps: [
          'In Python, NEVER use `list.pop(0)` — that shifts everything in O(n)! Always use `collections.deque.popleft()`.',
        ],
        code: {
          cpp: `queue<int> q;
q.push(start); vis[start] = true;
while (!q.empty()) {
  int u = q.front(); q.pop();
  for (int v : adj[u]) {
    if (!vis[v]) { vis[v] = true; q.push(v); }
  }
}`,
          java: `Queue<Integer> q = new ArrayDeque<>();
q.add(start); vis[start] = true;
while (!q.isEmpty()) {
  int u = q.poll();
  for (int v : adj.get(u)) {
    if (!vis[v]) { vis[v] = true; q.add(v); }
  }
}`,
          python: `from collections import deque
q = deque([start])
vis[start] = True
while q:
    u = q.popleft()
    for v in adj[u]:
        if not vis[v]:
            vis[v] = True
            q.append(v)`,
        },
        practice: [
          { label: 'BFS Level Order Viz', moduleId: 'trees-graphs', vizId: 'tree-bfs' },
          { label: 'LRU Cache Viz', moduleId: 'stacks-queues', vizId: 'lru-cache' },
        ],
      },
    ],
  },
  {
    id: 'paradigms',
    label: 'Problem-Solving Paradigms',
    items: [
      {
        id: 'recursion',
        title: 'Recursion & Call Stack',
        tagline: 'Solve a giant problem by solving one smaller copy of itself',
        icon: 'GitBranch',
        analogy: 'Standing between two mirrors, OR opening Russian nesting dolls! You open smaller dolls until you hit the tiny solid doll (BASE CASE), then close them back up carrying your answer upward.',
        logicSteps: [
          'Every recursive function needs TWO parts: a **Base Case** (stops infinite calls) and a **Recursive Case** (shrinks the problem).',
          'Winding Phase: Each call pauses and gets pushed onto the Call Stack until the base case hits.',
          'Unwinding Phase: Frames pop off in reverse (LIFO), combining results back to the original caller.',
          'Space complexity equals the maximum Call Stack depth (e.g., O(n) for linear, O(H) for trees)!',
        ],
        ops: [
          { op: 'Linear Recursion', time: 'O(n)', space: 'O(n)', note: 'Stack depth = n' },
          { op: 'Divide & Conquer', time: 'O(n log n)', space: 'O(log n)', note: 'Halves input each level' },
          { op: 'Pick / Skip (no memo)', time: 'O(2ⁿ)', space: 'O(n)', note: 'Doubles every step' },
        ],
        whenToUse: [
          'Trees, graphs, divide-and-conquer, and any problem naturally defined in terms of smaller copies.',
        ],
        traps: [
          'Missing or unreachable base case causes **Stack Overflow**!',
          'Recomputing identical subproblems silently creates O(2ⁿ) runtime — add Memoization (DP)!',
        ],
        code: {
          cpp: `int factorial(int n) {
  if (n <= 1) return 1;        // Base case
  return n * factorial(n - 1); // Recursive step
}`,
          java: `int factorial(int n) {
  if (n <= 1) return 1;        // Base case
  return n * factorial(n - 1); // Recursive step
}`,
          python: `def factorial(n):
    if n <= 1:
        return 1               # Base case
    return n * factorial(n - 1) # Recursive step`,
        },
        practice: [
          { label: 'Step 1.4 Basic Recursion', sheetStep: 'step-1' },
          { label: 'Step 7 Pattern Recursion', sheetStep: 'step-7' },
        ],
      },
      {
        id: 'backtracking',
        title: 'Backtracking',
        tagline: 'Choose → Explore → Hit a Wall → Undo & Try Next!',
        icon: 'Undo2',
        analogy: 'Walking a maze with a spool of yarn! Mark each cell as you walk in. If you hit a dead end, erase your footprint, step backward to the last junction, and try the next doorway!',
        logicSteps: [
          '1. **Choose**: Make one valid move (push element to path, place Queen, mark cell visited).',
          '2. **Explore**: Recurse deeper to solve the remaining subproblem.',
          '3. **Undo (Backtrack)**: Reverse your choice so the next sibling branch sees a completely clean state!',
          'Add **Pruning**: Stop exploring a branch the instant it violates a constraint (massive speedup!).',
        ],
        ops: [
          { op: 'Subsets (Power Set)', time: 'O(n · 2ⁿ)', space: 'O(n)', note: 'Pick or skip each item' },
          { op: 'Permutations', time: 'O(n · n!)', space: 'O(n)', note: 'Try every unused item' },
          { op: 'N-Queens / Sudoku', time: 'Exp (pruned)', space: 'O(n)', note: 'Early constraint cutoff' },
        ],
        whenToUse: [
          '"Generate ALL valid combinations / subsets / permutations / paths."',
          'Constraint-satisfaction puzzles (N-Queens, Sudoku, Word Search, Rat in a Maze).',
        ],
        traps: [
          'Forgetting the UNDO step leaves ghost data corrupting every future branch!',
          'Copying huge arrays at every node — pass by reference and mutate+undo instead.',
        ],
        code: {
          cpp: `void solve(int idx, vector<int>& path) {
  if (idx == n) { ans.push_back(path); return; }
  path.push_back(nums[idx]);   // 1. Choose
  solve(idx + 1, path);        // 2. Explore
  path.pop_back();             // 3. Undo (Backtrack!)
  solve(idx + 1, path);        // Try skip branch
}`,
          java: `void solve(int idx, List<Integer> path) {
  if (idx == n) { ans.add(new ArrayList<>(path)); return; }
  path.add(nums[idx]);         // 1. Choose
  solve(idx + 1, path);        // 2. Explore
  path.remove(path.size()-1);  // 3. Undo (Backtrack!)
  solve(idx + 1, path);        // Try skip branch
}`,
          python: `def solve(idx, path):
    if idx == len(nums):
        ans.append(path[:])
        return
    path.append(nums[idx])     # 1. Choose
    solve(idx + 1, path)       # 2. Explore
    path.pop()                 # 3. Undo (Backtrack!)
    solve(idx + 1, path)       # Try skip branch`,
        },
        practice: [
          { label: 'Step 7 Backtracking Suite', sheetStep: 'step-7' },
        ],
      },
      {
        id: 'greedy',
        title: 'Greedy Algorithms',
        tagline: 'Take the provably best immediate choice at every step',
        icon: 'Zap',
        analogy: 'Booking the most meetings in one conference room? Never pick the shortest meeting or the earliest start — always pick the meeting that **finishes earliest**, leaving maximum free room time for everyone else!',
        logicSteps: [
          'Find the **sorting criterion** that reveals the best local choice (end time, value/weight ratio, smallest requirement).',
          'Sort once in O(n log n), then sweep linearly committing to every valid option.',
          'Always test with a quick **counterexample**: if Greedy misses a combo (like coins `[1, 3, 4]` summing to `6`), switch to Dynamic Programming!',
        ],
        ops: [
          { op: 'N Meetings / Intervals', time: 'O(n log n)', space: 'O(1)', note: 'Sort by END time!' },
          { op: 'Jump Game I / II', time: 'O(n)', space: 'O(1)', note: 'Track farthest reach' },
          { op: 'Fractional Knapsack', time: 'O(n log n)', space: 'O(1)', note: 'Sort by val/wt ratio' },
          { op: '0/1 Knapsack', time: 'Fails!', space: '—', note: 'Must use DP instead!' },
        ],
        whenToUse: [
          'Scheduling / non-overlapping intervals / resource allocation.',
          'You can prove via an "exchange argument" that a local win never blocks the global win.',
        ],
        traps: [
          'Sorting meetings by START time fails — always sort by END time!',
          'Using Greedy on 0/1 Knapsack or arbitrary Coin Change gives WRONG answers — those need DP!',
        ],
        code: {
          cpp: `// Activity Selection / N Meetings
sort(m.begin(), m.end(),
  [](auto& a, auto& b){ return a.end < b.end; });
int count = 0, lastEnd = INT_MIN;
for (auto& x : m) {
  if (x.start >= lastEnd) {
    count++;
    lastEnd = x.end;
  }
}`,
          java: `Arrays.sort(m, (a, b) -> Integer.compare(a.end, b.end));
int count = 0, lastEnd = Integer.MIN_VALUE;
for (Meeting x : m) {
  if (x.start >= lastEnd) {
    count++;
    lastEnd = x.end;
  }
}`,
          python: `m.sort(key=lambda x: x[1]) # sort by end time
count, last_end = 0, float('-inf')
for start, end in m:
    if start >= last_end:
        count += 1
        last_end = end`,
        },
        practice: [
          { label: 'All Step 12 Greedy Problems', sheetStep: 'step-12' },
        ],
      },
      {
        id: 'n-queens',
        title: 'N-Queens (Backtracking)',
        tagline: 'Watch real attack rays & smart undo on a 4×4 chessboard',
        icon: 'Crown',
        analogy: 'Place 4 queens on a chessboard so nobody can capture anyone else! Try row by row. If a square is under attack (rose glow), skip it instantly. If a future row gets stuck, pick up the last queen and move her one square right!',
        logicSteps: [
          'Go row by row (0 → N−1) so two queens can NEVER share the same row.',
          'Track occupied columns plus two diagonal IDs: `(row - col)` and `(row + col)` for instant O(1) conflict checks!',
          'Place Queen → recurse to `row + 1` → if no solution works downstream, REMOVE Queen (Undo!) and try the next column.',
          'The instant `row == N`, every queen is safe — save the board!',
        ],
        ops: [
          { op: 'Conflict Check (Arrays)', time: 'O(1)', space: 'O(n)', note: 'col, r-c, r+c flags' },
          { op: 'Full Search (Pruned)', time: 'O(n!)', space: 'O(n²)', note: 'Cuts huge dead trees' },
        ],
        whenToUse: [
          'Constraint-satisfaction puzzles: N-Queens, Sudoku Solver, M-Coloring.',
        ],
        traps: [
          'Checking attacks by looping the whole board every time slows things down — use `(r - c + n - 1)` & `(r + c)` boolean arrays!',
        ],
        code: {
          cpp: `void solve(int r) {
  if (r == n) { ans.push_back(board); return; }
  for (int c = 0; c < n; c++) {
    if (col[c] || d1[r+c] || d2[r-c+n-1]) continue;
    col[c] = d1[r+c] = d2[r-c+n-1] = 1;
    board[r][c] = 'Q';
    solve(r + 1);
    board[r][c] = '.'; // Undo!
    col[c] = d1[r+c] = d2[r-c+n-1] = 0;
  }
}`,
          java: `void solve(int r) {
  if (r == n) { ans.add(copy(board)); return; }
  for (int c = 0; c < n; c++) {
    if (col[c] || d1[r+c] || d2[r-c+n-1]) continue;
    col[c] = d1[r+c] = d2[r-c+n-1] = true;
    board[r][c] = 'Q';
    solve(r + 1);
    board[r][c] = '.'; // Undo!
    col[c] = d1[r+c] = d2[r-c+n-1] = false;
  }
}`,
          python: `def solve(r):
    if r == n:
        ans.append([''.join(row) for row in board])
        return
    for c in range(n):
        if c in cols or (r+c) in d1 or (r-c) in d2:
            continue
        cols.add(c); d1.add(r+c); d2.add(r-c)
        board[r][c] = 'Q'
        solve(r + 1)
        board[r][c] = '.'  # Undo!
        cols.remove(c); d1.remove(r+c); d2.remove(r-c)`,
        },
        practice: [
          { label: 'Step 7 Hard Combos', sheetStep: 'step-7' },
        ],
      },
      {
        id: 'dp-memo-tree',
        title: 'Dynamic Programming (Cache)',
        tagline: 'See O(2ⁿ) explode — then turn ON memory for instant O(n)!',
        icon: 'Sparkles',
        analogy: 'Imagine someone asks you "What is 1 + 1 + 1 + 1 + 1?" You count to 5. Then they add one more "+ 1" and ask again. You don’t recount from 1 — you remember 5 and say 6! That memory notebook IS Dynamic Programming.',
        logicSteps: [
          'Spot **Overlapping Subproblems**: Naive recursion solves `F(3)` and `F(2)` over and over.',
          '**Memoization (Top-Down)**: Keep the recursive function, add `if (dp[n] != -1) return dp[n];`.',
          '**Tabulation (Bottom-Up)**: Fill a loop `dp[0], dp[1], ..., dp[n]` without any recursion stack!',
          '**Space Optimize**: If `dp[i]` only reads the last 2 values, replace the entire array with `prev2` and `prev1` → O(1) space!',
        ],
        ops: [
          { op: 'Plain Recursion', time: 'O(2ⁿ)', space: 'O(n)', note: '331M calls for F(40)!' },
          { op: 'Memoization', time: 'O(n)', space: 'O(n)', note: '41 calls for F(40)!' },
          { op: 'Tabulation + Space Opt', time: 'O(n)', space: 'O(1)', note: 'Ultimate interview flex' },
        ],
        whenToUse: [
          '"Count number of ways", "Minimum/Maximum cost", or Pick/Skip choices that repeat.',
        ],
        traps: [
          'Never skip defining your DP state in plain English FIRST (`dp[i]` means ...).',
        ],
        code: {
          cpp: `// Space-optimized O(n) time, O(1) space
int prev2 = 1, prev1 = 1;
for (int i = 2; i <= n; i++) {
  int cur = prev1 + prev2;
  prev2 = prev1;
  prev1 = cur;
}
return prev1;`,
          java: `int prev2 = 1, prev1 = 1;
for (int i = 2; i <= n; i++) {
  int cur = prev1 + prev2;
  prev2 = prev1;
  prev1 = cur;
}
return prev1;`,
          python: `prev2, prev1 = 1, 1
for _ in range(2, n + 1):
    prev2, prev1 = prev1, prev1 + prev2
return prev1`,
        },
        practice: [
          { label: 'Climbing Stairs DP', moduleId: 'dp', vizId: 'climbing-stairs' },
          { label: '0/1 Knapsack 2D Grid', moduleId: 'dp', vizId: 'knapsack-01' },
          { label: 'All Step 16 DP Problems', sheetStep: 'step-16' },
        ],
      },
      {
        id: 'bit-manipulation',
        title: 'Bit Manipulation',
        tagline: 'Interactive 8-bit light switches & hardware-speed XOR tricks',
        icon: 'Binary',
        analogy: 'Computers don’t see numbers like 12 — they see a row of tiny light switches (`00001100` = `8 + 4`). Flipping switches takes 1 billionth of a second! And XOR (`^`) is magic eraser ink: anything XOR’d with itself vanishes to 0.',
        logicSteps: [
          'Check bit `i`: `(n & (1 << i)) != 0`.',
          'Power of 2 test: `n > 0 && (n & (n - 1)) == 0` (only ONE light switch is ON!).',
          'Clear rightmost 1-bit: `n = n & (n - 1)` — loop to count set bits in O(set bits)!',
          'Single lonely number: XOR every element in the array — duplicates cancel (`a ^ a = 0`)!',
        ],
        ops: [
          { op: 'Check / Flip Bit', time: 'O(1)', space: 'O(1)', note: 'Single CPU instruction' },
          { op: 'Power of 2 Check', time: 'O(1)', space: 'O(1)', note: 'n & (n-1) == 0' },
          { op: 'Count Set Bits', time: 'O(set bits)', space: 'O(1)', note: 'Brian Kernighan trick' },
          { op: 'Multiply / Divide by 2', time: 'O(1)', space: 'O(1)', note: 'n << 1 / n >> 1' },
        ],
        whenToUse: [
          'O(1) space duplicate cancellation (XOR).',
          'Compact subset generation using bitmasks `0..(1<<n)-1`.',
        ],
        traps: [
          'Check `n > 0` before running the Power of 2 check — `0 & -1 == 0` is a false positive!',
          'Watch operator precedence: wrap bitwise ops in parentheses (`(n & 1) == 0`).',
        ],
        code: {
          cpp: `int countSetBits(int n) {
  int cnt = 0;
  while (n > 0) {
    n &= (n - 1); // clears rightmost 1-bit
    cnt++;
  }
  return cnt;
}`,
          java: `int countSetBits(int n) {
  int cnt = 0;
  while (n > 0) {
    n &= (n - 1); // clears rightmost 1-bit
    cnt++;
  }
  return cnt;
}`,
          python: `def count_set_bits(n):
    cnt = 0
    while n > 0:
        n &= (n - 1)  # clears rightmost 1-bit
        cnt += 1
    return cnt`,
        },
        practice: [
          { label: 'Step 8 Bit Manipulation', sheetStep: 'step-8' },
        ],
      },
      {
        id: 'trie-prefix',
        title: 'Tries (Prefix Tree)',
        tagline: 'Live autocomplete sharing prefixes in O(word length)!',
        icon: 'FolderTree',
        analogy: 'Like Google Search autocomplete! Instead of storing "app", "apple", and "apt" as 3 separate entries, store `a → p` ONCE as a shared hallway and branch only where words actually differ!',
        logicSteps: [
          'Each TrieNode holds `children[26]` (one door per letter `a`–`z`) + `isEnd` boolean flag.',
          'Insert: Walk character by character, creating a child node only when the doorway doesn’t exist yet. Mark `isEnd = true` at the final letter.',
          'StartsWith: Walk the prefix letters — if every door exists, return `true` in O(prefix length) regardless of dictionary size!',
        ],
        ops: [
          { op: 'Insert Word', time: 'O(L)', space: 'O(L)', note: 'L = word length' },
          { op: 'Exact Search', time: 'O(L)', space: 'O(1)', note: 'Checks isEnd flag' },
          { op: 'Prefix StartsWith', time: 'O(P)', space: 'O(1)', note: 'Independent of N words!' },
          { op: 'Max XOR Pair (Bitwise)', time: 'O(n · 32)', space: 'O(n)', note: 'Binary 0/1 Trie' },
        ],
        whenToUse: [
          'Autocomplete, spell-checkers, prefix counting, and Word Search II.',
          'Maximum XOR pair problems using a 2-branch (0/1) Bitwise Trie!',
        ],
        traps: [
          'Forgetting `isEnd = true` makes `"app"` falsely match as a full word when only `"apple"` was inserted!',
        ],
        code: {
          cpp: `struct Node {
  Node* links[26] = {};
  bool isEnd = false;
};
void insert(Node* root, string word) {
  Node* cur = root;
  for (char c : word) {
    if (!cur->links[c - 'a']) cur->links[c - 'a'] = new Node();
    cur = cur->links[c - 'a'];
  }
  cur->isEnd = true;
}`,
          java: `class Node {
  Node[] links = new Node[26];
  boolean isEnd = false;
}
void insert(Node root, String word) {
  Node cur = root;
  for (char c : word.toCharArray()) {
    if (cur.links[c - 'a'] == null) cur.links[c - 'a'] = new Node();
    cur = cur.links[c - 'a'];
  }
  cur.isEnd = true;
}`,
          python: `class Node:
    def __init__(self):
        self.links = {}
        self.is_end = False

def insert(root, word):
    cur = root
    for c in word:
        if c not in cur.links:
            cur.links[c] = Node()
        cur = cur.links[c]
    cur.is_end = True`,
        },
        practice: [
          { label: 'Step 17 Complete Tries', sheetStep: 'step-17' },
        ],
      },
      {
        id: 'big-o-curves',
        title: 'Big-O Growth Curves',
        tagline: 'Interactive SVG curve race comparing O(1) to O(n²)',
        icon: 'TrendingUp',
        analogy: 'Comparing a rocket ship against a bicycle! When n = 10, every algorithm feels fast. When n = 10,000, O(n²) does 100 MILLION ops while O(n log n) breezes past in 130,000!',
        logicSteps: [
          'Always drop tiny constant multipliers (`2n + 50` → `O(n)`).',
          'Rule of thumb for interviews: modern judges execute ~10⁸ simple operations per second.',
          'n ≤ 20 → backtracking O(2ⁿ) ok. n ≤ 10⁴ → O(n²). n ≤ 10⁶ → must be O(n log n) or O(n)!',
        ],
        ops: [
          { op: 'O(1) / O(log n)', time: 'Instant', space: 'O(1)', note: 'Handles n = 10⁹ easily' },
          { op: 'O(n) / O(n log n)', time: 'Fast', space: 'O(1)–O(n)', note: 'Handles n = 10⁶ easily' },
          { op: 'O(n²)', time: 'Slow', space: 'O(1)', note: 'Breaks around n > 10⁴' },
          { op: 'O(2ⁿ)', time: 'Explodes', space: 'O(n)', note: 'Breaks around n > 25' },
        ],
        whenToUse: [
          'Read input constraints FIRST before coding — constraints literally tell you the target Big-O!',
        ],
        traps: [
          'Hidden loops like `list.remove(x)` or string concatenation inside a `for` loop silently turn O(n) into O(n²)!',
        ],
        code: {
          cpp: `// Constraint → Target Time Complexity cheat rule:
// n <= 10      -> O(n!)   (permutations)
// n <= 20      -> O(2^n)  (subsets / bitmask DP)
// n <= 5,000   -> O(n^2)  (nested loops / 2D DP)
// n <= 10^5    -> O(n log n) (sort / heap / BS)
// n <= 10^6    -> O(n)    (two pointers / hash / window)`,
          java: `// Constraint -> Target Time Complexity cheat rule:
// n <= 10      -> O(n!)   (permutations)
// n <= 20      -> O(2^n)  (subsets / bitmask DP)
// n <= 5,000   -> O(n^2)  (nested loops / 2D DP)
// n <= 10^5    -> O(n log n) (sort / heap / BS)
// n <= 10^6    -> O(n)    (two pointers / hash / window)`,
          python: `# Constraint -> Target Time Complexity cheat rule:
# n <= 10      -> O(n!)   (permutations)
# n <= 20      -> O(2^n)  (subsets / bitmask DP)
# n <= 5,000   -> O(n^2)  (nested loops / 2D DP)
# n <= 10^5    -> O(n log n) (sort / heap / BS)
# n <= 10^6    -> O(n)    (two pointers / hash / window)`,
        },
        practice: [
          { label: 'Step 1 Basics & Complexity', sheetStep: 'step-1' },
        ],
      },
      {
        id: 'dsu-union-find',
        title: 'Disjoint Set (Union-Find)',
        tagline: 'Click nodes to merge teams with near-O(1) path compression!',
        icon: 'Share2',
        analogy: 'Think of friend circles on a social network! Every circle elects ONE boss (root). To ask "Are Alice and Bob connected?", compare their bosses! To connect two circles, simply make one boss report to the other.',
        logicSteps: [
          'Start with `parent[i] = i` — every node is its own tiny team.',
          '**Find with Path Compression**: `return parent[x] = find(parent[x]);` flattens trees directly to the root!',
          '**Union by Size/Rank**: Always attach the smaller tree underneath the bigger boss to keep depth tiny.',
          'Together, every operation runs in **O(α(n)) ≈ O(1)** amortized time!',
        ],
        ops: [
          { op: 'find(x)', time: 'O(α(n))', space: 'O(n)', note: 'Effectively O(1)!' },
          { op: 'union(u, v)', time: 'O(α(n))', space: 'O(n)', note: 'Merges two components' },
          { op: 'Cycle Detection', time: 'O(E·α(V))', space: 'O(V)', note: 'If find(u)==find(v) → cycle!' },
        ],
        whenToUse: [
          'Dynamic connectivity ("merge accounts", "connect islands online", Kruskal’s MST).',
        ],
        traps: [
          'Works cleanly for UNDIRECTED connectivity — never use DSU to detect cycles in directed graphs!',
        ],
        code: {
          cpp: `int find(int x) {
  return parent[x] == x ? x : parent[x] = find(parent[x]);
}
bool unite(int u, int v) {
  int ru = find(u), rv = find(v);
  if (ru == rv) return false; // already connected (cycle!)
  parent[rv] = ru;
  return true;
}`,
          java: `int find(int x) {
  return parent[x] == x ? x : (parent[x] = find(parent[x]));
}
boolean unite(int u, int v) {
  int ru = find(u), rv = find(v);
  if (ru == rv) return false;
  parent[rv] = ru;
  return true;
}`,
          python: `def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])
    return parent[x]

def unite(u, v):
    ru, rv = find(u), find(v)
    if ru == rv:
        return False
    parent[rv] = ru
    return True`,
        },
        practice: [
          { label: 'Step 15 Graphs & DSU', sheetStep: 'step-15' },
        ],
      },
      {
        id: 'kahn-topo',
        title: 'Kahn’s Topological Sort',
        tagline: 'Unlock DAG course prerequisites wave-by-wave using a Queue',
        icon: 'GitMerge',
        analogy: 'Like unlocking courses in college! You can only take a class once ALL its prerequisites are finished (`indegree == 0`). Every time you pass a class, cross it off its followers’ requirement lists!',
        logicSteps: [
          'Count `indegree[v]` (how many arrows point INTO each node).',
          'Push every node with `indegree == 0` into a Queue.',
          'Pop `u`, add to `order`, decrement `indegree[v]` for each neighbor `v`; whenever `v` hits `0`, enqueue `v`!',
          'Cycle Detector Bonus: If `order.size() < V`, a circular dependency (cycle) prevented nodes from ever reaching 0!',
        ],
        ops: [
          { op: 'Topo Order (DAG)', time: 'O(V + E)', space: 'O(V)', note: 'Single BFS pass' },
          { op: 'Directed Cycle Check', time: 'O(V + E)', space: 'O(V)', note: 'order.size() < V' },
        ],
        whenToUse: [
          'Course schedules, build dependency graphs, Alien Dictionary, safe states in directed graphs.',
        ],
        traps: [
          'Topological sorting ONLY exists for **DAGs** (Directed Acyclic Graphs) — cycles have no valid ordering!',
        ],
        code: {
          cpp: `queue<int> q;
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
vector<int> order;
while (!q.empty()) {
  int u = q.front(); q.pop();
  order.push_back(u);
  for (int v : adj[u])
    if (--indeg[v] == 0) q.push(v);
}
bool hasCycle = (order.size() < V);`,
          java: `Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.add(i);
List<Integer> order = new ArrayList<>();
while (!q.isEmpty()) {
  int u = q.poll();
  order.add(u);
  for (int v : adj.get(u))
    if (--indeg[v] == 0) q.add(v);
}
boolean hasCycle = (order.size() < V);`,
          python: `from collections import deque
q = deque(i for i in range(V) if indeg[i] == 0)
order = []
while q:
    u = q.popleft()
    order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0:
            q.append(v)
has_cycle = len(order) < V`,
        },
        practice: [
          { label: 'Step 15 Topo & DAGs', sheetStep: 'step-15' },
        ],
      },
    ],
  },
];

export const ALL_FOUNDATIONS = FOUNDATION_GROUPS.flatMap((g) => g.items);
