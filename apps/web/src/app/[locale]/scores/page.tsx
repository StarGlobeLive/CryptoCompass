import { countries, isLocale, regionScores, scoreCopy, scoreExplain, scoreKeys, scoreLabels, scoreRanking, scoreWeights, tx, type Locale } from '@cryptoclarity/content';
import { Disclaimer } from '@/components/blocks';
import { ConfidenceBadge, Gauge, SubBars, heat } from '@/components/score';
import { ShareX } from '@/components/share';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, scoreCopy.title);
  const image = `/og?title=${encodeURIComponent(title)}&kicker=${encodeURIComponent(tx(safe, scoreCopy.ranking))}`;
  return { title, description: tx(safe, scoreCopy.tagline), openGraph: { title, images: [image] }, twitter: { card: 'summary_large_image', title, images: [image] } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  return (
    <div>
      <p className="kicker">{tx(locale, scoreCopy.ranking)} · 32</p>
      <h1 className="display mt-4 text-[clamp(1.55rem,7.2vw,4.4rem)]">
        <span className="holo-text">{tx(locale, scoreCopy.title)}</span>
      </h1>
      <p className="mt-5 max-w-2xl text-xl text-[#d9d1c5]">{tx(locale, scoreCopy.tagline)}</p>
      <p className="mono mt-4 inline-block rounded-xl border border-[rgba(255,155,107,0.45)] bg-[rgba(255,155,107,0.08)] px-4 py-2.5 text-xs leading-relaxed text-[#ffc7a8]">⚠ {tx(locale, scoreCopy.note)}</p>

      <section className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {regionScores.map((r) => (
          <div key={r.id} className="panel hud flex flex-col items-center rounded-3xl p-5 text-center">
            <Gauge value={r.score} size={140} label={`${tx(locale, r.label)}: ${r.score}%`} />
            <p className="display mt-2 text-xl">{tx(locale, r.label)}</p>
            <div className="mt-2"><ConfidenceBadge locale={locale} level={r.level} confidence={r.confidence} /></div>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="display text-4xl">{tx(locale, scoreCopy.ranking)}</h2>
        <ol className="mt-6 space-y-2">
          {scoreRanking.map((s, i) => {
            const c = countries.find((x) => x.code === s.code)!;
            return (
              <li key={s.code}>
                <details className="panel group rounded-2xl">
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 sm:gap-5 sm:px-5">
                    <span className="mono w-8 text-sm text-[#5ef2e6]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mono hidden w-8 text-xs text-[#7d766c] sm:block">{s.code}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold sm:text-lg">{tx(locale, c.name)}</span>
                      <span className="mt-2 block h-1.5 rounded-full bg-[rgba(247,147,26,0.08)]">
                        <span className="block h-full rounded-full" style={{ width: `${s.score}%`, background: `linear-gradient(90deg, #5a2a06, ${heat(s.score)})`, boxShadow: `0 0 12px ${heat(s.score)}` }} />
                      </span>
                    </span>
                    <span className="hidden md:block"><ConfidenceBadge locale={locale} level={s.level} confidence={s.confidence} /></span>
                    <span className="mono w-16 text-right text-2xl font-bold sm:text-3xl" style={{ color: heat(s.score) }}>{s.score}%</span>
                    <span aria-hidden="true" className="text-[#7d766c] transition-transform group-open:rotate-90">›</span>
                  </summary>
                  <div className="grid gap-5 border-t border-[rgba(247,147,26,0.12)] px-4 py-5 sm:px-5 md:grid-cols-[1fr_auto]">
                    <SubBars locale={locale} score={s} />
                    <div className="flex flex-col items-start gap-3 md:items-end">
                      <span className="md:hidden"><ConfidenceBadge locale={locale} level={s.level} confidence={s.confidence} /></span>
                      <Link href={`/${locale}/countries/${s.code.toLowerCase()}`} className="btn btn-ghost">{c.code} →</Link>
                      <Link href={`/${locale}?c=${s.code}#map`} className="mono text-xs uppercase tracking-[0.14em] text-[#f7931a] hover:underline">⌖ Map</Link>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="display text-4xl">{tx(locale, scoreCopy.method)}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-[#d9d1c5]">{tx(locale, scoreCopy.methodBody)}</p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {scoreKeys.map((key) => (
            <article key={key} className="panel rounded-2xl p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="display text-xl">{tx(locale, scoreLabels[key])}</h3>
                <span className="mono text-2xl font-bold text-[#f7931a]">{Math.round(scoreWeights[key] * 100)}%</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#bdb5a9]">{tx(locale, scoreExplain[key])}</p>
            </article>
          ))}
        </div>
        <pre className="mono panel mt-4 overflow-x-auto rounded-2xl p-5 text-xs leading-6 text-[#5ef2e6]">{`score      = Σ weight × value        (unknown → 50)
confidence = Σ weight × certainty    (verified 1 · partial 0.5 · unknown 0)
level      = high ≥ 80% · medium ≥ 55% · low`}</pre>
      </section>
      <ShareX locale={locale} text={tx(locale, scoreCopy.title) + ' — ' + tx(locale, scoreCopy.tagline)} path={`/${locale}/scores`} />
      <Disclaimer locale={locale} />
    </div>
  );
}
