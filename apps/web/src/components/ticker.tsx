'use client';

import { Segmented } from './segmented';
import { satsPerEuro, tx, ui, type Locale } from '@cryptoclarity/content';
import { createContext, useContext, useEffect, useState } from 'react';

export type Quote = { eur: number; change24h: number | null; source: string; at: string };
type TickerState = { quote: Quote | null; failed: boolean; sats: boolean; setSats: (v: boolean) => void; pulse: number };

const TickerContext = createContext<TickerState>({ quote: null, failed: false, sats: false, setSats: () => undefined, pulse: 0 });
export const useTicker = () => useContext(TickerContext);

export function TickerProvider({ children }: { children: React.ReactNode }) {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [failed, setFailed] = useState(false);
  const [sats, setSats] = useState(false);
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    let stop = false;
    let retry: number | undefined;
    // Show the last known price at once (marked by its own timestamp) while the fresh one loads.
    const cachedId = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem('cryptocompass.lastQuote');
        if (raw) setQuote((q) => q ?? (JSON.parse(raw) as Quote));
      } catch {}
    });
    const load = async () => {
      try {
        const res = await fetch('/api/btc');
        const json = (await res.json()) as { ok?: boolean } & Partial<Quote>;
        if (stop) return;
        if (json.ok && json.eur) {
          const fresh = { eur: json.eur, change24h: typeof json.change24h === 'number' ? json.change24h : null, source: json.source || 'market', at: json.at || new Date().toISOString() };
          setQuote(fresh);
          try { window.localStorage.setItem('cryptocompass.lastQuote', JSON.stringify(fresh)); } catch {}
          setFailed(false);
          setPulse((p) => p + 1);
        } else {
          setFailed(true);
          retry = window.setTimeout(load, 8000);
        }
      } catch {
        if (!stop) {
          setFailed(true);
          retry = window.setTimeout(load, 8000);
        }
      }
    };
    void load();
    const id = window.setInterval(load, 60_000);
    return () => {
      stop = true;
      cancelAnimationFrame(cachedId);
      window.clearInterval(id);
      window.clearTimeout(retry);
    };
  }, []);
  return <TickerContext.Provider value={{ quote, failed, sats, setSats, pulse }}>{children}</TickerContext.Provider>;
}

function Change({ value }: { value: number | null }) {
  if (value === null) return null;
  const up = value >= 0;
  return (
    <span className="mono" style={{ color: up ? '#34d399' : '#ff6b6b' }}>
      {up ? '▲' : '▼'} {Math.abs(value).toFixed(2)}%
    </span>
  );
}

export function HeroTicker({ locale }: { locale: Locale }) {
  const { quote, failed, sats, setSats, pulse } = useTicker();
  const spe = quote ? satsPerEuro(quote.eur) : null;
  const perEuro = spe ? Math.round(spe) : null;
  return (
    <div className="relative" title={tx(locale, ui.tickerNote)}>
      <div className="flex items-center justify-between gap-3">
        <p className="kicker flex items-center gap-2">
          <span className="live-dot" key={pulse} /> {tx(locale, ui.tickerLive)} · {sats ? 'SATS / EUR' : 'BTC / EUR'}
        </p>
        <Segmented size="sm" label="BTC / sats" value={sats ? 'sats' : 'btc'} onChange={(v) => setSats(v === 'sats')} items={[{ value: 'btc', label: '₿ €' }, { value: 'sats', label: 'sats' }]} />
      </div>
      <p className="display mt-5 whitespace-nowrap text-[clamp(3rem,10vw,6.2rem)] leading-none tabular-nums tracking-[-0.055em] text-[#f5f5f7]" aria-live="polite">
        {failed && !quote ? (
          <span className="text-2xl text-[#a1a1aa]">{tx(locale, ui.tickerUnavailable)}</span>
        ) : !quote ? (
          <span className="animate-pulse text-[#5a4630]">€ ——,———</span>
        ) : sats ? (
          <>
            {perEuro!.toLocaleString(locale)}
            <span className="ml-2 align-top text-[0.32em] tracking-normal text-[#f7931a]">sats/€</span>
          </>
        ) : (
          <>
            <span className="text-[#f7931a]">€</span>
            {Math.round(quote.eur).toLocaleString(locale)}
          </>
        )}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        {quote ? (
          <>
            <span className="text-[#a1a1aa]">{tx(locale, ui.ticker24h)} <Change value={quote.change24h} /></span>
            <span className="mono text-[#a1a1aa]">{sats ? `1 BTC = €${Math.round(quote.eur).toLocaleString(locale)}` : `1 € = ${perEuro!.toLocaleString(locale)} sats`}</span>
            <span className="mono text-xs text-[#86868b]">{tx(locale, ui.tickerSource)}: {quote.source}</span>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function CompactTicker({ locale, visible }: { locale: Locale; visible: boolean }) {
  const { quote, failed, sats, setSats } = useTicker();
  const spe = quote ? satsPerEuro(quote.eur) : null;
  const perEuro = spe ? Math.round(spe) : null;
  return (
    <button
      type="button"
      onClick={() => setSats(!sats)}
      title={tx(locale, ui.tickerNote)}
      aria-label={tx(locale, sats ? ui.tickerBtc : ui.tickerSats)}
      className={`mono items-center gap-2 rounded-full bg-white/[0.07] px-3.5 text-sm transition-all duration-300 min-h-10 ${visible ? 'inline-flex opacity-100' : 'pointer-events-none hidden opacity-0 md:inline-flex'}`}
    >
      <span className="live-dot" />
      {failed && !quote ? (
        <span className="text-[#a1a1aa]">BTC —</span>
      ) : quote ? (
        <>
          <span className="font-bold text-[#f5f5f7]">{sats ? `${perEuro!.toLocaleString(locale)} sats/€` : `€${Math.round(quote.eur).toLocaleString(locale)}`}</span>
          {quote.change24h !== null ? <span className="text-xs" style={{ color: quote.change24h >= 0 ? '#34d399' : '#ff6b6b' }}>{quote.change24h >= 0 ? '+' : ''}{quote.change24h.toFixed(1)}%</span> : null}
        </>
      ) : (
        <span className="text-[#5a4630]">BTC</span>
      )}
    </button>
  );
}
