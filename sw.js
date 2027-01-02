/* المصحف — service worker
 Caches the whole app shell and the Quran text so reading works offline.
 Recitations are streamed from mp3quran.net and are deliberately not cached. */

var VERSION = 'quran-v64.2';
/* قايمتان: الأساسية صارمة — لو واحدة فشلت، التثبيت كله يفشل ويعيد المحاولة في
   التحديث الجاي، بدل كاش ناقص شكله سليم. والثانوية متسامحة وتُسجَّل بالاسم. */
var CORE = [
 './',
 'index.html',
 /* ٢ يناير: اسم الحزمة صار يحمل الـrev ويتغيّر كل رفعة، فقائمة ثابتة باسم
    `app-50-442.js` كانت تكاش نسخة قديمة أبدًا. الصحيح: `build.json` — وهو
    المفتاح الذي يقول للتطبيق أي حزمة يشغّل — يُكاش، والحزمة نفسها تدخل الكاش
    عند أول جلب لها (مسار NET_FIRST للـjs). */
 'build.json',
 'privacy.html',
 'terms.html',
 'sources.html',
 'styles.css',
 'design-v80.css',
 'size.css',
 'ahzab.css',
 'app-boot.js',
 'download-v4-v5.js',
 'manifest.webmanifest',
 'data/quran-print-1421.json',
 'data/qcf-codes.json',
 'data/ahzab.json',
 'data/pages.json',
 'data/mushaf-v1421j.json',
 'data/source-gaps.json',
 'data/edition-1405.json',
 'data/lang-by-country.json',
 'fonts/quran-scheherazade.woff2',
 'fonts/amiri-quran-arabic.woff2',
 'fonts/plex-400-arabic.woff2',
 'fonts/plex-500-arabic.woff2',
 'fonts/plex-600-arabic.woff2',
 'page1-frame-1421.svg',
 'page2-frame-1421.svg',
 'fatiha-06.svg',
 'fatiha-medallion.svg'
];
var OPTIONAL = [
 'adhkar.json',
 'qisas.json',
 'intro.json',
 'answers.json',
 'data/hisn-v2.json',
 'data/istighfar.json',
 'data/nawawi.json',
 'data/riyad.json',
 'data/ruqya-v2.json',
 'sira.json',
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
 // الأساسية: addAll يرفض كله لو واحد فشل ⇒ التثبيت يفشل، والـSW القديم يفضل شغال،
 // والمحاولة تتكرر في التحديث الجاي. لا كاش ناقص يتقدَّم على أنه سليم.
 return cache.addAll(CORE.map(function (u) { return new Request(u, { cache: 'reload' }); }))
 .then(function () {
 return Promise.all(OPTIONAL.map(function (u) {
 return cache.add(new Request(u, { cache: 'reload' })).catch(function () {
 console.warn('[sw] ملف ثانوي لم يُخزَّن: ' + u);
 return null;
 });
 }));
 });
 }).then(function () { /* ٢ يناير: بلا skipWaiting — عامل الخدمة الجديد ينتظر التحميل التالي،
     فلا تُعاد صفحة مفتوحة على قارئ يقرأ أو يقيس. */ })
 );
});

