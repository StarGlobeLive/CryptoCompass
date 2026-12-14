'use client';

import { CHECK_KEY, HOME_KEY, checklistFor, countries, countryByCode, daysUntil, deadlinesFor, extraNav, fill, myCopy, scoreByCode, tx, ui, type Locale } from '@cryptoclarity/content';
import Link from 'next/link';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { ConfidenceBadge, Gauge, ScorePill } from './score';

const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => e.key === HOME_KEY && fn();
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', onStorage);
  };
}
function readHome() {
  try {
    const v = window.localStorage.getItem(HOME_KEY);
    return v && countryByCode[v] ? v : '';
  } catch {
    return '';
  }
}
export function saveHome(code: string) {
  try {
    window.localStorage.setItem(HOME_KEY, code);
  } catch {}
  listeners.forEach((fn) => fn());
}
/** The saved home country ('' when none). Server render: null. */
export function useHome(): string | null {
  return useSyncExternalStore(subscribe, readHome, () => null);
}

const sorted = (locale: Locale) => [...countries].sort((a, b) => tx(locale, a.name).localeCompare(tx(locale, b.name), locale));

export function CountryPicker({ locale, value, onPick, id = 'home-pick' }: { locale: Locale; value: string; onPick: (code: string) => void; id?: string }) {
  return (
    <label htmlFor={id} className="block">
      <span className="sr-only">{tx(locale, myCopy.pick)}</span>
      <select id={id} value={value} onChange={(e) => e.target.value && onPick(e.target.value)} className="w-full max-w-sm rounded-full bg-white/[0.08] px-4 py-3 text-[16px] text-white outline-none focus:ring-2 focus:ring-[#f7931a]">
        <option value="">{tx(locale, myCopy.pick)}…</option>
        {sorted(locale).map((c) => <option key={c.code} value={c.code}>{tx(locale, c.name)}</option>)}
      </select>
    </label>
  );
}

function useChecks(code: string) {
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        setChecks(JSON.parse(window.localStorage.getItem(CHECK_KEY + '.' + code) || '{}'));
      } catch {
        setChecks({});
      }
    });
    return () => cancelAnimationFrame(id);
  }, [code]);
  function toggle(id: string) {
    setChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(CHECK_KEY + '.' + code, JSON.stringify(next));
      } catch {}
      return next;
    });
  }
  return [checks, toggle] as const;
}

export function MyDashboard({ locale }: { locale: Locale }) {
  const home = useHome();
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const c = new URLSearchParams(window.location.search).get('c')?.toUpperCase();
      if (c && countryByCode[c]) saveHome(c);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (home === null) return <div className="min-h-[60vh]" aria-busy="true" />;
  if (!home || editing) {
    return (
      <div className="max-w-2xl">
        <h1 className="display text-6xl">{tx(locale, myCopy.pick)}</h1>
        <p className="lede mt-5">{tx(locale, myCopy.hint)}</p>
        <div className="mt-8"><CountryPicker locale={locale} value={home ?? ''} onPick={(c) => { saveHome(c); setEditing(false); }} /></div>
        <p className="mt-3 text-sm text-[#86868b]">{tx(locale, myCopy.pickHint)}</p>
      </div>
    );
  }
  return <Dashboard locale={locale} code={home} onChange={() => setEditing(true)} />;
}

