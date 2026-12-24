/* المصحف — staging service worker for the per-surah download
   Scope: /quran/staging/ only. It cannot touch the live app's cache or the live
   service worker's scope.

   Two behavioural changes against the live worker: an mp3 from the recitation
   host is answered from the download cache when it is there, and every file of
   this page is fetched past the browser's own HTTP cache so a new build shows
   on the next open. Nothing else about caching changes. */

var VERSION = 'quran-staging-v4';
var AUDIO_CACHE = 'quran-audio-v1';          // kept across builds, like the text cache
var SCOPE = '/quran/staging/';
var SHELL = ['./', 'index.html', 'download.js'];

/* Every file of the staging page is fetched past the browser's own HTTP cache,
   so a new build is what the reader gets on the next open, not ten minutes
   later. The cached copy is only a fallback for when there is no network. */
function fresh(req) {
  return fetch(req, { cache: 'reload' }).catch(function () {
    return caches.open(VERSION).then(function (c) {
      return c.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') {
          return c.match('index.html').then(function (h) { return h || Response.error(); });
        }
        return Response.error();
      });
    });
  });
}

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
    }).then(function () { return self.clients.claim(); }).then(function () {
      /* A page that was open under the previous worker is still showing the old
         build, and an older build may even have written the live address into
         the bar. So a page this worker controls whose address has left the
         staging path is sent back to it once, when this worker takes over. A
         page already on the staging path is left alone, so this cannot loop. */
      return self.clients.matchAll({ type: 'window' }).then(function (list) {
        var here = new URL(SCOPE, self.location.origin).href;
        return Promise.all(list.map(function (c) {
          try {
            if (new URL(c.url).pathname.indexOf(SCOPE) === 0) return null;
          } catch (e) { return null; }
          return c.navigate(here).catch(function () {});
        }));
      });
    })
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

  if (url.pathname.indexOf(SCOPE) === 0) {
    event.respondWith(fresh(req));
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
