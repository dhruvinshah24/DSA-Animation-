import { A2Z_PART_1 } from './a2zPart1';
import { A2Z_PART_2 } from './a2zPart2';
import { A2Z_PART_3 } from './a2zPart3';

const RAW_STEPS = [...A2Z_PART_1, ...A2Z_PART_2, ...A2Z_PART_3];

export const A2Z_STEPS = RAW_STEPS.map((step) => {
  const sections = step.sections.map((sec) => ({
    name: sec.name,
    problems: sec.items.map(([id, title, difficulty, pattern, time, space, hint, vizId]) => ({
      id,
      title,
      difficulty,
      pattern,
      time,
      space,
      hint,
      vizId: vizId || null,
      stepNum: step.step,
      stepId: step.id,
      stepTitle: step.title,
      sectionName: sec.name,
      moduleId: step.moduleId,
      leetcodeSearch: `https://leetcode.com/problemset/?search=${encodeURIComponent(title)}`,
      gfgSearch: `https://www.geeksforgeeks.org/?s=${encodeURIComponent(title)}`,
    })),
  }));

  const flatProblems = sections.flatMap((s) => s.problems);

  return {
    step: step.step,
    id: step.id,
    title: step.title,
    moduleId: step.moduleId,
    icon: step.icon,
    accent: step.accent,
    summary: step.summary,
    triggers: step.triggers,
    sections,
    totalProblems: flatProblems.length,
    easyCount: flatProblems.filter((p) => p.difficulty === 'Easy').length,
    mediumCount: flatProblems.filter((p) => p.difficulty === 'Medium').length,
    hardCount: flatProblems.filter((p) => p.difficulty === 'Hard').length,
    vizCount: flatProblems.filter((p) => Boolean(p.vizId)).length,
  };
});

export const ALL_A2Z_PROBLEMS = A2Z_STEPS.flatMap((s) =>
  s.sections.flatMap((sec) => sec.problems)
);

export const A2Z_BY_ID = Object.fromEntries(ALL_A2Z_PROBLEMS.map((p) => [p.id, p]));

export const TOTAL_COUNTS = {
  steps: A2Z_STEPS.length,
  problems: ALL_A2Z_PROBLEMS.length,
  easy: ALL_A2Z_PROBLEMS.filter((p) => p.difficulty === 'Easy').length,
  medium: ALL_A2Z_PROBLEMS.filter((p) => p.difficulty === 'Medium').length,
  hard: ALL_A2Z_PROBLEMS.filter((p) => p.difficulty === 'Hard').length,
  visualizers: ALL_A2Z_PROBLEMS.filter((p) => Boolean(p.vizId)).length,
};

export const LEVEL_TIERS = [
  { name: 'Syntax Rookie', minXp: 0, color: 'text-slate-300', bar: 'from-slate-400 to-slate-300' },
  { name: 'Loop Apprentice', minXp: 250, color: 'text-cyan-300', bar: 'from-cyan-400 to-sky-400' },
  { name: 'Array Ninja', minXp: 700, color: 'text-emerald-300', bar: 'from-emerald-400 to-teal-400' },
  { name: 'Pointer Tactician', minXp: 1500, color: 'text-amber-300', bar: 'from-amber-400 to-orange-400' },
  { name: 'Graph Architect', minXp: 3000, color: 'text-violet-300', bar: 'from-violet-400 to-fuchsia-400' },
  { name: 'DP Grandmaster', minXp: 5500, color: 'text-rose-300', bar: 'from-rose-400 to-amber-400' },
  { name: 'Striver A2Z Legend', minXp: 9000, color: 'text-amber-200', bar: 'from-amber-300 via-cyan-300 to-emerald-300' },
];

export function getLevelInfo(xp) {
  let current = LEVEL_TIERS[0];
  let next = LEVEL_TIERS[1] || null;
  for (let i = 0; i < LEVEL_TIERS.length; i++) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      current = LEVEL_TIERS[i];
      next = LEVEL_TIERS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progressPct };
}
