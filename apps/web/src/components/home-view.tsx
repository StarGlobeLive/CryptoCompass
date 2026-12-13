'use client';

import { countries, dictionary, explainers, nextKeyDate, regionScores, scoreByCode, scoreCopy, scoreRanking, tx, ui, type Locale } from '@cryptoclarity/content';
import { register, registerCounts } from '@cryptoclarity/content/register';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useCallback, useState } from 'react';
import { CountryFacts } from './blocks';
import { EuropeMap } from './europe-map';
import { DataStream, HoloCanvas, Sigil } from './hero';
import { ConfidenceBadge, Gauge, ScoreCard, heat } from './score';
import { HeroTicker } from './ticker';

export function HomeView({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const [code, setCode] = useState('BE');
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const upcoming = nextKeyDate();
  const onSelect = useCallback((id: string) => setCode(id), []);
  const rise = (i: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.08 * i, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const } });

  return (
    <div>
      {/* HERO */}
      <section className="relative -mx-4 -mt-8 overflow-hidden sm:-mx-6">
        <HoloCanvas className="absolute inset-0 h-full w-full opacity-90" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,3,3,0.2),rgba(4,3,3,0.15)_55%,#040303)]" />
        <DataStream className="absolute right-3 top-6 hidden h-[80%] opacity-60 2xl:block" />
        <div className="relative mx-auto grid min-h-[min(92vh,940px)] max-w-7xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.p className="kicker" {...rise(0)}>{tx(locale, ui.kickerHero)}</motion.p>
            <motion.h1 className="display mt-5 text-8xl" {...rise(1)}>
              <span className="block text-[#f6f1e8]">{tx(locale, ui.hero1)}</span>
              <span className="holo-text block">{tx(locale, ui.hero2)}</span>
              <span className="glow-text block text-[#f7931a]">{tx(locale, ui.hero3)}</span>
            </motion.h1>
            <motion.p className="mt-7 max-w-xl text-lg leading-relaxed text-[#d9d1c5] sm:text-xl" {...rise(2)}>{tx(locale, ui.heroSub)}</motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" {...rise(3)}>
              <a href="#map" className="btn">{tx(locale, ui.ctaMap)} <span aria-hidden="true">↓</span></a>
              <Link href={`/${locale}/scores`} className="btn btn-ghost">{tx(locale, ui.ctaScores)} <span aria-hidden="true">→</span></Link>
            </motion.div>
          </div>
          <motion.div className="relative" {...rise(2)}>
            <div className="pointer-events-none absolute -top-24 left-1/2 w-[min(520px,110%)] -translate-x-1/2 opacity-80 sm:-top-32">
              <Sigil size={520} />
            </div>
            <div className="relative pt-56 sm:pt-72 lg:pt-80">
              <HeroTicker locale={locale} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative z-10 -mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          [registerCounts.casps, ui.statCasp],
          [register.nonCompliant.length, ui.statNcasp],
          [dictionary.length, ui.statTerms],
          [countries.length, ui.statJurisdictions],
        ].map(([value, label], i) => (
          <motion.div key={i} className="panel hud rounded-2xl px-5 py-4" {...(reduce ? {} : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: i * 0.06 } })}>
            <p className="mono text-4xl font-bold tracking-tight text-[#fff4e4] sm:text-5xl">{value as number}</p>
            <p className="kicker mt-2 !text-[10px] !text-[#a9a297]">{tx(locale, label as typeof ui.statCasp)}</p>
          </motion.div>
        ))}
        <p className="mono col-span-full text-[11px] text-[#6f685f]">ESMA · {tx(locale, ui.snapshot)} {register.downloadedAt}</p>
      </section>

      {/* COUNTDOWN + REGIONS */}
      <section className="mt-14 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        {upcoming ? (
          <aside className="panel hud glow rounded-3xl p-6">
            <p className="kicker">{tx(locale, ui.countdownEyebrow)}</p>
            <p className="mono mt-3 text-4xl font-bold text-[#f7931a] sm:text-5xl">{upcoming.date}</p>
            <p className="mt-3 text-lg font-medium">{tx(locale, upcoming.title)}</p>
            <p className="mt-2 text-sm text-[#a9a297]">{tx(locale, upcoming.means)}</p>
          </aside>
        ) : null}
        <div className="panel rounded-3xl p-6">
          <div className="flex items-baseline justify-between gap-3">
            <p className="kicker">{tx(locale, scoreCopy.regions)}</p>
            <Link href={`/${locale}/scores`} className="mono text-xs uppercase tracking-[0.14em] text-[#f7931a] hover:underline">{tx(locale, scoreCopy.method)} →</Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {regionScores.map((r) => (
              <div key={r.id} className="flex flex-col items-center text-center">
                <Gauge value={r.score} size={104} label={`${tx(locale, r.label)}: ${r.score}%`} />
                <p className="mt-1 text-sm font-semibold">{tx(locale, r.label)}</p>
                <p className="mono text-[10px] uppercase tracking-[0.12em] text-[#7d766c]">{tx(locale, scoreCopy.confidence)} {tx(locale, scoreCopy.levels[r.level]).toLowerCase()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section id="map" className="mt-20 scroll-mt-28">
        <p className="kicker">{tx(locale, scoreCopy.title)} · 0–100%</p>
        <h2 className="display mt-3 text-6xl">{tx(locale, ui.mapTitle)}</h2>
        <p className="mt-3 max-w-2xl text-[#bdb5a9]">{tx(locale, ui.mapHint)}</p>
        <div className="mt-6">
          <EuropeMap locale={locale} code={code} onSelect={onSelect} />
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            <ScoreCard locale={locale} score={scoreByCode[country.code]} title={tx(locale, country.name)} />
            <Link className="btn btn-ghost w-full justify-center" href={`/${locale}/countries/${country.code.toLowerCase()}`}>{tx(locale, ui.openCountry)}</Link>
          </div>
          <CountryFacts locale={locale} country={country} />
        </div>
      </section>

      {/* RANKING TEASER */}
      <section className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="kicker">{tx(locale, scoreCopy.ranking)}</p>
            <h2 className="display mt-3 text-5xl">{tx(locale, scoreCopy.title)}</h2>
            <p className="mt-2 max-w-xl text-[#bdb5a9]">{tx(locale, scoreCopy.tagline)}</p>
          </div>
          <Link href={`/${locale}/scores`} className="btn">{tx(locale, ui.ctaScores)} →</Link>
        </div>
        <ol className="mt-6 grid gap-2 sm:grid-cols-2">
          {scoreRanking.slice(0, 6).map((s, i) => {
            const c = countries.find((x) => x.code === s.code)!;
            return (
              <li key={s.code}>
                <button type="button" onClick={() => { setCode(s.code); document.getElementById('map')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }} className="panel flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left">
                  <span className="mono w-7 text-sm text-[#5ef2e6]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{tx(locale, c.name)}</span>
                    <span className="mt-1.5 block h-1 rounded-full bg-[rgba(247,147,26,0.1)]"><span className="block h-full rounded-full" style={{ width: `${s.score}%`, background: heat(s.score), boxShadow: `0 0 10px ${heat(s.score)}` }} /></span>
                  </span>
                  <span className="mono text-2xl font-bold" style={{ color: heat(s.score) }}>{s.score}%</span>
                  <span className="hidden sm:inline"><ConfidenceBadge locale={locale} level={s.level} confidence={s.confidence} /></span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {/* MODULES */}
      <section className="mt-20">
        <p className="kicker">{tx(locale, ui.navLearn)}</p>
        <h2 className="display mt-3 text-5xl">{tx(locale, ui.learnAll)}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {explainers.map((item, index) => (
            <motion.div key={item.slug} initial={reduce ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 6) * 0.04 }}>
              <Link href={`/${locale}/learn/${item.slug}`} className="panel group block h-full min-h-36 rounded-2xl p-5">
                <p className="kicker !text-[10px]">{String(index + 1).padStart(2, '0')} · {tx(locale, item.eyebrow)}</p>
                <p className="display mt-3 text-2xl group-hover:text-[#f7931a]">{tx(locale, item.title)}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#a9a297]">{tx(locale, item.analogy)}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
