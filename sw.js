// Offline-Speicher. Nach jeder Änderung die Nummer erhöhen.
const CACHE = 'forscher3d-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'vendor/three.min.js', 'vendor/karten.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Nur eigene alte Fassungen löschen: Andere Apps unter derselben Adresse haben ihren eigenen Speicher.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('forscher3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
});
