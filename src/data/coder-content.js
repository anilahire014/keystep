export const coderGroups = [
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

export const coderSets = coderGroups.flatMap(([group, sets]) =>
  sets.map(([title, text]) => ({ group, title, text, expert: group === 'Expert drills' })));

export const expertCoderGoal = { wpm: 60, accuracy: 98 };
