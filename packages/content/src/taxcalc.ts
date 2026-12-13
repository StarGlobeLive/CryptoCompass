import { L } from './locale';
import { SRC } from './sources';
import type { L10n, Source } from './types';

export const taxCountries = ['BE', 'FR', 'DE', 'NL', 'CH'] as const;
export type TaxCountry = (typeof taxCountries)[number];

export type TaxInput = {
  country: string;
  sats: number;
  buyEur: number;
  buyDate: string;
  sellEur: number;
  sellDate: string;
  /** Belgium only: value of the same sats on 31 December 2025, if known. */
  value2025?: number;
};

export type TaxResult =
  | { status: 'unavailable'; note: L10n }
  | { status: 'invalid'; note: L10n }
  | {
      status: 'ok';
      gainEur: number;
      gainSats: number | null;
      taxableEur: number | null;
      taxEur: number | null;
      notes: L10n[];
      rule: L10n;
      source: Source;
    };

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

function oneYearLater(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y + 1}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export const taxCopy = {
  invalid: L('Enter a positive sats amount, both euro amounts and a sell date on or after the buy date.', 'Vul een positief aantal sats, beide eurobedragen en een verkoopdatum op of na de aankoopdatum in.', 'Saisissez un nombre de sats positif, les deux montants en euros et une date de vente égale ou postérieure à l’achat.', 'Gib eine positive Sats-Menge, beide Eurobeträge und ein Verkaufsdatum am oder nach dem Kaufdatum ein.'),
  unavailable: L('Not available: this snapshot has no verified official tax data for that country.', 'Niet beschikbaar: deze momentopname heeft geen geverifieerde officiële belastinggegevens voor dat land.', 'Non disponible : cet instantané n’a pas de données fiscales officielles vérifiées pour ce pays.', 'Nicht verfügbar: dieser Stand hat keine geprüften amtlichen Steuerdaten für dieses Land.'),
  loss: L('This example shows no gain. Whether and how a loss can be offset is not modelled here.', 'Dit voorbeeld toont geen winst. Of en hoe een verlies verrekend kan worden, zit hier niet in.', 'Cet exemple ne montre pas de gain. L’imputation éventuelle d’une perte n’est pas modélisée ici.', 'Dieses Beispiel zeigt keinen Gewinn. Ob und wie ein Verlust verrechnet werden kann, ist nicht abgebildet.'),
  oneLot: L('Assumes one purchase and one sale of the same sats, no other gains or disposals that year, private holding, and fees included in the amounts.', 'Gaat uit van één aankoop en één verkoop van dezelfde sats, geen andere winsten of verkopen dat jaar, privébezit, en kosten inbegrepen in de bedragen.', 'Suppose un seul achat et une seule vente des mêmes sats, aucun autre gain ni cession dans l’année, une détention privée et des frais inclus.', 'Annahme: ein Kauf und ein Verkauf derselben Sats, keine anderen Gewinne oder Veräusserungen im Jahr, Privatvermögen, Gebühren in den Beträgen enthalten.'),
};

