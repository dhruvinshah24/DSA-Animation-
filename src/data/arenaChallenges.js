// Multi-language Code Arena challenges (Python, C++, JavaScript) with REAL blank starter stubs
// + separate optimal Solutions + live SQLite SQL Workbench problems!
import { ARENA_EXTRA_CHALLENGES } from './arenaExtra.js';

export const ARENA_CHALLENGES = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    fnName: 'twoSum',
    pyFn: 'two_sum',
    prompt: 'Return the two indices [i, j] such that nums[i] + nums[j] == target. Aim for O(n) using a Hash Map!',
    hint: 'Store each visited value -> index. At index i, check if (target - nums[i]) is already in the map!',
    starter: {
      python: `def two_sum(nums, target):
    # Write your O(n) Hash Map solution here
    seen = {}
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Write your O(n) unordered_map solution here
    return {-1, -1};
}`,
      js: `function twoSum(nums, target) {
  // Write your O(n) Map solution here
  return [-1, -1];
}`,
    },
    solution: {
      python: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return [-1, -1]`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {-1, -1};
}`,
      js: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [-1, -1];
}`,
    },
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: 'kadane',
    title: 'Maximum Subarray (Kadane’s)',
    difficulty: 'Medium',
    fnName: 'maxSubArray',
    pyFn: 'max_sub_array',
    prompt: 'Return the largest possible sum of any contiguous subarray in O(n) time and O(1) space.',
    hint: 'Update best BEFORE resetting running sum to 0 when it dips negative (handles all-negative inputs!).',
    starter: {
      python: `def max_sub_array(nums):
    # Track running sum and best seen so far
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxSubArray(vector<int>& nums) {
    // Handle all-negative arrays safely!
    return 0;
}`,
      js: `function maxSubArray(nums) {
  // Handle all-negative arrays safely!
  return 0;
}`,
    },
    solution: {
      python: `def max_sub_array(nums):
    s, best = 0, float('-inf')
    for x in nums:
        s += x
        if s > best: best = s
        if s < 0: s = 0
    return best`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxSubArray(vector<int>& nums) {
    int sum = 0, best = INT_MIN;
    for (int x : nums) {
        sum += x;
        best = max(best, sum);
        if (sum < 0) sum = 0;
    }
    return best;
}`,
      js: `function maxSubArray(nums) {
  let sum = 0, best = -Infinity;
  for (const x of nums) {
    sum += x;
    best = Math.max(best, sum);
    if (sum < 0) sum = 0;
  }
  return best;
}`,
    },
    tests: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[-5, -2, -8, -1]], expected: -1 },
    ],
  },
  {
    id: 'valid-parens',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    fnName: 'isValid',
    pyFn: 'is_valid',
    prompt: 'Given a string containing (), {}, [], return true if every opener is closed in the exact right order.',
    hint: 'Push openers onto a stack. Guard against popping from an empty stack when a closer arrives!',
    starter: {
      python: `def is_valid(s):
    # Use a list as a LIFO stack
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isValid(string s) {
    // Use stack<char> and guard st.empty()
    return false;
}`,
      js: `function isValid(s) {
  // Push openers, pop & match closers
  return false;
}`,
    },
    solution: {
      python: `def is_valid(s):
    st = []
    match = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in '([{':
            st.append(ch)
        else:
            if not st or st.pop() != match.get(ch):
                return False
    return len(st) == 0`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{'))
                return false;
        }
    }
    return st.empty();
}`,
      js: `function isValid(s) {
  const stack = [];
  const match = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') stack.push(ch);
    else if (stack.pop() !== match[ch]) return false;
  }
  return stack.length === 0;
}`,
    },
    tests: [
      { args: ['{[()()]}'], expected: true },
      { args: ['([)]'], expected: false },
      { args: ['(([]){})'], expected: true },
      { args: [')]}'], expected: false },
    ],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    fnName: 'search',
    pyFn: 'search',
    prompt: 'Find target inside a sorted array in O(log n) time. Return -1 if not found.',
    hint: 'Use closed range [lo, hi], while lo <= hi, and overflow-safe mid = lo + (hi - lo) // 2.',
    starter: {
      python: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    # Halve the range until lo > hi
    return -1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int search(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    return -1;
}`,
      js: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  return -1;
}`,
    },
    solution: {
      python: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int search(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      js: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    },
    tests: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
      { args: [[5], 5], expected: 0 },
    ],
  },
  {
    id: 'single-number',
    title: 'Single Number (XOR)',
    difficulty: 'Easy',
    fnName: 'singleNumber',
    pyFn: 'single_number',
    prompt: 'Every element appears twice except one. Find the lone number in O(n) time and O(1) space!',
    hint: 'XOR everything together — a ^ a = 0 cancels all duplicate pairs!',
    starter: {
      python: `def single_number(nums):
    ans = 0
    # XOR every element into ans
    return ans`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {
    int ans = 0;
    return ans;
}`,
      js: `function singleNumber(nums) {
  let ans = 0;
  return ans;
}`,
    },
    solution: {
      python: `def single_number(nums):
    ans = 0
    for x in nums:
        ans ^= x
    return ans`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
      js: `function singleNumber(nums) {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}`,
    },
    tests: [
      { args: [[2, 2, 1]], expected: 1 },
      { args: [[4, 1, 2, 1, 2]], expected: 4 },
      { args: [[9]], expected: 9 },
    ],
  },
  {
    id: 'climb-stairs',
    title: 'Climbing Stairs (DP)',
    difficulty: 'Easy',
    fnName: 'climbStairs',
    pyFn: 'climb_stairs',
    prompt: 'Count distinct ways to climb n stairs taking 1 or 2 steps at a time in O(1) space!',
    hint: 'Keep only the last two Fibonacci values: prev2 and prev1.',
    starter: {
      python: `def climb_stairs(n):
    # O(1) space rolling DP
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int climbStairs(int n) {
    return 0;
}`,
      js: `function climbStairs(n) {
  return 0;
}`,
    },
    solution: {
      python: `def climb_stairs(n):
    prev2, prev1 = 1, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int climbStairs(int n) {
    int prev2 = 1, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int cur = prev1 + prev2;
        prev2 = prev1; prev1 = cur;
    }
    return prev1;
}`,
      js: `function climbStairs(n) {
  let prev2 = 1, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}`,
    },
    tests: [
      { args: [2], expected: 2 },
      { args: [5], expected: 8 },
      { args: [10], expected: 89 },
    ],
  },
  {
    id: 'stock-profit',
    title: 'Buy & Sell Stock',
    difficulty: 'Easy',
    fnName: 'maxProfit',
    pyFn: 'max_profit',
    prompt: 'Given daily stock prices, return the maximum profit from ONE buy followed by ONE sell.',
    hint: 'Track minPrice seen so far; maximize (price - minPrice) on every day!',
    starter: {
      python: `def max_profit(prices):
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProfit(vector<int>& prices) {
    return 0;
}`,
      js: `function maxProfit(prices) {
  return 0;
}`,
    },
    solution: {
      python: `def max_profit(prices):
    min_p, best = float('inf'), 0
    for p in prices:
        min_p = min(min_p, p)
        best = max(best, p - min_p)
    return best`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProfit(vector<int>& prices) {
    int minP = INT_MAX, best = 0;
    for (int p : prices) {
        minP = min(minP, p);
        best = max(best, p - minP);
    }
    return best;
}`,
      js: `function maxProfit(prices) {
  let minPrice = Infinity, best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}`,
    },
    tests: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { args: [[7, 6, 4, 3, 1]], expected: 0 },
      { args: [[2, 4, 1, 9]], expected: 8 },
    ],
  },
  {
    id: 'move-zeroes',
    title: 'Move Zeroes',
    difficulty: 'Easy',
    fnName: 'moveZeroes',
    pyFn: 'move_zeroes',
    prompt: 'Move all 0s to the end while keeping non-zero order intact. Return the array!',
    hint: 'Slow pointer j marks the next write slot; swap whenever nums[i] != 0!',
    starter: {
      python: `def move_zeroes(nums):
    j = 0
    # Swap non-zeros forward
    return nums`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> moveZeroes(vector<int>& nums) {
    int j = 0;
    return nums;
}`,
      js: `function moveZeroes(nums) {
  let j = 0;
  return nums;
}`,
    },
    solution: {
      python: `def move_zeroes(nums):
    j = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[j], nums[i] = nums[i], nums[j]
            j += 1
    return nums`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> moveZeroes(vector<int>& nums) {
    int j = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] != 0) swap(nums[j++], nums[i]);
    }
    return nums;
}`,
      js: `function moveZeroes(nums) {
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[j], nums[i]] = [nums[i], nums[j]];
      j++;
    }
  }
  return nums;
}`,
    },
    tests: [
      { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { args: [[0]], expected: [0] },
      { args: [[1, 0, 2, 0, 3]], expected: [1, 2, 3, 0, 0] },
    ],
  },
  {
    id: 'majority-element',
    title: 'Majority Element (Moore)',
    difficulty: 'Easy',
    fnName: 'majorityElement',
    pyFn: 'majority_element',
    prompt: 'Find the element appearing more than n/2 times using O(1) extra space!',
    hint: 'Matching votes +1, different votes -1; when count hits 0 adopt the new candidate.',
    starter: {
      python: `def majority_element(nums):
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int majorityElement(vector<int>& nums) {
    return 0;
}`,
      js: `function majorityElement(nums) {
  return 0;
}`,
    },
    solution: {
      python: `def majority_element(nums):
    cand, cnt = 0, 0
    for x in nums:
        if cnt == 0: cand = x
        cnt += 1 if x == cand else -1
    return cand`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int majorityElement(vector<int>& nums) {
    int cand = 0, cnt = 0;
    for (int x : nums) {
        if (cnt == 0) cand = x;
        cnt += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
      js: `function majorityElement(nums) {
  let cand = 0, count = 0;
  for (const x of nums) {
    if (count === 0) cand = x;
    count += (x === cand) ? 1 : -1;
  }
  return cand;
}`,
    },
    tests: [
      { args: [[3, 2, 3]], expected: 3 },
      { args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2 },
    ],
  },
  {
    id: 'lcs-dp',
    title: 'Longest Common Subsequence (DP)',
    difficulty: 'Medium',
    fnName: 'longestCommonSubsequence',
    pyFn: 'lcs',
    prompt: 'Return the length of the longest subsequence shared by a and b using a 2D DP table.',
    hint: 'Match -> 1 + diag; mismatch -> max(up, left).',
    starter: {
      python: `def lcs(a, b):
    m, n = len(a), len(b)
    # Build (m+1) x (n+1) DP table
    return 0`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int longestCommonSubsequence(string a, string b) {
    return 0;
}`,
      js: `function longestCommonSubsequence(a, b) {
  return 0;
}`,
    },
    solution: {
      python: `def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int longestCommonSubsequence(string a, string b) {
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (a[i-1] == b[j-1]) ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`,
      js: `function longestCommonSubsequence(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[m][n];
}`,
    },
    tests: [
      { args: ['abcde', 'ace'], expected: 3 },
      { args: ['abc', 'abc'], expected: 3 },
      { args: ['abc', 'def'], expected: 0 },
    ],
  },
  ...ARENA_EXTRA_CHALLENGES,
];

