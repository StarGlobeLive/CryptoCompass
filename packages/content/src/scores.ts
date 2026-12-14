import { countries, grandfatherMonths } from './countries';
import { worldScoreTable } from './world';
import { L } from './locale';
import { SRC } from './sources';
import type { Country, L10n, Locale, Source } from './types';

/**
 * CryptoCompass Score — an editorial indicator, not legal, tax or financial advice.
 *
 * Five weighted sub-scores (0–100), each derived only from facts already stored in this package
 * (country records, the ESMA register snapshot, the official tax pages). Where a fact is not
 * confirmed, the sub-score is "unknown": it is filled with a neutral 50 so missing data neither
 * rewards nor punishes a country, and the confidence level drops.
 *
 * score      = Σ weight × value               (unknown → 50)
 * confidence = Σ weight × certainty            (verified 1, partial 0.5, unknown 0)
 * level      = high ≥ 0.8 · medium ≥ 0.55 · low otherwise
 */

export type ScoreKey = 'clarity' | 'access' | 'tax' | 'reporting' | 'custody';
export type Certainty = 'verified' | 'partial' | 'unknown';
export type ConfidenceLevel = 'high' | 'medium' | 'low';

export type SubScore = { key: ScoreKey; value: number | null; certainty: Certainty; why: L10n; source?: Source };
export type CountryScore = { code: string; score: number; confidence: number; level: ConfidenceLevel; parts: SubScore[] };
export type RegionScore = { id: 'eu' | 'eea' | 'CH' | 'MC' | 'world'; label: L10n; score: number; confidence: number; level: ConfidenceLevel; members: string[] };

export const scoreWeights: Record<ScoreKey, number> = { clarity: 0.25, access: 0.2, tax: 0.25, reporting: 0.15, custody: 0.15 };
export const scoreKeys = Object.keys(scoreWeights) as ScoreKey[];
export const NEUTRAL = 50;

/** Home-authorised CASPs per country, counted from the bundled ESMA interim register snapshot (2026-12-13), ended authorisations excluded. */
export const caspSnapshot = {
  date: '2026-12-13',
  counts: { AT: 13, DE: 138, ES: 19, NL: 30, NO: 6, BG: 6, FR: 37, LV: 13, MT: 23, CZ: 12, CY: 26, EE: 3, LU: 13, IT: 10, LI: 12, GR: 4, PT: 2, HR: 6, SK: 7, FI: 5, LT: 8, BE: 2, HU: 1, DK: 8, IE: 12, SI: 5, IS: 1, SE: 1 } as Record<string, number>,
};

export const scoreLabels: Record<ScoreKey, L10n> = {
  clarity: L('Regulatory clarity', 'Regelhelderheid', 'Clarté réglementaire', 'Regulatorische Klarheit'),
  access: L('Licensed access', 'Vergunde toegang', 'Accès agréé', 'Lizenzierter Zugang'),
  tax: L('Tax for BTC holders', 'Belasting voor BTC-houders', 'Fiscalité des détenteurs de BTC', 'Steuer für BTC-Halter'),
  reporting: L('Reporting & privacy load', 'Rapportering & privacy', 'Déclarations & vie privée', 'Meldepflichten & Privatsphäre'),
  custody: L('Self-custody', 'Zelfbewaring', 'Auto-conservation', 'Selbstverwahrung'),
};