self.addEventListener('activate', function (event) {
 event.waitUntil(
 caches.keys().then(function (keys) {
 // keep the text cache: it is not a build cache, and deleting it would throw
 // away translation and tafsir the user already has on the device
 // and keep his downloaded recitations and word timings: an update must not
 // throw away hundreds of megabytes he waited for, without telling him
 /* ٢ يناير (rev15): خطوط صفحات المصحف كانت **تُمسح مع كل تحديث** — ليست في
    قائمة الاستثناء، فقاعدة «امسح كل كاش ليس نسخة اليوم» كانت تحذف
    quran-qcf-fonts، فيفقد القارئ مصحفه الذي نزّله عند أول تحديث. صارت
    مستثناة صريحًا مثل النص والصوت والتوقيتات. */
 var KEEP = ['quran-text', 'quran-audio', 'quran-timings', 'quran-qcf-fonts'];
 return Promise.all(keys.filter(function (k) {
 if (k === VERSION) return false;
 return !KEEP.some(function (p) { return k.indexOf(p) === 0; });
 }).map(function (k) { return caches.delete(k); }));
 }).then(function () { /* ٢ يناير: بلا clients.claim — claim بيعمل controllerchange على صفحة
     مفتوحة، والصفحة بتعمل reload عليه. التفعيل ييجي مع التحميل الجاي. */ })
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
var NET_FIRST = /\.(html|js|css|json|webmanifest)$/;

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
 /* خط QCF لا يقل عن بضعة كيلوبايت. رد ٢٠٠ بصفر بايت (شبكة قطعت في منتصف الرد)
    كان يُخزَّن لأنه res.ok، فيُقدَّم من الجهاز بعدها أبدًا وتظهر الصفحة ورقًا فاضيًا
    حتى بعد رجوع الشبكة. فلا يُخزَّن إلا جسم تجاوز الحدّ، والمخزَّن الفاسد يُمسح. */
 var FONT_MIN = 4000;
 function store() {
 return fetch(req).then(function (res) {
 if (!res || !res.ok) return res;
 var declared = parseInt(res.headers.get('content-length') || '0', 10);
 if (declared && declared < FONT_MIN) return res;
 return res.clone().blob().then(function (b) {
 if (b.size >= FONT_MIN) return c.put(req, res.clone()).then(function () { return res; });
 return res;
 }).catch(function () { return res; });
 });
 }
 return c.match(req).then(function (hit) {
 if (!hit) return store();
 return hit.clone().blob().then(function (b) {
 if (b.size >= FONT_MIN) return hit;
 return c.delete(req).then(store);
 }).catch(function () { return store(); });
 });
 }).catch(function () { return fetch(req); })
 );
 return;
 }
 if (/\.(mp3|m4a)$/i.test(url.pathname)) {
 event.respondWith(
 caches.open('quran-audio-v1').then(function (c) {
 /* استجابة mp3quran تحمل «vary: accept-encoding»، وطلب الصوت من عنصر
    <audio> قد يحمل ترميزًا مختلفًا عن طلب التنزيل، فلا يطابق c.match(req)
    مع أن الملفّ مخزَّن. كان هذا سبب ألّا تعمل السورة المنزَّلة دون شبكة.
    فإن لم يطابق الطلب، نبحث في المفاتيح بالمصدر نفسه ونطابق المفتاح كما
    خُزِّن. */
 function audioHit() {
 return c.match(req, { ignoreSearch: true }).then(function (h1) {
 if (h1) return h1;
 return c.keys().then(function (ks) {
 var u = req.url.split('#')[0].split('?')[0];
 for (var i = 0; i < ks.length; i++) {
 if (ks[i].url.split('?')[0] === u) return c.match(ks[i]);
 }
 return null;
 });
 });
 }
 return audioHit().then(function (hit) {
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
 return; // anything else off-origin: straight to the network
 }

 // صفحة بديلة عند انقطاع الشبكة: صفحة بيضا مش رسالة
 function offlinePage() {
 var body = '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">'
 + '<meta name="viewport" content="width=device-width,initial-scale=1">'
 + '<title>المصحف</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;'
 + 'background:#f5efdf;color:#16332a;font-family:system-ui,sans-serif;text-align:center;padding:24px">'
 + '<div><p style="font-size:17px;line-height:1.9;margin:0 0 10px">لا يوجد اتصال، والصفحة غير محفوظة على هذا الجهاز.</p>'
 + '<p style="font-size:14px;line-height:1.9;color:#5f6a59;margin:0">افتح التطبيق مرة واحدة والشبكة متاحة، فيُحفظ للقراءة بلا إنترنت.</p></div>'
 + '</body></html>';
 return new Response(body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
 }

 // التنقّل: كاش أولًا. الصفحة مخزّنة، ولا داعي لأن ينتظر القارئ شبكةً قد لا توجد.
 // التحديث يجري في الخلفية، فيظهر البناء الجديد في الفتحة التالية.
 if (req.mode === 'navigate') {
 event.respondWith(
 cacheMatch(req).then(function (hit) { return hit || cacheMatch('index.html'); }).then(function (hit) {
 var net = fetch(req, { cache: 'no-cache' }).then(function (res) {
 if (res && res.ok) { put(req, res.clone()); putDoc(res); }
 return res;
 }).catch(function () { return null; });
 if (hit) { event.waitUntil(net); return hit; }
 return net.then(function (res) { return res || offlinePage(); });
 })
 );
 return;
 }

 if (NET_FIRST.test(url.pathname)) {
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
 var timer = setTimeout(function () { fromCache().then(give); }, 800);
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
