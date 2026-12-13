import { isLocale, type Locale } from '@cryptoclarity/content';
import { PlatformSearch } from '@/components/tools';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PlatformSearch locale={locale as Locale} />;
}
