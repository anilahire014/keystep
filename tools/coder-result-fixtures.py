"""Calculate practice previews from repository-owned code and synthetic records."""

import contextlib
import io
import json
import re
import sqlite3
import sys
import types
import unittest


PYTHON_EXAMPLES = {
    "Filter records": ("names", "Sample users: Ana is active and Lee is inactive."),
    "Python parsing and guards": ("labels", ""),
    "Python inventory workflow": ('reorder_rows([("A", 2, 5), ("B", 7, 4)])',
                                  'Example call: reorder_rows([("A", 2, 5), ("B", 7, 4)]).'),
    "Reorder decision": ("status", ""),
    "Loop with a stop rule": ("total", ""),
    "Normalize inventory rows": ("rows", ""),
    "Wrap a function": ('trimmed(lambda: "  ready  ")()', 'Example call wraps a function returning "  ready  ".'),
    "Store typed inventory records": ('InventoryRow("A01", 3, 2.5).value()',
                                      'Example call: InventoryRow("A01", 3, 2.5).value().'),
}


def python_result(title, text, index):
    module = types.ModuleType("_keystep_sample")
    sys.modules[module.__name__] = module
    namespace = module.__dict__
    namespace.update(prices=[2.5, 4, 1], users=[{"name": "Ana", "active": True}, {"name": "Lee", "active": False}])
    namespace["open"] = lambda *args, **kwargs: io.StringIO("item,units\nPens,3\nTape,5\n")
    note = {
        "Loop with indentation": "Sample input: prices = [2.5, 4, 1].",
        "Read structured data": "Sample inventory.csv: Pens has 3 units and Tape has 5."
    }.get(title, "") if index == 0 else ""

    output = io.StringIO()
    with contextlib.redirect_stdout(output):
        exec(compile(text, title, "exec"), namespace)
    if output.getvalue():
        return ["Console output", output.getvalue().rstrip("\n"), note]
    if title == "Check a parser with unit tests":
        suite = unittest.defaultTestLoader.loadTestsFromModule(module)
        result = unittest.TestResult()
        suite.run(result)
        if not result.wasSuccessful() or not result.testsRun:
            raise ValueError(f"{title}: {result.errors or result.failures}")
        return ["Test runner result", f"{result.testsRun} passed, 0 failed",
                "Run the file through the unittest runner to execute the methods named test_... ."]
    if index == 0:
        observation, note = PYTHON_EXAMPLES[title]
    elif title == "Wrap a function" and index < 8:
        observation, note = 'label_result(lambda: 7)()', 'Example call wraps a function returning the integer 7.'
    else:
        raise ValueError(f"Missing Python result: {title}, {index}")
    return ["Value to inspect", repr(eval(observation, namespace)),
            note or f"Inspect {observation} after running the snippet."]


TABLES = ("inventory", "invoices", "orders", "tickets", "tasks", "shipments", "charges", "products")
STATUSES = ("open", "paid", "pending", "closed", "draft", "ready", "review")
KEYS = ("total", "region", "status", "priority", "owner", "count", "note")


def create_table(db, name, position, practice=False):
    db.execute(f"""CREATE TABLE {name} (
        id INTEGER PRIMARY KEY, product_id INTEGER UNIQUE, order_id TEXT, customer_id INTEGER,
        name TEXT, quantity INTEGER, stock INTEGER, reorder_level INTEGER, active INTEGER,
        status TEXT, region TEXT, region_id INTEGER, warehouse_code TEXT, unit_cost REAL,
        total REAL, amount REAL, order_date TEXT, created_at TEXT, shipped_at TEXT,
        notes TEXT, reference TEXT, metadata TEXT
    )""")
    ids = (1, 2, 3, 4) if not practice else (101 + position, 201 + position)
    qty = (0, 4, 8, 4) if not practice else (12, 3)
    date = f"2026-{position + 1:02}-15"
    for offset, (row_id, quantity) in enumerate(zip(ids, qty)):
        status = (STATUSES[position], "paid", "paid", "closed")[offset]
        region = ("North", "North", "North", "West")[offset]
        ship_date = date if offset == 2 else None
        total = quantity * (90 if offset == 1 else 40)
        metadata = json.dumps({KEYS[position]: region}) if offset == 0 else "{}"
        db.execute(f"INSERT INTO {name} VALUES ({','.join('?' for _ in range(22))})", (
            row_id, row_id, f"ORD-{row_id:03}", (1, 1, 1, 2)[offset],
            ("Pens", "Tape", "Boxes", "Labels")[offset], quantity, quantity, 4, int(offset < 3), status,
            region, 1 if region == "North" else 2, "A", 1.25, total, total,
            date, date, ship_date, (None, "", "ready", None)[offset], f"A{position + 11}-{row_id}", metadata
        ))


