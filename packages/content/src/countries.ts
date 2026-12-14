import { L } from './locale';
import { SRC } from './sources';
import type { Country, L10n } from './types';
import { worldCountries } from './world';

const esma = { label: L('ESMA MiCA page', 'ESMA MiCA-pagina', 'Page MiCA de l’ESMA', 'ESMA-MiCA-Seite'), url: SRC.esmaMica.url };
const dac8Link = { label: L('European Commission — DAC8', 'Europese Commissie — DAC8', 'Commission européenne — DAC8', 'Europäische Kommission — DAC8'), url: SRC.dac8Page.url };
const micaLink = { label: L('MiCA on EUR-Lex', 'MiCA op EUR-Lex', 'MiCA sur EUR-Lex', 'MiCA auf EUR-Lex'), url: SRC.mica.url };

const standardRegulator = L(
  'Principal markets authority named for orientation. Article 93 of MiCA allows more than one competent authority. Confirm the split on the authority’s site.',
  'Voornaamste markttoezichthouder, als oriëntatie. Artikel 93 van MiCA laat meer dan één bevoegde autoriteit toe. Bevestig de verdeling op de site van de toezichthouder.',
  'Principale autorité de marché, à titre d’orientation. L’article 93 de MiCA permet plusieurs autorités compétentes. Vérifiez la répartition sur le site de l’autorité.',
  'Genannte Hauptaufsicht, zur Orientierung. Artikel 93 MiCA erlaubt mehrere zuständige Behörden. Die Aufteilung steht auf der Website der Behörde.',
);

const unknownTax = L(
  'This snapshot does not confirm a rate, an exemption or a holding period for bitcoin in this country. The answer depends on national law and on whether you hold as a private person, a trader or a company. DAC8, where it applies, changes reporting by platforms. It does not set the tax rate.',
  'Deze momentopname bevestigt geen tarief, vrijstelling of aanhoudtermijn voor bitcoin in dit land. Het antwoord hangt af van het nationale recht en van of je als particulier, handelaar of vennootschap aanhoudt. DAC8 verandert, waar het geldt, de rapportering door platformen. Het bepaalt het belastingtarief niet.',
  'Cet instantané ne confirme ni taux, ni exonération, ni durée de détention pour le bitcoin dans ce pays. La réponse dépend du droit national et du fait que vous déteniez en personne privée, en tant que trader ou en société. DAC8, là où il s’applique, change la déclaration des plateformes. Il ne fixe pas le taux d’impôt.',
  'Dieser Stand bestätigt keinen Satz, keinen Freibetrag und keine Haltedauer für Bitcoin in diesem Land. Es kommt auf das nationale Recht an und darauf, ob du privat, als Händler oder über eine Gesellschaft hältst. DAC8 ändert, wo es gilt, die Meldung durch Plattformen. Es setzt den Steuersatz nicht.',
);

const euDac8 = L(
  'As an EU Member State this country is inside DAC8 (Directive (EU) 2023/2226). Reporting crypto-asset service providers apply the rules from 1 January 2026. Tax authorities exchange the 2026 information by 30 September 2027. A national filing date for the provider can be earlier. DAC8 does not set the tax on bitcoin.',
  'Als EU-lidstaat valt dit land onder DAC8 (Richtlijn (EU) 2023/2226). Rapporterende cryptoactivadienstverleners passen de regels toe vanaf 1 januari 2026. Belastingdiensten wisselen de gegevens over 2026 uit tegen 30 september 2027. Een nationale indieningsdatum voor de dienstverlener kan vroeger vallen. DAC8 bepaalt de belasting op bitcoin niet.',
  'En tant qu’État membre, ce pays est dans DAC8 (directive (UE) 2023/2226). Les prestataires déclarants appliquent les règles depuis le 1er janvier 2026. Les administrations échangent les informations de 2026 au plus tard le 30 septembre 2027. La date nationale de dépôt peut être plus tôt. DAC8 ne fixe pas l’impôt sur le bitcoin.',
  'Als EU-Mitgliedstaat fällt dieses Land unter DAC8 (Richtlinie (EU) 2023/2226). Meldende Dienstleister wenden die Regeln ab dem 1. Januar 2026 an. Die Behörden tauschen die Angaben zu 2026 bis zum 30. September 2027 aus. Eine nationale Abgabefrist kann früher liegen. DAC8 setzt die Steuer auf Bitcoin nicht.',
);

const eeaDac8 = L(
  'DAC8 is an EU tax directive. This snapshot does not confirm that this EEA country exchanges crypto-asset reports under DAC8. A separate OECD framework, CARF, can follow its own national timetable. Check the national tax authority.',
  'DAC8 is een EU-belastingrichtlijn. Deze momentopname bevestigt niet dat dit EER-land cryptoactivagegevens onder DAC8 uitwisselt. Het OESO-kader CARF kan een eigen nationale kalender volgen. Kijk bij de nationale belastingdienst.',
  'DAC8 est une directive fiscale de l’UE. Cet instantané ne confirme pas que ce pays de l’EEE échange des déclarations de crypto-actifs au titre de DAC8. Le cadre OCDE CARF peut suivre son propre calendrier national. Vérifiez l’administration fiscale.',
  'DAC8 ist eine EU-Steuerrichtlinie. Dieser Stand bestätigt nicht, dass dieses EWR-Land Kryptowerte-Meldungen nach DAC8 austauscht. Das OECD-Rahmenwerk CARF kann einem eigenen nationalen Zeitplan folgen. Prüfe die nationale Steuerbehörde.',
);

const euBitcoin = L(
  'If a firm buys, sells, custodies or transfers bitcoin for you as a business, that is a crypto-asset service. After the end of the transitional periods it needs a MiCA authorisation to do that for customers in the Union. Bitcoin in a wallet you control is not itself a provider. Tax and DAC8 are separate from the licence.',
  'Koopt, verkoopt, bewaart of verstuurt een onderneming bitcoin voor jou als beroep, dan is dat een cryptoactivadienst. Na het einde van de overgangsperiodes is daar een MiCA-vergunning voor nodig tegenover cliënten in de Unie. Bitcoin in een wallet die jij zelf beheert, is op zich geen dienstverlener. Belasting en DAC8 staan los van de vergunning.',
  'Si une entreprise achète, vend, conserve ou transfère du bitcoin pour vous à titre professionnel, c’est un service sur crypto-actifs. Après les périodes transitoires, il lui faut un agrément MiCA pour le faire auprès de clients dans l’Union. Le bitcoin dans un portefeuille que vous contrôlez n’est pas, en soi, un prestataire. L’impôt et DAC8 sont distincts de l’agrément.',
  'Kauft, verkauft, verwahrt oder überträgt ein Unternehmen Bitcoin für dich geschäftsmässig, ist das eine Kryptowerte-Dienstleistung. Nach dem Ende der Übergangsfristen braucht es dafür eine MiCA-Zulassung gegenüber Kunden in der Union. Bitcoin in einer Wallet, die du selbst kontrollierst, ist für sich kein Dienstleister. Steuer und DAC8 stehen neben der Zulassung.',
);

const eeaBitcoin = L(
  'MiCA is marked as EEA-relevant, and ESMA’s grandfathering list includes this country. Whether every MiCA duty applies on the same date as in the EU depends on incorporation into the EEA Agreement. Confirm that with the national authority before you rely on an EU passport here. Bitcoin in your own wallet is still not a provider.',
  'MiCA is aangemerkt als EER-relevant, en de overgangslijst van ESMA noemt dit land. Of elke MiCA-plicht op dezelfde datum geldt als in de EU, hangt af van opname in de EER-overeenkomst. Bevestig dat bij de nationale autoriteit voor je op een EU-paspoort rekent. Bitcoin in je eigen wallet is nog steeds geen dienstverlener.',
  'MiCA est marqué comme pertinent pour l’EEE, et la liste transitoire de l’ESMA inclut ce pays. L’application de chaque obligation à la même date que dans l’UE dépend de l’incorporation dans l’accord EEE. Confirmez-le auprès de l’autorité nationale avant de compter sur un passeport européen. Le bitcoin dans votre propre portefeuille n’est toujours pas un prestataire.',
  'MiCA ist als EWR-relevant gekennzeichnet, und die Übergangsliste der ESMA nennt dieses Land. Ob jede Pflicht am selben Tag gilt wie in der EU, hängt von der Übernahme in das EWR-Abkommen ab. Bestätige das bei der nationalen Behörde, bevor du dich auf einen EU-Pass stützt. Bitcoin in der eigenen Wallet ist weiterhin kein Dienstleister.',
);

