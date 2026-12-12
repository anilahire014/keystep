import { analyzeProgress } from '../domain/analytics.js';

const qwerty = ['qwertyuiop', 'asdfghjkl;', 'zxcvbnm,.'];

const number = value => value == null ? '–' : Number(value.toFixed(1)).toString();
const percent = value => value == null ? '–' : number(value) + '%';

function list(container, lines, empty) {
  container.replaceChildren();
  if (!lines.length) {
    container.textContent = empty;
    return;
  }
  const ul = document.createElement('ul');
  for (const line of lines) {
    const li = document.createElement('li');
    li.textContent = line;
    ul.append(li);
  }
  container.append(ul);
}

function heatmap(container, keys) {
  container.replaceChildren();
  for (const row of qwerty) {
    const element = document.createElement('div');
    element.className = 'heat-row';
    for (const key of row) {
      const data = keys.get(key);
      const tile = document.createElement('span');
      tile.className = 'heat-key';
      const enough = data?.attempts >= 10;
      if (enough) tile.dataset.level = data.misses / data.attempts > 0.15 ? 'high'
        : data.misses > 0 ? 'some' : 'good';
      tile.textContent = key.toUpperCase();
      const label = enough ? data.misses + ' misses in ' + data.attempts + ' attempts' : 'fewer than 10 attempts';
      tile.title = key.toUpperCase() + ': ' + label;
      tile.setAttribute('aria-label', tile.title);
      element.append(tile);
    }
    container.append(element);
  }
}

function renderTrend(container, tests) {
  container.replaceChildren();
  if (!tests.length) {
    container.textContent = 'Take a speed test at this duration to start your trend.';
    return;
  }
  const maximum = Math.max(1, ...tests.map(test => test.wpm));
  for (const test of tests) {
    const row = document.createElement('div');
    row.className = 'trend-row';
    const date = document.createElement('span');
    date.textContent = new Date(test.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const bar = document.createElement('meter');
    bar.min = 0;
    bar.max = maximum;
    bar.value = test.wpm;
    bar.setAttribute('aria-label', date.textContent + ' typing speed in WPM');
    const result = document.createElement('span');
    result.textContent = number(test.wpm) + ' WPM · ' + percent(test.accuracy);
    row.append(date, bar, result);
    container.append(row);
  }
}

export function mountTypingDashboard(container, progress, { goal, startDrill, startTest }) {
  container.innerHTML = `
    <section class="panel history dashboard-card">
      <div class="panel-head"><h2>Speed and accuracy</h2>
        <label class="duration">Test duration <select>
          <option value="60">1 minute</option><option value="180">3 minutes</option><option value="300">5 minutes</option>
        </select></label>
      </div>
      <div class="dashboard-metrics">
        <div><small>Most recent</small><strong data-latest></strong></div>
        <div><small>Personal best</small><strong data-best></strong></div>
        <div><small>Recent median</small><strong data-typical></strong></div>
        <div><small>Median accuracy</small><strong data-accuracy></strong></div>
      </div>
      <p class="detail" data-test-sample></p><div data-trend class="trend-list"></div>
    </section>
    <div class="dashboard-columns">
      <section class="panel dashboard-card"><h2>Job test readiness</h2>
        <p class="detail">One-minute benchmarks. Accuracy is reported separately from speed.</p>
        <div data-readiness></div>
      </section>
      <section class="panel dashboard-card"><h2>What to practice next</h2><p data-recommendation></p>
        <button type="button" class="secondary" data-practice></button>
      </section>
    </div>
    <section class="panel dashboard-card dashboard-keyboard">
      <h2>Keyboard accuracy</h2><p class="detail" data-key-sample></p>
      <div class="typing-heatmap" role="group" aria-label="Accuracy by key"></div>
      <p class="detail">Green: no misses · Yellow: up to 15% misses · Pink: over 15% · Gray: fewer than 10 attempts.</p>
    </section>
    <div class="dashboard-columns">
      <section class="panel dashboard-card"><h2>Reliable keys and pairs</h2><div data-strengths></div></section>
      <section class="panel dashboard-card"><h2>Recurring mistakes</h2><div data-mistakes></div><div data-swaps></div></section>
      <section class="panel dashboard-card"><h2>Slowest keys</h2><div data-slow></div></section>
      <section class="panel dashboard-card"><h2>Slowest letter pairs</h2><div data-pairs></div></section>
    </div>`;
  const find = selector => container.querySelector(selector);
  const duration = find('select');
  const speed = value => value == null ? '–' : number(value) + ' WPM';
  const counts = ([key, entry]) => key.toUpperCase() + ' · ' + entry.misses + ' misses in ' + entry.attempts + ' attempts';
  const timing = ([key, ms, count]) => key.toUpperCase() + ' · ' + ms + ' ms across ' + count + ' timings';
  function refresh() {
    const report = analyzeProgress(progress, Number(duration.value), goal);
    find('[data-latest]').textContent = speed(report.latest?.wpm);
    find('[data-best]').textContent = speed(report.best);
    find('[data-typical]').textContent = speed(report.typical);
    find('[data-accuracy]').textContent = percent(report.typicalAccuracy);
    find('[data-test-sample]').textContent = 'Median uses the last ' + report.recentTests.length
      + ' comparable tests, up to five. Chart shows up to 12 tests.';
    renderTrend(find('[data-trend]'), report.tests);
    list(find('[data-readiness]'), report.readiness.map(({ target, hits, count, accuracy }) => target + ' WPM · '
      + (count ? hits + ' of ' + count + ' recent tests reached target · ' + percent(accuracy) + ' median accuracy' : 'No eligible results yet.')), '');
    find('[data-key-sample]').textContent = report.hasRecentAnalysis
      ? 'First attempts from up to 20 recent sessions. Timing excludes long pauses and corrected attempts.'
      : 'All-time key counts from existing practice. New sessions add timing and letter-pair analysis.';
    heatmap(find('.typing-heatmap'), report.keys);
    list(find('[data-strengths]'), [...report.strengths, ...report.reliablePairs].map(counts), 'Reliable keys and pairs appear after 10 or more attempts.');
    list(find('[data-mistakes]'), [...report.weak, ...report.weakPairs].map(counts), 'Keep practicing to identify repeat mistakes.');
    list(find('[data-swaps]'), report.substitutions.map(([swap, count]) => swap + ' · ' + count + ' substitutions'), '');
    list(find('[data-slow]'), report.slowKeys.map(timing), 'At least five rhythm samples per key are needed.');
    list(find('[data-pairs]'), report.slowPairs.map(timing), 'At least five rhythm samples per pair are needed.');
    const action = find('[data-practice]');
    if (report.recommendation) {
      const { key, detail } = report.recommendation;
      find('[data-recommendation]').textContent = 'Practice ' + key.toUpperCase() + '. You missed it on ' + detail.misses
        + ' of ' + detail.attempts + ' first attempts. Follow up with a fresh sentence to check the skill.';
      action.textContent = 'Practice ' + key.toUpperCase();
      action.onclick = () => startDrill(key);
    } else {
      find('[data-recommendation]').textContent = 'Run a one-minute test to build your benchmark and uncover areas to practice.';
      action.textContent = 'Start one-minute test';
      action.onclick = startTest;
    }
  }
  duration.onchange = refresh;
  refresh();
}
