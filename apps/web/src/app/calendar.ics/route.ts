import { buildIcs, isLocale, type Locale } from '@cryptoclarity/content';
import { siteUrl } from '@/lib/site-url';

export function GET(request: Request) {
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') ?? 'en';
  const locale: Locale = isLocale(lang) ? (lang as Locale) : 'en';
  const id = url.searchParams.get('id') ?? undefined;
  const body = buildIcs(locale, siteUrl, { id });
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="cryptocompass-' + (id ?? 'key-dates') + '.ics"',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
