import assert from 'node:assert/strict';
import test from 'node:test';
import { officeVariants } from '../src/data/office-assessment.js';
import { gradeInvoiceCells, invoiceRecommendation } from '../src/domain/office-assessment.js';
import { recordSession } from '../src/domain/progress.js';

function worksheet(variant) {
  const cells = new Map();
  variant.rows.forEach((row, index) => row.forEach((value, column) => {
    cells.set('ABCD'[column] + (index + 4), value);
  }));
  return cells;
}

test('both versions score balances, credits, and net balance independently', () => {
  const solutions = {
    a: [0, 150, 125, -15, 60, 0, -5, 135, 470, 20, 450],
    b: [0, 95, 95, -30, 115, 0, -14, 125, 430, 44, 386]
  };
  for (const [id, answers] of Object.entries(solutions)) {
    const cells = worksheet(officeVariants[id]);
    [4, 5, 6, 7, 8, 9, 10, 11, 14, 15, 16].forEach((row, i) => cells.set('E' + row, answers[i]));
    assert.ok(gradeInvoiceCells(cells, id).every(check => check.status === 'correct'));
    cells.set('E15', -answers[9]);
    const report = gradeInvoiceCells(cells, id);
    assert.equal(report[9].status, 'incorrect');
    assert.match(invoiceRecommendation(report).text, /positive number/);
  }
});

test('blank or wrong-version workbooks cannot pass', () => {
  const cells = worksheet(officeVariants.a);
  assert.ok(gradeInvoiceCells(cells, 'a').every(check => check.status === 'missing'));
  assert.throws(() => gradeInvoiceCells(cells, 'b'), /selected version/);
});

test('a later typing session preserves earlier office workbook results', () => {
  const progress = { sessions: [], keys: {}, officeResults: { a: { checks: [] } } };
  assert.deepEqual(recordSession(progress, { mode: 'test' }, []).officeResults, progress.officeResults);
});
