import { isLocale, type Locale } from '@cryptoclarity/content';
import { HomeView } from '@/components/home-view';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomeView locale={locale as Locale} />;
}
