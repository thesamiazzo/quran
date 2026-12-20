/* المصحف — service worker
   Caches the whole app shell and the Quran text so reading works offline.
   Audio is streamed from everyayah.com and is deliberately not cached. */

var VERSION = 'quran-v33.1';
var SHELL = [
  './',
  'privacy.html',
  'index.html',
  'styles.css',
  'app.js',
  'manifest.webmanifest',
  'data/quran.json',
  'data/tajweed.json',
  'data/pages.json',
  'data/mushaf.json',
  'data/tafkhim.json',
  'data/adhkar.json',
  'data/hisn.json',
  'data/sira.json',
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

// precache past the browser's HTTP cache, so install never stores stale bytes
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

// reads always come from this build's own cache, so an older cache can never win
function cacheMatch(req) {
  return caches.open(VERSION).then(function (c) { return c.match(req, { ignoreSearch: true }); })
    .catch(function () { return null; });
}

function put(req, res) {
  if (!res || !res.ok || res.type !== 'basic') return;
  var copy = res.clone();
  caches.open(VERSION).then(function (c) { c.put(req, copy); }).catch(function () {});
}

// The shell is fetched from the network first: a new deploy has to land on the
// next launch, not after some cache expires. Everything else (Quran text, fonts,
// icons, adhan) stays cache-first so reading still works with no connection.
var NET_FIRST = /\.(html|js|css|webmanifest)$/;

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;   // audio and anything off-origin: straight to the network

  if (req.mode === 'navigate' || NET_FIRST.test(url.pathname)) {
    event.respondWith(
      fetch(req).then(function (res) { put(req, res); return res; })
        .catch(function () {
          return cacheMatch(req).then(function (hit) {
            if (hit) return hit;
            if (req.mode === 'navigate') return cacheMatch('index.html');
            return new Response('', { status: 504, statusText: 'offline' });
          });
        })
    );
    return;
  }

  event.respondWith(
    cacheMatch(req).then(function (hit) {
      if (hit) {
        fetch(req).then(function (res) { put(req, res); }).catch(function () {});
        return hit;
      }
      return fetch(req).then(function (res) { put(req, res); return res; })
        .catch(function () {
          if (req.mode === 'navigate') return cacheMatch('index.html');
          return new Response('', { status: 504, statusText: 'offline' });
        });
    })
  );
});