export const scoreExplain: Record<ScoreKey, L10n> = {
  clarity: L(
    'Is the licensing regime in force and settled? EU: MiCA applies and the ESMA Article 143 transition has ended; a shorter national transition scores higher (6 months 90 → 18 months 80). EEA: 60, start date to confirm locally. Switzerland: 85, DLT Act fully in force since 2021. Monaco: 35, licensing law in force but a restrictive bill pending.',
    'Is het vergunningsregime van kracht en duidelijk? EU: MiCA geldt en de overgang van ESMA-artikel 143 is voorbij; een kortere nationale overgang scoort hoger (6 maanden 90 → 18 maanden 80). EER: 60, startdatum lokaal te bevestigen. Zwitserland: 85, DLT-wet volledig van kracht sinds 2021. Monaco: 35, vergunningswet van kracht maar een restrictief ontwerp hangende.',
    'Le régime d’agrément est-il en vigueur et stable ? UE : MiCA s’applique et la transition de l’article 143 (ESMA) est terminée ; une transition nationale plus courte score plus haut (6 mois 90 → 18 mois 80). EEE : 60, date à confirmer localement. Suisse : 85, loi DLT pleinement en vigueur depuis 2021. Monaco : 35, loi d’agrément en vigueur mais projet restrictif en cours.',
    'Gilt das Zulassungsregime und ist es geklärt? EU: MiCA gilt, die Übergangsfrist nach ESMA-Artikel 143 ist vorbei; eine kürzere nationale Frist zählt mehr (6 Monate 90 → 18 Monate 80). EWR: 60, Startdatum lokal zu bestätigen. Schweiz: 85, DLT-Gesetz seit 2021 voll in Kraft. Monaco: 35, Zulassungsgesetz in Kraft, aber restriktiver Entwurf hängig.',
  ),
  access: L(
    'Can you reach licensed providers? Half is the passport: any MiCA-authorised firm can serve EU residents (60; EEA 50, to confirm). Half is the home ecosystem: 20 + 15 × log2(1 + home-authorised CASPs) from the ESMA register snapshot, capped at 100. Outside the ESMA register: unknown. Beyond Europe: 60 and partial where a national licence or registration regime with a public register is confirmed, since providers are not counted.',
    'Kun je vergunde aanbieders bereiken? De helft is het paspoort: elke MiCA-vergunde onderneming mag EU-inwoners bedienen (60; EER 50, te bevestigen). De helft is het thuis-ecosysteem: 20 + 15 × log2(1 + in het land vergunde CASP’s) uit de ESMA-registermomentopname, maximaal 100. Buiten het ESMA-register: onbekend. Buiten Europa: 60 en gedeeltelijk waar een nationaal vergunnings- of registratieregime met openbaar register bevestigd is, omdat aanbieders niet geteld worden.',
    'Pouvez-vous accéder à des prestataires agréés ? Moitié passeport : toute entreprise agréée MiCA peut servir les résidents de l’UE (60 ; EEE 50, à confirmer). Moitié écosystème national : 20 + 15 × log2(1 + CASP agréés dans le pays) selon l’instantané du registre ESMA, plafonné à 100. Hors registre ESMA : inconnu. Hors Europe : 60 et partiel lorsqu’un régime national d’agrément ou d’enregistrement avec registre public est confirmé, les prestataires n’étant pas comptés.',
    'Erreichst du zugelassene Anbieter? Die Hälfte ist der Pass: jede MiCA-zugelassene Firma darf EU-Bewohner bedienen (60; EWR 50, zu bestätigen). Die Hälfte ist das Heim-Ökosystem: 20 + 15 × log2(1 + im Land zugelassene CASP) laut ESMA-Registerstand, maximal 100. Ausserhalb des ESMA-Registers: unbekannt. Ausserhalb Europas: 60 und teilweise, wo ein nationales Lizenz- oder Registrierungsregime mit öffentlichem Register bestätigt ist, da Anbieter nicht gezählt werden.',
  ),
  tax: L(
    'Only where an official page was read: tax-free private gains (CH; DE after one year) 85, a 10% rate with a €10,000 exemption (BE) 70, a wealth-based box 3 without a confirmed rate (NL) 45 and partial, a flat 31.4% (FR) 35. Everywhere else: unknown.',
    'Alleen waar een officiële pagina gelezen is: belastingvrije privéwinst (CH; DE na één jaar) 85, 10% met 10.000 euro vrijstelling (BE) 70, vermogensgebaseerde box 3 zonder bevestigd tarief (NL) 45 en gedeeltelijk, vlak 31,4% (FR) 35. Elders: onbekend.',
    'Seulement là où une page officielle a été lue : plus-values privées exonérées (CH ; DE après un an) 85, taux de 10 % avec exonération de 10 000 € (BE) 70, box 3 sur le patrimoine sans taux confirmé (NL) 45 et partiel, flat tax de 31,4 % (FR) 35. Ailleurs : inconnu.',
    'Nur wo eine amtliche Seite gelesen wurde: steuerfreie private Gewinne (CH; DE nach einem Jahr) 85, 10 % mit 10.000 € Freibetrag (BE) 70, vermögensbasierte Box 3 ohne bestätigten Satz (NL) 45 und teilweise, pauschal 31,4 % (FR) 35. Sonst: unbekannt.',
  ),
  reporting: L(
    'How much is reported about you? EU: DAC8 platform reporting from 1 January 2026 plus the Transfer of Funds Regulation, 45. EEA, Switzerland and Monaco: a comparable regime is not confirmed in this snapshot, so unknown.',
    'Hoeveel wordt er over jou gerapporteerd? EU: DAC8-rapportering door platformen vanaf 1 januari 2026 plus de Transfer of Funds-verordening, 45. EER, Zwitserland en Monaco: een vergelijkbaar regime is in deze momentopname niet bevestigd, dus onbekend.',
    'Combien est déclaré à votre sujet ? UE : déclarations DAC8 des plateformes depuis le 1er janvier 2026 plus le règlement sur les transferts de fonds, 45. EEE, Suisse et Monaco : régime comparable non confirmé dans cet instantané, donc inconnu.',
    'Wie viel wird über dich gemeldet? EU: DAC8-Meldungen der Plattformen ab 1. Januar 2026 plus Geldtransferverordnung, 45. EWR, Schweiz und Monaco: ein vergleichbares Regime ist in diesem Stand nicht bestätigt, daher unbekannt.',
  ),
  custody: L(
    'Can you hold your own keys without friction? EU: holding a self-hosted wallet is lawful; platforms must check that a self-hosted address is yours above €1,000 (Transfer of Funds Regulation), 70. EEA: 65, incorporation to confirm. Switzerland and Monaco: not confirmed in this snapshot, unknown.',
    'Kun je je eigen sleutels houden zonder wrijving? EU: een eigen wallet aanhouden is wettig; platformen moeten boven 1.000 euro nagaan dat een self-hosted adres van jou is (Transfer of Funds-verordening), 70. EER: 65, opname te bevestigen. Zwitserland en Monaco: niet bevestigd in deze momentopname, onbekend.',
    'Pouvez-vous garder vos clés sans friction ? UE : détenir un portefeuille auto-hébergé est licite ; au-delà de 1 000 €, les plateformes vérifient qu’une adresse auto-hébergée vous appartient (règlement sur les transferts de fonds), 70. EEE : 65, incorporation à confirmer. Suisse et Monaco : non confirmé dans cet instantané, inconnu.',
    'Kannst du eigene Schlüssel ohne Reibung halten? EU: eine selbstverwahrte Wallet ist rechtmässig; Plattformen prüfen über 1.000 €, dass eine selbstverwahrte Adresse dir gehört (Geldtransferverordnung), 70. EWR: 65, Übernahme zu bestätigen. Schweiz und Monaco: in diesem Stand nicht bestätigt, unbekannt.',
  ),
};

