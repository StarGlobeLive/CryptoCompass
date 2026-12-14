import history from './data/changelog.json';
import { L, tx } from './locale';
import type { RegisterSnapshot } from './register';
import type { L10n, Locale } from './types';

export type ChangeKind =
  | 'casp-added'
  | 'casp-ended'
  | 'casp-removed'
  | 'ncasp-added'
  | 'ncasp-removed'
  | 'issuer-added'
  | 'issuer-removed'
  | 'wp-added'
  | 'wp-removed'
  | 'score'
  | 'keydate'
  | 'baseline';

export type ChangeEntry = {
  id: string;
  /** Day CryptoCompass detected the change (ISO). */
  date: string;
  kind: ChangeKind;
  name: string;
  home?: string;
  authority?: string;
  /** Date ESMA gives for the record itself (authorisation, decision, update), ISO, when present. */
  esmaDate?: string;
  url?: string;
  detail?: string;
};

export type XDraft = { date: string; text: string; image: string };

export type ChangeHistory = {
  baseline: { date: string; counts: Record<string, number> };
  entries: ChangeEntry[];
  posts: XDraft[];
};

export const changeHistory = history as ChangeHistory;

export function esmaDate(raw: string): string | undefined {
  const m = (raw || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  return /^\d{4}-\d{2}-\d{2}/.test(raw || '') ? raw.slice(0, 10) : undefined;
}

const low = (s: string) => (s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const site = (s: string) => (!s ? undefined : /^https?:\/\//i.test(s) ? s : 'https://' + s.toLowerCase());

/** Compare two ESMA snapshots. Dates are the detection day; ESMA's own record dates ride along. */
export function diffRegisters(prev: RegisterSnapshot, next: RegisterSnapshot, date: string): ChangeEntry[] {
  const out: ChangeEntry[] = [];
  const push = (kind: ChangeKind, key: string, e: Omit<ChangeEntry, 'id' | 'date' | 'kind'>) => out.push({ id: date + ':' + kind + ':' + key, date, kind, ...e });
  const cKey = (r: RegisterSnapshot['casps'][number]) => r.lei || low(r.legalName) + '|' + r.home;
  const prevC = new Map(prev.casps.map((r) => [cKey(r), r]));
  const nextC = new Map(next.casps.map((r) => [cKey(r), r]));
  for (const [k, r] of nextC) {
    const before = prevC.get(k);
    if (!before) push('casp-added', k, { name: r.commercialName || r.legalName, home: r.home, authority: r.authority, esmaDate: esmaDate(r.authorisedOn), url: site(r.website) });
    else if (r.endedOn && !before.endedOn) push('casp-ended', k, { name: r.commercialName || r.legalName, home: r.home, authority: r.authority, esmaDate: esmaDate(r.endedOn) });
  }
  for (const [k, r] of prevC) if (!nextC.has(k)) push('casp-removed', k, { name: r.commercialName || r.legalName, home: r.home, authority: r.authority });

  const nKey = (r: RegisterSnapshot['nonCompliant'][number]) => low(r.lei || r.legalName) + '|' + r.home + '|' + low(r.website);
  const prevN = new Set(prev.nonCompliant.map(nKey));
  const nextN = new Set(next.nonCompliant.map(nKey));
  for (const r of next.nonCompliant) if (!prevN.has(nKey(r))) push('ncasp-added', nKey(r), { name: r.commercialName || r.legalName, home: r.home, authority: r.authority, esmaDate: esmaDate(r.decisionDate) || esmaDate(r.lastUpdate), url: site(r.website) });
  for (const r of prev.nonCompliant) if (!nextN.has(nKey(r))) push('ncasp-removed', nKey(r), { name: r.commercialName || r.legalName, home: r.home, authority: r.authority });

  const iKey = (r: RegisterSnapshot['stablecoinIssuers'][number]) => r.kind + '|' + low(r.lei || r.legalName) + '|' + low(r.commercialName);
  const prevI = new Set(prev.stablecoinIssuers.map(iKey));
  const nextI = new Set(next.stablecoinIssuers.map(iKey));
  for (const r of next.stablecoinIssuers) if (!prevI.has(iKey(r))) push('issuer-added', iKey(r), { name: r.commercialName || r.legalName, home: r.home, authority: r.authority, esmaDate: esmaDate(r.notifiedOn), detail: r.kind });
  for (const r of prev.stablecoinIssuers) if (!nextI.has(iKey(r))) push('issuer-removed', iKey(r), { name: r.commercialName || r.legalName, home: r.home, authority: r.authority, detail: r.kind });

  const wKey = (r: RegisterSnapshot['whitePapers'][number]) => low(r.name) + '|' + r.home + '|' + low(r.url);
  const prevW = new Set(prev.whitePapers.map(wKey));
  const nextW = new Set(next.whitePapers.map(wKey));
  for (const r of next.whitePapers) if (!prevW.has(wKey(r))) push('wp-added', wKey(r), { name: r.name, home: r.home, authority: r.authority, esmaDate: esmaDate(r.lastUpdate) });
  for (const r of prev.whitePapers) if (!nextW.has(wKey(r))) push('wp-removed', wKey(r), { name: r.name, home: r.home, authority: r.authority });
  return out;
}

export function registerCountsOf(s: RegisterSnapshot) {
  return { casps: s.casps.length, nonCompliant: s.nonCompliant.length, issuers: s.stablecoinIssuers.length, whitePapers: s.whitePapers.length };
}

export const kindCopy: Record<ChangeKind, L10n> = {
  'casp-added': L('Newly licensed (CASP)', 'Nieuw vergund (CASP)', 'Nouvel agrément (PSCA)', 'Neu zugelassen (CASP)'),
  'casp-ended': L('Licence ended', 'Vergunning beëindigd', 'Agrément terminé', 'Zulassung beendet'),
  'casp-removed': L('No longer in the CASP list', 'Niet langer in de CASP-lijst', 'Plus dans la liste des PSCA', 'Nicht mehr in der CASP-Liste'),
  'ncasp-added': L('Newly flagged as unauthorised', 'Nieuw gemeld als niet-vergund', 'Nouvellement signalé comme non autorisé', 'Neu als nicht zugelassen gemeldet'),
  'ncasp-removed': L('No longer on the flagged list', 'Niet langer op de waarschuwingslijst', 'Plus sur la liste des signalements', 'Nicht mehr auf der Warnliste'),
  'issuer-added': L('New stablecoin issuer (EMT/ART)', 'Nieuwe stablecoin-uitgever (EMT/ART)', 'Nouvel émetteur de stablecoin (EMT/ART)', 'Neuer Stablecoin-Emittent (EMT/ART)'),
  'issuer-removed': L('Stablecoin issuer removed', 'Stablecoin-uitgever verwijderd', 'Émetteur de stablecoin retiré', 'Stablecoin-Emittent entfernt'),
  'wp-added': L('New white paper notified', 'Nieuwe whitepaper genotificeerd', 'Nouveau livre blanc notifié', 'Neues Whitepaper notifiziert'),
  'wp-removed': L('White paper removed', 'Whitepaper verwijderd', 'Livre blanc retiré', 'Whitepaper entfernt'),
  score: L('Score changed', 'Score gewijzigd', 'Score modifié', 'Score geändert'),
  keydate: L('New key date', 'Nieuwe sleuteldatum', 'Nouvelle date clé', 'Neues Stichtag'),
  baseline: L('Tracking started', 'Opvolging gestart', 'Suivi démarré', 'Verfolgung gestartet'),
};

export const changesCopy = {
  title: L('What changed', 'Wat er veranderde', 'Ce qui a changé', 'Was sich geändert hat'),
  lede: L(
    'Every change CryptoCompass detects in the ESMA MiCA register, in our scores and in key dates, with the day we saw it. Straight from the official files, no opinions.',
    'Elke wijziging die CryptoCompass ziet in het ESMA MiCA-register, in onze scores en in sleuteldata, met de dag waarop we ze zagen. Rechtstreeks uit de officiële bestanden, zonder mening.',
    'Chaque changement que CryptoCompass détecte dans le registre MiCA de l’ESMA, dans nos scores et dans les dates clés, avec le jour où nous l’avons vu. Directement des fichiers officiels, sans opinion.',
    'Jede Änderung, die CryptoCompass im ESMA-MiCA-Register, in unseren Scores und bei Stichtagen erkennt, mit dem Tag, an dem wir sie sahen. Direkt aus den amtlichen Dateien, ohne Meinung.',
  ),
  live: L('Detected today in ESMA’s live files, not yet in the dated history', 'Vandaag gezien in de live bestanden van ESMA, nog niet in de gedateerde geschiedenis', 'Détecté aujourd’hui dans les fichiers en direct de l’ESMA, pas encore dans l’historique daté', 'Heute in den Live-Dateien der ESMA erkannt, noch nicht in der datierten Historie'),
  none: L('No changes detected yet since tracking started.', 'Nog geen wijzigingen gezien sinds de opvolging startte.', 'Aucun changement détecté depuis le début du suivi.', 'Seit Beginn der Verfolgung noch keine Änderungen erkannt.'),
  baseline: L('Tracking started on {date} with {casps} licensed CASPs, {ncasp} flagged firms, {issuers} stablecoin issuers and {wp} white papers.', 'Opvolging gestart op {date} met {casps} vergunde CASP’s, {ncasp} gemelde bedrijven, {issuers} stablecoin-uitgevers en {wp} whitepapers.', 'Suivi démarré le {date} avec {casps} PSCA agréés, {ncasp} entreprises signalées, {issuers} émetteurs de stablecoins et {wp} livres blancs.', 'Verfolgung gestartet am {date} mit {casps} zugelassenen CASPs, {ncasp} gemeldeten Firmen, {issuers} Stablecoin-Emittenten und {wp} Whitepapern.'),
  esma: L('ESMA date', 'ESMA-datum', 'Date ESMA', 'ESMA-Datum'),
  feed: L('Follow by RSS', 'Volg via RSS', 'Suivre par RSS', 'Per RSS folgen'),
  feedHint: L('Paste the feed into any RSS reader or into Feedly to get an alert when something changes. Free, no account with us.', 'Plak de feed in een RSS-lezer of Feedly en krijg een melding als er iets verandert. Gratis, geen account bij ons.', 'Collez le flux dans un lecteur RSS ou dans Feedly pour être alerté d’un changement. Gratuit, sans compte chez nous.', 'Füge den Feed in einen RSS-Reader oder Feedly ein und erhalte eine Meldung, wenn sich etwas ändert. Kostenlos, ohne Konto bei uns.'),
  more: L('and {n} more', 'en nog {n}', 'et {n} de plus', 'und {n} weitere'),
  counts: L('Live ESMA counts', 'Live ESMA-aantallen', 'Comptages ESMA en direct', 'Live-ESMA-Zahlen'),
  refreshed: L('ESMA files checked', 'ESMA-bestanden gecontroleerd', 'Fichiers ESMA vérifiés', 'ESMA-Dateien geprüft'),
  note: L('A record leaving a list can mean a correction by the authority, not a decision. Check the official register before you act.', 'Een record dat van een lijst verdwijnt, kan een correctie van de toezichthouder zijn en geen beslissing. Controleer het officiële register voor je iets doet.', 'Une ligne qui quitte une liste peut être une correction de l’autorité, pas une décision. Vérifiez le registre officiel avant d’agir.', 'Ein Eintrag, der eine Liste verlässt, kann eine Korrektur der Behörde sein, keine Entscheidung. Prüfe das amtliche Register, bevor du handelst.'),
};

const fmtDay = (iso: string) => {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};

/** A ready-to-post X text (English, at most 280 characters incl. the link, which X counts as 23). Never posted automatically. */
export function xPostFor(date: string, entries: ChangeEntry[], base: string): XDraft | null {
  const n = (k: ChangeKind) => entries.filter((e) => e.kind === k).length;
  const parts: string[] = [];
  if (n('casp-added')) parts.push('+' + n('casp-added') + ' newly licensed crypto firm' + (n('casp-added') > 1 ? 's' : ''));
  if (n('ncasp-added')) parts.push('+' + n('ncasp-added') + ' flagged as unauthorised');
  if (n('casp-ended') + n('casp-removed')) parts.push(n('casp-ended') + n('casp-removed') + ' licence' + (n('casp-ended') + n('casp-removed') > 1 ? 's' : '') + ' ended or removed');
  if (n('issuer-added')) parts.push('+' + n('issuer-added') + ' stablecoin issuer' + (n('issuer-added') > 1 ? 's' : ''));
  if (n('wp-added')) parts.push('+' + n('wp-added') + ' white paper' + (n('wp-added') > 1 ? 's' : ''));
  const scores = entries.filter((e) => e.kind === 'score');
  if (!parts.length && !scores.length) return null;
  const link = base + '/en/changes';
  const lines: string[] = [];
  if (parts.length) lines.push('EU MiCA register update (' + fmtDay(date) + ', ESMA): ' + parts.join(', ') + '.');
  if (scores.length) lines.push('CryptoCompass Score: ' + scores.slice(0, 3).map((s) => s.name + ' ' + s.detail).join(', ') + '.');
  const names = entries.filter((e) => e.kind === 'casp-added').slice(0, 2).map((e) => e.name + (e.home ? ' (' + e.home + ')' : ''));
  let text = lines.join(' ');
  const tail = '\n\nCheck your platform before you stack sats:\n' + link + '\n#Bitcoin #MiCA';
  const budget = 280 - 23 - (tail.length - link.length);
  if (names.length && (text + ' New: ' + names.join(', ') + '.').length <= budget) text += ' New: ' + names.join(', ') + '.';
  if (text.length > budget) text = text.slice(0, budget - 1) + '…';
  const image = base + '/og?kicker=' + encodeURIComponent('MiCA register · ' + fmtDay(date)) + '&title=' + encodeURIComponent(parts.slice(0, 2).join(' · ') || 'CryptoCompass Score update');
  return { date, text: text + tail, image };
}

export function fill(locale: Locale, value: L10n, vars: Record<string, string | number>) {
  return tx(locale, value).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
