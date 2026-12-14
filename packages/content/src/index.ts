import { countries, countryByCode, grandfatherMonths } from './countries';
import { explainers as coreExplainers } from './explainers';
import { moreExplainers } from './explainers-rest';
import { expoGo } from './expo-go';
import { glossary } from './glossary';
import { guides } from './guides';
import { isLocale, L, locales, matchLocale, tx } from './locale';
import { badges, badgesFor, buildChecklist, decodeAnswers, encodeAnswers, questions } from './quiz';
import { serviceLabels } from './services';
import { CHECKED, SRC } from './sources';
import { keyDates, timeline } from './timeline';
import { ui } from './ui';
export { dictionary, dictCategories, linkTerms, normalize, searchDictionary, termBySlug, termLetter } from './dictionary';
export type { TermSegment } from './dictionary';
export { bitcoinLaw, features, selfCustody } from './features';
export * from './scores';
export { centroids, numericToAlpha2, quickJurisdictions, tinyJurisdictions, worldCountries, worldScoreTable, WSRC } from './world';
export { europeCountries } from './countries';
export { taxCountries, taxCopy, taxExample } from './taxcalc';
export type { TaxInput, TaxResult } from './taxcalc';

export const explainers = [...coreExplainers, ...moreExplainers];

export function explainerBySlug(slug: string) {
  return explainers.find((item) => item.slug === slug);
}

export function guideBySlug(slug: string) {
  return guides.find((item) => item.slug === slug);
}

export function nextKeyDate(now = new Date()) {
  const iso = now.toISOString().slice(0, 10);
  return keyDates.find((event) => event.date >= iso) ?? null;
}

export const SATS_PER_BTC = 100_000_000;

export function satsPerEuro(eurPerBtc: number): number | null {
  if (!Number.isFinite(eurPerBtc) || eurPerBtc <= 0) return null;
  return SATS_PER_BTC / eurPerBtc;
}

export {
  badges,
  badgesFor,
  buildChecklist,
  CHECKED,
  countries,
  countryByCode,
  decodeAnswers,
  encodeAnswers,
  expoGo,
  glossary,
  grandfatherMonths,
  guides,
  isLocale,
  keyDates,
  L,
  locales,
  matchLocale,
  questions,
  serviceLabels,
  SRC,
  timeline,
  tx,
  ui,
};

export type { Answers } from './quiz';
export type {
  Badge,
  ChecklistItem,
  Country,
  DictCategory,
  DictEntry,
  Explainer,
  GlossaryEntry,
  Guide,
  L10n,
  Locale,
  QuizQuestion,
  Source,
  TimelineEvent,
} from './types';

export { changeHistory, changesCopy, diffRegisters, esmaDate, fill, kindCopy, registerCountsOf, xPostFor } from './changes';
export type { ChangeEntry, ChangeHistory, ChangeKind, XDraft } from './changes';
export { CHECK_KEY, HOME_KEY, alertsCopy, checklistFor, daysUntil, deadlinesFor, extraNav, myCopy, pwaCopy } from './my';
export type { CheckItem } from './my';
export { buildIcs } from './ics';
export { compareTax, decodeSatsTax, encodeSatsTax, satsTaxCopy } from './satstax';
export type { SatsTaxInput, SatsTaxRow } from './satstax';
