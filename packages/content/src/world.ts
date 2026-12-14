import { L } from './locale';
import type { Country, L10n, Source } from './types';

/**
 * Jurisdictions outside Europe (snapshot 2026-12-14). Every statement below was read on an official page
 * (regulator, government, tax authority or official gazette). Where a fact could not be confirmed it is
 * marked unknown in the score and in the text, never guessed. Not legal, tax or financial advice.
 */

const CHECKED = '2026-12-14';
const src = (label: string, url: string): Source => ({ label, url, lastChecked: CHECKED });

export const WSRC = {
  irsDigital: src('IRS — Digital assets', 'https://www.irs.gov/filing/digital-assets'),
  irs409: src('IRS — Topic 409, capital gains', 'https://www.irs.gov/taxtopics/tc409'),
  irs1099da: src('IRS — Form 1099-DA', 'https://www.irs.gov/forms-pubs/about-form-1099-da'),
  nydfs: src('NYDFS — Virtual currency licensing', 'https://www.dfs.ny.gov/virtual_currency_businesses'),
  genius: src('Public Law 119-27 (GENIUS Act)', 'https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.pdf'),
  clarity: src('Congress.gov — H.R. 3633 (CLARITY Act)', 'https://www.congress.gov/bill/119th-congress/house-bill/3633/all-actions'),
  ukCgt: src('GOV.UK — Capital Gains Tax rates', 'https://www.gov.uk/capital-gains-tax/rates'),
  ukAllowance: src('GOV.UK — Capital Gains Tax allowance', 'https://www.gov.uk/capital-gains-tax/allowances'),
  hmrcCrypto: src('HMRC — Cryptoassets Manual', 'https://www.gov.uk/hmrc-internal-manuals/cryptoassets-manual'),
  ukCarf: src('GOV.UK — Reporting cryptoasset user and transaction data', 'https://www.gov.uk/guidance/reporting-cryptoasset-user-and-transaction-data'),
  fca: src('FCA — Cryptoassets', 'https://www.fca.org.uk/firms/cryptoassets'),
  uaeTax: src('UAE Government — Taxation', 'https://u.ae/en/information-and-services/finance-and-investment/taxation'),
  vara: src('VARA — Dubai', 'https://www.vara.ae/en/'),
  mas: src('MAS — Payment Services Act', 'https://www.mas.gov.sg/regulation/acts/payment-services-act'),
  iras: src('IRAS — e-Tax Guide: digital tokens', 'https://www.iras.gov.sg/docs/default-source/e-tax/etaxguide_cit_income-tax-treatment-of-digital-tokens_091020.pdf'),
  sfc: src('SFC — Virtual asset trading platforms', 'https://www.sfc.hk/en/Welcome-to-the-Fintech-Contact-Point/Virtual-assets/Virtual-asset-trading-platforms-operators'),
  hkma: src('HKMA — Stablecoin issuers', 'https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/stablecoin-issuers/'),
  hkIrd: src('IRD Hong Kong — Profits tax', 'https://www.ird.gov.hk/eng/tax/bus_pft.htm'),
  jfsa: src('FSA Japan — Registered crypto-asset exchange service providers', 'https://www.fsa.go.jp/en/regulated/licensed/index.html'),
  nta: src('National Tax Agency — Tax Answer No. 1524', 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1524.htm'),
  svLaw: src('Ley Bitcoin (consolidated, UIF El Salvador)', 'https://www.uif.gob.sv/wp-content/uploads/leyes/Ley-Bitcoin.pdf'),
  bcr: src('Banco Central de Reserva de El Salvador', 'https://www.bcr.gob.sv'),
  cnad: src('CNAD — National Digital Assets Commission', 'https://cnad.gob.sv'),
  cra: src('CRA — Crypto-assets and your tax obligations', 'https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/cryptocurrency-guide/crypto-assets-tax-obligations.html'),
  craGains: src('CRA — Capital gains (T4037)', 'https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4037/capital-gains.html'),
  csa: src('Canadian Securities Administrators — Crypto', 'https://www.securities-administrators.ca/crypto/'),
  ato: src('ATO — CGT on crypto', 'https://www.ato.gov.au/individuals-and-families/investments-and-assets/crypto-asset-investments/how-to-work-out-and-report-cgt-on-crypto'),
  asic: src('ASIC — Digital assets law reform roadmap', 'https://www.asic.gov.au/about-asic/news-centre/news-items/asics-roadmap-for-digital-assets-law-reform-implementation'),
  austrac: src('AUSTRAC', 'https://www.austrac.gov.au'),
} satisfies Record<string, Source>;

const worldExceptions = L(
  'Outside the EU and the EEA there is no MiCA passport in or out. A local licence does not let a firm serve EU residents, and an EU licence does not open this market. Your residence decides which rules apply to you.',
  'Buiten de EU en de EER bestaat er geen MiCA-paspoort, niet naar binnen en niet naar buiten. Een lokale vergunning laat een onderneming niet toe EU-inwoners te bedienen, en een EU-vergunning opent deze markt niet. Jouw woonplaats bepaalt welke regels voor jou gelden.',
  'Hors UE et EEE, il n’y a pas de passeport MiCA, ni entrant ni sortant. Un agrément local ne permet pas de servir des résidents de l’UE, et un agrément européen n’ouvre pas ce marché. Votre résidence détermine les règles qui s’appliquent à vous.',
  'Ausserhalb von EU und EWR gibt es keinen MiCA-Pass, weder hinein noch hinaus. Eine lokale Lizenz erlaubt es nicht, EU-Bewohner zu bedienen, und eine EU-Lizenz öffnet diesen Markt nicht. Dein Wohnsitz entscheidet, welche Regeln für dich gelten.',
);

const unknownReporting = L(
  'A start date for automatic exchange of crypto-asset data (OECD CARF) is not confirmed in this snapshot: unknown.',
  'Een startdatum voor automatische uitwisseling van cryptogegevens (OESO-CARF) is in deze momentopname niet bevestigd: onbekend.',
  'Aucune date de départ de l’échange automatique de données crypto (CARF de l’OCDE) n’est confirmée dans cet instantané : inconnu.',
  'Ein Startdatum für den automatischen Austausch von Kryptodaten (OECD-CARF) ist in diesem Stand nicht bestätigt: unbekannt.',
);

type Seed = Omit<Country, 'region' | 'exceptions' | 'area' | 'links' | 'taxCertainty' | 'dac8'> & { dac8?: L10n; links: Source[]; taxCertainty?: Country['taxCertainty'] };

function world(seed: Seed): Country {
  return {
    ...seed,
    region: 'other',
    area: 'world',
    taxCertainty: seed.taxCertainty ?? 'verified',
    dac8: seed.dac8 ?? unknownReporting,
    exceptions: worldExceptions,
    links: seed.links.map((s) => ({ label: L(s.label, s.label, s.label, s.label), url: s.url })),
  };
}

export const worldCountries: Country[] = [
  world({
    code: 'US',
    name: L('United States', 'Verenigde Staten', 'États-Unis', 'Vereinigte Staaten'),
    regulatorName: 'SEC · CFTC · FinCEN · state regulators',
    regulatorUrl: 'https://www.sec.gov',
    regulatorNote: L(
      'Oversight is split: federal market regulators, FinCEN for anti-money-laundering registration, and state licences such as New York’s BitLicense.',
      'Het toezicht is verdeeld: federale marktregulatoren, FinCEN voor de antiwitwasregistratie en staatsvergunningen zoals de BitLicense van New York.',
      'La surveillance est partagée : régulateurs fédéraux des marchés, FinCEN pour l’enregistrement anti-blanchiment et licences d’État comme la BitLicense de New York.',
      'Die Aufsicht ist geteilt: Bundesmarktaufseher, FinCEN für die Geldwäsche-Registrierung und Lizenzen der Bundesstaaten wie die New Yorker BitLicense.',
    ),
    mica: L(
      'There is no single federal licence for crypto exchanges yet. The GENIUS Act (Public Law 119-27, July 2025) set federal rules for payment stablecoins. The CLARITY Act on market structure passed the House but is still pending in the Senate. Until then, firms work with state licences and FinCEN registration.',
      'Er is nog geen enkele federale vergunning voor cryptobeurzen. De GENIUS Act (Public Law 119-27, juli 2025) legde federale regels vast voor betaal-stablecoins. De CLARITY Act over de marktstructuur werd door het Huis aangenomen maar ligt nog in de Senaat. Tot dan werken ondernemingen met staatsvergunningen en FinCEN-registratie.',
      'Il n’existe pas encore de licence fédérale unique pour les plateformes crypto. Le GENIUS Act (Public Law 119-27, juillet 2025) a fixé des règles fédérales pour les stablecoins de paiement. Le CLARITY Act sur la structure du marché a été adopté par la Chambre mais reste en attente au Sénat. D’ici là, les entreprises opèrent avec des licences d’État et un enregistrement FinCEN.',
      'Eine einheitliche Bundeslizenz für Kryptobörsen gibt es noch nicht. Der GENIUS Act (Public Law 119-27, Juli 2025) setzte Bundesregeln für Zahlungs-Stablecoins. Der CLARITY Act zur Marktstruktur passierte das Repräsentantenhaus, hängt aber im Senat. Bis dahin arbeiten Firmen mit Lizenzen der Bundesstaaten und FinCEN-Registrierung.',
    ),
    taxSummary: L(
      'The IRS treats digital assets as property, not currency. Selling or spending bitcoin can create a capital gain. Held more than one year: long-term rates of 0%, 15% or 20%, depending on income. Held one year or less: taxed at ordinary income rates.',
      'De IRS behandelt digitale activa als eigendom, niet als munt. Bitcoin verkopen of uitgeven kan een meerwaarde opleveren. Langer dan een jaar aangehouden: langetermijntarief van 0%, 15% of 20%, afhankelijk van het inkomen. Een jaar of korter: belast tegen het gewone inkomenstarief.',
      'L’IRS traite les actifs numériques comme des biens, pas comme une monnaie. Vendre ou dépenser du bitcoin peut créer une plus-value. Détenu plus d’un an : taux long terme de 0 %, 15 % ou 20 % selon le revenu. Un an ou moins : imposé au barème ordinaire.',
      'Der IRS behandelt digitale Vermögenswerte als Eigentum, nicht als Währung. Bitcoin zu verkaufen oder auszugeben kann einen Kapitalgewinn auslösen. Über ein Jahr gehalten: Langfristsätze von 0 %, 15 % oder 20 % je nach Einkommen. Ein Jahr oder kürzer: normaler Einkommensteuersatz.',
    ),
    taxSourceLabel: WSRC.irsDigital.label,
    taxSourceUrl: WSRC.irsDigital.url,
    dac8: L(
      'Brokers report digital-asset sales to the IRS on Form 1099-DA for transactions from 1 January 2025.',
      'Brokers melden verkopen van digitale activa aan de IRS op formulier 1099-DA voor transacties vanaf 1 januari 2025.',
      'Les courtiers déclarent les ventes d’actifs numériques à l’IRS sur le formulaire 1099-DA pour les opérations depuis le 1er janvier 2025.',
      'Broker melden Verkäufe digitaler Vermögenswerte an den IRS auf Formular 1099-DA für Transaktionen ab dem 1. Januar 2025.',
    ),
    bitcoin: L(
      'Bitcoin is treated as property for tax. Which firms may serve you depends on your state.',
      'Bitcoin is voor de belasting eigendom. Welke ondernemingen jou mogen bedienen, hangt af van je staat.',
      'Le bitcoin est un bien pour l’impôt. Les entreprises autorisées à vous servir dépendent de votre État.',
      'Bitcoin gilt steuerlich als Eigentum. Welche Firmen dich bedienen dürfen, hängt vom Bundesstaat ab.',
    ),
    links: [WSRC.irsDigital, WSRC.irs409, WSRC.irs1099da, WSRC.nydfs, WSRC.genius, WSRC.clarity],
  }),
  world({
    code: 'GB',
    name: L('United Kingdom', 'Verenigd Koninkrijk', 'Royaume-Uni', 'Vereinigtes Königreich'),
    regulatorName: 'FCA',
    regulatorUrl: 'https://www.fca.org.uk',
    regulatorNote: L(
      'The Financial Conduct Authority registers cryptoasset firms for anti-money-laundering and supervises crypto promotions.',
      'De Financial Conduct Authority registreert cryptobedrijven voor antiwitwas en houdt toezicht op cryptoreclame.',
      'La Financial Conduct Authority enregistre les entreprises crypto au titre de l’anti-blanchiment et encadre la promotion crypto.',
      'Die Financial Conduct Authority registriert Kryptofirmen für die Geldwäscheprävention und beaufsichtigt Krypto-Werbung.',
    ),
    mica: L(
      'Today, cryptoasset firms need FCA registration under the money-laundering rules, and promotions follow FCA rules since 2023. A full authorisation regime under the Financial Services and Markets Act applies to firms from 25 October 2027.',
      'Vandaag hebben cryptobedrijven een FCA-registratie nodig onder de antiwitwasregels, en reclame volgt sinds 2023 FCA-regels. Een volledig vergunningsregime onder de Financial Services and Markets Act geldt vanaf 25 oktober 2027.',
      'Aujourd’hui, les entreprises crypto doivent être enregistrées auprès de la FCA au titre de l’anti-blanchiment, et la promotion suit les règles FCA depuis 2023. Un régime d’agrément complet au titre du Financial Services and Markets Act s’applique à partir du 25 octobre 2027.',
      'Heute brauchen Kryptofirmen eine FCA-Registrierung nach den Geldwäscheregeln, Werbung folgt seit 2023 FCA-Regeln. Ein volles Zulassungsregime nach dem Financial Services and Markets Act gilt ab dem 25. Oktober 2027.',
    ),
    taxSummary: L(
      'HMRC treats bitcoin gains of individuals under Capital Gains Tax. From 6 April 2026 the rates are 18% within the basic-rate band and 24% above it. The tax-free allowance is £3,000 a year.',
      'HMRC belast bitcoinwinst van particulieren via de Capital Gains Tax. Vanaf 6 april 2026 is het tarief 18% binnen de basisschijf en 24% daarboven. De vrijstelling is 3.000 pond per jaar.',
      'Le HMRC impose les gains en bitcoin des particuliers à la Capital Gains Tax. Depuis le 6 avril 2026, les taux sont de 18 % dans la tranche de base et 24 % au-delà. L’abattement annuel est de 3 000 £.',
      'HMRC besteuert Bitcoin-Gewinne von Privatpersonen über die Capital Gains Tax. Ab 6. April 2026 gelten 18 % im Basistarif und 24 % darüber. Der Freibetrag beträgt 3.000 £ pro Jahr.',
    ),
    taxSourceLabel: WSRC.ukCgt.label,
    taxSourceUrl: WSRC.ukCgt.url,
    dac8: L(
      'The UK applies the OECD Cryptoasset Reporting Framework: cryptoasset service providers collect user and transaction data from 1 January 2026 and report it to HMRC.',
      'Het VK past het OESO-kader CARF toe: cryptodienstverleners verzamelen gebruikers- en transactiegegevens vanaf 1 januari 2026 en melden die aan HMRC.',
      'Le Royaume-Uni applique le cadre CARF de l’OCDE : les prestataires collectent les données des utilisateurs et des opérations depuis le 1er janvier 2026 et les déclarent au HMRC.',
      'Das Vereinigte Königreich wendet das OECD-Rahmenwerk CARF an: Dienstleister erfassen Nutzer- und Transaktionsdaten ab 1. Januar 2026 und melden sie an HMRC.',
    ),
    bitcoin: L(
      'Bitcoin is a cryptoasset for tax and for promotions. The 2027 regime will add full authorisation for exchanges and custodians.',
      'Bitcoin is een cryptoactief voor belasting en reclame. Het regime van 2027 voegt een volledige vergunning toe voor beurzen en bewaarders.',
      'Le bitcoin est un cryptoactif pour l’impôt et la promotion. Le régime de 2027 ajoutera un agrément complet pour plateformes et dépositaires.',
      'Bitcoin ist ein Kryptowert für Steuer und Werbung. Das Regime von 2027 bringt eine volle Zulassung für Börsen und Verwahrer.',
    ),
    links: [WSRC.fca, WSRC.ukCgt, WSRC.ukAllowance, WSRC.hmrcCrypto, WSRC.ukCarf],
  }),
  world({
    code: 'AE',
    name: L('United Arab Emirates', 'Verenigde Arabische Emiraten', 'Émirats arabes unis', 'Vereinigte Arabische Emirate'),
    regulatorName: 'VARA (Dubai) · ADGM FSRA · SCA',
    regulatorUrl: 'https://www.vara.ae/en/',
    regulatorNote: L(
      'Dubai’s Virtual Assets Regulatory Authority licenses virtual-asset service providers in and from Dubai and publishes a public register. Abu Dhabi Global Market and the federal SCA have their own regimes.',
      'De Virtual Assets Regulatory Authority van Dubai vergunt aanbieders van virtuele activa in en vanuit Dubai en publiceert een openbaar register. Abu Dhabi Global Market en de federale SCA hebben elk een eigen regime.',
      'La Virtual Assets Regulatory Authority de Dubaï agrée les prestataires d’actifs virtuels à Dubaï et depuis Dubaï, et publie un registre public. L’Abu Dhabi Global Market et la SCA fédérale ont leurs propres régimes.',
      'Die Virtual Assets Regulatory Authority in Dubai lizenziert Anbieter virtueller Vermögenswerte in und aus Dubai und führt ein öffentliches Register. Abu Dhabi Global Market und die föderale SCA haben eigene Regime.',
    ),
    mica: L(
      'A dedicated virtual-asset licensing framework is in force in Dubai (VARA), with separate regimes in the ADGM free zone and at federal level. Which one applies depends on where the firm is based.',
      'In Dubai geldt een specifiek vergunningskader voor virtuele activa (VARA), met aparte regimes in de vrijhandelszone ADGM en op federaal niveau. Welk regime geldt, hangt af van waar de onderneming gevestigd is.',
      'Un cadre d’agrément dédié aux actifs virtuels est en vigueur à Dubaï (VARA), avec des régimes distincts dans la zone franche ADGM et au niveau fédéral. Le régime applicable dépend du lieu d’établissement.',
      'In Dubai gilt ein eigenes Lizenzregime für virtuelle Vermögenswerte (VARA), mit getrennten Regimen in der Freizone ADGM und auf Bundesebene. Welches gilt, hängt vom Sitz der Firma ab.',
    ),
    taxSummary: L(
      'The UAE government states that it does not levy income tax on individuals. It levies 5% VAT and corporate tax on businesses. Activity carried out as a business can fall under corporate tax.',
      'De overheid van de VAE zegt geen inkomstenbelasting te heffen op particulieren. Er is wel 5% btw en vennootschapsbelasting op ondernemingen. Activiteit als onderneming kan onder de vennootschapsbelasting vallen.',
      'Le gouvernement des EAU indique ne pas prélever d’impôt sur le revenu des particuliers. Il prélève une TVA de 5 % et l’impôt sur les sociétés. Une activité exercée à titre professionnel peut relever de l’impôt sur les sociétés.',
      'Die Regierung der VAE erklärt, keine Einkommensteuer auf Privatpersonen zu erheben. Es gibt 5 % Mehrwertsteuer und Körperschaftsteuer für Unternehmen. Geschäftsmässige Tätigkeit kann unter die Körperschaftsteuer fallen.',
    ),
    taxSourceLabel: WSRC.uaeTax.label,
    taxSourceUrl: WSRC.uaeTax.url,
    bitcoin: L(
      'Bitcoin services offered in or from Dubai need a VARA licence. Check the VARA public register before using a provider.',
      'Bitcoindiensten in of vanuit Dubai hebben een VARA-vergunning nodig. Kijk het openbare VARA-register na voor je een aanbieder gebruikt.',
      'Les services bitcoin proposés à Dubaï ou depuis Dubaï exigent une licence VARA. Consultez le registre public VARA avant d’utiliser un prestataire.',
      'Bitcoin-Dienste in oder aus Dubai brauchen eine VARA-Lizenz. Prüfe das öffentliche VARA-Register, bevor du einen Anbieter nutzt.',
    ),
    links: [WSRC.vara, WSRC.uaeTax],
  }),
  world({
    code: 'SG',
    name: L('Singapore', 'Singapore', 'Singapour', 'Singapur'),
    regulatorName: 'MAS',
    regulatorUrl: 'https://www.mas.gov.sg',
    regulatorNote: L(
      'The Monetary Authority of Singapore licenses digital payment token services under the Payment Services Act.',
      'De Monetary Authority of Singapore vergunt diensten met digitale betaaltokens onder de Payment Services Act.',
      'La Monetary Authority of Singapore agrée les services de jetons de paiement numériques au titre du Payment Services Act.',
      'Die Monetary Authority of Singapore lizenziert Dienste mit digitalen Zahlungstoken nach dem Payment Services Act.',
    ),
    mica: L(
      'Buying, selling or transferring digital payment tokens such as bitcoin as a business requires a MAS licence under the Payment Services Act, which has been in force since 2020.',
      'Digitale betaaltokens zoals bitcoin beroepsmatig kopen, verkopen of overmaken vereist een MAS-vergunning onder de Payment Services Act, van kracht sinds 2020.',
      'Acheter, vendre ou transférer à titre professionnel des jetons de paiement numériques comme le bitcoin exige un agrément MAS au titre du Payment Services Act, en vigueur depuis 2020.',
      'Wer digitale Zahlungstoken wie Bitcoin geschäftsmässig kauft, verkauft oder überträgt, braucht eine MAS-Lizenz nach dem seit 2020 geltenden Payment Services Act.',
    ),
    taxSummary: L(
      'IRAS’s e-Tax Guide on digital tokens says gains from tokens held as a long-term investment are capital in nature and not taxed. Gains from trading as a business are taxable income.',
      'De e-Tax Guide van IRAS over digitale tokens zegt dat winst op tokens die als langetermijnbelegging worden aangehouden kapitaalwinst is en niet belast wordt. Winst uit handel als onderneming is belastbaar inkomen.',
      'Le guide e-Tax de l’IRAS sur les jetons numériques indique que les gains sur des jetons détenus comme placement à long terme sont de nature capitale et non imposés. Les gains d’une activité de négoce sont imposables.',
      'Der e-Tax Guide der IRAS zu digitalen Token sagt, Gewinne aus langfristig gehaltenen Token seien Kapitalgewinne und steuerfrei. Gewinne aus geschäftsmässigem Handel sind steuerbares Einkommen.',
    ),
    taxSourceLabel: WSRC.iras.label,
    taxSourceUrl: WSRC.iras.url,
    bitcoin: L(
      'Bitcoin is a digital payment token. Long-term holding is treated differently from trading. Use MAS-licensed providers.',
      'Bitcoin is een digitaal betaaltoken. Lang aanhouden wordt anders behandeld dan handelen. Gebruik aanbieders met een MAS-vergunning.',
      'Le bitcoin est un jeton de paiement numérique. La détention longue est traitée autrement que le négoce. Utilisez des prestataires agréés MAS.',
      'Bitcoin ist ein digitales Zahlungstoken. Langfristiges Halten wird anders behandelt als Handel. Nutze MAS-lizenzierte Anbieter.',
    ),
    links: [WSRC.mas, WSRC.iras],
  }),
  world({
    code: 'HK',
    name: L('Hong Kong', 'Hongkong', 'Hong Kong', 'Hongkong'),
    regulatorName: 'SFC · HKMA',
    regulatorUrl: 'https://www.sfc.hk',
    regulatorNote: L(
      'The Securities and Futures Commission licenses virtual-asset trading platforms; the Hong Kong Monetary Authority licenses stablecoin issuers.',
      'De Securities and Futures Commission vergunt handelsplatformen voor virtuele activa; de Hong Kong Monetary Authority vergunt uitgevers van stablecoins.',
      'La Securities and Futures Commission agrée les plateformes d’actifs virtuels ; la Hong Kong Monetary Authority agrée les émetteurs de stablecoins.',
      'Die Securities and Futures Commission lizenziert Handelsplattformen für virtuelle Vermögenswerte; die Hong Kong Monetary Authority lizenziert Stablecoin-Emittenten.',
    ),
    mica: L(
      'Virtual-asset trading platforms operating in Hong Kong, or actively marketing to Hong Kong investors, must be licensed by the SFC. The SFC publishes lists of licensed platforms. A separate HKMA regime covers stablecoin issuers.',
      'Handelsplatformen voor virtuele activa die in Hongkong werken of zich actief op Hongkongse beleggers richten, hebben een SFC-vergunning nodig. De SFC publiceert lijsten van vergunde platformen. Een apart HKMA-regime geldt voor uitgevers van stablecoins.',
      'Les plateformes d’actifs virtuels opérant à Hong Kong, ou visant activement des investisseurs de Hong Kong, doivent être agréées par la SFC, qui publie la liste des plateformes agréées. Un régime HKMA distinct couvre les émetteurs de stablecoins.',
      'Handelsplattformen, die in Hongkong tätig sind oder Hongkonger Anleger aktiv umwerben, brauchen eine SFC-Lizenz. Die SFC veröffentlicht Listen lizenzierter Plattformen. Ein eigenes HKMA-Regime gilt für Stablecoin-Emittenten.',
    ),
    taxSummary: L(
      'Hong Kong taxes profits from a trade or business, excluding profits from the sale of capital assets. An individual holding bitcoin as a long-term investment is therefore generally outside profits tax; trading as a business is taxable.',
      'Hongkong belast winst uit handel of bedrijf, met uitzondering van winst uit de verkoop van kapitaalgoederen. Een particulier die bitcoin als langetermijnbelegging aanhoudt, valt daardoor doorgaans buiten de winstbelasting; handel als onderneming is belastbaar.',
      'Hong Kong impose les bénéfices d’une activité commerciale, à l’exclusion des gains de cession d’actifs en capital. Un particulier détenant du bitcoin comme placement à long terme est donc en général hors de l’impôt sur les bénéfices ; le négoce professionnel est imposable.',
      'Hongkong besteuert Gewinne aus Handel oder Gewerbe, ausgenommen Gewinne aus dem Verkauf von Kapitalgütern. Wer Bitcoin privat als langfristige Anlage hält, liegt daher meist ausserhalb der Gewinnsteuer; geschäftsmässiger Handel ist steuerpflichtig.',
    ),
    taxSourceLabel: WSRC.hkIrd.label,
    taxSourceUrl: WSRC.hkIrd.url,
    bitcoin: L(
      'Use an SFC-licensed platform from the official list. Investment holding and trading are taxed differently.',
      'Gebruik een platform met SFC-vergunning uit de officiële lijst. Beleggen en handelen worden verschillend belast.',
      'Utilisez une plateforme agréée par la SFC figurant sur la liste officielle. Placement et négoce sont imposés différemment.',
      'Nutze eine SFC-lizenzierte Plattform aus der offiziellen Liste. Anlage und Handel werden unterschiedlich besteuert.',
    ),
    links: [WSRC.sfc, WSRC.hkma, WSRC.hkIrd],
  }),
  world({
    code: 'JP',
    name: L('Japan', 'Japan', 'Japon', 'Japan'),
    regulatorName: 'FSA',
    regulatorUrl: 'https://www.fsa.go.jp/en/',
    regulatorNote: L(
      'The Financial Services Agency registers crypto-asset exchange service providers and publishes the register.',
      'Het Financial Services Agency registreert aanbieders van cryptowisseldiensten en publiceert het register.',
      'La Financial Services Agency enregistre les prestataires d’échange de crypto-actifs et publie le registre.',
      'Die Financial Services Agency registriert Krypto-Börsendienste und veröffentlicht das Register.',
    ),
    mica: L(
      'Crypto-asset exchange services have required FSA registration under the Payment Services Act since 2017. In 2026 parliament amended the Financial Instruments and Exchange Act to treat crypto-assets as financial products; the date those rules apply is unknown in this snapshot.',
      'Cryptowisseldiensten hebben sinds 2017 een FSA-registratie nodig onder de Payment Services Act. In 2026 wijzigde het parlement de Financial Instruments and Exchange Act om cryptoactiva als financiële producten te behandelen; de toepassingsdatum is in deze momentopname onbekend.',
      'Les services d’échange de crypto-actifs exigent un enregistrement FSA au titre du Payment Services Act depuis 2017. En 2026, le parlement a modifié le Financial Instruments and Exchange Act pour traiter les crypto-actifs comme des produits financiers ; la date d’application est inconnue dans cet instantané.',
      'Krypto-Börsendienste brauchen seit 2017 eine FSA-Registrierung nach dem Payment Services Act. 2026 änderte das Parlament den Financial Instruments and Exchange Act, um Kryptowerte als Finanzprodukte zu behandeln; das Anwendungsdatum ist in diesem Stand unbekannt.',
    ),
    taxSummary: L(
      'The National Tax Agency treats profits from crypto-assets as miscellaneous income for most individuals, added to other income and taxed at progressive rates (national and local combined up to about 55%). A move to a separate rate of about 20% has been legislated in principle; its start date is unknown here.',
      'Het National Tax Agency behandelt cryptowinst voor de meeste particulieren als diverse inkomsten, opgeteld bij ander inkomen en progressief belast (nationaal en lokaal samen tot ongeveer 55%). Een overstap naar een apart tarief van ongeveer 20% is in principe wettelijk vastgelegd; de startdatum is hier onbekend.',
      'La National Tax Agency traite les gains crypto de la plupart des particuliers comme des revenus divers, ajoutés aux autres revenus et imposés au barème progressif (national et local jusqu’à environ 55 %). Un passage à un taux séparé d’environ 20 % a été voté sur le principe ; sa date de départ est inconnue ici.',
      'Die National Tax Agency behandelt Kryptogewinne der meisten Privatpersonen als sonstige Einkünfte, addiert zu anderem Einkommen und progressiv besteuert (national und lokal zusammen bis etwa 55 %). Ein Wechsel zu einem eigenen Satz von etwa 20 % ist grundsätzlich beschlossen; der Start ist hier unbekannt.',
    ),
    taxSourceLabel: WSRC.nta.label,
    taxSourceUrl: WSRC.nta.url,
    bitcoin: L(
      'Only FSA-registered exchanges may serve customers in Japan. Today, high earners face high tax on bitcoin gains.',
      'Alleen bij het FSA geregistreerde beurzen mogen klanten in Japan bedienen. Vandaag betalen hoge inkomens veel belasting op bitcoinwinst.',
      'Seules les plateformes enregistrées auprès de la FSA peuvent servir des clients au Japon. Aujourd’hui, les hauts revenus paient un impôt élevé sur les gains en bitcoin.',
      'Nur bei der FSA registrierte Börsen dürfen Kunden in Japan bedienen. Heute zahlen hohe Einkommen viel Steuer auf Bitcoin-Gewinne.',
    ),
    links: [WSRC.jfsa, WSRC.nta],
  }),
  world({
    code: 'SV',
    name: L('El Salvador', 'El Salvador', 'Salvador', 'El Salvador'),
    regulatorName: 'BCR · SSF · CNAD',
    regulatorUrl: 'https://www.bcr.gob.sv',
    regulatorNote: L(
      'The Central Reserve Bank and the financial superintendency regulate bitcoin services under the Bitcoin Law; the National Digital Assets Commission (CNAD) oversees other digital assets.',
      'De Centrale Reservebank en de financiële toezichthouder regelen bitcoindiensten onder de Bitcoinwet; de Nationale Commissie voor Digitale Activa (CNAD) houdt toezicht op andere digitale activa.',
      'La Banque centrale de réserve et la surintendance financière encadrent les services bitcoin au titre de la loi Bitcoin ; la Commission nationale des actifs numériques (CNAD) supervise les autres actifs numériques.',
      'Zentralbank und Finanzaufsicht regeln Bitcoin-Dienste nach dem Bitcoin-Gesetz; die Nationale Kommission für digitale Vermögenswerte (CNAD) beaufsichtigt andere digitale Vermögenswerte.',
    ),
    mica: L(
      'The 2021 Bitcoin Law still stands, but a 2025 decree (D.L. 199/25) repealed the article that made acceptance mandatory. Now only private persons and fully private companies may accept bitcoin, and only when it is offered. The details of current licensing for bitcoin service providers are unknown in this snapshot.',
      'De Bitcoinwet van 2021 blijft bestaan, maar een decreet van 2025 (D.L. 199/25) schrapte het artikel dat aanvaarding verplicht maakte. Nu mogen alleen particulieren en volledig private ondernemingen bitcoin aanvaarden, en enkel wanneer het aangeboden wordt. De details van de huidige vergunning voor bitcoindienstverleners zijn in deze momentopname onbekend.',
      'La loi Bitcoin de 2021 subsiste, mais un décret de 2025 (D.L. 199/25) a abrogé l’article qui rendait l’acceptation obligatoire. Seules les personnes privées et les entreprises entièrement privées peuvent désormais accepter le bitcoin, et seulement s’il est proposé. Le détail de l’agrément actuel des prestataires bitcoin est inconnu dans cet instantané.',
      'Das Bitcoin-Gesetz von 2021 gilt weiter, aber ein Dekret von 2025 (D.L. 199/25) strich den Artikel zur Annahmepflicht. Nun dürfen nur Privatpersonen und rein private Firmen Bitcoin annehmen, und nur wenn er angeboten wird. Die Details der heutigen Lizenz für Bitcoin-Dienstleister sind in diesem Stand unbekannt.',
    ),
    taxSummary: L(
      'Article 5 of the Bitcoin Law, still in force in the consolidated text, says exchanges in bitcoin are not subject to capital-gains tax.',
      'Artikel 5 van de Bitcoinwet, nog van kracht in de gecoördineerde tekst, zegt dat omwisselingen in bitcoin niet onderworpen zijn aan belasting op meerwaarden.',
      'L’article 5 de la loi Bitcoin, toujours en vigueur dans le texte consolidé, dispose que les échanges en bitcoin ne sont pas soumis à l’impôt sur les plus-values.',
      'Artikel 5 des Bitcoin-Gesetzes, im konsolidierten Text weiter in Kraft, sagt, dass Tauschgeschäfte in Bitcoin keiner Kapitalgewinnsteuer unterliegen.',
    ),
    taxSourceLabel: WSRC.svLaw.label,
    taxSourceUrl: WSRC.svLaw.url,
    bitcoin: L(
      'The first country with a Bitcoin Law. Since 2025 accepting bitcoin is voluntary, and bitcoin exchanges stay free of capital-gains tax.',
      'Het eerste land met een Bitcoinwet. Sinds 2025 is bitcoin aanvaarden vrijwillig, en omwisselingen in bitcoin blijven vrij van meerwaardebelasting.',
      'Premier pays doté d’une loi Bitcoin. Depuis 2025, accepter le bitcoin est volontaire, et les échanges en bitcoin restent exonérés d’impôt sur les plus-values.',
      'Das erste Land mit einem Bitcoin-Gesetz. Seit 2025 ist die Annahme freiwillig, und Bitcoin-Tausch bleibt frei von Kapitalgewinnsteuer.',
    ),
    links: [WSRC.svLaw, WSRC.bcr, WSRC.cnad],
  }),
  world({
    code: 'CA',
    name: L('Canada', 'Canada', 'Canada', 'Kanada'),
    regulatorName: 'CSA · CIRO · FINTRAC',
    regulatorUrl: 'https://www.securities-administrators.ca/crypto/',
    regulatorNote: L(
      'Provincial securities regulators, coordinated by the Canadian Securities Administrators, oversee crypto trading platforms; FINTRAC registers money services businesses.',
      'Provinciale effectentoezichthouders, gecoördineerd door de Canadian Securities Administrators, houden toezicht op cryptohandelsplatformen; FINTRAC registreert geldovermakingsbedrijven.',
      'Les régulateurs provinciaux des valeurs mobilières, coordonnés par les Autorités canadiennes en valeurs mobilières, encadrent les plateformes crypto ; le CANAFE enregistre les entreprises de services monétaires.',
      'Provinziale Wertpapieraufseher, koordiniert von den Canadian Securities Administrators, beaufsichtigen Krypto-Handelsplattformen; FINTRAC registriert Finanzdienstleister.',
    ),
    mica: L(
      'Crypto trading platforms serving Canadians work under provincial securities law, coordinated by the CSA. The exact current registration status of each platform must be checked on the CSA and provincial sites; this snapshot could not read the CSA page.',
      'Cryptohandelsplatformen voor Canadezen vallen onder het provinciale effectenrecht, gecoördineerd door de CSA. De actuele registratiestatus per platform moet je nakijken op de sites van de CSA en de provincies; deze momentopname kon de CSA-pagina niet lezen.',
      'Les plateformes crypto servant des Canadiens relèvent du droit provincial des valeurs mobilières, coordonné par les ACVM. Le statut d’inscription de chaque plateforme se vérifie sur les sites des ACVM et des provinces ; cet instantané n’a pas pu lire la page des ACVM.',
      'Krypto-Handelsplattformen für Kanadier fallen unter provinzielles Wertpapierrecht, koordiniert von der CSA. Den aktuellen Registrierungsstatus jeder Plattform prüfst du auf den Seiten der CSA und der Provinzen; dieser Stand konnte die CSA-Seite nicht lesen.',
    ),
    taxSummary: L(
      'The CRA says crypto-asset activity can give business income or a capital gain, reported differently. For a capital gain, half of the gain is included in taxable income (CRA guide T4037).',
      'Het CRA zegt dat cryptoactiviteit bedrijfsinkomen of een meerwaarde kan opleveren, die anders worden aangegeven. Bij een meerwaarde telt de helft mee in het belastbaar inkomen (CRA-gids T4037).',
      'L’ARC indique qu’une activité en crypto-actifs peut produire un revenu d’entreprise ou un gain en capital, déclarés différemment. Pour un gain en capital, la moitié est incluse dans le revenu imposable (guide T4037).',
      'Die CRA sagt, Krypto-Aktivität könne Geschäftseinkommen oder einen Kapitalgewinn ergeben, die unterschiedlich gemeldet werden. Bei einem Kapitalgewinn zählt die Hälfte zum steuerpflichtigen Einkommen (CRA-Leitfaden T4037).',
    ),
    taxSourceLabel: WSRC.cra.label,
    taxSourceUrl: WSRC.cra.url,
    bitcoin: L(
      'Holding bitcoin as an investment usually means capital-gains treatment; frequent trading can be business income.',
      'Bitcoin als belegging aanhouden betekent meestal een behandeling als meerwaarde; vaak handelen kan bedrijfsinkomen zijn.',
      'Détenir du bitcoin comme placement signifie en général un traitement en gain en capital ; un négoce fréquent peut être un revenu d’entreprise.',
      'Bitcoin als Anlage zu halten heisst meist Kapitalgewinn-Behandlung; häufiger Handel kann Geschäftseinkommen sein.',
    ),
    links: [WSRC.cra, WSRC.craGains, WSRC.csa],
  }),
  world({
    code: 'AU',
    name: L('Australia', 'Australië', 'Australie', 'Australien'),
    regulatorName: 'ASIC · AUSTRAC',
    regulatorUrl: 'https://www.asic.gov.au',
    regulatorNote: L(
      'AUSTRAC registers digital currency exchanges for anti-money-laundering; ASIC will license digital asset platforms under the 2026 framework.',
      'AUSTRAC registreert digitale wisselkantoren voor antiwitwas; ASIC zal digitale-activaplatformen vergunnen onder het kader van 2026.',
      'L’AUSTRAC enregistre les bureaux de change numériques au titre de l’anti-blanchiment ; l’ASIC agréera les plateformes d’actifs numériques selon le cadre de 2026.',
      'AUSTRAC registriert digitale Wechselstuben für die Geldwäscheprävention; ASIC wird Plattformen für digitale Vermögenswerte nach dem Rahmen von 2026 lizenzieren.',
    ),
    mica: L(
      'The Corporations Amendment (Digital Assets Framework) Act 2026 received Royal Assent on 8 April 2026 and commences on 9 April 2027. It brings digital asset platforms and tokenised custody platforms under financial-services licensing by ASIC.',
      'De Corporations Amendment (Digital Assets Framework) Act 2026 kreeg op 8 april 2026 koninklijke bekrachtiging en treedt in werking op 9 april 2027. Ze brengt digitale-activaplatformen en getokeniseerde bewaarplatformen onder de vergunning voor financiële diensten van ASIC.',
      'Le Corporations Amendment (Digital Assets Framework) Act 2026 a reçu la sanction royale le 8 avril 2026 et entre en vigueur le 9 avril 2027. Il soumet les plateformes d’actifs numériques et de conservation tokenisée à l’agrément de services financiers de l’ASIC.',
      'Der Corporations Amendment (Digital Assets Framework) Act 2026 erhielt am 8. April 2026 die königliche Zustimmung und tritt am 9. April 2027 in Kraft. Er stellt Plattformen für digitale Vermögenswerte und tokenisierte Verwahrung unter die Finanzdienstleistungslizenz der ASIC.',
    ),
    taxSummary: L(
      'The ATO applies capital gains tax to crypto held as an investment. Holding for at least 12 months can give the CGT discount. Crypto held as an investment is not a personal-use asset.',
      'De ATO past meerwaardebelasting toe op crypto die als belegging wordt aangehouden. Wie minstens 12 maanden aanhoudt, kan de CGT-korting krijgen. Crypto als belegging is geen persoonlijk gebruiksgoed.',
      'L’ATO applique l’impôt sur les plus-values aux cryptos détenues comme placement. Une détention d’au moins 12 mois peut ouvrir droit à l’abattement CGT. Une crypto détenue comme placement n’est pas un bien à usage personnel.',
      'Das ATO wendet die Kapitalertragsteuer auf als Anlage gehaltene Kryptowerte an. Ab 12 Monaten Haltedauer kann der CGT-Rabatt greifen. Krypto als Anlage ist kein persönlicher Gebrauchsgegenstand.',
    ),
    taxSourceLabel: WSRC.ato.label,
    taxSourceUrl: WSRC.ato.url,
    bitcoin: L(
      'Holding bitcoin 12 months or more can reduce the taxable gain. Platform licensing by ASIC starts in April 2027.',
      'Bitcoin 12 maanden of langer aanhouden kan de belastbare winst verlagen. Vergunningen voor platformen door ASIC starten in april 2027.',
      'Détenir du bitcoin 12 mois ou plus peut réduire le gain imposable. L’agrément des plateformes par l’ASIC commence en avril 2027.',
      'Bitcoin 12 Monate oder länger zu halten kann den steuerpflichtigen Gewinn senken. Die Plattformlizenz durch ASIC startet im April 2027.',
    ),
    links: [WSRC.asic, WSRC.austrac, WSRC.ato],
  }),
];

export type WorldPart = { value: number | null; certainty: 'verified' | 'partial' | 'unknown'; why: L10n; source?: Source };

const accessWhy = L(
  'A national licence or registration regime with a public register exists; providers are not counted in this snapshot, so partial.',
  'Er bestaat een nationaal vergunnings- of registratieregime met openbaar register; aanbieders zijn in deze momentopname niet geteld, dus gedeeltelijk.',
  'Un régime national d’agrément ou d’enregistrement avec registre public existe ; les prestataires ne sont pas comptés dans cet instantané, donc partiel.',
  'Ein nationales Lizenz- oder Registrierungsregime mit öffentlichem Register besteht; Anbieter sind in diesem Stand nicht gezählt, daher teilweise.',
);
const access = (source: Source): WorldPart => ({ value: 60, certainty: 'partial', why: accessWhy, source });

/** Sub-scores for jurisdictions outside Europe. Missing keys = unknown (neutral 50). */
export const worldScoreTable: Record<string, Partial<Record<'clarity' | 'access' | 'tax' | 'reporting' | 'custody', WorldPart>>> = {
  US: {
    clarity: { value: 55, certainty: 'partial', why: L('Stablecoin law in force (GENIUS Act 2025); federal market-structure bill still pending in the Senate.', 'Stablecoinwet van kracht (GENIUS Act 2025); federaal wetsvoorstel over de marktstructuur hangt nog in de Senaat.', 'Loi sur les stablecoins en vigueur (GENIUS Act 2025) ; projet fédéral sur la structure du marché encore au Sénat.', 'Stablecoin-Gesetz in Kraft (GENIUS Act 2025); Bundesgesetz zur Marktstruktur hängt noch im Senat.'), source: WSRC.clarity },
    access: access(WSRC.nydfs),
    tax: { value: 50, certainty: 'verified', why: L('Property: 0/15/20% long-term after one year; ordinary rates below that.', 'Eigendom: 0/15/20% op lange termijn na één jaar; daaronder het gewone tarief.', 'Bien : 0/15/20 % à long terme après un an ; barème ordinaire en deçà.', 'Eigentum: 0/15/20 % langfristig nach einem Jahr; darunter normaler Satz.'), source: WSRC.irs409 },
    reporting: { value: 45, certainty: 'verified', why: L('Broker reporting on Form 1099-DA from 2025 transactions.', 'Brokerrapportering op formulier 1099-DA vanaf transacties in 2025.', 'Déclaration des courtiers sur le formulaire 1099-DA depuis 2025.', 'Broker-Meldung auf Formular 1099-DA ab Transaktionen 2025.'), source: WSRC.irs1099da },
  },
  GB: {
    clarity: { value: 70, certainty: 'verified', why: L('FCA registration and promotion rules in force; full FSMA regime from 25 October 2027.', 'FCA-registratie en reclameregels van kracht; volledig FSMA-regime vanaf 25 oktober 2027.', 'Enregistrement FCA et règles de promotion en vigueur ; régime FSMA complet dès le 25 octobre 2027.', 'FCA-Registrierung und Werberegeln in Kraft; volles FSMA-Regime ab 25. Oktober 2027.'), source: WSRC.fca },
    access: access(WSRC.fca),
    tax: { value: 50, certainty: 'verified', why: L('Capital Gains Tax 18% / 24% with a £3,000 allowance.', 'Capital Gains Tax 18% / 24% met 3.000 pond vrijstelling.', 'Capital Gains Tax 18 % / 24 % avec un abattement de 3 000 £.', 'Capital Gains Tax 18 % / 24 % mit 3.000 £ Freibetrag.'), source: WSRC.ukCgt },
    reporting: { value: 45, certainty: 'verified', why: L('OECD CARF data collection from 1 January 2026.', 'OESO-CARF-gegevensverzameling vanaf 1 januari 2026.', 'Collecte CARF de l’OCDE depuis le 1er janvier 2026.', 'OECD-CARF-Datenerhebung ab 1. Januar 2026.'), source: WSRC.ukCarf },
  },
  AE: {
    clarity: { value: 75, certainty: 'verified', why: L('Dedicated virtual-asset regime in force in Dubai (VARA); separate ADGM and federal regimes.', 'Specifiek regime voor virtuele activa van kracht in Dubai (VARA); aparte regimes in ADGM en federaal.', 'Régime dédié aux actifs virtuels en vigueur à Dubaï (VARA) ; régimes distincts ADGM et fédéral.', 'Eigenes Regime für virtuelle Vermögenswerte in Dubai (VARA); getrennte Regime in ADGM und auf Bundesebene.'), source: WSRC.vara },
    access: access(WSRC.vara),
    tax: { value: 90, certainty: 'verified', why: L('No income tax on individuals.', 'Geen inkomstenbelasting op particulieren.', 'Pas d’impôt sur le revenu des particuliers.', 'Keine Einkommensteuer auf Privatpersonen.'), source: WSRC.uaeTax },
  },
  SG: {
    clarity: { value: 80, certainty: 'verified', why: L('Payment Services Act licensing for digital payment token services since 2020.', 'Vergunning onder de Payment Services Act voor diensten met digitale betaaltokens sinds 2020.', 'Agrément au titre du Payment Services Act pour les jetons de paiement numériques depuis 2020.', 'Lizenz nach dem Payment Services Act für digitale Zahlungstoken seit 2020.'), source: WSRC.mas },
    access: access(WSRC.mas),
    tax: { value: 85, certainty: 'verified', why: L('Long-term investment gains are capital and not taxed; trading gains are.', 'Winst op langetermijnbeleggingen is kapitaalwinst en onbelast; handelswinst wel belast.', 'Gains de placement à long terme non imposés ; gains de négoce imposés.', 'Gewinne aus langfristiger Anlage steuerfrei; Handelsgewinne steuerpflichtig.'), source: WSRC.iras },
  },
  HK: {
    clarity: { value: 85, certainty: 'verified', why: L('SFC licensing for trading platforms in force; HKMA regime for stablecoin issuers.', 'SFC-vergunning voor handelsplatformen van kracht; HKMA-regime voor stablecoinuitgevers.', 'Agrément SFC des plateformes en vigueur ; régime HKMA pour les émetteurs de stablecoins.', 'SFC-Lizenz für Handelsplattformen in Kraft; HKMA-Regime für Stablecoin-Emittenten.'), source: WSRC.sfc },
    access: access(WSRC.sfc),
    tax: { value: 85, certainty: 'verified', why: L('No tax on capital gains; profits from trading as a business are taxed.', 'Geen belasting op meerwaarden; winst uit handel als onderneming wordt belast.', 'Pas d’impôt sur les plus-values ; les bénéfices d’un négoce professionnel sont imposés.', 'Keine Steuer auf Kapitalgewinne; Gewinne aus geschäftsmässigem Handel werden besteuert.'), source: WSRC.hkIrd },
  },
  JP: {
    clarity: { value: 85, certainty: 'verified', why: L('FSA registration of exchanges since 2017; 2026 amendment brings crypto under securities law.', 'FSA-registratie van beurzen sinds 2017; wijziging van 2026 brengt crypto onder het effectenrecht.', 'Enregistrement FSA des plateformes depuis 2017 ; réforme de 2026 vers le droit des valeurs mobilières.', 'FSA-Registrierung von Börsen seit 2017; Änderung 2026 bringt Krypto ins Wertpapierrecht.'), source: WSRC.jfsa },
    access: access(WSRC.jfsa),
    tax: { value: 25, certainty: 'partial', why: L('Miscellaneous income at progressive rates up to about 55%; a separate ~20% rate is legislated in principle, start date unknown.', 'Diverse inkomsten aan progressief tarief tot ongeveer 55%; een apart tarief van ~20% is in principe vastgelegd, startdatum onbekend.', 'Revenus divers au barème progressif jusqu’à environ 55 % ; un taux séparé d’~20 % est voté sur le principe, date inconnue.', 'Sonstige Einkünfte progressiv bis etwa 55 %; ein eigener Satz von ~20 % ist grundsätzlich beschlossen, Start unbekannt.'), source: WSRC.nta },
  },
  SV: {
    clarity: { value: 70, certainty: 'partial', why: L('Bitcoin Law in force, amended in 2025; current licensing details for bitcoin service providers unknown.', 'Bitcoinwet van kracht, gewijzigd in 2025; huidige vergunningsdetails voor bitcoindienstverleners onbekend.', 'Loi Bitcoin en vigueur, modifiée en 2025 ; détails de l’agrément actuel des prestataires inconnus.', 'Bitcoin-Gesetz in Kraft, 2025 geändert; aktuelle Lizenzdetails für Bitcoin-Dienstleister unbekannt.'), source: WSRC.svLaw },
    tax: { value: 95, certainty: 'verified', why: L('Bitcoin Law article 5: no capital-gains tax on exchanges in bitcoin.', 'Bitcoinwet artikel 5: geen meerwaardebelasting op omwisselingen in bitcoin.', 'Loi Bitcoin, article 5 : pas d’impôt sur les plus-values pour les échanges en bitcoin.', 'Bitcoin-Gesetz Artikel 5: keine Kapitalgewinnsteuer auf Bitcoin-Tausch.'), source: WSRC.svLaw },
  },
  CA: {
    clarity: { value: 70, certainty: 'partial', why: L('Provincial securities oversight of trading platforms; CSA page could not be read in this snapshot.', 'Provinciaal effectentoezicht op handelsplatformen; de CSA-pagina kon in deze momentopname niet gelezen worden.', 'Surveillance provinciale des plateformes ; la page des ACVM n’a pas pu être lue dans cet instantané.', 'Provinzielle Wertpapieraufsicht über Plattformen; die CSA-Seite konnte in diesem Stand nicht gelesen werden.'), source: WSRC.csa },
    access: access(WSRC.csa),
    tax: { value: 55, certainty: 'verified', why: L('Capital gain with half included in income, or business income for trading.', 'Meerwaarde waarvan de helft meetelt in het inkomen, of bedrijfsinkomen bij handel.', 'Gain en capital dont la moitié est imposable, ou revenu d’entreprise pour le négoce.', 'Kapitalgewinn zur Hälfte steuerpflichtig, oder Geschäftseinkommen beim Handel.'), source: WSRC.craGains },
  },
  AU: {
    clarity: { value: 70, certainty: 'verified', why: L('AUSTRAC registration today; ASIC platform licensing law passed, commencing 9 April 2027.', 'AUSTRAC-registratie vandaag; wet op platformvergunning door ASIC aangenomen, in werking op 9 april 2027.', 'Enregistrement AUSTRAC aujourd’hui ; loi d’agrément ASIC adoptée, en vigueur le 9 avril 2027.', 'AUSTRAC-Registrierung heute; ASIC-Plattformlizenzgesetz beschlossen, in Kraft ab 9. April 2027.'), source: WSRC.asic },
    access: access(WSRC.austrac),
    tax: { value: 55, certainty: 'verified', why: L('Capital gains tax with a discount after 12 months of holding.', 'Meerwaardebelasting met korting na 12 maanden aanhouden.', 'Impôt sur les plus-values avec abattement après 12 mois de détention.', 'Kapitalertragsteuer mit Rabatt nach 12 Monaten Haltedauer.'), source: WSRC.ato },
  },
};

/** Centroids [lon, lat] for every covered jurisdiction, used to fly the globe and to place pins on small territories. */
export const centroids: Record<string, [number, number]> = {
  AT: [14.5, 47.5], BE: [4.6, 50.6], BG: [25.3, 42.7], HR: [16.4, 45.2], CY: [33.2, 35.0], CZ: [15.4, 49.8], DK: [9.5, 56.0], EE: [25.0, 58.7],
  FI: [26.0, 63.0], FR: [2.4, 46.6], DE: [10.4, 51.1], GR: [22.6, 39.3], HU: [19.4, 47.2], IE: [-8.0, 53.3], IT: [12.6, 42.8], LV: [24.8, 56.9],
  LT: [23.9, 55.3], LU: [6.13, 49.78], MT: [14.44, 35.9], NL: [5.5, 52.2], PL: [19.4, 52.0], PT: [-8.2, 39.6], RO: [24.9, 45.9], SK: [19.6, 48.7],
  SI: [14.8, 46.1], ES: [-3.6, 40.2], SE: [15.0, 62.5], IS: [-18.6, 64.9], LI: [9.55, 47.15], NO: [9.0, 61.0], CH: [8.2, 46.8], MC: [7.42, 43.74],
  US: [-98.5, 39.5], GB: [-2.0, 53.5], AE: [54.3, 24.0], SG: [103.82, 1.35], HK: [114.17, 22.32], JP: [138.0, 36.5], SV: [-88.9, 13.7], CA: [-100.0, 57.0], AU: [134.0, -25.5],
};

/** ISO 3166-1 numeric → alpha-2 for covered jurisdictions (Natural Earth ids). */
export const numericToAlpha2: Record<string, string> = {
  '040': 'AT', '056': 'BE', '100': 'BG', '191': 'HR', '196': 'CY', '203': 'CZ', '208': 'DK', '233': 'EE', '246': 'FI', '250': 'FR', '276': 'DE',
  '300': 'GR', '348': 'HU', '372': 'IE', '380': 'IT', '428': 'LV', '440': 'LT', '442': 'LU', '470': 'MT', '528': 'NL', '616': 'PL', '620': 'PT',
  '642': 'RO', '703': 'SK', '705': 'SI', '724': 'ES', '752': 'SE', '352': 'IS', '438': 'LI', '578': 'NO', '756': 'CH', '492': 'MC',
  '840': 'US', '826': 'GB', '784': 'AE', '702': 'SG', '344': 'HK', '392': 'JP', '222': 'SV', '124': 'CA', '036': 'AU',
};

/** Territories too small to tap on a globe: they get a pin with a large hit area. */
export const tinyJurisdictions = ['LU', 'MT', 'MC', 'LI', 'CY', 'SG', 'HK', 'SV'];
/** Quick-select chips. */
export const quickJurisdictions = ['BE', 'NL', 'LU', 'MT', 'MC', 'LI', 'CH', 'GB', 'US', 'AE', 'SG', 'SV'];
