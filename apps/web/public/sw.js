/* CryptoCompass service worker: offline reading. Network first for pages, cache first for static files. */
const VERSION = 'cc-v1';
const PAGES = 'cc-pages-' + VERSION;
const STATIC = 'cc-static-' + VERSION;
const PRECACHE = ['/en', '/nl', '/fr', '/de', '/en/dictionary', '/nl/dictionary', '/fr/dictionary', '/de/dictionary', '/en/my', '/nl/my', '/fr/my', '/de/my'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES).then((c) => Promise.all(PRECACHE.map((u) => c.add(new Request(u, { credentials: 'same-origin' })).catch(() => null)))).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.endsWith(VERSION)).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'cache-urls' && Array.isArray(data.urls)) {
    caches.open(PAGES).then((c) => Promise.all(data.urls.slice(0, 20).map((u) => c.add(u).catch(() => null))));
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname === '/sw.js') return;

  if (url.pathname.startsWith('/_next/static/') || /\.(?:png|svg|ico|woff2?|webmanifest)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(STATIC).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
    return;
  }

  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  const isRsc = req.headers.get('rsc') === '1' || url.searchParams.has('_rsc');
  if (!isPage || isRsc) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(PAGES).then((c) => c.put(url.pathname, copy)); }
        return res;
      })
      .catch(() =>
        caches.match(url.pathname).then((hit) => hit || caches.match('/' + (url.pathname.split('/')[1] || 'en')).then((home) => home || caches.match('/en'))).then((r) => r || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })),
      ),
  );
});
