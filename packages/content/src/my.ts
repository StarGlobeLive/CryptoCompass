import { L } from './locale';
import { keyDates } from './timeline';
import type { Country, L10n, TimelineEvent } from './types';

export const HOME_KEY = 'cryptocompass.home';
export const CHECK_KEY = 'cryptocompass.checklist';

export type CheckItem = { id: string; label: L10n; why: L10n; href: (locale: string, code: string) => string; external?: boolean };

/** Upcoming sourced key dates that apply to this country (EU/EEA rules). Others: none known, shown as unknown. */
export function deadlinesFor(country: Country, today = new Date().toISOString().slice(0, 10)): TimelineEvent[] {
  if (country.area === 'world' || country.region === 'other') return [];
  return keyDates.filter((e) => e.date >= today);
}

export function daysUntil(iso: string, now = new Date()) {
  const a = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - a) / 86_400_000);
}

export function checklistFor(country: Country): CheckItem[] {
  const eu = country.area !== 'world' && country.region !== 'other';
  const items: CheckItem[] = [
    eu
      ? {
          id: 'platform',
          label: L('Check your platform is licensed', 'Controleer of je platform vergund is', 'Vérifiez que votre plateforme est agréée', 'Prüfe, ob deine Plattform zugelassen ist'),
          why: L('Search the ESMA MiCA register and the list of flagged firms.', 'Zoek in het ESMA MiCA-register en de lijst van gemelde bedrijven.', 'Cherchez dans le registre MiCA de l’ESMA et la liste des entreprises signalées.', 'Suche im ESMA-MiCA-Register und in der Liste gemeldeter Firmen.'),
          href: (l) => '/' + l + '/platforms',
        }
      : {
          id: 'platform',
          label: L('Check your platform with the regulator', 'Controleer je platform bij de toezichthouder', 'Vérifiez votre plateforme auprès du régulateur', 'Prüfe deine Plattform bei der Aufsicht'),
          why: L('Outside the EU there is no ESMA register; use the national regulator’s own list.', 'Buiten de EU is er geen ESMA-register; gebruik de eigen lijst van de nationale toezichthouder.', 'Hors UE il n’y a pas de registre ESMA ; utilisez la liste du régulateur national.', 'Ausserhalb der EU gibt es kein ESMA-Register; nutze die Liste der nationalen Aufsicht.'),
          href: () => country.regulatorUrl,
          external: true,
        },
    {
      id: 'tax',
      label: L('Read your tax rule', 'Lees je belastingregel', 'Lisez votre règle fiscale', 'Lies deine Steuerregel'),
      why: country.taxCertainty === 'verified'
        ? L('One paragraph from the official page, with the link.', 'Eén alinea uit de officiële pagina, met de link.', 'Un paragraphe de la page officielle, avec le lien.', 'Ein Absatz von der amtlichen Seite, mit Link.')
        : L('Not verified for this country yet: shown as unknown, never guessed.', 'Nog niet geverifieerd voor dit land: getoond als onbekend, nooit gegokt.', 'Pas encore vérifié pour ce pays : affiché comme inconnu, jamais deviné.', 'Für dieses Land noch nicht geprüft: als unbekannt gezeigt, nie geraten.'),
      href: (l, c) => '/' + l + '/countries/' + c.toLowerCase(),
    },
    {
      id: 'records',
      label: L('Keep records of every buy and sell', 'Bewaar gegevens van elke aan- en verkoop', 'Gardez une trace de chaque achat et vente', 'Dokumentiere jeden Kauf und Verkauf'),
      why: L('Date, amount in sats, euro price and fees. Try the sats tax comparison.', 'Datum, aantal sats, europrijs en kosten. Probeer de sats-belastingvergelijking.', 'Date, montant en sats, prix en euros et frais. Essayez la comparaison fiscale en sats.', 'Datum, Menge in Sats, Europreis und Gebühren. Probiere den Sats-Steuervergleich.'),
      href: (l, c) => '/' + l + '/sats-tax?c=' + c,
    },
    {
      id: 'custody',
      label: L('Move long-term sats to self-custody', 'Zet sats voor de lange termijn in zelfbewaring', 'Passez vos sats de long terme en auto-garde', 'Langfristige Sats in Eigenverwahrung bringen'),
      why: L('Your keys, your bitcoin. Read the rules for own wallets first.', 'Jouw sleutels, jouw bitcoin. Lees eerst de regels voor eigen wallets.', 'Vos clés, vos bitcoins. Lisez d’abord les règles sur les portefeuilles personnels.', 'Deine Schlüssel, deine Bitcoin. Lies zuerst die Regeln für eigene Wallets.'),
      href: (l) => '/' + l + '/self-custody',
    },
  ];
  if (eu) {
    items.push(
      {
        id: 'dac8',
        label: L('Know that platforms report to the tax office (DAC8)', 'Weet dat platforms rapporteren aan de fiscus (DAC8)', 'Sachez que les plateformes déclarent au fisc (DAC8)', 'Wisse, dass Plattformen ans Finanzamt melden (DAC8)'),
        why: L('EU platforms collect transaction data from 1 January 2026.', 'EU-platforms verzamelen transactiegegevens vanaf 1 januari 2026.', 'Les plateformes de l’UE collectent les données depuis le 1er janvier 2026.', 'EU-Plattformen erfassen Transaktionsdaten seit dem 1. Januar 2026.'),
        href: (l) => '/' + l + '/learn/dac8',
      },
      {
        id: 'travel',
        label: L('Expect wallet checks on withdrawals (travel rule)', 'Verwacht walletcontroles bij opnames (travel rule)', 'Attendez-vous à des contrôles de portefeuille au retrait (règle de voyage)', 'Rechne mit Wallet-Prüfungen bei Auszahlungen (Travel Rule)'),
        why: L('Above €1,000 to your own wallet, a platform may ask you to prove it is yours.', 'Boven 1.000 euro naar je eigen wallet kan een platform vragen te bewijzen dat die van jou is.', 'Au-delà de 1 000 € vers votre portefeuille, une plateforme peut demander une preuve.', 'Über 1.000 Euro an die eigene Wallet kann eine Plattform einen Nachweis verlangen.'),
        href: (l) => '/' + l + '/learn/travel-rule',
      },
    );
  }
  items.push({
    id: 'calendar',
    label: L('Put the key deadlines in your calendar', 'Zet de belangrijke deadlines in je agenda', 'Mettez les échéances clés dans votre agenda', 'Trage die wichtigen Fristen in deinen Kalender ein'),
    why: L('One tap, official dates only.', 'Eén tik, alleen officiële data.', 'Un geste, dates officielles uniquement.', 'Ein Tipp, nur amtliche Daten.'),
    href: (l) => '/calendar.ics?lang=' + l,
    external: true,
  });
  return items;
}

