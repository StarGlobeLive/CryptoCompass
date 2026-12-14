'use client';

import {
  badges,
  badgesFor,
  buildChecklist,
  countries,
  scoreByCode,
  decodeAnswers,
  encodeAnswers,
  questions,
  tx,
  ui,
  type Explainer,
  type Locale,
} from '@cryptoclarity/content';
import { formatServices, register, searchPlatforms } from '@cryptoclarity/content/register';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Disclaimer, Sources } from './blocks';
import { useDepth } from './frame';
import { ShareX } from './share';
import { ConfidenceBadge, Gauge, SubBars } from './score';
import { Linked } from './terms';

export function ExplainerView({ locale, explainer }: { locale: Locale; explainer: Explainer }) {
  const depth = useDepth();
  const reduce = useReducedMotion();
  const layer = depth === 'pro' ? explainer.pro : explainer.simple;
  const usedIntro = new Set<string>();
  const usedFlow = new Set<string>();
  return (
    <article>
      <p className="text-xs uppercase tracking-[0.22em] text-[#f7931a]">{tx(locale, explainer.eyebrow)}</p>
      <h1 className="display mt-2 text-6xl">{tx(locale, explainer.title)}</h1>
      <p className="mt-4 max-w-3xl text-xl leading-relaxed">{tx(locale, explainer.analogy)}</p>
      <p className="mt-6 max-w-3xl text-[#c7c7cc]"><Linked locale={locale} text={tx(locale, layer.lede)} used={usedIntro} /></p>
      <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5">
        {layer.points.map((point) => (
          <li key={point.en}><Linked locale={locale} text={tx(locale, point)} used={usedIntro} /></li>
        ))}
      </ul>
      <h2 className="display mt-10 text-4xl">{tx(locale, ui.flowTitle)}</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-4">
        {explainer.flow.map((step, index) => (
          <motion.li key={step.title.en} className="panel rounded-2xl p-4" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
            <p className="display text-3xl text-[#f7931a]">0{index + 1}</p>
            <p className="mt-2 font-semibold">{tx(locale, step.title)}</p>
            <p className="mt-2 text-sm text-[#c7c7cc]"><Linked locale={locale} text={tx(locale, step.body)} used={usedFlow} /></p>
          </motion.li>
        ))}
      </ol>
      <aside className="panel mt-8 rounded-3xl p-5">
        <h2 className="text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.meansTitle)}</h2>
        <p className="mt-2"><Linked locale={locale} text={tx(locale, depth === 'pro' ? explainer.means.pro : explainer.means.simple)} /></p>
      </aside>
      <h2 className="mt-8 text-sm uppercase tracking-[0.18em] text-[#f7931a]">{tx(locale, ui.cardSources)}</h2>
      <Sources locale={locale} sources={explainer.sources} />
      <ShareX locale={locale} text={tx(locale, explainer.title)} path={'/' + locale + '/learn/' + explainer.slug} />
      <Disclaimer locale={locale} />
    </article>
  );
}

