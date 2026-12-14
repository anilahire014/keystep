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

test('each coder set has an explanation and existing practice indexes stay stable', async () => {
  const { coderLevels, coderTracks, coderTrackSets } = await import('../src/data/coder-content.js');
  assert.equal(coderSets.length, 78);
  assert.equal(coderSets[4].title, 'Loop with indentation');
  assert.equal(coderSets[23].title, 'Python inventory workflow');
  assert.equal(new Set(coderSets.map(set => set.title)).size, coderSets.length);
  for (const set of coderSets) {
    assert.ok(set.concept && set.explanation && set.text.trim());
    assert.ok(coderTracks.includes(set.track));
    assert.ok(coderLevels.includes(set.level));
  }
  for (const track of ['Python', 'MySQL', 'JavaScript']) {
    const sets = coderTrackSets(track);
    const levels = sets.map(set => coderLevels.indexOf(set.level));
    assert.deepEqual(levels, [...levels].sort((a, b) => a - b));
    assert.ok(coderLevels.every(level => sets.filter(set => set.level === level).length >= 6));
    for (const set of sets) assert.equal(coderSets[set.index].title, set.title);
  }
});
