import { isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  return (
    <article className="max-w-3xl">
      <h1 className="display text-6xl">{tx(safe, ui.aboutTitle)}</h1>
      <p className="mt-4 text-lg leading-relaxed">{tx(safe, ui.aboutBody)}</p>
      <p className="mt-4 text-[#d9d1c5]">{tx(safe, ui.disclaimerLong)}</p>
    </article>
  );
}
