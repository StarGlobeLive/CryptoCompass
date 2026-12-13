import { selfCustody, isLocale, tx, type Locale } from '@cryptoclarity/content';
import { GuideView } from '@/components/dictionary';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, selfCustody.title);
  const image = `/og?title=${encodeURIComponent(title)}&kicker=CryptoCompass`;
  return { title, openGraph: { title, images: [image] }, twitter: { card: 'summary_large_image', title, images: [image] } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <GuideView locale={locale as Locale} guide={selfCustody} path={`/${locale}/self-custody`} />;
}
