import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ListChecks,
  PlaySquare,
  Flame,
  Search,
  Command,
  BookOpen,
  Terminal,
  Brain,
  Volume2,
  VolumeX,
  Trophy,
  Cloud,
} from 'lucide-react';
import { TOTAL_COUNTS, getLevelInfo } from '../data/a2zCatalog';
import { isSoundEnabled, setSoundEnabled, sfx } from '../utils/soundFx';

const TABS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'foundations', label: 'Foundations', icon: BookOpen, badge: 19 },
  { id: 'logic', label: 'Logic Gym', icon: Brain },
  { id: 'sheet', label: 'A2Z Sheet', icon: ListChecks, badge: TOTAL_COUNTS.problems },
  { id: 'arena', label: 'Code Arena', icon: Terminal, badge: 20 },
  { id: 'studio', label: 'Visualizer', icon: PlaySquare },
];

export function TopNav({
  activeView,
  onChangeView,
  progress,
  onQuickSearch,
  apiStatus,
  user,
  onOpenAuth,
  onOpenLeaderboard,
}) {
  const { current: level } = getLevelInfo(progress.xp);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) sfx.click();
  };

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-white/[0.08] bg-[#06080d]/85 backdrop-blur-2xl">
      <div className="mx-auto flex h-full max-w-[1560px] items-center justify-between gap-2 sm:gap-4 px-2.5 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onChangeView('dashboard')}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#090b10] shadow-sm group-hover:scale-105 transition-transform">
            <Command className="h-4 w-4" strokeWidth={2.5} />
          </div>
          <div className="hidden sm:flex items-baseline gap-2">
            <span className="text-[14px] font-bold tracking-tight text-white">
              DSA Quest
            </span>
            <span className="text-[11px] font-medium text-zinc-500">
              Striver A2Z
            </span>
          </div>
        </button>

        {/* Minimal Center Navigation */}
        <nav className="flex items-center gap-0.5 overflow-x-auto max-w-full rounded-lg border border-white/[0.07] bg-[#10131a] p-0.5" aria-label="Primary navigation">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeView(tab.id)}
                className={`relative z-10 flex items-center gap-1.5 rounded-md px-2.5 sm:px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="topNavActiveBg"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute inset-0 -z-10 rounded-md bg-white/[0.1] border border-white/[0.08]"
                  />
                )}
                <Icon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                <span className="hidden md:inline">{tab.label}</span>
                {tab.badge && (
                  <span className="hidden lg:inline font-mono text-[10px] text-zinc-500 ml-0.5">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Strip */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onQuickSearch}
            className="hidden xl:inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#10131a] px-2.5 py-1 text-[12px] text-zinc-400 hover:border-white/[0.16] hover:text-zinc-200 transition-colors"
            title="Open Command Palette (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className="rounded-lg border border-white/[0.08] bg-[#10131a] p-1.5 text-zinc-400 hover:border-white/[0.18] hover:text-white transition-colors"
            title={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-sky-400" /> : <VolumeX className="h-3.5 w-3.5 text-zinc-600" />}
          </button>

          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="hidden sm:inline-flex rounded-lg border border-white/[0.08] bg-[#10131a] p-1.5 text-amber-300/90 hover:border-amber-400/40 hover:bg-amber-500/10 transition-colors"
            title="Global Leaderboard & Analytics"
            aria-label="Open Leaderboard"
          >
            <Trophy className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            className={`hidden md:inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              apiStatus?.online
                ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                : 'border-white/[0.08] bg-[#10131a] text-zinc-400 hover:text-white'
            }`}
            title={apiStatus?.online ? 'SQLite API Online · Manage Cloud Sync' : 'Local Mode · Connect Backend API'}
          >
            <Cloud className={`h-3 w-3 ${apiStatus?.online ? 'text-emerald-400' : 'text-zinc-500'}`} />
            <span>{user ? `@${user.username}` : apiStatus?.online ? 'Sign In' : 'Cloud'}</span>
          </button>

          <div
            className="hidden sm:flex items-center gap-1 rounded-lg border border-white/[0.07] bg-[#10131a] px-2 py-1 font-mono text-[11px] font-medium text-amber-300/90"
            title="Daily streak"
          >
            <Flame className="h-3 w-3" />
            {progress.streak || 0}
          </div>

          <div
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#10131a] px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-200"
            title={`Rank: ${level.name}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            {progress.xp} XP
          </div>
        </div>
      </div>
    </header>
  );
}