const eeaMicaTail = L(
  'Treat the EEA date as something to confirm locally. ESMA’s April 2026 statement says that, inside the EU, an unauthorised firm is in breach from the end of the transitional period even where a Member State has not finished national implementation measures.',
  'Behandel de EER-datum als iets dat je lokaal bevestigt. De verklaring van ESMA van april 2026 zegt dat een niet-vergunde onderneming in de EU na het einde van de overgang in overtreding is, ook als een lidstaat de nationale uitvoeringsmaatregelen nog niet heeft afgerond.',
  'La date EEE est à confirmer localement. La déclaration de l’ESMA d’avril 2026 indique que, dans l’UE, une entreprise non agréée est en infraction à la fin de la période transitoire, même si un État membre n’a pas achevé ses mesures nationales.',
  'Das EWR-Datum ist vor Ort zu bestätigen. Die ESMA-Erklärung vom April 2026 sagt, dass ein nicht zugelassenes Unternehmen in der EU nach Ende der Übergangsfrist im Verstoss ist, auch wenn ein Mitgliedstaat nationale Durchführungsmassnahmen noch nicht abgeschlossen hat.',
);

function join(base: L10n, extra?: L10n): L10n {
  if (!extra) return base;
  return {
    en: `${base.en} ${extra.en}`,
    nl: `${base.nl} ${extra.nl}`,
    fr: `${base.fr} ${extra.fr}`,
    de: `${base.de} ${extra.de}`,
  };
}

function mica(months: number, extra?: L10n): L10n {
  return join(
    L(
      `ESMA’s Article 143 list records a ${months}-month grandfathering period from 30 December 2024. That period has ended. A firm needs a MiCA authorisation to provide crypto-asset services, unless a specific exception in MiCA applies. ESMA noted that some periods were national expectations and were not all written into law when the list was published.`,
      `De lijst van ESMA bij artikel 143 vermeldt een overgang van ${months} maanden vanaf 30 december 2024. Die periode is voorbij. Een onderneming heeft een MiCA-vergunning nodig om cryptoactivadiensten te verlenen, tenzij een concrete uitzondering in MiCA geldt. ESMA schreef dat sommige termijnen verwachtingen van nationale autoriteiten waren en nog niet allemaal in de wet stonden toen de lijst verscheen.`,
      `La liste de l’ESMA au titre de l’article 143 indique une période de ${months} mois à compter du 30 décembre 2024. Cette période est terminée. Une entreprise doit être agréée au titre de MiCA pour fournir des services sur crypto-actifs, sauf exception précise de MiCA. L’ESMA précise que certaines durées étaient des attentes nationales et n’étaient pas toutes inscrites dans la loi lors de la publication.`,
      `Die ESMA-Liste zu Artikel 143 nennt eine Übergangsfrist von ${months} Monaten ab dem 30. Dezember 2024. Diese Frist ist abgelaufen. Wer Kryptowerte-Dienstleistungen erbringt, braucht eine MiCA-Zulassung, soweit keine konkrete Ausnahme in MiCA greift. Die ESMA hat vermerkt, dass einige Fristen Erwartungen der nationalen Behörden waren und bei Veröffentlichung der Liste nicht überall im Gesetz standen.`,
    ),
    extra,
  );
}

const genericException = L(
  'No further national opt-out is confirmed on this card. ESMA’s grandfathering PDF has footnotes for some countries. Read them before you rely on a historical cut-off. The practical point in December 2026 is the same: the transitional window has closed.',
  'Op deze kaart is geen verdere nationale afwijking bevestigd. De PDF van ESMA over de overgang heeft voetnoten voor sommige landen. Lees die voor je op een historische einddatum steunt. Het praktische punt in december 2026 is hetzelfde: het overgangsvenster is dicht.',
  'Aucune autre dérogation nationale n’est confirmée sur cette fiche. Le PDF de l’ESMA comporte des notes pour certains pays. Lisez-les avant de vous fonder sur une date historique. En décembre 2026, le point pratique est le même : la fenêtre transitoire est fermée.',
  'Auf dieser Karte ist keine weitere nationale Abweichung bestätigt. Das PDF der ESMA hat Fussnoten für einige Länder. Lies sie, bevor du dich auf ein historisches Datum stützt. Im Dezember 2026 ist der praktische Punkt derselbe: das Übergangsfenster ist zu.',
);

type Seed = {
  code: string;
  name: L10n;
  region: Country['region'];
  months: number | null;
  regulatorName: string;
  regulatorUrl: string;
  regulatorNote?: L10n;
  mica?: L10n;
  taxSummary?: L10n;
  taxCertainty?: Country['taxCertainty'];
  taxSourceLabel?: string;
  taxSourceUrl?: string;
  dac8?: L10n;
  exceptions?: L10n;
  bitcoin?: L10n;
  extraLinks?: { label: L10n; url: string }[];
};

function build(seed: Seed): Country {
  const region = seed.region;
  const links = [
    { label: L(seed.regulatorName, seed.regulatorName, seed.regulatorName, seed.regulatorName), url: seed.regulatorUrl },
    micaLink,
    esma,
  ];
  if (region === 'eu') links.push(dac8Link);
  if (seed.taxSourceUrl && seed.taxSourceLabel) {
    links.push({
      label: L(seed.taxSourceLabel, seed.taxSourceLabel, seed.taxSourceLabel, seed.taxSourceLabel),
      url: seed.taxSourceUrl,
    });
  }
  if (seed.extraLinks) links.push(...seed.extraLinks);
  return {
    code: seed.code,
    name: seed.name,
    region,
    regulatorName: seed.regulatorName,
    regulatorUrl: seed.regulatorUrl,
    regulatorNote: seed.regulatorNote ?? standardRegulator,
    mica: seed.mica ?? mica(seed.months ?? 18),
    taxSummary: seed.taxSummary ?? unknownTax,
    taxCertainty: seed.taxCertainty ?? 'unknown',
    taxSourceLabel: seed.taxSourceLabel,
    taxSourceUrl: seed.taxSourceUrl,
    dac8: seed.dac8 ?? (region === 'eu' ? euDac8 : eeaDac8),
    exceptions: seed.exceptions ?? genericException,
    bitcoin: seed.bitcoin ?? (region === 'eea' ? eeaBitcoin : euBitcoin),
    links,
  };
}

