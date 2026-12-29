// Strict, safe JSON progress validation for Import / Export
// Rejects malformed JSON or invalid schemas gracefully without wiping localStorage.

const isPlainObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

export function validateAndMergeProgress(jsonText, defaultProgress) {
  if (typeof jsonText !== 'string' || !jsonText.trim()) {
    return { ok: false, error: 'Empty file.' };
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'Invalid JSON syntax.' };
  }
  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Expected a JSON object backup.' };
  }

  // Must look like a DSA Quest progress snapshot (at least one recognized key)
  const recognized = ['concepts', 'problems', 'solved', 'starred', 'notes', 'activity', 'reviewQueue', 'xp', 'streak'];
  const hasAny = recognized.some((k) => k in parsed);
  if (!hasAny) {
    return { ok: false, error: 'Unrecognized backup format.' };
  }

  const mapKeys = ['concepts', 'problems', 'solved', 'starred', 'notes', 'activity', 'reviewQueue', 'defeatedBugs'];
  for (const k of mapKeys) {
    if (k in parsed && !isPlainObject(parsed[k])) {
      return { ok: false, error: `Field "${k}" must be an object.` };
    }
  }

  const xp = Number(parsed.xp ?? 0);
  const streak = Number(parsed.streak ?? 0);
  if (!Number.isFinite(xp) || xp < 0 || !Number.isFinite(streak) || streak < 0) {
    return { ok: false, error: 'XP and streak must be non-negative numbers.' };
  }

  const merged = {
    ...defaultProgress,
    ...parsed,
    concepts: parsed.concepts || {},
    problems: parsed.problems || {},
    solved: parsed.solved || {},
    starred: parsed.starred || {},
    notes: parsed.notes || {},
    activity: parsed.activity || {},
    reviewQueue: parsed.reviewQueue || {},
    defeatedBugs: parsed.defeatedBugs || {},
    arcadeStats: isPlainObject(parsed.arcadeStats)
      ? {
          bestStreak: Math.max(0, Number(parsed.arcadeStats.bestStreak) || 0),
          totalCorrect: Math.max(0, Number(parsed.arcadeStats.totalCorrect) || 0),
          totalPlayed: Math.max(0, Number(parsed.arcadeStats.totalPlayed) || 0),
        }
      : defaultProgress.arcadeStats,
    sqlStats: isPlainObject(parsed.sqlStats)
      ? {
          solved: isPlainObject(parsed.sqlStats.solved) ? parsed.sqlStats.solved : {},
          attempted: Math.max(0, Number(parsed.sqlStats.attempted) || 0),
          correct: Math.max(0, Number(parsed.sqlStats.correct) || 0),
        }
      : defaultProgress.sqlStats,
    mockStats: isPlainObject(parsed.mockStats)
      ? {
          rounds: Math.max(0, Number(parsed.mockStats.rounds) || 0),
          history: Array.isArray(parsed.mockStats.history) ? parsed.mockStats.history.slice(0, 20) : [],
        }
      : defaultProgress.mockStats,
    complexityStats: isPlainObject(parsed.complexityStats)
      ? {
          bestScore: Math.max(0, Number(parsed.complexityStats.bestScore) || 0),
          totalCorrect: Math.max(0, Number(parsed.complexityStats.totalCorrect) || 0),
          totalPlayed: Math.max(0, Number(parsed.complexityStats.totalPlayed) || 0),
        }
      : defaultProgress.complexityStats,
    xp: Math.floor(xp),
    streak: Math.floor(streak),
  };

  return { ok: true, data: merged };
}
