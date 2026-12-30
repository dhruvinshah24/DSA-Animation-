// DSA Quest Full-Stack Backend API (Zero external dependencies · Node 26 + native SQLite)
// Provides: Auth (scrypt + revocable sessions), Cloud Progress Sync, Code Runner (JS/SQL/Python),
// Submission History, Public Leaderboard, and Personal Analytics!
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDatabase } from './db.js';
import { hashPassword, verifyPassword, issueToken, hashToken, extractBearerToken, validateCredentials } from './auth.js';
import { detectRuntimes, executeJavaScript, executeSql, executePython } from './runner.js';

const PORT = Number(process.env.PORT || 4000);
const MAX_BODY_BYTES = 128 * 1024;
const ALLOWED_LANGS = new Set(['js', 'python', 'sql', 'cpp']);

export function createApiServer({ dbPath } = {}) {
  const { db, stmt } = createDatabase(dbPath);
  const runtimes = detectRuntimes();
  const startedAt = Date.now();
  const rateHits = new Map(); // ip -> { count, resetAt }

  function checkRateLimit(ip, limit = 120, windowMs = 60_000) {
    const now = Date.now();
    const rec = rateHits.get(ip);
    if (!rec || now > rec.resetAt) {
      rateHits.set(ip, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (rec.count >= limit) return false;
    rec.count++;
    return true;
  }

  function send(res, status, body) {
    const data = JSON.stringify(body);
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end(data);
  }

  function readJson(req) {
    return new Promise((resolve, reject) => {
      let bytes = 0;
      const chunks = [];
      req.on('data', (chunk) => {
        bytes += chunk.length;
        if (bytes > MAX_BODY_BYTES) {
          reject(Object.assign(new Error('Payload too large.'), { status: 413 }));
          req.destroy();
          return;
        }
        chunks.push(chunk);
      });
      req.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        if (!raw) return resolve({});
        try {
          resolve(JSON.parse(raw));
        } catch {
          reject(Object.assign(new Error('Invalid JSON body.'), { status: 400 }));
        }
      });
      req.on('error', reject);
    });
  }

  function getAuthUser(req) {
    const token = extractBearerToken(req);
    if (!token) return null;
    const row = stmt.getSession.get(hashToken(token));
    if (!row) return null;
    if (row.expires_at < Date.now()) {
      stmt.deleteSession.run(row.token_hash);
      return null;
    }
    return {
      tokenHash: row.token_hash,
      id: row.user_id,
      username: row.username,
      email: row.email,
      xp: row.xp,
      streak: row.streak,
      createdAt: row.created_at,
    };
  }

  const server = http.createServer(async (req, res) => {
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    const pathname = urlObj.pathname;
    const method = req.method || 'GET';

    if (method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      });
      res.end();
      return;
    }

    const ip = req.socket?.remoteAddress || 'local';
    if (!checkRateLimit(ip)) {
      return send(res, 429, { error: 'Too many requests. Please slow down.' });
    }

    try {
      // ── Health & Runtime Capabilities ────────────────────────────────────
      if (method === 'GET' && pathname === '/api/health') {
        const counts = stmt.counts.get();
        return send(res, 200, {
          ok: true,
          service: 'DSA Quest API',
          version: '2.0.0',
          uptimeSec: Math.floor((Date.now() - startedAt) / 1000),
          runtimes,
          stats: counts,
        });
      }

      // ── Auth: Register ───────────────────────────────────────────────────
      if (method === 'POST' && pathname === '/api/auth/register') {
        const body = await readJson(req);
        const check = validateCredentials({ ...body, isRegister: true });
        if (!check.ok) return send(res, 400, { error: check.error });
        if (stmt.findUserByEmail.get(check.email)) {
          return send(res, 409, { error: 'An account with that email already exists.' });
        }
        if (stmt.findUserByUsername.get(check.username)) {
          return send(res, 409, { error: 'That username is already taken.' });
        }
        const { hash, salt } = hashPassword(check.password);
        const info = stmt.createUser.run(check.username, check.email, hash, salt);
        const userId = Number(info.lastInsertRowid);
        const { token, tokenHash, expiresAt } = issueToken();
        stmt.createSession.run(tokenHash, userId, expiresAt);
        const user = stmt.findUserById.get(userId);
        return send(res, 201, { token, user });
      }

      // ── Auth: Login ──────────────────────────────────────────────────────
      if (method === 'POST' && pathname === '/api/auth/login') {
        const body = await readJson(req);
        const check = validateCredentials({ ...body, isRegister: false });
        if (!check.ok) return send(res, 400, { error: check.error });
        const row = stmt.findUserByEmail.get(check.email);
        if (!row || !verifyPassword(check.password, row.password_hash, row.salt)) {
          return send(res, 401, { error: 'Invalid email or password.' });
        }
        const { token, tokenHash, expiresAt } = issueToken();
        stmt.createSession.run(tokenHash, row.id, expiresAt);
        return send(res, 200, {
          token,
          user: { id: row.id, username: row.username, email: row.email, xp: row.xp, streak: row.streak, created_at: row.created_at },
        });
      }

      // ── Auth: Logout ─────────────────────────────────────────────────────
      if (method === 'POST' && pathname === '/api/auth/logout') {
        const auth = getAuthUser(req);
        if (auth) stmt.deleteSession.run(auth.tokenHash);
        return send(res, 200, { ok: true });
      }

      // ── Auth: Me ─────────────────────────────────────────────────────────
      if (method === 'GET' && pathname === '/api/auth/me') {
        const auth = getAuthUser(req);
        if (!auth) return send(res, 401, { error: 'Authentication required.' });
        const solved = stmt.userAcceptedDistinct.get(auth.id);
        return send(res, 200, {
          user: { id: auth.id, username: auth.username, email: auth.email, xp: auth.xp, streak: auth.streak, created_at: auth.createdAt },
          acceptedDistinct: solved?.solved_distinct || 0,
        });
      }

      // ── Cloud Progress Sync (GET / PUT) ──────────────────────────────────
      if (method === 'GET' && pathname === '/api/progress') {
        const auth = getAuthUser(req);
        if (!auth) return send(res, 401, { error: 'Authentication required.' });
        const row = stmt.getProgress.get(auth.id);
        return send(res, 200, {
          progress: row ? JSON.parse(row.payload_json) : null,
          updatedAt: row?.updated_at || null,
        });
      }

      if (method === 'PUT' && pathname === '/api/progress') {
        const auth = getAuthUser(req);
        if (!auth) return send(res, 401, { error: 'Authentication required.' });
        const body = await readJson(req);
        if (!body?.progress || typeof body.progress !== 'object' || Array.isArray(body.progress)) {
          return send(res, 400, { error: 'Expected progress object.' });
        }
        const xp = Math.max(0, Math.min(1_000_000, Math.floor(Number(body.progress.xp) || 0)));
        const streak = Math.max(0, Math.min(10_000, Math.floor(Number(body.progress.streak) || 0)));
        const clean = { ...body.progress, xp, streak };
        stmt.upsertProgress.run(auth.id, JSON.stringify(clean));
        stmt.updateUserStats.run(xp, streak, auth.id);
        return send(res, 200, { ok: true, xp, streak, updatedAt: new Date().toISOString() });
      }

      // ── Code Execution Endpoint (JS / SQL / Python / C++) ────────────────
      if (method === 'POST' && pathname === '/api/execute') {
        const body = await readJson(req);
        const lang = String(body.lang || '').toLowerCase();
        const problemId = String(body.problemId || 'sandbox').slice(0, 64);
        const code = String(body.code || '');
        if (!ALLOWED_LANGS.has(lang)) {
          return send(res, 400, { error: `Unsupported language "${lang}".` });
        }
        if (code.length > 40_000) {
          return send(res, 400, { error: 'Code exceeds 40KB limit.' });
        }

        let result;
        if (lang === 'js') {
          result = executeJavaScript({
            code,
            fnName: String(body.fnName || 'solution').replace(/[^a-zA-Z0-9_$]/g, ''),
            tests: Array.isArray(body.tests) ? body.tests.slice(0, 20) : [],
          });
        } else if (lang === 'sql') {
          result = executeSql({
            schemaSQL: String(body.schemaSQL || ''),
            query: code,
            expectedRows: Array.isArray(body.expectedRows) ? body.expectedRows : [],
          });
        } else if (lang === 'python') {
          result = await executePython({
            code,
            fnName: String(body.fnName || 'solution').replace(/[^a-zA-Z0-9_]/g, ''),
            tests: Array.isArray(body.tests) ? body.tests.slice(0, 20) : [],
            pythonBin: runtimes.python.bin,
          });
        } else {
          return send(res, 501, {
            status: 'COMPILER_UNAVAILABLE',
            error: runtimes.cpp.available
              ? 'C++ sandboxing is disabled in this environment — use external compiler.'
              : 'No local g++/clang++ compiler detected on server.',
          });
        }

        const auth = getAuthUser(req);
        let submissionId = null;
        if (auth) {
          const info = stmt.insertSubmission.run(
            auth.id,
            problemId,
            lang,
            code,
            result.status || 'ERROR',
            result.passedCount || 0,
            result.totalCount || 0,
            result.runtimeMs || 0,
            String(result.error || '').slice(0, 500)
          );
          submissionId = Number(info.lastInsertRowid);
          if (result.status === 'ACCEPTED') {
            stmt.addUserXp.run(25, auth.id);
          }
        }
        return send(res, 200, { ...result, submissionId, executedBy: 'server' });
      }

      // ── Submissions History ──────────────────────────────────────────────
      if (method === 'GET' && pathname === '/api/submissions') {
        const auth = getAuthUser(req);
        if (!auth) return send(res, 401, { error: 'Authentication required.' });
        const problemId = urlObj.searchParams.get('problemId');
        const limit = Math.max(1, Math.min(50, Number(urlObj.searchParams.get('limit')) || 20));
        const rows = problemId
          ? stmt.listSubmissionsByProblem.all(auth.id, problemId, limit)
          : stmt.listSubmissions.all(auth.id, limit);
        return send(res, 200, { submissions: rows });
      }

      // ── Public Leaderboard ───────────────────────────────────────────────
      if (method === 'GET' && pathname === '/api/leaderboard') {
        const limit = Math.max(1, Math.min(50, Number(urlObj.searchParams.get('limit')) || 15));
        const rows = stmt.leaderboard.all(limit);
        return send(res, 200, { leaderboard: rows });
      }

      // ── Personal Server Analytics ────────────────────────────────────────
      if (method === 'GET' && pathname === '/api/analytics') {
        const auth = getAuthUser(req);
        if (!auth) return send(res, 401, { error: 'Authentication required.' });
        const byLang = stmt.userSubStats.all(auth.id);
        const solved = stmt.userAcceptedDistinct.get(auth.id);
        const recent = stmt.listSubmissions.all(auth.id, 8);
        return send(res, 200, {
          byLanguage: byLang,
          acceptedDistinct: solved?.solved_distinct || 0,
          recent,
        });
      }

      // ── Export Authenticated User Archive (JSON) ─────────────────────────
      if (method === 'GET' && pathname === '/api/export') {
        const auth = getAuthUser(req);
        if (!auth) return send(res, 401, { error: 'Authentication required.' });
        const snap = stmt.getProgress.get(auth.id);
        const subs = stmt.listSubmissions.all(auth.id, 100);
        return send(res, 200, {
          exportedAt: new Date().toISOString(),
          user: { id: auth.id, username: auth.username, xp: auth.xp, streak: auth.streak },
          progress: snap ? JSON.parse(snap.payload_json) : null,
          submissions: subs,
        });
      }

      // ── Public Profile Endpoint (never leaks email/hash) ─────────────────
      if (method === 'GET' && pathname.startsWith('/api/u/')) {
        const uname = decodeURIComponent(pathname.slice('/api/u/'.length)).trim();
        const u = stmt.findUserByUsername.get(uname);
        if (!u) return send(res, 404, { error: 'User not found.' });
        const solved = stmt.userAcceptedDistinct.get(u.id);
        const byLang = stmt.userSubStats.all(u.id);
        return send(res, 200, {
          profile: {
            username: u.username,
            xp: u.xp,
            streak: u.streak,
            joinedAt: u.created_at,
            acceptedDistinct: solved?.solved_distinct || 0,
            byLanguage: byLang,
          },
        });
      }

      return send(res, 404, { error: `Route not found: ${method} ${pathname}` });
    } catch (err) {
      const code = err?.status || 500;
      return send(res, code, { error: err?.message || 'Internal server error.' });
    }
  });

  // Periodic expired session cleanup
  const cleanup = setInterval(() => {
    try { stmt.purgeExpiredSessions.run(Date.now()); } catch {}
  }, 60 * 60 * 1000);
  cleanup.unref?.();

  return {
    server,
    db,
    runtimes,
    close: () =>
      new Promise((resolve) => {
        clearInterval(cleanup);
        server.close(() => {
          try { db.close(); } catch {}
          resolve();
        });
      }),
  };
}

// Direct CLI entrypoint (never binds port when imported by tests)
const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const { server, runtimes } = createApiServer();
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`DSA Quest API running at http://127.0.0.1:${PORT}`);
    console.log('Runtimes:', JSON.stringify(runtimes));
  });
}
