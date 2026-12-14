'use client';

import { HOME_KEY, pwaCopy, tx, type Locale } from '@cryptoclarity/content';
import { useEffect, useState } from 'react';

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const DISMISS = 'cryptocompass.installHint';

/** Registers the offline service worker, keeps the saved country page cached, and shows a one-time install hint. */
export function Pwa({ locale }: { locale: Locale }) {
  const [hint, setHint] = useState<'ios' | 'android' | null>(null);
  const [prompt, setPrompt] = useState<PromptEvent | null>(null);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').then(async () => {
      const reg = await navigator.serviceWorker.ready;
      const home = window.localStorage.getItem(HOME_KEY);
      if (home && reg.active) reg.active.postMessage({ type: 'cache-urls', urls: ['/' + locale + '/countries/' + home.toLowerCase(), '/' + locale + '/my'] });
    }).catch(() => {});
  }, [locale]);

  useEffect(() => {
    const up = () => setOffline(!navigator.onLine);
    const id = requestAnimationFrame(() => {
      up();
      const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone;
      const seen = window.localStorage.getItem(DISMISS);
      const visits = Number(window.localStorage.getItem(DISMISS + '.visits') || '0') + 1;
      window.localStorage.setItem(DISMISS + '.visits', String(visits));
      if (!standalone && !seen && visits >= 2 && /iphone|ipad|ipod/i.test(navigator.userAgent)) setHint('ios');
    });
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as PromptEvent);
      if (!window.localStorage.getItem(DISMISS)) setHint('android');
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('online', up);
    window.addEventListener('offline', up);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('online', up);
      window.removeEventListener('offline', up);
    };
  }, []);

  function close() {
    window.localStorage.setItem(DISMISS, '1');
    setHint(null);
  }

  return (
    <>
      {offline ? <p role="status" className="fixed inset-x-0 top-0 z-50 bg-[#f5b041] px-4 py-2 text-center text-sm font-medium text-black">{tx(locale, pwaCopy.offline)}</p> : null}
      {hint ? (
        <div role="dialog" aria-label={tx(locale, pwaCopy.installTitle)} className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-3xl bg-[#1c1c1e]/95 p-4 shadow-2xl backdrop-blur-xl sm:bottom-6">
          <p className="font-semibold">{tx(locale, pwaCopy.installTitle)}</p>
          <p className="mt-1 text-sm text-[#a1a1aa]">{tx(locale, hint === 'ios' ? pwaCopy.ios : pwaCopy.android)}</p>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="btn btn-ghost" onClick={close}>{tx(locale, pwaCopy.dismiss)}</button>
            {hint === 'android' && prompt ? <button type="button" className="btn" onClick={() => { void prompt.prompt(); close(); }}>{tx(locale, pwaCopy.install)}</button> : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
