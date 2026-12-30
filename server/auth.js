// Hardened Cryptographic Auth Utilities (scrypt + timingSafeEqual + SHA-256 session tokens)
import crypto from 'node:crypto';

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { hash, salt };
}

export function verifyPassword(password, expectedHash, salt) {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function issueToken() {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const expiresAt = Date.now() + SESSION_TTL_MS;
  return { token, tokenHash, expiresAt };
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

export function extractBearerToken(req) {
  const auth = req.headers?.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const tok = auth.slice(7).trim();
  return tok.length >= 16 ? tok : null;
}

export function validateCredentials({ username, email, password, isRegister = false }) {
  const e = String(email || '').trim().toLowerCase();
  const p = String(password || '');
  if (!e || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
    return { ok: false, error: 'Enter a valid email address.' };
  }
  if (p.length < 6 || p.length > 128) {
    return { ok: false, error: 'Password must be 6–128 characters.' };
  }
  if (isRegister) {
    const u = String(username || '').trim();
    if (!/^[a-zA-Z0-9_-]{3,24}$/.test(u)) {
      return { ok: false, error: 'Username must be 3–24 chars (letters, numbers, _ or -).' };
    }
    return { ok: true, username: u, email: e, password: p };
  }
  return { ok: true, email: e, password: p };
}
