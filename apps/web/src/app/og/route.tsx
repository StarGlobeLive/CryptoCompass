import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get('title') || 'Your compass for bitcoin in Europe').slice(0, 90);
  const kicker = (searchParams.get('kicker') || 'CryptoCompass').slice(0, 40);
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 28, letterSpacing: 6, color: '#f7931a' }}>
          <svg width="72" height="72" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" fill="#070605" stroke="#f7931a" strokeWidth="1.6" />
      <path d="M16 3.6v2.6M16 25.8v2.6M3.6 16h2.6M25.8 16h2.6" stroke="#f7931a" strokeWidth="1.4" />
      <path d="M16 6.5 19.4 16h-6.8z" fill="#f7931a" />
      <path d="M16 25.5 19.4 16h-6.8z" fill="#5a4630" />
      <circle cx="16" cy="16" r="1.7" fill="#070605" stroke="#f7931a" strokeWidth="1" />
    </svg>
          <span>{kicker.toUpperCase()}</span>
        </div>
        <div style={{ display: 'flex', fontSize: 84, lineHeight: 0.9, fontWeight: 700, textTransform: 'uppercase' }}>{title}</div>
        <div style={{ display: 'flex', fontSize: 24, color: '#b7b0a4' }}>CryptoCompass · Bitcoin first · Not legal, tax or financial advice</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
