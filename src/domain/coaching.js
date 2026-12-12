import { median } from './analytics.js';

export const coachingPhases = ['baseline', 'drill', 'followup'];

export function coachingSample(attempts, target) {
  let total = 0;
  let correct = 0;
  for (let i = 0; i < attempts.length; i++) {
    const start = i - target.length + 1;
    if (start < 0) continue;
    const match = attempts.slice(start, i + 1);
    if (match.map(attempt => attempt.key.toLowerCase()).join('') !== target) continue;
    total++;
    if (match.every(attempt => attempt.correct)) correct++;
  }
  return { total, correct };
}

export function coachingRuns(sessions) {
  const runs = new Map();
  for (const { coaching } of sessions) {
    if (!coaching) continue;
    const { id, target, path, phase, sample, seed } = coaching;
    const run = runs.get(id) ?? { id, target, path, seed, results: {} };
    run.results[phase] = sample;
    runs.set(id, run);
  }
  return [...runs.values()].reverse();
}

export function nextCoachingPhase(run) {
  return coachingPhases.find(phase => !run.results[phase]);
}

export function coachingComparison(run) {
  const before = run.results.baseline;
  const after = run.results.followup;
  if (!before?.total || !after?.total) return null;
  const beforeAccuracy = before.correct / before.total * 100;
  const afterAccuracy = after.correct / after.total * 100;
  return { before, after, beforeAccuracy, afterAccuracy, change: afterAccuracy - beforeAccuracy };
}

function weeklySummary(sessions) {
  const tests = sessions.filter(session => session.mode === 'test' && session.duration === 60);
  return {
    sessions: sessions.length,
    tests: tests.length,
    speed: median(tests.map(test => test.exactWpm ?? test.wpm).filter(Number.isFinite)),
    accuracy: median(tests.map(test => test.accuracy).filter(Number.isFinite)),
    coachingChecks: sessions.filter(session => session.coaching?.phase === 'followup').length
  };
}

export function weeklyReport(sessions, now = new Date()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - 6);
  const previousStart = new Date(start);
  previousStart.setDate(previousStart.getDate() - 7);
  const current = [];
  const previous = [];
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(start);
    day.setDate(day.getDate() + index);
    return { day, sessions: 0 };
  });
  const dayKey = date => [date.getFullYear(), date.getMonth(), date.getDate()].join('/');
  for (const session of sessions) {
    const date = new Date(session.date);
    if (date >= start && date <= now) {
      current.push(session);
      days.find(day => dayKey(day.day) === dayKey(date)).sessions++;
    } else if (date >= previousStart && date < start) {
      previous.push(session);
    }
  }
  return { days, current: weeklySummary(current), previous: weeklySummary(previous) };
}