const unknownWhy = L('Not confirmed in this snapshot. Neutral 50 used; confidence lowered.', 'Niet bevestigd in deze momentopname. Neutrale 50 gebruikt; betrouwbaarheid verlaagd.', 'Non confirmé dans cet instantané. 50 neutre utilisé ; confiance réduite.', 'In diesem Stand nicht bestätigt. Neutrale 50 verwendet; Vertrauen gesenkt.');

const taxTable: Record<string, { value: number; certainty: Certainty; why: L10n }> = {
  CH: { value: 85, certainty: 'verified', why: L('Private capital gains on bitcoin are in principle tax-free; cantonal wealth tax applies.', 'Privé-meerwaarden op bitcoin zijn in principe belastingvrij; kantonnale vermogensbelasting geldt.', 'Les gains privés sur le bitcoin sont en principe exonérés ; l’impôt cantonal sur la fortune s’applique.', 'Private Kapitalgewinne auf Bitcoin sind grundsätzlich steuerfrei; kantonale Vermögenssteuer gilt.') },
  DE: { value: 85, certainty: 'verified', why: L('Tax-free after more than one year of holding; €1,000 annual exemption limit below that.', 'Belastingvrij na meer dan één jaar aanhouden; daaronder een vrijstellingsgrens van 1.000 euro per jaar.', 'Exonéré après plus d’un an de détention ; en deçà, seuil annuel de 1 000 €.', 'Steuerfrei nach mehr als einem Jahr Haltedauer; darunter 1.000 € Freigrenze pro Jahr.') },
  BE: { value: 70, certainty: 'verified', why: L('10% on gains from 2026, first €10,000 a year exempt.', '10% op meerwaarden vanaf 2026, eerste 10.000 euro per jaar vrijgesteld.', '10 % sur les plus-values depuis 2026, premiers 10 000 € par an exonérés.', '10 % auf Gewinne ab 2026, die ersten 10.000 € pro Jahr steuerfrei.') },
  NL: { value: 45, certainty: 'partial', why: L('Box 3 taxes the value on 1 January; the rate is not confirmed in this snapshot.', 'Box 3 belast de waarde op 1 januari; het tarief is in deze momentopname niet bevestigd.', 'La box 3 impose la valeur au 1er janvier ; le taux n’est pas confirmé dans cet instantané.', 'Box 3 besteuert den Wert am 1. Januar; der Satz ist in diesem Stand nicht bestätigt.') },
  FR: { value: 35, certainty: 'verified', why: L('Flat 31.4% on private gains above €305 of yearly proceeds.', 'Vlak 31,4% op privéwinst boven 305 euro opbrengst per jaar.', 'Flat tax de 31,4 % au-delà de 305 € de cessions annuelles.', 'Pauschal 31,4 % auf private Gewinne über 305 € Jahreserlös.') },
};

