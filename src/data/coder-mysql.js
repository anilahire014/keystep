export const coderMySQL = [
  {
    level: "Basics",
    title: "Choose and rename columns",
    concept: "SELECT and aliases",
    explanation: "SELECT returns only the named columns. AS gives the quantity column a readable label in the result.",
    text: "SELECT product_id, name, quantity AS units_in_stock\nFROM inventory;"
  },
  {
    level: "Basics",
    title: "Filter rows",
    concept: "WHERE, AND, and comparisons",
    explanation: "Both predicates must be true. The result contains active rows with stock at or below their reorder level.",
    text: "SELECT product_id, name, quantity\nFROM inventory\nWHERE active = 1\n  AND quantity <= reorder_level;"
  },
  {
    level: "Basics",
    title: "Sort and limit results",
    concept: "ORDER BY and LIMIT",
    explanation: "The greatest quantity comes first. product_id breaks ties so LIMIT returns a predictable five rows.",
    text: "SELECT product_id, name, quantity\nFROM inventory\nORDER BY quantity DESC, product_id ASC\nLIMIT 5;"
  },
  {
    level: "Basics",
    title: "Match values and ranges",
    concept: "IN, BETWEEN, and LIKE",
    explanation: "IN accepts any listed region, BETWEEN includes both dates, and the percent sign matches any suffix after ORD-.",
    text: "SELECT order_id, region, order_date\nFROM orders\nWHERE region IN ('North', 'West')\n  AND order_date BETWEEN '2026-06-01' AND '2026-06-30'\n  AND order_id LIKE 'ORD-%';"
  },
  {
    level: "Basics",
    title: "Represent missing values",
    concept: "IS NULL and COALESCE",
    explanation: "IS NULL finds rows without a value. COALESCE substitutes a label so the result can show why no ship date appears.",
    text: "SELECT order_id,\n       COALESCE(shipped_at, 'Pending') AS shipped_status\nFROM orders\nWHERE shipped_at IS NULL;"
  },
  {
    level: "Basics",
    title: "Create a practice table",
    concept: "Data types and keys",
    explanation: "The primary key uniquely identifies a product. DECIMAL stores the price with two decimal places, and NOT NULL requires a value.",
    text: "CREATE TABLE practice_products (\n    product_id INT PRIMARY KEY,\n    name VARCHAR(80) NOT NULL,\n    quantity INT NOT NULL DEFAULT 0,\n    unit_cost DECIMAL(10, 2) NOT NULL\n);"
  },
  {
    level: "Intermediate",
    title: "Practice inserts and updates",
    concept: "DML and focused WHERE clauses",
    explanation: "INSERT supplies explicit column values. UPDATE changes only the row identified by product_id in the practice table.",
    text: "INSERT INTO practice_products (product_id, name, quantity, unit_cost)\nVALUES (101, 'Pens', 12, 1.25);\n\nUPDATE practice_products\nSET quantity = quantity + 3\nWHERE product_id = 101;"
  },
  {
    level: "Intermediate",
    title: "Summarize orders by region",
    concept: "GROUP BY, SUM, and HAVING",
    explanation: "WHERE selects paid orders before grouping. HAVING keeps only regions whose grouped total meets the threshold.",
    text: "SELECT region, COUNT(*) AS order_count, SUM(total) AS revenue\nFROM orders\nWHERE status = 'paid'\nGROUP BY region\nHAVING SUM(total) >= 100;"
  },
  {
    level: "Intermediate",
    title: "Join order and customer details",
    concept: "INNER JOIN and aliases",
    explanation: "The ON clause connects the customer identifier on both tables. An inner join returns rows when both sides match.",
    text: "SELECT o.order_id, c.name, o.total\nFROM orders AS o\nINNER JOIN customers AS c\n    ON c.customer_id = o.customer_id\nWHERE o.status = 'paid';"
  },
  {
    level: "Intermediate",
    title: "Find customers with no orders",
    concept: "LEFT JOIN and NULL checks",
    explanation: "LEFT JOIN preserves every customer. A missing matching order leaves o.order_id NULL, which the filter selects.",
    text: "SELECT c.customer_id, c.name\nFROM customers AS c\nLEFT JOIN orders AS o\n    ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;"
  },
  {
    level: "Intermediate",
    title: "Classify stock levels",
    concept: "CASE expressions",
    explanation: "CASE returns the first matching label. The ELSE branch handles all quantities that passed the earlier checks.",
    text: "SELECT name, quantity,\n       CASE\n           WHEN quantity = 0 THEN 'Out of stock'\n           WHEN quantity <= reorder_level THEN 'Reorder'\n           ELSE 'OK'\n       END AS stock_status\nFROM inventory;"
  },
  {
    level: "Intermediate",
    title: "Query above-average orders",
    concept: "Scalar subqueries",
    explanation: "The inner query calculates one mean. The outer query compares each order total against that single value.",
    text: "SELECT order_id, total\nFROM orders\nWHERE total > (\n    SELECT AVG(total)\n    FROM orders\n)\nORDER BY total DESC;"
  },
  {
    level: "Advanced",
    title: "Name a query step",
    concept: "Common table expressions",
    explanation: "WITH gives the grouped report a temporary name for this statement. The outer query can then filter the computed revenue.",
    text: "WITH regional_sales AS (\n    SELECT region, SUM(total) AS revenue\n    FROM orders\n    WHERE status = 'paid'\n    GROUP BY region\n)\nSELECT region, revenue\nFROM regional_sales\nWHERE revenue > 500;"
  },
  {
    level: "Advanced",
    title: "Rank orders within regions",
    concept: "Window functions",
    explanation: "PARTITION BY restarts the ranking for each region. The order ID breaks equal-total ties without collapsing the original rows.",
    text: "SELECT region, order_id, total,\n       ROW_NUMBER() OVER (\n           PARTITION BY region\n           ORDER BY total DESC, order_id\n       ) AS regional_rank\nFROM orders;"
  },
  {
    level: "Advanced",
    title: "Compute a running total",
    concept: "Explicit window frames",
    explanation: "The ROWS frame starts at the first order and ends at the current row. order_id makes the sequence deterministic when dates match.",
    text: "SELECT order_date, order_id, total,\n       SUM(total) OVER (\n           ORDER BY order_date, order_id\n           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS running_total\nFROM orders;"
  },
  {
    level: "Advanced",
    title: "Undo a practice update",
    concept: "Transactions and ROLLBACK",
    explanation: "In an InnoDB table, the update stays inside the transaction until COMMIT. ROLLBACK discards the example change.",
    text: "START TRANSACTION;\n\nUPDATE practice_products\nSET quantity = quantity - 1\nWHERE product_id = 101 AND quantity > 0;\n\nSELECT quantity FROM practice_products WHERE product_id = 101;\n\nROLLBACK;"
  },
  {
    level: "Advanced",
    title: "Explain a filtered query",
    concept: "Indexes and EXPLAIN",
    explanation: "An index beginning with status and order_date can help this filter and sort. EXPLAIN shows how MySQL actually plans to read the rows.",
    text: "CREATE INDEX idx_orders_status_date\n    ON orders (status, order_date);\n\nEXPLAIN\nSELECT order_id, order_date\nFROM orders\nWHERE status = 'paid'\nORDER BY order_date DESC\nLIMIT 20;"
  },
  {
    level: "Advanced",
    title: "Read a JSON field",
    concept: "JSON_EXTRACT and JSON_UNQUOTE",
    explanation: "JSON_EXTRACT selects the priority field using a path. JSON_UNQUOTE returns the field as plain text, and COALESCE supplies a default when the path is missing.",
    text: "SELECT order_id,\n       COALESCE(\n           JSON_UNQUOTE(JSON_EXTRACT(metadata, '$.priority')),\n           'normal'\n       ) AS priority\nFROM orders;"
  }
];
