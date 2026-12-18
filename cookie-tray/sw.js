// 쿠키 한 판: keeps the one game page so it starts offline. Build 8d37f99300.
const CACHE = 'cookie-tray-8d37f99300', PAGE = './';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE, 'manifest.webmanifest', 'icons/icon-192.png'])).catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('cookie-tray-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? PAGE : e.request;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const saved = await c.match(key);
    const fresh = fetch(key, { cache: 'no-cache' })   // a navigate Request can't take options, so ask by address.then((r) => { if (r.ok) c.put(key, r.clone()); return r; });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
    return fresh;
  }));
});