export function taxExample(input: TaxInput): TaxResult {
  const { country, sats, buyEur, sellEur, buyDate, sellDate } = input;
  if (!(taxCountries as readonly string[]).includes(country)) return { status: 'unavailable', note: taxCopy.unavailable };
  if (!(sats > 0) || !(buyEur >= 0) || !(sellEur >= 0) || !buyDate || !sellDate || sellDate < buyDate) return { status: 'invalid', note: taxCopy.invalid };
  const gainOf = (cost: number) => sellEur - cost;
  const toSats = (eur: number) => (sellEur > 0 ? Math.round((eur / sellEur) * sats) : null);
  const notes: L10n[] = [taxCopy.oneLot];

  if (country === 'BE') {
    const rule = L('FPS Finance: 10% on gains from selling financial assets, cryptocurrencies included, from 1 January 2026; first €10,000 of gains a year exempt; for assets bought before 2026 the 31 December 2025 value can be the cost when higher.', 'FOD Financiën: 10% op meerwaarden bij verkoop van financiële activa, cryptomunten inbegrepen, vanaf 1 januari 2026; de eerste 10.000 euro meerwaarde per jaar vrijgesteld; voor activa gekocht vóór 2026 kan de waarde op 31 december 2025 de kostprijs zijn als die hoger is.', 'SPF Finances : 10 % sur les plus-values de cession d’actifs financiers, cryptomonnaies comprises, depuis le 1er janvier 2026 ; premiers 10 000 € de plus-value par an exonérés ; pour les actifs achetés avant 2026, la valeur au 31 décembre 2025 peut servir de coût si elle est plus élevée.', 'FÖD Finanzen: 10 % auf Gewinne aus dem Verkauf von Finanzwerten, Kryptowährungen eingeschlossen, ab 1. Januar 2026; die ersten 10.000 Euro Gewinn pro Jahr steuerfrei; für vor 2026 gekaufte Werte kann der höhere Wert vom 31. Dezember 2025 als Kosten gelten.');
    if (sellDate < '2026-01-01') {
      return { status: 'ok', gainEur: gainOf(buyEur), gainSats: toSats(gainOf(buyEur)), taxableEur: null, taxEur: null, rule, source: SRC.fod, notes: [...notes, L('Sale before 2026: the 10% regime does not apply to it. The earlier treatment is not modelled here.', 'Verkoop vóór 2026: het stelsel van 10% geldt er niet voor. De vroegere behandeling zit hier niet in.', 'Vente avant 2026 : le régime de 10 % ne s’y applique pas. Le traitement antérieur n’est pas modélisé ici.', 'Verkauf vor 2026: die 10-%-Regel gilt nicht. Die frühere Behandlung ist nicht abgebildet.')] };
    }
    let cost = buyEur;
    if (buyDate < '2026-01-01' && input.value2025 && input.value2025 > buyEur) {
      cost = input.value2025;
      notes.push(L('Cost raised to your 31 December 2025 value because it is higher than the purchase price.', 'Kostprijs verhoogd tot je waarde op 31 december 2025 omdat die hoger is dan de aankoopprijs.', 'Coût relevé à votre valeur du 31 décembre 2025, plus élevée que le prix d’achat.', 'Kosten auf deinen Wert vom 31. Dezember 2025 angehoben, da höher als der Kaufpreis.'));
    }
    const gain = gainOf(cost);
    if (gain <= 0) return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, rule, source: SRC.fod, notes: [...notes, taxCopy.loss] };
    if (sellDate >= '2027-01-01') notes.push(L('The €10,000 exemption is the amount FPS Finance states for the first year; the amount for later years is not confirmed here.', 'De vrijstelling van 10.000 euro is het bedrag dat de FOD Financiën voor het eerste jaar vermeldt; het bedrag voor latere jaren is hier niet bevestigd.', 'L’exonération de 10 000 € est le montant indiqué par le SPF pour la première année ; celui des années suivantes n’est pas confirmé ici.', 'Der Freibetrag von 10.000 Euro ist der für das erste Jahr genannte Betrag; spätere Jahre sind hier nicht bestätigt.'));
    const taxable = Math.max(0, gain - 10_000);
    return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: taxable, taxEur: taxable * 0.1, rule, source: SRC.fod, notes };
  }

  if (country === 'FR') {
    const rule = L('impots.gouv.fr: private gains on digital assets taxed at a flat 31.4% (12.8% income tax + 18.6% social levies) unless you opt for the scale; outside the tax when the year’s disposal proceeds do not exceed €305.', 'impots.gouv.fr: private winsten op digitale activa belast tegen een vlak tarief van 31,4% (12,8% inkomstenbelasting + 18,6% sociale heffingen) tenzij je voor de schaal kiest; geen belasting als de verkoopopbrengst van het jaar niet boven 305 euro gaat.', 'impots.gouv.fr : plus-values privées sur actifs numériques imposées au taux forfaitaire de 31,4 % (12,8 % d’impôt sur le revenu + 18,6 % de prélèvements sociaux), sauf option pour le barème ; hors champ si les cessions de l’année ne dépassent pas 305 €.', 'impots.gouv.fr: private Gewinne aus digitalen Vermögenswerten pauschal mit 31,4 % (12,8 % Einkommensteuer + 18,6 % Sozialabgaben), ausser bei Option für den Tarif; keine Steuer, wenn die Jahreserlöse 305 Euro nicht übersteigen.');
    notes.push(L('France computes gains with a whole-portfolio formula (Article 150 VH bis). With a single buy and a full sale it equals sale minus cost. The rate shown is the one on the current page; earlier years may differ.', 'Frankrijk berekent winsten met een formule voor de hele portefeuille (artikel 150 VH bis). Bij één aankoop en een volledige verkoop is dat verkoop min kostprijs. Het getoonde tarief is dat van de huidige pagina; vroegere jaren kunnen verschillen.', 'La France calcule le gain par une formule sur l’ensemble du portefeuille (article 150 VH bis). Avec un seul achat et une vente totale, cela revient à prix de vente moins coût. Le taux affiché est celui de la page actuelle ; les années antérieures peuvent différer.', 'Frankreich rechnet mit einer Formel über das ganze Portfolio (Artikel 150 VH bis). Bei einem Kauf und vollständigem Verkauf entspricht das Erlös minus Kosten. Der Satz ist der der aktuellen Seite; frühere Jahre können abweichen.'));
    const gain = gainOf(buyEur);
    if (sellEur <= 305) return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, rule, source: SRC.impots, notes: [...notes, L('Proceeds of €305 or less in the year: outside the tax in this example.', 'Opbrengst van 305 euro of minder in het jaar: in dit voorbeeld buiten de belasting.', 'Cessions de 305 € ou moins dans l’année : hors champ dans cet exemple.', 'Erlöse von höchstens 305 Euro im Jahr: in diesem Beispiel steuerfrei.')] };
    if (gain <= 0) return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, rule, source: SRC.impots, notes: [...notes, taxCopy.loss] };
    return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: gain, taxEur: gain * 0.314, rule, source: SRC.impots, notes };
  }

  if (country === 'DE') {
    const rule = L('BMF letter, 6 March 2025: crypto held as private assets is taxable only if sold within one year of acquisition; tax-free if total private disposal profit in the year is below €1,000 (a threshold, not an allowance).', 'BMF-brief, 6 maart 2025: crypto als privévermogen is enkel belastbaar bij verkoop binnen één jaar na aankoop; belastingvrij als de totale winst uit private vervreemdingen in het jaar onder 1.000 euro blijft (een drempel, geen vrijstelling).', 'Lettre du BMF du 6 mars 2025 : la crypto détenue à titre privé n’est imposable que si elle est vendue dans l’année ; exonérée si le gain total des cessions privées de l’année est inférieur à 1 000 € (un seuil, pas un abattement).', 'BMF-Schreiben vom 6. März 2025: privat gehaltene Kryptowerte sind nur bei Verkauf innerhalb eines Jahres steuerbar; steuerfrei, wenn der Gesamtgewinn privater Veräusserungen im Jahr unter 1.000 Euro liegt (Freigrenze, kein Freibetrag).');
    const gain = gainOf(buyEur);
    if (sellDate > oneYearLater(buyDate)) return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, rule, source: SRC.bmf, notes: [...notes, L('Held for more than one year: not taxable in this example.', 'Meer dan één jaar aangehouden: niet belastbaar in dit voorbeeld.', 'Détenu plus d’un an : non imposable dans cet exemple.', 'Länger als ein Jahr gehalten: in diesem Beispiel nicht steuerbar.')] };
    if (gain <= 0) return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, rule, source: SRC.bmf, notes: [...notes, taxCopy.loss] };
    if (gain < 1000) return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, rule, source: SRC.bmf, notes: [...notes, L('Gain below €1,000 and no other private disposal gains assumed: tax-free in this example.', 'Winst onder 1.000 euro en geen andere private vervreemdingswinsten verondersteld: belastingvrij in dit voorbeeld.', 'Gain inférieur à 1 000 € et aucun autre gain de cession privée supposé : exonéré dans cet exemple.', 'Gewinn unter 1.000 Euro und keine weiteren privaten Veräusserungsgewinne angenommen: in diesem Beispiel steuerfrei.')] };
    return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: gain, taxEur: null, rule, source: SRC.bmf, notes: [...notes, L('The whole gain is taxable at your personal income tax rate, which this tool does not know. Tax amount: unknown.', 'De volledige winst is belastbaar tegen je persoonlijke inkomstentarief, dat deze tool niet kent. Belastingbedrag: onbekend.', 'Tout le gain est imposable à votre taux personnel d’impôt sur le revenu, que cet outil ne connaît pas. Montant de l’impôt : inconnu.', 'Der ganze Gewinn ist mit deinem persönlichen Einkommensteuersatz steuerpflichtig, den dieses Tool nicht kennt. Steuerbetrag: unbekannt.')] };
  }

  if (country === 'NL') {
    const gain = gainOf(buyEur);
    return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: null, taxEur: null, source: SRC.belast, rule: L('Belastingdienst: crypto holdings belong in box 3 at their value on 1 January. That page describes no separate tax on each realised bitcoin gain.', 'Belastingdienst: cryptobezit hoort in box 3 tegen de waarde op 1 januari. Die pagina beschrijft geen aparte belasting op elke gerealiseerde bitcoinwinst.', 'Belastingdienst : la crypto relève du box 3 à sa valeur au 1er janvier. Cette page ne décrit pas d’impôt séparé sur chaque gain réalisé.', 'Belastingdienst: Kryptobestände gehören mit dem Wert am 1. Januar in Box 3. Die Seite beschreibt keine gesonderte Steuer auf jeden realisierten Gewinn.'), notes: [...notes, L('The box 3 rate and method are not stated in this snapshot, so no tax amount is shown. Tax amount: unknown.', 'Het tarief en de methode van box 3 staan niet in deze momentopname, dus er wordt geen bedrag getoond. Belastingbedrag: onbekend.', 'Le taux et la méthode du box 3 ne figurent pas dans cet instantané : aucun montant n’est affiché. Montant de l’impôt : inconnu.', 'Satz und Methode der Box 3 stehen nicht in diesem Stand, daher kein Betrag. Steuerbetrag: unbekannt.')] };
  }

  const gain = gainOf(buyEur);
  return { status: 'ok', gainEur: gain, gainSats: toSats(gain), taxableEur: 0, taxEur: 0, source: SRC.estv, rule: L('ESTV: for a natural person holding payment tokens as private wealth, gains are in principle tax-free capital gains; holdings are subject to cantonal wealth tax at year-end value.', 'ESTV: voor een natuurlijke persoon die betaaltokens als privévermogen houdt, zijn winsten in principe belastingvrije vermogenswinsten; het bezit valt onder de kantonale vermogensbelasting tegen de waarde op jaareinde.', 'AFC : pour une personne physique détenant des jetons de paiement dans sa fortune privée, les gains sont en principe des gains en capital exonérés ; la détention est soumise à l’impôt cantonal sur la fortune à la valeur de fin d’année.', 'ESTV: bei natürlichen Personen mit Zahlungstoken im Privatvermögen sind Gewinne grundsätzlich steuerfreie Kapitalgewinne; der Bestand unterliegt der kantonalen Vermögenssteuer zum Jahresendwert.'), notes: [...notes, L('If volume, frequency, leverage or financing amount to self-employment, gains are taxable income. Cantonal wealth tax is not modelled.', 'Als volume, frequentie, hefboom of financiering op zelfstandige activiteit wijzen, zijn winsten belastbaar inkomen. De kantonale vermogensbelasting zit hier niet in.', 'Si le volume, la fréquence, le levier ou le financement révèlent une activité indépendante, les gains sont un revenu imposable. L’impôt cantonal sur la fortune n’est pas modélisé.', 'Deuten Volumen, Häufigkeit, Hebel oder Finanzierung auf Selbständigkeit, sind Gewinne steuerbares Einkommen. Die kantonale Vermögenssteuer ist nicht abgebildet.')] };
}

export { fmt as formatEur };
