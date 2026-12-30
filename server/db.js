// Production-grade SQLite Database Layer using Node's native node:sqlite (DatabaseSync)
// Zero native compile dependencies — WAL mode, Foreign Keys, Prepared Statements only!
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');

export function createDatabase(dbPath = path.join(DATA_DIR, 'dsaquest.db')) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA synchronous = NORMAL;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      xp INTEGER NOT NULL DEFAULT 0,
      streak INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS progress_snapshots (
      user_id INTEGER PRIMARY KEY,
      payload_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      problem_id TEXT NOT NULL,
      lang TEXT NOT NULL,
      code TEXT NOT NULL,
      status TEXT NOT NULL,
      passed_count INTEGER NOT NULL DEFAULT 0,
      total_count INTEGER NOT NULL DEFAULT 0,
      runtime_ms REAL NOT NULL DEFAULT 0,
      error_msg TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_submissions_user_prob ON submissions(user_id, problem_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  `);

  // Prepared statement repository
  const stmt = {
    createUser: db.prepare(
      'INSERT INTO users (username, email, password_hash, salt) VALUES (?, ?, ?, ?)'
    ),
    findUserByEmail: db.prepare('SELECT * FROM users WHERE email = ?'),
    findUserByUsername: db.prepare('SELECT * FROM users WHERE username = ?'),
    findUserById: db.prepare(
      'SELECT id, username, email, xp, streak, created_at FROM users WHERE id = ?'
    ),
    updateUserStats: db.prepare('UPDATE users SET xp = ?, streak = ? WHERE id = ?'),
    addUserXp: db.prepare('UPDATE users SET xp = xp + ? WHERE id = ?'),

    createSession: db.prepare(
      'INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)'
    ),
    getSession: db.prepare(
      'SELECT s.token_hash, s.user_id, s.expires_at, u.username, u.email, u.xp, u.streak, u.created_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?'
    ),
    deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
    purgeExpiredSessions: db.prepare('DELETE FROM sessions WHERE expires_at < ?'),

    getProgress: db.prepare('SELECT payload_json, updated_at FROM progress_snapshots WHERE user_id = ?'),
    upsertProgress: db.prepare(
      `INSERT INTO progress_snapshots (user_id, payload_json, updated_at)
       VALUES (?, ?, datetime('now'))
       ON CONFLICT(user_id) DO UPDATE SET payload_json = excluded.payload_json, updated_at = datetime('now')`
    ),

    insertSubmission: db.prepare(
      `INSERT INTO submissions (user_id, problem_id, lang, code, status, passed_count, total_count, runtime_ms, error_msg)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ),
    listSubmissions: db.prepare(
      `SELECT id, problem_id, lang, code, status, passed_count, total_count, runtime_ms, error_msg, created_at
       FROM submissions WHERE user_id = ? ORDER BY id DESC LIMIT ?`
    ),
    listSubmissionsByProblem: db.prepare(
      `SELECT id, problem_id, lang, code, status, passed_count, total_count, runtime_ms, error_msg, created_at
       FROM submissions WHERE user_id = ? AND problem_id = ? ORDER BY id DESC LIMIT ?`
    ),
    userSubStats: db.prepare(
      `SELECT lang,
              COUNT(*) AS total,
              SUM(CASE WHEN status = 'ACCEPTED' THEN 1 ELSE 0 END) AS accepted,
              ROUND(AVG(runtime_ms), 2) AS avg_ms
       FROM submissions WHERE user_id = ? GROUP BY lang`
    ),
    userAcceptedDistinct: db.prepare(
      `SELECT COUNT(DISTINCT problem_id) AS solved_distinct
       FROM submissions WHERE user_id = ? AND status = 'ACCEPTED'`
    ),

    leaderboard: db.prepare(
      `SELECT u.id, u.username, u.xp, u.streak,
              COUNT(DISTINCT CASE WHEN s.status = 'ACCEPTED' THEN s.problem_id END) AS accepted_problems,
              COUNT(s.id) AS total_submissions
       FROM users u
       LEFT JOIN submissions s ON s.user_id = u.id
       GROUP BY u.id
       ORDER BY u.xp DESC, accepted_problems DESC, u.streak DESC
       LIMIT ?`
    ),

    counts: db.prepare(
      `SELECT
        (SELECT COUNT(*) FROM users) AS users,
        (SELECT COUNT(*) FROM submissions) AS submissions,
        (SELECT COUNT(*) FROM progress_snapshots) AS snapshots`
    ),
  };

  return { db, stmt };
}
