// 밤샘 오락실 hub page, kept for offline start. Build d10aa71474.
const CACHE = 'hub-d10aa71474', ROOT = new URL('./', self.location).pathname;
const ICONS = ["off-the-ball/icons/icon-512.png","pop-bakery/icons/icon-512.png","bbang-gundan/icons/icon-512.png","gulp-town/icons/icon-512.png","kungjjak-parade/icons/icon-512.png","dokkaebi-guard/icons/icon-512.png","cookie-tray/icons/icon-512.png","todays-oven/icons/icon-512.png","fresh-bread/icons/icon-512.png","matppang/icons/icon-512.png","sugar-pinball/icons/icon-512.png","donut-rush/icons/icon-512.png","sugar-slash/icons/icon-512.png"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', ...ICONS])).catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('hub-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const p = new URL(e.request.url).pathname;
  if (ICONS.some((i) => p === ROOT + i)) { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))); return; } // the hub's pictures, offline too
  if (e.request.mode !== 'navigate' || (p !== ROOT && p !== ROOT + 'index.html')) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const saved = await c.match('./');
    const fresh = fetch('./', { cache: 'no-cache' }).then((r) => { if (r.ok) c.put('./', r.clone()); return r; });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
    return fresh;
  }));
});
