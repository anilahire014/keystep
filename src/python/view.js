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

export function showPython(app) {
  const completed = loadCompleted();
  const exercises = pythonModules.flatMap(module => module.exercises);
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">CORE PROGRAMMING</p><h1>Python</h1>
      <p>Read a short tutorial, solve the exercises, and run the built-in checks with Python 3.</p>
    </header>
    <section class="panel summary" aria-label="Python progress">
      <h2>Course progress</h2><p id="python-progress" role="status"></p>
      <p>Download a starter, edit it, then run <code>py -3 filename.py</code> on Windows
      or <code>python3 filename.py</code> on macOS or Linux. Replace <code>filename.py</code> with the downloaded file name.</p>
    </section>
    <div id="python-modules" class="course-list excel-lessons"></div>`;
  const status = app.querySelector('#python-progress');
  const updateProgress = () => {
    status.textContent = exercises.filter(exercise => completed.has(exercise.id)).length
      + ' of ' + exercises.length + ' exercises completed';
  };
  updateProgress();

  pythonModules.forEach((module, index) => {
    const section = document.createElement('section');
    section.className = 'panel excel-exercise';
    section.innerHTML = '<p class="eyebrow"></p><h2></h2><p class="detail"></p><pre><code></code></pre><div class="course-list"></div>';
    section.querySelector('.eyebrow').textContent = 'MODULE ' + (index + 1);
    section.querySelector('h2').textContent = module.title;
    section.querySelector('.detail').textContent = module.summary;
    section.querySelector('code').textContent = module.example;
    const list = section.querySelector('.course-list');

    for (const exercise of module.exercises) {
      const card = document.createElement('details');
      card.className = 'excel-exercise';
      card.innerHTML = `
        <summary></summary><p class="detail"></p><pre><code></code></pre>
        <div class="course-actions"><a class="secondary" download>Starter .py</a>
        <a class="secondary" download>Solution .py</a></div>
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
    app.querySelector('#python-modules').append(section);
  });
}
