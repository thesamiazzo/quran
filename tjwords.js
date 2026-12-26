/* تلوين التجويد على صفحة المطبوع (QCF) — كلمة بكلمة، لون فقط، بلا أي تغيير في الرسم.
   يعمل فقط حين يكون مفتاح «تجويد» مفتوحًا في وضع «مصحف». */
(function () {
  var MAP = null;
  function on() { return window.__TJW__ !== false && window.__TJW_ON__ === true; }
  fetch('data/tj-word-classes.json').then(function (r) { return r.json(); })
    .then(function (m) { MAP = m; paint(); }).catch(function () {});
  var t = 0;
  function soon() { if (t) clearTimeout(t); t = setTimeout(paint, 60); }
  function paint() {
    if (!MAP) return;
    var ays = document.querySelectorAll('.m-lines .ayah[data-s]');
    for (var i = 0; i < ays.length; i++) {
      var ay = ays[i];
      var list = MAP[ay.getAttribute('data-s') + ':' + ay.getAttribute('data-a')];
      if (!list) continue;
      var ws = ay.querySelectorAll('.q[data-w]');
      for (var j = 0; j < ws.length; j++) {
        var f = on() ? list[+ws[j].getAttribute('data-w') - 1] : '';
        var want = f ? 'var(--tj-' + f + ')' : '';
        if (ws[j].style.color !== want) ws[j].style.color = want;
      }
    }
  }
  new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('hashchange', soon);
  window.__tjwPaint = paint;
})();
