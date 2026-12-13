import type { DictCategory, DictEntry, L10n, Source } from './types';

type Four = [string, string, string, string];

function l10n(v: string | Four): L10n {
  if (typeof v === 'string') return { en: v, nl: v, fr: v, de: v };
  return { en: v[0], nl: v[1], fr: v[2], de: v[3] };
}

/** Compact constructor for dictionary entries. related is a space-separated list of slugs. */
export function d(
  slug: string,
  category: DictCategory,
  term: string | Four,
  simple: Four,
  pro: Four,
  related = '',
  sources: Source[] = [],
  aliases: string[] = [],
): DictEntry {
  return { slug, category, term: l10n(term), simple: l10n(simple), pro: l10n(pro), related: related.split(' ').filter(Boolean), sources, aliases };
}
