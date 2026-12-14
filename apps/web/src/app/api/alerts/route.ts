/**
 * Email alerts, OFF by default. Nothing is sent and no third-party account exists yet.
 * To switch on: create a free Resend account, an audience, then set in Vercel
 *   RESEND_API_KEY, RESEND_AUDIENCE_ID and NEXT_PUBLIC_EMAIL_ALERTS=1
 * This endpoint only adds the address as a contact; sending the digest is a separate, later step.
 */
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const audience = process.env.RESEND_AUDIENCE_ID;
  if (!key || !audience) return Response.json({ ok: false, error: 'email alerts are not enabled' }, { status: 501 });
  let email = '';
  try {
    email = String(((await request.json()) as { email?: unknown }).email ?? '').trim();
  } catch {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return Response.json({ ok: false, error: 'invalid email' }, { status: 400 });
  const res = await fetch('https://api.resend.com/audiences/' + encodeURIComponent(audience) + '/contacts', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, unsubscribed: false }),
    signal: AbortSignal.timeout(8000),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}

export function GET() {
  const on = Boolean(process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID);
  return Response.json({ enabled: on });
}
