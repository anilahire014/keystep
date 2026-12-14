const MIN_KEY_SAMPLES = 10;
const MIN_TIMING_SAMPLES = 5;
const printable = /^[!-~]$/;

function increment(bucket, key, correct, delay) {
  const detail = bucket[key] ??= { attempts: 0, misses: 0, timed: 0, elapsed: 0 };
  detail.attempts++;
  if (!correct) detail.misses++;
  if (Number.isFinite(delay)) {
    detail.timed++;
    detail.elapsed += delay;
  }
}

export function summarizeAttempts(attempts) {
  const keys = {};
  const pairs = {};
  const substitutions = {};
  for (let i = 0; i < attempts.length; i++) {
    const { key, correct, typed, delay } = attempts[i];
    const expected = key.toLowerCase();
    if (!printable.test(expected)) continue;
    increment(keys, expected, correct, delay);
    if (!correct && printable.test(typed)) {
      const swap = key + ' → ' + typed;
      substitutions[swap] = (substitutions[swap] ?? 0) + 1;
    }
    const previous = attempts[i - 1];
    if (previous?.correct && /^[a-z]$/i.test(previous.key) && /^[a-z]$/i.test(expected)) {
      increment(pairs, previous.key.toLowerCase() + expected, correct, delay);
    }
  }
  return { keys, pairs, substitutions };
}

function combine(sessions, property) {
  const combined = new Map();
  for (const session of sessions) {
    for (const [key, data] of Object.entries(session.analysis?.[property] ?? {})) {
      const entry = combined.get(key) ?? { attempts: 0, misses: 0, timed: 0, elapsed: 0 };
      for (const field of Object.keys(entry)) entry[field] += data[field] ?? 0;
      combined.set(key, entry);
    }
  }
  return combined;
}

export function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return (sorted[middle] + sorted[Math.ceil(sorted.length / 2) - 1]) / 2;
}

function rankMistakes(entries) {
  return entries.filter(([, d]) => d.misses >= 2)
    .sort(([, a], [, b]) => b.misses / b.attempts - a.misses / a.attempts || b.misses - a.misses);
}

export function analyzeProgress(progress, duration, goal) {
  const recent = progress.sessions.filter(entry => entry.mode !== 'coder').slice(-20);
  const keys = combine(recent, 'keys');
  const pairs = combine(recent, 'pairs');
  const hasRecentAnalysis = keys.size > 0;
  const keyEntries = [...(hasRecentAnalysis ? keys : Object.entries(progress.keys))];
  const qualified = keyEntries.filter(([, d]) => d.attempts >= MIN_KEY_SAMPLES);
  const qualifiedPairs = [...pairs].filter(([, d]) => d.attempts >= MIN_KEY_SAMPLES);
  const weak = rankMistakes(qualified);
  const strengths = entries => entries.filter(([, d]) => d.misses / d.attempts <= 0.05)
    .sort(([, a], [, b]) => a.misses / a.attempts - b.misses / b.attempts || b.attempts - a.attempts);
  const slow = entries => [...entries].filter(([, d]) => d.timed >= MIN_TIMING_SAMPLES)
    .sort(([, a], [, b]) => b.elapsed / b.timed - a.elapsed / a.timed)
    .map(([key, d]) => [key, Math.round(d.elapsed / d.timed), d.timed]);
  const weakPairs = rankMistakes(qualifiedPairs);
  const slowPairs = slow(pairs);
  const substitutions = new Map();
  for (const session of recent) {
    for (const [key, count] of Object.entries(session.analysis?.substitutions ?? {})) {
      substitutions.set(key, (substitutions.get(key) ?? 0) + count);
    }
  }

  const tests = progress.sessions.filter(entry => entry.mode === 'test' && entry.duration === duration && Number.isFinite(entry.wpm));
  const recentTests = tests.slice(-5);
  const oneMinute = progress.sessions.filter(entry => entry.mode === 'test' && entry.duration === 60);
  const readiness = [...new Set([30, 40, goal])].map(target => {
    const scores = oneMinute.filter(entry => entry.goal === target
      ? typeof entry.passed === 'boolean' : Number.isFinite(entry.exactWpm)).slice(-5);
    const hits = scores.filter(entry => entry.goal === target ? entry.passed : entry.exactWpm >= target).length;
    return { target, hits, count: scores.length, accuracy: median(scores.map(entry => entry.accuracy).filter(Number.isFinite)) };
  });
  return {
    keys: new Map(keyEntries), strengths: strengths(qualified).slice(0, 4), reliablePairs: strengths(qualifiedPairs).slice(0, 4), weak: weak.slice(0, 4),
    slowKeys: slow(keys).slice(0, 4), slowPairs: slowPairs.slice(0, 4), weakPairs: weakPairs.slice(0, 4),
    substitutions: [...substitutions].filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]).slice(0, 4),
    hasRecentAnalysis, tests: tests.slice(-12), recentTests, readiness,
    latest: tests.at(-1),
    best: tests.length ? Math.max(...tests.map(entry => entry.wpm)) : null,
    typical: median(recentTests.map(entry => entry.wpm)),
    typicalAccuracy: median(recentTests.map(entry => entry.accuracy).filter(Number.isFinite)),
    recommendation: weakPairs.length ? { key: weakPairs[0][0], detail: weakPairs[0][1] }
      : weak.length ? { key: weak[0][0], detail: weak[0][1] } : null
  };
}
