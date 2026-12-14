import { NextResponse, type NextRequest } from 'next/server';

const locales = ['en', 'nl', 'fr', 'de'];

function preferred(header: string | null): string {
  const value = (header || '').toLowerCase();
  for (const locale of locales) {
    if (value.startsWith(locale) || value.includes(`,${locale}`) || value.includes(`-${locale}`)) {
      if (locale === 'en' && value.startsWith('en')) return 'en';
      if (value.includes(locale)) return locale;
    }
  }
  if (value.includes('nl')) return 'nl';
  if (value.includes('fr')) return 'fr';
  if (value.includes('de')) return 'de';
  return 'en';
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/api') || pathname.startsWith('/og') || pathname.startsWith('/x-drafts')) return NextResponse.next();
  const segment = pathname.split('/')[1] || '';
  if (locales.includes(segment)) {
    const headers = new Headers(request.headers);
    headers.set('x-locale', segment);
    return NextResponse.next({ request: { headers } });
  }
  const url = request.nextUrl.clone();
  const locale = preferred(request.headers.get('accept-language'));
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
