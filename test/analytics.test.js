import test from 'node:test';
import assert from 'node:assert/strict';
import { TypingSession } from '../src/domain/session.js';
import { analyzeProgress, summarizeAttempts } from '../src/domain/analytics.js';

test('mistakes survive correction and pauses do not inflate timing', () => {
  const session = new TypingSession('abcd');
  session.type('a', 0);
  session.type('b', 120);
  session.type('x', 230);
  session.type('c', 420);
  session.type('d', 2800);
  const report = summarizeAttempts(session.firstAttempts);

  assert.deepEqual(report.pairs.ab, { attempts: 1, misses: 0, timed: 1, elapsed: 120 });
  assert.deepEqual(report.pairs.bc, { attempts: 1, misses: 1, timed: 0, elapsed: 0 });
  assert.equal(report.keys.d.timed, 0);
  assert.equal(report.substitutions['c → x'], 1);
});

test('dashboard separates durations and uses exact benchmark speed for targets', () => {
  const progress = {
    sessions: [
      { mode: 'test', duration: 60, wpm: 30, exactWpm: 29.8, accuracy: 98 },
      { mode: 'test', duration: 60, wpm: 42, exactWpm: 42, accuracy: 96 },
      { mode: 'test', duration: 180, wpm: 65, exactWpm: 65, accuracy: 90 },
      { mode: 'lesson', wpm: 80, accuracy: 100 }
    ],
    keys: { a: { attempts: 15, misses: 5 }, s: { attempts: 11, misses: 0 } }
  };
  const report = analyzeProgress(progress, 60, 45);
  assert.equal(report.best, 42);
  assert.equal(report.typical, 36);
  assert.equal(report.typicalAccuracy, 97);
  assert.equal(report.recommendation.key, 'a');
  assert.equal(report.strengths[0][0], 's');
  assert.deepEqual(report.readiness.map(d => [d.target, d.hits, d.count]), [[30, 1, 2], [40, 1, 2], [45, 0, 2]]);
});
