import type { ChangeEntry } from '@cryptoclarity/content';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { siteUrl } from './terms';

export type ChangesFeed = { baseline: { date: string; counts: Record<string, number> }; counts: Record<string, number>; live: boolean; checkedAt: string; entries: ChangeEntry[] };
const SEEN = 'cryptocompass.changesSeen';
const CACHE = 'cryptocompass.changesCache';

export async function loadChanges(): Promise<ChangesFeed | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(siteUrl + '/changes.json', { signal: ctrl.signal }).finally(() => clearTimeout(timer));
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as ChangesFeed;
    void AsyncStorage.setItem(CACHE, JSON.stringify(data));
    return data;
  } catch {
    const cached = await AsyncStorage.getItem(CACHE);
    return cached ? (JSON.parse(cached) as ChangesFeed) : null;
  }
}

/** IDs seen at the last visit; entries not in it are "new since last visit". */
export async function seenIds(): Promise<Set<string> | null> {
  const v = await AsyncStorage.getItem(SEEN);
  return v ? new Set(JSON.parse(v) as string[]) : null;
}
export async function markSeen(entries: ChangeEntry[]) {
  await AsyncStorage.setItem(SEEN, JSON.stringify(entries.slice(0, 300).map((e) => e.id)));
}
export function countNew(entries: ChangeEntry[], seen: Set<string> | null) {
  return seen ? entries.filter((e) => !seen.has(e.id)).length : 0;
}
