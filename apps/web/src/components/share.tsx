import { tx, ui, type Locale } from '@cryptoclarity/content';
import { siteUrl } from '@/lib/site-url';

export function xIntent(text: string, path: string): string {
  const params = new URLSearchParams({ text, url: `${siteUrl}${path}` });
  return `https://x.com/intent/post?${params.toString()}`;
}

export function ShareX({ locale, text, path }: { locale: Locale; text: string; path: string }) {
  return (
    <a
      href={xIntent(`${text} · CryptoCompass`, path)}
      target="_blank"
      rel="noreferrer"
      className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[rgba(247,147,26,0.45)] px-4 text-sm text-[#f7931a] hover:bg-[#f7931a] hover:text-black"
    >
      <span aria-hidden="true" className="font-bold">𝕏</span> {tx(locale, ui.shareX)}
    </a>
  );
}