export function CompareTool({ locale }: { locale: Locale }) {
  const [picked, setPicked] = useState<string[]>(['BE', 'NL', 'CH']);
  function toggle(code: string) {
    setPicked((current) => {
      if (current.includes(code)) return current.filter((item) => item !== code);
      if (current.length >= 3) return [...current.slice(1), code];
      return [...current, code];
    });
  }
  const rows = [
    ['regulator', ui.cardRegulator, (code: string) => countries.find((c) => c.code === code)?.regulatorName || ''],
    ['mica', ui.cardMica, (code: string) => tx(locale, countries.find((c) => c.code === code)!.mica)],
    ['tax', ui.cardTax, (code: string) => tx(locale, countries.find((c) => c.code === code)!.taxSummary)],
    ['dac8', ui.cardDac8, (code: string) => tx(locale, countries.find((c) => c.code === code)!.dac8)],
    ['btc', ui.cardBitcoin, (code: string) => tx(locale, countries.find((c) => c.code === code)!.bitcoin)],
  ] as const;
  return (
    <div>
      <h1 className="display text-6xl">{tx(locale, ui.compareTitle)}</h1>
      <p className="mt-3 max-w-2xl text-[#c7c7cc]">{tx(locale, ui.compareHint)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {countries.map((country) => (
          <button key={country.code} type="button" onClick={() => toggle(country.code)} className={`min-h-10 rounded-full px-3 text-sm ${picked.includes(country.code) ? 'bg-[#f7931a] text-black' : 'border border-[rgba(247,147,26,0.3)]'}`}>
            {tx(locale, country.name)}
          </button>
        ))}
      </div>
      <div className="no-scrollbar -mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <table className="w-full border-separate border-spacing-2 text-left text-sm" style={{ minWidth: 104 + picked.length * 236 }}>
          <thead>
            <tr>
              <th />
              {picked.map((code) => (
                <th key={'g' + code} className="panel hud rounded-2xl p-4 align-top">
                  <div className="flex flex-col items-center gap-2">
                    <Gauge value={scoreByCode[code].score} size={104} label={code} />
                    <ConfidenceBadge locale={locale} level={scoreByCode[code].level} confidence={scoreByCode[code].confidence} />
                  </div>
                  <div className="mt-4 text-left font-normal"><SubBars locale={locale} score={scoreByCode[code]} compact /></div>
                </th>
              ))}
            </tr>
            <tr>
              <th />
              {picked.map((code) => (
                <th key={code} className="display text-2xl">{tx(locale, countries.find((c) => c.code === code)!.name)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([id, label, value]) => (
              <tr key={id}>
                <th className="sticky left-0 z-10 w-24 bg-black align-top text-[11px] uppercase tracking-[0.12em] text-[#f7931a] sm:w-36 sm:text-xs">{tx(locale, label)}</th>
                {picked.map((code) => (
                  <td key={code} className="panel align-top rounded-2xl p-3 leading-relaxed">{value(code)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Disclaimer locale={locale} />
    </div>
  );
}

export function Checker({ locale, initial }: { locale: Locale; initial?: string }) {
  const decoded = useMemo(() => (initial ? decodeAnswers(initial) : null), [initial]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(decoded || {});
  const [done, setDone] = useState(Boolean(decoded));
  const [copied, setCopied] = useState(false);
  const [owned, setOwned] = useState<string[]>([]);
  const visible = questions.filter((question) => !question.showIf || question.showIf.values.includes(answers[question.showIf.question] || ''));
  const current = visible[step];

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const raw = window.localStorage.getItem('cryptoclarity.badges');
      setOwned(raw ? (JSON.parse(raw) as string[]) : []);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  function choose(id: string) {
    const next = { ...answers, [current.id]: id };
    setAnswers(next);
    if (step + 1 >= visible.length) {
      setDone(true);
      const earned = new Set([...(JSON.parse(window.localStorage.getItem('cryptoclarity.badges') || '[]') as string[]), ...badgesFor(next)]);
      const list = [...earned];
      window.localStorage.setItem('cryptoclarity.badges', JSON.stringify(list));
      setOwned(list);
    } else setStep(step + 1);
  }

  async function share() {
    const url = new URL(window.location.href);
    url.searchParams.set('r', encodeAnswers(answers));
    await navigator.clipboard.writeText(url.toString());
    setCopied(true);
  }

  if (!done && current) {
    return (
      <div>
        <h1 className="display text-6xl">{tx(locale, ui.checkerTitle)}</h1>
        <p className="mt-3 max-w-2xl text-[#c7c7cc]">{tx(locale, ui.checkerHint)}</p>
        <div className="panel mt-6 rounded-3xl p-6">
          <p className="text-xs text-[#f7931a]">{step + 1} / {visible.length}</p>
          <h2 className="mt-2 text-2xl">{tx(locale, current.prompt)}</h2>
          <div className="mt-4 grid gap-2">
            {current.choices.map((choice) => (
              <button key={choice.id} type="button" className="min-h-12 rounded-2xl border border-[rgba(247,147,26,0.35)] px-4 text-left hover:bg-[#f7931a] hover:text-black" onClick={() => choose(choice.id)}>
                {tx(locale, choice.label)}
              </button>
            ))}
          </div>
          {step > 0 ? <button type="button" className="mt-4 min-h-11" onClick={() => setStep(step - 1)}>{tx(locale, ui.back)}</button> : null}
        </div>
      </div>
    );
  }

  const items = buildChecklist(answers);
  return (
    <div>
      <h1 className="display text-6xl">{tx(locale, ui.checkerTitle)}</h1>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="panel rounded-2xl p-4">
            <h2 className="text-xl">{tx(locale, item.title)}</h2>
            <p className="mt-2 text-[#c7c7cc]">{tx(locale, item.body)}</p>
            <Sources locale={locale} sources={item.sources} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="min-h-11 rounded-full bg-[#f7931a] px-4 text-black" onClick={() => void share()}>{copied ? tx(locale, ui.copied) : tx(locale, ui.share)}</button>
        <button type="button" className="min-h-11" onClick={() => { setDone(false); setStep(0); setAnswers({}); }}>{tx(locale, ui.restart)}</button>
      </div>
      <h2 className="mt-8 text-sm uppercase tracking-[0.16em] text-[#f7931a]">{tx(locale, ui.badgesTitle)}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {badges.filter((badge) => owned.includes(badge.id)).map((badge) => (
          <li key={badge.id} className="rounded-full border border-[#f7931a] px-3 py-2 text-sm">{tx(locale, badge.title)}</li>
        ))}
      </ul>
      <Disclaimer locale={locale} />
    </div>
  );
}

export function PlatformSearch({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState('');
  const [ran, setRan] = useState(false);
  const result = query.trim().length >= 2 ? searchPlatforms(query) : null;

  function remember() {
    if (!ran && query.trim().length >= 2) {
      const earned = new Set([...(JSON.parse(window.localStorage.getItem('cryptoclarity.badges') || '[]') as string[]), 'register-reader']);
      window.localStorage.setItem('cryptoclarity.badges', JSON.stringify([...earned]));
      setRan(true);
    }
  }

  return (
    <div>
      <h1 className="display text-6xl">{tx(locale, ui.platformsTitle)}</h1>
      <p className="mt-3 max-w-2xl text-[#c7c7cc]">{tx(locale, ui.platformsHint)}</p>
      <p className="mt-2 text-sm text-[#a1a1aa]">
        {tx(locale, ui.snapshot)} {register.downloadedAt} · {tx(locale, ui.esmaUpdated)} {register.esmaPageUpdated} · {registerCountsSafe()}
      </p>
      <a className="text-sm text-[#f7931a]" href={register.sourceUrl} rel="noreferrer">{register.sourceUrl}</a>
      <form className="mt-4" onSubmit={(event) => { event.preventDefault(); remember(); }}>
        <input value={query} onChange={(event) => setQuery(event.target.value)} onBlur={remember} placeholder={tx(locale, ui.platformsPlaceholder)} className="min-h-12 w-full rounded-full border border-[rgba(247,147,26,0.4)] bg-black px-4" aria-label={tx(locale, ui.platformsPlaceholder)} />
      </form>
      {result && result.authorised.length + result.nonCompliant.length + result.issuers.length + result.whitePapers.length === 0 ? <p className="mt-4">{tx(locale, ui.platformsNone)}</p> : null}
      {result?.nonCompliant.length ? (
        <section className="mt-6">
          <h2 className="text-[#f7931a]">{tx(locale, ui.platformsWarn)}</h2>
          <ul className="mt-2 space-y-2">{result.nonCompliant.map((row) => <li key={`${row.commercialName}-${row.decisionDate}`} className="panel rounded-2xl p-4"><strong>{row.commercialName}</strong> · {row.home}<p className="mt-1 text-sm">{row.reason}</p></li>)}</ul>
        </section>
      ) : null}
      {result?.authorised.length ? (
        <section className="mt-6">
          <h2>{tx(locale, ui.platformsAuthorised)}</h2>
          <ul className="mt-2 space-y-2">
            {result.authorised.map((row) => (
              <li key={`${row.lei}-${row.legalName}`} className="panel rounded-2xl p-4">
                <strong>{row.commercialName}</strong> <span className="text-[#a1a1aa]">{row.legalName}</span>
                {row.endedOn ? <span className="ml-2 text-[#f7931a]">{tx(locale, ui.ended)} {row.endedOn}</span> : null}
                <p className="mt-1 text-sm">{tx(locale, ui.homeState)} {row.home} · {row.authority}</p>
                <p className="mt-1 text-sm">{tx(locale, ui.services)}: {formatServices(row.services, locale)}</p>
                <p className="mt-1 text-sm text-[#a1a1aa]">{tx(locale, ui.passports)}: {row.passports.join(', ')}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {result?.issuers.length ? (
        <section className="mt-6">
          <h2>{tx(locale, ui.platformsStable)}</h2>
          <ul className="mt-2 space-y-2">{result.issuers.map((row) => <li key={`${row.lei}-${row.kind}`} className="panel rounded-2xl p-4">{row.kind} · {row.commercialName} · {row.home}</li>)}</ul>
        </section>
      ) : null}
      {result?.whitePapers.length ? (
        <section className="mt-6">
          <h2>{tx(locale, ui.platformsPaper)}</h2>
          <p className="mt-1 text-sm text-[#a1a1aa]">{tx(locale, ui.paperWarning)}</p>
          <ul className="mt-2 space-y-2">{result.whitePapers.map((row) => <li key={row.url || row.name} className="text-sm">{row.name} · {row.home}</li>)}</ul>
        </section>
      ) : null}
      <Disclaimer locale={locale} />
    </div>
  );
}

function registerCountsSafe() {
  return `${register.casps.length} CASP · ${register.nonCompliant.length} NCASP · ${register.stablecoinIssuers.length} EMT/ART · ${register.whitePapers.length} white papers`;
}
