import { tx } from './locale';
import { timeline } from './timeline';
import type { Locale, TimelineEvent } from './types';

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
function fold(line: string) {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 73) {
    out.push(rest.slice(0, 73));
    rest = ' ' + rest.slice(73);
  }
  out.push(rest);
  return out.join('\r\n');
}
const ymd = (iso: string) => iso.replace(/-/g, '');
function nextDay(iso: string) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Upcoming sourced key dates (or one by id) as an iCalendar file. All-day events, source links in the description. */
export function buildIcs(locale: Locale, base: string, opts: { id?: string; today?: string } = {}) {
  const today = opts.today ?? new Date().toISOString().slice(0, 10);
  const events: TimelineEvent[] = opts.id ? timeline.filter((e) => e.id === opts.id) : timeline.filter((e) => e.date >= today);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CryptoCompass//Key dates//' + locale.toUpperCase(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:CryptoCompass key dates'];
  for (const e of events) {
    const desc = tx(locale, e.means) + '\n\n' + tx(locale, e.detail) + '\n\n' + e.sources.map((s) => s.label + ': ' + s.url).join('\n') + '\n\nCryptoCompass: ' + base + '/' + locale + '/news';
    lines.push(
      'BEGIN:VEVENT',
      'UID:' + e.id + '@cryptocompass',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + ymd(e.date),
      'DTEND;VALUE=DATE:' + ymd(nextDay(e.date)),
      fold('SUMMARY:' + esc(tx(locale, e.title))),
      fold('DESCRIPTION:' + esc(desc)),
      'URL:' + (e.sources[0]?.url ?? base),
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'TRIGGER:-P7D',
      'ACTION:DISPLAY',
      fold('DESCRIPTION:' + esc(tx(locale, e.title))),
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n') + '\r\n';
}
