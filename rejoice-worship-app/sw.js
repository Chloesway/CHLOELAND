/* REJOICE 찬양팀 2027 — Service Worker (app shell offline cache + Web Push) v4.3.13 */
const CACHE = 'rejoice-v4.3.13';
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

/* v4.3: 새 버전 배너의 「지금 업데이트」 → 대기 중이면 즉시 활성화 */
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') { self.skipWaiting(); }
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* version.json 은 항상 네트워크에서 (새 버전 감지용 · 캐시 금지) */
  if (url.pathname.slice(-13) === '/version.json') {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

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

/* ───────────────────────── v4.3 Web Push ───────────────────────── */
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {
    try { d = { title: 'REJOICE 찬양팀', body: e.data ? e.data.text() : '' }; } catch (e2) { d = {}; }
  }
  const scope = self.registration.scope;
  const title = d.title || 'REJOICE 찬양팀 2027';
  const opts = {
    body: d.body || '',
    icon: new URL(d.icon || 'icons/icon-192.png', scope).href,
    badge: new URL(d.badge || 'icons/apple-touch-icon-180.png', scope).href,
    tag: d.tag || 'rejoice-noti',
    renotify: false,
    data: { url: d.url || './?tab=home' },
    vibrate: [80, 40, 80]
  };
  e.waitUntil(self.registration.showNotification(title, opts));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const rel = (e.notification && e.notification.data && e.notification.data.url) || './?tab=home';
  const target = new URL(rel, self.registration.scope).href;
  e.waitUntil((async function () {
    let all = [];
    try { all = await clients.matchAll({ type: 'window', includeUncontrolled: true }); } catch (err) { all = []; }
    for (let i = 0; i < all.length; i++) {
      const c = all[i];
      if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) {
        try {
          const u = new URL(target);
          c.postMessage({ type: 'rejoice-navigate', tab: u.searchParams.get('tab') || 'home', date: u.searchParams.get('date') || '' });
        } catch (err) { /* ignore */ }
        return c.focus();
      }
    }
    if (clients.openWindow) return clients.openWindow(target);
  })());
});
