export function activeCodeBlock(lines, lineIndex) {
  const indent = line => line.length - line.trimStart().length;
  let start = lineIndex;
  if (!lines[start].trimEnd().endsWith(':')) {
    const depth = indent(lines[start]);
    if (depth === 0) return null;
    while (start > 0) {
      start--;
      if (lines[start].trim() && indent(lines[start]) < depth && lines[start].trimEnd().endsWith(':')) break;
    }
    if (indent(lines[start]) >= depth || !lines[start].trimEnd().endsWith(':')) return null;
  }
  const depth = indent(lines[start]);
  let end = start + 1;
  while (end < lines.length && (!lines[end].trim() || indent(lines[end]) > depth)) end++;
  return end > start + 1 ? [start, end] : null;
}

export function mountCodeAnimation(container, module) {
  container.className = 'python-animation';
  container.innerHTML = `
    <div class="sheet-controls" role="group" aria-label="Code animation controls">
      <button type="button" class="secondary" data-back>Previous step</button>
      <button type="button" class="secondary" data-play>Play</button>
      <button type="button" class="secondary" data-next>Next step</button>
      <output></output>
    </div>
    <ol class="python-flow" aria-label="Operation sequence"></ol>
    <pre class="python-code" aria-label="Example code"><code></code></pre>
    <div class="python-state" aria-live="polite" aria-atomic="true">
      <strong></strong><p data-state></p><p data-explanation></p>
    </div>`;

  const code = container.querySelector('code');
  const flow = container.querySelector('.python-flow');
  const back = container.querySelector('[data-back]');
  const play = container.querySelector('[data-play]');
  const next = container.querySelector('[data-next]');
  const output = container.querySelector('output');
  const state = container.querySelector('.python-state');
  const lines = module.example.replace(/  # [^\n]*/g, '').split('\n');
  const rows = lines.map((line, i) => {
    const row = document.createElement('span');
    row.className = 'python-line';
    const number = document.createElement('span');
    number.className = 'python-line-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = i + 1;
    row.append(number, document.createTextNode(line || ' '));
    code.append(row, document.createTextNode('\n'));
    return row;
  });

  let index = 0;
  let timer = null;
  function pause() {
    clearTimeout(timer);
    timer = null;
    play.textContent = 'Play';
  }
  function render() {
    const [line, operation, value] = module.frames[index];
    const block = activeCodeBlock(lines, line - 1);
    rows.forEach((row, i) => {
      row.classList.toggle('python-line-in-block', Boolean(block && i >= block[0] && i < block[1]));
      if (i === line - 1) row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
    });
    for (const [i, button] of steps.entries()) {
      if (i === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
    const previousState = state.querySelector('[data-state]');
    const currentState = previousState.cloneNode(false);
    currentState.textContent = value;
    previousState.replaceWith(currentState);
    state.querySelector('strong').textContent = 'Line ' + line + ' · ' + operation;
    state.querySelector('[data-explanation]').textContent = module.trace[index];
    output.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
    back.disabled = index === 0;
    next.disabled = index === steps.length - 1;
  }
  function goTo(step) {
    pause();
    index = step;
    render();
  }
  const steps = module.frames.map(([, operation], i) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary';
    button.textContent = (i + 1) + ' · ' + operation;
    button.onclick = () => goTo(i);
    item.append(button);
    flow.append(item);
    return button;
  });
  function tick() {
    if (!container.isConnected) {
      pause();
      return;
    }
    index++;
    render();
    if (index === steps.length - 1) pause();
    else timer = setTimeout(tick, 1700);
  }
  back.onclick = () => goTo(index - 1);
  next.onclick = () => goTo(index + 1);
  play.onclick = () => {
    if (timer !== null) {
      pause();
      return;
    }
    if (index === steps.length - 1) {
      index = 0;
      render();
    }
    play.textContent = 'Pause';
    timer = setTimeout(tick, 1700);
  };
  render();
}
