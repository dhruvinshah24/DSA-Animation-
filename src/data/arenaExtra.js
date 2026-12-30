// 10 Additional High-Impact Medium & Hard Interview Challenges for Code Arena (bringing total to 20!)
export const ARENA_EXTRA_CHALLENGES = [
  {
    id: 'subarray-sum-k',
    title: 'Subarray Sum Equals K',
    difficulty: 'Medium',
    fnName: 'subarraySum',
    pyFn: 'subarray_sum',
    prompt: 'Count total contiguous subarrays whose sum equals k (may contain negative numbers!).',
    hint: 'Prefix Sum + HashMap! Seed map with {0: 1}, then add freq[runningSum - k] before incrementing freq[runningSum].',
    starter: {
      python: `def subarray_sum(nums, k):
    # Seed empty prefix sum 0 -> 1
    freq = {0: 1}
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    freq[0] = 1;
    return 0;
}`,
      js: `function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  return 0;
}`,
    },
    solution: {
      python: `def subarray_sum(nums, k):
    freq = {0: 1}
    s = ans = 0
    for x in nums:
        s += x
        ans += freq.get(s - k, 0)
        freq[s] = freq.get(s, 0) + 1
    return ans`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    freq[0] = 1;
    int s = 0, ans = 0;
    for (int x : nums) {
        s += x;
        if (freq.count(s - k)) ans += freq[s - k];
        freq[s]++;
    }
    return ans;
}`,
      js: `function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  let s = 0, ans = 0;
  for (const x of nums) {
    s += x;
    ans += freq.get(s - k) || 0;
    freq.set(s, (freq.get(s) || 0) + 1);
  }
  return ans;
}`,
    },
    tests: [
      { args: [[1, 1, 1], 2], expected: 2 },
      { args: [[1, 2, 3], 3], expected: 2 },
      { args: [[3, 4, -7, 1, 3, 3, 1, -4], 7], expected: 4 },
    ],
  },
  {
    id: 'longest-unique-substr',
    title: 'Longest Unique Substring',
    difficulty: 'Medium',
    fnName: 'lengthOfLongestSubstring',
    pyFn: 'length_of_longest_substring',
    prompt: 'Return the length of the longest substring without repeating characters in O(n).',
    hint: 'Sliding Window + HashMap of lastSeen index. Jump l = max(l, lastSeen[ch] + 1) on repeat!',
    starter: {
      python: `def length_of_longest_substring(s):
    last = {}
    l = best = 0
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLongestSubstring(string s) {
    return 0;
}`,
      js: `function lengthOfLongestSubstring(s) {
  return 0;
}`,
    },
    solution: {
      python: `def length_of_longest_substring(s):
    last, l, best = {}, 0, 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        best = max(best, r - l + 1)
    return best`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        if (last[s[r]] >= l) l = last[s[r]] + 1;
        last[s[r]] = r;
        best = max(best, r - l + 1);
    }
    return best;
}`,
      js: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;
    last.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    },
    tests: [
      { args: ['abcabcbb'], expected: 3 },
      { args: ['bbbbb'], expected: 1 },
      { args: ['pwwkew'], expected: 3 },
    ],
  },
  {
    id: 'container-water',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    fnName: 'maxArea',
    pyFn: 'max_area',
    prompt: 'Pick two vertical lines that trap the maximum water area in O(n) time & O(1) space.',
    hint: 'Two pointers from ends. Always step inward from the SHORTER wall!',
    starter: {
      python: `def max_area(h):
    l, r = 0, len(h) - 1
    return 0`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxArea(vector<int>& h) {
    return 0;
}`,
      js: `function maxArea(h) {
  return 0;
}`,
    },
    solution: {
      python: `def max_area(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        best = max(best, min(h[l], h[r]) * (r - l))
        if h[l] < h[r]: l += 1
        else: r -= 1
    return best`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxArea(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, best = 0;
    while (l < r) {
        best = max(best, min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}`,
      js: `function maxArea(h) {
  let l = 0, r = h.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
    if (h[l] < h[r]) l++; else r--;
  }
  return best;
}`,
    },
    tests: [
      { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { args: [[1, 1]], expected: 1 },
      { args: [[4, 3, 2, 1, 4]], expected: 16 },
    ],
  },
  {
    id: 'trapping-rainwater',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    fnName: 'trap',
    pyFn: 'trap',
    prompt: 'Compute total units of rainwater trapped between elevation bars in O(n) time and O(1) space!',
    hint: 'Two pointers with leftMax & rightMax — advance whichever wall is currently shorter.',
    starter: {
      python: `def trap(h):
    l, r = 0, len(h) - 1
    return 0`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int trap(vector<int>& h) {
    return 0;
}`,
      js: `function trap(h) {
  return 0;
}`,
    },
    solution: {
      python: `def trap(h):
    l, r, lmax, rmax, water = 0, len(h) - 1, 0, 0, 0
    while l < r:
        if h[l] <= h[r]:
            lmax = max(lmax, h[l])
            water += lmax - h[l]
            l += 1
        else:
            rmax = max(rmax, h[r])
            water += rmax - h[r]
            r -= 1
    return water`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int trap(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, lmax = 0, rmax = 0, water = 0;
    while (l < r) {
        if (h[l] <= h[r]) { lmax = max(lmax, h[l]); water += lmax - h[l++]; }
        else { rmax = max(rmax, h[r]); water += rmax - h[r--]; }
    }
    return water;
}`,
      js: `function trap(h) {
  let l = 0, r = h.length - 1, lmax = 0, rmax = 0, water = 0;
  while (l < r) {
    if (h[l] <= h[r]) { lmax = Math.max(lmax, h[l]); water += lmax - h[l++]; }
    else { rmax = Math.max(rmax, h[r]); water += rmax - h[r--]; }
  }
  return water;
}`,
    },
    tests: [
      { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 },
      { args: [[4, 2, 0, 3, 2, 5]], expected: 9 },
      { args: [[3, 3, 3]], expected: 0 },
    ],
  },
  {
    id: 'merge-intervals',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    fnName: 'mergeIntervals',
    pyFn: 'merge_intervals',
    prompt: 'Sort and merge all overlapping [start, end] intervals.',
    hint: 'Sort by start time first! If cur[0] <= last[1], extend last[1] = max(last[1], cur[1]).',
    starter: {
      python: `def merge_intervals(intervals):
    # Remember to sort by start time!
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> mergeIntervals(vector<vector<int>>& iv) {
    return {};
}`,
      js: `function mergeIntervals(intervals) {
  return [];
}`,
    },
    solution: {
      python: `def merge_intervals(intervals):
    if not intervals: return []
    intervals.sort(key=lambda x: x[0])
    out = [intervals[0][:]]
    for s, e in intervals[1:]:
        if s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return out`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> mergeIntervals(vector<vector<int>>& iv) {
    if (iv.empty()) return {};
    sort(iv.begin(), iv.end());
    vector<vector<int>> out = {iv[0]};
    for (int i = 1; i < (int)iv.size(); i++) {
        if (iv[i][0] <= out.back()[1]) out.back()[1] = max(out.back()[1], iv[i][1]);
        else out.push_back(iv[i]);
    }
    return out;
}`,
      js: `function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const arr = intervals.map((x) => [x[0], x[1]]).sort((a, b) => a[0] - b[0]);
  const out = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    const last = out[out.length - 1];
    if (arr[i][0] <= last[1]) last[1] = Math.max(last[1], arr[i][1]);
    else out.push(arr[i]);
  }
  return out;
}`,
    },
    tests: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { args: [[[8, 10], [1, 3], [2, 6]]], expected: [[1, 6], [8, 10]] },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
    ],
  },
  {
    id: 'product-except-self',
    title: 'Product Except Self',
    difficulty: 'Medium',
    fnName: 'productExceptSelf',
    pyFn: 'product_except_self',
    prompt: 'Return array where out[i] equals product of all elements except nums[i] WITHOUT division.',
    hint: 'Prefix product pass left->right, then multiply running suffix product right->left!',
    starter: {
      python: `def product_except_self(nums):
    # No division allowed! Use prefix + suffix passes.
    pass`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> productExceptSelf(vector<int>& nums) {
    return {};
}`,
      js: `function productExceptSelf(nums) {
  return [];
}`,
    },
    solution: {
      python: `def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    pre = 1
    for i in range(n):
        out[i] = pre
        pre *= nums[i]
    suf = 1
    for i in range(n - 1, -1, -1):
        out[i] *= suf
        suf *= nums[i]
    return out`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> out(n, 1);
    int pre = 1, suf = 1;
    for (int i = 0; i < n; i++) { out[i] = pre; pre *= nums[i]; }
    for (int i = n - 1; i >= 0; i--) { out[i] *= suf; suf *= nums[i]; }
    return out;
}`,
      js: `function productExceptSelf(nums) {
  const n = nums.length, out = Array(n).fill(1);
  let pre = 1, suf = 1;
  for (let i = 0; i < n; i++) { out[i] = pre; pre *= nums[i]; }
  for (let i = n - 1; i >= 0; i--) { out[i] *= suf; suf *= nums[i]; }
  return out;
}`,
    },
    tests: [
      { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
    ],
  },
  {
    id: 'house-robber',
    title: 'House Robber (DP)',
    difficulty: 'Medium',
    fnName: 'rob',
    pyFn: 'rob',
    prompt: 'Maximize stolen value without robbing two adjacent houses, in O(n) time & O(1) space.',
    hint: 'At each house: max(skip = prev1, pick = prev2 + cur).',
    starter: {
      python: `def rob(nums):
    prev2 = prev1 = 0
    return 0`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int rob(vector<int>& nums) {
    return 0;
}`,
      js: `function rob(nums) {
  return 0;
}`,
    },
    solution: {
      python: `def rob(nums):
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int cur = max(prev1, prev2 + x);
        prev2 = prev1; prev1 = cur;
    }
    return prev1;
}`,
      js: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const cur = Math.max(prev1, prev2 + x);
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}`,
    },
    tests: [
      { args: [[1, 2, 3, 1]], expected: 4 },
      { args: [[2, 7, 9, 3, 1]], expected: 12 },
      { args: [[5]], expected: 5 },
    ],
  },
  {
    id: 'coin-change',
    title: 'Coin Change (DP)',
    difficulty: 'Medium',
    fnName: 'coinChange',
    pyFn: 'coin_change',
    prompt: 'Return minimum coins needed to sum to amount (or -1 if impossible).',
    hint: 'Unbounded Knapsack! dp[0] = 0; for a in 1..amount, try every coin <= a.',
    starter: {
      python: `def coin_change(coins, amount):
    return -1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    return -1;
}`,
      js: `function coinChange(coins, amount) {
  return -1;
}`,
    },
    solution: {
      python: `def coin_change(coins, amount):
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a: dp[a] = min(dp[a], 1 + dp[a - c])
    return -1 if dp[amount] == INF else dp[amount]`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
    return dp[amount] == INF ? -1 : dp[amount];
}`,
      js: `function coinChange(coins, amount) {
  const INF = amount + 1, dp = Array(amount + 1).fill(INF);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins)
      if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  return dp[amount] === INF ? -1 : dp[amount];
}`,
    },
    tests: [
      { args: [[1, 2, 5], 11], expected: 3 },
      { args: [[2], 3], expected: -1 },
      { args: [[1], 0], expected: 0 },
    ],
  },
  {
    id: 'search-rotated',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    fnName: 'searchRotated',
    pyFn: 'search_rotated',
    prompt: 'Find target in a rotated sorted array of distinct integers in O(log n).',
    hint: 'One half [lo..mid] or [mid..hi] is ALWAYS sorted! Check if target lies inside the sorted half.',
    starter: {
      python: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    return -1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int searchRotated(vector<int>& nums, int target) {
    return -1;
}`,
      js: `function searchRotated(nums, target) {
  return -1;
}`,
    },
    solution: {
      python: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target: return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int searchRotated(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
      js: `function searchRotated(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
    },
    tests: [
      { args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 },
      { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 },
      { args: [[1], 1], expected: 0 },
    ],
  },
  {
    id: 'three-sum',
    title: '3Sum (Unique Triplets)',
    difficulty: 'Medium',
    fnName: 'threeSum',
    pyFn: 'three_sum',
    prompt: 'Return all unique triplets [a, b, c] that sum to 0 (sorted order).',
    hint: 'Sort first, skip duplicate anchor i, squeeze L & R skipping duplicate matches!',
    starter: {
      python: `def three_sum(nums):
    nums.sort()
    return []`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> threeSum(vector<int>& nums) {
    return {};
}`,
      js: `function threeSum(nums) {
  return [];
}`,
    },
    solution: {
      python: `def three_sum(nums):
    nums.sort()
    n, res = len(nums), []
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
                while l < r and nums[r] == nums[r + 1]: r -= 1
            elif s < 0: l += 1
            else: r -= 1
    return res`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    int n = nums.size();
    vector<vector<int>> res;
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s == 0) {
                res.push_back({nums[i], nums[l++], nums[r--]});
                while (l < r && nums[l] == nums[l - 1]) l++;
                while (l < r && nums[r] == nums[r + 1]) r--;
            } else if (s < 0) l++; else r--;
        }
    }
    return res;
}`,
      js: `function threeSum(nums) {
  const a = [...nums].sort((x, y) => x - y), res = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    let l = i + 1, r = a.length - 1;
    while (l < r) {
      const s = a[i] + a[l] + a[r];
      if (s === 0) {
        res.push([a[i], a[l++], a[r--]]);
        while (l < r && a[l] === a[l - 1]) l++;
        while (l < r && a[r] === a[r + 1]) r--;
      } else if (s < 0) l++; else r--;
    }
  }
  return res;
}`,
    },
    tests: [
      { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { args: [[0, 0, 0, 0]], expected: [[0, 0, 0]] },
      { args: [[1, 2, 3]], expected: [] },
    ],
  },
];
