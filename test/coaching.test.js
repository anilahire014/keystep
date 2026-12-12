import test from 'node:test';
import assert from 'node:assert/strict';
import { coachedText, practicePaths } from '../src/data/coaching-content.js';
import { coachingComparison, coachingRuns, coachingSample, nextCoachingPhase, weeklyReport } from '../src/domain/coaching.js';

test('baseline and follow-up use different text with repeated samples of the same pair', () => {
  for (const path of Object.keys(practicePaths)) {
    const run = { target: 'th', path, seed: 2 };
    const before = coachedText(run, 'baseline');
    const after = coachedText(run, 'followup');
    assert.notEqual(before, after);
    for (const text of [before, after]) {
      assert.ok(coachingSample([...text].map(key => ({ key, correct: true })), run.target).total >= 6);
    }
  }
  const sample = coachingSample([
    { key: 'T', correct: true }, { key: 'h', correct: false },
    { key: 't', correct: true }, { key: 'H', correct: true }
  ], 'th');
  assert.deepEqual(sample, { total: 2, correct: 1 });
});

test('coaching resumes the next phase and compares completion across different sample sizes', () => {
  const session = (phase, sample) => ({ coaching: { id: 'one', target: 'th', path: 'office', seed: 2, phase, sample } });
  const baseline = session('baseline', { total: 8, correct: 4 });
  const drill = session('drill', { total: 10, correct: 9 });
  const followup = session('followup', { total: 12, correct: 9 });
  assert.equal(nextCoachingPhase(coachingRuns([baseline, drill])[0]), 'followup');
  const [run] = coachingRuns([baseline, drill, followup]);
  assert.equal(nextCoachingPhase(run), undefined);
  assert.equal(coachingComparison(run).change, 25);
});

test('weekly report uses adjacent local calendar weeks and one-minute benchmarks only', () => {
  const date = day => new Date(2026, 11, day, 10).toISOString();
  const sessions = [
    { date: date(19), mode: 'test', duration: 60, wpm: 30, accuracy: 97 },
    { date: date(20), mode: 'test', duration: 60, wpm: 40, accuracy: 99 },
    { date: date(21), mode: 'test', duration: 180, wpm: 70, accuracy: 85 },
    { date: date(22), mode: 'coaching', coaching: { phase: 'followup' } },
    { date: date(26), mode: 'test', duration: 60, wpm: 99, accuracy: 100 }
  ];
  const report = weeklyReport(sessions, new Date(2026, 11, 26, 9));
  assert.equal(report.days.length, 7);
  assert.equal(report.current.sessions, 3);
  assert.equal(report.current.speed, 40);
  assert.equal(report.current.coachingChecks, 1);
  assert.equal(report.previous.speed, 30);
});
