export const javascriptVariations = {
  'Compute a subtotal': [
    ['Update a running value', 'const binds fixed inputs while let allows the running total to change.', 'const units = «n»;\nconst price = «price»;\nlet subtotal = units * price;\nsubtotal += «limit»;\nconsole.log(subtotal);'],
    ['Calculate the remaining quantity', 'Math.max keeps the result non-negative when the used amount exceeds the starting quantity.', 'const initial = «n»;\nconst used = «limit»;\nconst remaining = Math.max(0, initial - used);\nconsole.log(remaining);']
  ],
  'Convert and format input': [
    ['Convert numeric text', 'Number converts the string before addition, avoiding string concatenation.', 'const raw = " «n» ";\nconst units = Number(raw.trim());\nconsole.log(units + «limit»);'],
    ['Display a fixed number of decimals', 'toFixed returns display text. The original value remains a number.', 'const value = «n» * «price»;\nconst label = `«name»: ${value.toFixed(2)}`;\nconsole.log(label);']
  ],
  'Choose a shipping fee': [
    ['Combine two predicates', 'The discounted branch runs only when both the threshold and status tests match.', 'const total = «n»;\nconst status = "«status»";\nconst fee = total >= «limit» && status === "paid" ? 0 : 5;\nconsole.log(fee);'],
    ['Use a threshold and an equality check', 'The first branch isolates zero before the threshold condition can handle it.', 'const units = «n»;\nlet label = "ready";\nif (units === 0) {\n  label = "empty";\n} else if (units <= «limit») {\n  label = "low";\n}\nconsole.log(label);']
  ],
  'Loop through an array': [
    ['Skip one value and stop at another', 'Continue skips zero, while break skips all values after the first negative.', 'let subtotal = 0;\nfor (const units of «numbers») {\n  if (units < 0) break;\n  if (units === 0) continue;\n  subtotal += units;\n}\nconsole.log(subtotal);'],
    ['Return the first value over a threshold', 'Break fixes the first match in input order. null represents no match.', 'let selected = null;\nfor (const units of «numbers») {\n  if (units >= «limit») {\n    selected = units;\n    break;\n  }\n}\nconsole.log(selected);']
  ],
  'Read object fields': [
    ['Rename a destructured property', 'The alias changes the local variable name while the object keeps its original key.', 'const row = { name: "«name»", quantity: «n» };\nconst { name, quantity: units } = row;\nconsole.log(name, units);'],
    ['Separate a key from remaining fields', 'Rest gathers the other own properties in a new object.', 'const record = { id: «id», status: "«status»", units: «n» };\nconst { id, ...details } = record;\nconsole.log(id, details.units);']
  ],
  'Define a reusable function': [
    ['Use or override a default', 'The omitted fee uses zero, while an explicit argument overrides it.', 'function invoice(units, fee = 0) {\n  return units * «price» + fee;\n}\nconsole.log(invoice(«n»), invoice(«n», «limit»));'],
    ['Use a named options object', 'Destructuring defaults supply omitted properties. An explicit quantity of zero stays zero.', 'function label({ name, quantity = 1 }) {\n  return `${name}: ${quantity}`;\n}\nconsole.log(label({ name: "«name»", quantity: «n» }));']
  ],
  'Transform and filter records': [
    ['Keep values then transform them', 'filter changes which elements remain; map changes what each remaining element contains.', 'const result = «numbers»\n  .filter(units => units >= «limit»)\n  .map(units => units * 2);\nconsole.log(result);'],
    ['Select a row and project a name', 'Each row is unpacked into fields. The output contains names, not the original pairs.', 'const records = «rows»;\nconst labels = records\n  .filter(([, quantity]) => quantity > 0)\n  .map(([name]) => name.toUpperCase());\nconsole.log(labels);']
  ],
  'Total line item values': [
    ['Use a numeric accumulator', 'An explicit initial value of zero also makes an empty list safe to reduce.', 'const totals = «numbers»;\nconst amount = totals.reduce((sum, n) => sum + n * «price», 0);\nconsole.log(amount);'],
    ['Reduce into a count object', 'Each iteration updates the count for the current label and returns the accumulator.', 'const labels = «labels»;\nconst counts = labels.reduce((result, label) => {\n  result[label] = (result[label] ?? 0) + 1;\n  return result;\n}, {});']
  ],
  'Collect unique tags and counts': [
    ['Count unique values', 'Set removes repeats and reports the number of unique values through size.', 'const labels = «labels»;\nconst unique = new Set(labels);\nconsole.log(unique.size, unique.has("«other»"));'],
    ['Count with a Map', 'Map associates each tag with a count. The fallback handles the first occurrence.', 'const counts = new Map();\nfor (const label of «labels») {\n  counts.set(label, (counts.get(label) ?? 0) + 1);\n}\nconsole.log(counts.get("«name»"));']
  ],
  'Keep values during object updates': [
    ['Preserve zero in an update', 'Nullish coalescing preserves the numeric zero, unlike a truthiness-based fallback.', 'const base = { name: "«name»", quantity: «limit» };\nconst patch = { quantity: «n» };\nconst updated = { ...base, quantity: patch.quantity ?? base.quantity };'],
    ['Copy a nested list explicitly', 'Object spread creates a shallow copy. A second spread makes a new tags list.', 'const row = { id: «id», tags: ["«status»"] };\nconst updated = { ...row, tags: [...row.tags, "review"] };\nconsole.log(row.tags.length, updated.tags.length);']
  ],
  'Handle broken JSON': [
    ['Recover from a parse error', 'Catch SyntaxError as the anticipated problem and preserve unexpected exceptions.', 'const raw = \'{"item": "«name»", }\';\nlet record;\ntry {\n  record = JSON.parse(raw);\n} catch (error) {\n  if (!(error instanceof SyntaxError)) throw error;\n  record = { quantity: «n» };\n}'],
    ['Keep the successful path', 'Valid input reaches the try result. The catch branch only handles malformed JSON.', 'const raw = \'{"quantity": «n», "item": "«name»"}\';\ntry {\n  console.log(JSON.parse(raw).quantity);\n} catch (error) {\n  if (!(error instanceof SyntaxError)) throw error;\n  console.log("Invalid JSON");\n}']
  ],
  'Respond to a form event': [
    ['Read a submitted form field', 'preventDefault keeps the example on the page. FormData reads a named input.', 'const form = document.querySelector("#«name»-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log(data.get("quantity"));\n});'],
    ['Reflect an input without HTML parsing', 'An input event observes current text. textContent safely displays plain text.', 'const input = document.querySelector("#«name»-input");\nconst output = document.querySelector("#«name»-output");\ninput.addEventListener("input", () => {\n  output.textContent = input.value.trim();\n});']
  ],
  'Reuse business logic across modules': [
    ['Expose a named helper', 'The consumer imports the helper by its exported name.', 'export const MINIMUM = «limit»;\n\nexport function hasEnough(quantity) {\n  return quantity >= MINIMUM;\n}\n\nconsole.log(hasEnough(«n»));'],
    ['Import under a local alias', 'An import alias changes the name in this module without changing the export.', 'import { formatRecord as format } from "./«name»-format.js";\n\nexport function display(record) {\n  return format(record);\n}']
  ],
  'Make a stateful function': [
    ['Retain an incrementing count', 'Later calls update count in the captured scope.', 'function makeCounter(initial) {\n  let count = initial;\n  return () => ++count;\n}\nconst next = makeCounter(«n»);\nconsole.log(next(), next());'],
    ['Build a configured predicate', 'The returned function retains the threshold from the factory call.', 'const atLeast = minimum => units => units >= minimum;\nconst accept = atLeast(«limit»);\nconsole.log(accept(«n»));']
  ],
  'Encapsulate a cart': [
    ['Change private instance state', 'The private field can be updated through methods while access stays inside the class.', 'class Counter {\n  #units = «n»;\n  add(amount) {\n    this.#units += amount;\n  }\n  get units() {\n    return this.#units;\n  }\n}\nconst counter = new Counter();\ncounter.add(«limit»);'],
    ['Give each object its own private list', 'Each instance gets a separate array. A count method exposes its size without returning the array.', 'class Queue {\n  #items = [];\n  add(value) {\n    this.#items.push(value);\n  }\n  size() {\n    return this.#items.length;\n  }\n}\nconst queue = new Queue();\nqueue.add("«name»");']
  ],
  'Fetch report data': [
    ['Check before parsing JSON', 'An HTTP failure can still resolve fetch, so check ok before reading the response body.', 'async function readReport() {\n  const response = await fetch("/reports/«name».json");\n  if (!response.ok) throw new Error("HTTP " + response.status);\n  return response.json();\n}'],
    ['Handle a missing report separately', '404 returns the known empty case. Other HTTP failures remain errors.', 'async function findReport() {\n  const response = await fetch("/reports/«other».json");\n  if (response.status === 404) return null;\n  if (!response.ok) throw new Error("Request failed");\n  return response.json();\n}']
  ],
  'Load two independent resources': [
    ['Start both operations together', 'Promise.all returns results in the order supplied, even if they complete in a different order.', 'async function loadBoth(load) {\n  const [first, second] = await Promise.all([load("«name»"), load("«other»")]);\n  return { first, second };\n}'],
    ['Keep success and failure outcomes', 'allSettled reports each result and does not discard successful entries when another request fails.', 'async function loadResults(load) {\n  return Promise.allSettled([load("«name»"), load("«other»")]);\n}']
  ],
  'Yield chunks on demand': [
    ['Yield bounded array slices', 'Each iteration returns one independent chunk, including a shorter final slice.', 'function* batches(values) {\n  for (let start = 0; start < values.length; start += «limit») {\n    yield values.slice(start, start + «limit»);\n  }\n}\nconsole.log([...batches(«numbers»)]);'],
    ['Stop after consuming one yield', 'next consumes one value and reports done when the iterator has nothing left.', 'function* available() {\n  for (const n of «numbers») {\n    if (n > 0) yield n;\n  }\n}\nconst iterator = available();\nconsole.log(iterator.next());']
  ]
};
