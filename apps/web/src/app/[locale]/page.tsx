import { dictionary, isLocale, locales, type Locale } from '@cryptoclarity/content';
import { liveCounts } from '@/lib/register-live';
import type { Metadata } from 'next';
import { HomeView } from '@/components/home-view';
import { notFound } from 'next/navigation';

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: { canonical: '/' + locale, languages: Object.fromEntries(locales.map((code) => [code, '/' + code])), types: { 'application/atom+xml': '/feed.xml?lang=' + locale } } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = await liveCounts();
  return <HomeView locale={locale as Locale} stats={{ casps: c.casps, flagged: c.nonCompliant, terms: dictionary.length, snapshot: c.checkedAt }} />;
}
