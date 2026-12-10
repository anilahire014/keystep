function csvField(value) {
  const text = String(value ?? '');
  return '"' + text.replaceAll('"', '""') + '"';
}

function cellIndex(address) {
  const [, column, row] = /^([A-Z]+)(\d+)$/.exec(address);
  let offset = 0;
  for (const letter of column) offset = offset * 26 + letter.charCodeAt(0) - 64;
  return [Number(row) - 1, offset - 1];
}

export function practiceCsv(lesson, solution) {
  const { headers, rows, labels, formulas, solutionLabels } = lesson.workbook;
  const grid = [[lesson.title], [], [...headers], ...rows.map(row => [...row])];
  const cells = solution ? [...labels, ...solutionLabels, ...formulas] : labels;
  for (const [address, value] of cells) {
    const [row, column] = cellIndex(address);
    grid[row] ??= [];
    grid[row][column] = value;
  }
  const width = Math.max(...Array.from(grid, row => row?.length ?? 0));
  return '\uFEFF' + Array.from(grid, row =>
    Array.from({ length: width }, (_, column) => csvField(row?.[column])).join(',')
  ).join('\r\n') + '\r\n';
}

export function connectWorkbookDownloads(lesson, starter, solution) {
  for (const [isSolution, link] of [[false, starter], [true, solution]]) {
    const suffix = isSolution ? 'solution' : 'starter';
    if (!lesson.workbook) {
      link.href = './workbooks/' + lesson.id + '-' + suffix + '.xlsx';
      continue;
    }
    link.textContent = isSolution ? 'Solution CSV' : 'Starter CSV';
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(practiceCsv(lesson, isSolution));
    link.download = lesson.id + '-' + suffix + '.csv';
  }
}
