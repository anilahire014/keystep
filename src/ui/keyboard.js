const rows = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'];
const shifted = '~!@#$%^&*()_+{}|:"<>?';
const base = '`1234567890-=[]\\;\',./';

function baseKey(character) {
  const shiftIndex = shifted.indexOf(character);
  return shiftIndex === -1 ? character.toLowerCase() : base[shiftIndex];
}

export function fingerHint(character) {
  if (!character) return '';
  if (character === ' ') return 'Space · Either thumb';
  const key = baseKey(character);
  const groups = [
    ['`1qaz', 'Left pinky'], ['2wsx', 'Left ring'], ['3edc', 'Left middle'],
    ['45rtfgvb', 'Left index'], ['67yuhjnm', 'Right index'], ['8ik,', 'Right middle'],
    ['9ol.', 'Right ring'], ["0p;/[]\\-'=", 'Right pinky']
  ];
  const finger = groups.find(([group]) => group.includes(key))?.[1];
  const needsShift = character !== key;
  return finger ? character + ' · ' + finger + (needsShift ? ' + opposite Shift' : '') : '';
}

export function makeKeyboard(container) {
  const keys = new Map();
  const makeRow = (characters, label) => {
    const row = document.createElement('div');
    row.className = 'key-row';
    for (const character of characters) {
      const key = document.createElement('span');
      key.className = character === ' ' ? 'key space' : 'key';
      key.textContent = label ?? character.toUpperCase();
      row.append(key);
      keys.set(character, key);
    }
    container.append(row);
  };
  rows.forEach(row => makeRow(row));
  makeRow([' '], 'Space');
  let active;
  return character => {
    active?.classList.remove('active');
    active = character ? keys.get(baseKey(character)) : null;
    active?.classList.add('active');
  };
}
