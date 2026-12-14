'use client';

import { countries, dictionary, europeRanking, explainers, nextKeyDate, regionScores, scoreByCode, scoreCopy, tx, ui, worldRanking, worldRegion, type Country, type Locale } from '@cryptoclarity/content';
import { register, registerCounts } from '@cryptoclarity/content/register';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { Sigil } from './hero';
import { ConfidenceBadge, Gauge, ScoreBar, SubBars, heat } from './score';
import { Segmented } from './segmented';
import { BottomSheet } from './sheet';
import { HeroTicker } from './ticker';

const Globe = dynamic(() => import('./globe'), {
  ssr: false,
  loading: () => <div className="grid h-[520px] place-items-center text-sm text-[#8e8e93] sm:h-[620px]">…</div>,
});

type Area = 'europe' | 'world';

function CountryPanel({ locale, country }: { locale: Locale; country: Country }) {
  const s = scoreByCode[country.code];
  const world = country.area === 'world';
  const facts: [string, string][] = [
    [tx(locale, world ? ui.cardRegime : ui.cardMica), tx(locale, country.mica)],
    [tx(locale, ui.cardTax), tx(locale, country.taxSummary)],
  ];
  return (
    <div>
      <p className="kicker kicker-reg">{world ? tx(locale, ui.regionWorld) : country.region === 'eu' ? tx(locale, ui.regionEu) : country.region === 'eea' ? tx(locale, ui.regionEea) : tx(locale, ui.regionOther)}</p>
      <div className="mt-3 flex items-center gap-4">
        <Gauge value={s.score} size={96} label={tx(locale, country.name) + ': ' + s.score + '%'} />
        <div className="min-w-0">
          <h3 className="display text-3xl">{tx(locale, country.name)}</h3>
          <p className="mt-1 text-[13px] text-[#8e8e93]">{country.regulatorName}</p>
          <div className="mt-2"><ConfidenceBadge locale={locale} level={s.level} confidence={s.confidence} /></div>
        </div>
      </div>
      <div className="mt-6"><SubBars locale={locale} score={s} compact /></div>
      <dl className="mt-6 divide-hair">
        {facts.map(([k, v]) => (
          <div key={k} className="py-4">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8fb0f5]">{k}</dt>
            <dd className="mt-1.5 line-clamp-5 text-[15px] leading-relaxed text-[#d1d1d6]">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 flex flex-wrap gap-2">
        <Link className="btn" href={'/' + locale + '/countries/' + country.code.toLowerCase()}>{tx(locale, ui.openDetails)} →</Link>
        <Link className="btn btn-ghost" href={'/' + locale + '/scores'}>{tx(locale, scoreCopy.method)}</Link>
      </div>
      <p className="mt-5 text-[12px] leading-snug text-[#6e6e73]">{tx(locale, scoreCopy.note)}</p>
    </div>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const [code, setCode] = useState('BE');
  const [sheet, setSheet] = useState(false);
  const [uncovered, setUncovered] = useState<string | null>(null);
  const [area, setArea] = useState<Area>('europe');
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const upcoming = nextKeyDate();

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('c')?.toUpperCase();
    if (param && countries.some((c) => c.code === param)) {
      setCode(param);
      if (countries.find((c) => c.code === param)?.area === 'world') setArea('world');
      requestAnimationFrame(() => document.getElementById('map')?.scrollIntoView({ behavior: 'auto' }));
    }
  }, []);

  const isPhone = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;
  const onSelect = useCallback((id: string) => {
    setCode(id);
    setUncovered(null);
    if (isPhone()) setSheet(true);
  }, []);
  const onUncovered = useCallback((name: string) => {
    setUncovered(name);
    if (isPhone()) setSheet(true);
  }, []);
  const jump = (id: string) => {
    setCode(id);
    setUncovered(null);
    document.getElementById('map')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  const rise = (i: number) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.07 * i, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const } });
  const ranking = area === 'europe' ? europeRanking : worldRanking;

  const panel = uncovered ? (
    <div>
      <p className="kicker kicker-warn">{tx(locale, ui.notCovered)}</p>
      <h3 className="display mt-3 text-3xl">{uncovered}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[#c7c7cc]">{tx(locale, ui.notCoveredHint)}</p>
    </div>
  ) : (
    <CountryPanel locale={locale} country={country} />
  );

  return (
    <div>
      {/* HERO */}
      <section className="relative -mx-4 -mt-8 overflow-hidden sm:-mx-6">
        <div className="relative mx-auto grid min-h-[min(88vh,860px)] max-w-7xl items-center gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.p className="kicker" {...rise(0)}>{tx(locale, ui.kickerHero)}</motion.p>
            <motion.h1 className="display mt-6 text-8xl" {...rise(1)}>
              <span className="block">{tx(locale, ui.hero1)}</span>
              <span className="block text-[#8e8e93]">{tx(locale, ui.hero2)}</span>
              <span className="block text-[#f7931a]">{tx(locale, ui.hero3)}</span>
            </motion.h1>
            <motion.p className="lede mt-8 max-w-xl" {...rise(2)}>{tx(locale, ui.heroSub)}</motion.p>
            <motion.div className="mt-9 flex flex-wrap gap-3" {...rise(3)}>
              <a href="#map" className="btn">{tx(locale, ui.ctaMap)}</a>
              <Link href={'/' + locale + '/scores'} className="btn btn-ghost">{tx(locale, ui.ctaScores)}</Link>
            </motion.div>
          </div>
          <motion.div className="relative" {...rise(2)}>
            <div className="pointer-events-none absolute -top-20 left-1/2 w-[min(460px,100%)] -translate-x-1/2 opacity-35 sm:-top-28">
              <Sigil size={460} />
            </div>
            <div className="relative pt-48 sm:pt-64 lg:pt-72">
              <HeroTicker locale={locale} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* NUMBERS — no boxes, just figures and a hairline */}
      <section className="hairline grid grid-cols-2 gap-y-8 pt-10 lg:grid-cols-4">
        {[
          [registerCounts.casps, ui.statCasp],
          [register.nonCompliant.length, ui.statNcasp],
          [dictionary.length, ui.statTerms],
          [countries.length, ui.statJurisdictions],
        ].map(([value, label], i) => (
          <div key={i} className="pr-4">
            <p className="display text-5xl tabular-nums">{value as number}</p>
            <p className="mt-2 text-[13px] text-[#8e8e93]">{tx(locale, label as typeof ui.statCasp)}</p>
          </div>
        ))}
        <p className="col-span-full text-[12px] text-[#6e6e73]">ESMA · {tx(locale, ui.snapshot)} {register.downloadedAt}</p>
      </section>

      {/* GLOBE */}
      <section id="map" className="mt-24 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="kicker">{tx(locale, scoreCopy.title)}</p>
            <h2 className="display mt-3 text-6xl">{tx(locale, ui.mapTitle)}</h2>
            <p className="lede mt-4">{tx(locale, ui.mapHint)}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr]">
          <div className="-mx-4 min-w-0 sm:mx-0">
            <Globe locale={locale} code={code} onSelect={onSelect} onUncovered={onUncovered} height={typeof window !== 'undefined' && window.innerWidth < 640 ? 500 : 620} />
          </div>
          <aside className="hidden min-w-0 border-l border-white/[0.08] pl-8 lg:block" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={uncovered ?? code} initial={reduce ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -12 }} transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}>
                {panel}
              </motion.div>
            </AnimatePresence>
          </aside>
          {/* Phone: compact row that opens the sheet */}
          <button type="button" onClick={() => setSheet(true)} className="hairline flex items-center gap-4 pt-4 text-left lg:hidden">
            <span className="display text-4xl" style={{ color: heat(scoreByCode[country.code].score) }}>{scoreByCode[country.code].score}%</span>
            <span className="flex-1">
              <span className="block text-[17px] font-semibold">{tx(locale, country.name)}</span>
              <span className="block text-[13px] text-[#8e8e93]">{tx(locale, ui.keyFacts)} ↑</span>
            </span>
          </button>
        </div>
        <BottomSheet open={sheet} onClose={() => setSheet(false)} label={uncovered ?? tx(locale, country.name)}>
          {panel}
        </BottomSheet>
      </section>

      {/* COUNTDOWN + REGIONS */}
      <section className="mt-24 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {upcoming ? (
          <div className="hairline pt-8">
            <p className="kicker kicker-warn">{tx(locale, ui.countdownEyebrow)}</p>
            <p className="display mt-4 text-5xl tabular-nums">{upcoming.date}</p>
            <p className="mt-3 text-lg font-medium">{tx(locale, upcoming.title)}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{tx(locale, upcoming.means)}</p>
          </div>
        ) : null}
        <div className="hairline pt-8">
          <div className="flex items-baseline justify-between gap-3">
            <p className="kicker kicker-reg">{tx(locale, scoreCopy.regions)}</p>
            <Link href={'/' + locale + '/scores'} className="text-[13px] font-medium text-[#8fb0f5] hover:underline">{tx(locale, scoreCopy.method)} →</Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-5">
            {[...regionScores, worldRegion].map((r) => (
              <div key={r.id} className="flex flex-col items-center text-center">
                <Gauge value={r.score} size={92} label={tx(locale, r.label) + ': ' + r.score + '%'} />
                <p className="mt-1 text-[13px] font-semibold">{tx(locale, r.label)}</p>
                <p className="text-[11px] text-[#6e6e73]">{tx(locale, scoreCopy.confidence)} {tx(locale, scoreCopy.levels[r.level]).toLowerCase()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RANKING with sliding tabs */}
      <section className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="kicker">{tx(locale, scoreCopy.ranking)}</p>
            <h2 className="display mt-3 text-5xl">{tx(locale, scoreCopy.title)}</h2>
            <p className="mt-3 max-w-xl text-[#a1a1aa]">{tx(locale, scoreCopy.tagline)}</p>
          </div>
          <Segmented label={tx(locale, scoreCopy.ranking)} value={area} onChange={setArea} items={[{ value: 'europe', label: tx(locale, ui.tabEurope) }, { value: 'world', label: tx(locale, ui.tabWorld) }]} />
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.ol key={area} className="mt-8 grid gap-x-12 sm:grid-cols-2" initial={reduce ? false : { opacity: 0, x: area === 'world' ? 24 : -24 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: area === 'world' ? -24 : 24 }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
            {ranking.slice(0, 8).map((s, i) => {
              const c = countries.find((x) => x.code === s.code)!;
              return (
                <li key={s.code} className="hairline">
                  <button type="button" onClick={() => jump(s.code)} className="flex w-full items-center gap-4 py-4 text-left">
                    <span className="w-6 text-[13px] tabular-nums text-[#6e6e73]">{i + 1}</span>
                    <span className="flex-1">
                      <span className="block font-semibold">{tx(locale, c.name)}</span>
                      <ScoreBar value={s.score} className="mt-2" />
                    </span>
                    <span className="display text-2xl tabular-nums" style={{ color: heat(s.score) }}>{s.score}%</span>
                  </button>
                </li>
              );
            })}
          </motion.ol>
        </AnimatePresence>
        <div className="mt-6"><Link href={'/' + locale + '/scores'} className="btn btn-ghost">{tx(locale, ui.ctaScores)} →</Link></div>
      </section>

      {/* MODULES — swipeable row on phones, clean list on desktop */}
      <section className="mt-24">
        <p className="kicker kicker-reg">{tx(locale, ui.navLearn)}</p>
        <h2 className="display mt-3 text-5xl">{tx(locale, ui.learnAll)}</h2>
        <div className="no-scrollbar snap-x-mandatory -mx-4 mt-8 flex gap-8 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-12 sm:gap-y-0 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {explainers.map((item, index) => (
            <Link key={item.slug} href={'/' + locale + '/learn/' + item.slug} className="snap-start group block w-[78%] shrink-0 border-t border-white/[0.08] py-6 sm:w-auto">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8fb0f5]">{String(index + 1).padStart(2, '0')} · {tx(locale, item.eyebrow)}</p>
              <p className="display mt-3 text-2xl transition-colors group-hover:text-[#f7931a]">{tx(locale, item.title)}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{tx(locale, item.analogy)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
