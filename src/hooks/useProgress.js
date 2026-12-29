import { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { scheduleReviewItem, todayISO } from '../utils/sm2';
import { validateAndMergeProgress } from '../utils/progressIO';

const STORAGE_KEY = 'dsa_quest_progress_v2';
const LEGACY_KEY = 'dsa_quest_progress_v1';

const todayStr = () => todayISO();

const DEFAULT_PROGRESS = {
  concepts: {},
  problems: {}, // interactive visualizer problemIds
  solved: {},   // all 397 A2Z sheet ids
  starred: {},  // revision bookmarks
  notes: {},    // personal notes per A2Z problem id
  activity: {}, // { 'YYYY-MM-DD': count } for Study Heatmap
  reviewQueue: {},   // SM-2 spaced repetition weak spots
  arcadeStats: { bestStreak: 0, totalCorrect: 0, totalPlayed: 0 },
  defeatedBugs: {},  // { bossId: true }
  sqlStats: { solved: {}, attempted: 0, correct: 0 },
  mockStats: { rounds: 0, history: [] },
  complexityStats: { bestScore: 0, totalCorrect: 0, totalPlayed: 0 },
  xp: 0,
  streak: 0,
  lastActiveDate: null,
};

export function fireCelebration(big = false) {
  try {
    const colors = ['#22d3ee', '#34d399', '#fbbf24', '#a78bfa', '#fb7185'];
    confetti({
      particleCount: big ? 110 : 60,
      spread: big ? 88 : 65,
      origin: { y: 0.62 },
      colors,
      disableForReducedMotion: true,
    });
    if (big) {
      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.7 },
          colors,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.7 },
          colors,
          disableForReducedMotion: true,
        });
      }, 180);
    }
  } catch {
    // No-op if canvas unavailable
  }
}

