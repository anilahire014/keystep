export const mysqlVariations = {
  'Choose and rename columns': [
    ['Project and rename', 'Only the selected fields appear. The alias changes the result heading.', 'SELECT id AS record_id, quantity AS units\nFROM «table»;'],
    ['Compute a projected field', 'An expression can be selected and named like a column.', 'SELECT id, quantity * unit_cost AS estimated_value\nFROM «table»;']
  ],
  'Filter rows': [
    ['Combine conditions', 'AND requires both conditions. Equality at the limit still qualifies.', 'SELECT id, quantity\nFROM «table»\nWHERE quantity <= «limit» AND status = \'«status»\';'],
    ['Group conditions', 'Parentheses make OR apply inside one side of the AND.', 'SELECT id, quantity\nFROM «table»\nWHERE active = 1\n  AND (quantity = 0 OR quantity > «limit»);']
  ],
  'Sort and limit results': [
    ['Pick top results with a stable tie-breaker', 'A unique id keeps equal quantities in a deterministic order.', 'SELECT id, quantity\nFROM «table»\nORDER BY quantity DESC, id ASC\nLIMIT «limit»;'],
    ['Read a second page', 'OFFSET skips rows in the defined sort order before LIMIT applies.', 'SELECT id, created_at\nFROM «table»\nORDER BY created_at DESC, id DESC\nLIMIT «limit» OFFSET «n»;']
  ],
  'Match values and ranges': [
    ['Match a list and range', 'BETWEEN includes both endpoints. IN controls permitted statuses.', 'SELECT id, quantity\nFROM «table»\nWHERE status IN (\'«status»\', \'archived\')\n  AND quantity BETWEEN 0 AND «limit»;'],
    ['Match a prefix over a date range', 'LIKE matches the reference prefix. A half-open date range also works with timestamps.', 'SELECT id, reference\nFROM «table»\nWHERE reference LIKE \'«code»-%\'\n  AND created_at >= \'2026-«month»-01\'\n  AND created_at < DATE_ADD(\'2026-«month»-01\', INTERVAL 1 MONTH);']
  ],
  'Represent missing values': [
    ['Replace missing fields', 'COALESCE selects the first non-NULL value. Numeric zero still counts as a value.', 'SELECT id, COALESCE(quantity, «n») AS display_quantity\nFROM «table»;'],
    ['Find missing fields', 'IS NULL matches missing data. An empty string is a distinct non-NULL value.', 'SELECT id, notes\nFROM «table»\nWHERE notes IS NULL OR notes = \'\';']
  ],
  'Create a practice table': [
    ['Define a primary key and defaults', 'PRIMARY KEY identifies each row. DEFAULT supplies quantity only when the insert omits it.', 'CREATE TABLE practice_«table» (\n    id INT PRIMARY KEY,\n    name VARCHAR(80) NOT NULL,\n    quantity INT NOT NULL DEFAULT «n»\n);'],
    ['Store precise amounts and unique codes', 'DECIMAL retains two fractional digits, and UNIQUE rejects duplicate codes.', 'CREATE TABLE practice_«table»_rates (\n    id INT PRIMARY KEY,\n    code VARCHAR(20) NOT NULL UNIQUE,\n    unit_cost DECIMAL(10, 2) NOT NULL DEFAULT «price»\n);']
  ],
  'Practice inserts and updates': [
    ['Insert with named columns', 'Explicit column names make it clear which values the insert supplies.', 'INSERT INTO practice_«table» (id, name, quantity)\nVALUES («id», \'«name»\', «n»), («id» + 1, \'«other»\', «limit»);'],
    ['Update a single practice record', 'The primary-key condition confines the change to the intended row.', 'UPDATE practice_«table»\nSET quantity = quantity + «limit»\nWHERE id = «id»;']
  ],
  'Summarize orders by region': [
    ['Filter groups after aggregation', 'HAVING filters the count of rows in each group, after WHERE filters individual rows.', 'SELECT region, COUNT(*) AS records\nFROM «table»\nWHERE status = \'«status»\'\nGROUP BY region\nHAVING COUNT(*) >= «limit»;'],
    ['Compare per-group sum and average', 'SUM and AVG summarize different properties of the same set of rows.', 'SELECT region, SUM(quantity) AS units, AVG(quantity) AS mean_units\nFROM «table»\nGROUP BY region\nORDER BY units DESC, region ASC;']
  ],
  'Join order and customer details': [
    ['Combine matched rows', 'The ON condition matches the foreign key to the related primary key.', 'SELECT r.id, c.name, r.quantity\nFROM «table» AS r\nINNER JOIN customers AS c ON r.customer_id = c.id\nWHERE r.status = \'«status»\';'],
    ['Join on two fields', 'Both parts of a compound key must match to identify the related row.', 'SELECT r.id, w.name\nFROM «table» AS r\nJOIN warehouses AS w\n  ON r.region_id = w.region_id AND r.warehouse_code = w.code;']
  ],
  'Find customers with no orders': [
    ['Keep unmatched customers', 'A missing match produces NULL on the right side of the join.', 'SELECT c.id, c.name\nFROM customers AS c\nLEFT JOIN «table» AS r ON r.customer_id = c.id\nWHERE r.id IS NULL;'],
    ['Filter matching records during the join', 'Putting status in ON preserves customers with no record of that status.', 'SELECT c.id, COUNT(r.id) AS matching_records\nFROM customers AS c\nLEFT JOIN «table» AS r\n  ON r.customer_id = c.id AND r.status = \'«status»\'\nGROUP BY c.id;']
  ],
  'Classify stock levels': [
    ['Label numeric ranges', 'The first matching WHEN wins. Zero is checked before the broader low-stock condition.', 'SELECT id, CASE\n    WHEN quantity = 0 THEN \'Empty\'\n    WHEN quantity <= «limit» THEN \'Low\'\n    ELSE \'OK\'\nEND AS stock_status\nFROM «table»;'],
    ['Map a status', 'Simple CASE compares one value against a list of possible matches.', 'SELECT id, CASE status\n    WHEN \'«status»\' THEN \'Review\'\n    WHEN \'cancelled\' THEN \'Done\'\n    ELSE \'Open\'\nEND AS display_status\nFROM «table»;']
  ],
  'Query above-average orders': [
    ['Compare against a scalar', 'The inner AVG returns one value used as the comparison threshold.', 'SELECT id, quantity\nFROM «table»\nWHERE quantity > (SELECT AVG(quantity) FROM «table»);'],
    ['Compare within the same region', 'The correlated subquery references the current row from the outer query.', 'SELECT r.id, r.quantity\nFROM «table» AS r\nWHERE r.quantity > (\n    SELECT AVG(peer.quantity)\n    FROM «table» AS peer\n    WHERE peer.region = r.region\n);']
  ],
  'Name a query step': [
    ['Filter a named summary', 'WITH names the aggregate so the next SELECT can filter its result.', 'WITH summary AS (\n    SELECT region, SUM(quantity) AS units\n    FROM «table»\n    GROUP BY region\n)\nSELECT region, units FROM summary WHERE units >= «limit»;'],
    ['Use two successive query steps', 'The second common table expression reads from the first.', 'WITH matched AS (\n    SELECT region, quantity FROM «table» WHERE status = \'«status»\'\n), totals AS (\n    SELECT region, SUM(quantity) AS units FROM matched GROUP BY region\n)\nSELECT * FROM totals ORDER BY units DESC;']
  ],
  'Rank orders within regions': [
    ['Assign a unique row number', 'PARTITION BY resets numbering per region. The id resolves equal-quantity ties.', 'SELECT id, region, quantity,\n       ROW_NUMBER() OVER (PARTITION BY region ORDER BY quantity DESC, id) AS rank_in_region\nFROM «table»;'],
    ['Group equal values into the same rank', 'DENSE_RANK assigns equal values the same rank and leaves no gaps.', 'SELECT id, region, quantity,\n       DENSE_RANK() OVER (PARTITION BY region ORDER BY quantity DESC) AS stock_rank\nFROM «table»;']
  ],
  'Compute a running total': [
    ['Aggregate all preceding rows', 'ROWS starts at the partition beginning and ends at the current ordered row.', 'SELECT id, SUM(quantity) OVER (\n    ORDER BY created_at, id\n    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n) AS running_units\nFROM «table»;'],
    ['Compute a short moving average', 'The frame contains up to the current row and its two predecessors.', 'SELECT id, AVG(quantity) OVER (\n    PARTITION BY region ORDER BY created_at, id\n    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n) AS recent_mean\nFROM «table»;']
  ],
  'Undo a practice update': [
    ['Roll back an entire transaction', 'The example change stays inside the transaction and is discarded at the end.', 'START TRANSACTION;\nUPDATE practice_«table» SET quantity = «n» WHERE id = «id»;\nSELECT quantity FROM practice_«table» WHERE id = «id»;\nROLLBACK;'],
    ['Roll back to a savepoint', 'A savepoint gives the current transaction a point to roll back to without ending it immediately.', 'START TRANSACTION;\nSAVEPOINT before_trial;\nUPDATE practice_«table» SET quantity = «limit» WHERE id = «id»;\nROLLBACK TO SAVEPOINT before_trial;\nCOMMIT;']
  ],
  'Explain a filtered query': [
    ['Inspect a filter and sort', 'EXPLAIN describes the planned access path. A composite index can be useful when its leading column matches the filter.', 'EXPLAIN\nSELECT id, created_at\nFROM «table»\nWHERE status = \'«status»\'\nORDER BY created_at DESC\nLIMIT «limit»;'],
    ['Compare a function-wrapped predicate', 'Wrapping an indexed column in a function can affect index use. Inspect the plan for the actual schema.', 'EXPLAIN\nSELECT id, created_at\nFROM «table»\nWHERE DATE(created_at) = \'2026-«month»-01\';']
  ],
  'Read a JSON field': [
    ['Extract a value as text', 'The ->> operator returns the unquoted value at the JSON path.', 'SELECT id, metadata->>\'$.«key»\' AS field_value\nFROM «table»;'],
    ['Check whether a key exists', 'JSON_CONTAINS_PATH checks whether the property exists, independently of its stored value.', 'SELECT id\nFROM «table»\nWHERE JSON_CONTAINS_PATH(metadata, \'one\', \'$.«key»\');']
  ]
};
