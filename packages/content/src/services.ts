import { L } from './locale';
import type { L10n } from './types';

/** MiCA Article 3(1)(16) service categories, lettered as in the ESMA register. */
export const serviceLabels: Record<string, L10n> = {
  a: L(
    'Custody and administration for clients',
    'Bewaring en beheer voor cliënten',
    'Conservation et administration pour des clients',
    'Verwahrung und Verwaltung für Kunden',
  ),
  b: L(
    'Operating a trading platform',
    'Exploitatie van een handelsplatform',
    'Exploitation d’une plateforme de négociation',
    'Betrieb einer Handelsplattform',
  ),
  c: L(
    'Exchange of crypto-assets for funds',
    'Omwisseling van cryptoactiva voor geldmiddelen',
    'Échange de crypto-actifs contre des fonds',
    'Tausch von Kryptowerten gegen Geld',
  ),
  d: L(
    'Exchange of crypto-assets for other crypto-assets',
    'Omwisseling van cryptoactiva voor andere cryptoactiva',
    'Échange de crypto-actifs contre d’autres crypto-actifs',
    'Tausch von Kryptowerten gegen andere Kryptowerte',
  ),
  e: L(
    'Execution of orders for clients',
    'Uitvoering van orders voor cliënten',
    'Exécution d’ordres pour des clients',
    'Ausführung von Aufträgen für Kunden',
  ),
  f: L(
    'Placing of crypto-assets',
    'Plaatsing van cryptoactiva',
    'Placement de crypto-actifs',
    'Platzierung von Kryptowerten',
  ),
  g: L(
    'Reception and transmission of orders',
    'Ontvangst en doorgifte van orders',
    'Réception et transmission d’ordres',
    'Annahme und Übermittlung von Aufträgen',
  ),
  h: L(
    'Advice on crypto-assets',
    'Advies over cryptoactiva',
    'Conseil en crypto-actifs',
    'Beratung über Kryptowerte',
  ),
  i: L(
    'Portfolio management',
    'Portefeuillebeheer',
    'Gestion de portefeuille',
    'Portfolioverwaltung',
  ),
  j: L(
    'Transfer services for clients',
    'Overdrachtdiensten voor cliënten',
    'Services de transfert pour des clients',
    'Transferdienste für Kunden',
  ),
};

export function serviceLabel(code: string, locale: keyof typeof serviceLabels.a): string {
  const key = code.toLowerCase();
  const label = serviceLabels[key];
  if (!label) return code;
  return `${key}. ${label[locale]}`;
}
