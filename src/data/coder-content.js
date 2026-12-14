import { coderPython } from './coder-python.js';
import { coderMySQL } from './coder-mysql.js';
import { coderJavaScript } from './coder-javascript.js';

const originalGroups = [
  [
    "Symbols",
    [
      [
        "Pairs and brackets",
        "items[0] = {\"name\": \"Ada\", \"tags\": [\"new\", \"ready\"]};"
      ],
      [
        "Comparisons",
        "(count >= 10 && count !== 20) || (limit <= max && done === false);"
      ],
      [
        "Strings and escapes",
        "const path = \"reports\\\\daily\"; const note = \"She said \\\"ready\\\".\";"
      ],
      [
        "Operators and arrows",
        "const next = (value) => (value ?? 0) + 1; total += next(score);"
      ]
    ]
  ],
  [
    "Python",
    [
      [
        "Loop with indentation",
        "total = 0\nfor price in prices:\n    total += price\nprint(total)"
      ],
      [
        "Dictionary lookup",
        "counts = {\"new\": 3, \"closed\": 5}\nfor status in (\"new\", \"open\"):\n    print(counts.get(status, 0))"
      ],
      [
        "Function and format string",
        "def format_total(amount, currency=\"USD\"):\n    return f\"{currency} {amount:.2f}\"\n\nprint(format_total(42.5))"
      ],
      [
        "Filter records",
        "def active_names(records):\n    return [row[\"name\"] for row in records if row[\"active\"]]\n\nnames = active_names(users)"
      ]
    ]
  ],
  [
    "JavaScript",
    [
      [
        "Map and destructure",
        "const names = users.map(({ firstName, lastName }) => {\n  return firstName + \" \" + lastName;\n});"
      ],
      [
        "Safe lookup",
        "function displayName(user) {\n  return user?.profile?.name ?? \"Guest\";\n}\nconsole.log(displayName({}));"
      ],
      [
        "Totals with reduce",
        "const total = orders.reduce((sum, order) => {\n  return sum + order.qty * order.price;\n}, 0);"
      ],
      [
        "Update an object",
        "const defaults = { limit: 10, sort: \"name\" };\nconst settings = { ...defaults, ...options };\nconst { limit, sort } = settings;"
      ]
    ]
  ],
  [
    "HTML and CSS",
    [
      [
        "Form controls",
        "<label for=\"search\">Search</label>\n<input id=\"search\" type=\"search\" name=\"q\">\n<button type=\"submit\">Go</button>"
      ],
      [
        "Accessible navigation",
        "<nav aria-label=\"Main\">\n  <a href=\"/home\">Home</a>\n  <a href=\"/reports\">Reports</a>\n</nav>"
      ],
      [
        "Grid layout",
        ".cards {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1rem;\n}"
      ],
      [
        "Focus styling",
        ".button:focus-visible {\n  outline: 2px solid #4263eb;\n  outline-offset: 3px;\n}\n.button[disabled] { opacity: 0.6; }"
      ]
    ]
  ],
  [
    "SQL and JSON",
    [
      [
        "Filter and order rows",
        "SELECT id, name\nFROM products\nWHERE stock <= reorder_level\nORDER BY stock ASC, name ASC;"
      ],
      [
        "Group and total",
        "SELECT region, SUM(amount) AS revenue\nFROM orders\nWHERE status = 'paid'\nGROUP BY region\nORDER BY revenue DESC;"
      ],
      [
        "JSON settings",
        "{\n  \"report\": \"weekly\",\n  \"filters\": { \"status\": [\"open\", \"new\"] },\n  \"includeTotals\": true,\n  \"limit\": 25\n}"
      ],
      [
        "JSON records",
        "{\n  \"orders\": [\n    { \"id\": \"A-101\", \"quantity\": 2 },\n    { \"id\": \"A-102\", \"quantity\": 0 }\n  ],\n  \"next\": null\n}"
      ]
    ]
  ],
  [
    "Expert drills",
    [
      [
        "Python parsing and guards",
        "def split_labels(line):\n    values = [part.strip().lower() for part in line.split(\",\")]\n    return sorted({value for value in values if value})\n\nlabels = split_labels(\" New, ready, NEW, \")"
      ],
      [
        "JavaScript filter and sort",
        "const ranked = scores\n  .filter(({ points }) => Number.isFinite(points))\n  .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name))\n  .map(({ name, points }) => ({ name, points }));"
      ],
      [
        "SQL aggregate with join",
        "SELECT c.name, COUNT(o.id) AS orders, SUM(o.total) AS revenue\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.id\nWHERE o.status = 'paid'\nGROUP BY c.id, c.name\nHAVING COUNT(o.id) >= 2\nORDER BY revenue DESC;"
      ],
      [
        "Python inventory workflow",
        "def reorder_rows(items):\n    result = []\n    for sku, stock, target in items:\n        shortage = max(0, target - stock)\n        if shortage:\n            result.append((sku, shortage))\n    return sorted(result, key=lambda row: (-row[1], row[0]))"
      ]
    ]
  ]
];

