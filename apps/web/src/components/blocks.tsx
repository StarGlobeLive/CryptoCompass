import { tx, type Country, type L10n, type Locale, type Source } from '@cryptoclarity/content';
import { ui } from '@cryptoclarity/content';

export function Disclaimer({ locale }: { locale: Locale }) {
  return <p className="mt-6 text-sm text-[#a1a1aa]">{tx(locale, ui.resultDisclaimer)} {tx(locale, ui.disclaimerShort)}</p>;
}

export function Sources({ locale, sources }: { locale: Locale; sources: Source[] }) {
  return (
    <ul className="mt-4 space-y-2 text-sm">
      {sources.map((source) => (
        <li key={source.url}>
          <a className="text-[#f7931a] underline-offset-4 hover:underline" href={source.url} rel="noreferrer">
            {source.label}
          </a>
          <span className="text-[#a1a1aa]"> · {tx(locale, ui.cardChecked)} {source.lastChecked}</span>
        </li>
      ))}
    </ul>
  );
}

export function CountryFacts({ locale, country }: { locale: Locale; country: Country }) {
  const rows: [L10n, string][] = [
    [ui.cardRegulator, `${country.regulatorName}. ${tx(locale, country.regulatorNote)}`],
    [country.area === 'world' ? ui.cardRegime : ui.cardMica, tx(locale, country.mica)],
    [ui.cardTax, tx(locale, country.taxSummary)],
    [country.area === 'world' ? ui.cardReporting : ui.cardDac8, tx(locale, country.dac8)],
    [ui.cardExceptions, tx(locale, country.exceptions)],
    [ui.cardBitcoin, tx(locale, country.bitcoin)],
  ];
  return (
    <article className="py-2">
      <p className="kicker kicker-reg">{country.area === 'world' ? tx(locale, ui.regionWorld) : country.region === 'eu' ? tx(locale, ui.regionEu) : country.region === 'eea' ? tx(locale, ui.regionEea) : tx(locale, ui.regionOther)}</p>
      <h2 className="display mt-2 text-5xl">{tx(locale, country.name)}</h2>
      <p className="mt-3"><span className={country.taxCertainty === 'verified' ? 'tag tag-safe' : 'tag tag-warn'}>{country.taxCertainty === 'verified' ? tx(locale, ui.taxVerified) : tx(locale, ui.taxUnknown)}</span></p>
      <dl className="mt-6 divide-hair">
        {rows.map(([label, value]) => (
          <div key={label.en} className="py-5">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8fb0f5]">{tx(locale, label)}</dt>
            <dd className="mt-2 text-[16px] leading-relaxed text-[#d1d1d6]">{value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8e8e93]">{tx(locale, ui.cardSources)}</h3>
      <ul className="mt-2 space-y-1 text-sm">
        {country.links.map((link) => (
          <li key={link.url}>
            <a className="text-[#8fb0f5] hover:underline" href={link.url} rel="noreferrer">{tx(locale, link.label)}</a>
          </li>
        ))}
      </ul>
      <Disclaimer locale={locale} />
    </article>
  );
}
