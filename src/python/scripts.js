function indent(text, spaces = 4) {
  return text.split('\n').map(line => line ? ' '.repeat(spaces) + line : '').join('\n');
}

export function exerciseExample(exercise, testCase) {
  const [argumentsText, expected, access = '', wrap] = testCase;
  const call = exercise.id + '(' + argumentsText + ')' + (access ?? '');
  return { expression: wrap ? wrap + '(' + call + ')' : call, expected };
}

export function practiceScript(exercise, solution = false) {
  const description = exercise.task.split('\n').map(line => '# ' + line).join('\n');
  const body = solution ? exercise.body : 'raise NotImplementedError("Complete this function first.")';
  const checks = exercise.cases.map(testCase => {
    const { expression, expected } = exerciseExample(exercise, testCase);
    return 'actual = ' + expression + '\nexpected = ' + expected
      + '\nassert actual == expected, f"Expected {expected!r}, got {actual!r}"';
  }).join('\n');
  const testBody = exercise.setup
    ? 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as directory:\n'
      + indent('temp = Path(directory)\n' + exercise.setup + '\n' + checks)
    : checks;
  return '# ' + exercise.title + '\n' + description + '\n\ndef ' + exercise.id + '('
    + exercise.parameters + '):\n' + indent(body) + '\n\n\nif __name__ == "__main__":\n'
    + indent(testBody + '\nprint("All checks passed.")') + '\n';
}
