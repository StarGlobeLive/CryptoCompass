import {
  countries,
  explainers,
  dictionary,
  guides,
  locales,
  type Locale,
} from '@cryptoclarity/content';
import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';

const base = siteUrl;

const paths = ['', '/learn', '/compare', '/checker', '/platforms', '/news', '/pro', '/scores', '/dictionary', '/bitcoin-law', '/self-custody', '/tax-example', '/about', '/disclaimer', '/newsletter', '/app', '/my', '/sats-tax', '/changes'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const path of paths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: now,
        alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`])) },
      });
    }
    for (const country of countries) {
      entries.push({ url: `${base}/${locale}/countries/${country.code.toLowerCase()}`, lastModified: now });
    }
    for (const explainer of explainers) {
      entries.push({ url: `${base}/${locale}/learn/${explainer.slug}`, lastModified: now });
    }
    for (const entry of dictionary) {
      entries.push({ url: base + '/' + locale + '/dictionary/' + entry.slug, lastModified: now });
    }
    for (const guide of guides) {
      entries.push({ url: `${base}/${locale}/pro/${guide.slug}`, lastModified: now });
    }
  }
  return entries;
}

export type SitemapLocale = Locale;