def table_lines(headers, rows):
    def display(value):
        return "NULL" if value is None else f"{value:.4f}".rstrip("0").rstrip(".") if isinstance(value, float) else str(value)
    return "\n".join([" | ".join(headers), *(" | ".join(map(display, row)) for row in rows)])


def statements(text):
    current = ""
    for line in text.splitlines():
        current += line + "\n"
        if sqlite3.complete_statement(current):
            yield current.strip()
            current = ""
    if current.strip():
        yield current.strip()


def translate_sql(statement):
    statement = re.sub(r"DATE_ADD\(('\d{4}-\d\d-\d\d'), INTERVAL 1 MONTH\)",
                       r"date(\1, '+1 month')", statement, flags=re.IGNORECASE)
    return statement.replace("START TRANSACTION", "BEGIN")


def simulated_sql_result(text):
    if re.search(r"^EXPLAIN\b", text, re.MULTILINE):
        description = ("An index is defined, then EXPLAIN reports a plan." if text.startswith("CREATE INDEX")
                       else "EXPLAIN reports how MySQL plans to read the rows.")
        return ["Plan to inspect", description + "\nCompare key, type, rows, and Extra.",
                "The chosen index, access method, and estimates depend on the live schema and data."]
    with contextlib.closing(sqlite3.connect(":memory:", isolation_level=None)) as db:
        db.create_function("JSON_UNQUOTE", 1, lambda value: value)
        db.create_function("JSON_CONTAINS_PATH", 3, lambda value, mode, path: int(path[2:] in json.loads(value)))
        for index, name in enumerate(TABLES):
            create_table(db, name, index % 7)
        db.executescript("""
          CREATE TABLE customers (id INTEGER PRIMARY KEY, customer_id INTEGER, name TEXT);
          INSERT INTO customers VALUES (1, 1, 'Ada'), (2, 2, 'Grace'), (3, 3, 'Lin');
          CREATE TABLE warehouses (region_id INT, code TEXT, name TEXT);
          INSERT INTO warehouses VALUES (1, 'A', 'North dock'), (2, 'A', 'West dock');
        """)
        create_match = re.match(r"CREATE TABLE (\w+)", text)
        practice = re.search(r"\b(?:INTO|UPDATE) (practice_\w+)", text)
        if practice and not create_match:
            name = practice[1]
            position = TABLES.index(name.removeprefix("practice_")) % 7
            if text.startswith("INSERT"):
                db.execute(f"CREATE TABLE {name} (id INTEGER, product_id INTEGER, name TEXT, quantity INTEGER, unit_cost REAL)")
            else:
                create_table(db, name, position, practice=True)
        report = []
        for original in statements(text):
            query = translate_sql(original)
            cursor = db.execute(query)
            if cursor.description:
                rows = cursor.fetchall()
                columns = [field[0] for field in cursor.description]
                report.append(table_lines(columns, rows) if rows else "Columns: " + " | ".join(columns) + "\n0 matching rows")
            elif query.startswith(("INSERT", "UPDATE")):
                report.append(f"{query.split()[0]} matched {cursor.rowcount} row(s).")
        if create_match:
            name = create_match[1]
            columns = [row[1] for row in db.execute(f"PRAGMA table_info({name})")]
            report.append(f"Table created: {name}\nColumns: " + ", ".join(columns))
        if practice:
            name = practice[1]
            rows = db.execute(f"SELECT COALESCE(id, product_id), name, quantity FROM {name} ORDER BY 1").fetchall()
            report.append("Final table state:\n" + table_lines(["id", "name", "quantity"], rows))
    return ["Example database result", "\n\n".join(report),
            "Illustrative rows from a small synthetic database. The exact rows, formatting and order depend on your MySQL data and query."]


def main():
    output = []
    for index, topic in json.load(sys.stdin):
        entries = []
        for variation, snippet in enumerate(topic["snippets"]):
            try:
                text = snippet["text"]
                if topic["track"] == "Python":
                    entry = python_result(topic["title"], text, variation)
                else:
                    entry = simulated_sql_result(text)
                if not entry[1]:
                    raise ValueError("Empty result")
                entries.append(entry)
            except Exception as error:
                raise RuntimeError(f"{topic['title']} / {snippet['title']}") from error
        output.append([index, entries])
    print(json.dumps(output, ensure_ascii=False))


if __name__ == "__main__":
    main()
