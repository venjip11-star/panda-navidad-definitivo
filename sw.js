/* Service worker: deja la app funcionar sin conexión.
   Si cambias algún archivo y vuelves a subirlo, sube también el número de VERSION. */
var VERSION = 'adviento-v13';
var BASE = [
  './', 'index.html', 'contenido.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  // vídeo y audio van por red (usan peticiones parciales)
  if (req.headers.has('range') || req.destination === 'video' || req.destination === 'audio') return;

  var url = new URL(req.url);
  var esMia = url.origin === self.location.origin;
  var esFuente = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (!esMia && !esFuente) return;

  // primero lo guardado, y se actualiza en segundo plano
  e.respondWith(
    caches.open(VERSION).then(function (cache) {
      return cache.match(req, { ignoreSearch: esMia }).then(function (hit) {
        var red = fetch(req).then(function (resp) {
          if (resp && (resp.ok || resp.type === 'opaque')) cache.put(req, resp.clone());
          return resp;
        }).catch(function () { return hit; });
        return hit || red;
      });
    })
  );
});
