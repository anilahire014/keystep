import { officeGoals, officeVariants } from '../data/office-assessment.js';
import { readInvoiceWorkbook } from '../data/invoice-workbook.js';
import { gradeInvoiceCells, invoiceRecommendation } from '../domain/office-assessment.js';

export function showOfficeAssessment(app, version, progress, { startTyping, saveWorkbookResult }) {
  const id = Object.hasOwn(officeVariants, version) ? version : 'a';
  const variant = officeVariants[id];
  const alternative = id === 'a' ? 'b' : 'a';
  const latest = progress.sessions.findLast(session => session.officeVersion === id && session.mode === 'test');
  app.innerHTML = `
    <header class="page-header">
      <h1>Office Assistant assessment</h1>
      <p>Type a workplace passage, then reconcile an invoice register in Excel.</p>
    </header>
    <div class="mode-bar" role="group" aria-label="Assessment version">
      <a class="secondary" href="#job-practice/a">Version A</a>
      <a class="secondary" href="#job-practice/b">Version B</a>
    </div>
    <h2 class="office-title"></h2>
    <section class="panel dashboard-card">
      <h2>1. One-minute typing test</h2>
      <div class="office-actions"></div>
      <p id="office-typing-status" class="detail"></p>
    </section>
    <section class="panel dashboard-card">
      <h2>2. Reconcile invoices</h2>
      <ol>
        <li>Open the starter workbook. Leave columns A–D and the sheet name unchanged.</li>
        <li>In E4:E11, calculate billed minus paid for each invoice. Keep overpayments negative.</li>
        <li>In E14:E16, enter total outstanding (positive balances), total credits (as a positive amount), and net balance (outstanding minus credits).</li>
        <li>Recalculate and save the workbook in Excel, then select your saved file below.</li>
      </ol>
      <a id="office-workbook" class="secondary" download>Download starter workbook</a>
      <form class="office-upload">
        <label for="office-file">Completed workbook (.xlsx)</label>
        <input id="office-file" type="file" accept=".xlsx" required>
        <button type="submit" class="secondary">Check workbook</button>
      </form>
      <p id="office-file-status" class="detail" role="status"></p>
    </section>
    <section class="panel dashboard-card" aria-labelledby="office-report-heading">
      <h2 id="office-report-heading">Assessment report</h2>
      <p id="office-typing-report"></p>
      <p id="office-workbook-score"></p>
      <ul id="office-checks" class="office-checks"></ul>
      <p id="office-next" class="detail"></p>
      <p><a id="office-review" class="secondary" hidden>Open related Excel lesson</a></p>
      <div class="office-actions">
        <a id="office-retry" class="secondary">Try the other version</a>
      </div>
    </section>`;
  const find = selector => app.querySelector(selector);
  find('.office-title').textContent = variant.title;
  const links = app.querySelectorAll('[aria-label="Assessment version"] a');
  links[id === 'a' ? 0 : 1].setAttribute('aria-current', 'page');
  find('#office-workbook').href = './workbooks/office-assessment-' + id + '.xlsx';
  find('#office-retry').href = '#job-practice/' + alternative;
  find('#office-typing-status').textContent = latest ? 'You can repeat this test with either speed target.' : 'Choose a target to begin.';
  find('#office-typing-report').textContent = latest
    ? latest.wpm + ' WPM · ' + latest.accuracy + '% first-attempt accuracy · '
      + (latest.passed ? 'Reached ' : 'Below ') + latest.goal + ' WPM target.'
    : 'Typing result appears after you finish the test.';
  const actions = find('.office-actions');
  for (const goal of officeGoals) {
    const button = document.createElement('button');
    button.className = 'secondary';
    button.type = 'button';
    button.textContent = 'Start ' + goal + ' WPM test';
    button.onclick = () => startTyping(id, goal);
    actions.append(button);
  }

  const renderChecks = checks => {
    const list = find('#office-checks');
    list.replaceChildren();
    const review = find('#office-review');
    review.hidden = true;
    if (!checks) {
      find('#office-workbook-score').textContent = 'Upload your workbook to see which cells are correct.';
      return;
    }
    const correct = checks.filter(check => check.status === 'correct').length;
    find('#office-workbook-score').textContent = correct + ' of ' + checks.length + ' workbook results correct.';
    for (const check of checks) {
      const row = document.createElement('li');
      const status = { correct: 'Correct', incorrect: 'Check the result', missing: 'No saved number' }[check.status];
      row.textContent = check.cell + ' · ' + check.label + ' — ' + status;
      row.dataset.status = check.status;
      list.append(row);
    }
    const recommendation = invoiceRecommendation(checks);
    if (recommendation) {
      find('#office-next').textContent = recommendation.text;
      review.hidden = false;
      review.href = '#excel/' + recommendation.review;
    } else {
      find('#office-next').textContent = latest && !latest.passed
        ? 'Your workbook is correct. Repeat the typing test to work toward your speed target.'
        : 'All workbook results are correct. Try the other version with different invoices.';
    }
  };
  renderChecks(progress.officeResults?.[id]?.checks);

  const form = find('.office-upload');
  const status = find('#office-file-status');
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    status.textContent = 'Checking the workbook on this device…';
    try {
      const cells = await readInvoiceWorkbook(form.querySelector('input').files[0]);
      const checks = gradeInvoiceCells(cells, id);
      const saved = saveWorkbookResult(id, checks);
      if (!form.isConnected) return;
      renderChecks(checks);
      status.textContent = saved ? 'Workbook checked.' : 'Workbook checked. Browser storage is unavailable for this result.';
    } catch (error) {
      status.textContent = error instanceof RangeError ? 'Could not open the workbook. Save a fresh .xlsx copy in Excel.' : error.message;
    } finally {
      button.disabled = false;
    }
  };
}
