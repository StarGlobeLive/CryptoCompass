'use client';

import {
  countries,
  europeMap,
  explainers,
  nextKeyDate,
  tx,
  ui,
  type Locale,
} from '@cryptoclarity/content';
import { register, registerCounts } from '@cryptoclarity/content/register';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CountryFacts } from './blocks';

export function HomeView({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const [code, setCode] = useState('BE');
  const [query, setQuery] = useState('');
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const upcoming = nextKeyDate();
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter((item) => item.name[locale].toLowerCase().includes(q) || item.code.toLowerCase().includes(q));
  }, [locale, query]);

  return (
    <div>
      <section className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[#f7931a]">Europe · Bitcoin</p>
          <h1 className="display mt-3 text-6xl sm:text-8xl">
            {tx(locale, ui.hero1)}
            <span className="block text-[#f6f1e8]">{tx(locale, ui.hero2)}</span>
            <span className="block text-[#f7931a]">{tx(locale, ui.hero3)}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#d9d1c5]">{tx(locale, ui.heroSub)}</p>
        </div>
        {upcoming ? (
          <aside className="panel glow rounded-3xl p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#f7931a]">{tx(locale, ui.countdownEyebrow)}</p>
            <p className="display mt-2 text-4xl">{upcoming.date}</p>
            <p className="mt-2 text-lg">{tx(locale, upcoming.title)}</p>
            <p className="mt-2 text-sm text-[#b7b0a4]">{tx(locale, upcoming.means)}</p>
          </aside>
        ) : null}
      </section>

      <section className="mt-10 grid gap-3 sm:grid-cols-3">
        {[
          [`${registerCounts.casps}`, 'CASP'],
          [`${register.nonCompliant.length}`, 'NCASP'],
          [register.downloadedAt, tx(locale, ui.snapshot)],
        ].map(([value, label]) => (
          <div key={label} className="panel rounded-2xl px-4 py-3">
            <p className="display text-3xl text-[#f7931a]">{value}</p>
            <p className="text-sm text-[#b7b0a4]">{label}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="display text-4xl">{tx(locale, ui.mapTitle)}</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#b7b0a4]">{tx(locale, ui.mapHint)}</p>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tx(locale, ui.countrySearch)}
            className="min-h-11 w-full rounded-full border border-[rgba(247,147,26,0.35)] bg-black px-4 sm:w-64"
            aria-label={tx(locale, ui.countrySearch)}
          />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="panel rounded-3xl p-3">
            <svg viewBox={europeMap.viewBox} role="img" aria-label={tx(locale, ui.mapTitle)} className="h-auto w-full">
              {europeMap.context.map((shape) => (
                <path key={shape.id} d={shape.d} className="map-context" />
              ))}
              {Object.entries(europeMap.focus).map(([id, d]) => {
                const item = countries.find((entry) => entry.code === id);
                if (!item) return null;
                return (
                  <path
                    key={id}
                    d={d}
                    className="map-land"
                    data-active={id === code}
                    tabIndex={0}
                    role="button"
                    aria-label={tx(locale, item.name)}
                    onClick={() => setCode(id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setCode(id);
                      }
                    }}
                  />
                );
              })}
              {europeMap.markers
                .filter((marker) => marker.id === 'MC' || marker.id === 'LI')
                .map((marker) => (
                  <circle
                    key={marker.id}
                    cx={marker.x}
                    cy={marker.y}
                    r={7}
                    fill={marker.id === code ? '#f7931a' : '#070605'}
                    stroke="#f7931a"
                    strokeWidth={2}
                    className="cursor-pointer"
                    onClick={() => setCode(marker.id)}
                  />
                ))}
            </svg>
            <ul className="mt-2 flex max-h-28 flex-wrap gap-2 overflow-auto px-2 pb-2">
              {filtered.map((item) => (
                <li key={item.code}>
                  <button type="button" className={`min-h-10 rounded-full px-3 text-sm ${item.code === code ? 'bg-[#f7931a] text-black' : 'border border-[rgba(247,147,26,0.3)]'}`} onClick={() => setCode(item.code)}>
                    {tx(locale, item.name)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <CountryFacts locale={locale} country={country} />
            <Link className="mt-3 inline-flex min-h-11 items-center text-[#f7931a]" href={`/${locale}/countries/${country.code.toLowerCase()}`}>
              {tx(locale, ui.openCountry)}
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="display text-4xl">{tx(locale, ui.learnAll)}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {explainers.map((item, index) => (
            <motion.div key={item.slug} initial={reduce ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }}>
              <Link href={`/${locale}/learn/${item.slug}`} className="panel block min-h-28 rounded-2xl p-4 hover:border-[#f7931a]">
                <p className="text-xs uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, item.eyebrow)}</p>
                <p className="display mt-2 text-3xl">{tx(locale, item.title)}</p>
                <p className="mt-2 text-sm text-[#d9d1c5]">{tx(locale, item.analogy)}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
