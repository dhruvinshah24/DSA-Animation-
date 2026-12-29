// Pure SM-2 inspired Spaced Repetition Scheduler for DSA Quest
// Interval ladder: 1d -> 3d -> 7d -> 14d (resets to 1d on miss)

export const SM2_INTERVALS = [1, 3, 7, 14];

export function todayISO(now = new Date()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysISO(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return todayISO(dt);
}

export function formatIntervalLabel(days) {
  return `${days}d`;
}

export function getNextIntervalDays(stage) {
  const clamped = Math.max(0, Math.min(SM2_INTERVALS.length - 1, stage));
  return SM2_INTERVALS[clamped];
}

/**
 * Computes the next SM-2 record for a review item.
 * outcome:
 *  - 'miss'   : failed round / marked Need Review -> reset stage=0, due TODAY so it enters Brain Warmup
 *  - 'again'  : struggled during warmup -> reset stage=0, intervalDays=1, due tomorrow (or keep stage 0)
 *  - 'good'   : recalled cleanly -> advance through 1d -> 3d -> 7d -> 14d
 */
export function scheduleReviewItem(existing, meta, outcome, today = todayISO()) {
  const base = {
    key: meta.key,
    type: meta.type || 'problem', // 'arcade' | 'bug' | 'problem'
    title: meta.title || 'DSA Item',
    subtitle: meta.subtitle || '',
    problemId: meta.problemId || null,
    vizId: meta.vizId || null,
    moduleId: meta.moduleId || null,
    bugId: meta.bugId || null,
    stage: 0,
    intervalDays: 1,
    lapses: 0,
    reps: 0,
    dueDate: today,
    lastReviewed: today,
    ...(existing || {}),
  };

  if (outcome === 'miss') {
    return {
      ...base,
      ...meta,
      stage: 0,
      intervalDays: 1,
      lapses: (base.lapses || 0) + 1,
      dueDate: today,
      lastReviewed: today,
    };
  }

  if (outcome === 'again') {
    return {
      ...base,
      ...meta,
      stage: 0,
      intervalDays: 1,
      lapses: (base.lapses || 0) + 1,
      dueDate: addDaysISO(today, 1),
      lastReviewed: today,
    };
  }

  // outcome === 'good'
  const prevStage = existing ? existing.stage || 0 : -1;
  const nextStage = Math.min(SM2_INTERVALS.length - 1, prevStage + 1);
  const intervalDays = SM2_INTERVALS[nextStage];
  return {
    ...base,
    ...meta,
    stage: nextStage,
    intervalDays,
    reps: (base.reps || 0) + 1,
    dueDate: addDaysISO(today, intervalDays),
    lastReviewed: today,
  };
}

/**
 * Returns up to `limit` daily warmup items prioritized by:
 *   1. Weak spots / Need Review items due today or overdue (lowest stage, most lapses first)
 *   2. Starred A2Z problems not yet completed in queue
 *   3. Deterministic daily picks from unsolved A2Z problems
 */
export function buildDailyWarmup(reviewQueue = {}, allProblems = [], solvedMap = {}, starredMap = {}, today = todayISO(), limit = 5) {
  const entries = Object.values(reviewQueue || {});
  const due = entries
    .filter((item) => item && item.dueDate && item.dueDate <= today)
    .sort((a, b) => {
      if ((a.dueDate || '') !== (b.dueDate || '')) return (a.dueDate || '').localeCompare(b.dueDate || '');
      if ((a.stage || 0) !== (b.stage || 0)) return (a.stage || 0) - (b.stage || 0);
      return (b.lapses || 0) - (a.lapses || 0);
    });

  const picked = due.slice(0, limit).map((item) => ({
    ...item,
    sourceLabel:
      item.type === 'arcade'
        ? 'Arcade Miss'
        : item.type === 'bug'
        ? 'Bug Boss'
        : 'Need Review',
    isWeakSpot: true,
  }));

  const usedProblemIds = new Set(picked.map((x) => x.problemId).filter(Boolean));
  const usedKeys = new Set(picked.map((x) => x.key));

  // Top up with starred problems
  if (picked.length < limit) {
    for (const p of allProblems) {
      if (picked.length >= limit) break;
      const key = `prob:${p.id}`;
      if (starredMap[p.id] && !usedProblemIds.has(p.id) && !usedKeys.has(key)) {
        const rec = reviewQueue[key];
        if (rec && rec.dueDate > today) continue;
        picked.push({
          key,
          type: 'problem',
          title: p.title,
          subtitle: `Step ${p.stepNum} · ${p.pattern} · ${p.difficulty}`,
          problemId: p.id,
          vizId: p.vizId || null,
          moduleId: p.moduleId || null,
          stage: rec?.stage ?? 0,
          intervalDays: rec?.intervalDays ?? 1,
          sourceLabel: 'Starred',
          isWeakSpot: false,
        });
        usedProblemIds.add(p.id);
        usedKeys.add(key);
      }
    }
  }

  // Top up deterministically based on today's date seed so the list stays stable all day
  if (picked.length < limit && allProblems.length > 0) {
    const seed = today.split('-').reduce((acc, n) => acc * 31 + Number(n), 7);
    const pool = allProblems.filter((p) => !solvedMap[p.id] && !usedProblemIds.has(p.id));
    const source = pool.length >= limit ? pool : allProblems.filter((p) => !usedProblemIds.has(p.id));
    const vizFirst = source.filter((p) => p.vizId);
    const combined = vizFirst.length >= limit ? vizFirst : source;

    let idx = Math.abs(seed) % Math.max(1, combined.length);
    let guard = 0;
    while (picked.length < limit && guard < combined.length) {
      const p = combined[idx % combined.length];
      idx += 17;
      guard++;
      const key = `prob:${p.id}`;
      if (usedKeys.has(key) || usedProblemIds.has(p.id)) continue;
      const rec = reviewQueue[key];
      if (rec && rec.dueDate > today) continue;
      picked.push({
        key,
        type: 'problem',
        title: p.title,
        subtitle: `Step ${p.stepNum} · ${p.pattern} · ${p.difficulty}`,
        problemId: p.id,
        vizId: p.vizId || null,
        moduleId: p.moduleId || null,
        stage: rec?.stage ?? 0,
        intervalDays: rec?.intervalDays ?? 1,
        sourceLabel: p.vizId ? 'Visual Pick' : 'Daily Recall',
        isWeakSpot: false,
      });
      usedProblemIds.add(p.id);
      usedKeys.add(key);
    }
  }

  return picked;
}
