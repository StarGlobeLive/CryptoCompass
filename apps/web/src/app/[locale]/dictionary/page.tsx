import { isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DictionaryBrowser } from '@/components/dictionary';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, ui.dictTitle);
  const image = `/og?title=${encodeURIComponent(title)}&kicker=CryptoCompass`;
  return { title, openGraph: { title, images: [image] }, twitter: { card: 'summary_large_image', title, images: [image] } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DictionaryBrowser locale={locale as Locale} />;
}
