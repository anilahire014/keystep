export const coderPython = [
  {
    level: "Basics",
    title: "Variables and numbers",
    concept: "Assignment and arithmetic",
    explanation: "Quantity and unit price are stored separately. Multiplying them gives the subtotal; the example prints 37.5.",
    text: "quantity = 3\nunit_price = 12.50\nsubtotal = quantity * unit_price\nprint(subtotal)"
  },
  {
    level: "Basics",
    title: "Cast text and format a total",
    concept: "Casting and f-strings",
    explanation: "strip removes surrounding whitespace, int converts text into a number, and .2f displays the result with two decimal places.",
    text: "raw_quantity = \" 4 \"\nquantity = int(raw_quantity.strip())\ntotal = quantity * 8.50\nprint(f\"Total: {total:.2f}\")"
  },
  {
    level: "Basics",
    title: "Slices and unpacking",
    concept: "Strings, lists, and tuples",
    explanation: "Unpacking gives names to the three fields. The slice starts at index 4 and keeps the last two characters of the SKU.",
    text: "record = (\"SKU-42\", 8, \"Pens\")\nsku, stock, name = record\nsuffix = sku[4:]\nprint(name, stock, suffix)"
  },
  {
    level: "Basics",
    title: "Collections at a glance",
    concept: "List, tuple, set, dictionary",
    explanation: "The list retains duplicate labels, the tuple groups related fields, the set removes duplicates, and the dictionary maps a key to a value.",
    text: "labels = [\"new\", \"new\", \"ready\"]\nrecord = (\"A01\", 4)\nunique_labels = set(labels)\nstock = {record[0]: record[1]}\nprint(stock[\"A01\"])"
  },
  {
    level: "Basics",
    title: "Reorder decision",
    concept: "Conditions and booleans",
    explanation: "The condition includes stock exactly at the threshold. elif is tested only when the first condition is false.",
    text: "stock = 4\nthreshold = 4\nif stock <= threshold:\n    status = \"Reorder\"\nelif stock >= 20:\n    status = \"Surplus\"\nelse:\n    status = \"OK\""
  },
  {
    level: "Basics",
    title: "Loop with a stop rule",
    concept: "for, break, continue",
    explanation: "Zero values are skipped, the first negative value ends the loop, and the total is 5.",
    text: "total = 0\nfor units in [0, 3, 2, -1, 8]:\n    if units < 0:\n        break\n    if units == 0:\n        continue\n    total += units"
  },
  {
    level: "Intermediate",
    title: "Build a reusable function",
    concept: "Defaults and keyword arguments",
    explanation: "The default threshold is used when omitted. A keyword argument can override it without relying on argument order.",
    text: "def needs_reorder(stock, threshold=5):\n    return stock <= threshold\n\nprint(needs_reorder(4))\nprint(needs_reorder(4, threshold=3))"
  },
  {
    level: "Intermediate",
    title: "Normalize inventory rows",
    concept: "Comprehensions and enumerate",
    explanation: "enumerate supplies a row number and a value. The filter skips blank names while the comprehension builds a new list.",
    text: "names = [\" pens \", \"\", \"tape\"]\nrows = [\n    (index, name.strip().title())\n    for index, name in enumerate(names, start=1)\n    if name.strip()\n]"
  },
  {
    level: "Intermediate",
    title: "Count and group labels",
    concept: "Dictionary accumulation",
    explanation: "get provides zero on the first occurrence. Each later occurrence adds to the same counter.",
    text: "counts = {}\nfor label in [\"new\", \"paid\", \"new\"]:\n    counts[label] = counts.get(label, 0) + 1\nprint(counts[\"new\"])"
  },
  {
    level: "Intermediate",
    title: "Handle invalid numeric text",
    concept: "Specific exceptions",
    explanation: "int raises ValueError for text such as \"3.5\". Catching that specific error preserves other unexpected failures.",
    text: "def quantity_or_default(text, default=0):\n    try:\n        return int(text.strip())\n    except ValueError:\n        return default\n\nprint(quantity_or_default(\"3.5\"))"
  },
  {
    level: "Intermediate",
    title: "Read structured data",
    concept: "Context managers, CSV, and files",
    explanation: "with closes the opened file. DictReader uses the CSV headers as keys, and the generator expression sums integer quantities.",
    text: "import csv\n\nwith open(\"inventory.csv\", encoding=\"utf-8\", newline=\"\") as source:\n    rows = csv.DictReader(source)\n    total = sum(int(row[\"units\"]) for row in rows)\n\nprint(total)"
  },
  {
    level: "Intermediate",
    title: "Model an order",
    concept: "Classes and instance state",
    explanation: "The constructor stores values on this instance. The method reads those fields using self to compute the order total.",
    text: "class Order:\n    def __init__(self, units, price):\n        self.units = units\n        self.price = price\n\n    def total(self):\n        return self.units * self.price\n\nprint(Order(3, 8).total())"
  },
  {
    level: "Advanced",
    title: "Process values lazily",
    concept: "Generators and yield",
    explanation: "Each yield pauses the function and keeps its running total. Iteration resumes on the next requested item.",
    text: "def running_totals(values):\n    total = 0\n    for value in values:\n        total += value\n        yield total\n\nprint(list(running_totals([2, 4, -1])))"
  },
  {
    level: "Advanced",
    title: "Capture a settings value",
    concept: "Closures and scope",
    explanation: "The returned function remembers the prefix from its enclosing call, so separate calls can create different prefixers.",
    text: "def make_prefixer(prefix):\n    def add_prefix(label):\n        return prefix + label\n    return add_prefix\n\ninvoice_label = make_prefixer(\"INV-\")\nprint(invoice_label(\"42\"))"
  },
  {
    level: "Advanced",
    title: "Wrap a function",
    concept: "Decorators and forwarding arguments",
    explanation: "The decorator returns a wrapper that forwards positional and keyword arguments, trims the result, and preserves the original metadata with wraps.",
    text: "from functools import wraps\n\ndef trimmed(function):\n    @wraps(function)\n    def wrapper(*args, **kwargs):\n        return function(*args, **kwargs).strip()\n    return wrapper"
  },
  {
    level: "Advanced",
    title: "Store typed inventory records",
    concept: "Dataclasses and type annotations",
    explanation: "A dataclass creates an initializer from annotated fields. The annotations document the types; the method still performs the actual calculation.",
    text: "from dataclasses import dataclass\n\n@dataclass\nclass InventoryRow:\n    sku: str\n    units: int\n    unit_cost: float\n\n    def value(self) -> float:\n        return self.units * self.unit_cost"
  },
  {
    level: "Advanced",
    title: "Load data concurrently",
    concept: "asyncio and await",
    explanation: "Calling fetch returns a coroutine. gather schedules both coroutine calls and returns their results in input order. The sleep stands in for I/O.",
    text: "import asyncio\n\nasync def fetch(label):\n    await asyncio.sleep(0.01)\n    return label.upper()\n\nasync def main():\n    return await asyncio.gather(fetch(\"a\"), fetch(\"b\"))\n\nprint(asyncio.run(main()))"
  },
  {
    level: "Advanced",
    title: "Check a parser with unit tests",
    concept: "unittest and boundary cases",
    explanation: "One case verifies normal input and the other verifies that invalid text raises the expected exception.",
    text: "import unittest\n\nclass ParseTests(unittest.TestCase):\n    def test_whitespace(self):\n        self.assertEqual(int(\" 4 \"), 4)\n\n    def test_invalid_text(self):\n        with self.assertRaises(ValueError):\n            int(\"four\")"
  }
];