const originalDescriptions = [
  ["Symbols","Basics","Balanced delimiters","Brackets index a list while braces contain object fields. Practice closing quotes, brackets, and braces in the right order."],
  ["Symbols","Basics","Boolean expressions","Parentheses group decisions. Comparison operators and && or || keep the conditions explicit."],
  ["Symbols","Basics","Escaping backslashes and quotes","A backslash before a quote keeps the quote inside the string. A doubled backslash represents one literal backslash."],
  ["Symbols","Intermediate","Arrow functions and fallbacks","The arrow defines a small function. The ?? operator supplies a default for null or undefined, then += updates the total."],
  ["Python","Basics","A running total","Each indented statement belongs to the loop. The print line is outside the loop and runs after all prices are added."],
  ["Python","Basics","Dictionary fallback","get returns the matching value or the supplied default. Looking up open returns 0 because the key is missing."],
  ["Python","Intermediate","Default arguments and f-strings","The default currency is USD. The f-string formats the amount with exactly two decimal places."],
  ["Python","Intermediate","Conditional comprehensions","The comprehension reads the name field only for rows where active is true."],
  ["JavaScript","Intermediate","Array mapping and object destructuring","The function receives each user and extracts two properties. map builds a new array of full names."],
  ["JavaScript","Intermediate","Optional chaining and nullish fallback","Optional chaining stops safely on a missing object. The default is used only for null or undefined."],
  ["JavaScript","Intermediate","Reduce to an order total","The accumulator starts at zero and grows by the value of each order item."],
  ["JavaScript","Intermediate","Shallow merge and destructuring","Later fields override earlier defaults. Destructuring reads the final limit and sort properties into names."],
  ["HTML and CSS","Basics","Form controls and labels","The label's for attribute matches the input id. The name is used as the value's key when the form submits."],
  ["HTML and CSS","Basics","Semantic navigation","The nav element gives links a navigation landmark. aria-label distinguishes this landmark from others on the page."],
  ["HTML and CSS","Intermediate","Responsive layout primitives","repeat creates two equal tracks. minmax(0, 1fr) allows each column to shrink, and gap adds space between cards."],
  ["HTML and CSS","Intermediate","Focus and disabled states","focus-visible adds a clear keyboard focus outline. The attribute selector styles buttons with the disabled attribute."],
  ["MySQL","Basics","Filter and sort a result","WHERE keeps rows at or below their reorder level. ORDER BY arranges the matching rows from lowest stock upward."],
  ["MySQL","Intermediate","Grouped aggregates","The query filters paid orders before grouping by region. SUM derives one total per region."],
  ["JSON","Basics","Structured configuration","Objects group settings by key. The nested array lists two statuses, and true is a JSON boolean."],
  ["JSON","Basics","Array of records and null values","Each array element is an order object. null expresses an absent next page while quantity zero remains a numeric value."],
  ["Python","Advanced","Normalize and deduplicate","strip and lower standardize each label. The set removes duplicates and sorted returns a predictable order."],
  ["JavaScript","Advanced","Transformation pipeline","Filter removes nonnumeric scores. Sorting ranks points and breaks ties by name, then map shapes each result."],
  ["MySQL","Advanced","Join, group, and filter aggregates","JOIN associates each order with a customer. HAVING evaluates the order count after grouping."],
  ["Python","Advanced","Build and rank reorder rows","max clamps quantity to zero. The sort key puts larger shortages first and uses SKU for ties."]
];

const original = originalGroups.flatMap(([, sets]) => sets).map(([title, text], index) => {
  const [track, level, concept, explanation] = originalDescriptions[index];
  return { title, text, track, level, concept, explanation };
});

export const coderTracks = ['Python', 'MySQL', 'JavaScript', 'Symbols', 'HTML and CSS', 'JSON'];
export const coderLevels = ['Basics', 'Intermediate', 'Advanced'];

export const coderSets = [
  ...original,
  ...coderPython.map(set => ({ ...set, track: 'Python' })),
  ...coderMySQL.map(set => ({ ...set, track: 'MySQL' })),
  ...coderJavaScript.map(set => ({ ...set, track: 'JavaScript' }))
].map(set => ({ ...set, expert: set.level === 'Advanced' }));

export function coderTrackSets(track) {
  return coderSets.map((set, index) => ({ ...set, index }))
    .filter(set => set.track === track)
    .sort((a, b) => coderLevels.indexOf(a.level) - coderLevels.indexOf(b.level)
      || Number(a.index < original.length) - Number(b.index < original.length));
}

export const expertCoderGoal = { wpm: 60, accuracy: 98 };
