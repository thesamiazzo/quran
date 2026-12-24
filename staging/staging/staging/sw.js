/* المصحف — staging service worker for the per-surah download
   Scope: /quran/staging/ only. It cannot touch the live app's cache or the live
   service worker's scope.

   The only behavioural change against the live worker is the audio rule: an mp3
   from the recitation host is answered from the download cache when it is there,
   and from the network when it is not. Nothing else about caching changes. */

var VERSION = 'quran-staging-v1';
var AUDIO_CACHE = 'quran-audio-v1';          // kept across builds, like the text cache
var SHELL = ['./', 'index.html', 'download.js'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k !== VERSION && k !== AUDIO_CACHE && k.indexOf('quran-text') !== 0;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

var AUDIO = /\.mp3$/i;

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // audio: the downloaded copy first, the network second
  if (url.origin !== location.origin) {
    if (AUDIO.test(url.pathname) && /(^|\.)mp3quran\.net$/i.test(url.hostname)) {
      event.respondWith(
        caches.open(AUDIO_CACHE).then(function (c) {
          return c.match(req, { ignoreVary: true }).then(function (hit) {
            return hit || fetch(req);
          });
        }).catch(function () { return fetch(req); })
      );
    }
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(function () {
        return caches.open(VERSION).then(function (c) { return c.match('index.html'); });
      })
    );
  }
});
