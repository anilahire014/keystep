import { beginnerPreviews, walkthroughs } from './visual-data.js';

function position(address) {
  const [, letter, row] = /^([A-Z])(\d+)$/.exec(address);
  return [Number(row), letter.charCodeAt(0) - 65];
}

function inside(address, range) {
  const [start, end = start] = range.split(':');
  const [row, column] = position(address);
  const [firstRow, firstColumn] = position(start);
  const [lastRow, lastColumn] = position(end);
  return row >= firstRow && row <= lastRow && column >= firstColumn && column <= lastColumn;
}

export function previewState(lesson, index) {
  const workbook = lesson.workbook ?? beginnerPreviews[lesson.id];
  const steps = walkthroughs[lesson.id];
  const [focus, explanation, , rowOrder, chart] = steps[index];
  const rows = rowOrder ? rowOrder.map(row => workbook.rows[row]) : workbook.rows;
  const cells = new Map(workbook.labels);
  workbook.headers.forEach((value, column) => cells.set(String.fromCharCode(65 + column) + 3, value));
  rows.forEach((row, index) => {
    row.forEach((value, column) => cells.set(String.fromCharCode(65 + column) + (index + 4), value));
  });
  for (const [, , changes] of steps.slice(0, index + 1)) {
    for (const [address, value] of Object.entries(changes ?? {})) cells.set(address, value);
  }
  const formulas = new Map(workbook.formulas ?? []);
  const positions = [...cells.keys()].map(position);
  const lastRow = Math.max(...positions.map(([row]) => row));
  const lastColumn = Math.max(...positions.map(([, column]) => column));
  return { cells, formulas, focus, explanation, lastRow, lastColumn, chart };
}

function cellValue(cells, address) {
  const value = cells.get(address);
  return value ?? '';
}

function drawChart(container) {
  container.hidden = false;
  const heading = document.createElement('strong');
  heading.textContent = 'Revenue by region';
  container.replaceChildren(heading);
  for (const [name, revenue] of [['North', 57], ['South', 35], ['West', 30]]) {
    const row = document.createElement('div');
    row.className = 'sheet-bar';
    const label = document.createElement('span');
    label.textContent = name;
    const bar = document.createElement('meter');
    bar.min = 0;
    bar.max = 60;
    bar.value = revenue;
    bar.setAttribute('aria-label', name + ' revenue');
    const value = document.createElement('span');
    value.textContent = revenue;
    row.append(label, bar, value);
    container.append(row);
  }
}

function drawGrid(table, lesson, state, formulaBar) {
  const { cells, formulas, focus, lastRow, lastColumn } = state;
  const header = table.createTHead().insertRow();
  const heading = (row, label, scope) => {
    const cell = document.createElement('th');
    cell.scope = scope;
    cell.textContent = label;
    row.append(cell);
  };
  heading(header, 'Row', 'col');
  for (let column = 0; column <= lastColumn; column++) {
    heading(header, String.fromCharCode(65 + column), 'col');
  }
  const body = table.createTBody();
  const showCell = address => {
    const value = cellValue(cells, address);
    const text = value === '' ? 'Blank' : formulas.get(address) ?? value;
    formulaBar.textContent = address + ' · ' + text;
  };
  showCell(focus.split(':')[0]);
  for (let row = 3; row <= lastRow; row++) {
    const tr = body.insertRow();
    heading(tr, row, 'row');
    for (let column = 0; column <= lastColumn; column++) {
      const address = String.fromCharCode(65 + column) + row;
      const td = tr.insertCell();
      const active = inside(address, focus);
      if (active) td.classList.add('sheet-focus');
      const value = cellValue(cells, address);
      if (lesson.id === 'stock-alerts' && value === 'Reorder') td.classList.add('sheet-alert');
      if (value === '' && !active) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = value === '' ? '—' : value;
      button.setAttribute('aria-label', address + ' ' + (value === '' ? 'blank' : value));
      button.onclick = () => showCell(address);
      td.append(button);
    }
  }
}

export function mountWalkthrough(container, lesson) {
  container.innerHTML = `
    <div class="sheet-controls">
      <button type="button" class="secondary" data-back>Previous</button>
      <output></output>
      <button type="button" class="secondary" data-next>Next</button>
    </div>
    <p class="sheet-instruction"></p>
    <p class="detail sheet-explanation"></p>
    <div class="sheet-formula" role="status"></div>
    <label class="sheet-what-if" hidden>Try a different fee rate
      <input type="range" min="0" max="30" step="5" value="20"> <span>20%</span>
    </label>
    <div class="sheet-scroll"></div>
    <div class="sheet-chart" hidden></div>`;
  const back = container.querySelector('[data-back]');
  const next = container.querySelector('[data-next]');
  const formula = container.querySelector('.sheet-formula');
  const chart = container.querySelector('.sheet-chart');
  const whatIf = container.querySelector('.sheet-what-if');
  const rate = whatIf.querySelector('input');
  let index = 0;
  function render() {
    const state = previewState(lesson, index);
    whatIf.hidden = lesson.id !== 'references' || index !== 2;
    if (!whatIf.hidden) {
      const percent = Number(rate.value);
      whatIf.querySelector('span').textContent = percent + '%';
      state.cells.set('B8', percent + '%');
      for (let row = 4; row <= 6; row++) {
        state.cells.set('C' + row, (state.cells.get('B' + row) * percent / 100).toFixed(2));
      }
      state.explanation = 'The fees update as the fixed rate changes.';
    }
    container.querySelector('output').textContent = 'Step ' + (index + 1) + ' of ' + lesson.steps.length;
    container.querySelector('.sheet-instruction').textContent = lesson.steps[index];
    container.querySelector('.sheet-explanation').textContent = state.explanation;
    back.disabled = index === 0;
    next.disabled = index === lesson.steps.length - 1;
    const table = document.createElement('table');
    table.setAttribute('aria-label', lesson.title + ' preview. Highlighted range ' + state.focus);
    drawGrid(table, lesson, state, formula);
    container.querySelector('.sheet-scroll').replaceChildren(table);
    chart.hidden = !state.chart;
    if (state.chart) drawChart(chart);
  }
  rate.oninput = render;
  back.onclick = () => { index--; render(); };
  next.onclick = () => { index++; render(); };
  render();
}
