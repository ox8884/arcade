// 슈가 슬래시: keeps the one game page so it starts offline. Build 5dc2bbb71a.
const CACHE = 'sugar-slash-5dc2bbb71a', PAGE = './';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE, 'manifest.webmanifest', 'icons/icon-192.png'])).catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('sugar-slash-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? PAGE : e.request;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const saved = await c.match(key);
    const fresh = fetch(key, { cache: 'no-cache' }).then((r) => { if (r.ok) c.put(key, r.clone()); return r; });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
    return fresh;
  }));
});
