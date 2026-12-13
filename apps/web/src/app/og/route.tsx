import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get('title') || 'Clarity for your bitcoin').slice(0, 90);
  const kicker = (searchParams.get('kicker') || 'CryptoClarity').slice(0, 40);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#070605',
          color: '#f6f1e8',
          padding: 64,
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#f7931a' }}>{kicker.toUpperCase()}</div>
        <div style={{ display: 'flex', fontSize: 84, lineHeight: 0.9, fontWeight: 700, textTransform: 'uppercase' }}>{title}</div>
        <div style={{ display: 'flex', fontSize: 24, color: '#b7b0a4' }}>Europe first · Not legal, tax or financial advice</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
