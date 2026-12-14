'use client';

import { MyStrip } from './my-country';
import { countries, europeRanking, explainers, nextKeyDate, regionScores, scoreByCode, scoreCopy, tx, ui, worldRanking, worldRegion, type Country, type Locale } from '@cryptoclarity/content';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { ConfidenceBadge, Gauge, ScorePill, SubBars } from './score';
import { Segmented } from './segmented';
import { BottomSheet } from './sheet';
import { HeroTicker, useTicker } from './ticker';

const Globe = dynamic(() => import('./globe'), {
  ssr: false,
  loading: () => <div className="h-[540px] sm:h-[760px]" />,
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
      <p className="mt-5 text-[12px] leading-snug text-[#86868b]">{tx(locale, scoreCopy.note)}</p>
    </div>
  );
}

function LivePill({ locale }: { locale: Locale }) {
  const { quote } = useTicker();
  return (
    <a href="#live" className="pill-announce">
      <span className="live-dot" />
      <span className="font-medium text-white">{tx(locale, ui.tickerLive)}</span>
      <span className="h-3 w-px bg-white/15" />
      <span className="tabular-nums">
        BTC {quote ? '€' + Math.round(quote.eur).toLocaleString(locale) : '—'}
        {quote && quote.change24h !== null ? <span className="ml-1.5" style={{ color: quote.change24h >= 0 ? '#34d399' : '#ff6b6b' }}>{quote.change24h >= 0 ? '+' : ''}{quote.change24h.toFixed(1)}%</span> : null}
      </span>
      <span aria-hidden="true" className="text-[#86868b]">→</span>
    </a>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const motionProps = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '0px 0px -12% 0px' }, transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] as const } };
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} {...motionProps}>
      {children}
    </motion.div>
  );
}

export type HomeStats = { casps: number; flagged: number; terms: number; snapshot: string };

