/**
 * ESMA interim MiCA register: CSV parsing and the compact snapshot shape.
 * Shared by the refresh script (build/scheduled) and the website (daily live refresh).
 * No API key. ESMA states the files are republished about weekly.
 */
import type { CaspRecord, IssuerRecord, NonCompliantRecord, RegisterSnapshot, WhitePaperRecord } from './register';

const BASE = 'https://www.esma.europa.eu/sites/default/files/2024-12';
export const ESMA_FILES = {
  casps: BASE + '/CASPS.csv',
  ncasp: BASE + '/NCASP.csv',
  emt: BASE + '/EMTWP.csv',
  art: BASE + '/ARTZZ.csv',
  whitepapers: BASE + '/OTHER.csv',
} as const;
export const ESMA_SOURCE = 'https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica';

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          cur += '"';
          i++;
        } else quoted = false;
      } else cur += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(cur);
      cur = '';
    } else if (c === '\n') {
      row.push(cur);
      rows.push(row);
      row = [];
      cur = '';
    } else if (c !== '\r') cur += c;
  }
  if (cur.length || row.length) {
    row.push(cur);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function toObjects(csv: string): Record<string, string>[] {
  const rows = parseCsv(csv);
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      if (h) obj[h] = (r[i] ?? '').trim();
    });
    return obj;
  });
}

const splitList = (value: string) => (value ? value.split('|').map((p) => p.trim()).filter(Boolean) : []);
const serviceCode = (raw: string) => {
  const m = raw.match(/^([a-j])\./i);
  return m ? m[1].toLowerCase() : raw.slice(0, 24);
};

export type EsmaTexts = { casps: string; ncasp: string; emt: string; art: string; whitepapers: string };

export function buildSnapshot(t: EsmaTexts, downloadedAt: string, esmaPageUpdated: string): RegisterSnapshot & { files: typeof ESMA_FILES } {
  const byKey = new Map<string, CaspRecord>();
  for (const row of toObjects(t.casps)) {
    const key = row.ae_lei || row.ae_lei_name + '|' + row.ae_homeMemberState;
    if (!key.trim() || key === '|') continue;
    const services = splitList(row.ac_serviceCode).map(serviceCode);
    const passports = splitList(row.ac_serviceCode_cou);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, {
        legalName: row.ae_lei_name || '',
        commercialName: row.ae_commercial_name || row.ae_lei_name || '',
        home: row.ae_homeMemberState || '',
        authority: row.ae_competentAuthority || '',
        lei: row.ae_lei || '',
        address: row.ae_address || '',
        website: row.ae_website || '',
        services,
        passports,
        authorisedOn: row.ac_authorisationNotificationDate || '',
        endedOn: row.ac_authorisationEndDate || '',
        lastUpdate: row.ac_lastupdate || '',
        legalBasis: row.ac_legal_basis || '',
      });
    } else {
      existing.services = [...new Set([...existing.services, ...services])];
      existing.passports = [...new Set([...existing.passports, ...passports])];
      if (row.ac_authorisationEndDate) existing.endedOn = row.ac_authorisationEndDate;
    }
  }
  const nonCompliant: NonCompliantRecord[] = toObjects(t.ncasp).map((row) => ({
    legalName: row.ae_lei_name || '',
    commercialName: row.ae_commercial_name || row.ae_lei_name || '',
    home: row.ae_homeMemberState || '',
    authority: row.ae_competentAuthority || '',
    lei: row.ae_lei || '',
    website: row.ae_website || '',
    infringement: row.ae_infrigment || '',
    reason: row.ae_reason || '',
    decisionDate: row.ae_decision_date || '',
    comments: row.ae_comments || '',
    lastUpdate: row.ae_lastupdate || '',
  }));
  const mapIssuer = (row: Record<string, string>, kind: 'EMT' | 'ART'): IssuerRecord => ({
    kind,
    legalName: row.ae_lei_name || '',
    commercialName: row.ae_commercial_name || row.ae_lei_name || '',
    home: row.ae_homeMemberState || '',
    authority: row.ae_competentAuthority || '',
    lei: row.ae_lei || '',
    website: row.ae_website || '',
    whitepaperUrl: row.wp_url || '',
    notifiedOn: row.wp_authorisationNotificationDate || row.ac_authorisationNotificationDate || '',
    comments: row.wp_comments || '',
    lastUpdate: row.wp_lastupdate || '',
  });
  const stablecoinIssuers = [...toObjects(t.emt).map((r) => mapIssuer(r, 'EMT')), ...toObjects(t.art).map((r) => mapIssuer(r, 'ART'))].filter((r) => r.legalName || r.commercialName);
  const whitePapers: WhitePaperRecord[] = toObjects(t.whitepapers)
    .map((row) => ({ name: row.ae_lei_name || '', home: row.ae_homeMemberState || '', authority: row.ae_competentAuthority || '', casp: row.ae_lei_name_casp || '', url: row.wp_url || '', lastUpdate: row.wp_lastupdate || '' }))
    .filter((r) => r.name);
  return {
    downloadedAt,
    esmaPageUpdated,
    sourceUrl: ESMA_SOURCE,
    files: ESMA_FILES,
    casps: [...byKey.values()].sort((a, b) => a.commercialName.localeCompare(b.commercialName)),
    nonCompliant,
    stablecoinIssuers,
    whitePapers,
  };
}

/** Sanity check so a broken or empty download never replaces good data. */
export function looksValid(s: RegisterSnapshot) {
  return s.casps.length > 50 && s.nonCompliant.length > 20 && s.whitePapers.length > 100;
}
