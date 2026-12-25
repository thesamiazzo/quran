/* المصحف — service worker
   Caches the whole app shell and the Quran text so reading works offline.
   Recitations are streamed from mp3quran.net and are deliberately not cached. */

var VERSION = 'quran-v55.2';
var SHELL = [
  './',
  'index.html',
  'privacy.html',
  'terms.html',
  'sources.html',
  'styles.css',
  'design-v80.css',
  'app-50-29.js',
  'manifest.webmanifest',
  'data/quran.json',
  'data/quran-print-1421.json',
  'data/tajweed.json',
  'data/pages.json',
  'data/mushaf-v1421j.json',
  'data/tafkhim.json',
  'adhkar.json',
  'qisas.json',
  'intro.json',
  'answers.json',
  'data/hisn-v2.json',
  'data/nawawi.json',
  'data/ruqya-v2.json',
  'sira.json',
  'kfgqpc-hafs.ttf',
  'fonts/quran-scheherazade.woff2',
  'fonts/plex-400-arabic.woff2',
  'fonts/plex-500-arabic.woff2',
  'fonts/plex-600-arabic.woff2',
  'fatiha-06.svg',
  'fatiha-medallion.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-180.png',
  'icons/icon-167.png',
  'icons/icon-152.png',
  'icons/icon-120.png',
  'icons/favicon-32.png',
  'icons/favicon-16.png',
  'icons/icon-maskable-512.png',
  'audio/adhan.mp3',
  'adhan-2.mp3'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      // keep the text cache: it is not a build cache, and deleting it would throw
      // away translation and tafsir the user already has on the device
      return Promise.all(keys.filter(function (k) { return k !== VERSION && k.indexOf('quran-text') !== 0; })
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