const r = (n: number) => Math.round(n);

function clarity(c: Country): SubScore {
  if (c.region === 'eu') {
    const months = grandfatherMonths(c.code) ?? 18;
    const value = r(80 + ((18 - months) / 12) * 10);
    return { key: 'clarity', value, certainty: 'verified', why: L(`MiCA applies; ESMA lists a ${months}-month transition, now ended.`, `MiCA geldt; ESMA vermeldt een overgang van ${months} maanden, nu voorbij.`, `MiCA s’applique ; l’ESMA indique une transition de ${months} mois, terminée.`, `MiCA gilt; die ESMA nennt eine Übergangsfrist von ${months} Monaten, nun abgelaufen.`), source: SRC.esmaArt143 };
  }
  if (c.region === 'eea') return { key: 'clarity', value: 60, certainty: 'partial', why: L('MiCA is EEA-relevant; the national start date is to be confirmed locally.', 'MiCA is EER-relevant; de nationale startdatum moet lokaal bevestigd worden.', 'MiCA est pertinent pour l’EEE ; la date nationale est à confirmer localement.', 'MiCA ist EWR-relevant; das nationale Startdatum ist lokal zu bestätigen.'), source: SRC.esmaArt143 };
  if (c.code === 'CH') return { key: 'clarity', value: 85, certainty: 'verified', why: L('DLT Act fully in force since 1 August 2021; FINMA licenses DLT trading facilities.', 'DLT-wet volledig van kracht sinds 1 augustus 2021; FINMA vergunt DLT-handelssystemen.', 'Loi DLT pleinement en vigueur depuis le 1er août 2021 ; la FINMA agrée les systèmes DLT.', 'DLT-Gesetz seit 1. August 2021 voll in Kraft; FINMA bewilligt DLT-Handelssysteme.'), source: SRC.sifDlt };
  return { key: 'clarity', value: 35, certainty: 'partial', why: L('Law 1.528 requires authorisation; bill 1.131 would ban most exchange services, adoption unknown.', 'Wet 1.528 vereist een vergunning; ontwerp 1.131 zou de meeste beursdiensten verbieden, aanneming onbekend.', 'La loi 1.528 exige un agrément ; le projet 1.131 interdirait la plupart des services, adoption inconnue.', 'Gesetz 1.528 verlangt eine Bewilligung; Entwurf 1.131 würde die meisten Dienste verbieten, Annahme unbekannt.'), source: SRC.monacoBill };
}

