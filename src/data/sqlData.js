// 20 Classic Interview SQL Challenges (LeetCode SQL 50 style)
// Includes step-by-step SQL execution pipeline animation & Bug/Clue Arcade mode!

export const SQL_CHALLENGES = [
  {
    id: 'sql-left-join-zero',
    title: 'Students & Examinations (Preserve Zero Counts)',
    category: 'JOINs',
    difficulty: 'Easy',
    prompt: 'Report how many times each student attended each subject — including subjects with 0 exams attended.',
    table: {
      columns: ['student', 'subject', 'exam_id'],
      rows: [
        { id: 'r1', student: 'Alice', subject: 'Math', exam_id: 101 },
        { id: 'r2', student: 'Alice', subject: 'Math', exam_id: 102 },
        { id: 'r3', student: 'Bob', subject: 'Math', exam_id: null },
        { id: 'r4', student: 'Alice', subject: 'SQL', exam_id: null },
      ],
    },
    steps: [
      { clause: 'FROM / CROSS JOIN', detail: 'Build every (student, subject) pair first.', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'LEFT JOIN Exams', detail: 'Attach matching exams; keep NULL rows when none exist!', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'GROUP BY', detail: 'Bucket rows by (student, subject).', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'SELECT COUNT(e.subject)', detail: 'COUNT(col) ignores NULLs → Bob/Math = 0, Alice/Math = 2!', activeRows: ['r1', 'r2', 'r3', 'r4'] },
    ],
    brokenQuery: `SELECT s.name, sub.name, COUNT(*)
FROM Students s
CROSS JOIN Subjects sub
INNER JOIN Exams e ON s.id = e.sid AND sub.name = e.sub
GROUP BY s.id, sub.name;`,
    question: 'Which fix preserves students with 0 exam attempts?',
    options: [
      'Use LEFT JOIN + COUNT(e.subject)',
      'Use INNER JOIN + COUNT(*)',
      'Put e.sid IS NOT NULL in WHERE',
      'Remove CROSS JOIN completely',
    ],
    answerIndex: 0,
    why: 'INNER JOIN drops Bob & Alice/SQL immediately. LEFT JOIN preserves NULL-matched rows, and COUNT(e.subject) returns 0 instead of 1 for NULL!',
  },
  {
    id: 'sql-having-vs-where',
    title: 'Classes With ≥ 5 Students',
    category: 'GROUP BY / HAVING',
    difficulty: 'Easy',
    prompt: 'Return every class that has at least 5 enrolled students.',
    table: {
      columns: ['class', 'student_cnt'],
      rows: [
        { id: 'r1', class: 'Math', student_cnt: 6 },
        { id: 'r2', class: 'Bio', student_cnt: 3 },
        { id: 'r3', class: 'CS', student_cnt: 5 },
        { id: 'r4', class: 'Art', student_cnt: 1 },
      ],
    },
    steps: [
      { clause: 'FROM Courses', detail: 'Read all enrollment rows.', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'GROUP BY class', detail: 'Collapse rows into 1 bucket per class.', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'HAVING COUNT(*) >= 5', detail: 'Filter buckets AFTER grouping → drops Bio (3) & Art (1)!', activeRows: ['r1', 'r3'] },
      { clause: 'SELECT class', detail: 'Emit Math & CS only.', activeRows: ['r1', 'r3'] },
    ],
    brokenQuery: `SELECT class FROM Courses
WHERE COUNT(student) >= 5
GROUP BY class;`,
    question: 'Why does this query fail with an SQL error?',
    options: [
      'GROUP BY must come after ORDER BY',
      'Aggregates like COUNT() require HAVING, not WHERE',
      'SELECT must include COUNT(student)',
      'Use DISTINCT class instead of GROUP BY',
    ],
    answerIndex: 1,
    why: 'WHERE executes BEFORE GROUP BY, so group counts do not exist yet. Filter aggregated groups with HAVING!',
  },
  {
    id: 'sql-self-join-temp',
    title: 'Rising Temperature (Yesterday Compare)',
    category: 'JOINs',
    difficulty: 'Easy',
    prompt: 'Find days whose temperature was higher than the previous calendar day.',
    table: {
      columns: ['id', 'recordDate', 'temp'],
      rows: [
        { id: 'r1', id2: 1, recordDate: '2025-01-01', temp: 10 },
        { id: 'r2', id2: 2, recordDate: '2025-01-02', temp: 25 },
        { id: 'r3', id2: 3, recordDate: '2025-01-05', temp: 30 },
        { id: 'r4', id2: 4, recordDate: '2025-01-06', temp: 28 },
      ],
    },
    steps: [
      { clause: 'FROM Weather w1 JOIN w2', detail: 'Match each day with exactly 1 day prior via DATEDIFF = 1.', activeRows: ['r2', 'r4'] },
      { clause: 'WHERE w1.temp > w2.temp', detail: 'Keep only warming transitions (Jan 2: 25 > 10)!', activeRows: ['r2'] },
      { clause: 'SELECT w1.id', detail: 'Ignore Jan 5 (gap of 3 days, not yesterday!).', activeRows: ['r2'] },
    ],
    brokenQuery: `SELECT w1.id FROM Weather w1
JOIN Weather w2 ON w1.id = w2.id + 1
WHERE w1.temp > w2.temp;`,
    question: 'What bug breaks this query when dates have gaps?',
    options: [
      'Joining on id+1 ignores missing calendar dates',
      'Use LEFT JOIN instead of JOIN',
      'Swap w1.temp < w2.temp',
      'Add GROUP BY w1.id',
    ],
    answerIndex: 0,
    why: 'Missing days break sequential IDs! Join on `DATEDIFF(w1.recordDate, w2.recordDate) = 1` instead.',
  },
  {
    id: 'sql-conditional-agg',
    title: 'Monthly Transactions I',
    category: 'Conditional Agg',
    difficulty: 'Medium',
    prompt: 'Per (month, country), compute total tx count, approved count, total amount, and approved amount in ONE pass.',
    table: {
      columns: ['month', 'country', 'state', 'amount'],
      rows: [
        { id: 'r1', month: '2025-01', country: 'US', state: 'approved', amount: 1000 },
        { id: 'r2', month: '2025-01', country: 'US', state: 'declined', amount: 2000 },
        { id: 'r3', month: '2025-01', country: 'US', state: 'approved', amount: 500 },
        { id: 'r4', month: '2025-02', country: 'IN', state: 'declined', amount: 700 },
      ],
    },
    steps: [
      { clause: 'FROM Transactions', detail: 'Scan all rows once (no extra self-join!).', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'GROUP BY DATE_FORMAT, country', detail: 'Group into (2025-01, US) and (2025-02, IN).', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'SUM(CASE WHEN state=...)', detail: 'Approved count = 2, approved amt = 1500 for US; 0 for IN!', activeRows: ['r1', 'r3'] },
      { clause: 'SELECT', detail: 'Emit one crisp summary row per (month, country).', activeRows: ['r1', 'r3', 'r4'] },
    ],
    brokenQuery: `SELECT DATE_FORMAT(trans_date,'%Y-%m') AS month, country,
       COUNT(*) AS trans_count, SUM(amount) AS approved_amt
FROM Transactions WHERE state = 'approved'
GROUP BY month, country;`,
    question: 'Why does WHERE state = \'approved\' break this report?',
    options: [
      'DATE_FORMAT cannot be used in GROUP BY',
      'It drops declined transactions so total_count & 0-approved months disappear',
      'SUM requires HAVING instead of WHERE',
      'Use COUNT(DISTINCT id) only',
    ],
    answerIndex: 1,
    why: 'Filtering in WHERE removes declined rows before counting totals! Use `SUM(CASE WHEN state=\'approved\' THEN amount ELSE 0 END)` inside SELECT.',
  },
  {
    id: 'sql-confirmation-rate',
    title: 'Confirmation Rate (Avoid NULL Division)',
    category: 'Conditional Agg',
    difficulty: 'Medium',
    prompt: 'Calculate each user’s confirmation rate rounded to 2 decimals. Users with 0 requests must show 0.00.',
    table: {
      columns: ['user_id', 'action'],
      rows: [
        { id: 'r1', user_id: 2, action: 'confirmed' },
        { id: 'r2', user_id: 2, action: 'timeout' },
        { id: 'r3', user_id: 7, action: null },
        { id: 'r4', user_id: 3, action: 'confirmed' },
      ],
    },
    steps: [
      { clause: 'LEFT JOIN Confirmations', detail: 'Keep user 7 even with NULL action!', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'GROUP BY s.user_id', detail: 'One group per user.', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'AVG(IF(action="confirmed",1,0))', detail: 'User 7 gets 0.00 automatically; User 2 gets 0.50!', activeRows: ['r1', 'r3', 'r4'] },
    ],
    brokenQuery: `SELECT s.user_id, ROUND(SUM(c.action='confirmed')/COUNT(c.action), 2)
FROM Signups s LEFT JOIN Confirmations c USING(user_id)
GROUP BY s.user_id;`,
    question: 'What does user 7 (0 requests) get in the broken query?',
    options: [
      '0.00',
      '1.00',
      'NULL (division by 0!)',
      'Query crashes with syntax error',
    ],
    answerIndex: 2,
    why: 'COUNT(c.action) = 0 causes 0/0 = NULL. Wrap with `AVG(IF(c.action=\'confirmed\', 1, 0))` or `COALESCE(..., 0)`!',
  },
  {
    id: 'sql-date-30d',
    title: 'User Activity for Past 30 Days',
    category: 'Date Filtering',
    difficulty: 'Easy',
    prompt: 'Count distinct active users per day for the 30-day period ending 2019-07-27 inclusively.',
    table: {
      columns: ['user_id', 'activity_date'],
      rows: [
        { id: 'r1', user_id: 1, activity_date: '2019-06-27' },
        { id: 'r2', user_id: 1, activity_date: '2019-06-28' },
        { id: 'r3', user_id: 2, activity_date: '2019-07-20' },
        { id: 'r4', user_id: 2, activity_date: '2019-07-27' },
      ],
    },
    steps: [
      { clause: 'WHERE activity_date BETWEEN', detail: '2019-06-28..2019-07-27 is 30 INCLUSIVE days! Drops Jun 27!', activeRows: ['r2', 'r3', 'r4'] },
      { clause: 'GROUP BY activity_date', detail: 'Bucket by calendar day.', activeRows: ['r2', 'r3', 'r4'] },
      { clause: 'COUNT(DISTINCT user_id)', detail: 'Avoid double-counting multiple sessions per user.', activeRows: ['r2', 'r3', 'r4'] },
    ],
    brokenQuery: `SELECT activity_date, COUNT(user_id)
FROM Activity
WHERE activity_date BETWEEN DATE_SUB('2019-07-27', INTERVAL 30 DAY) AND '2019-07-27'
GROUP BY activity_date;`,
    question: 'Which TWO bugs hide in this query?',
    options: [
      '30-day range is actually 31 days (use INTERVAL 29 DAY) & missing DISTINCT',
      'Use HAVING instead of WHERE & SUM instead of COUNT',
      'DATE_SUB only works with years',
      'Must add ORDER BY activity_date DESC',
    ],
    answerIndex: 0,
    why: 'BETWEEN is inclusive on both ends, so `- 30 DAY` includes 31 days! Use `INTERVAL 29 DAY` and `COUNT(DISTINCT user_id)`.',
  },
  {
    id: 'sql-first-login-subquery',
    title: 'Game Play Analysis IV (Day-2 Retention)',
    category: 'Subqueries / CTE',
    difficulty: 'Medium',
    prompt: 'Fraction of players who logged in again the exact day after their FIRST login.',
    table: {
      columns: ['player_id', 'event_date', 'first_date'],
      rows: [
        { id: 'r1', player_id: 1, event_date: '2025-03-01', first_date: '2025-03-01' },
        { id: 'r2', player_id: 1, event_date: '2025-03-02', first_date: '2025-03-01' },
        { id: 'r3', player_id: 2, event_date: '2025-06-25', first_date: '2025-06-25' },
        { id: 'r4', player_id: 3, event_date: '2025-03-02', first_date: '2025-03-02' },
      ],
    },
    steps: [
      { clause: 'WITH FirstLogin AS (...)', detail: 'Compute MIN(event_date) per player_id.', activeRows: ['r1', 'r3', 'r4'] },
      { clause: 'WHERE (player_id, DATE_SUB(..., 1))', detail: 'Match day-2 retention row (player 1 on Mar 2)!', activeRows: ['r2'] },
      { clause: 'SELECT ROUND(cnt / total, 2)', detail: '1 retained / 3 players = 0.33.', activeRows: ['r2'] },
    ],
    brokenQuery: `SELECT COUNT(*) / (SELECT COUNT(DISTINCT player_id) FROM Activity)
FROM Activity a
JOIN Activity b ON a.player_id = b.player_id
  AND DATEDIFF(b.event_date, a.event_date) = 1;`,
    question: 'Why does this self-join overcount retention?',
    options: [
      'It matches ANY consecutive pair, not just from the player’s FIRST login',
      'DATEDIFF returns negative values only',
      'Subqueries cannot sit in SELECT',
      'DISTINCT is ignored inside subqueries',
    ],
    answerIndex: 0,
    why: 'A player returning on Day 10 & Day 11 gets counted! Anchor to `MIN(event_date)` in a CTE or tuple `WHERE (player_id, DATE_SUB(event_date, INTERVAL 1 DAY)) IN (...)`.',
  },
  {
    id: 'sql-second-highest',
    title: 'Second Highest Salary (Handle Ties & NULL)',
    category: 'Subqueries / CTE',
    difficulty: 'Medium',
    prompt: 'Return the 2nd highest DISTINCT salary, or NULL if fewer than 2 distinct salaries exist.',
    table: {
      columns: ['id', 'salary'],
      rows: [
        { id: 'r1', id2: 1, salary: 100 },
        { id: 'r2', id2: 2, salary: 200 },
        { id: 'r3', id2: 3, salary: 200 },
        { id: 'r4', id2: 4, salary: 300 },
      ],
    },
    steps: [
      { clause: 'FROM Employee', detail: 'Note the tie at salary = 200!', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'WHERE salary < (SELECT MAX)', detail: 'Eliminate top salary 300.', activeRows: ['r1', 'r2', 'r3'] },
      { clause: 'SELECT MAX(salary)', detail: 'Returns 200 — and gracefully returns NULL if only 1 salary exists!', activeRows: ['r2', 'r3'] },
    ],
    brokenQuery: `SELECT salary FROM Employee
ORDER BY salary DESC
LIMIT 1 OFFSET 1;`,
    question: 'Which TWO cases break `LIMIT 1 OFFSET 1`?',
    options: [
      'Ties at top salary (returns 300 again!) & 1-row table (returns empty set, not NULL)',
      'Negative salaries crash OFFSET',
      'LIMIT requires GROUP BY',
      'ORDER BY ignores integers',
    ],
    answerIndex: 0,
    why: 'Use `SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee)` or `DENSE_RANK() = 2` wrapped in `MAX()`.',
  },
  {
    id: 'sql-dense-rank-top3',
    title: 'Department Top Three Salaries',
    category: 'Window Functions',
    difficulty: 'Hard',
    prompt: 'Find employees earning one of the top 3 DISTINCT salaries inside their department.',
    table: {
      columns: ['dept', 'emp', 'salary', 'dense_rk'],
      rows: [
        { id: 'r1', dept: 'Eng', emp: 'Max', salary: 90, dense_rk: 1 },
        { id: 'r2', dept: 'Eng', emp: 'Joe', salary: 85, dense_rk: 2 },
        { id: 'r3', dept: 'Eng', emp: 'Sam', salary: 85, dense_rk: 2 },
        { id: 'r4', dept: 'Eng', emp: 'Ann', salary: 70, dense_rk: 3 },
        { id: 'r5', dept: 'Eng', emp: 'Lee', salary: 60, dense_rk: 4 },
      ],
    },
    steps: [
      { clause: 'PARTITION BY dept ORDER BY salary DESC', detail: 'Rank employees independently per department.', activeRows: ['r1', 'r2', 'r3', 'r4', 'r5'] },
      { clause: 'DENSE_RANK()', detail: 'Ranks become 1, 2, 2, 3, 4 (no gap after tie!).', activeRows: ['r1', 'r2', 'r3', 'r4', 'r5'] },
      { clause: 'WHERE rk <= 3', detail: 'Keeps Max, Joe, Sam, Ann; drops Lee (rank 4)!', activeRows: ['r1', 'r2', 'r3', 'r4'] },
    ],
    brokenQuery: `WITH Ranked AS (
  SELECT *, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rk
  FROM Employee
) SELECT * FROM Ranked WHERE rk <= 3;`,
    question: 'Why does RANK() miss Ann ($70k) here?',
    options: [
      'RANK() skips 3 after the tie (1, 2, 2, 4) — use DENSE_RANK()',
      'RANK() needs GROUP BY dept',
      'ROW_NUMBER() keeps all ties',
      'PARTITION BY must be after WHERE',
    ],
    answerIndex: 0,
    why: '`RANK()` produces `1, 2, 2, 4`, skipping rank `3`! `DENSE_RANK()` produces `1, 2, 2, 3`, preserving top 3 distinct salaries.',
  },
  {
    id: 'sql-row-number-dedupe',
    title: 'Latest Record Per User (ROW_NUMBER)',
    category: 'Window Functions',
    difficulty: 'Medium',
    prompt: 'Return the single most recent order for each customer without collapsing columns.',
    table: {
      columns: ['cust', 'order_date', 'amt', 'rn'],
      rows: [
        { id: 'r1', cust: 'A', order_date: '2025-04-10', amt: 50, rn: 1 },
        { id: 'r2', cust: 'A', order_date: '2025-03-01', amt: 90, rn: 2 },
        { id: 'r3', cust: 'B', order_date: '2025-04-12', amt: 40, rn: 1 },
      ],
    },
    steps: [
      { clause: 'ROW_NUMBER() OVER (...)', detail: 'Number each customer’s orders newest-first (rn = 1, 2...).', activeRows: ['r1', 'r2', 'r3'] },
      { clause: 'WHERE rn = 1', detail: 'Keep strictly 1 latest order per customer with full amt column!', activeRows: ['r1', 'r3'] },
    ],
    brokenQuery: `SELECT cust, order_date, amt FROM Orders
WHERE ROW_NUMBER() OVER (PARTITION BY cust ORDER BY order_date DESC) = 1;`,
    question: 'Why does MySQL/Postgres reject this query?',
    options: [
      'Window functions cannot sit inside WHERE — wrap in a CTE first',
      'ROW_NUMBER() only accepts ASC order',
      'Missing GROUP BY cust',
      'Use HAVING rn = 1 without a CTE',
    ],
    answerIndex: 0,
    why: 'SQL evaluates `WHERE` BEFORE window functions! Compute `rn` inside a CTE/subquery, then filter `WHERE rn = 1` outside.',
  },
  {
    id: 'sql-lag-consecutive',
    title: 'Consecutive Numbers (LAG / LEAD)',
    category: 'Window Functions',
    difficulty: 'Medium',
    prompt: 'Find numbers that appear at least 3 times consecutively in order of `id`.',
    table: {
      columns: ['id', 'num', 'prev1', 'prev2'],
      rows: [
        { id: 'r1', id2: 1, num: 1, prev1: null, prev2: null },
        { id: 'r2', id2: 2, num: 1, prev1: 1, prev2: null },
        { id: 'r3', id2: 3, num: 1, prev1: 1, prev2: 1 },
        { id: 'r4', id2: 4, num: 2, prev1: 1, prev2: 1 },
      ],
    },
    steps: [
      { clause: 'LAG(num, 1) & LAG(num, 2)', detail: 'Peek 1 and 2 rows back without a 3-way self-join!', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'WHERE num = prev1 AND num = prev2', detail: 'Row 3 matches (1 = 1 = 1)!', activeRows: ['r3'] },
      { clause: 'SELECT DISTINCT num', detail: 'Avoid duplicate output if a run has 4+ identical values.', activeRows: ['r3'] },
    ],
    brokenQuery: `SELECT num FROM (
  SELECT num, LAG(num,1) OVER(ORDER BY id) p1, LAG(num,2) OVER(ORDER BY id) p2 FROM Logs
) t WHERE num = p1 AND num = p2;`,
    question: 'What small omission breaks a run of 4 ones `[1,1,1,1]`?',
    options: [
      'Missing DISTINCT — returns 1 twice',
      'Use LEAD instead of LAG',
      'LAG needs PARTITION BY num',
      'Replace AND with OR',
    ],
    answerIndex: 0,
    why: 'Both row 3 and row 4 match `1 = 1 = 1`! Add `SELECT DISTINCT num` so each qualifying value appears once.',
  },
  {
    id: 'sql-running-total-bus',
    title: 'Last Person to Fit on Bus (Running SUM)',
    category: 'Window Functions',
    difficulty: 'Medium',
    prompt: 'Passengers board in `turn` order; bus holds 1000kg max. Return the last person who fits.',
    table: {
      columns: ['turn', 'name', 'weight', 'run_sum'],
      rows: [
        { id: 'r1', turn: 1, name: 'Alice', weight: 250, run_sum: 250 },
        { id: 'r2', turn: 2, name: 'Alex', weight: 350, run_sum: 600 },
        { id: 'r3', turn: 3, name: 'John', weight: 400, run_sum: 1000 },
        { id: 'r4', turn: 4, name: 'Marie', weight: 200, run_sum: 1200 },
      ],
    },
    steps: [
      { clause: 'SUM(weight) OVER (ORDER BY turn)', detail: 'Accumulate boarding weight cleanly.', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'WHERE run_sum <= 1000', detail: 'Drop Marie (1200 > 1000).', activeRows: ['r1', 'r2', 'r3'] },
      { clause: 'ORDER BY turn DESC LIMIT 1', detail: 'John (1000kg exact!) is last to fit.', activeRows: ['r3'] },
    ],
    brokenQuery: `WITH Bus AS (
  SELECT name, turn, SUM(weight) OVER (PARTITION BY turn) AS s FROM Queue
) SELECT name FROM Bus WHERE s <= 1000 ORDER BY turn DESC LIMIT 1;`,
    question: 'What does `PARTITION BY turn` compute instead of a running total?',
    options: [
      'Each passenger’s own weight individually instead of cumulative sum!',
      'Total weight of the whole bus',
      'Average weight per turn',
      'Reverse running sum',
    ],
    answerIndex: 0,
    why: '`PARTITION BY turn` isolates every single row into its own bucket! Use `ORDER BY turn` (no partition) for a running total.',
  },
  {
    id: 'sql-not-in-null-trap',
    title: 'Employees Whose Manager Left (NOT IN Trap)',
    category: 'Subqueries / CTE',
    difficulty: 'Easy',
    prompt: 'Find employees with salary < 30000 whose `manager_id` is no longer present in `Employees`.',
    table: {
      columns: ['id', 'salary', 'manager_id'],
      rows: [
        { id: 'r1', id2: 1, salary: 20000, manager_id: 99 },
        { id: 'r2', id2: 2, salary: 25000, manager_id: null },
        { id: 'r3', id2: 3, salary: 50000, manager_id: 1 },
      ],
    },
    steps: [
      { clause: 'WHERE salary < 30000 AND manager_id IS NOT NULL', detail: 'Skip CEO (NULL manager).', activeRows: ['r1'] },
      { clause: 'AND NOT EXISTS (...)', detail: 'Manager 99 is missing → employee 1 matches safely!', activeRows: ['r1'] },
    ],
    brokenQuery: `SELECT employee_id FROM Employees
WHERE salary < 30000
  AND manager_id NOT IN (SELECT manager_id FROM Employees);`,
    question: 'Why does `NOT IN (subquery)` silently return 0 rows here?',
    options: [
      'A single NULL inside the subquery turns EVERY comparison into UNKNOWN!',
      'NOT IN only works on strings',
      'Subquery must have ORDER BY',
      'Use IN instead of NOT IN',
    ],
    answerIndex: 0,
    why: 'SQL three-valued logic evaluates `99 NOT IN (1, NULL)` as `UNKNOWN` → 0 rows! Prefer `NOT EXISTS` or filter `WHERE id IS NOT NULL`.',
  },
  {
    id: 'sql-product-sales-first-year',
    title: 'Product Sales — First Year Quantity',
    category: 'Subqueries / CTE',
    difficulty: 'Medium',
    prompt: 'Return product_id, first_year, quantity, and price for the earliest sale year of each product.',
    table: {
      columns: ['product_id', 'year', 'qty', 'price'],
      rows: [
        { id: 'r1', product_id: 100, year: 2008, qty: 10, price: 5000 },
        { id: 'r2', product_id: 100, year: 2009, qty: 12, price: 5000 },
        { id: 'r3', product_id: 200, year: 2011, qty: 15, price: 9000 },
      ],
    },
    steps: [
      { clause: 'GROUP BY product_id → MIN(year)', detail: 'Find (100, 2008) and (200, 2011).', activeRows: ['r1', 'r3'] },
      { clause: 'WHERE (product_id, year) IN (...)', detail: 'Pull the matching qty & price from the exact first-year row!', activeRows: ['r1', 'r3'] },
    ],
    brokenQuery: `SELECT product_id, MIN(year) AS first_year, quantity, price
FROM Sales GROUP BY product_id;`,
    question: 'What goes wrong selecting ungrouped `quantity` and `price`?',
    options: [
      'Errors in strict SQL mode (or grabs random row values unrelated to MIN(year)!)',
      'MIN(year) converts price to NULL',
      'GROUP BY sorts descending automatically',
      'Nothing — SQL always aligns them automatically',
    ],
    answerIndex: 0,
    why: 'Never select unaggregated columns with `GROUP BY`. Filter with `WHERE (product_id, year) IN (SELECT product_id, MIN(year) ...)`!',
  },
  {
    id: 'sql-delete-duplicates',
    title: 'Delete Duplicate Emails (Keep Smallest ID)',
    category: 'JOINs',
    difficulty: 'Easy',
    prompt: 'Delete duplicate emails in-place, keeping only the row with the smallest `id`.',
    table: {
      columns: ['id', 'email'],
      rows: [
        { id: 'r1', id2: 1, email: 'a@b.com' },
        { id: 'r2', id2: 2, email: 'c@d.com' },
        { id: 'r3', id2: 3, email: 'a@b.com' },
      ],
    },
    steps: [
      { clause: 'Person p1 JOIN Person p2', detail: 'Match same email where p1.id > p2.id.', activeRows: ['r3'] },
      { clause: 'DELETE p1', detail: 'Removes id=3 while safely keeping id=1 & id=2!', activeRows: ['r1', 'r2'] },
    ],
    brokenQuery: `DELETE p1 FROM Person p1
JOIN Person p2 ON p1.email = p2.email AND p1.id < p2.id;`,
    question: 'What disaster does `p1.id < p2.id` cause?',
    options: [
      'Deletes the smallest ID (id=1) instead of the later duplicate (id=3)!',
      'Deletes the entire table',
      'Deletes nothing because emails match',
      'Only deletes NULL emails',
    ],
    answerIndex: 0,
    why: 'Always delete the larger ID (`p1.id > p2.id`) so the earliest original record survives!',
  },
  {
    id: 'sql-cte-ratio',
    title: 'Immediate Food Delivery II',
    category: 'Conditional Agg',
    difficulty: 'Medium',
    prompt: 'Percentage of customers whose VERY FIRST order was delivered on the same day ordered.',
    table: {
      columns: ['cust', 'order_date', 'pref_date'],
      rows: [
        { id: 'r1', cust: 1, order_date: '2025-08-01', pref_date: '2025-08-01' },
        { id: 'r2', cust: 2, order_date: '2025-08-02', pref_date: '2025-08-05' },
        { id: 'r3', cust: 2, order_date: '2025-08-09', pref_date: '2025-08-09' },
      ],
    },
    steps: [
      { clause: 'WHERE (cust, order_date) IN MIN', detail: 'Isolate first orders: r1 (immediate) & r2 (scheduled).', activeRows: ['r1', 'r2'] },
      { clause: 'AVG(order_date = pref_date) * 100', detail: '1 / 2 = 50.00%!', activeRows: ['r1'] },
    ],
    brokenQuery: `SELECT ROUND(AVG(order_date = customer_pref_delivery_date)*100, 2)
FROM Delivery;`,
    question: 'What key constraint did this query skip?',
    options: [
      'Filtering down to each customer’s FIRST order only',
      'Rounding to 4 decimal places',
      'Adding GROUP BY delivery_id',
      'Using UNION instead of AVG',
    ],
    answerIndex: 0,
    why: 'Including repeat orders like r3 inflates the ratio! Filter to `(customer_id, MIN(order_date))` first.',
  },
  {
    id: 'sql-anti-join-visits',
    title: 'Visits Without Transactions (Anti-Join)',
    category: 'JOINs',
    difficulty: 'Easy',
    prompt: 'Find customer IDs who visited the mall but made zero transactions, plus the count of such visits.',
    table: {
      columns: ['visit_id', 'cust_id', 'tx_id'],
      rows: [
        { id: 'r1', visit_id: 1, cust_id: 23, tx_id: 12 },
        { id: 'r2', visit_id: 4, cust_id: 30, tx_id: null },
        { id: 'r3', visit_id: 5, cust_id: 54, tx_id: null },
        { id: 'r4', visit_id: 6, cust_id: 96, tx_id: null },
      ],
    },
    steps: [
      { clause: 'LEFT JOIN Transactions', detail: 'Keep visits even when no matching tx exists.', activeRows: ['r1', 'r2', 'r3', 'r4'] },
      { clause: 'WHERE t.transaction_id IS NULL', detail: 'Anti-join keeps ONLY visits with 0 transactions!', activeRows: ['r2', 'r3', 'r4'] },
      { clause: 'GROUP BY v.customer_id', detail: 'Count non-buying visits per customer.', activeRows: ['r2', 'r3', 'r4'] },
    ],
    brokenQuery: `SELECT v.customer_id, COUNT(*)
FROM Visits v INNER JOIN Transactions t ON v.visit_id = t.visit_id
WHERE t.transaction_id IS NULL GROUP BY v.customer_id;`,
    question: 'Why does this query ALWAYS return 0 rows?',
    options: [
      'INNER JOIN already deleted every NULL-tx row before WHERE runs!',
      'COUNT(*) cannot handle NULLs',
      'GROUP BY must be on v.visit_id',
      'Use = NULL instead of IS NULL',
    ],
    answerIndex: 0,
    why: 'The classic LEFT ANTI-JOIN pattern requires `LEFT JOIN ... WHERE right.key IS NULL`!',
  },
  {
    id: 'sql-group-concat',
    title: 'Group Sold Products by Date',
    category: 'GROUP BY / HAVING',
    difficulty: 'Easy',
    prompt: 'For each sell_date, return unique product count and comma-separated sorted product names.',
    table: {
      columns: ['sell_date', 'product'],
      rows: [
        { id: 'r1', sell_date: '2025-05-30', product: 'Headphone' },
        { id: 'r2', sell_date: '2025-05-30', product: 'Basketball' },
        { id: 'r3', sell_date: '2025-05-30', product: 'Basketball' },
      ],
    },
    steps: [
      { clause: 'GROUP BY sell_date', detail: 'Bucket all products sold on May 30.', activeRows: ['r1', 'r2', 'r3'] },
      { clause: 'COUNT(DISTINCT product)', detail: '2 unique items (ignores duplicate Basketball).', activeRows: ['r1', 'r2'] },
      { clause: 'GROUP_CONCAT(DISTINCT ... ORDER BY)', detail: 'Basketball,Headphone (sorted, deduped)!', activeRows: ['r1', 'r2'] },
    ],
    brokenQuery: `SELECT sell_date, COUNT(*) AS num_sold,
       GROUP_CONCAT(product ORDER BY product) AS products
FROM Activities GROUP BY sell_date;`,
    question: 'What bug hits when the same product sells twice in one day?',
    options: [
      'Duplicates appear in BOTH count and list — add DISTINCT inside both!',
      'ORDER BY must be outside GROUP_CONCAT',
      'COUNT(*) ignores strings',
      'Replace GROUP BY with PARTITION BY',
    ],
    answerIndex: 0,
    why: 'Always pass `DISTINCT` into both `COUNT(DISTINCT product)` and `GROUP_CONCAT(DISTINCT product ORDER BY product)`!',
  },
  {
    id: 'sql-union-all-movies',
    title: 'Combine Two Rankings (UNION ALL vs UNION)',
    category: 'Subqueries / CTE',
    difficulty: 'Medium',
    prompt: 'Return the most active reviewer name AND the top-rated February movie in one 2-row column.',
    table: {
      columns: ['result'],
      rows: [
        { id: 'r1', result: 'Daniel' },
        { id: 'r2', result: 'Daniel' },
      ],
    },
    steps: [
      { clause: 'Query 1 LIMIT 1', detail: 'Top reviewer is named "Daniel".', activeRows: ['r1'] },
      { clause: 'Query 2 LIMIT 1', detail: 'Top movie ALSO happens to be titled "Daniel"!', activeRows: ['r2'] },
      { clause: 'UNION ALL', detail: 'Preserves BOTH rows instead of silently collapsing to 1!', activeRows: ['r1', 'r2'] },
    ],
    brokenQuery: `(SELECT name AS results FROM TopUser LIMIT 1)
UNION
(SELECT title AS results FROM TopMovie LIMIT 1);`,
    question: 'When does `UNION` silently drop a valid row?',
    options: [
      'When the top user’s name equals the top movie’s title — use UNION ALL!',
      'When LIMIT 1 is used inside parentheses',
      'When columns are aliased differently',
      'UNION never drops rows',
    ],
    answerIndex: 0,
    why: '`UNION` deduplicates across both sets! Whenever both outputs are logically distinct entities that might share text, use `UNION ALL`.',
  },
  {
    id: 'sql-pivot-reformat',
    title: 'Customer Who Bought All Products',
    category: 'GROUP BY / HAVING',
    difficulty: 'Medium',
    prompt: 'Find every customer_id that purchased ALL products listed in the `Product` catalog table.',
    table: {
      columns: ['customer_id', 'distinct_bought', 'catalog_total'],
      rows: [
        { id: 'r1', customer_id: 1, distinct_bought: 2, catalog_total: 2 },
        { id: 'r2', customer_id: 2, distinct_bought: 1, catalog_total: 2 },
        { id: 'r3', customer_id: 3, distinct_bought: 2, catalog_total: 2 },
      ],
    },
    steps: [
      { clause: 'GROUP BY customer_id', detail: 'Collect each customer’s purchases.', activeRows: ['r1', 'r2', 'r3'] },
      { clause: 'HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(*))', detail: 'Matches customer 1 & 3 (bought every item)!', activeRows: ['r1', 'r3'] },
    ],
    brokenQuery: `SELECT customer_id FROM Customer
GROUP BY customer_id
HAVING COUNT(product_key) = (SELECT COUNT(*) FROM Product);`,
    question: 'How does customer 2 cheat this broken query?',
    options: [
      'Buying product #1 twice makes COUNT = 2 even though product #2 was never bought!',
      'NULL product keys make HAVING true',
      'GROUP BY merges customers 1 & 2',
      'Subqueries cannot return integers',
    ],
    answerIndex: 0,
    why: 'Use `COUNT(DISTINCT product_key)` to enforce relational division — buying the same item twice shouldn’t count as buying all items!',
  },
];