const beTax = L(
  'From 1 January 2026 the FPS Finance describes a 10% tax when a natural person sells financial assets at a gain, and it lists cryptocurrencies among those assets. The first €10,000 of realised gains is exempt for tax year 2027, with a limited carry-forward of unused exemption. For assets bought before 2026, the value on 31 December 2025 can be the cost base when it is higher than the older purchase price. The same page describes an exit tax if you leave Belgium while still holding financial assets, with deferral in some cases, and says the tax is not due if you do not sell within two years. Other rules can apply outside ordinary private holding. This is a reading of that page, not your assessment.',
  'Vanaf 1 januari 2026 beschrijft de FOD Financiën een belasting van 10% wanneer een natuurlijke persoon financiële activa met winst verkoopt, en cryptomunten staan in die lijst. De eerste 10.000 euro gerealiseerde meerwaarden is vrijgesteld voor aanslagjaar 2027, met een beperkte overdracht van ongebruikte vrijstelling. Voor activa die je vóór 2026 kocht, kan de waarde op 31 december 2025 de aankoopwaarde zijn wanneer die hoger is. Dezelfde pagina beschrijft een exitheffing als je België verlaat terwijl je nog financiële activa aanhoudt, met uitstel in sommige gevallen, en zegt dat de belasting niet verschuldigd is als je niet binnen twee jaar verkoopt. Buiten gewoon privébezit kunnen andere regels gelden. Dit is een lezing van die pagina, niet jouw aanslag.',
  'Depuis le 1er janvier 2026, le SPF Finances décrit un impôt de 10 % lorsqu’une personne physique vend des actifs financiers avec un gain, et les cryptomonnaies figurent dans cette liste. La première tranche de 10 000 € de gains réalisés est exonérée pour l’exercice d’imposition 2027, avec un report limité. Pour un actif acheté avant 2026, la valeur au 31 décembre 2025 peut servir de prix si elle est plus élevée. La même page décrit un impôt de sortie si vous quittez la Belgique en détenant encore des actifs financiers, avec un sursis dans certains cas, et indique que l’impôt n’est pas dû si vous ne vendez pas dans les deux ans. D’autres règles peuvent s’appliquer hors gestion privée ordinaire. Ceci est une lecture de cette page, pas votre imposition.',
  'Ab dem 1. Januar 2026 beschreibt der FÖD Finanzen eine Steuer von 10 %, wenn eine natürliche Person Finanzvermögen mit Gewinn verkauft, und Kryptowährungen stehen auf dieser Liste. Die ersten 10.000 € realisierter Gewinne sind für das Steuerjahr 2027 befreit, mit einem begrenzten Vortrag. Für vor 2026 gekaufte Vermögenswerte kann der Wert am 31. Dezember 2025 die Anschaffungskosten ersetzen, wenn er höher ist. Dieselbe Seite beschreibt eine Wegzugssteuer, wenn du Belgien verlässt und Finanzvermögen noch hältst, mit Aufschub in manchen Fällen, und sagt, die Steuer sei nicht geschuldet, wenn du nicht innerhalb von zwei Jahren verkaufst. Ausserhalb gewöhnlichen Privatvermögens können andere Regeln gelten. Das ist eine Lesart dieser Seite, nicht deine Veranlagung.',
);

const frTax = L(
  'impots.gouv.fr says private gains on digital assets are taxed at a flat 31.4% (12.8% income tax plus 18.6% social levies), unless you opt for the progressive scale. You are outside that tax when the year’s disposal proceeds, excluding crypto-to-crypto exchanges that qualify for deferral, do not exceed €305. An exchange of crypto-assets without a cash balancing payment is deferred. Trading that looks professional can fall under commercial or non-commercial profits instead. Article 150 VH bis now refers to crypto-assets covered by MiCA. Confirm the current return before you file.',
  'impots.gouv.fr zegt dat privémeerwaarden op digitale activa belast worden tegen een vast tarief van 31,4% (12,8% inkomstenbelasting plus 18,6% sociale heffingen), tenzij je voor de progressieve schaal kiest. Je valt buiten die belasting wanneer de vervreemdingsopbrengsten van het jaar, zonder crypto-naar-crypto-omzettingen die voor uitstel in aanmerking komen, niet meer dan 305 euro bedragen. Een omzetting zonder bijbetaling in geld wordt uitgesteld. Handelen dat professioneel oogt, kan onder commerciële of niet-commerciële winst vallen. Artikel 150 VH bis verwijst nu naar cryptoactiva die onder MiCA vallen. Controleer het actuele formulier voor je indient.',
  'impots.gouv.fr indique que les gains privés sur actifs numériques sont imposés au prélèvement forfaitaire de 31,4 % (12,8 % d’impôt et 18,6 % de prélèvements sociaux), sauf option pour le barème. Vous êtes hors de cet impôt lorsque le total des prix de cession de l’année, hors échanges entre crypto-actifs qui bénéficient du sursis, n’excède pas 305 €. L’échange sans soulte est placé en sursis. Une activité de type professionnel peut relever des BIC ou des BNC. L’article 150 VH bis vise désormais les crypto-actifs couverts par MiCA. Vérifiez la déclaration en vigueur avant de déposer.',
  'impots.gouv.fr sagt, private Gewinne auf digitale Vermögenswerte würden pauschal mit 31,4 % besteuert (12,8 % Einkommensteuer plus 18,6 % Sozialabgaben), ausser du optierst für den progressiven Tarif. Du liegst ausserhalb dieser Steuer, wenn die Veräusserungserlöse des Jahres, ohne tauschweise Übertragungen zwischen Kryptowerten mit Steueraufschub, 305 € nicht übersteigen. Ein Tausch ohne Barausgleich wird aufgeschoben. Handeln, das beruflich wirkt, kann unter gewerbliche oder nichtgewerbliche Gewinne fallen. Artikel 150 VH bis verweist nun auf Kryptowerte, die unter MiCA fallen. Prüfe das aktuelle Formular vor der Abgabe.',
);

const deTax = L(
  'The Federal Ministry of Finance letter of 6 March 2025 says crypto-asset units held as private assets are “other assets” under section 23(1) sentence 1 no. 2 of the Income Tax Act. A gain can be taxable if the sale is within one year of acquisition. The gain stays tax-free when the total profit from all private disposal transactions in the calendar year is less than €1,000. Exchanging bitcoin for another crypto-asset is treated as a disposal, and the one-year period starts again. If the asset was used to earn income, a longer period can apply. Read margin numbers 53 to 55. This is not your assessment.',
  'De brief van het Bondsministerie van Financiën van 6 maart 2025 zegt dat in privévermogen aangehouden cryptoeenheden “andere economische goederen” zijn onder § 23 lid 1 zin 1 nr. 2 van de inkomstenbelastingwet. Een winst kan belastbaar zijn als de verkoop binnen een jaar na aankoop valt. De winst blijft belastingvrij wanneer de totale winst uit alle privéverkooptransacties in het kalenderjaar minder dan 1.000 euro bedraagt. Bitcoin omwisselen voor een ander cryptoactief geldt als een verkoop, en de termijn van een jaar begint opnieuw. Werd het actief gebruikt om inkomen te verwerven, dan kan een langere termijn gelden. Lees randnummers 53 tot 55. Dit is niet jouw aanslag.',
  'La lettre du ministère fédéral des Finances du 6 mars 2025 qualifie les unités de crypto-actifs détenues dans le patrimoine privé d’« autres biens » au sens du § 23, al. 1, phrase 1, n° 2, de la loi sur l’impôt sur le revenu. Un gain peut être imposable si la vente intervient dans l’année de l’acquisition. Il reste exonéré lorsque le total des gains de toutes les cessions privées de l’année civile est inférieur à 1 000 €. Échanger du bitcoin contre un autre crypto-actif est une cession, et le délai d’un an repart. Si le bien a servi à produire un revenu, un délai plus long peut s’appliquer. Lisez les marges 53 à 55. Ceci n’est pas votre imposition.',
  'Das BMF-Schreiben vom 6. März 2025 behandelt im Privatvermögen gehaltene Kryptowerte als „andere Wirtschaftsgüter“ nach § 23 Absatz 1 Satz 1 Nummer 2 EStG. Ein Gewinn kann steuerpflichtig sein, wenn der Verkauf innerhalb eines Jahres nach der Anschaffung liegt. Er bleibt steuerfrei, wenn der Gesamtgewinn aus allen privaten Veräusserungsgeschäften im Kalenderjahr weniger als 1.000 € beträgt. Bitcoin gegen einen anderen Kryptowert zu tauschen gilt als Veräusserung, und die Jahresfrist beginnt neu. Wurde der Vermögenswert zur Einkünfteerzielung genutzt, kann eine längere Frist gelten. Lies die Randnummern 53 bis 55. Das ist nicht deine Veranlagung.',
);

