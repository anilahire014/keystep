import { createLessonIndex, selectLesson } from '../ui/lesson-index.js';
import { connectWorkbookDownloads } from './downloads.js';
import { mountWalkthrough } from './walkthrough.js';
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

export function showExcel(app, lessonId) {
  const completed = getCompleted();
  const lessons = excelLessons.map(lesson => ({ ...lesson, group: lesson.stage }));
  const lesson = selectLesson(lessons, lessonId);
  app.innerHTML = `
    <header class="page-header"><p class="eyebrow">SPREADSHEET SKILLS</p><h1>Excel</h1>
      <p>Walk through a task on the example sheet, try it in Excel, then check your result.</p>
    </header>
    <section class="panel summary" aria-label="Excel progress">
      <h2>Course progress</h2><p id="excel-progress" role="status"></p>
    </section>
    <p class="detail">For CSV exercises, open the download in Excel and save a copy as .xlsx before adding tables, formatting, or charts.</p>
    <div class="lesson-layout"><div data-lesson-content></div></div>`;
  const layout = app.querySelector('.lesson-layout');
  const content = layout.querySelector('[data-lesson-content]');
  const courseIndex = createLessonIndex({
    route: 'excel', title: 'Excel', lessons, selected: lesson,
    completion: item => completed.has(item.id)
  });
  layout.prepend(courseIndex.panel);
  const progress = app.querySelector('#excel-progress');
  const updateCount = () => {
    const count = excelLessons.filter(lesson => completed.has(lesson.id)).length;
    progress.textContent = count + ' of ' + excelLessons.length + ' exercises completed';
    courseIndex.refresh();
  };
  updateCount();
  const position = lessons.indexOf(lesson) + 1;
  const exercise = document.createElement('article');
  exercise.className = 'panel excel-exercise';
  exercise.innerHTML = `
    <p class="eyebrow"></p><h2></h2><p class="detail"></p>
    <details class="sheet-demo"><summary>Open guided walkthrough</summary><div class="sheet-walkthrough"></div></details>
    <details><summary>Check your work</summary><p></p></details>
    <div class="course-actions">
      <a class="secondary" download>Starter workbook</a>
      <a class="secondary" download>Worked solution</a>
    </div>
    <label><input type="checkbox"> Mark complete</label><p class="excel-storage-note" role="status" hidden></p>`;
  exercise.querySelector('.eyebrow').textContent = lesson.stage === 'Job practice' ? 'TIMED PRACTICE' : 'EXERCISE ' + position + ' OF ' + lessons.length;
  exercise.querySelector('h2').textContent = lesson.title;
  exercise.querySelector('.detail').textContent = lesson.skill;
  exercise.querySelector('details p').textContent = lesson.check;
  const demo = exercise.querySelector('.sheet-demo');
  demo.addEventListener('toggle', () => {
    if (demo.open) mountWalkthrough(demo.querySelector('.sheet-walkthrough'), lesson);
  }, { once: true });
  const [starter, solution] = exercise.querySelectorAll('a');
  connectWorkbookDownloads(lesson, starter, solution);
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
  content.append(exercise, courseIndex.navigation);
}
