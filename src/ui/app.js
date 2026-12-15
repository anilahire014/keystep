import { showOfficeAssessment } from './office-assessment-view.js';
import { officeVariants } from '../data/office-assessment.js';
import { expectedCoderResult, technicalCoderTrace } from '../data/coder-results.js';
import { coderVariationCount, coderVariations, completedCoderVariations } from '../data/coder-variations.js';
import { coderLevels, coderSets, coderTracks, coderTrackSets, expertCoderGoal } from '../data/coder-content.js';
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
let regularMode = mode;
let selectedCoderSet = null;
let selectedCoderVariation = null;
let coderTrack = 'Python';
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
let officeVersion = null;

function showRoute() {
  stopSession();
  const [section, lessonId] = location.hash.slice(1).split('/');
  const route = ['course', 'progress', 'excel', 'python', 'profile', 'coach', 'job-practice'].includes(section) ? section : 'practice';
  for (const link of document.querySelectorAll('.sidebar nav a')) {
    if (link.hash === '#' + route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (route === 'course') showCourse();
  else if (route === 'progress') showProgress();
  else if (route === 'excel') showExcel(app, lessonId);
  else if (route === 'python') showPython(app, lessonId);
  else if (route === 'job-practice') showOfficeAssessment(app, lessonId, progress, {
    startTyping: (version, goal) => {
      duration = 60;
      speedGoal = goal;
      openPractice('test', selectedLesson, version);
    },
    saveWorkbookResult: (version, checks) => {
      progress = { ...progress, officeResults: { ...progress.officeResults, [version]: { checks } } };
      return saveProgress(progress);
    }
  });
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

function openPractice(nextMode, lesson = selectedLesson, workplace = null) {
  officeVersion = workplace;
  mode = nextMode;
  if (mode !== 'coder') regularMode = mode;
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
  const coder = mode === 'coder';
  const completedCoderSets = coder ? completedCoderVariations(progress.sessions) : null;
  const trackSets = coder ? coderTrackSets(coderTrack) : [];
  if (coder && !trackSets.some(set => set.index === selectedCoderSet)) {
    selectedCoderSet = (trackSets.find(set => (completedCoderSets.get(set.index)?.size ?? 0) < coderVariationCount)
      ?? trackSets[0]).index;
    selectedCoderVariation = null;
  }
  const nextCodeSet = coder ? trackSets[trackSets.findIndex(set => set.index === selectedCoderSet) + 1] : null;
  const codeSet = coder ? coderSets[selectedCoderSet] : null;
  const snippets = coder ? coderVariations(codeSet) : [];
  const completedSnippets = coder ? completedCoderSets.get(selectedCoderSet) ?? new Set() : null;
  if (coder && selectedCoderVariation === null) {
    selectedCoderVariation = Math.max(0, snippets.findIndex((_, index) => !completedSnippets.has(index)));
  }
  const snippet = coder ? snippets[selectedCoderVariation] : null;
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
  const workplace = officeVersion ? officeVariants[officeVersion] : null;
  const prompt = workplace ? workplace.passage : coder ? snippet.text : phase ? coachedText(coachingRun, phase)
    : mode === 'path' ? pathPassage(practicePath, progress.sessions.filter(entry => entry.path === practicePath).length)
    : mode === 'lesson' ? lessonText(selectedLesson, setIndex)
    : mode === 'review' ? reviewText(target ?? 'a', offset)
    : mode === 'placement' ? placementText
    : mode === 'transfer' ? transferText(transferTarget, offset) : benchmarkText(offset, testDuration);
  const session = new TypingSession(prompt, mode === 'test' ? testDuration : null);
  const heading = workplace ? 'Office typing · ' + goal + ' WPM' : coder ? codeSet.title : phase ? coachingHeads[phase][0] : mode === 'path' ? practicePaths[practicePath].title
    : mode === 'lesson' ? lesson.title : mode === 'review' ? 'Weak-key review' : mode === 'placement' ? 'Find your level'
    : mode === 'transfer' ? 'Apply it in a sentence' : goal === null ? 'Typing test' : goal + ' WPM test';
  const subtitle = coder
    ? codeSet.track + ' · ' + codeSet.level + (codeSet.expert ? ' · Challenge target: ' + expertCoderGoal.wpm
      + ' WPM at ' + expertCoderGoal.accuracy + '% first-attempt accuracy.' : '')
    : phase ? coachingHeads[phase][1] + ' Target: ' + coachingRun.target.toUpperCase() + '.'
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
    ${workplace ? '<a class="secondary" href="#job-practice/' + officeVersion + '">Back to assessment</a>' : `<label class="coder-toggle"><input id="coder-switch" type="checkbox" role="switch" ${coder ? 'checked' : ''}>
      <span>Coder practice</span></label>`}
    ${coder || workplace ? '' : `<div class="mode-bar" role="group" aria-label="Practice mode">
      <button data-mode="lesson">Guided lesson</button><button data-mode="review">Weak-key review</button>
      <button data-mode="test">Speed test</button>
    </div>`}
    ${mode === 'test' && !workplace ? `<div class="mode-bar" role="group" aria-label="Speed test target">
      <button data-goal="">Open test</button>
      ${[...new Set([...speedGoals, currentAccount()?.profile.goal ?? 40])].map(value => '<button data-goal="' + value + '">' + value + ' WPM</button>').join('')}
    </div>` : ''}
    <section class="panel practice-panel" aria-labelledby="session-title">
      <div class="panel-head"><div><p class="eyebrow session-label"></p><h2 id="session-title"></h2>
      <p id="session-detail"></p></div>
      ${mode === 'test' && goal === null ? '<label class="duration">Duration <select><option value="60">1 minute</option><option value="180">3 minutes</option><option value="300">5 minutes</option></select></label>' : ['lesson', 'review'].includes(mode) ? '<label class="hints"><input type="checkbox" checked> Key hints</label>' : ''}</div>
      ${coder ? `<div class="coder-selectors">
        <label class="duration coder-picker">Track <select id="coder-track"></select></label>
        <label class="duration coder-picker">Topic <select id="coder-set"></select></label>
        <label class="duration coder-picker">Snippet <select id="coder-variation"></select></label>
      </div>
      <aside class="coder-concept" aria-labelledby="coder-concept-title">
        <p class="eyebrow">CONCEPT</p><h3 id="coder-concept-title"></h3><p id="coder-explanation"></p>
      </aside>
      <details class="coder-result">
        <summary>Expected result and technical explanation</summary>
        <p class="detail" id="coder-result-context"></p>
        <h3 id="coder-result-kind"></h3>
        <pre id="coder-result-output"></pre>
        <h3>How the code works</h3><ol id="coder-result-trace"></ol>
      </details>` : ''}
      ${mode === 'lesson' ? '<p><label class="duration">Practice set <select id="practice-set"></select></label></p>' : ''}
      <div class="metrics">
        <div><span id="speed">–</span><small>WPM</small></div>
        <div><span id="accuracy">–</span><small>Accuracy</small></div>
        <div><span id="clock">0:00</span><small>${mode === 'test' ? 'Remaining' : 'Time'}</small></div>
      </div>
      <div class="typing-area ${coder ? 'code-typing' : ''}"><div id="prompt" aria-hidden="true"></div>
        <textarea id="typing-input" aria-label="Typing practice input" aria-describedby="typing-instructions accessible-prompt" autocomplete="off" autocapitalize="off" spellcheck="false" rows="1" placeholder="Click here to start typing"></textarea>
      </div>
      <span id="accessible-prompt" class="sr-only"></span>
      <div class="practice-footer"><p id="typing-instructions">${coder ? 'Copy the snippet exactly. Use Space for indentation and Enter at ↵.' : 'Type the highlighted character. The timer starts on your first key.'}</p>
      <button id="restart" class="secondary">↻ Restart</button></div>
      <div id="results" role="status" hidden></div>
    </section>
    ${['lesson', 'review'].includes(mode) ? '<section class="panel keyboard-panel" aria-label="Keyboard guidance"><div class="keyboard-head"><h2>Keyboard guide</h2><span id="finger"></span></div><div id="keyboard" aria-hidden="true"></div></section>' : ''}
  `;
  const find = selector => app.querySelector(selector);
  find('#session-title').textContent = heading;
  find('#session-detail').textContent = subtitle;
  find('.session-label').textContent = coder ? 'CODER PRACTICE' : phase ? 'TYPING COACH' : mode === 'path' ? 'PRACTICE PATH'
    : mode === 'lesson' ? 'LESSON ' + (selectedLesson + 1) + ' OF ' + lessons.length
    : mode === 'review' ? (target ? 'PERSONALIZED PRACTICE' : 'WARM-UP') : mode === 'placement' ? 'PLACEMENT CHECK'
    : mode === 'transfer' ? 'FOLLOW-UP PRACTICE' : 'TIMED BENCHMARK';
  const coderSwitch = find('#coder-switch');
  if (coderSwitch) coderSwitch.onchange = () => {
    if (coderSwitch.checked) {
      regularMode = mode;
      openPractice('coder');
    } else {
      openPractice(regularMode);
    }
    app.querySelector('#coder-switch').focus();
  };
  const codeMenu = find('#coder-set');
  if (codeMenu) {
    find('#coder-concept-title').textContent = codeSet.concept;
    find('#coder-explanation').textContent = snippet.explanation;
    const result = expectedCoderResult(selectedCoderSet, selectedCoderVariation);
    find('#coder-result-kind').textContent = result.kind;
    find('#coder-result-output').textContent = result.display;
    const context = find('#coder-result-context');
    context.textContent = result.context;
    context.hidden = !result.context;
    const trace = find('#coder-result-trace');
    const steps = technicalCoderTrace(codeSet.track, snippet.text);
    if (!steps.length) {
      const item = document.createElement('li');
      item.textContent = snippet.explanation;
      trace.append(item);
    }
    for (const step of steps) {
      const item = document.createElement('li');
      const code = document.createElement('code');
      code.textContent = 'Line ' + step.line + ' · ' + step.code;
      const description = document.createElement('p');
      description.textContent = step.explanation;
      item.append(code, description);
      trace.append(item);
    }
    const variation = find('#coder-variation');
    snippets.forEach((item, index) => {
      variation.add(new Option((index + 1) + '. ' + item.title + (completedSnippets.has(index) ? ' · Completed' : ''), index));
    });
    variation.value = selectedCoderVariation;
    variation.onchange = () => {
      selectedCoderVariation = Number(variation.value);
      showRoute();
      app.querySelector('#typing-input').focus();
    };
    const trackMenu = find('#coder-track');
    for (const track of coderTracks) trackMenu.add(new Option(track, track));
    trackMenu.value = coderTrack;
    trackMenu.onchange = () => {
      coderTrack = trackMenu.value;
      showRoute();
      app.querySelector('#coder-track').focus();
    };
    for (const level of coderLevels) {
      const sets = trackSets.filter(set => set.level === level);
      if (!sets.length) continue;
      const options = document.createElement('optgroup');
      options.label = level;
      for (const { title, index } of sets) {
        const finished = completedCoderSets.get(index)?.size ?? 0;
        const label = title + (finished ? ' · ' + finished + '/' + coderVariationCount : '');
        options.append(new Option(label, index));
      }
      codeMenu.append(options);
    }
    codeMenu.value = selectedCoderSet;
    codeMenu.onchange = () => {
      selectedCoderSet = Number(codeMenu.value);
      selectedCoderVariation = null;
      showRoute();
      app.querySelector('#typing-input').focus();
    };
  }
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
    const start = coder ? 0 : Math.floor(Math.min(session.position, session.characters.length - 1) / 72) * 72;
    if (start !== windowStart) {
      windowStart = start;
      const visible = coder ? session.characters : session.characters.slice(start, start + 72);
      visibleCharacters = visible.map(character => {
        const span = document.createElement('span');
        span.textContent = character;
        if (coder && character === '\n') span.dataset.lineBreak = '';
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
    const wpm = coder ? Math.floor(exactWpm * 100) / 100 : goal === null ? roundedWpm : Number(exactWpm.toFixed(1));
    const resultAccuracy = coder ? Math.floor(correct * 10000 / attempts) / 100 : accuracy;
    const goalResult = goal === null ? {} : { goal, passed: exactWpm >= goal };
    const coderPassed = codeSet?.expert && exactWpm >= expertCoderGoal.wpm
      && correct * 100 >= attempts * expertCoderGoal.accuracy;
    const sample = phase ? coachingSample(session.firstAttempts, coachingRun.target) : null;
    const coaching = phase ? {
      id: coachingRun.id, phase, target: coachingRun.target, path: coachingRun.path, seed: coachingRun.seed, sample
    } : null;
    if (phase) coachingRun.results[phase] = sample;
    progress = recordSession(progress, {
      mode, lesson: selectedLesson, duration: session.duration, wpm, exactWpm, accuracy: resultAccuracy, correct, attempts, ...goalResult,
      analysis: summarizeAttempts(session.firstAttempts),
      ...(coaching ? { coaching } : {}),
      ...(mode === 'path' ? { path: practicePath } : {}),
      ...(workplace ? { officeVersion } : {}),
      ...(coder ? { coderSet: selectedCoderSet, coderVariation: selectedCoderVariation, ...(codeSet.expert ? { coderPassed } : {}) } : {}),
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
    if (codeSet?.expert) results.querySelector('strong').textContent =
      coderPassed ? 'Expert practice target reached' : 'Keep building toward the expert target';
    if (goal !== null) results.querySelector('strong').textContent =
      goalResult.passed ? goal + ' WPM target reached' : goal + ' WPM target missed';
    results.querySelector('p').textContent = wpm + ' WPM · ' + resultAccuracy + '% first-attempt accuracy.'
      + (recommended !== null ? ' Suggested starting lesson: ' + lessons[recommended].title + '.' : '')
      + (focusAttempts.length ? ' ' + focusKey.toUpperCase() + ': ' + focusCorrect + '/' + focusAttempts.length + ' correct on the first try.' : '')
      + (nextTarget && !phase && !coder ? ' Suggested review key: ' + nextTarget.toUpperCase() + '.' : '')
      + (saved ? '' : ' Browser storage is unavailable. Progress will last until you leave this page.');
    const actions = results.querySelector('.result-actions');
    const addAction = (label, handler) => {
      const button = document.createElement('button');
      button.className = 'secondary';
      button.textContent = label;
      button.onclick = handler;
      actions.append(button);
    };
    if (coder) {
      const misses = new Map();
      for (const attempt of session.firstAttempts) {
        if (!attempt.correct) misses.set(attempt.key, (misses.get(attempt.key) ?? 0) + 1);
      }
      if (misses.size) {
        const note = document.createElement('p');
        note.textContent = 'First-attempt misses: ' + [...misses].sort((a, b) => b[1] - a[1])
          .slice(0, 4).map(([key, count]) => (key === '\n' ? 'Enter' : key === ' ' ? 'Space' : key) + ' × ' + count).join(', ');
        results.insertBefore(note, actions);
      }
      if (selectedCoderVariation + 1 < snippets.length) addAction('Next snippet', () => {
        selectedCoderVariation++;
        showRoute();
        app.querySelector('#typing-input').focus();
      });
      else if (nextCodeSet) addAction('Next topic', () => {
        selectedCoderSet = nextCodeSet.index;
        selectedCoderVariation = null;
        showRoute();
        app.querySelector('#typing-input').focus();
      });
    }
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
    if (workplace) addAction('View assessment report', () => { location.hash = '#job-practice/' + officeVersion; });
    if (nextTarget && !phase && !coder && !workplace && mode !== 'review') addAction('Review weak keys', () => openPractice('review'));
    addAction('View progress', () => { location.hash = '#progress'; });
    actions.firstElementChild.focus();
  }

  function update(now) {
    const ended = session.tick(now);
    renderMetrics(now);
    if (ended) finish(now);
  }

  input.addEventListener('keydown', event => {
    if (event.key !== 'Backspace' && !(coder && event.key === 'Enter' && !event.isComposing)) return;
    event.preventDefault();
    const now = performance.now();
    if (!session.tick(now)) {
      if (event.key === 'Backspace') session.backspace();
      else session.type('\n', now);
    }
    renderPrompt();
    update(now);
  });
  input.addEventListener('beforeinput', event => {
    event.preventDefault();
    const now = performance.now();
    if (session.tick(now)) { update(now); return; }
    if (event.inputType === 'deleteContentBackward') session.backspace();
    if (coder && ['insertLineBreak', 'insertParagraph'].includes(event.inputType)) session.type('\n', now);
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
    <div id="typing-dashboard"></div><div id="coder-progress"></div><div id="progress-weekly"></div>
    <section class="panel history"><h2>Recent activity</h2><div id="history"></div></section>
  `;
  const account = currentAccount();
  const identity = account ? account.profile.name + ' · ' : 'Guest practice · ';
  app.querySelector('#progress-intro').textContent = identity + progress.sessions.length + ' completed sessions';
  const codeSessions = progress.sessions.filter(entry => entry.mode === 'coder');
  if (codeSessions.length) {
    const panel = document.createElement('section');
    panel.className = 'panel dashboard-card';
    panel.innerHTML = '<h2>Coder practice</h2><p></p><button type="button" class="secondary">Open coder practice</button>';
    const byTopic = completedCoderVariations(codeSessions);
    const finished = [...byTopic.values()].reduce((sum, snippets) => sum + snippets.size, 0);
    const mastered = [...byTopic.values()].filter(snippets => snippets.size === coderVariationCount).length;
    const expert = new Set(codeSessions.filter(entry => entry.coderPassed).map(entry => entry.coderSet)).size;
    panel.querySelector('p').textContent = finished + ' of ' + coderSets.length * coderVariationCount
      + ' snippets completed · ' + mastered + '/' + coderSets.length + ' topics completed · '
      + expert + ' advanced topics with a target reached.';
    panel.querySelector('button').onclick = () => openPractice('coder');
    app.querySelector('#coder-progress').append(panel);
  }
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
      : entry.mode === 'test' ? (entry.officeVersion ? 'Office assessment · ' + entry.goal + ' WPM' : entry.goal ? entry.goal + ' WPM test · ' + (entry.passed ? 'Passed' : 'Below target') : entry.duration / 60 + '-minute test')
      : entry.mode === 'coder' ? 'Coder · ' + (coderSets[entry.coderSet]?.title ?? 'Code practice') + ' · Snippet ' + ((entry.coderVariation ?? 0) + 1)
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
