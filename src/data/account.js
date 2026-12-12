const guestKeys = {
  typing: 'keystep.progress.v1',
  excel: 'keystep.excel.v1',
  python: 'keystep.python.v1'
};

let account = null;
let serverAvailable = false;
const queued = new Map();
const inflight = new Map();

window.addEventListener('beforeunload', event => {
  if (queued.size) event.preventDefault();
});

export async function api(path, method = 'GET', data) {
  const response = await fetch('./api/' + path, {
    method,
    ...(data === undefined ? {} : {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
  });
  if (!response.headers.get('Content-Type')?.includes('application/json')) {
    throw new Error('Start Keystep with its account server to use profiles.');
  }
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.error ?? 'The request failed.');
    error.status = response.status;
    throw error;
  }
  return payload;
}

export async function initializeAccount() {
  try {
    account = await api('account');
    serverAvailable = true;
  } catch {
    // A static or offline copy can still run guest practice.
  }
}

export const currentAccount = () => account;
export const hasAccountServer = () => serverAvailable;

function guestData(section, fallback) {
  try {
    return JSON.parse(localStorage.getItem(guestKeys[section])) ?? fallback;
  } catch {
    return fallback;
  }
}

export function loadSection(section, fallback) {
  if (!account) return guestData(section, fallback);
  return queued.get(section) ?? account.progress[section]?.data ?? fallback;
}

function notify(text) {
  const notice = document.querySelector('#account-sync');
  if (notice) notice.textContent = text;
}

function sync(section) {
  if (inflight.has(section)) return inflight.get(section);
  let pending = false;
  const task = (async () => {
    while (queued.has(section)) {
      const data = queued.get(section);
      try {
        const { revision } = await api('progress/' + section, 'PUT', {
          revision: account.progress[section]?.revision ?? 0, data
        });
        account.progress[section] = { revision, data };
        if (queued.get(section) === data) queued.delete(section);
      } catch (error) {
        pending = true;
        notify(error.status === 409
          ? 'Progress changed on another device. Your unsynced changes are still on this page. Sign in on one device at a time when editing progress.'
          : 'Progress is still on this page. Open Profile to retry syncing.');
        return false;
      }
    }
    return true;
  })().finally(() => {
    inflight.delete(section);
    if (!pending && !queued.size) notify('');
  });
  inflight.set(section, task);
  return task;
}

export function saveSection(section, data) {
  if (account) {
    queued.set(section, data);
    notify('Syncing progress…');
    void sync(section);
    return true;
  }
  try {
    localStorage.setItem(guestKeys[section], JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function discardUnsyncedProgress() {
  queued.clear();
}

export async function flushProgress() {
  const results = await Promise.all([...queued.keys()].map(sync));
  return results.every(Boolean);
}

export function importableSections() {
  return Object.keys(guestKeys).flatMap(section => {
    if (account.progress[section] || queued.has(section)) return [];
    const data = guestData(section, null);
    const hasProgress = section === 'typing'
      ? Array.isArray(data?.sessions) && data.sessions.length > 0
      : Array.isArray(data) && data.length > 0;
    return hasProgress ? [[section, data]] : [];
  });
}

export async function importGuestProgress() {
  for (const [section, data] of importableSections()) saveSection(section, data);
  return flushProgress();
}