function updateStreak(prev) {
  const today = todayStr();
  const nextActivity = {
    ...(prev.activity || {}),
    [today]: ((prev.activity && prev.activity[today]) || 0) + 1,
  };
  if (prev.lastActiveDate === today) {
    return { streak: Math.max(1, prev.streak || 1), lastActiveDate: today, activity: nextActivity };
  }
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yesterday = y.toISOString().slice(0, 10);
  const nextStreak = prev.lastActiveDate === yesterday ? (prev.streak || 0) + 1 : 1;
  return { streak: nextStreak, lastActiveDate: today, activity: nextActivity };
}

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          concepts: parsed.concepts || {},
          problems: parsed.problems || {},
          solved: parsed.solved || {},
          starred: parsed.starred || {},
          notes: parsed.notes || {},
          activity: parsed.activity || {},
          reviewQueue: parsed.reviewQueue || {},
          arcadeStats: parsed.arcadeStats || { bestStreak: 0, totalCorrect: 0, totalPlayed: 0 },
          defeatedBugs: parsed.defeatedBugs || {},
          sqlStats: parsed.sqlStats || { solved: {}, attempted: 0, correct: 0 },
          mockStats: parsed.mockStats || { rounds: 0, history: [] },
          complexityStats: parsed.complexityStats || { bestScore: 0, totalCorrect: 0, totalPlayed: 0 },
          xp: Number(parsed.xp) || 0,
          streak: Number(parsed.streak) || 0,
        };
      }
    } catch {
      // Ignore corrupt storage
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  const toggleConcept = useCallback((moduleId, forceComplete = false) => {
    setProgress((prev) => {
      const already = Boolean(prev.concepts[moduleId]);
      if (forceComplete && already) return prev;
      const nextVal = forceComplete ? true : !already;
      if (nextVal && !already) fireCelebration(false);
      return {
        ...prev,
        ...(nextVal ? updateStreak(prev) : {}),
        concepts: { ...prev.concepts, [moduleId]: nextVal },
        xp: Math.max(0, prev.xp + (nextVal ? 50 : -50)),
      };
    });
  }, []);

  const toggleProblem = useCallback((problemId, difficulty = 'Easy', forceComplete = false) => {
    const reward = difficulty === 'Hard' ? 120 : difficulty === 'Medium' ? 80 : 50;
    setProgress((prev) => {
      const already = Boolean(prev.problems[problemId]);
      if (forceComplete && already) return prev;
      const nextVal = forceComplete ? true : !already;
      if (nextVal && !already) fireCelebration(true);
      return {
        ...prev,
        ...(nextVal ? updateStreak(prev) : {}),
        problems: { ...prev.problems, [problemId]: nextVal },
        xp: Math.max(0, prev.xp + (nextVal ? reward : -reward)),
      };
    });
  }, []);

  const toggleSolved = useCallback((a2zId, difficulty = 'Easy') => {
    const reward = difficulty === 'Hard' ? 100 : difficulty === 'Medium' ? 60 : 35;
    setProgress((prev) => {
      const already = Boolean(prev.solved[a2zId]);
      const nextVal = !already;
      if (nextVal) fireCelebration(difficulty === 'Hard');
      return {
        ...prev,
        ...(nextVal ? updateStreak(prev) : {}),
        solved: { ...prev.solved, [a2zId]: nextVal },
        xp: Math.max(0, prev.xp + (nextVal ? reward : -reward)),
      };
    });
  }, []);

  const toggleStar = useCallback((a2zId) => {
    setProgress((prev) => ({
      ...prev,
      starred: { ...prev.starred, [a2zId]: !prev.starred[a2zId] },
    }));
  }, []);

  const saveNote = useCallback((a2zId, text) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [a2zId]: text },
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-quest-progress-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgress = useCallback((jsonText) => {
    const res = validateAndMergeProgress(jsonText, DEFAULT_PROGRESS);
    if (!res.ok) return false;
    setProgress(res.data);
    return true;
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const recordTrainerResult = useCallback(
    ({ key, type, title, subtitle, correct, xpDelta = 0, nextStreak = 0, problemId = null, vizId = null, moduleId = null, bugId = null, sqlId = null }) => {
      setProgress((prev) => {
        const prevQueue = prev.reviewQueue || {};
        const meta = { key, type, title, subtitle, problemId, vizId, moduleId, bugId, sqlId };
        const nextRec = correct
          ? (prevQueue[key] ? scheduleReviewItem(prevQueue[key], meta, 'good') : null)
          : scheduleReviewItem(prevQueue[key], meta, 'miss');

        const nextQueue = nextRec ? { ...prevQueue, [key]: nextRec } : prevQueue;
        const nextDefeated = bugId && correct
          ? { ...(prev.defeatedBugs || {}), [bugId]: true }
          : prev.defeatedBugs || {};

        let nextArcade = prev.arcadeStats || { bestStreak: 0, totalCorrect: 0, totalPlayed: 0 };
        if (type === 'arcade') {
          nextArcade = {
            bestStreak: Math.max(nextArcade.bestStreak || 0, nextStreak || 0),
            totalCorrect: (nextArcade.totalCorrect || 0) + (correct ? 1 : 0),
            totalPlayed: (nextArcade.totalPlayed || 0) + 1,
          };
        }

        let nextSql = prev.sqlStats || { solved: {}, attempted: 0, correct: 0 };
        if (type === 'sql' && sqlId) {
          nextSql = {
            solved: correct ? { ...(nextSql.solved || {}), [sqlId]: true } : (nextSql.solved || {}),
            attempted: (nextSql.attempted || 0) + 1,
            correct: (nextSql.correct || 0) + (correct ? 1 : 0),
          };
        }

        return {
          ...prev,
          ...(correct ? updateStreak(prev) : {}),
          reviewQueue: nextQueue,
          defeatedBugs: nextDefeated,
          arcadeStats: nextArcade,
          sqlStats: nextSql,
          xp: Math.max(0, (prev.xp || 0) + xpDelta),
        };
      });
    },
    []
  );

  const recordMockRound = useCallback(({ trackId, trackLabel, durationMode, confidence, hintsUsed, xp, items = [] }) => {
    setProgress((prev) => {
      const nextQueue = { ...(prev.reviewQueue || {}) };
      if (confidence !== 'nailed') {
        for (const it of items) {
          const k = it.kind === 'sql' ? `sql:${it.id}` : `prob:${it.id}`;
          nextQueue[k] = scheduleReviewItem(nextQueue[k], {
            key: k,
            type: it.kind === 'sql' ? 'sql' : 'problem',
            title: it.title,
            subtitle: `Mock (${confidence}) · ${it.pattern}`,
            problemId: it.kind === 'dsa' ? it.id : null,
            vizId: it.problem?.vizId || null,
            moduleId: it.problem?.moduleId || null,
            sqlId: it.kind === 'sql' ? it.id : null,
          }, 'miss');
        }
      }
      const prevMock = prev.mockStats || { rounds: 0, history: [] };
      const entry = { date: todayStr(), trackId, trackLabel, durationMode, confidence, hintsUsed, xp };
      return {
        ...prev,
        ...updateStreak(prev),
        reviewQueue: nextQueue,
        mockStats: {
          rounds: (prevMock.rounds || 0) + 1,
          history: [entry, ...(prevMock.history || [])].slice(0, 20),
        },
        xp: Math.max(0, (prev.xp || 0) + xp),
      };
    });
  }, []);

  const recordComplexityRun = useCallback(({ score, total }) => {
    setProgress((prev) => {
      const prevC = prev.complexityStats || { bestScore: 0, totalCorrect: 0, totalPlayed: 0 };
      return {
        ...prev,
        ...(score > 0 ? updateStreak(prev) : {}),
        complexityStats: {
          bestScore: Math.max(prevC.bestScore || 0, score || 0),
          totalCorrect: (prevC.totalCorrect || 0) + (score || 0),
          totalPlayed: (prevC.totalPlayed || 0) + (total || 0),
        },
        xp: Math.max(0, (prev.xp || 0) + (score || 0) * 10),
      };
    });
  }, []);

  const toggleNeedReview = useCallback((problem) => {
    if (!problem?.id) return;
    const key = `prob:${problem.id}`;
    setProgress((prev) => {
      const q = { ...(prev.reviewQueue || {}) };
      const existing = q[key];
      const today = todayStr();
      if (existing && existing.dueDate <= today) {
        delete q[key];
      } else {
        q[key] = scheduleReviewItem(existing, {
          key,
          type: 'problem',
          title: problem.title,
          subtitle: `Step ${problem.stepNum} · ${problem.pattern} · ${problem.difficulty}`,
          problemId: problem.id,
          vizId: problem.vizId || null,
          moduleId: problem.moduleId || null,
        }, 'miss');
      }
      return { ...prev, reviewQueue: q };
    });
  }, []);

  const completeWarmupItem = useCallback((item, outcome = 'good') => {
    if (!item?.key) return;
    setProgress((prev) => {
      const q = prev.reviewQueue || {};
      const nextRec = scheduleReviewItem(
        q[item.key],
        {
          key: item.key,
          type: item.type || 'problem',
          title: item.title,
          subtitle: item.subtitle || '',
          problemId: item.problemId || null,
          vizId: item.vizId || null,
          moduleId: item.moduleId || null,
          bugId: item.bugId || null,
        },
        outcome
      );
      return {
        ...prev,
        ...updateStreak(prev),
        reviewQueue: { ...q, [item.key]: nextRec },
        xp: Math.max(0, (prev.xp || 0) + (outcome === 'good' ? 20 : 5)),
      };
    });
  }, []);

  return {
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
  };
}
