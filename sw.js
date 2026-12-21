// Guarda la portada y los íconos para que la app abra rápido; los datos siempre vienen de internet.
var CACHE = 'silef-v2';
var ARCHIVOS = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'iconos/logo.png', 'iconos/favicon.png', 'iconos/icono-192.png', 'iconos/icono-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copia); }); return r;
  }).catch(function () { return caches.match(e.request); }));
});
