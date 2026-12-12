import { emptyProgress } from '../domain/progress.js';
import { loadSection, saveSection } from './account.js';

export function loadProgress() {
  const data = loadSection('typing', null);
  return Array.isArray(data?.sessions) && data.keys && typeof data.keys === 'object' ? data : emptyProgress();
}

export function saveProgress(progress) {
  return saveSection('typing', progress);
}