export const myCopy = {
  nav: L('My country', 'Mijn land', 'Mon pays', 'Mein Land'),
  pick: L('Pick your country', 'Kies je land', 'Choisissez votre pays', 'Wähle dein Land'),
  pickHint: L('Saved on this device only. Change it any time.', 'Alleen op dit toestel bewaard. Altijd te wijzigen.', 'Enregistré sur cet appareil uniquement. Modifiable à tout moment.', 'Nur auf diesem Gerät gespeichert. Jederzeit änderbar.'),
  change: L('Change', 'Wijzigen', 'Changer', 'Ändern'),
  set: L('Set as my country', 'Instellen als mijn land', 'Définir comme mon pays', 'Als mein Land festlegen'),
  isMine: L('My country', 'Mijn land', 'Mon pays', 'Mein Land'),
  next: L('Next deadline', 'Volgende deadline', 'Prochaine échéance', 'Nächste Frist'),
  inDays: L('in {n} days', 'over {n} dagen', 'dans {n} jours', 'in {n} Tagen'),
  today: L('today', 'vandaag', 'aujourd’hui', 'heute'),
  noDeadline: L('Unknown: no sourced upcoming deadline for {c} in this snapshot.', 'Onbekend: geen bronvaste komende deadline voor {c} in deze momentopname.', 'Inconnu : aucune échéance sourcée à venir pour {c} dans cet instantané.', 'Unbekannt: keine belegte kommende Frist für {c} in diesem Stand.'),
  tax: L('Tax in one paragraph', 'Belasting in één alinea', 'L’impôt en un paragraphe', 'Steuer in einem Absatz'),
  checklist: L('Your checklist', 'Je checklist', 'Votre liste', 'Deine Checkliste'),
  done: L('{n} of {t} done', '{n} van {t} klaar', '{n} sur {t} faits', '{n} von {t} erledigt'),
  links: L('Quick links', 'Snelle links', 'Liens rapides', 'Schnellzugriff'),
  open: L('Full country profile', 'Volledig landprofiel', 'Profil complet du pays', 'Vollständiges Länderprofil'),
  addCal: L('Add to calendar', 'Toevoegen aan agenda', 'Ajouter à l’agenda', 'Zum Kalender hinzufügen'),
  allCal: L('All deadlines (.ics)', 'Alle deadlines (.ics)', 'Toutes les échéances (.ics)', 'Alle Fristen (.ics)'),
  hint: L('Your country, its score, the next deadline and a checklist, every time you open CryptoCompass.', 'Je land, de score, de volgende deadline en een checklist, elke keer dat je CryptoCompass opent.', 'Votre pays, son score, la prochaine échéance et une liste, à chaque ouverture de CryptoCompass.', 'Dein Land, sein Score, die nächste Frist und eine Checkliste, jedes Mal wenn du CryptoCompass öffnest.'),
};