function access(c: Country): SubScore {
  const n = caspSnapshot.counts[c.code];
  if (c.region === 'other' || n === undefined && c.region !== 'eu' && c.region !== 'eea') {
    return { key: 'access', value: null, certainty: 'unknown', why: unknownWhy };
  }
  const count = n ?? 0;
  const home = Math.min(100, 20 + 15 * Math.log2(1 + count));
  const passport = c.region === 'eu' ? 60 : 50;
  const value = r(passport / 2 + home / 2);
  return {
    key: 'access',
    value,
    certainty: c.region === 'eu' ? 'verified' : 'partial',
    why: L(`${count} home-authorised CASPs in the ESMA snapshot, plus MiCA passporting.`, `${count} in het land vergunde CASP’s in de ESMA-momentopname, plus MiCA-paspoort.`, `${count} CASP agréés dans le pays selon l’instantané ESMA, plus le passeport MiCA.`, `${count} im Land zugelassene CASP im ESMA-Stand, plus MiCA-Pass.`),
    source: SRC.esmaMica,
  };
}

function tax(c: Country): SubScore {
  const row = c.taxCertainty === 'verified' ? taxTable[c.code] : undefined;
  if (!row) return { key: 'tax', value: null, certainty: 'unknown', why: unknownWhy };
  return { key: 'tax', ...row, source: c.taxSourceUrl ? { label: c.taxSourceLabel ?? c.taxSourceUrl, url: c.taxSourceUrl, lastChecked: '2026-12-13' } : undefined };
}

function reporting(c: Country): SubScore {
  if (c.region !== 'eu') return { key: 'reporting', value: null, certainty: 'unknown', why: unknownWhy };
  return { key: 'reporting', value: 45, certainty: 'verified', why: L('DAC8 platform reporting from 2026 and the Transfer of Funds Regulation apply.', 'DAC8-rapportering vanaf 2026 en de Transfer of Funds-verordening gelden.', 'DAC8 depuis 2026 et le règlement sur les transferts de fonds s’appliquent.', 'DAC8 ab 2026 und die Geldtransferverordnung gelten.'), source: SRC.dac8Law };
}

function custody(c: Country): SubScore {
  if (c.region === 'eu') return { key: 'custody', value: 70, certainty: 'verified', why: L('Own wallets are lawful; ownership checks on self-hosted addresses above €1,000.', 'Eigen wallets zijn wettig; eigendomscontrole op self-hosted adressen boven 1.000 euro.', 'Les portefeuilles personnels sont licites ; contrôle au-delà de 1 000 €.', 'Eigene Wallets sind rechtmässig; Eigentumsprüfung über 1.000 €.'), source: SRC.tfr };
  if (c.region === 'eea') return { key: 'custody', value: 65, certainty: 'partial', why: L('Same rules expected once incorporated into the EEA Agreement; to confirm.', 'Dezelfde regels verwacht na opname in de EER-overeenkomst; te bevestigen.', 'Mêmes règles attendues après incorporation dans l’accord EEE ; à confirmer.', 'Gleiche Regeln nach Übernahme ins EWR-Abkommen erwartet; zu bestätigen.'), source: SRC.tfr };
  return { key: 'custody', value: null, certainty: 'unknown', why: unknownWhy };
}

const certaintyWeight: Record<Certainty, number> = { verified: 1, partial: 0.5, unknown: 0 };
export function levelFor(confidence: number): ConfidenceLevel {
  return confidence >= 0.8 ? 'high' : confidence >= 0.55 ? 'medium' : 'low';
}

function worldParts(c: Country): SubScore[] {
  const row = worldScoreTable[c.code] ?? {};
  return scoreKeys.map((key) => {
    const p = row[key];
    return p ? { key, value: p.value, certainty: p.certainty, why: p.why, source: p.source } : { key, value: null, certainty: 'unknown' as const, why: unknownWhy };
  });
}

