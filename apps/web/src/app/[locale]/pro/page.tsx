import { guides, isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  return (
    <div>
      <h1 className="display text-6xl">{tx(safe, ui.proTitle)}</h1>
      <p className="mt-3 max-w-2xl text-[#d9d1c5]">{tx(safe, ui.proHint)}</p>
      <ul className="mt-6 grid gap-3">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link className="panel block rounded-2xl p-4" href={`/${safe}/pro/${guide.slug}`}>
              <span className="display text-3xl">{tx(safe, guide.title)}</span>
              <span className="mt-2 block text-sm text-[#d9d1c5]">{tx(safe, guide.lede)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
