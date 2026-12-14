import { countries, countryByCode, isLocale, scoreByCode, tx, type Locale } from '@cryptoclarity/content';
import { ScoreCard } from '@/components/score';
import { CountryFacts } from '@/components/blocks';
import { SetMine } from '@/components/my-country';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return ['en', 'nl', 'fr', 'de'].flatMap((locale) => countries.map((country) => ({ locale, code: country.code.toLowerCase() })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; code: string }> }): Promise<Metadata> {
  const { locale, code } = await params;
  const country = countryByCode[code.toUpperCase()];
  const safe = isLocale(locale) ? locale : 'en';
  const title = country ? tx(safe, country.name) : 'CryptoCompass';
  return { title, openGraph: { images: [`/og?title=${encodeURIComponent(title)}`] } };
}

export default async function Page({ params }: { params: Promise<{ locale: string; code: string }> }) {
  const { locale, code } = await params;
  if (!isLocale(locale)) notFound();
  const country = countryByCode[code.toUpperCase()];
  if (!country) notFound();
  const safe = locale as Locale;
  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="min-w-0 lg:sticky lg:top-32 lg:self-start"><ScoreCard locale={safe} score={scoreByCode[country.code]} title={tx(safe, country.name)} /><div className="mt-3"><SetMine locale={safe} code={country.code} /></div></div>
      <CountryFacts locale={safe} country={country} />
    </div>
  );
}
