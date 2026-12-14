export const revalidate = 60;

type Quote = { eur: number; change24h: number | null; source: string; at: string };
const headers = { 'User-Agent': 'CryptoCompass/1.0 (+https://cryptocompass-eu.vercel.app)', Accept: 'application/json' };
const now = () => new Date().toISOString();

async function coinbaseStats(): Promise<Quote | null> {
  const res = await fetch('https://api.exchange.coinbase.com/products/BTC-EUR/stats', { headers, next: { revalidate: 60 }, signal: AbortSignal.timeout(3500) });
  if (!res.ok) return null;
  const json = (await res.json()) as { open?: string; last?: string };
  const eur = Number(json.last);
  const open = Number(json.open);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  return { eur, change24h: Number.isFinite(open) && open > 0 ? ((eur - open) / open) * 100 : null, source: 'Coinbase', at: now() };
}

async function gecko(): Promise<Quote | null> {
  const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=eur&include_24hr_change=true', { headers, next: { revalidate: 60 }, signal: AbortSignal.timeout(3500) });
  if (!res.ok) return null;
  const json = (await res.json()) as { bitcoin?: { eur?: number; eur_24h_change?: number } };
  const eur = Number(json.bitcoin?.eur);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  const change = Number(json.bitcoin?.eur_24h_change);
  return { eur, change24h: Number.isFinite(change) ? change : null, source: 'CoinGecko', at: now() };
}

async function kraken(): Promise<Quote | null> {
  const res = await fetch('https://api.kraken.com/0/public/Ticker?pair=XBTEUR', { headers, next: { revalidate: 60 }, signal: AbortSignal.timeout(3500) });
  if (!res.ok) return null;
  const json = (await res.json()) as { result?: Record<string, { c?: string[]; o?: string }> };
  const row = json.result?.XXBTZEUR || Object.values(json.result || {})[0];
  const eur = Number(row?.c?.[0]);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  const open = Number(row?.o);
  return { eur, change24h: Number.isFinite(open) && open > 0 ? ((eur - open) / open) * 100 : null, source: 'Kraken', at: now() };
}

async function bitstamp(): Promise<Quote | null> {
  const res = await fetch('https://www.bitstamp.net/api/v2/ticker/btceur/', { headers, next: { revalidate: 60 }, signal: AbortSignal.timeout(3500) });
  if (!res.ok) return null;
  const json = (await res.json()) as { last?: string; open_24h?: string; open?: string };
  const eur = Number(json.last);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  const open = Number(json.open_24h ?? json.open);
  return { eur, change24h: Number.isFinite(open) && open > 0 ? ((eur - open) / open) * 100 : null, source: 'Bitstamp', at: now() };
}

async function attempt(fn: () => Promise<Quote | null>) {
  try {
    return await fn();
  } catch {
    return null;
  }
}

export async function GET() {
  const quote = (await attempt(coinbaseStats)) || (await attempt(gecko)) || (await attempt(kraken)) || (await attempt(bitstamp));
  if (!quote) return Response.json({ ok: false }, { status: 200 });
  return Response.json({ ok: true, ...quote }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
}
