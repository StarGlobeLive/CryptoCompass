/**
 * Download ESMA's interim MiCA register CSVs and write a compact snapshot.
 * No API key. Source page states the files are republished about weekly.
 *
 *   node scripts/refresh-esma-register.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'packages/content/src/data');
const outFile = path.join(outDir, 'register.json');

const BASE = 'https://www.esma.europa.eu/sites/default/files/2024-12';
const FILES = {
  casps: `${BASE}/CASPS.csv`,
  ncasp: `${BASE}/NCASP.csv`,
  emt: `${BASE}/EMTWP.csv`,
  art: `${BASE}/ARTZZ.csv`,
  whitepapers: `${BASE}/OTHER.csv`,
};

const SOURCE =
  'https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica';

function parseCsv(text) {
  const rows = [];
  let row = [];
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

function toObjects(csv) {
  const rows = parseCsv(csv);
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, i) => {
      if (!h) return;
      obj[h] = (r[i] ?? '').trim();
    });
    return obj;
  });
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'CryptoClarity-register-refresh' } });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
}

function splitList(value) {
  if (!value) return [];
  return value
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);
}

function serviceCode(raw) {
  const match = raw.match(/^([a-j])\./i);
  return match ? match[1].toLowerCase() : raw.slice(0, 24);
}

async function main() {
  const [caspsCsv, ncaspCsv, emtCsv, artCsv, wpCsv] = await Promise.all([
    fetchText(FILES.casps),
    fetchText(FILES.ncasp),
    fetchText(FILES.emt),
    fetchText(FILES.art),
    fetchText(FILES.whitepapers),
  ]);

  const caspRows = toObjects(caspsCsv);
  const byKey = new Map();
  for (const row of caspRows) {
    const key = row.ae_lei || `${row.ae_lei_name}|${row.ae_homeMemberState}`;
    if (!key.trim()) continue;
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

  const nonCompliant = toObjects(ncaspCsv).map((row) => ({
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

  const mapIssuer = (row, kind) => ({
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

  const stablecoinIssuers = [
    ...toObjects(emtCsv).map((row) => mapIssuer(row, 'EMT')),
    ...toObjects(artCsv).map((row) => mapIssuer(row, 'ART')),
  ].filter((row) => row.legalName || row.commercialName);

  const whitePapers = toObjects(wpCsv)
    .map((row) => ({
      name: row.ae_lei_name || '',
      home: row.ae_homeMemberState || '',
      authority: row.ae_competentAuthority || '',
      casp: row.ae_lei_name_casp || '',
      url: row.wp_url || '',
      lastUpdate: row.wp_lastupdate || '',
    }))
    .filter((row) => row.name);

  const snapshot = {
    downloadedAt: new Date().toISOString().slice(0, 10),
    esmaPageUpdated: '2026-12-10',
    sourceUrl: SOURCE,
    files: FILES,
    casps: [...byKey.values()].sort((a, b) => a.commercialName.localeCompare(b.commercialName)),
    nonCompliant,
    stablecoinIssuers,
    whitePapers,
  };

  await mkdir(outDir, { recursive: true });
  await writeFile(outFile, JSON.stringify(snapshot));
  console.log(
    `Wrote ${outFile} casps=${snapshot.casps.length} nonCompliant=${snapshot.nonCompliant.length} emtArt=${snapshot.stablecoinIssuers.length} whitePapers=${snapshot.whitePapers.length}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
