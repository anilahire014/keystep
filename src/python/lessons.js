export const pythonModules = [
  {
    "title": "Values and expressions",
    "summary": "Use integers for counts, strings for text, and booleans for conditions. The // operator gives a whole-number quotient and % gives the remainder.",
    "example": "minutes = 125\nprint(minutes // 60, minutes % 60)  # 2 5",
    "exercises": [
      {
        "id": "minutes_to_hours",
        "title": "Split a duration",
        "task": "Return a tuple containing whole hours and leftover minutes. Assume minutes is a non-negative integer.",
        "parameters": "minutes",
        "body": "return minutes // 60, minutes % 60",
        "cases": [
          [
            "125",
            "(2, 5)"
          ],
          [
            "60",
            "(1, 0)"
          ],
          [
            "0",
            "(0, 0)"
          ]
        ]
      },
      {
        "id": "invoice_total",
        "title": "Calculate an invoice",
        "task": "Return the cost of quantity items at unit_price each, plus a flat shipping charge.",
        "parameters": "quantity, unit_price, shipping",
        "body": "return quantity * unit_price + shipping",
        "cases": [
          [
            "3, 12.5, 4",
            "41.5"
          ],
          [
            "0, 10, 5",
            "5"
          ]
        ]
      },
      {
        "id": "normalize_name",
        "title": "Clean a name",
        "task": "Trim surrounding whitespace and capitalize the first letter of each word. Return the cleaned string.",
        "parameters": "name",
        "body": "return name.strip().title()",
        "cases": [
          [
            "'  ada lovelace  '",
            "'Ada Lovelace'"
          ],
          [
            "'GRACE HOPPER'",
            "'Grace Hopper'"
          ]
        ]
      }
    ]
  },
  {
    "title": "Conditions and loops",
    "summary": "An if statement selects a branch. A for loop repeats an action for each item, and range(n) produces integers from 0 to n - 1.",
    "example": "for number in range(4):\n    if number % 2 == 0:\n        print(number)  # 0, then 2",
    "exercises": [
      {
        "id": "shipping_fee",
        "title": "Choose a shipping fee",
        "task": "Return 0 for an order of at least 50, 5 for a positive order below 50, and 0 for an empty order. Totals are non-negative.",
        "parameters": "total",
        "body": "if total == 0 or total >= 50:\n    return 0\nreturn 5",
        "cases": [
          [
            "0",
            "0"
          ],
          [
            "49",
            "5"
          ],
          [
            "50",
            "0"
          ]
        ]
      },
      {
        "id": "sum_multiples",
        "title": "Sum multiples",
        "task": "Return the sum of numbers from 1 through limit, inclusive, that are divisible by a positive divisor. Try using a loop.",
        "parameters": "limit, divisor",
        "body": "total = 0\nfor number in range(1, limit + 1):\n    if number % divisor == 0:\n        total += number\nreturn total",
        "cases": [
          [
            "10, 3",
            "18"
          ],
          [
            "3, 3",
            "3"
          ],
          [
            "2, 3",
            "0"
          ]
        ]
      },
      {
        "id": "first_long_word",
        "title": "Find the first long word",
        "task": "Return the first word whose length is at least minimum. Return None if no word qualifies.",
        "parameters": "words, minimum",
        "body": "for word in words:\n    if len(word) >= minimum:\n        return word\nreturn None",
        "cases": [
          [
            "['cat', 'river', 'forest'], 5",
            "'river'"
          ],
          [
            "[], 1",
            "None"
          ],
          [
            "['a'], 2",
            "None"
          ]
        ]
      }
    ]
  },
  {
    "title": "Strings and collections",
    "summary": "Lists keep items in order, tuples group values, and dictionaries map keys to values. A set tracks unique values efficiently.",
    "example": "seen = set()\nseen.add('INV101')\nprint('INV101' in seen)  # True",
    "exercises": [
      {
        "id": "word_counts",
        "title": "Count words",
        "task": "Split text on whitespace, lowercase each word, and return a dictionary of counts. For this exercise, input contains no punctuation.",
        "parameters": "text",
        "body": "counts = {}\nfor word in text.lower().split():\n    counts[word] = counts.get(word, 0) + 1\nreturn counts",
        "cases": [
          [
            "'Red red blue'",
            "{'red': 2, 'blue': 1}"
          ],
          [
            "'   '",
            "{}"
          ]
        ]
      },
      {
        "id": "unique_in_order",
        "title": "Remove duplicates",
        "task": "Return unique strings in the order they first appeared. Keep case significant. Leave the input list intact.",
        "parameters": "items",
        "body": "seen = set()\nresult = []\nfor item in items:\n    if item not in seen:\n        seen.add(item)\n        result.append(item)\nreturn result",
        "cases": [
          [
            "['b', 'a', 'b', 'B']",
            "['b', 'a', 'B']"
          ],
          [
            "[]",
            "[]"
          ]
        ]
      },
      {
        "id": "group_by_region",
        "title": "Group records by region",
        "task": "Each record is a pair of region and employee name. Return a dictionary mapping each region to a list of names in input order.",
        "parameters": "records",
        "body": "groups = {}\nfor region, name in records:\n    groups.setdefault(region, []).append(name)\nreturn groups",
        "cases": [
          [
            "[('North', 'Maya'), ('South', 'Ana'), ('North', 'Kai')]",
            "{'North': ['Maya', 'Kai'], 'South': ['Ana']}"
          ],
          [
            "[]",
            "{}"
          ]
        ]
      }
    ]
  },
  {
    "title": "Functions and comprehensions",
    "summary": "Return values so callers can reuse them. Use a default argument for a common option and a comprehension for a simple transformation or filter.",
    "example": "def positive_values(numbers):\n    return [number for number in numbers if number > 0]\n\nprint(positive_values([-1, 2, 0]))  # [2]",
    "exercises": [
      {
        "id": "apply_discount",
        "title": "Apply an optional discount",
        "task": "Return price after applying the supplied percentage. The default discount is 10 percent. Round to two decimal places.",
        "parameters": "price, percent=10",
        "body": "return round(price * (1 - percent / 100), 2)",
        "cases": [
          [
            "80",
            "72.0"
          ],
          [
            "80, 25",
            "60.0"
          ],
          [
            "49.95, 17",
            "41.46"
          ]
        ]
      },
      {
        "id": "even_squares",
        "title": "Square only even numbers",
        "task": "Return the squares of the even integers in input order. Try a list comprehension.",
        "parameters": "numbers",
        "body": "return [number ** 2 for number in numbers if number % 2 == 0]",
        "cases": [
          [
            "[-2, -1, 0, 3, 4]",
            "[4, 0, 16]"
          ],
          [
            "[1, 3]",
            "[]"
          ]
        ]
      },
      {
        "id": "rank_scores",
        "title": "Rank scores",
        "task": "Input records are name-score pairs. Return a new list ordered by descending score, breaking ties by name in ascending order.",
        "parameters": "records",
        "body": "return sorted(records, key=lambda record: (-record[1], record[0]))",
        "cases": [
          [
            "[('Zoe', 8), ('Ana', 8), ('Kai', 10)]",
            "[('Kai', 10), ('Ana', 8), ('Zoe', 8)]"
          ],
          [
            "[]",
            "[]"
          ]
        ]
      }
    ]
  },
  {
    "title": "Files and error handling",
    "summary": "Use with to close a file automatically. Catch specific exceptions when you know how to recover. The csv and json modules ship with Python.",
    "example": "try:\n    value = int('42')\nexcept ValueError:\n    value = 0",
    "exercises": [
      {
        "id": "integer_or_default",
        "title": "Parse an integer safely",
        "task": "Convert a string to an integer. If int raises ValueError, return the supplied fallback, which defaults to zero.",
        "parameters": "text, fallback=0",
        "body": "try:\n    return int(text)\nexcept ValueError:\n    return fallback",
        "cases": [
          [
            "'  -12 '",
            "-12"
          ],
          [
            "'3.5', -1",
            "-1"
          ],
          [
            "''",
            "0"
          ]
        ]
      },
      {
        "id": "read_line_count",
        "title": "Count nonblank file lines",
        "task": "Create a function that opens a UTF-8 file at the given path and counts nonblank lines. Lines containing only whitespace are blank. Let missing-file errors propagate.",
        "parameters": "path",
        "body": "with open(path, encoding='utf-8') as source:\n    return sum(1 for line in source if line.strip())",
        "cases": [
          [
            "sample_text",
            "2"
          ]
        ],
        "setup": "sample_text = temp / 'notes.txt'\nsample_text.write_text('one\\n\\n  \\n two\\n', encoding='utf-8')"
      },
      {
        "id": "total_csv_column",
        "title": "Total a CSV column",
        "task": "Read a UTF-8 CSV with a header, sum the integer values in the amount column, and return zero for a header-only file.",
        "parameters": "path",
        "body": "import csv\nwith open(path, encoding='utf-8', newline='') as source:\n    return sum(int(row['amount']) for row in csv.DictReader(source))",
        "cases": [
          [
            "sample_csv",
            "18"
          ],
          [
            "empty_csv",
            "0"
          ]
        ],
        "setup": "sample_csv = temp / 'orders.csv'\nsample_csv.write_text('order,amount\\nA,12\\nB,6\\n', encoding='utf-8')\nempty_csv = temp / 'empty.csv'\nempty_csv.write_text('order,amount\\n', encoding='utf-8')"
      }
    ]
  },
  {
    "title": "Classes and iterators",
    "summary": "A class bundles state with behavior. self refers to an instance. A function containing yield produces values lazily, which is useful when input may be large.",
    "example": "def running_totals(numbers):\n    total = 0\n    for number in numbers:\n        total += number\n        yield total",
    "exercises": [
      {
        "id": "make_counter",
        "title": "Build an independent counter",
        "task": "Define a Counter class inside the function. Each instance starts at zero, exposes a value attribute, and has increment(step=1), which updates and returns the value. Return a new counter.",
        "parameters": "",
        "body": "class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increment(self, step=1):\n        self.value += step\n        return self.value\n\nreturn Counter()",
        "cases": [
          [
            "",
            "0",
            ".value"
          ],
          [
            "",
            "3",
            ".increment(3)"
          ],
          [
            "",
            "1",
            ".increment()"
          ]
        ]
      },
      {
        "id": "rolling_totals",
        "title": "Yield running totals",
        "task": "Use yield to produce a running sum after each number. The result should be an iterator.",
        "parameters": "numbers",
        "body": "total = 0\nfor number in numbers:\n    total += number\n    yield total",
        "cases": [
          [
            "[2, 4, -1]",
            "[2, 6, 5]",
            null,
            "list"
          ],
          [
            "[]",
            "[]",
            null,
            "list"
          ]
        ]
      },
      {
        "id": "iter_pairs",
        "title": "Yield adjacent pairs",
        "task": "Yield overlapping pairs from any iterable. An empty iterable or a single item yields no pairs.",
        "parameters": "items",
        "body": "iterator = iter(items)\ntry:\n    previous = next(iterator)\nexcept StopIteration:\n    return\nfor current in iterator:\n    yield previous, current\n    previous = current",
        "cases": [
          [
            "iter([1, 2, 3])",
            "[(1, 2), (2, 3)]",
            null,
            "list"
          ],
          [
            "[5]",
            "[]",
            null,
            "list"
          ],
          [
            "[]",
            "[]",
            null,
            "list"
          ]
        ]
      }
    ]
  },
  {
    "title": "Standard library and tests",
    "summary": "Use pathlib for paths, datetime for calendar arithmetic, and collections for common counting patterns. Try edge cases as well as normal inputs.",
    "example": "from datetime import date, timedelta\nprint(date(2024, 2, 28) + timedelta(days=1))  # 2024-02-29",
    "exercises": [
      {
        "id": "days_between",
        "title": "Measure time between dates",
        "task": "Given two ISO dates in YYYY-MM-DD format, return the signed number of days from start to end.",
        "parameters": "start, end",
        "body": "from datetime import date\nreturn (date.fromisoformat(end) - date.fromisoformat(start)).days",
        "cases": [
          [
            "'2024-02-28', '2024-03-01'",
            "2"
          ],
          [
            "'2024-03-01', '2024-02-28'",
            "-2"
          ]
        ]
      },
      {
        "id": "most_common_item",
        "title": "Find the most frequent item",
        "task": "Return the most common string. On a tie, choose whichever appeared first. Return None for an empty list. You can use collections.Counter.",
        "parameters": "items",
        "body": "from collections import Counter\nranking = Counter(items).most_common(1)\nreturn ranking[0][0] if ranking else None",
        "cases": [
          [
            "['b', 'a', 'a', 'b']",
            "'b'"
          ],
          [
            "['x', 'y', 'y']",
            "'y'"
          ],
          [
            "[]",
            "None"
          ]
        ]
      },
      {
        "id": "read_config_value",
        "title": "Read a JSON setting",
        "task": "Read a UTF-8 JSON object from a path and return its value for key, or fallback if the key is missing. A key present with value null should return None.",
        "parameters": "path, key, fallback=None",
        "body": "import json\nfrom pathlib import Path\nsettings = json.loads(Path(path).read_text(encoding='utf-8'))\nreturn settings.get(key, fallback)",
        "cases": [
          [
            "config, 'theme'",
            "'dark'"
          ],
          [
            "config, 'unknown', 'default'",
            "'default'"
          ],
          [
            "config, 'limit', 100",
            "None"
          ]
        ],
        "setup": "config = temp / 'config.json'\nconfig.write_text('{\"theme\": \"dark\", \"limit\": null}', encoding='utf-8')"
      }
    ]
  },
  {
    "title": "Job-style projects",
    "summary": "Break the problem into small steps. Verify totals with small examples first, then test empty inputs, boundary cases, and records that need cleaning.",
    "example": "orders = [('North', 10), ('North', 4), ('South', 7)]\nprint(sum(amount for region, amount in orders if region == 'North'))  # 14",
    "exercises": [
      {
        "id": "sales_report",
        "title": "Summarize regional sales",
        "task": "Each record is a pair of region and revenue in cents. Trim and lowercase the region, skip blank region names, and return totals per region.",
        "parameters": "records",
        "body": "totals = {}\nfor region, cents in records:\n    key = region.strip().lower()\n    if key:\n        totals[key] = totals.get(key, 0) + cents\nreturn totals",
        "cases": [
          [
            "[(' North ', 2500), ('NORTH', 3200), ('South', 1500), (' ', 500)]",
            "{'north': 5700, 'south': 1500}"
          ],
          [
            "[]",
            "{}"
          ]
        ]
      },
      {
        "id": "inventory_reorders",
        "title": "Build a reorder list",
        "task": "Each row contains SKU, stock, and target stock. Include only rows below target. Return SKU and units to order, sorted by SKU.",
        "parameters": "rows",
        "body": "return sorted((sku, target - stock) for sku, stock, target in rows if stock < target)",
        "cases": [
          [
            "[('B2', 6, 12), ('A1', 4, 4), ('A2', 8, 10)]",
            "[('A2', 2), ('B2', 6)]"
          ],
          [
            "[]",
            "[]"
          ]
        ]
      },
      {
        "id": "reconcile_invoices",
        "title": "Reconcile invoices",
        "task": "Each row contains invoice ID, billed cents, and paid cents. Return the sum of outstanding balances, the positive sum of credits, and the net balance as a tuple.",
        "parameters": "rows",
        "body": "outstanding = credits = 0\nfor _, billed, paid in rows:\n    balance = billed - paid\n    outstanding += max(balance, 0)\n    credits += max(-balance, 0)\nreturn outstanding, credits, outstanding - credits",
        "cases": [
          [
            "[('A', 12000, 12000), ('B', 8500, 6000), ('C', 9000, 9500)]",
            "(2500, 500, 2000)"
          ],
          [
            "[('A', 0, 100)]",
            "(0, 100, -100)"
          ],
          [
            "[]",
            "(0, 0, 0)"
          ]
        ]
      }
    ]
  }
];
