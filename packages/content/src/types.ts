export const locales = ['en', 'nl', 'fr', 'de'] as const;
export type Locale = (typeof locales)[number];

export type L10n = Record<Locale, string>;

export type Source = {
  label: string;
  url: string;
  lastChecked: string;
};

export type FlowStep = {
  title: L10n;
  body: L10n;
};

export type DepthCopy = {
  lede: L10n;
  points: L10n[];
};

export type Explainer = {
  slug: string;
  title: L10n;
  eyebrow: L10n;
  analogy: L10n;
  simple: DepthCopy;
  pro: DepthCopy;
  flow: FlowStep[];
  means: { simple: L10n; pro: L10n };
  sources: Source[];
};

export type Country = {
  code: string;
  name: L10n;
  region: 'eu' | 'eea' | 'other';
  /** Europe (default) or the worldwide set outside Europe. */
  area?: 'europe' | 'world';
  regulatorName: string;
  regulatorUrl: string;
  regulatorNote: L10n;
  mica: L10n;
  taxSummary: L10n;
  taxCertainty: 'verified' | 'unknown';
  taxSourceLabel?: string;
  taxSourceUrl?: string;
  dac8: L10n;
  exceptions: L10n;
  bitcoin: L10n;
  links: { label: L10n; url: string }[];
};

export type TimelineEvent = {
  id: string;
  date: string;
  title: L10n;
  detail: L10n;
  means: L10n;
  sources: Source[];
};

export type GlossaryEntry = {
  id: string;
  term: L10n;
  simple: L10n;
  pro: L10n;
};

export type Guide = {
  slug: string;
  title: L10n;
  lede: L10n;
  sections: { heading: L10n; body: L10n }[];
  sources: Source[];
};

export type QuizProfile = 'user' | 'project' | 'professional';

export type QuizChoice = {
  id: string;
  label: L10n;
};

export type QuizQuestion = {
  id: string;
  prompt: L10n;
  choices: QuizChoice[];
  showIf?: { question: string; values: string[] };
};

export type ChecklistItem = {
  id: string;
  title: L10n;
  body: L10n;
  sources: Source[];
};

export type Badge = {
  id: string;
  title: L10n;
  description: L10n;
};

export type DictCategory = 'regulation' | 'aml' | 'tax' | 'bitcoin' | 'market';

export type DictEntry = {
  slug: string;
  category: DictCategory;
  term: L10n;
  simple: L10n;
  pro: L10n;
  related: string[];
  sources: Source[];
  /** Exact phrases that the inline linker may turn into a link to this entry. */
  aliases: string[];
};
