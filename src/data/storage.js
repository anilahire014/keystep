import { emptyProgress } from '../domain/progress.js';

const key = 'keystep.progress.v1';

export function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(data?.sessions) && data.keys && typeof data.keys === 'object') return data;
  } catch {
    // Storage can be unavailable or contain invalid JSON.
  }
  return emptyProgress();
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
