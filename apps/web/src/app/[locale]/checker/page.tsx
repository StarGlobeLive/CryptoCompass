import { isLocale, type Locale } from '@cryptoclarity/content';
import { Checker } from '@/components/tools';
import { notFound } from 'next/navigation';

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ r?: string }>;
}) {
  const { locale } = await params;
  const { r } = await searchParams;
  if (!isLocale(locale)) notFound();
  return <Checker locale={locale as Locale} initial={r} />;
}
