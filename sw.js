/* المصحف — service worker
   Caches the whole app shell and the Quran text so reading works offline.
   Audio is streamed from everyayah.com and is deliberately not cached. */

var VERSION = 'quran-v19';
var SHELL = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'manifest.webmanifest',
  'data/quran.json',
  'data/tajweed.json',
  'data/pages.json',
  'privacy.html',
  'data/mushaf.json',
  'data/tafkhim.json',
  'data/adhkar.json',
  'fonts/quran-scheherazade.woff2',
  'fonts/plex-400-arabic.woff2',
  'fonts/plex-500-arabic.woff2',
  'fonts/plex-600-arabic.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-180.png',
  'audio/adhan.mp3',
  'icons/icon-maskable-512.png'
];

// Fetch every shell file past the browser's HTTP cache, so a new deploy is
// never re-cached as stale bytes while GitHub Pages still holds the old copy.
var SHELL_REQ = SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); });

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return cache.addAll(SHELL_REQ);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  // audio and anything off-origin: go to the network untouched
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) {
        // refresh quietly in the background
        fetch(req, { cache: 'no-cache' }).then(function (res) {
          if (res && res.ok) caches.open(VERSION).then(function (c) { c.put(req, res.clone()); });
        }).catch(function () {});
        return hit;
      }
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        // offline navigation fallback
        if (req.mode === 'navigate') return caches.match('index.html');
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
