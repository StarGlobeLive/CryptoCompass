'use client';

import {
  dictCategories,
  dictionary,
  searchDictionary,
  termBySlug,
  termLetter,
  tx,
  ui,
  type DictCategory,
  type DictEntry,
  type Guide,
  type Locale,
} from '@cryptoclarity/content';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Disclaimer, Sources } from './blocks';
import { useDepth } from './frame';
import { ShareX } from './share';
import { Linked } from './terms';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function DictionaryBrowser({ locale }: { locale: Locale }) {
  const depth = useDepth();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<DictCategory | 'all'>('all');
  const results = useMemo(() => searchDictionary(query, locale, category), [query, locale, category]);
  const groups = useMemo(() => {
    if (query.trim()) return [['', results] as [string, DictEntry[]]];
    const map = new Map<string, DictEntry[]>();
    for (const entry of results) {
      const letter = termLetter(entry, locale);
      map.set(letter, [...(map.get(letter) ?? []), entry]);
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [results, query, locale]);
  const present = new Set(groups.map(([l]) => l));

  return (
    <div>
      <h1 className="display text-6xl">{tx(locale, ui.dictTitle)}</h1>
      <p className="mt-4 max-w-3xl text-lg text-[#c7c7cc]">{tx(locale, ui.dictHint)}</p>
      <div className="sticky top-[118px] z-20 -mx-4 mt-6 bg-[#070605]/90 px-4 py-3 backdrop-blur md:top-[104px]">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tx(locale, ui.dictSearch)}
          aria-label={tx(locale, ui.dictSearch)}
          className="w-full rounded-2xl border border-[rgba(247,147,26,0.35)] bg-[#100e0c] px-4 py-3 text-base text-[#f5f5f7] outline-none focus:border-[#f7931a]"
        />
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {[{ id: 'all' as const, label: ui.dictAll }, ...dictCategories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`min-h-9 rounded-full border px-3 ${category === c.id ? 'border-[#f7931a] bg-[#f7931a] text-black' : 'border-[rgba(247,147,26,0.35)] text-[#c7c7cc]'}`}
            >
              {tx(locale, c.label)}
            </button>
          ))}
          <span className="ml-auto self-center text-[#a1a1aa]">{results.length} / {dictionary.length} {tx(locale, ui.dictCount)}</span>
        </div>
        {!query.trim() ? (
          <nav aria-label="A–Z" className="mt-3 flex flex-wrap gap-1 text-sm">
            {LETTERS.map((l) =>
              present.has(l) ? (
                <a key={l} href={`#letter-${l}`} className="min-w-7 rounded px-1.5 py-1 text-center text-[#f7931a] hover:bg-[#f7931a] hover:text-black">{l}</a>
              ) : (
                <span key={l} className="min-w-7 px-1.5 py-1 text-center text-[#4a443d]">{l}</span>
              ),
            )}
          </nav>
        ) : null}
      </div>
      {results.length === 0 ? <p className="mt-8 text-[#a1a1aa]">{tx(locale, ui.dictNone)}</p> : null}
      {groups.map(([letter, entries]) => (
        <section key={letter || 'results'} id={letter ? `letter-${letter}` : undefined} className="mt-8 scroll-mt-64">
          {letter ? <h2 className="display text-5xl text-[#f7931a]">{letter}</h2> : null}
          <dl className="mt-4 grid gap-3 md:grid-cols-2">
            {entries.map((entry) => (
              <div key={entry.slug} className="panel rounded-2xl p-4">
                <dt>
                  <Link href={`/${locale}/dictionary/${entry.slug}`} className="display text-2xl hover:text-[#f7931a]">{tx(locale, entry.term)}</Link>
                  <span className="ml-2 text-xs uppercase tracking-[0.16em] text-[#a1a1aa]">{tx(locale, dictCategories.find((c) => c.id === entry.category)!.label)}</span>
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-[#c7c7cc]">{tx(locale, depth === 'pro' ? entry.pro : entry.simple)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <Disclaimer locale={locale} />
    </div>
  );
}

export function TermView({ locale, slug }: { locale: Locale; slug: string }) {
  const depth = useDepth();
  const entry = termBySlug(slug);
  if (!entry) return null;
  const cat = dictCategories.find((c) => c.id === entry.category)!;
  const used = new Set<string>();
  return (
    <article className="max-w-3xl">
      <Link href={`/${locale}/dictionary`} className="text-sm text-[#f7931a]">← {tx(locale, ui.dictBack)}</Link>
      <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#f7931a]">{tx(locale, cat.label)}</p>
      <h1 className="display mt-2 text-6xl">{tx(locale, entry.term)}</h1>
      <section className="panel mt-6 rounded-3xl p-5">
        <h2 className="text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.depthSimple)}</h2>
        <p className={`mt-2 leading-relaxed ${depth === 'simple' ? 'text-lg' : 'text-[#c7c7cc]'}`}><Linked locale={locale} text={tx(locale, entry.simple)} used={used} skip={entry.slug} /></p>
        <h2 className="mt-5 text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.depthPro)}</h2>
        <p className={`mt-2 leading-relaxed ${depth === 'pro' ? 'text-lg' : 'text-[#c7c7cc]'}`}><Linked locale={locale} text={tx(locale, entry.pro)} used={used} skip={entry.slug} /></p>
      </section>
      {entry.related.length ? (
        <>
          <h2 className="mt-8 text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.dictRelated)}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.related.map((r) => {
              const rel = termBySlug(r);
              return rel ? (
                <Link key={r} href={`/${locale}/dictionary/${r}`} className="rounded-full border border-[rgba(247,147,26,0.35)] px-3 py-1.5 text-sm hover:border-[#f7931a] hover:text-[#f7931a]">
                  {tx(locale, rel.term)}
                </Link>
              ) : null;
            })}
          </div>
        </>
      ) : null}
      <h2 className="mt-8 text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.cardSources)}</h2>
      {entry.sources.length ? <Sources locale={locale} sources={entry.sources} /> : <p className="mt-2 text-sm text-[#a1a1aa]">{tx(locale, ui.dictNoSource)}</p>}
      <ShareX locale={locale} text={`${tx(locale, entry.term)}: ${tx(locale, entry.simple)}`.slice(0, 200)} path={`/${locale}/dictionary/${entry.slug}`} />
      <Disclaimer locale={locale} />
    </article>
  );
}

export function GuideView({ locale, guide, path }: { locale: Locale; guide: Guide; path: string }) {
  const used = new Set<string>();
  return (
    <article className="max-w-3xl">
      <h1 className="display text-6xl">{tx(locale, guide.title)}</h1>
      <p className="mt-4 text-xl leading-relaxed"><Linked locale={locale} text={tx(locale, guide.lede)} used={used} /></p>
      {guide.sections.map((section) => (
        <section key={section.heading.en} className="panel mt-6 rounded-3xl p-5">
          <h2 className="display text-3xl text-[#f7931a]">{tx(locale, section.heading)}</h2>
          <p className="mt-3 leading-relaxed text-[#e5e5ea]"><Linked locale={locale} text={tx(locale, section.body)} used={new Set()} /></p>
        </section>
      ))}
      <h2 className="mt-8 text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.cardSources)}</h2>
      <Sources locale={locale} sources={guide.sources} />
      <ShareX locale={locale} text={tx(locale, guide.title)} path={path} />
      <Disclaimer locale={locale} />
    </article>
  );
}
