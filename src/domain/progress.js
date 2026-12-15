export const emptyProgress = () => ({ sessions: [], keys: {} });

export function recordSession(progress, entry, attempts) {
  if (entry.mode === 'coder') return { ...progress, sessions: [...progress.sessions, entry], keys: progress.keys };
  const keys = { ...progress.keys };
  for (const { key, correct } of attempts) {
    const id = key.toLowerCase();
    if (id === ' ') continue;
    const previous = keys[id] ?? { attempts: 0, misses: 0 };
    keys[id] = { attempts: previous.attempts + 1, misses: previous.misses + Number(!correct) };
  }
  return { ...progress, sessions: [...progress.sessions, entry], keys };
}

export function weakKeys(progress) {
  return Object.entries(progress.keys)
    .filter(([, counts]) => counts.attempts >= 3 && counts.misses > 0)
    .sort(([, a], [, b]) => b.misses / b.attempts - a.misses / a.attempts || b.attempts - a.attempts);
}

export function mastery(progress, lesson) {
  return progress.sessions.filter(entry =>
    entry.mode === 'lesson' && entry.lesson === lesson && entry.correct / entry.attempts >= 0.95
  ).length;
}

export function recommendLesson(accuracy, wpm) {
  if (accuracy < 85) return 0;
  if (accuracy < 92) return 2;
  if (accuracy < 97 || wpm < 40) return 3;
  return 4;
}
