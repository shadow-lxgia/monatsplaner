// Damit der Monatsplaner auch ohne Internet aufgeht: zuerst die neueste Fassung laden, sonst die gemerkte zeigen
const LAGER = 'monatsplaner-1', DATEIEN = ['./', 'manifest.webmanifest', 'symbol-180.png', 'symbol-192.png', 'symbol-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('monatsplaner-') && n !== LAGER).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(a => {
    if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(e.request, k))); }
    return a;
  }).catch(async () => await caches.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await caches.match('./')) || Response.error()));
});
