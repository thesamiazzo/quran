/* ============================================================
   المصحف — app
   Quran text: Tanzil Project (tanzil.net), Uthmani script.
   Audio: everyayah.com, per-verse MP3.
   No ads, no tracking, no accounts, no network calls except audio.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); };
  var pad3 = function (n) { return String(n).padStart(3, '0'); };

  var RECITERS = [
    { id: 'Abdul_Basit_Murattal_192kbps', name: 'عبد الباسط عبد الصمد (مرتّل)' },
    { id: 'Abdul_Basit_Mujawwad_128kbps', name: 'عبد الباسط عبد الصمد (مجوّد)' },
    { id: 'Husary_128kbps', name: 'محمود خليل الحصري' },
    { id: 'Husary_128kbps_Mujawwad', name: 'محمود خليل الحصري (مجوّد)' },
    { id: 'Minshawy_Murattal_128kbps', name: 'محمد صديق المنشاوي (مرتّل)' },
    { id: 'Minshawy_Mujawwad_192kbps', name: 'محمد صديق المنشاوي (مجوّد)' },
    { id: 'mahmoud_ali_al_banna_32kbps', name: 'محمود علي البنا' },
    { id: 'Mustafa_Ismail_48kbps', name: 'مصطفى إسماعيل' },
    { id: 'Alafasy_128kbps', name: 'مشاري راشد العفاسي' },
    { id: 'Abdurrahmaan_As-Sudais_192kbps', name: 'عبد الرحمن السديس' },
    { id: 'Saood_ash-Shuraym_128kbps', name: 'سعود الشريم' },
    { id: 'MaherAlMuaiqly128kbps', name: 'ماهر المعيقلي' },
    { id: 'Abu_Bakr_Ash-Shaatree_128kbps', name: 'أبو بكر الشاطري' },
    { id: 'Muhammad_Ayyoub_128kbps', name: 'محمد أيوب' },
    { id: 'Hudhaify_128kbps', name: 'علي بن عبد الرحمن الحذيفي' },
    { id: 'Ghamadi_40kbps', name: 'سعد الغامدي' },
    { id: 'Mohammad_al_Tablaway_128kbps', name: 'محمد محمود الطبلاوي' },
    { id: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps', name: 'خالد القحطاني' },
    { id: 'Yasser_Ad-Dussary_128kbps', name: 'ياسر الدوسري' },
    { id: 'Nasser_Alqatami_128kbps', name: 'ناصر القطامي' },
    { id: 'Fares_Abbad_64kbps', name: 'فارس عباد' },
    { id: 'Ali_Jaber_64kbps', name: 'علي جابر' },
    { id: 'Salah_Al_Budair_128kbps', name: 'صلاح البدير' },
    { id: 'Muhammad_Jibreel_128kbps', name: 'محمد جبريل' },
    { id: 'Hani_Rifai_192kbps', name: 'هاني الرفاعي' },
    { id: 'Muhsin_Al_Qasim_192kbps', name: 'محسن القاسم' },
    { id: 'Abdullah_Matroud_128kbps', name: 'عبد الله المطرود' },
    { id: 'Yaser_Salamah_128kbps', name: 'ياسر سلامة' },
    { id: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps', name: 'عبد الله عواد الجهني' },
    { id: 'Ibrahim_Akhdar_32kbps', name: 'إبراهيم الأخضر' }
  ];
  var AUDIO_BASE = 'https://everyayah.com/data/';
  var FONT_SIZES = ['24px', '28px', '32px', '36px'];

  // Tafsir editions served by the Quran.com API (api.quran.com/api/v4).
  var TAFSIRS = [
    { id: 14, name: 'ابن كثير' },
    { id: 15, name: 'الطبري' },
    { id: 90, name: 'القرطبي' },
    { id: 91, name: 'السعدي' },
    { id: 16, name: 'الميسّر' }
  ];

  // Arabic names for the language codes the AlQuran Cloud API returns.
  var LANG_AR = {
    ar: 'العربية', en: 'الإنجليزية', fa: 'الفارسية', tr: 'التركية', ru: 'الروسية', ur: 'الأردية',
    de: 'الألمانية', es: 'الإسبانية', id: 'الإندونيسية', nl: 'الهولندية', sq: 'الألبانية',
    zh: 'الصينية', az: 'الأذرية', bn: 'البنغالية', cs: 'التشيكية', hi: 'الهندية', ml: 'الماليالامية',
    bs: 'البوسنية', dv: 'الديفهية', fr: 'الفرنسية', ha: 'الهوسا', it: 'الإيطالية', ja: 'اليابانية',
    ko: 'الكورية', ku: 'الكردية', no: 'النرويجية', pl: 'البولندية', pt: 'البرتغالية', ro: 'الرومانية',
    sd: 'السندية', so: 'الصومالية', sv: 'السويدية', sw: 'السواحيلية', ta: 'التاميلية', tg: 'الطاجيكية',
    th: 'التايلاندية', tt: 'التترية', ug: 'الأويغورية', uz: 'الأوزبكية', bg: 'البلغارية', ms: 'الماليزية',
    si: 'السنهالية', ba: 'الباشكيرية', my: 'البورمية', am: 'الأمهرية', ber: 'الأمازيغية', ps: 'البشتونية',
    ce: 'الشيشانية'
  };

  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem('quran.' + k); return v == null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('quran.' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var state = {
    data: null,
    view: 'surahs',
    s: null,
    playing: null,       // { s: surahNumber, a: ayahNumber }
    selected: null,      // ayah number selected in reading view
    reciter: store.get('reciter', 'Alafasy_128kbps'),
    fontSize: store.get('fontSize', 1),
    theme: store.get('theme', 'light'),
    marks: store.get('marks', []),
    query: '',
    tafsir: store.get('tafsir', 14),
    trans: store.get('trans', 'en.sahih'),
    editions: null
  };

  // Small on-device cache for tafsir / translation lookups.
  var netCache = {};
  function cachedJSON(url, key) {
    if (netCache[key]) return Promise.resolve(netCache[key]);
    var ls = store.get('c_' + key, null);
    if (ls) { netCache[key] = ls; return Promise.resolve(ls); }
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      netCache[key] = d;
      store.set('c_' + key, d);
      return d;
    });
  }

  function htmlToText(h) {
    return String(h || '')
      .replace(/<\/p\s*>/gi, '\n\n').replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  }

  var el = {
    view: $('#view'),
    tbTitle: $('#tb-title'),
    tbSub: $('#tb-sub'),
    tbActions: $('#tb-actions'),
    player: $('#player'),
    audio: $('#audio'),
    plTitle: $('#pl-title'),
    plSub: $('#pl-sub'),
    plReciter: $('#pl-reciter'),
    plToggle: $('#pl-toggle'),
    plIcon: $('#pl-icon'),
    plPrev: $('#pl-prev'),
    plNext: $('#pl-next'),
    plClose: $('#pl-close'),
    progress: $('#pl-progress'),
    tabbar: $('#tabbar')
  };

  var deferredInstall = null;
  var isStandalone = function () {
    try { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
    catch (e) { return false; }
  };

  var surah = function (n) { return state.data.surahs[n - 1]; };
  var reciterName = function (id) {
    var r = RECITERS.filter(function (x) { return x.id === id; })[0];
    return r ? r.name : id;
  };
  var audioUrl = function (s, a) {
    return AUDIO_BASE + state.reciter + '/' + pad3(s) + pad3(a) + '.mp3';
  };
  var esc = function (t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------------- icons ---------------- */

  var ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V5h9v2"/><path d="M8.5 5v14"/><path d="M6 19h5"/><path d="M15 12h5"/><path d="M17.5 10v9"/><path d="M16 19h3"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>',
    bookmarkOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 3h12a2 2 0 0 1 2 2v16.2l-8-4.6-8 4.6V5a2 2 0 0 1 2-2z"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>',
    tafsir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 3.5h5v15H6a2 2 0 0 0-2 2z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2z"/></svg>',
    trans: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>'
  };

  /* ---------------- chrome ---------------- */

  function setTopbar(opts) {
    el.tbTitle.textContent = opts.title;
    el.tbSub.textContent = opts.sub || '';
    el.tbActions.innerHTML = '';
    (opts.actions || []).forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'icon-btn';
      b.setAttribute('aria-label', a.label);
      b.innerHTML = a.icon;
      b.addEventListener('click', a.onClick);
      el.tbActions.appendChild(b);
    });
  }

  function setTab(tab) {
    Array.prototype.forEach.call(el.tabbar.querySelectorAll('.tab'), function (b) {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#101512' : '#f8f5ed');
  }

  function applyFontSize() {
    document.documentElement.style.setProperty('--quran-size', FONT_SIZES[state.fontSize]);
  }

  /* ---------------- views ---------------- */

  function lastRead() {
    var l = store.get('last', null);
    if (l && l.s >= 1 && l.s <= 114 && l.a >= 1) return l;
    return null;
  }

  function renderSurahs() {
    state.view = 'surahs';
    setTab('surahs');
    setTopbar({ title: 'المصحف', sub: 'قرآن كريم · ١١٤ سورة' });
    el.view.className = '';

    var last = lastRead();
    var html = '';

    if (last) {
      var ls = surah(last.s);
      html += '<button class="continue-card" type="button" data-act="continue">' +
        '<div class="grow" style="flex:1;min-width:0">' +
        '<div class="cc-label">متابعة القراءة</div>' +
        '<div class="cc-main">سورة ' + esc(ls.name) + ' · الآية ' + ar(last.a) + '</div>' +
        '</div><span class="cc-arrow">' + ICON.back + '</span></button>';
    }

    html += '<div class="search">' + ICON.search +
      '<input id="q" type="search" inputmode="search" placeholder="ابحث باسم السورة أو رقمها" value="' +
      esc(state.query) + '" autocomplete="off"></div>';

    html += '<ul class="surah-list" id="surah-list">' + surahRows(state.query) + '</ul>';
    el.view.innerHTML = html;

    var q = $('#q');
    q.addEventListener('input', function () {
      state.query = q.value.trim();
      $('#surah-list').innerHTML = surahRows(state.query);
    });
  }

  function surahRows(query) {
    var q = (query || '').trim();
    var out = '';
    state.data.surahs.forEach(function (s) {
      if (q) {
        var hit = s.name.indexOf(q) !== -1 ||
          s.en.toLowerCase().indexOf(q.toLowerCase()) !== -1 ||
          String(s.n) === q || ar(s.n) === q;
        if (!hit) return;
      }
      out += '<li><button class="surah-row" type="button" data-act="open" data-s="' + s.n + '">' +
        '<span class="surah-no">' + ar(s.n) + '</span>' +
        '<span class="grow"><span class="surah-name">سورة ' + esc(s.name) + '</span>' +
        '<span class="surah-meta">' + s.type + ' · ' + ar(s.verses.length) + ' آية</span></span>' +
        '</button></li>';
    });
    if (!out) out = '<li><div class="empty">لا توجد سورة بهذا الاسم</div></li>';
    return out;
  }

  function renderRead(jumpTo) {
    state.view = 'read';
    setTab('surahs');
    var s = state.s;
    var su = surah(s);

    setTopbar({
      title: 'سورة ' + su.name,
      sub: su.type + ' · ' + ar(su.verses.length) + ' آية',
      actions: [
        {
          label: 'حجم الخط', icon: ICON.text, onClick: function () {
            state.fontSize = (state.fontSize + 1) % FONT_SIZES.length;
            store.set('fontSize', state.fontSize);
            applyFontSize();
          }
        },
        {
          label: 'استمع للسورة', icon: ICON.play, onClick: function () { playAyah(s, 1); }
        }
      ]
    });

    var html = '';
    if (su.basmala) {
      html += '<div class="basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
    }
    html += '<div class="verses" id="verses">';
    su.verses.forEach(function (t, i) {
      var a = i + 1;
      html += '<div class="ayah" id="a' + a + '" data-a="' + a + '">' + esc(t) +
        ' <span class="num">' + ar(a) + '</span></div>';
    });
    html += '</div><div class="surah-end">' + (s < 114
      ? 'انتهت سورة ' + esc(su.name) + ' · التالية: ' + esc(surah(s + 1).name)
      : 'انتهت سورة ' + esc(su.name)) + '</div>';

    el.view.className = 'reading';
    el.view.innerHTML = html;

    if (state.playing && state.playing.s === s) markPlaying(state.playing.a);

    if (jumpTo) {
      requestAnimationFrame(function () {
        var node = document.getElementById('a' + jumpTo);
        if (node) node.scrollIntoView({ block: 'center' });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  function renderListen() {
    state.view = 'listen';
    setTab('listen');
    setTopbar({ title: 'الاستماع', sub: 'اختر القارئ ثم السورة' });
    el.view.className = '';

    var html = '<div class="section-label">القارئ</div><ul class="reciter-list">';
    RECITERS.forEach(function (r) {
      html += '<li><button class="reciter-row" type="button" role="radio" aria-checked="' +
        (r.id === state.reciter) + '" data-act="reciter" data-id="' + r.id + '">' +
        '<span class="tick">' + ICON.tick + '</span><span>' + esc(r.name) + '</span></button></li>';
    });
    html += '</ul><div class="section-label">ابدأ الاستماع من سورة</div>' +
      '<p class="hint">يبدأ التشغيل من أول آية في السورة، ثم يكمل وحده حتى نهايتها. ' +
      'للتشغيل من آية معيّنة، افتح السورة واضغط على الآية.</p><div class="chips">';
    state.data.surahs.forEach(function (s) {
      html += '<button class="chip" type="button" data-act="playsurah" data-s="' + s.n + '">' +
        '<span class="n">' + ar(s.n) + '</span><span>' + esc(s.name) + '</span></button>';
    });
    html += '</div>';
    el.view.innerHTML = html;
  }

  function renderMarks() {
    state.view = 'marks';
    setTab('marks');
    setTopbar({ title: 'العلامات', sub: state.marks.length ? ar(state.marks.length) + ' آية محفوظة' : '' });
    el.view.className = '';

    if (!state.marks.length) {
      el.view.innerHTML = '<div class="empty">' + ICON.empty +
        '<div>لا توجد علامات بعد.<br>اضغط على أي آية أثناء القراءة ثم «حفظ العلامة».</div></div>';
      return;
    }

    var html = '';
    state.marks.slice().reverse().forEach(function (m) {
      var su = surah(m.s);
      html += '<div class="mark-row">' +
        '<button class="mark-body" type="button" data-act="goread" data-s="' + m.s + '" data-a="' + m.a + '">' +
        '<div class="mark-head">سورة ' + esc(su.name) + ' · الآية ' + ar(m.a) + '</div>' +
        '<div class="mark-text">' + esc(su.verses[m.a - 1]) + '</div></button>' +
        '<button class="icon-btn" type="button" aria-label="إزالة العلامة" data-act="unmark" data-s="' +
        m.s + '" data-a="' + m.a + '">' + ICON.bookmarkOn + '</button></div>';
    });
    el.view.innerHTML = html;
  }

  function renderAbout() {
    state.view = 'about';
    setTab('about');
    setTopbar({ title: 'عن التطبيق' });
    el.view.className = '';

    el.view.innerHTML =
      '<div class="about-card privacy-note">' +
        '<h2>مجاني، بلا إعلانات، بلا تتبع</h2>' +
        '<p>لا إعلانات، ولا تحليلات، ولا حساب، ولا نجمع أي بيانات عنك. ' +
        'آخر موضع قراءة، والعلامات، واختيار القارئ وحجم الخط تُحفظ على جهازك وحده، ' +
        'ولا تُرسل إلى أي جهة.</p>' +
        '<p>الاتصال بالإنترنت يُستخدم لثلاثة أشياء فقط: تحميل صوت التلاوة من everyayah.com، ' +
        'والتفسير من Quran.com، والترجمة من AlQuran Cloud. ' +
        'ونص القرآن كامل محفوظ داخل التطبيق ويعمل دون إنترنت، وكذلك كل تفسير أو ترجمة فتحتها من قبل.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>التفسير والترجمة</h2>' +
        '<p>اضغط على أي آية ثم «التفسير» أو «الترجمة». التفاسير المتاحة: ' +
        TAFSIRS.map(function (t) { return t.name; }).join('، ') + '.</p>' +
        '<p>الترجمات تُقدَّم من AlQuran Cloud، ويشمل ما يخدمه فعلاً ' +
        (state.editions ? ar(state.editions.length) + ' ترجمة في ' + ar(Object.keys(state.editions.reduce(function (o, e) { o[e.language] = 1; return o; }, {})).length) + ' لغة' : 'أكثر من مئة ترجمة في عشرات اللغات') +
        '. اختر اللغة من داخل شاشة الترجمة.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>الإعدادات</h2>' +
        '<div class="setting-row"><span>حجم خط المصحف</span><span class="seg" id="seg-font">' +
          [0, 1, 2, 3].map(function (i) {
            return '<button type="button" data-act="font" data-i="' + i + '" aria-pressed="' +
              (state.fontSize === i) + '">' + ['أ', 'أ+', 'أ++', 'أ+++'][i] + '</button>';
          }).join('') + '</span></div>' +
        '<div class="setting-row"><span>المظهر</span><span class="seg" id="seg-theme">' +
          '<button type="button" data-act="theme" data-v="light" aria-pressed="' +
            (state.theme === 'light') + '">نهاري</button>' +
          '<button type="button" data-act="theme" data-v="dark" aria-pressed="' +
            (state.theme === 'dark') + '">ليلي</button>' + '</span></div>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>تثبيت التطبيق</h2>' +
        (isStandalone()
          ? '<p>التطبيق مثبَّت على هذا الجهاز، ويعمل دون إنترنت للنص.</p>'
          : (deferredInstall
            ? '<p>يمكن تثبيته الآن على الشاشة الرئيسية، وسيفتح بعدها في نافذة مستقلة.</p>' +
              '<button class="install-btn" type="button" data-act="install">تثبيت التطبيق</button>'
            : '<p>من متصفح كروم على الأندرويد: اضغط قائمة النقاط الثلاث، ' +
              'ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». ' +
              'سيفتح بعدها في نافذة مستقلة ويعمل دون إنترنت للنص.</p>')) +
      '</div>' +

      '<div class="about-card">' +
        '<h2>المصادر</h2>' +
        '<ul>' +
          '<li>نص القرآن (الرسم العثماني): مشروع تنزيل — <a href="https://tanzil.net" target="_blank" rel="noopener">tanzil.net</a></li>' +
          '<li>التلاوات آية بآية: <a href="https://everyayah.com" target="_blank" rel="noopener">everyayah.com</a></li>' +
          '<li>التفسير: واجهة Quran.com (api.quran.com)</li>' +
          '<li>الترجمات: AlQuran Cloud (alquran.cloud)</li>' +
          '<li>الخطوط: Scheherazade New و IBM Plex Sans Arabic (رخصة SIL Open Font)</li>' +
        '</ul>' +
        '<p style="margin-top:10px;font-size:12.5px">' +
        'نص القرآن الكريم من مشروع تنزيل (tanzil.net) — يمكن استخدامه في أي موقع أو تطبيق بشرط ذكر المصدر ' +
        'وربط الموقع tanzil.net، ويجب أن تبقى ملاحظة حقوق النشر هذه مع النص. ' +
        'يرجى متابعة التحديثات على tanzil.net/updates.</p>' +
        '<p style="font-size:12.5px">نص القرآن هنا هو نص تنزيل بالرسم العثماني، ' +
        'وهو نص مُراجع ومُدقّق ومطابق لمصحف المدينة النبوية، وعدد آياته ٦٢٣٦ آية. ' +
        'لذلك يبقى النص صحيحاً كاملاً حتى لو لم تكن تلاوة قارئ معيّن متوفرة.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>صدقة جارية</h2>' +
        '<p>هذا التطبيق صدقة جارية عن <strong>محمد محمود عبد العال محمد</strong> — ' +
        'مجاني بالكامل، بلا إعلانات ولا تبرعات ولا مقابل.</p>' +
        '<p>نسأل الله أن ينفع به، وأن يجعله صدقة جارية له ولمن قرأ فيه.</p>' +
        '<p style="color:var(--ink-faint);font-size:12.5px;margin-top:12px">الإصدار ١٫٠ · ' +
        'النص: ٦٢٣٦ آية · ' + ar(RECITERS.length) + ' قارئ · ' + ar(TAFSIRS.length) + ' تفسير</p>' +
      '</div>';
  }

  /* ---------------- player ---------------- */

  function markPlaying(a) {
    Array.prototype.forEach.call(document.querySelectorAll('.ayah'), function (n) {
      n.classList.toggle('playing', +n.dataset.a === a);
    });
  }

  function updatePlayer() {
    var p = state.playing;
    if (!p) {
      el.player.classList.remove('on');
      document.title = 'المصحف';
      return;
    }
    el.player.classList.add('on');
    el.plTitle.textContent = 'سورة ' + surah(p.s).name + ' · الآية ' + ar(p.a);
    el.plSub.textContent = ar(p.a) + ' / ' + ar(surah(p.s).verses.length);
    el.plReciter.textContent = reciterName(state.reciter);
    setPlayingIcon(!el.audio.paused);
    document.title = 'سورة ' + surah(p.s).name + ' · ' + ar(p.a);
  }

  function setPlayingIcon(isPlaying) {
    el.plIcon.innerHTML = isPlaying
      ? '<rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/>'
      : '<polygon points="7 4 19 12 7 20 7 4" fill="currentColor"/>';
    el.plToggle.setAttribute('aria-label', isPlaying ? 'إيقاف مؤقت' : 'تشغيل');
  }

  function setMediaSession(p) {
    if (!('mediaSession' in navigator)) return;
    var su = surah(p.s);
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: 'سورة ' + su.name + ' · الآية ' + ar(p.a),
        artist: reciterName(state.reciter),
        album: 'المصحف',
        artwork: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      });
      navigator.mediaSession.playbackState = el.audio.paused ? 'paused' : 'playing';
    } catch (e) {}
  }

  var prefetchEl = null;
  function prefetchNext(s, a) {
    var su = surah(s);
    if (a + 1 > su.verses.length) return;
    if (prefetchEl) { try { prefetchEl.removeAttribute('src'); prefetchEl.load(); } catch (e) {} }
    prefetchEl = new Audio();
    prefetchEl.preload = 'auto';
    prefetchEl.src = audioUrl(s, a + 1);
  }

  function playAyah(s, a) {
    var su = surah(s);
    if (a < 1) a = 1;
    if (a > su.verses.length) a = su.verses.length;

    state.playing = { s: s, a: a };
    store.set('last', { s: s, a: a });

    el.audio.src = audioUrl(s, a);
    var pr = el.audio.play();
    if (pr && pr.catch) pr.catch(function () { setPlayingIcon(false); });

    if (state.view === 'read' && state.s === s) markPlaying(a);
    updatePlayer();
    setMediaSession({ s: s, a: a });
    prefetchNext(s, a);
  }

  function stopPlayback() {
    el.audio.pause();
    el.audio.removeAttribute('src');
    try { el.audio.load(); } catch (e) {}
    state.playing = null;
    el.progress.style.width = '0%';
    markPlaying(-1);
    updatePlayer();
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
  }

  function nextAyah() {
    var p = state.playing;
    if (!p) return;
    var su = surah(p.s);
    if (p.a < su.verses.length) playAyah(p.s, p.a + 1);
    else if (p.s < 114) playAyah(p.s + 1, 1);
    else stopPlayback();
  }

  function prevAyah() {
    var p = state.playing;
    if (!p) return;
    if (el.audio.currentTime > 3) { el.audio.currentTime = 0; return; }
    if (p.a > 1) playAyah(p.s, p.a - 1);
    else if (p.s > 1) playAyah(p.s - 1, surah(p.s - 1).verses.length);
  }

  el.audio.addEventListener('ended', nextAyah);
  el.audio.addEventListener('play', function () { setPlayingIcon(true); });
  el.audio.addEventListener('pause', function () { setPlayingIcon(false); });
  el.audio.addEventListener('timeupdate', function () {
    var d = el.audio.duration;
    if (d && isFinite(d)) el.progress.style.width = (el.audio.currentTime / d * 100).toFixed(1) + '%';
  });
  el.audio.addEventListener('error', function () {
    if (!state.playing) return;
    setPlayingIcon(false);
    el.plSub.textContent = 'تعذّر تحميل الصوت — تحقّق من الاتصال';
  });

  el.plToggle.addEventListener('click', function () {
    if (!state.playing) return;
    if (el.audio.paused) el.audio.play(); else el.audio.pause();
  });
  el.plNext.addEventListener('click', nextAyah);
  el.plPrev.addEventListener('click', prevAyah);
  el.plClose.addEventListener('click', stopPlayback);
  el.plReciter.addEventListener('click', function () {
    go('#/listen');
  });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', function () { el.audio.play(); });
      navigator.mediaSession.setActionHandler('pause', function () { el.audio.pause(); });
      navigator.mediaSession.setActionHandler('nexttrack', nextAyah);
      navigator.mediaSession.setActionHandler('previoustrack', prevAyah);
    } catch (e) {}
  }

  /* ---------------- action sheet ---------------- */

  function closeSheet() {
    var b = $('.sheet-backdrop');
    if (b) b.remove();
    state.selected = null;
    Array.prototype.forEach.call(document.querySelectorAll('.ayah.selected'), function (n) {
      n.classList.remove('selected');
    });
  }

  function openSheet(a) {
    closeSheet();
    state.selected = a;
    var node = document.getElementById('a' + a);
    if (node) node.classList.add('selected');
    var marked = isMarked(state.s, a);

    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">سورة ' + esc(surah(state.s).name) + ' · الآية ' + ar(a) + '</div>' +
        '<button class="sheet-btn" type="button" data-sheet="play">' + ICON.play + '<span>تشغيل من هنا</span></button>' +
        '<button class="sheet-btn" type="button" data-sheet="tafsir">' + ICON.tafsir + '<span>التفسير</span></button>' +
        '<button class="sheet-btn" type="button" data-sheet="trans">' + ICON.trans + '<span>الترجمة</span></button>' +
        '<button class="sheet-btn" type="button" data-sheet="mark">' +
          (marked ? ICON.bookmarkOn : ICON.bookmark) +
          '<span>' + (marked ? 'إزالة العلامة' : 'حفظ العلامة') + '</span></button>' +
        '<button class="sheet-btn" type="button" data-sheet="close"><span style="padding-inline-start:32px">إغلاق</span></button>' +
      '</div>';
    document.body.appendChild(back);

    back.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sheet]');
      if (!b) { if (e.target === back) closeSheet(); return; }
      var act = b.dataset.sheet;
      var s = state.s;
      if (act === 'play') { playAyah(s, a); closeSheet(); }
      else if (act === 'tafsir') { closeSheet(); go('#/tafsir/' + s + '/' + a); }
      else if (act === 'trans') { closeSheet(); go('#/trans/' + s + '/' + a); }
      else if (act === 'mark') {
        toggleMark(s, a);
        closeSheet();
        if (state.view === 'marks') renderMarks();
      } else closeSheet();
    });
  }

  /* ---------------- bookmarks ---------------- */

  function isMarked(s, a) {
    return state.marks.some(function (m) { return m.s === s && m.a === a; });
  }
  function toggleMark(s, a) {
    if (isMarked(s, a)) {
      state.marks = state.marks.filter(function (m) { return !(m.s === s && m.a === a); });
    } else {
      state.marks.push({ s: s, a: a, t: Date.now() });
    }
    store.set('marks', state.marks);
  }

  /* ---------------- tafsir & translation ---------------- */

  function verseCard(s, a) {
    return '<div class="verse-card">' +
      '<div class="vc-head">سورة ' + esc(surah(s).name) + ' · الآية ' + ar(a) + '</div>' +
      '<div class="vc-text">' + esc(surah(s).verses[a - 1]) + ' <span class="num">' + ar(a) + '</span></div>' +
      '</div>';
  }

  function renderTafsir(s, a) {
    state.view = 'tafsir';
    setTab('surahs');
    setTopbar({
      title: 'التفسير',
      sub: 'سورة ' + surah(s).name + ' · الآية ' + ar(a),
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }]
    });
    el.view.className = '';

    var pills = TAFSIRS.map(function (t) {
      return '<button class="pill" type="button" data-act="tafsir-ed" data-id="' + t.id + '" aria-pressed="' +
        (t.id === state.tafsir) + '">' + esc(t.name) + '</button>';
    }).join('');

    el.view.innerHTML = '<div class="pill-row">' + pills + '</div>' +
      verseCard(s, a) + '<div class="doc-text" id="doc"><div class="loading">جارٍ تحميل التفسير…</div></div>';

    loadTafsir(s, a);
  }

  function loadTafsir(s, a) {
    var doc = document.getElementById('doc');
    if (!doc) return;
    var id = state.tafsir;
    var key = 'tafsir-' + id + '-' + s + '-' + a;
    doc.innerHTML = '<div class="loading">جارٍ تحميل التفسير…</div>';
    cachedJSON('https://api.quran.com/api/v4/tafsirs/' + id + '/by_ayah/' + s + ':' + a, key)
      .then(function (d) {
        var t = d && d.tafsir && d.tafsir.text ? htmlToText(d.tafsir.text) : '';
        if (!t) throw new Error('empty');
        doc.innerHTML = '<div class="doc-body">' + esc(t).replace(/\n/g, '<br>') + '</div>';
      })
      .catch(function () {
        doc.innerHTML = '<div class="loading">تعذّر تحميل التفسير. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.</div>';
      });
  }

  function renderTrans(s, a) {
    state.view = 'trans';
    setTab('surahs');
    var ed = translationLabel(state.trans);
    setTopbar({
      title: 'الترجمة',
      sub: 'سورة ' + surah(s).name + ' · الآية ' + ar(a),
      actions: [
        { label: 'تغيير اللغة', icon: ICON.trans, onClick: function () { openEditionSheet(); } },
        { label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }
      ]
    });
    el.view.className = '';

    el.view.innerHTML =
      '<button class="edition-btn" type="button" data-act="pick-edition">' +
        '<span class="eb-label">الترجمة</span><span class="eb-name">' + esc(ed) + '</span>' +
        '<span class="eb-change">تغيير</span></button>' +
      verseCard(s, a) + '<div class="doc-text" id="doc"><div class="loading">جارٍ تحميل الترجمة…</div></div>';

    loadTrans(s, a);
  }

  function translationLabel(id) {
    if (state.editions) {
      var e = state.editions.filter(function (x) { return x.identifier === id; })[0];
      if (e) return (LANG_AR[e.language] || e.language) + ' — ' + e.name;
    }
    var fallback = { 'en.sahih': 'الإنجليزية — Saheeh International', 'tr.diyanet': 'التركية — Diyanet' };
    return fallback[id] || id;
  }

  function loadTrans(s, a) {
    var doc = document.getElementById('doc');
    if (!doc) return;
    var id = state.trans;
    doc.innerHTML = '<div class="loading">جارٍ تحميل الترجمة…</div>';
    cachedJSON('https://api.alquran.cloud/v1/ayah/' + s + ':' + a + '/' + id, 'trans-' + id + '-' + s + '-' + a)
      .then(function (d) {
        var t = d && d.data && d.data.text ? String(d.data.text).trim() : '';
        if (!t) throw new Error('empty');
        var lang = d.data.edition && d.data.edition.language ? d.data.edition.language : 'en';
        doc.innerHTML = '<div class="doc-body trans" dir="auto" lang="' + esc(lang) + '">' + esc(t) + '</div>' +
          '<div class="doc-credit">' + esc(d.data.edition.name) + ' · ' + esc(LANG_AR[lang] || lang) + '</div>';
      })
      .catch(function () {
        doc.innerHTML = '<div class="loading">تعذّرت الترجمة. تأكد من الاتصال ثم أعد المحاولة.</div>';
      });
  }

  function openEditionSheet() {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">اختر الترجمة</div>' +
      '<div class="edition-scroll" id="edition-scroll"><div class="loading">جارٍ تحميل اللغات…</div></div>' +
      '</div>';
    document.body.appendChild(back);

    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var b = e.target.closest('[data-ed]');
      if (!b) return;
      state.trans = b.dataset.ed;
      store.set('trans', state.trans);
      back.remove();
      if (state.view === 'trans') renderTrans(state.s, state.a);
    });

    var box = document.getElementById('edition-scroll');
    getEditions().then(function (eds) {
      var byLang = {};
      eds.forEach(function (e) { (byLang[e.language] = byLang[e.language] || []).push(e); });
      var order = Object.keys(byLang).sort(function (x, y) {
        return (LANG_AR[x] || x).localeCompare(LANG_AR[y] || y, 'ar');
      });
      var html = '';
      order.forEach(function (lg) {
        html += '<div class="ed-lang">' + esc(LANG_AR[lg] || lg) + '</div>';
        byLang[lg].forEach(function (e) {
          html += '<button class="ed-row" type="button" data-ed="' + esc(e.identifier) + '" aria-pressed="' +
            (e.identifier === state.trans) + '">' + esc(e.name) + '</button>';
        });
      });
      box.innerHTML = html;
    }).catch(function () {
      box.innerHTML = '<div class="loading">تعذّر تحميل قائمة اللغات.</div>';
    });
  }

  var lastTarget = [1, 1];

  function getEditions() {
    if (state.editions) return Promise.resolve(state.editions);
    return cachedJSON('https://api.alquran.cloud/v1/edition?format=text&type=translation', 'editions')
      .then(function (d) {
        state.editions = (d.data || []).filter(function (e) { return e.language !== 'ar'; });
        return state.editions;
      });
  }

  /* ---------------- routing ---------------- */

  function go(hash) {
    if (location.hash === hash) { route(); return; }
    location.hash = hash;
  }

  function route() {
    var h = location.hash.replace(/^#/, '') || '/surahs';
    var parts = h.split('/').filter(Boolean);

    if (parts[0] === 'read' && parts[1]) {
      var s = parseInt(parts[1], 10);
      if (s >= 1 && s <= 114) {
        var jump = parts[2] === 'a' && parts[3] ? parseInt(parts[3], 10) : 0;
        state.s = s;
        renderRead(jump);
        return;
      }
    }
    if (parts[0] === 'listen') { renderListen(); return; }
    if (parts[0] === 'tafsir' && parts[1] && parts[2]) {
      var ts = parseInt(parts[1], 10), ta = parseInt(parts[2], 10);
      if (ts >= 1 && ts <= 114 && ta >= 1) { state.s = ts; state.a = ta; lastTarget = [ts, ta]; renderTafsir(ts, ta); return; }
    }
    if (parts[0] === 'trans' && parts[1] && parts[2]) {
      var xs = parseInt(parts[1], 10), xa = parseInt(parts[2], 10);
      if (xs >= 1 && xs <= 114 && xa >= 1) { state.s = xs; state.a = xa; lastTarget = [xs, xa]; renderTrans(xs, xa); return; }
    }
    if (parts[0] === 'marks') { renderMarks(); return; }
    if (parts[0] === 'about') { renderAbout(); return; }
    renderSurahs();
  }

  /* ---------------- global events ---------------- */

  el.view.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) {
      var ayah = e.target.closest('.ayah');
      if (ayah && state.view === 'read') openSheet(+ayah.dataset.a);
      return;
    }
    var act = t.dataset.act;

    if (act === 'open') go('#/read/' + t.dataset.s);
    else if (act === 'continue') {
      var l = lastRead();
      if (l) go('#/read/' + l.s + '/a/' + l.a);
    } else if (act === 'goread') go('#/read/' + t.dataset.s + '/a/' + t.dataset.a);
    else if (act === 'playsurah') {
      state.s = +t.dataset.s;
      go('#/read/' + t.dataset.s);
      playAyah(+t.dataset.s, 1);
    } else if (act === 'reciter') {
      state.reciter = t.dataset.id;
      store.set('reciter', state.reciter);
      renderListen();
      if (state.playing) {
        var p = state.playing;
        el.audio.src = audioUrl(p.s, p.a);
        el.audio.play().catch(function () {});
        updatePlayer();
      }
    } else if (act === 'unmark') {
      toggleMark(+t.dataset.s, +t.dataset.a);
      renderMarks();
    } else if (act === 'tafsir-ed') {
      state.tafsir = +t.dataset.id;
      store.set('tafsir', state.tafsir);
      renderTafsir(state.s, state.a);
    } else if (act === 'install') {
      if (deferredInstall) {
        deferredInstall.prompt();
        deferredInstall = null;
      }
    } else if (act === 'pick-edition') {
      openEditionSheet();
    } else if (act === 'font') {
      state.fontSize = +t.dataset.i;
      store.set('fontSize', state.fontSize);
      applyFontSize();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-font button'), function (b) {
        b.setAttribute('aria-pressed', +b.dataset.i === state.fontSize);
      });
    } else if (act === 'theme') {
      state.theme = t.dataset.v;
      store.set('theme', state.theme);
      applyTheme();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-theme button'), function (b) {
        b.setAttribute('aria-pressed', b.dataset.v === state.theme);
      });
    }
  });

  el.tabbar.addEventListener('click', function (e) {
    var b = e.target.closest('.tab');
    if (!b) return;
    var tab = b.dataset.tab;
    if (tab === 'surahs') go('#/surahs');
    else go('#/' + tab);
  });

  window.addEventListener('hashchange', route);

  // remember the verse at the top of the screen while reading
  var saveTimer = null;
  window.addEventListener('scroll', function () {
    if (state.view !== 'read' || !state.s) return;
    if (saveTimer) return;
    saveTimer = setTimeout(function () {
      saveTimer = null;
      var nodes = document.querySelectorAll('.ayah');
      if (!nodes.length) return;
      var current = 1;
      for (var i = 0; i < nodes.length; i++) {
        var r = nodes[i].getBoundingClientRect();
        if (r.top < 140) current = +nodes[i].dataset.a; else break;
      }
      store.set('last', { s: state.s, a: current });
    }, 500);
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
  });

  /* ---------------- boot ---------------- */

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (state.view === 'about') renderAbout();
  });

  function boot(data) {
    state.data = data;
    applyTheme();
    applyFontSize();
    route();
    updatePlayer();

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      var reg = function () { navigator.serviceWorker.register('sw.js').catch(function () {}); };
      if (document.readyState === 'complete') reg();
      else window.addEventListener('load', reg);
    }
  }

  if (window.__QURAN__) {
    boot(window.__QURAN__);
  } else {
    fetch('data/quran.json')
      .then(function (r) { return r.json(); })
      .then(boot)
      .catch(function () {
        el.view.innerHTML = '<div class="empty">تعذّر تحميل نص القرآن.<br>أعد فتح التطبيق.</div>';
      });
  }
})();
