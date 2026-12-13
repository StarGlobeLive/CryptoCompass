import { dictAml } from './dict-aml';
import { dictBitcoinA } from './dict-bitcoin-a';
import { dictBitcoinB } from './dict-bitcoin-b';
import { d } from './dict-core';
import { dictMarket } from './dict-market';
import { dictRegulation } from './dict-regulation';
import { dictTax } from './dict-tax';
import { glossary } from './glossary';
import { L } from './locale';
import { SRC } from './sources';
import type { DictCategory, DictEntry, L10n, Locale } from './types';

/** Metadata for the original glossary entries, which keep their translated text. */
const legacyMeta: Record<string, { slug: string; category: DictCategory; related: string; sources: DictEntry['sources']; aliases: string[] }> = {
  bitcoin: { slug: 'bitcoin', category: 'bitcoin', related: 'sat supply-cap issuer self-custody', sources: [SRC.btcPaper, SRC.mica], aliases: [] },
  sat: { slug: 'sat', category: 'bitcoin', related: 'bitcoin supply-cap', sources: [SRC.btcPaper], aliases: ['sats', 'satoshis'] },
  'self-custody': { slug: 'self-custody', category: 'bitcoin', related: 'private-key seed-phrase hardware-wallet unhosted-wallet', sources: [SRC.tfr, SRC.mica], aliases: ['self-custody', 'zelfbewaring', 'auto-conservation', 'Selbstverwahrung'] },
  casp: { slug: 'casp', category: 'regulation', related: 'mica nca passport esma-register custody', sources: [SRC.mica, SRC.esmaMica], aliases: ['CASP', 'CASPs', 'CASP’s'] },
  mica: { slug: 'mica', category: 'regulation', related: 'casp esma white-paper emt art', sources: [SRC.mica, SRC.micaSummary], aliases: ['MiCA'] },
  passport: { slug: 'passport', category: 'regulation', related: 'casp nca third-country-firm', sources: [SRC.mica], aliases: ['passporting', 'passport', 'paspoort', 'passeport', 'Pass'] },
  'white-paper': { slug: 'white-paper', category: 'regulation', related: 'offeror admission-to-trading esma-register bitcoin-whitepaper', sources: [SRC.mica, SRC.esmaMica], aliases: ['white paper', 'white papers', 'whitepaper', 'livre blanc', 'livres blancs', 'Whitepaper'] },
  emt: { slug: 'emt', category: 'regulation', related: 'stablecoin redemption-right significant-token art', sources: [SRC.mica], aliases: ['EMT', 'EMTs', 'e-money token', 'e-money tokens'] },
  art: { slug: 'art', category: 'regulation', related: 'stablecoin reserve-of-assets significant-token emt', sources: [SRC.mica], aliases: ['ART', 'ARTs', 'asset-referenced token', 'asset-referenced tokens'] },
  dac8: { slug: 'dac8', category: 'tax', related: 'carf crs tin disposal', sources: [SRC.dac8Page, SRC.dac8Law], aliases: ['DAC8'] },
  carf: { slug: 'carf', category: 'tax', related: 'dac8 crs tin', sources: [SRC.oecdTax, SRC.dac8Law], aliases: ['CARF'] },
  travel: { slug: 'travel-rule', category: 'aml', related: 'tfr unhosted-wallet fatf vasp', sources: [SRC.tfr, SRC.tfrSummary], aliases: ['Travel Rule', 'travel rule'] },
  grandfather: { slug: 'grandfathering', category: 'regulation', related: 'casp nca mica', sources: [SRC.esmaArt143, SRC.esmaGrandfather], aliases: ['grandfathering'] },
  reverse: { slug: 'reverse-solicitation', category: 'regulation', related: 'third-country-firm casp', sources: [SRC.mica], aliases: ['reverse solicitation'] },
  lei: { slug: 'lei', category: 'regulation', related: 'esma-register casp', sources: [SRC.esmaMica], aliases: ['LEI'] },
};

const legacy: DictEntry[] = glossary.map((g) => {
  const m = legacyMeta[g.id];
  return {
    slug: m?.slug ?? g.id,
    category: m?.category ?? 'regulation',
    term: g.term,
    simple: g.simple,
    pro: g.pro,
    related: (m?.related ?? '').split(' ').filter(Boolean),
    sources: m?.sources ?? [],
    aliases: m?.aliases ?? [],
  };
});

