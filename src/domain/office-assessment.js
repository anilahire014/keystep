import { officeVariants } from '../data/office-assessment.js';

const numeric = value => typeof value === 'number' && Number.isFinite(value);
const matches = (value, expected) => numeric(value) && Math.abs(value - expected) < 0.000001;

export function gradeInvoiceCells(cells, version) {
  const variant = officeVariants[version];
  const balances = variant.rows.map(([id, name, billed, paid], index) => {
    const row = index + 4;
    if (cells.get('A' + row) !== id || cells.get('B' + row) !== name
      || !matches(cells.get('C' + row), billed) || !matches(cells.get('D' + row), paid)) {
      throw new Error('This sheet does not match the selected version. Use its starter workbook and keep columns A–D as supplied.');
    }
    return { label: id + ' balance', cell: 'E' + row, value: billed - paid, review: 'reconcile-invoices' };
  });
  const outstanding = balances.reduce((sum, row) => sum + Math.max(row.value, 0), 0);
  const credits = balances.reduce((sum, row) => sum + Math.max(-row.value, 0), 0);
  const checks = [...balances,
    { label: 'Outstanding total', cell: 'E14', value: outstanding, review: 'collections-report' },
    { label: 'Credits total', cell: 'E15', value: credits, review: 'collections-report' },
    { label: 'Net balance', cell: 'E16', value: outstanding - credits, review: 'collections-report' }
  ];
  return checks.map(check => {
    const actual = cells.get(check.cell);
    return { label: check.label, cell: check.cell, review: check.review,
      status: matches(actual, check.value) ? 'correct' : numeric(actual) ? 'incorrect' : 'missing' };
  });
}

export function invoiceRecommendation(checks) {
  const issue = checks.find(check => check.status !== 'correct');
  if (!issue) return null;
  const hints = {
    E14: 'Sum only positive balances for the outstanding total.',
    E15: 'Sum the negative balances, then express the amount of credit as a positive number.',
    E16: 'Subtract the credits from the outstanding total.'
  };
  return {
    review: issue.review,
    text: issue.cell + ' · ' + (issue.status === 'missing'
      ? 'Enter the result, then recalculate and save the workbook in Excel. '
      : '') + (hints[issue.cell] ?? 'Subtract paid from billed. An overpayment should leave a negative balance.')
  };
}
