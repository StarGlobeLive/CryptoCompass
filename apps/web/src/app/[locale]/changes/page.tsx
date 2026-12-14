import { L, alertsCopy, changeHistory, changesCopy, fill, isLocale, kindCopy, locales, registerCountsOf, tx, ui, type ChangeEntry, type Locale } from '@cryptoclarity/content';
import { ESMA_SOURCE } from '@cryptoclarity/content/register-parse';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlertsBox } from '@/components/alerts';
import { liveRegister } from '@/lib/register-live';

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safe = isLocale(locale) ? locale : 'en';
  const title = tx(safe, changesCopy.title);
  const image = '/og?title=' + encodeURIComponent(title) + '&kicker=' + encodeURIComponent('MiCA register');
  return {
    title,
    description: tx(safe, changesCopy.lede),
    alternates: { canonical: '/' + safe + '/changes', languages: Object.fromEntries(locales.map((l) => [l, '/' + l + '/changes'])), types: { 'application/atom+xml': '/feed.xml?lang=' + safe } },
    openGraph: { title, images: [image] },
    twitter: { card: 'summary_large_image', title, images: [image] },
  };
}

const LIMIT = 40;
const countLabels = {
  casps: L('Licensed CASPs', 'Vergunde CASP’s', 'PSCA agréés', 'Zugelassene CASPs'),
  ncasp: L('Flagged firms', 'Gemelde bedrijven', 'Entreprises signalées', 'Gemeldete Firmen'),
  issuers: L('Stablecoin issuers', 'Stablecoin-uitgevers', 'Émetteurs de stablecoins', 'Stablecoin-Emittenten'),
  wp: L('White papers', 'Whitepapers', 'Livres blancs', 'Whitepaper'),
};

function Day({ locale, date, list, live }: { locale: Locale; date: string; list: ChangeEntry[]; live?: boolean }) {
  const kinds = [...new Set(list.map((e) => e.kind))];
  return (
    <section id={'d-' + date} className="scroll-mt-24 border-t border-white/[0.08] py-6">
      <h2 className="display text-2xl">
        {new Date(date + 'T12:00:00Z').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
        {live ? <span className="ml-3 align-middle text-xs font-medium uppercase tracking-[0.14em] text-[#f7931a]">{tx(locale, changesCopy.live)}</span> : null}
      </h2>
      {kinds.map((k) => {
        const rows = list.filter((e) => e.kind === k);
        return (
          <div key={k} className="mt-4">
            <h3 className="text-sm font-semibold text-[#e5e5ea]">{tx(locale, kindCopy[k])} <span className="text-[#86868b]">· {rows.length}</span></h3>
            <ul className="mt-2 divide-y divide-white/[0.06]">
              {rows.slice(0, LIMIT).map((e) => (
                <li key={e.id} className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2 text-[15px]">
                  <span className="min-w-0 break-words">
                    {e.url ? <a href={e.url} rel="noreferrer nofollow" className="hover:text-[#f7931a]">{e.name}</a> : e.name}
                    {e.home ? <span className="text-[#86868b]"> · {e.home}</span> : null}
                    {e.detail ? <span className="text-[#a1a1aa]"> · {e.detail}</span> : null}
                  </span>
                  <span className="text-xs text-[#86868b]">{e.authority ? e.authority + ' · ' : ''}{e.esmaDate ? tx(locale, changesCopy.esma) + ' ' + e.esmaDate : ''}</span>
                </li>
              ))}
            </ul>
            {rows.length > LIMIT ? <p className="mt-1 text-sm text-[#86868b]">{fill(locale, changesCopy.more, { n: rows.length - LIMIT })}</p> : null}
          </div>
        );
      })}
    </section>
  );
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safe = locale as Locale;
  const live = await liveRegister();
  const counts = registerCountsOf(live.snapshot);
  const byDate = new Map<string, ChangeEntry[]>();
  for (const e of changeHistory.entries) byDate.set(e.date, [...(byDate.get(e.date) ?? []), e]);
  const days = [...byDate.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  const b = changeHistory.baseline;
  const n = (v: number) => v.toLocaleString(safe);

  return (
    <div className="max-w-4xl">
      <p className="text-sm font-medium text-[#f7931a]">MiCA · ESMA</p>
      <h1 className="display mt-2 text-6xl">{tx(safe, changesCopy.title)}</h1>
      <p className="lede mt-5">{tx(safe, changesCopy.lede)}</p>

      <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(
          [
            [countLabels.casps, counts.casps],
            [countLabels.ncasp, counts.nonCompliant],
            [countLabels.issuers, counts.issuers],
            [countLabels.wp, counts.whitePapers],
          ] as const
        ).map(([label, v]) => (
          <div key={label.en} className="rounded-2xl bg-white/[0.04] p-4">
            <dt className="text-xs uppercase tracking-[0.14em] text-[#86868b]">{tx(safe, label)}</dt>
            <dd className="display mt-1 text-3xl tabular-nums">{n(v)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-[#86868b]">
        {tx(safe, changesCopy.counts)} · {tx(safe, changesCopy.refreshed)} {live.checkedAt} · <a className="hover:text-white" href={ESMA_SOURCE} rel="noreferrer">ESMA</a> · <Link className="hover:text-white" href={'/' + safe + '/platforms'}>{tx(safe, ui.navPlatforms)}</Link>
      </p>

      <AlertsBox locale={safe} />

      <div className="mt-10">
        {live.pending.length ? <Day locale={safe} date={live.checkedAt} list={live.pending} live /> : null}
        {days.map(([date, list]) => <Day key={date} locale={safe} date={date} list={list} />)}
        {!days.length && !live.pending.length ? <p className="border-t border-white/[0.08] py-6 text-[#a1a1aa]">{tx(safe, changesCopy.none)}</p> : null}
        <section className="border-t border-white/[0.08] py-6">
          <h2 className="text-sm font-semibold text-[#e5e5ea]">{tx(safe, kindCopy.baseline)}</h2>
          <p className="mt-2 text-[15px] text-[#a1a1aa]">{fill(safe, changesCopy.baseline, { date: b.date, casps: n(b.counts.casps), ncasp: n(b.counts.nonCompliant), issuers: n(b.counts.issuers), wp: n(b.counts.whitePapers) })}</p>
        </section>
      </div>
      <p className="mt-4 text-sm text-[#86868b]">{tx(safe, changesCopy.note)}</p>
      <p className="mt-2 text-xs text-[#86868b]">{tx(safe, ui.disclaimerShort)} · {tx(safe, alertsCopy.rss)}: <a className="hover:text-white" href={'/feed.xml?lang=' + safe}>/feed.xml</a></p>
    </div>
  );
}