export function scoreCountry(c: Country): CountryScore {
  const parts = c.area === 'world' ? worldParts(c) : [clarity(c), access(c), tax(c), reporting(c), custody(c)];
  let score = 0;
  let confidence = 0;
  for (const p of parts) {
    score += scoreWeights[p.key] * (p.value ?? NEUTRAL);
    confidence += scoreWeights[p.key] * certaintyWeight[p.certainty];
  }
  confidence = Math.round(confidence * 100) / 100;
  return { code: c.code, score: r(score), confidence, level: levelFor(confidence), parts };
}

export const scores: CountryScore[] = countries.map(scoreCountry);
export const scoreByCode: Record<string, CountryScore> = Object.fromEntries(scores.map((s) => [s.code, s]));
export const scoreRanking: CountryScore[] = [...scores].sort((a, b) => b.score - a.score || b.confidence - a.confidence || a.code.localeCompare(b.code));

function avg(codes: string[]): { score: number; confidence: number } {
  const list = codes.map((c) => scoreByCode[c]);
  const score = r(list.reduce((s, x) => s + x.score, 0) / list.length);
  const confidence = Math.round((list.reduce((s, x) => s + x.confidence, 0) / list.length) * 100) / 100;
  return { score, confidence };
}

const euCodes = countries.filter((c) => c.region === 'eu').map((c) => c.code);
const eeaCodes = countries.filter((c) => c.region === 'eea').map((c) => c.code);
export const worldCodes = countries.filter((c) => c.area === 'world').map((c) => c.code);
export const europeCodes = countries.filter((c) => c.area !== 'world').map((c) => c.code);
export const worldRanking: CountryScore[] = scoreRanking.filter((s) => worldCodes.includes(s.code));
export const europeRanking: CountryScore[] = scoreRanking.filter((s) => !worldCodes.includes(s.code));

export const regionScores: RegionScore[] = [
  { id: 'eu', label: L('EU-27 average', 'EU-27 gemiddelde', 'Moyenne UE-27', 'EU-27-Schnitt'), members: euCodes, ...avg(euCodes), level: levelFor(avg(euCodes).confidence) },
  { id: 'eea', label: L('EEA (IS, LI, NO)', 'EER (IS, LI, NO)', 'EEE (IS, LI, NO)', 'EWR (IS, LI, NO)'), members: eeaCodes, ...avg(eeaCodes), level: levelFor(avg(eeaCodes).confidence) },
  { id: 'CH', label: L('Switzerland', 'Zwitserland', 'Suisse', 'Schweiz'), members: ['CH'], ...avg(['CH']), level: levelFor(avg(['CH']).confidence) },
  { id: 'MC', label: L('Monaco', 'Monaco', 'Monaco', 'Monaco'), members: ['MC'], ...avg(['MC']), level: levelFor(avg(['MC']).confidence) },
];

export const worldRegion: RegionScore = { id: 'world', label: L('Beyond Europe', 'Buiten Europa', 'Hors Europe', 'Ausserhalb Europas'), members: worldCodes, ...avg(worldCodes), level: levelFor(avg(worldCodes).confidence) };

