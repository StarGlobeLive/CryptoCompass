'use client';

import { compareTax, countryByCode, encodeSatsTax, satsTaxCopy, tx, ui, type Locale, type SatsTaxInput } from '@cryptoclarity/content';
import { useMemo, useState } from 'react';
import { Disclaimer } from './blocks';
import { Segmented } from './segmented';
import { useTicker } from './ticker';

const field = 'mt-1 w-full min-w-0 rounded-xl bg-white/[0.07] px-3 py-2.5 text-[16px] text-[#f5f5f7] outline-none focus:ring-2 focus:ring-[#f7931a]';
const num = (v: string) => Number(v.replace(/\s/g, '').replace(',', '.'));

export function SatsTax({ locale, initial, highlight }: { locale: Locale; initial: SatsTaxInput; highlight?: string }) {
  const { quote } = useTicker();
  const [unit, setUnit] = useState<'sats' | 'btc'>('sats');
  const [mode, setMode] = useState<'total' | 'per'>('total');
  const [amount, setAmount] = useState(String(initial.sats));
  const [buy, setBuy] = useState(String(initial.buyEur));
  const [buyDate, setBuyDate] = useState(initial.buyDate);
  const [sell, setSell] = useState(String(initial.sellEur));
  const [sellDate, setSellDate] = useState(initial.sellDate);
  const [v2025, setV2025] = useState(initial.value2025 ? String(initial.value2025) : '');
  const [copied, setCopied] = useState(false);

  const sats = unit === 'sats' ? Math.round(num(amount)) : Math.round(num(amount) * 1e8);
  const btc = sats / 1e8;
  const buyEur = mode === 'total' ? num(buy) : num(buy) * btc;
  const sellEur = mode === 'total' ? num(sell) : num(sell) * btc;
  const input: SatsTaxInput = { sats, buyEur, buyDate, sellEur, sellDate, value2025: v2025 ? num(v2025) : undefined };
  const { rows, unknown } = useMemo(() => compareTax(input), [sats, buyEur, buyDate, sellEur, sellDate, v2025]); // eslint-disable-line react-hooks/exhaustive-deps
  const eur = (n: number) => '€' + Math.round(n).toLocaleString(locale);
  const firstOk = rows.find((r) => r.result.status === 'ok' && r.result.taxEur !== null);

  function share() {
    const url = window.location.origin + '/' + locale + '/sats-tax?t=' + encodeSatsTax(input);
    window.history.replaceState(null, '', url);
    if (navigator.share) navigator.share({ title: tx(locale, satsTaxCopy.title), url }).catch(() => {});
    else navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {});
  }

  return (
    <div className="max-w-5xl">
      <h1 className="display text-6xl">{tx(locale, satsTaxCopy.title)}</h1>
      <p className="lede mt-5 max-w-3xl">{tx(locale, satsTaxCopy.lede)}</p>
      <p role="note" className="mt-6 rounded-2xl border border-[#f7931a]/60 bg-[rgba(247,147,26,0.1)] p-4 text-[15px] font-medium text-[#ffd9a8]">⚠ {tx(locale, satsTaxCopy.warn)}</p>

      <div className="mt-6 grid gap-4 rounded-3xl bg-white/[0.04] p-5 md:grid-cols-2">
        <div className="md:col-span-2 flex flex-wrap items-end gap-4">
          <label className="min-w-0 flex-1 text-sm text-[#c7c7cc]">
            {tx(locale, satsTaxCopy.amount)}
            <input className={field} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9.,\s]/g, ''))} />
          </label>
          <Segmented size="sm" label={tx(locale, satsTaxCopy.amount)} value={unit} onChange={(u) => { setAmount(u === 'btc' ? String(btc) : String(sats)); setUnit(u); }} items={[{ value: 'sats', label: 'sats' }, { value: 'btc', label: 'BTC' }]} />
          <span className="pb-2 text-sm text-[#86868b]">{unit === 'sats' ? '= ' + btc.toLocaleString(locale, { maximumFractionDigits: 8 }) + ' BTC' : '= ' + sats.toLocaleString(locale) + ' sats'}</span>
        </div>
        <div className="md:col-span-2 flex flex-wrap items-center gap-3 text-sm text-[#c7c7cc]">
          {tx(locale, satsTaxCopy.enterAs)}
          <Segmented size="sm" label={tx(locale, satsTaxCopy.enterAs)} value={mode} onChange={(m) => {
            if (btc > 0) {
              setBuy(String(Math.round(m === 'per' ? buyEur / btc : buyEur)));
              setSell(String(Math.round(m === 'per' ? sellEur / btc : sellEur)));
            }
            setMode(m);
          }} items={[{ value: 'total', label: tx(locale, satsTaxCopy.total) }, { value: 'per', label: tx(locale, satsTaxCopy.perBtc) }]} />
          {quote && mode === 'per' ? <button type="button" className="text-[#f7931a] hover:underline" onClick={() => setSell(String(Math.round(quote.eur)))}>BTC €{Math.round(quote.eur).toLocaleString(locale)} ↵</button> : null}
        </div>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, satsTaxCopy.buy)} (€)<input className={field} inputMode="decimal" value={buy} onChange={(e) => setBuy(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, satsTaxCopy.on)}<input className={field} type="date" value={buyDate} onChange={(e) => setBuyDate(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, satsTaxCopy.sell)} (€)<input className={field} inputMode="decimal" value={sell} onChange={(e) => setSell(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, satsTaxCopy.on)}<input className={field} type="date" value={sellDate} onChange={(e) => setSellDate(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc] md:col-span-2">{tx(locale, satsTaxCopy.be2025)}<input className={field} inputMode="decimal" value={v2025} onChange={(e) => setV2025(e.target.value)} /></label>
      </div>

      <section className="mt-6" aria-live="polite">
        <ul className="divide-y divide-white/[0.07] rounded-3xl bg-white/[0.04]">
          {rows.map((row) => {
            const c = countryByCode[row.code];
            const r = row.result;
            const best = firstOk && row.code === firstOk.code;
            return (
              <li key={row.code} className={'p-5 ' + (highlight === row.code ? 'bg-white/[0.04]' : '')}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h2 className="display text-2xl">{tx(locale, c.name)} {best ? <span className="ml-2 align-middle text-xs font-medium text-[#34d399]">{tx(locale, satsTaxCopy.lowest)}</span> : null}</h2>
                  {r.status === 'ok' ? (
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-right tabular-nums">
                      <span className="text-sm text-[#a1a1aa]">{tx(locale, satsTaxCopy.gain)} <b className="text-white">{eur(r.gainEur)}</b></span>
                      <span className="text-sm text-[#a1a1aa]">{tx(locale, satsTaxCopy.tax)} <b className="text-[#f7931a]">{r.taxEur === null ? tx(locale, satsTaxCopy.notModelled) : eur(r.taxEur)}</b></span>
                      {row.taxSats !== null ? <span className="text-sm text-[#a1a1aa]">≈ {row.taxSats.toLocaleString(locale)} sats</span> : null}
                    </div>
                  ) : null}
                </div>
                {r.status === 'ok' ? (
                  <>
                    <p className="mt-2 text-sm leading-relaxed text-[#c7c7cc]">{tx(locale, r.rule)}</p>
                    <p className="mt-1 text-xs text-[#86868b]">{tx(locale, satsTaxCopy.source)}: <a className="text-[#f7931a] hover:underline" href={r.source.url} rel="noreferrer">{r.source.label}</a> · {tx(locale, ui.cardChecked)} {r.source.lastChecked}</p>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-[#f5b041]">{tx(locale, r.note)}</p>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-4 rounded-3xl bg-white/[0.03] p-5">
          <h2 className="text-sm font-semibold">{tx(locale, satsTaxCopy.unknownTitle)}</h2>
          <p className="mt-1 text-sm text-[#a1a1aa]">{tx(locale, satsTaxCopy.unknownHint)} {unknown.map((code) => tx(locale, countryByCode[code].name)).join(', ')}.</p>
        </div>
      </section>
      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" className="btn" onClick={share}>{copied ? '✓ ' + tx(locale, satsTaxCopy.copied) : tx(locale, satsTaxCopy.share)}</button>
      </div>
      <Disclaimer locale={locale} />
    </div>
  );
}
