import { isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  return (
    <article className="max-w-xl">
      <h1 className="display text-6xl">{tx(safe, ui.newsletterTitle)}</h1>
      <p className="mt-4">{tx(safe, ui.newsletterBody)}</p>
      <form className="mt-6" action="#" method="post">
        <label className="block text-sm" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" disabled className="mt-2 min-h-12 w-full rounded-full border border-[rgba(247,147,26,0.35)] bg-black px-4 opacity-60" placeholder="you@example.com" />
        <button type="button" disabled className="mt-3 min-h-11 rounded-full bg-[#f7931a] px-4 text-black opacity-70">{tx(safe, ui.newsletterButton)}</button>
      </form>
    </article>
  );
}
