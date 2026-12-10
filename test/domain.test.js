import test from 'node:test';
import assert from 'node:assert/strict';
import { TypingSession } from '../src/domain/session.js';
import { emptyProgress, mastery, recordSession, weakKeys } from '../src/domain/progress.js';

test('correcting a typo or retyping a position preserves first-attempt accuracy', () => {
  const session = new TypingSession('ab');
  session.type('x', 100);
  session.backspace();
  session.type('a', 500);
  session.backspace();
  session.type('a', 900);
  session.type('b', 1200);
  assert.equal(session.ended, 1200);
  assert.equal(session.metrics(1300).accuracy, 50);
  assert.equal(session.metrics(1300).attempts, 2);
});

test('timed sessions start on the first key and reject input at the deadline', () => {
  const session = new TypingSession('abc', 60);
  assert.equal(session.tick(100000), false);
  session.type('a', 100000);
  session.type('b', 160000);
  assert.equal(session.position, 1);
  assert.equal(session.ended, 160000);
  assert.equal(session.metrics(200000).elapsed, 60);
});

test('review waits for enough samples and mastery uses unrounded accuracy', () => {
  const attempts = [
    { key: 'A', correct: false }, { key: 'a', correct: true }, { key: 'a', correct: true },
    { key: 'b', correct: false }
  ];
  const result = { mode: 'lesson', lesson: 0, correct: 94, attempts: 99 };
  const progress = recordSession(emptyProgress(), result, attempts);
  assert.deepEqual(weakKeys(progress), [['a', { attempts: 3, misses: 1 }]]);
  assert.equal(mastery(progress, 0), 0);
});
