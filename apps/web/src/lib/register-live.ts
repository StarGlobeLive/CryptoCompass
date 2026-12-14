import { changeHistory, diffRegisters, registerCountsOf, type ChangeEntry } from '@cryptoclarity/content';
import { register, type RegisterSnapshot } from '@cryptoclarity/content/register';
import { ESMA_FILES, buildSnapshot, looksValid, type EsmaTexts } from '@cryptoclarity/content/register-parse';

export type LiveRegister = { snapshot: RegisterSnapshot; live: boolean; checkedAt: string; pending: ChangeEntry[] };

/** ESMA's interim MiCA CSVs, re-read at most once a day (ISR). Falls back to the committed snapshot. */
export async function liveRegister(): Promise<LiveRegister> {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const keys = Object.keys(ESMA_FILES) as (keyof typeof ESMA_FILES)[];
    const pairs = await Promise.all(
      keys.map(async (k) => {
        const res = await fetch(ESMA_FILES[k], { next: { revalidate: 86400 }, signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'CryptoCompass (cryptocompass-eu.vercel.app)' } });
        if (!res.ok) throw new Error(k + ' ' + res.status);
        return [k, await res.text()] as const;
      }),
    );
    const snap = buildSnapshot(Object.fromEntries(pairs) as EsmaTexts, today, register.esmaPageUpdated);
    if (!looksValid(snap)) throw new Error('invalid');
    const known = new Set(changeHistory.entries.map((e) => e.id.replace(/^[^:]+:/, '')));
    const pending = diffRegisters(register, snap, today).filter((e) => !known.has(e.id.replace(/^[^:]+:/, '')));
    return { snapshot: snap, live: true, checkedAt: today, pending };
  } catch {
    return { snapshot: register, live: false, checkedAt: register.downloadedAt, pending: [] };
  }
}

export async function liveCounts() {
  const r = await liveRegister();
  return { ...registerCountsOf(r.snapshot), live: r.live, checkedAt: r.checkedAt };
}
