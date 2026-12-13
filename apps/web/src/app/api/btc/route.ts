export const revalidate = 60;

type Quote = { eur: number; source: string; at: string };

async function kraken(): Promise<Quote | null> {
  const res = await fetch('https://api.kraken.com/0/public/Ticker?pair=XBTEUR', { next: { revalidate: 60 } });
  if (!res.ok) return null;
  const json = (await res.json()) as { result?: Record<string, { c?: string[] }> };
  const row = json.result?.XXBTZEUR || Object.values(json.result || {})[0];
  const eur = Number(row?.c?.[0]);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  return { eur, source: 'Kraken', at: new Date().toISOString() };
}

async function coinbase(): Promise<Quote | null> {
  const res = await fetch('https://api.coinbase.com/v2/prices/BTC-EUR/spot', { next: { revalidate: 60 } });
  if (!res.ok) return null;
  const json = (await res.json()) as { data?: { amount?: string } };
  const eur = Number(json.data?.amount);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  return { eur, source: 'Coinbase', at: new Date().toISOString() };
}

async function gecko(): Promise<Quote | null> {
  const res = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=eur',
    { next: { revalidate: 60 } },
  );
  if (!res.ok) return null;
  const json = (await res.json()) as { bitcoin?: { eur?: number } };
  const eur = Number(json.bitcoin?.eur);
  if (!Number.isFinite(eur) || eur <= 0) return null;
  return { eur, source: 'CoinGecko', at: new Date().toISOString() };
}

export async function GET() {
  try {
    const quote = (await kraken()) || (await coinbase()) || (await gecko());
    if (!quote) return Response.json({ ok: false }, { status: 200 });
    return Response.json({ ok: true, ...quote });
  } catch {
    return Response.json({ ok: false }, { status: 200 });
  }
}
