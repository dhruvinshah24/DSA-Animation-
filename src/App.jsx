import React, { useState, useEffect, Suspense, lazy } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { MODULES } from './data/curriculum';
import { PROBLEMS } from './data/problems';
import { useProgress } from './hooks/useProgress';
import { TopNav } from './components/TopNav';
import { DashboardView } from './components/DashboardView';
import { CommandPalette } from './components/CommandPalette';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthModal } from './components/AuthModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { saveLastSession } from './components/FocusGoalStrip';
import { api, getStoredToken, setStoredToken } from './utils/apiClient';

// Code-split heavy views for instant initial page load
const A2ZSheetView = lazy(() => import('./components/A2ZSheetView').then((m) => ({ default: m.A2ZSheetView })));
const ConceptStage = lazy(() => import('./components/ConceptStage').then((m) => ({ default: m.ConceptStage })));
const ProblemStage = lazy(() => import('./components/ProblemStage').then((m) => ({ default: m.ProblemStage })));
const ProblemDrawer = lazy(() => import('./components/ProblemDrawer').then((m) => ({ default: m.ProblemDrawer })));
const FoundationsView = lazy(() => import('./components/foundations/FoundationsView').then((m) => ({ default: m.FoundationsView })));
const CodeArenaView = lazy(() => import('./components/CodeArenaView').then((m) => ({ default: m.CodeArenaView })));
const LogicGymView = lazy(() => import('./components/LogicGymView').then((m) => ({ default: m.LogicGymView })));

function ViewFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#10131a] px-5 py-3 text-xs font-mono text-zinc-400">
        <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
        Loading interactive studio...
      </div>
    </div>
  );
}

