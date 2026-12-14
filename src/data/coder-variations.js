import { variationCases, renderVariation } from './coder-variation-context.js';
import { pythonVariations } from './coder-variations-python.js';
import { mysqlVariations } from './coder-variations-mysql.js';
import { javascriptVariations } from './coder-variations-javascript.js';

const otherVariations = {
  'Loop with indentation': [
    ['Follow the loop body', 'Each indented statement contributes once per input. The final print is outside the loop.', 'total = 0\nfor units in «numbers»:\n    total += units\n    print("«name»", units)\nprint(total)'],
    ['Trace two nested levels', 'The condition controls the more deeply indented addition, so zero and negatives do not count.', 'count = 0\nfor units in «numbers»:\n    if units > 0:\n        count += 1\nprint("«name»", count)']
  ],
  'Dictionary lookup': [
    ['Distinguish zero from a missing field', 'get supplies the default only when the key is absent, so stored zero remains zero.', 'stock = {"«name»": «n»}\nprint(stock.get("«name»", -1))\nprint(stock.get("«other»", -1))'],
    ['Test membership before access', 'Checking the key first avoids KeyError when a product is missing.', 'stock = {"«name»": «n», "«other»": «limit»}\nfor item in ("«name»", "unlisted"):\n    if item in stock:\n        print(stock[item])']
  ],
  'Function and format string': [
    ['Return a currency label', 'The parameter default is used when the call omits it. The formatted amount has two decimal places.', 'def total_label(value, currency="USD"):\n    return f"{currency} {value:.2f}"\n\nprint(total_label(«n» * «price»))'],
    ['Align the columns in output', 'String alignment pads the name while the numeric format reserves width for the amount.', 'def receipt_line(name, total):\n    return f"{name:<12} {total:>8.2f}"\n\nprint(receipt_line("«name»", «limit» * «price»))']
  ],
  'Filter records': [
    ['Filter by quantity', 'The condition runs before the output expression, so only available records produce a name.', 'rows = «rows»\nnames = [name for name, units in rows if units > 0]\nprint(names)'],
    ['Keep records meeting multiple conditions', 'A row must meet both conditions to enter the new list.', 'rows = «rows»\npriority = [(name, units) for name, units in rows if units >= «limit» and name != "«other»"]\nprint(priority)']
  ],
  'Map and destructure': [
    ['Unpack each array pair', 'The arrow function receives a pair and names its two elements in order.', 'const rows = «rows»;\nconst labels = rows.map(([name, units]) => name + ": " + units);\nconsole.log(labels);'],
    ['Rename a property while mapping', 'The object pattern reads quantity and gives it a local name for the expression.', 'const rows = [{ name: "«name»", quantity: «n» }];\nconst labels = rows.map(({ name, quantity: units }) => `${name} (${units})`);']
  ],
  'Totals with reduce': [
    ['Accumulate line values', 'The reducer multiplies each quantity by its own price before adding it.', 'const orders = [{ qty: «n», price: «price» }, { qty: «limit», price: 2 }];\nconst amount = orders.reduce((sum, row) => sum + row.qty * row.price, 0);\nconsole.log(amount);'],
    ['Total only matching records', 'The reducer keeps its previous value when a row does not match the selected status.', 'const records = [{ status: "«status»", units: «n» }, { status: "archived", units: «limit» }];\nconst total = records.reduce((sum, row) => row.status === "«status»" ? sum + row.units : sum, 0);']
  ],
  'Update an object': [
    ['Override a default setting', 'Properties farther to the right replace values with the same key.', 'const defaults = { region: "all", limit: «limit» };\nconst settings = { ...defaults, region: "«name»" };\nconsole.log(settings.region);'],
    ['Use spread with targeted updates', 'Only the named property changes. Other top-level values copy from the original.', 'const original = { id: «id», state: "«status»", quantity: «n» };\nconst changed = { ...original, quantity: original.quantity + 1 };']
  ],
  'Filter and order rows': [
    ['Prioritize filtered rows', 'WHERE selects the candidate rows. ORDER BY then sorts only those rows.', 'SELECT id, quantity\nFROM «table»\nWHERE quantity BETWEEN 0 AND «limit»\nORDER BY quantity ASC, id ASC;'],
    ['Sort within a status filter', 'The tie-breaker prevents arbitrary ordering when several dates match.', 'SELECT id, created_at\nFROM «table»\nWHERE status <> \'«status»\'\nORDER BY created_at DESC, id DESC;']
  ],
  'Group and total': [
    ['Group by two fields', 'Grouping on both region and status gives a total for each combination.', 'SELECT region, status, SUM(quantity) AS units\nFROM «table»\nGROUP BY region, status;'],
    ['Total after filtering positive quantities', 'WHERE selects positive values before GROUP BY combines matching regions.', 'SELECT region, SUM(quantity) AS units\nFROM «table»\nWHERE quantity > 0 AND status = \'«status»\'\nGROUP BY region;']
  ],
  'Python parsing and guards': [
    ['Discard blanks early', 'The guard skips empty fields before they enter the unique result set.', 'def clean(line):\n    result = set()\n    for field in line.split(","):\n        field = field.strip().lower()\n        if not field:\n            continue\n        result.add(field)\n    return sorted(result)\n\nprint(clean("«name», , «other», «name»"))'],
    ['Normalize, deduplicate, and sort', 'The comprehension filters blank names, then the set removes duplicates before sorting.', 'values = [" «name» ", "", "«other»", "«name»"]\nunique = {value.strip().lower() for value in values if value.strip()}\nprint(sorted(unique))']
  ],
  'JavaScript filter and sort': [
    ['Compare two ranking keys', 'The score sorts in descending order. The name breaks ties.', 'const scores = [\n  { name: "«name»", points: «n» },\n  { name: "«other»", points: «limit» },\n];\nconst ranked = scores.filter(row => row.points > 0)\n  .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));'],
    ['Project after sorting', 'Filtering creates a new array to sort. The last step maps objects into display labels.', 'const rows = «rows»;\nconst labels = rows.filter(([, units]) => units >= 0)\n  .sort((a, b) => b[1] - a[1])\n  .map(([name, units]) => `${name}: ${units}`);']
  ],
  'SQL aggregate with join': [
    ['Count matching records per customer', 'Join before grouping so the aggregate can use customer details from the related table.', 'SELECT c.id, c.name, COUNT(r.id) AS matching_records\nFROM customers AS c\nJOIN «table» AS r ON r.customer_id = c.id\nWHERE r.status = \'«status»\'\nGROUP BY c.id, c.name\nHAVING COUNT(r.id) >= 2;'],
    ['Include customers with no matching rows', 'COUNT on the right-hand id reports zero for a left-joined customer without a match.', 'SELECT c.id, COUNT(r.id) AS record_count\nFROM customers AS c\nLEFT JOIN «table» AS r ON r.customer_id = c.id\nGROUP BY c.id\nORDER BY record_count DESC, c.id ASC;']
  ],
  'Python inventory workflow': [
    ['Compute deficits and discard zeros', 'Only rows below the target need a positive reorder amount.', 'rows = [("«name»", «n», «limit»), ("«other»", «limit», «n»)]\nneeded = [(sku, target - stock) for sku, stock, target in rows if stock < target]\nprint(sorted(needed, key=lambda row: (-row[1], row[0])))'],
    ['Use a guard and sort the purchase list', 'Skip rows with enough stock before building and ranking the purchase list.', 'needed = []\nfor sku, stock in «rows»:\n    if stock >= «limit»:\n        continue\n    needed.append((sku, «limit» - stock))\nneeded.sort(key=lambda row: (-row[1], row[0]))\nprint(needed)']
  ],
  'Pairs and brackets': [
    ['Nest an object in an array', 'Close the inner object before closing its surrounding array.', 'const rows = [{ id: «id», name: "«name»", tags: ["new", "«status»"] }];'],
    ['Read bracket and property access', 'Brackets select the indexed item before dot notation reads its field.', 'const rows = [{ units: «n» }, { units: «limit» }];\nconst units = (rows[0].units + rows[1].units);']
  ],
  'Comparisons': [
    ['Combine grouped comparisons', '&& requires both comparisons in its group to be true.', 'const allowed = («n» >= «limit» && "«status»" !== "closed");'],
    ['Combine alternatives', '|| succeeds when either side is true, and === compares types as well as values.', 'const ready = («n» === 0 || «limit» < «n») && "«name»" !== "";']
  ],
  'Strings and escapes': [
    ['Type literal backslashes', 'A doubled backslash produces one backslash inside a JavaScript string.', 'const path = "reports\\\\«table»\\\\daily.json";\nconsole.log(path);'],
    ['Escape a quote and line break', 'A backslash before the inner quote keeps it inside the string. The newline escape is entered as two characters.', 'const note = "Status: \\"«status»\\"\\nItem: «name»";\nconsole.log(note);']
  ],
  'Operators and arrows': [
    ['Provide a nullish fallback', 'The arrow computes one expression. ?? uses its default for null or undefined.', 'const next = (units) => (units ?? «limit») + 1;\nconsole.log(next(«n»));'],
    ['Update a total from an arrow result', 'The function returns a value before += adds it to the current total.', 'let total = «n»;\nconst cost = quantity => quantity * «price»;\ntotal += cost(«limit»);']
  ],
  'Safe lookup': [
    ['Use a nested optional lookup', 'Optional chaining stops before trying to access the name on a missing profile.', 'const user = { profile: { name: "«name»" } };\nconst display = user?.profile?.name ?? "Guest";\nconsole.log(display);'],
    ['Keep a zero value', 'When quantity is zero, nullish coalescing returns zero instead of the fallback.', 'const row = { details: { quantity: «n» } };\nconsole.log(row?.details?.quantity ?? «limit»);']
  ],
  'Form controls': [
    ['Connect a label and input', 'The for value matches the id. The name identifies the submitted field.', '<label for="«name»-qty">Quantity</label>\n<input id="«name»-qty" name="quantity" type="number" value="«n»">'],
    ['Label a select control', 'Each option has a visible label and a submitted value.', '<label for="«name»-status">Status</label>\n<select id="«name»-status" name="status">\n  <option value="«status»">«status»</option>\n</select>']
  ],
  'Accessible navigation': [
    ['Name a navigation region', 'The landmark label describes the links inside it.', '<nav aria-label="«label»">\n  <a href="/«table»">«label»</a>\n  <a href="/«table»/archive">Archive</a>\n</nav>'],
    ['Identify the current page', 'aria-current="page" identifies the current destination in a navigation menu.', '<nav aria-label="«label» tools">\n  <a href="/«table»" aria-current="page">Overview</a>\n  <a href="/«table»/new">Add record</a>\n</nav>']
  ],
  'Grid layout': [
    ['Use fixed column counts', 'repeat defines equal tracks. minmax(0, 1fr) lets each track shrink.', '.«name»-cards {\n  display: grid;\n  grid-template-columns: repeat(«limit», minmax(0, 1fr));\n  gap: 1rem;\n}'],
    ['Let the layout fit available space', 'auto-fit creates as many columns as can fit at the minimum track width.', '.«name»-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));\n  gap: .75rem;\n}']
  ],
  'Focus styling': [
    ['Show keyboard focus', 'focus-visible applies a visible ring when keyboard interaction needs one.', '.«name»-button:focus-visible {\n  outline: 2px solid #4263eb;\n  outline-offset: 3px;\n}'],
    ['Style focus and disabled states separately', 'The attribute selector targets a disabled button, while the focus rule applies to a focused control.', '.«name»-button[disabled] { opacity: 0.65; }\n.«name»-button:focus-visible {\n  outline: 3px solid #1c7ed6;\n}']
  ],
  'JSON settings': [
    ['Nest filters in an object', 'JSON uses quoted keys, arrays for multiple values, and lowercase booleans.', '{\n  "report": "«table»",\n  "filters": {"status": ["«status»"]},\n  "includeTotals": true,\n  "limit": «limit»\n}'],
    ['Separate display and filtering options', 'Nested objects can group related options. A number value needs no quotes.', '{\n  "view": {"title": "«label»", "columns": ["id", "status"]},\n  "filters": {"minimum": «n»},\n  "compact": false\n}']
  ],
  'JSON records': [
    ['Model results with a missing next page', 'null intentionally marks an absent value. Zero is still a quantity.', '{\n  "results": [{"id": "«code»", "quantity": «n»}],\n  "next": null\n}'],
    ['Keep records and metadata separate', 'An array contains records of the same shape. Metadata describes the result collection.', '{\n  "records": [{"name": "«name»", "quantity": «n»}, {"name": "«other»", "quantity": «limit»}],\n  "meta": {"count": 2, "source": "«table»"}\n}']
  ]
};

const templatesByTopic = { ...pythonVariations, ...mysqlVariations, ...javascriptVariations, ...otherVariations };

export const coderVariationCount = 1 + 2 * variationCases.length;

export function coderVariations(topic) {
  const templates = templatesByTopic[topic.title];
  return [
    { title: 'Original example', text: topic.text, explanation: topic.explanation },
    ...templates.flatMap(([approach, explanation, text]) => variationCases.map((scenario, index) => ({
      title: scenario.label + ' · ' + approach,
      text: renderVariation(text, scenario, index),
      explanation
    })))
  ];
}

export function completedCoderVariations(sessions) {
  const topics = new Map();
  for (const session of sessions) {
    if (session.mode !== 'coder') continue;
    const completed = topics.get(session.coderSet) ?? new Set();
    completed.add(session.coderVariation ?? 0);
    topics.set(session.coderSet, completed);
  }
  return topics;
}
