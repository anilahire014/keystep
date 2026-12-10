import { excelLessons } from './lessons.js';

const progressKey = 'keystep.excel.v1';

function getCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export function showExcel(app) {
  const completed = getCompleted();
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">SPREADSHEET SKILLS</p><h1>Excel</h1>
      <p>Practice in Excel with a starter workbook, then compare your work with the solution.</p>
    </header>
    <section class="panel summary" aria-label="Excel progress">
      <h2>Beginner foundations</h2><p id="excel-progress" role="status"></p>
    </section>
    <div class="course-list excel-lessons"></div>
    <details class="panel excel-roadmap">
      <summary>What comes after the beginner lessons</summary>
      <ol><li>Office workflows with tables, sorting, and filters</li>
      <li>Reporting with IF, SUMIFS, and lookups</li>
      <li>Analysis with PivotTables, charts, and dashboards</li>
      <li>Job practice with timed spreadsheet exercises</li></ol>
    </details>`;
  const progress = app.querySelector('#excel-progress');
  const updateCount = () => {
    const count = excelLessons.filter(lesson => completed.has(lesson.id)).length;
    progress.textContent = count + ' of ' + excelLessons.length + ' exercises completed';
  };
  updateCount();
  excelLessons.forEach((lesson, index) => {
    const exercise = document.createElement('article');
    exercise.className = 'panel excel-exercise';
    exercise.innerHTML = `
      <p class="eyebrow"></p><h2></h2><p class="detail"></p><ol></ol>
      <details><summary>Check your work</summary><p></p></details>
      <div class="course-actions">
        <a class="secondary" download>Starter workbook</a>
        <a class="secondary" download>Worked solution</a>
      </div>
      <label><input type="checkbox"> Mark complete</label><p class="excel-storage-note" role="status" hidden></p>`;
    exercise.querySelector('.eyebrow').textContent = index === 3 ? 'INDEPENDENT CHALLENGE' : 'LESSON ' + (index + 1);
    exercise.querySelector('h2').textContent = lesson.title;
    exercise.querySelector('.detail').textContent = lesson.skill;
    exercise.querySelector('details p').textContent = lesson.check;
    for (const step of lesson.steps) {
      const item = document.createElement('li');
      item.textContent = step;
      exercise.querySelector('ol').append(item);
    }
    const [starter, solution] = exercise.querySelectorAll('a');
    starter.href = './workbooks/' + lesson.id + '-starter.xlsx';
    solution.href = './workbooks/' + lesson.id + '-solution.xlsx';
    const checkbox = exercise.querySelector('input');
    const note = exercise.querySelector('.excel-storage-note');
    checkbox.checked = completed.has(lesson.id);
    checkbox.onchange = () => {
      if (checkbox.checked) completed.add(lesson.id);
      else completed.delete(lesson.id);
      try {
        localStorage.setItem(progressKey, JSON.stringify([...completed]));
        note.hidden = true;
      } catch {
        note.textContent = 'Browser storage is unavailable. This change lasts until you leave this section.';
        note.hidden = false;
      }
      updateCount();
    };
    app.querySelector('.excel-lessons').append(exercise);
  });
}