export default function App() {
  const {
    progress,
    toggleConcept,
    toggleProblem,
    toggleSolved,
    toggleStar,
    saveNote,
    recordTrainerResult,
    recordMockRound,
    recordComplexityRun,
    toggleNeedReview,
    completeWarmupItem,
    exportProgress,
    importProgress,
    resetProgress,
  } = useProgress();

  const initialParams = (() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const view = sp.get('view');
      const prob = sp.get('problem');
      const tab = sp.get('tab');
      const mod = sp.get('module') || (prob && PROBLEMS[prob]?.moduleId) || 'sorting';
      return {
        view: ['dashboard', 'foundations', 'logic', 'sheet', 'arena', 'lab', 'studio'].includes(view)
          ? view
          : 'dashboard',
        mod: MODULES.some((m) => m.id === mod) ? mod : 'sorting',
        prob: prob && PROBLEMS[prob] ? prob : 'bubble-sort',
        logicTab: ['arcade', 'bugs', 'sql', 'mock', 'complexity', 'decoder'].includes(tab) ? tab : 'arcade',
      };
    } catch {
      return { view: 'dashboard', mod: 'sorting', prob: 'bubble-sort', logicTab: 'arcade' };
    }
  })();

  const [activeView, setActiveView] = useState(initialParams.view);
  const [activeModuleId, setActiveModuleId] = useState(initialParams.mod);
  const [activeProblemId, setActiveProblemId] = useState(initialParams.prob);
  const [activeFoundationId, setActiveFoundationId] = useState('1d-array');
  const [logicTab, setLogicTab] = useState(initialParams.logicTab);
  const [logicBossId, setLogicBossId] = useState(null);
  const [logicSqlId, setLogicSqlId] = useState(null);
  const [sheetStepId, setSheetStepId] = useState(null);
  const [sheetFilter, setSheetFilter] = useState('all');
  const [searchTrigger] = useState(0);
  const [drawerProblem, setDrawerProblem] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [lbOpen, setLbOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState({ online: false, runtimes: null });
  const [user, setUser] = useState(null);
  const [syncState, setSyncState] = useState('idle');

  const activeModule = MODULES.find((m) => m.id === activeModuleId) || MODULES[0];

  // Probe backend API once on boot (zero console errors when static/offline)
  useEffect(() => {
    let alive = true;
    api.checkHealth().then(async (res) => {
      if (!alive || !res.ok || !res.data?.ok) return;
      setApiStatus({ online: true, runtimes: res.data.runtimes || null });
      if (getStoredToken()) {
        const me = await api.me();
        if (alive && me.ok) setUser(me.data.user);
        else if (alive) setStoredToken('');
      }
    });
    return () => { alive = false; };
  }, []);

  // Debounced cloud progress auto-sync when signed in
  useEffect(() => {
    if (!apiStatus.online || !user) return;
    const id = setTimeout(async () => {
      setSyncState('syncing');
      const res = await api.saveProgress(progress);
      if (res.ok) {
        setSyncState('synced');
        setUser((u) => (u ? { ...u, xp: res.data.xp, streak: res.data.streak } : u));
      } else {
        setSyncState('idle');
      }
    }, 1400);
    return () => clearTimeout(id);
  }, [progress, apiStatus.online, user?.id]);

  const handleSyncNow = async () => {
    if (!apiStatus.online || !user) return;
    setSyncState('syncing');
    const res = await api.saveProgress(progress);
    if (res.ok) {
      setSyncState('synced');
      setUser((u) => (u ? { ...u, xp: res.data.xp, streak: res.data.streak } : u));
    } else {
      setSyncState('idle');
    }
  };

  const handleAuthChange = async (nextUser) => {
    setUser(nextUser);
    if (nextUser && apiStatus.online) {
      const cloud = await api.getProgress();
      if (cloud.ok && cloud.data?.progress) {
        importProgress(JSON.stringify(cloud.data.progress));
      } else {
        await api.saveProgress(progress);
      }
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLaunchViz = (viewOrModule, moduleOrViz, maybeProblemId) => {
    if (viewOrModule === 'foundations' || viewOrModule === 'arena' || viewOrModule === 'logic') {
      setActiveView(viewOrModule);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (viewOrModule === 'lab' || viewOrModule === 'studio') {
      const resolvedProb = maybeProblemId && PROBLEMS[maybeProblemId] ? maybeProblemId : null;
      const resolvedMod = (resolvedProb && PROBLEMS[resolvedProb]?.moduleId) || moduleOrViz || 'sorting';
      setActiveModuleId(resolvedMod);
      if (resolvedProb) {
        setActiveProblemId(resolvedProb);
        saveLastSession({ view: 'studio', moduleId: resolvedMod, problemId: resolvedProb, label: PROBLEMS[resolvedProb]?.title || resolvedProb, sub: `Visualizer · ${resolvedMod}` });
      } else {
        const mod = MODULES.find((m) => m.id === resolvedMod);
        if (mod?.problemIds?.[0]) setActiveProblemId(mod.problemIds[0]);
      }
      setActiveView(viewOrModule);
    } else {
      const resolvedMod = (moduleOrViz && PROBLEMS[moduleOrViz]?.moduleId) || viewOrModule;
      setActiveModuleId(resolvedMod);
      setActiveProblemId(moduleOrViz);
      setActiveView('studio');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStepInSheet = (stepId) => {
    setSheetFilter('all');
    setSheetStepId(stepId);
    setActiveView('sheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSheetFilter = (filter) => {
    setSheetStepId(null);
    setSheetFilter(filter);
    setActiveView('sheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLogicTab = (tab = 'arcade', targetId = null) => {
    setLogicTab(tab);
    setLogicBossId(tab === 'bugs' ? targetId : null);
    setLogicSqlId(tab === 'sql' ? targetId : null);
    setActiveView('logic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaletteNavigate = (action) => {
    if (action.type === 'view') {
      setActiveView(action.view);
    } else if (action.type === 'logicTab') {
      setLogicTab(action.tab);
      setLogicBossId(null);
      setActiveView('logic');
    } else if (action.type === 'foundation') {
      setActiveFoundationId(action.id);
      setActiveView('foundations');
    } else if (action.type === 'problem') {
      setDrawerProblem(action.problem);
    } else if (action.type === 'auth') {
      setAuthOpen(true);
    } else if (action.type === 'leaderboard') {
      setLbOpen(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModule = (modId) => {
    setActiveModuleId(modId);
    const mod = MODULES.find((m) => m.id === modId);
    if (mod?.problemIds?.[0]) setActiveProblemId(mod.problemIds[0]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col overflow-x-clip bg-[#06080d] ambient-bg text-slate-100">
        <TopNav
          activeView={activeView}
          onChangeView={(v) => {
            setActiveView(v);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          progress={progress}
          onQuickSearch={() => setPaletteOpen(true)}
          apiStatus={apiStatus}
          user={user}
          onOpenAuth={() => setAuthOpen(true)}
          onOpenLeaderboard={() => setLbOpen(true)}
        />

        <main className="flex-1 w-full max-w-[1560px] mx-auto px-4 py-6 sm:px-6">
          <Suspense fallback={<ViewFallback />}>
            <AnimatePresence mode="wait">
              {activeView === 'dashboard' && (
                <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <DashboardView
                    progress={progress}
                    onOpenStepInSheet={handleOpenStepInSheet}
                    onOpenSheetFilter={handleOpenSheetFilter}
                    onLaunchViz={handleLaunchViz}
                    onOpenProblemDrawer={setDrawerProblem}
                    onOpenLogicTab={handleOpenLogicTab}
                    onCompleteWarmup={completeWarmupItem}
                    onExport={exportProgress}
                    onImport={importProgress}
                    onReset={resetProgress}
                  />
                </motion.div>
              )}

              {activeView === 'foundations' && (
                <motion.div key="foundations" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <FoundationsView
                    progress={progress}
                    initialLessonId={activeFoundationId}
                    onToggleLearned={toggleConcept}
                    onLaunchVisualizer={handleLaunchViz}
                    onOpenStepInSheet={handleOpenStepInSheet}
                  />
                </motion.div>
              )}

              {activeView === 'logic' && (
                <motion.div key="logic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ErrorBoundary title="Logic Gym encountered an unexpected error" resetKey={`${activeView}-${logicTab}`}>
                    <LogicGymView
                      progress={progress}
                      initialTab={logicTab}
                      initialBossId={logicBossId}
                      initialSqlId={logicSqlId}
                      onRecordResult={recordTrainerResult}
                      onRecordMockRound={recordMockRound}
                      onRecordComplexity={recordComplexityRun}
                      onLaunchViz={handleLaunchViz}
                      onOpenProblemDrawer={setDrawerProblem}
                    />
                  </ErrorBoundary>
                </motion.div>
              )}

              {activeView === 'arena' && (
                <motion.div key="arena" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <CodeArenaView onSolveChallenge={toggleProblem} apiStatus={apiStatus} user={user} />
                </motion.div>
              )}

              {activeView === 'sheet' && (
                <motion.div key="sheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <A2ZSheetView
                    progress={progress}
                    initialStepId={sheetStepId}
                    initialFilter={sheetFilter}
                    searchTrigger={searchTrigger}
                    onToggleSolved={toggleSolved}
                    onToggleStar={toggleStar}
                    onOpenDrawer={setDrawerProblem}
                    onLaunchVisualizer={handleLaunchViz}
                  />
                </motion.div>
              )}

              {(activeView === 'lab' || activeView === 'studio') && (
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {MODULES.map((mod) => {
                      const active = mod.id === activeModuleId;
                      const done = Boolean(progress.concepts[mod.id]);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => handleSelectModule(mod.id)}
                          className={`shrink-0 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                            active
                              ? 'bg-sky-500/15 border-sky-400/50 text-white'
                              : 'bg-[#10131a] border-white/[0.07] text-zinc-400 hover:border-white/[0.16] hover:text-zinc-200'
                          }`}
                        >
                          <span className="font-mono text-[10px] text-sky-400">{mod.number}</span>
                          <span>{mod.shortTitle}</span>
                          {done && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                        </button>
                      );
                    })}
                  </div>

                  {activeView === 'lab' ? (
                    <ConceptStage
                      module={activeModule}
                      isMastered={Boolean(progress.concepts[activeModule.id])}
                      onToggleMastered={() => toggleConcept(activeModule.id)}
                      onGoToProblems={() => {
                        setActiveProblemId(activeModule.problemIds[0]);
                        setActiveView('studio');
                      }}
                    />
                  ) : (
                    <ErrorBoundary title="Visualizer recovered from an invalid input or state" resetKey={`${activeModuleId}-${activeProblemId}`}>
                      <ProblemStage
                        module={activeModule}
                        problemId={activeProblemId}
                        onSelectProblem={(pid) => setActiveProblemId(pid)}
                        progress={progress}
                        onToggleProblem={toggleProblem}
                      />
                    </ErrorBoundary>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </Suspense>
        </main>

        {/* Global Study Workspace */}
        {drawerProblem && (
          <Suspense fallback={null}>
            <ProblemDrawer
              problem={drawerProblem}
              onClose={() => setDrawerProblem(null)}
              isSolved={Boolean(progress.solved[drawerProblem.id])}
              isStarred={Boolean(progress.starred[drawerProblem.id])}
              isNeedReview={Boolean(progress.reviewQueue?.[`prob:${drawerProblem.id}`])}
              note={progress.notes[drawerProblem.id] || ''}
              onToggleSolved={toggleSolved}
              onToggleStar={toggleStar}
              onToggleNeedReview={toggleNeedReview}
              onSaveNote={saveNote}
              onLaunchVisualizer={(modId, vizId) => handleLaunchViz('studio', modId, vizId)}
              onSelectProblem={setDrawerProblem}
            />
          </Suspense>
        )}

        {/* Global Ctrl+K Command Palette */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onNavigate={handlePaletteNavigate}
        />

        {/* Cloud Auth & Sync Modal */}
        <AuthModal
          open={authOpen}
          onClose={() => setAuthOpen(false)}
          apiStatus={apiStatus}
          user={user}
          onAuthChange={handleAuthChange}
          onSyncNow={handleSyncNow}
          syncState={syncState}
        />

        {/* Live Leaderboard & Server Analytics Modal */}
        <LeaderboardModal
          open={lbOpen}
          onClose={() => setLbOpen(false)}
          apiStatus={apiStatus}
          user={user}
        />
      </div>
    </MotionConfig>
  );
}
