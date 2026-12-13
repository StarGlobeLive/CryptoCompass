import { dictCategories, dictionary, isLocale, termBySlug, tx, type Locale } from '@cryptoclarity/content';
import { TermView } from '@/components/dictionary';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return ['en', 'nl', 'fr', 'de'].flatMap((locale) => dictionary.map((entry) => ({ locale, slug: entry.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const entry = termBySlug(slug);
  if (!entry) return { title: 'CryptoCompass' };
  const title = tx(safe, entry.term);
  const description = tx(safe, entry.simple);
  const kicker = tx(safe, dictCategories.find((c) => c.id === entry.category)!.label);
  const image = `/og?title=${encodeURIComponent(title)}&kicker=${encodeURIComponent(kicker)}`;
  return {
    title,
    description,
    alternates: { languages: Object.fromEntries(['en', 'nl', 'fr', 'de'].map((l) => [l, `/${l}/dictionary/${slug}`])) },
    openGraph: { title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !termBySlug(slug)) notFound();
  return <TermView locale={locale as Locale} slug={slug} />;
}
