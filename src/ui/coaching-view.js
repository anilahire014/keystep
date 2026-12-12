import { api, currentAccount } from '../data/account.js';
import { practicePaths } from '../data/coaching-content.js';
import { coachingComparison, coachingRuns, nextCoachingPhase, weeklyReport } from '../domain/coaching.js';

const storageKey = 'keystep.coach-path.v1';

function initialPath() {
  const profile = currentAccount()?.profile;
  if (profile) {
    return profile.practicePath || ({ 'Working professional': 'office', 'Job seeker': 'jobs' })[profile.role] || 'everyday';
  }
  try {
    const saved = localStorage.getItem(storageKey);
    return Object.hasOwn(practicePaths, saved) ? saved : 'everyday';
  } catch {
    return 'everyday';
  }
}

async function savePath(path) {
  const account = currentAccount();
  if (account) account.profile = await api('profile', 'PUT', { ...account.profile, practicePath: path });
  else localStorage.setItem(storageKey, path);
}

const value = (number, unit) => number == null ? '–' : Number(number.toFixed(1)) + unit;
const sample = result => result.correct + '/' + result.total;

export function mountWeeklyReport(container, sessions) {
  const report = weeklyReport(sessions);
  container.innerHTML = `
    <section class="panel dashboard-card">
      <h2>Weekly report</h2>
      <p class="detail">Last seven calendar days, including today, compared with the previous seven. Speed and accuracy use one-minute speed tests.</p>
      <table class="weekly-stats">
        <thead><tr><th scope="col">Measure</th><th scope="col">Last 7 days</th><th scope="col">Previous 7 days</th></tr></thead>
        <tbody></tbody>
      </table>
      <div class="week-activity" aria-label="Practice sessions by day"></div>
    </section>`;
  const rows = [
    ['Sessions', report.current.sessions, report.previous.sessions],
    ['Coaching checks', report.current.coachingChecks, report.previous.coachingChecks],
    ['One-minute tests', report.current.tests, report.previous.tests],
    ['Median speed', value(report.current.speed, ' WPM'), value(report.previous.speed, ' WPM')],
    ['Median accuracy', value(report.current.accuracy, '%'), value(report.previous.accuracy, '%')]
  ];
  const body = container.querySelector('tbody');
  for (const [label, current, previous] of rows) {
    const row = body.insertRow();
    const header = document.createElement('th');
    header.scope = 'row';
    header.textContent = label;
    row.append(header);
    row.insertCell().textContent = current;
    row.insertCell().textContent = previous;
  }
  const activity = container.querySelector('.week-activity');
  for (const { day, sessions: count } of report.days) {
    const item = document.createElement('div');
    const label = day.toLocaleDateString(undefined, { weekday: 'short' });
    item.innerHTML = '<span></span><strong></strong>';
    item.firstElementChild.textContent = label;
    item.lastElementChild.textContent = count;
    item.lastElementChild.classList.toggle('is-active', count > 0);
    item.title = day.toLocaleDateString() + ': ' + count + ' sessions';
    activity.append(item);
  }
}

export function showCoach(app, progress, { chooseTarget, startCoaching, startPath }) {
  let path = initialPath();
  const runs = coachingRuns(progress.sessions);
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">YOUR PRACTICE PLAN</p><h1>Typing Coach</h1>
      <p>Choose what you are preparing for. Measure a skill, drill it, then check it on different text.</p>
    </header>
    <section class="panel coach-panel">
      <h2>Practice path</h2><div class="coach-paths" role="group" aria-label="Practice paths"></div>
      <p id="path-detail" class="detail"></p><p id="coach-message" role="status"></p>
      <div class="course-actions"><button id="path-practice" class="secondary"></button></div>
    </section>
    <section class="panel dashboard-card">
      <h2>Targeted coaching</h2>
      <ol class="coach-steps"><li>Baseline passage</li><li>Focused drill</li><li>New passage</li></ol>
      <p id="coach-target"></p>
      <button id="coach-start" class="secondary"></button>
      <p class="detail">Compare first-attempt accuracy for the same key or pair. A single round shows an immediate check. Repeat later to see whether the improvement holds.</p>
    </section>
    <section class="panel dashboard-card" id="coach-results" hidden><h2>Recent coaching checks</h2><ul></ul></section>
    <div id="coach-weekly"></div>`;

  const find = selector => app.querySelector(selector);
  const paths = find('.coach-paths');
  const message = find('#coach-message');
  const buttons = Object.entries(practicePaths).map(([key, config]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary';
    button.textContent = config.title;
    button.onclick = async () => {
      path = key;
      refresh();
      try {
        for (const [, option] of buttons) option.disabled = true;
        await savePath(key);
        message.textContent = '';
      } catch {
        message.textContent = 'The path is selected for now. It could not be saved.';
      } finally {
        for (const [, option] of buttons) option.disabled = false;
      }
    };
    paths.append(button);
    return [key, button];
  });
  function refresh() {
    const unfinished = runs.find(run => run.path === path && nextCoachingPhase(run));
    const target = unfinished?.target ?? chooseTarget();
    buttons.forEach(([key, button]) => button.setAttribute('aria-pressed', String(key === path)));
    find('#path-detail').textContent = practicePaths[path].detail;
    const exercise = find('#path-practice');
    exercise.textContent = path === 'jobs' ? 'Start one-minute job test' : 'Type a practice passage';
    exercise.onclick = () => startPath(path);
    find('#coach-target').textContent = (unfinished ? 'Continue with ' : 'Focus on ') + target.toUpperCase() + '.';
    const start = find('#coach-start');
    start.textContent = unfinished ? 'Resume coaching' : 'Start coaching';
    start.onclick = () => startCoaching(path, target, unfinished);
  }
  refresh();

  const completed = runs.flatMap(run => {
    const result = coachingComparison(run);
    return result ? [{ run, result }] : [];
  }).slice(0, 5);
  const results = find('#coach-results');
  results.hidden = completed.length === 0;
  for (const { run, result } of completed) {
    const row = document.createElement('li');
    row.textContent = run.target.toUpperCase() + ' · ' + practicePaths[run.path].title
      + ' · Baseline ' + sample(result.before) + ' → follow-up ' + sample(result.after) + ' correct.';
    results.querySelector('ul').append(row);
  }
  mountWeeklyReport(find('#coach-weekly'), progress.sessions);
}
