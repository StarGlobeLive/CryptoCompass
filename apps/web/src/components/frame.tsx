'use client';

import { locales, tx, ui, type Locale } from '@cryptoclarity/content';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useState } from 'react';
import { CompactTicker, TickerProvider } from './ticker';

type Depth = 'simple' | 'pro';
const DepthContext = createContext<Depth>('simple');
export function useDepth() {
  return useContext(DepthContext);
}

const links = [
  ['', ui.navMap],
  ['/scores', ui.navScores],
  ['/learn', ui.navLearn],
  ['/dictionary', ui.navDictionary],
  ['/compare', ui.navCompare],
  ['/bitcoin-law', ui.navBitcoinLaw],
  ['/self-custody', ui.navSelfCustody],
  ['/tax-example', ui.navTaxCalc],
  ['/checker', ui.navChecker],
  ['/platforms', ui.navPlatforms],
  ['/news', ui.navNews],
  ['/pro', ui.navPro],
] as const;

export function SiteFrame({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <TickerProvider>
      <Frame locale={locale}>{children}</Frame>
    </TickerProvider>
  );
}

function Frame({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const pathname = usePathname();
  const [depth, setDepth] = useState<Depth>('simple');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rest = pathname.replace(/^\/(en|nl|fr|de)/, '') || '/';
  const isHome = rest === '/';

  useEffect(() => {
    const stored = window.localStorage.getItem('cryptoclarity.depth');
    if (stored === 'pro' || stored === 'simple') setDepth(stored);
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > (isHome ? 520 : 8));
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [isHome]);

  function choose(next: Depth) {
    setDepth(next);
    window.localStorage.setItem('cryptoclarity.depth', next);
  }

  return (
    <DepthContext.Provider value={depth}>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-3 focus:py-2">
        {tx(locale, ui.skip)}
      </a>
      <header className={`sticky top-0 z-40 border-b transition-colors duration-300 ${scrolled ? 'border-[rgba(247,147,26,0.18)] bg-[rgba(4,3,3,0.82)] backdrop-blur-xl' : 'border-transparent bg-[rgba(4,3,3,0.35)] backdrop-blur-md'}`}>
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label={tx(locale, ui.brand)}>
            <Mark />
            <span className="display hidden text-[15px] tracking-[-0.02em] min-[480px]:inline sm:text-base">
              Crypto<span className="text-[#f7931a]">Compass</span>
            </span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <CompactTicker locale={locale} visible={!isHome || scrolled} />
            <div className="mono flex rounded-full border border-[rgba(94,242,230,0.28)] p-0.5 text-[11px] uppercase tracking-[0.1em]" role="group" aria-label="Simple / Pro">
              {(['simple', 'pro'] as const).map((value) => (
                <button key={value} type="button" aria-pressed={depth === value} className={`min-h-9 rounded-full px-3 ${depth === value ? 'bg-[#f7931a] text-black shadow-[0_0_18px_rgba(247,147,26,0.5)]' : 'text-[#a9a297]'}`} onClick={() => choose(value)}>
                  {tx(locale, value === 'simple' ? ui.depthSimple : ui.depthPro)}
                </button>
              ))}
            </div>
            <button type="button" className="mono grid min-h-11 min-w-11 place-items-center rounded-full border border-[rgba(247,147,26,0.3)] text-xs uppercase lg:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="primary-nav">
              {open ? '✕' : '☰'}
              <span className="sr-only">{tx(locale, open ? ui.close : ui.menu)}</span>
            </button>
          </div>
        </div>
        <nav id="primary-nav" className={`${open ? 'flex' : 'hidden'} mx-auto max-w-7xl flex-col gap-0.5 px-4 pb-3 sm:px-6 lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-1 lg:pb-2.5`} aria-label="primary">
          {links.map(([href, label]) => {
            const on = href === '' ? isHome : rest.startsWith(href);
            return (
              <Link key={href} href={`/${locale}${href}`} aria-current={on ? 'page' : undefined} onClick={() => setOpen(false)} className={`mono min-h-10 rounded-full px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors lg:py-1.5 ${on ? 'bg-[rgba(247,147,26,0.14)] text-[#f7931a]' : 'text-[#bdb5a9] hover:text-white'}`}>
                {tx(locale, label)}
              </Link>
            );
          })}
          <span className="mono flex gap-1 py-2 text-[11px] lg:ml-auto">
            {locales.map((code) => (
              <Link key={code} href={`/${code}${rest === '/' ? '' : rest}`} hrefLang={code} className={`rounded-full px-2 py-1 ${code === locale ? 'text-[#5ef2e6]' : 'text-[#7d766c] hover:text-white'}`}>
                {code.toUpperCase()}
              </Link>
            ))}
          </span>
        </nav>
      </header>
      <div className="shell mx-auto min-h-screen max-w-7xl px-4 pb-16 pt-8 sm:px-6">
        <main id="content">{children}</main>
        <footer className="mt-24 border-t border-[rgba(247,147,26,0.16)] pt-8 text-sm text-[#a9a297]">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-md">
              <p className="display text-lg text-[#f6f1e8]">Crypto<span className="text-[#f7931a]">Compass</span></p>
              <p className="mt-2">{tx(locale, ui.footer)}</p>
              <p className="mono mt-3 text-xs text-[#7d766c]">{tx(locale, ui.disclaimerShort)}</p>
            </div>
            <div className="mono flex flex-wrap gap-4 text-xs uppercase tracking-[0.14em]">
              <Link href={`/${locale}/about`}>{tx(locale, ui.navAbout)}</Link>
              <Link href={`/${locale}/disclaimer`}>{tx(locale, ui.navDisclaimer)}</Link>
              <Link href={`/${locale}/newsletter`}>{tx(locale, ui.navNewsLetter)}</Link>
              <Link href={`/${locale}/app`}>{tx(locale, ui.navApp)}</Link>
            </div>
          </div>
        </footer>
      </div>
    </DepthContext.Provider>
  );
}

function Mark() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true" className="drop-shadow-[0_0_10px_rgba(247,147,26,0.55)] transition-transform duration-500 group-hover:rotate-[20deg]">
      <circle cx="16" cy="16" r="13.5" fill="#040303" stroke="#f7931a" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="10.5" fill="none" stroke="#5ef2e6" strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="1 2.5" />
      <path d="M16 3.6v2.6M16 25.8v2.6M3.6 16h2.6M25.8 16h2.6" stroke="#f7931a" strokeWidth="1.4" />
      <path d="M16 6.5 19.4 16h-6.8z" fill="#f7931a" />
      <path d="M16 25.5 19.4 16h-6.8z" fill="#5a4630" />
      <circle cx="16" cy="16" r="1.7" fill="#040303" stroke="#f7931a" strokeWidth="1" />
    </svg>
  );
}
