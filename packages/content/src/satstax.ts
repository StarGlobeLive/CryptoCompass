import { countries } from './countries';
import { L } from './locale';
import { taxCountries, taxExample, type TaxResult } from './taxcalc';

export type SatsTaxInput = { sats: number; buyEur: number; buyDate: string; sellEur: number; sellDate: string; value2025?: number };
export type SatsTaxRow = { code: string; result: TaxResult; taxSats: number | null };

/** Same trade, every country with verified official tax rules, side by side. Everyone else: unknown. */
export function compareTax(input: SatsTaxInput) {
  const rows: SatsTaxRow[] = taxCountries.map((code) => {
    const result = taxExample({ country: code, ...input });
    const taxSats = result.status === 'ok' && result.taxEur !== null && input.sellEur > 0 ? Math.round((result.taxEur / input.sellEur) * input.sats) : null;
    return { code, result, taxSats };
  });
  rows.sort((a, b) => {
    const ta = a.result.status === 'ok' && a.result.taxEur !== null ? a.result.taxEur : Infinity;
    const tb = b.result.status === 'ok' && b.result.taxEur !== null ? b.result.taxEur : Infinity;
    return ta - tb;
  });
  const unknown = countries.filter((c) => !(taxCountries as readonly string[]).includes(c.code)).map((c) => c.code);
  return { rows, unknown };
}

/** Compact share token: sats.buy.buyDate.sell.sellDate[.value2025] */
export function encodeSatsTax(i: SatsTaxInput) {
  return [i.sats, Math.round(i.buyEur), i.buyDate, Math.round(i.sellEur), i.sellDate, i.value2025 ? Math.round(i.value2025) : ''].join('_').replace(/_$/, '');
}
export function decodeSatsTax(token: string | undefined | null): SatsTaxInput | null {
  if (!token) return null;
  const [s, b, bd, se, sd, v] = token.split('_');
  const out = { sats: Number(s), buyEur: Number(b), buyDate: bd, sellEur: Number(se), sellDate: sd, value2025: v ? Number(v) : undefined };
  if (!(out.sats > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(bd || '') || !/^\d{4}-\d{2}-\d{2}$/.test(sd || '')) return null;
  return out;
}

export const satsTaxCopy = {
  title: L('Sats tax, side by side', 'Sats-belasting, naast elkaar', 'L’impôt en sats, côte à côte', 'Sats-Steuer im Vergleich'),
  lede: L(
    'One trade in sats, the illustrative tax in every country where we verified the official rule. Everywhere else says unknown, because we do not guess.',
    'Eén transactie in sats, de illustratieve belasting in elk land waar we de officiële regel verifieerden. Overal elders staat onbekend, want we gokken niet.',
    'Une opération en sats, l’impôt illustratif dans chaque pays dont nous avons vérifié la règle officielle. Ailleurs : inconnu, car nous ne devinons pas.',
    'Ein Trade in Sats, die beispielhafte Steuer in jedem Land, dessen amtliche Regel wir geprüft haben. Überall sonst steht unbekannt, denn wir raten nicht.',
  ),
  warn: L(
    'Illustration only, not tax advice. One buy and one sale, private holding, simplified rules taken from each official page. Your own situation can differ: check the source and your tax office.',
    'Alleen een illustratie, geen belastingadvies. Eén aankoop en één verkoop, privébezit, vereenvoudigde regels uit elke officiële pagina. Jouw situatie kan verschillen: controleer de bron en je belastingdienst.',
    'Illustration uniquement, pas un conseil fiscal. Un achat et une vente, détention privée, règles simplifiées tirées de chaque page officielle. Votre situation peut différer : vérifiez la source et votre administration.',
    'Nur zur Veranschaulichung, keine Steuerberatung. Ein Kauf und ein Verkauf, Privatvermögen, vereinfachte Regeln aus jeder amtlichen Seite. Deine Lage kann abweichen: prüfe die Quelle und dein Finanzamt.',
  ),
  amount: L('Amount', 'Hoeveelheid', 'Montant', 'Menge'),
  enterAs: L('Enter prices as', 'Prijzen invoeren als', 'Saisir les prix en', 'Preise eingeben als'),
  total: L('Total €', 'Totaal €', 'Total €', 'Gesamt €'),
  perBtc: L('€ per BTC', '€ per BTC', '€ par BTC', '€ pro BTC'),
  buy: L('Bought', 'Gekocht', 'Acheté', 'Gekauft'),
  sell: L('Sold', 'Verkocht', 'Vendu', 'Verkauft'),
  on: L('on', 'op', 'le', 'am'),
  be2025: L('Belgium only: value on 31 Dec 2025 (€, optional)', 'Alleen België: waarde op 31 dec. 2025 (€, optioneel)', 'Belgique uniquement : valeur au 31 déc. 2025 (€, facultatif)', 'Nur Belgien: Wert am 31. Dez. 2025 (€, optional)'),
  gain: L('Gain', 'Winst', 'Gain', 'Gewinn'),
  tax: L('Illustrative tax', 'Illustratieve belasting', 'Impôt illustratif', 'Beispielsteuer'),
  inSats: L('in sats at the sale price', 'in sats tegen de verkoopprijs', 'en sats au prix de vente', 'in Sats zum Verkaufspreis'),
  keep: L('You keep', 'Je houdt', 'Vous gardez', 'Dir bleiben'),
  notModelled: L('not modelled', 'niet berekend', 'non modélisé', 'nicht berechnet'),
  unknownTitle: L('Unknown, not guessed', 'Onbekend, niet gegokt', 'Inconnu, non deviné', 'Unbekannt, nicht geraten'),
  unknownHint: L('No verified official tax rule in this snapshot for:', 'Geen geverifieerde officiële belastingregel in deze momentopname voor:', 'Pas de règle fiscale officielle vérifiée dans cet instantané pour :', 'Keine geprüfte amtliche Steuerregel in diesem Stand für:'),
  share: L('Share this comparison', 'Deel deze vergelijking', 'Partager cette comparaison', 'Diesen Vergleich teilen'),
  copied: L('Link copied', 'Link gekopieerd', 'Lien copié', 'Link kopiert'),
  source: L('Source', 'Bron', 'Source', 'Quelle'),
  lowest: L('Lowest illustrative tax', 'Laagste illustratieve belasting', 'Impôt illustratif le plus bas', 'Niedrigste Beispielsteuer'),
};
