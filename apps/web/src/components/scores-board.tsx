'use client';

import { countries, europeRanking, regionScores, scoreCopy, scoreRanking, tx, ui, worldRanking, worldRegion, type Locale } from '@cryptoclarity/content';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ConfidenceBadge, Gauge, ScoreBar, ScorePill, SubBars } from './score';
import { Segmented } from './segmented';

type Tab = 'europe' | 'world' | 'all';
const order: Tab[] = ['europe', 'world', 'all'];

export function ScoresBoard({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>('europe');
  const [prev, setPrev] = useState<Tab>('europe');
  const [instant, setInstant] = useState(false);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab');
    if (t !== 'world' && t !== 'all') return;
    const id = requestAnimationFrame(() => {
      setInstant(true);
      setTab(t);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const change = (t: Tab) => {
    setInstant(false);
    setPrev(tab);
    setTab(t);
    const url = new URL(window.location.href);
    if (t === 'europe') url.searchParams.delete('tab');
    else url.searchParams.set('tab', t);
    window.history.replaceState(null, '', url);
  };
  const dir = order.indexOf(tab) >= order.indexOf(prev) ? 1 : -1;
  const list = tab === 'europe' ? europeRanking : tab === 'world' ? worldRanking : scoreRanking;
  const regions = tab === 'europe' ? regionScores : tab === 'world' ? [worldRegion] : [...regionScores, worldRegion];

  return (
    <div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <Segmented label={tx(locale, scoreCopy.ranking)} value={tab} onChange={change} items={[{ value: 'europe', label: tx(locale, ui.tabEurope) }, { value: 'world', label: tx(locale, ui.tabWorld) }, { value: 'all', label: tx(locale, ui.tabAll) }]} />
        <span className="text-[13px] text-[#8e8e93] tabular-nums">{list.length}</span>
      </div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={tab} initial={reduce || instant ? false : { opacity: 0, x: 28 * dir }} animate={{ opacity: 1, x: 0 }} exit={reduce || instant ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -28 * dir }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
          {tab === 'world' ? <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-[#a1a1aa]">{tx(locale, ui.worldNote)}</p> : null}
          <section className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
            {regions.map((r) => (
              <div key={r.id} className="flex flex-col items-center text-center">
                <Gauge value={r.score} size={124} label={tx(locale, r.label) + ': ' + r.score + '%'} />
                <p className="display mt-1 text-lg">{tx(locale, r.label)}</p>
                <div className="mt-2"><ConfidenceBadge locale={locale} level={r.level} confidence={r.confidence} /></div>
              </div>
            ))}
          </section>
          <ol className="mt-12">
            {list.map((s, i) => {
              const c = countries.find((x) => x.code === s.code)!;
              return (
                <li key={s.code}>
                  <details className="panel group">
                    <summary className="flex cursor-pointer list-none items-center gap-3 py-4 sm:gap-5">
                      <span className="w-7 text-[13px] tabular-nums text-[#86868b]">{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[17px] font-semibold">{tx(locale, c.name)}</span>
                        <ScoreBar value={s.score} className="mt-2 max-w-md" />
                      </span>
                      <span className="hidden md:block"><ConfidenceBadge locale={locale} level={s.level} confidence={s.confidence} /></span>
                      <ScorePill value={s.score} />
                      <span aria-hidden="true" className="text-[#86868b] transition-transform duration-300 group-open:rotate-90">›</span>
                    </summary>
                    <div className="grid gap-6 pb-6 pl-10 md:grid-cols-[1fr_auto]">
                      <SubBars locale={locale} score={s} />
                      <div className="flex flex-col items-start gap-3 md:items-end">
                        <span className="md:hidden"><ConfidenceBadge locale={locale} level={s.level} confidence={s.confidence} /></span>
                        <Link href={'/' + locale + '/countries/' + s.code.toLowerCase()} className="btn btn-ghost">{tx(locale, ui.openDetails)} →</Link>
                        <Link href={'/' + locale + '?c=' + s.code + '#map'} className="text-[13px] font-medium text-[#8fb0f5] hover:underline">◎ {tx(locale, ui.mapTitle)}</Link>
                      </div>
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
