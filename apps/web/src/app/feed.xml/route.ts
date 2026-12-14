import { changeHistory, changesCopy, fill, isLocale, kindCopy, timeline, tx, type ChangeEntry, type Locale } from '@cryptoclarity/content';
import { liveRegister } from '@/lib/register-live';
import { siteUrl } from '@/lib/site-url';

export const revalidate = 86400;

const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function groupByDate(entries: ChangeEntry[]) {
  const m = new Map<string, ChangeEntry[]>();
  for (const e of entries) m.set(e.date, [...(m.get(e.date) ?? []), e]);
  return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
}

export async function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get('lang') ?? 'en';
  const locale: Locale = isLocale(lang) ? (lang as Locale) : 'en';
  const live = await liveRegister();
  const page = siteUrl + '/' + locale + '/changes';
  const items: { id: string; title: string; updated: string; link: string; html: string }[] = [];

  for (const [date, list] of groupByDate([...live.pending, ...changeHistory.entries])) {
    const kinds = new Map<string, number>();
    for (const e of list) kinds.set(e.kind, (kinds.get(e.kind) ?? 0) + 1);
    const title = date + ': ' + [...kinds.entries()].map(([k, n]) => n + ' × ' + tx(locale, kindCopy[k as ChangeEntry['kind']])).join(', ');
    const html = '<ul>' + list.slice(0, 60).map((e) => '<li><b>' + x(tx(locale, kindCopy[e.kind])) + '</b>: ' + x(e.name) + (e.home ? ' (' + e.home + ')' : '') + (e.detail ? ' ' + x(e.detail) : '') + '</li>').join('') + '</ul>' + (list.length > 60 ? '<p>' + x(fill(locale, changesCopy.more, { n: list.length - 60 })) + '</p>' : '');
    items.push({ id: 'tag:cryptocompass-eu.vercel.app,2026:changes-' + date, title, updated: date + 'T12:00:00Z', link: page + '#d-' + date, html });
  }
  const b = changeHistory.baseline;
  items.push({ id: 'tag:cryptocompass-eu.vercel.app,2026:baseline-' + b.date, title: b.date + ': ' + tx(locale, kindCopy.baseline), updated: b.date + 'T12:00:00Z', link: page, html: '<p>' + x(fill(locale, changesCopy.baseline, { date: b.date, casps: b.counts.casps, ncasp: b.counts.nonCompliant, issuers: b.counts.issuers, wp: b.counts.whitePapers })) + '</p>' });
  for (const e of timeline) {
    items.push({ id: 'tag:cryptocompass-eu.vercel.app,2026:date-' + e.id, title: e.date + ': ' + tx(locale, e.title), updated: e.date + 'T09:00:00Z', link: siteUrl + '/' + locale + '/news', html: '<p>' + x(tx(locale, e.means)) + '</p><p>' + e.sources.map((s) => '<a href="' + x(s.url) + '">' + x(s.label) + '</a>').join(' · ') + '</p>' });
  }
  const today = new Date().toISOString();
  const shown = items.filter((i) => i.updated <= today).sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 80);
  const xml = '<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="' + locale + '">\n<title>CryptoCompass: ' + x(tx(locale, changesCopy.title)) + '</title>\n<subtitle>' + x(tx(locale, changesCopy.lede)) + '</subtitle>\n<link rel="self" href="' + siteUrl + '/feed.xml?lang=' + locale + '"/>\n<link rel="alternate" href="' + page + '"/>\n<id>' + siteUrl + '/feed.xml?lang=' + locale + '</id>\n<updated>' + (shown[0]?.updated ?? today) + '</updated>\n<author><name>CryptoCompass</name></author>\n' +
    shown.map((i) => '<entry><title>' + x(i.title) + '</title><id>' + x(i.id) + '</id><updated>' + i.updated + '</updated><link href="' + x(i.link) + '"/><content type="html">' + x(i.html) + '</content></entry>').join('\n') + '\n</feed>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } });
}