const nlTax = L(
  'The Tax Administration says crypto holdings — it gives bitcoins as the example — belong in box 3. You declare the fair-market value on 1 January, using the rate on the platform you use. That page does not describe a separate tax on each realised bitcoin gain. Box 3 method and rates change, and some activity can fall in box 1. This snapshot does not state a box 3 percentage. Read the current explanation before you file.',
  'De Belastingdienst zegt dat cryptobezittingen — met bitcoins als voorbeeld — in box 3 horen. Je geeft de waarde in het economisch verkeer aan op 1 januari, tegen de koers van het platform dat je gebruikt. Die pagina beschrijft geen aparte belasting op elke gerealiseerde bitcoinwinst. De methode en tarieven van box 3 veranderen, en sommige activiteiten kunnen in box 1 vallen. Deze momentopname noemt geen box-3-percentage. Lees de actuele toelichting voor je aangifte.',
  'L’administration fiscale néerlandaise indique que les avoirs en crypto — elle cite les bitcoins — relèvent de la case 3. Vous déclarez la valeur de marché au 1er janvier, au cours de la plateforme utilisée. Cette page ne décrit pas un impôt distinct sur chaque gain réalisé en bitcoin. La méthode et les taux de la case 3 changent, et certaines activités peuvent relever de la case 1. Cet instantané ne donne pas de pourcentage. Lisez l’explication en vigueur avant de déclarer.',
  'Die niederländische Steuerverwaltung sagt, Kryptobestände — Bitcoin wird als Beispiel genannt — gehören in Box 3. Du gibst den gemeinen Wert am 1. Januar an, zum Kurs der genutzten Plattform. Die Seite beschreibt keine eigene Steuer auf jeden realisierten Bitcoin-Gewinn. Methode und Sätze von Box 3 ändern sich, und manche Tätigkeit kann in Box 1 fallen. Dieser Stand nennt keinen Box-3-Prozentsatz. Lies die aktuelle Erläuterung vor der Erklärung.',
);

const chTax = L(
  'The Federal Tax Administration treats pure payment tokens — digital means of payment with no claim on an issuer, which is the category bitcoin falls into — as movable capital. They are declared for cantonal wealth tax at market value. For a natural person holding them as private wealth, gains and losses on buying and selling are in principle tax-free capital gains and non-deductible losses. If the nature, volume and financing of the trades amount to self-employment, the gains are taxable income. This is the federal working paper, not a ruling on your file.',
  'De federale belastingadministratie behandelt zuivere betalingstokens — digitale betaalmiddelen zonder vordering op een uitgever, de categorie waarin bitcoin valt — als roerend kapitaal. Ze worden voor de kantonnale vermogensbelasting tegen marktwaarde aangegeven. Voor een natuurlijke persoon die ze als privévermogen aanhoudt, zijn winst en verlies bij aan- en verkoop in beginsel belastingvrije kapitaalwinsten en niet-aftrekbare verliezen. Wijzen aard, omvang en financiering van de transacties op een zelfstandige activiteit, dan is de winst belastbaar inkomen. Dit is het federale werkdocument, geen ruling over jouw dossier.',
  'L’Administration fédérale des contributions traite les jetons de paiement purs — moyens de paiement numériques sans créance sur un émetteur, catégorie dans laquelle se situe le bitcoin — comme du capital mobilier. Ils sont déclarés à la fortune cantonale à la valeur de marché. Pour une personne physique qui les détient dans sa fortune privée, les gains et pertes à l’achat et à la vente sont en principe des gains en capital exonérés et des pertes non déductibles. Si la nature, le volume et le financement des opérations caractérisent une activité indépendante, les gains sont un revenu imposable. Ceci est le document de travail fédéral, pas une décision sur votre dossier.',
  'Die Eidgenössische Steuerverwaltung behandelt reine Zahlungstoken — digitale Zahlungsmittel ohne Anspruch gegen einen Emittenten, die Kategorie, in die Bitcoin fällt — als bewegliches Kapital. Sie werden für die kantonale Vermögenssteuer zum Verkehrswert deklariert. Bei einer natürlichen Person im Privatvermögen sind Gewinne und Verluste aus Kauf und Verkauf grundsätzlich steuerfreie Kapitalgewinne und nicht abzugsfähige Verluste. Deuten Art, Umfang und Finanzierung der Geschäfte auf eine selbständige Erwerbstätigkeit, sind die Gewinne steuerbares Einkommen. Das ist das Arbeitspapier des Bundes, kein Entscheid zu deiner Veranlagung.',
);

const bgNote = L(
  'ESMA’s footnote on Bulgaria says entities entered in the VASP register between 30 December 2024 and 8 July 2025 had to apply for authorisation before 8 October 2025. That cut-off has passed.',
  'De voetnoot van ESMA over Bulgarije zegt dat entiteiten die tussen 30 december 2024 en 8 juli 2025 in het VASP-register stonden, vóór 8 oktober 2025 een vergunning moesten aanvragen. Die datum is voorbij.',
  'La note de l’ESMA sur la Bulgarie indique que les entités inscrites au registre des PSAN entre le 30 décembre 2024 et le 8 juillet 2025 devaient demander l’autorisation avant le 8 octobre 2025. Cette date est passée.',
  'Die ESMA-Fussnote zu Bulgarien sagt, Unternehmen im VASP-Register zwischen dem 30. Dezember 2024 und dem 8. Juli 2025 hätten die Zulassung vor dem 8. Oktober 2025 beantragen müssen. Dieses Datum ist vorbei.',
);

const czDkNote = L(
  'ESMA’s list marks this country with a footnote that an applicant had to apply before 31 July 2025 to benefit from grandfathering. That date has passed.',
  'De lijst van ESMA koppelt dit land aan een voetnoot: een aanvrager moest vóór 31 juli 2025 aanvragen om van de overgang te genieten. Die datum is voorbij.',
  'La liste de l’ESMA associe ce pays à une note : le demandeur devait déposer sa demande avant le 31 juillet 2025 pour bénéficier de la période transitoire. Cette date est passée.',
  'Die ESMA-Liste verknüpft dieses Land mit einer Fussnote: Ein Antrag musste vor dem 31. Juli 2025 gestellt werden, um die Übergangsfrist zu nutzen. Dieses Datum ist vorbei.',
);

const itNote = L(
  'ESMA’s list says entities on the Italian AML/TF register, or in the same group, had to file a MiCA application by 30 December 2025 to benefit from grandfathering. That date has passed.',
  'De lijst van ESMA zegt dat entiteiten in het Italiaanse AML/TF-register, of van dezelfde groep, tegen 30 december 2025 een MiCA-aanvraag moesten indienen om van de overgang te genieten. Die datum is voorbij.',
  'La liste de l’ESMA indique que les entités du registre italien LBC/FT, ou du même groupe, devaient déposer une demande MiCA au plus tard le 30 décembre 2025 pour bénéficier de la période transitoire. Cette date est passée.',
  'Die ESMA-Liste sagt, Unternehmen im italienischen AML/TF-Register oder derselben Gruppe hätten bis zum 30. Dezember 2025 einen MiCA-Antrag stellen müssen, um die Übergangsfrist zu nutzen. Dieses Datum ist vorbei.',
);

