import { isLocale, timeline, tx, ui, type Locale } from '@cryptoclarity/content';
import { Disclaimer, Sources } from '@/components/blocks';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  const ordered = [...timeline].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div>
      <h1 className="display text-6xl">{tx(safe, ui.newsTitle)}</h1>
      <ol className="mt-8 space-y-4">
        {ordered.map((event) => (
          <li key={event.id} className="panel rounded-3xl p-5">
            <p className="display text-3xl text-[#f7931a]">{event.date}</p>
            <h2 className="mt-2 text-2xl">{tx(safe, event.title)}</h2>
            <p className="mt-2 text-[#c7c7cc]">{tx(safe, event.detail)}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.14em] text-[#f7931a]">{tx(safe, ui.meansTitle)}</p>
            <p className="mt-1">{tx(safe, event.means)}</p>
            <Sources locale={safe} sources={event.sources} />
          </li>
        ))}
      </ol>
      <Disclaimer locale={safe} />
    </div>
  );
}