export const extraNav = {
  satsTax: L('Sats tax', 'Sats-belasting', 'Impôt en sats', 'Sats-Steuer'),
  changes: L('What changed', 'Wat veranderde', 'Changements', 'Änderungen'),
};

export const pwaCopy = {
  installTitle: L('Use CryptoCompass offline', 'Gebruik CryptoCompass offline', 'Utilisez CryptoCompass hors ligne', 'Nutze CryptoCompass offline'),
  ios: L('Tap Share, then “Add to Home Screen”. The dictionary, your country and the pages you opened stay readable offline.', 'Tik op Delen en dan op “Zet op beginscherm”. Het woordenboek, je land en de pagina’s die je opende blijven offline leesbaar.', 'Touchez Partager puis « Sur l’écran d’accueil ». Le dictionnaire, votre pays et les pages ouvertes restent lisibles hors ligne.', 'Tippe auf Teilen und dann auf „Zum Home-Bildschirm“. Wörterbuch, dein Land und geöffnete Seiten bleiben offline lesbar.'),
  android: L('Install it like an app. The dictionary, your country and the pages you opened stay readable offline.', 'Installeer het als een app. Het woordenboek, je land en de pagina’s die je opende blijven offline leesbaar.', 'Installez-le comme une app. Le dictionnaire, votre pays et les pages ouvertes restent lisibles hors ligne.', 'Installiere es wie eine App. Wörterbuch, dein Land und geöffnete Seiten bleiben offline lesbar.'),
  install: L('Install', 'Installeren', 'Installer', 'Installieren'),
  dismiss: L('Not now', 'Niet nu', 'Pas maintenant', 'Nicht jetzt'),
  offline: L('You are offline. This is the copy saved on your device; prices and live counts may be out of date.', 'Je bent offline. Dit is de kopie op je toestel; prijzen en live aantallen kunnen verouderd zijn.', 'Vous êtes hors ligne. Ceci est la copie enregistrée sur votre appareil ; prix et comptages peuvent être dépassés.', 'Du bist offline. Dies ist die auf deinem Gerät gespeicherte Kopie; Preise und Zahlen können veraltet sein.'),
};

export const alertsCopy = {
  title: L('Get alerts, free', 'Ontvang meldingen, gratis', 'Recevez des alertes, gratuitement', 'Kostenlose Benachrichtigungen'),
  rss: L('RSS / Atom feed', 'RSS/Atom-feed', 'Flux RSS / Atom', 'RSS-/Atom-Feed'),
  calendar: L('Key dates in your calendar (.ics)', 'Sleuteldata in je agenda (.ics)', 'Dates clés dans votre agenda (.ics)', 'Stichtage im Kalender (.ics)'),
  email: L('Email me when something changes', 'Mail me als er iets verandert', 'M’écrire quand quelque chose change', 'Mail mir bei Änderungen'),
  emailPlaceholder: L('you@example.com', 'jij@voorbeeld.be', 'vous@exemple.fr', 'du@beispiel.de'),
  copyFeed: L('Copy feed URL', 'Kopieer feed-URL', 'Copier l’URL du flux', 'Feed-URL kopieren'),
  subscribe: L('Subscribe', 'Inschrijven', 'S’abonner', 'Abonnieren'),
  thanks: L('Thanks. Check your inbox.', 'Bedankt. Kijk in je inbox.', 'Merci. Vérifiez votre boîte mail.', 'Danke. Schau in dein Postfach.'),
  failed: L('That did not work. Use the RSS feed for now.', 'Dat lukte niet. Gebruik voorlopig de RSS-feed.', 'Cela n’a pas fonctionné. Utilisez le flux RSS pour l’instant.', 'Das hat nicht geklappt. Nutze vorerst den RSS-Feed.'),
};
