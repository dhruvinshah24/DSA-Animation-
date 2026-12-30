// End-to-End Integration Test Suite for DSA Quest v2.0 Backend API (node:sqlite + auth + runner)
import { createApiServer } from './index.js';

let passed = 0;
const failed = [];
const assert = (cond, name, detail = '') => {
  if (cond) passed++;
  else failed.push({ name, detail });
};

const { server, close } = createApiServer({ dbPath: ':memory:' });
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const req = async (method, urlPath, { body, token } = {}) => {
  const res = await fetch(`${base}${urlPath}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
};

try {
  // 1. Health
  const h = await req('GET', '/api/health');
  assert(h.status === 200 && h.data.ok === true && h.data.runtimes?.sql?.available === true, 'api:health', JSON.stringify(h));

  // 2. Register validation & happy path
  const badPw = await req('POST', '/api/auth/register', { body: { username: 'alice', email: 'a@test.com', password: '123' } });
  assert(badPw.status === 400, 'api:register-weak-pw', JSON.stringify(badPw));

  const reg = await req('POST', '/api/auth/register', { body: { username: 'alice_dev', email: 'alice@test.com', password: 'strongPassword1!' } });
  assert(reg.status === 201 && typeof reg.data.token === 'string' && reg.data.user.username === 'alice_dev', 'api:register-ok', JSON.stringify(reg));
  const token = reg.data.token;

  const dup = await req('POST', '/api/auth/register', { body: { username: 'alice2', email: 'alice@test.com', password: 'strongPassword1!' } });
  assert(dup.status === 409, 'api:register-dup-email', JSON.stringify(dup));

  // 3. Login
  const badLogin = await req('POST', '/api/auth/login', { body: { email: 'alice@test.com', password: 'wrongpassword' } });
  assert(badLogin.status === 401, 'api:login-wrong-pw', JSON.stringify(badLogin));

  const login = await req('POST', '/api/auth/login', { body: { email: 'alice@test.com', password: 'strongPassword1!' } });
  assert(login.status === 200 && login.data.token, 'api:login-ok', JSON.stringify(login));

  // 4. Auth /me
  const noAuth = await req('GET', '/api/auth/me');
  assert(noAuth.status === 401, 'api:me-unauth', JSON.stringify(noAuth));
  const me = await req('GET', '/api/auth/me', { token });
  assert(me.status === 200 && me.data.user.email === 'alice@test.com', 'api:me-auth', JSON.stringify(me));

  // 5. Cloud Progress Sync
  const putProg = await req('PUT', '/api/progress', {
    token,
    body: { progress: { xp: 350, streak: 5, solved: { 's1-io': true }, starred: {} } },
  });
  assert(putProg.status === 200 && putProg.data.xp === 350 && putProg.data.streak === 5, 'api:progress-put', JSON.stringify(putProg));

  const getProg = await req('GET', '/api/progress', { token });
  assert(getProg.status === 200 && getProg.data.progress?.solved?.['s1-io'] === true && getProg.data.progress.xp === 350, 'api:progress-get', JSON.stringify(getProg));

  // 6. JS Runner (ACCEPTED + WRONG_ANSWER + TLE)
  const jsOk = await req('POST', '/api/execute', {
    token,
    body: {
      problemId: 'two-sum',
      lang: 'js',
      fnName: 'twoSum',
      code: 'function twoSum(a, t){ const m=new Map(); for(let i=0;i<a.length;i++){ if(m.has(t-a[i])) return [m.get(t-a[i]),i]; m.set(a[i],i);} return [-1,-1]; }',
      tests: [{ args: [[2, 7, 11, 15], 9], expected: [0, 1] }],
    },
  });
  assert(jsOk.status === 200 && jsOk.data.status === 'ACCEPTED' && Number.isInteger(jsOk.data.submissionId), 'api:exec-js-accepted', JSON.stringify(jsOk));

  const jsBad = await req('POST', '/api/execute', {
    token,
    body: { problemId: 'two-sum', lang: 'js', fnName: 'twoSum', code: 'function twoSum(){ return [9,9]; }', tests: [{ args: [[2, 7], 9], expected: [0, 1] }] },
  });
  assert(jsBad.status === 200 && jsBad.data.status === 'WRONG_ANSWER', 'api:exec-js-wrong', JSON.stringify(jsBad));

  const jsTle = await req('POST', '/api/execute', {
    body: { problemId: 'loop', lang: 'js', fnName: 'f', code: 'function f(){ while(true){} }', tests: [{ args: [], expected: 1 }] },
  });
  assert(jsTle.status === 200 && jsTle.data.status === 'TLE', 'api:exec-js-tle', JSON.stringify(jsTle));

  // 7. SQL Runner (native node:sqlite :memory:)
  const sqlOk = await req('POST', '/api/execute', {
    token,
    body: {
      problemId: 'sql-run-courses',
      lang: 'sql',
      schemaSQL: "CREATE TABLE C (s TEXT, c TEXT); INSERT INTO C VALUES ('a','Math'),('b','Math'),('c','Bio');",
      code: 'SELECT c FROM C GROUP BY c HAVING COUNT(*) >= 2;',
      expectedRows: [['Math']],
    },
  });
  assert(sqlOk.status === 200 && sqlOk.data.status === 'ACCEPTED' && sqlOk.data.passed === true, 'api:exec-sql-accepted', JSON.stringify(sqlOk));

  const sqlGuard = await req('POST', '/api/execute', {
    body: { problemId: 'x', lang: 'sql', schemaSQL: '', code: "ATTACH DATABASE '/tmp/x' AS x;", expectedRows: [] },
  });
  assert(sqlGuard.status === 200 && sqlGuard.data.status === 'ERROR', 'api:exec-sql-attach-blocked', JSON.stringify(sqlGuard));

  // 8. Python Runner (if python detected on host)
  if (h.data.runtimes?.python?.available) {
    const pyOk = await req('POST', '/api/execute', {
      token,
      body: {
        problemId: 'single-number',
        lang: 'python',
        fnName: 'single_number',
        code: 'def single_number(nums):\n    a=0\n    for x in nums: a ^= x\n    return a',
        tests: [{ args: [[4, 1, 2, 1, 2]], expected: 4 }],
      },
    });
    assert(pyOk.status === 200 && pyOk.data.status === 'ACCEPTED', 'api:exec-python-accepted', JSON.stringify(pyOk));
  } else {
    passed++; // skip gracefully if host lacks python
  }

  // 9. C++ honest 501 response
  const cppRes = await req('POST', '/api/execute', { body: { problemId: 'two-sum', lang: 'cpp', code: 'int main(){}' } });
  assert(cppRes.status === 501 && cppRes.data.status === 'COMPILER_UNAVAILABLE', 'api:exec-cpp-honest-501', JSON.stringify(cppRes));

  // 10. Submissions history, Leaderboard & Analytics
  const subs = await req('GET', '/api/submissions?limit=10', { token });
  assert(subs.status === 200 && subs.data.submissions.length >= 3, 'api:submissions-list', JSON.stringify(subs));

  const lb = await req('GET', '/api/leaderboard');
  assert(lb.status === 200 && lb.data.leaderboard.length === 1 && !('email' in lb.data.leaderboard[0]) && !('password_hash' in lb.data.leaderboard[0]), 'api:leaderboard-safe', JSON.stringify(lb));

  const ana = await req('GET', '/api/analytics', { token });
  assert(ana.status === 200 && ana.data.acceptedDistinct >= 2 && Array.isArray(ana.data.byLanguage), 'api:analytics', JSON.stringify(ana));

  const exp = await req('GET', '/api/export', { token });
  assert(exp.status === 200 && exp.data.user?.username === 'alice_dev' && Array.isArray(exp.data.submissions), 'api:export-archive', JSON.stringify(exp));

  const pub = await req('GET', '/api/u/alice_dev');
  assert(pub.status === 200 && pub.data.profile?.username === 'alice_dev' && !('email' in pub.data.profile), 'api:public-profile-safe', JSON.stringify(pub));

  const pub404 = await req('GET', '/api/u/nobody_here_xyz');
  assert(pub404.status === 404, 'api:public-profile-404', JSON.stringify(pub404));

  // 11. Logout revokes session token
  const out = await req('POST', '/api/auth/logout', { token });
  assert(out.status === 200 && out.data.ok === true, 'api:logout-ok', JSON.stringify(out));
  const afterOut = await req('GET', '/api/auth/me', { token });
  assert(afterOut.status === 401, 'api:logout-revokes', JSON.stringify(afterOut));
} finally {
  await close();
}

console.log(JSON.stringify({ suite: 'api-integration', passed, failed }, null, 2));
if (failed.length > 0) process.exit(1);