const europe: Country[] = [
  build({ code: 'AT', name: L('Austria', 'Oostenrijk', 'Autriche', 'Österreich'), region: 'eu', months: 12, regulatorName: 'FMA', regulatorUrl: 'https://www.fma.gv.at' }),
  build({
    code: 'BE',
    name: L('Belgium', 'België', 'Belgique', 'Belgien'),
    region: 'eu',
    months: 18,
    regulatorName: 'FSMA',
    regulatorUrl: 'https://www.fsma.be',
    regulatorNote: L(
      'The law of 11 December 2025 splits the work. The FSMA authorises and supervises most Article 63 CASPs, both prudential and conduct rules, and the conduct rules of Article 60 firms. The National Bank of Belgium supervises some Article 63 firms that are already under its prudential watch, including certain investment firms, electronic-money institutions and payment institutions. Confirm a live file on the FSMA or NBB site.',
      'De wet van 11 december 2025 verdeelt het werk. De FSMA vergunt en houdt toezicht op de meeste CASP’s van artikel 63, zowel prudentieel als op het vlak van gedragsregels, en op de gedragsregels van ondernemingen van artikel 60. De Nationale Bank van België houdt toezicht op sommige CASP’s van artikel 63 die al onder haar prudentieel toezicht staan, waaronder bepaalde beursvennootschappen, instellingen voor elektronisch geld en betalingsinstellingen. Bevestig een lopend dossier op de site van de FSMA of de NBB.',
      'La loi du 11 décembre 2025 répartit le travail. La FSMA agrée et surveille la plupart des CASP de l’article 63, règles prudentielles et de conduite, ainsi que les règles de conduite des entités de l’article 60. La Banque nationale de Belgique surveille certains CASP de l’article 63 déjà sous sa surveillance prudentielle, dont certaines entreprises d’investissement, établissements de monnaie électronique et établissements de paiement. Confirmez un dossier en cours sur le site de la FSMA ou de la BNB.',
      'Das Gesetz vom 11. Dezember 2025 teilt die Aufgaben. Die FSMA lässt die meisten CASP nach Artikel 63 zu und beaufsichtigt sie, aufsichtsrechtlich und im Verhalten, sowie die Verhaltensregeln der Unternehmen nach Artikel 60. Die Belgische Nationalbank beaufsichtigt einige Artikel-63-CASP, die bereits unter ihrer Aufsicht stehen, darunter bestimmte Wertpapierfirmen, E-Geld-Institute und Zahlungsinstitute. Ein laufendes Dossier bestätigst du auf der Website der FSMA oder der NBB.',
    ),
    taxSummary: beTax,
    taxCertainty: 'verified',
    taxSourceLabel: 'FPS Finance — capital gains tax',
    taxSourceUrl: SRC.fod.url,
    exceptions: L(
      'On 25 June 2026 the FSMA wrote that, as of that press release, no CASP had yet received an FSMA authorisation. That sentence is dated. The register snapshot in this app is the later check, and it can still lag the national register by about a week.',
      'Op 25 juni 2026 schreef de FSMA dat op dat persbericht nog geen enkele CASP een FSMA-vergunning had gekregen. Die zin is gedateerd. De registermomentopname in deze app is de latere controle, en die kan nog ongeveer een week achterlopen op het nationale register.',
      'Le 25 juin 2026, la FSMA écrivait que, à la date de ce communiqué, aucun CASP n’avait encore reçu un agrément de la FSMA. Cette phrase est datée. L’instantané du registre dans cette application est le contrôle plus récent, et il peut encore avoir environ une semaine de retard sur le registre national.',
      'Am 25. Juni 2026 schrieb die FSMA, dass zu dieser Pressemitteilung noch kein CASP eine FSMA-Zulassung erhalten hatte. Der Satz ist datiert. Der Registerstand in dieser App ist die spätere Prüfung und kann dem nationalen Register um etwa eine Woche nachlaufen.',
    ),
    extraLinks: [{ label: L('National Bank of Belgium', 'Nationale Bank van België', 'Banque nationale de Belgique', 'Belgische Nationalbank'), url: SRC.nbb.url }],
  }),
  build({ code: 'BG', name: L('Bulgaria', 'Bulgarije', 'Bulgarie', 'Bulgarien'), region: 'eu', months: 18, regulatorName: 'FSC', regulatorUrl: 'https://www.fsc.bg', exceptions: bgNote }),
  build({ code: 'HR', name: L('Croatia', 'Kroatië', 'Croatie', 'Kroatien'), region: 'eu', months: 18, regulatorName: 'HANFA', regulatorUrl: 'https://www.hanfa.hr' }),
  build({ code: 'CY', name: L('Cyprus', 'Cyprus', 'Chypre', 'Zypern'), region: 'eu', months: 18, regulatorName: 'CySEC', regulatorUrl: 'https://www.cysec.gov.cy' }),
  build({ code: 'CZ', name: L('Czechia', 'Tsjechië', 'Tchéquie', 'Tschechien'), region: 'eu', months: 18, regulatorName: 'Czech National Bank', regulatorUrl: 'https://www.cnb.cz', exceptions: czDkNote }),
  build({ code: 'DK', name: L('Denmark', 'Denemarken', 'Danemark', 'Dänemark'), region: 'eu', months: 18, regulatorName: 'Finanstilsynet', regulatorUrl: 'https://www.finanstilsynet.dk', exceptions: czDkNote }),
  build({ code: 'EE', name: L('Estonia', 'Estland', 'Estonie', 'Estland'), region: 'eu', months: 18, regulatorName: 'Finantsinspektsioon', regulatorUrl: 'https://www.fi.ee' }),
  build({ code: 'FI', name: L('Finland', 'Finland', 'Finlande', 'Finnland'), region: 'eu', months: 6, regulatorName: 'FIN-FSA', regulatorUrl: 'https://www.finanssivalvonta.fi' }),
  build({
    code: 'FR',
    name: L('France', 'Frankrijk', 'France', 'Frankreich'),
    region: 'eu',
    months: 18,
    regulatorName: 'AMF',
    regulatorUrl: 'https://www.amf-france.org',
    taxSummary: frTax,
    taxCertainty: 'verified',
    taxSourceLabel: 'impots.gouv.fr',
    taxSourceUrl: SRC.impots.url,
    extraLinks: [{ label: L('CGI art. 150 VH bis', 'CGI art. 150 VH bis', 'CGI art. 150 VH bis', 'CGI Art. 150 VH bis'), url: SRC.cgi.url }],
  }),
  build({
    code: 'DE',
    name: L('Germany', 'Duitsland', 'Allemagne', 'Deutschland'),
    region: 'eu',
    months: 12,
    regulatorName: 'BaFin',
    regulatorUrl: 'https://www.bafin.de',
    taxSummary: deTax,
    taxCertainty: 'verified',
    taxSourceLabel: 'BMF letter, 6 March 2025',
    taxSourceUrl: SRC.bmf.url,
  }),
  build({ code: 'GR', name: L('Greece', 'Griekenland', 'Grèce', 'Griechenland'), region: 'eu', months: 18, regulatorName: 'HCMC', regulatorUrl: 'https://www.hcmc.gr' }),
  build({ code: 'HU', name: L('Hungary', 'Hongarije', 'Hongrie', 'Ungarn'), region: 'eu', months: 6, regulatorName: 'MNB', regulatorUrl: 'https://www.mnb.hu' }),
  build({ code: 'IE', name: L('Ireland', 'Ierland', 'Irlande', 'Irland'), region: 'eu', months: 12, regulatorName: 'Central Bank of Ireland', regulatorUrl: 'https://www.centralbank.ie' }),
  build({
    code: 'IT',
    name: L('Italy', 'Italië', 'Italie', 'Italien'),
    region: 'eu',
    months: 18,
    regulatorName: 'Consob',
    regulatorUrl: 'https://www.consob.it',
    regulatorNote: L(
      'Consob and the Bank of Italy both have roles in Italian financial supervision. This card does not restate the exact MiCA split. Check both sites.',
      'Consob en de Banca d’Italia hebben allebei een rol in het Italiaanse financiële toezicht. Deze kaart herhaalt de precieze MiCA-verdeling niet. Kijk op beide sites.',
      'La Consob et la Banque d’Italie ont toutes deux un rôle dans la supervision financière italienne. Cette fiche ne reformule pas la répartition MiCA exacte. Consultez les deux sites.',
      'Consob und die Banca d’Italia haben beide eine Rolle in der italienischen Finanzaufsicht. Diese Karte wiederholt die genaue MiCA-Aufteilung nicht. Prüfe beide Websites.',
    ),
    exceptions: itNote,
    extraLinks: [{ label: L('Bank of Italy', 'Banca d’Italia', 'Banque d’Italie', 'Banca d’Italia'), url: 'https://www.bancaditalia.it' }],
  }),
  build({ code: 'LV', name: L('Latvia', 'Letland', 'Lettonie', 'Lettland'), region: 'eu', months: 6, regulatorName: 'Latvijas Banka', regulatorUrl: 'https://www.bank.lv' }),
  build({ code: 'LT', name: L('Lithuania', 'Litouwen', 'Lituanie', 'Litauen'), region: 'eu', months: 12, regulatorName: 'Bank of Lithuania', regulatorUrl: 'https://www.lb.lt' }),
  build({ code: 'LU', name: L('Luxembourg', 'Luxemburg', 'Luxembourg', 'Luxemburg'), region: 'eu', months: 18, regulatorName: 'CSSF', regulatorUrl: 'https://www.cssf.lu' }),
  build({ code: 'MT', name: L('Malta', 'Malta', 'Malte', 'Malta'), region: 'eu', months: 18, regulatorName: 'MFSA', regulatorUrl: 'https://www.mfsa.mt' }),
  build({
    code: 'NL',
    name: L('Netherlands', 'Nederland', 'Pays-Bas', 'Niederlande'),
    region: 'eu',
    months: 6,
    regulatorName: 'AFM',
    regulatorUrl: 'https://www.afm.nl',
    regulatorNote: L(
      'The AFM is the Dutch authority for financial markets. De Nederlandsche Bank also supervises parts of the financial sector. Confirm which desk handles your MiCA question.',
      'De AFM is de Nederlandse autoriteit voor de financiële markten. De Nederlandsche Bank houdt ook toezicht op delen van de financiële sector. Bevestig welk loket jouw MiCA-vraag behandelt.',
      'L’AFM est l’autorité néerlandaise des marchés financiers. De Nederlandsche Bank supervise aussi des pans du secteur financier. Confirmez quel guichet traite votre question MiCA.',
      'Die AFM ist die niederländische Finanzmarktaufsicht. Die De Nederlandsche Bank beaufsichtigt ebenfalls Teile des Finanzsektors. Kläre, welche Stelle deine MiCA-Frage bearbeitet.',
    ),
    taxSummary: nlTax,
    taxCertainty: 'verified',
    taxSourceLabel: 'Belastingdienst — crypto holdings',
    taxSourceUrl: SRC.belast.url,
    extraLinks: [{ label: L('DNB', 'DNB', 'DNB', 'DNB'), url: 'https://www.dnb.nl' }],
  }),
  build({ code: 'PL', name: L('Poland', 'Polen', 'Pologne', 'Polen'), region: 'eu', months: 6, regulatorName: 'KNF', regulatorUrl: 'https://www.knf.gov.pl' }),
  build({ code: 'PT', name: L('Portugal', 'Portugal', 'Portugal', 'Portugal'), region: 'eu', months: 18, regulatorName: 'CMVM', regulatorUrl: 'https://www.cmvm.pt' }),
  build({ code: 'RO', name: L('Romania', 'Roemenië', 'Roumanie', 'Rumänien'), region: 'eu', months: 18, regulatorName: 'ASF', regulatorUrl: 'https://asfromania.ro' }),
  build({ code: 'SK', name: L('Slovakia', 'Slowakije', 'Slovaquie', 'Slowakei'), region: 'eu', months: 12, regulatorName: 'Národná banka Slovenska', regulatorUrl: 'https://nbs.sk' }),
  build({ code: 'SI', name: L('Slovenia', 'Slovenië', 'Slovénie', 'Slowenien'), region: 'eu', months: 6, regulatorName: 'ATVP', regulatorUrl: 'https://www.a-tvp.si' }),
  build({
    code: 'ES',
    name: L('Spain', 'Spanje', 'Espagne', 'Spanien'),
    region: 'eu',
    months: 18,
    regulatorName: 'CNMV',
    regulatorUrl: 'https://www.cnmv.es',
    regulatorNote: L(
      'The CNMV is the securities authority. The Bank of Spain has roles on some tokens and payments. This card does not restate the exact MiCA split.',
      'De CNMV is de effectentoezichthouder. De Banco de España heeft rollen bij sommige tokens en betalingen. Deze kaart herhaalt de precieze MiCA-verdeling niet.',
      'La CNMV est l’autorité des marchés. La Banque d’Espagne a des rôles sur certains jetons et paiements. Cette fiche ne reformule pas la répartition MiCA exacte.',
      'Die CNMV ist die Wertpapieraufsicht. Die Banco de España hat Aufgaben bei manchen Token und Zahlungen. Diese Karte wiederholt die genaue MiCA-Aufteilung nicht.',
    ),
    extraLinks: [{ label: L('Bank of Spain', 'Banco de España', 'Banque d’Espagne', 'Banco de España'), url: 'https://www.bde.es' }],
  }),
  build({ code: 'SE', name: L('Sweden', 'Zweden', 'Suède', 'Schweden'), region: 'eu', months: 9, regulatorName: 'Finansinspektionen', regulatorUrl: 'https://www.fi.se' }),
  build({
    code: 'IS',
    name: L('Iceland', 'IJsland', 'Islande', 'Island'),
    region: 'eea',
    months: 18,
    regulatorName: 'Central Bank of Iceland',
    regulatorUrl: 'https://www.cb.is',
    mica: join(mica(18), eeaMicaTail),
  }),
  build({
    code: 'LI',
    name: L('Liechtenstein', 'Liechtenstein', 'Liechtenstein', 'Liechtenstein'),
    region: 'eea',
    months: 18,
    regulatorName: 'FMA Liechtenstein',
    regulatorUrl: 'https://www.fma-li.li',
    mica: join(mica(18), eeaMicaTail),
  }),
  build({
    code: 'NO',
    name: L('Norway', 'Noorwegen', 'Norvège', 'Norwegen'),
    region: 'eea',
    months: 12,
    regulatorName: 'Finanstilsynet',
    regulatorUrl: 'https://www.finanstilsynet.no',
    mica: join(mica(12), eeaMicaTail),
  }),
  build({
    code: 'CH',
    name: L('Switzerland', 'Zwitserland', 'Suisse', 'Schweiz'),
    region: 'other',
    months: null,
    regulatorName: 'FINMA',
    regulatorUrl: 'https://www.finma.ch',
    regulatorNote: L(
      'FINMA is the Swiss financial-market supervisor. It licences DLT trading facilities under the Financial Market Infrastructure Act. A FINMA licence is not an EU passport.',
      'FINMA is de Zwitserse toezichthouder voor de financiële markten. Zij vergunt DLT-handelssystemen onder de wet op de financiëlemarktinfrastructuur. Een FINMA-vergunning is geen EU-paspoort.',
      'La FINMA est l’autorité suisse des marchés financiers. Elle agrée les systèmes de négociation DLT au titre de la loi sur l’infrastructure des marchés financiers. Un agrément FINMA n’est pas un passeport européen.',
      'Die FINMA ist die schweizerische Finanzmarktaufsicht. Sie bewilligt DLT-Handelssysteme nach dem Finanzmarktinfrastrukturgesetz. Eine FINMA-Bewilligung ist kein EU-Pass.',
    ),
    mica: L(
      'Switzerland is outside the EU and the EEA, so MiCA does not apply on Swiss territory. The Federal Act adapting federal law to distributed ledger technology, the DLT Act, has been fully in force since 1 August 2021. It created ledger-based securities and a licence for DLT trading facilities. A Swiss firm that provides crypto-asset services in the Union can still be inside MiCA for that activity.',
      'Zwitserland staat buiten de EU en de EER, dus MiCA geldt niet op Zwitsers grondgebied. De federale wet die het federale recht aanpast aan distributed-ledger-technologie, de DLT-wet, is sinds 1 augustus 2021 volledig van kracht. Ze creëerde effecten op een register en een vergunning voor DLT-handelssystemen. Een Zwitserse onderneming die cryptoactivadiensten in de Unie verleent, kan voor die activiteit toch onder MiCA vallen.',
      'La Suisse est hors de l’UE et de l’EEE, donc MiCA ne s’applique pas sur le territoire suisse. La loi fédérale adaptant le droit fédéral à la technologie des registres distribués, la loi DLT, est pleinement en vigueur depuis le 1er août 2021. Elle a créé les droits-valeurs inscrits et un agrément pour les systèmes de négociation DLT. Une entreprise suisse qui fournit des services sur crypto-actifs dans l’Union peut néanmoins relever de MiCA pour cette activité.',
      'Die Schweiz steht ausserhalb der EU und des EWR, daher gilt MiCA nicht auf Schweizer Gebiet. Das Bundesgesetz zur Anpassung des Bundesrechts an Entwicklungen der Technik verteilter elektronischer Register, das DLT-Gesetz, ist seit dem 1. August 2021 vollständig in Kraft. Es schuf Registerwertrechte und eine Bewilligung für DLT-Handelssysteme. Ein Schweizer Unternehmen, das in der Union Kryptowerte-Dienstleistungen erbringt, kann für diese Tätigkeit dennoch unter MiCA fallen.',
    ),
    taxSummary: chTax,
    taxCertainty: 'verified',
    taxSourceLabel: 'ESTV — cryptocurrencies',
    taxSourceUrl: SRC.estv.url,
    dac8: L(
      'Switzerland is outside the EU, so DAC8 does not apply as EU law. This snapshot does not confirm a Swiss start date for the OECD’s CARF. Licensing and tax are separate questions.',
      'Zwitserland staat buiten de EU, dus DAC8 geldt niet als EU-recht. Deze momentopname bevestigt geen Zwitserse startdatum voor het OESO-kader CARF. Vergunning en belasting zijn aparte vragen.',
      'La Suisse est hors de l’UE, donc DAC8 ne s’applique pas en tant que droit de l’UE. Cet instantané ne confirme pas de date suisse de départ pour le CARF de l’OCDE. Agrément et impôt sont des questions distinctes.',
      'Die Schweiz steht ausserhalb der EU, daher gilt DAC8 nicht als EU-Recht. Dieser Stand bestätigt kein Schweizer Startdatum für das OECD-Rahmenwerk CARF. Bewilligung und Steuer sind getrennte Fragen.',
    ),
    exceptions: L(
      'There is no MiCA passport out of Switzerland and no MiCA passport into it. Retail access to a DLT trading facility is part of the Swiss licence, not a copy of the EU CASP categories.',
      'Er is geen MiCA-paspoort vanuit Zwitserland en geen MiCA-paspoort ernaartoe. Toegang van particulieren tot een DLT-handelssysteem hoort bij de Zwitserse vergunning, niet bij een kopie van de EU-CASP-categorieën.',
      'Il n’y a pas de passeport MiCA depuis la Suisse ni vers la Suisse. L’accès des particuliers à un système de négociation DLT relève de l’agrément suisse, pas d’une copie des catégories CASP de l’UE.',
      'Es gibt keinen MiCA-Pass aus der Schweiz und keinen MiCA-Pass in die Schweiz. Der Zugang von Privatkunden zu einem DLT-Handelssystem gehört zur Schweizer Bewilligung, nicht zu einer Kopie der EU-CASP-Kategorien.',
    ),
    bitcoin: L(
      'A FINMA licence does not let a firm sell bitcoin to customers in the EU. If you live in the Union, the firm serving you still has to be looked at under MiCA. If you live in Switzerland and hold bitcoin as private wealth, the federal tax paper above is the starting point, and the canton assesses wealth tax.',
      'Een FINMA-vergunning laat een onderneming niet toe bitcoin te verkopen aan cliënten in de EU. Woon je in de Unie, dan moet de onderneming die jou bedient nog onder MiCA worden bekeken. Woon je in Zwitserland en houd je bitcoin als privévermogen aan, dan is het federale belastingdocument hierboven het vertrekpunt, en heft het kanton de vermogensbelasting.',
      'Un agrément FINMA ne permet pas à une entreprise de vendre du bitcoin à des clients dans l’UE. Si vous vivez dans l’Union, l’entreprise qui vous sert doit encore être examinée sous MiCA. Si vous vivez en Suisse et détenez du bitcoin dans votre fortune privée, le document fiscal fédéral ci-dessus est le point de départ, et le canton établit l’impôt sur la fortune.',
      'Eine FINMA-Bewilligung erlaubt es einem Unternehmen nicht, Bitcoin an Kunden in der EU zu verkaufen. Wohnst du in der Union, ist das Unternehmen, das dich bedient, weiterhin unter MiCA zu prüfen. Wohnst du in der Schweiz und hältst Bitcoin im Privatvermögen, ist das oben genannte Bundesdokument der Ausgangspunkt, und der Kanton erhebt die Vermögenssteuer.',
    ),
    extraLinks: [
      { label: L('SIF — DLT Act', 'SIF — DLT-wet', 'SFI — loi DLT', 'SIF — DLT-Gesetz'), url: SRC.sifDlt.url },
      { label: L('FINMA — DLT trading facility', 'FINMA — DLT-handelssysteem', 'FINMA — système de négociation DLT', 'FINMA — DLT-Handelssystem'), url: SRC.finmaDlt.url },
    ],
  }),
  build({
    code: 'MC',
    name: L('Monaco', 'Monaco', 'Monaco', 'Monaco'),
    region: 'other',
    months: null,
    regulatorName: 'CCAF / AMSF',
    regulatorUrl: 'https://amsf.mc',
    regulatorNote: L(
      'Under Law 1.528, the Minister of State grants some authorisations after a consultative commission, and the CCAF grants authorisations for a narrower set of services on financial tokens. The AMSF is the financial-security authority. Bill 1.131 would move authorisation to the CCAF after opinions from the AMSF and the digital-security agency. That bill is not law.',
      'Onder wet 1.528 verleent de minister van Staat sommige vergunningen na een adviescommissie, en verleent de CCAF vergunningen voor een smallere set diensten op financiële tokens. De AMSF is de autoriteit voor financiële veiligheid. Wetsontwerp 1.131 zou de vergunning bij de CCAF leggen na adviezen van de AMSF en het agentschap voor digitale veiligheid. Dat ontwerp is geen wet.',
      'Sous la loi 1.528, le ministre d’État délivre certains agréments après une commission consultative, et la CCAF délivre les agréments pour un ensemble plus étroit de services sur jetons financiers. L’AMSF est l’autorité de sécurité financière. Le projet de loi 1.131 placerait l’agrément à la CCAF après avis de l’AMSF et de l’agence de sécurité numérique. Ce projet n’est pas une loi.',
      'Nach Gesetz 1.528 erteilt der Staatsminister manche Bewilligungen nach einer beratenden Kommission, und die CCAF erteilt Bewilligungen für einen engeren Kreis von Diensten an Finanz-Token. Die AMSF ist die Behörde für finanzielle Sicherheit. Gesetzentwurf 1.131 würde die Bewilligung bei der CCAF ansiedeln, nach Stellungnahmen der AMSF und der Agentur für digitale Sicherheit. Dieser Entwurf ist kein Gesetz.',
    ),
    mica: L(
      'Monaco is outside the EU and the EEA, so MiCA does not apply there. Law No. 1.528 of 7 July 2022 already requires a prior authorisation to provide digital-asset or crypto-asset services in the Principality on a regular professional basis. On 6 August 2026 the government deposited bill No. 1.131, which would replace that regime. The bill would allow only reception and transmission of orders, portfolio management and advice, and would prohibit custody, trading platforms, exchange for funds, exchange for other crypto-assets, execution of orders, placing and transfer services. The government’s notice of 12 August 2026 says the bill is deliberately narrower than MiCA. It is not in force.',
      'Monaco staat buiten de EU en de EER, dus MiCA geldt er niet. Wet nr. 1.528 van 7 juli 2022 vereist al een voorafgaande vergunning om in het vorstendom beroepsmatig diensten op digitale activa of cryptoactiva te verlenen. Op 6 augustus 2026 diende de regering wetsontwerp nr. 1.131 in, dat die regeling zou vervangen. Het ontwerp zou alleen ontvangst en doorgifte van orders, portefeuillebeheer en advies toelaten, en bewaring, handelsplatformen, omwisseling tegen geld, omwisseling tegen andere cryptoactiva, uitvoering van orders, plaatsing en overdrachtdiensten verbieden. Het regeringsbericht van 12 augustus 2026 zegt dat het ontwerp bewust enger is dan MiCA. Het is niet van kracht.',
      'Monaco est hors de l’UE et de l’EEE, donc MiCA ne s’y applique pas. La loi n° 1.528 du 7 juillet 2022 exige déjà un agrément préalable pour fournir, à titre habituel et professionnel, des services sur actifs numériques ou crypto-actifs dans la Principauté. Le 6 août 2026, le gouvernement a déposé le projet de loi n° 1.131, qui remplacerait ce régime. Le projet n’autoriserait que la réception et la transmission d’ordres, la gestion de portefeuille et le conseil, et interdirait la conservation, les plateformes de négociation, l’échange contre des fonds, l’échange contre d’autres crypto-actifs, l’exécution d’ordres, le placement et les services de transfert. Le communiqué du 12 août 2026 dit que le projet est volontairement plus étroit que MiCA. Il n’est pas en vigueur.',
      'Monaco steht ausserhalb der EU und des EWR, daher gilt MiCA dort nicht. Gesetz Nr. 1.528 vom 7. Juli 2022 verlangt bereits eine vorherige Bewilligung, um in der Principauté gewerbsmässig Dienste an digitalen Vermögenswerten oder Kryptowerten zu erbringen. Am 6. August 2026 hat die Regierung den Gesetzentwurf Nr. 1.131 hinterlegt, der diese Regelung ersetzen würde. Der Entwurf würde nur die Annahme und Übermittlung von Aufträgen, die Portfolioverwaltung und die Beratung erlauben und Verwahrung, Handelsplattformen, Tausch gegen Geld, Tausch gegen andere Kryptowerte, Auftragsausführung, Platzierung und Transferdienste verbieten. Die Mitteilung vom 12. August 2026 sagt, der Entwurf sei bewusst enger als MiCA. Er ist nicht in Kraft.',
    ),
    taxSummary: L(
      'This snapshot does not confirm how Monaco taxes a private person’s bitcoin gains. Do not assume a rate of zero or any other figure. Monaco is outside DAC8.',
      'Deze momentopname bevestigt niet hoe Monaco de bitcoinwinst van een particulier belast. Ga niet uit van een nultarief of een ander cijfer. Monaco valt buiten DAC8.',
      'Cet instantané ne confirme pas comment Monaco impose le gain en bitcoin d’une personne privée. Ne supposez ni un taux zéro ni un autre chiffre. Monaco est hors de DAC8.',
      'Dieser Stand bestätigt nicht, wie Monaco den Bitcoin-Gewinn einer Privatperson besteuert. Nimm weder einen Nullsatz noch eine andere Zahl an. Monaco liegt ausserhalb von DAC8.',
    ),
    taxCertainty: 'unknown',
    dac8: L(
      'Monaco is outside the EU, so DAC8 does not apply as EU law. This snapshot does not confirm an equivalent Monégasque reporting regime.',
      'Monaco staat buiten de EU, dus DAC8 geldt niet als EU-recht. Deze momentopname bevestigt geen gelijkwaardige Monegaskische rapporteringsregeling.',
      'Monaco est hors de l’UE, donc DAC8 ne s’applique pas en tant que droit de l’UE. Cet instantané ne confirme pas de régime déclaratif monégasque équivalent.',
      'Monaco steht ausserhalb der EU, daher gilt DAC8 nicht als EU-Recht. Dieser Stand bestätigt keine gleichwertige monegassische Meldepflicht.',
    ),
    exceptions: L(
      'The restrictive part people hear about is bill 1.131. It would ban most of the services a bitcoin exchange performs. Until it is passed and in force, Law 1.528 remains the statute. Check Legimonaco before you treat the bill as law.',
      'Het restrictieve deel dat mensen horen, is wetsontwerp 1.131. Het zou de meeste diensten verbieden die een bitcoinbeurs verricht. Tot het is aangenomen en van kracht is, blijft wet 1.528 de wet. Kijk op Legimonaco voor je het ontwerp als wet behandelt.',
      'La partie restrictive dont on parle est le projet de loi 1.131. Il interdirait la plupart des services qu’une plateforme de bitcoin exerce. Tant qu’il n’est pas adopté et en vigueur, la loi 1.528 reste le texte. Consultez Legimonaco avant de traiter le projet comme une loi.',
      'Der restriktive Teil, von dem man hört, ist Gesetzentwurf 1.131. Er würde die meisten Dienste verbieten, die eine Bitcoin-Börse erbringt. Bis er beschlossen und in Kraft ist, bleibt Gesetz 1.528 das Gesetz. Prüfe Legimonaco, bevor du den Entwurf als Gesetz behandelst.',
    ),
    bitcoin: L(
      'Do not move bitcoin to Monaco because someone said the rules are lighter. The statute in force already requires authorisation, and the bill on the table would forbid custody and exchange. If you live in the EU, a Monégasque firm serving you can still be looked at under MiCA.',
      'Verhuis je bitcoin niet naar Monaco omdat iemand zei dat de regels lichter zijn. De geldende wet vereist al een vergunning, en het ontwerp op tafel zou bewaring en omwisseling verbieden. Woon je in de EU, dan kan een Monegaskische onderneming die jou bedient nog onder MiCA worden bekeken.',
      'Ne déplacez pas votre bitcoin à Monaco parce que quelqu’un a dit que les règles y sont plus souples. La loi en vigueur exige déjà un agrément, et le projet sur la table interdirait la conservation et l’échange. Si vous vivez dans l’UE, une entreprise monégasque qui vous sert peut encore être examinée sous MiCA.',
      'Verlege dein Bitcoin nicht nach Monaco, weil jemand gesagt hat, die Regeln seien lockerer. Das geltende Gesetz verlangt bereits eine Bewilligung, und der Entwurf auf dem Tisch würde Verwahrung und Tausch verbieten. Wohnst du in der EU, kann ein monegassisches Unternehmen, das dich bedient, weiterhin unter MiCA geprüft werden.',
    ),
    extraLinks: [
      { label: L('Law 1.528', 'Wet 1.528', 'Loi 1.528', 'Gesetz 1.528'), url: SRC.monacoLaw.url },
      { label: L('Bill 1.131', 'Ontwerp 1.131', 'Projet 1.131', 'Entwurf 1.131'), url: SRC.monacoBill.url },
    ],
  }),
];

export const europeCountries: Country[] = europe.map((c) => ({ ...c, area: 'europe' as const }));
export { worldCountries };
export const countries: Country[] = [...europeCountries, ...worldCountries];

export const countryByCode: Record<string, Country> = Object.fromEntries(countries.map((c) => [c.code, c]));

export function grandfatherMonths(code: string): number | null {
  const found = countries.find((c) => c.code === code);
  if (!found || found.region === 'other' || found.area === 'world') return null;
  const match = found.mica.en.match(/(\d+)-month/);
  return match ? Number(match[1]) : null;
}
