// Ouverture de l'app sans réseau : la page et la carte (Leaflet) sont gardées en cache.
// Réseau d'abord pour la page : une nouvelle version en ligne est prise dès qu'il y a du réseau.
// Les calculs (itinéraire, péages, aires) ne sont jamais mis en cache.
const CACHE = 'itineraire-pl-v11';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'logo-camion.jpg',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put('./', c)); return r; })
      .catch(() => caches.match('./')));
    return;
  }
  if (u.origin === location.origin || u.host === 'unpkg.com') {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
  }
});
