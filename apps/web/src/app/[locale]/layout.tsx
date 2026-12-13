import { isLocale, locales, tx, ui, type Locale } from '@cryptoclarity/content';
import { SiteFrame } from '@/components/frame';
import { Lang } from '@/components/lang';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, ui.homeTitle);
  return {
    title: { absolute: title },
    description: tx(safe, ui.heroSub),
    alternates: { languages: Object.fromEntries(locales.map((code) => [code, `/${code}`])) },
    openGraph: { images: [`/og?title=${encodeURIComponent(tx(safe, ui.homeTitle).replace('CryptoCompass — ', ''))}&kicker=CryptoCompass`] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <Lang locale={locale} />
      <SiteFrame locale={locale as Locale}>{children}</SiteFrame>
    </>
  );
}
