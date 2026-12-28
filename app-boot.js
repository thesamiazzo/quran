/* المصحف — ملف التحميل
   اسم الحزمة الحيّة يعيش في build.json، ويُقرأ هنا في وقت التشغيل. السبب: كل
   نشر كان يستبدل هذا الملف الصغير، وكل استبدال فرصة لأن يسقط الموقع كلَّه (وقد
   سقط فعلًا). الملف الذي لا يُستبدل لا يمكن أن يُسقط الموقع.
   وإن غاب build.json أو كان معطوبًا، تُحمَّل الحزمة المعروفة الصالحة أدناه، فلا
   تبقى الشاشة فارغة. وسطر الانتظار في index.html يعمل كما هو. */
(function () {
  var FALLBACK = 'app-50-220.js';   // آخر حزمة مُتحقَّق منها
  window.__APP_FAILED__ = false;
  function load(name) {
    var s = document.createElement('script');
    s.src = '/quran/' + name + '?v=1';
    s.onerror = function () {
      window.__APP_FAILED__ = true;
      if (name !== FALLBACK) load(FALLBACK);
    };
    (document.head || document.documentElement).appendChild(s);
  }
  try {
    fetch('/quran/build.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { load((d && d.bundle) || FALLBACK); })
      .catch(function () { load(FALLBACK); });
  } catch (e) { load(FALLBACK); }
})();
