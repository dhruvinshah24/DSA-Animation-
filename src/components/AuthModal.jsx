import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cloud, CloudOff, LogOut, RefreshCw, User, ShieldCheck, Loader2 } from 'lucide-react';
import { api, setStoredToken } from '../utils/apiClient';

export function AuthModal({ open, onClose, apiStatus, user, onAuthChange, onSyncNow, syncState }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = mode === 'register'
        ? await api.register({ username, email, password })
        : await api.login({ email, password });
      if (!res.ok) {
        setError(res.data?.error || 'Authentication failed.');
        return;
      }
      setStoredToken(res.data.token);
      setPassword('');
      onAuthChange?.(res.data.user);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await api.logout();
      setStoredToken('');
      onAuthChange?.(null);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            role="dialog"
            data-palette="true"
            aria-label="Account and Cloud Sync"
            className="relative w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#0c0f17] p-6 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-sky-400" />
                  {user ? 'Cloud Sync Account' : 'DSA Quest Cloud'}
                </h2>
                <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10.5px]">
                  {apiStatus?.online ? (
                    <span className="text-emerald-400 inline-flex items-center gap-1">
                      <Cloud className="h-3 w-3" /> API Online · SQLite + Node VM
                    </span>
                  ) : (
                    <span className="text-zinc-400 inline-flex items-center gap-1">
                      <CloudOff className="h-3 w-3" /> Local Offline Mode (run <code className="text-sky-300">npm run server</code>)
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-zinc-500 hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {user ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-white/[0.08] bg-[#070a11] p-4 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-violet-400 text-[#06080d] font-extrabold text-lg">
                    {(user.username || 'U')[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">@{user.username}</div>
                    <div className="text-xs text-zinc-400 truncate">{user.email}</div>
                    <div className="font-mono text-[11px] text-sky-300 mt-0.5">
                      {user.xp || 0} XP · {user.streak || 0} day streak
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onSyncNow}
                    disabled={syncState === 'syncing'}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#06080d] hover:bg-zinc-200 disabled:opacity-60"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncState === 'syncing' ? 'animate-spin' : ''}`} />
                    {syncState === 'syncing' ? 'Syncing...' : syncState === 'synced' ? 'Synced ✓' : 'Sync Progress Now'}
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/20"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {!apiStatus?.online && (
                  <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-100 leading-relaxed">
                    Backend API isn’t running right now. Start it locally with <code className="font-mono text-white">npm run server</code> to enable real SQLite accounts, submission history, and leaderboards. Your progress stays safely saved in this browser!
                  </div>
                )}

                <div className="grid grid-cols-2 gap-1 rounded-lg border border-white/[0.08] bg-[#070a11] p-0.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setError(''); }}
                    className={`rounded-md py-1.5 transition-colors ${mode === 'login' ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMode('register'); setError(''); }}
                    className={`rounded-md py-1.5 transition-colors ${mode === 'register' ? 'bg-white/[0.12] text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  {mode === 'register' && (
                    <label className="block space-y-1">
                      <span className="text-[11px] font-semibold text-zinc-400">Username</span>
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="dhruvin_dev"
                        className="w-full rounded-xl border border-white/[0.1] bg-[#070a11] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
                      />
                    </label>
                  )}
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-zinc-400">Email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#070a11] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-zinc-400">Password</span>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#070a11] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
                    />
                  </label>

                  {error && (
                    <div className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy || !apiStatus?.online}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-extrabold text-[#06080d] hover:bg-zinc-200 disabled:opacity-50 transition-colors"
                  >
                    {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <User className="h-3.5 w-3.5" />}
                    {mode === 'register' ? 'Create Account & Sync' : 'Sign In'}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
