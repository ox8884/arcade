// 밤샘 오락실 hub page, kept for offline start. Build 5e907e4f0f.
const CACHE = 'hub-5e907e4f0f', ROOT = new URL('./', self.location).pathname;
const ICONS = ["shelf/gulp-town.webp","shelf/matppang.webp","shelf/fresh-bread.webp","shelf/donut-rush.webp","shelf/sugar-slash.webp","shelf/sugar-pinball.webp","shelf/pop-bakery.webp","shelf/cookie-tray.webp","shelf/dokkaebi-guard.webp","shelf/kungjjak-parade.webp","shelf/off-the-ball.webp","shelf/diorama-drift.webp","shelf/todays-oven.webp","shelf/bbang-gundan.webp"];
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