const all: DictEntry[] = [...legacy, ...dictRegulation, ...dictAml, ...dictBitcoinA, ...dictBitcoinB, ...dictMarket, ...dictTax];
const slugs = new Set(all.map((e) => e.slug));

export const dictionary: DictEntry[] = all
  .map((e) => ({ ...e, related: e.related.filter((r) => r !== e.slug && slugs.has(r)) }))
  .sort((a, b) => a.term.en.localeCompare(b.term.en, 'en', { sensitivity: 'base' }));

const bySlug = new Map(dictionary.map((e) => [e.slug, e]));
export function termBySlug(slug: string): DictEntry | undefined {
  return bySlug.get(slug);
}

export const dictCategories: { id: DictCategory; label: L10n }[] = [
  { id: 'regulation', label: L('Regulation', 'Regelgeving', 'Réglementation', 'Regulierung') },
  { id: 'aml', label: L('AML & Travel Rule', 'Antiwitwas & Travel Rule', 'LBC & Travel Rule', 'Geldwäsche & Travel Rule') },
  { id: 'tax', label: L('Tax & reporting', 'Belasting & rapportering', 'Fiscalité & déclaration', 'Steuer & Meldung') },
  { id: 'bitcoin', label: L('Bitcoin & tech', 'Bitcoin & technologie', 'Bitcoin & technique', 'Bitcoin & Technik') },
  { id: 'market', label: L('Markets', 'Markten', 'Marchés', 'Märkte') },
];

export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/** First letter used by the A–Z bar, accent-free and uppercased. Digits group under '#'. */
export function termLetter(entry: DictEntry, locale: Locale): string {
  const ch = normalize(entry.term[locale] || entry.term.en).charAt(0).toUpperCase();
  return /[A-Z]/.test(ch) ? ch : '#';
}

export function searchDictionary(query: string, locale: Locale, category?: DictCategory | 'all'): DictEntry[] {
  const q = normalize(query.trim());
  const list = dictionary.filter((e) => !category || category === 'all' || e.category === category);
  const sorted = [...list].sort((a, b) => (a.term[locale] || a.term.en).localeCompare(b.term[locale] || b.term.en, locale, { sensitivity: 'base' }));
  if (!q) return sorted;
  const scored = sorted
    .map((e) => {
      const term = normalize(e.term[locale] + ' ' + e.term.en);
      const extra = normalize(e.aliases.join(' ') + ' ' + e.slug);
      const body = normalize(e.simple[locale] + ' ' + e.pro[locale]);
      const score = term.startsWith(q) ? 0 : term.includes(q) ? 1 : extra.includes(q) ? 2 : body.includes(q) ? 3 : 9;
      return { e, score };
    })
    .filter((x) => x.score < 9)
    .sort((a, b) => a.score - b.score);
  return scored.map((x) => x.e);
}

export type TermSegment = { text: string; slug?: string };

type Matcher = { alias: string; slug: string; exactCase: boolean };
const matchers: Matcher[] = dictionary
  .flatMap((e) => e.aliases.map((alias) => ({ alias, slug: e.slug, exactCase: alias === alias.toUpperCase() || /[A-Z]/.test(alias.slice(1)) })))
  .sort((a, b) => b.alias.length - a.alias.length);
const escape = (s: string) => s.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
const linkRe = matchers.length ? new RegExp(matchers.map((m) => escape(m.alias)).join('|'), 'gi') : null;
const isWordChar = (c: string | undefined) => !!c && /[A-Za-z0-9\u00C0-\u024F’'-]/.test(c);

/**
 * Split text into plain and linked segments. Each slug is linked at most once per
 * `used` set, so pass one set per section to avoid over-linking.
 */
export function linkTerms(text: string, used: Set<string> = new Set(), skip?: string): TermSegment[] {
  if (!linkRe) return [{ text }];
  const out: TermSegment[] = [];
  let last = 0;
  linkRe.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = linkRe.exec(text))) {
    const found = m[0];
    const start = m.index;
    const end = start + found.length;
    if (isWordChar(text[start - 1]) || isWordChar(text[end])) continue;
    const matcher = matchers.find((x) => (x.exactCase ? x.alias === found : x.alias.toLowerCase() === found.toLowerCase()));
    if (!matcher || matcher.slug === skip || used.has(matcher.slug)) continue;
    used.add(matcher.slug);
    if (start > last) out.push({ text: text.slice(last, start) });
    out.push({ text: found, slug: matcher.slug });
    last = end;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

export { d };
