/**
 * Regenerate checked-in previews with:
 * node --experimental-vm-modules tools/build-coder-results.mjs
 *
 * Runs only this repository's authored snippets in build-time fixtures.
 * This script is outside the web server's static asset allowlist.
 */
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { formatWithOptions, inspect } from 'node:util';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { coderSets } from '../src/data/coder-content.js';
import { coderVariations } from '../src/data/coder-variations.js';

const groups = coderSets.map(topic => ({
  title: topic.title, track: topic.track, snippets: coderVariations(topic)
}));

const javascriptOriginal = {
  'Pairs and brackets': ['items', 'Sample input: items starts as an empty array.'],
  'Comparisons': ['(count >= 10 && count !== 20) || (limit <= max && done === false)',
    'Sample inputs: count = 20, limit = 5, max = 10, done = false.'],
  'Strings and escapes': ['({ path, note })'],
  'Operators and arrows': ['total', 'Sample inputs: total = 10 and score = null.'],
  'Map and destructure': ['names', 'Sample input: users contains Ada Lovelace and Grace Hopper.'],
  'Totals with reduce': ['total', 'Sample input: two items at 4.50 and one item at 3.'],
  'Update an object': ['({ settings, limit, sort })', 'Sample override: options = { limit: 4 }.'],
  'JavaScript filter and sort': ['ranked', 'Sample scores: Kai 10, Ana 8, Zoe 8, and Unscored with NaN.'],
  'Choose a shipping fee': ['fee'],
  'Loop through an array': ['total'],
  'Transform and filter records': ['lowStockNames', 'Sample stock: Pens 4 (limit 5), Tape 8 (limit 3).'],
  'Total line item values': ['orderTotal([{ quantity: 2, price: 8 }, { quantity: 1, price: 4 }])', 'Example call with two lines priced at 8 and one at 4.'],
  'Collect unique tags and counts': ['({ distinct: [...distinct], counts: Object.fromEntries(counts) })'],
  'Keep values during object updates': ['updated', 'Sample input: patch sets quantity to zero on a row with quantity 8 and tag "stock".'],
  'Handle broken JSON': ['parseOrDefault("{broken", { quantity: 0 })', 'Example call uses malformed JSON and a fallback object.'],
  'Respond to a form event': ['document.querySelector("#result").textContent', 'Sample form submission: q = "pens".'],
  'Reuse business logic across modules': ['addTax(100)', 'Example call: addTax(100).'],
  'Make a stateful function': ['[next(), next(2)]', 'Example calls: next() followed by next(2).'],
  'Encapsulate a cart': ['(() => { const cart = new Cart(); cart.add({ price: 12 }); cart.add({ price: 8 }); return cart.total(); })()',
    'Example call adds items priced at 12 and 8 before reading the total.'],
  'Fetch report data': ['await loadReport("/reports/sample.json")', 'Sample HTTP response: 200 with { report: "ready" }.'],
  'Load two independent resources': ['await loadDashboard()', 'Sample loader returns the resource name for each request.'],
  'Yield chunks on demand': ['[...chunks([1, 2, 3, 4, 5], 2)]', 'Example call chunks five values in groups of two.']
};

const javascriptAlternatives = {
  'Pairs and brackets': [['rows'], ['units']],
  'Comparisons': [['allowed'], ['ready']],
  'Operators and arrows': [[], ['total']],
  'Map and destructure': [[], ['labels']],
  'Totals with reduce': [[], ['total']],
  'Update an object': [[], ['changed']],
  'JavaScript filter and sort': [['ranked'], ['labels']],
  'Total line item values': [[], ['counts']],
  'Keep values during object updates': [['updated'], []],
  'Handle broken JSON': [['record'], []],
  'Respond to a form event': [[], ['output.textContent', 'Sample input event: value = "  pens  ".']],
  'Reuse business logic across modules': [[], ['display({ name: "Pens" })', 'Example import fixture: formatRecord returns the record’s name.']],
  'Encapsulate a cart': [['counter.units'], ['queue.size()']],
  'Fetch report data': [
    ['await readReport()', 'Sample HTTP response: 200 with { report: "ready" }.'],
    ['await findReport()', 'Sample HTTP response: 404.']
  ],
  'Load two independent resources': [
    ['await loadBoth(load)', 'Sample loader returns the supplied labels in uppercase.'],
    ['await loadResults(load)', 'Sample loader resolves the first label and rejects the second with "Unavailable".']
  ]
};

function browserFixture() {
  const elements = new Map();
  return {
    querySelector(selector) {
      if (!elements.has(selector)) {
        elements.set(selector, {
          textContent: '', value: '  pens  ',
          addEventListener(type, handler) {
            handler({ type, preventDefault() {} });
          }
        });
      }
      return elements.get(selector);
    }
  };
}

