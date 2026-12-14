// Seven cases exercise zero, threshold equality, empty input, repeats and ordinary ranges.
export const variationCases = [
  { label: 'Inventory', name: 'pens', other: 'folders', n: 2, limit: 5, cost: 1.25, values: [2, 0, 5], status: 'open', table: 'inventory' },
  { label: 'Invoices', name: 'invoice', other: 'receipt', n: 0, limit: 4, cost: 8.50, values: [0, 4, 0], status: 'paid', table: 'invoices' },
  { label: 'Orders', name: 'order', other: 'return', n: 6, limit: 6, cost: 2.75, values: [6, 6, 1], status: 'pending', table: 'orders' },
  { label: 'Support', name: 'ticket', other: 'reply', n: 9, limit: 7, cost: 3.15, values: [9, -1, 7], status: 'closed', table: 'tickets' },
  { label: 'Projects', name: 'task', other: 'note', n: 1, limit: 1, cost: 5.20, values: [1], status: 'draft', table: 'tasks' },
  { label: 'Shipping', name: 'parcel', other: 'label', n: 3, limit: 8, cost: 1.75, values: [], status: 'ready', table: 'shipments' },
  { label: 'Billing', name: 'charge', other: 'credit', n: 12, limit: 10, cost: 0, values: [12, 3, 12], status: 'review', table: 'charges' }
];

export function renderVariation(template, scenario, index) {
  const { values } = scenario;
  const fields = {
    ...scenario,
    price: scenario.cost.toFixed(2),
    numbers: JSON.stringify(values),
    labels: JSON.stringify([scenario.name, scenario.other, scenario.name]),
    rows: JSON.stringify([[scenario.name, scenario.n], [scenario.other, scenario.limit]]),
    id: index + 101,
    month: String(index + 1).padStart(2, '0'),
    code: 'A' + (index + 11),
    key: ['total', 'region', 'status', 'priority', 'owner', 'count', 'note'][index]
  };
  return template.replace(/«([a-z]+)»/g, (_, name) => String(fields[name]));
}
