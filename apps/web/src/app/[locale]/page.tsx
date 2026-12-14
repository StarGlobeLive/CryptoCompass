import { dictionary, isLocale, locales, type Locale } from '@cryptoclarity/content';
import { register, registerCounts } from '@cryptoclarity/content/register';
import type { Metadata } from 'next';
import { HomeView } from '@/components/home-view';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: { canonical: '/' + locale, languages: Object.fromEntries(locales.map((code) => [code, '/' + code])) } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomeView locale={locale as Locale} stats={{ casps: registerCounts.casps, flagged: register.nonCompliant.length, terms: dictionary.length, snapshot: register.downloadedAt }} />;
}
