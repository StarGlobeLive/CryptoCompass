'use client';

import {
  locales,
  satsPerEuro,
  tx,
  ui,
  type Locale,
} from '@cryptoclarity/content';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useState } from 'react';

type Depth = 'simple' | 'pro';
const DepthContext = createContext<Depth>('simple');
export function useDepth() {
  return useContext(DepthContext);
}

const links = [
  ['', ui.navHome],
  ['/learn', ui.navLearn],
  ['/compare', ui.navCompare],
  ['/checker', ui.navChecker],
  ['/platforms', ui.navPlatforms],
  ['/news', ui.navNews],
  ['/pro', ui.navPro],
  ['/dictionary', ui.navDictionary],
  ['/bitcoin-law', ui.navBitcoinLaw],
  ['/self-custody', ui.navSelfCustody],
  ['/tax-example', ui.navTaxCalc],
] as const;

export function SiteFrame({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const pathname = usePathname();
  const [depth, setDepth] = useState<Depth>('simple');
  const [open, setOpen] = useState(false);
  const [quote, setQuote] = useState<{ eur: number; source: string } | null>(null);
  const [sats, setSats] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('cryptoclarity.depth');
    if (stored === 'pro' || stored === 'simple') setDepth(stored);
  }, []);

  useEffect(() => {
    let stop = false;
    const load = async () => {
      try {
        const res = await fetch('/api/btc');
        const json = (await res.json()) as { ok?: boolean; eur?: number; source?: string };
        if (!stop && json.ok && json.eur) {
          setQuote({ eur: json.eur, source: json.source || 'market' });
          setFailed(false);
        } else if (!stop) setFailed(true);
      } catch {
        if (!stop) setFailed(true);
      }
    };
    void load();
    const id = window.setInterval(load, 60_000);
    return () => {
      stop = true;
      window.clearInterval(id);
    };
  }, []);

  function choose(next: Depth) {
    setDepth(next);
    window.localStorage.setItem('cryptoclarity.depth', next);
  }

  const rest = pathname.replace(/^\/(en|nl|fr|de)/, '') || '/';
  const satsCount = quote ? satsPerEuro(quote.eur) : null;

  return (
    <DepthContext.Provider value={depth}>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-3 focus:py-2">
        {tx(locale, ui.skip)}
      </a>
      <div className="shell mx-auto min-h-screen max-w-6xl px-4 pb-16 sm:px-6">
        <header className="sticky top-0 z-30 -mx-4 mb-8 border-b border-[rgba(247,147,26,0.18)] bg-[#070605]/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href={`/${locale}`} className="flex items-center gap-2" aria-label={tx(locale, ui.brand)}>
              <Mark />
              <span className="display text-lg tracking-wide">{tx(locale, ui.brand)}</span>
            </Link>
            <button
              type="button"
              onClick={() => setSats((v) => !v)}
              className="ml-auto hidden min-h-11 items-center rounded-full border border-[rgba(247,147,26,0.4)] px-3 text-sm text-[#f7931a] md:inline-flex"
              title={tx(locale, ui.tickerNote)}
            >
              {failed && !quote
                ? tx(locale, ui.tickerUnavailable)
                : quote
                  ? sats && satsCount
                    ? `1 € = ${Math.round(satsCount).toLocaleString(locale)} sats`
                    : `BTC €${quote.eur.toLocaleString(locale, { maximumFractionDigits: 0 })}`
                  : 'BTC'}
            </button>
            <div className="flex rounded-full border border-[rgba(247,147,26,0.35)] p-1 text-xs">
              <button type="button" className={`min-h-9 rounded-full px-3 ${depth === 'simple' ? 'bg-[#f7931a] text-black' : ''}`} onClick={() => choose('simple')}>
                {tx(locale, ui.depthSimple)}
              </button>
              <button type="button" className={`min-h-9 rounded-full px-3 ${depth === 'pro' ? 'bg-[#f7931a] text-black' : ''}`} onClick={() => choose('pro')}>
                {tx(locale, ui.depthPro)}
              </button>
            </div>
            <button type="button" className="min-h-11 min-w-11 md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? tx(locale, ui.close) : tx(locale, ui.menu)}
            </button>
          </div>
          <nav className={`${open ? 'mt-3 flex' : 'hidden'} flex-col gap-1 md:mt-3 md:flex md:flex-row md:flex-wrap md:gap-x-4 md:gap-y-1`} aria-label="primary">
            {links.map(([href, label]) => (
              <Link key={href} href={`/${locale}${href}`} className="min-h-11 py-2 text-sm text-[#d9d1c5] hover:text-[#f7931a]" onClick={() => setOpen(false)}>
                {tx(locale, label)}
              </Link>
            ))}
            <span className="md:ml-auto flex gap-2 py-2 text-sm">
              {locales.map((code) => (
                <Link key={code} href={`/${code}${rest === '/' ? '' : rest}`} hrefLang={code} className={code === locale ? 'text-[#f7931a]' : 'text-[#b7b0a4]'}>
                  {code.toUpperCase()}
                </Link>
              ))}
            </span>
          </nav>
          <p className="mt-2 text-xs text-[#b7b0a4] md:hidden">
            {quote ? `BTC €${Math.round(quote.eur).toLocaleString(locale)}` : tx(locale, ui.tickerUnavailable)}
          </p>
        </header>
        <main id="content">{children}</main>
        <footer className="mt-16 border-t border-[rgba(247,147,26,0.2)] pt-6 text-sm text-[#b7b0a4]">
          <p>{tx(locale, ui.disclaimerShort)}</p>
          <p className="mt-2">{tx(locale, ui.footer)}</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href={`/${locale}/about`}>{tx(locale, ui.navAbout)}</Link>
            <Link href={`/${locale}/disclaimer`}>{tx(locale, ui.navDisclaimer)}</Link>
            <Link href={`/${locale}/newsletter`}>{tx(locale, ui.navNewsLetter)}</Link>
            <Link href={`/${locale}/app`}>{tx(locale, ui.navApp)}</Link>
          </div>
        </footer>
      </div>
    </DepthContext.Provider>
  );
}

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" fill="#070605" stroke="#f7931a" strokeWidth="1.6" />
      <path d="M16 3.6v2.6M16 25.8v2.6M3.6 16h2.6M25.8 16h2.6" stroke="#f7931a" strokeWidth="1.4" />
      <path d="M16 6.5 19.4 16h-6.8z" fill="#f7931a" />
      <path d="M16 25.5 19.4 16h-6.8z" fill="#5a4630" />
      <circle cx="16" cy="16" r="1.7" fill="#070605" stroke="#f7931a" strokeWidth="1" />
    </svg>
  );
}
