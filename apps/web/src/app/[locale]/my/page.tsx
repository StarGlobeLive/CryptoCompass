import { isLocale, locales, myCopy, tx, type Locale } from '@cryptoclarity/content';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MyDashboard } from '@/components/my-country';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, myCopy.nav);
  return { title, description: tx(safe, myCopy.hint), alternates: { canonical: '/' + safe + '/my', languages: Object.fromEntries(locales.map((l) => [l, '/' + l + '/my'])) }, openGraph: { title, images: ['/og?title=' + encodeURIComponent(title) + '&kicker=CryptoCompass'] } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <MyDashboard locale={locale as Locale} />;
}
