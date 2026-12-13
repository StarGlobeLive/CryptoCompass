import { glossary, isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  return (
    <div>
      <h1 className="display text-6xl">{tx(safe, ui.glossaryTitle)}</h1>
      <dl className="mt-6 space-y-4">
        {glossary.map((entry) => (
          <div key={entry.id} className="panel rounded-2xl p-4">
            <dt className="display text-3xl">{tx(safe, entry.term)}</dt>
            <dd className="mt-2">{tx(safe, entry.simple)}</dd>
            <dd className="mt-2 text-sm text-[#b7b0a4]"><span className="text-[#f7931a]">Pro. </span>{tx(safe, entry.pro)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
