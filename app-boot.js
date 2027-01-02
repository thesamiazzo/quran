/* المصحف — ملف التحميل
   اسم الحزمة الحيّة يعيش في build.json، ويُقرأ هنا في وقت التشغيل. السبب: كل
   نشر كان يستبدل هذا الملف الصغير، وكل استبدال فرصة لأن يسقط الموقع كلَّه (وقد
   سقط فعلًا). الملف الذي لا يُستبدل لا يمكن أن يُسقط الموقع.
   الترتيب: build.json ← آخر حزمة شُغّلت بنجاح على هذا الجهاز ← رسالة صريحة.
   ولا ارتداد صامت إلى حزمة قديمة: من حمّل في لحظة غياب build.json كان يُعطى
   بناءً أقدم بلا كلمة. الرسالة الظاهرة أفضل من نقصان لا يراه أحد. */
(function () {
  var KEY = 'quran.lastgood';
  window.__APP_FAILED__ = false;

  function lastGood() {
    try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; }
  }
  function remember(name) {
    try { localStorage.setItem(KEY, name); } catch (e) {}
  }
  function fail() {
    // الشبكة الثانية في index.html تحمّل حزمة قديمة حين يُرفع __APP_FAILED__.
    // هذه الرسالة تُغني عنها: من يرى «تعذّر التحميل» لا تُشغَّل تحته حزمة أقدم
    // بصمت. العلم يوقف الشبكة عند هذه الحالة وحدها.
    window.__APP_NO_RESCUE__ = true;
    window.__APP_FAILED__ = true;
    if (document.getElementById('boot-fail')) return;
    var d = document.createElement('div');
    d.id = 'boot-fail';
    d.setAttribute('role', 'alert');
    d.dir = 'rtl';
    d.style.cssText = 'position:fixed;inset:auto 12px 24px;background:#0e1512;color:#f8f5ed;' +
      'padding:14px 16px;border-radius:12px;font:15px/1.6 system-ui,"IBM Plex Sans Arabic",sans-serif;' +
      'z-index:99999;display:flex;gap:12px;align-items:center;justify-content:space-between';
    var t = document.createElement('span');
    t.textContent = 'تعذّر تحميل التطبيق. تحقّق من الاتصال ثم أعد المحاولة.';
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'إعادة المحاولة';
    b.style.cssText = 'background:#f8f5ed;color:#0e1512;border:0;border-radius:8px;padding:8px 14px;' +
      'font:inherit;font-weight:600;white-space:nowrap';
    b.onclick = function () { location.reload(); };
    d.appendChild(t);
    d.appendChild(b);
    (document.body || document.documentElement).appendChild(d);
  }
  /* ٢ يناير (rev24): الارتداد إلى نسخة محفوظة كان **صامتًا** — شبكة تُقطع (504) فيعمل
     التطبيق بنسخة قديمة والمستخدم لا يدري. الصمت هو العيب، لا الارتداد: النسخة المحفوظة
     تُعرض الآن **مع إعلان ظاهر** وزر تحديث، ويبقى `fail()` للحالة التي تفشل فيها كلتاهما. */
  function noticeOld() {
    if (document.getElementById('boot-old')) return;
    var d = document.createElement('div');
    d.id = 'boot-old';
    d.setAttribute('role', 'status');
    d.dir = 'rtl';
    d.style.cssText = 'position:fixed;inset:auto 12px 24px;background:#3a2f10;color:#f8f5ed;' +
      'padding:12px 14px;border-radius:12px;font:14px/1.6 system-ui,"IBM Plex Sans Arabic",sans-serif;' +
      'z-index:99999;display:flex;gap:10px;align-items:center;justify-content:space-between';
    var t = document.createElement('span');
    t.textContent = 'تعذّر تحميل أحدث نسخة. تُعرض نسخة محفوظة على جهازك وقد تكون أقدم.';
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'تحديث';
    b.style.cssText = 'background:#f8f5ed;color:#0e1512;border:0;border-radius:8px;padding:7px 12px;' +
      'font:inherit;font-weight:600;white-space:nowrap';
    b.onclick = function () { location.reload(); };
    d.appendChild(t);
    d.appendChild(b);
    (document.body || document.documentElement).appendChild(d);
  }
  function load(name, tried) {
    var s = document.createElement('script');
    s.src = '/quran/' + name + '?v=1';
    s.onload = function () { remember(name); if (tried) noticeOld(); };
    s.onerror = function () {
      var lg = lastGood();
      if (!tried && lg && lg !== name) { load(lg, true); return; }
      fail();
    };
    (document.head || document.documentElement).appendChild(s);
  }
  function start() {
    var lg = lastGood();
    if (lg) load(lg, true);
    else fail();
  }
  try {
    fetch('/quran/build.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var n = d && d.bundle;
        if (n) load(n, false); else start();
      })
      .catch(function () { start(); });
  } catch (e) { start(); }
})();
