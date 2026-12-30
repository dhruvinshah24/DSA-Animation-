// Smart Full-Stack API Client for DSA Quest v2.0
// Connects to /api/* when the Node/SQLite backend is online, and falls back
// gracefully to Local/WASM mode on static GitHub Pages with ZERO console errors.

const TOKEN_KEY = 'dsa_quest_token_v1';

export function getStoredToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage limits
  }
}

async function request(path, { method = 'GET', body, timeoutMs = 6000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const token = getStoredToken();
  try {
    const res = await fetch(path, {
      method,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: 'API unreachable' } };
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  checkHealth: () => request('/api/health', { timeoutMs: 1800 }),
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me'),
  getProgress: () => request('/api/progress'),
  saveProgress: (progress) => request('/api/progress', { method: 'PUT', body: { progress } }),
  executeCode: (payload) => request('/api/execute', { method: 'POST', body: payload, timeoutMs: 8000 }),
  getSubmissions: (problemId) =>
    request(problemId ? `/api/submissions?problemId=${encodeURIComponent(problemId)}&limit=15` : '/api/submissions?limit=20'),
  getLeaderboard: () => request('/api/leaderboard?limit=15'),
  getAnalytics: () => request('/api/analytics'),
};
