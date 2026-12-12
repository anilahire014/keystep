import { coachedText, pathPassage, practicePaths, supportsCoaching } from '../data/coaching-content.js';
import { coachingComparison, coachingSample, nextCoachingPhase } from '../domain/coaching.js';
import { showCoach, mountWeeklyReport } from './coaching-view.js';
import { analyzeProgress, summarizeAttempts } from '../domain/analytics.js';
import { mountTypingDashboard } from './typing-dashboard.js';
import { currentAccount, initializeAccount } from '../data/account.js';
import { showAccount } from './account-view.js';
import { showPython } from '../python/view.js';
import { showExcel } from '../excel/view.js';
import { benchmarkText, lessons, lessonText, placementText, reviewText, transferText } from '../data/content.js';
import { loadProgress, saveProgress } from '../data/storage.js';
import { mastery, recommendLesson, recordSession, weakKeys } from '../domain/progress.js';
import { TypingSession } from '../domain/session.js';
import { fingerHint, makeKeyboard } from './keyboard.js';

const app = document.querySelector('#app');
await initializeAccount();
if (currentAccount()) document.querySelector('#profile-link').textContent = 'My Profile';
let progress = loadProgress();
let mode = 'lesson';
let selectedLesson = Math.max(0, lessons.findIndex((_, index) => mastery(progress, index) < 2));
if (lessons.every((_, index) => mastery(progress, index) >= 2)) selectedLesson = lessons.length - 1;
let selectedSet = null;
let duration = 60;
let speedGoal = null;
const speedGoals = [30, 40];
let transferTarget;
let reviewTarget;
let coachingRun;
let practicePath;
let stopSession = () => {};

