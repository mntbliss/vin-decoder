import type { DecodeEntry } from '../types';

const STORAGE_KEY = 'vin-decoder-history';
const HISTORY_LIMIT = 3;

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

function isHistoryEntry(value: unknown): value is DecodeEntry {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<DecodeEntry>;
  return typeof item.vin === 'string' && Array.isArray(item.results);
}

export function readHistory(): DecodeEntry[] {
  if (!canUseStorage()) return [];

  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isHistoryEntry)
      .map((item) => ({
        ...item,
        rawResults: Array.isArray(item.rawResults) ? item.rawResults : item.results,
      }))
      .slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry: DecodeEntry): DecodeEntry[] {
  const current = readHistory().filter((item) => item.vin !== entry.vin);
  const next = [entry, ...current].slice(0, HISTORY_LIMIT);

  if (canUseStorage()) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / private-mode failures.
    }
  }

  return next;
}
