import { explainers, isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  return (
    <div>
      <h1 className="display text-6xl">{tx(safe, ui.navLearn)}</h1>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {explainers.map((item) => (
          <li key={item.slug}>
            <Link className="panel block rounded-2xl p-4" href={`/${safe}/learn/${item.slug}`}>
              <span className="text-xs uppercase tracking-[0.16em] text-[#f7931a]">{tx(safe, item.eyebrow)}</span>
              <span className="display mt-2 block text-3xl">{tx(safe, item.title)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