function showRoute() {
  stopSession();
  const [section, lessonId] = location.hash.slice(1).split('/');
  const route = ['course', 'progress', 'excel', 'python', 'profile', 'coach'].includes(section) ? section : 'practice';
  for (const link of document.querySelectorAll('.sidebar nav a')) {
    if (link.hash === '#' + route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (route === 'course') showCourse();
  else if (route === 'progress') showProgress();
  else if (route === 'excel') showExcel(app, lessonId);
  else if (route === 'python') showPython(app, lessonId);
  else if (route === 'coach') openCoach();
  else if (route === 'profile') showAccount(app, lessonId);
  else showPractice();
  if (lessonId && (route === 'excel' || route === 'python')) {
    const heading = app.querySelector('[data-lesson-content] h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function openPractice(nextMode, lesson = selectedLesson) {
  mode = nextMode;
  if (lesson !== selectedLesson) selectedSet = null;
  selectedLesson = lesson;
  if (location.hash && location.hash !== '#practice') location.hash = '#practice';
  else showRoute();
}

const coachingHeads = {
  baseline: ['Coaching baseline', 'Type this passage to measure your first-attempt accuracy before the drill.'],
  drill: ['Focused coaching drill', 'Practice the target at a steady rhythm. Slow down when you miss it.'],
  followup: ['Coaching follow-up', 'Type a different passage to see how accurately you use the same key or pair.']
};

function openCoach() {
  const goal = currentAccount()?.profile.goal ?? 40;
  const report = analyzeProgress(progress, 60, goal);
  showCoach(app, progress, {
    chooseTarget: () => [...report.weakPairs, ...report.weak, ...weakKeys(progress)]
      .find(([key]) => supportsCoaching(key))?.[0] ?? 'th',
    startCoaching: (path, target, unfinished) => {
      const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), value => value.toString(16)).join('-');
      coachingRun = unfinished ?? { id, path, target, seed: crypto.getRandomValues(new Uint32Array(1))[0], results: {} };
      openPractice('coaching');
    },
    startPath: path => {
      if (path === 'jobs') {
        duration = 60;
        speedGoal = goal;
        openPractice('test');
        return;
      }
      practicePath = path;
      openPractice('path');
    }
  });
}

function showPractice() {
  const phase = mode === 'coaching' ? nextCoachingPhase(coachingRun) : null;
  if (mode === 'coaching' && !phase) mode = 'lesson';
  const lesson = lessons[selectedLesson];
  const weak = weakKeys(progress);
  const target = reviewTarget ?? weak[0]?.[0];
  const completedSets = new Set(progress.sessions
    .filter(entry => entry.mode === 'lesson' && entry.lesson === selectedLesson)
    .map(entry => entry.practiceSet));
  const firstUnfinished = lesson.text.findIndex((_, index) => !completedSets.has(index));
  const setIndex = selectedSet ?? Math.max(0, firstUnfinished);
  if (mode === 'lesson') selectedSet = setIndex;
  const offset = progress.sessions.filter(entry => entry.mode === mode).length;
  const goal = mode === 'test' ? speedGoal : null;
  const testDuration = goal === null ? duration : 60;
  const prompt = phase ? coachedText(coachingRun, phase)
    : mode === 'path' ? pathPassage(practicePath, progress.sessions.filter(entry => entry.path === practicePath).length)
    : mode === 'lesson' ? lessonText(selectedLesson, setIndex)
    : mode === 'review' ? reviewText(target ?? 'a', offset)
    : mode === 'placement' ? placementText
    : mode === 'transfer' ? transferText(transferTarget, offset) : benchmarkText(offset, testDuration);
  const session = new TypingSession(prompt, mode === 'test' ? testDuration : null);
  const heading = phase ? coachingHeads[phase][0] : mode === 'path' ? practicePaths[practicePath].title
    : mode === 'lesson' ? lesson.title : mode === 'review' ? 'Weak-key review' : mode === 'placement' ? 'Find your level'
    : mode === 'transfer' ? 'Apply it in a sentence' : goal === null ? 'Typing test' : goal + ' WPM test';
  const subtitle = phase ? coachingHeads[phase][1] + ' Target: ' + coachingRun.target.toUpperCase() + '.'
    : mode === 'path' ? practicePaths[practicePath].detail
    : mode === 'lesson' ? lesson.detail : mode === 'review'
    ? (target ? 'Focus on ' + target.toUpperCase() + ', then try it in a fresh sentence.' : 'Practice the keys you miss most.') : mode === 'placement'
      ? 'Type a short sample with letters, numbers, and punctuation to get a lesson recommendation.'
      : mode === 'transfer' ? 'Use the key you just drilled in unfamiliar text.'
      : goal === null ? 'Type fresh passages to measure your speed and accuracy.'
      : 'Reach at least ' + goal + ' WPM in one minute. First-attempt accuracy is reported separately.';
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">YOUR TYPING STUDIO</p><h1>Practice</h1>
      <p>Build accuracy, find your rhythm, and get faster one session at a time.</p></header>
    <div class="mode-bar" role="group" aria-label="Practice mode">
      <button data-mode="lesson">Guided lesson</button><button data-mode="review">Weak-key review</button>
      <button data-mode="test">Speed test</button>
    </div>
    ${mode === 'test' ? `<div class="mode-bar" role="group" aria-label="Speed test target">
      <button data-goal="">Open test</button>
      ${[...new Set([...speedGoals, currentAccount()?.profile.goal ?? 40])].map(value => '<button data-goal="' + value + '">' + value + ' WPM</button>').join('')}
    </div>` : ''}
    <section class="panel practice-panel" aria-labelledby="session-title">
      <div class="panel-head"><div><p class="eyebrow session-label"></p><h2 id="session-title"></h2>
      <p id="session-detail"></p></div>
      ${mode === 'test' && goal === null ? '<label class="duration">Duration <select><option value="60">1 minute</option><option value="180">3 minutes</option><option value="300">5 minutes</option></select></label>' : ['lesson', 'review'].includes(mode) ? '<label class="hints"><input type="checkbox" checked> Key hints</label>' : ''}</div>
      ${mode === 'lesson' ? '<p><label class="duration">Practice set <select id="practice-set"></select></label></p>' : ''}
      <div class="metrics">
        <div><span id="speed">–</span><small>WPM</small></div>
        <div><span id="accuracy">–</span><small>Accuracy</small></div>
        <div><span id="clock">0:00</span><small>${mode === 'test' ? 'Remaining' : 'Time'}</small></div>
      </div>
      <div class="typing-area"><div id="prompt" aria-hidden="true"></div>
        <textarea id="typing-input" aria-label="Typing practice input" aria-describedby="typing-instructions accessible-prompt" autocomplete="off" autocapitalize="off" spellcheck="false" rows="1" placeholder="Click here to start typing"></textarea>
      </div>
      <span id="accessible-prompt" class="sr-only"></span>
      <div class="practice-footer"><p id="typing-instructions">Type the highlighted character. The timer starts on your first key.</p>
      <button id="restart" class="secondary">↻ Restart</button></div>
      <div id="results" role="status" hidden></div>
    </section>
    ${['lesson', 'review'].includes(mode) ? '<section class="panel keyboard-panel" aria-label="Keyboard guidance"><div class="keyboard-head"><h2>Keyboard guide</h2><span id="finger"></span></div><div id="keyboard" aria-hidden="true"></div></section>' : ''}
  `;
  const find = selector => app.querySelector(selector);
  find('#session-title').textContent = heading;
  find('#session-detail').textContent = subtitle;
  find('.session-label').textContent = phase ? 'TYPING COACH' : mode === 'path' ? 'PRACTICE PATH'
    : mode === 'lesson' ? 'LESSON ' + (selectedLesson + 1) + ' OF ' + lessons.length
    : mode === 'review' ? (target ? 'PERSONALIZED PRACTICE' : 'WARM-UP') : mode === 'placement' ? 'PLACEMENT CHECK'
    : mode === 'transfer' ? 'FOLLOW-UP PRACTICE' : 'TIMED BENCHMARK';
  for (const button of app.querySelectorAll('[data-mode]')) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    button.onclick = () => { if (mode !== button.dataset.mode) { reviewTarget = undefined; openPractice(button.dataset.mode); } };
  }

  for (const button of app.querySelectorAll('[data-goal]')) {
    const selection = button.dataset.goal ? Number(button.dataset.goal) : null;
    button.setAttribute('aria-pressed', String(selection === goal));
    button.onclick = () => {
      if (selection === goal) return;
      speedGoal = selection;
      showRoute();
      app.querySelector('[data-goal="' + (selection ?? '') + '"]').focus();
    };
  }

  const input = find('#typing-input');
  const promptNode = find('#prompt');
  const keyboard = find('#keyboard');
  const highlight = keyboard ? makeKeyboard(keyboard) : () => {};
  const hints = find('.hints input');
  const setMenu = find('#practice-set');
  if (setMenu) {
    lesson.text.forEach((_, index) => {
      const status = completedSets.has(index) ? ' · Completed' : '';
      setMenu.add(new Option('Set ' + (index + 1) + ' of ' + lesson.text.length + status, index));
    });
    setMenu.value = setIndex;
    setMenu.onchange = () => {
      selectedSet = Number(setMenu.value);
      showRoute();
      app.querySelector('#typing-input').focus();
    };
  }
  const durationMenu = find('.panel-head .duration select');
  if (durationMenu) {
    durationMenu.value = duration;
    durationMenu.onchange = () => { duration = Number(durationMenu.value); showRoute(); };
  }
  if (hints && keyboard) hints.onchange = () => {
    find('.keyboard-panel').hidden = !hints.checked;
    input.focus();
  };
  find('#restart').onclick = () => {
    showRoute();
    app.querySelector('#typing-input').focus();
  };
  if (mode === 'review' && !target) find('#session-detail').textContent =
    'Start with an A-key warm-up. Personalized drills appear once enough mistakes have been recorded.';

  let windowStart = -1;
  let visibleCharacters = [];
  let previousPosition = -1;
  function renderPrompt() {
    const start = Math.floor(Math.min(session.position, session.characters.length - 1) / 72) * 72;
    if (start !== windowStart) {
      windowStart = start;
      const visible = session.characters.slice(start, start + 72);
      visibleCharacters = visible.map(character => {
        const span = document.createElement('span');
        span.textContent = character;
        return span;
      });
      promptNode.replaceChildren(...visibleCharacters);
      find('#accessible-prompt').textContent = visible.join('');
      previousPosition = -1;
    }
    if (previousPosition !== session.position) {
      visibleCharacters.forEach((node, index) => {
        const position = windowStart + index;
        node.className = position < session.position ? 'typed' : position === session.position ? 'current' : '';
      });
      previousPosition = session.position;
    }
    visibleCharacters[session.position - windowStart]?.classList.toggle('mistake', session.error);
    highlight(session.expected);
    if (keyboard) find('#finger').textContent = fingerHint(session.expected);
  }

  function renderMetrics(now) {
    const { wpm, elapsed, accuracy } = session.metrics(now);
    find('#speed').textContent = elapsed >= 1 ? wpm : '–';
    find('#accuracy').textContent = accuracy === null ? '–' : accuracy + '%';
    const seconds = mode === 'test' ? Math.max(0, Math.ceil(testDuration - elapsed)) : Math.floor(elapsed);
    find('#clock').textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  }

  function finish(now) {
    stopSession();
    const { wpm: roundedWpm, exactWpm, accuracy, correct, attempts } = session.metrics(now);
    const wpm = goal === null ? roundedWpm : Number(exactWpm.toFixed(1));
    const goalResult = goal === null ? {} : { goal, passed: exactWpm >= goal };
    const sample = phase ? coachingSample(session.firstAttempts, coachingRun.target) : null;
    const coaching = phase ? {
      id: coachingRun.id, phase, target: coachingRun.target, path: coachingRun.path, seed: coachingRun.seed, sample
    } : null;
    if (phase) coachingRun.results[phase] = sample;
    progress = recordSession(progress, {
      mode, lesson: selectedLesson, duration: session.duration, wpm, exactWpm, accuracy, correct, attempts, ...goalResult,
      analysis: summarizeAttempts(session.firstAttempts),
      ...(coaching ? { coaching } : {}),
      ...(mode === 'path' ? { path: practicePath } : {}),
      ...(mode === 'lesson' ? { practiceSet: setIndex } : {}), date: new Date().toISOString()
    }, session.firstAttempts);
    const saved = saveProgress(progress);
    const focusKey = mode === 'transfer' ? transferTarget : mode === 'review' ? target : null;
    const focusAttempts = focusKey
      ? session.firstAttempts.filter(attempt => attempt.key.toLowerCase() === focusKey)
      : [];
    const focusCorrect = focusAttempts.filter(attempt => attempt.correct).length;
    const nextTarget = weakKeys(progress)[0]?.[0];
    input.disabled = true;
    const results = find('#results');
    results.hidden = false;
    if (phase) find('#restart').hidden = true;
    results.innerHTML = '<strong>Session complete</strong><p></p><div class="result-actions"></div>';
    const recommended = mode === 'placement' ? recommendLesson(100 * correct / attempts, wpm) : null;
    if (goal !== null) results.querySelector('strong').textContent =
      goalResult.passed ? goal + ' WPM target reached' : goal + ' WPM target missed';
    results.querySelector('p').textContent = wpm + ' WPM · ' + accuracy + '% first-attempt accuracy.'
      + (recommended !== null ? ' Suggested starting lesson: ' + lessons[recommended].title + '.' : '')
      + (focusAttempts.length ? ' ' + focusKey.toUpperCase() + ': ' + focusCorrect + '/' + focusAttempts.length + ' correct on the first try.' : '')
      + (nextTarget && !phase ? ' Suggested review key: ' + nextTarget.toUpperCase() + '.' : '')
      + (saved ? '' : ' Browser storage is unavailable. Progress will last until you leave this page.');
    const actions = results.querySelector('.result-actions');
    const addAction = (label, handler) => {
      const button = document.createElement('button');
      button.className = 'secondary';
      button.textContent = label;
      button.onclick = handler;
      actions.append(button);
    };
    if (phase) {
      const result = document.createElement('p');
      const label = coachingRun.target.toUpperCase();
      const comparison = phase === 'followup' ? coachingComparison(coachingRun) : null;
      result.textContent = comparison
        ? label + ' first-attempt accuracy: ' + comparison.before.correct + '/' + comparison.before.total
          + ' on the baseline → ' + comparison.after.correct + '/' + comparison.after.total + ' on the new passage ('
          + Math.round(comparison.beforeAccuracy) + '% → ' + Math.round(comparison.afterAccuracy) + '%).'
        : label + ' first-attempt accuracy: ' + sample.correct + '/' + sample.total + '.';
      results.insertBefore(result, actions);
      const following = nextCoachingPhase(coachingRun);
      if (following) addAction('Start ' + (following === 'drill' ? 'focused drill' : 'follow-up passage'), () => openPractice('coaching'));
      addAction('Back to Typing Coach', () => { location.hash = '#coach'; });
    }
    if (recommended !== null) addAction('Start suggested lesson', () => openPractice('lesson', recommended));
    if (mode === 'review' && target && transferText(target, 0)) {
      addAction('Try a fresh sentence', () => { transferTarget = target; openPractice('transfer'); });
    }
    if (mode === 'lesson' && setIndex + 1 < lesson.text.length) {
      addAction('Next practice set', () => {
        selectedSet = setIndex + 1;
        showRoute();
        app.querySelector('#typing-input').focus();
      });
    }
    if (mode === 'lesson' && mastery(progress, selectedLesson) >= 2 && selectedLesson < lessons.length - 1) {
      addAction('Next lesson', () => openPractice('lesson', selectedLesson + 1));
    }
    if (nextTarget && !phase && mode !== 'review') addAction('Review weak keys', () => openPractice('review'));
    addAction('View progress', () => { location.hash = '#progress'; });
    actions.firstElementChild.focus();
  }

  function update(now) {
    const ended = session.tick(now);
    renderMetrics(now);
    if (ended) finish(now);
  }

  input.addEventListener('keydown', event => {
    if (event.key !== 'Backspace') return;
    event.preventDefault();
    const now = performance.now();
    if (!session.tick(now)) session.backspace();
    renderPrompt();
    update(now);
  });
  input.addEventListener('beforeinput', event => {
    event.preventDefault();
    const now = performance.now();
    if (session.tick(now)) { update(now); return; }
    if (event.inputType === 'deleteContentBackward') session.backspace();
    if (event.inputType === 'insertText' && event.data && Array.from(event.data).length === 1) {
      session.type(event.data, now);
    }
    renderPrompt();
    update(now);
  });
  input.addEventListener('paste', event => event.preventDefault());
  input.addEventListener('drop', event => event.preventDefault());
  renderPrompt();
  renderMetrics(performance.now());
  const timer = setInterval(() => update(performance.now()), 150);
  stopSession = () => clearInterval(timer);
}

function showCourse() {
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">YOUR LEARNING PATH</p><h1>Course</h1>
      <p>Start with the home row or jump to a lesson that fits your level.</p></header>
    <div class="course-actions"><button id="start-beginner" class="secondary">Start from scratch</button><button id="placement" class="secondary">Find my level</button></div>
    <div class="course-list"></div>
  `;
  app.querySelector('#start-beginner').onclick = () => openPractice('lesson', 0);
  app.querySelector('#placement').onclick = () => openPractice('placement');
  const list = app.querySelector('.course-list');
  lessons.forEach((lesson, index) => {
    const successes = mastery(progress, index);
    const card = document.createElement('article');
    card.className = 'panel course-card';
    card.innerHTML = '<span class="step"></span><div><p class="eyebrow"></p><h2></h2><p class="detail"></p></div><button class="secondary"></button>';
    card.querySelector('.step').textContent = String(index + 1).padStart(2, '0');
    card.querySelector('.eyebrow').textContent = lesson.keys;
    card.querySelector('h2').textContent = lesson.title;
    card.querySelector('.detail').textContent = lesson.detail + ' · ' + lesson.text.length + ' practice sets · ' + Math.min(2, successes) + '/2 accuracy passes';
    const button = card.querySelector('button');
    button.textContent = successes >= 2 ? 'Practice again' : 'Start lesson';
    button.setAttribute('aria-label', button.textContent + ': ' + lesson.title);
    button.onclick = () => openPractice('lesson', index);
    list.append(card);
  });
}

function showProgress() {
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">YOUR TYPING HISTORY</p><h1>My Progress</h1>
      <p id="progress-intro"></p></header>
    <div id="typing-dashboard"></div><div id="progress-weekly"></div>
    <section class="panel history"><h2>Recent activity</h2><div id="history"></div></section>
  `;
  const account = currentAccount();
  const identity = account ? account.profile.name + ' · ' : 'Guest practice · ';
  app.querySelector('#progress-intro').textContent = identity + progress.sessions.length + ' completed sessions';
  mountWeeklyReport(app.querySelector('#progress-weekly'), progress.sessions);
  mountTypingDashboard(app.querySelector('#typing-dashboard'), progress, {
    goal: account?.profile.goal ?? 40,
    startDrill: key => { reviewTarget = key; openPractice('review'); },
    startTest: () => { duration = 60; speedGoal = null; openPractice('test'); }
  });
  const history = app.querySelector('#history');
  if (!progress.sessions.length) {
    history.textContent = 'Complete a session to see your results here.';
    return;
  }
  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Session</th><th>Date</th><th>WPM</th><th>Accuracy</th></tr></thead><tbody></tbody>';
  progress.sessions.slice(-15).reverse().forEach(entry => {
    const label = entry.mode === 'lesson' ? lessons[entry.lesson]?.title ?? 'Guided lesson'
      : entry.mode === 'test' ? (entry.goal ? entry.goal + ' WPM test · ' + (entry.passed ? 'Passed' : 'Below target') : entry.duration / 60 + '-minute test')
      : entry.coaching ? (coachingHeads[entry.coaching.phase]?.[0] ?? 'Typing Coach')
      : entry.path ? (practicePaths[entry.path]?.title ?? 'Practice path')
      : { review: 'Weak-key review', transfer: 'Follow-up practice', placement: 'Placement check' }[entry.mode] ?? 'Practice';
    const row = table.tBodies[0].insertRow();
    [label, new Date(entry.date).toLocaleDateString(), entry.wpm, entry.accuracy + '%']
      .forEach(value => { row.insertCell().textContent = value; });
  });
  history.append(table);
}

window.addEventListener('hashchange', showRoute);
showRoute();