function Dashboard({ locale, code, onChange }: { locale: Locale; code: string; onChange: () => void }) {
  const country = countryByCode[code];
  const score = scoreByCode[code];
  const deadlines = useMemo(() => deadlinesFor(country), [country]);
  const next = deadlines[0];
  const items = useMemo(() => checklistFor(country), [country]);
  const [checks, toggle] = useChecks(code);
  const done = items.filter((i) => checks[i.id]).length;
  const name = tx(locale, country.name);
  const days = next ? daysUntil(next.date) : 0;

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#f7931a]">{tx(locale, myCopy.isMine)}</p>
          <h1 className="display mt-1 text-6xl break-words">{name}</h1>
        </div>
        <button type="button" onClick={onChange} className="btn btn-ghost">{tx(locale, myCopy.change)}</button>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <section className="flex min-w-0 flex-wrap items-center gap-5 rounded-3xl bg-white/[0.04] p-5">
          {score ? <Gauge value={score.score} size={104} label={name} /> : null}
          <div className="min-w-0">
            {score ? <ScorePill value={score.score} /> : null}
            {score ? <div className="mt-3"><ConfidenceBadge locale={locale} level={score.level} confidence={score.confidence} /></div> : null}
            <Link href={'/' + locale + '/countries/' + code.toLowerCase()} className="mt-4 inline-block text-sm text-[#f7931a] hover:underline">{tx(locale, myCopy.open)} →</Link>
          </div>
        </section>
        <section className="min-w-0 rounded-3xl bg-white/[0.04] p-5">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#86868b]">{tx(locale, myCopy.next)}</h2>
          {next ? (
            <>
              <p className="display mt-2 text-5xl tabular-nums text-[#f7931a]">{days <= 0 ? tx(locale, myCopy.today) : fill(locale, myCopy.inDays, { n: days })}</p>
              <p className="mt-2 text-[17px] font-medium">{tx(locale, next.title)}</p>
              <p className="mt-1 text-sm text-[#a1a1aa]">{new Date(next.date + 'T12:00:00Z').toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · {tx(locale, next.means)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className="btn" href={'/calendar.ics?lang=' + locale + '&id=' + next.id}>{tx(locale, myCopy.addCal)}</a>
                <a className="btn btn-ghost" href={'/calendar.ics?lang=' + locale}>{tx(locale, myCopy.allCal)}</a>
              </div>
              {deadlines.length > 1 ? (
                <ul className="mt-4 divide-y divide-white/[0.06] text-sm">
                  {deadlines.slice(1).map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-3 py-2">
                      <span className="min-w-0">{tx(locale, d.title)} <span className="text-[#86868b]">· {d.date}</span></span>
                      <a href={'/calendar.ics?lang=' + locale + '&id=' + d.id} className="shrink-0 text-[#f7931a] hover:underline" aria-label={tx(locale, myCopy.addCal) + ': ' + tx(locale, d.title)}>.ics</a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          ) : (
            <p className="mt-2 text-[15px] text-[#a1a1aa]">{fill(locale, myCopy.noDeadline, { c: name })}</p>
          )}
        </section>
      </div>

      <section className="mt-4 rounded-3xl bg-white/[0.04] p-5">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#86868b]">{tx(locale, myCopy.tax)}</h2>
        <p className="mt-2 leading-relaxed">{tx(locale, country.taxSummary)}</p>
        {country.taxSourceUrl ? <p className="mt-2 text-sm"><a className="text-[#f7931a] hover:underline" href={country.taxSourceUrl} rel="noreferrer">{country.taxSourceLabel ?? country.taxSourceUrl}</a></p> : null}
        {country.taxCertainty !== 'verified' ? <p className="mt-2 text-sm text-[#f5b041]">{tx(locale, ui.taxUnknownAmount)}</p> : null}
      </section>

      <section className="mt-4 rounded-3xl bg-white/[0.04] p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#86868b]">{tx(locale, myCopy.checklist)}</h2>
          <span className="text-sm tabular-nums text-[#a1a1aa]">{fill(locale, myCopy.done, { n: done, t: items.length })}</span>
        </div>
        <ul className="mt-3 divide-y divide-white/[0.06]">
          {items.map((i) => {
            const href = i.href(locale, code);
            return (
              <li key={i.id} className="flex items-start gap-3 py-3">
                <input id={'chk-' + i.id} type="checkbox" checked={!!checks[i.id]} onChange={() => toggle(i.id)} className="mt-1 h-5 w-5 shrink-0 accent-[#f7931a]" />
                <div className="min-w-0">
                  <label htmlFor={'chk-' + i.id} className={'text-[16px] font-medium ' + (checks[i.id] ? 'text-[#86868b] line-through' : '')}>{tx(locale, i.label)}</label>
                  <p className="text-sm text-[#a1a1aa]">
                    {tx(locale, i.why)}{' '}
                    {i.external ? <a href={href} rel="noreferrer" className="text-[#f7931a] hover:underline">→</a> : <Link href={href} className="text-[#f7931a] hover:underline">→</Link>}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#86868b]">{tx(locale, myCopy.links)}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link className="btn btn-ghost" href={'/' + locale + '/checker?c=' + code}>{tx(locale, ui.navChecker)}</Link>
          <Link className="btn btn-ghost" href={'/' + locale + '/sats-tax?c=' + code}>{tx(locale, extraNav.satsTax)}</Link>
          <Link className="btn btn-ghost" href={'/' + locale + '/platforms'}>{tx(locale, ui.navPlatforms)}</Link>
          <Link className="btn btn-ghost" href={'/' + locale + '/changes'}>{tx(locale, extraNav.changes)}</Link>
          <a className="btn btn-ghost" href={country.regulatorUrl} rel="noreferrer">{country.regulatorName}</a>
        </div>
      </section>
      <p className="mt-8 text-xs text-[#86868b]">{tx(locale, myCopy.pickHint)} {tx(locale, ui.disclaimerShort)}</p>
    </div>
  );
}

/** Small strip on the home page: your country at a glance, or a nudge to pick one. */
export function MyStrip({ locale }: { locale: Locale }) {
  const home = useHome();
  if (home === null) return <div className="h-11" />;
  if (!home) {
    return (
      <Link href={'/' + locale + '/my'} className="pill-announce mx-auto inline-flex min-h-11 items-center gap-2 px-4 text-sm">
        <span aria-hidden="true">📍</span> {tx(locale, myCopy.pick)} →
      </Link>
    );
  }
  const c = countryByCode[home];
  const s = scoreByCode[home];
  const next = deadlinesFor(c)[0];
  return (
    <Link href={'/' + locale + '/my'} className="pill-announce mx-auto inline-flex min-h-11 max-w-full flex-wrap items-center justify-center gap-x-2 px-4 py-1 text-sm">
      <span className="font-medium text-white">{tx(locale, c.name)}</span>
      {s ? <span className="tabular-nums">· {s.score}</span> : null}
      {next ? <span className="text-[#a1a1aa]">· {tx(locale, myCopy.next)} {fill(locale, myCopy.inDays, { n: Math.max(0, daysUntil(next.date)) })}</span> : null}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function SetMine({ locale, code }: { locale: Locale; code: string }) {
  const home = useHome();
  if (home === null) return null;
  const mine = home === code;
  return (
    <button type="button" onClick={() => saveHome(code)} disabled={mine} aria-pressed={mine} className={'btn ' + (mine ? 'btn-ghost' : '')}>
      {mine ? '✓ ' + tx(locale, myCopy.isMine) : tx(locale, myCopy.set)}
    </button>
  );
}
