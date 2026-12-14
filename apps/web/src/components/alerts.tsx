'use client';

import { alertsCopy, changesCopy, tx, type Locale } from '@cryptoclarity/content';
import { useState } from 'react';

const EMAIL_ON = process.env.NEXT_PUBLIC_EMAIL_ALERTS === '1';

export function AlertsBox({ locale }: { locale: Locale }) {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'fail'>('idle');
  const [copied, setCopied] = useState(false);
  const feed = '/feed.xml?lang=' + locale;
  async function submit(form: HTMLFormElement) {
    setState('busy');
    const email = new FormData(form).get('email');
    try {
      const res = await fetch('/api/alerts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, locale }) });
      setState(res.ok ? 'ok' : 'fail');
    } catch {
      setState('fail');
    }
  }
  return (
    <section className="mt-8 rounded-3xl bg-white/[0.04] p-5">
      <h2 className="display text-xl">{tx(locale, alertsCopy.title)}</h2>
      <p className="mt-2 text-sm text-[#a1a1aa]">{tx(locale, changesCopy.feedHint)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a className="btn" href={feed}>{tx(locale, alertsCopy.rss)}</a>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            navigator.clipboard?.writeText(window.location.origin + feed).then(() => setCopied(true), () => {});
          }}
        >
          {copied ? '✓ ' + window.location.origin + feed : tx(locale, alertsCopy.copyFeed)}
        </button>
        <a className="btn btn-ghost" href={'/calendar.ics?lang=' + locale}>{tx(locale, alertsCopy.calendar)}</a>
      </div>
      {EMAIL_ON ? (
        <form className="mt-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); void submit(e.currentTarget); }}>
          <label className="sr-only" htmlFor="alert-email">{tx(locale, alertsCopy.email)}</label>
          <input id="alert-email" name="email" type="email" required placeholder={tx(locale, alertsCopy.emailPlaceholder)} className="min-w-0 flex-1 rounded-full bg-white/[0.07] px-4 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#f7931a]" />
          <button className="btn" disabled={state === 'busy'}>{tx(locale, alertsCopy.subscribe)}</button>
          {state === 'ok' ? <p className="w-full text-sm text-[#34d399]">{tx(locale, alertsCopy.thanks)}</p> : null}
          {state === 'fail' ? <p className="w-full text-sm text-[#f5b041]">{tx(locale, alertsCopy.failed)}</p> : null}
        </form>
      ) : null}
    </section>
  );
}
