// Keeps the map working offline. With signal, the page itself always loads fresh
// (so updates show straight away); without signal, the saved copy is used.
const CACHE = 'nyc-map-v6';
const FILES = ['./', 'index.html', 'leaflet.js', 'leaflet.css', 'basemap.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
const save = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // place searches go straight to the network, never cached
  if (/photon\.komoot\.io|nominatim\.openstreetmap\.org/.test(url.host)) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html')) {
    e.respondWith((async () => {
      try {
        const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 4000);
        const res = await fetch(req, { signal: ac.signal, cache: 'no-store' }); clearTimeout(t);
        return save(new Request(url.origin + url.pathname), res);
      } catch (err) {
        return (await caches.match(req, { ignoreSearch: true })) || (await caches.match('index.html')) || (await caches.match('./'));
      }
    })());
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => save(req, res)).catch(() => hit);
    return hit || net;
  }));
});
