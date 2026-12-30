/* REJOICE 찬양팀 2027 — Service Worker (app shell offline cache) v3.6.0 */
const CACHE = 'rejoice-v3.6.0';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './cloud.js',
  './sheets.js',
  './practice.js',
  './supabase-config.js',
  './vendor/supabase.js',
  './manifest.webmanifest',
  './fonts/Pretendard-Regular.woff2',
  './fonts/Pretendard-SemiBold.woff2',
  './fonts/Pretendard-Bold.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/favicon-64.png',
  './icons/apple-splash-1170x2532.png',
  './icons/apple-splash-1179x2556.png',
  './icons/apple-splash-1284x2778.png',
  './icons/apple-splash-1290x2796.png',
  './assets/logo-gold.svg',
  './assets/qr.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k.indexOf('rejoice-') === 0).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then((cached) => cached || fetch(req)).catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(req, clone));
        }
        return res;
      });
    })
  );
});
