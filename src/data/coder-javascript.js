export const coderJavaScript = [
  {
    level: "Basics",
    title: "Compute a subtotal",
    concept: "const, let, and arithmetic",
    explanation: "const keeps each input binding fixed. let allows subtotal to be updated when shipping is added.",
    text: "const quantity = 3;\nconst price = 12.50;\nlet subtotal = quantity * price;\nsubtotal += 4;\nconsole.log(subtotal);"
  },
  {
    level: "Basics",
    title: "Convert and format input",
    concept: "Number and template literals",
    explanation: "Number converts numeric text. toFixed(2) formats the total as a two-decimal string inside the template literal.",
    text: "const input = \" 4 \";\nconst quantity = Number(input.trim());\nconst total = quantity * 8.5;\nconsole.log(`Total: ${total.toFixed(2)}`);"
  },
  {
    level: "Basics",
    title: "Choose a shipping fee",
    concept: "Strict comparison and branching",
    explanation: "The first branch applies only to domestic orders at or above 50. === compares values without coercing types.",
    text: "const total = 50;\nconst destination = \"domestic\";\nlet fee = 8;\nif (destination === \"domestic\" && total >= 50) {\n  fee = 0;\n}"
  },
  {
    level: "Basics",
    title: "Loop through an array",
    concept: "for...of, continue, and break",
    explanation: "for...of reads values in order. The loop skips zero and stops on the first negative value.",
    text: "let total = 0;\nfor (const value of [0, 3, 2, -1, 8]) {\n  if (value < 0) break;\n  if (value === 0) continue;\n  total += value;\n}"
  },
  {
    level: "Basics",
    title: "Read object fields",
    concept: "Objects and destructuring",
    explanation: "Destructuring extracts sku and quantity by property name. Renaming quantity to units only changes the local binding.",
    text: "const product = { sku: \"A01\", quantity: 8, name: \"Pens\" };\nconst { sku, quantity: units } = product;\nconsole.log(sku, units);"
  },
  {
    level: "Basics",
    title: "Define a reusable function",
    concept: "Functions and default parameters",
    explanation: "The default rate applies only when the argument is omitted or undefined. Providing an explicit rate changes the calculation.",
    text: "function addTax(price, rate = 0.08) {\n  return price * (1 + rate);\n}\nconsole.log(addTax(100));\nconsole.log(addTax(100, 0.05));"
  },
  {
    level: "Intermediate",
    title: "Transform and filter records",
    concept: "Arrow functions, filter, and map",
    explanation: "filter keeps qualifying rows. map builds a new array of names from those rows.",
    text: "const lowStockNames = products\n  .filter(row => row.quantity <= row.reorderLevel)\n  .map(row => row.name);"
  },
  {
    level: "Intermediate",
    title: "Total line item values",
    concept: "reduce and an initial accumulator",
    explanation: "The accumulator starts at zero. Each row adds its quantity times its price, and an empty array returns zero.",
    text: "function orderTotal(rows) {\n  return rows.reduce((sum, row) => {\n    return sum + row.quantity * row.price;\n  }, 0);\n}"
  },
  {
    level: "Intermediate",
    title: "Collect unique tags and counts",
    concept: "Set and Map",
    explanation: "Set keeps unique tags. Map stores a value per tag; get returns undefined when there is no count yet.",
    text: "const tags = [\"new\", \"ready\", \"new\"];\nconst distinct = new Set(tags);\nconst counts = new Map();\nfor (const tag of tags) {\n  counts.set(tag, (counts.get(tag) ?? 0) + 1);\n}"
  },
  {
    level: "Intermediate",
    title: "Keep values during object updates",
    concept: "Spread and nullish coalescing",
    explanation: "Object spread copies the top-level properties. The fallback only applies to null or undefined, so a quantity of zero is preserved.",
    text: "const updated = {\n  ...product,\n  quantity: patch.quantity ?? product.quantity,\n  tags: [...(product.tags ?? []), \"reviewed\"],\n};"
  },
  {
    level: "Intermediate",
    title: "Handle broken JSON",
    concept: "try, catch, and rethrow",
    explanation: "JSON.parse can throw SyntaxError. The code returns the fallback for that expected case and rethrows other errors.",
    text: "function parseOrDefault(text, fallback) {\n  try {\n    return JSON.parse(text);\n  } catch (error) {\n    if (error instanceof SyntaxError) return fallback;\n    throw error;\n  }\n}"
  },
  {
    level: "Intermediate",
    title: "Respond to a form event",
    concept: "DOM selection and event handlers",
    explanation: "The submit handler prevents navigation. FormData reads the named input, and textContent displays the value as text.",
    text: "const form = document.querySelector(\"#search\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const fields = new FormData(form);\n  document.querySelector(\"#result\").textContent = fields.get(\"q\");\n});"
  },
  {
    level: "Advanced",
    title: "Reuse business logic across modules",
    concept: "Named exports and imports",
    explanation: "Named exports allow other modules to import only the helpers they need. This example exposes the total function and a constant.",
    text: "export const DEFAULT_TAX = 0.08;\n\nexport function addTax(price, rate = DEFAULT_TAX) {\n  return Number((price * (1 + rate)).toFixed(2));\n}"
  },
  {
    level: "Advanced",
    title: "Make a stateful function",
    concept: "Closures and lexical scope",
    explanation: "Each call creates a private count. The returned arrow function still has access to that count on later calls.",
    text: "function makeCounter(initial = 0) {\n  let count = initial;\n  return (step = 1) => {\n    count += step;\n    return count;\n  };\n}\nconst next = makeCounter(10);"
  },
  {
    level: "Advanced",
    title: "Encapsulate a cart",
    concept: "Classes and private fields",
    explanation: "Only methods of Cart can access #items. The total method computes a value from the cart instance's current data.",
    text: "class Cart {\n  #items = [];\n\n  add(item) {\n    this.#items.push(item);\n  }\n\n  total() {\n    return this.#items.reduce((sum, item) => sum + item.price, 0);\n  }\n}"
  },
  {
    level: "Advanced",
    title: "Fetch report data",
    concept: "async/await and HTTP status",
    explanation: "await pauses this function while the request is pending. fetch can resolve even for HTTP errors, so check response.ok explicitly.",
    text: "async function loadReport(url) {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(\"Report request failed: \" + response.status);\n  }\n  return response.json();\n}"
  },
  {
    level: "Advanced",
    title: "Load two independent resources",
    concept: "Promises and Promise.all",
    explanation: "Start both operations before awaiting the combined result. The results keep input order, and one rejection rejects the combined promise.",
    text: "async function loadDashboard() {\n  const [inventory, orders] = await Promise.all([\n    loadReport(\"/api/inventory\"),\n    loadReport(\"/api/orders\"),\n  ]);\n  return { inventory, orders };\n}"
  },
  {
    level: "Advanced",
    title: "Yield chunks on demand",
    concept: "Generators and iterables",
    explanation: "The generator pauses at each yield instead of building all chunks at once. slice returns a shorter final chunk if necessary.",
    text: "function* chunks(items, size) {\n  if (size < 1) throw new RangeError(\"Expected a positive size\");\n  for (let start = 0; start < items.length; start += size) {\n    yield items.slice(start, start + size);\n  }\n}"
  }
];
