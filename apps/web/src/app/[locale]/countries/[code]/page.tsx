import { countries, countryByCode, isLocale, tx, type Locale } from '@cryptoclarity/content';
import { CountryFacts } from '@/components/blocks';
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
  return <CountryFacts locale={locale as Locale} country={country} />;
}