export const scoreCopy = {
  title: L('CryptoCompass Score', 'CryptoCompass Score', 'Score CryptoCompass', 'CryptoCompass Score'),
  tagline: L('One number per jurisdiction. Five signals. Every input sourced.', 'Eén getal per rechtsgebied. Vijf signalen. Elke input met bron.', 'Un chiffre par juridiction. Cinq signaux. Chaque donnée sourcée.', 'Eine Zahl pro Rechtsraum. Fünf Signale. Jede Eingabe belegt.'),
  note: L(
    'Editorial indicator for orientation. Not legal, tax or financial advice, and not a recommendation to move, buy or sell.',
    'Redactionele indicator ter oriëntatie. Geen juridisch, fiscaal of financieel advies, en geen aanbeveling om te verhuizen, te kopen of te verkopen.',
    'Indicateur éditorial d’orientation. Pas un conseil juridique, fiscal ou financier, ni une recommandation de déménager, d’acheter ou de vendre.',
    'Redaktioneller Orientierungswert. Keine Rechts-, Steuer- oder Finanzberatung und keine Empfehlung umzuziehen, zu kaufen oder zu verkaufen.',
  ),
  method: L('Methodology', 'Methode', 'Méthodologie', 'Methodik'),
  methodBody: L(
    'Each jurisdiction gets five sub-scores from 0 to 100, built only from facts in this app. Weights: clarity 25%, licensed access 20%, tax 25%, reporting 15%, self-custody 15%. An unconfirmed fact counts as a neutral 50, so gaps neither help nor hurt, and it lowers the confidence level instead. Confidence = the weighted share of verified inputs (partial counts half): high from 80%, medium from 55%.',
    'Elk rechtsgebied krijgt vijf deelscores van 0 tot 100, enkel op basis van feiten in deze app. Gewichten: helderheid 25%, vergunde toegang 20%, belasting 25%, rapportering 15%, zelfbewaring 15%. Een niet-bevestigd feit telt als neutrale 50, zodat gaten niet helpen of schaden; het verlaagt wel de betrouwbaarheid. Betrouwbaarheid = het gewogen aandeel bevestigde inputs (gedeeltelijk telt half): hoog vanaf 80%, middel vanaf 55%.',
    'Chaque juridiction reçoit cinq sous-scores de 0 à 100, construits uniquement à partir des faits de cette app. Poids : clarté 25 %, accès agréé 20 %, fiscalité 25 %, déclarations 15 %, auto-conservation 15 %. Un fait non confirmé compte pour un 50 neutre : les lacunes n’aident ni ne pénalisent, mais abaissent la confiance. Confiance = part pondérée des données vérifiées (partiel = moitié) : élevée dès 80 %, moyenne dès 55 %.',
    'Jeder Rechtsraum erhält fünf Teilwerte von 0 bis 100, nur aus Fakten dieser App. Gewichte: Klarheit 25 %, lizenzierter Zugang 20 %, Steuer 25 %, Meldepflichten 15 %, Selbstverwahrung 15 %. Ein unbestätigter Fakt zählt als neutrale 50, Lücken helfen und schaden also nicht, senken aber das Vertrauen. Vertrauen = gewichteter Anteil bestätigter Eingaben (teilweise zählt halb): hoch ab 80 %, mittel ab 55 %.',
  ),
  confidence: L('Confidence', 'Betrouwbaarheid', 'Confiance', 'Vertrauen'),
  levels: {
    high: L('High', 'Hoog', 'Élevée', 'Hoch'),
    medium: L('Medium', 'Middel', 'Moyenne', 'Mittel'),
    low: L('Low', 'Laag', 'Faible', 'Niedrig'),
  } as Record<ConfidenceLevel, L10n>,
  certainty: {
    verified: L('Verified', 'Bevestigd', 'Vérifié', 'Bestätigt'),
    partial: L('Partial', 'Gedeeltelijk', 'Partiel', 'Teilweise'),
    unknown: L('Unknown', 'Onbekend', 'Inconnu', 'Unbekannt'),
  } as Record<Certainty, L10n>,
  ranking: L('Ranking', 'Rangschikking', 'Classement', 'Rangliste'),
  regions: L('Regions', 'Regio’s', 'Régions', 'Regionen'),
  weight: L('weight', 'gewicht', 'poids', 'Gewicht'),
  legendLow: L('lower', 'lager', 'plus bas', 'niedriger'),
  legendHigh: L('higher', 'hoger', 'plus haut', 'höher'),
  open: L('How this score is built', 'Hoe deze score tot stand komt', 'Comment ce score est construit', 'Wie dieser Wert entsteht'),
};

export function scoreText(locale: Locale, s: CountryScore): string {
  return `${s.score}% · ${scoreCopy.confidence[locale]} ${scoreCopy.levels[s.level][locale].toLowerCase()}`;
}
