export const pythonVariations = {
  'Variables and numbers': [
    ['Combine a subtotal and fee', 'Multiplication happens before the fee is added.', 'units = «n»\nprice = «price»\nfee = «limit»\nsubtotal = units * price\nprint(subtotal + fee)'],
    ['Compare quotient and remainder', 'Divmod gives the number of complete groups and the amount left over.', 'quantity = «n»\nbatch_size = «limit»\nbatches, leftover = divmod(quantity, batch_size)\nprint(batches, leftover)']
  ],
  'Cast text and format a total': [
    ['Strip and cast', 'Check the difference between the input text and the integer used in arithmetic.', 'raw = "  «n»  "\nunits = int(raw.strip())\nprint(f"Units after restock: {units + «limit»}")'],
    ['Format a price', 'The format specifier changes the displayed precision. The total remains a number.', 'price = float("«price»")\ntotal = price * «limit»\nlabel = f"«name»: {total:,.2f}"\nprint(label)']
  ],
  'Slices and unpacking': [
    ['Take a slice after unpacking', 'A negative slice starts relative to the end of the string.', 'sku, units = ("SKU-«code»", «n»)\nprint(sku[-3:], units)'],
    ['Collect the remainder', 'Starred unpacking puts the remaining labels in a list.', 'first, *remaining = «labels»\nprint(first, remaining[-1:])']
  ],
  'Collections at a glance': [
    ['Test membership and keep order', 'The set answers a membership question while the original list retains order and repeats.', 'labels = «labels»\nunique = set(labels)\nprint("«name»" in unique, labels[0])'],
    ['Build a mapping from two-column rows', 'Each pair supplies one dictionary key and its value.', 'rows = «rows»\nstock = dict(rows)\nprint(stock.get("«other»", 0))']
  ],
  'Reorder decision': [
    ['Check the equality boundary', 'The <= branch is selected when quantity equals the threshold.', 'quantity = «n»\nthreshold = «limit»\nif quantity <= threshold:\n    print("Reorder «name»")\nelse:\n    print("Enough stock")'],
    ['Separate empty from low stock', 'Ordering the branches lets zero receive a more specific label.', 'stock = «n»\nif stock == 0:\n    status = "empty"\nelif stock < «limit»:\n    status = "low"\nelse:\n    status = "ok"\nprint(status)']
  ],
  'Loop with a stop rule': [
    ['Skip zero, stop on negative', 'Continue skips the addition. Break exits before later values are considered.', 'total = 0\nfor value in «numbers»:\n    if value < 0:\n        break\n    if value == 0:\n        continue\n    total += value\nprint(total)'],
    ['Remember the first match', 'Break returns the first qualifying value in input order. None covers an empty or unmatched list.', 'first = None\nfor value in «numbers»:\n    if value >= «limit»:\n        first = value\n        break\nprint(first)']
  ],
  'Build a reusable function': [
    ['Use and override a default', 'Compare the omitted argument with an explicit keyword argument.', 'def stock_ok(units, minimum=«limit»):\n    return units >= minimum\n\nprint(stock_ok(«n»))\nprint(stock_ok(«n», minimum=«limit» + 1))'],
    ['Require a keyword argument', 'The * makes the fee keyword-only, so the call describes the meaning of the second value.', 'def invoice(units, *, fee=0):\n    return units * «price» + fee\n\nprint(invoice(«n», fee=«limit»))']
  ],
  'Normalize inventory rows': [
    ['Keep numbered results', 'The index comes from the original list. Filtering can leave gaps in the output row numbers.', 'names = [" «name» ", "", "«other»"]\nrows = [(i, name.strip().title()) for i, name in enumerate(names, 1) if name.strip()]\nprint(rows)'],
    ['Build a dictionary with indexes', 'The comprehension creates one dictionary entry for each retained number.', 'values = «numbers»\npositive = {i: n for i, n in enumerate(values, 1) if n > 0}\nprint(positive)']
  ],
  'Count and group labels': [
    ['Count repeated keys', 'get supplies zero before a label appears for the first time.', 'counts = {}\nfor label in «labels»:\n    counts[label] = counts.get(label, 0) + 1\nprint(counts)'],
    ['Group matching values', 'setdefault creates a list only for a new key. append preserves input order.', 'groups = {}\nfor name, units in [["«name»", «n»], ["«name»", «limit»], ["«other»", 0]]:\n    groups.setdefault(name, []).append(units)\nprint(groups)']
  ],
  'Handle invalid numeric text': [
    ['Try a valid and invalid value', 'Only conversion errors become the fallback.', 'def parse_units(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nprint(parse_units("«n»"), parse_units("«name»"))'],
    ['Raise a domain error', 'Conversion and validation are separate. A negative integer parses successfully, then fails the domain check.', 'def require_units(text):\n    units = int(text)\n    if units < 0:\n        raise ValueError("Units cannot be negative")\n    return units\n\nprint(require_units("«n»"))']
  ],
  'Read structured data': [
    ['Read a CSV column by header', 'DictReader reads the header as field names. StringIO provides an in-memory file for this example.', 'import csv\nfrom io import StringIO\n\nsource = StringIO("item,units\\n«name»,«n»\\n«other»,«limit»\\n")\nprint(sum(int(row["units"]) for row in csv.DictReader(source)))'],
    ['Parse JSON with a context manager', 'with closes the text stream and json.load creates a dictionary from its contents.', 'import json\nfrom io import StringIO\n\nwith StringIO(\'{"item": "«name»", "units": «n»}\') as source:\n    record = json.load(source)\nprint(record.get("units", 0))']
  ],
  'Model an order': [
    ['Read instance fields in a method', 'The same method can calculate different values for separate instances.', 'class Order:\n    def __init__(self, units):\n        self.units = units\n\n    def total(self):\n        return self.units * «price»\n\nprint(Order(«n»).total())'],
    ['Update one instance', 'Each instance stores its own count. Adding to one leaves the other unchanged.', 'class Counter:\n    def __init__(self, count):\n        self.count = count\n\n    def add(self, amount):\n        self.count += amount\n\nfirst, second = Counter(«n»), Counter(«limit»)\nfirst.add(1)\nprint(first.count, second.count)']
  ],
  'Process values lazily': [
    ['Yield accumulated totals', 'An empty list yields no values. Otherwise each output includes the previous total.', 'def running_total(values):\n    total = 0\n    for value in values:\n        total += value\n        yield total\n\nprint(list(running_total(«numbers»)))'],
    ['Take a limited number of yielded items', 'islice consumes the generator only up to its requested limit.', 'from itertools import islice\n\ndef doubled(values):\n    for value in values:\n        yield value * 2\n\nprint(list(islice(doubled(«numbers»), «limit»)))']
  ],
  'Capture a settings value': [
    ['Remember a prefix', 'Each returned function retains the prefix supplied to its own enclosing call.', 'def make_label(prefix):\n    def label(value):\n        return f"{prefix}-{value}"\n    return label\n\nlabel = make_label("«name»")\nprint(label(«id»))'],
    ['Capture a numeric threshold', 'The closure can compare later quantities to the original threshold.', 'def at_least(minimum):\n    return lambda units: units >= minimum\n\nvalid = at_least(«limit»)\nprint(valid(«n»))']
  ],
  'Wrap a function': [
    ['Preserve metadata and transform output', 'The wrapper forwards arguments and modifies the returned string.', 'from functools import wraps\n\ndef label_result(function):\n    @wraps(function)\n    def wrapper(*args, **kwargs):\n        return f"«name»: {function(*args, **kwargs)}"\n    return wrapper'],
    ['Configure a decorator', 'The outer function captures a setting before the decorated function is supplied.', 'def clamp_result(limit):\n    def decorate(function):\n        def wrapper(value):\n            return min(function(value), limit)\n        return wrapper\n    return decorate\n\n@clamp_result(«limit»)\ndef double(units):\n    return units * 2\n\nprint(double(«n»))']
  ],
  'Store typed inventory records': [
    ['Build an immutable record', 'frozen blocks attribute reassignment after creation. The property computes from stored fields.', 'from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Stock:\n    name: str\n    units: int\n\n    @property\n    def available(self) -> bool:\n        return self.units > 0\n\nprint(Stock("«name»", «n»).available)'],
    ['Supply field defaults', 'The generated initializer uses the default when the optional field is omitted.', 'from dataclasses import dataclass\n\n@dataclass\nclass Order:\n    item: str\n    units: int = 1\n\nprint(Order("«name»", «n»))\nprint(Order("«other»"))']
  ],
  'Load data concurrently': [
    ['Await results in request order', 'gather returns results in input order, even if their completion order differs.', 'import asyncio\n\nasync def read_units(units):\n    await asyncio.sleep(0)\n    return units\n\nasync def main():\n    return await asyncio.gather(read_units(«n»), read_units(«limit»))\n\nprint(asyncio.run(main()))'],
    ['Await a task with a timeout', 'wait_for awaits one coroutine and enforces the given deadline.', 'import asyncio\n\nasync def label():\n    await asyncio.sleep(0)\n    return "«name»"\n\nasync def main():\n    return await asyncio.wait_for(label(), timeout=«limit»)\n\nprint(asyncio.run(main()))']
  ],
  'Check a parser with unit tests': [
    ['Check a boundary and expected error', 'assertEqual checks a normal result; assertRaises checks the exception separately.', 'import unittest\n\nclass ParserTests(unittest.TestCase):\n    def test_number(self):\n        self.assertEqual(int(" «n» "), «n»)\n\n    def test_text(self):\n        with self.assertRaises(ValueError):\n            int("«name»")'],
    ['Compare collections in a test', 'assertEqual compares list contents in order, including repeated and missing items.', 'import unittest\n\nclass SortTests(unittest.TestCase):\n    def test_order(self):\n        left = [«limit», «n», «n»]\n        self.assertEqual(sorted(left), sorted([«n», «n», «limit»]))']
  ]
};
