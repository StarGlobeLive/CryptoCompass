import { compareTax, decodeSatsTax, isLocale, locales, satsTaxCopy, tx, type Locale, type SatsTaxInput } from '@cryptoclarity/content';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SatsTax } from '@/components/sats-tax';

const DEFAULT: SatsTaxInput = { sats: 10_000_000, buyEur: 3000, buyDate: '2024-03-01', sellEur: 9000, sellDate: '2026-09-01' };
type P = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export async function generateMetadata({ params, searchParams }: P): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, satsTaxCopy.title);
  const t = one((await searchParams).t);
  const input = decodeSatsTax(t);
  let kicker = 'Illustrative · not tax advice';
  let ogTitle = title;
  if (input) {
    const ok = compareTax(input).rows.flatMap((r) => (r.result.status === 'ok' && r.result.taxEur !== null ? [r.result.taxEur] : []));
    if (ok.length) {
      const f = (n: number) => '€' + Math.round(n).toLocaleString('en-US');
      ogTitle = input.sats.toLocaleString('en-US') + ' sats: tax ' + f(Math.min(...ok)) + ' to ' + f(Math.max(...ok)) + ' across ' + ok.length + ' countries';
      kicker = 'Illustrative · not tax advice · official sources';
    }
  }
  const image = '/og?title=' + encodeURIComponent(ogTitle) + '&kicker=' + encodeURIComponent(kicker);
  return {
    title,
    description: tx(safe, satsTaxCopy.lede),
    alternates: { canonical: '/' + safe + '/sats-tax', languages: Object.fromEntries(locales.map((l) => [l, '/' + l + '/sats-tax'])) },
    openGraph: { title: ogTitle, images: [image] },
    twitter: { card: 'summary_large_image', title: ogTitle, images: [image] },
  };
}

export default async function Page({ params, searchParams }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const sp = await searchParams;
  const initial = decodeSatsTax(one(sp.t)) ?? DEFAULT;
  return <SatsTax locale={locale as Locale} initial={initial} highlight={one(sp.c)?.toUpperCase()} />;
}
