import { coderResults } from './coder-results-data.js';

const pythonRules = [
  [/\bwith\b.*\bas\b/, 'Enter the context before running the indented block. On exit, the context manager handles cleanup.'],
  [/\bexcept\b/, 'Handle the named exception if the corresponding try block raises it.'],
  [/\byield\b/, 'Produce one item and pause this generator. An iterator can request the next item later.'],
  [/\bawait\b/, 'Pause this coroutine until the awaited operation completes. Other scheduled tasks can run in the meantime.'],
  [/\bfor\b.*\bin\b/, 'Read values from the iterable in order. For a comprehension, collect only values that pass its filters.'],
  [/\bif\b|\belif\b/, 'Evaluate the condition to decide whether the associated branch runs.'],
  [/\breturn\b/, 'Pass the computed value to the caller. Returning alone does not print it.'],
  [/\bprint\(/, 'Convert the arguments to display text and write them to standard output.'],
  [/^\s*[@]/, 'Apply the decorator to the following function or class definition.'],
  [/^\s*[A-Za-z_]\w*\s*=.*\s[+*/%-]\s/, 'Apply the arithmetic operator to the operands before storing the calculated value.'],
  [/\b(?:int|float)\(/, 'Convert the argument into a number before it is used in arithmetic or comparisons.'],
  [/(?:^|\s)[A-Za-z_]\w*\s*=/, 'Evaluate the expression on the right, then bind the result to the name on the left.']
];

const javascriptRules = [
  [/\bPromise\.(?:all|allSettled)\(/, 'Combine promises while preserving the order of the input list.'],
  [/\bawait\b/, 'Wait for this promise inside the async function before continuing with its result.'],
  [/\baddEventListener\(/, 'Register a callback. The body runs when the named event is dispatched.'],
  [/\.reduce\(/, 'Pass the previous accumulated value and the next item into the callback.'],
  [/\.filter\(/, 'Keep an element only when the callback returns a truthy result.'],
  [/\.map\(/, 'Call the transformation once per item to construct a new array.'],
  [/\.sort\(/, 'Use the comparator sign to place each pair in order. Sorting mutates the array it receives.'],
  [/\?\?|\?\./, 'Short-circuit for null or undefined. A numeric zero is still a value.'],
  [/\bconsole\.log\(/, 'Display the evaluated arguments in the console.'],
  [/\breturn\b/, 'Return a value from this function to the caller.'],
  [/\b(?:const|let)\s+\w+\s*=.*\s[+*/%-]\s/, 'Calculate the expression before assigning the result to the variable.'],
  [/\b(?:const|let)\b/, 'Evaluate the initializer and bind its value. A const binding cannot be reassigned.']
];

const sqlRules = [
  [/\bJOIN\b/i, 'Match rows using the ON predicate. A left join retains unmatched left-hand rows with NULLs on the right.'],
  [/\bWHERE\b/i, 'Keep input rows whose predicate evaluates to true. NULL comparisons may produce unknown.'],
  [/\bGROUP BY\b/i, 'Group rows before calculating aggregates such as count, sum, or average.'],
  [/\bHAVING\b/i, 'Evaluate the condition after groups and their aggregates are available.'],
  [/\bOVER\b/i, 'Calculate a window value for each row without collapsing the underlying rows.'],
  [/\bORDER BY\b/i, 'Apply the requested sort order. When inside OVER, the order defines the window rather than the whole result.'],
  [/\bLIMIT\b/i, 'Return at most the requested number of rows after sorting and any offset.'],
  [/\bROLLBACK\b/i, 'Undo changes to the transaction or named savepoint.'],
  [/\bUPDATE\b/i, 'Apply the assignments to the rows selected by the update predicate.'],
  [/\bINSERT INTO\b/i, 'Associate the supplied values with the columns named in the insert.'],
  [/\bEXPLAIN\b/i, 'Ask the database for its planned access path rather than a normal query result.'],
  [/\bSELECT\b/i, 'Produce the requested fields or computed expressions in the result.']
];

const layoutRules = [
  [/^\s*<label\b/, 'The for attribute points to the matching control ID so the label is associated with that input.'],
  [/^\s*<(?:input|select)\b/, 'The name attribute identifies this value when the form submits.'],
  [/^\s*<nav\b/, 'The element creates a navigation landmark, and aria-label gives it a name.'],
  [/^\s*<a\b/, 'The href names the destination that the visible link opens.'],
  [/grid-template-columns/, 'Define the size and placement of the columns in the grid container.'],
  [/focus-visible/, 'Match focused elements when the browser determines that a visible focus indicator is needed.'],
  [/outline(?:-offset)?:/, 'Draw a focus outline without reserving extra space in the box layout.']
];

const jsonRules = [
  [/^\s*"[^"]+":\s*\[/, 'An array keeps its values in order inside square brackets.'],
  [/^\s*"[^"]+":\s*\{/, 'This property contains a nested object with its own keys and values.'],
  [/^\s*"[^"]+":\s*(?:null|true|false)\b/, 'This literal is a JSON value and does not need quotes.'],
  [/^\s*"[^"]+":/, 'A quoted property name is followed by a colon and a valid JSON value.']
];

const rulesByTrack = {
  Python: pythonRules, JavaScript: javascriptRules, Symbols: javascriptRules,
  MySQL: sqlRules, 'HTML and CSS': layoutRules, JSON: jsonRules
};

export function expectedCoderResult(topicIndex, variationIndex) {
  const [kind, display, context] = coderResults[topicIndex][variationIndex];
  return { kind, display, context };
}

export function technicalCoderTrace(track, text) {
  const lines = text.split('\n');
  const matches = (rulesByTrack[track] ?? []).flatMap(([pattern, explanation]) => {
    const index = lines.findIndex(line => pattern.test(line));
    return index < 0 ? [] : [{ line: index + 1, code: lines[index].trim(), explanation }];
  });
  const seen = new Set();
  return matches.filter(step => {
    if (seen.has(step.line)) return false;
    seen.add(step.line);
    return true;
  }).sort((a, b) => a.line - b.line).slice(0, 4);
}
