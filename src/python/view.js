import { createLessonIndex, selectLesson } from '../ui/lesson-index.js';
import { pythonModules } from './lessons.js';
import { exerciseExample, practiceScript } from './scripts.js';

const progressKey = 'keystep.python.v1';

function loadCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function downloadScript(link, exercise, solution) {
  link.href = 'data:text/x-python;charset=utf-8,' + encodeURIComponent(practiceScript(exercise, solution));
  link.download = exercise.id + (solution ? '_solution' : '') + '.py';
}

function addWalkthrough(section, module) {
  const example = document.createElement('div');
  example.className = 'python-walkthrough';
  example.innerHTML = `
    <p><strong>Predict</strong></p><p data-question></p>
    <details><summary>Reveal the result</summary><p data-answer></p></details>
    <div class="sheet-controls" role="group" aria-label="Example trace">
      <button type="button" class="secondary" data-back>Previous step</button>
      <output></output>
      <button type="button" class="secondary" data-next>Next step</button>
    </div>
    <p data-trace></p>`;
  example.querySelector('[data-question]').textContent = module.predict;
  example.querySelector('[data-answer]').textContent = module.answer;
  const back = example.querySelector('[data-back]');
  const next = example.querySelector('[data-next]');
  const trace = example.querySelector('[data-trace]');
  const counter = example.querySelector('output');
  let index = 0;
  function updateTrace() {
    trace.textContent = module.trace[index];
    counter.textContent = 'Step ' + (index + 1) + ' of ' + module.trace.length;
    back.disabled = index === 0;
    next.disabled = index === module.trace.length - 1;
  }
  back.onclick = () => { index--; updateTrace(); };
  next.onclick = () => { index++; updateTrace(); };
  updateTrace();
  if (module.pitfall) {
    const note = document.createElement('p');
    note.className = 'detail';
    note.textContent = module.pitfall;
    example.append(note);
  }
  section.querySelector('pre').after(example);
}

const moduleGroups = ['Core basics', 'Functions and program structure', 'Objects and text processing', 'Testing and projects'];

export function showPython(app, moduleId) {
  const modules = pythonModules.map((module, index) => ({
    ...module,
    id: module.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    group: moduleGroups[Math.floor(index / 4)]
  }));
  const module = selectLesson(modules, moduleId);
  const completed = loadCompleted();
  const exercises = pythonModules.flatMap(module => module.exercises);
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">CORE PROGRAMMING</p><h1>Python</h1>
      <p>Predict what the code will do, step through the example, then solve a related task and run its checks.</p>
    </header>
    <section class="panel summary" aria-label="Python progress">
      <h2>Course progress</h2><p id="python-progress" role="status"></p>
      <p>Download a starter, edit it, then run <code>py -3 filename.py</code> on Windows
      or <code>python3 filename.py</code> on macOS or Linux. Replace <code>filename.py</code> with the downloaded file name.</p>
    </section>
    <div class="lesson-layout"><div id="python-modules" data-lesson-content></div></div>`;
  const layout = app.querySelector('.lesson-layout');
  const content = layout.querySelector('[data-lesson-content]');
  const courseIndex = createLessonIndex({
    route: 'python', title: 'Python', lessons: modules, selected: module,
    completion: item => item.exercises.every(exercise => completed.has(exercise.id))
  });
  layout.prepend(courseIndex.panel);
  const status = app.querySelector('#python-progress');
  const updateProgress = () => {
    status.textContent = exercises.filter(exercise => completed.has(exercise.id)).length
      + ' of ' + exercises.length + ' exercises completed';
    courseIndex.refresh();
  };
  updateProgress();

  const position = modules.indexOf(module) + 1;
  const section = document.createElement('section');
  section.className = 'panel excel-exercise';
  section.innerHTML = '<p class="eyebrow"></p><h2></h2><p class="detail"></p><pre><code></code></pre><div class="course-list"></div>';
  section.querySelector('.eyebrow').textContent = 'MODULE ' + position + ' OF ' + modules.length;
  section.querySelector('h2').textContent = module.title;
  section.querySelector('.detail').textContent = module.summary;
  section.querySelector('code').textContent = module.example.replace(/  # [^\n]*/g, '');
  addWalkthrough(section, module);
  const list = section.querySelector('.course-list');

  for (const exercise of module.exercises) {
    const card = document.createElement('details');
    card.className = 'excel-exercise';
    card.innerHTML = `
      <summary></summary><p class="detail"></p><pre><code></code></pre>
      <div class="course-actions"><a class="secondary" download>Starter .py</a></div>
      <details><summary>Compare after trying</summary><p>Run your attempt first. Then compare how the solution handles the examples and edge cases.</p>
        <a class="secondary" download>Solution .py</a></details>
      <label><input type="checkbox"> Mark complete</label>
      <p class="detail" role="status" hidden></p>`;
    card.querySelector('summary').textContent = exercise.title;
    card.querySelector('.detail').textContent = exercise.task;
    const example = exerciseExample(exercise, exercise.cases[0]);
    card.querySelector('code').textContent = (exercise.setup ? '# Sample files are created by the checks.\n' : '')
      + example.expression + '  # Expected: ' + example.expected;
    const [starter, solution] = card.querySelectorAll('a');
    downloadScript(starter, exercise, false);
    downloadScript(solution, exercise, true);
    const checkbox = card.querySelector('input');
    const notice = card.querySelector('[role="status"]');
    checkbox.checked = completed.has(exercise.id);
    checkbox.onchange = () => {
      if (checkbox.checked) completed.add(exercise.id);
      else completed.delete(exercise.id);
      try {
        localStorage.setItem(progressKey, JSON.stringify([...completed]));
        notice.hidden = true;
      } catch {
        notice.textContent = 'Browser storage is unavailable. Completion lasts until you leave this section.';
        notice.hidden = false;
      }
      updateProgress();
    };
    list.append(card);
  }
  content.append(section, courseIndex.navigation);
}
