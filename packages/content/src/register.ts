import raw from './data/register.json';
import type { Locale } from './types';
import { serviceLabel } from './services';

export type CaspRecord = {
  legalName: string;
  commercialName: string;
  home: string;
  authority: string;
  lei: string;
  address: string;
  website: string;
  services: string[];
  passports: string[];
  authorisedOn: string;
  endedOn: string;
  lastUpdate: string;
  legalBasis: string;
};

export type NonCompliantRecord = {
  legalName: string;
  commercialName: string;
  home: string;
  authority: string;
  lei: string;
  website: string;
  infringement: string;
  reason: string;
  decisionDate: string;
  comments: string;
  lastUpdate: string;
};

export type IssuerRecord = {
  kind: 'EMT' | 'ART';
  legalName: string;
  commercialName: string;
  home: string;
  authority: string;
  lei: string;
  website: string;
  whitepaperUrl: string;
  notifiedOn: string;
  comments: string;
  lastUpdate: string;
};

export type WhitePaperRecord = {
  name: string;
  home: string;
  authority: string;
  casp: string;
  url: string;
  lastUpdate: string;
};

export type RegisterSnapshot = {
  downloadedAt: string;
  esmaPageUpdated: string;
  sourceUrl: string;
  casps: CaspRecord[];
  nonCompliant: NonCompliantRecord[];
  stablecoinIssuers: IssuerRecord[];
  whitePapers: WhitePaperRecord[];
};

export const register = raw as RegisterSnapshot;

export type PlatformSearch = {
  query: string;
  authorised: CaspRecord[];
  nonCompliant: NonCompliantRecord[];
  issuers: IssuerRecord[];
  whitePapers: WhitePaperRecord[];
};

function norm(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function hit(hay: string, needle: string): boolean {
  if (!needle) return false;
  return norm(hay).includes(needle);
}

export function searchPlatforms(query: string): PlatformSearch {
  const needle = norm(query);
  if (needle.length < 2) {
    return { query, authorised: [], nonCompliant: [], issuers: [], whitePapers: [] };
  }
  const authorised = register.casps
    .filter((row) => hit(`${row.commercialName} ${row.legalName} ${row.lei} ${row.website}`, needle))
    .slice(0, 25);
  const nonCompliant = register.nonCompliant
    .filter((row) => hit(`${row.commercialName} ${row.legalName} ${row.lei} ${row.website}`, needle))
    .slice(0, 15);
  const issuers = register.stablecoinIssuers
    .filter((row) => hit(`${row.commercialName} ${row.legalName} ${row.lei}`, needle))
    .slice(0, 10);
  const whitePapers = register.whitePapers
    .filter((row) => hit(`${row.name} ${row.casp}`, needle))
    .slice(0, 8);
  return { query, authorised, nonCompliant, issuers, whitePapers };
}

export function formatServices(codes: string[], locale: Locale): string {
  return codes.map((code) => serviceLabel(code, locale)).join(' · ');
}

export const registerCounts = {
  casps: register.casps.length,
  nonCompliant: register.nonCompliant.length,
  issuers: register.stablecoinIssuers.length,
  whitePapers: register.whitePapers.length,
};
