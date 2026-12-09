const CACHE = 'rey-pulgo-v2';
const PRECACHE = [
  '/',
  '/site.webmanifest',
  '/offline.html',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/hero-bg.jpg',
  '/og-image.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // skip dynamic routes (blog/case-studies) — network only
  if (url.pathname.includes('/blog/') || url.pathname.includes('/case-studies/')) return;
  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached || caches.match('/offline.html'));
      return cached || network;
    }).catch(() => caches.match('/offline.html'))
  );
});
