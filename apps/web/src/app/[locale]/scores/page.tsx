import { countries, isLocale, scoreCopy, scoreExplain, scoreKeys, scoreLabels, scoreWeights, tx, type Locale } from '@cryptoclarity/content';
import { Disclaimer } from '@/components/blocks';
import { ScoresBoard } from '@/components/scores-board';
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
      <p className="kicker">{tx(locale, scoreCopy.ranking)} · {countries.length}</p>
      <h1 className="display mt-4 text-6xl">{tx(locale, scoreCopy.title)}</h1>
      <p className="lede mt-5 max-w-2xl">{tx(locale, scoreCopy.tagline)}</p>
      <p className="mt-5 max-w-2xl border-l-2 border-[#f5b041] pl-4 text-[14px] leading-relaxed text-[#ffd38a]">{tx(locale, scoreCopy.note)}</p>

      <ScoresBoard locale={locale} />

      <section className="mt-16">
        <h2 className="display text-4xl">{tx(locale, scoreCopy.method)}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-[#c7c7cc]">{tx(locale, scoreCopy.methodBody)}</p>
        <div className="mt-6 grid gap-x-12 md:grid-cols-2">
          {scoreKeys.map((key) => (
            <article key={key} className="panel py-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="display text-xl">{tx(locale, scoreLabels[key])}</h3>
                <span className="display text-2xl text-[#8fb0f5]">{Math.round(scoreWeights[key] * 100)}%</span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#a1a1aa]">{tx(locale, scoreExplain[key])}</p>
            </article>
          ))}
        </div>
        <pre className="mono hairline mt-4 overflow-x-auto pt-5 text-xs leading-6 text-[#8fb0f5]">{`score      = Σ weight × value        (unknown → 50)
confidence = Σ weight × certainty    (verified 1 · partial 0.5 · unknown 0)
level      = high ≥ 80% · medium ≥ 55% · low`}</pre>
      </section>
      <ShareX locale={locale} text={tx(locale, scoreCopy.title) + ' — ' + tx(locale, scoreCopy.tagline)} path={`/${locale}/scores`} />
      <Disclaimer locale={locale} />
    </div>
  );
}
