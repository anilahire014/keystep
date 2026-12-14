import test from 'node:test';
import assert from 'node:assert/strict';
import { expectedCoderResult, technicalCoderTrace } from '../src/data/coder-results.js';
import { coderSets } from '../src/data/coder-content.js';
import { coderVariationCount, coderVariations, completedCoderVariations } from '../src/data/coder-variations.js';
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

test('every coder topic offers 15 distinct explained snippets', () => {
  const seen = new Set();
  assert.equal(coderVariationCount, 15);
  for (const topic of coderSets) {
    const snippets = coderVariations(topic);
    assert.equal(snippets.length, 15, topic.title);
    assert.equal(snippets[0].text, topic.text);
    for (const snippet of snippets) {
      assert.ok(snippet.title && snippet.explanation);
      assert.doesNotMatch(snippet.text, /[«»]|\bundefined\b/);
      assert.ok(!seen.has(snippet.text), topic.title + ': ' + snippet.title);
      seen.add(snippet.text);
    }
  }
  assert.equal(seen.size, 1170);
});

test('older coder history counts as snippet one and repeated runs count once', () => {
  const completed = completedCoderVariations([
    { mode: 'coder', coderSet: 4 },
    { mode: 'coder', coderSet: 4, coderVariation: 0 },
    { mode: 'coder', coderSet: 4, coderVariation: 1 },
    { mode: 'coder', coderSet: 23, coderVariation: 14 },
    { mode: 'lesson', lesson: 4 }
  ]);
  assert.deepEqual([...completed.get(4)], [0, 1]);
  assert.deepEqual([...completed.get(23)], [14]);
  assert.equal(completed.size, 2);
});

test('all snippets have an expected result and technical steps refer to actual lines', () => {
  for (const [index, topic] of coderSets.entries()) {
    for (const [variant, snippet] of coderVariations(topic).entries()) {
      const result = expectedCoderResult(index, variant);
      assert.ok(result.kind && result.display && typeof result.context === 'string', topic.title);
      const lines = snippet.text.split('\n');
      for (const step of technicalCoderTrace(topic.track, snippet.text)) {
        assert.equal(step.code, lines[step.line - 1].trim());
        assert.ok(step.explanation);
      }
    }
  }
  const arithmetic = coderSets.findIndex(topic => topic.title === 'Variables and numbers');
  assert.equal(expectedCoderResult(arithmetic, 0).display, '37.5');
  assert.equal(expectedCoderResult(arithmetic, 1).display, '7.5');

  const sql = coderSets.findIndex(topic => topic.title === 'Explain a filtered query');
  assert.equal(expectedCoderResult(sql, 0).kind, 'Plan to inspect');
  assert.match(expectedCoderResult(sql, 0).context, /live schema/);
});