// Real runnable SQLite interview challenges (executed in-browser via lazy-loaded sql.js WASM!)
export const SQL_SANDBOX_PROBLEMS = [
  {
    id: 'sql-run-courses',
    title: 'Classes With ≥ 3 Students',
    difficulty: 'Easy',
    prompt: 'Select every class with at least 3 enrolled students, ordered alphabetically.',
    schemaSQL: `CREATE TABLE Courses (student TEXT, class TEXT);
INSERT INTO Courses VALUES
  ('A','Math'),('B','Bio'),('C','Math'),('D','CS'),('E','Math'),
  ('F','CS'),('G','CS'),('H','Art'),('I','Bio');`,
    starter: `-- Return classes with >= 3 students
SELECT class
FROM Courses
-- Add GROUP BY & HAVING here!
`,
    solution: `SELECT class
FROM Courses
GROUP BY class
HAVING COUNT(*) >= 3
ORDER BY class;`,
    expectedRows: [['CS'], ['Math']],
  },
  {
    id: 'sql-run-second-sal',
    title: 'Second Highest Distinct Salary',
    difficulty: 'Medium',
    prompt: 'Return the 2nd highest DISTINCT salary as column `second_highest`. Handle ties!',
    schemaSQL: `CREATE TABLE Employee (id INT, salary INT);
INSERT INTO Employee VALUES (1,100),(2,200),(3,300),(4,300),(5,200);`,
    starter: `-- Handle duplicate top salaries cleanly!
SELECT MAX(salary) AS second_highest
FROM Employee
`,
    solution: `SELECT MAX(salary) AS second_highest
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);`,
    expectedRows: [[200]],
  },
  {
    id: 'sql-run-left-join',
    title: 'Customers With 0 Orders (Anti-Join)',
    difficulty: 'Easy',
    prompt: 'Find names of customers who placed ZERO orders, ordered by name.',
    schemaSQL: `CREATE TABLE Customers (id INT, name TEXT);
CREATE TABLE Orders (id INT, cust_id INT);
INSERT INTO Customers VALUES (1,'Alice'),(2,'Bob'),(3,'Carol'),(4,'Dan');
INSERT INTO Orders VALUES (10,1),(11,1),(12,3);`,
    starter: `-- Use LEFT JOIN ... WHERE right.id IS NULL
SELECT c.name
FROM Customers c
`,
    solution: `SELECT c.name
FROM Customers c
LEFT JOIN Orders o ON c.id = o.cust_id
WHERE o.id IS NULL
ORDER BY c.name;`,
    expectedRows: [['Bob'], ['Dan']],
  },
  {
    id: 'sql-run-cond-agg',
    title: 'Approved Revenue Per Country',
    difficulty: 'Medium',
    prompt: 'Return country and total_approved_amount (0 if none) using conditional SUM(CASE WHEN ...), ordered by country.',
    schemaSQL: `CREATE TABLE Tx (country TEXT, state TEXT, amount INT);
INSERT INTO Tx VALUES
  ('IN','approved',500),('IN','declined',900),('IN','approved',300),
  ('US','declined',400),('UK','approved',1000);`,
    starter: `SELECT country,
       -- SUM(CASE WHEN state = 'approved' THEN amount ELSE 0 END)
       0 AS approved_amt
FROM Tx
GROUP BY country
ORDER BY country;`,
    solution: `SELECT country,
       SUM(CASE WHEN state = 'approved' THEN amount ELSE 0 END) AS approved_amt
FROM Tx
GROUP BY country
ORDER BY country;`,
    expectedRows: [['IN', 800], ['UK', 1000], ['US', 0]],
  },
  {
    id: 'sql-run-dense-rank',
    title: 'Top 2 Salaries Per Department',
    difficulty: 'Hard',
    prompt: 'Return dept, name, salary for employees in the top 2 DISTINCT salaries of their department, ordered by dept, salary DESC, name.',
    schemaSQL: `CREATE TABLE Emp (dept TEXT, name TEXT, salary INT);
INSERT INTO Emp VALUES
  ('Eng','Max',90),('Eng','Joe',85),('Eng','Sam',85),('Eng','Ann',70),
  ('Sales','Leo',60),('Sales','Mia',55),('Sales','Zoe',40);`,
    starter: `-- Use DENSE_RANK() inside a CTE!
WITH Ranked AS (
  SELECT dept, name, salary,
         1 AS rk
  FROM Emp
)
SELECT dept, name, salary FROM Ranked WHERE rk <= 2;`,
    solution: `WITH Ranked AS (
  SELECT dept, name, salary,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk
  FROM Emp
)
SELECT dept, name, salary
FROM Ranked
WHERE rk <= 2
ORDER BY dept, salary DESC, name;`,
    expectedRows: [
      ['Eng', 'Max', 90],
      ['Eng', 'Joe', 85],
      ['Eng', 'Sam', 85],
      ['Sales', 'Leo', 60],
      ['Sales', 'Mia', 55],
    ],
  },
];
