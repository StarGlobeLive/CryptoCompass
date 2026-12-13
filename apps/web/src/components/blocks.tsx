import { tx, type Country, type L10n, type Locale, type Source } from '@cryptoclarity/content';
import { ui } from '@cryptoclarity/content';

export function Disclaimer({ locale }: { locale: Locale }) {
  return <p className="mt-6 text-sm text-[#b7b0a4]">{tx(locale, ui.resultDisclaimer)} {tx(locale, ui.disclaimerShort)}</p>;
}

export function Sources({ locale, sources }: { locale: Locale; sources: Source[] }) {
  return (
    <ul className="mt-4 space-y-2 text-sm">
      {sources.map((source) => (
        <li key={source.url}>
          <a className="text-[#f7931a] underline-offset-4 hover:underline" href={source.url} rel="noreferrer">
            {source.label}
          </a>
          <span className="text-[#b7b0a4]"> · {tx(locale, ui.cardChecked)} {source.lastChecked}</span>
        </li>
      ))}
    </ul>
  );
}

export function CountryFacts({ locale, country }: { locale: Locale; country: Country }) {
  const rows: [L10n, string][] = [
    [ui.cardRegulator, `${country.regulatorName}. ${tx(locale, country.regulatorNote)}`],
    [ui.cardMica, tx(locale, country.mica)],
    [ui.cardTax, tx(locale, country.taxSummary)],
    [ui.cardDac8, tx(locale, country.dac8)],
    [ui.cardExceptions, tx(locale, country.exceptions)],
    [ui.cardBitcoin, tx(locale, country.bitcoin)],
  ];
  return (
    <article className="panel rounded-3xl p-5 sm:p-7">
      <p className="text-xs uppercase tracking-[0.2em] text-[#f7931a]">{country.region === 'eu' ? tx(locale, ui.regionEu) : country.region === 'eea' ? tx(locale, ui.regionEea) : tx(locale, ui.regionOther)}</p>
      <h2 className="display mt-2 text-5xl">{tx(locale, country.name)}</h2>
      <p className="mt-2 text-sm text-[#b7b0a4]">{country.taxCertainty === 'verified' ? tx(locale, ui.taxVerified) : tx(locale, ui.taxUnknown)}</p>
      <dl className="mt-6 space-y-5">
        {rows.map(([label, value]) => (
          <div key={label.en}>
            <dt className="text-xs uppercase tracking-[0.16em] text-[#f7931a]">{tx(locale, label)}</dt>
            <dd className="mt-1 text-[15px] leading-relaxed text-[#f6f1e8]">{value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-6 text-sm uppercase tracking-[0.16em] text-[#f7931a]">{tx(locale, ui.cardSources)}</h3>
      <ul className="mt-2 space-y-1 text-sm">
        {country.links.map((link) => (
          <li key={link.url}>
            <a className="text-[#f7931a] hover:underline" href={link.url} rel="noreferrer">{tx(locale, link.label)}</a>
          </li>
        ))}
      </ul>
      <Disclaimer locale={locale} />
    </article>
  );
}
