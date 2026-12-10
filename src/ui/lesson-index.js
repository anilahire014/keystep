export function selectLesson(lessons, id) {
  return lessons.find(lesson => lesson.id === id) ?? lessons[0];
}

export function createLessonIndex({ route, title, lessons, selected, completion }) {
  const url = lesson => '#' + route + '/' + lesson.id;
  const panel = document.createElement('aside');
  panel.className = 'panel lesson-index';
  panel.innerHTML = `
    <h2>Lesson index</h2>
    <label class="lesson-picker">Open a lesson <select></select></label>
    <nav class="lesson-index-links"></nav>`;
  const picker = panel.querySelector('select');
  const nav = panel.querySelector('nav');
  nav.setAttribute('aria-label', title + ' lesson index');
  const groups = new Map();
  const lessonLinks = [];
  for (const lesson of lessons) {
    if (!groups.has(lesson.group)) {
      const selectGroup = document.createElement('optgroup');
      selectGroup.label = lesson.group;
      picker.append(selectGroup);

      const group = document.createElement('details');
      const heading = document.createElement('summary');
      heading.textContent = lesson.group;
      group.append(heading);
      nav.append(group);
      groups.set(lesson.group, { selectGroup, group });
    }
    const { selectGroup, group } = groups.get(lesson.group);
    const option = new Option(lesson.title, url(lesson));
    selectGroup.append(option);
    const link = document.createElement('a');
    link.href = url(lesson);
    link.textContent = lesson.title;
    if (lesson.id === selected.id) {
      group.open = true;
      link.setAttribute('aria-current', 'page');
    }
    group.append(link);
    lessonLinks.push({ lesson, link });
  }
  picker.value = url(selected);
  picker.onchange = () => { location.hash = picker.value; };

  const position = lessons.indexOf(selected);
  const navigation = document.createElement('nav');
  navigation.className = 'lesson-pagination';
  navigation.setAttribute('aria-label', title + ' lesson navigation');
  for (const [offset, label] of [[-1, 'Previous lesson'], [1, 'Next lesson']]) {
    const target = lessons[position + offset];
    if (!target) continue;
    const link = document.createElement('a');
    link.className = 'secondary';
    link.href = url(target);
    link.textContent = label;
    link.setAttribute('aria-label', label + ': ' + target.title);
    navigation.append(link);
  }
  const refresh = () => {
    for (const { lesson, link } of lessonLinks) {
      const finished = completion(lesson);
      link.textContent = lesson.title + (finished ? ' ✓' : '');
      if (finished) link.setAttribute('aria-label', lesson.title + ', completed');
      else link.removeAttribute('aria-label');
    }
  };
  refresh();
  return { panel, navigation, refresh };
}
