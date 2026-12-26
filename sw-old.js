/* المصحف — service worker
   Caches the whole app shell and the Quran text so reading works offline.
   Recitations are streamed from mp3quran.net and are deliberately not cached. */

var VERSION = 'quran-v60.0';
var SHELL = [
  './',
  'index.html',
  'privacy.html',
  'terms.html',
  'sources.html',
  'styles.css',
  'design-v80.css',
  'size.css',
  'ahzab.css',
  'app-50-142.js',
  'download-v4.js',
  'manifest.webmanifest',
  'data/quran.json',
  'data/quran-print-1421.json',
  'data/ahzab.json',
  'data/tajweed.json',
  'data/pages.json',
  'data/mushaf-v1421j.json',
  'data/tafkhim.json',
  'adhkar.json',
  'qisas.json',
  'intro.json',
  'answers.json',
  'data/hisn-v2.json',
  'data/istighfar.json',
  'data/source-gaps.json',
  'data/tafkhim-print-1421.json',
  'data/tajweed-print-1421.json',
  'data/nawawi.json',
  'data/riyad.json',
  'data/ruqya-v2.json',
  'sira.json',
  'fonts/quran-scheherazade.woff2',
  'fonts/plex-400-arabic.woff2',
  'fonts/plex-500-arabic.woff2',
  'fonts/plex-600-arabic.woff2',
  'page1-frame-1421.svg',
  'page2-frame-1421.svg',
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
  // one file that fails must not cost the whole install: a reader with a weak
  // connection would end up with no offline app at all because of a big frame
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return Promise.all(SHELL.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});
   Caches the whole app shell and the Quran text so reading works offline.
   Recitations are streamed from mp3quran.net and are deliberately not cached. */

var VERSION = 'quran-v60.1';
var SHELL = [
  './',
  'index.html',
  'privacy.html',
  'terms.html',
  'sources.html',
  'styles.css',
  'design-v80.css',
  'size.css',
  'ahzab.css',
  'app-50-143.js',
  'download-v4.js',
  'manifest.webmanifest',
  'data/quran.json',
  'data/quran-print-1421.json',
  'data/ahzab.json',
  'data/tajweed.json',
  'data/pages.json',
  'data/mushaf-v1421j.json',
  'data/tafkhim.json',
  'adhkar.json',
  'qisas.json',
  'intro.json',
  'answers.json',
  'data/hisn-v2.json',
  'data/istighfar.json',
  'data/source-gaps.json',
  'data/tafkhim-print-1421.json',
  'data/tajweed-print-1421.json',
  'data/nawawi.json',
  'data/riyad.json',
  'data/ruqya-v2.json',
  'sira.json',
  'fonts/quran-scheherazade.woff2',
  'fonts/plex-400-arabic.woff2',
  'fonts/plex-500-arabic.woff2',
  'fonts/plex-600-arabic.woff2',
  'page1-frame-1421.svg',
  'page2-frame-1421.svg',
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
  // one file that fails must not cost the whole install: a reader with a weak
  // connection would end up with no offline app at all because of a big frame
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return Promise.all(SHELL.map(function (u) {
        return cache.add(new Request(u, { cache: 'reload' })).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      // keep the text cache: it is not a build cache, and deleting it would throw
      // away translation and tafsir the user already has on the device
      // and keep his downloaded recitations and word timings: an update must not
      // throw away hundreds of megabytes he waited for, without telling him
      var KEEP = ['quran-text', 'quran-audio', 'quran-timings'];
      return Promise.all(keys.filter(function (k) {
        if (k === VERSION) return false;
        return !KEEP.some(function (p) { return k.indexOf(p) === 0; });
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// reads always come from this build's own cache, so an older cache can never win
function putDoc(res) {
  if (!res || !res.ok) return;
  var copy = res.clone();
  caches.open(VERSION).then(function (c) { c.put(new Request('index.html'), copy); }).catch(function () {});
}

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
  // A recitation he downloaded is already on his device: serve it from the app's
  // own store instead of the network, so a reader with no connection hears what
  // he downloaded rather than a player that looks alive and stays silent.
  // A miss falls straight through to the network: a surah he never downloaded
  // must still stream when there is a connection.
  if (url.origin !== location.origin) {
    // خط الصفحة من المطبوع: يُحفظ عند أول فتح، ثم يُقدَّم من الجهاز بلا شبكة
    if (/\/fonts\/quran\/hafs\/v2\/woff2\/p\d+\.woff2$/i.test(url.pathname)) {
      event.respondWith(
        caches.open('quran-qcf-fonts').then(function (c) {
          return c.match(req).then(function (hit) {
            if (hit) return hit;
            return fetch(req).then(function (res) {
              if (res && res.ok) c.put(req, res.clone());
              return res;
            });
          });
        }).catch(function () { return fetch(req); })
      );
      return;
    }
    if (/\.(mp3|m4a)$/i.test(url.pathname)) {
      event.respondWith(
        caches.open('quran-audio-v1').then(function (c) {
          return c.match(req, { ignoreSearch: true }).then(function (hit) {
            if (!hit) return fetch(req);
            // an audio element asks in byte ranges and seeks by asking again
            var range = req.headers.get('range');
            if (!range) return hit;
            return hit.blob().then(function (blob) {
              var size = blob.size;
              var m = /bytes=(\d*)-(\d*)/.exec(range) || [];
              var start = m[1] ? parseInt(m[1], 10) : 0;
              var end = m[2] ? parseInt(m[2], 10) : size - 1;
              if (isNaN(start) || start < 0) start = 0;
              if (isNaN(end) || end >= size) end = size - 1;
              if (start > end) start = 0;
              return new Response(blob.slice(start, end + 1), {
                status: 206,
                statusText: 'Partial Content',
                headers: {
                  'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
                  'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
                  'Content-Length': String(end - start + 1),
                  'Accept-Ranges': 'bytes'
                }
              });
            });
          });
        }).catch(function () { return fetch(req); })
      );
    }
    return;                                     // anything else off-origin: straight to the network
  }

  if (req.mode === 'navigate' || NET_FIRST.test(url.pathname)) {
    event.respondWith(new Promise(function (resolve) {
      var settled = false;
      function give(hit) {
        if (settled) return;
        settled = true;
        resolve(hit || new Response('', { status: 504, statusText: 'offline' }));
      }
      function fromCache() {
        return cacheMatch(req).then(function (hit) {
          return hit || (req.mode === 'navigate' ? cacheMatch('index.html') : null);
        });
      }
      // a slow network must not hold the reader: fall back to the stored page
      var timer = setTimeout(function () { fromCache().then(give); }, 3000);
      // revalidate the document: a stored copy in the browser's own HTTP cache
      // is how the offline page stayed one build behind
      fetch(req, { cache: 'no-cache' }).then(function (res) {
        clearTimeout(timer);
        put(req, res);
        // the document is stored under a stable name too: a navigation carries a
        // query string, and a cache key with a query never matches the next open,
        // so the offline page used to stay one build behind for ever
        if (req.mode === 'navigate') putDoc(res);
        if (settled) return;
        settled = true;
        resolve(res);
      }).catch(function () {
        clearTimeout(timer);
        fromCache().then(give);
      });
    }));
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