const formatting = { colors: false, compact: true, breakLength: 95 };

async function javascriptResult(topic, snippet, index) {
  const lines = [];
  const variant = index <= 7 ? 0 : 1;
  const [observe, note] = (index === 0 ? javascriptOriginal[topic.title] : javascriptAlternatives[topic.title]?.[variant]) ?? [];
  const context = vm.createContext({
    console: { log: (...args) => lines.push(formatWithOptions(formatting, ...args)) },
    items: [], count: 20, limit: 5, max: 10, done: false, total: 10, score: null,
    users: [{ firstName: 'Ada', lastName: 'Lovelace' }, { firstName: 'Grace', lastName: 'Hopper' }],
    orders: [{ qty: 2, price: 4.5 }, { qty: 1, price: 3 }],
    options: { limit: 4 },
    scores: [{ name: 'Kai', points: 10 }, { name: 'Ana', points: 8 }, { name: 'Zoe', points: 8 }, { name: 'Unscored', points: NaN }],
    products: [{ name: 'Pens', quantity: 4, reorderLevel: 5 }, { name: 'Tape', quantity: 8, reorderLevel: 3 }],
    product: { name: 'Pens', quantity: 8, tags: ['stock'] }, patch: { quantity: 0 },
    document: browserFixture(),
    FormData: class { get(name) { return name === 'quantity' ? '4' : 'pens'; } },
    fetch: async () => index >= 8 ? { status: 404, ok: false } : { status: 200, ok: true, json: async () => ({ report: 'ready' }) },
    loadReport: async url => url.split('/').at(-1),
    load: (() => {
      let calls = 0;
      return async key => {
        if (++calls === 2 && index >= 8) throw 'Unavailable';
        return key.toUpperCase();
      };
    })()
  });
  const appended = observe ? '\n;globalThis.observation = ' + observe + ';' : '';
  const module = new vm.SourceTextModule(snippet.text + appended, { context });
  await module.link(() => new vm.SyntheticModule(['formatRecord'], function () {
    this.setExport('formatRecord', record => record.name);
  }, { context }));
  await module.evaluate({ timeout: 1000 });
  const contextNote = note ?? (topic.title === 'Respond to a form event' ? 'Sample form submission: quantity = 4.' : '');
  if (lines.length) return ['Console output', lines.join('\n'), contextNote];
  if (!observe) throw new Error('Missing JavaScript result: ' + topic.title + ' / ' + index);
  return ['Value to inspect', inspect(context.observation, formatting), contextNote || 'This snippet computes or stores a value. Inspect it in an editor or debugger.'];
}

function htmlResult(topic, snippet) {
  if (topic.title === 'Form controls') {
    const names = [...snippet.text.matchAll(/\bname="([^"]+)"/g)].map(match => match[1]);
    return ['Rendered result', 'A label linked to a form field. Submitted field: ' + names.join(', ') + '.', 'The visual appearance follows the browser or page styles.'];
  }
  if (topic.title === 'Accessible navigation') {
    const links = [...snippet.text.matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map(match => match[1]);
    return ['Rendered result', 'Navigation links: ' + links.join(' → '), 'The nav landmark has the accessible name from aria-label.'];
  }
  return ['Rendered effect', snippet.explanation, 'Apply the selector to matching elements to see the style change.'];
}

const result = new Array(groups.length);
const pythonQueue = [];
for (const [index, topic] of groups.entries()) {
  if (['MySQL', 'Python'].includes(topic.track)) {
    pythonQueue.push([index, topic]);
  } else {
    result[index] = [];
    for (const [variation, snippet] of topic.snippets.entries()) {
      if (topic.track === 'JSON') {
        const value = JSON.parse(snippet.text);
        result[index].push(['Parsed JSON value', JSON.stringify(value, null, 2), 'This data becomes an object when parsed. It has no console output on its own.']);
      } else if (topic.track === 'HTML and CSS') {
        result[index].push(htmlResult(topic, snippet));
      } else {
        result[index].push(await javascriptResult(topic, snippet, variation));
      }
    }
  }
}
const child = spawnSync(process.env.KEYSTEP_PYTHON || 'python3', [fileURLToPath(new URL('./coder-result-fixtures.py', import.meta.url))],
  { input: JSON.stringify(pythonQueue), encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 });
if (child.status !== 0) throw new Error(child.stderr || child.error || 'Python result generator failed');
for (const [index, entries] of JSON.parse(child.stdout)) result[index] = entries;
const content = '// Generated by tools/build-coder-results.mjs. Do not edit by hand.\nexport const coderResults = [\n'
  + result.map(entries => '  ' + JSON.stringify(entries)).join(',\n') + '\n];\n';
writeFileSync(new URL('../src/data/coder-results-data.js', import.meta.url), content);
console.log('Generated ' + result.flat().length + ' expected result cards.');
