'use client';

import { extraNav, locales, myCopy, tx, ui, type Locale } from '@cryptoclarity/content';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { Segmented } from './segmented';
import { createContext, useContext, useEffect, useState } from 'react';
import { CompactTicker, TickerProvider } from './ticker';
import { Pwa } from './pwa';

type Depth = 'simple' | 'pro';
const DepthContext = createContext<Depth>('simple');
export function useDepth() {
  return useContext(DepthContext);
}

const links = [
  ['', ui.navMap],
  ['/my', myCopy.nav],
  ['/scores', ui.navScores],
  ['/learn', ui.navLearn],
  ['/dictionary', ui.navDictionary],
  ['/compare', ui.navCompare],
  ['/bitcoin-law', ui.navBitcoinLaw],
  ['/self-custody', ui.navSelfCustody],
  ['/sats-tax', extraNav.satsTax],
  ['/tax-example', ui.navTaxCalc],
  ['/checker', ui.navChecker],
  ['/platforms', ui.navPlatforms],
  ['/news', ui.navNews],
  ['/changes', extraNav.changes],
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
  const router = useRouter();
  const reduce = useReducedMotion();
  const [depth, setDepth] = useState<Depth>('simple');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rest = pathname.replace(/^\/(en|nl|fr|de)/, '') || '/';
  const isHome = rest === '/';

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const stored = window.localStorage.getItem('cryptoclarity.depth');
      if (stored === 'pro' || stored === 'simple') setDepth(stored);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > (isHome ? 420 : 8));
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
      <header className={'sticky top-0 z-40 transition-colors duration-300 ' + (scrolled || open ? 'bg-[rgba(5,5,6,0.78)] shadow-[0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-2xl backdrop-saturate-150' : 'bg-transparent')}>
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href={'/' + locale} className="group flex items-center gap-2.5" aria-label={tx(locale, ui.brand)}>
            <Mark />
            <span className="display hidden text-[17px] tracking-[-0.03em] min-[420px]:inline">
              Crypto<span className="text-[#f7931a]">Compass</span>
            </span>
          </Link>
          <nav className="relative ml-6 hidden items-center xl:flex" aria-label={tx(locale, ui.menu)}>
            <LayoutGroup id="nav">
              {links.slice(0, 5).map(([href, label]) => {
                const on = href === '' ? isHome : rest.startsWith(href);
                return (
                  <Link key={href} href={'/' + locale + href} aria-current={on ? 'page' : undefined} className={'relative whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium transition-colors ' + (on ? 'text-white' : 'text-[#a1a1aa] hover:text-white')}>
                    {on ? <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.09]" transition={{ type: 'spring', stiffness: 500, damping: 40 }} /> : null}
                    {tx(locale, label)}
                  </Link>
                );
              })}
            </LayoutGroup>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <CompactTicker locale={locale} visible={!isHome || scrolled} />
            <span className="hidden sm:inline-flex">
              <Segmented size="sm" label="Simple / Pro" value={depth} onChange={choose} items={[{ value: 'simple', label: tx(locale, ui.depthSimple) }, { value: 'pro', label: tx(locale, ui.depthPro) }]} />
            </span>
            <button type="button" className="grid min-h-10 min-w-10 place-items-center rounded-full bg-white/[0.07] text-[15px] text-white" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="all-nav">
              <span aria-hidden="true" className="relative block h-3 w-4">
                <span className={'absolute left-0 right-0 h-[1.5px] rounded bg-white transition-transform duration-300 ' + (open ? 'top-1.5 rotate-45' : 'top-0')} />
                <span className={'absolute left-0 right-0 h-[1.5px] rounded bg-white transition-transform duration-300 ' + (open ? 'top-1.5 -rotate-45' : 'top-3')} />
              </span>
              <span className="sr-only">{tx(locale, open ? ui.close : ui.menu)}</span>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.nav
              id="all-nav"
              aria-label={tx(locale, ui.menu)}
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 40 }}
              className="overflow-hidden"
            >
              <div className="mx-auto grid max-w-7xl gap-x-10 px-4 pb-6 pt-2 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
                {links.map(([href, label], i) => {
                  const on = href === '' ? isHome : rest.startsWith(href);
                  return (
                    <motion.div key={href} initial={reduce ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
                      <Link href={'/' + locale + href} aria-current={on ? 'page' : undefined} onClick={() => setOpen(false)} className={'flex items-center justify-between border-t border-white/[0.07] py-3.5 text-[17px] font-medium ' + (on ? 'text-[#f7931a]' : 'text-[#e5e5ea] hover:text-white')}>
                        {tx(locale, label)} <span aria-hidden="true" className="text-[#86868b]">›</span>
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="col-span-full flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                  <span className="sm:hidden">
                    <Segmented size="sm" label="Simple / Pro" value={depth} onChange={choose} items={[{ value: 'simple', label: tx(locale, ui.depthSimple) }, { value: 'pro', label: tx(locale, ui.depthPro) }]} />
                  </span>
                  <Segmented size="sm" label="Language" value={locale} onChange={(code) => { setOpen(false); router.push('/' + code + (rest === '/' ? '' : rest)); }} items={locales.map((code) => ({ value: code, label: code.toUpperCase() }))} />
                </div>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
      <div className="shell mx-auto min-h-screen max-w-7xl px-4 pb-16 pt-8 sm:px-6">
        <main id="content">{children}</main>
        <Pwa locale={locale} />
        <footer className="mt-28 border-t border-white/[0.08] pt-10 text-sm text-[#a1a1aa]">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div className="max-w-md">
              <p className="display text-lg text-white">Crypto<span className="text-[#f7931a]">Compass</span></p>
              <p className="mt-2 leading-relaxed">{tx(locale, ui.footer)}</p>
              <p className="mt-3 text-xs text-[#86868b]">{tx(locale, ui.disclaimerShort)}</p>
            </div>
            <div className="flex flex-wrap gap-5 text-[13px] font-medium">
              <Link href={'/' + locale + '/about'}>{tx(locale, ui.navAbout)}</Link>
              <Link href={'/' + locale + '/disclaimer'}>{tx(locale, ui.navDisclaimer)}</Link>
              <Link href={'/' + locale + '/newsletter'}>{tx(locale, ui.navNewsLetter)}</Link>
              <Link href={'/' + locale + '/app'}>{tx(locale, ui.navApp)}</Link>
              {locales.map((code) => (
                <Link key={code} href={'/' + code + (rest === '/' ? '' : rest)} hrefLang={code} className={code === locale ? 'text-[#f7931a]' : ''}>{code.toUpperCase()}</Link>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </DepthContext.Provider>
  );
}

function Mark() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-[20deg]">
      <circle cx="16" cy="16" r="13.5" fill="#040303" stroke="#f7931a" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="10.5" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.6" strokeDasharray="1 2.5" />
      <path d="M16 3.6v2.6M16 25.8v2.6M3.6 16h2.6M25.8 16h2.6" stroke="#f7931a" strokeWidth="1.4" />
      <path d="M16 6.5 19.4 16h-6.8z" fill="#f7931a" />
      <path d="M16 25.5 19.4 16h-6.8z" fill="#3a3a3c" />
      <circle cx="16" cy="16" r="1.7" fill="#040303" stroke="#f7931a" strokeWidth="1" />
    </svg>
  );
}
