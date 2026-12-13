import { guideBySlug, guides, isLocale, tx, ui, type Locale } from '@cryptoclarity/content';
import { Disclaimer, Sources } from '@/components/blocks';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return ['en', 'nl', 'fr', 'de'].flatMap((locale) => guides.map((guide) => ({ locale, slug: guide.slug })));
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  const safe = locale as Locale;
  return (
    <article>
      <h1 className="display text-5xl">{tx(safe, guide.title)}</h1>
      <p className="mt-4 max-w-3xl text-lg">{tx(safe, guide.lede)}</p>
      {guide.sections.map((section) => (
        <section key={section.heading.en} className="mt-6">
          <h2 className="text-xl text-[#f7931a]">{tx(safe, section.heading)}</h2>
          <p className="mt-2 max-w-3xl leading-relaxed">{tx(safe, section.body)}</p>
        </section>
      ))}
      <Sources locale={safe} sources={guide.sources} />
      <Disclaimer locale={safe} />
      <p className="mt-4 text-sm text-[#b7b0a4]">{tx(safe, ui.proHint)}</p>
    </article>
  );
}
