import test from 'node:test';
import assert from 'node:assert/strict';
import { coderSets } from '../src/data/coder-content.js';
import { analyzeProgress } from '../src/domain/analytics.js';
import { emptyProgress, recordSession, weakKeys } from '../src/domain/progress.js';
import { TypingSession } from '../src/domain/session.js';

test('code practice scores indentation and Enter without changing ordinary weak-key coaching', () => {
  const snippet = coderSets.find(set => set.title === 'Loop with indentation').text;
  const session = new TypingSession(snippet);
  let now = 0;
  for (const key of snippet) {
    if (key === '\n') session.type(' ', now += 100);
    session.type(key, now += 100);
  }
  assert.equal(session.ended, now);
  assert.equal(session.metrics(now).attempts - session.metrics(now).correct, 3);
  const progress = recordSession(emptyProgress(), {
    mode: 'coder', analysis: { keys: { a: { attempts: 15, misses: 10 } } }
  }, session.firstAttempts);
  assert.equal(progress.sessions.length, 1);
  assert.deepEqual(weakKeys(progress), []);
  assert.equal(analyzeProgress(progress, 60, 40).recommendation, null);
});
