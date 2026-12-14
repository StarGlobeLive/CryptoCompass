/**
 * Refresh the ESMA MiCA register snapshot and append a dated change log.
 * Also records CryptoCompass score and key-date changes, and writes a ready-to-post X draft (never posts).
 *
 *   npx tsx scripts/refresh-register.ts            (run from repo root; no API key)
 *
 * Writes packages/content/src/data/{register.json, changelog.json, scores-snapshot.json}.
 * If ESMA cannot be reached or the files look broken, the old snapshot is kept.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scoreByCode, timeline } from '../packages/content/src/index';
import { diffRegisters, registerCountsOf, xPostFor, type ChangeEntry, type ChangeHistory } from '../packages/content/src/changes';
import { ESMA_FILES, buildSnapshot, looksValid, type EsmaTexts } from '../packages/content/src/register-parse';
import type { RegisterSnapshot } from '../packages/content/src/register';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = (f: string) => path.join(root, 'packages/content/src/data', f);
const BASE = process.env.SITE_URL || 'https://cryptocompass-eu.vercel.app';
const today = process.env.TODAY || new Date().toISOString().slice(0, 10);
const readJson = <T>(f: string, fallback: T): T => {
  try {
    return JSON.parse(readFileSync(data(f), 'utf8')) as T;
  } catch {
    return fallback;
  }
};

async function fetchText(url: string) {
  const res = await fetch(url, { headers: { 'user-agent': 'CryptoCompass-register-refresh (+' + BASE + ')' }, signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(url + ' -> ' + res.status);
  return res.text();
}

async function main() {
  const prev = readJson<RegisterSnapshot | null>('register.json', null);
  if (!prev) throw new Error('missing register.json');
  const history = readJson<ChangeHistory>('changelog.json', { baseline: { date: today, counts: registerCountsOf(prev) }, entries: [], posts: [] });
  const entries: ChangeEntry[] = [];

  let next: RegisterSnapshot = prev;
  try {
    const keys = Object.keys(ESMA_FILES) as (keyof typeof ESMA_FILES)[];
    const texts = Object.fromEntries(await Promise.all(keys.map(async (k) => [k, await fetchText(ESMA_FILES[k])] as const))) as EsmaTexts;
    const built = buildSnapshot(texts, today, prev.esmaPageUpdated);
    if (looksValid(built)) next = built;
    else console.warn('ESMA files look incomplete; keeping the previous snapshot');
  } catch (error) {
    console.warn('ESMA download failed; keeping the previous snapshot:', (error as Error).message);
  }
  if (next !== prev) entries.push(...diffRegisters(prev, next, today));

  const scores = readJson<Record<string, number>>('scores-snapshot.json', {});
  const nowScores = Object.fromEntries(Object.entries(scoreByCode).map(([c, s]) => [c, s.score]));
  if (Object.keys(scores).length) {
    for (const [c, v] of Object.entries(nowScores)) {
      if (scores[c] === undefined) entries.push({ id: today + ':score:' + c, date: today, kind: 'score', name: c, detail: 'new ' + v + '%' });
      else if (scores[c] !== v) entries.push({ id: today + ':score:' + c, date: today, kind: 'score', name: c, detail: scores[c] + '% → ' + v + '%' });
    }
  }
  const knownDates = readJson<string[]>('keydates-snapshot.json', []);
  if (knownDates.length) for (const e of timeline) if (!knownDates.includes(e.id)) entries.push({ id: today + ':keydate:' + e.id, date: today, kind: 'keydate', name: e.id, esmaDate: e.date });

  const seen = new Set(history.entries.map((e) => e.id));
  const fresh = entries.filter((e) => !seen.has(e.id));
  history.entries = [...fresh, ...history.entries];
  const post = xPostFor(today, fresh, BASE);
  if (post) history.posts = [post, ...history.posts.filter((p) => p.date !== today)].slice(0, 60);

  writeFileSync(data('register.json'), JSON.stringify(next));
  writeFileSync(data('changelog.json'), JSON.stringify(history, null, 1));
  writeFileSync(data('scores-snapshot.json'), JSON.stringify(nowScores));
  writeFileSync(data('keydates-snapshot.json'), JSON.stringify(timeline.map((e) => e.id)));
  const c = registerCountsOf(next);
  console.log('register', JSON.stringify(c), 'new changes', fresh.length, post ? 'x-draft written' : 'no x-draft');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
