export const pythonModules = [
  {
    "title": "Getting started and Python syntax",
    "summary": "Save a .py file and run it with Python 3. A colon starts a block and indentation identifies the statements belonging to it. # introduces a comment outside a string.",
    "example": "# Report only when the file is ready.\nready = True\nif ready:\n    print('Export ready')\nprint('End of check')",
    "predict": "Which line would still print if ready were False?",
    "answer": "End of check prints in either case because it is outside the if block.",
    "trace": [
      "The comment provides context. Execution begins at the assignment.",
      "The condition is True, so execution enters the indented block.",
      "Execution leaves the block and prints the final message."
    ],
    "exercises": [
      {
        "id": "export_status",
        "title": "Return an export status",
        "task": "Return 'Ready' for a true ready flag, otherwise return 'Waiting'.",
        "parameters": "ready",
        "body": "if ready:\n    return 'Ready'\nreturn 'Waiting'",
        "cases": [
          [
            "True",
            "'Ready'"
          ],
          [
            "False",
            "'Waiting'"
          ]
        ]
      },
      {
        "id": "status_note",
        "title": "Build a short status note",
        "task": "Return a string in the format '<name>: ready' or '<name>: waiting'.",
        "parameters": "name, ready",
        "body": "status = 'ready' if ready else 'waiting'\nreturn f'{name}: {status}'",
        "cases": [
          [
            "'Export', True",
            "'Export: ready'"
          ],
          [
            "'Report', False",
            "'Report: waiting'"
          ]
        ]
      }
    ],
    "group": "Getting started",
    "frames": [
      [
        2,
        "Assign",
        "ready = True"
      ],
      [
        3,
        "Branch",
        "ready → True → enter block"
      ],
      [
        5,
        "Output",
        "Export ready → End of check"
      ]
    ]
  },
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
    ],
    "predict": "What do 125 // 60 and 125 % 60 return?",
    "answer": "2 and 5. The input still represents 125 minutes.",
    "trace": [
      "125 contains two complete groups of 60.",
      "Two groups account for 120 minutes.",
      "The remainder is 125 - 120 = 5."
    ],
    "pitfall": "Use / for ordinary division. It gives a fractional result.",
    "group": "Getting started",
    "frames": [
      [
        1,
        "Assign",
        "minutes = 125"
      ],
      [
        2,
        "Calculate",
        "125 // 60 → 2"
      ],
      [
        2,
        "Output",
        "125 % 60 → 5 · prints 2 5"
      ]
    ]
  },
  {
    "title": "Casting, booleans, and operators",
    "summary": "Convert numeric text with int or float before doing arithmetic. Comparisons return booleans. Use parentheses to make compound decisions easier to read.",
    "example": "raw = '12'\nunits = int(raw)\nneeds_review = units < 5 or units > 10\nprint(needs_review)",
    "predict": "Why is the final result True?",
    "answer": "12 is not below 5, but it is above 10, so the or expression is True.",
    "trace": [
      "raw initially refers to the string '12'.",
      "int converts the text to the integer 12.",
      "The second comparison makes the or expression True."
    ],
    "exercises": [
      {
        "id": "parse_quantity",
        "title": "Convert quantity text",
        "task": "Strip whitespace and convert quantity text to an integer. Let invalid integer text raise ValueError.",
        "parameters": "text",
        "body": "return int(text.strip())",
        "cases": [
          [
            "' 12 '",
            "12"
          ],
          [
            "'0'",
            "0"
          ]
        ]
      },
      {
        "id": "eligible_for_free_shipping",
        "title": "Combine conditions",
        "task": "Return true if the total is at least 50 or the customer is a member, and the order is domestic.",
        "parameters": "total, member, domestic",
        "body": "return domestic and (total >= 50 or member)",
        "cases": [
          [
            "60, False, True",
            "True"
          ],
          [
            "10, True, True",
            "True"
          ],
          [
            "100, True, False",
            "False"
          ]
        ]
      }
    ],
    "group": "Getting started",
    "frames": [
      [
        1,
        "Input",
        "raw = '12' (str)"
      ],
      [
        2,
        "Convert",
        "units = 12 (int)"
      ],
      [
        3,
        "Branch",
        "False or True → True"
      ]
    ]
  },
  {
    "title": "Strings, input, and formatting",
    "summary": "input returns text. Strip and validate it before casting. Use slicing to take part of a string and f-strings to format numbers for display.",
    "example": "raw = ' 42.5 '\namount = float(raw.strip())\nlabel = f'Total: ${amount:.2f}'\nprint(label)",
    "predict": "Does formatting change amount itself?",
    "answer": "No. amount stays 42.5, and label is a string with two decimal places.",
    "trace": [
      "strip removes the surrounding spaces.",
      "float converts the cleaned string to a number.",
      "The .2f format creates a display string with two decimal places."
    ],
    "exercises": [
      {
        "id": "format_total_label",
        "title": "Format currency",
        "task": "Return 'Total: $' followed by amount with two decimal places.",
        "parameters": "amount",
        "body": "return f'Total: ${amount:.2f}'",
        "cases": [
          [
            "42.5",
            "'Total: $42.50'"
          ],
          [
            "0",
            "'Total: $0.00'"
          ]
        ]
      },
      {
        "id": "mask_account_code",
        "title": "Mask all but the last four characters",
        "task": "Trim the code. Replace all characters before the last four with asterisks. Leave shorter codes intact.",
        "parameters": "code",
        "body": "cleaned = code.strip()\nreturn '*' * max(0, len(cleaned) - 4) + cleaned[-4:]",
        "cases": [
          [
            "'  12345678 '",
            "'****5678'"
          ],
          [
            "'ABC'",
            "'ABC'"
          ],
          [
            "''",
            "''"
          ]
        ]
      }
    ],
    "group": "Getting started",
    "frames": [
      [
        1,
        "Input",
        "raw = ' 42.5 '"
      ],
      [
        2,
        "Convert",
        "strip() → '42.5' → 42.5"
      ],
      [
        3,
        "Format",
        "label = 'Total: $42.50'"
      ]
    ]
  },
  {
    "title": "Types and mutability",
    "summary": "Assignment binds a name to an object. A slice copies the outer list. A shallow copy still shares nested objects.",
    "example": "items = [10, 20]\nalias = items\ncopy = items[:]\nalias.append(30)\nprint(items, copy)",
    "predict": "Which list includes 30?",
    "answer": "items contains 30; copy still contains only 10 and 20.",
    "trace": [
      "alias and items refer to the same list.",
      "Slicing creates a separate outer list.",
      "append mutates the list referred to by alias."
    ],
    "exercises": [
      {
        "id": "slice_window",
        "title": "Take a slice",
        "task": "Return a list slice starting at start and ending before stop. Support negative positions.",
        "parameters": "items, start, stop",
        "body": "return items[start:stop]",
        "cases": [
          [
            "[1, 2, 3, 4], 1, 3",
            "[2, 3]"
          ],
          [
            "[1, 2, 3], -2, 10",
            "[2, 3]"
          ]
        ]
      },
      {
        "id": "append_copy",
        "title": "Return a changed copy",
        "task": "Return a new outer list with value appended. Keep the supplied list intact.",
        "parameters": "items, value",
        "body": "result = items.copy()\nresult.append(value)\nreturn result",
        "cases": [
          [
            "[1, 2], 4",
            "[1, 2, 4]"
          ],
          [
            "[], 3",
            "[3]"
          ]
        ]
      }
    ],
    "group": "Decisions and collections",
    "frames": [
      [
        2,
        "Bind",
        "items and alias → [10, 20]"
      ],
      [
        3,
        "Copy",
        "copy → separate [10, 20]"
      ],
      [
        4,
        "Mutate",
        "items and alias → [10, 20, 30]; copy → [10, 20]"
      ]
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
    ],
    "predict": "Does the loop reach 4? Which values print?",
    "answer": "It stops before 4. Only 0 and 2 print.",
    "trace": [
      "range(4) supplies 0, 1, 2, 3.",
      "The remainder when divided by 2 is zero for 0 and 2.",
      "The print statement is inside the if block."
    ],
    "pitfall": "Watch indentation. Moving print left would print every number.",
    "group": "Decisions and collections",
    "frames": [
      [
        1,
        "Loop",
        "number: 0 → 1 → 2 → 3"
      ],
      [
        2,
        "Branch",
        "0, 2 → True · 1, 3 → False"
      ],
      [
        3,
        "Output",
        "0, then 2"
      ]
    ]
  },
  {
    "title": "Match and loop control",
    "summary": "match selects the first matching case. Use case _ for a default. In loops, continue skips the rest of an iteration and break exits the loop.",
    "example": "status = 'paid'\nmatch status:\n    case 'paid':\n        label = 'Closed'\n    case 'new' | 'pending':\n        label = 'Open'\n    case _:\n        label = 'Review'\nprint(label)",
    "predict": "Which other statuses would return Open?",
    "answer": "Both new and pending match the second case. The default handles other values.",
    "trace": [
      "The subject is evaluated once: status is 'paid'.",
      "The first case matches and sets label to 'Closed'.",
      "The remaining cases are skipped."
    ],
    "exercises": [
      {
        "id": "match_order_status",
        "title": "Map statuses with match",
        "task": "Return Closed for paid, Open for new or pending, and Review for every other status. Use Python 3.10+ match.",
        "parameters": "status",
        "body": "match status:\n    case 'paid':\n        return 'Closed'\n    case 'new' | 'pending':\n        return 'Open'\n    case _:\n        return 'Review'",
        "cases": [
          [
            "'paid'",
            "'Closed'"
          ],
          [
            "'pending'",
            "'Open'"
          ],
          [
            "'unknown'",
            "'Review'"
          ]
        ]
      },
      {
        "id": "collect_before_stop",
        "title": "Practice break and continue",
        "task": "Read the sequence left to right. Stop at the first negative number, skip zeros, and return the positive numbers seen so far.",
        "parameters": "values",
        "body": "result = []\nfor value in values:\n    if value < 0:\n        break\n    if value == 0:\n        continue\n    result.append(value)\nreturn result",
        "cases": [
          [
            "[0, 3, 0, 2, -1, 5]",
            "[3, 2]"
          ],
          [
            "[-1, 2]",
            "[]"
          ]
        ]
      }
    ],
    "group": "Decisions and collections",
    "frames": [
      [
        2,
        "Branch",
        "subject = 'paid'"
      ],
      [
        3,
        "Match",
        "'paid' → first case"
      ],
      [
        4,
        "Assign",
        "label = 'Closed'"
      ]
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
    ],
    "predict": "What happens if you add INV101 a second time?",
    "answer": "Membership stays True and the set still contains one item.",
    "trace": [
      "set() starts with no items.",
      "add inserts the invoice identifier.",
      "A set stores each distinct value once."
    ],
    "pitfall": "Use a list when repeats or input order matter.",
    "group": "Decisions and collections",
    "frames": [
      [
        1,
        "Create",
        "seen = empty set"
      ],
      [
        2,
        "Insert",
        "seen = {'INV101'}"
      ],
      [
        3,
        "Output",
        "'INV101' in seen → True"
      ]
    ]
  },
  {
    "title": "Lists, tuples, sets, and dictionaries",
    "summary": "Choose a list for ordered, editable items, a tuple for a fixed record, a set for membership, and a dictionary for values keyed by name.",
    "example": "records = [('A01', 3), ('B02', 2), ('A01', 5)]\ntotals = {}\nfor sku, units in records:\n    totals[sku] = totals.get(sku, 0) + units\nprint(totals)",
    "predict": "Does the last A01 row replace the first quantity or add to it?",
    "answer": "It adds to it. The total for A01 becomes 8.",
    "trace": [
      "Each tuple is unpacked into sku and units.",
      "The first A01 starts from a default of zero and stores 3.",
      "The later A01 retrieves 3 and adds 5."
    ],
    "exercises": [
      {
        "id": "common_labels",
        "title": "Find labels shared by both lists",
        "task": "Return the common labels once each, sorted alphabetically.",
        "parameters": "first, second",
        "body": "return sorted(set(first) & set(second))",
        "cases": [
          [
            "['b', 'a', 'b'], ['a', 'b', 'c']",
            "['a', 'b']"
          ],
          [
            "['a'], []",
            "[]"
          ]
        ]
      },
      {
        "id": "sum_sku_quantities",
        "title": "Group quantities by SKU",
        "task": "Each row is a pair of SKU and quantity. Return a dictionary with the total quantity per SKU.",
        "parameters": "records",
        "body": "totals = {}\nfor sku, units in records:\n    totals[sku] = totals.get(sku, 0) + units\nreturn totals",
        "cases": [
          [
            "[('A', 3), ('B', 2), ('A', 5)]",
            "{'A': 8, 'B': 2}"
          ],
          [
            "[]",
            "{}"
          ]
        ]
      }
    ],
    "group": "Decisions and collections",
    "frames": [
      [
        3,
        "Unpack",
        "sku = 'A01'; units = 3"
      ],
      [
        4,
        "Accumulate",
        "totals['A01'] = 3"
      ],
      [
        4,
        "Accumulate",
        "later A01: 3 + 5 → 8"
      ]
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
    ],
    "predict": "What happens to zero in the comprehension?",
    "answer": "It is skipped. The resulting list is [2].",
    "trace": [
      "The function receives the original list.",
      "The comparison number > 0 rejects both -1 and 0.",
      "The comprehension builds and returns a new list."
    ],
    "pitfall": "Use >= only when zero belongs in the result.",
    "group": "Functions and modules",
    "frames": [
      [
        4,
        "Call",
        "numbers = [-1, 2, 0]"
      ],
      [
        2,
        "Filter",
        "-1 → skip; 2 → keep; 0 → skip"
      ],
      [
        4,
        "Output",
        "[2]"
      ]
    ]
  },
  {
    "title": "Arguments, scope, and closures",
    "summary": "Use defaults for omitted arguments. Use *args or **kwargs for flexible inputs. A closure retains access to variables from its surrounding function.",
    "example": "def make_multiplier(factor):\n    def multiply(number):\n        return factor * number\n    return multiply\n\ndouble = make_multiplier(2)\nprint(double(7))",
    "predict": "What value does double remember?",
    "answer": "It remembers factor = 2, so double(7) returns 14.",
    "trace": [
      "Calling make_multiplier binds factor to 2.",
      "Returning multiply keeps the referenced factor available.",
      "Calling double supplies number = 7."
    ],
    "exercises": [
      {
        "id": "make_prefixer",
        "title": "Capture a setting",
        "task": "Return a function that puts prefix before the text it receives.",
        "parameters": "prefix",
        "body": "def add_prefix(text):\n    return prefix + text\nreturn add_prefix",
        "cases": [
          [
            "'INV-'",
            "'INV-101'",
            "('101')"
          ],
          [
            "''",
            "'report'",
            "('report')"
          ]
        ]
      },
      {
        "id": "describe_settings",
        "title": "Collect keyword arguments",
        "task": "Accept arbitrary keyword arguments. Return name=value strings in alphabetical key order.",
        "parameters": "**settings",
        "body": "return [f'{key}={settings[key]}' for key in sorted(settings)]",
        "cases": [
          [
            "theme='dark', budget=20",
            "['budget=20', 'theme=dark']"
          ],
          [
            "",
            "[]"
          ]
        ]
      }
    ],
    "group": "Functions and modules",
    "frames": [
      [
        6,
        "Call",
        "factor = 2"
      ],
      [
        4,
        "Return",
        "double → multiply with factor = 2"
      ],
      [
        3,
        "Calculate",
        "2 × 7 → 14"
      ]
    ]
  },
  {
    "title": "Lambda, sorting keys, and math",
    "summary": "A lambda is a one-expression function. Use it to tell sorted how to compare items. The math module provides operations such as ceil for rounding up.",
    "example": "from math import ceil\nrows = [('B', 8), ('A', 8), ('C', 10)]\nordered = sorted(rows, key=lambda row: (-row[1], row[0]))\nboxes = ceil(17 / 5)\nprint(ordered, boxes)",
    "predict": "Which row comes first, and how many boxes are needed?",
    "answer": "C comes first because its score is 10. Four boxes are needed for 17 items at five items per box.",
    "trace": [
      "The key negates scores to sort higher scores first.",
      "The second key breaks ties by name, placing A before B.",
      "ceil rounds 3.4 up to the next whole box."
    ],
    "exercises": [
      {
        "id": "sort_inventory_by_value",
        "title": "Sort inventory records",
        "task": "Each row is SKU, stock, and unit price. Sort by descending stock × unit price, then ascending SKU.",
        "parameters": "rows",
        "body": "return sorted(rows, key=lambda row: (-row[1] * row[2], row[0]))",
        "cases": [
          [
            "[('B', 2, 5), ('A', 1, 10), ('C', 3, 4)]",
            "[('C', 3, 4), ('A', 1, 10), ('B', 2, 5)]"
          ],
          [
            "[]",
            "[]"
          ]
        ]
      },
      {
        "id": "boxes_needed",
        "title": "Round up to whole boxes",
        "task": "Given a non-negative quantity and a positive box size, return how many full or partial boxes you need.",
        "parameters": "quantity, box_size",
        "body": "from math import ceil\nreturn ceil(quantity / box_size)",
        "cases": [
          [
            "17, 5",
            "4"
          ],
          [
            "10, 5",
            "2"
          ],
          [
            "0, 5",
            "0"
          ]
        ]
      }
    ],
    "group": "Functions and modules",
    "frames": [
      [
        3,
        "Sort",
        "key for ('C', 10) → (-10, 'C')"
      ],
      [
        3,
        "Tie break",
        "A and B both score 8; A comes first"
      ],
      [
        4,
        "Round up",
        "17 / 5 → 3.4 → 4"
      ]
    ]
  },
  {
    "title": "Imports, modules, and environments",
    "summary": "Imports bind names from reusable modules. A main guard separates running a file from importing it. Use python -m venv .venv to isolate project dependencies.",
    "example": "from pathlib import Path\n\ndef main():\n    print(Path('sales.csv').suffix)\n\nif __name__ == '__main__':\n    main()",
    "predict": "Will importing this file display .csv?",
    "answer": "Importing defines main without executing it. Running the file directly displays .csv.",
    "trace": [
      "Import Path from the standard library.",
      "Python defines main without running its body.",
      "The guard calls main only when the file runs as the entry point."
    ],
    "exercises": [
      {
        "id": "file_extension",
        "title": "Use a standard-library import",
        "task": "Use pathlib to return the final extension in lowercase, including its leading dot.",
        "parameters": "name",
        "body": "from pathlib import Path\nreturn Path(name).suffix.lower()",
        "cases": [
          [
            "'archive.TAR.GZ'",
            "'.gz'"
          ],
          [
            "'README'",
            "''"
          ]
        ]
      },
      {
        "id": "parse_json_setting",
        "title": "Read configuration",
        "task": "Parse JSON text representing an object and return the value for key or fallback if the key is missing.",
        "parameters": "text, key, fallback=None",
        "body": "import json\nreturn json.loads(text).get(key, fallback)",
        "cases": [
          [
            "'{\"theme\":\"dark\"}', 'theme'",
            "'dark'"
          ],
          [
            "'{}', 'limit', 10",
            "10"
          ],
          [
            "'{\"limit\":null}', 'limit', 10",
            "None"
          ]
        ]
      }
    ],
    "group": "Functions and modules",
    "frames": [
      [
        1,
        "Import",
        "Path becomes available"
      ],
      [
        3,
        "Define",
        "main is defined, with no output yet"
      ],
      [
        6,
        "Branch",
        "run as script → main() → .csv"
      ]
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
    ],
    "predict": "What value is stored if you replace '42' with 'four'?",
    "answer": "The except branch assigns 0.",
    "trace": [
      "For '42', int returns the number 42.",
      "For 'four', int raises ValueError before the assignment.",
      "The matching except branch runs and assigns the fallback."
    ],
    "pitfall": "Keep the try block small so an unrelated failure is easier to locate.",
    "group": "Errors, objects, and iteration",
    "frames": [
      [
        2,
        "Convert",
        "int('42') → 42"
      ],
      [
        2,
        "What if?",
        "int('four') → ValueError"
      ],
      [
        4,
        "Recover",
        "with 'four', value becomes 0"
      ]
    ]
  },
  {
    "title": "Exceptions and context managers",
    "summary": "A context manager guarantees cleanup when leaving a with block. Catch specific exceptions when you know what recovery should do.",
    "example": "from contextlib import contextmanager\n\n@contextmanager\ndef tracked(events):\n    events.append('enter')\n    try:\n        yield\n    finally:\n        events.append('exit')\n\nevents = []\nwith tracked(events):\n    events.append('work')\nprint(events)",
    "predict": "Which order do the three events appear in?",
    "answer": "enter, work, exit. The finally block also runs if work raises.",
    "trace": [
      "Entering the block advances the generator to yield.",
      "The body appends work.",
      "Leaving the block resumes the generator and runs finally."
    ],
    "exercises": [
      {
        "id": "parse_cents",
        "title": "Validate currency input",
        "task": "Convert a decimal string to integer cents. Return None for invalid input, infinity, or fractional cents.",
        "parameters": "text",
        "body": "from decimal import Decimal, InvalidOperation\ntry:\n    cents = Decimal(text) * 100\n    if cents.is_finite() and cents == cents.to_integral_value():\n        return int(cents)\nexcept InvalidOperation:\n    pass\nreturn None",
        "cases": [
          [
            "'9.99'",
            "999"
          ],
          [
            "'x'",
            "None"
          ],
          [
            "'0.001'",
            "None"
          ],
          [
            "'NaN'",
            "None"
          ]
        ]
      },
      {
        "id": "capture_context",
        "title": "Build a context manager",
        "task": "Return the events recorded when a context manager wraps a block of work: enter, work, and exit.",
        "parameters": "",
        "body": "from contextlib import contextmanager\n\nevents = []\n\n@contextmanager\ndef tracked():\n    events.append('enter')\n    try:\n        yield\n    finally:\n        events.append('exit')\n\nwith tracked():\n    events.append('work')\nreturn events",
        "cases": [
          [
            "",
            "['enter', 'work', 'exit']"
          ]
        ]
      }
    ],
    "group": "Errors, objects, and iteration",
    "frames": [
      [
        5,
        "Enter",
        "events = ['enter']"
      ],
      [
        13,
        "Work",
        "events = ['enter', 'work']"
      ],
      [
        9,
        "Cleanup",
        "events = ['enter', 'work', 'exit']"
      ]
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
    ],
    "predict": "What does list(running_totals([2, 4, -1])) produce?",
    "answer": "[2, 6, 5]. Each yield pauses with the current total.",
    "trace": [
      "Start with total = 0.",
      "Add 2 and yield 2. Resume at the next iteration and add 4.",
      "Add -1 to the retained total of 6 and yield 5."
    ],
    "pitfall": "A generator is consumed as you iterate. Make a new generator to repeat the same run.",
    "group": "Errors, objects, and iteration",
    "frames": [
      [
        2,
        "Initialize",
        "total = 0"
      ],
      [
        5,
        "Yield",
        "add 2 → yield 2; add 4 → yield 6"
      ],
      [
        5,
        "Yield",
        "add -1 → yield 5"
      ]
    ]
  },
  {
    "title": "Inheritance, composition, and dataclasses",
    "summary": "Inheritance specializes a base class. Composition gives a class another object to use. Dataclasses generate common methods for data-focused classes.",
    "example": "from dataclasses import dataclass\n\n@dataclass\nclass Order:\n    sku: str\n    units: int\n\nprint(Order('A1', 3).units)",
    "predict": "Where does Order get its initializer?",
    "answer": "The dataclass decorator generates an initializer using sku and units.",
    "trace": [
      "Annotations declare two dataclass fields.",
      "The decorator generates an initializer from them.",
      "Reading units returns the value stored on that instance."
    ],
    "exercises": [
      {
        "id": "build_product",
        "title": "Model inventory with a dataclass",
        "task": "Create a dataclass with sku and units fields. Return an instance built from the arguments.",
        "parameters": "sku, units",
        "body": "from dataclasses import dataclass\n\n@dataclass\nclass Product:\n    sku: str\n    units: int\n\nreturn Product(sku, units)",
        "cases": [
          [
            "'A1', 3",
            "'A1'",
            ".sku"
          ],
          [
            "'B2', 0",
            "0",
            ".units"
          ]
        ]
      },
      {
        "id": "make_delivery",
        "title": "Extend a base class",
        "task": "Define a base Delivery with cost() returning 5. Define an ExpressDelivery subclass that uses super() to add 7 to the base cost. Return an express instance.",
        "parameters": "",
        "body": "class Delivery:\n    def cost(self):\n        return 5\n\nclass ExpressDelivery(Delivery):\n    def cost(self):\n        return super().cost() + 7\n\nreturn ExpressDelivery()",
        "cases": [
          [
            "",
            "12",
            ".cost()"
          ]
        ]
      }
    ],
    "group": "Errors, objects, and iteration",
    "frames": [
      [
        5,
        "Declare",
        "sku: str; units: int"
      ],
      [
        3,
        "Decorate",
        "dataclass creates __init__"
      ],
      [
        8,
        "Output",
        "Order('A1', 3).units → 3"
      ]
    ]
  },
  {
    "title": "Decorators and callbacks",
    "summary": "A decorator replaces a function with a callable wrapper. Forward arguments and results, and use functools.wraps to preserve metadata.",
    "example": "from functools import wraps\n\ndef announce(function):\n    @wraps(function)\n    def wrapper(*args, **kwargs):\n        print('Calling', function.__name__)\n        return function(*args, **kwargs)\n    return wrapper",
    "predict": "When does Calling get printed?",
    "answer": "Each time the returned wrapper runs.",
    "trace": [
      "announce receives the original function.",
      "announce returns wrapper without calling it.",
      "Later, wrapper prints the name and forwards the arguments."
    ],
    "exercises": [
      {
        "id": "make_uppercase",
        "title": "Wrap a string result",
        "task": "Return a wrapper that forwards all arguments and uppercases the wrapped function's string result.",
        "parameters": "function",
        "body": "from functools import wraps\n\n@wraps(function)\ndef wrapper(*args, **kwargs):\n    return function(*args, **kwargs).upper()\n\nreturn wrapper",
        "cases": [
          [
            "lambda name: 'Hi ' + name",
            "'HI ANA'",
            "('Ana')"
          ],
          [
            "str",
            "'12'",
            "(12)"
          ]
        ]
      },
      {
        "id": "select_records",
        "title": "Filter using a callback",
        "task": "Return rows for which predicate returns true. Preserve input order.",
        "parameters": "rows, predicate",
        "body": "return [row for row in rows if predicate(row)]",
        "cases": [
          [
            "[0, 1, 4, 2], lambda value: value >= 2",
            "[4, 2]"
          ],
          [
            "[], bool",
            "[]"
          ]
        ]
      }
    ],
    "group": "Errors, objects, and iteration",
    "frames": [
      [
        3,
        "Receive",
        "function refers to the original callable"
      ],
      [
        8,
        "Return",
        "wrapper is returned"
      ],
      [
        7,
        "Forward",
        "when called, wrapper passes arguments onward"
      ]
    ]
  },
  {
    "title": "Regular expressions and type hints",
    "summary": "Use re.fullmatch when the whole value must follow a pattern. Annotations document an interface. Runtime validation still uses ordinary code.",
    "example": "import re\n\ndef valid_order(code: str) -> bool:\n    return re.fullmatch(r'ORD-[0-9]{4}', code) is not None\n\nprint(valid_order('ORD-0420'))",
    "predict": "What would valid_order('xORD-0420') return?",
    "answer": "False, because fullmatch requires the pattern to cover the entire string.",
    "trace": [
      "The function expects a string according to its hint.",
      "The pattern requires the literal prefix and four digits.",
      "fullmatch returns no match if there are extra characters."
    ],
    "exercises": [
      {
        "id": "validate_order_id",
        "title": "Validate an identifier",
        "task": "Return true only for ORD- followed by exactly four ASCII digits.",
        "parameters": "code: str",
        "body": "import re\nreturn re.fullmatch(r'ORD-[0-9]{4}', code) is not None",
        "cases": [
          [
            "'ORD-0420'",
            "True"
          ],
          [
            "'xORD-1234'",
            "False"
          ],
          [
            "'ORD-12345'",
            "False"
          ]
        ]
      },
      {
        "id": "find_ticket_ids",
        "title": "Find ticket IDs in text",
        "task": "Return standalone, case-sensitive IDs of the form T- followed by three ASCII digits. Preserve order and duplicates.",
        "parameters": "text: str",
        "body": "import re\nreturn re.findall(r'\\bT-[0-9]{3}\\b', text)",
        "cases": [
          [
            "'T-001 then T-205 and T-001'",
            "['T-001', 'T-205', 'T-001']"
          ],
          [
            "'XT-001 T-1234 t-111'",
            "[]"
          ]
        ]
      }
    ],
    "group": "Text, tools, and projects",
    "frames": [
      [
        3,
        "Declare",
        "code: str is a type hint"
      ],
      [
        4,
        "Match",
        "fullmatch checks the entire string"
      ],
      [
        6,
        "Output",
        "'ORD-0420' → True"
      ]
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
    ],
    "predict": "What date is one day after February 28 in 2024?",
    "answer": "February 29. The date module handles leap years.",
    "trace": [
      "date constructs February 28, 2024.",
      "timedelta describes a one-day interval.",
      "Adding the interval produces the next calendar date."
    ],
    "pitfall": "Use date arithmetic for calendars instead of incrementing the day number yourself.",
    "group": "Text, tools, and projects",
    "frames": [
      [
        2,
        "Create",
        "date(2024, 2, 28)"
      ],
      [
        2,
        "Add",
        "timedelta(days=1)"
      ],
      [
        2,
        "Output",
        "2024-02-29"
      ]
    ]
  },
  {
    "title": "Debugging, testing, and command-line interfaces",
    "summary": "Read the final traceback line, then find the failing call. Test boundary cases and keep command-line parsing separate from business logic.",
    "example": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument('--limit', type=int, default=10)\nprint(parser.parse_args(['--limit', '5']).limit)",
    "predict": "Is the parsed limit a string or an integer?",
    "answer": "It is the integer 5 because argparse applies type=int.",
    "trace": [
      "Command-line tokens arrive as strings.",
      "The option supplies the token '5'.",
      "The parser converts it before returning the settings."
    ],
    "exercises": [
      {
        "id": "parse_report_args",
        "title": "Parse command-line options",
        "task": "Parse --limit as an integer with default 10 and --verbose as a boolean flag. Return both as a tuple.",
        "parameters": "arguments",
        "body": "import argparse\nparser = argparse.ArgumentParser()\nparser.add_argument('--limit', type=int, default=10)\nparser.add_argument('--verbose', action='store_true')\nsettings = parser.parse_args(arguments)\nreturn settings.limit, settings.verbose",
        "cases": [
          [
            "[]",
            "(10, False)"
          ],
          [
            "['--limit', '5', '--verbose']",
            "(5, True)"
          ]
        ]
      },
      {
        "id": "find_failing_examples",
        "title": "Write a tiny test runner",
        "task": "Each case is an input and expected output pair. Return the zero-based indices where function(input) differs from expected.",
        "parameters": "function, cases",
        "body": "return [index for index, (value, expected) in enumerate(cases) if function(value) != expected]",
        "cases": [
          [
            "abs, [(-2, 2), (-3, -3), (0, 0)]",
            "[1]"
          ],
          [
            "str, [(1, '1')]",
            "[]"
          ]
        ]
      }
    ],
    "group": "Text, tools, and projects",
    "frames": [
      [
        4,
        "Configure",
        "--limit expects int; default is 10"
      ],
      [
        5,
        "Parse",
        "'5' → 5 (int)"
      ],
      [
        5,
        "Output",
        "5"
      ]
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
    ],
    "predict": "Which rows contribute to the North total?",
    "answer": "The 10 and 4 rows contribute, giving 14.",
    "trace": [
      "Unpack each tuple into region and amount.",
      "Keep only the rows where region equals North.",
      "Sum the matching amounts."
    ],
    "pitfall": "Unexpected spaces or capitalization can split a group. Decide when to normalize input.",
    "group": "Text, tools, and projects",
    "frames": [
      [
        1,
        "Unpack",
        "each row supplies region and amount"
      ],
      [
        2,
        "Filter",
        "keep North 10 and North 4"
      ],
      [
        2,
        "Output",
        "10 + 4 = 14"
      ]
    ]
  }
];