export function HomeView({ locale, stats }: { locale: Locale; stats: HomeStats }) {
  const reduce = useReducedMotion();
  const [code, setCode] = useState('BE');
  const [sheet, setSheet] = useState(false);
  const [uncovered, setUncovered] = useState<string | null>(null);
  const [area, setArea] = useState<Area>('europe');
  const [wide, setWide] = useState<boolean | null>(null);
  const country = countries.find((item) => item.code === code) ?? countries[0];
  const upcoming = nextKeyDate();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('c')?.toUpperCase();
    if (!param || !countries.some((c) => c.code === param)) return;
    const id = requestAnimationFrame(() => {
      setCode(param);
      if (countries.find((c) => c.code === param)?.area === 'world') setArea('world');
      document.getElementById('map')?.scrollIntoView({ behavior: 'auto' });
    });
    return () => cancelAnimationFrame(id);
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
  const rise = (i: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: reduce ? { duration: 0 } : { delay: 0.08 * i, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] as const } });
  const ranking = area === 'europe' ? europeRanking : worldRanking;
  const s = scoreByCode[country.code];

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
      {/* HERO — Linear/Strike: announcement pill, big centred claim, two CTAs. The globe follows as the product shot (GitHub). */}
      <section className="relative pt-8 text-center sm:pt-20">
        <motion.div {...rise(0)}><LivePill locale={locale} /></motion.div>
        <h1 className="display text-8xl mx-auto mt-7 max-w-5xl">
          <span className="grad-text">{tx(locale, ui.hero1)} {tx(locale, ui.hero2)}</span>
          <br />
          <span className="text-[#f7931a]">{tx(locale, ui.hero3)}</span>
        </h1>
        <p className="lede mx-auto mt-7 max-w-2xl">{tx(locale, ui.heroSub)}</p>
        <motion.div className="mt-9 flex flex-wrap justify-center gap-3" {...rise(3)}>
          <a href="#map" className="btn">{tx(locale, ui.ctaMap)}</a>
          <Link href={'/' + locale + '/scores'} className="btn btn-ghost">{tx(locale, ui.ctaScores)}</Link>
        </motion.div>
        <div className="mt-6 flex justify-center"><MyStrip locale={locale} /></div>
      </section>

      {/* GLOBE — full bleed, halo, floating place card (Apple Maps) */}
      <section id="map" className="relative left-1/2 mt-6 w-screen -translate-x-1/2 scroll-mt-16 sm:mt-10" aria-label={tx(locale, ui.mapTitle)}>
        <div className="hero-glow" />
        <motion.div className="relative mx-auto max-w-[1560px] lg:px-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : { duration: 1.2, delay: 0.3 }}>
          {wide === null ? <div className="h-[540px] sm:h-[760px]" /> : <Globe locale={locale} code={code} onSelect={onSelect} onUncovered={onUncovered} height={wide ? 760 : 540} inset={wide ? 430 : 0} />}
          {wide ? (
            <aside className="surface absolute bottom-[76px] right-6 top-5 w-[400px] overflow-y-auto rounded-[28px] p-7 no-scrollbar" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={uncovered ?? code} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}>
                  {panel}
                </motion.div>
              </AnimatePresence>
            </aside>
          ) : null}
        </motion.div>
        {wide === false ? (
          <div className="px-4">
            <button type="button" onClick={() => setSheet(true)} className="surface mt-4 flex w-full items-center gap-4 rounded-[22px] px-4 py-3.5 text-left">
              <Gauge value={s.score} size={52} label={tx(locale, country.name) + ': ' + s.score + '%'} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[17px] font-semibold">{uncovered ?? tx(locale, country.name)}</span>
                <span className="block truncate text-[13px] text-[#8e8e93]">{uncovered ? tx(locale, ui.notCovered) : country.regulatorName}</span>
              </span>
              <span className="rounded-full bg-white/[0.08] px-3 py-1.5 text-[13px] font-medium">{tx(locale, ui.keyFacts)}</span>
            </button>
          </div>
        ) : null}
        <BottomSheet open={sheet} onClose={() => setSheet(false)} label={uncovered ?? tx(locale, country.name)}>
          {panel}
        </BottomSheet>
      </section>

      {/* LIVE + FIGURES — Robinhood big number, Kraken-style quiet facts */}
      <section id="live" className="mt-24 grid scroll-mt-24 gap-14 border-t border-white/[0.08] pt-12 sm:mt-32 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal><HeroTicker locale={locale} /></Reveal>
        <Reveal delay={0.08} className="grid grid-cols-2 gap-x-8 gap-y-10 self-center">
          {[
            [stats.casps, ui.statCasp],
            [stats.flagged, ui.statNcasp],
            [stats.terms, ui.statTerms],
            [countries.length, ui.statJurisdictions],
          ].map(([value, label], i) => (
            <div key={i}>
              <p className="display text-5xl tabular-nums">{value as number}</p>
              <p className="mt-1.5 text-[14px] text-[#8e8e93]">{tx(locale, label as typeof ui.statCasp)}</p>
            </div>
          ))}
          <p className="col-span-full text-[12px] text-[#86868b]">ESMA · {tx(locale, ui.snapshot)} {stats.snapshot}</p>
        </Reveal>
      </section>

      {/* RANKING — Apple Stocks rows with score pills */}
      <section className="mt-28 sm:mt-40">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display two-tone max-w-3xl text-6xl">
            {tx(locale, scoreCopy.title)}. <span className="tone">{tx(locale, scoreCopy.tagline)}</span>
          </h2>
          <Segmented label={tx(locale, scoreCopy.ranking)} value={area} onChange={setArea} items={[{ value: 'europe', label: tx(locale, ui.tabEurope) }, { value: 'world', label: tx(locale, ui.tabWorld) }]} />
        </Reveal>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.ol key={area} className="mt-10 grid gap-x-14 sm:grid-cols-2" initial={reduce ? false : { opacity: 0, x: area === 'world' ? 24 : -24 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: area === 'world' ? -24 : 24 }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
            {ranking.slice(0, 10).map((r, i) => {
              const c = countries.find((x) => x.code === r.code)!;
              return (
                <li key={r.code} className="border-t border-white/[0.08]">
                  <button type="button" onClick={() => jump(r.code)} className="row-hover -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 px-3 py-4 text-left">
                    <span className="w-5 text-[13px] tabular-nums text-[#86868b]">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[17px] font-semibold tracking-[-0.01em]">{tx(locale, c.name)}</span>
                      <span className="block truncate text-[13px] text-[#8e8e93]">{c.regulatorName}</span>
                    </span>
                    <ScorePill value={r.score} />
                  </button>
                </li>
              );
            })}
          </motion.ol>
        </AnimatePresence>
        <div className="mt-8"><Link href={'/' + locale + '/scores'} className="btn btn-ghost">{tx(locale, ui.ctaScores)} →</Link></div>
      </section>

      {/* REGIONS + NEXT DATE — Fitness rings, one big date */}
      <section className="mt-28 grid gap-16 sm:mt-40 lg:grid-cols-[1.3fr_0.9fr]">
        <Reveal>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="display text-4xl">{tx(locale, scoreCopy.regions)}</h2>
            <Link href={'/' + locale + '/scores'} className="text-[14px] font-medium text-[#8fb0f5] hover:underline">{tx(locale, scoreCopy.method)} →</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-y-10 sm:grid-cols-5">
            {[...regionScores, worldRegion].map((r) => (
              <div key={r.id} className="flex flex-col items-center text-center">
                <Gauge value={r.score} size={104} label={tx(locale, r.label) + ': ' + r.score + '%'} />
                <p className="mt-3 text-[14px] font-semibold">{tx(locale, r.label)}</p>
                <p className="text-[12px] text-[#86868b]">{tx(locale, scoreCopy.confidence)} {tx(locale, scoreCopy.levels[r.level]).toLowerCase()}</p>
              </div>
            ))}
          </div>
        </Reveal>
        {upcoming ? (
          <Reveal delay={0.08} className="lg:border-l lg:border-white/[0.08] lg:pl-12">
            <p className="kicker kicker-warn">{tx(locale, ui.countdownEyebrow)}</p>
            <p className="display mt-5 text-6xl tabular-nums">{upcoming.date}</p>
            <p className="mt-4 text-xl font-medium tracking-[-0.01em]">{tx(locale, upcoming.title)}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{tx(locale, upcoming.means)}</p>
          </Reveal>
        ) : null}
      </section>

      {/* LEARN — Apple-style two-tone heading, typographic rows */}
      <section className="mt-28 sm:mt-40">
        <Reveal>
          <h2 className="display two-tone max-w-3xl text-6xl">{tx(locale, ui.navLearn)}. <span className="tone">{tx(locale, ui.learnAll)}</span></h2>
        </Reveal>
        <div className="no-scrollbar snap-x-mandatory -mx-4 mt-10 flex gap-8 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-14 sm:gap-y-0 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {explainers.map((item, index) => (
            <Link key={item.slug} href={'/' + locale + '/learn/' + item.slug} className="snap-start group block w-[78%] shrink-0 border-t border-white/[0.08] py-7 sm:w-auto">
              <p className="text-[12px] font-medium tabular-nums text-[#86868b]">{String(index + 1).padStart(2, '0')} <span className="ml-2 text-[#8fb0f5]">{tx(locale, item.eyebrow)}</span></p>
              <p className="display mt-3 text-2xl transition-colors group-hover:text-[#f7931a]">{tx(locale, item.title)} <span aria-hidden="true" className="inline-block text-[#86868b] transition-transform group-hover:translate-x-1">→</span></p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{tx(locale, item.analogy)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
