/* المصحف — ملف التحميل
   اسم حزمة التطبيق في هذا السطر وحده، فيبقى index.html ثابتًا لا يُستبدل مع
   كل بناء. وإن غاب الاسم أو كان خاطئًا لا تبقى الشاشة فارغة: ملف التحميل
   يعلّم الفشل (onerror)، وindex.html يحمّل الحزمة السابقة مكانها.
   وسطر الانتظار الذي يسمّي الصفحة من العنوان يعيش في index.html قبل هذا
   الملف، فيظهر أثناء التحميل كما هو. */
(function () {
  var WANT = 'app-50-177.js';
  window.__APP_FAILED__ = false;
  document.write('<script src="/quran/' + WANT + '?v=1" onerror="window.__APP_FAILED__=true"><\/script>');
})();
