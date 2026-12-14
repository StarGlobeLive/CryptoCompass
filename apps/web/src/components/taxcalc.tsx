'use client';

import { countries, countryByCode, taxCountries, taxExample, tx, ui, type Locale } from '@cryptoclarity/content';
import { useMemo, useState } from 'react';
import { Disclaimer } from './blocks';
import { ShareX } from './share';

const field = 'mt-1 w-full rounded-xl border border-[rgba(247,147,26,0.35)] bg-[#100e0c] px-3 py-2.5 text-[#f5f5f7] outline-none focus:border-[#f7931a]';

export function TaxCalculator({ locale }: { locale: Locale }) {
  const [country, setCountry] = useState('BE');
  const [sats, setSats] = useState('10000000');
  const [buyEur, setBuyEur] = useState('3000');
  const [buyDate, setBuyDate] = useState('2024-03-01');
  const [sellEur, setSellEur] = useState('9000');
  const [sellDate, setSellDate] = useState('2026-09-01');
  const [value2025, setValue2025] = useState('');
  const result = useMemo(
    () => taxExample({ country, sats: Number(sats), buyEur: Number(buyEur), buyDate, sellEur: Number(sellEur), sellDate, value2025: value2025 ? Number(value2025) : undefined }),
    [country, sats, buyEur, buyDate, sellEur, sellDate, value2025],
  );
  const eur = (n: number) => `€${n.toLocaleString(locale, { maximumFractionDigits: 0 })}`;
  const others = countries.filter((c) => c.area !== 'world' && !(taxCountries as readonly string[]).includes(c.code));

  return (
    <div className="max-w-4xl">
      <h1 className="display text-6xl">{tx(locale, ui.taxTitle)}</h1>
      <p role="alert" className="mt-6 rounded-2xl border-2 border-[#f7931a] bg-[rgba(247,147,26,0.12)] p-4 font-semibold text-[#ffd9a8]">⚠ {tx(locale, ui.taxBanner)}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="text-sm text-[#c7c7cc] md:col-span-2">
          {tx(locale, ui.taxCountry)}
          <select className={field} value={country} onChange={(e) => setCountry(e.target.value)}>
            {taxCountries.map((code) => (
              <option key={code} value={code}>{tx(locale, countryByCode[code].name)}</option>
            ))}
            <optgroup label={tx(locale, ui.taxOther)}>
              {others.map((c) => (
                <option key={c.code} value={c.code}>{tx(locale, c.name)}</option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, ui.taxSats)}<input className={field} inputMode="numeric" value={sats} onChange={(e) => setSats(e.target.value.replace(/[^0-9]/g, ''))} /></label>
        <span className="self-end pb-3 text-sm text-[#a1a1aa]">= {(Number(sats) / 1e8).toLocaleString(locale, { maximumFractionDigits: 8 })} BTC</span>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, ui.taxBuy)}<input className={field} inputMode="decimal" value={buyEur} onChange={(e) => setBuyEur(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, ui.taxBuyDate)}<input className={field} type="date" value={buyDate} onChange={(e) => setBuyDate(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, ui.taxSell)}<input className={field} inputMode="decimal" value={sellEur} onChange={(e) => setSellEur(e.target.value)} /></label>
        <label className="text-sm text-[#c7c7cc]">{tx(locale, ui.taxSellDate)}<input className={field} type="date" value={sellDate} onChange={(e) => setSellDate(e.target.value)} /></label>
        {country === 'BE' ? (
          <label className="text-sm text-[#c7c7cc] md:col-span-2">{tx(locale, ui.taxValue2025)}<input className={field} inputMode="decimal" value={value2025} onChange={(e) => setValue2025(e.target.value)} /></label>
        ) : null}
      </div>
      <section className="panel mt-6 rounded-3xl p-5" aria-live="polite">
        {result.status !== 'ok' ? (
          <p className="text-lg">{tx(locale, result.note)}</p>
        ) : (
          <>
            <dl className="grid gap-4 sm:grid-cols-3">
              <div><dt className="text-xs uppercase tracking-[0.16em] text-[#f7931a]">{tx(locale, ui.taxGain)}</dt><dd className="display mt-1 text-4xl">{eur(result.gainEur)}</dd>{result.gainSats !== null ? <dd className="text-sm text-[#a1a1aa]">≈ {result.gainSats.toLocaleString(locale)} sats</dd> : null}</div>
              <div><dt className="text-xs uppercase tracking-[0.16em] text-[#f7931a]">{tx(locale, ui.taxTaxable)}</dt><dd className="display mt-1 text-4xl">{result.taxableEur === null ? tx(locale, ui.taxUnknownAmount) : eur(result.taxableEur)}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.16em] text-[#f7931a]">{tx(locale, ui.taxAmount)}</dt><dd className="display mt-1 text-4xl text-[#f7931a]">{result.taxEur === null ? tx(locale, ui.taxUnknownAmount) : eur(result.taxEur)}</dd></div>
            </dl>
            <h2 className="mt-6 text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.taxRule)}</h2>
            <p className="mt-2 leading-relaxed">{tx(locale, result.rule)}</p>
            <p className="mt-2 text-sm"><a className="text-[#f7931a] hover:underline" href={result.source.url} rel="noreferrer">{result.source.label}</a><span className="text-[#a1a1aa]"> · {tx(locale, ui.cardChecked)} {result.source.lastChecked}</span></p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#c7c7cc]">
              {result.notes.map((n) => <li key={n.en}>{tx(locale, n)}</li>)}
            </ul>
          </>
        )}
      </section>
      <ShareX locale={locale} text={tx(locale, ui.taxTitle)} path={`/${locale}/tax-example`} />
      <Disclaimer locale={locale} />
    </div>
  );
}
