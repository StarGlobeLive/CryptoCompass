import { explainers, explainerBySlug, isLocale, tx, type Locale } from '@cryptoclarity/content';
import { ExplainerView } from '@/components/tools';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return ['en', 'nl', 'fr', 'de'].flatMap((locale) => explainers.map((item) => ({ locale, slug: item.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = explainerBySlug(slug);
  const safe = isLocale(locale) ? locale : 'en';
  const title = item ? tx(safe, item.title) : 'CryptoCompass';
  return { title, openGraph: { images: [`/og?title=${encodeURIComponent(title)}`] } };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const item = explainerBySlug(slug);
  if (!item) notFound();
  return <ExplainerView locale={locale as Locale} explainer={item} />;
}
