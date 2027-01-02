/* CSS هذا البناء: يُحقن من الحزمة نفسها، فلا يُمسّ styles.css الحيّ
   (ملف مخدوم يحتاج استبدالًا، والاستبدال خطر لا داعي له). */
(function () {
  try {
    var st = document.createElement('style');
    st.id = 'pg219css';

    st.textContent = "\n/* F427b: الأزرار المقفولة تحت الإسكات تبان مقفولة، مش شغالة */\n.adh-toggle[disabled] { opacity: .45; cursor: default; pointer-events: none; filter: grayscale(1); }\n\n/* 363: طبق رقم الآية صار زرًّا — حلقة تركيز مرئية للوحة المفاتيح، وبلا تغيير في شكله بلا تركيز. */\n.m-end:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; border-radius: 50%; }\n.m-end { cursor: pointer; }\n\n/* ---------- المفضلة ---------- */\n.rc-li, .sr-li { display: flex; align-items: center; gap: 2px; }\n.rc-li .reciter-row, .sr-li .surah-row { flex: 1 1 auto; min-width: 0; }\n.rc-li .reciter-row { border-bottom: 0; }\n.sr-li .surah-row { border-bottom: 0; }\n.rc-li, .sr-li { border-bottom: 1px solid var(--line); }\n.rc-li:last-child, .sr-li:last-child { border-bottom: 0; }\n.fav-btn {\n  flex: 0 0 auto; width: 44px; height: 44px; display: grid; place-items: center;\n  border: 0; background: transparent; color: var(--ink-faint); cursor: pointer;\n  border-radius: 12px; padding: 0;\n}\n.fav-btn svg { width: 21px; height: 21px; }\n.fav-btn.on { color: var(--gold); }\n.fav-btn:active { background: var(--paper-2); }\n.rc-favgroup .rc-head span:first-child { color: var(--gold); }\n\n/* ---------- البثّ المباشر ---------- */\n.radio-bar {\n  position: sticky; top: 0; z-index: 5; display: flex; align-items: center; gap: 10px;\n  background: var(--card); border: 1px solid var(--gold-soft); border-radius: 12px;\n  padding: 10px 12px; margin-bottom: 12px;\n}\n.rb-live { font-size: 11.5px; color: #fff; background: var(--accent); border-radius: 7px; padding: 3px 7px; flex: 0 0 auto; }\n.rb-name { flex: 1 1 auto; min-width: 0; font-size: 14.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.rb-stop {\n  flex: 0 0 auto; border: 1px solid var(--line); background: transparent; color: var(--ink);\n  border-radius: 9px; padding: 7px 12px; font-family: var(--ui); font-size: 13.5px; cursor: pointer;\n}\n.radio-list { display: flex; flex-direction: column; }\n.radio-row {\n  display: flex; align-items: center; gap: 10px; width: 100%; padding: 13px 4px;\n  border: 0; border-bottom: 1px solid var(--line); background: transparent;\n  text-align: right; cursor: pointer; font-family: var(--ui); font-size: 15.5px; color: var(--ink);\n}\n.radio-row:last-child { border-bottom: 0; }\n.radio-row .rr-ico { width: 18px; height: 18px; flex: 0 0 auto; color: var(--gold); display: grid; place-items: center; }\n.radio-row .rr-ico svg { width: 18px; height: 18px; }\n.radio-row .rr-name { flex: 1 1 auto; min-width: 0; }\n.radio-row.on { background: var(--paper-2); }\n.radio-row.on .rr-ico { color: var(--accent); }\n";
          /* 421: light-theme contrast (idx gold 3.51 -> 5.11, muted 3.35/3.15 -> 4.92/4.62). --gold is shared with the mushaf frame, so selectors not tokens. */
      st.textContent += 'html[data-theme="light"] .idx-page{color:#856327 !important}html[data-theme="light"] .section-label,html[data-theme="light"] .adh-count,html[data-theme="light"] .adh-part-n{color:#856327 !important}html[data-theme="light"] .idx-page small{color:#666e5e !important}html[data-theme="light"] .tb-sub,html[data-theme="light"] .lt-s,html[data-theme="light"] .adh-src,html[data-theme="light"] .adh-note{color:#666e5e !important}html[data-theme="light"] .tab{color:#666e5e !important}html[data-theme="light"] .adh-count{color:#7d5c24 !important}';
      /* 423: light-theme gold for list numbers (3.30/3.51 -> 5.11). Selectors only; --gold untouched. */
      st.textContent += 'html[data-theme="light"] .surah-no,html[data-theme="light"] .chip .n,html[data-theme="light"] .hs-num,html[data-theme="light"] .lib-n,html[data-theme="light"] .mark-head{color:#856327 !important}';
      /* 424: ward-go white-on-mint 1.36 -> 13.92 in dark; continue-card label 3.79 -> 5.11 in light.
         Scoped: .ward-card .cc-label (ورد اليوم, 12.64) is NOT touched. */
      st.textContent += 'html[data-theme="dark"] .ward-go{color:#0b120e !important}html[data-theme="light"] .continue-card .cc-label{color:#856327 !important}';
st.textContent += "\n.sheet{max-height:calc(100dvh - 24px);overflow-y:auto}\n" +
      /* ٤٢٠: تباين الوضع الغامق. كل رقم هنا مقيس على الحيّ ٤١٧ قبل الإصلاح:
         الفهرس — التبويبات غير المحددة ٢٫٥٣ · «صفحة» ٣٫٧٦ · شريط الرأس ٤٫١٠ ·
         رقم الصفحة و«· النصف» ٤٫٤٨.
         المكتبة #/adhkar — كروت ورق ‎#fffdf7‎ جوّه شاشة غامقة · «المساء» ٢٫٠٥ ·
         سورة/تخريج ٤٫٤٨ و٤٫١٠ · عنوان الزخرفة ١٫٠٥.
         الورق للمصحف، الغامق للواجهة. تُحقن من الحزمة؛ styles.css الحيّ لا يُلمس. */
      'html[data-theme="dark"] .idx .seg button[aria-pressed="false"]{color:#8a9a90 !important}' +
      '.idx-page small{font-size:11px !important}' +
      'html[data-theme="dark"] .idx-page small{color:#8a9a90 !important}' +
      'html[data-theme="dark"] .idx-band span{color:#8a9a90 !important}' +
      'html[data-theme="dark"] .idx-page,html[data-theme="dark"] .idx-half{color:#ad8231 !important}' +
      'html[data-theme="dark"] .reading:has(.idx.adh){background:#0e1512 !important}' +
      'html[data-theme="dark"] .idx.adh{color:#e9e5d8 !important}' +
      'html[data-theme="dark"] .idx.adh .search input{background:#171e1a !important;color:#e9e5d8 !important;border-color:#3a4a41 !important}' +
      'html[data-theme="dark"] .lib-tile{background:#171e1a !important;border-color:#3a4a41 !important}' +
      'html[data-theme="dark"] .lib-tile .lt-t{color:#e9e5d8 !important}' +
      'html[data-theme="dark"] .lib-tile .lt-s{color:#a3b1a9 !important}' +
      'html[data-theme="dark"] .adh-seg{background:#171e1a !important;border-color:#3a4a41 !important}' +
      'html[data-theme="dark"] .adh-seg button{background:transparent !important;color:#a3b1a9 !important}' +
      'html[data-theme="dark"] .adh-seg button[aria-pressed="true"],html[data-theme="dark"] .adh-seg button.on{background:#8ff0c2 !important;color:#0b120e !important}' +
      'html[data-theme="dark"] .adh-card{background:#171e1a !important;border-color:#3a4a41 !important}' +
      'html[data-theme="dark"] .adh-card .adh-text{color:#e9e5d8 !important}' +
      'html[data-theme="dark"] .adh-card .adh-src{color:#a3b1a9 !important}' +
      'html[data-theme="dark"] .adh-card .adh-foot{border-color:#2a352e !important}' +
      'html[data-theme="dark"] .adh-card .adh-count{background:#202a24 !important;color:#c9a961 !important;border-color:#3a4a41 !important}' +
      'html[data-theme="dark"] .idx.adh .m-carte{color:#c9a961 !important}' +
      'html[data-theme="dark"] .idx.adh .adh-part-n{color:#ad8231 !important}' +
      'html[data-theme="dark"] .idx.adh .adh-note{color:#8a9a90 !important}' +
      'html[data-theme="dark"] .idx.adh .m-rnd,html[data-theme="dark"] .idx.adh .m-word{color:#16332a !important}' +

      /* ٤١٩ز: زر «تنزيل السور» العائم كان يجلس على شريط المشغّل فيقفل
         «إيقاف» و«الآية التالية» (قِيس بـelementFromPoint). يعلو بارتفاع
         المشغّل نفسه؛ وحين يُطوى --player-h صفر فيبقى مكانه. */
      'body.dl-fab-on #dl-fab{bottom:calc(76px + var(--player-h,0px)) !important}' +

      /* ٤١٩و: شريط المشغّل في الغامق كان حبرًا غامقًا على غامق (١٫٣١:١):
         `--cream` في الغامق = #0e1512 و`#player` = #16302a، والعنوان والأيقونات
         بلون `var(--cream)`. تُثبَّت على الورق في الشريط وحده. */
      'html[data-theme="dark"] #player .pl-title,' +
      'html[data-theme="dark"] #player .pl-btn{color:#f7f1e1 !important}' +
      'html[data-theme="dark"] #player .pl-sub{color:rgba(247,241,225,.78) !important}' +
      'html[data-theme="dark"] #player .pl-sub button{color:#d8b566 !important}' +
      'html[data-theme="dark"] #player .pl-btn.on{color:#d8b566 !important}' +
      'html[data-theme="dark"] #player .pl-btn.primary{color:#16332a !important}' +
      'html[data-theme="dark"] #pl-rep-note{color:#d8b566 !important}' +

      /* ٤١٩ه: الصفحة ورق في الوضعين. كان `.m-frame` في الغامق بتدرّج تركوازي
         (#1d8f92) وزخرفة الإطار المطبوعة بشفافية ٠٫٧٥، فيلفّ الصفحة شريط
         تركوازي (قِيس: ٢١٢١٥ بكسل تركوازي في الغامق مقابل ١٨٧ في الفاتح). */
      'html[data-theme="dark"] .pg-wrap .m-frame{background:#f8f5ed !important}' +
      'html[data-theme="dark"] .m-bord{opacity:1 !important}' +

      'html[data-theme="dark"] #dl-wrap{background:#0e1512 !important;color:#e9e5d8 !important}\n' +
      'html[data-theme="dark"] #dl-wrap .sheet,html[data-theme="dark"] #dl-wrap .card{background:#171e1a !important;color:#e9e5d8 !important}\n' +
      'html[data-theme="dark"] #dl-wrap .row,html[data-theme="dark"] #dl-wrap .dl-row{border-color:#26302a !important}\n';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();


/* ============================================================
   المصحف — app
   Quran text: Tanzil Project (tanzil.net), Uthmani script.
   Audio: mp3quran.net, one file per surah. Word timings: Voltaro Studio, CC-BY 4.0.
   No ads, no tracking, no accounts. The only network calls are the recitation
   audio from mp3quran, and — when the reader asks for them — tafsir, translation
   and word timings from Quran.com and AlQuran Cloud.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); };
  function arCountPhrase(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return ar(n) + ' ' + (n >= 3 && n <= 10 ? few : many);
  }

  var pad3 = function (n) { return String(n).padStart(3, '0'); };
  // a fetched text carries Latin digits; the page prints Arabic-Indic ones
  var arDigits = function (t) { return String(t == null ? '' : t).replace(/[0-9]/g, function (d) { return AR[+d]; }); };
  // أي رقم لاتيني في نصوص المكتبة (تخريج، أرقام أحاديث، صفحات) يُعرض بالأرقام العربية
  function arabizeDigits(root) {
    if (!root || !document.createTreeWalker) return;
    try {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
      while ((n = w.nextNode())) {
        if (!/[0-9]/.test(n.nodeValue)) continue;
        // ما وُسم data-latin لا يُعرَّب: أسماء الملفّات والبصمات تبقى لاتينية
        var pe = n.parentElement;
        if (pe && pe.closest && pe.closest('[data-latin]')) continue;
        list.push(n);
      }
      for (var i = 0; i < list.length; i++) list[i].nodeValue = arDigits(list[i].nodeValue);
    } catch (e) {}
  }

  var RECITERS = [
    { id: 'Ibrahim_Akhdar_32kbps', slug: 'ibrahim-akhdar', folder: 'https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/', name: 'إبراهيم الأخضر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'MaherAlMuaiqly128kbps', slug: 'maher-muaiqly-mujawwad', folder: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r3/', name: 'ماهر المعيقلي', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'Mohammad_al_Tablaway_128kbps', slug: 'tablawi', folder: 'https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/', name: 'محمد محمود الطبلاوي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Muhammad_Ayyoub_128kbps', slug: 'ayyub', folder: 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/', name: 'محمد أيوب', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Minshawy_Murattal_128kbps', slug: 'minshawi', folder: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/', name: 'محمد صديق المنشاوي (مرتّل)', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Husary_128kbps_Mujawwad', slug: 'mahmoud-husary-mujawwad', folder: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r2/', name: 'محمود خليل الحصري (مجوّد)', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'Husary_128kbps', slug: 'husary', folder: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/', name: 'محمود خليل الحصري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mahmoud_ali_al_banna_32kbps', slug: 'mahmoud-banna-mujawwad', folder: 'https://cdn.mp3quran.net/audio/mahmoud-banna/r2/', name: 'محمود علي البنا', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'Alafasy_128kbps', slug: 'alafasy', folder: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/', name: 'مشاري راشد العفاسي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Mustafa_Ismail_48kbps', slug: 'mustafa-ismail-mujawwad', folder: 'https://cdn.mp3quran.net/audio/mustafa-ismail/r2/', name: 'مصطفى إسماعيل', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps', slug: 'khalid-qahtani', folder: 'https://cdn.mp3quran.net/audio/khalid-qahtani/r1/', name: 'خالد القحطاني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Ghamadi_40kbps', slug: 'ghamdi', folder: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/', name: 'سعد الغامدي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Saood_ash-Shuraym_128kbps', slug: 'shuraim', folder: 'https://cdn.mp3quran.net/audio/saud-shuraim/r1/', name: 'سعود الشريم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abu_Bakr_Ash-Shaatree_128kbps', slug: 'shatri', folder: 'https://cdn.mp3quran.net/audio/abubakr-shatri/r1/', name: 'أبو بكر الشاطري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Salah_Al_Budair_128kbps', slug: 'salah-budair', folder: 'https://cdn.mp3quran.net/audio/salah-budair/r1/', name: 'صلاح البدير', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdul_Basit_Murattal_192kbps', slug: 'abdulbasit', folder: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/', name: 'عبد الباسط عبد الصمد (مرتّل)', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdul_Basit_Mujawwad_128kbps', slug: 'abdulbasit-abdulsamad-mujawwad', folder: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/', name: 'عبد الباسط عبد الصمد (مجوّد)', riwayah: 'حفص عن عاصم', g: 'j' },
    // محمد رفعت: ٣١ سورة فقط على mp3quran (رقم ٢٤١، حفص مرتل)، والقائمة من عندهم لا من عندنا
    { id: 'muhammad-refaat', slug: '', folder: 'https://cdn.mp3quran.net/audio/muhammad-refaat/r1/', name: 'محمد رفعت', riwayah: 'حفص عن عاصم', g: 'm',
      surahs: [1,10,11,12,17,18,19,20,48,54,55,56,69,72,73,75,76,77,78,79,81,82,83,85,86,87,88,89,96,98,100] },
    { id: 'Abdurrahmaan_As-Sudais_192kbps', slug: 'sudais', folder: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/', name: 'عبد الرحمن السديس', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdullah_Matroud_128kbps', slug: 'abdullah-matrood', folder: 'https://cdn.mp3quran.net/audio/abdullah-matrood/r1/', name: 'عبد الله المطرود', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps', slug: 'juhani', folder: 'https://cdn.mp3quran.net/audio/abdullah-juhani/r1/', name: 'عبد الله عواد الجهني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Muhsin_Al_Qasim_192kbps', slug: 'abdulmohsen-qasim', folder: 'https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/', name: 'عبدالمحسن القاسم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Hudhaify_128kbps', slug: 'ali-hudhaifi', folder: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/', name: 'علي بن عبد الرحمن الحذيفي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Ali_Jaber_64kbps', slug: 'ali-jaber', folder: 'https://cdn.mp3quran.net/audio/ali-jaber/r1/', name: 'علي جابر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Fares_Abbad_64kbps', slug: 'fares-abbad', folder: 'https://cdn.mp3quran.net/audio/fares-abbad/r1/', name: 'فارس عباد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Nasser_Alqatami_128kbps', slug: 'qatami', folder: 'https://cdn.mp3quran.net/audio/nasser-qatami/r1/', name: 'ناصر القطامي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Hani_Rifai_192kbps', slug: 'hani-rifai', folder: 'https://cdn.mp3quran.net/audio/hani-rifai/r1/', name: 'هاني الرفاعي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Yasser_Ad-Dussary_128kbps', slug: 'yasser-dosari', folder: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/', name: 'ياسر الدوسري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'akram-alaqmi-r1', slug: 'akram-alaqmi', folder: 'https://cdn.mp3quran.net/audio/akram-alaqmi/r1/', name: 'أكرم العلاقمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'maher-muaiqly-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/', name: 'ماهر المعيقلي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-tablawi-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-tablawi/r2/', name: 'محمد الطبلاوي (مجوّد)', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'muhammad-luhaidan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/', name: 'محمد اللحيدان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-muhaisni-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-muhaisni/r1/', name: 'محمد المحيسني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-ayyub-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r2/', name: 'محمد أيوب (تلاوة مميزة)', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-shah-r1', slug: 'muhammad-shah', folder: 'https://cdn.mp3quran.net/audio/muhammad-shah/r1/', name: 'محمد صالح عالم شاه', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-jibreel-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/', name: 'محمد جبريل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-minshawi-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r2/', name: 'محمد صديق المنشاوي (مجوّد)', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'muhammad-abdulkareem-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r2/', name: 'محمد عبدالكريم — ورش عن نافع من طريق أبي بكر الأصبهاني', riwayah: 'ورش عن نافع من طريق أبي بكر الأصبهاني', g: 'o' },
    { id: 'muhammad-abdulkareem-r1', slug: 'muhammad-abdulkareem', folder: 'https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/', name: 'محمد عبدالكريم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-abdullah-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-abdullah/r2/', name: 'محمد عبدالحكيم سعيد العبدالله — الدوري عن الكسائي', riwayah: 'الدوري عن الكسائي', g: 'o' },
    { id: 'muhammad-abdullah-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-abdullah/r1/', name: 'محمد عبدالحكيم سعيد العبدالله — البزي وقنبل عن ابن كثير', riwayah: 'البزي وقنبل عن ابن كثير', g: 'o' },
    { id: 'mahmoud-husary-r5', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r5/', name: 'محمود خليل الحصري — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'mahmoud-husary-r4', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r4/', name: 'محمود خليل الحصري — الدوري عن أبي عمرو', riwayah: 'الدوري عن أبي عمرو', g: 'o' },
    { id: 'mahmoud-husary-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r3/', name: 'محمود خليل الحصري — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'idrees-abkar-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/idrees-abkar/r1/', name: 'إدريس أبكر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mahmoud-banna-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-banna/r1/', name: 'محمود علي البنا', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mustafa-ismail-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mustafa-ismail/r1/', name: 'مصطفى إسماعيل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mustafa-lahouni-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mustafa-lahouni/r1/', name: 'مصطفى اللاهوني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mustafa-azzawi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mustafa-azzawi/r1/', name: 'مصطفى رعد العزاوي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muftah-saltani-r5', slug: null, folder: 'https://cdn.mp3quran.net/audio/muftah-saltani/r5/', name: 'مفتاح السلطني — ابن ذكوان عن ابن عامر', riwayah: 'ابن ذكوان عن ابن عامر', g: 'o' },
    { id: 'muftah-saltani-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/muftah-saltani/r3/', name: 'مفتاح السلطني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muftah-saltani-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/muftah-saltani/r2/', name: 'مفتاح السلطني — الدوري عن الكسائي', riwayah: 'الدوري عن الكسائي', g: 'o' },
    { id: 'muftah-saltani-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muftah-saltani/r1/', name: 'مفتاح السلطني — الدوري عن أبي عمرو', riwayah: 'الدوري عن أبي عمرو', g: 'o' },
    { id: 'zain-ahmad-r1', slug: 'zain-ahmad', folder: 'https://cdn.mp3quran.net/audio/zain-ahmad/r1/', name: 'الزين محمد أحمد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-saayed-r1', slug: 'muhammad-saayed-warsh', folder: 'https://cdn.mp3quran.net/audio/muhammad-saayed/r1/', name: 'محمد سايد — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'abdulelah-aoun-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulelah-aoun/r1/', name: 'عبدالإله بن عون', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'noreen-siddiq-r1', slug: 'noreen-siddiq-duri', folder: 'https://cdn.mp3quran.net/audio/noreen-siddiq/r1/', name: 'نورين محمد صديق — الدوري عن أبي عمرو', riwayah: 'الدوري عن أبي عمرو', g: 'o' },
    { id: 'majed-zamil-r1', slug: 'majed-zamil', folder: 'https://cdn.mp3quran.net/audio/majed-zamil/r1/', name: 'ماجد الزامل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'yassen-jazairi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yassen-jazairi/r1/', name: 'القارئ ياسين — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'maher-shakhashiro-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/maher-shakhashiro/r1/', name: 'ماهر شخاشيرو', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mahmoud-sheimy-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-sheimy/r1/', name: 'محمود الشيمي — الدوري عن الكسائي', riwayah: 'الدوري عن الكسائي', g: 'o' },
    { id: 'yasser-salama-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yasser-salama/r1/', name: 'ياسر سلامة', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'khalid-mohanna-r1', slug: 'khalid-mohanna', folder: 'https://cdn.mp3quran.net/audio/khalid-mohanna/r1/', name: 'خالد المهنا', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'laayoun-kouchi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/', name: 'العيون الكوشي — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'adel-kalbani-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/adel-kalbani/r1/', name: 'عادل الكلباني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'musa-bilal-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/musa-bilal/r1/', name: 'موسى بلال', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hatem-waer-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/hatem-waer/r1/', name: 'حاتم فريد الواعر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-jormy-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ibrahim-jormy/r1/', name: 'إبراهيم الجرمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mahmoud-rifai-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-rifai/r1/', name: 'محمود الرفاعي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'tawfeeq-sayegh-r1', slug: 'tawfeeq-sayegh', folder: 'https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/', name: 'توفيق الصايغ', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-dosari-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/ibrahim-dosari/r2/', name: 'إبراهيم الدوسري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-dosari-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ibrahim-dosari/r1/', name: 'إبراهيم الدوسري — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'jamal-abdullah-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/jamal-abdullah/r1/', name: 'جمال شاكر عبدالله', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'jamaan-osaimi-r1', slug: 'jamaan-osaimi', folder: 'https://cdn.mp3quran.net/audio/jamaan-osaimi/r1/', name: 'جمعان العصيمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'yousef-ahmad-r1', slug: 'yousef-ahmad', folder: 'https://cdn.mp3quran.net/audio/yousef-ahmad/r1/', name: 'يوسف بن نوح أحمد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'moeedh-harthi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/moeedh-harthi/r1/', name: 'معيض الحارثي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-shareef-r1', slug: 'muhammad-shareef', folder: 'https://cdn.mp3quran.net/audio/muhammad-shareef/r1/', name: 'محمد رشاد الشريف', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'khalid-jalil-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/khalid-jalil/r1/', name: 'خالد الجليل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-tarabulsi-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r2/', name: 'أحمد الطرابلسي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-tarabulsi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r1/', name: 'أحمد الطرابلسي — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'abdullah-kandari-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-kandari/r1/', name: 'عبدالله الكندري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-amer-r1', slug: 'ahmad-amer', folder: 'https://cdn.mp3quran.net/audio/ahmad-amer/r1/', name: 'أحمد عامر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-khan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-khan/r1/', name: 'محمد عثمان خان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'dokali-alim-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/dokali-alim/r1/', name: 'الدوكالي محمد العالم — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'fateh-zubair-r1', slug: 'fateh-zubair-duri', folder: 'https://cdn.mp3quran.net/audio/fateh-zubair/r1/', name: 'الفاتح محمد الزبير — الدوري عن أبي عمرو', riwayah: 'الدوري عن أبي عمرو', g: 'o' },
    { id: 'abdullah-qarafi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-qarafi/r1/', name: 'عبدالله القرافي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulbadi-ghailan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulbadi-ghailan/r1/', name: 'عبدالبديع غيلان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-burhaji-r1', slug: 'muhammad-burhaji', folder: 'https://cdn.mp3quran.net/audio/muhammad-burhaji/r1/', name: 'محمد برهجي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'yousef-aidarous-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yousef-aidarous/r1/', name: 'يوسف العيدروس (تلاوة مميزة)', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hassan-daghriri-r1', slug: 'hassan-daghriri', folder: 'https://cdn.mp3quran.net/audio/hassan-daghriri/r1/', name: 'حسن الدغريري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-faqih-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-faqih/r1/', name: 'محمد الفقيه', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'junaid-abdullah-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/junaid-abdullah/r1/', name: 'جنيد آدم عبدالله', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'khalid-ziyadi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/khalid-ziyadi/r1/', name: 'خالد الزيادي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-shahri-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ibrahim-shahri/r1/', name: 'إبراهيم الشهري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulrahman-badr-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulrahman-badr/r1/', name: 'عبدالرحمن بن عبدالرزاق البدر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'alijon-hamdan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/alijon-hamdan/r1/', name: 'عليجان قوري حمدان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-zubaidi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-zubaidi/r1/', name: 'محمد الزبيدي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdelmoujib-benkirane-r1', slug: 'abdelmoujib-benkirane-warsh', folder: 'https://cdn.mp3quran.net/audio/abdelmoujib-benkirane/r1/', name: 'عبد المجيب بنكيران — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'tareq-daawob-r1', slug: 'tareq-daawob-qalun', folder: 'https://cdn.mp3quran.net/audio/tareq-daawob/r1/', name: 'طارق عبدالغني دعوب — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'asim-luhaidan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/asim-luhaidan/r1/', name: 'عاصم اللحيدان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mahmoud-harfoush-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-harfoush/r1/', name: 'محمود حرفوش', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mustapha-gharbi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mustapha-gharbi/r1/', name: 'مصطفى غربي — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'nour-al-din-al-maslati-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/nour-al-din-al-maslati/r1/', name: 'نور الدين المسلاتي — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'bandar-baleela-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/bandar-baleela/r1/', name: 'بندر بليله', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'wadee-yamani-r1', slug: 'wadee-yamani', folder: 'https://cdn.mp3quran.net/audio/wadee-yamani/r1/', name: 'وديع اليمني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'khalid-abdulkafi-r1', slug: 'khalid-abdulkafi', folder: 'https://cdn.mp3quran.net/audio/khalid-abdulkafi/r1/', name: 'خالد عبدالكافي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'raad-kurdi-r1', slug: 'raad-kurdi', folder: 'https://cdn.mp3quran.net/audio/raad-kurdi/r1/', name: 'رعد محمد الكردي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulrahman-oosi-r1', slug: 'abdulrahman-oosi', folder: 'https://cdn.mp3quran.net/audio/abdulrahman-oosi/r1/', name: 'عبدالرحمن العوسي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-khalil-r1', slug: 'muhammad-khalil', folder: 'https://cdn.mp3quran.net/audio/muhammad-khalil/r1/', name: 'محمد خليل القارئ', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'rami-duais-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/rami-duais/r1/', name: 'رامي الدعيس', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulrahman-majed-r1', slug: 'abdulrahman-majed', folder: 'https://cdn.mp3quran.net/audio/abdulrahman-majed/r1/', name: 'عبدالرحمن الماجد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'marwan-akri-r1', slug: 'marwan-akri-qalun', folder: 'https://cdn.mp3quran.net/audio/marwan-akri/r1/', name: 'مروان العكري — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'khalifa-tunaiji-r1', slug: 'khalifa-tunaiji', folder: 'https://cdn.mp3quran.net/audio/khalifa-tunaiji/r1/', name: 'خليفة الطنيجي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-mousa-r1', slug: 'abdullah-mousa', folder: 'https://cdn.mp3quran.net/audio/abdullah-mousa/r1/', name: 'عبدالله الموسى', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-khalaf-r1', slug: 'abdullah-khalaf', folder: 'https://cdn.mp3quran.net/audio/abdullah-khalaf/r1/', name: 'عبدالله الخلف', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mansour-salimi-r1', slug: 'mansour-salimi', folder: 'https://cdn.mp3quran.net/audio/mansour-salimi/r1/', name: 'منصور السالمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'nasser-asfour-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/nasser-asfour/r1/', name: 'ناصر العصفور', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'dawood-hamza-r1', slug: 'dawood-hamza', folder: 'https://cdn.mp3quran.net/audio/dawood-hamza/r1/', name: 'داود حمزة', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-bukhait-r1', slug: 'muhammad-bukhait', folder: 'https://cdn.mp3quran.net/audio/muhammad-bukhait/r1/', name: 'محمد البخيت', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'nasser-majed-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/nasser-majed/r1/', name: 'ناصر الماجد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-suwailem-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-suwailem/r1/', name: 'أحمد السويلم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'badr-turki-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/badr-turki/r1/', name: 'بدر التركي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-shaheen-r1', slug: 'ahmad-shaheen', folder: 'https://cdn.mp3quran.net/audio/ahmad-shaheen/r1/', name: 'أحمد خليل شاهين', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saad-muqrin-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/saad-muqrin/r1/', name: 'سعد المقرن', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-nufais-r1', slug: 'ahmad-nufais', folder: 'https://cdn.mp3quran.net/audio/ahmad-nufais/r1/', name: 'أحمد النفيس', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'omar-duraiwiz-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/omar-duraiwiz/r1/', name: 'عمر الدريويز', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-deeban-r7', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r7/', name: 'أحمد ديبان — ورش عن نافع من طريق الأزرق', riwayah: 'ورش عن نافع من طريق الأزرق', g: 'o' },
    { id: 'ahmad-deeban-r6', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r6/', name: 'أحمد ديبان — الدوري عن أبي عمرو', riwayah: 'الدوري عن أبي عمرو', g: 'o' },
    { id: 'ahmad-deeban-r5', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r5/', name: 'أحمد ديبان — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'ahmad-deeban-r4', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r4/', name: 'أحمد ديبان — البزي عن ابن كثير', riwayah: 'البزي عن ابن كثير', g: 'o' },
    { id: 'ahmad-deeban-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r3/', name: 'أحمد ديبان — قنبل عن ابن كثير', riwayah: 'قنبل عن ابن كثير', g: 'o' },
    { id: 'ahmad-deeban-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r2/', name: 'أحمد ديبان — شعبة عن عاصم', riwayah: 'شعبة عن عاصم', g: 'o' },
    { id: 'ahmad-deeban-r1', slug: 'ahmad-deeban', folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r1/', name: 'أحمد ديبان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-kamel-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-kamel/r1/', name: 'عبدالله كامل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'peshawa-kurdi-r1', slug: 'peshawa-kurdi', folder: 'https://cdn.mp3quran.net/audio/peshawa-kurdi/r1/', name: 'بيشهوا قادر الكردي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'rachid-belalia-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/rachid-belalia/r1/', name: 'رشيد بلعالية — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'nadhir-maliki-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/nadhir-maliki/r1/', name: 'نذير المالكي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'okasha-kameny-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/okasha-kameny/r2/', name: 'عكاشة كميني — البزي عن ابن كثير', riwayah: 'البزي عن ابن كثير', g: 'o' },
    { id: 'haitham-dukhain-r1', slug: 'haitham-dukhain', folder: 'https://cdn.mp3quran.net/audio/haitham-dukhain/r1/', name: 'هيثم الدخين (تلاوة مميزة)', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-abusnaina-r1', slug: 'muhammad-abusnaina-qalun', folder: 'https://cdn.mp3quran.net/audio/muhammad-abusnaina/r1/', name: 'محمد أبو سنينة — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'muhammad-qeniwa-r1', slug: 'muhammad-qeniwa-qalun', folder: 'https://cdn.mp3quran.net/audio/muhammad-qeniwa/r1/', name: 'محمد الأمين قنيوة — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'mahmoud-abdulhakam-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mahmoud-abdulhakam/r1/', name: 'محمود عبدالحكم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-masarawi-r1', slug: 'ahmad-masarawi', folder: 'https://cdn.mp3quran.net/audio/ahmad-masarawi/r1/', name: 'أحمد عيسى المعصراوي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-kshidan-r1', slug: 'ibrahim-kshidan-qalun', folder: 'https://cdn.mp3quran.net/audio/ibrahim-kshidan/r1/', name: 'إبراهيم كشيدان — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'hashim-abudalal-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/hashim-abudalal/r1/', name: 'هاشم أبو دلال', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'fouad-khamiri-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/fouad-khamiri/r1/', name: 'فؤاد الخامري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'sayed-hashemi-r1', slug: 'sayed-hashemi', folder: 'https://cdn.mp3quran.net/audio/sayed-hashemi/r1/', name: 'سيد أحمد هاشمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'khalid-mohammadi-r1', slug: 'khalid-mohammadi', folder: 'https://cdn.mp3quran.net/audio/khalid-mohammadi/r1/', name: 'خالد كريم محمدي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'malallah-jaber-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/malallah-jaber/r1/', name: 'مال الله عبدالرحمن الجابر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hassan-saleh-r1', slug: 'hassan-saleh', folder: 'https://cdn.mp3quran.net/audio/hassan-saleh/r1/', name: 'حسن صالح', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulrahman-shahat-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulrahman-shahat/r1/', name: 'عبدالرحمن الشحات', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'issa-sanankoua-r1', slug: 'issa-sanankoua', folder: 'https://cdn.mp3quran.net/audio/issa-sanankoua/r1/', name: 'عيسى عمر سناكو', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saleh-quraishi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/saleh-quraishi/r1/', name: 'صالح القريشي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-asiri-r1', slug: 'ibrahim-asiri', folder: 'https://cdn.mp3quran.net/audio/ibrahim-asiri/r1/', name: 'إبراهيم العسيري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'faisal-hajri-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/faisal-hajri/r1/', name: 'فيصل الهاجري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'anas-emadi-r1', slug: 'anas-emadi', folder: 'https://cdn.mp3quran.net/audio/anas-emadi/r1/', name: 'أنس العمادي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulkareem-hazmi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulkareem-hazmi/r1/', name: 'عبدالكريم الحازمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'sahl-yassin-r1', slug: 'sahl-yassin', folder: 'https://cdn.mp3quran.net/audio/sahl-yassin/r1/', name: 'سهل ياسين', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'zaki-daghistani-r1', slug: 'zaki-daghistani', folder: 'https://cdn.mp3quran.net/audio/zaki-daghistani/r1/', name: 'زكي داغستاني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'sayed-ramadan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/sayed-ramadan/r1/', name: 'سيد رمضان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'shirzad-taher-r1', slug: 'shirzad-taher', folder: 'https://cdn.mp3quran.net/audio/shirzad-taher/r1/', name: 'شيرزاد عبدالرحمن طاهر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saber-abdulhakam-r10', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r10/', name: 'صابر عبدالحكم — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'saber-abdulhakam-r9', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r9/', name: 'صابر عبدالحكم — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'saber-abdulhakam-r8', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r8/', name: 'صابر عبدالحكم — برواية الدوري عن أبي عمرو', riwayah: 'برواية الدوري عن أبي عمرو', g: 'o' },
    { id: 'saber-abdulhakam-r7', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r7/', name: 'صابر عبدالحكم — شعبة عن عاصم', riwayah: 'شعبة عن عاصم', g: 'o' },
    { id: 'saber-abdulhakam-r5', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r5/', name: 'صابر عبدالحكم (مجوّد)', riwayah: 'حفص عن عاصم', g: 'j' },
    { id: 'saber-abdulhakam-r4', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r4/', name: 'صابر عبدالحكم — الدوري عن أبي عمرو (التوسط)', riwayah: 'الدوري عن أبي عمرو (التوسط)', g: 'o' },
    { id: 'saber-abdulhakam-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r3/', name: 'صابر عبدالحكم — قالون عن نافع (بالقصر مع السكون)', riwayah: 'قالون عن نافع (بالقصر مع السكون)', g: 'o' },
    { id: 'saber-abdulhakam-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r2/', name: 'صابر عبدالحكم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saber-abdulhakam-r1', slug: 'saber-abdulhakam', folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r1/', name: 'صابر عبدالحكم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saleh-sahood-r1', slug: 'saleh-sahood', folder: 'https://cdn.mp3quran.net/audio/saleh-sahood/r1/', name: 'صالح الصاهود', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saleh-habdan-r1', slug: 'saleh-habdan', folder: 'https://cdn.mp3quran.net/audio/saleh-habdan/r1/', name: 'صالح الهبدان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'salah-hashim-r1', slug: 'salah-hashim', folder: 'https://cdn.mp3quran.net/audio/salah-hashim/r1/', name: 'صلاح الهاشم', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'salah-bukhatir-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/salah-bukhatir/r1/', name: 'صلاح بو خاطر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'mukhtar-haj-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/mukhtar-haj/r1/', name: 'مختار الحاج', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'adel-rayyan-r1', slug: 'adel-rayyan', folder: 'https://cdn.mp3quran.net/audio/adel-rayyan/r1/', name: 'عادل ريان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulbari-thubaiti-r1', slug: 'abdulbari-thubaiti', folder: 'https://cdn.mp3quran.net/audio/abdulbari-thubaiti/r1/', name: 'عبدالبارئ الثبيتي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-ajmi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/', name: 'أحمد بن علي العجمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulbari-muhammad-r1', slug: 'abdulbari-muhammad', folder: 'https://cdn.mp3quran.net/audio/abdulbari-muhammad/r1/', name: 'عبدالبارئ محمد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulbasit-abdulsamad-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r2/', name: 'عبدالباسط عبدالصمد — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'abdulaziz-ahmad-r1', slug: 'abdulaziz-ahmad', folder: 'https://cdn.mp3quran.net/audio/abdulaziz-ahmad/r1/', name: 'عبدالعزيز الأحمد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulaziz-zahrani-r1', slug: 'abdulaziz-zahrani', folder: 'https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/', name: 'عبدالعزيز الزهراني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-buaijan-r1', slug: 'abdullah-buaijan', folder: 'https://cdn.mp3quran.net/audio/abdullah-buaijan/r1/', name: 'عبدالله البعيجان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-hawashi-r1', slug: 'ahmad-hawashi', folder: 'https://cdn.mp3quran.net/audio/ahmad-hawashi/r1/', name: 'أحمد الحواشي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-basfar-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-basfar/r1/', name: 'عبدالله بصفر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-khayyat-r1', slug: 'abdullah-khayyat', folder: 'https://cdn.mp3quran.net/audio/abdullah-khayyat/r1/', name: 'عبدالله خياط', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-ghailan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-ghailan/r1/', name: 'عبدالله غيلان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulrasheed-sufi-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/', name: 'عبدالرشيد صوفي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulrasheed-sufi-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r2/', name: 'عبدالرشيد صوفي — السوسي عن أبي عمرو', riwayah: 'السوسي عن أبي عمرو', g: 'o' },
    { id: 'abdulrasheed-sufi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r1/', name: 'عبدالرشيد صوفي — خلف عن حمزة', riwayah: 'خلف عن حمزة', g: 'o' },
    { id: 'abdulmohsen-harthi-r1', slug: 'abdulmohsen-harthi', folder: 'https://cdn.mp3quran.net/audio/abdulmohsen-harthi/r1/', name: 'عبدالمحسن الحارثي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulmohsen-obaikan-r1', slug: 'abdulmohsen-obaikan', folder: 'https://cdn.mp3quran.net/audio/abdulmohsen-obaikan/r1/', name: 'عبدالمحسن العبيكان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulhadi-kanakeri-r1', slug: 'abdulhadi-kanakeri', folder: 'https://cdn.mp3quran.net/audio/abdulhadi-kanakeri/r1/', name: 'عبدالهادي أحمد كناكري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulwadood-haneef-r1', slug: 'abdulwadood-haneef', folder: 'https://cdn.mp3quran.net/audio/abdulwadood-haneef/r1/', name: 'عبدالودود حنيف', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulwali-arkani-r1', slug: 'abdulwali-arkani', folder: 'https://cdn.mp3quran.net/audio/abdulwali-arkani/r1/', name: 'عبدالولي الأركاني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ali-hudhaifi-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r3/', name: 'علي بن عبدالرحمن الحذيفي — شعبة عن عاصم', riwayah: 'شعبة عن عاصم', g: 'o' },
    { id: 'ali-hudhaifi-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r2/', name: 'علي بن عبدالرحمن الحذيفي — قالون عن نافع', riwayah: 'قالون عن نافع', g: 'o' },
    { id: 'ali-souissi-r1', slug: 'ali-souissi', folder: 'https://cdn.mp3quran.net/audio/ali-souissi/r1/', name: 'علي حجاج السويسي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'imad-hafez-r1', slug: 'imad-hafez', folder: 'https://cdn.mp3quran.net/audio/imad-hafez/r1/', name: 'عماد زهير حافظ', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulaziz-turki-r1', slug: 'abdulaziz-turki', folder: 'https://cdn.mp3quran.net/audio/abdulaziz-turki/r1/', name: 'عبدالعزيز التركي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-saber-r1', slug: 'ahmad-saber', folder: 'https://cdn.mp3quran.net/audio/ahmad-saber/r1/', name: 'أحمد صابر', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'omar-kazabri-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/omar-kazabri/r1/', name: 'عمر القزابري — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    { id: 'nabil-rifai-r1', slug: 'nabil-rifai', folder: 'https://cdn.mp3quran.net/audio/nabil-rifai/r1/', name: 'نبيل الرفاعي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'neama-hassan-r1', slug: 'neama-hassan', folder: 'https://cdn.mp3quran.net/audio/neama-hassan/r1/', name: 'نعمة الحسان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-naina-r1', slug: 'ahmad-naina', folder: 'https://cdn.mp3quran.net/audio/ahmad-naina/r1/', name: 'أحمد نعينع', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'waleed-naehi-r1', slug: 'waleed-naehi-qalun', folder: 'https://cdn.mp3quran.net/audio/waleed-naehi/r1/', name: 'وليد النائحي — قالون عن نافع من طريق أبي نشيط', riwayah: 'قالون عن نافع من طريق أبي نشيط', g: 'o' },
    { id: 'yasser-qurashi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yasser-qurashi/r1/', name: 'ياسر القرشي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'yasser-mazrouei-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yasser-mazrouei/r1/', name: 'ياسر المزروعي — قراءة يعقوب الحضرمي بروايتي رويس وروح', riwayah: 'قراءة يعقوب الحضرمي بروايتي رويس وروح', g: 'o' },
    { id: 'yahya-hawwa-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yahya-hawwa/r1/', name: 'يحيى حوا', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'yousef-shoaey-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yousef-shoaey/r1/', name: 'يوسف الشويعي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-abdal-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-abdal/r1/', name: 'عبدالله عبدل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'majed-anazi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/majed-anazi/r1/', name: 'ماجد العنزي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-iraoui-r1', slug: 'muhammad-iraoui-warsh', folder: 'https://cdn.mp3quran.net/audio/muhammad-iraoui/r1/', name: 'محمد الأيراوي — ورش عن نافع من طريق الأزرق', riwayah: 'ورش عن نافع من طريق الأزرق', g: 'o' },
    { id: 'abdulrahman-suwayid-r1', slug: 'abdulrahman-suwayid', folder: 'https://cdn.mp3quran.net/audio/abdulrahman-suwayid/r1/', name: 'عبدالرحمن السويّد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-humaid-r1', slug: 'ahmad-humaid', folder: 'https://cdn.mp3quran.net/audio/ahmad-humaid/r1/', name: 'أحمد طالب بن حميد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ashri-omran-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ashri-omran/r1/', name: 'العشري عمران', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-monshed-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/muhammad-monshed/r1/', name: 'محمد المنشد', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hussain-sheikh-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/hussain-sheikh/r1/', name: 'حسين آل الشيخ', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-jibreen-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ibrahim-jibreen/r1/', name: 'إبراهيم الجبرين', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ahmad-hudhaifi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-hudhaifi/r1/', name: 'أحمد الحذيفي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'khalid-ghamdi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/khalid-ghamdi/r1/', name: 'خالد الغامدي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'islam-sobhi-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/islam-sobhi/r1/', name: 'إسلام صبحي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'salman-siddiq-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/salman-siddiq/r1/', name: 'سلمان الصديق', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'saleh-shamrani-r1', slug: 'saleh-shamrani', folder: 'https://cdn.mp3quran.net/audio/saleh-shamrani/r1/', name: 'صالح الشمراني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hicham-lharraz-r1', slug: 'hicham-lharraz-warsh', folder: 'https://cdn.mp3quran.net/audio/hicham-lharraz/r1/', name: 'هشام الهراز — ورش عن نافع', riwayah: 'ورش عن نافع', g: 'o' },
    /* دفعة ١ (٢٩ ديسمبر): كل واحد منها تُحقّق بملف سورة 001.mp3 يرجّع
       206/200 وaudio/mpeg قبل الإضافة. ومن رجّع تحويلًا إلى مجلد قارئ آخر
       (سامي الدوسري، أحمد سعود، خالد الشارخ → مجلد المنشاوي) لم يُضَف:
       نسبة تلاوة إلى غير صاحبها ليست خطأ واجهة. */
    { id: 'saleh-talib-r1', slug: 'saleh-talib', folder: 'https://cdn.mp3quran.net/audio/saleh-talib/r1/', name: 'صالح آل طالب', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-bukhari-r1', slug: 'abdullah-bukhari', folder: 'https://cdn.mp3quran.net/audio/abdullah-bukhari/r1/', name: 'عبدالله بخاري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hazza-balushi-r1', slug: 'hazza-balushi', folder: 'https://cdn.mp3quran.net/audio/hazza-balushi/r1/', name: 'هزاع البلوشي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'yasser-faylakawi-r1', slug: 'yasser-faylakawi', folder: 'https://cdn.mp3quran.net/audio/yasser-faylakawi/r1/', name: 'ياسر الفيلكاوي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'fahad-kandari-r1', slug: 'fahad-kandari', folder: 'https://cdn.mp3quran.net/audio/fahad-kandari/r1/', name: 'فهد الكندري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-buraimi-r1', slug: 'abdullah-buraimi', folder: 'https://cdn.mp3quran.net/audio/abdullah-buraimi/r1/', name: 'عبدالله البريمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'fawaz-kaabi-r1', slug: 'fawaz-kaabi', folder: 'https://cdn.mp3quran.net/audio/fawaz-kaabi/r1/', name: 'فواز الكعبي', riwayah: 'حفص عن عاصم', g: 'm' },
    /* دفعة ٢ (٢٩ ديسمبر): البوابة نفسها — HEAD مع تتبّع التحويل، والمجلد النهائي
       يجب أن يكون مجلد القارئ نفسه وحجم 001.mp3 أكبر من ٢٠ كيلوبايت. */
    { id: 'muhammad-barrak-r1', slug: 'muhammad-barrak', folder: 'https://cdn.mp3quran.net/audio/muhammad-barrak/r1/', name: 'محمد البراك', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdulghani-abdullah-r1', slug: 'abdulghani-abdullah', folder: 'https://cdn.mp3quran.net/audio/abdulghani-abdullah/r1/', name: 'عبدالغني عبدالله', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-fahmi-r1', slug: 'abdullah-fahmi', folder: 'https://cdn.mp3quran.net/audio/abdullah-fahmi/r1/', name: 'عبدالله فهمي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'hamad-daghriri-r1', slug: 'hamad-daghriri', folder: 'https://cdn.mp3quran.net/audio/hamad-daghriri/r1/', name: 'حمد الدغريري', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-hafiz-r1', slug: 'muhammad-hafiz', folder: 'https://cdn.mp3quran.net/audio/muhammad-hafiz/r1/', name: 'محمد الحافظ', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-ali-r1', slug: 'muhammad-ali', folder: 'https://cdn.mp3quran.net/audio/muhammad-ali/r1/', name: 'محمد حفص علي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'muhammad-anuar-r1', slug: 'muhammad-anuar', folder: 'https://cdn.mp3quran.net/audio/muhammad-anuar/r1/', name: 'محمد خير النور', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'jamaluddin-zailai-r1', slug: 'jamaluddin-zailai', folder: 'https://cdn.mp3quran.net/audio/jamaluddin-zailai/r1/', name: 'جمال الدين الزيلعي', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'ibrahim-saadan-r1', slug: 'ibrahim-saadan', folder: 'https://cdn.mp3quran.net/audio/ibrahim-saadan/r1/', name: 'إبراهيم السعدان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'youssef-edghouch-r1', slug: 'youssef-edghouch', folder: 'https://cdn.mp3quran.net/audio/youssef-edghouch/r1/', name: 'يوسف الدغوش', riwayah: 'حفص عن عاصم', g: 'm' },
  ];
  window.__RECITERS = RECITERS;
  // Word timings: quran-word-timings-mp3quran by Voltaro Studio, CC-BY 4.0.
  // The recordings and their ayah timings are from mp3quran.net, whose site states
  // that any visitor or developer may use any material or link from it.
  var TIMING_BASE = 'https://huggingface.co/datasets/voltarostudio/quran-word-timings-mp3quran/resolve/main/timings/';
  var HL_MIN_CONF = 0.5;   // a word is pointed at only when the aligner heard it clearly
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
    zh: 'الصينية', az: 'الأذرية', bn: 'البنغالية', cs: 'التشيكية', hi: 'الهندية', ml: 'المالايالامية',
    bs: 'البوسنية', dv: 'الديفهية', fr: 'الفرنسية', ha: 'الهوسا', it: 'الإيطالية', ja: 'اليابانية',
    ko: 'الكورية', ku: 'الكردية', no: 'النرويجية', pl: 'البولندية', pt: 'البرتغالية', ro: 'الرومانية',
    sd: 'السندية', so: 'الصومالية', sv: 'السويدية', sw: 'السواحيلية', ta: 'التاميلية', tg: 'الطاجيكية',
    th: 'التايلاندية', tt: 'التترية', ug: 'الأويغورية', uz: 'الأوزبكية', bg: 'البلغارية', ms: 'الماليزية',
    si: 'السنهالية', ba: 'الباشكيرية', my: 'البورمية', am: 'الأمهرية', ber: 'الأمازيغية', ps: 'البشتونية',
    ce: 'الشيشانية'
  };

  /* رقم البناء يُقرأ من اسم الملف الذي يعمل الآن، لا يُكتب بيد: الملف المخدوم
     app-50-64.js يعطي v50.64. فلو نُسي الرقم لا يمكن أن يكذب، ولا رجوع للخطأ
     بعد أسبوع. وإن تعذّرت القراءة يقول «؟» بدل رقم مخترع. */
  var APP_REV_FROM_FILE = '';   // rev من اسم الحزمة العاملة نفسها (لا من build.json)
  var BUILD = (function () {
    var src = '';
    try { src = (document.currentScript && document.currentScript.src) || ''; } catch (e) {}
    if (!src) {
      var all = document.getElementsByTagName('script');
      /* الاسم صار يحمل الـrev (app-50-442-<rev>.js)، فالنمط القديم ما كانش
         ليلقطه — وكان BUILD يقع إلى «v?» في كل مسار بلا currentScript. */
      for (var i = 0; i < all.length; i++) if (/\/app-\d+-\d+(?:-[0-9a-f]{8})?\.js/.test(all[i].src || '')) src = all[i].src;
    }
    var m = src && src.match(/app-(\d+)-(\d+)(?:-([0-9a-f]{8}))?\.js/);
    if (m && m[3]) APP_REV_FROM_FILE = m[3];
    return m ? 'v' + m[1] + '.' + m[2] : 'v?';
  })();

  /* ٢ يناير: «٤٤٢» ثابت والباندل بيتغيّر — فما بقتش هوية. الرقم المعروض صار
     الـrev من build.json، ويُقرأ مرة واحدة ويُعاد على كل مكان. BUILD باقٍ
     للقراءة الداخلية (اسم الملف) وللـlog، لكن الشاشة تتكلم بالـrev. */
  var APP_REV = APP_REV_FROM_FILE || '', APP_SHA = '';
  function revText() { return APP_REV || '…'; }
  function revPaint() {
    var els = document.querySelectorAll('[data-rev]'), i;
    for (i = 0; i < els.length; i++) els[i].textContent = revText();
  }
  (function bootRev() {
    try {
      fetch('build.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (b) {
        if (!b) return;
        /* اسم الحزمة العاملة هو المرجع. لو build.json يقول غير ذلك فهو نسخة
           مخزّنة من بناء سابق، ولا يُعرض رقمها — يُقال إن المخزّن قديم. */
        if (APP_REV_FROM_FILE && b.rev && b.rev !== APP_REV_FROM_FILE) {
          var eb = document.getElementById('about-build');
          if (eb) eb.textContent = 'النسخة المحفوظة قديمة — أعد فتح التطبيق ليأخذ الجديد.';
          return;
        }
        APP_REV = b.rev || APP_REV_FROM_FILE || ''; APP_SHA = b.sha || '';
        revPaint();
        var e = document.getElementById('about-build');
        if (e) e.textContent = 'rev ' + (APP_REV || '?') + ' · sha ' + String(APP_SHA).slice(0, 12);
      }).catch(function () {});
    } catch (e0) {}
  })();

  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem('quran.' + k); return v == null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('quran.' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var internalNav = false;   // a hash this app set itself (restoring the saved place), not a link the user followed

  var state = {
    data: null,
    view: 'surahs',
    s: null,
    playing: null,       // { s: surahNumber, a: ayahNumber }
    selected: null,      // ayah number selected in reading view
    reciter: store.get('reciter', 'Alafasy_128kbps'),
    // تكبير الصفحة المطبوعة للعيون الكبيرة (طلبه ٢٤ ديسمبر): الصفحة نفسها،
    // بحجم أكبر، مع تمرير — ولا يُعاد رسم حرف واحد.
    pgZoom: store.get('pgZoom', 1),
    // the app shipped its text a step too small for him, so the default is the
    // large step, and a copy that saved a smaller one is raised to it once.
    // a later choice of his own is kept as he left it.
    fontSize: (function () {
      var f = store.get('fontSize', 2);
      if (!store.get('fsLarge', false) && f < 2) { f = 2; store.set('fontSize', f); }
      store.set('fsLarge', true);
      return f;
    })(),
    hifz: store.get('hifz', false),   // وضع الحفظ: يستر الأسطر، ولا يُفعّل من نفسه أبدًا
    theme: store.get('theme', 'light'),
    themeMode: store.get('themeMode', 'light'),   // light · dark · auto (حسب النظام)
    uiScale: store.get('uiScale', 1),
    senior: store.get('senior', false),          // وضع كبار السن: خط أكبر + واجهة أكبر + تباين عالٍ
    study: store.get('study', false),           // وضع الدراسة: يمنع إطفاء الشاشة
    lineSpace: store.get('lineSpace', 1),       // ٣٢٤: تباعد الأسطر داخل الصفحة
    reviews: store.get('reviews', {}),          // ١٠٥: كم مرة راجع هذا الوجه             // تكبير الواجهة كلها لا خطّ المصحف وحده
    hiContrast: store.get('hiContrast', false),   // تباين عالٍ للواجهة، لا لنصّ المصحف
    cvd: store.get('cvd', false),                 // وضع عمى الألوان: شكل مع اللون في التجويد
    scrollSpeed: store.get('scrollSpeed', 0),   // ٠ متوقف · ١ بطيء · ٢ متوسط · ٣ سريع
    quiz: false,                                // اختبار الحفظ على الصفحة المفتوحة
    marks: store.get('marks', []),
    query: '',
    tafsir: store.get('tafsir', 14),
    trans: store.get('trans', 'en.sahih'),
    editions: null,
    mode: store.get('mode', 'mushaf'),
    // مسار الرسم الثاني: خط الصفحة نفسه وأكواد code_v2 (تجربة ب).
    // لا يعمل إلا بمفتاح صريح، والمسار القديم باقٍ كما هو.
    // وضع الرسم: «مصحف» هو الافتراضي، لأنه ما طلبه — نسخة من المطبوع.
    // «تجويد» اختياري لمن يتعلّم. لا تُقلب هذه القيمة لأن إحداهما «أجمل»:
    // الافتراضي قراره هو، لا ذوق أحدنا.
    draw: (function () {
      var v = store.get('draw', 'mushaf');
      if (/[?&]qcf=1/.test(location.search)) v = 'mushaf';
      if (/[?&]qcf=0/.test(location.search)) v = 'verses';
      // ٢ يناير ٢٠٢٧: وُضع «تجويد الصفحة» أُزيل من الكود (لا زرّ له ولا مسار).
      // أي قيمة محفوظة منه صارت مجهولة، فترجع إلى «مصحف» — الافتراضي الذي اختاره.
      if (v === 'tajweed') { v = 'verses'; try { store.set('draw', 'verses'); } catch (eD) {} }
      return v === 'verses' ? 'verses' : 'mushaf';
    })(),
    qcf: true,
    qcodes: null,
    qfonts: {},
    qcfErr: '',
    pages: null,
    /* التلوين كان يُقرأ من مفتاحٍ ثانٍ (tajweed) لا يُكتب عند اختيار الوضع،
       فكان يعود مطفأً بعد إعادة التحميل. صار يُشتقّ من الوضع المحفوظ نفسه. */
    tajweed: (function () {
      var v = store.get('draw', 'mushaf');
      return v === 'verses' || v === 'tajweed';
    })(),
    tfData: null,
    timings: {},
    tjData: null,
    mushaf: null,
    wq: null,
    page: null,   // لا يُقرأ المحفوظ هنا: الرابط إن سمّى صفحة أو آية فهو الأولى (انظر boot)
    hisn: null,
    hisnQuery: '',
    nawawi: null,
    riyad: null,
    riyadQuery: '',
    istighfar: null,
    nawawiQuery: '',
    ruqya: null,
    ruqyaQuery: '',
    searchQuery: '',
    khatma: null,       // {days, start, page, lastDone} or null
    repeat: (function () { var r = store.get('repeat', 'off'); return ['off', 'one', 'all', 'shuffle'].indexOf(r) >= 0 ? r : 'off'; })(),
    rep: null,                                  // تكرار آية أو نطاق بعدد: {s,from,to,n,done}
    sleepEnd: store.get('sleepEnd', 0),         // مؤقت النوم: وقت الانتهاء (٠ = متوقف)
    pending: null,                              // موضع محفوظ ينتظر ضغطة واحدة: {s,a}
    shufBag: [],
    nextUp: null,
    pageSurah: null,
    method: store.get('method', 'diyanet'),
    location: store.get('location', null),
    adhanSound: store.get('adhanSound', 'chime'),
    adhanMuezzin: store.get('adhanMuezzin', 'mecca'),
    silenceAll: store.get('silenceAll', false),   // البند ٤٢٧: إسكات كل التنبيهات بضغطة
    night: store.get('night', false),             // البند ٤٦٤: وضع «قبل النوم»
    adhan: store.get('adhan', { fajr: { on: false, sound: 'chime' }, dhuhr: { on: false, sound: 'chime' },
      asr: { on: false, sound: 'chime' }, maghrib: { on: false, sound: 'chime' }, isha: { on: false, sound: 'chime' } })
  };

  // Small on-device cache for tafsir / translation lookups.
  var netCache = {};
  // Tanzil's terms cap how long their translation text may be kept on a device:
  // one week. After that it is fetched again instead of served from storage.
  var CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

  // Text cache in Cache Storage, built beside the localStorage path on purpose:
  // this build only WRITES to it, so nothing that reads today can regress.
  // localStorage tops out around 5 MB and a text bundle needs 5.4, so this is
  // where the text has to end up. Reads switch over in a later build, after this
  // one is proven on the live site.
  var TEXT_CACHE = 'quran-text-v1';
  function textCacheOpen() {
    try {
      return (typeof caches !== 'undefined') ? caches.open(TEXT_CACHE) : Promise.resolve(null);
    } catch (e) { return Promise.resolve(null); }
  }
  function textCachePut(key, data) {
    textCacheOpen().then(function (c) {
      if (!c) return null;
      var body = JSON.stringify({ v: data, t: Date.now() });
      return c.put(new Request('./__text/' + encodeURIComponent(key)),
        new Response(body, { headers: { 'content-type': 'application/json' } }));
    }).catch(function () {});
  }

  function textCacheGet(key) {
    return textCacheOpen().then(function (c) {
      if (!c) return null;
      var req = new Request('./__text/' + encodeURIComponent(key));
      return c.match(req).then(function (res) {
        if (!res) return null;
        return res.json().then(function (o) {
          if (o && o.t && (Date.now() - o.t) >= CACHE_TTL_MS) {
            c.delete(req).catch(function () {});
            return null;
          }
          if (!o || !o.t) return null;
          return o.v;
        });
      });
    }).catch(function () { return null; });
  }

  // Order: memory, then Cache Storage, then the old localStorage path (so text
  // stored by an earlier build is still served), then the network.
  var surahMem = {};
  /* The source itself holds no text for some ayahs. data/source-gaps.json
     lists them per edition, so an empty answer can say so instead of blaming
     the connection. The file carries how each entry was checked. */
  var GAPS = null, gapsP = null;
  var GAP_TAFSIR_MSG = 'هذه الطبعة لا تشمل هذه الآية. جرّب تفسيرًا آخر.';
  var GAP_TRANS_MSG = 'هذه الترجمة لا تشمل هذه الآية. جرّب ترجمة أخرى.';
  function loadGaps() {
    if (GAPS) return Promise.resolve(GAPS);
    if (!gapsP) {
      gapsP = fetch('data/source-gaps.json').then(function (r) { return r.json(); })
        .then(function (d) { GAPS = d || {}; return GAPS; })
        .catch(function () { GAPS = {}; return GAPS; });
    }
    return gapsP;
  }
  function isSourceGap(kind, id, s, a) {
    var d = GAPS && GAPS[kind];
    if (!d || !d.editions) return false;
    for (var i = 0; i < d.editions.length; i++) {
      if (String(d.editions[i].id) === String(id)) {
        return (d.editions[i].missing || []).indexOf(s + ':' + a) !== -1;
      }
    }
    return false;
  }
  function showEmpty(kind, id, s, a, retryMsg) {
    loadGaps().then(function () {
      var doc = document.getElementById('doc');
      if (!doc) return;
      var msg = isSourceGap(kind, id, s, a)
        ? (kind === 'tafsir' ? GAP_TAFSIR_MSG : GAP_TRANS_MSG)
        : retryMsg;
      doc.innerHTML = '<div class="loading">' + msg + '</div>';
    });
  }

  function fetchSurahText(kind, id, s) {
    var key = 'surah-' + kind + '-' + id + '-' + s;
    if (surahMem[key]) return Promise.resolve(surahMem[key]);
    return textCacheGet(key).then(function (hit) {
      if (hit) { surahMem[key] = hit; return hit; }
      var url = kind === 'tafsir'
        ? 'https://api.quran.com/api/v4/tafsirs/' + id + '/by_chapter/' + s + '?per_page=300'
        : 'https://api.alquran.cloud/v1/surah/' + s + '/' + id;
      return fetch(url).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        var map = null;
        if (kind === 'tafsir' && d && d.tafsirs) {
          map = {};
          d.tafsirs.forEach(function (t) {
            var k = String(t.verse_key || '').split(':');
            if (k.length === 2) map[+k[1]] = t.text || '';
          });
        } else if (kind === 'trans' && d && d.data && d.data.ayahs) {
          map = {};
          d.data.ayahs.forEach(function (ay) { map[+ay.numberInSurah] = String(ay.text || ''); });
          map.__credit = (d.data.edition && d.data.edition.name) || '';
          map.__lang = (d.data.edition && d.data.edition.language) || 'en';
        }
        if (!map) throw new Error('shape');
        surahMem[key] = map;
        textCachePut(key, map);
        return map;
      });
    });
  }

  /* The tafsir arrives hard-wrapped: the source puts every paragraph on its
     own line, and الكهف ١ alone carries 38 line ends. Rendered one <br> per
     line the text never runs, so the lines come out short and uneven and the
     punctuation falls where the print happened to break. Join the lines of a
     paragraph into running text and keep only the breaks the source means,
     the blank ones between paragraphs. */
  function reflow(text) {
    var paras = [], para = [];
    String(text || '').replace(/\r/g, '').split('\n').forEach(function (line) {
      var l = line.replace(/[ \t\u00a0]+/g, ' ').trim();
      if (!l) { if (para.length) { paras.push(para.join(' ')); para = []; } return; }
      para.push(l);
    });
    if (para.length) paras.push(para.join(' '));
    // the source sets a space before its punctuation, so the page reads
    // «أولها وآخرها ،» where Arabic sets the comma against the word
    return paras.map(function (t) { return t.replace(/[ \t]+([،:؛.؟!])/g, '$1'); });
  }

  function tafsirText(id, s, a) {
    return fetchSurahText('tafsir', id, s).then(function (map) {
      var t = map[a] ? htmlToText(map[a]) : '';
      if (!t) throw new Error('empty');
      return t;
    }).catch(function () {
      return cachedJSON('https://api.quran.com/api/v4/tafsirs/' + id + '/by_ayah/' + s + ':' + a,
        'tafsir-' + id + '-' + s + '-' + a).then(function (d) {
          var t = d && d.tafsir && d.tafsir.text ? htmlToText(d.tafsir.text) : '';
          if (!t) throw new Error('empty');
          return t;
        });
    });
  }

  function transData(id, s, a) {
    return fetchSurahText('trans', id, s).then(function (map) {
      var t = map[a] ? String(map[a]).trim() : '';
      if (!t) throw new Error('empty');
      return { text: t, edition: { name: map.__credit || '', language: map.__lang || 'en' } };
    }).catch(function () {
      return cachedJSON('https://api.alquran.cloud/v1/ayah/' + s + ':' + a + '/' + id,
        'trans-' + id + '-' + s + '-' + a).then(function (d) {
          var t = d && d.data && d.data.text ? String(d.data.text).trim() : '';
          if (!t) throw new Error('empty');
          return { text: t, edition: (d.data && d.data.edition) || {} };
        });
    });
  }

  function cachedJSON(url, key) {
    if (netCache[key]) return Promise.resolve(netCache[key]);
    return textCacheGet(key).then(function (hit) {
      if (hit) { netCache[key] = hit; return hit; }
      var ls = store.get('c_' + key, null);
      if (ls && ls.t && (Date.now() - ls.t) < CACHE_TTL_MS) {
        netCache[key] = ls.v;
        textCachePut(key, ls.v);
        return ls.v;
      }
      return fetch(url).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        netCache[key] = d;
        store.set('c_' + key, { v: d, t: Date.now() });
        textCachePut(key, d);
        return d;
      });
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
    topbar: $('#topbar'),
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
    plRepeat: $('#pl-repeat'),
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
  var reciterMeta = function (id) {
    return RECITERS.filter(function (x) { return x.id === id; })[0] || RECITERS[0];
  };
  var surahAudioUrl = function (s) {
    return reciterMeta(state.reciter).folder + pad3(s) + '.mp3';
  };
  // a reciter who did not record this surah must say so, not fetch a file that is not there
  var reciterHasSurah = function (s) {
    var have = reciterMeta(state.reciter).surahs;
    return !have || have.indexOf(+s) >= 0;
  };
  // A reciter who did not record a surah must never be played under his name.
  // mp3quran answers a request for a missing surah with a 302 into another
  // reciter's folder, so the player would say «محمد رفعت» over المنشاوي's voice.
  // Nothing is fetched for a surah he did not record, and the player says so.
  /* أول سورة بعد s عنده هو. القارئ اللي عنده ٣١ سورة لا يُترك واقفًا على سورة
     لم يسجّلها: يكمل بالترتيب على اللي بعده، ويُقال له من أين بدأ. */
  function nextRecordedSurah(s) {
    var have = reciterMeta(state.reciter).surahs;
    /* 374: القارئ الذي سجّل المصحف كلّه لا قائمة له — والتالية عنده هي s+1.
       كان هذا يُعيد null، فيقف المشغّل عند آخر كل سورة عند أكثر القُرّاء. */
    if (!have || !have.length) return (+s < 114) ? (+s + 1) : null;
    for (var i = 0; i < have.length; i++) { if (+have[i] > +s) return +have[i]; }
    return null;
  }

  /* سطر ثابت لا يمسحه التشغيل: showFailLine كان يُمسح مع أول تحديث للمشغّل،
     فالرسالة كانت تختفي وتبقى القراءة من سورة لم يطلبها القارئ بلا تفسير. */
  function gapNoteShow(txt) {
    if (!el.player) return;
    var box = document.getElementById('pl-gap');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pl-gap';
      box.setAttribute('role', 'status');
      box.style.cssText = 'padding:2px 14px 8px;font-size:12.5px;line-height:1.55;color:#f0d696;text-align:right;';
      el.player.appendChild(box);
    }
    box.textContent = txt;
  }
  function gapNoteClear() {
    var b = document.getElementById('pl-gap');
    if (b && b.parentNode) b.parentNode.removeChild(b);
  }

  function stopForGap(s, a) {
    var nx = nextRecordedSurah(s);
    if (nx) {
      state.gap = null;
      playSurahNext(nx);
      gapNoteShow(reciterName(state.reciter) + ' لم يسجّل سورة ' + surah(s).name +
        ' — بدأنا من ' + surah(nx).name);
      return;
    }
    state.gap = +s;
    state.audioFailed = false;
    state.playing = { s: +s, a: a || 1 };
    try { el.audio.pause(); } catch (e) {}
    try { el.audio.removeAttribute('src'); el.audio.load(); } catch (e) {}
    updatePlayer();
  }
  // Arabic search: strip diacritics and unify letters people type either way.
  var normAr = function (t) {
    return String(t)
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/\u0640/g, '')
      .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/\s+/g, ' ')
      .toLowerCase();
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
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 3.5h5v15H6a2 2 0 0 0-2 2z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="19.5" cy="18" r="1.6"/></svg>',
    trans: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>'
,
    more: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="9.5" r="1.4"/><circle cx="15" cy="9.5" r="1.4"/><circle cx="12" cy="15" r="1.4"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5.5 15.5H4.8A1.8 1.8 0 0 1 3 13.7V4.8A1.8 1.8 0 0 1 4.8 3h8.9a1.8 1.8 0 0 1 1.8 1.8V5.5"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.6 13.4a3.6 3.6 0 0 0 5.1 0l2.6-2.6a3.6 3.6 0 0 0-5.1-5.1l-1.3 1.3"/><path d="M13.4 10.6a3.6 3.6 0 0 0-5.1 0l-2.6 2.6a3.6 3.6 0 0 0 5.1 5.1l1.3-1.3"/></svg>',
    head: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15.5V12a8 8 0 0 1 16 0v3.5"/><rect x="3" y="14" width="4.5" height="7" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.6"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="7.6" y="5" width="3.4" height="14" rx="1.2"/><rect x="13" y="5" width="3.4" height="14" rx="1.2"/></svg>',
    repeat1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9.2A4.2 4.2 0 0 1 9.2 5H18"/><path d="M15.4 2.6 18 5l-2.6 2.4"/><path d="M19 14.8A4.2 4.2 0 0 1 14.8 19H6"/><path d="M8.6 21.4 6 19l2.6-2.4"/><path d="M11.2 10.8l1.7-1.1v5.7"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.5h3.6l9.4 11h3.6"/><path d="M17.6 3.9 20.5 6.5l-2.9 2.6"/><path d="M3.5 17.5h3.6l9.4-11h3.6"/><path d="M17.6 14.9l2.9 2.6-2.9 2.6"/></svg>',
    chain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 11.5h16"/><path d="M4 17h7"/><path d="M19 13.4v1.7a2.6 2.6 0 0 1-2.6 2.6h-4.2"/><path d="M14.4 15.5l-2.4 2.2 2.4 2.2"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>'
  };

  /* ---------------- chrome ---------------- */

  function setTopbar(opts) {
    Array.prototype.forEach.call(el.topbar.querySelectorAll('.tb-lead'), function (n) {
      n.parentNode.removeChild(n);
    });
    el.tbTitle.textContent = opts.title;
    if (opts.titleAction) {
      el.tbTitle.classList.add('tb-title-btn');
      el.tbTitle.setAttribute('role', 'button');
      el.tbTitle.setAttribute('tabindex', '0');
      el.tbTitle.onclick = opts.titleAction;
    } else {
      el.tbTitle.classList.remove('tb-title-btn');
      el.tbTitle.removeAttribute('role');
      el.tbTitle.removeAttribute('tabindex');
      el.tbTitle.onclick = null;
    }
    el.tbSub.textContent = opts.sub || '';
    el.tbActions.innerHTML = '';
    (opts.actions || []).forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = a.text ? 'tb-text' : 'icon-btn';
      b.setAttribute('aria-label', a.label || a.text);
      b.innerHTML = (a.icon || '') + (a.text ? '<span>' + a.text + '</span>' : '');
      b.addEventListener('click', a.onClick);
      el.tbActions.appendChild(b);
    });
    // in a right-to-left screen the back control belongs before the title,
    // on the right; opts.lead moves the first action there
    if (opts.lead && el.tbActions.firstChild) {
      var first = el.tbActions.querySelector('[aria-label="رجوع"]') || el.tbActions.firstChild;
      first.classList.add('tb-lead');
      el.topbar.insertBefore(first, el.topbar.firstChild);
    }
  }


  function setTab(tab) {
    if (!el.tabbar.querySelector('.tab[data-tab="' + tab + '"]')) tab = 'more';
    // الشريط السفلي شاشات يتنقّل بينها، فدوره tablist وكل زرّ tab. السبب
    // المقيس: aria-current على زرّ لا يُعلَن في شجرة الوصول في كروم (قِسته)،
    // و aria-selected على role=tab يُعلَن. الحالة تُقال، لا تُرى باللون وحده.
    el.tabbar.setAttribute('role', 'tablist');
    Array.prototype.forEach.call(el.tabbar.querySelectorAll('.tab'), function (b) {
      var on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (typeof updateReaderBar === 'function') updateReaderBar();
  }

  /* ---------- the reader bar ----------
     The player's controls live in the title bar, which is sticky, so they are
     in reach on every page of the reading view and never scroll away. Three
     modes, and none of them stops by itself: one surah repeats, shuffle refills
     its bag, and continuous wraps past an-Nas back to al-Fatiha. */
  var RBAR = null;
  /* ×١ ← ×٣ ← ×٥ ← ×١٠ ثم يعود. ×١ يوقف تكرار الآية ويعيد الحالة كما كانت. */
  var AYAH_REP = 1;
  function ayahRepeatCycle() {
    var order = [1, 3, 5, 10];
    AYAH_REP = order[(order.indexOf(AYAH_REP) + 1) % order.length];
    if (RBAR) {
      var lbl = RBAR.querySelector('[data-rb-lbl="ayah"]');
      if (lbl) lbl.textContent = 'تكرار الآية ×' + ar(AYAH_REP);
      var btn = RBAR.querySelector('[data-rb="ayah"]');
      if (btn) btn.setAttribute('aria-pressed', String(AYAH_REP > 1));
    }
    /* 430: تكرار الآية وضعٌ لا تشغيل. يُطبَّق على تلاوة جارية فقط، ولا يبدأ
       صوتًا ولا ينقل القارئ. */
    if (AYAH_REP > 1) {
      if (state.playing) {
        var s2 = state.s || 1;
        var a2 = (state.playing && state.playing.a) || state.selected || 1;
        repStart(s2, a2, a2, AYAH_REP);
      }
    } else if (state.playing) {
      repClear();
    }
  }
  /* 430: تسميات شريط القارئ كانت 11px — تحت حدّ 14. تُرفع بـ<style> محقون
     (styles.css لا يُلمس). */
  function rbLabelCSS() {
    if (document.getElementById('rb-lbl-css')) return;
    var st = document.createElement('style');
    st.id = 'rb-lbl-css';
    st.textContent = '.rb-lbl{font-size:14px !important;line-height:1.25}';
    (document.head || document.documentElement).appendChild(st);
  }

  function readerBar() {
    if (RBAR) { rbLabelCSS(); return RBAR; }
    rbLabelCSS();
    var d = document.createElement('div');
    d.id = 'rbar';
    d.className = 'rbar';
    d.setAttribute('role', 'group');
    d.setAttribute('aria-label', 'الاستماع');
    d.innerHTML =
      '<button type="button" class="rb-play" data-rb="play">' +
        '<span class="rb-ico">' + ICON.play + '</span>' + '<span class="rb-lbl">تشغيل</span></button>' +
      '<button type="button" class="rb-mode" data-rb="one" aria-pressed="false">' +
        '<span class="rb-ico">' + ICON.repeat1 + '</span>' + '<span class="rb-lbl">تكرار السورة</span></button>' +
      '<button type="button" class="rb-mode" data-rb="shuffle" aria-pressed="false">' +
        '<span class="rb-ico">' + ICON.shuffle + '</span>' + '<span class="rb-lbl">عشوائي</span></button>' +
      '<button type="button" class="rb-mode" data-rb="all" aria-pressed="false">' +
        '<span class="rb-ico">' + ICON.chain + '</span>' + '<span class="rb-lbl">تشغيل السور تباعًا</span></button>' +
      /* تكرار الآية كان مدفونًا في «المزيد → تحديد نطاق»، وهو أوّل ما يحتاجه
         من يسمّع. صار في الشريط نفسه، ويعدّ بنفس محرّك التكرار المختبَر. */
      '<button type="button" class="rb-mode" data-rb="ayah" aria-pressed="false">' +
        '<span class="rb-ico">' + ICON.repeat1 + '</span>' +
        '<span class="rb-lbl" data-rb-lbl="ayah">تكرار الآية ×١</span></button>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rb]');
      if (!b) return;
      var k = b.getAttribute('data-rb');
      if (k === 'play') { readerPlay(); return; }
      if (k === 'ayah') { ayahRepeatCycle(); return; }
      setRepeatMode(k);
    });
    if (el.topbar) el.topbar.appendChild(d); else document.body.appendChild(d);
    RBAR = d;
    return d;
  }

  // the first ayah of a surah that falls on this page or the next one after it
  // أول آية مطبوعة في الصفحة (أعلى الصفحة) مع سورتها: هو ما يراه القارئ
  // في أعلى الصفحة، فإليه يُنقل عند تغيير وضع العرض.
  function firstAyahOfPage(pg) {
    var m = state.mushaf || {}, page = m[pg];
    if (!page || !page.l) return null;
    for (var i = 0; i < page.l.length; i++) {
      var line = page.l[i];
      if (!line || !line.length) continue;
      for (var k = 0; k < line.length; k++) {
        var r = line[k];
        if (r && typeof r[0] === 'number') return { s: r[0], a: r[1] };
      }
    }
    return null;
  }

  function firstAyahOnPage(s, pg) {
    var pages = state.pages || {}, n = surah(s).verses.length, a, p;
    for (a = 1; a <= n; a++) {
      p = pages[s + ':' + a];
      if (p && p >= pg) return a;
    }
    return 1;
  }

  function readerPlay() {
    if (!state.playing) {
      var s0 = state.s, a0 = 1;
      if (state.mode === 'mushaf' && state.page) {
        // السورة تُؤخذ من أعلى الصفحة المعروضة لا من state.s، فقد يبقى state.s
        // من جلسة سابقة: على صفحة الفاتحة شغّل البقرة لأن state.s كان ٢.
        var top = firstAyahOfPage(state.page);
        if (top) { s0 = top.s; a0 = top.a; }
        else a0 = firstAyahOnPage(s0, state.page);
      }
      playAyah(s0, a0);
      return;
    }
    if (el.audio.paused) el.audio.play(); else el.audio.pause();
  }

  function setRepeatMode(k) {
    if (state.repeat === k) {
      state.repeat = 'off';
      store.set('repeat', 'off');
      planNext();
      updateReaderBar();
      return;
    }
    state.repeat = k;
    store.set('repeat', k);
    if (k === 'shuffle') state.shufBag = [];
    planNext();
    updateReaderBar();
    /* 430: زرّ الوضع يغيّر الوضع فقط. كان يشغّل التلاوة من أوّل السورة، فينقل
       القارئ من صفحته ويكتب مكان القراءة. التشغيل لزرّ «تشغيل» وحده. */
  }

  function updateReaderBar() {
    var bar = readerBar();
    var on = state.view === 'read';
    // الحالة المضغوطة لأزرار الوضع: الزر المختار يُعلَن مضغوطًا ويُضاء
    Array.prototype.forEach.call(document.querySelectorAll('.rb-mode'), function (bt) {
      bt.setAttribute('aria-pressed', state.repeat === bt.getAttribute('data-rb') ? 'true' : 'false');
    });
    bar.classList.toggle('on', on);
    // في وضع القراءة يُختصر الشريط، إلا إذا فشلت التلاوة: السطر الذي يشرح السبب
    // لا يجوز أن يُخفى، فيبقى الشريط مفتوحًا حتى يقرأه
    if (el.player) el.player.classList.toggle('slim', on && !state.audioFailed);
    if (!on) return;
    var playing = !!state.playing && !el.audio.paused;
    var pb = bar.querySelector('[data-rb="play"]');
    pb.querySelector('.rb-ico').innerHTML = playing ? ICON.pause : ICON.play;
    pb.querySelector('.rb-lbl').textContent = playing ? 'إيقاف مؤقت' : (state.playing ? 'متابعة' : 'تشغيل');
    ['one', 'shuffle', 'all'].forEach(function (k) {
      var b = bar.querySelector('[data-rb="' + k + '"]');
      if (b) b.setAttribute('aria-pressed', state.repeat === k ? 'true' : 'false');
    });
  }

  /* ---------- one sheet to get anywhere ----------
     The title in the reading view is a button. It opens a sheet with three
     tabs: the 114 surahs, the 30 juz, and a page number to type. The page tab
     is the jump that did not exist before. */
  function juzStartPage(n) {
    var m = state.mushaf || {};
    for (var p = 1; p <= 604; p++) { if (m[p] && m[p].j === n) return p; }
    return null;
  }

  function openNavSheet() {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">انتقل إلى</div>' +
        '<div class="seg nav-seg" role="group" aria-label="نوع الانتقال">' +
          '<button type="button" data-nav="surah" aria-pressed="true">السور</button>' +
          '<button type="button" data-nav="juz" aria-pressed="false">الأجزاء</button>' +
          '<button type="button" data-nav="page" aria-pressed="false">الصفحة</button>' +
        '</div>' +
        '<div class="sheet-scroll" id="nav-body"></div>' +
      '</div>';
    document.body.appendChild(back);

    var body = back.querySelector('#nav-body');
    function paint(kind) {
      if (kind === 'page') {
        var cur = state.page || 1;
        body.innerHTML =
          '<div class="nav-page">' +
            '<label for="nav-pg">رقم الصفحة، من ١ إلى ٦٠٤</label>' +
            '<input id="nav-pg" type="number" inputmode="numeric" min="1" max="604" value="' + cur + '">' +
            '<button type="button" class="link-btn" id="nav-go">انتقل إلى الصفحة</button>' +
          '</div>';
        var inp = body.querySelector('#nav-pg');
        var jump = function () {
          var n = parseInt(inp.value, 10);
          if (!n || n < 1) n = 1;
          if (n > PAGES_TOTAL) n = PAGES_TOTAL;
          back.remove();
          go('#/page/' + n);
        };
        body.querySelector('#nav-go').addEventListener('click', jump);
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') jump(); });
        return;
      }
      var out = '', i, pg;
      if (kind === 'surah') {
        var sp = surahStartPages();
        for (i = 1; i <= 114; i++) {
          pg = sp[i];
          out += '<button class="radio-row nav-row" type="button" data-to="' + (pg || 1) + '">' +
            '<span class="nav-n">' + ar(i) + '</span>' +
            '<span class="nav-t">سورة ' + esc(surah(i).name) + '</span>' +
            '<span class="nav-p">' + (pg ? ar(pg) : '') + '</span></button>';
        }
      } else {
        for (i = 1; i <= 30; i++) {
          pg = juzStartPage(i);
          out += '<button class="radio-row nav-row" type="button" data-to="' + (pg || 1) + '">' +
            '<span class="nav-n">' + ar(i) + '</span>' +
            '<span class="nav-t">جزء ' + ar(i) + '</span>' +
            '<span class="nav-p">' + (pg ? ar(pg) : '') + '</span></button>';
        }
      }
      body.innerHTML = out;
    }
    paint('surah');

    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var tab = e.target.closest('[data-nav]');
      if (tab) {
        Array.prototype.forEach.call(back.querySelectorAll('[data-nav]'), function (b) {
          b.setAttribute('aria-pressed', b === tab ? 'true' : 'false');
        });
        paint(tab.getAttribute('data-nav'));
        return;
      }
      var row = e.target.closest('[data-to]');
      if (row) { back.remove(); go('#/page/' + row.getAttribute('data-to')); }
    });
  }

  /* ---------- the display sheet: the three things that change how it reads ---------- */
  /* ---------- التمرير التلقائي ----------
     يمرّ النصّ بسرعة ثابتة تُقاس بالثانية لا بعدد الإطارات، فلا تختلف بين جهاز
     وآخر. يتوقّف بأول لمسة أو عجلة أو مفتاح، وعند نهاية السورة، وعند مغادرة
     الشاشة أو إخفاء التبويب. لا يبدأ وحده: السرعة تُحفظ، والتشغيل بضغطة. */
  var SCROLL_PX = [0, 14, 26, 42];   // بكسل في الثانية لكل درجة
  var scrollRAF = null, scrollLast = 0, scrollAcc = 0;
  function stopAutoScroll() {
    if (scrollRAF) { cancelAnimationFrame(scrollRAF); scrollRAF = null; }
    scrollLast = 0;
    scrollAcc = 0;
  }
  function autoScrollStep(ts) {
    if (!state.scrollSpeed) { scrollRAF = null; return; }
    if (!scrollLast) scrollLast = ts;
    var dt = Math.min(200, ts - scrollLast) / 1000;
    scrollLast = ts;
    var max = document.documentElement.scrollHeight - window.innerHeight - 2;
    var before = window.scrollY;
    if (before >= max) { state.scrollSpeed = 0; store.set('scrollSpeed', 0); stopAutoScroll(); return; }
    // الكسور تُجمع ثم تُصرف صحيحة: scrollBy يتجاهل ما دون البكسل، فكان التمرير
    // البطيء لا يتحرّك إطلاقًا حين يُحسب لكل إطار ٠٫٤ بكسل.
    scrollAcc += SCROLL_PX[state.scrollSpeed] * dt;
    var whole = Math.floor(scrollAcc);
    if (whole >= 1) { window.scrollBy(0, whole); scrollAcc -= whole; }
    scrollRAF = requestAnimationFrame(autoScrollStep);
  }
  function startAutoScroll() {
    if (!state.scrollSpeed) return;
    stopAutoScroll();
    scrollRAF = requestAnimationFrame(autoScrollStep);
  }

  /* ---------- اختبرني في هذه الصفحة ----------
     آيات الصفحة المفتوحة تُخفى بجعل الحرف شفافًا لا بحذفه: المكان والقياس
     يبقيان كما هما، ورقم الآية يبقى ظاهرًا. المس الآية لتكشفها، وشريط صغير
     يعدّ ما كُشف من كم. لا يمسّ النصّ ولا ترتيب الصفحات، وينتهي بمغادرة الشاشة. */
  var quizTotal = 0, quizShown = 0;
  function quizStyle() {
    if (document.getElementById('quiz-css')) return;
    var st = document.createElement('style');
    st.id = 'quiz-css';
    st.textContent =
      '.ayah.qz, .ayah.qz *{color:transparent !important;-webkit-user-select:none;user-select:none}' +
      '.ayah.qz .num{color:var(--gold) !important}' +
      '.ayah.qz{cursor:pointer}' +
      '#quiz-bar{position:fixed;left:12px;right:12px;bottom:calc(var(--player-h, 0px) + 74px);' +
      'display:flex;align-items:center;justify-content:space-between;gap:10px;' +
      'background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;' +
      'padding:9px 12px;font-size:13px;z-index:60;box-shadow:var(--shadow)}' +
      '#quiz-bar button{font:inherit;font-size:13px;padding:5px 12px;border-radius:10px;' +
      'border:1px solid var(--line);background:var(--accent);color:#fff}';
    document.head.appendChild(st);
  }
  function quizBar() {
    quizStyle();
    var bar = document.getElementById('quiz-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'quiz-bar';
      bar.setAttribute('role', 'status');
      document.body.appendChild(bar);
    }
    bar.innerHTML = '<span>اختبار الحفظ · ظاهر ' + ar(quizShown) + ' من ' + ar(quizTotal) + '</span>' +
      '<button type="button" id="quiz-end">إنهاء</button>';
    var b = bar.querySelector('#quiz-end');
    if (b) b.addEventListener('click', function () { quizEnd(); });
  }
  function quizStart() {
    var pn = state.page || pageOfVerse(state.s, state.a || 1) || 1;
    var nodes = Array.prototype.filter.call(document.querySelectorAll('.ayah'), function (n) {
      return pageOfVerse(state.s, +n.getAttribute('data-a')) === pn;
    });
    if (!nodes.length) return;
    state.quiz = true;
    quizTotal = nodes.length;
    quizShown = 0;
    nodes.forEach(function (n) {
      n.classList.add('qz');
      // النصّ المخفيّ لا يُحدَّد ولا يُنسخ ولا يقرأه قارئ الشاشة، ويُعاد كما كان عند الكشف
      n.setAttribute('aria-hidden', 'true');
    });
    quizBar();
  }
  document.addEventListener('click', function (e) {
    if (state.view === 'hifz') {
      var hb = e.target.closest && e.target.closest('[data-hifz]');
      if (hb) {
        if (hb.getAttribute('data-hifz') === 'kind') {
          state.hifzKind = hb.getAttribute('data-v');
          renderHifz();
          return;
        }
        var kind = state.hifzKind || 'rub';
        var m = hifzMarks(kind);
        var id = hb.getAttribute('data-u');
        var cur = m[id] || 0;
        var nxt = (cur + 1) % 3;
        if (nxt) m[id] = nxt; else delete m[id];
        store.set('hifz_' + kind, m);
        hb.classList.remove('h1', 'h2');
        if (nxt) hb.classList.add('h' + nxt);
        renderHifz();
        return;
      }
    }
    if (!state.quiz) return;
    var n = e.target.closest && e.target.closest('.ayah.qz');
    if (!n) return;
    e.stopPropagation();   // لمسة الكشف لا تُشغّل التلاوة في الوقت نفسه
    n.classList.remove('qz');
    n.removeAttribute('aria-hidden');
    quizShown++;
    quizBar();
  }, true);
  function quizEnd() {
    state.quiz = false;
    Array.prototype.forEach.call(document.querySelectorAll('.ayah.qz'), function (n) {
      n.classList.remove('qz');
      n.removeAttribute('aria-hidden');
    });
    var bar = document.getElementById('quiz-bar');
    if (bar) bar.remove();
    quizTotal = 0; quizShown = 0;
  }

  function openDisplaySheet() {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    var fonts = '';
    var fsOff = state.mode === 'mushaf';
    ['صغير', 'وسط', 'كبير', 'أكبر'].forEach(function (nm, i) {
      fonts += '<button type="button" data-dsp="font" data-i="' + i + '" aria-pressed="' +
        (state.fontSize === i) + '"' + (fsOff ? ' disabled aria-disabled="true"' : '') + '>' + nm + '</button>';
    });
    back.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">العرض</div>' +
        '<div class="section-label">حجم الخط</div>' +
        '<div class="seg" role="group" aria-label="حجم الخط" id="dsp-font">' + fonts + '</div>' +
        (state.mode === 'mushaf'
          ? '<p class="sheet-note" id="dsp-note">صفحة المصحف مرسومة بحجمها المطبوع، فلا تكبر ولا تصغر مع هذا الزر. ' +
            'للحجم الحقيقي حوّل إلى «آية آية».</p>'
          : '') +
        /* اللوحة كانت تقول «صفحة مصحف» والزراير تقول «آية آية» في الوقت نفسه.
           صارت تعرض نفس الثلاثة التي فوق الصفحة، من نفس المصدر (drawState)،
           فلا يمكن أن تختلفا. */
        '<div class="section-label">وضع القراءة</div>' +
        '<div class="seg" role="group" aria-label="وضع القراءة" id="dsp-mode">' +
          '<button type="button" data-act="draw" data-v="mushaf" aria-pressed="' + (drawState() === 'mushaf') + '">صفحة مصحف</button>' +
          '<button type="button" data-act="draw" data-v="verses" aria-pressed="' + (drawState() === 'verses') + '">آية آية</button>' +
          /* ٢ يناير: وضع التجويد أُخفي من العرض بطلب المالك — الصفحة المطبوعة وحدها.
             ملفات بيانات التلوين باقية خارج المستودع، لا في العرض. */
        '</div>' +
        '<div class="section-label">تمرير تلقائي</div>' +
        '<div class="seg" role="group" aria-label="تمرير تلقائي" id="dsp-scroll">' +
          [['0', 'متوقف'], ['1', 'بطيء'], ['2', 'متوسط'], ['3', 'سريع']].map(function (o) {
            return '<button type="button" data-dsp="scroll" data-v="' + o[0] + '" aria-pressed="' +
              (state.scrollSpeed === +o[0]) + '"' + (state.mode === 'mushaf' ? ' disabled aria-disabled="true"' : '') +
              '>' + o[1] + '</button>';
          }).join('') +
        '</div>' +
        (state.mode === 'mushaf'
          ? '<p class="sheet-note">التمرير التلقائي في «آية آية» فقط: صفحة المصحف لا تُمرَّر، بل تُقلَّب.</p>'
          : '<p class="sheet-note">يمرّ النصّ وحده بسرعة ثابتة، ويتوقّف بأول لمسة أو تمرير منك، ' +
            'وعند نهاية السورة. السرعة تُحفظ، والتمرير لا يبدأ وحده عند فتح التطبيق.</p>') +
        /* ٣٢٤ (قرار الوالد، ٢٩ ديسمبر): التباعد في صفحة النصّ وحدها. صفحة
           المصحف حقل مطبوع ثابت العرض ومحرّك القياس يضبط حجم الخط ليملأ عرض
           السطر، فأي تباعد هناك يُردّ بالمعكوس (قِيس حيًّا: ١٨٫٧٤٩١ ← ٢١٫٥٧١٥
           بعد تصغير الحروف إلى ٨٦٫٩٦٪). فلم يبقَ في المصحف زرٌّ لا يفعل شيئًا. */
        (state.mode === 'mushaf' ? '' :
        '<div class="section-label">تباعد الأسطر</div>' +
        '<div class="seg" role="group" aria-label="تباعد الأسطر" id="dsp-space">' +
          [[0.9, 'مضغوط'], [1, 'عادي'], [1.15, 'متباعد']].map(function (o) {
            return '<button type="button" data-dsp="space" data-v="' + o[0] + '" aria-pressed="' +
              (Math.abs((+state.lineSpace || 1) - o[0]) < 0.01) + '">' + o[1] + '</button>';
          }).join('') +
        '</div>' +
        '<p class="sheet-note">التباعد في صفحة النصّ وحدها. صفحة المصحف تخطيط مطبوع ' +
          'ثابت، لا يتغيّر تباعدها.</p>') +
        '<div class="section-label">وضع الدراسة</div>' +
        '<div class="seg" role="group" aria-label="وضع الدراسة" id="dsp-study">' +
          '<button type="button" data-dsp="study" data-v="1" aria-pressed="' + (!!state.study) + '">' +
            (state.study ? 'إيقاف وضع الدراسة' : 'تشغيل وضع الدراسة') + '</button>' +
        '</div>' +
        '<p class="sheet-note">' + studyNote() + '</p>' +
        '<div class="section-label">اختبرني في هذه الصفحة</div>' +
        /* F272b: الزرّ كان يظهر في وضع المصحف معطّلًا، فبدا ميتًا لمن يدوسه.
           الاختبار يعمل على الآيات وحدها، فلا يُعرض زرٌّ لا يفعل شيئًا. */
        (state.mode === 'mushaf'
          ? '<p class="sheet-note">الاختبار في «آية آية» فقط: الصفحة المطبوعة تُقلَّب كما هي، فلا تُخفى آياتها.</p>'
          : '<div class="seg" role="group" aria-label="اختبار الحفظ" id="dsp-quiz">' +
              '<button type="button" data-dsp="quiz" data-v="1" aria-pressed="' + (!!state.quiz) + '">' +
                (state.quiz ? 'إنهاء الاختبار' : 'ابدأ الاختبار') + '</button>' +
            '</div>' +
            '<p class="sheet-note">تُخفى آيات الصفحة المفتوحة ويبقى رقم كل آية؛ المس آية لتكشفها، ' +
            'ويعدّ لك كم كشفت من كم. لا يغيّر النصّ ولا الترتيب.</p>') +
      '</div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      /* أزرار «وضع القراءة» في اللوحة كانت تُبنى على data-act، ومستمع data-act
         مركّب على el.view، واللوحة تُضاف إلى document.body: الضغطة لم تصله
         أبدًا فبقيت اللوحة تعرض الحالة ولا تُغيّرها (F271a). صارت تمرّ على نفس
         المستمع، فلا طريقين للوضع الواحد. */
      if (e.target.closest('[data-act]')) { viewClick(e); back.remove(); return; }
      var dl = e.target.closest('[data-dl]');
      if (dl) {
        var what = dl.getAttribute('data-dl');
        if (what === 'stop') { if (window.__qcfDlStop) window.__qcfDlStop(); return; }
        if (what === 'all') { qcfDlRun(1, QCF_N); return; }
        if (what === 'juz') {
          var j = (state.mushaf && state.mushaf[state.page] && state.mushaf[state.page].j) || 1;
          var a = juzStartPage(j) || 1, b2 = juzStartPage(j + 1);
          qcfDlRun(a, b2 ? b2 - 1 : QCF_N);
          return;
        }
      }
      var b = e.target.closest('[data-dsp]');
      if (!b) return;
      var kind = b.getAttribute('data-dsp');
      if (kind === 'font') {
        state.fontSize = +b.getAttribute('data-i');
        store.set('fontSize', state.fontSize);
        applyFontSize();
        Array.prototype.forEach.call(back.querySelectorAll('#dsp-font button'), function (x) {
          x.setAttribute('aria-pressed', +x.getAttribute('data-i') === state.fontSize);
        });
        var note = back.querySelector('#dsp-note');
        if (note) { note.classList.add('nudge'); setTimeout(function () { note.classList.remove('nudge'); }, 700); }
        if (state.view === 'read') renderRead();
      } else if (kind === 'mode') {
        state.mode = b.getAttribute('data-v');
        store.set('mode', state.mode);
        back.remove();
        if (state.view === 'read') renderRead();
      } else if (kind === 'scroll') {
        state.scrollSpeed = +b.getAttribute('data-v');
        store.set('scrollSpeed', state.scrollSpeed);
        Array.prototype.forEach.call(back.querySelectorAll('#dsp-scroll button'), function (x) {
          x.setAttribute('aria-pressed', +x.getAttribute('data-v') === state.scrollSpeed);
        });
        if (state.scrollSpeed) { back.remove(); startAutoScroll(); } else { stopAutoScroll(); }
      } else if (kind === 'space') {
        state.lineSpace = parseFloat(b.getAttribute('data-v')) || 1;
        store.set('lineSpace', state.lineSpace);
        Array.prototype.forEach.call(back.querySelectorAll('#dsp-space button'), function (x) {
          x.setAttribute('aria-pressed', Math.abs((+state.lineSpace || 1) - parseFloat(x.getAttribute('data-v'))) < 0.01);
        });
        applyVerseSpace();
      } else if (kind === 'study') {
        state.study = !state.study;
        store.set('study', state.study);
        wakeSync();
        Array.prototype.forEach.call(back.querySelectorAll('#dsp-study button'), function (x) {
          x.setAttribute('aria-pressed', String(!!state.study));
          x.textContent = state.study ? 'إيقاف وضع الدراسة' : 'تشغيل وضع الدراسة';
        });
      } else if (kind === 'quiz') {
        back.remove();
        if (state.quiz) quizEnd(); else quizStart();
      } else if (kind === 'tj') {
        state.tajweed = b.getAttribute('data-v') === '1';
        store.set('tajweed', state.tajweed);
        state.draw = state.tajweed ? 'verses' : 'mushaf';
        store.set('draw', state.draw);
        state.mode = state.tajweed ? 'verses' : 'mushaf';
        store.set('mode', state.mode);
        if (state.tajweed) loadTajweed(function () {});
        Array.prototype.forEach.call(back.querySelectorAll('#dsp-tj button'), function (x) {
          x.setAttribute('aria-pressed', (x.getAttribute('data-v') === '1') === state.tajweed);
        });
        if (state.view === 'read') {
          var at = colourTarget();
          if (at) { state.s = at.s; state.a = at.a; }
          renderRead(at ? at.a : undefined);
          addressFollowsColour(at);
          addressFollowsPage();
        }
      }
    });
  }

  /* ---------- تنزيل خطوط المصحف بطلب القارئ ----------
     الخطوط تُجلب صفحةً صفحة من الموضع الموثّق نفسه، وتُخزَّن في الكاش الذي
     يستعمله التطبيق أصلًا (quran-qcf-fonts) عبر مسار عامل الخدمة: نفس الجلب
     ونفس التخزين، لا تنزيل ثانٍ ولا حزمة تُعرض لأحد. التنزيل لا يبدأ إلا
     بضغطة، ولا يمنع فتح صفحة أثناء عمله، ويتابع من حيث توقف بعد انقطاع. */
  var QCF_N = 604;
  function qcfDlState() {
    try { return JSON.parse(localStorage.getItem('qcfdl') || 'null') || { state: 'idle', next: 1, bytes: 0 }; }
    catch (e) { return { state: 'idle', next: 1, bytes: 0 }; }
  }
  function qcfDlSave(v) { try { localStorage.setItem('qcfdl', JSON.stringify(v)); } catch (e) {} }
  /* كم صفحة من خطوط المصحف محفوظة فعلًا على هذا الجهاز — من الكاش نفسه لا من
     عدّاد نظنه، حتى لا يقول التطبيق «محفوظ» عن صفحة ليست عنده. */
  function qcfDlCount(cb) {
    if (!window.caches || !caches.open) { cb(0); return; }
    caches.open('quran-qcf-fonts').then(function (c) { return c.keys(); }).then(function (ks) {
      var n = 0;
      for (var i = 0; i < ks.length; i++) if (/\/p\d+\.woff2$/.test(ks[i].url)) n++;
      cb(n);
    }).catch(function () { cb(0); });
  }
  /* msg === 'END' تعني: انتهت الجولة، فقل الحقيقة عن المصحف كله لا عن الجولة.
     «انتهى التنزيل» لا تُقال إلا إذا كانت الـ٦٠٤ كلها في الكاش. */
  function qcfDlPaint(msg) {
    var s = qcfDlState();
    var line = document.getElementById('qcf-dl-state');
    var stopB = document.getElementById('qcf-dl-stop');
    if (stopB) stopB.style.display = (s.state === 'run') ? '' : 'none';
    if (line && msg != null && msg !== 'END') line.textContent = msg;
    qcfDlCount(function (n) {
      var full = n >= QCF_N;
      var note = document.getElementById('qcf-dl-note');
      if (note) {
        note.textContent = full
          ? 'خطوط المصحف كاملة محفوظة على هذا الجهاز — تعمل دون إنترنت'
          : (n > 0 && msg !== 'END'
            ? 'محفوظ ' + ar(n) + ' من ' + ar(QCF_N) + ' صفحة — تعمل دون إنترنت'
            : 'وضع المصحف ينزّل خط الصفحة عند أول فتح لها. تنزيلها مسبقًا يجعل المصحف يعمل دون إنترنت من أول قراءة.');
      }
      if (line && msg === 'END') {
        line.textContent = full
          ? 'انتهى التنزيل — خطوط المصحف كاملة محفوظة'
          : 'محفوظ ' + ar(n) + ' من ' + ar(QCF_N) + ' — الباقي ينزل عند الطلب';
      }
      var btns = document.querySelectorAll('#qcf-dl [data-dl="all"], #qcf-dl [data-dl="juz"]');
      for (var i = 0; i < btns.length; i++) btns[i].disabled = full;
    });
  }
  function qcfDlSay(txt) { var el = document.getElementById('qcf-dl-state'); if (el) el.textContent = txt; var e2 = document.getElementById('dl-state2'); if (e2) e2.textContent = txt; }
  /* ---------- تنزيل سورة أو جزء ----------
     الحجم المعروض مقيسٌ لا مقدَّر: طول كل ملف خط صفحة (HEAD) في
     data/qcf-sizes.json، مجموعًا على صفحات السورة أو الجزء. وما يُنزَّل
     فعلًا يُعرض كما هو بعد الانتهاء، فإن اختلف عمّا هنا يُقال الاختلاف. */
  var QSIZES = null, qsLoad = null;
  function arNum(t) { return String(t).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function dlMB(b) { return arNum((b / 1048576).toFixed(1).replace('.', '\u066B')); }
  function dlSize(b) {
    if (b < 1048576) return arNum(Math.round(b / 1024)) + ' كيلوبايت';
    return dlMB(b) + ' ميجابايت';
  }
  function dlSizes(cb) {
    if (QSIZES) { cb(QSIZES); return; }
    if (qsLoad) { qsLoad.push(cb); return; }
    qsLoad = [cb];
    fetch('data/qcf-sizes.json', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { QSIZES = j; qsLoad.forEach(function (f) { f(j); }); qsLoad = null; })
      .catch(function () { QSIZES = null; qsLoad.forEach(function (f) { f(null); }); qsLoad = null; });
  }
  function dlCached(a, b, cb) {
    var tot = b - a + 1, n = 0, i = a;
    if (!window.caches) { cb(0, tot); return; }
    (function step() {
      if (i > b) { cb(n, tot); return; }
      caches.match(qcfUrl(i)).then(function (h) { if (h) n++; i++; setTimeout(step, 0); })
        .catch(function () { i++; setTimeout(step, 0); });
    })();
  }
  function dlRow(key, name, info) {
    return '<button class="dl-row" type="button" data-dl="' + key + '">' +
      '<span class="dl-n">' + esc(name) + '</span>' +
      '<span class="dl-i">' + info + '</span>' +
      '<span class="dl-s">…</span></button>';
  }
  function dlPaintStatus() {
    if (!QSIZES) return;
    var rows = document.querySelectorAll('.dl-row');
    Array.prototype.forEach.call(rows, function (row) {
      var key = row.getAttribute('data-dl'), parts = key.split(':');
      var rec = parts[0] === 's' ? QSIZES.surahs[parts[1]] : QSIZES.ajza[parts[1]];
      if (!rec) { row.querySelector('.dl-s').textContent = ''; return; }
      dlCached(rec.p[0], rec.p[1], function (n, tot) {
        var el = row.querySelector('.dl-s');
        if (!el) return;
        el.textContent = n === tot ? '✓ محفوظة' : (n ? ar(n) + '/' + ar(tot) : 'تنزيل');
        row.classList.toggle('done', n === tot);
      });
    });
  }
  /* ---------- تحديد نطاق آيات ----------
     نطاق داخل سورة واحدة: من آية إلى آية، للنسخ أو المشاركة. النصّ من نصّ
     الآيات نفسه لا من رموز الصفحة. ولا تكرار هنا: تكرار النطاق يحتاج عملًا
     في المشغّل، ولا أعرض زرًّا لا يعمل. */
  function rangeSheet() {
    rangeCSS();
    var cur = state.s || 1;
    var verses = (surah(cur) && surah(cur).verses) || [];
    var a1 = 1, a2 = Math.min(3, verses.length || 1);
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-range" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">تحديد نطاق</div>' +
        '<div class="rg-body">' +
          '<div class="rg-row"><span>السورة</span>' +
            '<input class="rg-in" type="number" min="1" max="114" value="' + cur + '" data-rg="s"></div>' +
          '<div class="rg-row"><span>من الآية</span>' +
            '<input class="rg-in" type="number" min="1" value="' + a1 + '" data-rg="a1"></div>' +
          '<div class="rg-row"><span>إلى الآية</span>' +
            '<input class="rg-in" type="number" min="1" value="' + a2 + '" data-rg="a2"></div>' +
          '<div class="rg-row"><span>التكرار</span>' +
            '<div class="rg-seg" id="rg-rep" role="group" aria-label="عدد التكرار">' +
              '<button type="button" data-rgn="1" aria-pressed="true">مرة</button>' +
              '<button type="button" data-rgn="2" aria-pressed="false">×٢</button>' +
              '<button type="button" data-rgn="3" aria-pressed="false">×٣</button>' +
              '<button type="button" data-rgn="5" aria-pressed="false">×٥</button>' +
              '<button type="button" data-rgn="10" aria-pressed="false">×١٠</button>' +
            '</div></div>' +
          '<div class="rg-info" id="rg-info"></div>' +
          '<div class="rg-btns">' +
            '<button type="button" data-rgact="listen">استمع</button>' +
            '<button type="button" data-rgact="copy">نسخ</button>' +
            '<button type="button" data-rgact="share">مشاركة</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(back);
    function val(k) { var el = back.querySelector('[data-rg="' + k + '"]'); return parseInt(el && el.value, 10); }
    function rangeText() {
      var sN = val('s'), a = val('a1'), b = val('a2');
      var vv = (surah(sN) && surah(sN).verses) || [];
      if (!vv.length) return { err: 'لا توجد سورة بهذا الرقم.' };
      if (!(a >= 1 && a <= vv.length) || !(b >= 1 && b <= vv.length)) return { err: 'الآية خارج حدود السورة (آياتها ' + ar(vv.length) + ').' };
      if (b < a) return { err: 'النهاية قبل البداية.' };
      var head = 'سورة ' + surah(sN).name + ' · ' + ar(sN) + ':' + ar(a) + (b > a ? '–' + ar(b) : '');
      var body = '';
      for (var i = a; i <= b; i++) body += (b > a ? '(' + ar(i) + ') ' : '') + vv[i - 1] + '\n';
      return { ok: true, text: head + '\n' + body.trim(), count: b - a + 1 };
    }
    function refresh() {
      var r = rangeText();
      var info = back.querySelector('#rg-info');
      if (info) info.textContent = r.ok
        ? ('النطاق: ' + ar(r.count) + (r.count === 1 ? ' آية' : ' آيات') +
           (repN > 1 ? ' · يُسمع ' + ar(repN) + ' مرات ثم يكمل من بعدها' : ' · مرة واحدة'))
        : r.err;
      return r;
    }
    var repN = 1;
    back.addEventListener('input', refresh);
    refresh();
    var seg = back.querySelector('#rg-rep');
    if (seg) seg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rgn]');
      if (!b) return;
      repN = +b.getAttribute('data-rgn') || 1;
      Array.prototype.forEach.call(seg.querySelectorAll('[data-rgn]'), function (x) {
        x.setAttribute('aria-pressed', String(+x.getAttribute('data-rgn') === repN));
      });
      refresh();
    });
    back.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rgact]');
      if (!b) { if (e.target === back) back.remove(); return; }
      var r = rangeText();
      if (!r.ok) { refresh(); return; }
      var act = b.getAttribute('data-rgact');
      if (act === 'listen') {
        var sN2 = val('s'), a1v = val('a1'), a2v = val('a2');
        back.remove();
        repStart(sN2, a1v, a2v, repN);
        return;
      }
      if (act === 'share' && navigator.share) {
        navigator.share({ text: r.text }).then(function () { back.remove(); }, function () {});
        return;
      }
      var done = function () { b.textContent = 'تم'; setTimeout(function () { back.remove(); }, 600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(r.text).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = r.text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e2) {}
        ta.remove();
      }
    });
  }

  function openDlSheet(tab) {
    dlCSS();
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-dl" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">تنزيل سورة أو جزء</div>' +
        '<div class="seg dl-seg" role="group" aria-label="سور أو أجزاء">' +
          '<button type="button" data-dltab="s" aria-pressed="' + (tab !== 'j') + '">سور</button>' +
          '<button type="button" data-dltab="j" aria-pressed="' + (tab === 'j') + '">أجزاء</button>' +
        '</div>' +
        '<div class="sheet-scroll dl-scroll"><div class="loading">جارٍ قراءة الأحجام…</div></div>' +
        '<div class="dl-state" id="dl-state2"></div>' +
        '<p class="dl-src" id="dl-src"></p>' +
      '</div>';
    document.body.appendChild(back);
    var scroll = back.querySelector('.dl-scroll');
    function paint() {
      dlSizes(function (j) {
        if (!j) { scroll.innerHTML = '<p class="dl-src">تعذّر قراءة جدول الأحجام. تحقّق من الاتصال ثم أعد الفتح.</p>'; return; }
        var html = '';
        if (tab === 'j') {
          for (var n = 1; n <= 30; n++) {
            var r = j.ajza[String(n)]; if (!r) continue;
            html += dlRow('j:' + n, 'الجزء ' + ar(n), 'صفحات ' + ar(r.p[0]) + '–' + ar(r.p[1]) + ' · ' + dlSize(r.b));
          }
        } else {
          for (var s2 = 1; s2 <= 114; s2++) {
            var r2 = j.surahs[String(s2)]; if (!r2) continue;
            var nm = 'سورة ' + ar(s2);
            try {
              var arr = state.data && state.data.surahs || [];
              for (var q = 0; q < arr.length; q++) { if (+arr[q].n === s2) { nm = arr[q].name; break; } }
            } catch (e1) {}
            html += dlRow('s:' + s2, nm, 'صفحات ' + ar(r2.p[0]) + '–' + ar(r2.p[1]) + ' · ' + dlSize(r2.b));
          }
        }
        scroll.innerHTML = html;
        var src = back.querySelector('#dl-src');
        if (src) src.textContent = 'الأحجام مقيسة من ملفات خطوط الصفحات نفسها (طول كل ملف، قيس في ٢٦ ديسمبر ٢٠٢٦): مجموع ' +
          dlMB(Object.keys(j.pages).reduce(function (t, k) { return t + j.pages[k]; }, 0)) + ' ميجابايت للصفحات ٦٠٤. ' +
          'وما يُنزَّل فعلًا يُذكر بعد الانتهاء.';
        dlPaintStatus();
      });
    }
    paint();
    back.addEventListener('click', function (e) {
      var t = e.target.closest('[data-dltab]');
      if (t) { tab = t.getAttribute('data-dltab'); paint(); back.querySelectorAll('[data-dltab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-dltab') === tab)); }); return; }
      var row = e.target.closest('[data-dl]');
      if (row) {
        var parts = row.getAttribute('data-dl').split(':');
        dlSizes(function (j) {
          if (!j) return;
          var rec = parts[0] === 's' ? j.surahs[parts[1]] : j.ajza[parts[1]];
          if (!rec) return;
          if (!navigator.serviceWorker || !navigator.serviceWorker.controller) {
            var st0 = document.getElementById('dl-state2'); if (st0) st0.textContent = 'أغلق التطبيق وافتحه ثم أعد المحاولة..';
            return;
          }
          qcfDlRun(rec.p[0], rec.p[1]);
          var nameEl = row.querySelector('.dl-n'), st = document.getElementById('dl-state2');
          var label = nameEl ? nameEl.textContent : '';
          var tick = setInterval(function () {
            var q = qcfDlState();
            if (st) st.textContent = label + ' — ' + (q.state === 'run' ? 'جارٍ التنزيل… ' : (q.state === 'done' ? 'تم. ' : '')) + (q.bytes ? 'نُزّل ' + dlSize(q.bytes) : '');
            if (q.state !== 'run') { clearInterval(tick); dlPaintStatus(); }
          }, 700);
        });
        return;
      }
      if (e.target === back) back.remove();
    });
  }

  function qcfDlRun(from, to) {
    var s = qcfDlState();
    if (s.state === 'run') { qcfDlSay('التنزيل يعمل الآن'); return; }
    if (!window.caches) { qcfDlSay('هذا المتصفح لا يحفظ الملفات دون اتصال'); return; }
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller) {
      qcfDlSay('أغلق التطبيق وافتحه ثم أعد المحاولة.');
      return;
    }
    /* المتابعة من حيث توقف: إن كان آخر توقف داخل هذا النطاق نبدأ منه لا من أوله */
    if (s.state !== 'done' && s.next && s.next > from && s.next <= to) from = s.next;
    s.state = 'run'; s.from = from; s.to = to; s.bytes = 0; qcfDlSave(s);
    qcfDlPaint('جارٍ التنزيل… ٠ من ' + ar(to - from + 1) + ' صفحة');
    var stop = false; window.__qcfDlStop = function () { stop = true; };
    var pn = from, kept = 0, bytes = 0, span = to - from + 1;
    function step() {
      if (stop) {
        var st = qcfDlState(); st.state = 'idle'; st.next = pn; st.bytes = bytes; qcfDlSave(st);
        qcfDlPaint('توقّف التنزيل — يكمل من الصفحة ' + ar(pn) + ' عند الطلب');
        qcfDlRowPaint();
        return;
      }
      if (pn > to) {
        var d = qcfDlState(); d.state = 'done'; d.next = pn; d.bytes = bytes; d.doneAt = Date.now(); qcfDlSave(d);
        qcfDlPaint('END');
        qcfDlRowPaint();
        return;
      }
      var url = qcfUrl(pn);
      caches.match(url).then(function (hit) {
        if (hit) return null;
        return fetch(url).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.blob().then(function (b) { bytes += b.size; });
        });
      }).then(function () {
        kept += 1; pn += 1;
        if (kept % 4 === 0 || pn > to) {
          var t = qcfDlState(); if (t.state === 'run') { t.next = pn; t.bytes = bytes; qcfDlSave(t); }
          qcfDlSay('جارٍ التنزيل… ' + ar(kept) + ' من ' + ar(span) + ' صفحة · ' +
            ar(Math.max(1, Math.round(bytes / 1048576))) + ' ميجابايت');
        }
        setTimeout(step, 40);
      }).catch(function () {
        var st = qcfDlState(); st.state = 'idle'; st.next = pn; st.bytes = bytes; qcfDlSave(st);
        qcfDlPaint('انقطع الاتصال عند الصفحة ' + ar(pn) + ' — يكمل من هنا عند الطلب');
      });
    }
    step();
  }
  function qcfDlRow() {
    return '<p class="sheet-note" id="qcf-dl-note"></p>' +
      '<div class="seg" role="group" aria-label="تنزيل خطوط المصحف" id="qcf-dl" style="flex-direction:column;align-items:stretch">' +
        '<button type="button" data-dl="all">تنزيل خطوط المصحف — ٩٣ ميجابايت</button>' +
        '<button type="button" data-dl="juz">تنزيل جزء واحد — ٣ ميجابايت</button>' +
      '</div>' +
      '<p class="sheet-note" id="qcf-dl-state"></p>' +
      '<button type="button" id="qcf-dl-stop" data-dl="stop" style="display:none;width:calc(100% - 32px);margin:8px 16px 0;height:44px;border-radius:14px;border:1px solid var(--line);background:transparent;color:var(--ink);font:inherit;font-size:15px">إيقاف</button>' +
      '<div style="height:14px"></div>';
  }

  function openQcfDlSheet() {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">خطوط المصحف دون إنترنت</div>' +
      '<div style="overflow-y:auto;-webkit-overflow-scrolling:touch;min-height:0">' + qcfDlRow() + '</div>' +
      '</div>';
    document.body.appendChild(back);
    qcfDlPaint(null);
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); qcfDlRowPaint(); return; }
      var d = e.target.closest('[data-dl]');
      if (!d) return;
      var what = d.getAttribute('data-dl');
      if (what === 'stop') { if (window.__qcfDlStop) window.__qcfDlStop(); return; }
      if (what === 'all') { qcfDlRun(1, QCF_N); return; }
      if (what === 'juz') {
        var j = (state.mushaf && state.mushaf[state.page] && state.mushaf[state.page].j) || 1;
        var a = juzStartPage(j) || 1, b2 = juzStartPage(j + 1);
        qcfDlRun(a, b2 ? b2 - 1 : QCF_N);
      }
    });
  }

  function systemDark() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
    catch (e) { return false; }
  }
  /* ---------- تكبير الواجهة كلها (البند ٤٥) ----------
     خطّ المصحف له زرّه. هذا يكبّر كل شيء: الأشرطة والأزرار والقوائم والنصّ
     معها، بنسبة واحدة على الشاشة كلها. zoom على الأجزاء الثلاثة (الواجهة،
     شريط التبويب، المشغّل) لأن الشريطين مثبّتان خارج #app. */
  /* ---------- تباين عالٍ للواجهة (البند ٤٤) ----------
     لا يمسّ نصّ المصحف ولا ألوان التجويد: يرفع تباين الواجهة وحدها (الحبر،
     الخطوط، اللون الأساسي) بتجاوز متغيّرات التطبيق نفسها. الأرقام المقيسة
     مع كل قيمة. */
  function contrastStyle() {
    if (document.getElementById('hc-css')) return;
    var st = document.createElement('style');
    st.id = 'hc-css';
    st.textContent =
      'html[data-contrast="high"]{--ink:#000000;--ink-soft:#1a1a1a;--ink-faint:#333333;' +
      '--line:#5f5f5f;--accent:#0a3b2c;--card:#ffffff;--paper:#ffffff;--paper-2:#f4f4f4}' +
      'html[data-contrast="high"][data-theme="dark"]{--ink:#ffffff;--ink-soft:#e8e8e8;' +
      '--ink-faint:#c9c9c9;--line:#8a958c;--accent:#8ff0c2;--card:#0b100d;--paper:#0b100d;' +
      '--paper-2:#121813}' +
      'html[data-contrast="high"] .srow,html[data-contrast="high"] .card,' +
      'html[data-contrast="high"] .sheet{border-width:1.5px}' +
      'html[data-contrast="high"] .tab[aria-current="page"]{text-decoration:underline}' +
      /* البند ٤٤ — الطبعة لا تُمسّ: تباين عالٍ للواجهة وحدها. متغيّرات الجذر
         تصل إلى صفحة المصحف لأنها ترث --paper و--ink، فكان الوضع يقلب ورق
         الصفحة إلى أبيض وحبرها إلى أسود. هنا تُعاد على الصفحة قيمها المطبوعة
         نفسها (وهو ما يفعله الوضع الليلي أصلًا في .pg-wrap .m-page). */
      /* سطر الموضع ليلًا لونه hex ثابت في design-v80.css (#8e9a92 = ٦٫٥٧:١)،
         فلا يصله متغيّر التباين العالي؛ يُرفع هنا صريحًا. */
      'html[data-contrast="high"][data-theme="dark"] .pg-status .ps-c{color:#e8e8e8}' +
      'html[data-contrast="high"] .m-page{--paper:#f5efdf;--paper-2:#ece3cd;' +
      '--card:#fbf6ea;--ink:#16332a;--ink-soft:#4c6157;--ink-faint:#808a76;' +
      '--gold:#a67c2e;--gold-d:#8a6a24;--gold-soft:#d5bf8d;--gold-line:#c6ab72;' +
      '--line:#e0d5b9;--accent:#10493a;background:#f5efdf;color:#16332a}';
    document.head.appendChild(st);
  }
  /* ---------- وضع عمى الألوان (البند ٥٤) ----------
     اللون وحده لا يكفي من لا يميّز الأحمر من الأخضر. في هذا الوضع يأخذ كل
     حكم تجويد شكلًا تحت الحرف فوق اللون: خطّ مزدوج، منقّط، متقطّع، متموّج،
     وفوق الخط. لا يمسّ صفحة المصحف المطبوعة (لا تلوين حرف فيها أصلًا) ولا
     يغيّر حجمًا ولا موضعًا: الشكل تحت الحرف لا يُزحزحه. */
  function cvdStyle() {
    if (document.getElementById('cvd-css')) return;
    var st = document.createElement('style');
    st.id = 'cvd-css';
    st.textContent =
      'html[data-cvd="1"] .f-ikhfa{text-decoration:underline double}' +
      'html[data-cvd="1"] .f-idgham{text-decoration:underline dotted}' +
      'html[data-cvd="1"] .f-qalqalah{text-decoration:underline dashed}' +
      'html[data-cvd="1"] .f-lazim{text-decoration:underline wavy}' +
      'html[data-cvd="1"] .f-wajib{text-decoration:underline solid}' +
      // التفخيم فوق الحرف. والحرف الذي يحمل حكمًا آخر لا يفقد حكمه: يُعاد
      // شكل حكمه، ويُعلَّم التفخيم بحدّ أعلى العنصر، كما في المصحف المطبوع.
      'html[data-cvd="1"] .tf{text-decoration:overline solid}' +
      'html[data-cvd="1"] .tf.f-ikhfa{text-decoration:underline double;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .tf.f-idgham{text-decoration:underline dotted;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .tf.f-qalqalah{text-decoration:underline dashed;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .tf.f-lazim{text-decoration:underline wavy;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .tf.f-wajib{text-decoration:underline solid;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .tf.f-jais{text-decoration:underline dotted;text-decoration-thickness:2px;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .tf.f-tabii{text-decoration:overline double;border-top:1px solid currentColor}' +
      'html[data-cvd="1"] .f-jais{text-decoration:underline dotted;text-decoration-thickness:2px}' +
      'html[data-cvd="1"] .f-tabii{text-decoration:overline double}' +
      'html[data-cvd="1"] .f-silent{opacity:.55}';
    document.head.appendChild(st);
  }
  function applyCvd() {
    cvdStyle();
    document.documentElement.dataset.cvd = state.cvd ? '1' : '';
  }

  /* أزرار العرض الثلاثة: لونها في ورقة أنماط واحدة، لا في style داخلي.
     كان الزرّ النشط يحمل color:#fff داخليًا، فما كان يخسره أي إصلاح في
     الورقة: ٢٫٠٤:١ في الليل العادي، و١٫٣٦:١ في الليل مع التباين العالي.
     الآن: أبيض على الأخضر الغامق (نهاري)، داكن على الأخضر الفاتح (ليلي،
     وكذلك ليلي+تباين لأن --accent فيه أفتح). */
  function pillStyle() {
    if (document.getElementById('pill-css')) return;
    var st = document.createElement('style');
    st.id = 'pill-css';
    st.textContent =
      /* سطر الموضع: كان #808a76 على الورق = ٣٫١٥:١، أي تحت حدّ AA للنصّ
         العادي. صار --ink-soft = ٥٫٩:١ نهارًا (ويبقى ليلًا كما هو ٦٫٣٣). */
      '.pg-status .ps-c{color:var(--ink-soft)}' +
      '.ps-db{color:var(--ink)}' +
      '.ps-db.on{color:#fff}' +
      'html[data-theme="dark"] .ps-db.on{color:#0b100d}';
    document.head.appendChild(st);
  }
  function applyContrast() {
    contrastStyle();
    document.documentElement.dataset.contrast = state.hiContrast ? 'high' : '';
  }

  function seniorBoot() {
    if (!state.senior) return;
    state.fontSize = FONT_SIZES.length - 1;
    state.uiScale = 1;
    state.hiContrast = true;
    /* «آية آية» في هذا التطبيق هو draw='tajweed': قائمة الآيات. draw='verses'
       يُسقط renderRead إلى صفحة المصحف، فيكبر الإطار ولا يكبر النص — وهو ما
       قاسه البناء ٣٢٣ ورفضه محمد. */
    state.draw = 'verses';
    state.tajweed = true;
    state.qcf = false;
    state.mode = 'verses';
    state.pgZoom = 1.25;
    try { applyPgZoom(); } catch (e) {}
  }

  function applyUiScale() {
    var v = state.uiScale || 1;
    ['app', 'tabbar', 'player'].forEach(function (id) {
      var e = document.getElementById(id);
      if (e) e.style.zoom = (v === 1) ? '' : v;
    });
  }
  document.addEventListener('visibilitychange', function () { wakeSync(); });
  /* الخيار المحفوظ يُطبَّق عند الإقلاع، بعد أن يصير للصفحة معنى على الشاشة. */
  setTimeout(function () { try { wakeSync(); } catch (e) {} }, 600);

  function applyTheme() {
    if (state.themeMode === 'auto') state.theme = systemDark() ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#101512' : '#f8f5ed');
  }

  /* ---------- وضع الحفظ ----------
     يستر أسطر الصفحة ويترك مكانها كما هو: الستر على أبناء السطر لا على السطر
     نفسه، فيبقى المطبوع في مكانه ولا تتحرّك الصفحة. لمسة على السطر تكشفه،
     ولمسة أخرى تستره. عدّاد تكرار صامت، و«إيقاف» بلمسة واحدة ترجع الصفحة
     كما كانت. لا يُفعّل إلا بطلب القارئ، ولا يُفعّل نفسه. */
  var hifzCount = 0;
  function rangeCSS() {
    if (document.getElementById('rg-css')) return;
    var st = document.createElement('style');
    st.id = 'rg-css';
    st.textContent =
      '.sheet-range .rg-body{padding:6px 4px 10px}' +
      '.rg-row{display:flex;align-items:center;gap:10px;margin-bottom:8px}' +
      '.rg-row span{flex:1 1 auto;font-size:14px}' +
      '.rg-in{width:92px;padding:7px 8px;border:1px solid rgba(0,0,0,.14);border-radius:8px;' +
      'font:inherit;text-align:center;background:var(--btn-bg,#fff)}' +
      '.rg-info{font-size:12.5px;color:var(--ink-faint,#777);min-height:18px;margin:4px 0 10px}' +
      '.rg-btns{display:flex;gap:8px}' +
      '.rg-btns button{flex:1 1 0;font:inherit;padding:9px 10px;border-radius:9px;' +
      'border:1px solid rgba(0,0,0,.12);background:var(--btn-bg,#fff)}' +
      '.rg-btns button[data-rgact="share"]{background:#0f4c3a;color:#fff;border-color:#0f4c3a}' +
      '.rg-btns button[data-rgact="listen"]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}' +
      '.rg-seg{display:flex;gap:4px;flex:0 0 auto}' +
      '.rg-seg button{font:inherit;font-size:13px;min-width:40px;padding:6px 8px;border-radius:8px;' +
      'border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit}' +
      '.rg-seg button[aria-pressed="true"]{background:#0f4c3a;color:#fff;border-color:#0f4c3a}' +
      '.lg-list{max-height:44vh;overflow:auto;margin:2px 0 10px}' +
      '.lg-row{display:flex;align-items:baseline;gap:8px;padding:8px 2px;' +
      'border-bottom:1px solid rgba(0,0,0,.06);font-size:13px}' +
      '.lg-row .lg-n{flex:1 1 auto}' +
      '.lg-row .lg-d{flex:0 0 auto;font-size:11.5px;color:var(--ink-faint,#777)}' +
      '.lg-row .lg-t{flex:0 0 auto;font-size:11.5px;color:#0f4c3a}' +
      '.lg-info{padding:0 14px;line-height:1.7}' +
      '@media (max-width:370px){.lg-row{font-size:12px;gap:6px}.lg-row .lg-d{font-size:10.5px}}';
    document.head.appendChild(st);
  }
  function dlCSS() {
    if (document.getElementById('dl-css')) return;
    var st = document.createElement('style');
    st.id = 'dl-css';
    st.textContent =
      '.sheet-dl .dl-scroll{max-height:52vh;overflow:auto;margin-top:6px}' +
      '.dl-row{display:flex;align-items:center;gap:8px;width:100%;text-align:right;background:none;border:0;' +
      'border-bottom:1px solid rgba(0,0,0,.06);padding:10px 4px;font:inherit;color:inherit}' +
      '.dl-row .dl-n{flex:1 1 auto;font-size:15px}' +
      '.dl-row .dl-i{flex:0 0 auto;font-size:11.5px;color:var(--ink-faint,#777)}' +
      '.dl-row .dl-s{flex:0 0 auto;min-width:64px;text-align:center;font-size:12px;padding:4px 8px;' +
      'border:1px solid rgba(0,0,0,.12);border-radius:8px}' +
      '.dl-row.done .dl-s{border-color:rgba(24,120,72,.35);color:#187848}' +
      '.dl-state{font-size:12.5px;color:var(--ink-faint,#777);margin-top:8px;min-height:16px}' +
      '.dl-src{font-size:11px;color:var(--ink-faint,#777);margin-top:6px;line-height:1.6}';
    document.head.appendChild(st);
  }
  function gharibCSS() {
    if (document.getElementById('gh-css')) return;
    var st = document.createElement('style');
    st.id = 'gh-css';
    st.textContent =
      '.tf-acts{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 10px}.sheet-tafsir .tf-doc{flex:1 1 auto;min-height:100px;padding:2px 16px 8px}.sheet-tafsir .gh-slot{flex:0 0 auto;max-height:33vh;overflow-y:auto;padding:0 16px}.sheet-tafsir .tf-doc.more,.sheet-tafsir .gh-slot.more{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 26px),rgba(0,0,0,0));mask-image:linear-gradient(to bottom,#000 calc(100% - 26px),rgba(0,0,0,0))}.sheet-tafsir .gh-slot{flex:0 0 auto}.tf-acts button{font:inherit;font-size:12.5px;padding:6px 10px;border-radius:9px;border:1px solid rgba(0,0,0,.12);background:var(--btn-bg,#fff);color:inherit}.gh-wrap{margin-top:16px;padding-top:14px;border-top:2px solid rgba(0,0,0,.16)}' +
      '.tf-src{font-size:11.5px;color:var(--ink-faint,#777);margin:0 16px 12px;padding-bottom:10px;border-bottom:1px solid rgba(0,0,0,.08)}' + +
      '.gh-head{font-weight:600;font-size:14px;margin-bottom:6px}' +
      '.gh-note{font-size:12px;color:var(--ink-faint,#777);margin:0 0 8px}' +
      '.gh-list{margin:0;padding-inline-start:18px}' +
      '.gh-list li{font-size:14px;line-height:1.9;margin-bottom:4px}' +
      '.gh-bk{font-size:11.5px;color:var(--ink-faint,#777)}' +
      '.gh-src{font-size:11px;color:var(--ink-faint,#777);margin-top:8px}';
    document.head.appendChild(st);
  }
  function hifzCSS() {
    if (document.getElementById('hifz-css')) return;
    var st = document.createElement('style');
    st.id = 'hifz-css';
    st.textContent =
      'body.hz .pg-wrap .m-ln > *{visibility:hidden}' +
      'body.hz .pg-wrap .m-ln.hz-on > *{visibility:visible}' +
      'body.hz .pg-wrap .m-carte,body.hz .pg-wrap .m-carte *{visibility:visible}' +
      '.hifz-bar{position:fixed;left:0;right:0;bottom:var(--player-h,64px);display:flex;gap:6px;align-items:center;' +
      'justify-content:center;padding:7px 8px;background:rgba(250,247,240,.97);' +
      'border-top:1px solid rgba(0,0,0,.08);z-index:45}' +
      '.hifz-bar button{font:inherit;font-size:13px;padding:6px 10px;border-radius:8px;' +
      'border:1px solid rgba(0,0,0,.12);background:var(--btn-bg,#fff);color:inherit}' +
      '.hifz-bar .hc{display:inline-block;min-width:1.4em;text-align:center}' +
      '.hifz-bar .hz-hint{font-size:12px;line-height:1.5;opacity:.9;margin-inline-start:2px}' +
      '.hifz-bar .hz-hint.done{opacity:1;font-weight:600;color:var(--accent,#0a6b3d)}' +
      '.hz-first{position:fixed;left:8px;right:8px;bottom:118px;z-index:46;text-align:center;pointer-events:none;' +
      'font-size:12.5px;line-height:1.6;padding:8px 10px;border-radius:10px;' +
      'background:rgba(10,107,61,.94);color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.18)}';
    document.head.appendChild(st);
  }
  /* أول مرة: الصفحة تفتح مخفية بالتصميم، فنقول للمستخدم ليه — سطر واحد
     يختفي عند أول لمسة أو أول ضغط على أي زر في الشريط. */
  function hifzFirstNote() {
    var old = document.querySelector('.hz-first');
    if (!state.hifz) { if (old) old.remove(); return; }
    if (store.get('hzSeen', false)) { if (old) old.remove(); return; }
    if (old) return;
    var n = document.createElement('div');
    n.className = 'hz-first';
    n.textContent = 'النص مخفي للحفظ — اضغط أي سطر لتكشفه، ويُستحسن أن تسمعها ثلاثًا قبله.';
    document.body.appendChild(n);
    var barEl = document.querySelector('.hifz-bar');
    if (barEl) {
      var gap = innerHeight - barEl.getBoundingClientRect().top + 8;
      if (gap > 0) n.style.bottom = Math.round(gap) + 'px';
    }
    var done = false;
    var kill = function () {
      if (done) return;
      done = true;
      store.set('hzSeen', true);
      var x = document.querySelector('.hz-first'); if (x) x.remove();
      document.removeEventListener('pointerdown', kill, true);
    };
    // يختفي عند أول لمسة على صفحة المصحف نفسها (مش على السطر ولا على الشريط)،
    // أو بعد ٦ ثوانٍ — والسطر نفسه لا يلتقط اللمس (pointer-events:none).
    setTimeout(function () {
      document.addEventListener('pointerdown', function (e) {
        if (e.target && e.target.closest && e.target.closest('.pg-wrap')) kill();
      }, true);
    }, 300);
    setTimeout(kill, 6000);
  }

  /* ٢ يناير (rev19): «إخفاء الكل» كان يترك صفحة بيضاء بلا أي تفسير — شريط
     التنبيه الأول يختفي بأول لمسة. فما دام كل النصّ مخفيًا يبقى سطر واحد يقول
     ذلك، ويزول بأول سطر يُفتح. */
  function hzEmptyHint() {
    var pg = document.querySelector('.pg-wrap .m-page');
    var any = pg ? pg.querySelector('.m-ln.hz-on') : null;
    var old = document.getElementById('hz-empty');
    if (!state.hifz || any) { if (old) old.remove(); return; }
    if (old) return;
    var n = document.createElement('div');
    n.id = 'hz-empty';
    /* صنف خاص: قاتل التنبيه الأول يمسح أي `.hz-first` بأول لمسة، فكان يمسح
       هذا معه ويبقى الفراغ بلا تفسير. */
    n.style.cssText = 'position:fixed;left:12px;right:12px;z-index:60;background:var(--sheet,#fffdf7);' +
      'border:1px solid var(--line,#e5ded0);border-radius:12px;padding:10px 12px;font-size:12.5px;' +
      'line-height:1.7;box-shadow:0 6px 18px rgba(0,0,0,.12);text-align:center';
    n.textContent = 'كل السطور مخفية — اضغط على أي سطر لتكشفه، أو «إظهار الكل».';
    document.body.appendChild(n);
    var barEl = document.querySelector('.hifz-bar');
    if (barEl) {
      var gap = innerHeight - barEl.getBoundingClientRect().top + 8;
      if (gap > 0) n.style.bottom = Math.round(gap) + 'px';
    }
  }
  function hifzBar() {
    var bar = document.querySelector('.hifz-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'hifz-bar';
      // الشريط يطلع فوق شريط المشغّل: كان تحته فزرايره مغطّاة
      try {
        var pl = (typeof el !== 'undefined' && el.player) ? el.player : null;
        if (pl) {
          var ph = pl.getBoundingClientRect().height || 0;
          if (ph > 0) bar.style.bottom = Math.round(ph + 4) + 'px';
        }
      } catch (e) {}
      bar.innerHTML = '<button type="button" data-hz="all">إظهار الكل</button>' +
        '<button type="button" data-hz="none">إخفاء الكل</button>' +
        '<button type="button" data-hz="off">إيقاف</button>' +
        '<span class="hz-hint" id="hz-hint"></span>';
      // ضغط مطوّل على العدّاد يصفّره: عدّ تنازليّ لمن أراد
      var lp = 0, lpFired = false;
      bar.addEventListener('touchstart', function (e) {
        var b = e.target.closest('[data-hz="plus"]');
        if (!b) return;
        lpFired = false;
        lp = setTimeout(function () { lpFired = true; hifzCount = 0; hifzBar(); }, 520);
      }, { passive: true });
      bar.addEventListener('touchend', function () { if (lp) { clearTimeout(lp); lp = 0; } });
      bar.addEventListener('touchmove', function () { if (lp) { clearTimeout(lp); lp = 0; } }, { passive: true });
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-hz]');
        if (!b) return;
        if (lpFired) { lpFired = false; return; }   // الضغط المطوّل صفّر، فلا نزيد بعدها واحدة
        var a = b.dataset.hz, pg = document.querySelector('.pg-wrap .m-page');
        if (a === 'off') { state.hifz = false; store.set('hifz', false); hifzApply(); return; }
        if (a === 'all' && pg) { var L = pg.querySelectorAll('.m-ln'); for (var i = 0; i < L.length; i++) L[i].classList.add('hz-on'); }
        if (a === 'none' && pg) { var L2 = pg.querySelectorAll('.m-ln'); for (var j = 0; j < L2.length; j++) { L2[j].classList.remove('hz-on'); } hifzCount = 0; hzEmptyHint(); }
        if (a === 'plus') hifzCount++;
        hifzBar();
      });
      document.body.appendChild(bar);
    }
    var c = bar.querySelector('.hc');
    if (c) c.textContent = ar(hifzCount);
    hzHintUpdate();
    hzEmptyHint();
  }

  /* ---------- البند ١١٥: لا تحفظ آية قبل أن تسمعها ثلاثًا ----------
     عدّاد في الجلسة وحدها (لا يُحفظ): كل مرة تبدأ فيها الآية تُسمع تُحسب.
     السطر يجلس في شريط الحفظ نفسه بجوار الأزرار، لا نافذة. */
  var hzHeard = {};
  var hzLastKey = null;   // آخر آية سُمِعت: العدّ يفضل ظاهرًا بعد الإيقاف
  function hzHeardCount() {
    var p = state.playing;
    var key = p ? (p.s + ':' + p.a) : hzLastKey;
    if (!key) return 0;
    return hzHeard[key] || 0;
  }
  function hzHintUpdate() {
    var el = document.getElementById('hz-hint');
    if (!el) return;
    var n = hzHeardCount();
    if (n >= 3) {
      el.textContent = '✓ سمعت ' + ar(3) + ' من ' + ar(3);
      el.classList.add('done');
    } else {
      el.textContent = 'سمعت ' + ar(n) + ' من ' + ar(3);
      el.classList.remove('done');
    }
  }
  /* شريط الحفظ كان واقف تحت شريط المشغّل وشريط التبويبات، فزرايره تتغطّى.
     نقيس الحاجزين الفعليين (شريط التبويبات الثابت + المشغّل لو ظاهر) ونقعد فوقهم. */
  function hifzPlaceBar() {
    var bar = document.querySelector('.hifz-bar');
    if (!bar) return;
    var tabs = 0;
    var navs = document.querySelectorAll('nav');
    for (var i = 0; i < navs.length; i++) {
      if (getComputedStyle(navs[i]).position === 'fixed') {
        tabs = Math.max(tabs, navs[i].getBoundingClientRect().height || 0);
      }
    }
    var pl = document.getElementById('player');
    var ph = pl ? (pl.getBoundingClientRect().height || 0) : 0;
    if (ph < 10) ph = 0;                     // المشغّل مخفي: ما بياخدش مساحة
    bar.style.bottom = Math.round(tabs + ph + 4) + 'px';
    // السطر التعريفي يقع فوق الشريط دائمًا، لا فوق زرايره
    var note = document.querySelector('.hz-first');
    if (note) {
      var bt = bar.getBoundingClientRect().top;
      note.style.bottom = Math.round(innerHeight - bt + 8) + 'px';
    }
  }
  var hifzPlaceTick = null;
  function hifzPlaceWatch() {
    if (hifzPlaceTick) { clearInterval(hifzPlaceTick); hifzPlaceTick = null; }
    if (!state.hifz) return;
    hifzPlaceBar();
    hifzPlaceTick = setInterval(hifzPlaceBar, 700);   // المشغّل بيظهر ويختفي
  }

  /* وضع الحفظ: لو مفيش سطر حالي مفتوح، نفتح أول سطر فيه نص —
     الصفحة ما تفضلش ورق فاضي. */
  function hzEnsureLine() {
    if (!state.hifz) return;
    var pg = document.querySelector('.pg-wrap .m-page');
    if (!pg) return;
    if (pg.querySelector('.m-ln.hz-on')) return;
    var L = pg.querySelectorAll('.m-ln');
    for (var i = 0; i < L.length; i++) {
      if ((L[i].textContent || '').replace(/\s+/g, '').length > 0) { L[i].classList.add('hz-on'); return; }
    }
  }

  function hifzApply() {
    var on = !!(state.hifz && state.view === 'read' && state.mode === 'mushaf');
    /* ٢ يناير (rev19): الشريط لا يُرسم إلا في صفحة المصحف. فمن بدّل إلى «آية
       آية» وهو في وضع الحفظ كان يفقد الشريط ويبقى الوضع شغّالًا بلا زرّ إيقاف.
       هنا يُوقف الوضع نفسه عند مغادرة المصحف — إيقاف ظاهر أفضل من وضع ضائع. */
    if (!on && state.hifz && state.view === 'read' && state.mode !== 'mushaf') {
      state.hifz = false; store.set('hifz', false);
    }
    document.body.classList.toggle('hz', on);
    if (on) setTimeout(hifzPlaceWatch, 0);
    if (!on) {
      var b0 = document.querySelector('.hifz-bar'); if (b0) b0.remove();
      /* الرسالة كانت تفضل معلّقة بعد إيقاف الوضع: «كل السطور مخفية» والنصّ ظاهر.
         تُشال مع الشريط، في الوضعين. */
      var e0 = document.getElementById('hz-empty'); if (e0) e0.remove();
      var e1 = document.querySelector('.hz-first'); if (e1) e1.remove();
      var L3 = document.querySelectorAll('.pg-wrap .m-ln.hz-on');
      for (var k = 0; k < L3.length; k++) L3[k].classList.remove('hz-on');
      return;
    }
    hifzCSS();
    hifzBar();
    hzEnsureLine();
    setTimeout(hzEnsureLine, 600);
  }
  function hifzHook() {
    setTimeout(hifzFirstNote, 0);
    // يُنادى في الحالتين: hifzApply هي اللي بتشيل صنف 'hz' كمان. كانت الدالة
    // ترجع بدري لما الوضع مقفول، فالصفحة تفضل مخفية بعد الخروج من الوضع.
    hifzApply();
    if (!state.hifz) return;
    setTimeout(hifzApply, 400);
    setTimeout(hifzApply, 1200);
    setTimeout(hzEnsureLine, 1600);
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

  /* ---------- ورد اليوم ----------
     الورد اليومي: أربع صفحات في اليوم افتراضيًا (أقلّ ورد يُذكَر)، ويُحسب من
     الصفحات التي فُتحت فعلًا اليوم. لا إشعارات ولا نوافذ: بطاقة هادئة وعلامة
     صحّ صغيرة عند الإتمام. */
  var WARD_CHOICES = [1, 2, 4, 20];
  function wardTarget() { var n = +(store.get('wardN') || 4); return WARD_CHOICES.indexOf(n) >= 0 ? n : 4; }
  function wardLabel() { var n = wardTarget(); return n === 20 ? 'جزء (٢٠ صفحة)' : ar(n) + (n === 1 ? ' صفحة' : n === 2 ? ' صفحتان' : ' صفحات'); }
  function wardKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function wardToday() {
    var w = store.get('ward') || null;
    if (!w || w.d !== wardKey()) { w = { d: wardKey(), pages: [], last: 0 }; }
    if (!Array.isArray(w.pages)) w.pages = [];
    return w;
  }
  /* العدّاد يقف عند الهدف. كان يزيد بعد الإتمام فيقرأ القارئ «٥ من ٤»؛
     والصفحة الزائدة تُحفظ كقراءة عادية (last) ولا تزيد عدّاد الورد. */
  function wardMark(pn) {
    if (!pn) return;
    var w = wardToday();
    var t = wardTarget();
    if (w.pages.length > t) w.pages = w.pages.slice(0, t);
    if (w.pages.length >= t) { w.last = pn; store.set('ward', w); return; }
    if (w.pages.indexOf(pn) < 0) { w.pages.push(pn); }
    w.last = pn;
    store.set('ward', w);
  }
  /* الصفحة التي عليها القارئ الآن، لا صفحة أول آية في السورة.
     تُقرأ من أعلى الشاشة كما يقرأها القارئ، وتُسجَّل عند الرسم وعند التمرير. */
  var lastWardPage = 0;
  function wardMarkVisible() {
    if (state.view !== 'read' || !state.s) return;
    var nodes = document.querySelectorAll('.ayah');
    if (!nodes.length) return;
    var current = 1;
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.top < 140) current = +nodes[i].dataset.a; else break;
    }
    var pg = pageOfVerse(state.s, current);
    if (!pg || pg === lastWardPage) return;
    lastWardPage = pg;
    wardMark(pg);
  }
  function wardHTML() {
    var w = wardToday();
    var n = Math.min(w.pages.length, wardTarget());
    var done = n >= wardTarget();
    var next = w.last ? Math.min(604, w.last + 1) : (state.page || 1);
    return '<div class="ward-card' + (done ? ' done' : '') + '">' +
      '<div class="grow" style="flex:1;min-width:0">' +
        '<div class="cc-label">ورد اليوم' + (done ? ' <span class="ward-tick" aria-label="تم">✓</span>' : '') + '</div>' +
        '<div class="cc-main">' + ar(n) + ' من ' + ar(wardTarget()) + ' صفحات' +
          (done ? ' · تم ورد اليوم' : '') + '</div>' +
      '</div>' +
      (done ? '' : '<button class="ward-go" type="button" data-act="ward-go" data-p="' + next + '">أكمل الورد</button>') +
      '</div>';
  }

  // حاشية القراءة: إن كان اليوم لم يكتمل ورده، يُقال له في الهامش بكم بقي،
  // والعدد محسوب من صفحات اليوم المسجّلة لا مكتوب بيد.
  function wardLateHTML() {
    var w = wardToday();
    var n = w.pages.length, t = wardTarget();
    if (n >= t) return '';
    var left = t - n;
    var next = w.last ? Math.min(604, w.last + 1) : (state.page || 1);
    return '<button class="ward-late" type="button" data-act="ward-go" data-p="' + next + '">' +
      'متأخر عن وردك · بقي ' + ar(left) + ' من ' + ar(t) +
      (t === 1 ? ' صفحة' : t === 2 ? ' صفحتان' : ' صفحات') + '</button>';
  }

  /* ---------- آية اليوم بلا خادم (البند ٤٣) ----------
     لا خادم ولا اختيار من عندي: اليوم يُحوَّل إلى رقم صفحة من المصحف نفسه
     (تاريخ اليوم بالنسبة إلى بداية ١٩٧٠، والباقي على ٦٠٤)، وتُعرض أوّل آية
     في تلك الصفحة. فيتغيّر الموضع كل يوم وحده، ويلفّ على المصحف كله، ولا
     يكتب أحدٌ نصًّا ولا يختار آية بذوقه. النصّ من بيانات المصحف المخزّنة. */
  function dailyPos() {
    var d = new Date();
    var day = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 864e5);
    return { page: (day % 604) + 1, day: day };
  }
  function dailyAyah() {
    var pos = dailyPos();
    if (!state.mushaf || !state.pages || !state.data) return { page: pos.page, ready: false };
    for (var s = 1; s <= 114; s++) {
      var su = surah(s);
      for (var a = 1; a <= su.verses.length; a++) {
        if (pageOfVerse(s, a) === pos.page) return { page: pos.page, ready: true, s: s, a: a };
      }
    }
    return { page: pos.page, ready: false };
  }
  function dailyHTML() {
    var v = dailyAyah();
    if (!v.ready) {
      return '<div class="card daily-card"><div class="card-head">آية اليوم</div>' +
        '<div class="sheet-note">جارٍ…</div></div>';
    }
    var su = surah(v.s);
    return '<button class="card daily-card" type="button" data-act="go" data-to="#/page/' + v.page + '/a/' + v.a + '">' +
      '<div class="card-head">آية اليوم<span class="card-meta">صفحة ' + ar(v.page) + '</span></div>' +
      '<div class="daily-txt">' + su.verses[v.a - 1] + ' <span class="num">' + ar(v.a) + '</span></div>' +
      '<div class="daily-ref">سورة ' + esc(su.name) + ' · الآية ' + ar(v.a) + '</div>' +
      '</button>';
  }

  function renderSurahs() {
    if (!state.mushaf || !state.pages) {
      loadPages(function () {
        if (!state.mushaf) loadMushaf(function () { if (state.view === 'surahs') renderSurahs(); });
        else if (state.view === 'surahs') renderSurahs();
      });
    }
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
    } else if (state.page && state.mushaf && state.mushaf[state.page]) {
      // قارئ الصفحات: العودة إلى صفحته المحفوظة بلمسة واحدة
      var pg = state.mushaf[state.page] || {};
      var ph = pageHead(state.page);
      html += '<button class="continue-card" type="button" data-act="continue-page" data-p="' + state.page + '">' +
        '<div class="grow" style="flex:1;min-width:0">' +
        '<div class="cc-label">متابعة القراءة</div>' +
        '<div class="cc-main">صفحة ' + ar(state.page) + (ph ? ' · سورة ' + esc(ph.name) : '') +
        ' · الجزء ' + ar(pg.j || 1) + '</div>' +
        '</div><span class="cc-arrow">' + ICON.back + '</span></button>';
    }

    html += dailyHTML();
    html += wardHTML();

    html += '<div class="search">' + ICON.search +
      '<input aria-label="ابحث باسم السورة أو رقمها" id="q" type="search" inputmode="search" placeholder="ابحث باسم السورة أو رقمها" value="' +
      esc(state.query) + '" autocomplete="off"></div>';

    html += '<ul class="surah-list" id="surah-list">' + surahRows(state.query) + '</ul>';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();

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
      out += '<li class="sr-li"><button class="surah-row" type="button" data-act="open" data-s="' + s.n + '">' +
        '<span class="surah-no">' + ar(s.n) + '</span>' +
        '<span class="grow"><span class="surah-name">سورة ' + esc(s.name) + '</span>' +
        '<span class="surah-meta">' + s.type + ' · ' + ar(s.verses.length) + ' ' + ayahWord(s.verses.length) + '</span></span>' +
        '</button>' + favStar('favsurah', s.n, 'سورة ' + s.name) + '</li>';
    });
    if (!out) out = '<li><div class="empty">لا توجد سورة بهذا الاسم.</div></li>';
    return out;
  }

  /* آخر موضع في عرض الآيات يُحفظ على الجهاز (سورة وآية)، ويُستعاد عند فتح
     #/read/<s> بلا رقم آية. العنوان يبقى #/read/2 ولا يَعِد بـ/a/N، والقارئ
     يجد مكانه. */
  var posSaveT = null;
  var posReadyAt = Date.now() + 1800;   // لا نحفظ قبل أن تستقرّ الشاشة بعد التحميل
  function saveReadPos() {
    if (Date.now() < posReadyAt) return;
    if (state.view !== 'read' || state.mode !== 'verses') return;
    if (state.__jumpPending) return;   // لا نكتب موضعًا قبل أن يُطبَّق القفز
    var spans = document.querySelectorAll('#view .ayah[data-a]');
    for (var i = 0; i < spans.length; i++) {
      var r = spans[i].getBoundingClientRect();
      if (r.bottom > 120) {
        var a2 = parseInt(spans[i].getAttribute('data-a'), 10);
        if (a2) store.set('lastpos', { s: state.s, a: a2 });
        return;
      }
    }
  }
  function onReadScroll() {
    if (posSaveT) return;
    posSaveT = setTimeout(function () { posSaveT = null; saveReadPos(); }, 400);
  }
  window.addEventListener('scroll', onReadScroll, { passive: true });

  /* الاستعادة عند التحميل البارد: بعد أن تستقرّ قائمة الآيات، إن كان العنوان
     #/read/<س> وموضع محفوظ في السورة نفسها، ننتقل إليه. مستقلة عن مسار الرسم
     لأن التوجيه قد يسبق بناء القائمة. */
  function restoreReadPos() {
    var m2 = location.hash.match(/^#\/read\/(\d+)$/);
    if (!m2) return;
    var s2 = parseInt(m2[1], 10);
    var lp = store.get('lastpos', null);
    if (!lp || +lp.s !== s2 || !lp.a) return;
    var tries = 0;
    (function go() {
      var node = document.getElementById('a' + lp.a);
      if (!node) { if (++tries < 25) setTimeout(go, 120); return; }
      node.scrollIntoView({ block: 'center' });
      var ln = node.closest('.m-ln') || node;
      ln.classList.add('jump-mark');
      setTimeout(function () { ln.classList.remove('jump-mark'); }, 4000);
    })();
  }
  // بعد التحميل قد يُعاد الرسم (التجويد والتفخيم يصلان متأخّرين) فيعود التمرير
  // إلى أعلى: نستعيد الموضع مرّتين، بعد استقرار الأولى وبعد الثانية.
  window.addEventListener('load', function () {
    setTimeout(restoreReadPos, 900);
    setTimeout(restoreReadPos, 2200);
    setTimeout(restoreReadPos, 3600);
  });

  function tryRestorePos(s) {
    var lp = store.get('lastpos', null);
    if (!lp || +lp.s !== s || !lp.a) return false;
    var node = document.getElementById('a' + lp.a);
    if (!node) { setTimeout(function () { tryRestorePos(s); }, 150); return true; }
    node.scrollIntoView({ block: 'center' });
    return true;
  }

  function renderRead(jumpTo) {
    state.view = 'read';
    if (state.mode !== 'mushaf' && document.body.classList.contains('imm')) {
      document.body.classList.remove('imm');
    }
    statsLog((state.mode === 'mushaf' && state.page) ? state.page : pageOfVerse(state.s, jumpTo || state.a || 1));
    // صفحة المطبوع تُرسم بكلمة واحدة لكل موضع (رمز واحد للكلمة كلها)، فلا
    // تحتمل تلوين حرف. فالتلوين بالحروف يعيش في عرض الآيات، والصفحة تبقى بلا لون.
    state.qcf = state.draw === 'mushaf';
    state.tajweed = (state.draw === 'verses' || state.draw === 'tajweed');
    lastPaint = { a: -1, w: -2 };   // the DOM is rebuilt below, so nothing is painted any more
    setTab('surahs');
    // A jump names its own surah. Letting the page on screen name it instead
    // sent a search result or a shared link to the page he was already on.
    if (!jumpTo && state.mode === 'mushaf' && state.mushaf && state.page) {
      var psn = surahOfPage(state.page);
      if (psn) { state.s = psn; state.pageSurah = psn; }
    }
    var s = state.s;
    var su = surah(s);

    var headTitle = 'سورة ' + su.name;
    var headSub = su.type + ' · ' + ar(su.verses.length) + ' ' + ayahWord(su.verses.length);
    if (state.mode === 'mushaf' && state.mushaf) {
      var hpn = state.page;
      if (!hpn || (state.pageSurah !== null && state.pageSurah !== s)) {
        var hg = pageOfVerse(s, jumpTo || 1); if (hg) hpn = hg;
      }
      var hh = hpn ? pageHead(hpn) : null;
      if (hh) {
        headTitle = 'سورة ' + hh.name;
        headSub = 'صفحة ' + ar(hpn) + ' · الجزء ' + ar((state.mushaf[hpn] || {}).j || 1);
        state.pageSurah = state.s;
      }
    }
    setTopbar({
      title: headTitle.replace(/^سورة /, ''),
      sub: '',
      titleAction: openNavSheet,
      actions: [
        { label: 'بحث', icon: ICON.search, onClick: function () { go('#/search'); } },
        { label: 'الاستماع', icon: ICON.head, onClick: function () { go('#/listen'); } },
        { label: 'العرض', icon: ICON.palette, onClick: openDisplaySheet }
      ]
    });

    // «مصحف» هو الصفحة المطبوعة، و«آية آية» هي قائمة الآيات وحدها.
    // الشرط يقرأ الوضعين معًا: mode وحده كان يعرض آيات بحجم ٣٢px.
    if (state.mode !== 'verses' || (state.draw !== 'verses' && state.draw !== 'tajweed')) {
      renderMushaf(s, jumpTo);
      return;
    }

    // F1b: وصل القارئ إلى #/page/N والتلوين محفوظ عنده. الصفحة المطبوعة لا
    // تحتمل لون حرف، فما يُعرض هو عرض الآيات؛ والعنوان يتبعه هنا، بعد أن صار
    // النصّ جاهزًا (في التوجيه الأول لم تكن بيانات المصحف قد وصلت بعد).
    if (state.tajweed && location.hash.indexOf('#/page/') === 0) {
      try { history.replaceState(null, '', '#/read/' + s); } catch (e) {}
    }
    var html = '';
    // الأزرار الثلاثة تبقى مع القارئ في وضع الآيات أيضًا
    html += '<div class="mode-row">' + drawPills() + '</div>';
    if (su.basmala) {
      html += '<div class="basmala">' + (su.basmalaText || BASMALA) + '</div>';
    }
    var lastPlacePage = 0;
    // ورد اليوم كان يُحسب في صفحة المصحف وحده. وكان في وضع الآيات يسجّل
    // صفحة أول آية في السورة، فيُحسب لمن فتح البقرة من صفحة ٧ صفحةَ ٢.
    // الآن يُسجَّل ما هو على الشاشة فعلًا: بعد الرسم، ومع كل تمرير.
    lastWardPage = 0;
    setTimeout(wardMarkVisible, 700);
    setTimeout(wardMarkVisible, 1600);
    html += '<div class="verses" id="verses">';
    su.verses.forEach(function (t, i) {
      // التلوين بالحروف: المرسِم الذي يدمج التجويد والتفخيم على الحرف نفسه
      var _w = (state.tajweed && state.tjData) ? verseWords(s, i + 1) : null;
      // سطر الموضع يُكتب عند كل صفحة جديدة فقط: كان يتكرّر تحت كل آية
      // (٢٨٦ مرة في البقرة) بلا فائدة، والقارئ يحتاجه عند تغيّر الصفحة.
      var _pg = pageOfVerse(s, i + 1);
      var place = (_pg && _pg !== lastPlacePage)
        ? '<div class="ayah-place">' + ayahPlaceLine(s, i + 1) + '</div>' : '';
      if (_pg) lastPlacePage = _pg;
      html += _w
        ? '<div class="ayah" id="a' + (i + 1) + '" data-a="' + (i + 1) + '">' + _w.join(' ') +
          ' <span class="num">' + ar(i + 1) + '</span>' + place + '</div>'
        : verseHTML(s, i + 1).replace(/<\/div>$/, place + '</div>');
    });
    /* الترجمة تحت الآية في «آية آية» وحدها. صفحة المصحف لا تُمسّ: القرار أن
       المطبوع يبقى المطبوع، فلا تُدرج ترجمة داخل .m-page بحال. */
    if (state.mode === 'verses') paintInlineTrans(s);
    html += '</div><div class="surah-end">' + (s < 114
      ? 'انتهت سورة ' + esc(su.name) + ' · التالية: ' + esc(surah(s + 1).name)
      : 'انتهت سورة ' + esc(su.name)) + '</div>';

    // سطر الموضع (صفحة/جزء) يحتاج خريطة المصحف. في عرض الآيات قد لا تكون محمّلة،
    // فتُطلب مرة واحدة ثم يُعاد الرسم، وإلا بقي السطر فارغاً.
    if ((!state.pages || !state.mushaf) && !state.__placeAsked) {
      state.__placeAsked = true;
      var again = function () {
        if (state.view === 'read' && state.mode === 'verses') renderRead();
      };
      loadPages(function () {
        // الجزء يُقرأ من بيانات المصحف نفسها (m[p].j)، فلا يُكتب رقم بيد
        if (state.mushaf) again(); else loadMushaf(again);
      });
      if (!AHZAB) loadAhzab(again);   // F397: الحزب والربع من الآية، فلا يُرسم الرقم قبل وصول الملف
    }
    el.view.className = 'reading' + (state.tajweed ? ' tj-on' : '');
    /* ٢ يناير (rev16): السرعة المحفوظة كانت تُقرأ في الإقلاع ولا تُشغّل شيئًا —
       التشغيل كان في هاندلر الشيت وحده. فمن يعود بسرعة محفوظة يجد «تمرير
       تلقائي» لا يتحرّك. يُشغّل مع رسم الآيات، ويُوقف عند مغادرتها. */
    try { if (typeof hifzApply === 'function') hifzApply(); } catch (eHZ) {}
    try {
      if (state.scrollSpeed) {
        /* بعد الرسم لا قبله: الانتقال يمرّ على stopAutoScroll بعد هذه النقطة،
           فالتشغيل الفوري كان يُطفأ في نفس اللحظة. */
        stopAutoScroll();
        setTimeout(function () {
          if (state.scrollSpeed && state.view === 'read' && state.mode === 'verses') startAutoScroll();
        }, 450);
      } else { stopAutoScroll(); }
    } catch (eAS) {}
    /* ٢ يناير (rev16): fitHeight يقصّ #view (ارتفاع ثابت + overflow:clip) عشان
       صفحة المصحف ما تسرّبش تمرير ١٤٥px. لكن نفس الحاوية هي قائمة «آية آية»،
       فكانت الآيات تُقصّ بلا أي تمرير: ٥٥٬٢٥٧px محتوى داخل ٦٩٨px ولا حاوية
       بتتحرك — والتمرير التلقائي يقرأ window فيقف من أول فريم. هنا يُلغى القصّ
       في وضع الآيات وحده، فيرجع المستند يتمرّر كما كان. */
    try {
      var __v = document.getElementById('view');
      if (__v) {
        __v.style.height = ''; __v.style.minHeight = ''; __v.style.flex = '';
        __v.style.overflowY = 'auto';
      }
    } catch (eVC) {}
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();

    if (state.tajweed && !state.tjData) {
      loadTajweed(function () {
        if (state.view === 'read' && state.s === s) {
          var keep = window.scrollY;
          renderRead();
          requestAnimationFrame(function () { window.scrollTo(0, keep); });
        }
      });
    }
    // قناع التفخيم يُحمَّل هنا أيضًا: في وضع الآيات كان لا يُطلب أصلًا، فلم يكن
    // حرف يحمل .tf ولا يظهر للتفخيم شكل في وضع عمى الألوان.
    if (state.tajweed && !state.tfData) {
      loadTafkhim(function () {
        if (state.view === 'read' && state.s === s) {
          var keep2 = window.scrollY;
          renderRead();
          requestAnimationFrame(function () { window.scrollTo(0, keep2); });
        }
      });
    }
    if (state.playing && state.playing.s === s) markPlaying(state.playing.a);

    if (jumpTo) {
      // القفز قد يسبق بناء قائمة الآيات (التجويد والتفخيم يصلان بعد الرسم):
      // نُعيد المحاولة بدل أن نترك القارئ في أوّل السورة.
      state.__jumpPending = true;
      var tries = 0;
      (function tryJump() {
        var node = document.getElementById('a' + jumpTo);
        if (!node) { if (++tries < 25) { setTimeout(tryJump, 120); } else { state.__jumpPending = false; } return; }
        state.__jumpPending = false;
        node.scrollIntoView({ block: 'center' });
        // a link names one ayah: say which one for a few seconds, then let the
        // page go back to plain paper
        function mark() {
          var n = document.getElementById('a' + jumpTo);
          if (!n) return;
          var ln = n.closest('.m-ln') || n;
          ln.classList.add('jump-mark');
          setTimeout(function () { ln.classList.remove('jump-mark'); }, 4000);
        }
        mark();
        setTimeout(mark, 400);
      })();
    } else {
      // الاستعادة عند التحميل البارد: إن كان في العنوان #/read/<س> وفي الجهاز
      // موضع محفوظ في السورة نفسها، ننتقل إليه بدل أن نبدأ من أوّل السورة.
      // تُنفَّذ هنا (لا بعد load) لأن كل إعادة رسم تمرّ من هذا الفرع وتصفّر
      // التمرير، فنداؤها من الخارج كان يُلغى بإعادة الرسم التالية.
      if (!tryRestorePos(s)) window.scrollTo(0, 0);

    }
    // a later redraw of the same surah (the place line, the fonts, the tajweed
    // data) must not put the reader back at the top of the surah
    if (!jumpTo && state.__wantAyah && state.__wantAyah.s === s) {
      (function (want) {
        requestAnimationFrame(function () {
          var n = document.querySelector('.ayah[data-a="' + want.a + '"]');
          if (n) n.scrollIntoView({ block: 'start' });
        });
      })(state.__wantAyah);
    }
    hifzHook();
  }

  /* ---------------- المفضلة ----------------
     نجمة على القارئ ونجمة على السورة، تُحفظ في هذا الجهاز وحده
     (quran.favrec / quran.favsurah). لا حساب ولا خادم ولا إرسال: تعمل
     بلا إنترنت، وتبقى بعد إغلاق التطبيق، ولا تنتقل إلى جهاز آخر. */
  var STAR_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.2 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>';
  var STAR_ON = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.2 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>';

  function favList(kind) {
    var v = store.get(kind, []);
    return Object.prototype.toString.call(v) === '[object Array]' ? v : [];
  }
  function favHas(kind, id) { return favList(kind).indexOf(id) >= 0; }
  function favToggle(kind, id) {
    var a = favList(kind).slice();
    var i = a.indexOf(id);
    if (i >= 0) a.splice(i, 1); else a.push(id);
    store.set(kind, a);
    return i < 0;   // true = أُضيفت
  }
  function favStar(kind, id, label) {
    var on = favHas(kind, id);
    return '<button class="fav-btn' + (on ? ' on' : '') + '" type="button" data-act="fav" data-k="' + kind +
      '" data-id="' + esc(String(id)) + '" aria-pressed="' + on + '" aria-label="' +
      (on ? 'إزالة ' : 'إضافة ') + esc(label) + (on ? ' من المفضلة' : ' إلى المفضلة') + '">' +
      (on ? STAR_ON : STAR_OFF) + '</button>';
  }
  function favCountLabel() {
    var r = favList('favrec').length, s = favList('favsurah').length;
    if (!r && !s) return 'لا شيء محفوظ بعد';
    var out = [];
    if (r) out.push(arCountPhrase(r, 'قارئ واحد', 'قارئان', 'قرّاء', 'قارئًا'));
    if (s) out.push(arCountPhrase(s, 'سورة واحدة', 'سورتان', 'سور', 'سورة'));
    return out.join(' · ');
  }
  function reciterRowHTML(r, g) {
    return '<li class="rc-li"><button class="reciter-row" type="button" role="radio" aria-checked="' +
      (r.id === state.reciter) + '" data-act="reciter" data-id="' + r.id + '" data-name="' + esc(normAr(r.name)) + '">' +
      '<span class="tick">' + ICON.tick + '</span><span class="rc-txt">' +
      '<span class="rc-name">' + esc(r.name) +
        (r.slug ? '<span class="rc-badge">تلوين الكلمات</span>' : '') + '</span>' +
      (g === 'o' ? '<span class="rc-sub">النص المعروض برواية حفص · التلاوة: ' + esc(r.riwayah) + '</span>' : '') +
      (r.surahs ? '<span class="rc-sub">' + ar(r.surahs.length) + ' سورة فقط، لا المصحف كاملًا</span>' : '') +
      '</span></button>' + favStar('favrec', r.id, r.name) + '</li>';
  }
  function favGroupHTML() {
    var ids = favList('favrec'), out = '';
    ids.forEach(function (id) {
      var r = RECITERS.filter(function (x) { return x.id === id; })[0];
      if (r) out += reciterRowHTML(r, r.g || 'o');
    });
    if (!out) return '';
    return '<div class="rc-group rc-favgroup"><div class="rc-head"><span>المفضلة</span>' +
      '<span class="rc-n">' + ar(ids.length) + '</span></div><ul class="reciter-list">' + out + '</ul></div>';
  }
  function renderFavs() {
    state.view = 'favs';
    setTab('more');
    var ids = favList('favrec').filter(function (id) {
      return RECITERS.some(function (r) { return r.id === id; });
    });
    var fsu = favList('favsurah').filter(function (n) { return n >= 1 && n <= 114; });
    setTopbar({ title: 'المفضلة', sub: (ids.length + fsu.length) ? favCountLabel() : 'محفوظة في هذا الجهاز' });
    el.view.className = '';
    var html = '<p class="hint">النجمة تُحفظ في هذا الجهاز وحده: بلا حساب وبلا إرسال إلى أي خادم. ' +
      'وتبقى بعد إغلاق التطبيق، ولا تنتقل إلى جهاز آخر.</p>';
    if (!ids.length && !fsu.length) {
      el.view.innerHTML = html + '<div class="empty">' + ICON.empty +
        '<div>لا شيء في المفضلة بعد. اضغط النجمة بجانب اسم القارئ في «الاستماع»، أو بجانب السورة في قائمة السور.</div></div>';
      if (typeof syncPills === 'function') syncPills();
      return;
    }
    if (ids.length) {
      html += '<div class="section-label">القرّاء</div><ul class="reciter-list">';
      ids.forEach(function (id) {
        var r = RECITERS.filter(function (x) { return x.id === id; })[0];
        var grp = r.g === 'm' ? 'حفص مرتل' : (r.g === 'j' ? 'حفص مجوّد' : (r.riwayah || 'رواية أخرى'));
        html += '<li class="rc-li"><button class="reciter-row" type="button" data-act="fav-rec" data-id="' + r.id + '">' +
          '<span class="rc-txt"><span class="rc-name">' + esc(r.name) + '</span>' +
          '<span class="rc-sub">' + esc(grp) + '</span></span>' +
          '</button>' + favStar('favrec', r.id, r.name) + '</li>';
      });
      html += '</ul>';
    }
    if (fsu.length) {
      html += '<div class="section-label">السور</div><ul class="surah-list">';
      fsu.forEach(function (n) {
        var s = surah(n);
        if (!s) return;
        html += '<li class="sr-li"><button class="surah-row" type="button" data-act="open" data-s="' + s.n + '">' +
          '<span class="surah-no">' + ar(s.n) + '</span>' +
          '<span class="grow"><span class="surah-name">سورة ' + esc(s.name) + '</span>' +
          '<span class="surah-meta">' + ar(s.verses.length) + ' ' + ayahWord(s.verses.length) + '</span></span>' +
          '</button>' + favStar('favsurah', s.n, 'سورة ' + s.name) + '</li>';
      });
      html += '</ul>';
    }
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
  }

  /* ---------------- البثّ المباشر ----------------
     القائمة من mp3quran (data/radio.json)، والصوت يُبثّ من عندهم لا من عندنا.
     لا يُنزَّل ولا يُحفظ، ويحتاج شبكة دائمة، ويتوقّف عند مغادرة الشاشة. */
  var RADIOS = null, radioEl = null, radioNow = null, radioQ = '';
  function radioAudio() {
    if (!radioEl) { radioEl = new Audio(); radioEl.preload = 'none'; }
    return radioEl;
  }
  function stopRadio() {
    if (radioEl && radioNow) {
      try { radioEl.pause(); } catch (e) {}
      try { radioEl.removeAttribute('src'); radioEl.load(); } catch (e) {}
    }
    radioNow = null;
    paintRadioBar();
  }
  function paintRadioBar() {
    var bar = document.getElementById('radio-bar');
    var nm = document.getElementById('radio-name');
    if (bar) bar.hidden = !radioNow;
    if (nm) nm.textContent = radioNow ? radioNow.name : '';
    Array.prototype.forEach.call(document.querySelectorAll('.radio-row'), function (row) {
      row.classList.toggle('on', !!radioNow && +row.dataset.id === radioNow.id);
    });
  }
  function playRadio(id) {
    if (!RADIOS) return;
    var st = RADIOS.filter(function (x) { return x.id === id; })[0];
    if (!st) return;
    if (state.playing) stopPlayback();   // صوت واحد في وقت واحد
    var a = radioAudio();
    radioNow = st;
    try { a.src = st.url; } catch (e) {}
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () {});
    paintRadioBar();
  }
  function loadRadios(cb) {
    if (RADIOS) { cb(null); return; }
    fetch('data/radio.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      RADIOS = ((d && d.radios) || []).filter(function (x) { return x && x.url && x.name; });
      cb(null);
    }).catch(function (e) { cb((e && e.message) || 'شبكة'); });
  }
  function paintRadios() {
    var l = document.getElementById('radio-list');
    if (!l || !RADIOS) return;
    var q = normAr(radioQ || ''), out = '';
    RADIOS.forEach(function (st) {
      if (q && normAr(st.name).indexOf(q) < 0) return;
      out += '<button class="radio-row" type="button" data-act="radio-play" data-id="' + st.id + '">' +
        '<span class="rr-ico">' + ICON.play + '</span><span class="rr-name">' + esc(st.name) + '</span></button>';
    });
    l.innerHTML = out || '<div class="empty">لا إذاعة بهذا الاسم.</div>';
    var sb = document.querySelector('[data-more="radio"] .v');
    if (sb) sb.textContent = ar(RADIOS.length) + ' إذاعة';
    paintRadioBar();
  }
  function renderRadio() {
    state.view = 'radio';
    setTab('more');
    setTopbar({ title: 'البثّ المباشر', sub: RADIOS ? ar(RADIOS.length) + ' إذاعة' : 'إذاعات قرآنية' });
    el.view.className = '';
    el.view.innerHTML =
      '<div class="radio-bar" id="radio-bar" hidden>' +
        '<span class="rb-live">بثّ مباشر</span>' +
        '<span class="rb-name" id="radio-name"></span>' +
        '<button type="button" class="rb-stop" data-act="radio-stop">إيقاف</button>' +
      '</div>' +
      '<p class="hint">البثّ حيٌّ من <span data-latin>mp3quran.net</span>: يحتاج إلى إنترنت دائمًا، ولا يُنزَّل ولا يُحفظ. ' +
      'والصوت منهم لا منّا، فإن انقطع فالعيب في الشبكة أو في بثّهم. ويتوقّف عند مغادرة الشاشة، لا يعمل في الخلفية.</p>' +
      '<div class="search">' + ICON.search +
        '<input aria-label="ابحث باسم الإذاعة" id="rq" type="search" placeholder="ابحث باسم الإذاعة" autocomplete="off" value="' + esc(radioQ) + '"></div>' +
      '<div id="radio-list" class="radio-list"><div class="empty">جارٍ جلب الإذاعات…</div></div>';
    if (typeof syncPills === 'function') syncPills();
    var box = $('#rq');
    if (box) box.addEventListener('input', function () { radioQ = box.value.trim(); paintRadios(); });
    paintRadioBar();
    loadRadios(function (err) {
      if (err) {
        var l = document.getElementById('radio-list');
        if (l) l.innerHTML = '<div class="empty">تعذّر جلب قائمة الإذاعات (' + esc(err) + '). تحتاج اتصالًا بالإنترنت أول مرة.</div>';
        return;
      }
      paintRadios();
      setTopbar({ title: 'البثّ المباشر', sub: ar(RADIOS.length) + ' إذاعة' });
    });
  }

  function renderListen() {
    state.view = 'listen';
    setTab('listen');
    setTopbar({ title: 'الاستماع', sub: ar(RECITERS.length) + ' تسجيلًا · اختر القارئ ثم السورة' });
    el.view.className = '';

    var html = '<div class="section-label">التكرار</div><div class="seg" role="group" aria-label="التكرار">';
    [['off', 'مغلق'], ['one', 'تكرار السورة'], ['all', 'تكرار المصحف'], ['shuffle', 'عشوائي']].forEach(function (o) {
      html += '<button type="button" data-act="repeat" data-v="' + o[0] + '" aria-pressed="' +
        (state.repeat === o[0]) + '">' + o[1] + '</button>';
    });
    html += '</div><p class="hint" id="repeat-hint">التكرار: أعِد السورة نفسها، أو شغّل المصحف كله بالترتيب، أو استمع عشوائيًا.</p>' +
      '<div class="section-label">سرعة التلاوة</div><div class="seg" role="group" aria-label="سرعة التلاوة">';
    var curSpeed = +store.get('speed', 1);
    SPEEDS.forEach(function (v) {
      html += '<button type="button" data-act="speed" data-v="' + v + '" aria-pressed="' + (v === curSpeed) + '">' +
        (v === 1 ? 'عادي' : ar(String(v).replace('.', '\u066B'))) + '</button>';
    });
    html += '</div><p class="hint">السرعة تُحفظ ويُطبَّق منها المختار على كل سورة بعدها.</p>' +
      '<div class="section-label">القارئ</div>' +
      (reciterMeta(state.reciter).g === 'o'
        ? '<div class="riwayah-note">' +
            '<b>النص على الشاشة برواية حفص، والتلاوة ' + esc(reciterMeta(state.reciter).riwayah) + '.</b> ' +
            'الروايات تختلف في بعض الأصول، فقد لا تنطبق الكلمات المعروضة على كل ما تسمعه.' +
          '</div>'
        : '') +
      '<p class="hint" id="rc-hl">' +
        (reciterMeta(state.reciter).slug
          ? 'هذا القارئ له توقيتات كلمات: أثناء التلاوة تُضاء الكلمة المقروءة.'
          : 'لا تتوفر توقيتات كلمات لهذا القارئ، فلا يمكن إضاءة الكلمة ولا الآية أثناء تلاوته.') +
      '</p>' +
      '<div class="rc-search"><input id="rc-search" type="search" autocomplete="off" ' +
        'placeholder="ابحث باسم القارئ" aria-label="ابحث باسم القارئ"></div>' +
      '<div id="rc-groups">' + favGroupHTML();
    [['m', 'حفص مرتل'], ['j', 'حفص مجوّد'], ['o', 'روايات أخرى']].forEach(function (grp) {
      var rows = RECITERS.filter(function (r) { return (r.g || 'o') === grp[0]; });
      if (!rows.length) return;
      html += '<div class="rc-group"><div class="rc-head"><span>' + grp[1] + '</span>' +
        '<span class="rc-n">' + ar(rows.length) + '</span></div><ul class="reciter-list">';
      rows.forEach(function (r) { html += reciterRowHTML(r, grp[0]); });
      html += '</ul></div>';
    });
    html += '</div><p class="hint" id="rc-empty" hidden>لا قارئ بهذا الاسم.</p>' +
      '<div class="section-label">ابدأ الاستماع من سورة</div>' +
      '<p class="hint">يبدأ التشغيل من أول آية في السورة، ثم يكمل وحده حتى نهايتها. ' +
      'للتشغيل من آية معيّنة، افتح السورة واضغط على الآية. ' +
      'أثناء التلاوة يُضاء موضع الكلمة المقروءة، وتُضاء الآية كاملة حين لا يكون التوقيت دقيقًا.</p>' +
      '<div class="chips">';
    var have = reciterMeta(state.reciter).surahs || null;
    state.data.surahs.forEach(function (s) {
      if (have && have.indexOf(s.n) < 0) return;
      html += '<button class="chip" type="button" data-act="playsurah" data-s="' + s.n + '">' +
        '<span class="n">' + ar(s.n) + '</span><span>' + esc(s.name) + '</span></button>';
    });
    html += '</div>';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
  }

  // reciter search: hide rows that do not match, and any group left with none
  document.addEventListener('input', function (e) {
    var box = e.target;
    if (!box || box.id !== 'rc-search') return;
    var q = normAr(box.value.trim());
    var shown = 0;
    Array.prototype.forEach.call(el.view.querySelectorAll('.rc-group'), function (g) {
      var any = 0;
      Array.prototype.forEach.call(g.querySelectorAll('.reciter-row'), function (row) {
        var hit = !q || (row.getAttribute('data-name') || '').indexOf(q) >= 0;
        row.parentNode.hidden = !hit;
        if (hit) any++;
      });
      g.hidden = !any;
      shown += any;
    });
    var empty = el.view.querySelector('#rc-empty');
    if (empty) empty.hidden = shown > 0;
  });

  function renderMarks() {
    state.view = 'marks';
    setTab('marks');
    setTopbar({ title: 'العلامات', sub: state.marks.length ? ar(state.marks.length) + ' ' + ayahWord(state.marks.length) + ' محفوظة' : '' });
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
        (m.n ? '<div class="mark-name">' + esc(m.n) + '</div>' : '') +
        '<div class="mark-head">سورة ' + esc(su.name) + ' · الآية ' + ar(m.a) + '</div>' +
        '<div class="mark-text">' + esc(su.verses[m.a - 1]) + '</div></button>' +
        '<button class="icon-btn" type="button" aria-label="تسمية الموضع" data-act="renamemark" data-s="' +
        m.s + '" data-a="' + m.a + '">' + ICON.text + '</button>' +
        '<button class="icon-btn" type="button" aria-label="إزالة العلامة" data-act="unmark" data-s="' +
        m.s + '" data-a="' + m.a + '">' + ICON.bookmarkOn + '</button></div>';
    });
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
  }

  // صفحة تثبت النص: أعداد وبصمة تُحسب من الملف نفسه، لا أرقام مكتوبة.
  function txProve() {
    var f = document.getElementById('tx-facts');
    var h = document.getElementById('tx-hash');
    if (!f) return;
    var m = state.mushaf;
    if (m) {
      var pages = 0, minL = 99, maxL = 0, seen = {}, ayat = 0;
      Object.keys(m).forEach(function (k) {
        if (!/^[0-9]+$/.test(k)) return;
        pages++;
        var pg = m[k], n = (pg && pg.l) ? pg.l.length : 0;
        if (n < minL) minL = n; if (n > maxL) maxL = n;
        (pg && pg.l ? pg.l : []).forEach(function (line) {
          (line || []).forEach(function (run) {
            if (!run || typeof run[0] !== 'number') return;
            var key = run[0] + ':' + run[1];
            if (!seen[key]) { seen[key] = 1; ayat++; }
          });
        });
      });
      f.textContent = 'عدد الصفحات: ' + ar(pages) + ' · عدد الآيات: ' + ar(ayat) +
        ' · الأسطر في الصفحة: ' + (minL === maxL ? ar(minL) : ar(minL) + ' إلى ' + ar(maxL));
      /* 369: بطاقة «خط المصحف» تأخذ أرقامها من الحساب نفسه، فلا تختلف البطاقتان
         على شاشة واحدة. وثلاثة أرقام تُسجَّل وقت الرسم لتبقى شاهدة إن تكرّرت
         قراءة غريبة (رأينا مرة «١٥ إلى ١٥» ولم تتكرّر). */
      var mcP = document.getElementById('mc-pages');
      if (mcP) mcP.textContent = ar(pages);
      var mcL = document.getElementById('mc-lines');
      if (mcL) mcL.textContent = (minL === maxL ? ar(minL) : 'من ' + ar(minL) + ' إلى ' + ar(maxL));
      try { console.log('[txProve] pages=' + pages + ' ayat=' + ayat + ' minL=' + minL + ' maxL=' + maxL); } catch (e) {}
    } else {
      f.textContent = 'تُفتح هذه الأرقام بعد تحميل ملف النص.';
    }
    if (!h || !window.crypto || !crypto.subtle) return;
    // البايتات كما نُزّلت، لا النص بعد التحليل: نفس ما يحسبه من ينزّل الملف ويقيسه
    fetch('data/mushaf-v1421j.json', { cache: 'no-store' }).then(function (r) { return r.arrayBuffer(); })
      .then(function (ab) { return crypto.subtle.digest('SHA-256', ab); })
      .then(function (buf) {
        var b = new Uint8Array(buf), out = '';
        for (var i = 0; i < 32; i++) out += ('0' + b[i].toString(16)).slice(-2);
        /* 372: البصمة تُعرض كاملة ٦٤ خانة في نصّ واحد لاتيني.
           كان يُدسّ <br> في منتصفها فتُقرأ سطرين، وكان المُعرِّب يحوّل أرقامها
           إلى هندية فتصير «b٩c٧٥d٩e…» — قيمة لا تُلصق في فاحص. الآن
           data-latin تمنع التعريب، وuser-select:all يحدّدها بنقرة واحدة. */
        h.textContent = out;
      })
      .catch(function () { h.textContent = 'تُحسب عند الاتصال بالإنترنت مرة واحدة.'; });
  }

  function renderAbout() {
    state.view = 'about';
    setTab('settings');
    setTopbar({ title: 'عن التطبيق' });
    if (!state.editions) {
      getEditions().then(function () { if (state.view === 'about') renderAbout(); }).catch(function () {});
    }
    if (!state.mushaf) { loadMushaf(function () { if (state.view === 'about') txProve(); }); }
    // الصفحة قد تُعاد رسمها بعد وصول اللغات أو ملف النص، فيُمحى ما كُتب: نُعيد الحساب
    txProve();
    setTimeout(function () { if (state.view === 'about') txProve(); }, 300);
    setTimeout(function () { if (state.view === 'about') txProve(); }, 1200);
    el.view.className = '';

    /* ٢ يناير: «٤٤٢» وحدها ما بقتش تدل على نسخة واحدة — الباندل بيتغيّر والرقم ثابت.
       يُقرأ rev وsha من build.json نفسه، فالتقرير والجهاز يتكلمان بنفس الرقم. */
    (function () {
      try {
        fetch('build.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (b) {
          var e = document.getElementById('about-build');
          if (!e || !b) return;
          e.textContent = 'rev ' + (b.rev || '?') + ' · sha ' + String(b.sha || '').slice(0, 12);
        }).catch(function () {});
      } catch (eF) {}
    })();

    el.view.innerHTML =
      '<div class="about-card">' +
        '<h2>الإصدار</h2>' +
        '<p>هذا الجهاز يعمل الآن على الإصدار <b dir="ltr" style="display:inline-block" data-latin data-rev>' + esc(revText()) + '</b>' +
        '<span id="about-build" data-latin dir="ltr" style="display:block;font-size:12.5px;color:var(--ink-faint);margin-top:4px;font-family:ui-monospace,Menlo,Consolas,monospace !important;font-variant-numeric:lining-nums tabular-nums"></span>' +
        ' (يُقرأ من build.json المنشور، لا يُكتب بيد). إن اختلف عمّا نُشر فالنسخة المخزّنة قديمة: ' +
        'أغلق التطبيق وافتحه مرة أخرى.</p>' +
      '</div>' +
      '<div class="about-card" id="tx-card">' +
        '<h2>النص: من أين جاء، وكيف تتحقق منه</h2>' +
        '<p id="tx-facts">تُحسب هذه الأرقام من ملف النص نفسه عند فتح الصفحة، لا تُكتب بيد.</p>' +
        '<p>بصمة ملف النص (SHA-256): <span id="tx-hash" data-latin dir="ltr" style="display:block;white-space:normal;word-break:break-all;user-select:all;-webkit-user-select:all;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;letter-spacing:.04em;line-height:1.7">تُحسب…</span></p>' +
        '<p>وإن أردت التحقق بنفسك، نزّل ملف النص من موضع التطبيق نفسه واحسب بصمته، فستجدها كما هي هنا.</p>' +
      '</div>' +
      '<div class="about-card">' +
        '<h2>خط المصحف</h2>' +
        '<p>نص المصحف وترتيب صفحاته على مصحف المدينة النبوية المطبوع، بتقسيم مجمع الملك فهد لطباعة المصحف الشريف، ' +
        'الطبعة ١٤٢١هـ، <span id="mc-pages">…</span> صفحة، والأسطر في الصفحة <span id="mc-lines">…</span> كما في الطبعة، مأخوذًا من قاعدة بيانات المجمع. ' +
        'يُعرض النص بخط Scheherazade New في الوضع العادي. وفي وضع المصحف تُرسم الصفحة بخطوط مجمع الملك فهد لطباعة المصحف الشريف (QPC V2) صفحةً صفحة، كما في المطبوع. ' +
        'وأسطر الصفحة مثبّتة كما في الطبعة، لا يعيد المتصفح توزيعها. ' +
        'ولذلك لا يعمل زرّ حجم الخط في وضع المصحف: الصفحة تُرسم بمقاسها المطبوع. ' +
        'والفضل في النص والتقسيم للمجمع.</p>' +
      '</div>' +
      /* ٢ يناير: بطاقة «ألوان التجويد — دار المعرفة» أُزيلت — لا تلوين في التطبيق،
         فلا يُترك إسناد لشيء غير معروض. */
      
      '<div class="about-card privacy-note">' +
        '<h2>مجاني، بلا إعلانات، بلا تتبع</h2>' +
        '<p>لا إعلانات، ولا تحليلات، ولا حساب، ولا نجمع أي بيانات عنك. ' +
        'آخر موضع قراءة، والعلامات، واختيار القارئ وحجم الخط تُحفظ على جهازك وحده، ' +
        'ولا تُرسل إلى أي جهة.</p>' +
        '<p>لا يوجد حساب ولا مزامنة سحابية: المزامنة تحتاج حسابًا وخادمًا وتتبّعًا، وقد وعدناك بلا حساب ولا تتبع. ' +
        'لذلك تُحفظ العلامات على جهازك، ويمكنك تصديرها واستعادتها من الإعدادات.</p>' +
        '<p>الاتصال بالإنترنت يُستخدم للمحتوى وحده: صوت التلاوة من mp3quran.net، ' +
        'والتفسير من Quran.com، والترجمة وقائمة اللغات من AlQuran Cloud، وتوقيتات الكلمات من huggingface.co. ' +
        'نص القرآن كامل محفوظ داخل التطبيق ويعمل دون إنترنت. أما في وضع المصحف فخط الصفحة يُنزَّل مرة ' +
        'واحدة عند أول فتح لها، ثم يبقى محفوظًا ويعمل دون إنترنت بعد ذلك. ' +
        'وكذلك كل تفسير أو ترجمة فتحتها من قبل، وملف الأذان مضمَّن في التطبيق.</p>' +
        '<p><a class="policy-link" href="privacy.html" target="_blank" rel="noopener">سياسة الخصوصية كاملة</a>' +
        ' · <a class="policy-link" href="terms.html" target="_blank" rel="noopener">شروط الاستخدام</a>' +
        ' · <a class="policy-link" href="sources.html" target="_blank" rel="noopener">المصادر والتحقق</a></p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>التفسير والترجمة</h2>' +
        '<p>اضغط على أي آية ثم «التفسير» أو «الترجمة». التفاسير المتاحة: ' +
        TAFSIRS.map(function (t) { return t.name; }).join('، ') + '.</p>' +
        '<p>الترجمات تُقدَّم من AlQuran Cloud، ويعرض الآن ' +
        (state.editions ? arCountPhrase(state.editions.length, 'ترجمة واحدة', 'ترجمتان', 'ترجمات', 'ترجمة') + ' في ' + arCountPhrase(Object.keys(state.editions.reduce(function (o, e) { o[e.language] = 1; return o; }, {})).length, 'لغة واحدة', 'لغتان', 'لغات', 'لغة') : 'ترجمات في عشرات اللغات') +
        '. اختر اللغة من داخل شاشة الترجمة.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>الإعدادات</h2>' +
        '<div class="setting-row"><span>حجم خط الآيات</span><span class="seg" id="seg-font">' +
          [0, 1, 2, 3].map(function (i) {
            return '<button type="button" data-act="font" data-i="' + i + '" aria-pressed="' +
              (state.fontSize === i) + '">' + ['أ', 'أ+', 'أ++', 'أ+++'][i] + '</button>';
          }).join('') + '</span></div>' +
        '<div class="setting-row"><span>المظهر</span><span class="seg" id="seg-theme">' +
          '<button type="button" data-act="theme" data-v="light" aria-pressed="' +
            (state.theme === 'light' && state.themeMode === 'light') + '">نهاري</button>' +
          '<button type="button" data-act="theme" data-v="dark" aria-pressed="' +
            (state.theme === 'dark' && state.themeMode === 'dark') + '">ليلي</button>' +
          '<button type="button" data-act="theme" data-v="auto" aria-pressed="' +
            (state.themeMode === 'auto') + '">تلقائي</button>' + '</span></div>' +
        '<p class="hint">«تلقائي» يتبع إعداد الليل في جهازك، ويتغيّر معه بلا إعادة فتح.</p>' +
        '<div class="setting-row"><span>حجم الواجهة</span><span class="seg" id="seg-scale">' +
          [[1, 'عادي'], [1.12, 'كبير'], [1.25, 'أكبر']].map(function (o) {
            return '<button type="button" data-act="scale" data-v="' + o[0] + '" aria-pressed="' +
              (Math.abs((state.uiScale || 1) - o[0]) < 0.01) + '">' + o[1] + '</button>';
          }).join('') + '</span></div>' +
        '<p class="hint">يكبّر الواجهة كلها — الأشرطة والأزرار والقوائم والنصّ — لا خطّ المصحف وحده.</p>' +
        '<div class="setting-row"><span>تباين عالٍ</span><span class="seg" id="seg-hc">' +
          '<button type="button" data-act="hc" data-v="1" aria-pressed="' + (!!state.hiContrast) + '">مفعّل</button>' +
          '<button type="button" data-act="hc" data-v="0" aria-pressed="' + (!state.hiContrast) + '">متوقف</button>' +
        '</span></div>' +
        '<p class="hint">يرفع تباين الواجهة وحدها — الحبر والخطوط والأزرار. لا يغيّر نصّ المصحف ولا ألوان التجويد.</p>' +
        '<div class="setting-row"><span>وضع عمى الألوان</span><span class="seg" id="seg-cvd">' +
          '<button type="button" data-act="cvd" data-v="1" aria-pressed="' + (!!state.cvd) + '">مفعّل</button>' +
          '<button type="button" data-act="cvd" data-v="0" aria-pressed="' + (!state.cvd) + '">متوقف</button>' +
        '</span></div>' +
        '<p class="hint">يضيف شكلًا تحت كل حكم تجويد مع لونه: خطّ مزدوج للإخفاء، منقّط للإدغام، متقطّع للقلقلة، ' +
        'متموّج للمدّ اللازم، وفوق الخط للتفخيم. لا يمسّ صفحة المصحف المطبوعة.</p>' +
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
        '<h2>المكتبة</h2>' +
        '<p>السيرة النبوية: النص من «السيرة النبوية» لابن هشام، طبعة مصطفى البابي الحلبي، '
        + 'تحقيق مصطفى السقا وإبراهيم الأبياري وعبد الحفيظ الشلبي، ١٣٧٥هـ / ١٩٥٥م. '
        + 'والاقتباسات قصيرة، وكل واحدة منسوبة إلى صفحتها في تلك الطبعة.</p>' +
        '<p>حصن المسلم: النص والتخريج من «حصن المسلم من أذكار الكتاب والسنة» '
        + 'لسعيد بن علي بن وهف القحطاني.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>المصادر</h2>' +
        '<ul>' +
          '<li>نص القرآن (الرسم العثماني): مشروع تنزيل — <a href="https://tanzil.net" target="_blank" rel="noopener">tanzil.net</a></li>' +
          '<li>التلاوات: <a href="https://www.mp3quran.net" target="_blank" rel="noopener">mp3quran.net</a></li>' +
          '<li>توقيت الكلمات: Voltaro Studio، رخصة CC-BY 4.0، على تسجيلات mp3quran.net<br>' +
            '<span dir="ltr" style="display:inline-block;font-size:11.5px;color:var(--ink-faint)">' +
            'Word timings: quran-word-align by Voltaro Studio (CC-BY 4.0), ' +
            'on recordings and ayah timings from mp3quran.net.</span></li>' +
          '<li>التفسير: واجهة Quran.com (api.quran.com)</li>' +
          '<li>غريب القرآن (معاني الكلمات الغريبة): «تذكرة الأريب في تفسير الغريب» لابن الجوزي (ت ٥٩٧هـ) ' +
            'و«التبيان في تفسير غريب القرآن» لابن الهائم (ت ٨١٥هـ)، من ' +
            '<a href="https://quranpedia.net" target="_blank" rel="noopener">الموسوعة القرآنية quranpedia.net</a> ' +
            '· إصدار 2026-12-26. والكتابان تراثيان، والمعاصر منهما لم يُضمَّ.</li>' +
          '<li>الترجمة: لا تُعرض في التطبيق إلا ترجمة تحمل اسم مؤلفها وينطبق عليها معيار '
            + 'العقيدة الذي بُني عليه: أهل السنة والجماعة. ولذلك <b>لا توجد الآن ترجمة فارسية '
            + 'ولا طاجيكية</b> تستوفي الشرطين: كل الترجمات الفارسية الثلاث عشرة في المصدر '
            + 'والطاجيكية الوحيدة لمؤلفين من المدرسة الشيعية، فحُجبت كلها. والقرآن بالعربية '
            + 'هو الأصل، وتُضاف الترجمة الفارسية حين تُوجد ترجمة سنية موثوقة. '
            + 'واليابانية والكورية حُجبتا لأن المصدر لا يسمّي مترجمهما، ولا يُكتب اسم بغير دليل.</li>' +
          '<li>الترجمة: AlQuran Cloud، ونص الترجمات من مشروع تنزيل ' +
            '<a href="https://tanzil.net/trans/" target="_blank" rel="noopener">tanzil.net/trans</a>، ' +
            'وهو مصدرها الأصلي وشروط استخدامه تخصّ الاستخدام غير التجاري. '
            + 'والتطبيق لا يحفظ نصوص الترجمات ولا يفحصها: تُجلب عند الطلب وتُعرض باسم طبعتها كما '
            + 'تعرّف بها الخدمة نفسها، فما فيها من مصدرها لا منّا</li>' +
          '<li>الخطوط: Scheherazade New و IBM Plex Sans Arabic (رخصة SIL Open Font). وخطوط صفحات ' +
            'المصحف (QPC V2) ملكٌ لمجمع الملك فهد لطباعة المصحف الشريف، ونأخذها عن طريق مؤسسة القرآن ' +
            '<span dir="ltr" style="display:inline-block;font-size:11.5px;color:var(--ink-faint)">Quran page fonts: King Fahd Complex for the Printing of the Holy Quran (KFGQPC), served via Quran Foundation.</span> (المالك هو المجمع، والمؤسسة مستضيف)</li>' +
        '</ul>' +
        '<p style="margin-top:10px;font-size:12.5px">' +
        'نص القرآن الكريم من طبعة مجمع الملك فهد لطباعة المصحف الشريف ١٤٢١هـ؛ وأصله الرقمي الأول النص العثماني لمشروع تنزيل (tanzil.net). ' +
        'وربط الموقع tanzil.net، ويجب أن تبقى ملاحظة حقوق النشر هذه مع النص. ' +
        'يرجى متابعة التحديثات على tanzil.net/updates.</p>' +
        '<p style="font-size:12.5px">نص القرآن هنا هو نص تنزيل بالرسم العثماني، ' +
        'وهو نص مُراجع ومُدقّق ومطابق لمصحف المدينة النبوية، وعدد آياته ٦٢٣٦ آية. ' +
        'لذلك يبقى النص صحيحًا كاملًا حتى لو لم تكن تلاوة قارئ معيّن متوفرة.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>القراءة المتصلة</h2>' +
        '<p>العرض المتصل مرتّب على هيئة صفحة مطبوعة: نص متصل مضبوط الطرفين، وعلامات نهاية الآيات، ' +
        'وإطار الصفحة، وشريط اسم السورة. وحدود الصفحات هي تقسيم مصحف المدينة الحقيقي (٦٠٤ صفحات) ' +
        'كما في طبعة مجمع الملك فهد ١٤٢١هـ، مأخوذة من ملف التخطيط المحفوظ مع التطبيق (data/pages.json).</p>' +
        '<p style="font-size:12.5px">هذا ليس نسخة طبق الأصل من مصحف المدينة: فواصل الأسطر داخل الصفحة ' +
        'يحسبها المتصفح حسب حجم الشاشة وحجم الخط، لا كما في الطبعة المطبوعة. يمكنك التبديل بين ' +
        '«صفحة مصحف» و«آية آية» من الإعدادات أو من زر الكتاب أعلى شاشة القراءة.</p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>صوت الأذان</h2>' +
        '<p>تسجيل أذان من المسجد الحرام بمكة المكرمة، من ويكيميديا كومنز، برخصة ' +
        '<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>، ' +
        'تصوير ورفع Seyfula Islam.</p>' +
        '<p style="font-size:12.5px"><a href="https://commons.wikimedia.org/wiki/File:Adhan,_Great_Mosque_of_Mecca_-_Jan_21,_2013.webm" target="_blank" rel="noopener">ملف المصدر على ويكيميديا كومنز</a> — ' +
        'أُعيد ترميزه إلى ملف صوتي أحادي القناة ٤٨ كيلوبت لتقليل حجمه، والمدة ٣:١٧.</p>' +
        '<p>وتسجيل أذان ثانٍ للمؤلف Andrewler من ويكيميديا كومنز، برخصة ' +
        '<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>، ' +
        'أُعيد ترميزه إلى ٦٤ كيلوبت أحادي القناة.</p>' +
        /* ٢ يناير: BY-SA تُلزم المشتق بنفس الرخصة. فالسطر يقول رخصة الملف الذي
           عندنا، لا رخصة أصله وحده — والملفان يحملان رخصتهما في المستودع أيضًا. */
        '<p style="font-size:12.5px">وهذا الملف المُعاد ترميزه عملٌ مشتق، ومرخَّص هو أيضًا برخصة ' +
        '<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> — ' +
        'بنفس رخصة أصله. وملف الأذان الأول (CC BY 3.0) مُعاد ترميزه كذلك، ورخصته مذكورة في ملف الرخصة المرافق له في المستودع.</p>' +
        '<p style="font-size:12.5px"><a href="https://commons.wikimedia.org/wiki/File:Azan.ogg" target="_blank" rel="noopener">ملف المصدر الثاني على كومنز</a></p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>صدقة جارية</h2>' +
        '<p>هذا التطبيق صدقة جارية عن <strong>محمد محمود عبد العال محمد</strong> — ' +
        'مجاني بالكامل، بلا إعلانات ولا تبرعات ولا مقابل.</p>' +
        '<p>نسأل الله أن ينفع به، وأن يجعله صدقة جارية له ولمن قرأ فيه.</p>' +
        '<p style="color:var(--ink-faint);font-size:12.5px;margin-top:12px">' +
        'النص: ٦٢٣٦ آية · ' + ar(RECITERS.length) + ' قارئ · ' + ar(TAFSIRS.length) + ' تفسير</p>' +
      '</div>';
  }

  /* ---------------- player ---------------- */

  function markPlaying(a) {
    Array.prototype.forEach.call(document.querySelectorAll('.ayah'), function (n) {
      n.classList.toggle('playing', +n.dataset.a === a);
    });
  }

  // البند ٢: المشغل المصغّر يعرض القارئ والسورة والتقدم. الشريط المختصر كان
  // يُخفي سطر القارئ؛ يُعاد هنا سطرًا صغيرًا واحدًا، والبقية كما هي.
  function ayahSheetCSS() {
    sheetFitCSS();   /* ٤١٩: سقف ارتفاع الورقة + تمرير داخلي */
    if (document.getElementById('ay-css')) return;
    var st = document.createElement('style');
    st.id = 'ay-css';
    st.textContent = '.ayah-count{font-size:12px;color:var(--ink-faint,#777);margin:2px 0 8px;text-align:center}' +
      /* البند ٥ من الأمانة العلمية: كل بطاقة تقول نوعها قبل نصّها. النوع
         المنقول يحمل اسم مصدره، وغير المنقول يقول صريحًا إنه ليس من مصدر. */
      '.as-kind{display:inline-flex;align-items:baseline;gap:6px;font-family:var(--ui);font-size:11.5px;'
      + 'line-height:1.2;padding:4px 10px;border-radius:999px;border:1px solid var(--line,#ddd);margin:0 0 8px}' +
      '.as-kind small{font-size:11px;opacity:.85}' +
      '.as-kind.k-tafsir{background:rgba(20,83,63,.09);border-color:rgba(20,83,63,.28);color:#14533f}' +
      '.as-kind.k-gharib{background:rgba(60,90,120,.09);border-color:rgba(60,90,120,.28);color:#3c5a78}' +
      '.as-kind.k-trans{background:rgba(90,90,90,.08);border-color:rgba(90,90,90,.22);color:#555}' +
      '.as-kind.k-note{background:rgba(163,129,47,.10);border-color:rgba(163,129,47,.35);color:#7a5f1e;border-style:dashed}' +
      'html[data-theme="dark"] .as-kind.k-tafsir{background:rgba(111,191,155,.14);border-color:rgba(111,191,155,.34);color:#8ff0c2}' +
      'html[data-theme="dark"] .as-kind.k-gharib{background:rgba(140,170,210,.14);border-color:rgba(140,170,210,.32);color:#b7cbe4}' +
      'html[data-theme="dark"] .as-kind.k-trans{background:rgba(200,200,200,.10);border-color:rgba(200,200,200,.24);color:#cfcfcf}' +
      'html[data-theme="dark"] .as-kind.k-note{background:rgba(200,169,79,.14);border-color:rgba(200,169,79,.38);color:#f0d696}' +
      '.asheet-rec{padding:2px 14px 6px}' +
      '.asheet-rec-label{font-size:12px;color:var(--ink-faint,#777);margin-bottom:4px}' +
      '.asheet-rec-list{max-height:36vh;overflow-y:auto;-webkit-overflow-scrolling:touch;' +
        'border:1px solid var(--line);border-radius:10px;background:var(--btn-bg,#fff)}' +
      '.asheet-rec-list .rec-pick{display:block;width:100%;text-align:start;font:inherit;font-size:13px;' +
        'padding:7px 10px;border:0;border-bottom:1px solid var(--line);background:transparent;color:inherit;cursor:pointer}' +
      '.asheet-rec-list .rec-pick:last-child{border-bottom:0}' +
      '.asheet-rec-list .rec-pick.on{color:var(--accent);font-weight:600}';
    document.head.appendChild(st);
  }
  function playerMiniCSS() {
    if (document.getElementById('pl-mini-css')) return;
    var st = document.createElement('style');
    st.id = 'pl-mini-css';
    st.textContent = '#player.slim .pl-sub{display:block;font-size:11.5px;line-height:1.5;opacity:.8;margin-top:1px}' +
      '#player.slim .pl-title{font-size:13px}';
    document.head.appendChild(st);
  }
  /* ---------------- تكرار آية أو نطاق بعدد (البند ٣) ----------------
     النطاق داخل سورة واحدة. الصوت يمشي كما هو حتى يبلغ بداية الآية التي بعد
     آخر آية في النطاق: إن بقي عدّ رجع إلى أول النطاق، وإن انتهى العدّ مضى إلى
     ما بعد النطاق وحده. لا شيء من هذا يُكتب على الصفحة المطبوعة. */
  function repNote() {
    var r = state.rep;
    if (!r) return '';
    var what = r.from === r.to ? 'الآية ' + ar(r.from) : 'الآيات ' + ar(r.from) + '–' + ar(r.to);
    return 'تكرار ' + what + ' · ' + ar(Math.min(r.done + 1, r.n)) + ' من ' + ar(r.n);
  }

  function repPaint() {
    var n = document.getElementById('pl-rep-note');
    if (!n) return;
    n.textContent = repNote() || (REPEAT_NOTE[state.repeat] || '');
  }

  function repClear() {
    state.rep = null;
    repPaint();
  }

  function repStart(s, from, to, n) {
    state.rep = { s: s, from: from, to: to, n: n, done: 0 };
    repPaint();
    playAyah(s, from);
  }

  function repTick() {
    var r = state.rep;
    if (!r) return false;
    var p = state.playing;
    if (!p || p.s !== r.s || p.a < r.from || p.a > r.to) { repClear(); return false; }
    var t = state.timings[r.s];
    var end = ayahStart(t, r.to + 1);
    if (end == null) return false;            // نهاية السورة: 'ended' يتولّاه
    if (el.audio.currentTime * 1000 < end - 80) return false;
    if (r.done + 1 < r.n) {
      r.done++;
      var st = ayahStart(t, r.from);
      if (st != null) { try { el.audio.currentTime = st / 1000; } catch (e) {} }
      state.playing = { s: r.s, a: r.from };
      updatePlayer();
      repPaint();
      return true;
    }
    var sN = r.s, toA = r.to;
    repClear();
    if (toA < surah(sN).verses.length) playAyah(sN, toA + 1);
    return false;
  }

  /* ---------------- مؤقت النوم (البند ٤) ----------------
     يعدّ بالوقت الحقيقي، ووقته محفوظ فيبقى بعد إغلاق التطبيق. عند انتهائه
     يقف الصوت، والسطر يقول إن الوقوف كان من المؤقت لا من عطل. */
  var SLEEP_STEPS = [0, 5, 10, 15, 30, 60];
  var sleepTick = null;

  function sleepLeftMs() { return Math.max(0, (+store.get('sleepEnd', 0) || 0) - Date.now()); }
  function sleepLabel() {
    var ms = sleepLeftMs();
    if (!ms) return 'متوقف';
    return ar(Math.ceil(ms / 60000)) + ' دقيقة';
  }
  function sleepLine() {
    var box = document.getElementById('pl-sleep');
    if (!sleepLeftMs()) { if (box && box.parentNode) box.parentNode.removeChild(box); return; }
    if (!box) {
      box = document.createElement('div');
      box.id = 'pl-sleep';
      box.setAttribute('role', 'status');
      box.style.cssText = 'padding:0 14px 7px;font-size:12px;line-height:1.5;color:#cfc4a6;text-align:right;';
      el.player.appendChild(box);
    }
    box.textContent = 'مؤقت النوم: ' + sleepLabel();
  }
  function sleepSet(min) {
    store.set('sleepEnd', min ? Date.now() + min * 60000 : 0);
    state.sleepEnd = store.get('sleepEnd', 0);
    if (sleepTick) { clearInterval(sleepTick); sleepTick = null; }
    if (min) sleepTick = setInterval(sleepCheck, 1000);
    sleepLine();
  }
  function sleepCheck() {
    if (sleepLeftMs() > 0) { sleepLine(); return; }
    store.set('sleepEnd', 0);
    state.sleepEnd = 0;
    if (sleepTick) { clearInterval(sleepTick); sleepTick = null; }
    sleepLine();
    if (state.playing && !el.audio.paused) {
      try { el.audio.pause(); } catch (e) {}
      showFailLine('توقّف الصوت — انتهى مؤقت النوم.');
    } else if (state.playing) {
      showFailLine('انتهى مؤقت النوم.');
    }
    if (document.querySelector('.sheet-more')) openMoreSheet();
  }
  function sleepStep() {
    var left = sleepLeftMs();
    var cur = left ? Math.ceil(left / 60000) : 0;
    var idx = 0, best = 1e9, i, d;
    for (i = 0; i < SLEEP_STEPS.length; i++) {
      d = Math.abs(SLEEP_STEPS[i] - cur);
      if (d < best) { best = d; idx = i; }
    }
    var nxt = SLEEP_STEPS[(idx + 1) % SLEEP_STEPS.length];
    sleepSet(nxt);
    return nxt;
  }

  /* ---------------- سجل التلاوة (البند ٦) ----------------
     على الجهاز وحده: كل جلسة بسورتها وآياتها وثوانيها. الجلسة التي تُقطع
     وتُستأنف في السورة نفسها خلال عشر دقائق تُدمج في سطر واحد. */
  function logAll() {
    var a = store.get('listenlog', []);
    return Object.prototype.toString.call(a) === '[object Array]' ? a : [];
  }
  function logSave(a) { store.set('listenlog', a.slice(0, 80)); }
  function logSummary() {
    var a = logAll(), i, today = 0, d0 = new Date();
    d0.setHours(0, 0, 0, 0);
    for (i = 0; i < a.length; i++) if ((a[i].ts || 0) >= d0.getTime()) today += a[i].sec || 0;
    if (!a.length) return 'لا شيء بعد';
    return ar(a.length) + ' جلسة · ' + ar(Math.round(today / 60)) + ' دقيقة اليوم';
  }
  var logSess = null;
  function logStart() {
    if (!state.playing || logSess) return;
    logSess = { s: state.playing.s, a0: state.playing.a, t: Date.now() };
  }
  function logStop() {
    var g = logSess;
    logSess = null;
    if (!g || !state.playing) return;
    var sec = Math.round((Date.now() - g.t) / 1000);
    if (sec < 5) return;                    // أقل من خمس ثوانٍ لا يُحسب استماعًا
    var a = logAll(), last = a[0], a1 = state.playing.a;
    if (last && last.s === g.s && (Date.now() - (last.ts || 0)) < 10 * 60000) {
      last.sec = (last.sec || 0) + sec;
      last.a1 = a1;
      last.ts = Date.now();
      a[0] = last;
    } else {
      a.unshift({ s: g.s, a0: g.a0, a1: a1, sec: sec, ts: Date.now() });
    }
    logSave(a);
  }

  var LOG_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function logSheet() {
    rangeCSS();
    var a = logAll();
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    var rows = '';
    for (var i = 0; i < a.length && i < 40; i++) {
      var e = a[i], d = new Date(e.ts || 0);
      var mins = Math.round((e.sec || 0) / 60);
      var dur = (e.sec || 0) < 60 ? ar(e.sec || 0) + ' ثانية' : ar(mins) + ' دقيقة';
      var ay = (e.a0 === e.a1) ? 'الآية ' + ar(e.a0) : 'الآيات ' + ar(e.a0) + '–' + ar(e.a1);
      var when = ar(d.getDate()) + ' ' + (LOG_MONTHS[d.getMonth()] || '') + ' · ' + ar(d.getHours()) + ':' + ('0' + d.getMinutes()).slice(-2);
      rows += '<div class="lg-row"><span class="lg-n">سورة ' + esc((surah(e.s) || {}).name || e.s) + ' · ' + ay + '</span>' +
        '<span class="lg-d">' + esc(when) + '</span><span class="lg-t">' + dur + '</span></div>';
    }
    back.innerHTML =
      '<div class="sheet sheet-range" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">سجل التلاوة</div>' +
        '<p class="rg-info lg-info">' + (a.length
          ? esc(logSummary()) + ' — محفوظ على جهازك وحده، ولا يُرسل إلى أي مكان.'
          : 'لم تُسجَّل جلسة استماع بعد. يبدأ السجل من أول تلاوة تسمعها.') + '</p>' +
        (rows ? '<div class="sheet-scroll lg-list">' + rows + '</div>' : '') +
        (a.length ? '<div class="rg-btns"><button type="button" data-lgact="clear">مسح السجل</button></div>' : '') +
      '</div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-lgact]');
      if (!b) { if (ev.target === back) back.remove(); return; }
      if (b.getAttribute('data-lgact') === 'clear') { logSave([]); back.remove(); openMoreSheet(); }
    });
  }

  function updatePlayer() {
    playerMiniCSS();
    var p = state.playing;
    if (!p) {
      // استئناف واحد: الموضع المحفوظ يظهر جاهزًا في المشغّل، وضغطة واحدة تُشغّل
      // الصوت من الآية وتقلب الصفحة إليها معًا — لا استئناف للصفحة وآخر للصوت
      /* اللافتة تصف آخر موضع سُمع منه، لا الصفحة التي أمام القارئ: كانت تظهر
         على أي صفحة بنفس النصّ، وضغط التشغيل يبدأ من أوّل آية في الصفحة لا من
         الآية المكتوبة عليها. تظهر الآن فقط إذا كان القارئ واقفًا على صفحة
         الموضع نفسه؛ وإلا تختفي — الاختفاء أصدق من لافتة لا تصف ما تراه. */
      var pendHere = false;
      if (state.pending) {
        try {
          /* الحكم من الورقة نفسها: هل الآية المحفوظة مرسومة على الصفحة التي
             أمام القارئ؟ لا من صفحة محسوبة ولا من حالة قد تتأخّر عن الرسم. */
          pendHere = !!document.querySelector('.m-page [data-s="' + state.pending.s +
            '"][data-a="' + state.pending.a + '"]');
        } catch (eP) { pendHere = false; }
      }
      if (state.pending && pendHere) {
        el.player.classList.add('on');
        el.plTitle.textContent = 'تابع: سورة ' + surah(state.pending.s).name + ' · الآية ' + ar(state.pending.a);
        el.plSub.textContent = 'ضغطة واحدة تكمل الصوت والصفحة من هنا';
        el.plReciter.textContent = reciterName(state.reciter);
        el.progress.style.width = '0%';
        setPlayingIcon(false);
        document.title = 'المصحف';
        return;
      }
      el.player.classList.remove('on');
      document.title = 'المصحف';
      return;
    }
    el.player.classList.add('on');
    el.plTitle.textContent = 'سورة ' + surah(p.s).name + ' · الآية ' + ar(p.a);
    var rm = reciterMeta(state.reciter);
    /* 357: أي رسالة تقول للقارئ يعمل إيه تُكتب في سطر الفشل بعرض الشريط كله
       وتلفّ على سطرين — لا تُحشر في سطر فرعي سطر واحد يُقصّ بنقاط. القصّ كان
       يشيل بالظبط التعليمة: «اختر قارئًا آخر» و«نزّلها من المزيد». */
    var instr = state.gap
      ? reciterName(state.reciter) + ' لم يسجّل سورة ' + surah(state.gap).name + ' — اختر قارئًا آخر من «القارئ»'
      : state.audioFailed
      ? (navigator.onLine === false
        ? 'هذه السورة غير منزّلة على جهازك، ولا يوجد اتصال الآن. نزّلها من «المزيد» عند وجود اتصال، وبعدها تعمل بلا إنترنت.'
        : 'تعذّر تحميل التلاوة — تحقّق من الاتصال')
      : '';
    if (instr) showFailLine(instr);
    el.plSub.textContent = instr ? 'متوقّف' : (rm && rm.g === 'o'
        ? esc(rm.name) + ' · التلاوة ' + rm.riwayah + ' والنص حفص'
        : (state.timings[p.s] === null
          ? 'التلاوة تعمل — لا يتوفر توقيت الآيات لهذه السورة، فلن تتزامن.'
          : ar(p.a) + ' من ' + ar(surah(p.s).verses.length)));
    // اسم القارئ يُكتب مرة واحدة في زرّه. السطر الثاني يحمل التقدّم أو سبب
    // الفشل، ولا يعيد الاسم — كان يُطبع «محمد رفعت · محمد رفعت».
    el.plReciter.textContent = reciterName(state.reciter);
    /* 357: رسالة «لم يسجّل هذه السورة» كانت في سطر فرعي سطر واحد فتُقصّ بنقاط،
       فيختفي بالضبط الجزء الذي يقول للقارئ ما يفعل («اختر قارئًا آخر»). صارت في
       سطر الفشل الذي يأخذ عرض الشريط ويلفّ على سطرين. */
    /* عنصر بلا مصدر ليس «يعمل»: بعد «لم يسجّل هذه السورة» يُزال src ويبقى
       paused=false، فكان الزر يعرض «إيقاف مؤقت» فوق صمت — يقول للمستخدم إن
       شيئًا يعمل وهو لا يعمل. */
    setPlayingIcon(!el.audio.paused && !state.gap && !state.audioFailed && !!el.audio.getAttribute('src'));
    document.title = 'سورة ' + surah(p.s).name + ' · ' + ar(p.a);
  }

  // سطر الفشل يُكتب كاملًا: يُسمح له بسطرين بدل القصّ بنقاط، لأن القصّ يقصّ
  // بالضبط الجزء الذي يقول للقارئ ما يفعل
  function showFailLine(text) {
    if (!el.player) return;
    var box = document.getElementById('pl-fail');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pl-fail';
      box.setAttribute('role', 'status');
      // سطر الفشل في صفّه هو، بعرض الشريط كله: الرسالة تقول للقارئ ما يفعل،
      // فلا تُحشر بجانب اسم القارئ كأنها سطر فرعي
      box.style.cssText = 'padding:2px 14px 9px;font-size:12.5px;line-height:1.55;color:#f0d696;text-align:right;';
      el.player.appendChild(box);
    }
    box.textContent = text;
    if (el.plSub) el.plSub.textContent = '';
  }
  function clearFailLine() {
    var box = document.getElementById('pl-fail');
    if (box && box.parentNode) box.parentNode.removeChild(box);
  }

  function setPlayingIcon(isPlaying) {
    if (isPlaying) clearFailLine();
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
          { src: (window.__ICONS && window.__ICONS['192']) || 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: (window.__ICONS && window.__ICONS['512']) || 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      });
      navigator.mediaSession.playbackState = el.audio.paused ? 'paused' : 'playing';
    } catch (e) {}
  }

  // ---- timings, highlight ------------------------------------------------
  function loadTimings(s, then) {
    if (state.timings[s] !== undefined) { if (then) then(state.timings[s]); return; }
    var slug = reciterMeta(state.reciter).slug;
    // 118 reciters have no timing files at all: without this guard every ayah
    // would request null/001.json and fail. No highlight beats a failed request.
    if (!slug) { if (then) then(null); return; }
    var url = TIMING_BASE + slug + '/' + pad3(s) + '.json';
    var key = 'timings-' + slug + '-' + pad3(s);
    var cached = (window.caches && caches.open) ? caches.open('quran-timings').then(function (c) {
      return c.match(key);
    }).catch(function () { return null; }) : Promise.resolve(null);
    cached.then(function (hit) {
      if (hit) return hit.json();
      return fetch(url).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        var copy = r.clone();
        if (window.caches && caches.open) {
          caches.open('quran-timings').then(function (c) { c.put(key, copy); }).catch(function () {});
        }
        return r.json();
      });
    }).then(function (d) {
      state.timings[s] = (d && typeof d === 'object') ? d : null;
      if (then) then(state.timings[s]);
    }).catch(function () {
      state.timings[s] = null;
      if (then) then(null);
    });
  }

  function ayahStart(t, a) {
    var w = t && t[a];
    return (w && w.length) ? w[0][1] : null;
  }

  // the reader sees a word lit only when the aligner was sure of it; a whole
  // ayah whose words are not all clear is lit as an ayah instead.
  // an ayah can be drawn as several fragments — one per line it runs across on a
  // mushaf page — so every fragment with this ayah's number is lit, and a word is
  // looked for in the fragment that holds it.
  function paintAyah(a, wi) {
    // الحفظ لا يكفي: صفحة المصحف تُعاد رسمًا حين يصل خطّها أو تُقلب، فتذهب
    // العلامة من الشاشة ويظنّ الحفظ أنه رسمها. فنتأكد أن ضوءًا ما موجود فعلًا.
    if (lastPaint.a === a && lastPaint.w === wi &&
        document.querySelector('.hl-ayah, .w.hl, .q.hl')) return;
    if (lastPaint.a > 0) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-a="' + lastPaint.a + '"]'), function (n) {
        n.classList.remove('hl-ayah');
        Array.prototype.forEach.call(n.querySelectorAll('.w.hl, .q.hl'), function (w) { w.classList.remove('hl'); });
      });
    }
    var frags = document.querySelectorAll('[data-a="' + a + '"]');
    Array.prototype.forEach.call(frags, function (n) {
      n.classList.remove('hl-ayah');
      Array.prototype.forEach.call(n.querySelectorAll('.w.hl, .q.hl'), function (w) { w.classList.remove('hl'); });
    });
    if (wi === null) {
      Array.prototype.forEach.call(frags, function (n) { n.classList.add('hl-ayah'); });
    } else {
      var want = wi + 1;   // the data numbers the ayah's words from 1
      var lit = false;
      for (var i = 0; i < frags.length && !lit; i++) {
        var f = frags[i];
        // صفحة المصحف تكتب كلماتها .q[data-w]، وقائمة الآيات .w بالترتيب.
        // كان البحث عن .w وحده، فلا يُضاء شيء في وضع المصحف — وهو ما شكاه محمد.
        var qn = f.querySelectorAll('.q[data-w]');
        var w0q = parseInt(f.getAttribute('data-w0') || '1', 10);
        for (var qi = 0; qi < qn.length; qi++) {
          if (parseInt(qn[qi].getAttribute('data-w'), 10) === want) { qn[qi].classList.add('hl'); lit = true; break; }
        }
        // ترقيم كلمات المقطع يبدأ من data-w0 لا من ١، فتُجرَّب المواضع أيضًا
        if (!lit && want >= w0q && (want - w0q) < qn.length) { qn[want - w0q].classList.add('hl'); lit = true; }
        if (lit) break;
        var w0 = w0q;
        var nodes = f.querySelectorAll('.w');
        if (want >= w0 && want < w0 + nodes.length) {
          nodes[want - w0].classList.add('hl');
          lit = true;
        }
      }
      // كلمة لم تُطابق: تُضاء الآية كلها بدل أن يبقى الصوت بلا علامة
      if (!lit) Array.prototype.forEach.call(frags, function (n) { n.classList.add('hl-ayah'); });
    }
    // لا تُحفظ المحاولة إن لم يوجد للآية عنصر على الشاشة: الصفحة قد تكون
    // أُعيد رسمها للتوّ، فتُترك الفرصة للنبضة التالية بدل أن يبقى الموضع بلا ضوء.
    if (frags.length) lastPaint = { a: a, w: wi };
    else lastPaint = { a: -1, w: -2 };
  }

  function clearHighlight() {
    Array.prototype.forEach.call(document.querySelectorAll('.hl-ayah'), function (n) { n.classList.remove('hl-ayah'); });
    Array.prototype.forEach.call(document.querySelectorAll('.w.hl, .q.hl'), function (n) { n.classList.remove('hl'); });
    lastPaint = { a: -1, w: -2 };
  }

  function hlTick() {
    var p = state.playing;
    if (!p || state.hlOff || state.view !== 'read') return;
    var t = state.timings[p.s];
    if (!t) return;
    var ms = el.audio.currentTime * 1000;
    var keys = Object.keys(t).map(Number).sort(function (x, y) { return x - y; });
    var cur = 0;
    for (var i = 0; i < keys.length; i++) {
      var w = t[keys[i]];
      if (w && w.length && w[0][1] <= ms) cur = keys[i]; else break;
    }
    if (!cur) return;
    if (state.s !== p.s) { state.s = p.s; }
    var words = t[cur];
    var text = surah(p.s).verses[cur - 1] || '';
    var count = text.split(/\s+/).filter(Boolean).length;
    // Word indices only line up with the text when the counts agree.
    var wi = null;
    if (words.length === count) {
      // Light the last word the aligner heard clearly and that has already begun.
      // Between words, and on a word it did not hear clearly, the previous word
      // stays lit instead of the highlight dropping or jumping to a guess.
      for (var k = 0; k < words.length; k++) {
        if (words[k][1] > ms) break;
        if (words[k][3] >= HL_MIN_CONF) wi = k;
      }
    }
    if (p.a !== cur) { p.a = cur; markPlaying(cur); updatePlayer(); }
    if (state.mode === 'mushaf' && state.view === 'read' && !el.audio.paused) {
      var want = pageOfVerse(p.s, cur);
      // الصفحة تتبع التلاوة في الاتجاهين. كان الشرط `want > state.page` فقط،
      // فإذا كانت الآية المقروءة على صفحة سابقة (أو فُتحت صفحة أبعد يدويًا)
      // لم تُقلب الصفحة أبدًا، ولم يوجد للآية عنصر على الشاشة فلم يُضأ شيء.
      if (want && state.page && want !== state.page) {
        state.page = want;
        state.pageSurah = p.s;
        store.set('page', want);
        if (location.hash !== '#/page/' + want) { try { history.replaceState(null, '', location.pathname + location.search + '#/page/' + want); } catch (e) {} }
        lastPaint = { a: -1, w: -2 };
        renderRead();
        paintAyah(cur, wi);   // light the ayah on the page we just turned to
        // وإعادة محاولة بعد أن يستقرّ رسم الصفحة (خط الصفحة وأكوادها)
        // الصفحة الجديدة تُرسم بعد أن يصل خطّها، فقد يسبق الضوءُ رسمَها
        // فيضيع. نعيد المحاولة حتى يوجد ضوء على الشاشة فعلًا.
        (function retry(n) {
          setTimeout(function () {
            if (!state.playing || state.playing.a !== cur) return;
            if (document.querySelector('.hl-ayah, .w.hl, .q.hl')) return;
            lastPaint = { a: -1, w: -2 };
            paintAyah(cur, wi);
            if (n < 12 && !document.querySelector('.hl-ayah, .w.hl, .q.hl')) retry(n + 1);
          }, 120);
        })(0);
        return;
      }
    }
    paintAyah(cur, wi);
  }

  function playAyah(s, a) {
    gapNoteClear();
    var su = surah(s);
    if (a < 1) a = 1;
    if (a > su.verses.length) a = su.verses.length;
    hzHeard[s + ':' + a] = (hzHeard[s + ':' + a] || 0) + 1;
    hzLastKey = s + ':' + a;
    hzHintUpdate();
    if (!reciterHasSurah(s)) { stopForGap(s, a); return; }
    state.gap = null;
    var sameSurah = state.playing && state.playing.s === s && el.audio.getAttribute('src') === surahAudioUrl(s);
    state.playing = { s: s, a: a };
    /* 430: لا كتابة لمكان القراءة من الصوت. */
    state.hlOff = false;
    state.audioFailed = false;
    if (!sameSurah) {
      clearHighlight();
      lastPaint = { a: -1, w: -2 };
      el.audio.src = surahAudioUrl(s);
    }
    speedApply();
    loadTimings(s, function (t) {
      if (!state.playing || state.playing.s !== s) return;
      var st = ayahStart(t, state.playing.a);
      if (st != null && el.audio.getAttribute('src') === surahAudioUrl(s)) {
        el.audio.currentTime = st / 1000;
      }
      if (!t) {
        // لا تكتب فوق سطر الفشل: الصوت إن لم يكن يعمل فالقارئ يحتاج أن يعرف السبب
        var sounding = el.audio && !el.audio.paused && !el.audio.error;
        if (sounding) el.plSub.textContent = 'التلاوة تعمل — التوقيت غير متاح';
        else showFailLine('هذه السورة غير منزّلة على جهازك، ولا يوجد اتصال الآن. نزّلها من «المزيد» عند وجود اتصال، وبعدها تعمل بلا إنترنت.');
      }
    });
    var pr = el.audio.play();
    if (pr && pr.catch) pr.catch(function () { setPlayingIcon(false); });
    // if nothing has arrived after a few seconds, say so plainly instead of
    // leaving a player that looks like it is playing
    var guard = setTimeout(function () {
      if (!state.playing || state.playing.s !== s) return;
      if (el.audio.readyState < 2 && !state.audioFailed) {
        state.audioFailed = true;
        state.hlOff = true;
        clearHighlight();
        updatePlayer();
      }
    }, 6000);
    el.audio.addEventListener('playing', function once() {
      clearTimeout(guard);
      el.audio.removeEventListener('playing', once);
      // الصوت بدأ متأخرًا بعد أن رفع الحارس راية الفشل: تُرفع الراية، ويعود
      // التلوين وعدّاد الآية. كان الحارس يُطفئهما بعد ٦ ثوانٍ ولا يُعيدهما
      // أبدًا إذا وصل الصوت بعدها — وهو سبب «العدّاد وقف بلا تلوين».
      if (state.audioFailed || state.hlOff) {
        state.audioFailed = false;
        state.hlOff = false;
        var fl = document.getElementById('pl-fail');
        if (fl) fl.remove();
        updatePlayer();
        hlTick();
      }
    });
    if (state.view === 'read' && state.s === s) markPlaying(a);
    updatePlayer();
    setMediaSession({ s: s, a: a });
    planNext();
  }

  function stopPlayback() {
    el.audio.pause();
    el.audio.removeAttribute('src');
    try { el.audio.load(); } catch (e) {}
    state.playing = null;
    el.progress.style.width = '0%';
    markPlaying(-1);
    clearHighlight();
    updatePlayer();
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'none';
  }

  function seekAyah(delta) {
    var p = state.playing;
    if (!p) return;
    var su = surah(p.s);
    var a = p.a + delta;
    if (a < 1) {
      if (p.s > 1) playAyah(p.s - 1, surah(p.s - 1).verses.length);
      return;
    }
    if (a > su.verses.length) {
      if (p.s < 114) playAyah(p.s + 1, 1); else stopPlayback();
      return;
    }
    playAyah(p.s, a);
  }

  function nextAyah() { seekAyah(1); }
  function prevAyah() {
    var p = state.playing;
    if (!p) return;
    var t = state.timings[p.s];
    var st = ayahStart(t, p.a);
    if (st != null && el.audio.currentTime * 1000 > st + 3000) {
      el.audio.currentTime = st / 1000;
      return;
    }
    seekAyah(-1);
  }

  var lastPaint = { a: -1, w: -2 };

  // fetches the next surah in the background so the change is not a wait
  state.pre = new Audio();
  state.pre.preload = 'auto';
  state.pre.muted = true;

  /* ---------------- continuous playback ----------------
     off     : the surah ends and playback stops (except that 114 rolls into nothing)
     one     : the same surah starts again, for ever
     all     : 1..114 in order, then back to 1, for ever
     shuffle : a random surah next, never the one just played, and a fresh
               shuffle after all 114 have been played
     Playback never stops on its own in the last three; only the stop button ends it. */

  /* سرعات التلاوة: تُحفظ ويُطبَّق منها المختار على كل سورة تُفتح بعدها، لأن
     تغيير src يعيد الأوديو إلى ١× من نفسه. */
  var SPEEDS = [0.75, 1, 1.25, 1.5, 2];
  function speedApply() {
    var v = +store.get('speed', 1);
    if (SPEEDS.indexOf(v) < 0) v = 1;
    try { el.audio.playbackRate = v; } catch (e) {}
    return v;
  }
  // يُطبَّق عند الإقلاع أيضًا: العودة إلى التطبيق تعني العودة بنفس السرعة
  try { speedApply(); } catch (e) {}

  function speedSet(v) {
    store.set('speed', v);
    speedApply();
    var bs = document.querySelectorAll('[data-act="speed"]');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', +bs[i].dataset.v === v);
  }

  var REPEAT_LABEL = { off: '', one: 'سورة', all: 'مصحف', shuffle: 'عشوائي' };
  var REPEAT_NOTE = { off: '', one: 'تكرار السورة', all: 'تكرار المصحف', shuffle: 'عشوائي' };
  var REPEAT_TITLE = { off: 'مغلق', one: 'تكرار السورة', all: 'تكرار المصحف بالترتيب', shuffle: 'عشوائي' };
  var REPEAT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>';

  function renderRepeat() {
    var b = el.plRepeat;
    if (!b) return;
    var lab = REPEAT_LABEL[state.repeat] || '';
    b.classList.toggle('on', state.repeat !== 'off');
    b.setAttribute('aria-label', 'التكرار: ' + REPEAT_TITLE[state.repeat]);
    b.setAttribute('aria-pressed', state.repeat !== 'off');
    b.setAttribute('title', REPEAT_TITLE[state.repeat]);
    b.innerHTML = REPEAT_ICON;
    repPaint();
  }

  function syncRepeatUI() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="repeat"]'), function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.v === state.repeat));
    });
    renderRepeat();
  }

  function nextSurahNumber(p) {
    if (!p) return null;
    var r = state.repeat;
    if (r === 'one') return reciterHasSurah(p.s) ? p.s : null;
    if (r === 'shuffle') {
      if (!state.shufBag.length) {
        var bag = [], i, j, k, t;
        for (i = 1; i <= 114; i++) if (reciterHasSurah(i)) bag.push(i);
        for (j = bag.length - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); t = bag[j]; bag[j] = bag[k]; bag[k] = t; }
        if (bag[0] === p.s && bag.length > 1) { t = bag[0]; bag[0] = bag[1]; bag[1] = t; }
        state.shufBag = bag;
      }
      return state.shufBag.length ? state.shufBag.shift() : null;
    }
    if (r === 'all') {
      for (var n = 1; n <= 114; n++) {
        var cand = (p.s - 1 + n) % 114 + 1;
        if (reciterHasSurah(cand)) return cand;
      }
      return null;
    }
    return null;   // off: the surah ends and the player stops
  }

  // the next surah is chosen once, when a surah starts, so the audio can be
  // fetched in the background and the change is not heard as a wait
  function planNext() {
    var p = state.playing;
    state.nextUp = p ? nextSurahNumber(p) : null;
    // 373: نفس قاعدة الانتهاء، حتى يُحمَّل التالي مسبقًا ولا يُسمع انتظار
    if (p && state.nextUp == null && state.repeat === 'off') state.nextUp = nextRecordedSurah(p.s);
    if (state.nextUp && state.pre) {
      try { state.pre.src = surahAudioUrl(state.nextUp); state.pre.load(); } catch (e) {}
    }
  }

  function playSurahNext(s) {
    gapNoteClear();
    if (!reciterHasSurah(s)) { stopForGap(s, 1); return; }
    state.gap = null;
    state.playing = { s: s, a: 1 };
    /* 430: الصوت لا يكتب مكان القراءة. quran.last وquran.page يُكتبان من
       القراءة وحدها (موضع العين)، لا من موضع التلاوة. */
    state.hlOff = false;
    state.audioFailed = false;
    clearHighlight();
    lastPaint = { a: -1, w: -2 };
    el.audio.src = surahAudioUrl(s);
    loadTimings(s, function () {});
    var pr = el.audio.play();
    if (pr && pr.catch) pr.catch(function () { setPlayingIcon(false); });
    /* 430: بدء التلاوة لا ينقل القارئ ولا يكتب صفحته: الصفحة تبقى كما هي،
       والتظليل يتبع الصوت داخل الصفحة نفسها. */
    if (state.view === 'read') renderRead();
    updatePlayer();
    setMediaSession({ s: s, a: 1 });
    planNext();
  }

  el.audio.addEventListener('ended', function () {
    var p = state.playing;
    if (!p) return;
    logStop();
    var r = state.rep;
    if (r && r.s === p.s && r.to >= surah(r.s).verses.length && r.done + 1 < r.n) {
      r.done++;
      playAyah(r.s, r.from);       // النطاق ينتهي بآخر السورة: يعود ويعدّ
      repPaint();
      return;
    }
    if (r && r.s === p.s) repClear();
    /* 373: انتهاء السورة لا يوقف التشغيل. في الوضع «مغلق» كان المشغّل يقف عند
       آخر السورة، وهو ما يراه القارئ عيبًا: طلب محمد أن يمضي إلى السورة التي
       بعدها، وإن لم يكن القارئ سجّلها فإلى أقرب سورة عنده بعده. */
    var next = (state.nextUp != null) ? state.nextUp : nextSurahNumber(p);
    if (next == null && state.repeat === 'off') next = nextRecordedSurah(p.s);
    if (next == null) { stopPlayback(); return; }
    if (+next !== +p.s + 1) {
      gapNoteShow(reciterName(state.reciter) + ' — التالي عنده: ' + surah(next).name);
    }
    playSurahNext(next);
  });
  el.audio.addEventListener('play', function () { setPlayingIcon(true); updateReaderBar(); });
  el.audio.addEventListener('playing', function () { logStart(); });
  el.audio.addEventListener('pause', function () { setPlayingIcon(false); updateReaderBar(); logStop(); });
  window.addEventListener('pagehide', function () { logStop(); });
  // مؤقت النوم يُستأنف بعد إعادة التحميل: وقته محفوظ لا مدة العدّ
  if (sleepLeftMs() > 0) { sleepTick = setInterval(sleepCheck, 1000); sleepLine(); }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') logStop(); });
  /* نبضة احتياطية: بعض الهواتف تكتم حدث timeupdate (شاشة تخفت، أو مشغّل
     النظام يوقف الأحداث) فيتجمد الضوء أو يختفي بينما الصوت شغّال. النبضة
     تعيد الرسم كل نصف ثانية ما دام الصوت يعمل، ولا تفعل شيئًا حين لا يوجد
     شيء ليُضاء. */
  setInterval(function () {
    if (!state.playing || state.view !== 'read') return;
    if (el.audio.paused || el.audio.ended) return;
    hlTick();
  }, 500);

  el.audio.addEventListener('timeupdate', function () {
    /* ٢ يناير: مؤقت النوم كان يعتمد على setInterval وحده — والمتصفحات تخنقه في
       الخلفية وiOS يوقفه عند قفل الشاشة، وهي الحالة الوحيدة التي يُستخدم فيها
       المؤقت (النوم). الفحص هنا يعتمد على **الساعة** لا على عدّاد، وtimeupdate
       يستمر ما دام الصوت يعمل — فأول نبضة بعد انتهاء الوقت توقف الصوت. */
    try {
      /* يُقرأ من التخزين لا من `state.sleepEnd`: المؤقّت قد يُضبط في تبويب آخر،
         أو يُستأنف بعد إعادة تحميل، فيكون في التخزين وليس في الحالة الحيّة. */
      var __se = +store.get('sleepEnd', 0) || 0;
      if (__se > 0 && Date.now() >= __se && !el.audio.paused) sleepCheck();
    } catch (eSL) {}
    var d = el.audio.duration;
    if (d && isFinite(d)) el.progress.style.width = (el.audio.currentTime / d * 100).toFixed(1) + '%';
    if (repTick()) return;          // التكرار أعاد الصوت إلى أول النطاق
    hlTick();
  });
  el.audio.addEventListener('loadedmetadata', function () {
    var p = state.playing;
    if (!p) return;
    var st = ayahStart(state.timings[p.s], p.a);
    if (st != null && el.audio.currentTime < st / 1000) el.audio.currentTime = st / 1000;
  });

  el.audio.addEventListener('error', function () {
    if (!state.playing) return;
    setPlayingIcon(false);
    clearHighlight();
    state.hlOff = true;
    state.audioFailed = true;
    // السطر الذي يشرح الفشل مخفي في الشريط المختصر: يُفتح الشريط ليراه القارئ
    try { el.player.classList.remove('slim'); } catch (e) {}
    if (navigator.onLine === false) {
      showFailLine('هذه السورة غير منزّلة على جهازك، ولا يوجد اتصال الآن. نزّلها من «المزيد» عند وجود اتصال، وبعدها تعمل بلا إنترنت.');
    } else {
      el.plSub.textContent = 'تعذّر تحميل التلاوة — تحقّق من الاتصال';
    }
  });

  el.plToggle.addEventListener('click', function () {
    if (!state.playing) {
      if (state.pending) { var q = state.pending; state.pending = null; playAyah(q.s, q.a); }
      return;
    }
    if (el.audio.paused) el.audio.play(); else el.audio.pause();
  });
  el.plNext.addEventListener('click', nextAyah);
  if (el.plRepeat) el.plRepeat.addEventListener('click', function () {
    var order = ['off', 'one', 'all', 'shuffle'];
    state.repeat = order[(order.indexOf(state.repeat) + 1) % order.length];
    store.set('repeat', state.repeat);
    if (state.repeat === 'shuffle') state.shufBag = [];
    syncRepeatUI();
    planNext();
  });
  /* ---------- ٨٨: «أعد الآية من أولها» ----------
     زرّ واحد بدل سحب شريط التقدّم إلى الوراء. يقفز بالصوت إلى بداية الآية
     الحالية (ayahStart من توقيتات الآيات نفسها)، ويستمرّ التشغيل، ورقم الآية
     لا يتغيّر: لا state.a ولا state.playing يُمسّان. الزرّ يُبنى هنا لا في
     index.html، فلا يحتاج الرفع إلا الحزمة. */
  var plAgain = document.createElement('button');
  plAgain.className = 'pl-btn';
  plAgain.type = 'button';
  plAgain.id = 'pl-again';
  plAgain.setAttribute('aria-label', 'أعد الآية من أولها');
  plAgain.setAttribute('title', 'أعد الآية من أولها');
  plAgain.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="1.5 4 1.5 10 7.5 10"/><path d="M3.8 15a9 9 0 1 0 2.2-9.4L1.5 10"/></svg>';
  if (el.plPrev && el.plPrev.parentNode) el.plPrev.parentNode.insertBefore(plAgain, el.plPrev);
  plAgain.addEventListener('click', function () {
    var p = state.playing;
    if (!p) return;
    var st = ayahStart(state.timings[p.s], p.a);
    if (st == null) return;
    try { el.audio.currentTime = st / 1000; } catch (e) { return; }
    if (el.audio.paused) { el.audio.play(); }
    if (typeof hlTick === 'function') setTimeout(hlTick, 60);
  });

  el.plPrev.addEventListener('click', prevAyah);
  el.plClose.addEventListener('click', function () { state.pending = null; stopPlayback(); updatePlayer(); });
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

  /* لمسة واحدة تفتح الورقة ثم تُغلقها: المتصفّح على الهاتف يُطلق نقرةً مُصنَّعة
     بعد touchend، فتقع على الحجاب الذي ظهر للتوّ فيُغلقه. الختم الزمني يمنع ذلك:
     الحجاب لا يقبل نقرةً في أول ٤٠٠ مللي‑ثانية من ظهوره. */
  /* أي زرّ يفتح ورقة يُعلن حالته: aria-expanded="true" ما دامت مفتوحة،
     و"false" بعد إغلاقها. لا يمسّ ذلك نصًّا ولا رسمًا؛ سمة على الزرّ وحده. */
  var sheetTriggers = [];
  function markSheetTrigger(btn) {
    if (!btn || btn.nodeType !== 1 || !btn.setAttribute) return;
    btn.setAttribute('aria-expanded', 'true');
    if (!btn.hasAttribute('aria-haspopup')) btn.setAttribute('aria-haspopup', 'dialog');
    if (sheetTriggers.indexOf(btn) < 0) sheetTriggers.push(btn);
  }
  function clearSheetTriggers() {
    sheetTriggers.forEach(function (b) {
      if (!b.isConnected) return;
      b.setAttribute('aria-expanded', 'false');
    });
    sheetTriggers = [];
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
    if (!b) return;
    setTimeout(function () {
      var sheet = document.querySelector('.sheet-backdrop .sheet');
      if (!sheet) return;
      // الورقة حوارٌ بلا اسم في شجرة الوصول؛ اسمها عنوانها المكتوب فيها
      if (!sheet.getAttribute('aria-label') && !sheet.getAttribute('aria-labelledby')) {
        var h = sheet.querySelector('.sheet-title');
        if (h && h.textContent.trim()) sheet.setAttribute('aria-label', h.textContent.trim());
      }
      markSheetTrigger(b);
    }, 0);
  }, true);

  var sheetOpenedAt = 0;
  function sheetJustOpened() { return (Date.now() - sheetOpenedAt) < 400; }
  function markSheetOpened() { sheetOpenedAt = Date.now(); }

  function closeSheet() {
    closeOverlays();
  }

  /* Every sheet and overlay is appended to the page itself, so a route change
     used to leave the old one mounted over the new screen: dimmed, half
     covered, and its backdrop eating the taps meant for the tab bar. Leaving a
     screen closes everything that was floating over it. */
  /* زرّ إغلاق ظاهر في كل ورقة: الاعتماد على «دوسة برة» وحدها ليس كافيًا،
     خصوصًا لقارئ كبير في السن لا يعرف عُرف الشيتات. الزرّ يُضاف لكل ورقة
     تُرسم، ويحمل aria-label صريحًا، ولا يغيّر أي محتوى داخلها. */
  (function () {
    if (typeof MutationObserver !== 'function') return;
    var seen = new WeakSet ? new WeakSet() : null;
    function dress(sheet) {
      if (!sheet || sheet.querySelector('.sheet-x')) return;
      if (seen && seen.has(sheet)) return;
      if (seen) seen.add(sheet);
      if (!document.getElementById('sheet-x-css')) {
        var st = document.createElement('style');
        st.id = 'sheet-x-css';
        st.textContent = '.sheet{position:relative}' +
          '.sheet-x{position:absolute;top:8px;inset-inline-end:10px;width:34px;height:34px;' +
          'border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink-soft);' +
          'font-size:15px;line-height:1;display:flex;align-items:center;justify-content:center;' +
          'cursor:pointer;z-index:6;padding:0}' +
          '.sheet-x:active{background:var(--paper-2)}';
        (document.head || document.documentElement).appendChild(st);
      }
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sheet-x';
      b.setAttribute('aria-label', 'إغلاق');
      b.textContent = '✕';
      b.addEventListener('click', function (ev) { ev.stopPropagation(); closeOverlays(); });
      sheet.appendChild(b);
    }
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (!n || n.nodeType !== 1) continue;
          if (n.classList && n.classList.contains('sheet')) dress(n);
          else if (n.querySelectorAll) {
            var inner = n.querySelectorAll('.sheet');
            for (var k = 0; k < inner.length; k++) dress(inner[k]);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  })();

  function closeOverlays() {
    Array.prototype.forEach.call(document.querySelectorAll('.sheet-backdrop'), function (n) { n.remove(); });
    clearSheetTriggers();
    state.selected = null;
    Array.prototype.forEach.call(document.querySelectorAll('.ayah.selected'), function (n) {
      n.classList.remove('selected');
    });
  }

  /* ---------- صورة من صفحة المطبوع ----------
     نرسم الصفحة كما هي: كل كلمة برمزها في خط صفحتها وفي موضعها المقيس من
     الشاشة نفسها، على خلفية الورق، ثم نعلّم الآية بإطار ذهبي شفيف. لا نعيد
     تنسيق شيء ولا نغيّر الرسم؛ ننسخه إلى لوحة رسم. */
  var _pageCss = null;
  var _fontUris = {};
  function fontDataUri(url) {
    if (_fontUris[url]) return _fontUris[url];
    _fontUris[url] = fetch(url, { cache: 'force-cache' }).then(function (r) {
      if (!r.ok) throw new Error('font ' + r.status);
      return r.blob();
    }).then(function (b) {
      return new Promise(function (res, rej) {
        var fr = new FileReader();
        fr.onload = function () { res(String(fr.result)); };
        fr.onerror = function () { rej(new Error('font read')); };
        fr.readAsDataURL(b);
      });
    });
    return _fontUris[url];
  }
  function pageCssText() {
    // لا تُخزَّن: وسوم <style> تُحقن وتُبدَّل مع كل صفحة ووضع، ونسخة قديمة
    // من الأنماط تجعل الصورة تُرسم بقواعد غير قواعد الشاشة.
    if (_pageCss && false) return _pageCss;
    _pageCss = Promise.all(['styles.css', 'design-v80.css', 'size.css'].map(function (f) {
      return fetch(f).then(function (r) { return r.text(); }).catch(function () { return ''; });
    })).then(function (parts) {
      // أنماط الصفحة المولّدة وقت التشغيل (خطوط المصحف لكل صفحة) تعيش في
      // وسوم <style> لا في الملفات، فتُضمّ هنا وإلا رُسمت الصفحة بخطّ بديل.
      var injected = '';
      Array.prototype.forEach.call(document.querySelectorAll('style'), function (st) {
        injected += '\n' + (st.textContent || '');
      });
      var css = parts.join('\n') + injected;
      // داخل صورة data: لا تُحلّ المسارات النسبية، فنجعل كل url() مطلقًا.
      // أما ملفات الخطوط فتُضمَّن base64 داخل الصورة نفسها: <img> المحمَّلة من
      // data: لا تجلب ملفات خارجية، فتُرسم الحروف بخطّ بديل وتتزاحم وتتراكب.
      var jobs = [];
      css = css.replace(/url\((['"]?)([^'")]+)\1\)/g, function (m, q, u) {
        if (/^(data:|https?:|blob:)/i.test(u)) return m;
        var abs; try { abs = new URL(u, location.href).href; } catch (e) { return m; }
        if (!/\.woff2?(\?|#|$)/i.test(abs)) return 'url(' + q + abs + q + ')';
        var token = 'FONTQ' + jobs.length + 'Z';
        jobs.push({ token: token, url: abs });
        return 'url(' + q + token + q + ')';
      });
      if (!jobs.length) return css;
      return Promise.all(jobs.map(function (j) {
        return fontDataUri(j.url).then(function (d) { return { token: j.token, data: d }; },
          function () { return { token: j.token, data: null }; });
      })).then(function (res) {
        res.forEach(function (r) { if (r.data) css = css.split(r.token).join(r.data); });
        return css;
      });
    });
    return _pageCss;
  }

  function pageImagePrinted(s, a, then) {
    var wrap = document.querySelector('.pg-wrap .m-page');
    var box = document.querySelector('.pg-wrap .m-lines');
    if (!wrap || !box || !state.qcf) { then(null); return; }
    var pr = wrap.getBoundingClientRect();
    var br = box.getBoundingClientRect();
    var scale = 2;
    // ارتفاع الصورة = آخر حبر في الصفحة + هامشها السفلي، لا بياض الصفحة الفارغ
    var bottom = 0;
    box.querySelectorAll('.m-ln .q').forEach(function (q) {
      var r = q.getBoundingClientRect();
      if (r.height > 1) bottom = Math.max(bottom, r.bottom - br.top);
    });
    var imgH = Math.min(pr.height, Math.ceil(bottom + 26));
    var cv = document.createElement('canvas');
    cv.width = Math.round(pr.width * scale);
    cv.height = Math.round(imgH * scale);
    var g = cv.getContext('2d');
    var cs = getComputedStyle(document.body);
    var paper = (cs.getPropertyValue('--paper') || '#f8f5ed').trim();
    var gold = (cs.getPropertyValue('--gold') || '#a3812f').trim();
    g.scale(scale, scale);
    g.fillStyle = paper;
    g.fillRect(0, 0, pr.width, imgH);
    var words = box.querySelectorAll('.m-ln .ayah[data-s]');
    // تعليم الآية أولًا حتى يكون تحت الحروف
    var marks = [];
    for (var i = 0; i < words.length; i++) {
      var ay = words[i];
      if (+ay.getAttribute('data-s') !== s || +ay.getAttribute('data-a') !== a) continue;
      ay.querySelectorAll('.q[data-w]').forEach(function (q) {
        var r = q.getBoundingClientRect();
        marks.push({ x: r.left - br.left, y: r.top - br.top, w: r.width, h: r.height });
      });
    }
    if (marks.length) {
      g.save();
      g.fillStyle = 'rgba(200,162,76,.22)';
      marks.forEach(function (m) { g.fillRect(m.x - 1, m.y - 1, m.w + 2, m.h + 2); });
      g.restore();
    }
    // الحروف
    var spans = box.querySelectorAll('.m-ln .q');
    for (var j = 0; j < spans.length; j++) {
      var el = spans[j];
      var txt = el.textContent;
      if (!txt || !txt.trim()) continue;
      var r2 = el.getBoundingClientRect();
      if (r2.width < 1 || r2.height < 1) continue;
      var st = getComputedStyle(el);
      g.fillStyle = el.style.color || st.color || '#1b2a22';
      g.font = st.fontSize + ' ' + st.fontFamily;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(txt, r2.left - br.left + r2.width / 2, r2.top - br.top + r2.height / 2);
    }
    cv.toBlob(function (blob) { then(blob); }, 'image/png');
  }


  // صورة الصفحة: نُصوّر الصفحة نفسها كما هي على الشاشة — في وضع المصحف
  // المطبوع وفي وضع تجويد الحروف معًا — فنحفظ الشكل واللون معًا. الرسم
  // المباشر للحروف بـfillText يقطع اتصال الحروف العربية، فرفضناه.
  function pageImageFor(s, a, then) {
    // صفحة المصحف المطبوعة لها مسارها (حروفها مرسومة بخطّ الصفحة).
    if (document.querySelector('.pg-wrap .m-page')) { pageImagePrinted(s, a, then); return; }
    // وضع التجويد: نصوّر حاوية الآيات كاملة ثم نقصّ على صندوق الآية — القواعد
    // التي توزّع الأولاد تعيش على الأب، فنسخ الآية وحدها يعيد ترتيبها.
    var page = document.querySelector('main.reading');
    var host = page && (page.querySelector('.verses') || page);
    if (!host) { then(null); return; }
    var defs = document.querySelector('.m-defs');
    // العرض = عرض نافذة المستند لا عرض الحاوية: قواعد @media في أنماط الصفحة
    // تُقاس على نافذة الصورة، فبعرض أضيق يتغيّر حجم الخط ويختلف تباعد السطور.
    var hw = Math.round(document.documentElement.clientWidth || window.innerWidth);
    if (!hw) { then(null); return; }
    pageCssText().then(function (css) {
      var clone = host.cloneNode(true);
      // العناصر المثبّتة تلتصق بأعلى الإطار ولا تتحرك مع القصّ، فتُشال من النسخة
      try {
        var srcAll = host.querySelectorAll('*'), cpyAll = clone.querySelectorAll('*');
        for (var k = srcAll.length - 1; k >= 0; k--) {
          var pos = getComputedStyle(srcAll[k]).position;
          if ((pos === 'fixed' || pos === 'sticky') && cpyAll[k] && cpyAll[k].parentNode) {
            cpyAll[k].parentNode.removeChild(cpyAll[k]);
          }
        }
      } catch (e) {}
      // سطر «الجزء/الحزب/الربع» سطر معلومات لا آية، ويقع داخل صندوق الآية
      // الأولى فيظهر مبتورًا في الصورة. يُشال من النسخة.
      try {
        Array.prototype.forEach.call(clone.querySelectorAll(':scope > *'), function (n) {
          if (!/\bayah\b/.test(String(n.className)) && /^\s*الجزء\s/.test(String(n.textContent || ''))) {
            n.parentNode.removeChild(n);
          }
        });
      } catch (e) {}
      var target = clone.querySelector('.ayah[data-a="' + a + '"]');
      // سطر موضع الآية (.ayah-place: الجزء/الحزب/الربع/الصفحة) سطر معلومات
      // لا آية، ويقع داخل صندوق الآية القصيرة فيظهر مبتورًا أسفل الصورة.
      try {
        Array.prototype.forEach.call(clone.querySelectorAll('.ayah-place'), function (n) {
          n.parentNode.removeChild(n);
        });
      } catch (e) {}
      // السطر الذي يلي الآية مباشرةً وقد يكون سطر معلومات (الجزء/الحزب/الربع)
      // لا آية: يُشال حتى لا يظهر مبتورًا أسفل صورة آية قصيرة.
      try {
        if (target && target.nextElementSibling && !/ayah/.test(String(target.nextElementSibling.className))) {
          target.nextElementSibling.parentNode.removeChild(target.nextElementSibling);
        }
      } catch (e) {}
      // تعليم الآية في النسخة وحدها، فلا تُمسّ الصفحة على الشاشة
      if (target) {
        Array.prototype.forEach.call(target.querySelectorAll('.tj, .w, .q, span'), function (w) {
          /* 360: رقم الآية (الطبق) لا يُعلَّم — العلامة لقياس عرض النصّ وحده،
             ولو عُلِّم لصار المدى بعرض البطاقة كلها فما يُكبَّر شيء. */
          if (w.classList && w.classList.contains('num')) return;
          w.style.background = '#ff00ff';
          w.style.borderRadius = '0';
        });
      }
      // القياس داخل النسخة نفسها: تُعلَّق مخفيّة في المستند (فتسري عليها أنماط
      // الصفحة)، تُقاس، ثم تُفكّ قبل التسلسل.
      var box = { y: 0, h: Math.round(host.getBoundingClientRect().height) };
      var holder = document.createElement('main');
      // القياس لازم يكون في نفس بيئة الأنماط التي ستُرسم بها النسخة: نفس صنف
      // سطح القراءة ونفس الخط وحجمه، وإلا اختلف تباعد السطور وقصّت الإزاحة غلط.
      var mainEl2 = document.querySelector('main.reading');
      var mcs = mainEl2 ? getComputedStyle(mainEl2) : null;
      holder.className = mainCls;
      holder.setAttribute('style', 'position:absolute;left:-99999px;top:0;visibility:hidden;width:' + hw + 'px;height:auto;overflow:visible' +
        (mcs ? ';font:' + mcs.font + ';line-height:' + mcs.lineHeight + ';letter-spacing:' + mcs.letterSpacing : ''));
      holder.appendChild(clone);
      document.body.appendChild(holder);
      var inkW = 0;
      try {
        var cr = clone.getBoundingClientRect();
        var tr = target ? target.getBoundingClientRect() : cr;
        try {
          var rg0 = document.createRange(); rg0.selectNodeContents(target || clone);
          var rr0 = rg0.getClientRects(), L = 1e9, R = -1e9;
          for (var qi = 0; qi < rr0.length; qi++) {
            var q = rr0[qi];
            if (q.width > 1 && q.height > 1) { if (q.left < L) L = q.left; if (q.right > R) R = q.right; }
          }
          if (R > L) inkW = R - L;
        } catch (e3) {}
        if (tr && tr.height > 1) {
          box.y = Math.max(0, Math.round(tr.top - cr.top - 10));
          box.h = Math.min(Math.round(cr.height) - box.y, Math.ceil(tr.height + 20));
        }
      } catch (e) {}
      var xml = null;
      try { xml = new XMLSerializer().serializeToString(clone); } catch (e) { xml = null; }
      var fullH = Math.round(clone.getBoundingClientRect().height) || 0;
      if (holder.parentNode) holder.parentNode.removeChild(holder);
      if (!xml || !fullH) { then(null); return; }
      var defsXml = '';
      try { defsXml = defs ? new XMLSerializer().serializeToString(defs) : ''; } catch (e) { defsXml = ''; }
      var rootCS = getComputedStyle(document.documentElement);
      var vars = ['--pgw', '--paper', '--gold', '--ink'].map(function (k) {
        return k + ':' + rootCS.getPropertyValue(k);
      }).join(';');
      var esc2 = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
      var paper = (rootCS.getPropertyValue('--paper') || '#f8f5ed').trim() || '#f8f5ed';
      var w = hw;
      var mainCls = (function () {
        var m = document.querySelector('main.reading');
        return m ? String(m.className) : 'reading';
      })();
      var makeSvg = function (hh, yy, xmlStr, centre, kScale) {
        /* 360: البطاقة فيها الآية المطلوبة وحدها — إخوتها وسطر الترجمة يُخفَون،
           فلا يدخل في الصورة سطر آية أخرى ولا ترجمة. الوجه القصير يُوسَّط في
           بطاقة شبه مربّعة، والطويل يبقى قصًّا كما هو. */
        var keep = '.ayah:not([data-a="' + a + '"]){display:none !important}' +
          '.ayah[data-a="' + a + '"] .tr-inline,.ayah[data-a="' + a + '"] .ayah-place{display:none !important}';
        var extraCss = '<style>' + keep + (centre ? '.ayah[data-a="' + a + '"]{text-align:center !important}' : '') + '</style>';
        var inner = centre
          ? '<div class="' + mainCls + '" style="position:absolute;left:0;top:0;width:' + w +
            'px;height:' + hh + 'px;display:flex;align-items:center;justify-content:center;overflow:hidden;' +
            'transform:scale(' + (kScale || 1) + ');transform-origin:center center">' +
            defsXml + xmlStr + '</div>'
          : '<div class="' + mainCls + '" style="position:absolute;left:0;top:-' + yy + 'px;width:' + w +
            'px;height:auto;overflow:visible">' + defsXml + xmlStr + '</div>';
        return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + hh + '">' +
          '<foreignObject width="100%" height="100%">' +
          '<div xmlns="http://www.w3.org/1999/xhtml" style="' + vars + ';width:' + w + 'px;height:' + hh +
            'px;overflow:hidden;position:relative;background:' + paper + '">' +
          '<style>' + esc2(css) + '</style>' + extraCss + inner +
          '</div></foreignObject></svg>';
      };
      var loadImg = function (svgStr, cb) {
        var im = new Image();
        im.onload = function () { cb(im); };
        im.onerror = function () { cb(null); };
        im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
      };
      // مرور أوّلي: نرسم النسخة كاملة مصغَّرة، ونلاقي مكان الآية بلون العلامة
      // (أرجواني) داخل الصورة نفسها — القياس في المستند لا يطابق رسم الصورة.
      var ps = 0.25;
      loadImg(makeSvg(fullH, 0, xml), function (im) {
        if (!im) { then(null); return; }
        var pw = Math.max(1, Math.round(w * ps)), ph = Math.max(1, Math.round(fullH * ps));
        var top = -1, bot = -1;
        try {
          var pc = document.createElement('canvas');
          pc.width = pw; pc.height = ph;
          var pg = pc.getContext('2d');
          pg.fillStyle = paper; pg.fillRect(0, 0, pw, ph);
          pg.drawImage(im, 0, 0, pw, ph);
          var d = pg.getImageData(0, 0, pw, ph).data;
          var lx = pw, rx2 = -1;
          for (var ry = 0; ry < ph; ry++) {
            for (var rx = 0; rx < pw; rx++) {
              var ii = (ry * pw + rx) * 4;
              if (d[ii] > 200 && d[ii + 2] > 200 && d[ii + 1] < 120) {
                if (top < 0) top = ry;
                bot = ry;
                if (rx < lx) lx = rx;
                if (rx > rx2) rx2 = rx;
              }
            }
          }
          /* 360: عرض الحبر يُقاس من بكسلات العلامة نفسها، لأن Range يعطي صندوق
             السطر بعرض البطاقة كله في آية قصيرة محاذاةً لليمين. */
          if (rx2 > lx) inkW = (rx2 - lx + 1) / ps;
        } catch (e) { top = -1; }
        var y = 0, hh = Math.round(fullH), centre = false;
        if (top >= 0 && bot > top) {
          // هامش صغير فقط: أي هامش أكبر يُدخل سطر المعلومات الذي يلي الآية
          // القصيرة (الجزء/الحزب/الربع) فيظهر مبتورًا.
          // الآية القصيرة سطر واحد: الهامش السفلي الكبير يدخل أول سطر من التالي،
          // فيُصغَّر الهامش حين يكون الحبر سطرًا واحدًا.
          var inkH = Math.round((bot - top + 1) / ps);
          /* الوجه القصير كان بيسيب فراغًا كبيرًا بين النصّ وسطر الاسم. */
          var padB = inkH < 80 ? 6 : 28;
          y = Math.max(0, Math.round(top / ps) - 18);
          hh = Math.min(Math.round(fullH) - y, inkH + padB);
        }
        // العلامة الأرجوانية للقياس فقط؛ الصورة النهائية بلا تظليل، لأن
        // تظليل كل مقطع على حِدة يظهر كأشرطة عمودية خلف الكلمات.
        /* 360 (البند ٣٢): البطاقة عرضها ثابت وارتفاعها = الأكبر بين حدٍّ أدنى والمحتوى.
           أكثر الآيات قصيرة، فبلا حدٍّ أدنى تخرج شريطًا عريضًا شبه فارغ. الحدّ الأدنى
           ٠٫٩ من العرض (قريب من المربّع) لأن معاينة المحادثات تقصّ إلى مربّع تقريبًا. */
        var minH = Math.round(w * 0.9);
        if (hh < minH) {
          var extra = minH - hh;
          y = Math.max(0, y - Math.round(extra / 2));
          hh = Math.min(Math.round(fullH) - y, minH);
          if (hh < minH) { y = Math.max(0, Math.round(fullH) - minH); hh = Math.min(Math.round(fullH), minH); }
          centre = true;
        }
        /* 360: الحرف يتقاس بالبطاقة لا العكس — الوجه القصير يُكبَّر حتى يملأ نحو
           ثلاثة أرباع العرض، بسقف ٤× حتى لا تصير ثلاث كلمات لافتة. الطويل لا يُمسّ
           لأنه محدود بالعرض أصلًا. */
        var kScale = 1;
        if (centre && inkW > 0) {
          kScale = Math.min(4, (w * 0.78) / inkW);
          /* 360: حارس ثانٍ على الارتفاع. التحويل موحّد، فالارتفاع يتضاعف بنفس
             المقياس، وhh محسوب من الحبر قبل التكبير. بلا هذا الحارس يعتمد
             الملاءمة على أن الحبر القصير لا يكون طويلًا — حظٌّ لا قاعدة. */
          if (inkH > 0) kScale = Math.min(kScale, (hh * 0.94) / inkH);
          if (!(kScale > 1)) kScale = 1;
        }
        var xml2 = xml.split('#ff00ff').join('transparent').split('rgb(255, 0, 255)').join('transparent');
        try { window.__snapDbg = { a: a, probeTop: top, probeBot: bot, y: y, h: hh, fullH: fullH, w: w }; } catch (e) {}
        loadImg(makeSvg(hh, y, xml2, centre, kScale), function (im2) {
          if (!im2) { then(null); return; }
          var scale = 2;
          /* 360 (البند ٣٢): سطر أسفل الصورة فيه اسم السورة ورقم الآية فقط.
             لا اسم تطبيق، ولا رابط، ولا علامة — كلام الله لا يُحمل عليه دعاية. */
          var capH = Math.round(46 * scale / 2);
          var cv = document.createElement('canvas');
          cv.width = w * scale; cv.height = hh * scale + capH;
          var g = cv.getContext('2d');
          g.fillStyle = paper;
          g.fillRect(0, 0, cv.width, cv.height);
          g.drawImage(im2, 0, 0, cv.width, hh * scale);
          try {
            var rootCS2 = getComputedStyle(document.documentElement);
            var ink = (rootCS2.getPropertyValue('--ink') || '#20302a').trim() || '#20302a';
            var gold = (rootCS2.getPropertyValue('--gold') || '#b08d4f').trim() || '#b08d4f';
            var uiFont = getComputedStyle(document.body).fontFamily || 'system-ui';
            g.strokeStyle = gold; g.globalAlpha = 0.45; g.lineWidth = Math.max(1, scale / 2);
            g.beginPath(); g.moveTo(cv.width * 0.28, hh * scale + 1); g.lineTo(cv.width * 0.72, hh * scale + 1); g.stroke();
            g.globalAlpha = 1;
            g.fillStyle = ink;
            /* مقاس السطر يتبع عرض الصورة، فلا يصغر على صورة عريضة ولا يتضخّم على ضيّقة. */
            var capPx = Math.max(13, Math.min(19, Math.round(w * 0.036)));
            g.font = '600 ' + Math.round(capPx * scale / 2) + 'px ' + uiFont;
            g.textAlign = 'center'; g.textBaseline = 'middle';
            g.direction = 'rtl';
            g.fillText('سورة ' + surah(s).name + ' · الآية ' + ar(a), cv.width / 2, hh * scale + capH * 0.62);
          } catch (e) {}
          try { cv.toBlob(function (blob) { then(blob); }, 'image/png'); } catch (e) { then(null); }
        });
      });
    }).catch(function () { then(null); });
  }

  // إن لم تخرج الصورة، لا نترك زرًّا لا يفعل شيئًا: يُشارك نصّ الآية ورابط صفحتها.
  function shareAyahText(s, a) {
    var su = surah(s);
    var pg = null;
    try { pg = pageOfVerse(s, a) || state.page || null; } catch (e) { pg = state.page || null; }
    var text = su.verses[a - 1] + '\n— سورة ' + su.name + '، الآية ' + ar(a) +
      (pg ? '، صفحة ' + ar(pg) : '') + '\n' + location.origin + location.pathname + '#/page/' + (pg || 1);
    if (navigator.share) {
      navigator.share({ text: text, title: 'الآية ' + ar(a) }).catch(function () {});
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
    } catch (e) {}
  }

  function sharePageImage(s, a) {
    pageImageFor(s, a, function (blob) {
      if (!blob) { shareAyahText(s, a); return; }
      var name = 'quran-' + s + '-' + a + '.png';
      var file = null;
      try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'الآية ' + ar(a) }).catch(function () {});
        return;
      }
      var url = URL.createObjectURL(blob);
      var a2 = document.createElement('a');
      a2.href = url; a2.download = name;
      document.body.appendChild(a2); a2.click(); a2.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    });
  }

  /* ---------- عدّ الكلمات والحروف (البند ١٢) ----------
     العدّ على النصّ نفسه: الكلمات بفواصلها، والحروف بلا حركات ولا علامات ضبط،
     لأن القارئ يريد عدد الحروف التي يقرأها لا عدد الرموز. */
  function ayahCounts(s, a) {
    var txt = String((surah(s) && surah(s).verses[a - 1]) || '');
    var words = txt.trim() ? txt.trim().split(/\s+/).filter(Boolean).length : 0;
    // الحركات وعلامات الضبط والمدّة والتطويل تُطرح، ثم تُعدّ الحروف وحدها
    // (ومنها ألف الوصل ٱ U+0671، وإلا نقص العدد في كل آية تبدأ بها)
    var bare = txt.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06EA-\u06ED\u0640]/g, '');
    var letters = (bare.match(/[\u0620-\u064A\u066E-\u06D3\u06E5-\u06E8]/g) || []).length;
    return { words: words, letters: letters };
  }
  /* البند ٨: موضع الآية في مقطعها — الجزء والحزب والربع والصفحة.
     الأرقام من خريطة الصفحات التي يرسمها التطبيق نفسها، لا محسوبة بالتقريب،
     ولو لم تكن الخريطة عندها بعد يُقال ما يُعرف ثم يُكمَل عند وصولها. */
  function ayahPlaceLine(s, a) {
    var p = pageOfVerse(s, a);
    if (!p) return '';
    var j = (state.mushaf && state.mushaf[p] && state.mushaf[p].j) || 0;
    var vr = rubOfVerse(s, a);   // F397: من الآية لا من الصفحة
    var h = vr ? vr.h : hizbOfPage(p);
    var q = vr ? vr.q : rubOfPage(p).q;
    /* F299b: نفس لغة شريط الصفحة وسطر الميتاداتا — أرقام، أربعة حقول */
    return (j ? 'جزء ' + ar(j) + ' · ' : '') +
      'حزب ' + ar(h) + ' · ربع ' + ar(q) + ' · صفحة ' + ar(p);
  }

  function ayahCountLine(s, a) {
    var c = ayahCounts(s, a);
    return ar(c.words) + (c.words === 1 ? ' كلمة' : ' كلمات') + ' · ' +
           ar(c.letters) + (c.letters === 1 ? ' حرف' : ' حرفًا');
  }

  /* ---------- نسخ الآية مع تفسيرها (البند ٧) ----------
     النصّ أوّلًا ثم التفسير، وكلٌّ منسوب: لا يُكتب شيء من عندنا. */
  // نسخ نصّ جاهز مع تأكيد قصير على الزر نفسه
  /* ٤١٦: تأكيد النسخ توست ثابت على body — لا يمسّ التخطيط ولا .pg-status. */
  function copyToast(msg) {
    try {
      var old = document.getElementById('copy-toast');
      if (old) old.remove();
      var d = document.createElement('div');
      d.id = 'copy-toast';
      d.textContent = msg;
      /* 422 (D4): the copy toast goes above, never over the reciter row. */
      var topY = 64;
      try {
        var backs = document.querySelectorAll('.sheet-backdrop'), vis = null, i0;
        for (i0 = 0; i0 < backs.length; i0++) { if (backs[i0].getBoundingClientRect().height > 0) vis = backs[i0]; }
        var shEl = vis && vis.querySelector('.sheet');
        if (shEl) {
          topY = shEl.getBoundingClientRect().top + 8;
        } else {
          var hdEl = document.querySelector('header');
          topY = (hdEl ? hdEl.getBoundingClientRect().bottom : 56) + 8;
          var probe = document.elementFromPoint(window.innerWidth / 2, topY + 20);
          if (probe && probe.closest && probe.closest('input,textarea,select')) {
            topY = probe.getBoundingClientRect().bottom + 8;
          }
        }
      } catch (e1) { topY = 64; }
      d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:' + topY + 'px;' +
        'z-index:75;background:rgba(10,107,61,.96);color:#fff;font-family:var(--ui);font-size:13px;' +
        'padding:9px 14px;border-radius:10px;box-shadow:0 4px 14px rgba(0,0,0,.2);pointer-events:none';
      document.body.appendChild(d);
      setTimeout(function () { if (d && d.parentNode) d.remove(); }, 1700);
    } catch (e0) {}
  }

  function copyText(text, btn, label) {
    var old = btn ? btn.textContent : '';
    /* ٤١٣: التأكيد توست ثابت على body — لا يكتب في .pg-status ولا يستدعي
       fitHeight، فلا يتحرك المصحف من أجل رسالة. */
    var toast = copyToast;
    var done = function () {
      if (btn) { btn.textContent = 'تم النسخ'; setTimeout(function () { if (btn) btn.textContent = old || label || ''; }, 900); }
      toast('تم النسخ');
    };
    var fail = function () { toast('تعذّر النسخ — حدّد النص وانسخه يدويًا'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { var okc = document.execCommand('copy'); if (okc) done(); else fail(); } catch (e) { fail(); }
      ta.remove();
    }
  }

  function copyWithTafsir(btn, s, a) {
    var span = btn.querySelector('span');
    if (span) span.textContent = 'جارٍ…';
    var base = surah(s).verses[a - 1] + ' — سورة ' + surah(s).name + '، الآية ' + ar(a);
    var head = tafsirLabel(state.tafsir);
    tafsirText(state.tafsir, s, a).then(function (t) {
      var body = String(t || '').trim();
      var text = base + '\n\n' + (head ? head + ':\n' : '') + body;
      var done = function () { if (span) span.textContent = 'تم النسخ'; setTimeout(closeSheet, 800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { if (span) span.textContent = 'تعذّر'; });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { if (span) span.textContent = 'تعذّر'; }
        ta.remove();
      }
    }).catch(function () { if (span) span.textContent = 'تعذّر تحميل التفسير'; });
  }

  /* ---------------- حجم خط التفسير (البند ١٠) ----------------
     مقاس للتفسير وحده، محفوظ على الجهاز، ولا يمسّ خطّ المصحف ولا الصفحة. */
  var TAF_SIZES = [14, 16, 18, 20, 22];
  function tafSizeIdx() {
    var i = +store.get('tafSize', 1);
    return (i >= 0 && i < TAF_SIZES.length) ? i : 1;
  }
  /* بند ٤٨: مقاس واحد للتفسير والترجمة، منفصل عن خطّ المصحف وعن الصفحة.
     شاشة الترجمة كانت بلا تحكّم أصلًا، فكان مقاسها ثابتًا لا يملك القارئ
     تغييره. المفتاح واحد (tafSize) فلا يختلف تفسيرٌ عن ترجمة. */
  function tafApply(box) {
    var px = TAF_SIZES[tafSizeIdx()] + 'px';
    var b = box || document.querySelector('.sheet-tafsir .doc-body');
    if (b) b.style.fontSize = px;
    var t = document.querySelector('#doc .doc-body');
    if (t) t.style.fontSize = px;
  }

  /* ---------------- تحديث النسخة على الجهاز ----------------
     إذا استلم عامل خدمة جديد الصفحة، تُعاد مرة واحدة: بدونه تبقى الصفحة
     تعمل على حزمة قديمة (وهو ما جعل قارئاً يرى قائمة ترجمات قديمة). */
  (function () {
    if (!('serviceWorker' in navigator)) return;
    var had = !!navigator.serviceWorker.controller;
    var done = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!had || done) return;
      done = true;
      try { location.reload(); } catch (e) {}
    });
  })();

  /* ---------------- ملاحظات الآية (البند ٩) ----------------
     على الجهاز وحده، مفتاحها «سورة:آية» في quran.notes. لا تُرسل إلى أي مكان،
     ولا تُكتب على الصفحة المطبوعة: مكانها ورقة الآية. */
  function notesAll() {
    var o = store.get('notes', null);
    if (!o || typeof o !== 'object' || Object.prototype.toString.call(o) === '[object Array]') return {};
    return o;
  }
  function noteGet(s, a) { var o = notesAll(); return o[s + ':' + a] || ''; }
  function noteSet(s, a, t) {
    var o = notesAll(), k = s + ':' + a;
    t = String(t == null ? '' : t).trim();
    if (t) o[k] = t; else delete o[k];
    store.set('notes', o);
  }

  function noteCSS() {
    if (document.getElementById('note-css')) return;
    var st = document.createElement('style');
    st.id = 'note-css';
    st.textContent =
      '.sheet-note .note-in{display:block;width:100%;box-sizing:border-box;min-height:132px;resize:vertical;' +
      'font-family:var(--ui);font-size:15px;line-height:1.7;color:var(--ink);background:var(--paper-2,#faf8f2);' +
      'border:1px solid var(--line);border-radius:12px;padding:10px 12px;text-align:right;direction:rtl}' +
      '.note-btns{display:flex;gap:8px;margin-top:10px}' +
      '.note-btns button{flex:1 1 0;font-family:var(--ui);font-size:15px;padding:11px 10px;border-radius:11px;' +
      'border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}' +
      '.note-btns button[data-nact="save"]{background:#0f4c3a;border-color:#0f4c3a;color:#fff}' +
      '.note-btns button[data-nact="del"]{color:#b3443a}' +
      '.sheet-ayah .ayah-note{font-family:var(--ui);font-size:13.5px;line-height:1.8;color:var(--ink);' +
      'background:var(--paper-2,#faf8f2);border:1px solid var(--line);border-radius:12px;' +
      'margin:2px 16px 0;padding:8px 12px;white-space:pre-wrap;text-align:right}';
    document.head.appendChild(st);
  }

  function noteSheet(s, a) {
    noteCSS();
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-note" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">ملاحظة على الآية ' + ar(a) + ' · سورة ' + esc(surah(s).name) + '</div>' +
        '<textarea class="note-in" id="note-in" rows="6" placeholder="اكتب ملاحظتك هنا. تُحفظ على جهازك وحده."></textarea>' +
        '<div class="note-btns">' +
          '<button type="button" data-nact="save">حفظ</button>' +
          (noteGet(s, a) ? '<button type="button" data-nact="del">حذف</button>' : '') +
          '<button type="button" data-nact="cancel">إلغاء</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(back);
    var ta = back.querySelector('#note-in');
    ta.value = noteGet(s, a);
    try { ta.focus(); } catch (e) {}
    back.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nact]');
      if (!b) { if (e.target === back) back.remove(); return; }
      var act = b.getAttribute('data-nact');
      if (act === 'save') { noteSet(s, a, ta.value); back.remove(); openSheet(a); }
      else if (act === 'del') { noteSet(s, a, ''); back.remove(); openSheet(a); }
      else back.remove();
    });
  }

  /* ---------- الإبلاغ عن خطأ (البند ١٠) ----------
     البلاغ يُحفظ على الجهاز ثم تُفتح مشاركة الجهاز: القارئ يختار إلى أين
     يذهب. لا إرسال تلقائي، ولا حساب، ولا توكن، ولا مسألة على GitHub —
     المسألة هناك تنشر بلاغه للعالم، والاثنان ضد وعد التطبيق. */
  function reportCss() {
    if (document.getElementById('rep-css')) return;
    var st = document.createElement('style');
    st.id = 'rep-css';
    st.textContent =
      '.rep-facts{font-size:12.5px;line-height:1.9;opacity:.85;margin:4px 0 10px;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.035)}' +
      '.rep-q{font-size:14px;font-weight:600;margin:2px 0 8px}' +
      '.rep-kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
      '.rep-kind{box-sizing:border-box;width:100%;min-height:46px;font:inherit;font-size:13.5px;padding:8px 4px;border-radius:12px;border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit}' +
      '.rep-kind[aria-pressed="true"]{background:#1d8f48;border-color:#1d8f48;color:#fff}' +
      '.rep-note{box-sizing:border-box;width:100%;margin-top:10px;padding:10px 12px;font:inherit;font-size:14px;border-radius:12px;border:1px solid rgba(0,0,0,.16);background:var(--btn-bg,#fff);color:inherit;resize:vertical}' +
      '.rep-btns{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px}' +
      '.rep-btns button{box-sizing:border-box;width:100%;min-height:48px;font:inherit;font-size:14.5px;padding:8px 6px;border-radius:14px;border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit}' +
      '.rep-btns .rep-save{background:#1d8f48;border-color:#1d8f48;color:#fff}' +
      '.rep-email{margin-top:8px;font-size:13.5px}' +
      '.rep-email-note{margin-top:6px}';
    document.head.appendChild(st);
  }

  function reportFacts(s, a) {
    var pg = null;
    try { pg = pageOfVerse(s, a) || state.page || null; } catch (e) { pg = state.page || null; }
    return {
      app: 'المصحف',
      version: (APP_REV || BUILD),
      edition: 'مصحف المدينة — طبعة ١٤٢١ (QCF V2)',
      page: pg,
      surah: s,
      surah_name: surah(s).name,
      ayah: a,
      at: new Date().toISOString(),
      kind: '',
      note: ''
    };
  }

  function openReportSheet(s, a) {
    ayahSheetCSS(); reportCss();
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    var f = reportFacts(s, a);
    back.innerHTML =
      '<div class="sheet sheet-ayah" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">الإبلاغ عن خطأ</div>' +
        '<div class="rep-facts">' +
          '<div>السورة: ' + esc(f.surah_name) + ' · الآية: ' + ar(a) + '</div>' +
          '<div>الصفحة: ' + (f.page ? ar(f.page) : 'غير معروفة') + ' · ' + esc(f.edition) + '</div>' +
          '<div>النسخة: ' + esc(ar(f.version.replace('v', '').replace('.', '\u066B'))) + '</div>' +
        '</div>' +
        '<div class="rep-q" id="rep-q">ما الخطأ؟</div>' +
        '<div class="rep-kinds">' +
          '<button type="button" class="rep-kind" data-kind="نص الآية" aria-pressed="false">نص الآية</button>' +
          '<button type="button" class="rep-kind" data-kind="التشكيل أو الرسم" aria-pressed="false">التشكيل أو الرسم</button>' +
          '<button type="button" class="rep-kind" data-kind="الواجهة" aria-pressed="false">الواجهة</button>' +
        '</div>' +
        '<textarea class="rep-note" id="rep-note" rows="3" placeholder="وصف قصير (اختياري)"></textarea>' +
        '<input class="rep-note rep-email" id="rep-email" type="email" inputmode="email" autocomplete="off" dir="ltr" placeholder="بريدك (اختياري)" value="' + esc(store.get('reportEmail', '') || '') + '">' +
        '<p class="hint rep-email-note">بريدك اختياري: البلاغ يُحفظ ويُشارَك من دونه. ويتحفظ على جهازك وحده، وما يتبعتش لأي مكان.</p>' +
        '<div class="rep-btns">' +
          '<button type="button" class="rep-save" id="rep-save">احفظ البلاغ</button>' +
          '<button type="button" class="rep-mail" id="rep-mail">ابعته بالإيميل</button>' +
        '</div>' +
        '<p class="hint">البلاغ يُحفظ على جهازك ثم تُفتح مشاركة الجهاز، وأنت تختار إلى أين يذهب. التطبيق لا يرسل شيئًا بنفسه، وبلا حساب.</p>' +
      '</div>';
    document.body.appendChild(back);

    var kind = '';
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var k = e.target.closest('[data-kind]');
      if (k) {
        kind = k.dataset.kind;
        Array.prototype.forEach.call(back.querySelectorAll('[data-kind]'), function (x) {
          x.setAttribute('aria-pressed', x === k ? 'true' : 'false');
        });
        var q = document.getElementById('rep-q');
        if (q) q.textContent = 'ما الخطأ؟';
        return;
      }
      if (e.target.id === 'rep-save') saveReport();
      if (e.target.id === 'rep-mail') mailReport();
    });

    function collect() {
      var f2 = reportFacts(s, a);
      f2.kind = kind;
      var n = document.getElementById('rep-note');
      f2.note = n ? n.value.trim() : '';
      var em = document.getElementById('rep-email');
      var val = em ? String(em.value || '').trim() : '';
      if (val) store.set('reportEmail', val);   // على الجهاز وحده، ولا يُرسل لأي مكان
      f2.email = val;
      return f2;
    }
    function saveReport() {
      var f2 = collect();
      if (!f2.kind) {
        var q = document.getElementById('rep-q');
        if (q) q.textContent = 'اختر أولًا: ما الخطأ؟';
        return;
      }
      var name = 'quran-report-' + f2.surah + '-' + f2.ayah + '-' + Date.now() + '.json';
      var blob = new Blob([JSON.stringify(f2, null, 1)], { type: 'application/json' });
      var done = function (how) {
        var b = document.getElementById('rep-save');
        if (b) b.textContent = how === 'share' ? 'فُتحت المشاركة' : 'حُفظ على جهازك';
      };
      var dl = function () {
        var url = URL.createObjectURL(blob);
        var a2 = document.createElement('a');
        a2.href = url; a2.download = name;
        document.body.appendChild(a2); a2.click(); a2.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        done('file');
      };
      try {
        var file = new File([blob], name, { type: 'application/json' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'بلاغ خطأ في المصحف' })
            .then(function () { done('share'); })
            .catch(function () { dl(); });
          return;
        }
      } catch (e) {}
      dl();
    }
    function mailReport() {
      var f2 = collect();
      var subj = 'بلاغ خطأ — سورة ' + f2.surah_name + '، الآية ' + f2.ayah + ' (' + f2.version + ')';
      var to = (f2.email || '').replace(/[^\x20-\x7E]/g, '');
      location.href = 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent(subj) +
        '&body=' + encodeURIComponent(JSON.stringify(f2, null, 1));
    }
  }

  function openSheet(a) {
    closeSheet();
    ayahSheetCSS();
    state.selected = a;
    var node = document.getElementById('a' + a);
    if (node) node.classList.add('selected');
    var marked = isMarked(state.s, a);
    var s = state.s;
    if (!AHZAB) {   // F399: لا يُترك الرقم على حساب الصفحة إن كان الملف في الطريق
      loadAhzab(function () {
        var el2 = document.getElementById('ayah-place');
        if (el2 && state.selected === a) el2.textContent = ayahPlaceLine(s, a);
      });
    }

    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-ayah" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">الآية ' + ar(a) + ' · سورة ' + esc(surah(s).name) + '</div>' +
        '<div class="ayah-txt">' + esc(surah(s).verses[a - 1]) + '</div>' +
        '<div class="ayah-count">' + ayahCountLine(s, a) + '</div>' +
        '<div class="ayah-count ayah-rule" style="font-size:11px;opacity:.7">حروف الرسم العثماني بلا حركات ولا ألف خنجرية</div>' +
        '<div class="ayah-count ayah-place" id="ayah-place">' + ayahPlaceLine(s, a) + '</div>' +
        (noteGet(s, a)
          ? '<div class="as-kind k-note">ملاحظتك <small>ليست من مصدر — كتبتها أنت</small></div>' +
            '<div class="ayah-note">' + esc(noteGet(s, a)) + '</div>'
          : '') +
        '<div class="chips">' +
          '<button class="chip-btn" type="button" data-sheet="tafsir">' + ICON.tafsir + '<span>تفسير</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="copy">' + ICON.copy + '<span>نسخ</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="copytaf">' + ICON.tafsir + '<span>نسخ مع التفسير</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="link">' + ICON.link + '<span>رابط الآية</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="line">' + ICON.bookmark + '<span>علامة السطر</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="note">' + ICON.text + '<span>' + (noteGet(s, a) ? 'الملاحظة' : 'ملاحظة') + '</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="mark">' +
            (marked ? ICON.bookmarkOn : ICON.bookmark) +
            '<span>' + (marked ? 'إزالة العلامة' : 'علامة') + '</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="play">' + ICON.head + '<span>استماع</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="image">' + ICON.copy + '<span>صورة الصفحة</span></button>' +
          '<button class="chip-btn" type="button" data-sheet="report">' + ICON.text + '<span>أبلِغ عن خطأ</span></button>' +
        '</div>' +
        /* البند ٩٢: القارئ يُبدَّل من هنا، فلا يخرج القارئ من صفحته ليقارن
           بين قارئين. */
        '<div class="asheet-rec">' +
          '<div class="asheet-rec-label">القارئ</div>' +
          '<div class="asheet-rec-list">' +
            RECITERS.map(function (r) {
              var on = r.id === state.reciter;
              return '<button type="button" class="rec-pick' + (on ? ' on' : '') + '" data-rec="' + r.id +
                '" aria-pressed="' + on + '">' + esc(String(r.name).split(' — ')[0]) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="asrc">التفسير يُفتح من مصدره المذكور تحت كل قول، ولا يُكتب هنا شيء بغير مصدر.</div>' +
        '<div class="astrip"><button type="button" data-sheet="trans">الترجمة</button>' +
          '<button type="button" data-sheet="close">إغلاق</button></div>' +
      '</div>';
    document.body.appendChild(back);

    back.addEventListener('click', function (e) {
      var rb = e.target.closest && e.target.closest('[data-rec]');
      if (rb) {
        var rid = rb.getAttribute('data-rec');
        if (rid && rid !== state.reciter) {
          state.reciter = rid;
          store.set('reciter', rid);
          state.timings = {};
          var ps = (state.playing && state.playing.s) || state.s;
          var keepPlaying = !!(state.playing && !el.audio.paused);
          if (ps) {
            try { el.audio.src = surahAudioUrl(ps); } catch (err) {}
            if (keepPlaying) {
              try { el.audio.play().catch(function () {}); } catch (err2) {}
              /* المصدر الجديد يبدأ من أول السورة، فبدون هذه القفزة يسمع القارئ
                 الآية الأولى والعنوان يقول الثانية. نقفز إلى بداية الآية
                 الجارية بعد وصول توقيتات القارئ الجديد. */
              var keepA = (state.playing && state.playing.a) || 1;
              loadTimings(ps, function (t) {
                var st = ayahStart(t, keepA);
                if (st != null) { try { el.audio.currentTime = st / 1000; } catch (err3) {} }
              });
            }
          }
          updatePlayer();
          Array.prototype.forEach.call(back.querySelectorAll('[data-rec]'), function (x) {
            var on = x.getAttribute('data-rec') === state.reciter;
            x.classList.toggle('on', on);
            x.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
        return;
      }
      var b = e.target.closest('[data-sheet]');
      if (!b) { if (e.target === back && !sheetJustOpened()) closeSheet(); return; }
      var act = b.dataset.sheet;
      if (act === 'play') { playAyah(s, a); closeSheet(); }
      else if (act === 'tafsir') { closeSheet(); openTafsirOverlay(s, a); }
      else if (act === 'copytaf') { copyWithTafsir(b, s, a); }
      else if (act === 'trans') { closeSheet(); go('#/trans/' + s + '/' + a); }
      else if (act === 'line') {
        var lm = markLineOfAyah(s, a);
        var sp = b.querySelector('span');
        if (lm === 'ok') { if (sp) sp.textContent = 'حُفظت علامة السطر'; setTimeout(closeSheet, 700); }
        else if (sp) sp.textContent = 'لا سطر لهذه الآية هنا';
      }
      else if (act === 'note') { closeSheet(); noteSheet(s, a); }
      else if (act === 'report') { closeSheet(); openReportSheet(s, a); }
      else if (act === 'link') {
        if (!state.mushaf) { loadMushaf(function () { openLinkChip(b, s, a); }); return; }
        openLinkChip(b, s, a);
      }
      else if (act === 'copy') {
        var text = surah(s).verses[a - 1] + ' — سورة ' + surah(s).name + '، الآية ' + ar(a);
        var done = function () {
          b.querySelector('span').textContent = 'تم النسخ';
          setTimeout(function () { closeSheet(); }, 1200);
        };
        /* ٤١٦: fail كانت غير معرّفة في هذا النطاق (ReferenceError عند رفض
           الحافظة). تُعرَّف هنا، وللحالتين توست، ووعد معلّق ٨٠٠ms = فشل. */
        var settled = false;
        /* ٤١٨: داخل الورقة التأكيد على الزر نفسه («تم النسخ») — لا توست فوق
           كلام. التوست يبقى للمسارات اللي مفيش فيها زر يتغيّر. */
        var okS = function () { if (settled) return; settled = true; done(); };
        var failS = function () { if (settled) return; settled = true; copyToast('تعذّر النسخ — حدّد النص وانسخه يدويًا'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try { navigator.clipboard.writeText(text).then(okS, failS); } catch (eC) { failS(); }
          setTimeout(function () { if (!settled) failS(); }, 800);
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (err) {}
          document.body.removeChild(ta);
        }
      }
      else if (act === 'image') { sharePageImage(s, a); }
      else if (act === 'mark') {
        var wasMarked = isMarked(s, a);
        toggleMark(s, a);
        closeSheet();
        if (state.view === 'marks') renderMarks();
        // موضع جديد: يُسأل عن اسمه فوراً (ويُترك فارغاً إن لم يرد)
        if (!wasMarked) setTimeout(function () { markNameSheet(s, a); }, 220);
      } else closeSheet();
    });
  }

  /* ---------------- the tafsir over the page ----------------
     Opening the tafsir used to leave the page and come back to the top of it.
     Now it opens in a sheet over the page he is on: the page stays mounted
     underneath, untouched, so closing the sheet puts him back on the very
     line he was reading. From inside the sheet he can ask for the tafsir
     under the ayah itself instead, which is how a printed tafsir sits. */
  // لمسة على كلمة: يفتح تفسير آيتها، ويُبيّن موضع الكلمة منها (٣ من ٩) ونصّها
  function openWordTafsir(s, a, wi, wn, wtxt) {
    openTafsirOverlay(s, a, { i: wi, n: wn, t: wtxt });
  }
  /* ---------- غريب القرآن ----------
     معاني الكلمات الغريبة فقط، من كتابين تراثيين: «تذكرة الأريب» لابن الجوزي
     و«التبيان» لابن الهائم، عبر «الموسوعة القرآنية» quranpedia.net (إصدار
     2026-12-26). ليست معجمًا لكل كلمة، ولا تُغني عن التفسير: تُعرض تحته. */
  var GHARIB = null, gharibLoad = null;
  function gharibGet(cb) {
    if (GHARIB) { cb(GHARIB); return; }
    if (gharibLoad) { gharibLoad.push(cb); return; }
    gharibLoad = [cb];
    fetch('data/gharib.json', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { GHARIB = j || { a: {} }; gharibLoad.forEach(function (f) { f(GHARIB); }); gharibLoad = null; })
      .catch(function () { GHARIB = { a: {} }; gharibLoad.forEach(function (f) { f(GHARIB); }); gharibLoad = null; });
  }
  function gharibHTML(s, a) {
    var g = GHARIB || { a: {} };
    var list = (g.a && g.a[s + ':' + a]) || [];
    if (!list.length) {
      return '<div class="gh-wrap"><div class="gh-head">غريب القرآن</div>' +
        '<p class="gh-note">لا كلمات غريبة مسجَّلة لهذه الآية في الكتابين. التفسير أعلاه هو الجواب.</p>' +
        '<p class="gh-src">غريب القرآن — المعاني من <a href="https://quranpedia.net" target="_blank" rel="noopener">الموسوعة القرآنية quranpedia.net</a> · إصدار ' + esc(arDigits(g.v || '')) + '</p></div>';
    }
    var rows = list.map(function (it) {
      var bk = (g.books || {})[String(it[2])] || '';
      // الأرقام تُعرض عربية كما في التفسير: المتن لا يحمل رقمًا لاتينيًا
      return '<li><b>' + esc(arDigits(it[0])) + '</b> — ' + esc(arDigits(it[1])) +
        (bk ? '<span class="gh-bk"> · ' + esc(bk) + '</span>' : '') + '</li>';
    }).join('');
    return '<div class="gh-wrap"><div class="gh-head"><span class="as-kind k-gharib">غريب <small>فائدة لغوية · «تذكرة الأريب» و«التبيان»</small></span></div>' +
      '<p class="gh-note">هذه كلمات الآية الغريبة فقط، لا كل كلمة. والتفسير أعلاه هو الجواب الأوسع.</p>' +
      '<ul class="gh-list">' + rows + '</ul>' +
      '<p class="gh-src">غريب القرآن — المعاني من <a href="https://quranpedia.net" target="_blank" rel="noopener">الموسوعة القرآنية quranpedia.net</a> · إصدار ' + esc(arDigits(g.v || '')) + ' · «تذكرة الأريب» لابن الجوزي و«التبيان» لابن الهائم</p></div>';
  }
  // القصّة تظهر فقط لما يكون فيه كلام تحت السطر، وتختفي عند آخر سطر
  function fadeWatch(el) {
    if (!el) return;
    var upd = function () {
      el.classList.toggle('more', (el.scrollHeight - el.scrollTop - el.clientHeight) > 2);
    };
    el._fwUpd = upd;
    if (!el._fw) {
      el._fw = 1;
      el.addEventListener('scroll', upd, { passive: true });
      if (window.ResizeObserver) { try { new ResizeObserver(upd).observe(el); } catch (e) {} }
    }
    upd();
    setTimeout(upd, 80);
    setTimeout(upd, 500);
  }
  function gharibPaint(s, a) {
    gharibCSS();
    var box = document.querySelector('.gh-slot');
    if (!box) return;
    fadeWatch(box);
    gharibGet(function () {
      var b2 = document.querySelector('.gh-slot');
      if (b2) { b2.innerHTML = gharibHTML(s, a); if (b2._fwUpd) b2._fwUpd(); }
    });
  }

  /* الفكرة ١: لمس الحرف الملوّن يشرح حكمه. الحكم يُقرأ من المفتاح نفسه
     (TJ_KEY) لا من نصّ مكتوب هنا، فلا يختلف الشرح عن اللون أبدًا. */
  function ruleOf(el) {
    var m = (el && el.className || '').match(/f-([a-z]+)/);
    if (!m) return null;
    var fam = m[1];
    for (var i = 0; i < TJ_KEY.length; i++) {
      var k = TJ_KEY[i];
      if (k.family === fam || (k.families && k.families.indexOf(fam) >= 0)) return k;
    }
    return null;
  }

  function openRuleSheet(k) {
    if (!k) return;
    closeSheet();
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">' + esc(k.name) + '</div>' +
        '<div class="ayah-count">المقدار: ' + esc(k.count || 'بلا عدد') + '</div>' +
        '<p class="hint" style="padding:4px 16px 14px;line-height:1.9">' + esc(k.text || '') + '</p>' +
      '</div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) { if (e.target === back) closeSheet(); });
  }

  /* 362: مساحة لمس غير مرئية للحرف الملوّن.
     الشرطة الرقيقة عرضها ١–٣ بكسل، فمركزها يقع على الكلمة المجاورة، والدُسّة
     تفتح ورقة الآية بدل شرح الحكم. نعطي كل شرطة مساحة ٤٤ بكسل حول مركزها
     (أو نصف ارتفاعها إن كان أكبر)، ونحكم لأقرب مركز لا لآخر عنصر في DOM،
     والقيد بمقطع النصّ نفسه (.q في الآية، .m-ln في الصفحة) حتى لا تفتح دُسّةٌ
     على سطر حرفًا من السطر الذي تحته. الشكل لا يتغيّر: المساحة غير مرئية. */
  function nearestRule(x, y, t) {
    /* 362: في «آية آية» الشرطات أبناء مباشرون لـ.ayah (لا يوجد .q)، وفي وضع
       الصفحة داخل .m-ln. والترجمة تسكن .ayah نفسها، فلا تُدخل دُسّة عليها
       في البحث عن حكم تجويد. */
    if (t.closest('.tr-inline, .ayah-place, .ayah-foot')) return null;
    var host = t.closest('.ayah') || t.closest('.m-ln') || t.closest('.m-page');
    if (!host) return null;
    var spans = host.querySelectorAll('[class*="f-"]');
    /* نصف القطر يتبع كثافة السطر: وضع الصفحة خمسة عشر سطرًا على وجه واحد،
       والحروف الملوّنة فيه أكثر وأقرب، فمساحة ٢٢ بكسل هناك تبتلع ورقة الآية
       (قياس: ٣ من ١٠ فقط فتحت الآية). ١٤ في الصفحة، ٢٢ في النصّ المتدفّق. */
    /* وضع الصفحة لا يأخذ هذه المعالجة: قياس عشر دُسّات هناك أعطى ٣ من ١٠
       ورقة آية فقط (الوجه خمسة عشر سطرًا والحروف الملوّنة متقاربة)، أي أن
       العلاج يبتلع الإيماءة الأساسية في الوضع الذي يقرأ فيه محمد. فالوضع كما
       كان: دُسّة على الشرطة نفسها تفتح الحكم، ودُسّة على الكلمة تفتح الآية. */
    if (host.closest('.m-page')) return null;
    var R = 22;
    var bestK = null, bestD = 1e18;
    for (var i = 0; i < spans.length; i++) {
      var el = spans[i];
      var r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      var rx = Math.max(R, r.width / 2);
      var ry = Math.max(R, r.height / 2);
      var dx = Math.abs((r.left + r.right) / 2 - x);
      var dy = Math.abs((r.top + r.bottom) / 2 - y);
      if (dx > rx || dy > ry) continue;
      var d = dx * dx + dy * dy;
      if (d >= bestD) continue;
      var k = ruleOf(el);
      if (!k) continue;
      bestD = d; bestK = k;
    }
    return bestK;
  }

  /* 363: دُسّة على طبق رقم الآية تفتح ورقتها. الإضافة لا تستبدل شيئًا:
     دُسّة النصّ كما هي، ودُسّة الحرف الملوّن كما هي. stopPropagation حتى لا
     يفتح المعالج النصّي الورقة مرّتين لو كان الطبق داخل .ayah. */
  function medallionAyah(el) {
    var b = el.querySelector('b');
    var txt = (b ? b.textContent : el.textContent) || '';
    var map = '٠١٢٣٤٥٦٧٨٩', num = '';
    for (var i = 0; i < txt.length; i++) {
      var k = map.indexOf(txt.charAt(i));
      if (k >= 0) num += k;
    }
    var a = parseInt(num, 10);
    if (!a) return 0;
    var sc = el.closest('[data-s]');
    if (sc && sc.getAttribute('data-s')) state.s = +sc.getAttribute('data-s');
    openSheet(a);
    return a;
  }

  document.addEventListener('click', function (e) {
    var m = e.target && e.target.closest && e.target.closest('.m-end');
    if (m) {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
      medallionAyah(m);
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    var m = e.target && e.target.closest && e.target.closest('.m-end');
    if (!m) return;
    e.preventDefault();
    e.stopPropagation();
    medallionAyah(m);
  }, true);

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('button, a, .num, [data-act], input, select, textarea')) return;
    var sp = t.closest('.m-page [class*="f-"], .ayah [class*="f-"]');
    var k = sp ? ruleOf(sp) : null;
    if (!k) k = nearestRule(e.clientX, e.clientY, t);
    if (!k) return;
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
    openRuleSheet(k);
  }, true);

  function openTafsirOverlay(s, a, word) {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop tf-back';
    back.innerHTML =
      '<div class="sheet sheet-tafsir" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="tf-head">' +
          '<div class="sheet-title">التفسير · الآية ' + ar(a) + '</div>' +
          (word ? '<div class="tf-word">' + (word.t ? 'الكلمة <b>' + esc(word.t) + '</b> · ' : '') + 'الكلمة ' + ar(word.i) + ' من ' + ar(word.n) + '</div>' : '') +
          '<button class="tf-x" type="button" data-tf="close" aria-label="إغلاق">✕</button>' +
        '</div>' +
        '<div class="seg tf-mode" role="group" aria-label="موضع التفسير">' +
          '<button type="button" data-tf="sheet" aria-pressed="true">في اللوح</button>' +
          '<button type="button" data-tf="inline" aria-pressed="false">تحت الآية</button>' +
        '</div>' +
        (state.mode === 'mushaf'
          ? '<p class="tf-note">اللوح المرسوم لا يحمل تفسيرًا تحت السطر، فينتقل العرض إلى «آية آية» ليقرأه هناك.</p>'
          : '') +
        '<div class="tf-acts">' +
          '<button type="button" data-tf="copy">نسخ</button>' +
          '<button type="button" data-tf="copytaf">نسخ مع التفسير</button>' +
          '<button type="button" data-tf="mark">' + (isMarked(s, a) ? 'إزالة العلامة' : 'علامة') + '</button>' +
          '<button type="button" data-tf="image">صورة الصفحة</button>' +
          '<button type="button" data-tf="play">استماع</button>' +
          '<button type="button" data-tf="all">كل الإجراءات</button>' +
          '<button type="button" data-tf="fminus" aria-label="تصغير خط التفسير">أ−</button>' +
          '<button type="button" data-tf="fplus" aria-label="تكبير خط التفسير">أ+</button>' +
        '</div>' +
        '<div class="tf-doc"><div class="as-kind k-tafsir" style="margin:0 16px 6px">تفسير <small>' +
          esc(tafsirLabel(state.tafsir)) + ' · منقول كما هو · عبر api.quran.com</small></div>' +
          '<div class="doc-body"><div class="loading">جارٍ تحميل التفسير…</div></div></div>' +
        '<div class="gh-slot"></div>' +
      '</div>';
    document.body.appendChild(back);
    var doc = back.querySelector('.doc-body');
    var tfd = back.querySelector('.tf-doc');
    tafApply(doc);
    fadeWatch(tfd);
    tafsirText(state.tafsir, s, a).then(function (t) {
      doc.innerHTML = reflow(t).map(function (p) { return '<p>' + esc(arDigits(p)) + '</p>'; }).join('');
      if (tfd && tfd._fwUpd) tfd._fwUpd();
    }).catch(function () {
      doc.innerHTML = '<p class="tf-empty">تعذّر تحميل التفسير — تحقّق من الاتصال ثم أعد المحاولة. بالإنترنت ثم أعد المحاولة.</p>';
    });
    gharibPaint(s, a);
    back.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tf]');
      if (!b) { if (e.target === back) back.remove(); return; }
      var act = b.getAttribute('data-tf');
      if (act === 'close') { back.remove(); return; }
      // كل إجراءات الآية من هنا: لا شيء يحتاج ضغطًا مطوّلًا
      if (act === 'copy') {
        var vtxt = surah(s).verses[a - 1] + ' — سورة ' + surah(s).name + '، الآية ' + ar(a);
        copyText(vtxt, b, 'نسخ'); return;
      }
      if (act === 'copytaf') { copyWithTafsir(b, s, a); return; }
      if (act === 'fplus' || act === 'fminus') {
        var i = tafSizeIdx() + (act === 'fplus' ? 1 : -1);
        i = Math.max(0, Math.min(TAF_SIZES.length - 1, i));
        store.set('tafSize', i);
        tafApply(back.querySelector('.doc-body'));
        return;
      }
      if (act === 'mark') {
        toggleMark(s, a);
        b.textContent = isMarked(s, a) ? 'إزالة العلامة' : 'علامة';
        if (state.view === 'marks') renderMarks();
        return;
      }
      if (act === 'image') { back.remove(); sharePageImage(s, a); return; }
      if (act === 'play') { back.remove(); playAyah(s, a); return; }
      if (act === 'all') { back.remove(); openSheet(a); return; }
      if (act === 'inline') { back.remove(); tafsirUnderAyah(s, a); }
    });
  }

  // the tafsir under the ayah itself, on the reading surface
  function clearTafsirUnder() {
    Array.prototype.forEach.call(document.querySelectorAll('.tf-inline'), function (n) { n.remove(); });
  }

  function tafsirUnderAyah(s, a) {
    clearTafsirUnder();
    // the drawn page has no room between its printed lines, so the verse view
    // is the surface that can carry a tafsir under a single ayah
    if (state.mode !== 'verses') {
      state.mode = 'verses';
      store.set('mode', 'verses');
      state.s = s;
      if (state.view !== 'read') { go('#/read/' + s + '/a/' + a); return; }
      renderRead();
      requestAnimationFrame(function () { placeTafsirUnder(s, a); });
      return;
    }
    placeTafsirUnder(s, a);
  }

  function paintInlineTrans(s) {
    var id = state.trans;
    if (!id || !store.get('transInline', true)) return;
    /* القفزة: الترجمة تُدرج تحت الآيات بعد وصولها، فتضيف ارتفاعًا فوق ما يقرأه
       القارئ فيتحرّك النصّ تحته — ٤٠٢px مقيسة عند آية ١٠٠ من البقرة. نحفظ
       موضع الآية الماثلة أعلى الشاشة ونعيد إليه بعد الإدراج بالفرق الحقيقي
       المقيس، فلا يُدفع النصّ. وإن كان القارئ مرّر أثناء الانتظار، لا نقفز به:
       تمريره أولى. */
    fetchSurahText('trans', id, s).then(function (map) {
      if (!map) return;
      if (state.view !== 'read' || state.mode !== 'verses') return;
      if (state.s !== s || state.trans !== id) return;
      var host = document.getElementById('verses');
      if (!host) return;
      /* المرجع يُؤخذ في نفس اللحظة التي نُدرج فيها، لا عند بدء الجلب: بينهما
         ثانية ونصف يمكن أن يمرّر القارئ، وحينها كان الحارس يلغي التصحيح
         ويتركه يقفز. القياس والإدراج في مهمة واحدة، فلا نافذة بينهما. */
      var anchorNode = null, anchorTop = 0;
      var ns0 = host.querySelectorAll('.ayah[data-a]');
      for (var i0 = 0; i0 < ns0.length; i0++) {
        var r0 = ns0[i0].getBoundingClientRect();
        if (r0.bottom > 96) { anchorNode = ns0[i0]; anchorTop = r0.top; break; }
      }
      var added = 0;
      Array.prototype.forEach.call(host.querySelectorAll('.ayah[data-a]'), function (n) {
        if (n.querySelector('.tr-inline')) return;
        var t = map[+n.getAttribute('data-a')];
        if (!t) return;
        var d = document.createElement('div');
        d.className = 'tr-inline';
        d.setAttribute('dir', 'auto');
        d.setAttribute('lang', map.__lang || 'en');
        d.style.cssText = 'margin-top:.55em;font-size:.8em;line-height:1.7;color:var(--ink-soft,#5b6b5b);' +
          'border-top:1px dashed rgba(0,0,0,.14);padding-top:.45em;text-align:start;';
        d.textContent = t;
        n.appendChild(d);
        added++;
      });
      if (!added) return;
      if (anchorNode && anchorNode.isConnected) {
        var dTop = anchorNode.getBoundingClientRect().top - anchorTop;
        if (Math.abs(dTop) > 1) window.scrollBy(0, dTop);
      }
    }).catch(function () {});
  }

  function placeTafsirUnder(s, a) {
    var node = document.getElementById('a' + a);
    if (!node) return;
    var box = document.createElement('div');
    box.className = 'tf-inline';
    box.innerHTML =
      '<div class="tf-h"><span class="as-kind k-tafsir">تفسير <small>' +
        esc(tafsirLabel(state.tafsir)) + ' · الآية ' + ar(a) + '</small></span>' +
        '<button type="button" class="tf-x" aria-label="إغلاق التفسير">✕</button></div>' +
      '<div class="doc-body"><div class="loading">جارٍ تحميل التفسير…</div></div>';
    // في صفحة المطبوع لا نُدخل شيئًا داخل إطارها: التفسير يُدرج بعد الصفحة
    // كلها، فتظهر تحت الآية في ترتيب القراءة ولا يمسّ رسم المطبوع ولا نصّه.
    var frame = node.closest ? (node.closest('.m-page') || node.closest('.m-print')) : null;
    if (frame) frame = frame.closest('.pg-wrap') || frame;
    var anchor = frame || node;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
    box.querySelector('.tf-x').addEventListener('click', function () { box.remove(); });
    var doc = box.querySelector('.doc-body');
    tafsirText(state.tafsir, s, a).then(function (t) {
      doc.innerHTML = reflow(t).map(function (p) { return '<p>' + esc(arDigits(p)) + '</p>'; }).join('');
      box.scrollIntoView({ block: 'nearest' });
    }).catch(function () {
      doc.innerHTML = '<p class="tf-empty">تعذّر تحميل التفسير — تحقّق من الاتصال ثم أعد المحاولة. بالإنترنت ثم أعد المحاولة.</p>';
    });
  }

  /* ---------- خريطة المراجعة: ٦٠٤ مربّعًا (البند ٢٢) ----------
     كل مربّع وجه من المصحف. لونه بقدر ما راجعه القارئ: بلا لون لمن لم يُراجَع،
     ثم ثلاث درجات. اللمس يفتح الوجه. البيانات هي `quran.reviews` نفسها التي
     يكتبها زرّ «راجعت هذا الوجه»، فلا رقم مكتوب بيد ولا حساب على خادم. */
  function reviewMapSheet() {
    closeSheet();
    var r = state.reviews || {};
    var done = 0, total = 0;
    for (var i = 1; i <= 604; i++) { var n = +r[i] || 0; if (n) { done++; total += n; } }
    var here = +state.page || 0;
    // الوجوه مجمّعة بالجزء من بيانات المصحف نفسها: رقم الجزء مكتوب، وكل جزء
    // في صفّه، فالقارئ يلاقي وجهه بالنظر لا بالعدّ.
    var groups = {}, order = [];
    for (var p = 1; p <= 604; p++) {
      var j = (state.mushaf && state.mushaf[p] && state.mushaf[p].j) || 0;
      if (!j) j = Math.min(30, Math.floor((p - 1) / 20) + 1);
      if (!groups[j]) { groups[j] = []; order.push(j); }
      groups[j].push(p);
    }
    var html = '';
    order.forEach(function (j) {
      html += '<div class="rv-row"><button type="button" class="rv-juz" data-rvjuz="' + j + '"' +
        ' aria-label="افتح الجزء ' + ar(j) + ' بوجوه كبيرة" style="border:0;background:transparent;cursor:pointer;' +
        'padding:16px 10px;margin:-16px -8px;box-sizing:content-box;min-width:24px">' + ar(j) +
        '</button><div class="rv-cells">';
      groups[j].forEach(function (pn) {
        var c = +r[pn] || 0;
        // الألوان تختلف بالوضع: على الليلي الشفافية الخفيفة تختفي، فنرفعها
        // ونضيف حدًّا للوجه المراجَع ليبقى مرئيًّا في الحالتين.
        var bg = c >= 3 ? 'var(--accent)'
          : (c === 2 ? 'color-mix(in srgb, var(--accent) 70%, transparent)'
          : (c === 1 ? 'color-mix(in srgb, var(--accent) 42%, transparent)' : 'transparent'));
        var isHere = (pn === here);
        html += '<button type="button" class="rv-cell" data-rvp="' + pn + '" aria-label="صفحة ' + ar(pn) +
          (c ? '، راجعتها ' + ar(c) : '، لم تُراجَع') + (isHere ? '، الوجه المفتوح الآن' : '') + '"' +
          ' style="border:1px solid ' + (isHere ? 'var(--accent)' : 'var(--line)') + ';' +
          'outline:' + (isHere ? '2px solid var(--accent)' : 'none') + ';outline-offset:1px;' +
          'border-radius:3px;background:' + bg + ';padding:0;cursor:pointer;min-height:16px"></button>';
      });
      html += '</div></div>';
    });
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">خريطة المراجعة</div>' +
      '<p class="hint">' + esc(done ? (arCountPhrase(done, 'وجه واحد', 'وجهان', 'أوجه', 'وجهًا') + ' راجعتها، ' +
        arCountPhrase(total, 'مرة واحدة', 'مرتين', 'مرات', 'مرة') + ' في المجموع') : 'لم تُسجّل مراجعة بعد') +
      '. كل صفّ جزء ورقمه، والإطار حول الوجه المفتوح الآن. المس أي وجه لتفتحه.</p>' +
      '<style>.rv-row{display:flex;align-items:center;gap:6px;margin-bottom:3px}' +
      /* مساحة اللمس ٤٤ بكسل بلا تكبير الصفّ: حشو سالب يوسّع الهدف ويترك الرسم
         كما هو. رقم جزء بحجم ٢٢ بكسل كان هدفًا يحتاج تصويبًا بالإصبع. */
      '.rv-juz{width:44px;flex:0 0 44px;font-size:11px;color:var(--accent);text-align:center;' +
        'text-decoration:underline;padding:16px 0;margin:-16px 0;box-sizing:content-box}' +
      '.rv-cells{display:grid;grid-template-columns:repeat(20,1fr);gap:2px;flex:1}</style>' +
      '<div id="rv-grid" style="max-height:62vh;overflow:auto">' + html + '</div>' +
      '<p class="hint">الأغمق أكثر مراجعة. الوجوه التي لم تُراجَع تبقى فارغة.</p>' +
      '</div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var jb = e.target.closest('[data-rvjuz]');
      if (jb) { back.remove(); reviewJuzSheet(+jb.getAttribute('data-rvjuz'), groups[+jb.getAttribute('data-rvjuz')] || []); return; }
      var b = e.target.closest('[data-rvp]');
      if (!b) return;
      var pn = +b.getAttribute('data-rvp');
      back.remove();
      go('#/page/' + pn);
    });
  }

  /* الطبقة الثانية: جزء واحد، ٢٠ وجهًا بحجم إصبع (٦٠ بكسل وما فوق)، وفي كل
     وجه رقم صفحته. الخريطة الكبيرة للصورة والتقدّم، وهذه للتنقّل الفعلي. */
  function reviewJuzSheet(j, pages) {
    var r = state.reviews || {};
    var here = +state.page || 0;
    var cells = '';
    pages.forEach(function (pn) {
      var c = +r[pn] || 0;
      var bg = c >= 3 ? 'var(--accent)'
        : (c === 2 ? 'color-mix(in srgb, var(--accent) 70%, transparent)'
        : (c === 1 ? 'color-mix(in srgb, var(--accent) 42%, transparent)' : 'transparent'));
      var isHere = (pn === here);
      cells += '<button type="button" class="rv-big" data-rvp="' + pn + '" aria-label="صفحة ' + ar(pn) +
        (c ? '، راجعتها ' + ar(c) : '، لم تُراجَع') + (isHere ? '، الوجه المفتوح الآن' : '') + '"' +
        ' style="min-height:60px;border:1px solid ' + (isHere ? 'var(--accent)' : 'var(--line)') + ';' +
        'outline:' + (isHere ? '2px solid var(--accent)' : 'none') + ';outline-offset:1px;' +
        'border-radius:10px;background:' + bg + ';color:var(--ink);font:inherit;font-size:15px;' +
        'display:flex;align-items:center;justify-content:center;cursor:pointer">' + ar(pn) + '</button>';
    });
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">الجزء ' + ar(j) + ' · ' + ar(pages.length) + ' وجهًا</div>' +
      '<p class="hint">المس الوجه لتفتحه. الوجه الملوّن راجعته، والإطار حول الوجه المفتوح الآن.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">' + cells + '</div>' +
      '<div style="margin-top:10px;text-align:center">' +
        '<button type="button" id="rv-back" style="border:1px solid var(--line);background:transparent;' +
        'color:var(--ink);font:inherit;padding:8px 18px;border-radius:10px;cursor:pointer">رجوع إلى الخريطة</button>' +
      '</div></div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      if (e.target.id === 'rv-back') { back.remove(); reviewMapSheet(); return; }
      var b = e.target.closest('[data-rvp]');
      if (!b) return;
      back.remove();
      go('#/page/' + b.getAttribute('data-rvp'));
    });
  }

  /* ---------- طباعة الورد (البند ٣٦) ----------
     ورقة A4، صفحة مصحف واحدة في كل ورقة. لا يُعاد رسم الصفحة: تُبنى بـpageHTML
     نفسها التي ترسمها على الشاشة، فلا يختلف المطبوع عن المرئي. ولا يُلمس نصّ
     ولا ترتيب. */
  function printWard() {
    var w = wardToday();
    var pages = (w && w.pages && w.pages.length) ? w.pages.slice() : [];
    if (!pages.length) {
      var start = +state.page || 1;
      for (var i = 0; i < wardTarget(); i++) pages.push(Math.min(604, start + i));
    }
    if (!document.getElementById('print-css')) {
      var st = document.createElement('style');
      st.id = 'print-css';
      st.textContent = '#print-root{display:none}' +
        '@media print{body>*:not(#print-root){display:none !important}' +
        '#print-root{display:block !important}' +
        '.print-page{page-break-after:always;break-after:page}' +
        '.print-page:last-child{page-break-after:auto;break-after:auto}' +
        '@page{size:A4;margin:8mm}}';
      document.head.appendChild(st);
    }
    var old = document.getElementById('print-root');
    if (old) old.remove();
    var root = document.createElement('div');
    root.id = 'print-root';
    root.innerHTML = pages.map(function (pn) {
      return '<section class="print-page" data-print-page="' + pn + '">' + pageHTML(pn) + '</section>';
    }).join('');
    document.body.appendChild(root);
    var cleanup = function () {
      setTimeout(function () { var r = document.getElementById('print-root'); if (r) r.remove(); }, 400);
    };
    window.addEventListener('afterprint', cleanup, { once: true });
    setTimeout(function () { try { window.print(); } catch (e) {} }, 80);
    setTimeout(cleanup, 60000);
    return pages.length;
  }

  /* ---------------- the More sheet ---------------- */

  function moreRow(label, value, act) {
    return '<button class="srow" type="button" data-more="' + act + '">' +
      '<span class="t">' + esc(label) + '</span>' +
      '<span class="v">' + esc(value) + '</span>' +
      '<span class="chev">' + ICON.chevL + '</span></button>';
  }

  function moreGroup(label) {
    return '<div class="glabel">' + esc(label) + '</div>';
  }

  function fontLabel() { return ['صغير', 'وسط', 'كبير', 'أكبر'][state.fontSize] || 'وسط'; }

  /* قيمة الصف تُقرأ من الكاش نفسه بعد بناء الورقة: لا نقول «محفوظة» إلا إذا كانت
     الـ٦٠٤ كلها عنده، ونقول العدد الحقيقي في غير ذلك. */
  function qcfDlRowPaint() {
    qcfDlCount(function (n) {
      var rows = document.querySelectorAll('[data-more="qcfdl"] .v');
      if (!rows.length) return;
      var t = n >= QCF_N ? 'محفوظة' : (n > 0 ? ar(n) + ' من ' + ar(QCF_N) : '٩٣ ميجابايت');
      for (var i = 0; i < rows.length; i++) rows[i].textContent = t;
    });
  }

  function openMoreSheet() {
    closeSheet();
    markSheetOpened();
    setTab('more');
    var rec = reciterMeta(state.reciter);
    var city = (state.location && state.location.label) || 'إسطنبول';
    var meth = ((METHODS.filter(function (m) { return m.id === state.method; })[0] || METHODS[0]).name || '').split(' (')[0];

    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-more" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">المزيد والإعدادات</div>' +
        '<div class="sheet-scroll">' +
          /* المصادر كانت آخر صفّ في «عن التطبيق»، تحت ٣٥ صفًّا: صفحة وصلت من
             الصفر إلى ٦ ملفات ولا يجدها أحد. صارت أول صفّ في الورقة نفسها،
             والرابط في تذييل «عن التطبيق» باقٍ كما هو. */
          /* خطوط المصحف أول صفّ: هي الصفّ الوحيد الذي يخدم شرط «أوفلاين قبل
             أي حاجة». كانت في آخر شيت فيه ٣٥ صفًّا = عمليًا غير موجودة. ٢ يناير */
          moreRow('خطوط المصحف دون إنترنت', '٩٣ ميجابايت', 'qcfdl') +
          moreRow('المصادر والتحقق', 'من أين جاء كل ملف', 'sources') +
          moreGroup('القراءة') +
          /* وضع كبار السن أول صفّ: كان الصفّ الثالث عشر في قائمة من ٣٥ صفًّا،
             على ٧٣٢px داخل مساحة ٦٣٤px — أي خارج الشاشة يحتاج تمريرًا. */
          moreRow('وضع كبار السن', state.senior ? 'مفعّل' : 'خط أكبر وتباين عالٍ', 'senior') +
          moreRow('حجم خط الآيات', fontLabel() + ' · الصفحة بحجم المطبوع', 'font') +
          /* المظهر: «تلقائي» كان مبنيًّا في «عن التطبيق» فقط، ولا صفّ له هنا.
             الآن الاختيار الثلاثي في «المزيد» نفسه — مدخل موصول، لا كود مخفي. */
          '<div class="setting-row"><span>المظهر</span><span class="seg" id="seg-theme-more">' +
            ['light', 'dark', 'auto'].map(function (v) {
              var nm = v === 'light' ? 'نهاري' : (v === 'dark' ? 'ليلي' : 'تلقائي');
              return '<button type="button" data-mth="' + v + '" aria-pressed="' +
                (state.themeMode === v) + '">' + nm + '</button>';
            }).join('') + '</span></div>' +
          moreRow('علامات الوقف', ar(WAQF.length) + ' علامات', 'waqfkey') +
          moreRow('إثبات النص', 'الطبعة والبصمة', 'proof') +
          recentPagesRow() +
          moreRow('وضع الصفحة', state.mode === 'mushaf' ? 'مصحف' : 'آيات', 'mode') +
          moreRow('العرض', 'وضع الدراسة وحجم الصفحة', 'display') +
          moreRow('تغيير اللغة', 'الترجمة واللغة بالبلد', 'edition') +
          moreRow('الترجمة تحت الآية', store.get('transInline', true) ? 'مفعّل' : 'متوقف', 'trinline') +
          moreRow('طباعة الورد', 'A4 · صفحة في كل ورقة', 'printward') +
          moreRow('خريطة المراجعة', (function () { var r = state.reviews || {}, n = 0; for (var i = 1; i <= 604; i++) { if (+r[i]) n++; } return n ? ar(n) + ' وجهًا' : 'لم تُسجّل بعد'; })(), 'revmap') +
          moreRow('ورد اليوم', wardLabel(), 'ward') +
          moreRow('تكبير الصفحة', pgZoomLabel(), 'pgzoom') +
          moreRow('عدّ الكلمات والحروف', 'للصفحة أو السورة', 'count') +
          moreRow('أبلغ عن خطأ', 'رسالة تُرسلها أنت، بلا حساب', 'report') +
          moreRow('وضع الطفل', 'آية واحدة كبيرة، تكرار، نجوم', 'child') +
          moreRow('وضع الحفظ', state.hifz ? 'مفعّل' : 'متوقف', 'hifz') +
          moreRow('الحفظ بالوجه والربع', hifzProgressLabel(), 'hifzunits') +
          moreRow('إحصاءات القراءة', statsTodayLabel(), 'stats') +
          moreRow('تنزيل سورة أو جزء', 'بلا إنترنت', 'dl') +
          moreRow('تحديد نطاق', 'نسخ أو مشاركة', 'range') +
          moreGroup('الصوت') +
          moreRow('القارئ', rec.name, 'reciter') +
          moreRow('التكرار', REPEAT_TITLE[state.repeat] || 'مغلق', 'repeat') +
          moreRow('الصوت المنزّل', 'إدارة', 'audio') +
          moreRow('مؤقت النوم', sleepLabel(), 'sleep') +
          moreRow('سجل التلاوة', logSummary(), 'listenlog') +
          moreRow('البثّ المباشر', RADIOS ? ar(RADIOS.length) + ' إذاعة' : 'إذاعات تعمل الآن', 'radio') +
          moreGroup('الصلاة') +
          moreRow('الموقع', city, 'city') +
          moreRow('طريقة الحساب', meth, 'method') +
          moreRow('مواقيت الصلاة والقبلة', '', 'prayer') +
          moreGroup('المكتبة والعلامات') +
          moreRow('المكتبة', 'أذكار وحصن وسيرة', 'lib') +
          moreRow('المفضلة', favCountLabel(), 'favs') +
          moreRow('العلامات', arCountPhrase(state.marks.length, 'علامة واحدة', 'علامتان', 'علامات', 'علامة'), 'marks') +
          moreRow('الإعدادات الكاملة', '', 'settings') +
          moreGroup('عن التطبيق') +
          moreRow('مجاني · بلا إعلانات · بلا حساب', 'الإصدار ' + revText(), 'about') +
        '</div>' +
      '</div>';
    document.body.appendChild(back);
    qcfDlRowPaint();

    back.addEventListener('click', function (e) {
      var th = e.target.closest('[data-mth]');
      if (th) {
        var mv = th.dataset.mth;
        state.themeMode = (mv === 'auto') ? 'auto' : mv;
        store.set('themeMode', state.themeMode);
        if (mv !== 'auto') { state.theme = mv; store.set('theme', mv); }
        applyTheme();
        Array.prototype.forEach.call(back.querySelectorAll('[data-mth]'), function (x) {
          x.setAttribute('aria-pressed', x.dataset.mth === state.themeMode);
        });
        return;
      }
      var b = e.target.closest('[data-more]');
      if (!b) { if (e.target === back && !sheetJustOpened()) closeSheet(); return; }
      var act = b.dataset.more;
      if (act === 'recentpage') { var rp = b.dataset.recentpage; closeSheet(); go('#/page/' + rp); return; }
      if (act === 'qcfdl') { openQcfDlSheet(); return; }
      if (act === 'pgzoom') {
        var steps = [1, 1.25, 1.5, 1.75];
        var i = steps.indexOf(state.pgZoom);
        state.pgZoom = steps[(i < 0 ? 0 : i + 1) % steps.length];
        store.set('pgZoom', state.pgZoom);
        applyPgZoom();
        openMoreSheet();
        return;
      }
      if (act === 'display') { closeSheet(); openDisplaySheet(); return; }
      if (act === 'edition') { closeSheet(); openEditionSheet(); return; }
      if (act === 'printward') { closeSheet(); printWard(); return; }
      if (act === 'revmap') { reviewMapSheet(); return; }
      if (act === 'trinline') {
        store.set('transInline', !store.get('transInline', true));
        openMoreSheet();
        if (state.view === 'read' && state.mode === 'verses') {
          if (!store.get('transInline', true)) {
            Array.prototype.forEach.call(document.querySelectorAll('.tr-inline'), function (n) { n.remove(); });
          } else renderRead();
        }
        return;
      }
      if (act === 'count') { closeSheet(); countSheet(); return; }
      if (act === 'favs') { closeSheet(); go('#/favs'); return; }
      if (act === 'radio') { closeSheet(); go('#/radio'); return; }
      if (act === 'report') { closeSheet(); reportSheet(); return; }
      if (act === 'font') {
        state.fontSize = (state.fontSize + 1) % FONT_SIZES.length;
        store.set('fontSize', state.fontSize);
        applyFontSize();
        openMoreSheet();
      } else if (act === 'range') {
        closeSheet();
        rangeSheet();
      } else if (act === 'dl') {
        closeSheet();
        openDlSheet('s');
      } else if (act === 'stats') {
        closeSheet();
        go('#/stats');
      } else if (act === 'hifzunits') {
        closeSheet();
        go('#/hifz');
      } else if (act === 'senior') {
        // وضع كبار السن: نفس أدوات التطبيق (حجم الخط، حجم الواجهة، التباين)
        // مجموعة في ضغطة واحدة — يرجع كما كان عند الإيقاف.
        // لا نكبّر الواجهة بـzoom: القياس أثبت إنها تصغّر صفحة المصحف
        // (٣١٠٫٢ → ١٤٧٫٧ عرضًا). التكبير يكون في نصّ القراءة نفسه.
        if (!state.senior) {
          store.set('seniorSaved', {
            fontSize: state.fontSize, uiScale: state.uiScale, hiContrast: state.hiContrast,
            draw: state.draw, mode: state.mode, tajweed: !!state.tajweed, qcf: !!state.qcf,
            pgZoom: state.pgZoom
          });
          state.fontSize = FONT_SIZES.length - 1;
          state.uiScale = 1;
          state.hiContrast = true;
          /* قائمة الآيات = draw='tajweed' + mode='verses'. صفحة المصحف لا تُمَسّ. */
          state.draw = 'verses';
          state.tajweed = true;
          state.qcf = false;
          state.mode = 'verses';
          /* ١٢٥٪ لا ١٥٠٪: عند ١٥٠ تصير الصفحة ٥٧٩ على شاشة ٣٩٠ فيُقطَّع السطر
             بالسحب. ١٢٥٪ تكبّر الخط محسوسًا وتُبقي السطر شبه كامل. */
          state.pgZoom = 1.25;
          state.senior = true;
        } else {
          var sv = store.get('seniorSaved', null);
          if (sv && typeof sv === 'object') {
            state.fontSize = (typeof sv.fontSize === 'number') ? sv.fontSize : state.fontSize;
            state.uiScale = sv.uiScale || 1;
            state.hiContrast = !!sv.hiContrast;
            state.draw = sv.draw || 'mushaf';
            state.tajweed = (typeof sv.tajweed === 'boolean') ? sv.tajweed : (state.draw !== 'mushaf');
            state.qcf = (typeof sv.qcf === 'boolean') ? sv.qcf : (state.draw === 'mushaf');
            state.mode = sv.mode || ((state.draw === 'mushaf') ? 'mushaf' : 'verses');
            state.pgZoom = (typeof sv.pgZoom === 'number') ? sv.pgZoom : 1;
          }
          state.senior = false;
        }
        store.set('draw', state.draw);
        store.set('mode', state.mode);
        store.set('senior', state.senior);
        store.set('fontSize', state.fontSize);
        store.set('uiScale', state.uiScale);
        store.set('hiContrast', state.hiContrast);
        store.set('pgZoom', state.pgZoom);
        try { applyFontSize(); } catch (e) {}
        try { applyUiScale(); } catch (e) {}
        try { applyContrast(); } catch (e) {}
        try { applyPgZoom(); } catch (e) {}
        closeSheet();
        if (state.view === 'read') renderRead(); else if (state.view === 'prayer') renderPrayer();
      } else if (act === 'hifzopen') {
        // مدخل وضع الحفظ من «المزيد»: يفتح الحفظ ويوصل لشاشة القراءة نفسها
        state.hifz = true;
        store.set('hifz', true);
        if (state.mode !== 'mushaf') { state.mode = 'mushaf'; store.set('mode', 'mushaf'); }
        closeSheet();
        go('#/read/' + (state.s || 1) + '/' + (state.a || 1));
      } else if (act === 'hifz') {
        state.hifz = !state.hifz;
        store.set('hifz', state.hifz);
        if (state.hifz && state.mode !== 'mushaf') { state.mode = 'mushaf'; store.set('mode', 'mushaf'); }
        closeSheet();
        if (state.view === 'read') { renderRead(); }
        hifzHook();
      } else if (act === 'ward') {
        var cur = wardTarget();
        var idx = WARD_CHOICES.indexOf(cur);
        var nxt = WARD_CHOICES[(idx + 1) % WARD_CHOICES.length];
        store.set('wardN', nxt);
        openMoreSheet();
      } else if (act === 'mode') {
        state.mode = state.mode === 'mushaf' ? 'verses' : 'mushaf';
        store.set('mode', state.mode);
        closeSheet();
        if (state.view === 'read') renderRead();
        else openMoreSheet();
      } else if (act === 'sleep') {
        var mins = sleepStep();
        openMoreSheet();
        if (mins) showFailLine('مؤقت النوم: ' + ar(mins) + ' دقيقة. سيقف الصوت وحده عند انتهائه.');
      } else if (act === 'listenlog') {
        closeSheet();
        logSheet();
      } else if (act === 'repeat') {
        var order = ['off', 'one', 'all', 'shuffle'];
        state.repeat = order[(order.indexOf(state.repeat) + 1) % order.length];
        store.set('repeat', state.repeat);
        if (state.repeat === 'shuffle') state.shufBag = [];
        syncRepeatUI();
        planNext();
        openMoreSheet();
      }
      else if (act === 'waqfkey') { closeSheet(); go('#/waqf-key'); }
      else if (act === 'proof') { closeSheet(); go('#/proof'); }
      else if (act === 'count') { closeSheet(); countSheet(); }
      else if (act === 'report') { closeSheet(); reportSheet(); }
      else if (act === 'reciter') { closeSheet(); go('#/listen'); }
      else if (act === 'audio') { closeSheet(); if (window.__openDownload) window.__openDownload(); else go('#/listen'); }
      else if (act === 'city') { closeSheet(); go('#/prayer'); }
      else if (act === 'method') { closeSheet(); go('#/settings'); }
      else if (act === 'prayer') { closeSheet(); go('#/prayer'); }
      else if (act === 'lib') { closeSheet(); go('#/adhkar'); }
      else if (act === 'marks') { closeSheet(); go('#/marks'); }
      else if (act === 'settings') { closeSheet(); go('#/settings'); }
      else if (act === 'child') { closeSheet(); go('#/child'); }
      else if (act === 'about') { closeSheet(); go('#/about'); }
      else if (act === 'sources') { closeSheet(); (function () { var w = null; try { w = window.open('sources.html', '_blank'); } catch (e) {} if (w) { try { w.opener = null; } catch (e) {} } else { location.href = 'sources.html'; } })(); }
      else closeSheet();
    });
  }

  /* ---------------- bookmarks ---------------- */

  // اسم الموضع: يُحفظ مع العلامة نفسها في quran.marks (الحقل n)، ويبقى فارغاً
  // إن لم يُسمَّ، فلا يُخترع اسم.
  function markRec(s, a) {
    for (var i = 0; i < state.marks.length; i++) {
      if (state.marks[i].s === s && state.marks[i].a === a) return state.marks[i];
    }
    return null;
  }
  function markName(s, a) { var m = markRec(s, a); return (m && m.n) ? m.n : ''; }
  function markSetName(s, a, n) {
    var m = markRec(s, a); if (!m) return;
    n = String(n == null ? '' : n).trim().slice(0, 60);
    if (n) m.n = n; else delete m.n;
    store.set('marks', state.marks);
  }

  function markNameSheet(s, a) {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML =
      '<div class="sheet sheet-note" role="dialog" aria-modal="true">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">اسم الموضع · سورة ' + esc(surah(s).name) + ' · الآية ' + ar(a) + '</div>' +
        '<input aria-label="مثلاً: موضع الحفظ، أو بداية الجزء" class="name-in" id="mark-name" type="text" maxlength="60" placeholder="مثلاً: موضع الحفظ، أو بداية الجزء">' +
        '<div class="note-btns">' +
          '<button type="button" data-nact="save">حفظ</button>' +
          (markName(s, a) ? '<button type="button" data-nact="del">إزالة الاسم</button>' : '') +
          '<button type="button" data-nact="cancel">' + (markName(s, a) ? 'إلغاء' : 'بدون اسم') + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(back);
    var inp = back.querySelector('#mark-name');
    inp.value = markName(s, a);
    try { inp.focus(); } catch (e) {}
    back.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nact]');
      if (!b) { if (e.target === back) back.remove(); return; }
      var act = b.getAttribute('data-nact');
      if (act === 'save') { markSetName(s, a, inp.value); back.remove(); renderMarks(); }
      else if (act === 'del') { markSetName(s, a, ''); back.remove(); renderMarks(); }
      else back.remove();
    });
  }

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
    store.set('tafpos', { s: +s, a: +a });   // ٤٩: موضع التفسير يبقى بعد إعادة التحميل
    setTab('surahs');
    setTopbar({
      title: 'التفسير',
      sub: 'سورة ' + surah(s).name + ' · الآية ' + ar(a),
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }]
    });
    el.view.className = '';

    var pills = TAFSIRS.map(function (t) {
      return '<button class="pill" type="button" data-act="tafsir-ed" data-id="' + t.id + '" aria-pressed="' +
        (t.id === state.tafsir) + '">' + esc(t.name) + '</button>';
    }).join('');

    el.view.innerHTML = '<div class="as-kind k-tafsir">تفسير <small>' +
      esc(tafsirLabel(state.tafsir)) + ' · منقول كما هو، والمصدر تحت كل قول</small></div>' +
      '<div class="pill-row">' + pills + '</div>' +
      '<div class="trans-size" role="group" aria-label="حجم خط التفسير">' +
        '<button type="button" data-act="tminus" aria-label="تصغير خط التفسير">أ−</button>' +
        '<button type="button" data-act="tplus" aria-label="تكبير خط التفسير">أ+</button>' +
      '</div>' +
      '<div class="taf-search" style="display:flex;gap:8px;margin:10px 0">' +
        '<input type="search" id="tafq" placeholder="ابحث في تفسير هذه السورة" aria-label="ابحث في تفسير هذه السورة" style="flex:1;min-width:0;height:40px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;padding:0 12px">' +
        '<button type="button" id="tafq-go" aria-label="ابحث في تفسير هذه السورة" style="height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--ink);font:inherit">بحث</button>' +
      '</div>' +
      '<div id="tafq-out"></div>' +
      verseCard(s, a) + '<div class="doc-text" id="doc"><div class="loading">جارٍ تحميل التفسير…</div></div>';

    loadTafsir(s, a);
    var qi = document.getElementById('tafq'), qb = document.getElementById('tafq-go');
    if (qi && qb) {
      var goQ = function () { tafSearch(s, qi.value); };
      qb.addEventListener('click', goQ);
      qi.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); goQ(); } });
    }
  }

  function loadTafsir(s, a) {
    var doc = document.getElementById('doc');
    if (!doc) return;
    var id = state.tafsir;
    doc.innerHTML = '<div class="loading">جارٍ تحميل التفسير…</div>';
    tafsirText(id, s, a)
      .then(function (t) {
        doc.innerHTML = '<div class="doc-body">' + reflow(t).map(function (p) {
          return '<p>' + esc(p) + '</p>';
        }).join('') + '</div>';
        tafApply(doc.querySelector('.doc-body'));
        restoreTafScroll(s, a);
      })
      .catch(function () {
        showEmpty('tafsir', id, s, a, 'تعذّر تحميل التفسير — تحقّق من الاتصال ثم أعد المحاولة. بالإنترنت ثم أعد المحاولة.');
      });
  }

  /* موضع التمرير داخل تفسير طويل: التفسير قد يكون عشرين ألف حرف، والرجوع
     إليه كان يبدأ من أوله. يُحفظ الموضع للآية نفسها (سورة + آية + إزاحة)
     ويُستعاد بعد أن يستقرّ النصّ، ولا يُستعاد لآية أخرى. */
  var tafScrollT = null;
  function saveTafScroll() {
    if (state.view !== 'tafsir') return;
    if (tafScrollT) return;
    tafScrollT = setTimeout(function () {
      tafScrollT = null;
      if (state.view !== 'tafsir') return;
      store.set('tafscroll', { s: +state.s, a: +state.a, y: Math.round(window.scrollY) });
    }, 350);
  }
  function restoreTafScroll(s, a) {
    var t = store.get('tafscroll', null);
    if (!t || +t.s !== +s || +t.a !== +a || !t.y) return;
    // النصّ قد يُعاد رسمه بعد التجويد: ننتظر استقراره ثم نضع الموضع
    var tries = 0;
    (function go() {
      var doc = document.getElementById('doc');
      var ready = doc && doc.querySelector('.doc-body') && doc.innerText.indexOf('جارٍ تحميل') < 0;
      if (!ready && ++tries < 20) { setTimeout(go, 120); return; }
      window.scrollTo(0, t.y);
      setTimeout(function () { window.scrollTo(0, t.y); }, 260);
    })();
  }
  window.addEventListener('scroll', saveTafScroll, { passive: true });

  /* البحث في التفسير: يقرأ تفسير السورة مرة واحدة ثم يبحث في متنه، ويعدّ
     المواضع ويسمّي كل موضع برقم آيته. لا يمسّ نصّ القرآن ولا رسم المصحف. */
  function tafSearch(s, q) {
    var out = document.getElementById('tafq-out');
    if (!out) return;
    q = String(q || '').trim();
    if (q.length < 2) { out.innerHTML = '<p class="hint">اكتب حرفين على الأقل.</p>'; return; }
    out.innerHTML = '<div class="loading">جارٍ البحث…</div>';
    fetchSurahText('tafsir', state.tafsir, s).then(function (map) {
      var hits = [], needle = q.toLowerCase();
      Object.keys(map || {}).forEach(function (k) {
        var t = htmlToText(map[k] || '');
        var i = t.toLowerCase().indexOf(needle);
        if (i >= 0) hits.push([parseInt(k, 10) || 0, t.slice(Math.max(0, i - 40), i + q.length + 40)]);
      });
      hits.sort(function (x, y) { return x[0] - y[0]; });
      if (!hits.length) { out.innerHTML = '<p class="hint">لا موضع لـ «' + esc(q) + '» في تفسير سورة ' + esc(surah(s).name) + '.</p>'; return; }
      out.innerHTML = '<p class="hint">' + ar(hits.length) + ' موضعًا في سورة ' + esc(surah(s).name) + '</p>' +
        hits.map(function (h) {
          return '<button type="button" class="taf-hit" data-a="' + h[0] + '" style="display:block;width:100%;text-align:right;margin:6px 0;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;line-height:1.9">الآية ' + ar(h[0]) + ' — ' + esc(h[1]) + '</button>';
        }).join('');
      Array.prototype.forEach.call(out.querySelectorAll('.taf-hit'), function (b) {
        b.addEventListener('click', function () { location.hash = '#/tafsir/' + s + '/' + b.getAttribute('data-a'); });
      });
    }).catch(function () { out.innerHTML = '<p class="hint">تعذّر تحميل تفسير السورة. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.</p>'; });
  }

  function renderTrans(s, a) {
    state.view = 'trans';
    setTab('surahs');
    var ed = translationLabel(state.trans);
    setTopbar({
      title: 'الترجمة',
      sub: 'سورة ' + surah(s).name + ' · الآية ' + ar(a),
      lead: true,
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
      '<div class="trans-size" role="group" aria-label="حجم خط الترجمة">' +
        '<button type="button" data-act="tminus" aria-label="تصغير خط الترجمة">أ−</button>' +
        '<button type="button" data-act="tplus" aria-label="تكبير خط الترجمة">أ+</button>' +
      '</div>' +
      verseCard(s, a) + '<div class="doc-text" id="doc"><div class="loading">جارٍ تحميل الترجمة…</div></div>';

    loadTrans(s, a);
  }

  var TRANS_FALLBACK = {
    'en.sahih': 'الإنجليزية — Saheeh International',
    'en.pickthall': 'الإنجليزية — Pickthall',
    'en.yusufali': 'الإنجليزية — Yusuf Ali',
    'tr.diyanet': 'التركية — Diyanet',
    'fr.hamidullah': 'الفرنسية — Hamidullah',
    'de.aburida': 'الألمانية — Abu Rida',
    'ru.kuliev': 'الروسية — Kuliev',
    'ur.jalandhry': 'الأردية — Jalandhry',
    'id.indonesian': 'الإندونيسية — وزارة الشؤون الدينية'
  };

  /* The identifier the source uses is not a name: it reads «en.sahih». It is
     only ever shown when nothing better is known, and then as its language
     with a plain word beside it, never as the id itself. */
  function translationLabel(id) {
    if (state.editions) {
      var e = state.editions.filter(function (x) { return x.identifier === id; })[0];
      if (e) return (LANG_AR[e.language] || e.language) + ' — ' + e.name;
    }
    if (TRANS_FALLBACK[id]) return TRANS_FALLBACK[id];
    var lang = String(id || '').split('.')[0];
    return LANG_AR[lang] ? 'ترجمة ' + LANG_AR[lang] : 'ترجمة أخرى';
  }

  function tafsirLabel(id) {
    var t = TAFSIRS.filter(function (x) { return String(x.id) === String(id); })[0];
    return t ? t.name : 'تفسير آخر';
  }

  function loadTrans(s, a) {
    var doc = document.getElementById('doc');
    if (!doc) return;
    var id = state.trans;
    doc.innerHTML = '<div class="loading">جارٍ تحميل الترجمة…</div>';
    transData(id, s, a)
      .then(function (d) {
        var t = d.text;
        var ed = d.edition || {};
        var lang = ed.language || 'en';
        // رقم الآية قبل سطر الترجمة: السطر كان بلا رقم، والقارئ لا يعرف أيّ
        // آية يقرأ إلا من عنوان أعلى الشاشة. الرقم في أوّل السطر بحسب اتجاهه:
        // في العربية على اليمين، وفي ترجمة لاتينية على اليسار.
        doc.innerHTML = '<div class="as-kind k-trans">ترجمة <small>' +
          esc(LANG_AR[lang] || lang) + ' · ليست تفسيرًا</small></div>' +
          '<div class="doc-body trans" dir="auto" lang="' + esc(lang) + '">' +
          '<span class="tr-n" style="font-weight:600;opacity:.7;margin-inline-end:.35em">' + ar(a) + '.</span> ' + esc(t) + '</div>' +
          '<div class="doc-credit">' + esc(ed.name || '') + ' · ' + esc(LANG_AR[lang] || lang) +
            ' — ترجمة من مصدرها، لم تُراجع منّا</div>';
        tafApply(doc.querySelector('.doc-body'));
      })
      .catch(function () {
        showEmpty('trans', id, s, a, 'تعذّرت الترجمة. تأكد من الاتصال ثم أعد المحاولة.');
      });
  }

  /* ---------- اللغة بالبلد (البند ٦٠) ----------
     البلد يُقرأ من الجهاز أولًا ثم يختاره القارئ ويُحفظ على جهازه وحده، بلا
     سؤال أي خدمة عن موقعه: الوعد بلا تتبّع. والترتيب من بيانات Unicode CLDR
     (نسبة المتحدّثين بكل لغة في كل بلد)، لا من تقدير مكتوب بيد. */
  function loadCountries(then) {
    if (state.countries) { if (then) then(); return; }
    var p = window.__LANGCOUNTRY__ ? Promise.resolve(window.__LANGCOUNTRY__)
      : fetch('data/lang-by-country.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.countries = d; if (then) then(); })
      .catch(function () { state.countries = { countries: {} }; });
  }
  function deviceRegion() {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    var m = /[-_]([A-Za-z]{2})\b/.exec(l);
    return m ? m[1].toUpperCase() : '';
  }
  function countryList() { return (state.countries && state.countries.countries) || {}; }
  function countryCode() {
    var c = store.get('langCountry', null);
    if (c && countryList()[c]) return c;
    var r = deviceRegion();
    if (r && countryList()[r]) return r;
    return '';
  }
  function countryName(code) { var c = countryList()[code]; return c ? c.n : ''; }

  function openCountrySheet(onPick) {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">اختر البلد</div>' +
      '<p class="hint">نرتّب لغات الترجمة بحسب من يتكلّمها في بلدك. البلد يُقرأ من جهازك أولًا، وتقدر تغيّره وقت ما تحب، ويُحفظ على جهازك وحده — بلا حساب وبلا إرسال.</p>' +
      '<input class="ed-search" id="ed-search" type="search" placeholder="ابحث عن بلد" aria-label="ابحث عن بلد">' +
      '<div class="edition-scroll" id="country-scroll"><div class="loading">جارٍ التحميل…</div></div>' +
      '</div>';
    document.body.appendChild(back);
    function paint(q) {
      var box = document.getElementById('country-scroll');
      if (!box) return;
      var cs = countryList();
      var list = Object.keys(cs).map(function (k) { return [k, cs[k].n || k]; })
        .filter(function (x) { return !q || x[1].indexOf(q) >= 0; })
        .sort(function (a, b) { return a[1].localeCompare(b[1], 'ar'); });
      var cur = countryCode();
      box.innerHTML = list.length ? list.map(function (x) {
        return '<button class="ed-row" type="button" data-cc="' + x[0] + '" aria-pressed="' +
          (x[0] === cur) + '">' + esc(x[1]) + '</button>';
      }).join('') : '<div class="loading">لا بلد بهذا الاسم.</div>';
    }
    loadCountries(function () { paint(''); });
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var b = e.target.closest('[data-cc]');
      if (!b) return;
      store.set('langCountry', b.dataset.cc);
      back.remove();
      if (onPick) onPick();
    });
    back.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'ed-search') paint(e.target.value.trim());
    });
  }

  function openEditionSheet() {
    langCountryCss();
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">اختر الترجمة</div>' +
      '<p class="hint ed-note">كل ترجمة مكتوب عليها اسم صاحبها، وما لا اسم له في المصدر مكتوب عليه ذلك. وبعض الترجمات من مدارس مختلفة، فانظر الاسم قبل الاختيار.</p>' +
      '<button class="ed-country" type="button" id="ed-country">البلد: <b id="ed-country-name">…</b> · تغيير</button>' +
      '<div class="edition-scroll" id="edition-scroll"><div class="loading">جارٍ تحميل اللغات…</div></div>' +
      '<p class="hint ed-src" id="ed-src">ترتيب اللغات من بيانات Unicode CLDR لنسبة المتحدّثين بكل لغة في البلد — رخصة Unicode. الواجهة عربية كما هي، والترتيب بيانات لا فتوى.</p>' +
      '</div>';
    document.body.appendChild(back);

    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var b = e.target.closest('[data-ed]');
      if (!b) return;
      state.trans = b.dataset.ed;
      store.set('trans', state.trans);
      back.remove();
      /* اختيار ترجمة وإنت في «آية آية» كان بيحفظ الاختيار ويسيب القديمة على
         الشاشة: المستخدم يختار ومايلاقيش اختياره. الرسم يعيد نفسه فورًا. */
      if (state.view === 'trans') renderTrans(state.s, state.a);
      else if (state.view === 'read' && state.mode === 'verses') renderRead();
    });

    loadCountries();
    var cbtn = document.getElementById('ed-country');
    if (cbtn) cbtn.addEventListener('click', function () {
      openCountrySheet(function () { back.remove(); openEditionSheet(); });
    });
    function paintEditions(eds) {
      var box = document.getElementById('edition-scroll');
      if (!box) return;
      var byLang = {};
      eds.forEach(function (e) { (byLang[e.language] = byLang[e.language] || []).push(e); });
      var langs = Object.keys(byLang);
      var cc = countryCode();
      var nm = document.getElementById('ed-country-name');
      if (nm) nm.textContent = cc ? countryName(cc) : 'غير محدد';
      var pref = [], share = {};
      if (cc && countryList()[cc]) {
        (countryList()[cc].l || []).forEach(function (x) { share[x[0]] = x[1]; });
        pref = (countryList()[cc].l || []).map(function (x) { return x[0]; })
          .filter(function (lg) { return langs.indexOf(lg) >= 0; });
      }
      var rest = langs.filter(function (lg) { return pref.indexOf(lg) < 0; })
        .sort(function (x, y) { return (LANG_AR[x] || x).localeCompare(LANG_AR[y] || y, 'ar'); });
      var order = pref.concat(rest);
      var html = '';
      order.forEach(function (lg) {
        html += '<div class="ed-lang">' + esc(LANG_AR[lg] || lg) +
          (share[lg] ? ' <span class="ed-share">' + ar(share[lg]) + '٪ في بلدك</span>' : '') + '</div>';
        byLang[lg].forEach(function (e) {
          // ثلاث ترجمات في المصدر بلا اسم مؤلف، واسمها هو اسم لغتها. تُقال
          // الحقيقة عند اختيارها بدل أن يُظن أن الاسم اسم مؤلف.
          var nm = (NO_AUTHOR[e.identifier] || e.name);
          html += '<button class="ed-row" type="button" data-ed="' + esc(e.identifier) + '" aria-pressed="' +
            (e.identifier === state.trans) + '">' + esc(nm) + '</button>';
        });
      });
      box.innerHTML = html;
    }
    /* فورًا من المخزّن، ثم تحديث صامت في الخلفية إن تغيّرت القائمة. */
    var warm = state.editions || filterEditions(cachedJSONStale('editions'));
    if (warm && warm.length) paintEditions(warm);
    getEditions().then(paintEditions).catch(function () {
      var box = document.getElementById('edition-scroll');
      if (box && !box.querySelector('.ed-row')) {
        box.innerHTML = '<div class="loading">تعذّر تحميل قائمة اللغات.</div>';
      }
    });
  }

  // الترجمات التي لا اسم مؤلف لها في المصدر (الاسم هناك هو اسم اللغة)
  // الإندونيسية: المصدر نفسه (tanzil.net/trans) يسمّي ناشرها: وزارة الشؤون الدينية
  // الإندونيسية. واليابانية والكورية لا يسمّي لهما المصدر مؤلفاً، فلا يُخترع اسم:
  // تُحجبان من القائمة ويُقال السبب في صفحة المصادر.
  var NO_AUTHOR = {
    'id.indonesian': 'الإندونيسية — وزارة الشؤون الدينية الإندونيسية'
  };

  var lastTarget = [1, 1];

  // Editions the API lists that are not offered, for two separate reasons.
  // 1. A reader must get what the label promises. jalalayn is a tafsir, kuliev-alsaadi
  //    repeats ru.kuliev with commentary appended, and mehanovic is a Bosnian text
  //    filed under the Bashkir code.
  // 2. The owner's ruling of 22 Dec 2026: this app is built on Qur'an and Sunnah from
  //    the mainstream schools only, and nothing from the Shia school appears in it at
  //    all. Every Shia edition the API lists is therefore withheld, in every language
  //    it offers (Ayati is also present in Tajik), together with one translator who
  //    rejects the hadith corpus outright and so contradicts the app's own premise.
  //    His ruling of 22 Dec (second) also removes Ahmed Raza Khan in both languages,
  //    ur.kanzuliman and en.ahmedraza, and Tahir ul Qadri (ur.qadri) on his answer
  //    a few minutes later.
  //    If any of these is ever restored, it goes back in this list only, with the
  //    translator's tradition shown beside the name.
  var EDITION_BLOCK = [
    /* ٣٠ ديسمبر: ترجمة بلا مترجم. المصدر يعلن اسمها «Unknown»، فلا اسم
       نطابقه ولا ناشر نسمّيه — وهي الحالة الوحيدة التي أُزيلت بهذا السبب. */
    'id.indonesian',
    'id.jalalayn', 'ru.kuliev-alsaadi', 'ba.mehanovic',
    'fa.ansarian', 'fa.ayati', 'fa.bahrampour', 'fa.fooladvand', 'fa.gharaati',
    'fa.ghomshei', 'fa.khorramdel', 'fa.khorramshahi', 'fa.makarem', 'fa.moezzi',
    'fa.mojtabavi', 'fa.sadeqi', 'fa.safavi', 'tg.ayati',
    'ur.jawadi', 'ur.najafi', 'en.qarai',
    'tr.yuksel',
    'ur.kanzuliman', 'en.ahmedraza',
    'ur.qadri',
    'en.sarwar',
    // 3. المصدر لا يسمّي مترجماً لهاتين الترجمتين (Unknown في قائمة تنزيل)،
    //    والوعد أن كل ترجمة تحمل اسم مؤلفها. تُحجبان حتى يُعرف المؤلف.
    'ja.japanese', 'ko.korean'
  ];

  function filterEditions(d) {
    return ((d && d.data) || []).filter(function (e) {
      return e.language !== 'ar' && EDITION_BLOCK.indexOf(e.identifier) < 0;
    });
  }
  /* النسخة المخزّنة تُعرض ولو انتهت مدّتها، والتحديث يجري في الخلفية:
     الشيت كان يقف على «جارٍ تحميل اللغات…» أربع ثوانٍ على شبكة سليمة،
     وهو المدخل الوحيد لتغيير الترجمة. */
  function cachedJSONStale(key) {
    if (netCache[key]) return netCache[key];
    var ls = store.get('c_' + key, null);
    return (ls && ls.v) ? ls.v : null;
  }
  function getEditions() {
    if (state.editions) return Promise.resolve(state.editions);
    return cachedJSON('https://api.alquran.cloud/v1/edition?format=text&type=translation', 'editions')
      .then(function (d) { state.editions = filterEditions(d); return state.editions; });
  }



  /* ---------------- khatma: a daily portion through the whole mushaf -------
     Stored on the device only, like every other setting here. The portion is
     counted in pages of the Madinah mushaf the app already renders (604), so
     «افتح وردي» lands on a page he can read straight through. */

  var PAGES_TOTAL = 604;

  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function fmtDate(iso) {
    if (!iso) return '';
    var p = String(iso).split('-');
    if (p.length !== 3) return iso;
    return ar(+p[2]) + ' ' + AR_MONTHS[+p[1] - 1] + ' ' + ar(+p[0]);
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  function daysBetween(a, b) {
    var pa = a.split('-'), pb = b.split('-');
    var da = new Date(+pa[0], +pa[1] - 1, +pa[2]);
    var db = new Date(+pb[0], +pb[1] - 1, +pb[2]);
    return Math.round((db - da) / 86400000);
  }

  /* ختمات متعددة: كان في الجهاز ختمة واحدة (`quran.khatma`). صارت قائمةً
     (`quran.khatmaList`) ومختارةً واحدة (`quran.khatmaSel`)، وتُهاجَر الختمة
     القديمة إلى القائمة أول تحميل فلا يخسر أحدٌ ختمته. كل ما كان ينادي
     khatmaState() يراه كما هو: يُرجَع له المختارة. */
  function khatmaList() {
    var l = store.get('khatmaList', null);
    if (!Array.isArray(l)) {
      l = [];
      var one = store.get('khatma', null);
      if (one && one.days) { one.id = 'k1'; one.name = 'ختمة ١'; l.push(one); }
      store.set('khatmaList', l);
      if (l.length) store.set('khatmaSel', 'k1');
    }
    return l.filter(function (x) { return x && x.days; });
  }

  function khatmaListSave(l) { store.set('khatmaList', l); }

  function khatmaSelId() {
    var id = store.get('khatmaSel', null);
    var l = khatmaList();
    if (!l.length) return null;
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return id;
    store.set('khatmaSel', l[0].id);
    return l[0].id;
  }

  function khatmaPick(id) {
    var l = khatmaList();
    for (var i = 0; i < l.length; i++) if (l[i].id === id) { store.set('khatmaSel', id); state.khatma = null; return l[i]; }
    return null;
  }

  function khatmaState() {
    var l = khatmaList();
    if (!l.length) return null;
    var id = khatmaSelId();
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return l[0];
  }

  function khatmaSave(k) {
    var l = khatmaList();
    var id = khatmaSelId();
    if (!k) {
      l = l.filter(function (x) { return x.id !== id; });
      khatmaListSave(l);
      store.set('khatmaSel', l.length ? l[0].id : null);
      state.khatma = null;
      return;
    }
    var found = false;
    for (var i = 0; i < l.length; i++) if (l[i].id === id) { l[i] = k; l[i].id = id; found = true; }
    if (!found) l.push(k);
    khatmaListSave(l);
    state.khatma = null;
  }

  function khatmaAdd(days) {
    var l = khatmaList();
    var n = l.length + 1;
    var id = 'k' + Date.now().toString(36);
    l.push({ id: id, name: 'ختمة ' + ar(n), days: days, start: todayISO(), page: 1, lastDone: null });
    khatmaListSave(l);
    store.set('khatmaSel', id);
    state.khatma = null;
    return id;
  }

  function khatmaCardList() {
    var l = khatmaList();
    if (l.length < 2) return '';
    var sel = khatmaSelId();
    return '<div class="card"><div class="card-head">ختماتك الجارية</div>' +
      l.map(function (k) {
        var pct = Math.round(((Math.min(k.page, PAGES_TOTAL) - 1) / PAGES_TOTAL) * 100);
        return '<button type="button" data-act="kh-pick" data-id="' + k.id + '"' +
          (k.id === sel ? ' aria-current="true"' : '') +
          ' style="display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;' +
          'padding:12px 14px;margin:6px 0;border-radius:12px;font:inherit;text-align:right;' +
          'border:1px solid var(--line);' + (k.id === sel ? 'background:var(--gold-soft,#f3eeda);' : 'background:transparent;') +
          'color:var(--ink)">' +
          '<span>' + esc(k.name || 'ختمة') + (k.id === sel ? ' · المختارة' : '') + '</span>' +
          '<span style="color:var(--ink-soft);font-size:13px;white-space:nowrap">' + ar(k.days) + ' يومًا · ' + ar(pct) + '٪ من المصحف</span></button>';
      }).join('') + '</div>';
  }

  /* سجل الختمات: كل ختمة تُتمّ تُكتب مرة واحدة، بلا حساب ولا مزامنة.
     التاريخ من ساعة الجهاز نفسه، فلا يُخترع رقم. */
  function khatmaLog() {
    var l = store.get('khatmas', []);
    return Array.isArray(l) ? l : [];
  }

  function khatmaLogAdd(rec) {
    var l = khatmaLog();
    for (var i = 0; i < l.length; i++) {
      if (l[i] && l[i].start === rec.start && l[i].end === rec.end) return;
    }
    l.unshift(rec);
    store.set('khatmas', l.slice(0, 40));
  }

  function khatmaLogCard() {
    var l = khatmaLog();
    if (!l.length) {
      return '<div class="card"><div class="card-head">ختماتك السابقة</div>' +
        '<p class="hint">لم تُتمّ ختمة بعد. عندما تُنهي المصحف تُكتب الختمة هنا بتاريخها.</p></div>';
    }
    var rows = l.map(function (r) {
      var days = r.start && r.end ? daysBetween(r.start, r.end) + 1 : (r.days || 0);
      return '<div class="row"><span>' + fmtDate(r.end || r.start) + '</span>' +
        '<span class="row-sub">' + arCountPhrase(days, 'يوم واحد', 'يومان', 'أيام', 'يومًا') + '</span></div>';
    }).join('');
    return '<div class="card"><div class="card-head">ختماتك السابقة</div>' +
      '<div class="row"><span>عدد الختمات</span><span class="row-sub">' + ar(l.length) + '</span></div>' +
      rows + '</div>';
  }

  function khatmaPerDay(k) { return PAGES_TOTAL / k.days; }

  function khatmaDayNo(k) { return daysBetween(k.start, todayISO()) + 1; }

  /* ---------- إحصاءات القراءة المحلية (البند ٣٤) ----------
     كل شيء على الجهاز: لا خادم ولا حساب. تُسجَّل الصفحة التي فُتحت مرة واحدة
     في اليوم، فالمجموع صفحات لا نقرات. تُحفظ ٤٠٠ يوم ثم تُقلَّم. */
  function statsKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function statsLog(p) {
    if (!p || p < 1 || p > 604) return;
    var s = store.get('stats', {});
    var k = statsKey();
    var day = s[k] || { p: [] };
    if (day.p.indexOf(p) < 0) day.p.push(p);
    s[k] = day;
    var keys = Object.keys(s).sort();
    while (keys.length > 400) delete s[keys.shift()];
    store.set('stats', s);
  }
  function statsToday() {
    var s = store.get('stats', {});
    return (s[statsKey()] || { p: [] }).p.length;
  }
  function statsTodayLabel() {
    var n = statsToday();
    return n ? ar(n) + (n === 1 ? ' صفحة اليوم' : ' صفحات اليوم') : 'لا قراءة اليوم';
  }
  function statsLast7() {
    var s = store.get('stats', {}), out = [], i, d, k;
    for (i = 6; i >= 0; i--) {
      d = new Date(Date.now() - i * 864e5);
      k = statsKey(d);
      out.push({ key: k, n: (s[k] || { p: [] }).p.length });
    }
    return out;
  }
  function statsTotal() {
    var s = store.get('stats', {}), t = 0;
    Object.keys(s).forEach(function (k) { t += (s[k].p || []).length; });
    return t;
  }
  function statsStreak() {
    var s = store.get('stats', {}), n = 0, i, k;
    for (i = 0; i < 400; i++) {
      k = statsKey(new Date(Date.now() - i * 864e5));
      if (((s[k] || { p: [] }).p || []).length) n++;
      else if (i > 0) break;
    }
    return n;
  }
  function renderStats() {
    state.view = 'stats';
    setTab('more');
    setTopbar({ title: 'إحصاءات القراءة', sub: 'ما قرأته على هذا الجهاز', lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }] });
    var week = statsLast7(), max = 1, i;
    week.forEach(function (d) { if (d.n > max) max = d.n; });
    var html = '<div class="stat-cards">' +
      '<div class="stat-card"><b>' + ar(statsToday()) + '</b><span>صفحة اليوم</span></div>' +
      '<div class="stat-card"><b>' + ar(statsTotal()) + '</b><span>صفحة في المجموع</span></div>' +
      '<div class="stat-card"><b>' + ar(statsStreak()) + '</b><span>يوم متتابع</span></div>' +
      '</div>' +
      '<div class="card"><div class="card-head">آخر سبعة أيام</div><div class="stat-bars">';
    week.forEach(function (d, ix) {
      var h = Math.max(3, Math.round(d.n / max * 90));
      var dt = new Date(Date.now() - (6 - ix) * 864e5);
      html += '<div class="stat-bar"><i style="height:' + h + 'px"></i><u>' + ar(d.n) + '</u>' +
        '<s>' + ar(dt.getDate()) + '</s></div>';
    });
    html += '</div></div>' +
      '<p class="sheet-note" style="padding:0 16px 24px">تُحسب الصفحة مرة واحدة في اليوم الذي فُتحت فيه، ' +
      'والحساب على جهازك وحده: لا خادم ولا حساب.</p>';
    el.view.className = '';
    el.view.innerHTML = html;
    if (!document.getElementById('stats-css')) {
      var st = document.createElement('style');
      st.id = 'stats-css';
      st.textContent =
        '.daily-card{width:100%;text-align:right;display:block}' +
      '.daily-txt{font-family:var(--quran);font-size:20px;line-height:2;color:var(--ink);padding:2px 2px 6px}' +
      '.daily-txt .num{color:var(--gold);font-family:var(--ui);font-size:14px}' +
      '.daily-ref{font-size:12px;color:var(--ink-faint)}' +
      '.stat-cards{display:flex;gap:8px;padding:14px}' +
        '.stat-card{flex:1;background:var(--card);border:1px solid var(--line);border-radius:14px;' +
        'padding:12px 8px;text-align:center}' +
        '.stat-card b{display:block;font-size:22px;color:var(--accent)}' +
        '.stat-card span{font-size:11.5px;color:var(--ink-soft)}' +
        '.stat-bars{display:flex;align-items:flex-end;justify-content:space-between;gap:6px;height:130px;padding:4px 6px 0}' +
        '.stat-bar{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px}' +
        '.stat-bar i{width:100%;max-width:26px;background:var(--accent);border-radius:5px 5px 0 0;display:block}' +
        '.stat-bar u{font-size:11px;color:var(--ink-soft);text-decoration:none}' +
        '.stat-bar s{font-size:10.5px;color:var(--ink-faint);text-decoration:none}';
      document.head.appendChild(st);
    }
  }

  /* ---------- الحفظ بالوجه والربع (البند ٢٧) ----------
     الوحدة ربع أو وجه (نصف حزب)، لا سورة كاملة. كل وحدة تُبنى من خريطة
     المصحف نفسها: الحزب والربع يُقرآن من hizbOfPage/rubOfPage لكل صفحة من
     ٦٠٤، فلا رقم مكتوب بيدي. لكل وحدة ثلاث حالات: جديدة، قيد الحفظ، محفوظة.
     تُحفظ على الجهاز وحده، ولا تمسّ النصّ ولا ترتيب الصفحات. */
  var HIFZ_UNITS = {};
  function hifzUnits(kind) {
    if (HIFZ_UNITS[kind]) return HIFZ_UNITS[kind];
    var map = {}, p, h, q, id;
    for (p = 1; p <= 604; p++) {
      h = hizbOfPage(p);
      q = rubOfPage(p).q;
      // «صفحة» هي خريطة الحفظ ٦٠٤ مربّعات (البند ٢٨): كل مربّع صفحة واحدة
      id = (kind === 'page') ? p
        : (kind === 'wajh') ? ((h - 1) * 2 + (q > 2 ? 1 : 0))
        : ((h - 1) * 4 + (q - 1));
      if (!map[id]) map[id] = { id: id, from: p, to: p };
      else map[id].to = p;
    }
    var list = Object.keys(map).map(function (k) { return map[k]; })
      .sort(function (a, b) { return a.id - b.id; });
    list.forEach(function (u, i) { u.n = i + 1; });
    HIFZ_UNITS[kind] = list;
    return list;
  }
  function hifzMarks(kind) { return store.get('hifz_' + kind, {}); }
  function hifzProgressLabel() {
    var kinds = ['rub', 'wajh', 'page'], done = 0, total = 0;
    kinds.forEach(function (k) {
      var m = hifzMarks(k);
      Object.keys(m).forEach(function (id) { if (m[id] === 2) done++; });
      total += hifzUnits(k).length;
    });
    return done ? ar(done) + ' من ' + ar(total) : 'ربع أو وجه';
  }
  function hifzStyle() {
    if (document.getElementById('hifz-css')) return;
    var st = document.createElement('style');
    st.id = 'hifz-css';
    st.textContent =
      '.hifz-grid{display:flex;flex-wrap:wrap;gap:6px;padding:12px 14px 96px}' +
      '.hifz-grid.pages{gap:4px}' +
      '.hifz-grid.pages .hifz-u{width:34px;height:32px;font-size:11.5px;border-radius:8px}' +
      '.hifz-u{font:inherit;font-size:13px;width:52px;height:42px;border-radius:10px;' +
      'border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}' +
      '.hifz-u.h1{border-color:var(--gold);color:var(--gold)}' +
      '.hifz-u.h2{background:var(--accent);border-color:var(--accent);color:#fff}' +
      '.hifz-sum{padding:6px 16px 0;font-size:13px;color:var(--ink-soft)}' +
      '.hifz-legend{display:flex;gap:14px;padding:8px 16px 2px;font-size:12px;color:var(--ink-soft)}' +
      '.hifz-legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:4px;' +
      'border:1px solid var(--line);background:var(--card)}' +
      '.hifz-legend i.h1{border-color:var(--gold);background:transparent}' +
      '.hifz-legend i.h2{background:var(--accent);border-color:var(--accent)}';
    document.head.appendChild(st);
  }
  function renderHifz() {
    state.view = 'hifz';
    setTab('more');
    hifzStyle();
    var kind = state.hifzKind || 'rub';
    var units = hifzUnits(kind);
    var marks = hifzMarks(kind);
    var c = { 0: 0, 1: 0, 2: 0 };
    units.forEach(function (u) { c[marks[u.id] || 0]++; });
    setTopbar({ title: 'الحفظ', sub: '', lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }] });
    var html = '<div class="mode-row"><div class="seg" role="group" aria-label="وحدة الحفظ" id="hifz-kind">' +
      '<button type="button" data-hifz="kind" data-v="rub" aria-pressed="' + (kind === 'rub') + '">ربع</button>' +
      '<button type="button" data-hifz="kind" data-v="wajh" aria-pressed="' + (kind === 'wajh') + '">وجه</button>' +
      '<button type="button" data-hifz="kind" data-v="page" aria-pressed="' + (kind === 'page') + '">٦٠٤ صفحة</button>' +
      '</div></div>' +
      '<div class="hifz-sum">محفوظ ' + ar(c[2]) + ' · قيد الحفظ ' + ar(c[1]) + ' · من ' + ar(units.length) +
      (kind === 'rub' ? ' ربعًا' : kind === 'wajh' ? ' وجهًا' : ' صفحة') + '</div>' +
      '<div class="hifz-legend"><span><i></i>جديدة</span><span><i class="h1"></i>قيد الحفظ</span>' +
      '<span><i class="h2"></i>محفوظة</span></div>' +
      '<div class="hifz-grid' + (kind === 'page' ? ' pages' : '') + '" id="hifz-grid">';
    units.forEach(function (u) {
      var stt = marks[u.id] || 0;
      html += '<button type="button" class="hifz-u' + (stt ? ' h' + stt : '') + '" data-hifz="u" data-u="' + u.id +
        '" aria-label="' + ar(u.n) + '، صفحة ' + (u.from === u.to ? ar(u.from) : ar(u.from) + ' إلى ' + ar(u.to)) + '، ' +
        (stt === 2 ? 'محفوظة' : stt === 1 ? 'قيد الحفظ' : 'جديدة') + '">' + ar(u.n) + '</button>';
    });
    html += '</div>';
    el.view.className = '';
    el.view.innerHTML = html;
  }

  function renderKhatma() {
    state.view = 'khatma';
    setTab('settings');
    setTopbar({
      title: 'الختمة',
      sub: 'ورد يومي محفوظ على جهازك',
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }]
    });
    var k = khatmaState();
    var html = '';
    if (!k || state.khNew) {
      html += '<div class="card"><div class="card-head">اختر مدة الختمة</div>' +
        '<p class="hint">يقسّم التطبيق المصحف كله (٦٠٤ صفحات) على المدة التي تختارها، ويعطيك كل يوم صفحة البداية التي تقف عندها. ' +
        'لا حساب ولا مزامنة: الورد محفوظ على جهازك وحده.</p>' +
        [30, 60, 90, 180].map(function (d) {
          return '<button class="radio-row" type="button" data-act="kh-start" data-days="' + d + '">' +
            '<span class="tick">' + ICON.bookmark + '</span>' +
            '<span>ختمة في ' + ar(d) + ' يومًا · ' + arCountPhrase(Math.floor(PAGES_TOTAL / d), 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة') + ' كل يوم تقريبًا</span></button>';
        }).join('') + '</div>' + (k ? '<button class="link-btn" type="button" data-act="kh-cancelnew">إلغاء</button>' : '') + khatmaCardList() + khatmaLogCard();
    } else {
      var per = khatmaPerDay(k);
      var dayNo = Math.max(1, khatmaDayNo(k));
      // the portion on screen is the next one once today's is recorded
      if (k.lastDone === todayISO() && k.page <= PAGES_TOTAL) dayNo += 1;
      var from = Math.max(1, Math.min(PAGES_TOTAL, k.page));
      // where the plan says he should be by the end of today
      var onPlan = Math.min(PAGES_TOTAL, Math.floor(dayNo * per));
      var behindBy = onPlan - from + 1;
      var to = from > onPlan ? Math.min(PAGES_TOTAL, Math.floor(from + per - 1)) : onPlan;
      var pct = Math.round(((from - 1) / PAGES_TOTAL) * 100);
      var finished = k.page > PAGES_TOTAL;
      // البند ١١٢: على وتيرتك الحالية — الصفحات الباقية ÷ ورد اليوم
      var pagesLeft = Math.max(0, PAGES_TOTAL - from + 1);
      var daysLeft = per > 0 ? Math.round(pagesLeft / per) : 0;
      var etaLine = (finished || daysLeft < 1) ? '' :
        '<p class="hint" id="kh-eta">على وتيرتك الحالية تنهي في ' +
          arCountPhrase(daysLeft, 'يوم واحد', 'يومان', 'أيام', 'يومًا') + '.</p>';
      var today = todayISO();
      var already = k.lastDone === today;
      var catchingUp = !finished && behindBy > Math.ceil(per) + 1;
      var done = finished;
      html += '<div class="card"><div class="card-head">ورد اليوم</div>' +
        '<div class="row"><span>يوم ' + ar(Math.max(1, dayNo)) + ' من ' + ar(k.days) + '</span>' +
        '<span class="row-sub">' + ar(pct) + '٪ من المصحف</span></div>' +
        (done
          ? '<p class="hint">أتممت المصحف. تقبّل الله. يمكنك بدء ختمة جديدة من الأسفل.</p>'
          : '<div class="row"><span>الصفحات</span><span class="row-sub">' + ar(from) + ' – ' + ar(to) +
              (catchingUp ? ' · تشمل ما فات' : '') + '</span></div>' +
            (catchingUp
              ? '<p class="hint">فاتك ' + arCountPhrase(Math.max(0, behindBy - 1), 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة') + ' عن الجدول، فسيصير ورد اليوم أطول ليصل بك إلى موضع اليوم.</p>'
              : '') +
            '<button class="link-btn" type="button" data-act="kh-open">افتح ورد اليوم</button>' +
            (already
              ? '<p class="hint" style="margin-top:6px">سجّلت ورد اليوم. يعود الورد غدًا إن شاء الله.</p>'
              : '<button class="link-btn" type="button" data-act="kh-done">أتممت ورد اليوم</button>')) +
        '</div>';
      html += '<div class="card"><div class="card-head">الختمة</div>' +
        '<div class="row"><span>بدأت في</span><span class="row-sub">' + fmtDate(k.start) + '</span></div>' +
        '<div class="row"><span>آخر ورد أُتمّ</span><span class="row-sub">' + (k.lastDone ? fmtDate(k.lastDone) : 'لم يُسجّل بعد') + '</span></div>' +
        '<div class="row"><span>صفحة الوصول</span><span class="row-sub">' + ar(Math.min(PAGES_TOTAL, k.page)) + ' من ' + ar(PAGES_TOTAL) + '</span></div>' +
        /* البند ١١٢: سطر واحد يقول متى ينهي على وتيرته. الحساب من الجدول
           نفسه: الصفحات الباقية ÷ ورد اليوم (٦٠٤ ÷ المدة). */
        etaLine +
        '<button class="link-btn" type="button" data-act="kh-reset">إعادة ضبط الختمة</button></div>' +
        khatmaCardList() +
        '<button class="link-btn" type="button" data-act="kh-new">ختمة جديدة</button>' + khatmaLogCard();
    }
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  /* ---------------- Quran text search ----------------
     Matching is done on a normalised copy of the text: the marks, the tatweel
     and the different alif forms are dropped so «الرحمن» is found by typing
     «الرحمن» or «الرحمان» or «رحمن». The verse shown on screen is the uthmani
     text exactly as stored; nothing here rewrites what the reader reads. */

  function normSearch(t) {
    return String(t)
      // the uthmani text writes a dagger alef where a reader types a plain alef
      .replace(/\u0670/g, '\u0627')
      .replace(/[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640\u08F0-\u08F3]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0621/g, '')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/[^\w\u0600-\u06FF ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var searchIndex = null;

  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    var idx = [];
    state.data.surahs.forEach(function (su) {
      su.verses.forEach(function (v, i) {
        var n = normSearch(v);
        idx.push({ s: su.n, a: i + 1, w: n ? n.split(' ') : [], raw: v });
      });
    });
    searchIndex = idx;
    return idx;
  }

  /* Words arrive with particles glued on (\u00ab\u0628\u0627\u0644\u0635\u0628\u0631\u00bb for \u00ab\u0627\u0644\u0635\u0628\u0631\u00bb), so each word is compared in a few
     forms: as written, without a leading particle, and without the article.
     Two forms match when they are equal, when one is a prefix of the other of
     at least three letters, or when they are equal once the weak letters are
     folded together. */
  function wordForms(w) {
    var out = [w], t = w;
    if (t.length > 3 && '\u0648\u0641\u0628\u0643\u0644'.indexOf(t.charAt(0)) >= 0) {
      t = t.slice(1);
      out.push(t);
    }
    if (t.length > 4 && t.slice(0, 2) === '\u0627\u0644') out.push(t.slice(2));
    return out;
  }

  /* The skeleton of a word: the letters that survive when the long vowels and
     the hamza seat are dropped. «الرحمن» and «الرحمان» share one, and so do
     «الصلاة» and the uthmani «الصلوة». */
  function weakKey(w) {
    return w.replace(/[\u0627\u0648\u064A\u0621]/g, '');
  }

  /* The key two queries share when they would return the same results, so a
     change that only adds marks or swaps an alif form does not redraw the list. */
  function searchKey(q) {
    var n = normSearch(q);
    if (!n) return '';
    return n.split(' ').map(weakKey).join(' ');
  }

  function formHit(a, b) {
    if (a === b) return true;
    if (a.length >= 3 && b.slice(0, a.length) === a) return true;
    var a2 = weakKey(a), b2 = weakKey(b);
    if (a2 && b2) {
      if (a2 === b2) return true;
      if (a2.length >= 3 && b2.slice(0, a2.length) === a2) return true;
    }
    return false;
  }

  function wordHit(qw, vw) {
    if (!qw || !vw) return false;
    var qf = wordForms(qw), vf = wordForms(vw), i, j;
    for (i = 0; i < qf.length; i++) {
      for (j = 0; j < vf.length; j++) {
        if (formHit(qf[i], vf[j])) return true;
      }
    }
    return false;
  }

  /* درجة المطابقة: الكلمة نفسها أولًا، ثم ما يشترك معها في هيكلها (بلا ألف/واو/ياء)،
     ثم ما يبدأ بها. كان الترتيب ترتيبَ المصحف وحده، فكلمة في سورة متأخّرة لا تصل
     أبدًا لأن أول ٨٠ نتيجة تسبقها بكلماتٍ تبدأ بالحروف نفسها. الاختبار: «كوثر»
     يجب أن تعطي الكوثر ١، و«الفيل» الفيل ١، و«تبت» المسد ١، و«مسد» المسد ٤. */
  function matchScore(qw, vw) {
    var qf = wordForms(qw), vf = wordForms(vw), best = 0, i, j;
    // الكلمة نفسها بلا أي تجريد تعلو كل شيء: «تبت» في المسد ١ تسبق «كتبت» التي
    // يصير جذرها «تبت» بعد حذف الكاف، وهذا الفرق هو الذي كان يُخفي السورة.
    if (qf[0] === vf[0]) return 5;
    for (i = 0; i < qf.length; i++) {
      for (j = 0; j < vf.length; j++) {
        if (qf[i] === vf[j]) return 4;                       // مطابقة بعد تجريد سابقة
        // الهيكل وحده لا يكفي: «مسد» (الحبل) و«مسودًّا» (اسودّ وجهه) يشتركان في
        // الحروف بعد حذف الألف والواو، وليسا كلمة واحدة. فالمطابقة الهيكلية تُقبل
        // فقط إذا لم يختلف عدد الحروف المحذوفة بين الكلمتين بأكثر من واحد.
        if (weakKey(qf[i]) && weakKey(qf[i]) === weakKey(vf[j]) &&
            qf[i].slice(-1) === vf[j].slice(-1) &&
            Math.abs((qf[i].length - weakKey(qf[i]).length) - (vf[j].length - weakKey(vf[j]).length)) <= 1) { if (best < 3) best = 3; continue; }
        if (qf[i].length >= 3 && vf[j].slice(0, qf[i].length) === qf[i]) { if (best < 2) best = 2; continue; }
        var a2 = weakKey(qf[i]), b2 = weakKey(vf[j]);
        if (a2.length >= 3 && b2.slice(0, a2.length) === a2 &&
            qf[i].slice(-1) === vf[j].slice(-1) &&
            Math.abs((qf[i].length - a2.length) - (vf[j].length - b2.length)) <= 1 && best < 1) best = 1;
      }
    }
    return best;
  }

  function searchQuran(query, limit) {
    var q = normSearch(query);
    if (q.length < 2) return [];
    var qw = q.split(' ');
    var idx = buildSearchIndex();
    var hits = [];
    for (var i = 0; i < idx.length; i++) {
      var w = idx[i].w, j, k;
      if (!w.length) continue;
      if (qw.length === 1) {
        var sc = 0;
        for (j = 0; j < w.length; j++) { var s1 = matchScore(qw[0], w[j]); if (s1 > sc) sc = s1; if (sc === 5) break; }
        if (sc) hits.push({ r: idx[i], sc: sc });
      } else {
        var ok = false, minSc = 9;
        for (j = 0; j + qw.length <= w.length && !ok; j++) {
          ok = true; minSc = 9;
          for (k = 0; k < qw.length; k++) {
            var s2 = matchScore(qw[k], w[j + k]);
            if (!s2) { ok = false; break; }
            if (s2 < minSc) minSc = s2;
          }
        }
        if (!ok) {
          ok = true; minSc = 9;
          for (k = 0; k < qw.length; k++) {
            var found = 0;
            for (j = 0; j < w.length; j++) { var s3 = matchScore(qw[k], w[j]); if (s3 > found) found = s3; if (found === 5) break; }
            if (!found) { ok = false; break; }
            if (found < minSc) minSc = found;
          }
        }
        if (ok && minSc) hits.push({ r: idx[i], sc: minSc });
      }
    }
    // الأقوى مطابقةً أولًا، ثم ترتيب المصحف داخل الدرجة نفسها
    hits.sort(function (a, b) { return (b.sc - a.sc) || (a.r.s - b.r.s) || (a.r.a - b.r.a); });
    var out = [];
    for (var h = 0; h < hits.length && out.length < limit; h++) out.push(hits[h].r);
    return out;
  }

  function highlightVerse(raw, qw) {
    var words = String(raw).split(' ');
    var out = [];
    for (var i = 0; i < words.length; i++) {
      var nw = normSearch(words[i]), hit = false;
      for (var k = 0; k < qw.length; k++) { if (wordHit(qw[k], nw)) { hit = true; break; } }
      out.push(hit ? '<mark>' + esc(words[i]) + '</mark>' : esc(words[i]));
    }
    return out.join(' ');
  }

  /* ---------------- سجل البحث (بند ٢٥) ----------------
     آخر ثمانية عمليات بحث، محفوظة على الجهاز وحده، وتظهر لما يكون الحقل فاضي. */
  function histList() { var a = store.get('searchhist', []); return Object.prototype.toString.call(a) === '[object Array]' ? a : []; }
  function histAdd(q) {
    q = (q || '').trim();
    if (normSearch(q).length < 2) return;
    var a = histList().filter(function (x) { return x !== q; });
    a.unshift(q);
    store.set('searchhist', a.slice(0, 8));
  }
  function histCSS() {
    if (document.getElementById('sh-css')) return;
    var st = document.createElement('style'); st.id = 'sh-css';
    st.textContent = '.sh-hist{margin:14px 2px 0}.sh-h{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:var(--ink-faint,#777);margin-bottom:8px}.sh-x{border:0;background:transparent;color:var(--ink-faint,#777);font:inherit;font-size:12.5px;padding:4px 6px;cursor:pointer;text-decoration:underline}.sh-row{display:flex;flex-wrap:wrap;gap:6px}.sh-chip{font:inherit;font-size:13.5px;padding:6px 11px;border-radius:999px;border:1px solid rgba(0,0,0,.12);background:var(--btn-bg,#fff);color:inherit;cursor:pointer}';
    document.head.appendChild(st);
  }
  function histHTML() {
    var a = histList();
    if (!a.length) return '';
    histCSS();
    return '<div class="sh-hist"><div class="sh-h"><span>آخر ما بحثت</span>' +
      '<button class="sh-x" type="button" data-act="histclear">مسح السجل</button></div>' +
      '<div class="sh-row">' + a.map(function (x) {
        return '<button class="sh-chip" type="button" data-act="histq" data-q="' + esc(x) + '">' + esc(x) + '</button>';
      }).join('') + '</div></div>';
  }

  function searchOut(q) {
    if (normSearch(q).length < 2) {
      return histHTML() + '<div class="empty">اكتب حرفين على الأقل. البحث يتجاهل التشكيل وصور الألف، ' +
        'فتجد «ٱلرَّحْمَٰنُ» بكتابة «الرحمن» أو «الرحمان» أو «رحمن».</div>';
    }
    var res = searchQuran(q, 80);
    if (!res.length) return '<div class="empty">لا آية بهذه الكلمة. جرّب جذرًا أقصر منها.</div>';
    var qw = normSearch(q).split(' ');
    var html = '<div class="sres-count">' + ar(res.length) +
      (res.length >= 80 ? ' آية، وأول ٨٠ منها هنا' : ' آية') + '</div><ul class="sres">';
    res.forEach(function (r) {
      var su = surah(r.s);
      // (٧) في وضع المصحف تفتح النتيجة صفحة المطبوع على الآية نفسها، مش وضع الآيات
      var _pp = (state.mode === 'mushaf') ? pageOfVerse(r.s, r.a) : 0;
      var _to = _pp ? ('#/page/' + _pp + '/a/' + r.a) : ('#/read/' + r.s + '/a/' + r.a);
      html += '<li><button class="sres-row" type="button" data-act="go" data-to="' + _to + '">' +
        '<span class="sres-head"><span class="sres-name">سورة ' + esc(su.name) + '</span>' +
        '<span class="sres-ayah">الآية ' + ar(r.a) + '</span></span>' +
        '<span class="sres-text">' + highlightVerse(r.raw, qw) + '</span></button></li>';
    });
    return html + '</ul>';
  }

  function renderSearch() {
    state.view = 'search';
    setTab('surahs');
    setTopbar({
      title: 'البحث في القرآن',
      sub: 'بلا تشكيل ولا همزات · اضغط النتيجة لتفتح الآية',
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }]
    });
    el.view.className = '';
    el.view.innerHTML = '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في نص القرآن" id="sq" type="search" inputmode="search" placeholder="ابحث في نص القرآن" value="' +
      esc(state.searchQuery || '') + '" autocomplete="off"></div>' +
      '<div id="sq-out">' + searchOut(state.searchQuery || '') + '</div>';
    var q = $('#sq'), timer = null, shown = searchKey(state.searchQuery || '');
    q.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var next = searchKey(q.value);
        // nothing to redraw when the marks or the alif forms are the only change
        if (next === shown) { state.searchQuery = q.value.trim(); return; }
        shown = next;
        state.searchQuery = q.value.trim();
        $('#sq-out').innerHTML = searchOut(state.searchQuery);
      }, 120);
    });
    // الإدخال (Enter) يسجّل البحث، والنقر على نتيجة يفتحها ويسجّلها كذلك
    q.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      histAdd(q.value);
      state.searchQuery = q.value.trim();
      $('#sq-out').innerHTML = searchOut(state.searchQuery);
    });
    el.view.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'histq') {
        q.value = b.getAttribute('data-q') || '';
        state.searchQuery = q.value.trim();
        $('#sq-out').innerHTML = searchOut(state.searchQuery);
        q.focus();
      } else if (act === 'histclear') {
        store.set('searchhist', []);
        $('#sq-out').innerHTML = searchOut(state.searchQuery || '');
      } else if (act === 'go') {
        histAdd(state.searchQuery || '');
      }
    };
    if (!state.searchQuery) q.focus();
    window.scrollTo(0, 0);
  }

  /* ---------------- routing ---------------- */

  function go(hash) {
    if (location.hash === hash) { route(); return; }
    location.hash = hash;
  }

  // العنوان يتبع الصفحة: كل طريق إلى صفحة يترك أثره في العنوان، بلا أن
  // يُعيد التوجيه (replaceState لا يُطلق hashchange)
  /* بند ٤١١: زرّ الرجوع يعود إلى ما كان عليه القارئ.
     التمرير والتصحيح يستبدلان العنوان (syncPageHash) فلا يملآن التاريخ.
     أما التقليب المقصود (سهم أو لوحة مفاتيح) فيضيف **مدخلًا واحدًا** لأول
     تقليب في الجلسة، وما بعده يستبدل: عشرة تقليبات تعود إلى موضع البدء لا
     عشر مرات. والخروج من القراءة يُغلق المدخل، فأول تقليب بعدها يضيف من جديد. */
  function pushPageHash(pn) {
    var h = '#/page/' + pn;
    if (location.hash === h) return;
    if (state.__pageEntryOpen) { syncPageHash(pn); return; }
    state.__pageEntryOpen = true;
    try { location.hash = h; } catch (e) { syncPageHash(pn); }
  }

  function syncPageHash(pn) {
    if (state.mode !== 'mushaf' || !pn) return;
    var h = '#/page/' + pn;
    if (location.hash === h) return;
    try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) {}
  }

  function route() {
    var internal = internalNav; internalNav = false;
    state.__wantAyah = null;   // a jump belongs to the route that asked for it
    stopAutoScroll();          // moving to another screen ends the scroll
    if (state.quiz) quizEnd();
    closeOverlays();   // nothing from the screen we are leaving stays on top of the next one
    pendingJump = null;   // a jump belongs to the route that asked for it
    stopCompass();
    if (prayerTick) { clearInterval(prayerTick); prayerTick = null; }
    var h = location.hash.replace(/^#/, '') || '/surahs';
    var parts = h.split('/').filter(Boolean);
    // ٤٦٤: الوضع يخصّ باب أذكار النوم وحده — الخروج منه يُنهيه ويُفكّ القفل
    if (state.night && !(parts[0] === 'hisn' && String(parts[1]) === '26')) nightOff();
    if (parts[0] !== 'radio') stopRadio();
    /* ٤٠٤: شريط الحفظ (.hifz-bar) كان يُضاف إلى body ولا يُزال عند مغادرة
       المصحف، فيظهر عائمًا فوق المكتبة والفهرس والاستماع والصلاة والقبلة
       ويغطّي المحتوى (رصده الوالد بالعين على ستّ شاشات). هنا يُزال مع أي
       شاشة غير القراءة، وكذلك تنبيهه الأول. */
    if (parts[0] !== 'page' && parts[0] !== 'read') {
      var hzB = document.querySelector('.hifz-bar');
      if (hzB) hzB.remove();
      var hzF = document.querySelector('.hz-first');
      if (hzF) hzF.remove();
    }   // البثّ يخرج مع شاشته، لا يعمل في الخلفية
    if (parts[0] !== 'page' && parts[0] !== 'read') {
      state.__pageEntryOpen = false;
      immOff();                    // شاشة أخرى تعني شرائطها: لا تُترك مخفيّة
    }
    /* ٤٠٤: شريط الحفظ كان بلون ثابت فيبقى فاتحًا في الوضع الليلي. */
    if (!document.getElementById('hz-dark')) {
      var hzS = document.createElement('style');
      hzS.id = 'hz-dark';
      hzS.textContent = 'html[data-theme="dark"] .hifz-bar{background:var(--card,#171e1a);color:var(--ink,#e9e5d8);border-color:var(--line,#26302a)}' +
        'html[data-theme="dark"] .hifz-bar button{background:var(--paper-2,#161c18);color:var(--ink,#e9e5d8);border-color:var(--line,#26302a)}';
      (document.head || document.documentElement).appendChild(hzS);
    }
    if (parts[0] === 'favs') { renderFavs(); return; }
    if (parts[0] === 'radio') { renderRadio(); return; }

    if (parts[0] === 'read' && parts[1]) {
      var s = parseInt(parts[1], 10);
      if (s >= 1 && s <= 114) {
        var jump = parts[2] === 'a' && parts[3] ? parseInt(parts[3], 10) : 0;
        if (!jump) {
          var lp = store.get('lastpos', null);
          if (lp && +lp.s === s && lp.a) jump = +lp.a;   // مكانه المحفوظ في السورة نفسها
        }
        state.s = s;
        if (!jump && !internal) { state.page = null; state.pageSurah = null; }   // a link to a surah opens its first page; restoring the saved place keeps it
        renderRead(jump);
        return;
      }
    }
    if (parts[0] === 'page' && parts[1]) {
      var pn = parseInt(parts[1], 10);
      if (pn >= 1 && pn <= 604) {
        // رابط صفحة لا يقلب وضع القراءة: من كان على «آية آية» يبقى فيه، ويُنقل
        // إلى سورة الصفحة وأول آية فيها. قبل هذا كان الرابط يرسم الصفحة المطبوعة
        // بخطّها فلا رقم آية ولا فصل بين الآيات، وهو ما رآه القارئ.
        // وإن كان التلوين محفوظًا من جلسة سابقة فالصفحة المطبوعة لا تحتمل لون
        // حرف: يُعرض عرض الآيات، والعنوان يتبعه إلى السورة، فلا يبقى عنوان
        // صفحة فوق محتوى سورة (F1b).
        if ((state.draw === 'verses' || state.draw === 'tajweed')) {
          var atp = firstAyahOfPage(pn);
          if (atp) {
            state.s = atp.s;
            state.a = atp.a;
            state.page = pn;
            state.mode = 'verses';
            store.set('mode', 'verses');
            try { history.replaceState(null, '', '#/read/' + atp.s); } catch (e) {}
            renderRead(atp.a);
            return;
          }
        }
        if (state.mode !== 'verses') { state.mode = 'mushaf'; store.set('mode', 'mushaf'); }
        if (!state.s) state.s = 1;
        state.page = pn;
        // سطر الانتظار يسمّي الصفحة من اللحظة الأولى: كان الشريط يقول «المصحف»
        // وشاشة فارغة حتى يصل النصّ، والقارئ لا يدري أيفتح ما طلب أم لا.
        if (!el.view.querySelector('.ayah') || el.view.querySelector('.empty')) {
          el.view.className = '';
          el.view.innerHTML = '<div class="empty">جارٍ فتح الصفحة ' + ar(pn) + '…</div>';
        }
        // the bar must name the page's surah at once, not two seconds later when
        // the page data lands: a search result to page 1 from page 450 kept
        // saying الصافات while the page underneath was already الفاتحة
        if (state.mushaf && state.mushaf[pn]) {
          var psn0 = surahOfPage(pn);
          if (psn0) state.s = psn0;
        }
        var _linkA = (parts[2] === 'a' && parts[3]) ? parseInt(parts[3], 10) : 0;
        if (_linkA >= 1) {
          // رابط آية: العنوان يبقى كاملًا #/page/N/a/M، ولا يُعاد كتابته إلى #/page/N
          var _h = '#/page/' + pn + '/a/' + _linkA;
          if (location.hash !== _h) { try { history.replaceState(null, '', location.pathname + location.search + _h); } catch (e) {} }
        } else {
          syncPageHash(pn);
        }
        if (state.mode === 'verses') {
          // في «آية آية» نعرض سورة الصفحة لا الصفحة المطبوعة. وإن لم تكن خريطة
          // المصحف محمّلة بعدُ طُلبت أولاً، وإلا عُرضت الفاتحة والعنوان يقول ٣٠٢.
          var openVerses = function () {
            var ps = surahOfPage(pn);
            if (ps) state.s = ps;
            // صفحة في «آية آية» كانت تفتح السورة من أولها. والقفز كان يقع مرّة
            // واحدة قبل أن تصل خريطة الصفحات، فيبقى القارئ على أول السورة في
            // التحميل البارد. الآن ينتظر الخريطة ويعيد المحاولة حتى يوجد العنصر.
            if (!state.pages) {
              el.view.className = '';
              el.view.innerHTML = '<div class="empty">جارٍ فتح الصفحة ' + ar(pn) + '…</div>';
              loadPages(function () { openVerses(); });
              return;
            }
            var pa = (_linkA >= 1) ? _linkA : firstAyahOnPage(state.s, pn);
            state.a = (pa && pa > 0) ? pa : 1;
            state.__wantAyah = { s: state.s, a: state.a };
            var shown = false;
            var show = function () { if (shown) return; shown = true; el.view.style.visibility = ''; };
            var place = function (tries) {
              tries = tries || 0;
              var n = document.querySelector('.ayah[data-a="' + state.a + '"]');
              if (n) {
                n.scrollIntoView({ block: 'start' });
                lastWardPage = 0;
                wardMarkVisible();
                show();
                // الرسم التالي (سطر الموضع، الخطوط) قد يعيد التمرير إلى الأعلى،
                // فنؤكد أن الآية المطلوبة هي التي على الشاشة قبل أن نكفّ.
                if (tries < 12) {
                  setTimeout(function () {
                    var m = document.querySelector('.ayah[data-a="' + state.a + '"]');
                    if (!m) return;
                    var top = m.getBoundingClientRect().top;
                    if (top < -8 || top > 90) { m.scrollIntoView({ block: 'start' }); place(tries + 1); }
                  }, 250);
                }
                return;
              }
              if (tries < 20) setTimeout(function () { place(tries + 1); }, 150);
            };
            el.view.style.visibility = 'hidden';
            renderRead();
            setTimeout(function () { place(0); }, 40);
            setTimeout(show, 1500);   // شبكة أمان: لا يبقى العرض مستورًا
          };
          if (state.mushaf) openVerses(); else loadMushaf(openVerses);
          return;
        }
        state.pageSurah = null;   // renderRead sets the surah from the page itself
        store.set('page', pn);
        renderRead();
        // رابط آية: #/page/N/a/M يفتح الصفحة على الآية نفسها
        if (_linkA >= 1) jumpToAyah(_linkA);
        return;
      }
    }
    if (parts[0] === 'listen') { renderListen(); return; }
    if (parts[0] === 'prayer') { renderPrayer(); return; }
    if (parts[0] === 'qibla') { renderQibla(); return; }
    if (parts[0] === 'settings') { renderSettings(); return; }
    if (parts[0] === 'index') { renderIndex(); return; }
    if (parts[0] === 'surahs') { renderSurahs(); return; }
    if (parts[0] === 'search') { renderSearch(); return; }
    if (parts[0] === 'khatma') { renderKhatma(); return; }
    if (parts[0] === 'hifz') { renderHifz(); return; }
    if (parts[0] === 'stats') { renderStats(); return; }
    if (parts[0] === 'adhkar') { renderAdhkar(); return; }
    if (parts[0] === 'qisas') {
      if (parts[1]) { renderQisasStory(parts[1]); return; }
      renderQisas(); return;
    }
    if (parts[0] === 'intro') {
      if (parts[1]) { renderIntroChapter(parts[1]); return; }
      renderIntro(); return;
    }
    if (parts[0] === 'answers') {
      if (parts[1]) { renderAnswer(parts[1]); return; }
      renderAnswers(); return;
    }
    if (parts[0] === 'hisn') {
      if (parts[1]) { var hn = parseInt(parts[1], 10); if (hn >= 1) { renderHisnChapter(hn); return; } }
      renderHisn(); return;
    }
    if (parts[0] === 'riyad') {
      if (parts[1]) { var rc = parseInt(parts[1], 10); if (rc >= 1) { renderRiyadChapter(rc); return; } }
      renderRiyad(); return;
    }
    if (parts[0] === 'nawawi') {
      if (parts[1]) { var wn = parseInt(parts[1], 10); if (wn >= 1) { renderNawawiChapter(wn); return; } }
      renderNawawi(); return;
    }
    if (parts[0] === 'istighfar') {
      if (!state.istighfar) {
        fetch('data/istighfar.json').then(function (r) { return r.json(); })
          .then(function (d) { state.istighfar = d; renderIstighfar(); })
          .catch(function () { state.istighfar = {}; renderIstighfar(); });
        return;
      }
      renderIstighfar(); return;
    }
    if (parts[0] === 'ruqya') {
      if (parts[1]) { var rn = parseInt(parts[1], 10); if (rn >= 1) { renderRuqyaChapter(rn); return; } }
      renderRuqya(); return;
    }
    if (parts[0] === 'sira') {
      // السيرة في مكانها ومسارها: الباب نفسه، والغرفة الجديدة خلفه.
      renderAtharBio('prophet', 'sira'); return;
    }
    if (parts[0] === 'waqf-key') { renderWaqfKey(); return; }
    if (parts[0] === 'proof') { renderProof(); return; }
    if (parts[0] === 'tafsir') {
      var ts = parseInt(parts[1], 10), ta = parseInt(parts[2], 10);
      if (ts >= 1 && ts <= 114 && ta >= 1) { state.s = ts; state.a = ta; lastTarget = [ts, ta]; renderTafsir(ts, ta); return; }
      /* #/tafsir وحدها كانت تسقط إلى الفهرس، فلا حاوية تفسير أصلًا — وهو ما أوقف
         البحث في التفسير. صارت ترسم آخر موضع وقف عنده القارئ، وإن لم يكن له
         موضع بدأت من أول المصحف. */
      /* ٤٩: موضع التفسير يُحفظ على الجهاز لا في الذاكرة وحدها. كان lastTarget
         يعيش في الجلسة، فإعادة تحميل الصفحة تنسى آخر آية فُسّرت وترجع لموضع
         القراءة. الآن يُستأنف من حيث وقف القارئ في التفسير نفسه. */
      var tp = store.get('tafpos', null);
      var tsu = (ts >= 1 && ts <= 114) ? ts : ((tp && tp.s) ? tp.s : ((lastTarget && lastTarget[0]) ? lastTarget[0] : (state.s || 1)));
      var tay = (ts >= 1 && ts <= 114) ? ((ta >= 1) ? ta : 1) : ((tp && tp.a) ? tp.a : ((lastTarget && lastTarget[1]) ? lastTarget[1] : (state.a || 1)));
      state.s = tsu; state.a = tay; lastTarget = [tsu, tay];
      renderTafsir(tsu, tay); return;
    }
    if (parts[0] === 'trans') {
      var xs = parseInt(parts[1], 10), xa = parseInt(parts[2], 10);
      if (xs >= 1 && xs <= 114 && xa >= 1) { state.s = xs; state.a = xa; lastTarget = [xs, xa]; renderTrans(xs, xa); return; }
      var xsu = (xs >= 1 && xs <= 114) ? xs : ((lastTarget && lastTarget[0]) ? lastTarget[0] : (state.s || 1));
      var xay = (xs >= 1 && xs <= 114) ? ((xa >= 1) ? xa : 1) : ((lastTarget && lastTarget[1]) ? lastTarget[1] : (state.a || 1));
      state.s = xsu; state.a = xay; lastTarget = [xsu, xay];
      renderTrans(xsu, xay); return;
    }
    if (parts[0] === 'marks') { renderMarks(); return; }
    if (parts[0] === 'child') { renderChild(); return; }
    if (parts[0] === 'about') { renderAbout(); return; }
    // an address that matches nothing falls back to the index, and the address says so
    if (location.hash && location.hash !== '#/surahs') {
      try { history.replaceState(null, '', location.pathname + location.search + '#/surahs'); } catch (e) {}
    }
    renderSurahs();
  }

  /* ---------------- global events ---------------- */

  /* الضغط المطوّل على الآية يفتح ورقتها: «نسخ» فيها نصّ حقيقي، بخلاف قائمة
     المتصفح التي تنسخ رموز العرض (U+FC41…) بدل النص. لا يمسّ الرسم. */
  /* فكرة ٢: لمسة على علامة وقف تشرحها.
     القياس على مستطيلات الحرف نفسه (Range.getClientRects) بنصف قطر صغير،
     فلا حاجة إلى caret ولا إلى تقسيم النصّ ولا إلى تغيير الرسم. */
  function waqfHit(ayah, x, y) {
    try {
      var nodes = [], tw = document.createTreeWalker(ayah, NodeFilter.SHOW_TEXT), n;
      while ((n = tw.nextNode())) nodes.push(n);
      var best = null, bestD = 1e9;
      for (var i = 0; i < nodes.length; i++) {
        var t = nodes[i].nodeValue || '';
        for (var k = 0; k < t.length; k++) {
          if (!WAQF_BY_CH[t[k]]) continue;
          var r = document.createRange();
          r.setStart(nodes[i], k);
          r.setEnd(nodes[i], k + 1);
          var rects = r.getClientRects();
          for (var q = 0; q < rects.length; q++) {
            var rc = rects[q];
            if (!rc.width && !rc.height) continue;
            var dx = Math.max(rc.left - x, 0, x - rc.right);
            var dy = Math.max(rc.top - y, 0, y - rc.bottom);
            var d = Math.sqrt(dx * dx + dy * dy);
            if (d <= 16 && d < bestD) { bestD = d; best = WAQF_BY_CH[t[k]]; }
          }
        }
      }
      return best;
    } catch (e) { return null; }
  }

  function waqfSheet(w) {
    var back = document.createElement('div');
    back.className = 'back waqf-back';
    back.innerHTML = '<div class="sheet waqf-sheet" role="dialog" aria-label="علامة الوقف">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">علامة الوقف</div>' +
      '<div class="waqf-big">' + esc(w.sym) + '</div>' +
      '<div class="waqf-name">' + esc(w.name) + '</div>' +
      '<p class="sheet-note">' + esc(w.text) + '</p>' +
      '<button type="button" class="btn-primary" data-wq="close">حسنًا</button>' +
      '</div>';
    document.body.appendChild(back);
    function close() { if (back.parentNode) back.parentNode.removeChild(back); }
    back.addEventListener('click', function (e) {
      if (e.target === back || (e.target.closest && e.target.closest('[data-wq="close"]'))) close();
    });
  }

  function longPressAyah(ayah) {
    if (!ayah || state.view !== 'read' || !ayah.dataset.a) return false;
    if (ayah.dataset.s) state.s = +ayah.dataset.s;
    openSheet(+ayah.dataset.a);
    return true;
  }
  el.view.addEventListener('contextmenu', function (e) {
    var ay = e.target.closest('.ayah');
    if (!ay || state.view !== 'read' || !ay.dataset.a) return;
    e.preventDefault();
    longPressAyah(ay);
  });
  (function () {
    var tmr = 0, fired = false, startEl = null;
    el.view.addEventListener('touchstart', function (e) {
      var ay = e.target.closest('.ayah');
      if (!ay || state.view !== 'read' || !ay.dataset.a || e.touches.length !== 1) return;
      startEl = ay; fired = false;
      tmr = setTimeout(function () { fired = longPressAyah(startEl); }, 520);
    }, { passive: true });
    // أي حركة إصبع تُلغي الضغط المطوّل: تقليب الصفحة لا يفتح ورقة
    el.view.addEventListener('touchmove', function () { if (tmr) { clearTimeout(tmr); tmr = 0; fired = false; } }, { passive: true });
    el.view.addEventListener('touchend', function (e) {
      if (tmr) { clearTimeout(tmr); tmr = 0; }
      if (fired) { e.preventDefault(); fired = false; }
    });
  })();
  function viewClick(e) {
    var t = e.target.closest('[data-act]');
    if (!t) {
      var ayah = e.target.closest('.ayah');
      if (ayah && state.view === 'read' && zg.k > 1) return;
      if (ayah && state.hifz) return;   // في وضع الحفظ اللمسة تكشف السطر، ولا تفتح ورقة الآية
      // في صفحة المطبوع: لمسة على كلمة تفتح تفسير آيتها، والكلمة مبيّنة فيه
      var wEl = e.target.closest ? e.target.closest('.q[data-w]') : null;
      if (wEl && ayah && state.view === 'read' && state.mode === 'mushaf' && ayah.dataset.a) {
        var all = ayah.querySelectorAll('.q[data-w]');
        var idx = 0, total = 0;
        for (var wi = 0; wi < all.length; wi++) {
          if (all[wi].classList.contains('q-med')) continue;
          total++;
          if (all[wi] === wEl) idx = total;
        }
        // نصّ الكلمة من نصّ الآية المطبوع بالحروف، لا من رمز الصفحة (الرمز ليس كلمة تُقرأ)
        var plain = '';
        try {
          var vs = surah(+(ayah.dataset.s || state.s));
          var words = String(vs.verses[+ayah.dataset.a - 1] || '').split(/\s+/).filter(Boolean);
          if (words.length === total) plain = words[(idx || 1) - 1] || '';
        } catch (e0) {}
        openWordTafsir(+(ayah.dataset.s || state.s), +ayah.dataset.a, idx || 1, total || 1, plain);
        return;
      }
      if (ayah && state.view === 'read') {
        // علامة وقف تحت الإصبع؟ تُشرح بدل فتح ورقة الآية.
        var wq = null;
        try { wq = waqfHit(ayah, e.clientX, e.clientY); } catch (eW) { wq = null; }
        if (wq) { waqfSheet(wq); return; }
        if (ayah.dataset.s) state.s = +ayah.dataset.s;
        openSheet(+ayah.dataset.a);
      }
      return;
    }
    var act = t.dataset.act;
    if (act === 'continue-page') { go('#/page/' + (t.dataset.p || state.page || 1)); return; }
    if (act === 'recentpage') { var rp = b.dataset.recentpage; closeSheet(); go('#/page/' + rp); return; }
    if (act === 'ward-go') { go('#/page/' + (t.dataset.p || 1)); return; }

    if (act === 'draw') {
      /* «تجويد الصفحة» كان يسقط إلى mushaf، فكان الزرّ ميتًا من وضع المصحف
         ويطفئ التلوين من الوضع الملوّن. صار لكل زرّ وجهته. */
      var want = (t.dataset.v === 'verses' || t.dataset.v === 'tajweed') ? 'verses' : 'mushaf';
      /* الحارس كان يقارن draw وحده. و«وضع الحفظ» يفرض mode=mushaf ويترك
         draw=tajweed، فيصير الزرّ «آية آية» ميتًا: draw مطابق وmode لا.
         المقارنة تشمل الوضعين معًا. */
      if (want === state.draw && ((want === 'mushaf') ? state.mode === 'mushaf' : state.mode === 'verses')) return;
      // وضع المصحف يحتاج خط الصفحة على الجهاز: لا نُدخله صفحةً لا تستطيع
      // الرسم. زرٌّ يقول ذلك أصدق من صفحة فارغة.
      if (want === 'mushaf' && !navigator.onLine && state.qfonts[state.page] !== 'ok') {
        qcfSay('· خط هذه الصفحة غير محفوظ على جهازك بعد — افتحها مرة وأنت متصل');
        return;
      }
      var keepY = window.scrollY || 0;
      var wasVerses = state.mode === 'verses';
      state.draw = want;
      store.set('draw', want);
      state.tajweed = want === 'verses';
      state.qcf = want === 'mushaf';
      // «مصحف» من وضع الآيات يعود إلى الصفحة المطبوعة: بدونه بقي القارئ في
      // الآيات والأزرار تقول «مصحف» بلا صفحة تُرى.
      if (want === 'mushaf' && state.mode !== 'mushaf') {
        state.mode = 'mushaf';
        store.set('mode', 'mushaf');
      }
      // «تجويد» = الآيات ملوّنة بالحروف؛ «مصحف» = الصفحة المطبوعة كما هي
      if (want === 'verses') {
        // من صفحة المصحف إلى التجويد: يُحمل موضعه لا أول السورة.
        var fromPage = (state.mode === 'mushaf' && state.page) ? state.page : 0;
        state.mode = 'verses'; store.set('mode', 'verses');
        loadTajweed(function () {});
        if (fromPage) {
          var openAt = function () {
            var top = firstAyahOfPage(fromPage);
            if (top) { state.s = top.s; renderRead(top.a); return; }
            var ps = surahOfPage(fromPage);
            if (ps) state.s = ps;
            renderRead(1);
          };
          if (state.mushaf) { openAt(); return; }
          loadMushaf(function () { openAt(); });
          return;
        }
      }
      renderRead();
      /* 428: الملاءمة بعد التبديل. إصلاح ٤٢٧ كان جوه qcfKickFont فلا يعمل إذا
         كان خطّ الصفحة محمّلًا أصلاً (أي تبديل بعد الأول): تبقى الصفحة على
         المقاس الافتراضي ٢١٫٤٥px والنصّ خارج الإطار. هنا تُعاد الملاءمة بعد
         أي تبديل، والصفحة مخفيّة حتى تستقرّ فلا يرى القارئ الحالة الوسطى. */
      try {
        if (!document.getElementById('fit-busy-css')) {
          var stB = document.createElement('style');
          stB.id = 'fit-busy-css';
          stB.textContent = 'html.fit-busy .pg-wrap{visibility:hidden}';
          (document.head || document.documentElement).appendChild(stB);
        }
        document.documentElement.classList.add('fit-busy');
        var settle428 = function () { try { fitPage(); } catch (e428a) {} };
        setTimeout(settle428, 0);
        setTimeout(settle428, 120);
        setTimeout(function () {
          try { fitPage(); } catch (e428b) {}
          try { document.documentElement.classList.remove('fit-busy'); } catch (e428c) {}
        }, 400);
      } catch (e428) { try { document.documentElement.classList.remove('fit-busy'); } catch (e428d) {} }
      // من قائمة الآيات إلى صفحة: الموضع القديم لا معنى له في صفحة جديدة،
      // وكان يترك الصفحة نازلة ٢٦px بلا سبب. من صفحة إلى صفحة يُحفظ الموضع.
      window.scrollTo(0, wasVerses ? 0 : keepY);
      return;
    }
    if (handleNewAction(act, t)) return;
    if (act === 'fav') {
      var k = t.dataset.k, id = t.dataset.id;
      if (k === 'favsurah') id = +id;
      favToggle(k, id);
      if (state.view === 'listen') renderListen();
      else if (state.view === 'favs') renderFavs();
      else if (state.view === 'surahs') renderSurahs();
      return;
    }
    if (act === 'fav-rec') {
      state.reciter = t.dataset.id;
      store.set('reciter', state.reciter);
      state.timings = {};
      go('#/listen');
      return;
    }
    if (act === 'adh-jump') {
      // الشبكة والأذكار على المسار نفسه: البطاقة تمرّر إلى القائمة ولا تُعيد رسم الشاشة
      var rest = document.getElementById('adh-rest');
      if (rest && state.view === 'adhkar') rest.scrollIntoView({ block: 'start' });
      else go('#/adhkar');
      return;
    }
    if (act === 'radio-play') { playRadio(+t.dataset.id); return; }
    if (act === 'radio-stop') { stopRadio(); return; }
    if (act === 'open') go('#/read/' + t.dataset.s);
    else if (act === 'continue') {
      var l = lastRead();
      if (l) go('#/read/' + l.s + '/a/' + l.a);
    } else if (act === 'goread') go('#/read/' + t.dataset.s + '/a/' + t.dataset.a);
    else if (act === 'playsurah') {
      state.s = +t.dataset.s;
      go('#/read/' + t.dataset.s);
      playAyah(+t.dataset.s, 1);
    } else if (act === 'hisn-open-list') {
      go('#/hisn');
    } else if (act === 'hisn-open') {
      go('#/hisn/' + t.dataset.n);
    } else if (act === 'nawawi-open-list') {
      go('#/nawawi');
    } else if (act === 'riyad-open') {
      go('#/riyad/' + t.dataset.n);
    } else if (act === 'nawawi-open') {
      go('#/nawawi/' + t.dataset.n);
    } else if (act === 'ruqya-open-list') {
      go('#/ruqya');
    } else if (act === 'ruqya-open') {
      go('#/ruqya/' + t.dataset.n);
    } else if (act === 'sira-open-list') {
      go('#/sira');
    } else if (act === 'sira-open') {
      go('#/sira/' + t.dataset.n);
    } else if (act === 'sira-about') {
      go('#/sira/about');
    } else if (act === 'sira-append') {
      go('#/sira/append');
    } else if (act === 'speed') {
      speedSet(+t.dataset.v);
    } else if (act === 'repeat') {
      state.repeat = t.dataset.v;
      store.set('repeat', state.repeat);
      if (state.repeat === 'shuffle') state.shufBag = [];
      syncRepeatUI();
      planNext();
    } else if (act === 'reciter') {
      state.reciter = t.dataset.id;
      store.set('reciter', state.reciter);
      state.timings = {};   // timings belong to the reciter, not just the surah
      renderListen();
      if (state.playing) {
        var p = state.playing;
        if (!reciterHasSurah(p.s)) { stopForGap(p.s, p.a); }
        else {
          state.gap = null;
          el.audio.src = surahAudioUrl(p.s);
          el.audio.play().catch(function () {});
          loadTimings(p.s, function (t) {
            var st = ayahStart(t, p.a);
            if (st != null) { try { el.audio.currentTime = st / 1000; } catch (e2) {} }
          });
          updatePlayer();
        }
      }
    } else if (act === 'renamemark') {
      markNameSheet(+t.dataset.s, +t.dataset.a);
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
    } else if (act === 'tplus' || act === 'tminus') {
      var ti = tafSizeIdx() + (act === 'tplus' ? 1 : -1);
      ti = Math.max(0, Math.min(TAF_SIZES.length - 1, ti));
      store.set('tafSize', ti);
      tafApply();
    } else if (act === 'pick-edition') {
      openEditionSheet();
    } else if (act === 'kh-start') {
      khatmaAdd(+t.dataset.days);
      state.khNew = false;
      renderKhatma(); return;
    } else if (act === 'kh-new') {
      state.khNew = true;
      renderKhatma(); return;
    } else if (act === 'kh-cancelnew') {
      state.khNew = false;
      renderKhatma(); return;
    } else if (act === 'kh-pick') {
      khatmaPick(t.dataset.id);
      renderKhatma(); return;
      renderKhatma();
    } else if (act === 'kh-open') {
      var kk = khatmaState();
      if (kk) go('#/page/' + Math.max(1, Math.min(PAGES_TOTAL, kk.page)));
    } else if (act === 'kh-done') {
      var k2 = khatmaState();
      // one portion a day: a second tap the same day must not eat tomorrow's
      if (k2 && k2.lastDone !== todayISO()) {
        var per2 = khatmaPerDay(k2);
        var from2 = Math.max(1, Math.min(PAGES_TOTAL, k2.page));
        var day2 = Math.max(1, khatmaDayNo(k2));
        var onPlan2 = Math.min(PAGES_TOTAL, Math.floor(day2 * per2));
        var to2 = from2 > onPlan2 ? Math.min(PAGES_TOTAL, Math.floor(from2 + per2 - 1)) : onPlan2;
        k2.page = Math.min(PAGES_TOTAL + 1, to2 + 1);
        k2.lastDone = todayISO();
        if (k2.page > PAGES_TOTAL) khatmaLogAdd({ start: k2.start, end: k2.lastDone, days: k2.days });
        khatmaSave(k2);
        renderKhatma();
      }
    } else if (act === 'kh-reset') {
      khatmaSave(null);
      renderKhatma();
    } else if (act === 'font') {
      state.fontSize = +t.dataset.i;
      store.set('fontSize', state.fontSize);
      applyFontSize();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-font button'), function (b) {
        b.setAttribute('aria-pressed', +b.dataset.i === state.fontSize);
      });
    } else if (act === 'cvd') {
      state.cvd = t.dataset.v === '1';
      store.set('cvd', state.cvd);
      applyCvd();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-cvd button'), function (b) {
        b.setAttribute('aria-pressed', (b.dataset.v === '1') === !!state.cvd);
      });
    } else if (act === 'hc') {
      state.hiContrast = t.dataset.v === '1';
      store.set('hiContrast', state.hiContrast);
      applyContrast();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-hc button'), function (b) {
        b.setAttribute('aria-pressed', (b.dataset.v === '1') === !!state.hiContrast);
      });
    } else if (act === 'scale') {
      state.uiScale = parseFloat(t.dataset.v) || 1;
      store.set('uiScale', state.uiScale);
      applyUiScale();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-scale button'), function (b) {
        b.setAttribute('aria-pressed', Math.abs((state.uiScale || 1) - parseFloat(b.dataset.v)) < 0.01);
      });
    } else if (act === 'theme') {
      var tv = t.dataset.v;
      state.themeMode = (tv === 'auto') ? 'auto' : tv;
      store.set('themeMode', state.themeMode);
      if (tv !== 'auto') { state.theme = tv; store.set('theme', tv); }
      applyTheme();
      Array.prototype.forEach.call(document.querySelectorAll('#seg-theme button'), function (b) {
        b.setAttribute('aria-pressed', b.dataset.v === state.themeMode);
      });
    }
  }
  el.view.addEventListener('click', viewClick);

  /* ---------------- كل لوح يتذكر موضعه (البند ١١) ----------------
     المصحف يتذكر صفحته أصلًا. هنا الفهرس والاستماع كذلك: الخروج من اللوح
     يحفظ عنوانه، والرجوع إليه يعود إليه لا إلى أوله. */
  function tabOfHash(h) {
    h = String(h || '');
    if (/^#\/(page|read)\//.test(h)) return 'surahs';
    if (/^#\/index/.test(h)) return 'index';
    if (/^#\/listen/.test(h)) return 'listen';
    return '';
  }
  function rememberPos() {
    var t = tabOfHash(location.hash);
    if (t) store.set('pos.' + t, location.hash);
  }

  el.tabbar.addEventListener('click', function (e) {
    var b = e.target.closest('.tab');
    if (!b) return;
    var tab = b.dataset.tab;
    if (tab === 'more') { rememberPos(); openMoreSheet(); return; }
    var here = tabOfHash(location.hash);
    if (here && here !== tab) rememberPos();
    var saved = store.get('pos.' + tab, null);
    if (saved && tabOfHash(saved) === tab && saved !== location.hash) { go(saved); return; }
    if (tab === 'surahs') go('#/surahs');
    else go('#/' + tab);
  });

  /* the page number is the control. Touch it, or the foot of the page around
     it, and the two arrows come out either side of the number; they fade on
     their own a moment after the hand goes away, so the page at rest prints
     only what a page prints. */
  var psTimer = null;
  function psShow() {
    var st = document.querySelector('.pg-status');
    if (!st) return;
    st.classList.add('show');
    if (psTimer) clearTimeout(psTimer);
    psTimer = setTimeout(psHide, 1900);
  }
  function psHide() {
    var st = document.querySelector('.pg-status');
    if (st) st.classList.remove('show');
    psTimer = null;
  }
  el.view.addEventListener('click', function (e) {
    if (state.view !== 'read' || state.mode !== 'mushaf') return;
    var st = e.target.closest && e.target.closest('.pg-status');
    if (st) psShow();
  });
  el.view.addEventListener('focusin', function (e) {
    if (state.view !== 'read' || state.mode !== 'mushaf') return;
    var st = e.target.closest && e.target.closest('.pg-status');
    if (st) psShow();
  });
  el.view.addEventListener('touchstart', function (e) {
    if (state.view !== 'read' || state.mode !== 'mushaf' || !e.touches.length) return;
    var inStatus = e.target.closest && e.target.closest('.pg-status');
    var w = pgWrap(), inFoot = false;
    if (w) {
      var r = w.getBoundingClientRect(), y = e.touches[0].clientY;
      inFoot = y > r.bottom - 76 && y < r.bottom + 6;
    }
    if (inStatus || inFoot) psShow();
  }, { passive: true });
  el.view.addEventListener('click', function (e) {
    /* ١٠٥: تسجيل مراجعة للوجه الظاهر. العدد يُحفظ ويُعاد رسم الزرّ في مكانه. */
    var rv = e.target.closest && e.target.closest('.ps-rev');
    if (rv) {
      var rp2 = +rv.getAttribute('data-rev') || state.page || 1;
      state.reviews = state.reviews || {};
      state.reviews[rp2] = (+state.reviews[rp2] || 0) + 1;
      store.set('reviews', state.reviews);
      var fresh = reviewChip(rp2);
      var tmp = document.createElement('div');
      tmp.innerHTML = fresh;
      var node2 = tmp.firstChild;
      if (node2 && rv.parentNode) rv.parentNode.replaceChild(node2, rv);
      psShow();
      return;
    }
    var b = e.target.closest && e.target.closest('.ps-arrow');
    if (!b) return;
    psShow();
    turnFlip(+b.getAttribute('data-d'));
  });

  // the rail under the page: the label follows the thumb, the page follows the release
  el.view.addEventListener('input', function (e) {
    var r = e.target.closest && e.target.closest('.pg-rail');
    if (!r) return;
    var l = document.querySelector('.pg-status .ps-c');
    if (l) { var t2 = psLineText(+r.value); l.textContent = t2; l.setAttribute('aria-label', t2); }
  });
  el.view.addEventListener('change', function (e) {
    var r = e.target.closest && e.target.closest('.pg-rail');
    if (!r) return;
    var pn = +r.value;
    if (pn < 1 || pn > 604 || pn === state.page) return;
    state.page = pn;
    state.pageSurah = null;
    store.set('page', pn);
    syncPageHash(pn);
    renderRead();
  });

  /* ---------- بند ٦٥: نقرة الهامش تُخفي شريطَي التطبيق ----------
     الورق وحده حين يريد القارئ أن يقرأ لا أن يتنقّل. النقرة على هامش الورق
     تُخفي شريط العنوان والشريط السفلي، ونقرة ثانية تُعيدهما. ليست بديلًا عن
     لمسة الكلمة: اللمسة داخل نصّ الآية تفتح تفسيرها كما كانت، والنقرة هنا
     للهامش وحده (نفس الموضع الذي سيُفتح منه الفهرس بنقرتين). والنقرة المفردة
     تنتظر نافذة النقر المزدوج (٣٤٠ مللي) فلا تُسرق من التكبير. */
  (function () {
    try {
      var st = document.createElement('style');
      st.id = 'pg252css';
      st.textContent =
        "body.imm #topbar, body.imm #tabbar { display: none; }\n" +
        "body.imm .pg-status { display: none; }\n" +
        ".pg-status .ps-c { font-size: 13.5px; white-space: nowrap; }\n" +
        ".pg-status .ps-step { gap: 10px; }\n" +
        ".pg-status .ps-arrow { flex: 0 0 34px; }\n" +
        ".pg-status .ps-step.ps-tight { gap: 4px; }\n" +
        ".pg-rail { height: 16px; bottom: -0.5px; }\n" +
        ".pg-status .ps-c.ps-wrap { white-space: normal; text-align: center; line-height: 1.5; }\n" +
        ".trans-size { display:flex; gap:8px; justify-content:flex-end; margin: 2px 2px 10px; }\n" +
        ".trans-size button { min-width:44px; height:34px; border:1px solid var(--line); background:transparent; color:var(--ink); border-radius:9px; font-family:var(--ui); font-size:14px; cursor:pointer; }\n" +
        ".trans-size button:active { background: var(--paper-2); }\n" +
        ".m-page .m-num { color: #846937 !important; }\n";
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  })();

  // إعادة القياس نفسها التي يفعلها تغيّر العرض: الشريطان خارج الحساب الآن
  function refitPage() {
    if (state.view !== 'read' || state.mode !== 'mushaf') return;
    var pgw = Math.min(el.view.clientWidth || 340, 900);  /* صفحة مطبوعة: سقف عرض ثابت */
    document.documentElement.style.setProperty('--pgw', pgw + 'px');
    fitPage();
    if (!window.__fsReady && document.fonts && document.fonts.ready) { window.__fsReady = 1; document.fonts.ready.then(function () { try { fitPage(); } catch (eF) {} }); }
    requestAnimationFrame(placeJuzBar);
    setTimeout(placeJuzBar, 60);
    fitStatusLine();
    // القياس الأول يقع قبل استقرار العرض (الخطّ يُحمَّل والشريط يُرسم)، فقد
    // يظنّ السطر ضيّقًا فيلفّ. تُعاد مرّتين بعد الرسم فتُرفع اللفّة إن لم تعد لازمة.
    requestAnimationFrame(fitStatusLine);
    setTimeout(fitStatusLine, 90);
    setTimeout(fitStatusLine, 300);
    requestAnimationFrame(immCenter);        // الورق ينمو بعد الرسم، فيُعاد التوسيط
    setTimeout(immCenter, 90);
    setTimeout(immCenter, 300);
  }
  function immOff() {
    if (!document.body.classList.contains('imm')) return;
    document.body.classList.remove('imm');
    refitPage();
  }
  function immToggle() {
    var on = document.body.classList.toggle('imm');
    refitPage();
    return on;
  }
  /* الورق في الوسط لا في الأعلى: صفحة الطبعة أطول من الشاشة بنسبة ثابتة، فإذا
     اتّسع العرض بقي فراغ أسفلها. يُقسم الفراغ على الجانبين في immersive فقط.
     القياس على ارتفاع الصفحة الطبيعي (offsetHeight) لا على المرئي، لأن fitHeight
     يضع scale على الصفحة نفسها، فقياس المرئي يدخل في حلقة: هامش ← تصغير ← هامش.
     ولا هامش حين لا تتّسع الصفحة أصلًا: هناك التصغير هو الذي يملأ الشاشة. */
  function immCenter() {
    var w = pgWrap();
    if (!w) return;
    if (!document.body.classList.contains('imm')) {
      if (w.style.marginTop) w.style.marginTop = '';
      return;
    }
    var host = w.querySelector('.m-page') || w;
    var h = host.offsetHeight || Math.round(host.getBoundingClientRect().height);
    var st = document.querySelector('.pg-status');
    var reserve = 49;   /* ٤١٣: ثابت دائمًا — الصفحة ما تتنططش بين سطر حالة ظاهر ومخفي (قِيس: scale 0.77266 ← 0.98434 عند إخفائه) */   // كما في fitHeight
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var gap = Math.round((vh - h) / 2);
    // يُشترط أن تبقى الصفحة كاملة بعد الهامش، وإلا فالتصغير يتولّاها
    if (gap > 0 && (vh - gap - reserve - 8) >= h - 1) w.style.marginTop = gap + 'px';
    else if (w.style.marginTop) w.style.marginTop = '';
  }

  /* ---------- the page's own zoom ----------
     The printed page is sized to its longest line, so the text cannot grow
     while the whole page has to fit the screen. Two fingers therefore zoom
     the page itself, one finger drags around it, and a double tap returns to
     fit. At fit nothing changes: a swipe still turns the page and a tap still
     opens the ayah. */
  var zg = { k: 1, tx: 0, ty: 0 };      // 1 = the whole page fits the screen
  var gt = null;                        // the touch gesture in progress
  var lastTapAt = 0;
  var tapTimer = null;

  /* نقرة واحدة على الهامش: تُنفَّذ بعد نافذة النقر المزدوج، فإن جاءت نقرة
     ثانية في النافذة فهي تكبيرٌ لا إخفاء. واللمسة على كلمة أو زرّ ليست نقرة
     هامش، فلا تُخفى الواجهة تحت إصبع أراد التفسير. */
  function pageTap(ev) {
    var t = ev && ev.target;
    var onPaper = !!(t && t.closest && t.closest('.pg-wrap') &&
      !t.closest('.ayah') && !t.closest('.pg-status') &&
      !t.closest('.ps-arrow') && !t.closest('.pg-rail') &&
      !t.closest('button') && !t.closest('a') && !t.closest('input'));
    /* الفكرة ٣٢٧: ضغطة مزدوجة على هامش الصفحة (أو على الفراغ حولها) تفتح
       الفهرس. الضغطة على آية تبقى للآية، والزرّ يبقى للزرّ. */
    var notText = !(t && t.closest && (t.closest('.ayah') || t.closest('.pg-status') ||
      t.closest('.ps-arrow') || t.closest('.pg-rail') ||
      t.closest('button') || t.closest('a') || t.closest('input') || t.closest('.ftla')));
    if (Date.now() - lastTapAt < 340) {
      lastTapAt = 0;
      if (tapTimer) { clearTimeout(tapTimer); tapTimer = null; }
      if (!(state.pgZoom > 1) && notText && state.view === 'read' && state.mode === 'mushaf') {
        location.hash = '#/surahs';
        return;
      }
      zoomFit();
      return;
    }
    lastTapAt = Date.now();
    if (tapTimer) { clearTimeout(tapTimer); tapTimer = null; }
    if (!onPaper) return;
    tapTimer = setTimeout(function () {
      tapTimer = null; lastTapAt = 0;
      if (state.view !== 'read' || state.mode !== 'mushaf') return;
      immToggle();
    }, 340);
  }

  function pgWrap() { return document.querySelector('.pg-wrap'); }
  function pgPage() { return document.querySelector('.pg-wrap .m-page'); }

  /* ---------------- the ribbon (فتلة) ----------------
     In a printed mushaf the فتلة is a ribbon sewn into the binding; it lies on
     the page and it is where the reader left off. This one hangs from the
     page's top edge, in the margin above the frame, and never over the text.
     It marks the page he stopped on, so the page the app opens on is the page
     that carries it. Drag it along the margin to move it, pull it up off the
     page to take it away, and hold the empty margin to bring it back. */
  function ftlaGet() {
    var f = store.get('ftla', null);
    if (!f || typeof f !== 'object') return { x: .5, off: false };
    return { x: typeof f.x === 'number' ? f.x : .5, off: !!f.off };
  }
  function ftlaSet(o) { store.set('ftla', { x: Math.min(.70, Math.max(.30, o.x)), off: !!o.off }); }
  function ftlaHTML() {
    var f = ftlaGet();
    if (f.off) return '';
    return '<div class="ftla" style="left:' + (f.x * 100).toFixed(2) + '%"></div>';
  }
  function ftlaNode() { return document.querySelector('.pg-wrap .ftla'); }

  (function () {
    var fg = null;                     // the ribbon, or the wait for one
    function band(t) {
      var w = pgWrap();
      if (!w) return null;
      var r = w.getBoundingClientRect();
      return { w: r.width, top: r.top,
               x: Math.min(.70, Math.max(.30, (t.clientX - r.left) / r.width)) };
    }
    function cancelHold() { if (fg && fg.hold) { clearTimeout(fg.hold); fg = null; } }
    el.view.addEventListener('touchstart', function (e) {
      if (state.view !== 'read' || state.mode !== 'mushaf' || e.touches.length !== 1) return;
      var t = e.touches[0], node = e.target.closest && e.target.closest('.ftla');
      if (node) {
        var b = band(t);
        if (!b) return;
        fg = { node: node, x0: ftlaGet().x, cx: t.clientX, w: b.w, top: b.top, off: false };
        node.classList.add('drag');
        e.stopPropagation();
        if (e.cancelable) e.preventDefault();
        return;
      }
      // nothing on the page but the paper: a press held on the empty margin
      // above the frame is what puts a ribbon back
      if (ftlaGet().off && e.target.closest && e.target.closest('.pg-wrap')) {
        var b2 = band(t);
        if (b2 && t.clientY - b2.top >= 0 && t.clientY - b2.top <= 34) {
          var x0 = b2.x, cx0 = t.clientX;
          fg = { hold: setTimeout(function () {
            if (!fg || fg.cx !== cx0) return;
            fg = null;
            ftlaSet({ x: x0, off: false });
            renderRead();
          }, 520), cx: cx0 };
          e.stopPropagation();
        }
      }
    }, true);
    el.view.addEventListener('touchmove', function (e) {
      if (!fg) return;
      if (fg.hold) {
        if (Math.abs(e.touches[0].clientX - fg.cx) > 8) cancelHold();
        return;
      }
      if (!fg.node) return;
      var dx = e.touches[0].clientX - fg.cx;
      var x = Math.min(.70, Math.max(.30, fg.x0 + dx / fg.w));
      fg.node.style.left = (x * 100).toFixed(2) + '%';
      fg.x = x;
      fg.off = (e.touches[0].clientY - fg.top) < -26;
      fg.node.classList.toggle('gone', fg.off);
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    }, true);
    el.view.addEventListener('touchend', function (e) {
      if (!fg) return;
      if (fg.hold) { cancelHold(); return; }
      var n = fg.node, x = fg.x === undefined ? fg.x0 : fg.x, off = fg.off;
      fg = null;
      if (n) n.classList.remove('drag');
      if (off) { ftlaSet({ x: x, off: true }); renderRead(); }
      else ftlaSet({ x: x, off: false });
      e.stopPropagation();
    }, true);
    el.view.addEventListener('touchcancel', function () { cancelHold(); fg = null; }, true);
  })();

  /* المقياس الفعلي على الشاشة = مقياس الملاءمة × تكبير القارئ.
     كان التكبير يكتب scale(k) على الصفحة فيمحو مقياس الملاءمة الذي وضعه
     fitHeight، فالنقر المزدوج «للعودة إلى الملاءمة» يُرجع k=1 أي مقاس الورقة
     الطبيعي — وهو ٦١٥ في صندوق ٥٨٧ على ٣٩٠، أي فيض ٢٨ بكسل (قِيس). الآن
     k=1 تعني الملاءمة نفسها، والتكبير يُركَّب عليها. */
  function zoomScale() { return (pageK > 0 ? pageK : 1) * (zg.k || 1); }

  function applyZoom() {
    var p = pgPage();
    if (!p) return;
    if (zg.k === 1 && !zg.tx && !zg.ty) {
      // الملاءمة يتولاها fitHeight وحده: نُعيد مقياسها ولا نكتب شيئًا
      p.style.transform = '';
      p.style.transformOrigin = '';
      applyPageK(p);
      return;
    }
    p.style.transformOrigin = '0 0';
    p.style.transform = 'translate(' + zg.tx + 'px,' + zg.ty + 'px) scale(' + zoomScale() + ')';
  }

  function zoomFit() { zg = { k: 1, tx: 0, ty: 0 }; zoomSetPage(state.page, 1); applyZoom(); }

  /* مستوى التكبير يُحفظ كما تركه: القرصة تعمل، والناقص أن تفتكر. يُحفظ عند رفع
     الإصبع لا في كل حركة، ويُطبَّق بعد أن تُقاس الصفحة لا قبلها. */
  function zoomRemember() { zoomSetPage(state.page, zg.k > 1.05 ? zg.k : 1); }
  /* بند ٧١: «تكبير الصفحة بلمستين مع تثبيت مستوى التكبير لكل صفحة».
     المستوى يُحفظ لكل صفحة على حِدة في quran.zoompg — { رقم الصفحة: المقياس }.
     الصفحة التي لم تُكبَّر لا مفتاح لها، فتُفتح على الملاءمة كما هي. والحفظ عند
     رفع الإصبع لا في كل حركة، والمفتاح يُحذف حين يعود القارئ إلى الملاءمة. */
  function zoomMap() {
    var o = store.get('zoompg', null);
    if (!o || typeof o !== 'object' || Object.prototype.toString.call(o) === '[object Array]') return {};
    return o;
  }
  function zoomForPage(pn) {
    if (!pn) return 0;
    var k = +zoomMap()[pn];
    return (k > 1.05) ? Math.min(3.2, k) : 0;
  }
  function zoomSetPage(pn, k) {
    if (!pn) return;
    var o = zoomMap();
    if (k > 1.05) o[pn] = Math.round(k * 100) / 100;
    else if (o[pn] !== undefined) delete o[pn];
    else return;
    store.set('zoompg', o);
  }

  function zoomRestore() {
    var k = zoomForPage(state.page);
    if (!(k > 1.05) || !pgPage()) {
      // صفحة لم يكبّرها القارئ: تُعاد إلى الملاءمة. كان fitHeight يخرج مبكّرًا
      // وهو مكبَّر، فلا بدّ من إعادة حسابه هنا وإلا بقيت الصفحة السابقة مكبَّرة.
      zg = { k: 1, tx: 0, ty: 0 };
      var p0 = pgPage();
      if (p0) { p0.style.transform = ''; p0.style.transformOrigin = ''; }
      fitHeight();
      return;
    }
    k = Math.min(3.2, k);
    // تُفتح على وسط الصفحة لا على طرفها: التكبير يبدأ من النص لا من الحافة،
    // ومنه يحرّك القارئ بإصبعه إلى أي كلمة.
    zg = { k: k, tx: 0, ty: 0 };
    var w = pgWrap(), p = pgPage();
    var s = zoomScale();
    var pw = (p ? p.offsetWidth : 0) * s, ph = (p ? p.offsetHeight : 0) * s;
    if (w) {
      zg.tx = -Math.max(0, (pw - w.clientWidth) / 2);
      zg.ty = -Math.max(0, (ph - w.clientHeight) / 2);
    }
    panClamp(); applyZoom();
  }

  /* حدّ السحب على مقاس الصفحة المرسوم فعلًا لا على مقاس الإطار: الصفحة قد
     تكون أضيق من الإطار بمقياس الملاءمة، فالحساب القديم كان يسمح بسحب الصفحة
     خارج الإطار حين يكون التكبير صغيرًا. */
  function panClamp() {
    var w = pgWrap(), p = pgPage();
    if (!w) return;
    var s = zoomScale();
    var pw = (p ? p.offsetWidth : w.clientWidth) * s;
    var ph = (p ? p.offsetHeight : w.clientHeight) * s;
    var mx = Math.max(0, pw - w.clientWidth), my = Math.max(0, ph - w.clientHeight);
    zg.tx = Math.min(0, Math.max(-mx, zg.tx));
    zg.ty = Math.min(0, Math.max(-my, zg.ty));
  }

  function touchDist(a, b) {
    var dx = a.clientX - b.clientX, dy = a.clientY - b.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  /* ---------------- the leaf turns, as printed paper turns ----------------
     The page leaves as one leaf. It hinges on the edge the finger pulls from,
     lifts at the free edge and swings over, and the page it uncovers is
     already lying underneath, so what the eye follows is paper moving over
     paper rather than one page replaced by another. The whole turn is a
     single transform on a single element: nothing inside the page is rebuilt
     while it moves, so the phone composites it at its own frame rate. */
  var turn = null;          // the leaf in the air
  var prepared = null;      // both neighbours, built once the page settles

  function turnAllowed() {
    /* في الفتحة تُقلَّب صفحتان معًا؛ حركة الورقة مبنية على صفحة واحدة، فتُلغى
       ويُستعمل turnPage الذي يتقدّم بخطوتين — وإلا تقدّمت الفتحة صفحة واحدة
       فعادت الأرقام كما كانت (قِيس: ٥ ← ٤ بالسحب). */
    if (spreadPair(state.page)) return false;
    return state.view === 'read' && state.mode === 'mushaf' && zg.k === 1 && !turn;
  }

  // one page's markup, without its own copy of the shared <defs>
  function pageNode(pn) {
    var box = document.createElement('div');
    box.innerHTML = pageHTML(pn);
    var defs = box.querySelector('.m-defs');
    if (defs) box.removeChild(defs);
    return box.querySelector('.m-page');
  }

  function sizePage(node, fs) {
    var l = node && node.querySelector ? node.querySelector('.m-lines') : null;
    if (l && fs) l.style.fontSize = fs;
    return node;
  }

  // both neighbours are built ahead of the first finger, so a drag never
  // waits for a page to be drawn
  function prepareTurns() {
    prepared = null;
    var p = pgPage();
    if (!p || !turnAllowed()) return;
    var lines = p.querySelector('.m-lines');
    var fs = lines ? getComputedStyle(lines).fontSize : '';
    var m = state.mushaf || {}, pn = state.page || 1, out = {};
    [1, -1].forEach(function (d) {
      var target = pn + d;
      if (!m[target]) return;
      out[d] = { target: target, front: p.cloneNode(true), under: sizePage(pageNode(target), fs) };
    });
    prepared = out;
  }

  function turnStart(dir) {
    var w = pgWrap(), p = pgPage();
    if (!w || !p || !turnAllowed()) return false;
    var m = state.mushaf || {}, target = (state.page || 1) + dir;
    if (!m[target]) return false;
    var pack = prepared && prepared[dir];
    if (!pack || pack.target !== target) {
      var lines = p.querySelector('.m-lines');
      var fs = lines ? getComputedStyle(lines).fontSize : '';
      // either way the leaf is the page he is on and the page beneath is the
      // one the swipe asked for: the paper lifts, what is under it is next
      pack = { target: target, front: p.cloneNode(true), under: sizePage(pageNode(target), fs) };
    }
    // going forward the leaf is the page he is on and the next page lies
    // under it; going back the leaf carries the previous page and the page he
    // is on is what lies under it, so the paper always comes toward the hand
    var underNode = pack.under.cloneNode(true);
    var frontNode = pack.front.cloneNode(true);
    if (dir < 0) { var sw = frontNode; frontNode = underNode; underNode = sw; }
    // الصفحة الداخلة تُرسم بمقياس الصفحة الحالية نفسها: كانت تُرسم بمقاسها
    // الطبيعي (٦١٥) والصفحة على الشاشة ٥٨٧، فتنزل أكبر ٤٫٨٪ ثم تصغر لحظة
    // اكتمال القلبة — قفزة يراها القارئ في كل سحب.
    var curPage = pgPage();
    if (curPage) {
      [underNode, frontNode].forEach(function (n) {
        if (!n) return;
        n.style.transformOrigin = curPage.style.transformOrigin || 'top center';
        n.style.transform = curPage.style.transform || '';
        n.style.marginBottom = curPage.style.marginBottom || '';
      });
    }
    var under = document.createElement('div');
    under.className = 'pg-under ' + (dir > 0 ? 'u-next' : 'u-prev');
    under.appendChild(underNode);
    var edge = document.createElement('div'); edge.className = 'pg-edge';
    var dim = document.createElement('div'); dim.className = 'pg-dim';
    under.appendChild(edge); under.appendChild(dim);

    var leaf = document.createElement('div');
    leaf.className = 'pg-leaf ' + (dir > 0 ? 'leaf-next' : 'leaf-prev');
    var front = document.createElement('div'); front.className = 'lf-front';
    front.appendChild(frontNode);
    var shade = document.createElement('div'); shade.className = 'lf-shade';
    front.appendChild(shade);
    var back = document.createElement('div'); back.className = 'lf-back';
    leaf.appendChild(front); leaf.appendChild(back);

    w.classList.add('turning');
    // ارتفاع البرواز أثناء القلبة = ارتفاعه المعروض الآن (٥٨٧)، لا الارتفاع
    // قبل التصغير (٦١٥): كان المستند يطول ٢٨ بكسل في القلبة ثم يعود.
    w.style.height = Math.round(w.getBoundingClientRect().height) + 'px';
    w.appendChild(under);
    w.appendChild(leaf);
    // the page under the leaf is measured at its own size here, before it is
    // ever painted, so the turn arrives at its final size with no change at all
    var uLines = under.querySelector('.m-lines');
    if (uLines) fitLines(uLines);

    turn = { dir: dir, target: target, wrap: w, leaf: leaf, shade: shade,
             dim: dim, edge: edge, w: w.clientWidth, t: dir > 0 ? 0 : 1, raf: 0 };
    turnSet(turn.t);
    return true;
  }

  // t runs 0 (page flat, as it reads now) to 1 (the leaf has gone over)
  function turnSet(t) {
    var tr = turn;
    if (!tr) return;
    tr.t = Math.max(0, Math.min(1, t));
    // the sweep the eye can see is the quarter turn from flat to edge-on;
    // mapping the whole drag onto it means every pixel of the finger's
    // travel moves paper
    // one motion for both directions: the leaf that is on the page lifts its
    // free left edge and swings over the spine, and the page underneath is the
    // one the swipe asked for. The hinge is on the right, so a positive turn
    // about Y brings the free edge toward the reader.
    var a = 90 * tr.t;
    tr.leaf.style.transform = 'rotateY(' + a.toFixed(2) + 'deg)';
    var rad = Math.abs(a) * Math.PI / 180;
    var s = Math.sin(rad);
    tr.shade.style.opacity = (0.34 * s).toFixed(3);
    tr.dim.style.opacity = (0.10 * s).toFixed(3);
    // the shadow under the leaf sits exactly on the leaf's free edge
    // the shadow sits under the lifting free edge and travels with it from the
    // page's left edge to the spine, then thins away as the leaf stands up
    tr.edge.style.transform = 'translateX(' + (-Math.cos(rad) * tr.w).toFixed(1) + 'px)';
    tr.edge.style.opacity = (s * (tr.t > .72 ? Math.max(0, (1 - tr.t) / .28) : 1)).toFixed(3);
  }

  function turnClear() {
    var tr = turn;
    turn = null;
    if (!tr) return;
    if (tr.raf) cancelAnimationFrame(tr.raf);
    tr.wrap.classList.remove('turning');
    tr.wrap.style.height = '';
    if (tr.leaf.parentNode) tr.leaf.parentNode.removeChild(tr.leaf);
    var u = tr.wrap.querySelector('.pg-under');
    if (u && u.parentNode) u.parentNode.removeChild(u);
  }

  function turnCommit() {
    var tr = turn;
    if (!tr) return;
    var target = tr.target;
    if (tr.raf) cancelAnimationFrame(tr.raf);
    turn = null;
    state.page = target;
    state.pageSurah = state.s;
    store.set('page', target);
    pushPageHash(target);   // تقليب مقصود: مدخل واحد في التاريخ لأول تقليب
    renderRead();
  }

  function turnAnimate(to, commit) {
    var tr = turn;
    if (!tr) return;
    var from = tr.t, dur = 170 + 130 * Math.abs(to - from), t0 = 0;
    function step(now) {
      if (!turn) return;
      if (!t0) t0 = now;
      var k = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      turnSet(from + (to - from) * e);
      if (k < 1) turn.raf = requestAnimationFrame(step);
      else if (commit) turnCommit(); else turnClear();
    }
    tr.raf = requestAnimationFrame(step);
  }

  // the arrows in the position line turn the same paper the hand turns:
  // next always carries the leaf to the right, back always brings it left
  function turnFlip(dir) {
    if (!turnAllowed() || !turnStart(dir)) { turnPage(dir); return; }
    turnAnimate(dir > 0 ? 1 : 0, true);
  }

  el.view.addEventListener('touchstart', function (e) {
    if (state.view !== 'read' || state.mode !== 'mushaf') return;
    var w = pgWrap();
    if (!w || !e.target.closest || !e.target.closest('.pg-wrap')) return;
    if (turn) return;                       // one leaf at a time
    if (e.touches.length === 2) {
      gt = { kind: 'pinch', d0: touchDist(e.touches[0], e.touches[1]) || 1,
             k0: zg.k, tx0: zg.tx, ty0: zg.ty,
             cx: (e.touches[0].clientX + e.touches[1].clientX) / 2,
             cy: (e.touches[0].clientY + e.touches[1].clientY) / 2,
             rect: w.getBoundingClientRect() };
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (e.touches.length === 1) {
      var t = e.touches[0];
      gt = { kind: zg.k > 1 ? 'pan' : 'maybe', x0: t.clientX, y0: t.clientY,
             tx0: zg.tx, ty0: zg.ty, at: Date.now() };
    }
  }, { passive: false });

  el.view.addEventListener('touchmove', function (e) {
    if (!gt) return;
    if (gt.kind === 'pinch' && e.touches.length === 2) {
      var d = touchDist(e.touches[0], e.touches[1]) || 1;
      var k = Math.min(3.2, Math.max(1, gt.k0 * d / gt.d0));
      var px = (gt.cx - gt.rect.left - gt.tx0) / gt.k0;
      var py = (gt.cy - gt.rect.top - gt.ty0) / gt.k0;
      zg.k = k;
      zg.tx = (gt.cx - gt.rect.left) - px * k;
      zg.ty = (gt.cy - gt.rect.top) - py * k;
      panClamp(); applyZoom();
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (gt.kind === 'pan' && e.touches.length === 1) {
      var t1 = e.touches[0];
      zg.tx = gt.tx0 + (t1.clientX - gt.x0);
      zg.ty = gt.ty0 + (t1.clientY - gt.y0);
      panClamp(); applyZoom();
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (gt.kind === 'maybe' && e.touches.length === 1) {
      var mx = e.touches[0].clientX - gt.x0, my = e.touches[0].clientY - gt.y0;
      if (Math.abs(mx) > 7 && Math.abs(mx) > Math.abs(my) * 1.2) {
        // the finger has chosen the page's edge over the page's column
        // the spine is on the right and the free edge on the left, so
        // carrying the paper rightward is what advances the page
        /* في الفتحة لا حركة ورقة: السحب يتقدّم بفتحة كاملة عبر turnPage. */
        if (spreadPair(state.page)) { gt.kind = 'still'; turnPage(mx > 0 ? 1 : -1); }
        else gt.kind = turnStart(mx > 0 ? 1 : -1) ? 'turn' : 'still';
      } else if (Math.abs(my) > 9) {
        gt.kind = 'still';                  // a vertical drag belongs to the scroll
      }
    }
    if (gt.kind === 'turn' && e.touches.length === 1 && turn) {
      // the free edge sits under his finger: forward the leaf opens as the
      // hand goes right, back it closes as the hand goes left
      var d = (e.touches[0].clientX - gt.x0) / turn.w;
      turnSet(turn.dir > 0 ? d : 1 + d);
      if (e.cancelable) e.preventDefault();
    }
  }, { passive: false });

  el.view.addEventListener('touchend', function (e) {
    if (!gt) return;
    var g = gt;
    if (g.kind === 'pinch') {
      if (e.touches.length >= 2) return;
      gt = null;
      if (zg.k < 1.05) zoomFit(); else zoomRemember();
      return;
    }
    if (g.kind === 'pan') {
      if (e.touches.length) return;
      gt = null;
      var t2 = e.changedTouches && e.changedTouches[0];
      if (!t2) return;
      var moved = Math.abs(t2.clientX - g.x0) + Math.abs(t2.clientY - g.y0);
      if (moved < 10 && Date.now() - g.at < 300) pageTap(e);
      return;
    }
    if (g.kind === 'turn') {
      if (e.touches.length) return;
      gt = null;
      var tr = turn;
      if (!tr) return;
      var t3 = e.changedTouches && e.changedTouches[0];
      var dx = t3 ? t3.clientX - g.x0 : 0;
      var v = dx / Math.max(1, Date.now() - g.at);        // pixels per ms
      var far = Math.abs(dx) > tr.w * 0.4;
      var flick = Math.abs(v) > 0.35 && Math.abs(dx) > tr.w * 0.12 &&
                  (tr.dir > 0 ? v > 0 : v < 0);
      turnAnimate(tr.dir > 0 ? 1 : 0, far || flick);
      return;
    }
    if (g.kind === 'maybe') {
      gt = null;
      var t4 = e.changedTouches && e.changedTouches[0];
      if (!t4) return;
      var moved2 = Math.abs(t4.clientX - g.x0) + Math.abs(t4.clientY - g.y0);
      if (moved2 < 8 && Date.now() - g.at < 300 && state.hifz) {
        // في وضع الحفظ اللمسة تكشف السطر ولا تقلب الصفحة
        var hit = document.elementFromPoint(t4.clientX, t4.clientY);
        var line = hit && hit.closest ? hit.closest('.m-ln') : null;
        if (!line) {
          var L4 = document.querySelectorAll('.pg-wrap .m-page .m-ln');
          for (var li = 0; li < L4.length; li++) {
            var rr = L4[li].getBoundingClientRect();
            if (t4.clientY >= rr.top && t4.clientY <= rr.bottom) { line = L4[li]; break; }
          }
        }
        if (line) { line.classList.toggle('hz-on'); hifzCount = 0; hifzBar(); return; }
      }
      if (moved2 < 10 && Date.now() - g.at < 300) pageTap(e);
    }
  }, { passive: true });

  // iOS zooms the whole page on a two-finger pinch of its own; the page's zoom
  // is ours to handle, so that one is turned off inside the page.
  el.view.addEventListener('gesturestart', function (e) {
    if (state.view === 'read' && state.mode === 'mushaf' &&
        e.target.closest && e.target.closest('.pg-wrap')) e.preventDefault();
  }, { passive: false });

  // كل شاشة غير صفحة المصحف: أي رقم لاتيني فيها يُعرض عربيًّا (تخريج وأرقام أحاديث وصفحات)
  function arabizeSoon() {
    if (state.view === 'read') return;
    arabizeDigits(el.view);
    setTimeout(function () { if (state.view !== 'read') arabizeDigits(el.view); }, 350);
    setTimeout(function () { if (state.view !== 'read') arabizeDigits(el.view); }, 1200);
    setTimeout(function () { if (state.view !== 'read') arabizeDigits(el.view); }, 2600);
  }
  window.addEventListener('hashchange', function () { route(); arabizeSoon(); });
  // أول تحميل لا يُطلق hashchange، فالشاشة الأولى تُعرَّب أرقامها كذلك
  setTimeout(function () { arabizeSoon(); }, 60);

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
      if (state.mode === 'verses') wardMarkVisible();
    }, 500);
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
  });

  /* تغيير المقاس لا يغيّر المقاس وحده: قد يفتح الفتحة أو يغلقها. كان المعالج
     يضبط --pgw ويعيد الملاءمة فقط، فإذا كان الرسم فتحةً وبقي المقاس على الهاتف
     بقيت صفحتان صغيرتان في أعلى الشاشة (قِيس: من ١٨٠٠×١٠٠٠ إلى ٣٩٠×٨٤٤ بلا
     إعادة تحميل ⇒ صفحتان ١٢٢×١٩٤). نقارن المطلوب بالمرسوم ونعيد الرسم عند
     الاختلاف، مع كتم ١٥٠ مللي حتى لا يُرسم عشرات المرات أثناء السحب. */
  var __rszT = 0;
  function onViewportChange() {
    if (state.view !== 'read' || state.mode !== 'mushaf') return;
    var pgw = Math.min(el.view.clientWidth || 340, 900);  /* صفحة مطبوعة: سقف عرض ثابت */
    document.documentElement.style.setProperty('--pgw', pgw + 'px');
    var wantSpread = !!spreadPair(state.page);
    var haveSpread = !!el.view.querySelector('.pg-wrap.spread');
    if (wantSpread !== haveSpread) { renderRead(); return; }
    fitPage();
    if (!window.__fsReady && document.fonts && document.fonts.ready) { window.__fsReady = 1; document.fonts.ready.then(function () { try { fitPage(); } catch (eF) {} }); }
    // القياس بعد استقرار الحجم: في المهمة نفسها كان الهامش يُقرأ صفرًا
    requestAnimationFrame(placeJuzBar);
    setTimeout(placeJuzBar, 60);
  }
  window.addEventListener('resize', function () { clearTimeout(__rszT); __rszT = setTimeout(onViewportChange, 150); });
  window.addEventListener('orientationchange', function () { clearTimeout(__rszT); __rszT = setTimeout(onViewportChange, 150); });

  /* ---------------- boot ---------------- */

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (state.view === 'about') renderAbout();
  });

  /* المشغّل عائم فوق الصفحة، وعلى الهاتف كان يغطي أزرار الأوضاع الثلاثة
     فيُرفض اللمس لأن الزر محجوب. تُحجز هنا مساحة ارتفاع المشغّل المقيس،
     لا رقمًا ثابتًا يخطئ حين يصغر المشغّل أو يكبر. */
  function playerPadWatch() {
    var pl = el.player;
    if (!pl) return;
    var apply = function () {
      var on = pl.classList.contains('on') && getComputedStyle(pl).display !== 'none';
      var h = on ? Math.round(pl.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--player-h', h + 'px');
    };
    apply();
    try { if (window.ResizeObserver) new ResizeObserver(apply).observe(pl); } catch (e) {}
    try { new MutationObserver(apply).observe(pl, { attributes: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
    window.addEventListener('resize', apply);
    window.addEventListener('orientationchange', apply);
  }

  /* انتقال التقليب: كانت الصفحة تُستبدل فجأة عند ~320 ملّي (transition-duration
     صفر). الآن fade قصير 160 ملّي على الحاوية وحدها — لا حروف ولا مقاسات.
     opacity فقط، لأن .m-page تحمل transform: scale() مضمّنًا في صفحتي ١ و٢. */
  (function () {
    if (document.getElementById('pg-turn-css')) return;
    var st = document.createElement('style');
    st.id = 'pg-turn-css';
    st.textContent =
      '@keyframes pgTurn{from{opacity:.42}to{opacity:1}}' +
      '.pg-wrap{animation:pgTurn .16s ease-out}' +
      '@media (prefers-reduced-motion:reduce){.pg-wrap{animation:none}}';
    (document.head || document.documentElement).appendChild(st);
  })();

  function boot(data) {
    window.__APP_BOOTED__ = true;   // ملف التحميل يعرف به أن الحزمة أقلعت
    state.data = data;
    loadAhzab(function () {});   // F399: بدايات الأرباع من ahzab.json — تُطلب مع الإقلاع لا عند فتح الفهرس
    if (!location.hash) {
      state.page = store.get('page', null);   // الاستئناف فقط حين لا يسمّي الرابط شيئًا
      var lr = lastRead();
      if (lr) {
        state.s = lr.s;
        internalNav = true;
        // the address must name what is actually shown: the saved page when there is
        // one, the surah only when the reader is at that surah's first page.
        var sp = state.page;
        var hh = (state.mode === 'mushaf' && sp) ? '#/page/' + sp : '#/read/' + lr.s;
        // replaceState, not a hash assignment: a hash assignment fires hashchange,
        // which would route a second time and throw the saved page away.
        try { history.replaceState(null, '', location.pathname + location.search + hh); } catch (e) { location.hash = hh; }
      } else if (state.page) {
        // لا آية محفوظة لكن صفحة محفوظة: يُستأنف من الصفحة
        internalNav = true;
        var hp = '#/page/' + state.page;
        try { history.replaceState(null, '', location.pathname + location.search + hp); } catch (e) { location.hash = hp; }
      }
    }
    seniorBoot();          // وضع كبار السن لو كان مفعّلًا من جلسة سابقة
    applyTheme();
    applyUiScale();
    pillStyle();
    applyContrast();
    applyCvd();
    try {
      var mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
      if (mq) {
        var onSys = function () { if (state.themeMode === 'auto') applyTheme(); };
        if (mq.addEventListener) mq.addEventListener('change', onSys);
        else if (mq.addListener) mq.addListener(onSys);
      }
    } catch (e) {}
    ['touchstart', 'wheel', 'keydown'].forEach(function (t) {
      window.addEventListener(t, function () { state.__wantAyah = null; stopAutoScroll(); }, { passive: true });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopAutoScroll(); return; }
      // التاريخ قد يكون تغيّر والتطبيق في الخلفية: تُعاد الشاشة التي تعتمد عليه
      if (state.view === 'stats') renderStats();
      else if (state.view === 'surahs') renderSurahs();
    });
    playerPadWatch();
    applyFontSize();
    route();
    renderRepeat();
    (function () {
      var l = store.get('last', null);
      if (l && l.s >= 1 && l.s <= 114 && l.a >= 1) state.pending = { s: l.s, a: l.a };
    })();
    updatePlayer();
    startAdhanWatch();
    /* تسخين قائمة الترجمات والبلدان بعد أول رسم لا معه (البند ٦٠): أول فتح
       لشيت اللغة كان يدفع ثمن الشبكة كاملًا أمام القارئ. */
    (function () {
      var warmUp = function () {
        try { getEditions().catch(function () {}); loadCountries(); } catch (e) {}
      };
      if (window.requestIdleCallback) requestIdleCallback(warmUp, { timeout: 3000 });
      else setTimeout(warmUp, 1200);
    })();

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      var reg = function () {
        // updateViaCache:'none' + an explicit update() means a deploy is picked up on the
        // next launch instead of whenever the browser feels like checking.
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
          .then(function (r) { try { r.update(); } catch (e) {} })
          .catch(function () {});
      };
      if (document.readyState === 'complete') reg();
      else window.addEventListener('load', reg);
    }
  }

  if (window.__QURAN__) {
    boot(window.__QURAN__);
  } else {
    fetch('data/quran-print-1421.json')
      .then(function (r) { return r.json(); })
      .then(boot)
      .catch(function () {
        el.view.innerHTML = '<div class="empty">تعذّر تحميل نص القرآن.<br>أعد فتح التطبيق.</div>';
      });
  }
  /* ============================================================
     Prayer times, qibla, adhan, settings, tajweed
     ============================================================ */

  var KAABA = { lat: 21.4225, lng: 39.8262 };

  var METHODS = [
    { id: 'diyanet', name: 'ديانت تركيا (Diyanet)', fajr: 18, isha: 17,
      tamkin: { fajr: 0, sunrise: -7, dhuhr: 3, asr: 4, maghrib: 7, isha: 0 },
      note: 'مطابق لتقويم ديانت المنشور، باحتياطاته في الشروق والظهر والعصر والمغرب؛ وقد تختلف دقيقة أو دقيقتين عن مسجدك.' },
    { id: 'mwl', name: 'رابطة العالم الإسلامي', fajr: 18, isha: 17 },
    { id: 'egypt', name: 'الهيئة المصرية العامة للمساحة', fajr: 19.5, isha: 17.5 },
    { id: 'makkah', name: 'أم القرى — مكة المكرمة', fajr: 18.5, isha: 90 },
    { id: 'karachi', name: 'جامعة العلوم الإسلامية — كراتشي', fajr: 18, isha: 18 },
    { id: 'isna', name: 'الجمعية الإسلامية لأمريكا الشمالية', fajr: 15, isha: 15 }
  ];

  var CITIES = [
    { name: 'إسطنبول', lat: 41.0082, lng: 28.9784, tz: 'Europe/Istanbul' },
    { name: 'أنقرة', lat: 39.9334, lng: 32.8597, tz: 'Europe/Istanbul' },
    { name: 'إزمير', lat: 38.4237, lng: 27.1428, tz: 'Europe/Istanbul' },
    { name: 'بورصة', lat: 40.1885, lng: 29.0610, tz: 'Europe/Istanbul' },
    { name: 'لولبورغاز', lat: 41.4036, lng: 27.3544, tz: 'Europe/Istanbul' },
    { name: 'القاهرة', lat: 30.0444, lng: 31.2357, tz: 'Africa/Cairo' },
    { name: 'الإسكندرية', lat: 31.2001, lng: 29.9187, tz: 'Africa/Cairo' },
    { name: 'الرياض', lat: 24.7136, lng: 46.6753, tz: 'Asia/Riyadh' },
    { name: 'جدة', lat: 21.4858, lng: 39.1925, tz: 'Asia/Riyadh' },
    { name: 'دبي', lat: 25.2048, lng: 55.2708, tz: 'Asia/Dubai' },
    { name: 'الدوحة', lat: 25.2854, lng: 51.5310, tz: 'Asia/Qatar' },
    { name: 'الكويت', lat: 29.3759, lng: 47.9774, tz: 'Asia/Kuwait' },
    { name: 'عمّان', lat: 31.9454, lng: 35.9284, tz: 'Asia/Amman' },
    { name: 'بيروت', lat: 33.8938, lng: 35.5018, tz: 'Asia/Beirut' },
    { name: 'بغداد', lat: 33.3152, lng: 44.3661, tz: 'Asia/Baghdad' },
    { name: 'الخرطوم', lat: 15.5007, lng: 32.5599, tz: 'Africa/Khartoum' },
    { name: 'الدار البيضاء', lat: 33.5731, lng: -7.5898, tz: 'Africa/Casablanca' },
    { name: 'تونس', lat: 36.8065, lng: 10.1815, tz: 'Africa/Tunis' },
    { name: 'الجزائر', lat: 36.7538, lng: 3.0588, tz: 'Africa/Algiers' },
    { name: 'لندن', lat: 51.5074, lng: -0.1278, tz: 'Europe/London' },
    { name: 'برلين', lat: 52.5200, lng: 13.4050, tz: 'Europe/Berlin' },
    { name: 'موسكو', lat: 55.7558, lng: 37.6173, tz: 'Europe/Moscow' },
    { name: 'باريس', lat: 48.8566, lng: 2.3522, tz: 'Europe/Paris' },
    { name: 'نيويورك', lat: 40.7128, lng: -74.0060, tz: 'America/New_York' }
  ];

  var PRAYER_NAMES = [
    { id: 'fajr', name: 'الفجر' },
    { id: 'sunrise', name: 'الشروق' },
    { id: 'dhuhr', name: 'الظهر' },
    { id: 'asr', name: 'العصر' },
    { id: 'maghrib', name: 'المغرب' },
    { id: 'isha', name: 'العشاء' }
  ];

  /* ---------- astronomy ---------- */

  var rad = function (d) { return d * Math.PI / 180; };
  var deg = function (r) { return r * 180 / Math.PI; };
  var dsin = function (d) { return Math.sin(rad(d)); };
  var dcos = function (d) { return Math.cos(rad(d)); };
  var dtan = function (d) { return Math.tan(rad(d)); };
  var darcsin = function (x) { return deg(Math.asin(x)); };
  var darctan = function (x) { return deg(Math.atan(x)); };
  var darctan2 = function (y, x) { return deg(Math.atan2(y, x)); };
  var fixAngle = function (a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; };
  var fixHour = function (h) { h = h - 24 * Math.floor(h / 24); return h < 0 ? h + 24 : h; };

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100);
    var B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPosition(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
    var eqt = q / 15 - fixHour(RA);
    var decl = darcsin(dsin(e) * dsin(L));
    return { decl: decl, eqt: eqt };
  }

  function hourAngle(angle, lat, decl) {
    var cosH = (dsin(-angle) - dsin(lat) * dsin(decl)) / (dcos(lat) * dcos(decl));
    if (cosH > 1 || cosH < -1) return null;
    return deg(Math.acos(cosH)) / 15;
  }

  // Returns minutes from local midnight for each prayer, or null where the sun
  // never reaches the angle (high latitudes).
  // The clock a city actually lives by, not the phone's. Intl carries the zone
  // rules, so DST and travel are handled without a hardcoded offset.
  function zoneOffset(date, zone) {
    if (!zone) return -date.getTimezoneOffset() / 60;
    try {
      var p = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: zone, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      }).formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
      var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
      return Math.round((asUTC - date.getTime()) / 60000) / 60;
    } catch (e) {
      return -date.getTimezoneOffset() / 60;
    }
  }

  function prayerMinutes(date, lat, lng, methodId, zone) {
    var method = METHODS.filter(function (m) { return m.id === methodId; })[0] || METHODS[0];
    var tz = zoneOffset(date, zone);
    var jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    var noon = fixHour(12 - sunPosition(jd + 0.5).eqt);
    var decl = sunPosition(jd + 0.5).decl;

    var T = function (h) { return h + tz - lng / 15; };
    var at = function (angle, dir) {
      var H = hourAngle(angle, lat, decl);
      return H === null ? null : T(noon + (dir === 'ccw' ? -H : H));
    };
    var asrAngle = -darctan(1 / (1 + dtan(Math.abs(lat - decl))));

    var out = {};
    out.fajr = at(method.fajr, 'ccw');
    out.sunrise = at(0.833, 'ccw');
    out.dhuhr = T(noon) + 1 / 60;               // one minute after true noon
    out.asr = (function () { var H = hourAngle(asrAngle, lat, decl); return H === null ? null : T(noon + H); })();
    out.maghrib = at(0.833, 'cw');
    out.isha = (method.isha === 90)
      ? (out.maghrib === null ? null : out.maghrib + 90 / 60)
      : at(method.isha, 'cw');

    Object.keys(out).forEach(function (k) {
      if (out[k] !== null) out[k] = Math.round(fixHour(out[k]) * 60);
    });
    // a published calendar carries its own precaution minutes (temkin); apply
    // them here so the app shows the calendar's time, not the raw astronomy
    var tk = method.tamkin;
    if (tk) {
      Object.keys(out).forEach(function (k) {
        if (out[k] !== null && tk[k]) out[k] = Math.round(fixHour((out[k] + tk[k]) / 60) * 60);
      });
    }
    return out;
  }

  function qiblaBearing(lat, lng) {
    var dL = rad(KAABA.lng - lng);
    var y = Math.sin(dL);
    var x = dcos(lat) * dtan(KAABA.lat) - dsin(lat) * Math.cos(dL);
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }

  function distanceToKaaba(lat, lng) {
    var R = 6371;
    var dLat = rad(KAABA.lat - lat);
    var dLng = rad(KAABA.lng - lng);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(rad(lat)) * Math.cos(rad(KAABA.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  /* ---------- location ---------- */

  function currentLocation() {
    return state.location || { lat: 41.0082, lng: 28.9784, label: 'إسطنبول', source: 'default' };
  }

  function askLocation(then) {
    if (!navigator.geolocation) { then(false); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      state.location = {
        lat: +pos.coords.latitude.toFixed(4),
        lng: +pos.coords.longitude.toFixed(4),
        label: 'موقعك الحالي',
        source: 'gps'
      };
      store.set('location', state.location);
      then(true);
    }, function () { then(false); }, { timeout: 12000, maximumAge: 600000 });
  }

  function setCity(city) {
    state.location = { lat: city.lat, lng: city.lng, label: city.name, source: 'city', tz: city.tz };
    store.set('location', state.location);
  }

  /* ---------- formatting ---------- */

  function fmtTime(minutes) {
    if (minutes === null || minutes === undefined) return '—';
    var h = Math.floor(minutes / 60) % 24;
    var m = minutes % 60;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    var ampm = h < 12 ? 'ص' : 'م';
    return ar(h12) + ':' + (m < 10 ? '٠' : '') + ar(m) + ' ' + ampm;
  }

  function nowMinutes(zone) {
    var d = new Date();
    if (zone) {
      try {
        var p = {};
        new Intl.DateTimeFormat('en-US', { timeZone: zone, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
          .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
        return (+p.hour % 24) * 60 + (+p.minute) + (+p.second) / 60;
      } catch (e) {}
    }
    return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  }

  function nextPrayer(times, now) {
    var order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    for (var i = 0; i < order.length; i++) {
      var k = order[i];
      if (times[k] !== null && times[k] > now) return { id: k, at: times[k] };
    }
    return { id: 'fajr', at: null, tomorrow: true };
  }

  function countdown(seconds) {
    seconds = Math.max(0, Math.round(seconds));
    var h = Math.floor(seconds / 3600);
    var m = Math.floor((seconds % 3600) / 60);
    var s = seconds % 60;
    var parts = [];
    if (h) parts.push(arCountPhrase(h, 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'));
    if (m) parts.push(arCountPhrase(m, 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'));
    if (s || !parts.length) parts.push(arCountPhrase(s, 'ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية'));
    return parts.join(' و');
  }

  /* ---------- prayer view ---------- */

  var prayerTick = null;

  function renderPrayer() {
    state.view = 'prayer';
    setTab('prayer');
    var loc = currentLocation();
    setTopbar({
      title: 'الصلاة',
      sub: loc.label,
      actions: [{ label: 'القبلة', icon: ICON.compass, onClick: function () { go('#/qibla'); } }]
    });
    el.view.className = '';

    var times = prayerMinutes(new Date(), loc.lat, loc.lng, state.method, loc.tz);
    var np = nextPrayer(times, nowMinutes(loc.tz));
    var tomorrow = np.tomorrow
      ? prayerMinutes(new Date(Date.now() + 864e5), loc.lat, loc.lng, state.method, loc.tz)
      : null;
    var target = np.tomorrow ? tomorrow.fajr : np.at;
    var npName = PRAYER_NAMES.filter(function (p) { return p.id === np.id; })[0].name;

    var html = '<div class="prayer-next">' +
      '<div class="pn-label">الصلاة القادمة</div>' +
      '<div class="pn-name">' + esc(npName) + '</div>' +
      '<div class="pn-time">' + fmtTime(target) + (np.tomorrow ? ' (غدًا)' : '') + '</div>' +
      '<div class="pn-count" id="pn-count"></div>' +
      '</div>';

    html += '<div class="card"><div class="card-head">مواقيت اليوم<span class="card-meta">' +
      esc((METHODS.filter(function (m) { return m.id === state.method; })[0] || METHODS[0]).name) +
      '</span></div><ul class="times">';
    PRAYER_NAMES.forEach(function (p) {
      var isNext = p.id === np.id && !np.tomorrow;
      html += '<li class="' + (isNext ? 'next' : '') + (p.id === 'sunrise' ? ' dim' : '') + '">' +
        '<span class="t-name">' + p.name + '</span><span class="t-time">' + fmtTime(times[p.id]) + '</span></li>';
    });
    html += '</ul></div>';

    html += '<div class="card"><div class="card-head">الأذان لكل صلاة' +
      '<span class="card-meta">' + (state.silenceAll ? 'الإسكات مُفعَّل — الصلوات مقفلة' : 'اضغط الصلاة لتشغيل تنبيهها أو إسكاته') + '</span></div>' +
      '<div class="adh-toggles">' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; }).map(function (p) {
        var on = adhanEnabled(p.id);
        // F427b/c: و«مسكوت» شغال مفيش تغيير يتعمل — فالزر ما يقبلش ضغط أصلًا،
        // وما ينفعش يتغيّر إعداد ثم يمسحه «يعمل» عند الرجوع.
        var lock = !!state.silenceAll;
        return '<button class="adh-toggle' + (on ? ' on' : '') + (lock ? ' is-locked' : '') + '" type="button" data-act="' +
          (on ? 'adhan-off' : 'adhan-on') + '" data-p="' + p.id + '" aria-pressed="' + on + '"' +
          (lock ? ' disabled aria-disabled="true"' : '') + '>' +
          p.name + '</button>';
      }).join('') + '</div>' +
      (state.silenceAll ? '<p class="hint" id="adh-lock-note">التنبيهات مسكوتة — أوقف الإسكات لتغيير الصلوات.</p>' : '') +
      '<div class="row"><span>المؤذن</span><span class="seg">' +
        MUEZZINS.map(function (m) {
          return '<button type="button" data-act="muezzin" data-v="' + m.id + '" aria-pressed="' +
            (state.adhanMuezzin === m.id) + '">' + esc(m.name) + '</button>';
        }).join('') + '</span></div>' +
      '<div class="row" style="margin-top:6px"><span>إسكات كل التنبيهات</span><span class="seg">' +
        '<button type="button" data-act="silence" data-v="1" aria-pressed="' + (!!state.silenceAll) + '">مسكوت</button>' +
        '<button type="button" data-act="silence" data-v="0" aria-pressed="' + (!state.silenceAll) + '">يعمل</button>' +
      '</span></div>' +
      (state.silenceAll ? '<p class="hint" id="silence-note">كل التنبيهات مسكوتة الآن. الرجوع إلى «يعمل» يردّ الإعدادات كما كانت.</p>' : '') +
      (state.silenceAll
        ? '<button class="link-btn" type="button" data-act="test-adhan" disabled aria-disabled="true">التنبيهات مسكوتة — الصوت موقوف</button>'
        : '<button class="link-btn" type="button" data-act="test-adhan">تجربة صوت الأذان</button>') +
      '<p class="hint">التنبيه يعمل والتطبيق مفتوح أو مثبَّت ويعمل في الخلفية. إغلاق التطبيق يوقف الصوت في المتصفح، ' +
      'لأن المتصفحات تمنع الصوت في الخلفية؛ الأذان الذي يرنّ والجهاز مغلق يحتاج نسخة التطبيق من المتجر.</p>' +
      '<button class="link-btn" type="button" data-act="go" data-to="#/settings">إعدادات الموقع والحساب والتنبيهات</button></div>';

    html += '<div class="card"><div class="card-head">جدول الشهر</div>' +
      '<div class="month-wrap"><table class="month"><thead><tr><th>اليوم</th>' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; })
        .map(function (p) { return '<th>' + p.name + '</th>'; }).join('') +
      '</tr></thead><tbody>' + monthRows(loc) + '</tbody></table></div></div>';

    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();

    if (prayerTick) clearInterval(prayerTick);
    var update = function () {
      var node = document.getElementById('pn-count');
      if (!node) { clearInterval(prayerTick); prayerTick = null; return; }
      var now = new Date();
      var nowM = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
      var t = prayerMinutes(now, loc.lat, loc.lng, state.method, loc.tz);
      var n = nextPrayer(t, nowM);
      var at = n.tomorrow ? prayerMinutes(new Date(Date.now() + 864e5), loc.lat, loc.lng, state.method, loc.tz).fajr : n.at;
      if (at === null) { node.textContent = ''; return; }
      var secs = (n.tomorrow ? (1440 - nowM + at) : (at - nowM)) * 60;
      node.textContent = 'بعد ' + countdown(secs);
    };
    update();
    prayerTick = setInterval(update, 1000);
  }

  function monthRows(loc) {
    var rows = '';
    var base = new Date();
    for (var i = 0; i < 30; i++) {
      var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      var t = prayerMinutes(d, loc.lat, loc.lng, state.method, loc.tz);
      var label = ar(d.getDate()) + '/' + ar(d.getMonth() + 1);
      rows += '<tr' + (i === 0 ? ' class="today"' : '') + '><td>' + label + '</td>' +
        ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (k) {
          return '<td>' + fmtTime(t[k]) + '</td>';
        }).join('') + '</tr>';
    }
    return rows;
  }

  /* ---------- qibla view ---------- */

  var heading = null;

  function renderQibla() {
    state.view = 'qibla';
    setTab('prayer');
    var loc = currentLocation();
    setTopbar({
      title: 'القبلة',
      sub: loc.label,
      actions: [{ label: 'تغيير المدينة', icon: ICON.pin, onClick: openCitySheet }]
    });
    el.view.className = '';

    var bearing = qiblaBearing(loc.lat, loc.lng);
    var dist = distanceToKaaba(loc.lat, loc.lng);

    el.view.innerHTML =
      '<p class="hint">القبلة من موقعك على ' + ar(bearing.toFixed(0)) + '° من الشمال، والمسافة إلى الكعبة نحو ' +
      ar(dist.toLocaleString('en-US').replace(/,/g, '٬')) + ' كم.</p>' +
      '<div class="compass-wrap"><div class="compass" id="compass">' +
        '<div class="c-ring"></div>' +
        '<div class="c-mark n">ش</div><div class="c-mark e">ق</div>' +
        '<div class="c-mark s">ج</div><div class="c-mark w">غ</div>' +
        '<div class="c-needle" id="c-needle"><span class="c-arrow"></span></div>' +
        '<div class="c-kaaba">🕋</div>' +
      '</div></div>' +
      '<div class="qibla-fig"><span id="q-deg">' + ar(bearing.toFixed(0)) + '°</span></div>' +
      '<p class="hint" id="q-note">وجّه أعلى الشاشة إلى الشمال، ثم اتّبع السهم. ' +
      'إذا كان هاتفك يدعم البوصلة فسيدور السهم تلقائيًا مع حركتك.</p>' +
      '<div class="card"><div class="card-head">الموقع المستخدم</div>' +
        '<p class="hint">' + esc(loc.label) + ' · ' + ar(loc.lat.toFixed(3)) + '، ' + ar(loc.lng.toFixed(3)) + '</p>' +
        '<button class="link-btn" type="button" data-act="gps">استخدام موقعي الحالي</button>' +
        '<button class="link-btn" type="button" data-act="city">اختيار مدينة يدويًا</button>' +
      '</div>';

    paintCompass(bearing);
    startCompass(bearing);
  }

  function paintCompass(bearing) {
    var needle = document.getElementById('c-needle');
    if (!needle) return;
    var rot = heading === null ? bearing : bearing - heading;
    needle.style.transform = 'rotate(' + rot + 'deg)';
  }

  var compassHandler = null;
  function startCompass(bearing) {
    stopCompass();
    if (!window.DeviceOrientationEvent) return;
    compassHandler = function (e) {
      var h = null;
      if (typeof e.webkitCompassHeading === 'number') h = e.webkitCompassHeading;
      else if (typeof e.alpha === 'number') h = 360 - e.alpha;
      if (h === null) return;
      heading = h;
      paintCompass(bearing);
    };
    window.addEventListener('deviceorientationabsolute', compassHandler, true);
    window.addEventListener('deviceorientation', compassHandler, true);
  }
  function stopCompass() {
    if (compassHandler) {
      window.removeEventListener('deviceorientationabsolute', compassHandler, true);
      window.removeEventListener('deviceorientation', compassHandler, true);
      compassHandler = null;
    }
  }

  function openCitySheet() {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet sheet-tall" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div><div class="sheet-title">اختر المدينة</div>' +
      '<div class="edition-scroll">' + CITIES.map(function (c, i) {
        return '<button class="ed-row" type="button" data-city="' + i + '">' + esc(c.name) + '</button>';
      }).join('') + '</div></div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) {
      if (e.target === back) { back.remove(); return; }
      var b = e.target.closest('[data-city]');
      if (!b) return;
      setCity(CITIES[+b.dataset.city]);
      back.remove();
      renderQibla();
    });
  }

  /* ---------- adhan ---------- */

  var adhanTimer = null;
  var firedToday = {};

  function adhanEnabled(prayer) {
    var a = state.adhan[prayer];
    return !!(a && a.on);
  }

  function chime() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var notes = [523.25, 659.25, 783.99];
      notes.forEach(function (f, i) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        o.connect(g);
        g.connect(ctx.destination);
        var t0 = ctx.currentTime + i * 0.45;
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.22, t0 + 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 1.4);
        o.start(t0);
        o.stop(t0 + 1.5);
      });
      setTimeout(function () { try { ctx.close(); } catch (e) {} }, 3000);
    } catch (e) {}
  }

  // Two recordings, both free, both credited in About.
  var MUEZZINS = [
    { id: 'mecca', name: 'أذان الحرم المكي', file: 'audio/adhan.mp3' },
    { id: 'open', name: 'أذان مسجَّل', file: 'adhan-2.mp3' }
  ];
  function muezzinFile() {
    var m = MUEZZINS.filter(function (x) { return x.id === state.adhanMuezzin; })[0] || MUEZZINS[0];
    return window.__ADHAN__ || m.file;
  }

  var adhanAudio = null;
  function playAdhanSound(kind) {
    if (kind === 'adhan') {
      try {
        var src = muezzinFile();
        if (!adhanAudio) { adhanAudio = new Audio(src); adhanAudio.preload = 'auto'; }
        adhanAudio.currentTime = 0;
        var pr = adhanAudio.play();
        if (pr && pr.catch) pr.catch(function () { chime(); });
      } catch (e) { chime(); }
      return;
    }
    if (kind === 'vibrate') {
      if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
      return;
    }
    chime();
  }

  function startAdhanWatch() {
    if (adhanTimer) clearInterval(adhanTimer);
    adhanTimer = setInterval(function () {
      var loc = currentLocation();
      var now = new Date();
      var nowM = nowMinutes(loc.tz);
      var t = prayerMinutes(now, loc.lat, loc.lng, state.method, loc.tz);
      var key = now.toDateString();
      ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (p) {
        if (t[p] === null) return;
        var id = key + ':' + p;
        if (firedToday[id]) return;
        var diff = nowM - t[p];
        if (diff >= 0 && diff < 1) {
          firedToday[id] = true;
          if (!adhanEnabled(p)) return;
          var sound = (state.adhan[p] && state.adhan[p].sound) || 'chime';
          var name = PRAYER_NAMES.filter(function (x) { return x.id === p; })[0].name;
          playAdhanSound(sound);
          if ('Notification' in window && Notification.permission === 'granted') {
            try {
              new Notification('حان الآن وقت صلاة ' + name, {
                body: 'المصحف — مواقيت ' + currentLocation().label,
                icon: (window.__ICONS && window.__ICONS['192']) || 'icons/icon-192.png',
                tag: 'adhan-' + id
              });
            } catch (e) {}
          }
        }
      });
    }, 20000);
  }

  /* ---------- settings view ---------- */

  function fmtSize(b) {
    if (!b) return '٠';
    if (b < 1024 * 1024) return ar(Math.max(1, Math.round(b / 1024))) + ' ك.ب';
    return ar((b / (1024 * 1024)).toFixed(1)) + ' م.ب';
  }
  function fillDevicePanel() {
    var box = document.getElementById('device-panel');
    if (!box) return;
    if (typeof caches === 'undefined') { box.innerHTML = '<p class="hint">هذا المتصفح لا يخزّن نصًا على الجهاز.</p>'; return; }
    // The names come from the editions list, and this screen can be opened
    // without ever visiting the translation screen, so ask for it here rather
    // than print an identifier because the list happened to be empty.
    getEditions().catch(function () { return null; }).then(function () {
      return caches.open(TEXT_CACHE);
    }).then(function (c) {
      return c.keys().then(function (reqs) {
        var groups = {}, order = [];
        return reqs.reduce(function (p, req) {
          return p.then(function () {
            var key = '';
            try { key = decodeURIComponent(req.url.split('/__text/')[1] || ''); } catch (e) { key = ''; }
            // Only the reading packs belong on this list: surah-<kind>-<id>-<s>
            // and <kind>-<id>-<s>-<a>. Anything else in the cache is
            // bookkeeping (the editions list itself), not text he stored to read.
            var m = key.match(/^(?:surah-)?(tafsir|trans)-(.+?)-(\d+)(?:-\d+)?$/);
            if (!m) return null;
            var kind = m[1], id = m[2], sn = m[3];
            var gk = kind + '|' + id;
            if (!groups[gk]) { groups[gk] = { kind: kind, id: id, bytes: 0, surahs: {} }; order.push(gk); }
            var g = groups[gk];
            return c.match(req).then(function (res) { return res ? res.clone().blob() : null; })
              .then(function (b) {
                g.bytes += b ? b.size : 0;
                g.surahs[sn] = 1;
              }).catch(function () {});
          });
        }, Promise.resolve()).then(function () {
          var keys = order.filter(function (k) { return Object.keys(groups[k].surahs).length > 0; });
          if (!keys.length) {
            box.innerHTML = '<p class="hint">لا شيء محفوظ بعد. الترجمة والتفسير يُخزَّنان تلقائيًا عند أول قراءة، وتبقى أسبوعًا ثم تُحذف.</p>';
            return;
          }
          // The total is the sum of the rows printed under it, so the two can
          // never tell him different things.
          var total = 0;
          keys.forEach(function (k) { total += groups[k].bytes; });
          var out = '';
          keys.sort().forEach(function (k) {
            var g = groups[k];
            var n = Object.keys(g.surahs).length;
            var name = g.kind === 'tafsir' ? tafsirLabel(g.id) : translationLabel(g.id);
            var label = (g.kind === 'tafsir' ? 'تفسير · ' : 'ترجمة · ') + name;
            out += '<div class="row"><span>' + esc(label) + '</span>' +
              '<span class="row-sub">' + arCountPhrase(n, 'سورة واحدة', 'سورتان', 'سور', 'سورة') + ' · ' + fmtSize(g.bytes) + '</span></div>';
          });
          out += '<div class="row"><span>المجموع</span><span class="row-sub">' + fmtSize(total) + '</span></div>';
          box.innerHTML = out;
        });
      });
    }).catch(function () {
      box.innerHTML = '<p class="hint">تعذّر حساب المخزَّن على هذا الجهاز.</p>';
    });
  }

  function clearDeviceText() {
    if (typeof caches === 'undefined') return;
    surahMem = {};
    caches.delete(TEXT_CACHE).then(function () { renderSettings(); }).catch(function () { renderSettings(); });
  }

  function renderSettings() {
    state.view = 'settings';
    setTab('settings');
    setTopbar({ title: 'الإعدادات' });
    el.view.className = '';
    var loc = currentLocation();

    var html = '';

    var kh = khatmaState();
    html += '<div class="card"><div class="card-head">الختمة</div>' +
      (kh
        ? '<div class="row"><span>يوم ' + ar(Math.max(1, khatmaDayNo(kh))) + ' من ' + ar(kh.days) + '</span>' +
          '<span class="row-sub">صفحة ' + ar(Math.min(PAGES_TOTAL, kh.page)) + ' من ' + ar(PAGES_TOTAL) + '</span></div>'
        : '<p class="hint">ورد يومي يقسّم المصحف على مدة تختارها، ويُحفظ على جهازك وحده.</p>') +
      '<button class="link-btn" type="button" data-act="go" data-to="#/khatma">' +
      (kh ? 'فتح الختمة' : 'ابدأ ختمة') + '</button></div>';

    html += '<div class="card"><div class="card-head">ما على جهازك</div>' +
      '<div id="device-panel"><p class="hint">جارٍ حساب ما خُزّن من ترجمة وتفسير…</p></div>' +
      '<button class="link-btn" type="button" data-act="dev-clear">حذف النص المخزَّن من الجهاز</button></div>';

    html += '<div class="card"><div class="card-head">الموقع</div>' +
      '<div class="row"><span>' + esc(loc.label) + '</span>' +
      '<span class="row-sub">' + ar(loc.lat.toFixed(3)) + '، ' + ar(loc.lng.toFixed(3)) + '</span></div>' +
      '<button class="link-btn" type="button" data-act="gps">استخدام موقعي الحالي</button>' +
      '<button class="link-btn" type="button" data-act="city">اختيار مدينة يدويًا</button></div>';

    html += '<div class="card"><div class="card-head">طريقة حساب المواقيت</div>' +
      METHODS.map(function (m) {
        return '<button class="radio-row" type="button" role="radio" aria-checked="' + (m.id === state.method) +
          '" data-act="method" data-id="' + m.id + '"><span class="tick">' + ICON.tick + '</span>' +
          '<span>' + esc(m.name) + '</span></button>';
      }).join('') +
      '<p class="hint" style="margin-top:8px">الافتراضي ديانت تركيا لأنك في إسطنبول، وهي الجهة الرسمية هناك. ' + esc((METHODS.filter(function (m) { return m.id === state.method; })[0] || {}).note || '') + '</p></div>';

    html += '<div class="card"><div class="card-head">الأذان</div>' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; }).map(function (p) {
        var a = state.adhan[p.id] || { on: false, sound: 'chime' };
        return '<div class="row adhan-row"><span>' + p.name + '</span>' +
          '<span class="seg">' +
          '<button type="button" data-act="adhan-on" data-p="' + p.id + '" aria-pressed="' + (a.on) + '">تنبيه</button>' +
          '<button type="button" data-act="adhan-off" data-p="' + p.id + '" aria-pressed="' + (!a.on) + '">صامت</button>' +
          '</span></div>';
      }).join('') +
      '<div class="row"><span>نوع التنبيه</span><span class="seg">' +
        '<button type="button" data-act="sound" data-v="chime" aria-pressed="' + (state.adhanSound === 'chime') + '">رنة</button>' +
        '<button type="button" data-act="sound" data-v="vibrate" aria-pressed="' + (state.adhanSound === 'vibrate') + '">اهتزاز</button>' +
        '<button type="button" data-act="sound" data-v="adhan" aria-pressed="' + (state.adhanSound === 'adhan') + '">أذان</button>' +
      '</span></div>' +
      '<div class="row"><span>المؤذن</span><span class="seg">' +
        MUEZZINS.map(function (m) {
          return '<button type="button" data-act="muezzin" data-v="' + m.id + '" aria-pressed="' +
            (state.adhanMuezzin === m.id) + '">' + esc(m.name) + '</button>';
        }).join('') + '</span></div>' +
      '<button class="link-btn" type="button" data-act="notify">السماح بالتنبيهات</button>' +
      '<p class="hint" style="margin-top:8px">' +
      (('Notification' in window) && Notification.permission === 'granted'
        ? 'التنبيهات مسموحة. تعمل والتطبيق مفتوح أو مثبَّت ويعمل في الخلفية.'
        : 'التنبيهات غير مسموحة بعد. في المتصفح يعمل التنبيه فقط والتطبيق مفتوح أو مثبَّت ويعمل؛ ' +
          'الأذان في الخلفية يحتاج نسخة المتجر.') +
      '</p></div>';

    html += '<div class="card"><div class="card-head">القراءة</div>' +
      '<div class="row"><span>وضع القراءة</span><span class="seg">' +
        '<button type="button" data-act="mode" data-v="mushaf" aria-pressed="' + (state.mode === 'mushaf') + '">صفحة مصحف</button>' +
        '<button type="button" data-act="mode" data-v="verses" aria-pressed="' + (state.mode === 'verses') + '">آية آية</button>' +
      '</span></div>' +
      '<div class="row"><span>حجم خط الآيات</span><span class="seg">' +
        [0, 1, 2, 3].map(function (i) {
          return '<button type="button" data-act="font" data-i="' + i + '" aria-pressed="' +
            (state.fontSize === i) + '">' + ['أ', 'أ+', 'أ++', 'أ+++'][i] + '</button>';
        }).join('') + '</span></div>' +
      '<div class="row"><span>المظهر</span><span class="seg">' +
        '<button type="button" data-act="theme" data-v="light" aria-pressed="' + (state.theme === 'light') + '">نهاري</button>' +
        '<button type="button" data-act="theme" data-v="dark" aria-pressed="' + (state.theme === 'dark') + '">ليلي</button>' +
      '</span></div></div>';

    html += '<div class="card"><div class="card-head">العلامات والنسخ الاحتياطي</div>' +
      '<p class="hint">العلامات وآخر موضع قراءة محفوظة على جهازك وحده. لا يوجد حساب ولا مزامنة سحابية، ' +
      'لأن ذلك يحتاج حسابًا وتتبّعًا، وقد وعدناك بلا حساب ولا تتبع. يمكنك تصديرها في ملف واستعادتها.</p>' +
      '<button class="link-btn" type="button" data-act="export">تصدير العلامات والموضع</button>' +
      '<button class="link-btn" type="button" data-act="import">استعادة من ملف</button>' +
      '<input type="file" id="import-file" accept="application/json,.json" style="display:none"></div>';

    html += '<div class="card"><div class="card-head">التطبيق</div>' +
      (isStandalone()
        ? '<p class="hint">التطبيق مثبَّت على هذا الجهاز.</p>'
        : (deferredInstall
          ? '<button class="install-btn" type="button" data-act="install">تثبيت التطبيق</button>'
          : '<p class="hint">من كروم: قائمة النقاط الثلاث ← «تثبيت التطبيق».</p>')) +
      '<button class="link-btn" type="button" data-act="go" data-to="#/about">عن التطبيق والمصادر</button></div>';

    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    fillDevicePanel();

    var input = document.getElementById('import-file');
    if (input) input.addEventListener('change', doImport);
  }

  function exportData() {
    var payload = {
      app: 'quran', version: 1, exportedAt: new Date().toISOString(),
      marks: state.marks, last: store.get('last', null),
      settings: {
        reciter: state.reciter, fontSize: state.fontSize, theme: state.theme,
        tafsir: state.tafsir, trans: state.trans, tajweed: state.tajweed,
        method: state.method, location: state.location, adhan: state.adhan
      }
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'quran-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }

  function doImport(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var d = JSON.parse(reader.result);
        if (!d || d.app !== 'quran') throw new Error('bad file');
        if (Array.isArray(d.marks)) {
          var seen = {};
          state.marks.forEach(function (m) { seen[m.s + ':' + m.a] = 1; });
          d.marks.forEach(function (m) {
            if (m && m.s >= 1 && m.s <= 114 && m.a >= 1 && !seen[m.s + ':' + m.a]) {
              state.marks.push({ s: m.s, a: m.a, t: m.t || Date.now() });
              seen[m.s + ':' + m.a] = 1;
            }
          });
          store.set('marks', state.marks);
        }
        if (d.last && d.last.s >= 1 && d.last.s <= 114) store.set('last', d.last);
        if (d.settings) {
          if (d.settings.reciter) { state.reciter = d.settings.reciter; store.set('reciter', state.reciter); }
          if (typeof d.settings.fontSize === 'number') { state.fontSize = d.settings.fontSize; store.set('fontSize', state.fontSize); applyFontSize(); }
          if (d.settings.theme) { state.theme = d.settings.theme; store.set('theme', state.theme); applyTheme(); }
          if (d.settings.method) { state.method = d.settings.method; store.set('method', state.method); }
          if (d.settings.location) { state.location = d.settings.location; store.set('location', state.location); }
          if (d.settings.tajweed) { state.tajweed = true; store.set('tajweed', true); }
        }
        alert('تمت الاستعادة: ' + arCountPhrase(state.marks.length, 'علامة واحدة', 'علامتان', 'علامات', 'علامة') + '.');
        renderSettings();
      } catch (err) {
        alert('الملف غير صالح.');
      }
    };
    reader.readAsText(file);
  }

  /* ---------- tajweed ---------- */

  /* ٢ يناير: مسار بيانات التلوين أُخرج من المستودع العام والتلوين مسقوط بطلب المالك.
     الدالة باقية كوصلة فارغة حتى لا ينكسر أي نداء قديم، وبلا أي طلب شبكة. */
  function loadTafkhim(then) { if (typeof then === 'function') { /* لا شيء */ } }

  /* ٢ يناير: مسار بيانات التلوين أُخرج من المستودع العام والتلوين مسقوط بطلب المالك.
     الدالة باقية كوصلة فارغة حتى لا ينكسر أي نداء قديم، وبلا أي طلب شبكة. */
  function loadTajweed(then) { if (typeof then === 'function') { /* لا شيء */ } }

  // Conventional teaching-mushaf palette. Keyed by the rule classes the source
  // carries, so the colours follow the printed scheme rather than the API's.
  // صفوف لوحة المرجع الثمانية ← عائلات الأصناف في التنسيق
  var REF_FAMILY = ['lazim', 'wajib', 'jais', 'tabii', 'idgham', 'ikhfa', 'tafkhim', 'qalqalah'];

  var CLASS_STYLE = {
    madda_necessary: ['lazim', 6],      // مد لازم — بنفسجي
    madda_permissible: ['jais', 0],     // مد جائز — أخضر
    madda_obligatory: ['wajib', 0],     // مد واجب — برتقالي
    madda_normal: ['tabii', 2],         // مد طبيعي — أصفر
    ikhafa: ['ikhfa', 2],
    ikhafa_shafawi: ['ikhfa', 2],
    ghunnah: ['ikhfa', 2],              // الغنة تُلوَّن مع الإخفاء بالأزرق
    idgham_ghunnah: ['idgham', 2],
    idgham_wo_ghunnah: ['idgham', 0],
    idgham_shafawi: ['idgham', 0],
    idgham_mutajanisayn: ['idgham', 0],
    idgham_mutaqaribayn: ['idgham', 0],
    ham_wasl: ['silent', 0],
    laam_shamsiyah: ['silent', 0],
    slnt: ['silent', 0],
    qalaqah: ['qalqalah', 0],
    iqlab: ['ikhfa', 2]          // الإقلاب يُلوَّن بلون الإخفاء كما في المصاحف المعلّمة
  };

  function loadPages(then) {
    if (state.pages) { if (then) then(); return; }
    var pr = window.__PAGES__ ? Promise.resolve(window.__PAGES__)
      : fetch('data/pages.json').then(function (r) { return r.json(); });
    pr.then(function (d) { state.pages = d.pages || d; if (then) then(); })
      .catch(function () { state.pages = {}; });
  }

  /* ---------- printed page mode ----------
     Page, line and word positions come from the KFGQPC V2 (1421H) Madani
     layout (data/mushaf-v1421j.json -> data/pages.json), so the 15 printed
     lines are reproduced instead of re-wrapped by the browser. */

  var BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
  var JUZ_AR = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع',
    'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر',
    'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر', 'العشرون',
    'الحادي والعشرون', 'الثاني والعشرون', 'الثالث والعشرون', 'الرابع والعشرون',
    'الخامس والعشرون', 'السادس والعشرون', 'السابع والعشرون', 'الثامن والعشرون',
    'التاسع والعشرون', 'الثلاثون'];

  function loadMushaf(then) {
    if (state.mushaf) { if (then) then(); return; }
    var p = window.__MUSHAF__ ? Promise.resolve(window.__MUSHAF__)
      : fetch('data/mushaf-v1421j.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.mushaf = d; if (then) then(); })
      .catch(function () { state.mushaf = null; });
  }

  // Ornaments drawn once as SVG symbols and reused: the rosette medallion,
  // the arabesque border tile and the surah-band cartouche. Same shapes on
  // every page, no per-line redrawing.
  function qcfStyle() {
    return '<style>' +
      '.m-qcf .m-ln{display:flex;align-items:center;justify-content:space-between;direction:rtl;white-space:nowrap}' +
      '.m-qcf .m-ln.m-band,.m-qcf .m-ln.m-bas{justify-content:center}' +
      '.m-qcf .q{display:inline-block}' +
      '.m-qcf .m-ln,.m-qcf .m-ln *{-webkit-user-select:none;user-select:none}' +
      '.u-ln{position:absolute;pointer-events:none;overflow:hidden;white-space:nowrap;direction:rtl;color:transparent}' +
      '.u-ln .u{position:absolute;top:0;height:100%;overflow:hidden;white-space:pre;color:transparent;pointer-events:auto;-webkit-user-select:text;user-select:text}' +
      '.qcf-note{margin:18px 14px;padding:14px 16px;border:1px solid #b8860b;border-radius:10px;' +
        'background:var(--note-bg,#fffdf6);color:var(--note-ink,#3a2f14);font-size:16px;line-height:1.7;text-align:center}' +
      '.qcf-err{border-color:#b3261e;background:#fdecea;color:#7f1d1d;text-align:right}' +
      '</style>';
  }

  function pageDefs() {
    return '<svg class="m-defs" aria-hidden="true" focusable="false"><defs>' +
      '<symbol id="m-rose" viewBox="0 0 40 40"><path d="M20.00 0.80L21.22 1.32L22.27 2.75L23.04 4.70L23.57 6.67L24.01 8.18L24.59 8.91L25.52 8.80L26.90 8.05L28.67 7.03L30.59 6.20L32.34 5.93L33.58 6.42L34.07 7.66L33.80 9.41L32.97 11.33L31.95 13.10L31.20 14.48L31.09 15.41L31.82 15.99L33.33 16.43L35.30 16.96L37.25 17.73L38.68 18.78L39.20 20.00L38.68 21.22L37.25 22.27L35.30 23.04L33.33 23.57L31.82 24.01L31.09 24.59L31.20 25.52L31.95 26.90L32.97 28.67L33.80 30.59L34.07 32.34L33.58 33.58L32.34 34.07L30.59 33.80L28.67 32.97L26.90 31.95L25.52 31.20L24.59 31.09L24.01 31.82L23.57 33.33L23.04 35.30L22.27 37.25L21.22 38.68L20.00 39.20L18.78 38.68L17.73 37.25L16.96 35.30L16.43 33.33L15.99 31.82L15.41 31.09L14.48 31.20L13.10 31.95L11.33 32.97L9.41 33.80L7.66 34.07L6.42 33.58L5.93 32.34L6.20 30.59L7.03 28.67L8.05 26.90L8.80 25.52L8.91 24.59L8.18 24.01L6.67 23.57L4.70 23.04L2.75 22.27L1.32 21.22L0.80 20.00L1.32 18.78L2.75 17.73L4.70 16.96L6.67 16.43L8.18 15.99L8.91 15.41L8.80 14.48L8.05 13.10L7.03 11.33L6.20 9.41L5.93 7.66L6.42 6.42L7.66 5.93L9.41 6.20L11.33 7.03L13.10 8.05L14.48 8.80L15.41 8.91L15.99 8.18L16.43 6.67L16.96 4.70L17.73 2.75L18.78 1.32Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><circle cx="20" cy="20" r="9.2" fill="none" stroke="currentColor" stroke-width="0.8"/></symbol>' +
      '<pattern id="m-arab" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11C4 11 5 7 11 7C17 7 18 11 22 11" fill="none" stroke="rgba(224,192,120,.75)" stroke-width="0.85"/><path d="M0 11C4 11 5 15 11 15C17 15 18 11 22 11" fill="none" stroke="rgba(224,192,120,.75)" stroke-width="0.85"/><path d="M11 0C11 4 15 5 15 11C15 17 11 18 11 22" fill="none" stroke="rgba(224,192,120,.45)" stroke-width="0.7"/><path d="M11 0C11 4 7 5 7 11C7 17 11 18 11 22" fill="none" stroke="rgba(224,192,120,.45)" stroke-width="0.7"/><circle cx="11" cy="11" r="1.5" fill="none" stroke="rgba(240,214,150,.7)" stroke-width="0.7"/><circle cx="0" cy="0" r="1.1" fill="rgba(240,214,150,.55)"/><circle cx="22" cy="22" r="1.1" fill="rgba(240,214,150,.55)"/></pattern>' +
      '<symbol id="m-kaaba" viewBox="0 0 24 24">' +
        '<path d="M5.6 8.4h12.8v11H5.6z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M5.6 11.4h12.8" fill="none" stroke="currentColor" stroke-width="1.05"/>' +
        '<path d="M13.1 13.9h3.5v5.5h-3.5z" fill="none" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round"/>' +
      '</symbol>' +
      '<symbol id="m-dome" viewBox="0 0 24 24">' +
        '<path d="M4.4 19.7h15.2" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>' +
        '<path d="M6.9 19.7v-5.1a5.1 5.1 0 0 1 10.2 0v5.1" fill="rgba(29,143,72,.12)" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>' +
        '<path d="M12 9.5V7.7" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>' +
        '<circle cx="12" cy="6.4" r="1.05" fill="none" stroke="currentColor" stroke-width="1.05"/>' +
      '</symbol>' +
      '<symbol id="m-corner" viewBox="0 0 60 60"><path d="M3 57C3 32 14 14 36 8C27 21 25 31 25 43C25 50 27 54 31 57Z" fill="none" stroke="rgba(224,192,120,.8)" stroke-width="1.1"/><path d="M9 57C9 38 18 22 36 14" fill="none" stroke="rgba(224,192,120,.5)" stroke-width="0.7"/><circle cx="15" cy="45" r="1.9" fill="none" stroke="rgba(240,214,150,.7)" stroke-width="0.7"/></symbol>' +
    '</defs></svg>';
  }

  // دائرة المطبوع: حلقة رقيقة والرقم داخلها، بلا زخرفة
  /* 363: الطبق صار مدخلًا ثانيًا لورقة الآية.
     كان aria-hidden وعنصرًا ساكنًا: دُسّة عليه في وضع الصفحة لا تفعل شيئًا
     (قياس: ١٠ من ١٠ لا شيء)، لأن أباه .m-ln يحمل data-s بلا data-a. الرقم
     المكتوب داخل الطبق هو رقم الآية نفسه، فنقرأه منه بدل أن نخمّنه.
     زرّ حقيقي بلافتة تقول ما يفعله، ويعمل بلوحة المفاتيح. */
  function medallion(n) {
    return '<span class="m-end" role="button" tabindex="0" aria-label="افتح الآية رقم ' + ar(n) + '"><b>' + ar(n) + '</b></span>';
  }

  // one HTML string per word of the verse, tajweed colouring kept inside words
  // one HTML string per word of the verse: tajweed colour classes and tafkhim
  // merged per character, so a letter carries at most one colour, as in print.
  function verseWords(s, a) {
    var text = surah(s).verses[a - 1];
    var toks = text.split(' ');
    var flags = (state.tfData && state.tfData[s + ':' + a]) || '';
    var cls = null;
    if (state.tajweed && state.tjData) {
      // المقاطع محسوبة على مواضع الحروف في نصّ الآية نفسه (بالمسافات)،
      // ومصنّفة على صفوف لوحة المرجع الثمانية.
      var runs = state.tjData.verses[s + ':' + a];
      if (runs) {
        var arr2 = new Array(text.length);
        runs.forEach(function (r) {
          var fam = REF_FAMILY[r[2]];
          for (var k = r[0]; k < r[1] && k < arr2.length; k++) arr2[k] = fam;
        });
        cls = arr2;
      }
    }
    var out = [], g = 0, off = 0;   // g: char index with spaces removed; off: index in the verse text
    toks.forEach(function (tok) {
      var html = '', buf = '', cur = null;
      for (var j = 0; j < tok.length; j++, g++) {
        var c = cls ? (cls[off + j] || '') : '';
        // يُقسَّم الحرف عن جاره ليحمل .tf حين يكون مفخّمًا.
        // التفخيم يُعرض دائمًا: المفتاح يذكره، فلا يجوز أن تخلو الصفحة منه.
        var tf = false;   // التفخيم صار صنفًا من أصناف الكوربس، لا قناعًا منفصلًا
        var key = (c || '') + (tf ? '|tf' : '');
        if (key !== cur) {
          if (buf) html += wrap(buf, cur);
          buf = ''; cur = key;
        }
        buf += tok[j];
      }
      if (buf) html += wrap(buf, cur);
      out.push(html);
      off += tok.length + 1;
    });
    return out;
  }

  function wrap(txt, key) {
    if (!key) return esc(txt);
    var parts = key.split('|');
    var klass = 'tj' + (parts[0] ? ' f-' + parts[0] : '') + (parts[1] ? ' tf' : '');
    return '<span class="' + klass + '">' + esc(txt) + '</span>';
  }

  // the first surah printed on a page, so play and the header follow the page on screen
  // علامة السطر: الحافظ يتذكر السطر لا رقم الآية. العلامة لون خفيف على
  // السطر وحده، ولا تمسّ هندسة الصفحة ولا تُحرّك كلمة.
  function lineMark() { return store.get('linemark', null); }
  /* علامة السطر: تُحفظ في الجهاز، وتعمل في صفحة المطبوع حيث للسطر وجود.
     وإن لم يكن للآية سطرٌ في الصفحة المعروضة (وضع «آية آية» مثلًا) لا نصمت:
     نحسب رقم السطر من خريطة المصحف نفسها، وإن تعذّر نقول ذلك للقارئ. */
  function markLineOfAyah(s, a) {
    var pg = state.page || pageOfAyah(s, a);
    if (!pg) return 'nosheet';
    var node = document.getElementById('a' + a);
    var line = node && node.closest ? node.closest('.m-ln') : null;
    var idx = -1;
    if (line && line.parentNode) {
      idx = Array.prototype.indexOf.call(line.parentNode.querySelectorAll('.m-ln'), line);
    } else {
      var hd = state.mushaf && state.mushaf[pg];
      if (hd && hd.l) {
        for (var i = 0; i < hd.l.length; i++) {
          var ln = hd.l[i]; if (!ln) continue;
          for (var j = 0; j < ln.length; j++) {
            var r = ln[j]; if (!r || !r.length) continue;
            if (typeof r[0] === 'number' && r[0] === s && r[1] === a) { idx = i; break; }
          }
          if (idx >= 0) break;
        }
      }
    }
    if (idx < 0) return 'nosheet';
    store.set('linemark', { p: pg, i: idx });
    applyLineMark();
    return 'ok';
  }
  function applyLineMark() {
    var m = lineMark();
    if (!m) return;
    var lines = document.querySelectorAll('.pg-wrap .m-lines .m-ln');
    if (!lines.length) return;
    Array.prototype.forEach.call(lines, function (l) { l.style.background = ''; });
    if (m.p !== state.page) return;
    var l = lines[m.i];
    if (!l) return;
    l.style.background = 'rgba(184,134,11,.13)';
    l.style.borderRadius = '3px';
  }

  // صفحة الآية: تُبنى مرة واحدة من بيانات المصحف، مفتاحها «سورة:آية».
  var _ayahPage = null;
  function pageOfAyah(s, a) {
    if (!state.mushaf) return 0;
    if (!_ayahPage) {
      _ayahPage = {};
      Object.keys(state.mushaf).forEach(function (k) {
        var pn = parseInt(k, 10);
        if (!(pn >= 1)) return;
        var pg = state.mushaf[k];
        if (!pg || !pg.l) return;
        pg.l.forEach(function (line) {
          if (!line || !line.length) return;
          line.forEach(function (run) {
            if (!run || typeof run[0] !== 'number') return;
            var key = run[0] + ':' + run[1];
            if (!_ayahPage[key]) _ayahPage[key] = pn;
          });
        });
      });
    }
    return _ayahPage[s + ':' + a] || 0;
  }

  // يُمرّر الصفحة إلى الآية ويُضيء رقمها إضاءة عابرة. لا يغيّر هندسة الصفحة:
  // تمرير فقط وظلّ على دائرة الرقم، ثم يُرفع.
  var _jumpA = 0;
  function jumpToAyah(m) {
    try {
    _jumpA = m;
    var tries = 0;
    // على صفحة المطبوع: الآية <span class="ayah" id="aN"> وكلماتها <span class="q">
    // ودائرة رقمها <span class="q q-med">. وفي القارئ العادي: .m-end b و.w.
    // الفنّان: ننتظر حتى تُرسم الصفحة فعلًا، ثم نُضيء كلمات الآية نفسها.
    (function look() {
      if (_jumpA !== m) return;
      var node = document.querySelector('[id="a' + m + '"]');
      if (!node) { if (++tries < 80) setTimeout(look, 120); return; }
      var anchor = node.querySelector('.q') || node.querySelector('.w') || node;
      try { anchor.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { try { anchor.scrollIntoView(); } catch (e2) {} }
      var medOf = function () {
        var nd = document.querySelector('[id="a' + m + '"]');
        if (!nd) return null;
        return nd.querySelector('.q-med') || nd.querySelector('.num') || null;
      };
      // الإضاءة تزول فورًا إذا لمس القارئ الصفحة أو قلبها: لا شيء يبقى متوهّجًا خلفه
      var cleared = false;
      function clearLit() {
        if (cleared) return; cleared = true;
        var nd0 = document.querySelector('[id="a' + m + '"]');
        if (nd0) {
          var w0 = nd0.querySelectorAll('.q, .w');
          for (var q0 = 0; q0 < w0.length; q0++) { w0[q0].style.background = ''; }
          var m0 = nd0.querySelector('.q-med') || nd0.querySelector('.num');
          if (m0) m0.style.boxShadow = '';
        }
      }
      ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) {
        window.addEventListener(ev, clearLit, { once: true, passive: true, capture: true });
      });
      window.__clearJumpLit = clearLit;
      (function relight(k) {
        if (cleared) return;
        var nd = document.querySelector('[id="a' + m + '"]');
        if (nd) {
          var ws = nd.querySelectorAll('.q, .w');
          for (var i = 0; i < ws.length; i++) {
            if (ws[i].classList.contains('q-med')) continue;
            ws[i].style.background = 'rgba(200,162,76,.26)';
          }
          var mm = medOf();
          if (mm) { mm.style.boxShadow = '0 0 0 2px rgba(184,134,11,.55)'; mm.style.borderRadius = '50%'; }
        }
        if (k < 8) setTimeout(function () { relight(k + 1); }, 350);
        else setTimeout(clearLit, 1600);
      })(0);
    })();
    } catch (e) {}
  }

  // رقاقة «رابط الآية»: صفحة ورقم آية فقط، ولا شيء آخر في الرابط.
  function openLinkChip(btn, s, a) {
    var pgl = pageOfAyah(s, a);
    var span = btn.querySelector('span');
    if (!pgl) { if (span) span.textContent = 'تعذّر'; return; }
    var url = location.origin + location.pathname + '#/page/' + pgl + '/a/' + a;
    var done = function () {
      if (span) span.textContent = 'تم النسخ';
      setTimeout(function () { closeSheet(); }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () {
        if (span) span.textContent = url.replace(/^https?:\/\//, '');
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (ok) done(); else if (span) span.textContent = 'تعذّر النسخ';
    }
  }

  function surahOfPage(pn) {
    var hd = state.mushaf && state.mushaf[pn];
    if (!hd || !hd.l) return null;
    for (var i = 0; i < hd.l.length; i++) {
      var ln = hd.l[i]; if (!ln) continue;
      for (var j = 0; j < ln.length; j++) {
        var r = ln[j]; if (!r || !r.length) continue;
        var sn = typeof r[0] === 'number' ? r[0] : (r[0] === 's' || r[0] === 'b') ? r[1] : null;
        if (sn) return sn;
      }
    }
    return null;
  }

  function pageOfVerse(s, a) {
    var pg = state.pages || {};
    return pg[s + ':' + a] || null;
  }

  /* ٢ يناير (rev22): المقاس **والموضع الرأسي** يُحفظان لكل (صفحة × عرض) ويُطبَّقان
     قبل أول رسم. القياس أثبت أن `.m-lines` عنصر `position:absolute` و`top` بيُحسب
     بالجافاسكربت في كل رسم: 29.36 ← 39.05 ← 35.20 ← 35.05 — أي ثلاث قيم لـ`y`
     رغم أن المقاس صار واحدًا. فحفظ `top` مع `fs` يجعل أول إطار مطابقًا للنهائي.
     ولأن الملاءمة تكتب `top` بعد الرسم بفارق أقل من بكسل، يُعاد التثبيت على القيمة
     المحفوظة عند أي انحراف ≤ ١px (انحراف أكبر = عرض/صفحة مختلفة ⇒ تُحترم الملاءمة). */
  /* ٢ يناير (rev23): صناديق سودا ~٧ ثوان على بارد كاش — النصّ يُرسم قبل أن يصبح خطّ
     QCF للصفحة جاهزًا، فيُرسم بخط بديل على شكل مربّعات. القاعدة: **لا حروف قبل
     `state.qfonts[page]==='ok'`**، والسكليتون (١٥ شريطًا) يبقى مكانها. الحروف تُخفى
     بـ`color:transparent` لا بـ`display/visibility`، لأن السكليتون **داخل** `.m-lines`
     ولازم يفضل مرئيًا. وسقف ٢ ثانية: لو فشل الخط تظهر الرسالة وزر التنزيل كما هما. */
  try {
    var __qcfStyle = document.createElement('style');
    __qcfStyle.textContent = '.pg-wrap .m-lines:not(.qcf-ok),.pg-wrap .m-lines:not(.qcf-ok) *{color:transparent !important;-webkit-text-fill-color:transparent !important}';
    document.head.appendChild(__qcfStyle);
  } catch (eQS) {}
  /* ٢ يناير: وضع «آية آية» كان يرسم النصّ القرآني بخطّ نسخ (Scheherazade)، ومراسي
     الحركات فيه سيئة على مقاس ٣٢px: الحركات والمدّة تطفو فوق الحروف. أُضيف خطّ
     **Amiri Quran** (SIL OFL 1.1 — fonts/amiri-OFL.txt) وهو مصمَّم لنصّ المصحف،
     ويُستخدم في وضع الآيات **فقط**؛ وضع المصحف يبقى على خطوط QCF كما هو. */
  try {
    var __aqStyle = document.createElement('style');
    __aqStyle.id = 'amiri-quran-css';
    __aqStyle.textContent =
      '@font-face{font-family:"Amiri Quran";src:url("fonts/amiri-quran-arabic.woff2") format("woff2");' +
        'font-weight:400;font-style:normal;font-display:swap}' +
      '.tj-on .ayah,.tj-on .ayah .q{font-family:"Amiri Quran","Quran Naskh",serif}';
    document.head.appendChild(__aqStyle);
  } catch (eAQ) {}
  var __qcfGateT = {};
  function qcfGateApply() {
    try {
      if (!state.qcf) return;
      var list = document.querySelectorAll('.pg-wrap .m-lines');
      for (var i = 0; i < list.length; i++) {
        var ml = list[i];
        var pn = parseInt(ml.getAttribute('data-pg'), 10) || state.page || 1;
        if (!__qcfGateT[pn]) __qcfGateT[pn] = performance.now();
        var ok = state.qfonts[pn] === 'ok' || (performance.now() - __qcfGateT[pn] > 2000);
        if (ok) { if (!ml.classList.contains('qcf-ok')) ml.classList.add('qcf-ok'); }
        else if (ml.classList.contains('qcf-ok')) ml.classList.remove('qcf-ok');
      }
    } catch (eQG) {}
  }
  setInterval(function () { if (state.page !== qcfGateApply._p) { qcfGateApply._p = state.page; __qcfGateT = {}; } qcfGateApply(); }, 100);

  var FITC = (function () { try { return store.get('fitCache', {}) || {}; } catch (e0) { return {}; } })();
  function fitKeyOf() { return (state.page || 1) + '@' + Math.round(window.innerWidth); }
  function fitCached() {
    var v = FITC[fitKeyOf()];
    if (v == null) return null;
    if (typeof v === 'number') return { fs: v, top: null };
    return v;
  }
  var fitBusy = false;
  function fitApplyCache() {
    if (fitBusy) return;
    try {
      var ml = document.querySelector('.pg-wrap .m-lines');
      if (!ml || !state.qcf) return;
      var c = fitCached();
      if (!c || !c.fs) return;
      var cs = getComputedStyle(ml);
      var needFs = Math.abs((parseFloat(cs.fontSize) || 0) - c.fs) > 0.01;
      /* `top` يُثبَّت على المحفوظ لأي انحراف > 0.05px: القيمة المحفوظة نتجت من نفس
         (صفحة × عرض × مقاس)، فأي فرق بعدها ارتجافُ حسابٍ لا تصميم. */
      var needTop = c.top != null && Math.abs((parseFloat(cs.top) || 0) - c.top) > 0.05;
      if (!needFs && !needTop) return;
      fitBusy = true;
      if (needFs) ml.style.fontSize = c.fs + 'px';
      if (needTop) ml.style.top = c.top + 'px';
      fitBusy = false;
    } catch (e1) {}
  }
  function fitSaveCache() {
    try {
      var ml = document.querySelector('.pg-wrap .m-lines');
      if (!ml || !state.qcf || state.qfonts[state.page || 1] !== 'ok') return;
      var cs = getComputedStyle(ml);
      var fs = parseFloat(cs.fontSize) || 0;
      var top = parseFloat(cs.top);
      if (!(fs > 0) || !isFinite(top)) return;
      var k = fitKeyOf();
      var cur = FITC[k];
      if (cur && Math.abs(cur.fs - fs) < 0.01 && cur.top != null && Math.abs(cur.top - top) < 0.01) return;
      FITC[k] = { fs: fs, top: top };
      var ks = Object.keys(FITC);
      if (ks.length > 120) { delete FITC[ks[0]]; }
      store.set('fitCache', FITC);
    } catch (e2) {}
  }
  var __fitSaveT = 0, __fitEnfUntil = 0;
  /* التثبيت يُنفَّذ في كل إطار لمدة ١٫٥ ثانية بعد أي تغيير في DOM: الملاءمة تكتب `top`
     على مراحل (خصوصًا على ١٦٠٠)، ومجرّد مراقبة التغيير لا تكفي لأن الكتابة قد تأتي
     متأخرة. الحلقة محدودة ومحصورة في زمن القياس، ولا تُخفي ولا تُظهر شيئًا. */
  function fitEnforce(ms) {
    var until = performance.now() + (ms || 1500);
    if (until <= __fitEnfUntil) return;
    __fitEnfUntil = until;
    (function step() {
      fitApplyCache();
      if (performance.now() < __fitEnfUntil) requestAnimationFrame(step);
    })();
  }
  try {
    new MutationObserver(function (muts) {
      var onlyStyle = muts.length && muts.every(function (m) { return m.type === 'attributes'; });
      fitApplyCache();
      if (onlyStyle) return;
      fitEnforce(1500);
      if (__fitSaveT) clearTimeout(__fitSaveT);
      __fitSaveT = setTimeout(function () { __fitSaveT = 0; fitSaveCache(); }, 400);
    }).observe(document.body, { childList: true, subtree: true });
    fitEnforce(1500);
  } catch (eMO) {}

  function fitLines(box) {
    if (!box) return 0;
    // قياس قبل وصول خط الصفحة يقيس خطًا آخر: عرض الحروف يختلف، فيخرج مقياس
    // مختلف من تشغيل لآخر على الصفحة نفسها. لا يُقاس إلا بعد وصول الخط.
    if (state.qcf && state.qfonts[state.page] !== 'ok') return 0;
    box.style.fontSize = '';
    // the size setting moves the printed page too, as far as the page's own
    // width allows: the fit below still wins when a line would overflow
    var STEP = [0.92, 0.96, 1, 1.04];
    var cur = (parseFloat(getComputedStyle(box).fontSize) || 18) * (STEP[state.fontSize] || 1);
    /* 426: في وضع «مصحف» كان الحبر يلامس حدّ الإطار (هامش ٠٫١/٠٫٠) لأن الملاءمة
       تقيس على عرض الصندوق نفسه. هامش الحبر المطلوب ٨–٩px كما في مسار التجويد،
       فيُطرح من العرض المتاح قبل القياس. لا تغيير في أي رقم هندسي آخر. */
    /* 427: القياس كان بوحدات مختلطة — getBoundingClientRect عرضٌ مضروب في
       transform الصفحة (0.81674) بينما box.clientWidth عرضٌ خام. فالسطر الذي
       يتجاوز الإطار يبدو داخلًا، والملاءمة تخرج بخطّ أكبر من المسموح فيلمس
       الحبر الإطار. هنا: القياس بوحدات الصفحة نفسها، والحدّ هو عرض الإطار
       ناقص الهامش المطلوب (٨px) في وضع «مصحف» وحده. مسار التجويد كما هو. */
    var INSET = state.qcf ? 8 : 0;
    var pgEl = box.closest ? box.closest('.m-page') : null;
    var kFit = (pgEl && pgEl.offsetWidth) ? (pgEl.getBoundingClientRect().width / pgEl.offsetWidth) : 1;
    if (!kFit || !isFinite(kFit)) kFit = 1;
    var frameEl = pgEl ? pgEl.querySelector('.m-frame') : null;
    for (var it = 0; it < 7; it++) {
      var ratio = 0;
      var bw = (state.qcf && frameEl && frameEl.offsetWidth) ? (frameEl.offsetWidth - 2 * INSET) : box.clientWidth;
      Array.prototype.forEach.call(box.querySelectorAll('.m-ln'), function (l) {
        var r = document.createRange(); r.selectNodeContents(l);
        var w = r.getBoundingClientRect().width;
        if (state.qcf && kFit) w = w / kFit;
        if (w > bw + 1) ratio = Math.max(ratio, w / bw);
      });
      if (ratio <= 1) break;
      cur = cur / ratio * 0.995;
      box.style.fontSize = cur + 'px';
    }
    if (box.classList.contains('m-sparse')) {
      for (var k = 0; k < 5; k++) {
        var over = 0;
        box.style.fontSize = (cur * 1.06) + 'px';
        Array.prototype.forEach.call(box.querySelectorAll('.m-ln'), function (l) {
          var r = document.createRange(); r.selectNodeContents(l);
          if (r.getBoundingClientRect().width > box.clientWidth + 1) over++;
        });
        if (over) { box.style.fontSize = cur + 'px'; break; }
        cur = cur * 1.06;
      }
    }
    // (ج): one band for the whole book. No page may run larger than this cap,
    // so the size cannot differ from one page to the next by more than the
    // band. The lines already divide the page height equally, so a page held
    // down to the cap still fills the page, with nothing overflowing.
    var pgw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pgw')) || 340;
    var cap = pgw * 0.075;
    if (cur > cap) { cur = cap; box.style.fontSize = cur + 'px'; }
    if (cur < 12) { cur = 12; box.style.fontSize = cur + 'px'; }  /* أرضية: لا صفحة تنهار */
    // short pages fill by line spacing, never by glyph size: the lines share the
    // full height of the page instead of bunching at the top of it
    var lns = box.querySelectorAll('.m-ln');
    if (lns.length && lns.length < 15) {
      var basis = (100 / lns.length).toFixed(3) + '%';
      Array.prototype.forEach.call(lns, function (l) {
        l.style.flex = '0 0 ' + basis;
        l.style.height = 'auto';
      });
    }
    return cur;

  }

  // رقم الصفحة تحت الورقة يقرأ الصفحة المعروضة فعلًا، لا القيمة الأولى قبل التحميل
  function fixStatusLabel() {
    var pn = state.page || 1;
    // كل كتابة للسطر تمرّ بالقياس: هي التي تُسقط الربع عند الضيق وتُبقي
    // aria-label مطابقًا للنصّ الظاهر. كتابة مباشرة هنا كانت تلغي القياس
    // فيعود السطر كاملًا ويزيد على عرضه بينما aria يبقى ناقصًا.
    fitStatusLine();
    var rail = document.querySelector('.pg-rail');
    if (rail && +rail.value !== pn) rail.value = pn;
  }

  // نافذة قصيرة (حاسوب عريض): تُقاس الصفحة بالارتفاع أيضًا، وإلا خرج آخر سطر
  // ورقم الصفحة تحت الشاشة وطلب القارئ تمريرًا ليكمل صفحة واحدة.
  // التصغير تحويلٌ بصريّ (scale) لا إعادة تدفّق: لا يتغيّر قطع السطر ولا مقاس
  // الحبر، فالهندسة كما هي — الصفحة كلها تُعرض أصغر لتدخل الشاشة.
  // على الهاتف لا يتغيّر شيء.
  // آخر مقياس حُسب. يُطبَّق على الصفحة الجديدة في نفس اللحظة التي تُبنى فيها،
  // فلا تُرسم صغيرة ثم تكبر أمام عين القارئ.
  var pageK = 0;
  function applyPageK(host) {
    if (!host || !pageK) return;
    host.style.transformOrigin = 'top center';
    if (pageK === 1) { host.style.transform = ''; host.style.marginBottom = ''; return; }
    host.style.transform = 'scale(' + pageK.toFixed(5) + ')';
    host.style.marginBottom = (-(host.offsetHeight * (1 - pageK))).toFixed(1) + 'px';
  }
  // الشريط السفلي وسطر الحالة يُرصَدان، فأي تغيّر في ارتفاعهما يعيد حساب المقياس
  var roBars = null, roTabEl = null, roStatEl = null;
  function observeBars() {
    if (!window.ResizeObserver) return;
    if (!roBars) {
      roBars = new ResizeObserver(function () {
        clearTimeout(roBars._t);
        roBars._t = setTimeout(fitHeight, 40);
      });
    }
    var tab = document.getElementById('tabbar');
    if (tab && tab !== roTabEl) { if (roTabEl) roBars.unobserve(roTabEl); roBars.observe(tab); roTabEl = tab; }
    var st = document.querySelector('.pg-status');
    if (st && st !== roStatEl) { if (roStatEl) roBars.unobserve(roStatEl); roBars.observe(st); roStatEl = st; }
  }
  /* حشو أسفل العرض: صفر لصفحة المصحف الواحدة (كل الصفحة على الشاشة بلا
     تمرير، بند ٧٥)، وارتفاع الشريط لصفحة النصّ التي تمرّ — وإلا اختفت آخر
     آية تحته (قِيس: آخر آية تنتهي ١٢ بكسل تحت أعلى الشريط). */
  function padView(single) {
    var vw = document.getElementById('view'), tb = document.getElementById('tabbar');
    if (!vw || !tb) return;
    var want = single ? '0px' : Math.round(tb.getBoundingClientRect().height) + 'px';
    if (vw.style.paddingBottom !== want) vw.style.paddingBottom = want;
  }
  function fitHeight() {
    var host = document.querySelector('.pg-wrap .m-page');
    if (!host) return;
    observeBars();
    /* 432ب: حاوية القراءة كانت تأخذ طول الشاشة كاملًا وهي أسفل الهيدر، فيزيد المستند
       ١٤٥px (ارتفاع الهيدر) ويظهر تمرير. ارتفاعها = الشاشة − الهيدر، من مصدر واحد. */
    try { var __vw = document.getElementById('view'), __hd = document.querySelector('header');
      if (__vw && __hd) { var __need = Math.floor(window.innerHeight - __hd.getBoundingClientRect().height) - 1;
        if (__vw.style.height !== __need + 'px') { __vw.style.height = __need + 'px'; __vw.style.minHeight = '0px'; __vw.style.flex = '0 0 ' + __need + 'px'; }
        /* 432ج: فايض داخلي في الحاوية (scrollHeight 844 مقابل 699) كان يتسرّب للمستند
           فيظهر تمرير 145px. القصّ الرأسي يمنعه بدون إنشاء حاوية تمرير (التمرير الأفقي للتكبير يبقى). */
        if (__vw.style.overflowY !== 'clip') __vw.style.overflowY = 'clip'; } } catch (e) {}
    /* 432د: سطر الحالة كان sticky فيمدّ سكرول الحاوية (١٤٥px) بلا داعٍ. مثبَّت مطلقًا
       فوق شريط التنقّل داخل الحاوية، فلا يزيد scrollHeight ولا يتقصّ. */
    try { var __st = document.querySelector('.pg-status');
      if (__st && __st.style.position !== 'absolute') { __st.style.position = 'absolute'; __st.style.left = '0'; __st.style.right = '0'; } } catch (e) {}
    // حشو أسفل العرض = ارتفاع شريط التنقّل بالظبط. كان ٩٦ ثابتًا والشريط ٧٤،
    // فبيفضل ٢٢ بكسل تمرير زيادة: القارئ ينزل شوية، يقلب، فيرجع لأول الصفحة
    // — قفزة في كل صفحة. صفر تمرير = صفر حركة.
    var vw = document.getElementById('view'), tb0 = document.getElementById('tabbar');
    if (vw && tb0) {
      /* بند ٧٥: الحشو ٧٤ كان يدفع المستند ١٠٥ بكسل تحت الشاشة على ٣٩٠×٨٤٤،
         والصفحة نفسها تنتهي فوق الشريط (٧٣٦ والشريط يبدأ ٧٧٠) فلا حاجة له.
         الشريط ثابت، وسطر الحالة لاصق فوقه، فلا شيء يختفي تحته. */
      padView(state.mode === 'mushaf');
      // موضع سطر الحالة اللاصق = ارتفاع الشريط نفسه، وإلا جلس ١٠ بكسل تحته
      var st0 = document.querySelector('.pg-status');
      if (st0) {
        var pl0 = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--player-h')) || 0;
        /* ٢ يناير: وقت التشغيل كان السطر يُدفع لأعلى فيضيق على الصفحة فتصغر.
           صار يجلس في الفراغ الذي يتركه صفّ الأزرار المخفيّ: مرئيّ في الحالتين،
           وخارج حساب مساحة الصفحة. */
        /* الفراغ اللي بين صفّ الأزرار وأعلى الصفحة موجود في الطولي وحده (٨٤px
           على ٣٩٠). في العرضي الهدَر ١٢٨ والصفحة تبدأ ١٣٠ — مفيش فراغ، فالسطر
           كان بيتخبّى تحت الهدَر (قِيس على ١٢٨٠×٧٢٠: الـDOM يقول ظاهر والشاشة
           فاضية). السطر يفضل مكانه تحت الصفحة في العرضي. */
        /* ٢ يناير: الكتلة تفضل تحت الصفحة في كل الحالات؛ سطر التنقّل وحده يطلع
           للفراغ بـCSS. ده يحفظ ارتفاع الصفحة وأزرار الوضع و«راجعت هذا الوجه» معًا. */
        if (st0.style.top) st0.style.top = '';
        var need2 = Math.round(tb0.getBoundingClientRect().height + pl0) + 'px';
        if (st0.style.bottom !== need2) st0.style.bottom = need2;
      }
    }
    // صفحة مكبَّرة لا تُقاس بالارتفاع: التصغير تحويلٌ على نفس العنصر، فلو
    // كتبه هنا لمحا التكبير الذي اختاره القارئ.
    if (zg && zg.k > 1.05) return;
    /* في الفتحة مقياس كل صفحة يحسبه fitSpread من الطول والعرض معًا؛ fitHeight
       تعمل على صفحة واحدة فتُلغي مقياس اليمين (قِيس على ١٠٢٤×٧٦٨: ٣٢١ و٣٧٤). */
    if (spreadPair(state.page)) return;
    host.style.transform = '';
    host.style.marginBottom = '';
    // الشريط السفلي ثابت فوق الصفحة، فتُحسب حدوده العليا لا ارتفاعه فقط
    var tab = document.getElementById('tabbar');
    var r = host.getBoundingClientRect();
    // تقريب الحدّين: getBoundingClientRect يرجع كسور بكسل، فتخرج نسبة مثل
    // ٠٫٩٦١٩٤ مرة و٠٫٩٦٢٤٣ مرة على الصفحة نفسها.
    // المشغّل العائم يجلس فوق شريط التنقّل، فالصفحة تُقاس إلى أعلى المشغّل
    // لا إلى أعلى الشريط: كان يغطي زخرفة أسفل الصفحة الأولى.
    var plH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--player-h')) || 0;
    /* ٤١٩ب: ارتفاع الشاشة المرئي فعلًا لا الأقصى. على الجوال window.innerHeight
       يقيس المساحة بشريط عنوان مخفي، فتُحسب الصفحة لطول غير موجود وتُقصّ من
       تحت حين يظهر الشريط (عيب محمد: ص٧ على ٣٩٠×٨٤٤، آخر سطر مقصوص).
       visualViewport.height هو المرئي؛ وعلى المكتب يتساويان فلا يتغيّر شيء. */
    var vvh = (window.visualViewport && window.visualViewport.height)
      ? Math.min(window.innerHeight, Math.round(window.visualViewport.height))
      : window.innerHeight;
    var bottom = tab ? Math.min(vvh, Math.round(tab.getBoundingClientRect().top) - Math.round(plH)) : vvh;
    // سطر حالة الخط، حين يكون له كلام، يأخذ ارتفاعه كله من المساحة وإلا جلس
    // على الشريط. وحين يصمت لا يحجز شيئًا: يُحسب فقط ما نزل من محتواه تحت
    // الشريط (حشو السطر وحده لا يُحسب)، فتستعيد الصفحة عرضها كاملًا ويبقى
    // رقم الصفحة وزرّ الوضع ظاهرين.
    // رقم ثابت، لا قياس: ارتفاع سطر الحالة كان يتغيّر (سطر أو سطرين) فيتغيّر
    // مقياس الصفحة معه — قفزة يراها القارئ وهو يقلّب. ٤٥ = ارتفاع سطر الحالة
    // الثابت (٥٧) ناقص الحشو السفلي (١٢)، وهو ما يحجز فعلًا فوق الشريط.
    var st = document.querySelector('.pg-status');
    // ٤٩ = ارتفاع سطر الحالة (٥٧) ناقص حشوه السفلي (١٢) زائد ٤: بالـ٤٥ كانت
    // آخر ٤ بكسل من السطر مدفوعة تحت شريط التنقّل. الصفحة تنزل ٥٨٧ والسطر يبان كامل.
    // سطر الحالة المخفيّ (بند ٦٥) لا يحجز شيئًا: الاحتياط لِما يُرى فقط
    var reserve = 49;   /* ٤١٣: ثابت دائمًا — الصفحة ما تتنططش بين سطر حالة ظاهر ومخفي (قِيس: scale 0.77266 ← 0.98434 عند إخفائه) */
    // أعلى الصفحة يُقاس من أعلى المستند لا من الشاشة: r.top يتحرّك مع التمرير،
    // فكانت الصفحة تكبر ٥٨٧ ← ٦٠٩ كلما نزل القارئ لأسفلها، ثم تعود صغيرة عند
    // قلب الصفحة — مقاسان في قلبة واحدة، وهي القفزة.
    var avail = bottom - Math.round(r.top + window.scrollY) - reserve - 8;
    /* 432هـ: سطر الحالة (١٣٥px) يقف فوق أسفل المساحة ويرسم فوق الصفحة، فكان آخر سطر
       من المصحف يجلس تحته. يُحجز ارتفاعه كاملًا من المساحة، لا ٤٩ وحدها. */
    /* 432و: الحدّ الحقيقي للصفحة هو أعلى سطر الحالة نفسه، لا ارتفاع مقيس يُطرح.
       ارتفاع سطر الحالة يختلف مع المقاس (٩٤ عرضيًّا، ١٣٥ طوليًّا)، فقياسه قبل استقرار
       التخطيط كان يعطي مساحة أكبر من المتاح فتطلع الصفحة فوقه. الحدّ الآن من موضعه. */
    try { var __stR = document.querySelector('.pg-status');
      if (__stR) { var __stTop = Math.round(__stR.getBoundingClientRect().top + window.scrollY);
        var __limit = __stTop - Math.round(r.top + window.scrollY) - 10;
        if (__limit > 160 && __limit < avail) avail = __limit; } } catch (e) {}
    /* 436ب: وقت التشغيل المشغّل بياخد مساحة، وسطر الحالة بيقصر بعد إخفاء سطرين،
       فالمساحة المتاحة تكبر والصفحة كانت تكبر من ٤٧٨ لـ٤٩٢. نسقّفها على ارتفاع
       الصفحة وقت إن المشغّل مقفول، فالصفحة تفضل بنفس الحجم في الحالتين. */
    /* 436ج: السقف بيتسجّل من كل ملاءمة والمشغّل مقفول (ده الارتفاع الطبيعي)،
       وبيتطبّق وقت التشغيل بس. تسجيله وقت التشغيل كان بيسجّل الرقم الصغير. */
    /* 436د: السقف يتسجّل بس لما المشغّل مختفي فعلاً (ارتفاعه صفر)، مش لما الكلاس
       لسه ما اتحدّثش — وإلا ملاءمة الانتقال بتسجّل ٤١٤ كأنها الارتفاع الطبيعي. */
    /* ثبات الصفحة (٢ يناير): وقت التشغيل كانت المساحة تنقص بارتفاع المشغّل
       فتصغر الصفحة ٤٧٨ ← ٤١٤. والمشغّل عائم فوق شريط التنقّل ولا يغطّي الصفحة،
       فالمساحة الحقيقية هي حتى أعلاه. تُثبَّت الصفحة على مقاسها بلا تشغيل،
       بشرط ألّا تمتدّ تحت المشغّل. */
    try { var __pl = document.getElementById('player');
      var __plOn = !!(__pl && __pl.getBoundingClientRect().height > 10);
      if (!__plOn) { window.__pgCapH = avail; }
      else if (window.__pgCapH > 0) {
        /* سطر الموضع انتقل إلى الهيدر وقت التشغيل، فلم يبقَ تحت الصفحة ما يدفعها.
           السقف وحده يحكم — بشرط ألّا تمتدّ الصفحة تحت المشغّل. */
        var __room = Math.round(__pl.getBoundingClientRect().top + window.scrollY
          - (r.top + window.scrollY)) - 8;
        avail = Math.min(window.__pgCapH, Math.max(160, __room));
      } } catch (e) {}
    try { var __v2 = document.getElementById('view');
      if (__v2) { var __vb = __v2.getBoundingClientRect().bottom + window.scrollY;
        var __a2 = Math.round(__vb - (r.top + window.scrollY)) - reserve - 8;
        if (__a2 > 160 && __a2 < avail) avail = __a2; } } catch (e) {}
    /* ٤١٩ج: سقف المساحة = حاوية الصفحة نفسها. محمد: ص٧ على ٣٩٠×٨٤٤، الورقة ٣١١
       عرضًا فطولها ٤٩٦ والظاهر ٤٢٤ ⇒ ٧١ بكسل مقصوصة. الحاوية تُقاس فعليًا فلا
       تتجاوزها الملاءمة ولو كبر الـchrome بعد الحساب. */
    var wrapEl0 = host.parentElement;
    var wrapH0 = wrapEl0 ? wrapEl0.clientHeight : 0;
    /* 432: السقف بارتفاع الحاوية كان دائريًا (الحاوية مبنية من الصفحة) — أُزيل */
    if (avail < 160 || r.height <= avail + 1) { pageK = 1; fitNoScroll(host, r); return; }
    var k = avail / r.height;
    pageK = k;
    host.style.transformOrigin = 'top center';
    host.style.transform = 'scale(' + k.toFixed(5) + ')';
    host.style.marginBottom = (-(r.height * (1 - k))).toFixed(1) + 'px';
    fitNoScroll(host, r);
  }

  /* بند ٧٥: الصفحة كلها على الشاشة بلا تمرير.
     حساب المساحة فوق يعتمد على أرقام محفوظة (٤٩ لسطر الحالة، ولا شيء لزرّ
     الورد)، فبقي تمرير مقيس: ١٠٥ بكسل على ٣٩٠×٨٤٤ و١٠٥ على ٣٦٠×٨٠٠ و٤١ على
     ٣٩٠×٦٦٧. هنا تُقاس الزيادة من المستند نفسه بعد التصغير وتُطرح مرّة واحدة
     أو مرتين حتى تصفر — قياس لا تقدير، ولا مؤقّت. */
  function fitNoScroll(host, r) {
    /* 432: fitNoScroll كان يصغّر الصفحة ليطارد فايضًا لحظيًا في حاوية القراءة
       (844 = طول الشاشة قبل أن تستقر على 699)، فيبقى التصغير بعد اختفاء الفايض.
       في المصحف لا يصغّر شيئًا: المقاس من المساحة المتاحة وحدها. */
    if (document.querySelector('.reading .m-page')) return;
    /* بالطول وحده. في العرضيّ على الهاتف الصفحة صغيرة أصلًا (عيب مسجّل: بطاقة
       ١٦٢×٢٥٨ على ٨٤٤×٣٩٠)، وتصغيرها لتصفير التمرير أنزل بها إلى ٨٧×١٣٩ —
       تصغير العيب لا إصلاحه. إصلاح العرضيّ بندٌ آخر. */
    if (window.innerWidth > window.innerHeight) return;
    var se = document.scrollingElement || document.documentElement;
    for (var pass = 0; pass < 3; pass++) {
      var over = se.scrollHeight - se.clientHeight;
      if (over <= 1) break;
      if (pageK <= 0.4) break;
      var drawn = r.height * pageK;
      var nk = Math.max(0.4, (drawn - over) / r.height);
      if (!isFinite(nk) || nk >= pageK - 0.001) break;
      pageK = nk;
      host.style.transformOrigin = 'top center';
      host.style.transform = 'scale(' + pageK.toFixed(5) + ')';
      host.style.marginBottom = (-(r.height * (1 - pageK))).toFixed(1) + 'px';
    }
  }

  if (!window.__fitHooked) { window.__fitHooked = 1; window.addEventListener('resize', function () { setTimeout(fitHeight, 60); setTimeout(qcfTextLayer, 140); }); }

  /* ٤١٩ج — حارس القصّ. محمد: ص٧ على ٣٩٠×٨٤٤ غامق، الورقة ٣١١ عرضًا فطولها الكامل
     ٤٩٦، والظاهر ٤٢٤ ⇒ ٧١ بكسل مقصوصة (٤ أسطر ونصف). السبب: fitHeight يقيس على
     أرقام محفوظة، فإذا كبر الـchrome بعد الملاءمة بقيت الصفحة أطول من حاويتها.
     هنا يُقاس الفرق من العنصرين أنفسهما ويُطرح — لا تقدير. */
  function clampPageToWrap() {
    if (document.querySelector('.pg-wrap.spread')) return;   /* الفتحة تُقاس في fitSpread */
    var wrap = document.querySelector('.pg-wrap');
    var host = wrap ? wrap.querySelector('.m-page') : null;
    if (!wrap || !host) return;
    for (var i = 0; i < 3; i++) {
      var wr = wrap.getBoundingClientRect(), hr = host.getBoundingClientRect();
      if (!hr.height || !wr.height) return;
      var over = Math.round(hr.bottom - wr.bottom);
      if (over <= 1) return;
      var cur = pageK || 1;
      var nk = Math.max(0.4, cur * ((hr.height - over) / hr.height));
      if (!isFinite(nk) || nk >= cur - 0.001) return;
      pageK = nk;
      host.style.transformOrigin = 'top center';
      host.style.transform = 'scale(' + pageK.toFixed(5) + ')';
      host.style.marginBottom = (-(hr.height * (1 - pageK))).toFixed(1) + 'px';
    }
  }
  if (!window.__wrapHooked) {
    window.__wrapHooked = 1;
    window.addEventListener('resize', function () { setTimeout(clampPageToWrap, 90); });
    window.addEventListener('orientationchange', function () { setTimeout(fitHeight, 120); setTimeout(clampPageToWrap, 200); });
    setTimeout(clampPageToWrap, 400);
    setTimeout(clampPageToWrap, 1600);
    setTimeout(clampPageToWrap, 3000);
    if (window.ResizeObserver) {
      try {
        var roW = new ResizeObserver(function () {
          clearTimeout(roW._t); roW._t = setTimeout(function () { fitHeight(); clampPageToWrap(); }, 60);
        });
        var attachWrap = function () {
          var w = document.querySelector('.pg-wrap');
          if (w && w !== roW._el) { if (roW._el) roW.unobserve(roW._el); roW.observe(w); roW._el = w; }
        };
        attachWrap();
        setTimeout(attachWrap, 800);
        setTimeout(attachWrap, 2000);
      } catch (e) {}
    }
  }
  /* ٤١٩ب: شريط عنوان الجوال يظهر/يختفي بلا حدث resize على النافذة، فيُعاد
     القياس على حدث visualViewport نفسه. */
  if (window.visualViewport && !window.__vvHooked) { window.__vvHooked = 1;
    window.visualViewport.addEventListener('resize', function () { setTimeout(fitHeight, 60); });
    window.visualViewport.addEventListener('scroll', function () { setTimeout(fitHeight, 120); }); }

  // توسيط حقل النص في البرواز بالظبط: يساره = يمينه، وفوقه = تحته.
  // المقاس (عرض المطبوع وارتفاعه) لا يتغيّر، الموضع فقط. والقياس على الحبر
  // نفسه لا على صندوق السطر: صعود الخط وهبوطه غير متساويين.
  function centerField() {
    var box = document.querySelector('.m-page:not(.m-print) .m-lines');
    var frame = document.querySelector('.m-page:not(.m-print) .m-frame');
    if (!box || !frame) return;
    var fr = frame.getBoundingClientRect();
    var k = frame.offsetWidth ? fr.width / frame.offsetWidth : 1;
    if (!k || !fr.width) return;
    var rows = box.querySelectorAll('.m-ln'), ink = null;
    for (var i = 0; i < rows.length; i++) {
      if (!rows[i].textContent.replace(/\s/g, '')) continue;
      var rg = document.createRange();
      rg.selectNodeContents(rows[i]);
      var rr = rg.getBoundingClientRect();
      if (!rr.height && !rr.width) continue;
      ink = ink ? { l: Math.min(ink.l, rr.left), r: Math.max(ink.r, rr.right),
                    t: Math.min(ink.t, rr.top), b: Math.max(ink.b, rr.bottom) }
                : { l: rr.left, r: rr.right, t: rr.top, b: rr.bottom };
    }
    if (!ink) return;
    var pad = 2 * k;                    // حدّ البرواز نفسه
    var dx = (((fr.right - pad) - ink.r) / k - (ink.l - (fr.left + pad)) / k) / 2;
    var dy = (((fr.bottom - pad) - ink.b) / k - (ink.t - (fr.top + pad)) / k) / 2;
    if (Math.abs(dx) > 0.05) box.style.left = (box.offsetLeft + dx) + 'px';
    if (Math.abs(dy) > 0.05) box.style.top = (box.offsetTop + dy) + 'px';
  }

  /* ٤١١: خط التجويد (نسخ) حبره أعرض من صندوق QCF فيخرج طرف السطر عن الإطار.
     المستطيل والمقياس يبقيان مطابقين للمصحف بالحرف (لا نتّة عند التبديل)،
     والحبر يُدخل بتصغير خط التجويد وحده — لا letter-spacing سالب: المسافة
     السالبة تضرّ وصل الحروف العربية. */
  /* ٤١٢: تنبيه «عرض تعليمي للتجويد» أول مرة فقط. العنصر fixed على body —
     برّه .pg-wrap/.m-page/.m-ln تمامًا — فلا يحجز ارتفاعًا ولا يغيّر scale
     الصفحة (كان بلوكًا داخل التخطيط فصغّر الصفحة ١٩٪). */
  /* ٤١٥: تنبيه التجويد شيت قبل الصفحة، لا شريط فوقها. أي عنصر واجهة فوق نص
     المصحف ممنوع — لا تنبيه ولا توست ولا إشعار. الشيت بديل الصفحة لا فوقها:
     خلفية معتمة تغطّي الشاشة، وزر واحد «فهمت»، مرة واحدة في العمر. */
  /* ٤١٣: شريط رأس الصفحة (.m-top) يمتدّ على حدّ الإطار بالضبط (قِيس 48→312
     على إطار 48→312)، فكل حرف في الشرائح يلمس الخط. نُزيحه ٢px للداخل من
     الجهتين — لا يمسّ نصّ الآيات ولا حجم الخط. */
  function topStripInset() {
    if (document.getElementById('m-top-inset')) return;
    var st = document.createElement('style');
    st.id = 'm-top-inset';
    st.textContent = '.m-page .m-top{margin-inline:7px}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* شريط رأس الصفحة: في الوجهين يتجاوز عرضه صندوقه فيُقصّ آخر ليبل عند حرف
     الصفحة (قياس ١٠٢٤: ٣٧٤ مقابل ٣٣٠). نُنقص الخطّ درجةً درجةً حتى يدخل. */
  function fitTopStrips() {
    var strips = document.querySelectorAll('.m-page .m-top');
    for (var i = 0; i < strips.length; i++) {
      var t = strips[i];
      var carts = t.querySelectorAll('.m-cart');
      if (!carts.length) continue;
      var nat = parseFloat(getComputedStyle(carts[0]).fontSize) || 12;
      // الصفحة مرسومة بمقياس (transform) على الهاتف: المقيس في CSS ليس ما تراه
      // العين. نأخذ المقياس من الإطار نفسه، والأرضية ١٢ px مرسومة.
      // المقياس يُؤخذ من إطار الصفحة اللي الشريط بتاعها، لا من أول إطار في
      // الصفحة: في الوجهين إطاران بمقياسين مختلفين (صفحة ٦٠٠ على ٠٫٧٨)، وكان
      // الشريط يأخذ مقياس الجار فينزل الخط تحت ١٢ مرسومة.
      var own = t.closest ? t.closest('.m-page') : null;
      var fr = (own || document).querySelector('.m-frame') ||
               document.querySelector('.m-page:not(.m-print) .m-frame');
      var k = (fr && fr.offsetWidth) ? fr.getBoundingClientRect().width / fr.offsetWidth : 1;
      if (!k) k = 1;
      var floor = Math.max(12, Math.ceil((12 / k) * 10) / 10);   // تقريب لفوق حتى لا ينزل المرسوم تحت ١٢
      var f = Math.max(nat, floor);
      var setF = function (v) {
        for (var c = 0; c < carts.length; c++) carts[c].style.fontSize = v + 'px';
      };
      setF(f);
      // أوّلًا الخط ينزل لحد ١٢ px (لا أقل)، وبعدها فقط يُختصر اسم السورة.
      var guard = 0;
      while (t.scrollWidth > t.clientWidth && f > floor && guard++ < 40) {
        f = Math.round((f - 0.5) * 10) / 10;
        setF(f);
      }
      if (t.scrollWidth > t.clientWidth) {
        // يضيق: يُختصر اسم السورة وحده («سورة البقرة ٢» ← «البقرة»)،
        // والأرقام (جزء/حزب/ربع) تبقى كاملة لأنها هي التي توجّه.
        var sc = t.querySelector('[data-cart="surah"]');
        var shortName = sc && sc.getAttribute('data-short');
        if (shortName) { sc.textContent = shortName; }
      }
      var guard2 = 0;
      while (t.scrollWidth > t.clientWidth && f > Math.max(11, floor - 1.5) && guard2++ < 20) {
        f = Math.round((f - 0.5) * 10) / 10;
        setF(f);
      }
    }
  }

  /* سقف الارتفاع: صفحة المصحف لا تكون أطول من المساحة المتاحة. الحلقة
     أعلاه تُلائم العرض وحده، فصفحة أطول من الشاشة كانت تحتاج تمريرًا رأسيًا —
     وهذا ممنوع في صفحة مصحف. تُقاس الصفحة بعد الملاءمة، ويُصغَّر الخط بالنسبة
     نفسها إن تجاوزت. (قِيس قبل الإصلاح: على ١٦٠٠×١٠٠٠ صفحة ٤٤٤×٧٠٧ داخل ٨٧٦ ✓،
     والعلّة تظهر حين يكبر العرض فيكبر الخط بلا سقف ارتفاع.) */
  /* 429: هاتف بالعرض — لا تُلائَم صفحة المصحف أصلًا.
     في ٨٤٤×٣٩٠ تخرج الصفحة ١٦٢×٢٥٨ بخط ٧٫٣٩px وتحتاج ١٥٩px تمرير: غير مقروءة
     ومقطوعة. القرار مربوط بالارتفاع لا بالاتجاه: هاتف (أقل من ٥٢٠px) ⇒ شاشة
     «أدر جهازك»؛ تابلت بالعرض (٥٢٠px وأكثر) ⇒ ملاءمة عادية زي الوضع الرأسي. */
  function rotGuard() {
    var on = (window.innerWidth > window.innerHeight) && (window.innerHeight < 520);
    var root = document.documentElement;
    if (on === root.classList.contains('rot-guard')) return on;
    root.classList.toggle('rot-guard', on);
    if (on) {
      if (!document.getElementById('rot-css')) {
        var st = document.createElement('style');
        st.id = 'rot-css';
        st.textContent =
          'html.rot-guard .pg-wrap{display:none !important}' +
          '#rot-note{display:none}' +
          'html.rot-guard #rot-note{display:flex}' +
          '#rot-note{position:fixed;left:0;right:0;top:0;bottom:74px;z-index:45;' +
          'align-items:center;justify-content:center;flex-direction:column;gap:12px;' +
          'background:var(--paper,#f8f5ed);color:var(--ink,#16251f);text-align:center;' +
          'padding:20px;font:600 16px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif}' +
          '#rot-note .rot-ico{width:46px;height:46px;opacity:.85}';
        (document.head || document.documentElement).appendChild(st);
      }
      if (!document.getElementById('rot-note')) {
        var d = document.createElement('div');
        d.id = 'rot-note';
        d.setAttribute('role', 'status');
        d.innerHTML = '<svg class="rot-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M2.5 12a9.5 9.5 0 0 0 3 7"/><path d="M2.5 12l2.2-2.2M2.5 12l2.2 2.2"/></svg>' +
          '<div>أدر جهازك للقراءة</div>';
        document.body.appendChild(d);
      }
      try {
        if (screen.orientation && screen.orientation.lock) {
          var pr = screen.orientation.lock('portrait');
          if (pr && pr.catch) pr.catch(function () {});
        }
      } catch (eLock) {}
    } else {
      var n = document.getElementById('rot-note');
      if (n) n.remove();
    }
    return on;
  }

  function fitPage() {
    if (rotGuard()) return;
    fixStatusLabel();
    watchPrint();
    /* شريط «تابع» يوصف موضع السماع: يُعاد تقييمه عند كل رسم صفحة، وإلا بقي
       ظاهرًا على كل الصفحات بنصّ واحد لا يخصّ ما تراه العين. */
    try { updatePlayer(); } catch (eUp) {}
    var box = document.querySelector('.m-lines');
    if (!box) return;
    // الصفحتان ١ و٢ على مقاس واحد ثابت من الورقة، ثم تصغير طفيف إن لمس سطرٌ
    // حلقة الميدالية، فلا يتغيّر الحجم بين الصفحتين ولا يمسّ الحبر الحلقة
    if (document.querySelector('.m-print')) {
      fitPrintEdge(); bindPageText(); immCenter();
      return;
    }
    sheetFitCSS();
    fitLines(box);
    centerField();
    topStripInset();
    /* ٤١٩: الملاءمة كانت تعمل قبل وصول الخط فتقيس بمقاسه الخطأ (19.8px بدل
       18.26) وتترك الصندوق مزحوطًا ١٠px يمينًا حتى يبدّل القارئ الوضع.
       نعيد النداء بعد fonts.ready وبعد استقرار التخطيط. */
    fitTopStrips();
    if (typeof hifzHook === 'function') hifzHook();   // الحالة تتظبط مع كل صفحة
    // الصفحة بتتغيّر بعد الرسم (خطوط الطبعة ومقياسها)، فقياس الشريط وقتها يكون
    // على مقياس الصفحة السابقة: صفحة ٦٠٠ نزلت ١٠٫٣ بدل ١٢. نعيد الضبط بعد
    // استقرار التخطيط، وبعد وصول خطوط الصفحة.
    if (!state.__fitTopQueued) {
      state.__fitTopQueued = true;
      requestAnimationFrame(function () {
        fitTopStrips();
        setTimeout(function () { fitTopStrips(); state.__fitTopQueued = false; }, 350);
      });
    }
    bindPageText();
    immCenter();
  }

  // الصفحتان ١ و٢ على إطار المطبوع نفسه (صفحة ١ ورقم ٢ من المصحف المطبوع)
  function openingHTML(pn) {
    var page = (state.mushaf || {})[pn]; if (!page) return '<div class="empty">لا توجد هذه الصفحة.</div>';
    var sb = surah(pn === 1 ? 1 : 2);
    var rows = page.l;
    var body = '';
    // خطّ الطبعة يرسم الكلمة رمزاً واحداً، فالتلوين الحرفي مستحيل على هاتين
    // الصفحتين: يُرسم نصّهما بلا تلوين بدل أن تُصبغ الكلمة كلها بلون واحد.
    var keepTj = state.tajweed;
    state.tajweed = false;
    var seenA = {};
    rows.forEach(function (line, idx) {
      if (typeof line[0] === 'string') {
        if (line[0] === 'b') body += '<div class="m-ln m-bas">' + (surah(line[1]).basmalaText || BASMALA) + '</div>';
        return; // شريط السورة مرسوم في إطار المطبوع
      }
      var parts = [];
      if (line[0] && line[0][0] === 'n') { parts.push(medallion(line[0][1])); line = line.slice(1); }
      var nxt = rows[idx + 1], lead = (nxt && nxt[0] && nxt[0][0] === 'n') ? nxt[0][1] : 0;
      line.forEach(function (run) {
        var vs = run[0], va = run[1], w0 = run[2], w1 = run[3];
        var ex = state.mushaf._x && state.mushaf._x[vs + ':' + va];
        var words = ex ? ex.map(esc) : verseWords(vs, va);
        // عنوان الآية على أوّل مقطع لها في الصفحة: كل ما يعنون آيةً بالعنوان
        // (التفسير تحت الآية، والقفز إليها) يجد ما يعنيه
        var aid = seenA[vs + ':' + va] ? '' : ' id="a' + va + '"';
        seenA[vs + ':' + va] = 1;
        parts.push('<span class="ayah ayah-inline vwrap"' + aid + ' data-s="' + vs + '" data-a="' + va + '" data-w0="' + w0 + '">');
        for (var i = w0; i <= w1 && i <= words.length; i++) {
          parts.push('<span class="w">' + words[i - 1] + '</span>');
          // الكلمات في هذا المسار تُرسم واحدة بعد واحدة، بلا فاصل من البيانات،
          // فالمسافة بينها تُكتب هنا وإلا التصقت الكلمات
          /* المسافة بين الكلمات كانت تُكتب في وضع التجويد وحده، ففي وضع
             المصحف التصقت كلمات صفحتي ١ و٢ (المسافة المقيسة ٠٫٢٩px).
             الصفحتان تُرسمان كلمةً كلمة هنا، فالمسافة تُكتب دائمًا. */
          if (i < w1) parts.push(' ');
        }
        parts.push('</span>');
        parts.push(' ');
        if (w1 >= words.length && lead !== va) parts.push(medallion(va));
      });
      body += '<div class="m-ln">' + parts.join('') + '</div>';
    });
    state.tajweed = keepTj;
    return '<div class="m-page m-print p' + pn + '">' +
      '<img class="pg-art" src="page' + pn + '-frame-1421.svg?v=1" alt="" aria-hidden="true">' +
      // شريط المطبوع يحمل اسم السورة وحده: «مكية» وعدد الآيات بيانات لا يطبعها
      // المطبوع، فمكانها فهرس السور لا هامش الصفحة
      '<div class="pr-plaque">' +
        '<span class="pr-ttl">سُورَةُ ' + esc(sb.name) + '</span>' +
      '</div>' +
      // الصفحتان ١ و٢ تُبقيان كما في المطبوع تماماً في كل الأوضاع: الزخرفة
      // وحقل النصّ وخطّه. تلوين الحروف يبدأ من الصفحة ٣، لأن قرص الفاتحة
      // أضيق من أن يحمل نصّاً بخطّ النصّ بلا خروج عن زخرفته.
      '<div class="pr-block">' + body + '</div>' +
      '</div>';
  }

  // القياس يتبع الكتلة نفسها في كل عرض: يُعاد كلما ظهرت الكتلة وكلما تغيّر العرض
  var printWatch = null;
  function watchPrint() {
    if (printWatch) return;
    var t = null;
    function soon() { clearTimeout(t); t = setTimeout(function () { bindPageAyahIds(); fitPrint(); fitPrintEdge(); placeJuzBar(); }, 40); }
    printWatch = new MutationObserver(soon);
    printWatch.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', soon);
    window.addEventListener('orientationchange', function () { setTimeout(fitPrint, 200); });
    // الخط يُحمَّل بعد أول رسم، فيُعاد القياس عليه لا على البديل
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fitPrint, 0); });
    window.addEventListener('load', function () { setTimeout(fitPrint, 0); });
  }

  // يُقاس على كتلة المطبوع: ١٦٠٫٣ × ١٤٥٫٣ نقطة، والخط أصغر ما يلزم ليدخل النص كله
  (function () {
    if (document.getElementById('sr-line-css')) return;
    var st = document.createElement('style');
    st.id = 'sr-line-css';
    st.textContent = '.sr-line{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}';
    (document.head || document.documentElement).appendChild(st);
  })();

  function fitPrint() {
    var box = document.querySelector('.m-print .pr-block');
    if (!box) return;
    var wide = box.clientWidth;
    if (!wide) return;
    box.style.fontSize = '';
    var fs = parseFloat(getComputedStyle(box).fontSize) || 12;
    for (var k = 0; k < 40; k++) {
      var mx = 0, lns = box.children;
      for (var i = 0; i < lns.length; i++) {
        var lr = document.createRange(); lr.selectNodeContents(lns[i]);
        mx = Math.max(mx, lr.getBoundingClientRect().width);
      }
      if (mx <= wide + 0.5) break;
      fs *= 0.98; box.style.fontSize = fs + 'px';
    }
  }

  // حماية الحلقة: تصغير لا يزيد على ١٢٪ حتى يدخل كل سطر داخل القرص بفرجة ٢px
  /* صفحتا ١ و٢ (الفاتحة وبداية البقرة) داخل ميدالية زخرفية، ونصّهما في المطبوع
     أصغر من الصفحات التالية. وكانتا تُقاسان كلٌّ على حِدة، فتصير صفحة ١ أكبر
     من صفحة ٢ بعد أن صارت المسافات حقيقية (8.46 مقابل 7.72) — والقارئ يرى الخط
     يصغر في أول تقليبة. تُوحَّد الآن على مقاس صفحة ٢ (الأصغر)، وهو ما يقصده
     تعليق design-v80.css: «حجم واحد للصفحتين معًا».
     المعادلة من قياس القرص نفسه عند عرضين: fs = 0.026935 × عرض الشاشة − 2.7827
     (٣٩٠ ← 7.724، ٣٦٠ ← 6.916). ثم تبقى حلقة القرص كأمان تُصغّر إن لزم. */
  function p12Font() {
    /* معادلة واحدة للصفحتين، مقيسة على أقصى ما يقبله قرص الميدالية عند أربعة
       عروض (٣٢٠ ← 5.84، ٣٦٠ ← 6.91، ٣٩٠ ← 7.72، ٤٣٠ ← 8.54). الخط المستقيم
       المارّ بطرفيها يبقى تحت الحدّ عند كل عرض، فلا يخرج سطر عن القرص،
       ويُطبَّق على الصفحتين بالحرف — لا اختلاف حجم بينهما. */
    var w = window.innerWidth || 390;
    return Math.max(4, 0.024545 * w - 2.0145);
  }

  /* مقاس موحّد لصفحتي ١ و٢، مقيس على صفحة ٢ نفسها لا على معادلة:
     صفحة ١ وصفحة ٢ داخل ميدالية واحدة في المطبوع، ونصّهما فيها بحجم واحد.
     القياس يُجرى مرة لكل عرض شاشة، ثم يُطبَّق على الصفحتين معًا. */
  var P12_SIZE = {};
  function fitLoop(box, fs, disc, cx, cy, maxK) {
    box.style.fontSize = fs + 'px';
    for (var k = 0; k < maxK; k++) {
      var ok = true, lns = box.children;
      for (var i = 0; i < lns.length; i++) {
        var lr = document.createRange(); lr.selectNodeContents(lns[i]);
        var r = lr.getBoundingClientRect();
        var dy = Math.abs((r.top + r.bottom) / 2 - cy);
        var half = Math.sqrt(Math.max(disc * disc - dy * dy, 0));
        if (r.width / 2 > half) { ok = false; break; }
      }
      if (ok) break;
      fs *= 0.97; box.style.fontSize = fs + 'px';
    }
    return fs;
  }

  function fitPrintEdge() {
    var box = document.querySelector('.m-print .pr-block');
    if (!box) return;
    var page = box.closest('.m-page'); if (!page) return;
    var pr = page.getBoundingClientRect(); if (!pr.width) return;
    var isP12 = page.classList.contains('p1') || page.classList.contains('p2');
    var disc = 86 * (pr.width / 382.677) - 6;
    var cx = pr.left + pr.width * 0.4996;   // the rebuilt frames centre the disc on the page axis
    var cy = pr.top + pr.height * 0.50321;
    box.style.fontSize = '';
    var base = parseFloat(getComputedStyle(box).fontSize) || 12;
    if (!isP12) { fitLoop(box, base, disc, cx, cy, 12); return; }
    // صفحتا ١ و٢: مقاس واحد مقيس على صفحة ٢ (الأصغر) ويُطبَّق على الاثنتين
    var key = Math.round(pr.width);
    var fs = P12_SIZE[key];
    if (!fs) {
      var keep = box.innerHTML, body2 = '';
      try {
        var tmp = document.createElement('div');
        tmp.innerHTML = openingHTML(2);
        var blk2 = tmp.querySelector('.pr-block');
        body2 = blk2 ? blk2.innerHTML : '';
      } catch (e) { body2 = ''; }
      if (body2) {
        box.innerHTML = body2;
        fs = fitLoop(box, p12Font(), disc, cx, cy, 14);
        P12_SIZE[key] = fs;
        box.innerHTML = keep;
      } else { fs = p12Font(); }
    }
    box.style.fontSize = fs + 'px';
  }

  /* رأس الصفحة: الموضع الوحيد الذي يقرّر ما تسمّيه الصفحة.
     الشريط في أعلى الصفحة وشريط التطبيق يقرآن من هنا معًا، فلا يختلفان أبدًا. */
  function pageHead(pn) {
    var hd = state.mushaf && state.mushaf[pn];
    if (!hd || !hd.l) return null;
    var cnt = {}, ord = [], starts = [];
    hd.l.forEach(function (l) {
      if (!l) return;
      var sn = null;
      if (typeof l[0] === 'string') { if (l[0] === 's' || l[0] === 'b') sn = l[1]; }
      else {
        for (var k = 0; k < l.length; k++) {
          var r = l[k];
          if (r && typeof r[0] === 'number') {
            if (sn === null) sn = r[0];
            if (r[1] === 1 && starts.indexOf(r[0]) < 0) starts.push(r[0]);
          }
        }
      }
      if (sn === null) return;
      if (!(sn in cnt)) { cnt[sn] = 0; ord.push(sn); }
      cnt[sn]++;
    });
    if (!ord.length) return null;
    var tot = 0;
    ord.forEach(function (s) { tot += cnt[s]; });
    var pick = ord.filter(function (s) { return cnt[s] * 2 > tot; });
    if (!pick.length) pick = starts.length ? starts.slice() : ord.slice();
    return {
      surahs: pick,
      name: pick.map(function (s) { return surah(s).name; }).join(' · '),
      num: pick.length === 1 ? ar(surah(pick[0]).n) : ''
    };
  }

  // ---- مسار خط المطبوع (QCF V2) -----------------------------------------
  // الصفحة تُرسم بأكواد الكلمات نفسها من code_v2، بخط الصفحة نفسها. البيانات
  // من quran.com: أكواد لكل كلمة، وآخر رمز في الآية هو مدالية رقمها.
  // كل فشل هنا يُعلَن على الصفحة، ولا يرجع إلى المسار القديم صامتًا.
  function qcfUrl(pn) {
    /* مفتاح اختبار (?nofont=1): يُفشل تحميل خط الصفحة من المسار الطبيعي نفسه
       (رابط غير موجود ⇒ ٤٠٤ ⇒ FontFace.load يرفض)، حتى يمكن رؤية ما يراه
       القارئ عند فشل الخط. لا أثر له بدون المفتاح. */
    if (/(^|[?&])nofont=1(&|$)/.test(location.search) &&
        /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return 'nofont-test.woff2';
    // الموضع الموثّق عند مزوّد الخطوط (Quran Foundation)، لا المضيف القديم
    return 'https://verses.quran.foundation/fonts/quran/hafs/v2/woff2/p' + pn + '.woff2';
  }
  /* 365: بيانات الأكواد هي ما لا تُرسم الصفحة الأولى بدونه.
     كان: فشل واحد يقفل المحاولة للجلسة كلها (state.qcfErr في الحارس)، فتبقى
     الشاشة الأولى بطاقة خطأ حتى إعادة تحميل كاملة. صار: ثلاث محاولات بفاصل
     متضاعف (٤٠٠ ثم ٨٠٠ مللي)، والخطأ لا يُقفل — زرّ «إعادة المحاولة» يمسحه
     ويعيد، ونجاح لاحق يرسم. */
  var __qcfTry = 0;
  function qcfKickCodes(force) {
    if (state.qcodes) return;
    if (state.qcfErr && !force) return;
    if (window.__QCF_CODES__) { state.qcodes = window.__QCF_CODES__; renderRead(); return; }
    var attempt = 0;
    function go() {
      fetch('data/qcf-codes.json', { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (d) {
        state.qcodes = d; state.qcfErr = ''; __qcfTry = 0;
        if (state.qcf) renderRead();
      }).catch(function (e) {
        attempt++; __qcfTry = attempt;
        if (attempt < 3) { setTimeout(go, 400 * Math.pow(2, attempt - 1)); return; }
        state.qcfErr = 'تعذّر تحميل بيانات الصفحة — تحقّق من الاتصال ثم أعد المحاولة. ' + (e && e.message ? e.message : e);
        renderRead();
      });
    }
    go();
  }
  document.addEventListener('click', function (e) {
    var d = e.target && e.target.closest && e.target.closest('[data-qcfdl]');
    if (d) {
      e.preventDefault();
      e.stopPropagation();
      dlPageNow(state.page || 1);
      return;
    }
    var b = e.target && e.target.closest && e.target.closest('[data-qcfretry]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    state.qcfErr = '';
    __qcfTry = 0;
    /* ٢ يناير: الزرّ كان يعيد طلب بيانات الأكواد وحدها. لو الفشل في خطّ الصفحة،
       كانت الحالة 'error' تمنع أي محاولة جديدة فيبقى الزرّ ميتًا. الآن يُمسح
       خطأ الخطّ للصفحة الحالية ويُعاد تحميله مع إعادة الرسم. */
    var __pn = state.page || 1;
    try { if (state.qfonts) delete state.qfonts[__pn]; } catch (eDel) {}
    renderRead();
    try { if (typeof qcfKickFont === 'function') qcfKickFont(__pn); } catch (eKick) {}
    qcfKickCodes(true);
  }, true);
  /* ---------- طبقة النصّ الحقيقي تحت رسوم الصفحة ----------
     وضع المصحف يرسم رموز خط المطبوع (codepoints)، فالتحديد والبحث وقارئ الشاشة
     لا يرون عربية. هنا تُبنى طبقة شقيقة لكل سطر: عناصر مثبّتة لا تشارك في تدفّق
     السطر، كل كلمة في صندوق رمزها، ونصّها الحقيقي من بيانات القرآن نفسها.
     لا تُغيّر رسمًا ولا تخطيطًا؛ واللمس يمرّ إلى الرموز في الفراغات بين الكلمات. */
  var __uLayerT = 0;
  function qcfTextLayerSoon() {
    if (__uLayerT) clearTimeout(__uLayerT);
    __uLayerT = setTimeout(function () { __uLayerT = 0; qcfTextLayer(); }, 90);
  }
  function qcfTextLayer() {
    var box = document.querySelector('.pg-wrap .m-lines');
    if (!box || !state.qcf || !state.mushaf) return;
    var old = box.querySelectorAll('.u-ln');
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var page = document.querySelector('.pg-wrap .m-page');
    var scale = (page && page.offsetWidth) ? page.getBoundingClientRect().width / page.offsetWidth : 1;
    if (!scale || !isFinite(scale)) scale = 1;
    var br = box.getBoundingClientRect();
    var frag = document.createDocumentFragment();
    var lns = box.querySelectorAll('.m-ln');
    for (var j = 0; j < lns.length; j++) {
      var ln = lns[j];
      if (ln.classList.contains('m-band') || ln.classList.contains('m-bas')) continue;
      var lr = ln.getBoundingClientRect();
      if (!lr.width || !lr.height) continue;
      var lay = document.createElement('div');
      lay.className = 'u-ln';
      lay.style.left = ((lr.left - br.left) / scale) + 'px';
      lay.style.top = ((lr.top - br.top) / scale) + 'px';
      lay.style.width = (lr.width / scale) + 'px';
      lay.style.height = (lr.height / scale) + 'px';
      var ays = ln.querySelectorAll('.ayah[data-s]');
      for (var k = 0; k < ays.length; k++) {
        var ay = ays[k];
        var sv = +ay.getAttribute('data-s'), av = +ay.getAttribute('data-a');
        var su = surah(sv);
        var words = su && su.verses && su.verses[av - 1] ? String(su.verses[av - 1]).split(/\s+/) : [];
        var holder = document.createElement('span');
        holder.className = 'ayah ayah-inline u-a';
        holder.setAttribute('data-s', sv);
        holder.setAttribute('data-a', av);
        holder.setAttribute('data-w0', ay.getAttribute('data-w0') || '1');
        var qs = ay.querySelectorAll('.q[data-w]');
        for (var m = 0; m < qs.length; m++) {
          var gi = +qs[m].getAttribute('data-w');
          var txt = words[gi - 1];
          if (!txt) continue;
          var qr = qs[m].getBoundingClientRect();
          var sp = document.createElement('span');
          sp.className = 'u';
          sp.textContent = txt + ' ';
          sp.style.left = ((qr.left - lr.left) / scale) + 'px';
          sp.style.width = (qr.width / scale) + 'px';
          holder.appendChild(sp);
        }
        if (holder.childNodes.length) lay.appendChild(holder);
      }
      if (lay.childNodes.length) frag.appendChild(lay);
    }
    box.appendChild(frag);
  }

  /* هل هذه الصفحة معروضة الآن؟ في الوجهين الصفحة الثانية تُرسم مع الأولى،
     لكن ردّ الخطّ كان يعيد الرسم على شرط state.page === pn وحده، فتبقى
     الثانية سكيلتونًا إلى الأبد (قياس: ١٥ m-skel و٠ q على ٢٧/٢٨، ١٠٠/١٠١…). */
  function pageVisible(pn) {
    if (state.page === pn) return true;
    var sp = spreadPair(state.page);
    return !!(sp && (sp.r === pn || sp.l === pn));
  }

    /* ---------- تحميل صامت لخطوط الصفحات المجاورة ----------
     القارئ يقرأ في البيت على الواي فاي، وينزل المسجد، فيجد الصفحة التي بعدها
     جاهزة. لا واجهة ولا إشعار ولا عدّاد: القراءة تسبق نفسها.
     ولا يُستهلك من باقة أحد: التحميل المسبق على الواي فاي أو 4G فقط. */
  var PF_NEXT = 3, PF_PREV = 2, PF_MAX = 40 * 1024 * 1024, PF_CACHE = 'quran-qcf-fonts';
  /* السقف: تليفون ضعيف (أقل من ٢ جيجا ذاكرة) يحمل نصف السقف. */
  function pfCap() {
    var dm = navigator.deviceMemory;
    return (typeof dm === 'number' && dm > 0 && dm < 2) ? 20 * 1024 * 1024 : PF_MAX;
  }
  /* سلّم بدل «كل حاجة أو لا حاجة»: الشبكة الضعيفة تأخذ استمرارية لا انقطاعًا.
     واي فاي/4G: ٣ قدّام و٢ ورا · 3G: صفحة واحدة قدّام · 2G/slow-2G: صفر ·
     «توفير البيانات»: صفر في كل الحالات. بلا أي رسالة للمستخدم. */
  function pfPlan() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c) return { n: 0, p: 0 };
    if (c.saveData) return { n: 0, p: 0 };
    var et = c.effectiveType;
    if (c.type === 'wifi' || c.type === 'ethernet' || et === '4g') return { n: PF_NEXT, p: PF_PREV };
    if (et === '3g') return { n: 1, p: 0 };
    return { n: 0, p: 0 };
  }
  function pfIndex() { try { return store.get('qcfidx', {}) || {}; } catch (e) { return {}; } }
  function pfKeep(pn) {
    var k = [], i;
    for (i = pn - PF_PREV; i <= pn + PF_NEXT; i++) if (i >= 1 && i <= 604) k.push(qcfUrl(i));
    return k;
  }
  function pfEvict(ix, keep) {
    var keys = Object.keys(ix), total = 0, i, u;
    for (i = 0; i < keys.length; i++) total += (ix[keys[i]].s || 0);
    var cap = pfCap();
    if (total <= cap) return ix;
    keys.sort(function (a, b) { return (ix[a].t || 0) - (ix[b].t || 0); });
    for (i = 0; i < keys.length && total > cap; i++) {
      u = keys[i];
      if (keep.indexOf(u) >= 0) continue;      // الصفحة الحالية وجيرانها لا تُمسح
      total -= (ix[u].s || 0);
      delete ix[u];
      if (window.caches) {
        (function (uu) { caches.open(PF_CACHE).then(function (c) { c.delete(uu); }).catch(function () {}); })(u);
      }
    }
    return ix;
  }
  function pfOne(pn) {
    if (!(pn >= 1 && pn <= 604)) return;
    if (state.qfonts[pn] === 'ok' || state.qfonts[pn] === 'loading') return;
    var u = qcfUrl(pn);
    fetch(u).then(function (r) {
      if (!r || !r.ok) return null;
      return r.blob();
    }).then(function (b) {
      if (!b) return;
      var ix = pfIndex();
      ix[u] = { s: b.size, t: Date.now() };
      store.set('qcfidx', pfEvict(ix, pfKeep(pn)));
    }).catch(function () {});
  }
  /* سطر واحد في الكونسول عند الإقلاع — للمقرّر لا للمستخدم: السقف الحالي،
     وعدد الخطوط المخزنة وحجمها. بلا أي واجهة. */
  (function pfBoot() {
    try {
      var ix = pfIndex(), ks = Object.keys(ix), tot = 0, i;
      for (i = 0; i < ks.length; i++) tot += (ix[ks[i]].s || 0);
      console.info('[qcf] cap=' + Math.round(pfCap() / 1048576) + 'MB fonts=' + ks.length +
        ' size=' + (Math.round(tot / 104857.6) / 10) + 'MB saveData=' + !!(navigator.connection && navigator.connection.saveData));
    } catch (e) {}
  })();
  var pfSeen = {};
  function prefetchAround(pn) {
    var plan = pfPlan();
    if (!plan.n && !plan.p) return;
    if (pfSeen[pn]) return;
    pfSeen[pn] = 1;
    var i;
    for (i = 1; i <= plan.n; i++) pfOne(pn + i);
    for (i = 1; i <= plan.p; i++) pfOne(pn - i);
  }

function qcfKickFont(pn) {
    var f = state.qfonts[pn];
    /* الخط قد يسقط بعد نجاح تحميله (المتصفح يرميه، أو الكاش مُسح). الحالة
       المحفوظة 'ok' عندنا لا تعني أنه ما زال في الجهاز: نتحقق منه فعليًا، وإن
       غاب نُعيد التحميل بدل أن تُرسم الصفحة بحروف مقطّعة بلا رسالة. */
    if (f === 'ok' && document.fonts && !document.fonts.check('16px QCF' + pn)) { state.qfonts[pn] = null; f = null; }
    if (f === 'loading' || f === 'ok') { prefetchAround(pn); return; }
    if (f && f.indexOf('error') === 0) return;
    state.qfonts[pn] = 'loading';
    var name = 'QCF' + pn;
    var face = new FontFace(name, 'url(' + qcfUrl(pn) + ')');
    face.load().then(function (loaded) {
      document.fonts.add(loaded);
      state.qfonts[pn] = 'ok';
      /* rev13: الحفظ صريح عند كل تحميل ناجح، لا اعتمادًا على عامل الخدمة وحده —
         فأول زيارة تسبق سيطرة العامل، والكاش يبقى فارغًا والعدّاد يقرأ صفرًا وهو
         يحمل ٨ خطوط. بعد هذا السطر: الكاش هو مصدر الرقم، ويتحرّك فورًا. */
      try {
        if (window.caches) {
          caches.open(PF_CACHE).then(function (c) {
            return c.match(qcfUrl(pn)).then(function (hit) {
              if (hit) return null;
              return fetch(qcfUrl(pn)).then(function (r) {
                if (!r || !r.ok) return null;
                return r.blob().then(function (bl) {
                  if (bl && bl.size >= QCF_MIN_BYTES) {
                    return c.put(qcfUrl(pn), new Response(bl, { headers: { 'content-type': 'font/woff2' } }));
                  }
                  return null;
                });
              });
            });
          }).then(function () { qcfReadySoon(); }).catch(function () {});
        }
      } catch (eStore) {}
      qcfReadySoon();           // الرقم يتحرّك قدام عينه، لا بعد إعادة تحميل
      prefetchAround(pn);
      if (state.qcf && pageVisible(pn)) renderRead();
      /* 425: fitLines يخرج بدري قبل وصول خط الصفحة (qfonts[pn]!=='ok') فلا يقيس
         شيئًا، ويبقى الصندوق على مقاسه الافتراضي 21.45px والنصّ يخرج عن الإطار.
         لا يُعاد النداء بعده. هنا نعيد fitPage مرّة واحدة بعد أن يصير الخط جاهزًا
         (نفس نمط إعادة النداء في مسار التجويد). لا تغيير في أي رقم هندسي. */
      setTimeout(function () { try { fitPage(); } catch (eFit) {} }, 120);
      setTimeout(function () { try { fitPage(); } catch (eFit2) {} }, 900);
      // بعد أن يصير الخط محفوظًا يعود السطر صامتًا وتستعيد الصفحة عرضها
      setTimeout(function () { if (state.qcf && pageVisible(pn)) qcfState(pn); }, 1400);
    }).catch(function (e) {
      state.qfonts[pn] = 'error';
      state.qcfErr = 'خط الصفحة ' + pn + ' لم يُحمّل من ' + qcfUrl(pn) + ' — ' +
        (e && e.message ? e.message : e);
      if (state.qcf && pageVisible(pn)) renderRead();
    });
  }
  /* ٢ يناير (rev12): تنزيل صفحة واحدة بطلب القارئ.
     الخطّ الكبير (≈١٥٠ ك.ب) يُنزَّل هنا ويُحفظ في نفس كاش عامل الخدمة الذي
     يقدّمه بلا شبكة، فلا مسار تنزيل ثانٍ ولا نسخة مكرّرة على الجهاز.
     الحجم يُتحقَّق منه قبل الحفظ: رد ٢٠٠ بصفر بايت كان يُخزَّن ويُقدَّم بعدها. */
  var QCF_MIN_BYTES = 4000;
  function dlPageNow(pn) {
    pn = pn || state.page || 1;
    if (!navigator.onLine) {
      state.qcfErr = 'لا يوجد اتصال — وصّل الإنترنت مرّة واحدة لتنزيل الصفحة، وبعدها تعمل بلا شبكة.';
      if (state.qcf && pageVisible(pn)) renderRead();
      return;
    }
    state.qcfErr = '';
    try { delete state.qfonts[pn]; } catch (e0) {}
    state.qfonts[pn] = 'loading';
    if (state.qcf && pageVisible(pn)) renderRead();
    fetch(qcfUrl(pn)).then(function (r) {
      if (!r || !r.ok) throw new Error('HTTP ' + (r ? r.status : '?'));
      return r.blob();
    }).then(function (bl) {
      if (!bl || bl.size < QCF_MIN_BYTES) throw new Error('ملف ناقص (' + (bl ? bl.size : 0) + ' بايت)');
      /* الحفظ هنا صريح، لا اعتمادًا على عامل الخدمة: أوّل زيارة قد تسبق سيطرة
         العامل، فلا يُخزَّن شيء ويصير «نزّل» وعدًا بلا رصيد. */
      if (window.caches) {
        try {
          caches.open(PF_CACHE).then(function (c) {
            return c.put(qcfUrl(pn), new Response(bl, { headers: { 'content-type': 'font/woff2' } }));
          }).catch(function () {});
        } catch (eC) {}
      }
      var ix = pfIndex();
      ix[qcfUrl(pn)] = { s: bl.size, t: Date.now() };
      store.set('qcfidx', pfEvict(ix, pfKeep(pn)));
      try { delete state.qfonts[pn]; } catch (e1) {}
      qcfKickFont(pn);          // يقرأ الخطّ من الكاش الذي كُتب للتوّ
      qcfReadyCount();
      setTimeout(function () { if (state.qcf && pageVisible(pn)) qcfState(pn); }, 1200);
    }).catch(function (e) {
      state.qfonts[pn] = 'error';
      state.qcfErr = 'تنزيل الصفحة ' + pn + ' لم ينجح — ' + (e && e.message ? e.message : e);
      if (state.qcf && pageVisible(pn)) renderRead();
    });
  }

  // سكيلتون بشكل الصفحة: إطارها مرسوم بالفعل، والسطور أشرطة رمادية فاتحة بنفس
  // عدد سطور الصفحة، فيبقى الصندوق ٥٩١ ولا يظهر فراغ أبيض قبل وصول الخط.
  // العرض صريح: .m-ln صندوق flex، والـspan الفارغ بلا عرض كان يُرسم صفر بكسل.
  var SKEL_W = [97, 89, 94, 99, 86, 93, 91, 97, 85, 95, 90, 98, 88, 94, 46];
  function qcfSkeleton(n) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<div class="m-ln"><span class="m-skel" style="width:' +
        SKEL_W[i % SKEL_W.length] + '%"></span></div>';
    }
    return out;
  }

  function qcfNote(kind, pn) {
    /* ٢ يناير (rev12): الزرّ صار «نزّل الصفحة دي» — تنزيل مقصود لخطّ هذه الصفحة
       وحدها. كان «إعادة المحاولة» يعيد المحاولة الصامتة نفسها، فإن كان الفشل في
       الخطّ بقي الزرّ بلا فائدة ظاهرة. زرّ التنزيل ينزّل الملفّ، يتحقّق من حجمه،
       يحفظه في كاش الخطوط، ثم يرسم الصفحة — فتعمل بلا إنترنت بعدها. */
    var dlBtn = '<button type="button" class="qcf-btn" data-qcfdl="1">نزّل الصفحة دي</button>';
    if (kind === 'error') {
      return '<div class="qcf-note qcf-err"><b>تعذّر رسم الصفحة بخط المطبوع</b><br>' +
        esc(state.qcfErr || 'خطأ غير معروف') + '<br>الصفحة ' + ar(pn) +
        '<br>' + dlBtn + '</div>';
    }
    if (kind === 'font') {
      // «جارٍ التحميل» كان كذبًا حين لا يوجد تحميل شغّال (بلا شبكة أو خط غير محفوظ)
      return '<div class="qcf-note">نزّل الصفحة لترسم وتعمل بلا إنترنت.' +
        '<br>' + dlBtn + '</div>';
    }
    return '<div class="qcf-note">جارٍ تحميل أكواد الصفحة…</div>';
  }
  // هل خط هذه الصفحة محفوظ على الجهاز؟ القارئ له حق أن يعرف قبل أن ينقطع
  // الاتصال، لا أن يكتشف ذلك في المصعد
  // السطر لا يأخذ من الصفحة إلا حين يكون له ما يقوله. الخبر السار — الخط
  // محفوظ — لا يستحق سطرًا دائمًا يضيّق الصفحة ٣٥ بكسل إلى الأبد، فلا يُقال
  // شيء أصلًا في هذه الحالة، وتستعيد الصفحة عرضها. وكل ما يحتاج من القارئ
  // فعلًا، أو تحذيرًا، يبقى ظاهرًا دائمًا ولا يُخفى أبدًا.
  function qcfSay(txt) {
    var box = document.querySelector('.pg-status'); if (!box) return;
    var sp = box.querySelector('.qcf-state');
    if (!sp) {
      sp = document.createElement('span');
      sp.className = 'qcf-state';
      sp.style.cssText = 'margin-inline-start:10px;opacity:.85';
      box.appendChild(sp);
      fitHeight();
    }
    sp.textContent = txt;
  }
  /* rev13: كم صفحة خطّها محفوظ على الجهاز، من نفس كاش عامل الخدمة الذي يقدّمه
     بلا شبكة — لا عدّاد منفصل يمكن أن يكذب. */
  var QCF_TOTAL = 604;
  function qcfReadyPaint(n) {
    var els = document.querySelectorAll('.qcf-ready'), i;
    for (i = 0; i < els.length; i++) els[i].textContent = ar(n) + '/' + ar(QCF_TOTAL);
  }
  var __qcfReadyT = 0;
  function qcfReadySoon() {
    if (__qcfReadyT) clearTimeout(__qcfReadyT);
    __qcfReadyT = setTimeout(function () { __qcfReadyT = 0; qcfReadyCount(); }, 350);
  }
  function qcfReadyCount() {
    if (!window.caches) return;
    try {
      caches.open(PF_CACHE).then(function (c) { return c.keys(); }).then(function (ks) {
        var n = 0, i;
        for (i = 0; i < ks.length; i++) if (/\/p\d+\.woff2$/i.test(ks[i].url)) n++;
        qcfReadyPaint(n);
      }).catch(function () {});
    } catch (e) {}
  }

  function qcfQuiet() {
    var box = document.querySelector('.pg-status'); if (!box) return;
    var sp = box.querySelector('.qcf-state');
    if (sp) { sp.parentNode.removeChild(sp); fitHeight(); }
  }
  function qcfState(pn) {
    // حالة حفظ خط الصفحة تخصّ التحميل للعمل بلا إنترنت، لا سطر كل صفحة:
    // مكانها قسم التنزيل، أو تنبيه مرة واحدة عند فتح صفحة غير محفوظة بلا شبكة.
    // وجودها هنا كان يطوّل سطر الحالة ٣٠ بكسل فيتغيّر مقياس الصفحة — قفزة.
    qcfQuiet();
  }

  function qcfLinesHTML(pn, lines) {
    if (!state.qcodes) {
      qcfKickCodes();
      // ولا «جارٍ تحميل الأكواد» بحجم ٢١٫٤٥: لا كلمة قبل أن تصير الصفحة جاهزة.
      if (state.qcfErr) return qcfNote('error', pn);
      return qcfSkeleton(lines.length);
    }
    if (state.qfonts[pn] !== 'ok') {
      qcfKickFont(pn);
      // لا نصّ قبل خطّ الصفحة. السطر الافتراضي كان يُرسم بحجم الصندوق ٢١٫٤٥
      // ثم تصغر الصفحة إلى ١٦٫٦٥٣ حين يصل الخطّ — قفزة ٢٢٪ يراها القارئ.
      // صفوف فارغة بنفس عدد السطور: الصندوق يبقى ٥٩١ بلا كلمة واحدة.
      if (String(state.qfonts[pn] || '').indexOf('error') === 0) return qcfNote('font', pn);
      return qcfSkeleton(lines.length);
    }
    var q = state.qcodes, out = '', seen2 = {};
    var FF = ' style="font-family:QCF' + pn + '"';
    var prevSurah = 0;
    lines.forEach(function (line, li) {
      if (!line) { out += '<div class="m-ln"' + FF + '></div>'; return; }
      if (typeof line[0] === 'string') {
        if (line[0] === 's') {
          // في وضع المصحف الشريط نسخة من المطبوع: الاسم وحده. عدد الآيات
          // ومكية/مدنية في فهرس السور، لا في هامش الصفحة.
          var sb = surah(line[1]);
          out += '<div class="m-ln m-band"' + FF + '><span class="m-carte">سُورَةُ ' +
            esc(sb.name) + '</span></div>';
        } else {
          out += '<div class="m-ln m-bas"' + FF + '>' + (surah(line[1]).basmalaText || BASMALA) + '</div>';
        }
        return;
      }
      var parts = [];
      var markA = (line[0] && typeof line[0] === 'object' && line[0][0] === 'n') ? line[0][1] : 0;
      if (markA) {
        var mrec = (q[prevSurah] || {})[markA] || {};
        if (mrec.e) parts.push('<span class="q q-med q-lead"' + FF + '>' + mrec.e + '</span>');
      }
      var nxtLn = lines[li + 1];
      var nextMark = (nxtLn && nxtLn[0] && typeof nxtLn[0] === 'object' && nxtLn[0][0] === 'n') ? nxtLn[0][1] : 0;
      var lastRun = null;
      line.forEach(function (r2) { if (r2 && typeof r2[0] === 'number') lastRun = r2; });
      line.forEach(function (run) {
        if (!run || typeof run[0] !== 'number') return;
        var vs = run[0], va = run[1], w0 = run[2], w1 = run[3];
        var rec = (q[vs] || {})[va];
        if (!rec || !rec.w) { state.qcfErr = 'لا أكواد للآية ' + vs + ':' + va + ' (صفحة ' + pn + ')'; return; }
        // الجدول مبنيّ على تقسيم المطبوع نفسه: كلمة بكلمة، ومدالية الآية في e.
        // كلمة فارغة (رمزها '') هي نصف زوج رسمه المطبوع رسمة واحدة: تُحفظ
        // مكانها للمس ولا ترسم شيئًا.
        var arr = rec.w, n = arr.length;
        var id = seen2[vs + ':' + va] ? '' : ' id="a' + va + '"';
        seen2[vs + ':' + va] = 1;
        var inner = '';
        for (var i = w0; i <= w1 && i <= n; i++) {
          inner += '<span class="q"' + FF + ' data-w="' + i + '">' + (arr[i - 1] || '') + '</span>';
        }
        if (w1 >= n && rec.e && !(run === lastRun && nextMark === va)) inner += '<span class="q q-med"' + FF + '>' + rec.e + '</span>';
        parts.push('<span class="ayah ayah-inline vwrap"' + id + FF + ' data-s="' + vs + '" data-a="' + va +
          '" data-w0="' + w0 + '">' + inner + '</span>');
      });
      out += '<div class="m-ln"' + FF + '>' + parts.join('') + '</div>';
      if (lastRun) prevSurah = lastRun[0];
    });
    if (state.qcfErr) return qcfNote('error', pn);
    return out;
  }

  /* مؤشّر ما بقي من الجزء (البند ٦٣): شريط رفيع في هامش التطبيق خارج إطار
     الصفحة، لا داخله. الهامش مقيس: ١١ px على ٣٩٠ و٦٠ px على ٣٦٠، فالشريط
     عرضه ٣ px لا يلمس رسم المطبوع ولا يضغط نصّه. ولا يظهر إلا في صفحة مصحف. */
  var juzPagesCache = null;
  function juzPageRange(j) {
    if (!juzPagesCache) {
      juzPagesCache = {};
      var m = state.mushaf || {};
      Object.keys(m).forEach(function (k) {
        var pn = +k; if (!pn) return;
        var jj = m[k] && m[k].j; if (!jj) return;
        if (!juzPagesCache[jj]) juzPagesCache[jj] = [pn, pn];
        else {
          if (pn < juzPagesCache[jj][0]) juzPagesCache[jj][0] = pn;
          if (pn > juzPagesCache[jj][1]) juzPagesCache[jj][1] = pn;
        }
      });
    }
    return juzPagesCache[j] || null;
  }
  function juzBarHTML(pn) {
    var m = state.mushaf || {};
    if (pn <= 2) return '';   // الصفحتان ١ و٢ إطارهما ممتدّ إلى الحافة: لا هامش فيهما
    var j = m[pn] && m[pn].j;
    if (!j) return '';
    var r = juzPageRange(j);
    if (!r) return '';
    var total = r[1] - r[0] + 1;
    var at = pn - r[0] + 1;
    if (total < 2) return '';
    var pct = Math.round((at / total) * 100);
    return '<div id="juzbar" role="progressbar" aria-valuemin="1" aria-valuemax="' + total +
      '" aria-valuenow="' + at + '" aria-label="الجزء ' + ar(j) + ' — الصفحة ' + ar(at) +
      ' من ' + ar(total) + '"' +
      ' style="position:absolute;left:-9px;top:50%;transform:translateY(-50%);' +
      'width:7px;height:150px;border-radius:4px;background:rgba(15,91,70,.14);z-index:5;pointer-events:none">' +
      '<span style="position:absolute;inset-inline:0;bottom:0;height:' + pct + '%;' +
      'background:#0f5b46;border-radius:4px"></span>' +
      '</div>';
  }

  /* موضع الشريط يُقاس بعد الرسم: الهامش الحرّ على ٣٩٠ هو ١١ px وعلى ٣٦٠
     ٦٠ px، وفي الصفحتين ١ و٢ يمتدّ إطار المطبوع إلى ٢ px فلا هامش. يُوضع في
     أوسع الهامشين، وإن لم يوجد ٦ px يُخفى — ولا يغطّي المطبوع في حال. */
  /* الشريط يُثبَّت بالـCSS داخل .pg-wrap (left:-9px) فلا يحتاج قياسًا في وقت
     الرسم: القياس كان يقع قبل استقرار حجم الصفحة فيقرأ هامشًا صفرًا ويخفيه.
     والصفحتان ١ و٢ لا شريط فيهما (إطارهما ممتدّ إلى الحافة). */
  function placeJuzBar() {
    var frame = document.querySelector('.pg-wrap .m-page');
    if (!frame) return;
    if (frame.querySelector('#juzbar')) return;
    var html = juzBarHTML(state.page || state.drawnPage);
    if (!html) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var node = tmp.firstChild;
    if (node) frame.appendChild(node);
  }

  /* F1: التلوين عرضٌ بالآية لا بالصفحة (رمز الكلمة في المطبوع لا يحتمل لون
     حرف)، فحين ينتقل القارئ إلى التلوين من صفحة يجب أن ينتقل العنوان معه إلى
     مسار الآيات نفسه، وإلا قال العنوان «صفحة ٢٥» والشاشة تعرض سورة البقرة.
     الموضع يُحفظ: أوّل آية في الصفحة التي كان عليها. */
  function firstAyahOfPage(pn) {
    var pg = (state.mushaf || {})[pn];
    if (!pg || !pg.l) return null;
    for (var i = 0; i < pg.l.length; i++) {
      var line = pg.l[i];
      if (!line) continue;
      for (var j = 0; j < line.length; j++) {
        var r = line[j];
        if (r && typeof r === 'object' && typeof r[0] === 'number') return { s: r[0], a: r[1] };
      }
    }
    return null;
  }
  function colourTarget() {
    if (!state.tajweed || state.mode !== 'verses') return null;
    if (location.hash.indexOf('#/page/') !== 0) return null;
    return firstAyahOfPage(state.page);
  }
  /* العكس أيضًا: إن أُطفئ التلوين والشاشة عرض آيات، فالعنوان #/read/<s> لم يعد
     يصف ما يُعرض (المطبوع). يُعاد إلى صفحة الموضع الحالي. */
  function addressFollowsPage() {
    if (state.tajweed || state.mode === 'verses') return;
    if (location.hash.indexOf('#/read/') !== 0) return;
    var pn = (state.page && state.mushaf && state.mushaf[state.page]) ? state.page
           : pageOfVerse(state.s, state.a || 1);
    if (!pn) return;
    try { history.replaceState(null, '', '#/page/' + pn); } catch (e) {}
  }
  function addressFollowsColour(at) {
    if (!at) return;
    // العنوان يسمّي ما يُعرض: سورة الآيات. لا نكتب /a/N لأن إعادة تحميل ذلك
    // المسار تبدأ من أوّل السورة اليوم، فيَعِد العنوان بموضع لا يبلغه.
    try { history.replaceState(null, '', '#/read/' + at.s); } catch (e) {}
  }

  /* البند ٧٨: آخر ثلاث صفحات فتحها القارئ، على جهازه وحده. تُكتب عند كل صفحة
     تُرسم، وتُقرأ في ورقة «المزيد» كروابط تعود إلى الصفحة نفسها. لا حساب ولا
     إرسال. */
  function rememberPage(pn) {
    pn = +pn;
    if (!pn || pn < 1 || pn > 604) return;
    var list = store.get('recentpages', []) || [];
    if (!Array.isArray(list)) list = [];
    list = list.filter(function (x) { return +x !== pn; });
    list.unshift(pn);
    if (list.length > 3) list = list.slice(0, 3);
    store.set('recentpages', list);
  }
  function recentPagesRow() {
    var list = store.get('recentpages', []) || [];
    if (!Array.isArray(list) || !list.length) return '';
    return moreRow('آخر ما فتحت', list.map(function (p) { return 'ص ' + ar(p); }).join(' · '), 'recent') +
      '<div class="chips" id="recent-pages">' + list.map(function (p) {
        return '<button class="chip-btn" type="button" data-more="recentpage" data-recentpage="' + p + '">صفحة ' + ar(p) + '</button>';
      }).join('') + '</div>';
  }

  /* البند ٧٤: علامة السجدة ۩ على صفحة المطبوع. الرمز في نصّ الطبعة في خمس
     عشرة آية، لكن الصفحة تُرسم برمز واحد لكل كلمة فلا يظهر فيها. نرسمه طبقةً
     فوق الآية: لا يُضاف إلى نصّها، ولا إلى المنسوخ أو البحث.
     والآية قد تمتدّ على عدّة مقاطع سطرية، فتُعلَّم **آخر** قطعة لها فقط: العلامة
     تقول «تنتهي السجدة هنا»، لا «هذه الآية سجدة» في كل مقطع. */
  var SAJDA = null;
  function sajdahSet() {
    if (SAJDA) return SAJDA;
    if (!state.data || !state.data.surahs) return {};
    SAJDA = {};
    var arr = state.data.surahs;
    for (var i = 0; i < arr.length; i++) {
      var vs = arr[i].verses || [];
      for (var j = 0; j < vs.length; j++) {
        if (vs[j] && vs[j].indexOf('\u06e9') >= 0) SAJDA[arr[i].n + ':' + (j + 1)] = 1;
      }
    }
    return SAJDA;
  }
  function sjCss() {
    if (document.getElementById('sj-css')) return;
    var st = document.createElement('style');
    st.id = 'sj-css';
    st.textContent = '.sj-mark::after{content:"\\06E9";font-family:inherit}';
    (document.head || document.documentElement).appendChild(st);
  }
  function markSajdah() {
    var set = sajdahSet();
    var spans = document.querySelectorAll('.pg-wrap .ayah[data-s][data-a]');
    var last = {};
    for (var i = 0; i < spans.length; i++) {
      var key = spans[i].getAttribute('data-s') + ':' + spans[i].getAttribute('data-a');
      last[key] = spans[i];   // آخر مقطع للآية في ترتيب الصفحة
    }
    Object.keys(last).forEach(function (k) {
      if (!set[k]) return;
      var host = last[k];
      if (host.querySelector('.sj-mark')) return;
      host.style.position = 'relative';
      // الرمز يُرسم بـCSS (::after) لا كنصّ داخل العنصر: فلا يدخل في
      // textContent للآية، ولا في نسخ يقرأ من الشاشة.
      sjCss();
      var m = document.createElement('span');
      m.className = 'sj-mark';
      m.setAttribute('role', 'img');
      m.setAttribute('aria-label', 'موضع سجدة');
      m.style.cssText = 'position:absolute;inset-inline-start:-0.15em;top:-0.8em;font-size:.72em;line-height:1;opacity:.85;pointer-events:none;font-family:inherit';
      host.appendChild(m);
    });
  }

  function pageHTML(pn) {
    var m = state.mushaf || {}, page = m[pn];
    if (!page) return '<div class="empty">هذه الصفحة غير محفوظة. تحتاج اتصالًا بالإنترنت لفتحها أول مرة.</div>';
    // الصفحة الأولى تُرسم على لوحة ٣٩٠×٨٤٤ كما في ورقة التركيب: الزخرفة خلف النص،
    // وإطارنا وشريطنا لا يُرسمان عليها. الصفحات ٢–٦٠٤ كما هي بلا تغيير.
    if (pn <= 2) return openingHTML(pn);
    // رأس الصفحة يسمّي ما يسمّيه المطبوع: السورة التي تبدأ في هذه الصفحة،
    // فإن لم تبدأ فيها سورة فالسورة التي لها أكثر أسطرها. وصفحة تحمل سورًا
    // قصارًا تسمّي كل سورة تبدأ فيها، كما في صفحة ٦٠٤.
    var hh = pageHead(pn);
    // شرطان من المطبوع نفسه: سورة تملك أكثر من نصف أسطر الصفحة تُسمّى وحدها
    // (٢٣٥ هود، ٢٩٣ الإسراء، ٥٢٠ ق)، وإن لم تملك سورة أكثر من النصف سمّيت
    // كل سورة تبدأ في الصفحة وحدها، دون السورة التي تفتحها وهي ماضية
    // (٥٩٦ الضحى والشرح، ٦٠٣ الكافرون والنصر والمسد، ٦٠٤ ثلاث سور).
    var headName = esc(hh ? hh.name : surah(state.s).name);
    var headNum = hh && hh.num ? ' ' + hh.num : '';
    var rp = rubOfPage(pn);
    var html = pageDefs() + (state.qcf ? qcfStyle() : '') + '<div class="m-page' + (pn % 2 === 0 ? ' m-verso' : '') + '"><div class="m-frame">' +
      '<svg class="m-bord" aria-hidden="true" focusable="false" preserveAspectRatio="none">' +
        '<rect x="0" y="0" width="100%" height="100%" fill="url(#m-arab)"/>' +
      '</svg>' +
      '<svg class="m-corner m-corner-tl" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-tr" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-bl" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-br" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '</div><div class="m-inner">';
    // ٣٢٠: الأربع حقول ما بيسعوش ١٢ مرسومة، فيتنازل «ربع» — والقرار بعرض
    // الشاشة لا بمقياس الصفحة، حتى لا يتغيّر شكل الشريط من صفحة لصفحة.
    var dropQuarter = (window.innerWidth || 360) < 360;
    html += '<div class="m-top">' +
      '<span class="m-grp" style="display:flex;gap:6px;align-items:center">' +
        /* F299a: لغة واحدة مع سطر الميتاداتا — أرقام بلا «ال» */
        '<span class="m-cart" style="font-size:calc(var(--pgw) * .026)">جزء ' + ar(page.j) + '</span>' +
        '<span class="m-cart" data-cart="surah" data-short="' + headName + headNum + '" style="font-size:calc(var(--pgw) * .026)">' + headName + headNum + '</span>' +
      '</span>' +
      '<span class="m-grp" style="display:flex;gap:6px;align-items:center">' +
        '<span class="m-cart" style="font-size:calc(var(--pgw) * .026)">حزب ' + ar(rp.h) + '</span>' +
        (dropQuarter ? '' : '<span class="m-cart" style="font-size:calc(var(--pgw) * .026)">ربع ' + ar(rp.q) +
          (rp.q === 3 ? ' · النصف' : '') + '</span>') +
      '</span></div>';
    // the print's two opening pages carry fewer lines and spread them over the
    // whole page; a page that is genuinely sparse does the same here
    var filled = page.l.filter(function (l) { return !!l; }).length;
    var lines = filled <= 11 ? page.l.filter(function (l) { return !!l; }) : page.l;
    // لا شريط في رأس صفحة تبدأ بسورة: المطبوع لا يرسمه هناك، واسم السورة
    // في هامش الصفحة وحده. الشريط المرسوم في المطبوع سطرٌ في آخر الصفحة
    // التي قبلها، يأتي من البيانات بوصفه ['s', n] ويأخذ سطره من الخمسة عشر.
    // (رسم شريط هنا كان يضيف سطرًا لا وجود له في المطبوع ويكسر التقسيم.)
    html += '<div class="m-lines' + (filled <= 11 ? ' m-sparse' : '') + (state.qcf ? ' m-qcf' : '') +
      '"' + (state.qcf ? ' style="font-family:QCF' + pn + '"' : '') + '>';
    var seen = {};
    /* 431: سورة السطر تُتتبَّع على مستوى الصفحة لا من أوّل توكِن في السطر.
       كان `lineSurah = line[0][0]`، والسطر الذي يبدأ بعلامة رقم آية ['n',a]
       يأخذ الحرف 'n' بدل رقم السورة، فتصير أرقام آيته غير قابلة للفتح، وكل
       قراءة لـdata-s من السطر تغلط. البداية من أوّل مقطع (run) في الصفحة،
       ثم يُحدَّث عند كل شريط سورة أو مقطع ينتمي لسورة أخرى. */
    var curSurah = 0;
    (function () {
      for (var i0 = 0; i0 < lines.length; i0++) {
        var L0 = lines[i0];
        if (!L0 || typeof L0[0] === 'string') continue;
        for (var j0 = 0; j0 < L0.length; j0++) {
          var t0 = L0[j0];
          if (t0 && typeof t0[0] === 'number') { curSurah = t0[0]; return; }
        }
      }
    })();
    if (state.qcf) html += qcfLinesHTML(pn, lines); else lines.forEach(function (line, idx) {
      // remember where the line sits before it is trimmed below: indexOf on the
      // trimmed copy never matches, which drew the ayah number twice
      var oi = page.l.indexOf(line);
      var li = oi + 1;
      if (!line) { html += '<div class="m-ln"></div>'; return; }
      if (typeof line[0] === 'string') {
        if (line[0] === 's') {
          // الشريط في الوضعين — وضع المصحف ووضع التجويد — الاسم وحده، كما في
          // المطبوع. عدد الآيات ومكية/مدنية بيانات تنزيل لا يطبعها المطبوع،
          // وموضعهما فهرس السور، فلا يُلبَسان ثوب المطبوع هنا.
          var sb = surah(line[1]);
          curSurah = line[1];   /* 431: السورة الجديدة تسري على ما بعد الشريط */
          html += '<div class="m-ln m-band"><span class="m-carte">سُورَةُ ' +
            esc(sb.name) + '</span></div>';
        } else {
          html += '<div class="m-ln m-bas">' + (surah(line[1]).basmalaText || BASMALA) + '</div>';
        }
        return;
      }
      var lnS = 0;
      for (var q1 = 0; q1 < line.length; q1++) {
        var tq = line[q1];
        if (tq && typeof tq[0] === 'number') { lnS = tq[0]; break; }
      }
      if (lnS) curSurah = lnS;
      var parts = [], lineSurah = curSurah || (line[0] && line[0][0]);
      var leadA = (line[0] && typeof line[0] === 'object' && line[0][0] === 'n') ? line[0][1] : 0;
      if (leadA) {
        parts.push(medallion(leadA));
        line = line.slice(1);
        if (!line.length) { html += '<div class="m-ln">' + parts.join('') + '</div>'; return; }
      }
      // سطر يبدأ برقم آية: المطبوع يضع الرقم في أول السطر التالي
      // رقم الآية لا يُرسم في أول السطر التالي: المطبوع يضعه في آخر سطر
      // تنتهي فيه الآية، بعد كلمتها الأخيرة. العلامة ['n',a] في البيانات
      // كانت تجعله يتصدّر السطر التالي فتُقرأ الآية منتهية في غير موضعها.
      if (typeof line[0] === 'object' && line[0] && line[0][0] === 'n') {
        line = line.slice(1);
        if (!line.length) { html += '<div class="m-ln"></div>'; return; }
      }
      var nxtLine = oi >= 0 ? page.l[oi + 1] : lines[idx + 1];
      var leadA = (nxtLine && nxtLine[0] && nxtLine[0][0] === 'n') ? nxtLine[0][1] : 0;
      line.forEach(function (run) {
        var vs = run[0], va = run[1], w0 = run[2], w1 = run[3];
        var ex = m._x && m._x[vs + ':' + va];
        var words = ex ? ex.map(esc) : verseWords(vs, va);
        var id = seen[vs + ':' + va] ? '' : ' id="a' + va + '"';
        seen[vs + ':' + va] = 1;
        parts.push('<span class="ayah ayah-inline vwrap"' + id + ' data-s="' + vs + '" data-a="' + va + '" data-w0="' + w0 + '">');
        // لا تُضاف أي علامة من خارج النص: علامات الوقف والسجدة التي تراها
        // هي حروف النص نفسه كما جاء من مصدره، فلا طبقة زائدة ولا احتمال خطأ.
        for (var i = w0; i <= w1 && i <= words.length; i++) {
          parts.push('<span class="w">' + words[i - 1] + '</span>');
        }
        parts.push('</span>');
        if (w1 >= words.length && leadA !== va) parts.push(medallion(va));
      });
      html += '<div class="m-ln" data-s="' + lineSurah + '">' + parts.join('') + '</div>';
    });
    html += '</div>';
    html += '<div class="m-num">' + ar(pn) + '</div>';
    html += '</div></div>';
    return html;
  }

  function turnPage(d) {
    var m = state.mushaf || {};
    var sp = spreadPair(state.page);
    if (sp && (d === 1 || d === -1)) {
      var pn2 = state.page + d * 2;
      if (pn2 < 2) pn2 = 2;
      if (!m[pn2]) return;
      state.page = pn2;
      state.pageSurah = state.s;
      store.set('page', pn2);
      pushPageHash(pn2);
      renderRead();
      return;
    }
    var pn = (state.page || 1) + d;
    if (!m[pn]) return;
    state.page = pn;
    state.pageSurah = state.s;
    store.set('page', pn);
    pushPageHash(pn);
    renderRead();
  }

  // start page of every surah, derived from the page map: the page where the
  // surah's first word sits. Nothing is typed in by hand.
  function surahStartPages() {
    if (state.surahPages) return state.surahPages;
    var m = state.mushaf || {}, out = {};
    for (var pn = 1; pn <= 604; pn++) {
      var pg = m[pn];
      if (!pg) continue;
      for (var i = 0; i < pg.l.length; i++) {
        var ln = pg.l[i];
        if (!ln) continue;
        for (var k = 0; k < ln.length; k++) {
          var r = ln[k];
          if (r && typeof r[0] === 'number' && r[1] === 1 && !out[r[0]]) out[r[0]] = pn;
        }
      }
    }
    state.surahPages = out;
    return out;
  }

  // Arabic count agreement: 3-10 take the plural (آيات), 11 and up the
  // singular (آية), as in the print.
  function ayahWord(n) { return (n >= 3 && n <= 10) ? 'آيات' : 'آية'; }


  // ---- adhkar ------------------------------------------------------------
  function loadAdhkar(then) {
    if (state.adh) { if (then) then(); return; }
    var p = window.__ADHKAR__ ? Promise.resolve(window.__ADHKAR__)
      : fetch('adhkar.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.adh = d; if (then) then(); })
      .catch(function () { state.adh = null; });
  }

  // ---- حصن المسلم -------------------------------------------------------
  function loadHisn(then) {
    if (state.hisn) { if (then) then(); return; }
    var p = window.__HISN__ ? Promise.resolve(window.__HISN__)
      : fetch('data/hisn-v2.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.hisn = d; if (then) then(); })
      .catch(function () { state.hisn = null; });
  }

  // Arabic count agreement: the dual has its own form, 3-10 take the plural,
  // 11 and up the singular with tanwin.
  // A grade the book does not settle (e.g. «غير محقق») must not wear the green
  // of صحيح. Three states: صحيح, حسن, and neither, which stays neutral paper.
  function gradeCls(g) { return g === 'حسن' ? 'is-hasan' : 'is-sahih'; }
  function gradeStyle(g) {
    return (g === 'صحيح' || g === 'حسن') ? ''
      : ' style="background:var(--paper-2);color:var(--ink-faint);border-color:var(--line)"';
  }

  function hisnCount(n) {
    if (n === 1) return 'ذكر واحد';
    if (n === 2) return 'ذكران';
    if (n >= 3 && n <= 10) return ar(n) + ' أذكار';
    return ar(n) + ' ذكرًا';
  }
  function repCount(n) {
    if (n === 1) return 'تكرار واحد';
    if (n === 2) return 'تكراران';
    if (n >= 3 && n <= 10) return ar(n) + ' تكرارات';
    return ar(n) + ' تكرارًا';
  }
  function repText(n) {
    if (n === 1) return 'مرة واحدة';
    if (n === 2) return 'مرتان';
    if (n >= 3 && n <= 10) return ar(n) + ' مرات';
    return ar(n) + ' مرة';
  }

  function dayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  // the count survives closing the app: kept per item, per set, and reset when
  // the day changes, because these are said once a day.
  function adhCounts() {
    var c = store.get('adhCounts', null);
    if (!c || !c.day || c.day !== dayKey() || !c.m || !c.e) {
      c = { day: dayKey(), m: {}, e: {} };
      store.set('adhCounts', c);
    }
    return c;
  }

  function adhPickSet() {
    if (state.adhSet) return state.adhSet;
    var h = new Date().getHours();
    return (h >= 4 && h < 16) ? 'm' : 'e';
  }

  function adhLeft(counts, set, it) {
    var v = counts[set][it.id];
    return v === undefined ? it.count : v;
  }

  function renderAdhkar() {
    state.view = 'adhkar';
    setTab('adhkar');
    if (!state.adh) {
      loadAdhkar(function () { if (state.view === 'adhkar') renderAdhkar(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الأذكار…</div>';
      return;
    }
    var set = adhPickSet();
    var counts = adhCounts();
    var list = state.adh[set === 'm' ? 'morning' : 'evening'] || [];
    setTopbar({
      title: 'المكتبة',
      sub: (set === 'm' ? 'أذكار الصباح' : 'أذكار المساء') + ' · ' + ar(list.length) + ' ' + (list.length >= 3 && list.length <= 10 ? 'أذكار' : (list.length === 1 ? 'ذكر' : 'ذكرًا'))
    });
    function libTile(to, title, sub, wide) {
      return '<button class="lib-tile' + (wide ? ' wide' : '') + '" type="button" data-act="go" data-to="' + to + '">' +
        '<span class="lt-t">' + title + '</span>' +
        '<span class="lt-s">' + sub + '</span></button>';
    }
    var searching = !!(state.libQ && state.libQ.trim().length >= 2);
    var html = pageDefs() + '<div class="idx adh">' +
      '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في المكتبة: ذكر، حديث، قصة، سؤال" id="libq" type="search" inputmode="search" placeholder="ابحث في المكتبة: ذكر، حديث، قصة، سؤال" value="' +
      esc(state.libQ || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="lib-res"' + (state.libQ && state.libQ.trim().length >= 2 ? '' : ' style="display:none"') + '></ul>' +
      '<div id="lib-cards"' + (searching ? ' style="display:none"' : '') + '>' +
      '<div class="lib-grid">' +
        '<button class="lib-tile" type="button" data-act="adh-jump">' +
          '<span class="lt-t">أذكار الصباح والمساء</span>' +
          '<span class="lt-s">بعدّاد لكل ذكر، صباحًا ومساءً</span></button>' +
        '<button class="lib-tile" type="button" data-act="night-open">' +
          '<span class="lt-t">قبل النوم</span>' +
          '<span class="lt-s">أذكار النوم بخط أكبر، بضغطة واحدة</span></button>' +
        libTile('#/hisn', 'حصن المسلم', 'أذكار الكتاب والسنة، مع التخريج والدرجة') +
        libTile('#/ruqya', 'الرقية الشرعية', 'من القرآن والسنة، وكل ذكر تحته دليله ودرجته', true) +
        libTile('#/riyad', 'رياض الصالحين', '١٨٩٦ حديثًا في ٣٧٢ بابًا، بترقيم المطبوع وصفحته', true) +
        libTile('#/nawawi', 'الأربعون النووية', '٤٢ حديثًا، مع التخريج والدرجة تحت كل حديث', true) +
        libTile('#/qisas', 'قصص القرآن', 'بألفاظ المصحف نفسه') +
        libTile('#/sira', 'السيرة النبوية', 'من المولد إلى الوفاة') +
        libTile('#/istighfar', 'برنامج الاستغفار اليومي', 'عدّاد يعمل بلا اتصال، وتذكير في وقت تختاره', true) +
      '</div>' +
      '<div class="section-label">لمن يسأل</div>' +
      '<div class="lib-grid">' +
        libTile('#/intro', 'التعريف بالإسلام', 'لمن يسأل أول مرة') +
        libTile('#/answers', 'أسئلة وأجوبة', 'بلا مواربة') +
      '</div>' +
      '</div>' +
      '';
    html += '<div id="adh-rest"' + (searching ? ' style="display:none"' : '') + '>';
    html += '<div class="idx-band">' +
      '<span class="m-rnd">' + ar(list.length) + (list.length >= 3 && list.length <= 10 ? ' أذكار' : ' ذكرًا') + '</span>' +
      '<span class="m-carte">الأذكار</span>' +
      '<span class="m-word">' + (set === 'm' ? 'صباح' : 'مساء') + '</span>' +
      '</div>';
    html += '<div class="adh-seg">' +
      '<button type="button" data-act="adh-set" data-v="m" aria-pressed="' + (set === 'm') + '">الصباح</button>' +
      '<button type="button" data-act="adh-set" data-v="e" aria-pressed="' + (set === 'e') + '">المساء</button>' +
      '</div>';
    list.forEach(function (it) {
      var left = adhLeft(counts, set, it);
      var txt = (set === 'e' && it.evening) ? it.evening : it.text;
      html += '<div class="adh-card' + (left <= 0 ? ' is-done' : '') + '" id="adh-' + esc(it.id) + '">' +
        (it.parts && it.parts.length
          ? it.parts.map(function (pt) {
              return '<div class="adh-part"><div class="adh-part-n">' + esc(pt.n) + '</div>' +
                '<div class="adh-text">' + esc(pt.t) + '</div></div>';
            }).join('')
          : '<div class="adh-text">' + esc(txt) + '</div>') +
        '<div class="adh-foot">' +
          '<button class="adh-count" type="button" data-act="adh-count" data-id="' + it.id + '"' +
            ' aria-label="عدّ التكرار">' + (left > 0 ? ar(left) : '✓') + '</button>' +
          '<div class="adh-src">' + esc(it.ref) + ' · ' + esc(it.grade) + '</div>' +
          (it.note ? '<div class="adh-src">' + esc(it.note) + '</div>' : '') +
        '</div>' +
      '</div>';
    });
    html += '<div class="adh-note">الأذكار من «حصن المسلم» للإمام سعيد بن علي بن وهف القحطاني، ' +
      'ونص كل ذكر وتخريجه من الحديث المذكور تحته.</div>';
    html += '</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    var lq = $('#libq');
    if (lq) {
      lq.addEventListener('input', function () {
        state.libQ = lq.value;
        libPaint(lq.value);
      });
      if (state.libQ && state.libQ.trim().length >= 2) libPaint(state.libQ);
    }
    window.scrollTo(0, 0);
    if (pendingAnchor) anchorKick(0);
  }

  // ---- بحث المكتبة: يبحث في نصّ كل ما في المكتبة، لا في العناوين وحدها -----
  //
  // One box over the whole library. The index is built the first time a query
  // reaches two letters, from the same files each section already loads, and
  // kept in memory after that. Matching is on letters only: harakat, tatweel
  // and the different shapes of alef, ya and ta marbuta are folded, because
  // nobody types the vowels.

  var LIB_NORM = { '\u064B': '', '\u064C': '', '\u064D': '', '\u064E': '', '\u064F': '',
    '\u0650': '', '\u0651': '', '\u0652': '', '\u0653': '', '\u0654': '', '\u0655': '',
    '\u0656': '', '\u0657': '', '\u0658': '', '\u0670': '', '\u06D6': '', '\u06D7': '',
    '\u06D8': '', '\u06D9': '', '\u06DA': '', '\u06DB': '', '\u06DC': '', '\u06DD': '',
    '\u06DE': '', '\u06DF': '', '\u06E0': '', '\u06E1': '', '\u06E2': '', '\u06E3': '',
    '\u06E4': '', '\u06E5': '', '\u06E6': '', '\u06E7': '', '\u06E8': '', '\u06E9': '',
    '\u06EA': '', '\u06EB': '', '\u06EC': '', '\u06ED': '', '\u0640': '',
    '\u0623': '\u0627', '\u0625': '\u0627', '\u0622': '\u0627', '\u0671': '\u0627',
    '\u0649': '\u064A', '\u0626': '\u064A', '\u0624': '\u0648', '\u0629': '\u0647',
    '\u0621': '' };

  function libNorm(s) {
    if (!s) return '';
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      out += (LIB_NORM.hasOwnProperty(ch) ? LIB_NORM[ch] : ch);
    }
    return out.replace(/[\u200C-\u200F\u0610-\u061A]/g, '').replace(/[^\u0621-\u064A0-9a-zA-Z\u0600-\u06FF ]+/g, ' ')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function libDeepText(o, acc) {
    if (o === null || o === undefined) return acc;
    if (typeof o === 'string') { acc.push(o); return acc; }
    if (typeof o === 'number') return acc;
    if (Object.prototype.toString.call(o) === '[object Array]') {
      for (var i = 0; i < o.length; i++) libDeepText(o[i], acc);
      return acc;
    }
    if (typeof o === 'object') {
      for (var k in o) {
        if (!o.hasOwnProperty(k)) continue;
        if (k === 'id' || k === 'i' || k === 'u' || k === 'src' || k === 'q_ayah' || k === 'sets') continue;
        libDeepText(o[k], acc);
      }
    }
    return acc;
  }

  function libEntry(sec, title, sub, to, raw) {
    return { sec: sec, title: title, sub: sub || '', to: to, raw: raw || '', n: libNorm(raw || '') };
  }

  function libBuild(cb) {
    if (state.libIdx) { cb(); return; }
    if (state.libIdxLoading) { state.libIdxWait.push(cb); return; }
    state.libIdxLoading = true;
    state.libIdxWait = [cb];
    var files = ['adhkar.json', 'qisas.json', 'intro.json', 'answers.json', 'sira.json',
      'data/hisn-v2.json', 'data/nawawi.json', 'data/ruqya-v2.json', 'data/riyad.json',
      'data/istighfar.json'];
    Promise.all(files.map(function (f) {
      return fetch(f).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    })).then(function (d) {
      var out = [];
      var ad = d[0], qs = d[1], it = d[2], an = d[3], sr = d[4], hs = d[5], nw = d[6], rq = d[7], ry = d[8], ist = d[9];
      var i, j;
      if (ad) {
        ['morning', 'evening'].forEach(function (set) {
          (ad[set] || []).forEach(function (x) {
            var e = libEntry('أذكار', (x.text || '').slice(0, 60), (set === 'morning' ? 'الصباح' : 'المساء') + (x.grade ? ' · ' + x.grade : ''), '#/adhkar', [x.text || '', x.ref || '', x.grade || ''].join(' '));
            e.anchor = 'adh-' + x.id;
            e.set = set;
            out.push(e);
          });
        });
      }
      function cards(list, sec, titleF, subF, toF, getCards) {
        (list || []).forEach(function (c) {
          var title = titleF(c) || '';
          out.push(libEntry(sec, title, subF(c), toF(c), title));
          var cs = getCards(c) || [];
          for (var ci = 0; ci < cs.length; ci++) {
            var card = cs[ci];
            var ct = (card && card.t) ? card.t : '';
            out.push(libEntry(sec, title + (ct ? ' · ' + ct : ''), subF(c), toF(c), libDeepText(card, []).join(' ')));
          }
        });
      }
      if (qs) cards(qs.stories, 'قصص القرآن', function (x) { return x.t; }, function (x) { return x.sub; }, function (x) { return '#/qisas/' + x.id; }, function (x) { return x.cards; });
      if (it) cards(it.chapters, 'التعريف', function (x) { return x.t; }, function () { return ''; }, function (x) { return '#/intro/' + x.id; }, function (x) { return x.cards; });
      if (an) (an.questions || []).forEach(function (q) {
        out.push(libEntry('أسئلة', q.q || '', '', '#/answers/' + q.id, libDeepText(q, []).join(' ')));
      });
      if (sr) cards(sr.chapters, 'السيرة', function (x) { return x.t; }, function (x) { return x.r; }, function () { return '#/sira'; }, function (x) { return x.cards; });
      if (hs) cards(hs.chapters, 'حصن المسلم', function (x) { return x.t; }, function (x) { return x.g; }, function (x) { return '#/hisn/' + x.n; }, function (x) { return x.d; });
      if (nw) cards(nw.chapters, 'النووية', function (x) { return x.t; }, function (x) { return x.g; }, function (x) { return '#/nawawi/' + x.n; }, function (x) { return x.d; });
      if (rq) cards(rq.chapters, 'الرقية', function (x) { return x.t; }, function (x) { return x.g; }, function (x) { return '#/ruqya/' + x.n; }, function (x) { return x.d; });
      if (ist) {
        (ist.quran || []).forEach(function (x) {
          out.push(libEntry('الاستغفار', 'استغفار من القرآن · ' + x.s + ':' + x.a, 'سورة ' + x.s, '#/istighfar', [x.text || '', x.why_ar || ''].join(' ')));
        });
        (ist.prophetic || []).forEach(function (x) {
          /* ٢ يناير: كان السطر الثانوي «من السنة» بلا موضع، بينما الاثنا عشر القرآنية
             تعرض موضعها (سورة:آية). صار الموضع هنا: اسم الكتاب ورقم الحديث من `takhrij`،
             و«من السنة» تبقى بديلًا حين لا يوجد ترقيم. */
          var tk = x.takhrij || {};
          var pos = (tk.collection_ar && tk.number) ? (tk.collection_ar + ' ' + tk.number) : 'من السنة';
          out.push(libEntry('الاستغفار', x.title_ar || 'استغفار من السنة', pos, '#/istighfar', [x.title_ar || '', x.text || '', x.why_ar || ''].join(' ')));
        });
        if (ist.daily) out.push(libEntry('الاستغفار', 'برنامج الاستغفار اليومي', 'العدّاد والتذكير', '#/istighfar', libDeepText(ist.daily, []).join(' ') + ' ' + libDeepText(ist.how_to_use || {}, []).join(' ')));
      }
      if (ry) {
        (ry.chapters || []).forEach(function (c) {
          out.push(libEntry('رياض الصالحين', c.title || '', 'الباب ' + ar(c.number), '#/riyad/' + c.number, c.title || ''));
        });
        (ry.hadiths || []).forEach(function (h) {
          var ch = null;
          for (j = 0; j < (ry.chapters || []).length; j++) { if (ry.chapters[j].number === h.chapter) { ch = ry.chapters[j]; break; } }
          out.push(libEntry('رياض الصالحين', 'حديث ' + ar(h.number) + (ch ? ' · ' + ch.title : ''), ch ? ch.title : '', '#/riyad/' + h.chapter, h.text || ''));
        });
      }
      state.libIdx = out;
      state.libIdxLoading = false;
      var w = state.libIdxWait || [];
      state.libIdxWait = [];
      w.forEach(function (f) { try { f(); } catch (e) {} });
    }).catch(function () {
      state.libIdx = [];
      state.libIdxLoading = false;
      (state.libIdxWait || []).forEach(function (f) { try { f(); } catch (e) {} });
      state.libIdxWait = [];
    });
  }

  function libSnippet(raw, token) {
    var words = (raw || '').split(/\s+/);
    for (var i = 0; i < words.length; i++) {
      if (libNorm(words[i]).indexOf(token) !== -1) {
        var a = Math.max(0, i - 4), b = Math.min(words.length, i + 5);
        return (a > 0 ? '… ' : '') + words.slice(a, b).join(' ') + (b < words.length ? ' …' : '');
      }
    }
    return (raw || '').slice(0, 90);
  }

  function libPaint(q) {
    var box = $('#lib-res'), grid = $('#lib-cards');
    if (!box || !grid) return;
    var s = (q || '').trim();
    if (libNorm(s).length < 2) {
      box.style.display = 'none'; box.innerHTML = ''; grid.style.display = '';
      var rest0 = document.getElementById('adh-rest'); if (rest0) rest0.style.display = '';
      return;
    }
    grid.style.display = 'none'; box.style.display = '';
    var rest = document.getElementById('adh-rest'); if (rest) rest.style.display = 'none';
    if (!state.libIdx) {
      box.innerHTML = '<li><div class="empty">جارٍ البحث في المكتبة…</div></li>';
      libBuild(function () { if (state.view === 'adhkar') libPaint(state.libQ); });
      return;
    }
    var toks = libNorm(s).split(' ').filter(function (t) { return t.length > 0; });
    var hits = [], k;
    for (k = 0; k < state.libIdx.length; k++) {
      var e = state.libIdx[k], ok = true;
      for (var t = 0; t < toks.length; t++) { if (e.n.indexOf(toks[t]) === -1) { ok = false; break; } }
      if (ok) hits.push(e);
    }
    if (!hits.length) {
      box.innerHTML = '<li><div class="empty">لا شيء في المكتبة بهذه الكلمات.</div></li>';
      return;
    }
    var shown = hits.slice(0, 40), html = '';
    var word = hits.length === 1 ? 'نتيجة' : (hits.length >= 3 && hits.length <= 10 ? 'نتائج' : 'نتيجة');
    html += '<li><div class="adh-note">' + ar(hits.length) + ' ' + word + (hits.length > 40 ? ' · نعرض أول ' + ar(40) : '') + '</div></li>';
    for (k = 0; k < shown.length; k++) {
      var h = shown[k];
      html += '<li><button class="surah-row hisn-row" type="button" data-act="go" data-to="' + esc(h.to) + '"' +
        (h.anchor ? ' data-anchor="' + esc(h.anchor) + '"' : '') +
        (h.set ? ' data-adhset="' + esc(h.set) + '"' : '') + '>' +
        '<span class="hs-main"><span class="hs-title">' + esc(h.title) + '</span>' +
        '<span class="hs-meta">' + esc(h.sec) + ' · ' + esc(libSnippet(h.raw, toks[0])) + '</span></span>' +
        '</button></li>';
    }
    box.innerHTML = html;
  }

  // ---- المكتبة: قصص القرآن، التعريف بالإسلام، أسئلة وأجوبة ----------------
  //
  // The four library files share one shape: a section holds items, an item
  // holds cards, and every card carries the place it came from in `ref` and
  // the detail in `src`. Nothing here is rewritten on the way to the screen:
  // the text is the text, and the source line sits under it.

  function loadLib(key, file, then) {
    if (state[key]) { if (then) then(); return; }
    fetch(file + '.json').then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) { state[key] = d; if (then) then(); })
      .catch(function () { state[key] = null; if (then) then(); });
  }

  function libSrc(src) {
    if (!src || !src.length) return '';
    return src.map(function (s) {
      var parts = [];
      if (s.c) parts.push(esc(s.c));
      if (s.bk) parts.push(esc(s.bk));
      if (s.no) parts.push('رقم ' + esc(s.no));
      if (s.g) parts.push(esc(s.g));
      var link = s.u ? ' · <a href="' + esc(s.u) + '" target="_blank" rel="noopener">الصفحة</a>' : '';
      return '<div class="lib-src-line">' + parts.join(' · ') + link + '</div>';
    }).join('');
  }

  // A card can carry two different kinds of quotation: verses and a hadith.
  // They are never set as one run of text. Each gets its own block, its own
  // label, and the place it comes from printed under it, so a hadith can never
  // be read as Qur'an. `q_ref` and `h_ref` are those places; a card without
  // them keeps the older single-block shape.
  /* «أيضًا في»: مواضع أخرى تتكلم عن القصة نفسها ولم يُقتبس نصّها. سطر أصغر
     تحت المرجع، ولا يظهر إن كان الحقل فاضيًا. المرجع نفسه لا يدّعي أنها مقتبسة. */
  function libAlso(c) {
    if (!c.also) return '';
    return '<div class="lib-also" style="font-size:11.5px;line-height:1.8;color:var(--ink-faint);margin-top:2px">' +
      'أيضًا في: ' + esc(c.also) + '</div>';
  }
  function libQuotes(c, srcLabel) {
    if (!(c.q_ref || c.h_ref)) {
      return (c.h ? '<div class="lib-h">«' + esc(c.h) + '»</div>' : '') +
             (c.q ? '<div class="lib-q">' + esc(c.q) + '</div>' : '') +
             (c.ref ? '<div class="lib-ref">' + esc(c.ref) + '</div>' : '') +
             libAlso(c);
    }
    var out = '';
    if (c.q) out += '<div class="lib-qb">' +
      '<div class="lib-tag">آيات</div>' +
      '<div class="lib-q">' + esc(c.q) + '</div>' +
      (c.q_ref ? '<div class="lib-qref">' + esc(c.q_ref) + '</div>' : '') + '</div>';
    if (c.h) out += '<div class="lib-hb">' +
      '<div class="lib-tag">حديث</div>' +
      '<div class="lib-h">«' + esc(c.h) + '»</div>' +
      (c.h_ref ? '<div class="lib-qref">' + esc(c.h_ref) + '</div>' : '') + '</div>';
    if (c.ref) out += '<div class="lib-refcap">' + esc(srcLabel) + '</div>' +
      '<div class="lib-ref">' + esc(c.ref) + '</div>';
    out += libAlso(c);
    return out;
  }
  function libCard(c) {
    var h = '<div class="lib-card">';
    if (c.t) h += '<div class="lib-ct">' + esc(c.t) + '</div>';
    if (c.x) h += '<div class="lib-x">' + esc(c.x) + '</div>';
    h += libQuotes(c, 'مصادر هذه البطاقة:');
    h += libSrc(c.src);
    h += '</div>';
    return h;
  }

  function libAbout(list) {
    if (!list || !list.length) return '';
    return '<div class="lib-intro">' + list.map(function (p) {
      return '<p>' + esc(p) + '</p>';
    }).join('') + '</div>';
  }

  function libRows(items, route, titleOf, subOf) {
    var out = '<div class="lib-list">';
    items.forEach(function (it) {
      out += '<button class="lib-row" type="button" data-act="go" data-to="#/' + route + '/' + esc(it.id) + '">' +
        '<span class="lib-n">' + ar(it.n) + '</span>' +
        '<span class="lib-row-main"><span class="lib-row-t">' + esc(titleOf(it)) + '</span>' +
        (subOf(it) ? '<span class="lib-row-s">' + esc(subOf(it)) + '</span>' : '') + '</span>' +
        '<span class="cc-arrow">' + ICON.back + '</span>' +
        '</button>';
    });
    return out + '</div>';
  }

  function libTopbar(title, sub, backTo) {
    setTopbar({
      title: title, sub: sub, lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go(backTo || '#/adhkar'); } }]
    });
  }

  // ---- قصص القرآن --------------------------------------------------------
  function renderQisas() {
    state.view = 'qisas';
    setTab('adhkar');
    if (state.qisas === undefined) {
      loadLib('qisas', 'qisas', function () { if (state.view === 'qisas') renderQisas(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح القصص…</div>';
      return;
    }
    var d = state.qisas;
    if (!d) { el.view.className = ''; el.view.innerHTML = '<div class="empty">تعذّر فتح القصص.</div>'; return; }
    libTopbar('قصص القرآن', ar(d.stories.length) + ' قصة · بألفاظ المصحف');
    el.view.className = '';
    el.view.innerHTML = libAbout(d.about) +
      libRows(d.stories, 'qisas', function (s) { return s.t; }, function (s) { return s.sub; });
    window.scrollTo(0, 0);
  }

  function renderQisasStory(id) {
    state.view = 'qisas-story';
    setTab('adhkar');
    if (!state.qisas) {
      loadLib('qisas', 'qisas', function () { if (state.view === 'qisas-story') renderQisasStory(id); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح القصة…</div>';
      return;
    }
    var s = state.qisas.stories.filter(function (x) { return x.id === id; })[0];
    if (!s) { go('#/qisas'); return; }
    libTopbar(s.t, s.sub, '#/qisas');
    var html = '<div class="story-head"><div class="story-title">' + esc(s.t) + '</div>' +
      '<div class="story-sub">' + esc(s.sub) + '</div></div>' +
      (s.i ? '<div class="lib-intro"><p>' + esc(s.i) + '</p></div>' : '');
    s.cards.forEach(function (c) { html += libCard(c); });
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  // ---- التعريف بالإسلام --------------------------------------------------
  function renderIntro() {
    state.view = 'intro';
    setTab('adhkar');
    if (state.intro === undefined) {
      loadLib('intro', 'intro', function () { if (state.view === 'intro') renderIntro(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الأبواب…</div>';
      return;
    }
    var d = state.intro;
    if (!d) { el.view.className = ''; el.view.innerHTML = '<div class="empty">تعذّر فتح الأبواب.</div>'; return; }
    libTopbar('التعريف بالإسلام', ar(d.chapters.length) + ' بابًا · لمن يسأل أول مرة');
    el.view.className = '';
    el.view.innerHTML = libAbout(d.about) +
      libRows(d.chapters, 'intro', function (c) { return c.t; }, function (c) { return c.i; });
    window.scrollTo(0, 0);
  }

  function renderIntroChapter(id) {
    state.view = 'intro-chapter';
    setTab('adhkar');
    if (!state.intro) {
      loadLib('intro', 'intro', function () { if (state.view === 'intro-chapter') renderIntroChapter(id); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الباب…</div>';
      return;
    }
    var c = state.intro.chapters.filter(function (x) { return x.id === id; })[0];
    if (!c) { go('#/intro'); return; }
    libTopbar(c.t, ar(c.cards.length) + ' بطاقة', '#/intro');
    var html = (c.i ? '<div class="lib-intro"><p>' + esc(c.i) + '</p></div>' : '');
    c.cards.forEach(function (k) { html += libCard(k); });
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  // ---- أسئلة وأجوبة ------------------------------------------------------
  function renderAnswers() {
    state.view = 'answers';
    setTab('adhkar');
    if (state.answers === undefined) {
      loadLib('answers', 'answers', function () { if (state.view === 'answers') renderAnswers(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الأسئلة…</div>';
      return;
    }
    var d = state.answers;
    if (!d) { el.view.className = ''; el.view.innerHTML = '<div class="empty">تعذّر فتح الأسئلة.</div>'; return; }
    libTopbar('أسئلة وأجوبة', ar(d.questions.length) + ' سؤالًا · بلا مواربة');
    el.view.className = '';
    el.view.innerHTML = libAbout(d.about) +
      libRows(d.questions, 'answers', function (q) { return q.q; }, function () { return ''; });
    window.scrollTo(0, 0);
  }

  function renderAnswer(id) {
    state.view = 'answer';
    setTab('adhkar');
    if (!state.answers) {
      loadLib('answers', 'answers', function () { if (state.view === 'answer') renderAnswer(id); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الجواب…</div>';
      return;
    }
    var q = state.answers.questions.filter(function (x) { return x.id === id; })[0];
    if (!q) { go('#/answers'); return; }
    libTopbar('سؤال وجواب', '', '#/answers');
    var html = '<div class="story-head"><div class="story-title">' + esc(q.q) + '</div></div>' +
      '<div class="lib-card">' +
        q.a.map(function (p) { return '<div class="lib-x" style="margin-bottom:8px">' + esc(p) + '</div>'; }).join('') +
        libQuotes({ q: q.q_ayah, h: q.h, ref: q.ref, q_ref: q.q_ref, h_ref: q.h_ref }, 'مصادر هذا الجواب:') +
        libSrc(q.src) +
      '</div>';
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  function renderHisn() {
    state.view = 'hisn';
    setTab('adhkar');
    if (!state.hisn) {
      loadHisn(function () { if (state.view === 'hisn') renderHisn(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح حصن المسلم…</div>';
      return;
    }
    var d = state.hisn;
    setTopbar({
      title: 'حصن المسلم',
      sub: ar(d.total_chapters) + ' بابًا · ' + ar(d.total_duas) + ' ذكرًا',
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/adhkar'); } }]
    });
    var html = '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في أبواب حصن المسلم" id="hq" type="search" inputmode="search" placeholder="ابحث في أبواب حصن المسلم" value="' +
      esc(state.hisnQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="hisn-list">' + hisnRows(state.hisnQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    var q = $('#hq');
    q.addEventListener('input', function () {
      state.hisnQuery = q.value.trim();
      $('#hisn-list').innerHTML = hisnRows(state.hisnQuery);
    });
  }

  function hisnRows(query) {
    var q = (query || '').trim();
    var out = '';
    state.hisn.chapters.forEach(function (c) {
      if (q && c.t.indexOf(q) === -1 && String(c.n) !== q && ar(c.n) !== q) return;
      out += '<li><button class="surah-row hisn-row" type="button" data-act="hisn-open" data-n="' + c.n + '">' +
        '<span class="hs-num">' + ar(c.n) + '</span>' +
        '<span class="hs-main"><span class="hs-title">' + esc(c.t) + '</span>' +
        '<span class="hs-meta">' + hisnCount(c.d.length) + ' · ' + repCount(c.sum) + '</span></span>' +
        '<span class="hs-grade ' + gradeCls(c.g) + '"' + gradeStyle(c.g) + '>' + esc(c.g) + '</span>' +
        '</button></li>';
    });
    return out || '<li><div class="empty">لا يوجد باب بهذا الاسم.</div></li>';
  }

  function renderHisnChapter(n) {
    state.view = 'hisn';
    setTab('adhkar');
    if (!state.hisn) {
      loadHisn(function () { if (state.view === 'hisn') renderHisnChapter(n); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الباب…</div>';
      return;
    }
    var list = state.hisn.chapters;
    var c = null;
    for (var i = 0; i < list.length; i++) if (list[i].n === n) { c = list[i]; break; }
    if (!c) { renderHisn(); return; }
    var total = 0;
    c.d.forEach(function (x) { total += x.c; });   // the header total is the sum of the same field the cards show
    setTopbar({
      title: c.t,
      sub: 'الباب ' + ar(c.n) + ' من ' + ar(state.hisn.total_chapters) + ' · ' + repCount(total),
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/hisn'); } }]
    });
    var html = '<div class="hisn-chapter">';
    html += '<div class="hisn-head">' +
      '<div class="hh-num">' + ar(c.n) + '</div>' +
      '<div class="hh-main"><div class="hh-title">' + esc(c.t) + '</div>' +
      '<div class="hh-meta">' + hisnCount(c.d.length) + ' · مجموع التكرارات ' + ar(total) + '</div></div>' +
      '<div class="hs-grade ' + gradeCls(c.g) + '"' + gradeStyle(c.g) + '>' + esc(c.g) + '</div>' +
      '</div>' +
      (c.n === 26 ? '<div class="night-row">' +
        '<button class="link-btn" type="button" data-act="night" aria-pressed="' + (!!state.night) + '">' +
          (state.night ? 'إنهاء وضع «قبل النوم»' : 'وضع «قبل النوم»: خط أكبر وطلب إبقاء الشاشة مضاءة') + '</button>' +
        (state.night ? '<p class="hint" id="night-note">' + (!wakeSupported()
            ? 'هذا المتصفح لا يمنع إطفاء الشاشة، والخط الكبير يعمل.'
            : (nightWake === 'refused'
              ? 'رفض المتصفح طلب إبقاء الشاشة مضاءة — قد تنطفئ الشاشة، والخط الكبير يعمل.'
              : 'نطلب من المتصفح ألا تُطفأ الشاشة أثناء القراءة — بعض المتصفحات تقبل وبعضها لا.')) + '</p>' : '') +
      '</div>' : '');
    c.d.forEach(function (x, k) {
      // النجمة في المصدر ليست نوعًا واحدًا: في باب ١ علامة حاشية، وفي بقية
      // الأبواب فاصل آية داخل الآيات المقتبسة (٥١ نجمة في ٦ أبواب، وحاشية
      // واحدة فقط تبدأ بـ«*»). والبيانات لا تقول أيّ نجمة تعود إلى أيّ حاشية،
      // فلا تُقدَّم كعلامة حاشية تُنقر ولا تُحذف من النص: تُرسم فاصلًا هادئًا.
      var body = esc(x.x).replace(/\*/g, '<span class="sep-star" aria-hidden="true">*</span>');
      html += '<div class="hisn-card">' +
        '<div class="hisn-text' + (x.v ? ' is-vocalised' : '') + '">' + body + '</div>' +
        (x.note ? '<div class="hisn-src">' + esc(x.note) + '</div>' : '') +
        '<div class="hisn-foot">' +
          '<span class="hisn-count">' + repText(x.c) + '</span>' +
          '<span class="hisn-by">' + esc(c.g) + ' · ' + esc(c.a) + '</span>' +
        '</div>' +
      '</div>';
    });
    if (c.notes && c.notes.length) {
      html += '<div class="hisn-notes"><div class="hn-title">التخريج والحواشي</div><ol>';
      c.notes.forEach(function (t) { html += '<li>' + esc(t) + '</li>'; });
      html += '</ol></div>';
    }
    html += '<div class="adh-note">النص والتخريج من «حصن المسلم من أذكار الكتاب والسنة» لسعيد بن علي بن وهف القحطاني.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    if (state.night && n === 26) { nightApply(); wakeSync(); }
    window.scrollTo(0, 0);
  }


  // ---- الأربعون النووية ------------------------------------------------
  // النص والتخريج والدرجة من نسخة الشاملة (الكتاب 12836)، وكل حديث تحته
  // تخريج النووي نفسه ثم سطر الدرجة ثم الصفحة. لا شيء مكتوب من الذاكرة.
  function loadNawawi(then) {
    if (state.nawawi) { if (then) then(); return; }
    fetch('data/nawawi.json').then(function (r) { return r.json(); })
      .then(function (d) { state.nawawi = d; if (then) then(); })
      .catch(function () { state.nawawi = null; });
  }

  function hadithWord(n) {
    if (n === 1) return 'حديث واحد';
    if (n === 2) return 'حديثان';
    if (n >= 3 && n <= 10) return ar(n) + ' أحاديث';
    return ar(n) + ' حديثًا';
  }

  function renderNawawi() {
    state.view = 'nawawi';
    setTab('adhkar');
    if (!state.nawawi) {
      loadNawawi(function () { if (state.view === 'nawawi') renderNawawi(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الأربعين النووية…</div>';
      return;
    }
    var d = state.nawawi;
    setTopbar({
      title: 'الأربعون النووية',
      sub: ar(d.total_chapters) + ' بابًا · ' + hadithWord(d.total_hadiths),
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/adhkar'); } }]
    });
    var html = '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في أبواب الأربعين النووية" id="nq" type="search" inputmode="search" placeholder="ابحث في أبواب الأربعين النووية" value="' +
      esc(state.nawawiQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="nawawi-list">' + nawawiRows(state.nawawiQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    var q = $('#nq');
    q.addEventListener('input', function () {
      state.nawawiQuery = q.value.trim();
      $('#nawawi-list').innerHTML = nawawiRows(state.nawawiQuery);
    });
  }

  function nawawiRows(query) {
    var q = (query || '').trim();
    var out = '';
    state.nawawi.chapters.forEach(function (c) {
      if (q && c.t.indexOf(q) === -1 && String(c.n) !== q && ar(c.n) !== q) return;
      out += '<li><button class="surah-row hisn-row" type="button" data-act="nawawi-open" data-n="' + c.n + '">' +
        '<span class="hs-num">' + ar(c.n) + '</span>' +
        '<span class="hs-main"><span class="hs-title">' + esc(c.t) + '</span>' +
        '<span class="hs-meta">' + hadithWord(c.d.length) + '</span></span>' +
        '<span class="hs-grade ' + gradeCls(c.g) + '"' + gradeStyle(c.g) + '>' + esc(c.g) + '</span>' +
        '</button></li>';
    });
    return out || '<li><div class="empty">لا يوجد باب بهذا الاسم.</div></li>';
  }

  // ---- رياض الصالحين ---------------------------------------------------
  // النصّ من طبعة مؤسسة الرسالة (تحقيق شعيب الأرنؤوط)، كما جاء في الملف:
  // ١٨٩٦ حديثاً في ٣٧٢ باباً، مع رقم المطبوع وصفحته، وسبعة عناوين كتب
  // تُعرض في مواضعها كفواصل. لا يُزاد على النصّ ولا يُصحَّح من نسخة رقمية.
  var RIYAD_ABOUT = [
    'نص رياض الصالحين هنا من طبعة مؤسسة الرسالة — بيروت، تحقيق شعيب الأرنؤوط، الطبعة الثالثة، ' +
      '١٤١٩هـ/١٩٩٨م، ٥٢٧ صفحة، وترقيم الكتاب موافق للمطبوع. النص ١٨٩٦ حديثًا في ٣٧٢ بابًا، ' +
      'ومع كل حديث رقمه في المطبوع وصفحته. الطبعة تطبع عناوين سبعة كتب فقط، وهي معروضة في مواضعها ' +
      'كما في الكتاب، والتنقل بالأبواب. لم يُزد على النص من مصدر آخر، ولم يُصحّح من نسخة رقمية، ' +
      'ولم يُنقل عن sunnah.com.'
  ];

  /* الجملة عن النقص كانت مكتوبة باليد: «ثمانية أحاديث لم تُعثر نصوصها بعد».
     صارت غير صحيحة بعد أن اكتملت النصوص، وبقيت على الشاشة تُنذر بنقص غير
     موجود. تُحسب الآن من الملف نفسه: عدد الأحاديث التي لا نصّ لها + رقم
     المطبوع المكرّر، فلا يمكن أن تكذب بعد اليوم. */
  function riyadAboutLines(d) {
    var out = RIYAD_ABOUT.slice();
    if (!d) return out;
    var hs = d.hadiths || [];
    var miss = hs.filter(function (h) { return !String(h.text || '').trim(); }).length;
    var dup = d.notes && d.notes.duplicate_number;
    var total = (d.counts && d.counts.hadiths) || hs.length;
    var s = miss
      ? (ar(miss) + ' ' + (miss === 1 ? 'حديث' : 'أحاديث') + ' لم تُعرض نصوص هذه الصفحات بعد.')
      : ('كل الأحاديث الـ' + ar(total) + ' معروضة');
    if (dup) s += '، والطبعة تطبع الرقم ' + ar(dup) + ' مرتين لحديثين مختلفين';
    out.push(s + '.');
    return out;
  }

  function loadRiyad(then) {
    if (state.riyad) { if (then) then(); return; }
    fetch('data/riyad.json').then(function (r) { return r.json(); })
      .then(function (d) { state.riyad = d; if (then) then(); })
      .catch(function () { state.riyad = null; });
  }

  function riyadBookAt(chN) {
    var out = null;
    (state.riyad.books || []).forEach(function (b) { if (b.chapter === chN) out = b; });
    return out;
  }

  function renderRiyad() {
    state.view = 'riyad';
    setTab('adhkar');
    if (!state.riyad) {
      loadRiyad(function () { if (state.view === 'riyad') renderRiyad(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح رياض الصالحين…</div>';
      return;
    }
    var d = state.riyad;
    setTopbar({
      title: 'رياض الصالحين',
      sub: ar(d.counts.chapters) + ' بابًا · ' + hadithWord(d.counts.hadiths),
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/adhkar'); } }]
    });
    var html = libAbout(riyadAboutLines(d)) +
      '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في أبواب رياض الصالحين" id="rq" type="search" inputmode="search" placeholder="ابحث في أبواب رياض الصالحين" value="' +
      esc(state.riyadQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="riyad-list">' + riyadRows(state.riyadQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    var q = $('#rq');
    q.addEventListener('input', function () {
      state.riyadQuery = q.value.trim();
      $('#riyad-list').innerHTML = riyadRows(state.riyadQuery);
    });
  }

  function riyadCount(ch) {
    var n = 0;
    state.riyad.hadiths.forEach(function (h) { if (h.chapter === ch) n++; });
    return n;
  }

  function riyadRows(query) {
    var q = (query || '').trim();
    var out = '';
    state.riyad.chapters.forEach(function (c) {
      if (q && c.title.indexOf(q) === -1 && String(c.number) !== q && ar(c.number) !== q) return;
      var bk = riyadBookAt(c.number);
      if (bk) out += '<li class="riyad-book"><div class="riyad-book-t">' + esc(bk.title) + '</div></li>';
      var n = riyadCount(c.number);
      out += '<li><button class="surah-row hisn-row" type="button" data-act="riyad-open" data-n="' + c.number + '">' +
        '<span class="hs-num">' + ar(c.number) + '</span>' +
        '<span class="hs-main"><span class="hs-title">' + esc(c.title) + '</span>' +
        (n ? '<span class="hs-meta">' + hadithWord(n) + '</span>' : '') + '</span>' +
        '</button></li>';
    });
    return out || '<li><div class="empty">لا يوجد باب بهذا الاسم.</div></li>';
  }

  function renderRiyadChapter(ch) {
    state.view = 'riyad';
    setTab('adhkar');
    if (!state.riyad) {
      loadRiyad(function () { if (state.view === 'riyad') renderRiyadChapter(ch); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الباب…</div>';
      return;
    }
    var d = state.riyad;
    var chap = null;
    d.chapters.forEach(function (c) { if (c.number === ch) chap = c; });
    if (!chap) { renderRiyad(); return; }
    var bk = riyadBookAt(ch);
    var list = d.hadiths.filter(function (h) { return h.chapter === ch; });
    var html = '';
    if (bk) html += '<div class="riyad-book-t riyad-book-page">' + esc(bk.title) + '</div>';
    html += '<div class="lib-intro"><p>' + esc(chap.title) + '</p></div>';
    if (!list.length) {
      html += '<div class="empty">لم يُعثر على نصّ هذا الباب في الملف بعد.</div>';
    }
    list.forEach(function (h) {
      html += '<div class="lib-card riyad-h" id="h' + h.number + '">' +
        '<div class="riyad-hhead"><span class="riyad-num">الحديث ' + ar(h.number) + '</span>' +
        '<span class="riyad-page">صفحة ' + ar(h.page) + '</span></div>' +
        '<div class="riyad-text">' + esc(h.text) + '</div></div>';
    });
    setTopbar({
      title: 'باب ' + ar(ch),
      sub: (list.length ? hadithWord(list.length) + ' · ' : '') + 'صفحة ' + ar(chap.page || (list.length ? list[0].page : '')),
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/riyad'); } }]
    });
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  function renderNawawiChapter(n) {
    state.view = 'nawawi';
    setTab('adhkar');
    if (!state.nawawi) {
      loadNawawi(function () { if (state.view === 'nawawi') renderNawawiChapter(n); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الباب…</div>';
      return;
    }
    var list = state.nawawi.chapters;
    var c = null;
    for (var i = 0; i < list.length; i++) if (list[i].n === n) { c = list[i]; break; }
    if (!c) { renderNawawi(); return; }
    setTopbar({
      title: c.t,
      sub: 'الباب ' + ar(c.n) + ' من ' + ar(state.nawawi.total_chapters),
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/nawawi'); } }]
    });
    var html = '<div class="hisn-chapter">';
    html += '<div class="hisn-head">' +
      '<div class="hh-num">' + ar(c.n) + '</div>' +
      '<div class="hh-main"><div class="hh-title">' + esc(c.t) + '</div>' +
      '<div class="hh-meta">' + hadithWord(c.d.length) + '</div></div>' +
      '<div class="hs-grade ' + gradeCls(c.g) + '"' + gradeStyle(c.g) + '>' + esc(c.g) + '</div>' +
      '</div>';
    c.d.forEach(function (x) {
      html += '<div class="hisn-card">' +
        '<div class="hisn-text' + (x.v ? ' is-vocalised' : '') + '">' + esc(x.x) + '</div>' +
        '<div class="hisn-foot">' +
          '<span class="hisn-by">' + esc(c.g) + ' · ' + esc(c.a) + '</span>' +
        '</div>' +
      '</div>';
    });
    if (c.notes && c.notes.length) {
      html += '<div class="hisn-notes"><div class="hn-title">التخريج والحواشي</div><ol>';
      c.notes.forEach(function (t) { html += '<li>' + esc(t) + '</li>'; });
      html += '</ol></div>';
    }
    html += '<div class="adh-note">النص والتخريج من «الأربعون النووية» للإمام يحيى بن شرف النووي، ' +
      'عن نسخة المكتبة الشاملة (الكتاب ١٢٨٣٦)، وكل حديث تحته تخريجه وصفحته. ' +
      'وفي هذه النسخة عشرة مواضع صُحّحت على أصلها: خمسة أخطاء في الأسماء واللفظ ' +
      '(منها «الخشبي» ← «الخشني»، و«اسكترهوا» ← «استكرهوا»)، وخمسة فروق في الرسم لا تغيّر كلمة ' +
      '(منها «شئ» ← «شيء»، و«الموطإ» ← «الموطأ»). وما كان في الحديث شاهدان فدرجتهما مذكورة كلٌّ على حِدة.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  // ---- الرقية الشرعية ------------------------------------------------
  // كل ذكر تحته دليله: الآية بسورتها، والحديث بكتابه ورقمه ودرجته.
  function loadRuqya(then) {
    if (state.ruqya) { if (then) then(); return; }
    fetch('data/ruqya-v2.json').then(function (r) { return r.json(); })
      .then(function (d) { state.ruqya = d; if (then) then(); })
      .catch(function () { state.ruqya = null; });
  }


  // النسخ من صفحة المصحف: الكلمات تُجمع بمسافات ورقم الآية بين قوسين
  // النسخ من صفحة المصحف: الكلمات تُجمع بمسافات ورقم الآية بين قوسين
  /* ---------------- ربط سطر المطبوع بآياته ----------------
     كل سطر في data/mushaf-v1421j.json قائمةُ مدىات: [السورة، الآية، من كلمة، إلى كلمة].
     فالربط تامّ لا تخمين فيه: كلمات السطر الحقيقية تُقرأ من نصّ الآيات بتلك المدىات،
     وعددها يطابق عدد رموز .q في السطر (مقيس على صفحة ٩٠: ١٥ سطرًا والمجاميع متطابقة).
     وعلى هذا الربط يقوم النسخ وقارئ الشاشة. */
  function pageLineWords(pg, i) {
    var hd = state.mushaf && state.mushaf[pg];
    if (!hd || !hd.l || !hd.l[i] || !state.data) return null;
    var out = [];
    hd.l[i].forEach(function (r) {
      if (!r || typeof r[0] !== 'number') return;
      var sn = r[0], an = r[1], w0 = r[2], w1 = r[3];
      var su = null;
      try { su = surah(sn); } catch (e) { su = null; }
      if (!su) return;
      var ws = String(su.verses[an - 1] || '').split(/\s+/).filter(Boolean);
      for (var k = w0; k <= w1 && k <= ws.length; k++) out.push(ws[k - 1]);
    });
    return out.length ? out : null;
  }

  /* الطبقة النصّية: رموز الصفحة تُخفى عن قارئ الشاشة والبحث، ويوضع مكانها نصٌّ
     حقيقي مخفيٌّ بصريًا. لا يُمسّ الرسم ولا القياس. */
  /* كل آية في الصفحة تحمل عنوانًا: أوّلُ مقطعٍ لها يأخذ id="aN". وكانت الآية
     التي تبدأ في سطر سابق (أو في صفحة سابقة) تُرسم بلا عنوان، فكل ما يعنون
     الآية بالعنوان — التفسير تحت الآية وغيره — لا يجد ما يعنيه. نُعطي العنوان
     لأوّل مقطع ظاهر للآية إن لم يكن لها عنوان في الصفحة. */
  function bindPageAyahIds() {
    var seen = {};
    var spans = document.querySelectorAll('.pg-wrap .ayah[data-a]');
    for (var i = 0; i < spans.length; i++) {
      var n = spans[i].getAttribute('data-a');
      if (!n || seen[n]) continue;
      seen[n] = 1;
      if (spans[i].id) continue;
      if (document.getElementById('a' + n)) continue;
      spans[i].id = 'a' + n;
    }
  }

  function bindPageText() {
    var pg = state.page;
    bindPageAyahIds();
    if (!pg || !state.mushaf || !state.mushaf[pg]) return;
    var lns = document.querySelectorAll('.pg-wrap .m-lines .m-ln');
    for (var i = 0; i < lns.length; i++) {
      var ln = lns[i];
      if (ln.getAttribute('data-bound') === '1') continue;
      var glyphs = ln.querySelectorAll('.q:not(.q-med)');
      if (!glyphs.length) continue;
      var words = pageLineWords(pg, i);
      if (!words || words.length !== glyphs.length) continue;   // لا نخمّن: نترك السطر كما هو
      for (var g = 0; g < glyphs.length; g++) glyphs[g].setAttribute('aria-hidden', 'true');
      var sp = document.createElement('span');
      sp.className = 'sr-line';
      sp.textContent = words.join(' ');
      ln.appendChild(sp);
      ln.setAttribute('data-bound', '1');
    }
  }

  document.addEventListener('copy', function (e) {
    var sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    var node = sel.anchorNode;
    var host = node && (node.nodeType === 1 ? node : node.parentElement);
    if (!host || !host.closest || !host.closest('.m-lines, .pr-block')) return;
    var range = sel.getRangeAt(0), out = [];
    var lineEls = document.querySelectorAll('.pg-wrap .m-lines .m-ln');
    Array.prototype.forEach.call(document.querySelectorAll('.m-ln'), function (ln) {
      if (!ln.querySelector('.w, .q') || !range.intersectsNode(ln)) return;
      var parts = [];
      Array.prototype.forEach.call(ln.querySelectorAll('.w'), function (w) {
        if (range.intersectsNode(w)) parts.push(w.textContent);
      });
      if (!parts.length) {
        // صفحة المطبوع: رموز QCF ليست كلمات — تُقابَل بكلماتها من مدىات الطبعة
        var idx = Array.prototype.indexOf.call(lineEls, ln);
        var rw = idx >= 0 ? pageLineWords(state.page, idx) : null;
        if (!rw) return;
        parts = rw;
      }
      var mk = ln.querySelector('.m-end b');
      out.push(parts.join(' ') + (mk ? ' \uFDFA' + mk.textContent + '\uFDFB' : ''));
    });
    if (out.length && e.clipboardData) {
      e.clipboardData.setData('text/plain', out.join('\n'));
      e.preventDefault();
    }
  });

  // ---------- برنامج الاستغفار اليومي ----------
  // عدّاد محلي يعمل بلا اتصال، وتذكير في وقت يختاره المستخدم.
  // النصوص الدينية لا تُكتب هنا: تُقرأ من data/istighfar.json حين تصل،
  // وكل ذكر يظهر بلفظه ومصدره تحته. ولا شيء مؤقت في مكانها.
  var IST_KEY = 'quran.istighfar.v1';
  function istigLoad() {
    var d = { day: '', today: 0, total: 0, time: '06:30', on: false, fired: '' };
    try {
      var raw = localStorage.getItem(IST_KEY);
      if (raw) { var o = JSON.parse(raw); for (var k in d) if (o[k] !== undefined) d[k] = o[k]; }
    } catch (e) {}
    var now = new Date(), key = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    if (d.day !== key) { d.day = key; d.today = 0; }
    return d;
  }
  function istigSave(d) { try { localStorage.setItem(IST_KEY, JSON.stringify(d)); } catch (e) {} }
  function istigHhMm(d) { return String(d.time || '06:30'); }

  // ساعة التذكير بأرقام عربية و«ص»/«م» مكتوبتين في التطبيق، لا بما يقرره نظام الهاتف.
  function istigClockParts(d) {
    var t = istigHhMm(d).split(':'), h = parseInt(t[0], 10), m = parseInt(t[1], 10);
    if (!(h >= 0 && h <= 23)) h = 6;
    if (!(m >= 0 && m <= 59)) m = 30;
    var pm = h >= 12, h12 = h % 12; if (h12 === 0) h12 = 12;
    return { h12: h12, m: m, pm: pm };
  }
  function istigClockHTML(d) {
    var c = istigClockParts(d), i, oh = '', om = '';
    for (i = 1; i <= 12; i++) oh += '<option value="' + i + '"' + (i === c.h12 ? ' selected' : '') + '>' + ar(i) + '</option>';
    for (i = 0; i < 60; i += 5) om += '<option value="' + i + '"' + (i === c.m ? ' selected' : '') + '>' + (i < 10 ? '٠' : '') + ar(i) + '</option>';
    return '<span class="ist-clock" dir="rtl">' +
      '<select id="istH" aria-label="الساعة">' + oh + '</select>' +
      '<span class="ist-colon">:</span>' +
      '<select id="istM" aria-label="الدقيقة">' + om + '</select>' +
      '<select id="istP" aria-label="صباحًا أو مساءً"><option value="am"' + (c.pm ? '' : ' selected') + '>ص</option><option value="pm"' + (c.pm ? ' selected' : '') + '>م</option></select>' +
      '</span>';
  }

  /* The takhrij arrives as an object, and printing the object gave the reader
     «[object Object]» where the reference belongs. Print what it holds. */
  function istTakhrij(t) {
    if (typeof t === 'string') return t;
    if (!t || typeof t !== 'object') return '';
    var parts = [];
    var head = [t.collection_ar, t.book_ar, t.chapter_ar].filter(Boolean).join(' · ');
    if (head) parts.push(head);
    if (t.number) parts.push('رقم ' + ar(t.number));
    if (t.source_ar) parts.push(t.source_ar);
    if (t.grading_ar) parts.push(t.grading_ar);
    else if (t.grader_ar) parts.push(t.grader_ar);
    if (t.url) parts.push(t.url);
    return parts.join(' — ');
  }

  function renderIstighfar() {
    state.view = 'istighfar';
    setTopbar({ title: 'الاستغفار', sub: 'صيغه الثابتة، وتخريجها تحت كل صيغة' });
    var d = istigLoad(), data = state.istighfar || {};
    var q = (data.quran || []).filter(function (f) { return f && f.text; });
    var pr = (data.prophetic || []).filter(function (f) { return f && f.text; });
    var daily = data.daily || {};
    var html = pageDefs() + '<div class="idx ist">' +
      '<div class="ist-head">' +
        '<button class="ist-count" type="button" data-act="istig-add" aria-label="أضف استغفارًا">' +
          '<b id="istToday" style="font-size:46px;line-height:1.05;font-weight:700;font-variant-numeric:tabular-nums;display:block">' + ar(d.today) + '</b>' +
          '<span>اليوم</span>' +
        '</button>' +
        '<div class="ist-side">' +
          '<div class="ist-row"><span>المجموع</span><b id="istTotal" style="font-variant-numeric:tabular-nums">' + ar(d.total) + '</b></div>' +
          '<button class="ist-mini" type="button" data-act="istig-reset">تصفير اليوم</button>' +
        '</div>' +
      '</div>' +
      '<p class="ist-hint">اضغط الدائرة عند كل استغفار. العدّاد محفوظ في جهازك ويعمل بلا اتصال، ولا يُرسل إلى أي جهة. ولا عدد مطلوب عليك في اليوم.</p>';

    if (daily.principle_ar) {
      html += '<div class="ist-card"><div class="ist-card-t">الأصل</div><p class="ist-empty">' + esc(daily.principle_ar) + '</p></div>';
    }

    html += '<div class="ist-card"><div class="ist-card-t">التذكير</div>' +
      '<div class="ist-rem">' +
        istigClockHTML(d) +
        '<label class="ist-sw"><input type="checkbox" id="istOn" aria-label="تشغيل برنامج الاستغفار اليومي"' + (d.on ? ' checked' : '') + '>' +
        '<span>تذكير يومي في هذا الوقت</span></label>' +
      '</div>' +
      '<p class="ist-hint" id="istNote">الوقت اختيارك، ولا ساعة محددة في النص. التذكير يعمل والتطبيق مفتوح.</p>' +
      '</div>';

    if (q.length) {
      html += '<div class="ist-card"><div class="ist-card-t">من القرآن</div>';
      q.forEach(function (f) {
        var sb = surah(f.s);
        html += '<div class="ist-form"><p class="ist-x">' + esc(f.text) + '</p>' +
          '<p class="ist-src">' + esc(sb.name) + ' ' + ar(f.a) +
          (f.why_ar ? ' — ' + esc(f.why_ar) : '') + '</p></div>';
      });
      html += '</div>';
    }
    if (pr.length) {
      html += '<div class="ist-card"><div class="ist-card-t">من السنة</div>';
      pr.forEach(function (f) {
        html += '<div class="ist-form">' +
          (f.title_ar ? '<p class="ist-title">' + esc(f.title_ar) + '</p>' : '') +
          '<p class="ist-x">' + esc(f.text) + '</p>' +
          (f.takhrij ? '<p class="ist-src">' + esc(istTakhrij(f.takhrij)) + '</p>' : '') +
          (f.count_ar ? '<p class="ist-src">' + esc(f.count_ar) + '</p>' : '') +
          (f.when_ar ? '<p class="ist-src">' + esc(f.when_ar) + '</p>' : '') +
          (f.wording_notes_ar ? '<p class="ist-src">' + esc(f.wording_notes_ar) + '</p>' : '') +
          '</div>';
      });
      html += '</div>';
    }
    if (!q.length && !pr.length) {
      html += '<div class="ist-card"><p class="ist-empty">لم تُحمَّل صيغ الاستغفار بعد. تُنشر هنا بلفظها ومصدرها تحت كل صيغة.</p></div>';
    }
    html += '</div>';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    istigBind();
  }

  function istigPaint() {
    var d = istigLoad();
    var a = document.getElementById('istToday'), b = document.getElementById('istTotal');
    if (a) a.textContent = ar(d.today);
    if (b) b.textContent = ar(d.total);
  }

  function istigBind() {
    var add = document.querySelector('[data-act="istig-add"]');
    if (add) add.addEventListener('click', function () {
      var d = istigLoad(); d.today++; d.total++; istigSave(d); istigPaint();
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
    });
    var rs = document.querySelector('[data-act="istig-reset"]');
    if (rs) rs.addEventListener('click', function () { var d = istigLoad(); d.today = 0; istigSave(d); istigPaint(); });
    function clockChanged() {
      var h = document.getElementById('istH'), m = document.getElementById('istM'), p = document.getElementById('istP');
      if (!h || !m || !p) return;
      var hh = parseInt(h.value, 10) % 12;
      if (p.value === 'pm') hh += 12;
      var d = istigLoad();
      d.time = (hh < 10 ? '0' : '') + hh + ':' + (parseInt(m.value, 10) < 10 ? '0' : '') + parseInt(m.value, 10);
      istigSave(d);
      if (d.on) istigTick();
    }
    ['istH', 'istM', 'istP'].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) n.addEventListener('change', clockChanged);
    });
    var on = document.getElementById('istOn');
    if (on) on.addEventListener('change', function () {
      var d = istigLoad(); d.on = on.checked; istigSave(d);
      if (on.checked && 'Notification' in window && Notification.permission === 'default') {
        try { Notification.requestPermission(); } catch (e) {}
      }
    });
  }

  // يُفحص كل نصف دقيقة والتطبيق مفتوح؛ لا وعد بإشعار في الخلفية
  function istigTick() {
    var d = istigLoad();
    if (!d.on) return;
    var now = new Date();
    var key = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    var hm = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
    if (hm >= istigHhMm(d) && d.fired !== key) {
      d.fired = key; istigSave(d);
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('برنامج الاستغفار اليومي', { body: 'حان وقت الاستغفار اليومي.', tag: 'istighfar' }); } catch (e) {}
      }
      var note = document.getElementById('istNote');
      if (note) note.textContent = 'حان وقت الاستغفار اليومي.';
    }
  }
  setInterval(istigTick, 30000);

  function renderRuqya() {
    state.view = 'ruqya';
    setTab('adhkar');
    if (!state.ruqya) {
      loadRuqya(function () { if (state.view === 'ruqya') renderRuqya(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الرقية الشرعية…</div>';
      return;
    }
    var d = state.ruqya;
    setTopbar({
      title: 'الرقية الشرعية',
      sub: ar(d.total_chapters) + ' بابًا · ' + ar(d.total_duas) + ' ذكرًا',
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/adhkar'); } }]
    });
    var html = '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في أبواب الرقية" id="rq" type="search" inputmode="search" placeholder="ابحث في أبواب الرقية" value="' +
      esc(state.ruqyaQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="ruqya-list">' + ruqyaRows(state.ruqyaQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    var q = $('#rq');
    q.addEventListener('input', function () {
      state.ruqyaQuery = q.value.trim();
      $('#ruqya-list').innerHTML = ruqyaRows(state.ruqyaQuery);
    });
  }

  function ruqyaRows(query) {
    var q = (query || '').trim();
    var out = '';
    state.ruqya.chapters.forEach(function (c) {
      if (q && c.t.indexOf(q) === -1 && String(c.n) !== q && ar(c.n) !== q) return;
      out += '<li><button class="surah-row hisn-row" type="button" data-act="ruqya-open" data-n="' + c.n + '">' +
        '<span class="hs-num">' + ar(c.n) + '</span>' +
        '<span class="hs-main"><span class="hs-title">' + esc(c.t) + '</span>' +
        '<span class="hs-meta">' + esc(c.a) + '</span></span>' +
        '<span class="hs-grade">' + esc(c.g) + '</span>' +
        '</button></li>';
    });
    return out || '<li><div class="empty">لا يوجد باب بهذا الاسم.</div></li>';
  }

  function renderRuqyaChapter(n) {
    state.view = 'ruqya';
    setTab('adhkar');
    if (!state.ruqya) {
      loadRuqya(function () { if (state.view === 'ruqya') renderRuqyaChapter(n); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الباب…</div>';
      return;
    }
    var list = state.ruqya.chapters;
    var c = null;
    for (var i = 0; i < list.length; i++) if (list[i].n === n) { c = list[i]; break; }
    if (!c) { renderRuqya(); return; }
    setTopbar({
      title: c.t,
      sub: 'الباب ' + ar(c.n) + ' من ' + ar(state.ruqya.total_chapters) + ' · ' + esc(c.a),
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/ruqya'); } }]
    });
    var html = '<div class="hisn-chapter">';
    html += '<div class="hisn-head">' +
      '<div class="hh-num">' + ar(c.n) + '</div>' +
      '<div class="hh-main"><div class="hh-title">' + esc(c.t) + '</div>' +
      '<div class="hh-meta">' + esc(c.a) + '</div></div>' +
      '<div class="hs-grade">' + esc(c.g) + '</div>' +
      '</div>';
    c.d.forEach(function (x) {
      html += '<div class="hisn-card">' +
        '<div class="hisn-text' + (x.v ? ' is-vocalised' : '') + '">' + esc(x.x) + '</div>' +
        '<div class="hisn-foot">' +
          '<span class="hisn-count">' + repText(x.c) + '</span>' +
          '<span class="hisn-by">' + esc(c.g) + ' · ' + esc(c.a) + '</span>' +
        '</div>' +
      '</div>';
    });
    if (c.notes && c.notes.length) {
      html += '<div class="hisn-notes"><div class="hn-title">التخريج والدليل</div><ol>';
      c.notes.forEach(function (t) { html += '<li>' + esc(t) + '</li>'; });
      html += '</ol></div>';
    }
    html += '<div class="adh-note">الرقية من القرآن الكريم والسنة النبوية، وكل ذكر تحته دليله من الكتاب أو الصحيحين أو حصن المسلم بدرجته.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  // ---- السيرة النبوية ---------------------------------------------------
  function loadSira(then) {
    if (state.sira) { if (then) then(); return; }
    var p = window.__SIRA__ ? Promise.resolve(window.__SIRA__)
      : fetch('sira.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.sira = d; if (then) then(); })
      .catch(function () { state.sira = null; });
  }

  function siraChapter(n) {
    var ch = null;
    (state.sira ? state.sira.chapters : []).forEach(function (c) { if (c.n === n) ch = c; });
    return ch;
  }

  function eventWord(n) { return (n >= 3 && n <= 10) ? 'أحداث' : 'حدثًا'; }

  function renderSira() {
    state.view = 'sira';
    setTab('adhkar');
    if (!state.sira) {
      loadSira(function () { if (state.view === 'sira') renderSira(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح السيرة…</div>';
      return;
    }
    var d = state.sira;
    setTopbar({
      title: 'السيرة النبوية',
      sub: ar(d.total) + ' حدثًا · من المولد إلى الوفاة',
      lead: true,
      actions: [{ label: 'منهج القسم', icon: ICON.back, onClick: function () { go('#/sira/about'); } }]
    });
    var html = '<div class="search">' + ICON.search +
      '<input aria-label="ابحث في أحداث السيرة" id="sq" type="search" inputmode="search" placeholder="ابحث في أحداث السيرة" value="' +
      esc(state.siraQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="sira-list">' + siraRows(state.siraQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    var q = $('#sq');
    q.addEventListener('input', function () {
      state.siraQuery = q.value.trim();
      $('#sira-list').innerHTML = siraRows(state.siraQuery);
    });
  }

  function siraRows(query) {
    var q = (query || '').trim();
    var out = '';
    state.sira.chapters.forEach(function (c) {
      var hit = !q || c.t.indexOf(q) > -1 || String(c.n) === q || ar(c.n) === q;
      var n = c.cards.length;
      if (q && !hit) {
        var m = c.cards.filter(function (x) { return x.t.indexOf(q) > -1; }).length;
        if (!m) return;
        n = m;
      }
      out += '<li><button class="surah-row hisn-row" type="button" data-act="sira-open" data-n="' + c.n + '">' +
        '<span class="hs-num">' + ar(c.n) + '</span>' +
        '<span class="hs-main"><span class="hs-title">' + esc(c.t) + '</span>' +
        '<span class="hs-meta">' + ar(n) + ' ' + eventWord(n) + ' · ' + esc(c.r) + '</span></span>' +
        '<span class="cc-arrow">' + ICON.back + '</span>' +
        '</button></li>';
    });
    if (!q && state.sira.appendix) {
      out += '<li><button class="surah-row hisn-row" type="button" data-act="sira-append">' +
        '<span class="hs-num ap">۞</span>' +
        '<span class="hs-main"><span class="hs-title">' + esc(state.sira.appendix.t) + '</span>' +
        '<span class="hs-meta">أخبار مشهورة ليست في الكتاب · مع موضعها ودرجتها</span></span>' +
        '<span class="cc-arrow">' + ICON.back + '</span>' +
        '</button></li>';
    }
    return out || '<li><div class="empty">لا يوجد حدث بهذا الاسم.</div></li>';
  }

  function renderSiraChapter(n) {
    state.view = 'sira';
    setTab('adhkar');
    if (!state.sira) {
      loadSira(function () { if (state.view === 'sira') renderSiraChapter(n); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الباب…</div>';
      return;
    }
    var c = siraChapter(n);
    if (!c) { renderSira(); return; }
    setTopbar({
      title: c.t,
      sub: 'الباب ' + ar(c.n) + ' من ' + ar(state.sira.chapters.length) + ' · ' + ar(c.cards.length) + ' ' + eventWord(c.cards.length),
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/sira'); } }]
    });
    var html = '<div class="sira-chapter">';
    html += '<div class="sira-head">' +
      '<div class="sh-num">' + ar(c.n) + '</div>' +
      '<div class="sh-main"><div class="sh-title">' + esc(c.t) + '</div>' +
      '<div class="sh-meta">' + esc(c.r) + '</div></div></div>';
    if (c.i) html += '<p class="sira-intro">' + esc(c.i) + '</p>';
    c.cards.forEach(function (x) {
      html += '<article class="sira-card">' +
        '<h3 class="sira-t">' + esc(x.t) + '</h3>' +
        (x.d ? '<div class="sira-d">' + esc(x.d) + '</div>' : '') +
        '<p class="sira-x">' + esc(x.x) + '</p>' +
        (x.q ? '<blockquote class="sira-q">«' + esc(x.q) + '»</blockquote>' : '') +
        (x.note ? '<aside class="sira-note">' +
          '<div class="sn-kicker">ملاحظة على الروايات · ليست من كلام ابن هشام</div>' +
          '<div class="sn-head">' + esc(x.note.heading) + '</div>' +
          (x.note.text || []).map(function (p) { return '<p class="sn-p">' + esc(p) + '</p>'; }).join('') +
          (x.note.muslim_quote ? '<blockquote class="sn-q">«' + esc(x.note.muslim_quote) + '»</blockquote>' : '') +
          (x.note.muslim_src ? '<div class="sn-src">' + esc(x.note.muslim_src.c) + ' · ' + esc(x.note.muslim_src.bk) +
            ' · رقم ' + esc(x.note.muslim_src.no) + ' · ' + esc(x.note.muslim_src.g) + '</div>' : '') +
          (x.note.weighing_src ? '<div class="sn-src">' + esc(x.note.weighing_src.c) + ' · ' + esc(x.note.weighing_src.bk) +
            ' · ' + esc(x.note.weighing_src.no) + '</div>' : '') +
        '</aside>' : '') +
        '<div class="sira-foot">' +
          (x.tag ? '<span class="sira-tag">' + esc(x.tag) + '</span>' : '') +
          '<span class="sira-ref">' + esc(x.c) + '</span>' +
        '</div>' +
      '</article>';
    });
    html += '<div class="adh-note">النص من «السيرة النبوية» لابن هشام، طبعة مصطفى البابي الحلبي، ' +
      'تحقيق السقا والأبياري والشلبي، ١٣٧٥هـ. والاقتباس بالحرف من المطبوع.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  function renderSiraAppendix() {
    state.view = 'sira';
    setTab('adhkar');
    if (!state.sira) {
      loadSira(function () { if (state.view === 'sira') renderSiraAppendix(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ الفتح…</div>';
      return;
    }
    var ap = state.sira.appendix;
    if (!ap) { renderSira(); return; }
    setTopbar({
      title: ap.t,
      sub: ap.items.length === 1 ? 'خبر واحد مشهور ليس في الكتاب'
        : ar(ap.items.length) + ' أخبار مشهورة ليست في الكتاب',
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/sira'); } }]
    });
    var html = '<div class="sira-chapter">';
    html += '<p class="sira-ap-intro">' + esc(ap.i) + '</p>';
    ap.items.forEach(function (x) {
      html += '<article class="sira-card">' +
        '<h3 class="sira-t">' + esc(x.t) + '</h3>' +
        '<p class="sira-x">' + esc(x.s) + '</p>' +
        '<div class="sira-app">' +
          '<div class="sa-row"><span class="sa-k">ليس في ابن هشام</span><span class="sa-v">' + esc(x.n) + '</span></div>' +
          '<div class="sa-row"><span class="sa-k">أين ورد</span><span class="sa-v">' + esc(x.w) + '</span></div>' +
          '<div class="sa-row"><span class="sa-k">درجته</span><span class="sa-v">' + esc(x.g) + '</span></div>' +
        '</div>' +
      '</article>';
    });
    html += '<div class="adh-note">الكتاب: سيرة ابن هشام، طبعة مصطفى البابي الحلبي، تحقيق السقا والأبياري والشلبي، ١٣٧٥هـ.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  function renderSiraAbout() {
    state.view = 'sira';
    setTab('adhkar');
    if (!state.sira) {
      loadSira(function () { if (state.view === 'sira') renderSiraAbout(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ الفتح…</div>';
      return;
    }
    var d = state.sira;
    setTopbar({
      title: 'منهج هذا القسم',
      sub: 'كيف كُتب، ومن أين، وما ليس فيه',
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { go('#/sira'); } }]
    });
    var html = '<div class="sira-about">';
    html += '<div class="sa-block sa-conv"><div class="sa-h">اصطلاح الاقتباس</div>' +
      '<p>' + esc(d.convention) + '</p></div>';
    html += '<div class="sa-block"><div class="sa-h">المنهج</div><ul>';
    d.about.forEach(function (t) { html += '<li>' + esc(t) + '</li>'; });
    html += '</ul></div>';
    html += '<div class="sa-block"><div class="sa-h">الطبعة</div><p>' + esc(d.edition) + '</p></div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  /* Thirty ajza'. Each row: [juz number, start surah, start ayah, Madani page].
     The verse boundaries come from Quran.com's /api/v4/juzs verse_mapping; the page
     numbers are read from our own data/pages.json, so a juz opens the same page the
     mushaf prints. Nothing here is typed from memory. */
  var JUZ_STARTS = [[1,1,1,1],[2,2,142,22],[3,2,253,42],[4,3,93,62],[5,4,24,82],
    [6,4,148,102],[7,5,82,121],[8,6,111,142],[9,7,88,162],[10,8,41,182],
    [11,9,93,201],[12,11,6,222],[13,12,53,242],[14,15,1,262],[15,17,1,282],
    [16,18,75,302],[17,21,1,322],[18,23,1,342],[19,25,21,362],[20,27,56,382],
    [21,29,46,402],[22,33,31,422],[23,36,28,442],[24,39,32,462],[25,41,47,482],
    [26,46,1,502],[27,51,31,522],[28,58,1,542],[29,67,1,562],[30,78,1,582]];

  /* Hizb starts as page numbers, from data/ahzab.json (Tanzil Quran Metadata,
     CC BY 3.0), so the page frame can name the hizb without loading the index. */
  var HIZB_PAGES = [1,11,22,32,42,51,62,72,82,92,102,112,121,132,142,151,162,173,182,192,201,212,222,231,242,252,262,272,282,292,302,312,322,332,342,352,362,371,382,392,402,413,422,431,442,451,462,472,482,491,502,513,522,531,542,553,562,572,582,591];
  var RUB_PAGES = [1,5,7,9,11,14,17,19,22,24,27,29,32,34,37,39,42,44,46,49,51,54,56,59,62,64,67,69,72,74,77,79,82,84,87,89,92,94,97,100,102,104,106,109,112,114,117,119,121,124,126,129,132,134,137,140,142,144,146,148,151,154,156,158,162,164,167,170,173,175,177,179,182,184,187,189,192,194,196,199,201,204,206,209,212,214,217,219,222,224,226,228,231,233,236,238,242,244,247,249,252,254,256,259,262,264,267,270,272,275,277,280,282,284,287,289,292,295,297,299,302,304,306,309,312,315,317,319,322,324,326,329,332,334,336,339,342,344,347,350,352,354,356,359,362,364,367,369,371,374,377,379,382,384,386,389,392,394,396,399,402,404,407,410,413,415,418,420,422,425,426,429,431,433,436,439,442,444,446,449,451,454,456,459,462,464,467,469,472,474,477,479,482,484,486,488,491,493,496,499,502,505,507,510,513,515,517,519,522,524,526,529,531,534,536,539,542,544,547,550,553,554,558,560,562,564,566,569,572,575,577,579,582,585,587,589,591,594,596,600];
  var RUB_AR = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
  /* F397: الحزب والربع للآية من ahzab.json نفسه، لا من صفحتها.
     الربع ٢٫٥ صفحة، فبدايته تقع نصّ صفحة؛ وقراءة الرقم من الصفحة كانت تُقدّم
     ربعًا في ٩٤١ آية (١٥٫١٪) وحزبًا في ١٢٦ آية (٢٪). القياس في تقرير البناء.
     احتياطي: لو لم يصل الملف يبقى الحساب على الصفحة كما كان. */
  var RUB_START = null;
  function rubStarts() {
    if (RUB_START) return RUB_START;
    if (!AHZAB || !AHZAB.hizbs) return null;
    var out = [];
    AHZAB.hizbs.forEach(function (h) {
      (h.rubs || []).forEach(function (r) {
        if (r && r.s && r.a && r.n) out.push([r.s, r.a, r.n]);
      });
    });
    out.sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; });
    RUB_START = out.length ? out : null;
    return RUB_START;
  }
  // آخر ربع بدايته (سورة، آية) ≤ الآية المطلوبة
  function rubOfVerse(s, a) {
    var t = rubStarts();
    if (!t) return null;
    var lo = 0, hi = t.length - 1, n = 0;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1, r = t[mid];
      if (r[0] < s || (r[0] === s && r[1] <= a)) { n = r[2]; lo = mid + 1; }
      else { hi = mid - 1; }
    }
    if (!n) return null;
    return { h: Math.floor((n - 1) / 4) + 1, q: ((n - 1) % 4) + 1 };
  }
  var AHZAB = null;
  function loadAhzab(cb) {
    if (AHZAB) { cb(); return; }
    fetch('/quran/data/ahzab.json').then(function (r) { return r.json(); }).then(function (x) {
      AHZAB = x; cb();
    }).catch(function () { AHZAB = { hizbs: [] }; cb(); });
  }
  function hizbOfPage(p) {
    var h = 1;
    for (var i = 0; i < HIZB_PAGES.length; i++) { if (HIZB_PAGES[i] <= p) h = i + 1; }
    return h;
  }
  // the quarter of the hizb that this page falls in: 1..4, 3 carries the half
  function rubOfPage(p) {
    var i = 0;
    for (var k = 0; k < RUB_PAGES.length; k++) { if (RUB_PAGES[k] <= p) i = k; }
    return { h: Math.floor(i / 4) + 1, q: (i % 4) + 1 };
  }

  /* ٤١٦: الفهرس واجهة تنقّل، فلوحته تغمق في الوضع الليلي — أما صفحة المصحف
     فتبقى ورقًا فاتحًا دائمًا (الورق للمصحف، الغامق للواجهة). ومعها تصحيح
     تباين: «صفحة» ١١px بتباين ≥٤٫٥:١، ورقم الصفحة الذهبي كان ٣٫٧٢:١. */
  /* ٤١٩: ورقة الآية كانت تفتح بـ top = −90 على ٣٦٠×٧٨٠ (ارتفاع ٨٧٠ في شاشة
     ٧٨٠) فيُقطع عنوانها وأول سطر آية. سقف ارتفاع + تمرير داخلي.
     وشيت تنزيل التلاوة كان آخر بانل فاتح في الليلي. */
  function sheetFitCSS() {
    if (document.getElementById('sheet-fit')) return;
    var st = document.createElement('style');
    st.id = 'sheet-fit';
    st.textContent =
      '.sheet{max-height:calc(100dvh - 24px);overflow-y:auto}' +
      'html[data-theme="dark"] #dl-wrap{background:#0e1512 !important;color:#e9e5d8 !important}' +
      'html[data-theme="dark"] #dl-wrap .sheet,html[data-theme="dark"] #dl-wrap .card{background:#171e1a !important;color:#e9e5d8 !important}' +
      'html[data-theme="dark"] #dl-wrap .row,html[data-theme="dark"] #dl-wrap .dl-row{border-color:#26302a !important}';
    (document.head || document.documentElement).appendChild(st);
  }

  function idxThemeCSS() {
    if (document.getElementById('idx-dark')) return;
    var st = document.createElement('style');
    st.id = 'idx-dark';
    st.textContent =
      '.idx-meta{font-size:11px}' +
      '.idx-row .idx-num,.idx-row .idx-ring{color:#7a5a1e}' +
      /* ألوان صريحة بـ!important: الحاوية تعيد تعريف --card/--paper فترجع فاتحة */
      'html[data-theme="dark"] .idx-list{background:#171e1a !important;color:#e9e5d8 !important}' +
      'html[data-theme="dark"] .idx-row{background:#171e1a !important;border-color:#26302a !important;color:#e9e5d8 !important}' +
      'html[data-theme="dark"] .idx-name{color:#e9e5d8 !important}' +
      'html[data-theme="dark"] .idx-meta{color:#b9c4bb !important}' +
      'html[data-theme="dark"] .idx-row .idx-num,html[data-theme="dark"] .idx-row .idx-ring{color:#d9b26a}' +
      /* ٤١٧: سطح القراءة (.reading) كان ورقًا فاتحًا خلف الفهرس وشريط البحث
         والتبويبات، فتطلع الشاشة نصفها غامق ونصفها فاتح. الورق للمصحف وحده:
         الفهرس واجهة، فسطحه غامق — وصفحة المصحف تحتفظ بورقها (.m-inner). */
      'html[data-theme="dark"] .reading:has(.idx){background:#0e1512 !important}' +
      'html[data-theme="dark"] .idx-band,html[data-theme="dark"] .idx .seg{background:transparent;color:#e9e5d8}' +
      /* ٤١٨: سطر «١١٤ سورة · فهرس السور · ٦٤ صفحة» كان ٣٫١٥:١ نهارًا و٤٫١٠:١ ليلًا
         (المقاس 12px) — تحت الحد ٤٫٥. اللونان صارا 5.00:1 و7.17:1 على نفس
         الخلفيتين. */
      '.idx-band, .idx-band *{color:#606958 !important}' +
      'html[data-theme="dark"] .idx-band,html[data-theme="dark"] .idx-band *{color:#96a598 !important}';
    (document.head || document.documentElement).appendChild(st);
  }

  function renderIndex() {
    sheetFitCSS();
    idxThemeCSS();
    state.view = 'index';
    setTab('index');
    if (!state.mushaf) {
      loadMushaf(function () { if (state.view === 'index') renderIndex(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الفهرس…</div>';
      return;
    }
    var pages = surahStartPages();
    var TABS = { surahs: 1, juz: 1, hizb: 1, rub: 1 };
    var tab = TABS[state.idxTab] ? state.idxTab : 'surahs';
    var TITLE = { surahs: 'فهرس السور', juz: 'فهرس الأجزاء', hizb: 'فهرس الأحزاب', rub: 'فهرس الأرباع' };
    var SUB = {
      surahs: 'مائة وأربع عشرة سورة · اضغط سورةً لتفتح صفحتها',
      juz: 'ثلاثون جزءًا · اضغط جزءًا لتفتح أول صفحة فيه',
      hizb: 'ستون حزبًا · اضغط حزبًا لترى أرباعه',
      rub: 'ستون حزبًا، كل حزب أربعة أرباع · اضغط ربعًا لتفتح صفحته'
    };
    setTopbar({
      title: TITLE[tab],
      sub: SUB[tab],
      lead: true,
      actions: [
        { label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } },
        { label: 'بحث في القرآن', icon: ICON.search, onClick: function () { go('#/search'); } }
      ]
    });
    var html = pageDefs() + '<div class="idx">';
    // هذا الشريط كان يُقرأ كأنه تبويبات: أخضر، بأقراص على الجانبين، فوق
    // التبويبات الحقيقية مباشرة. صار سطر عدّ هادئًا لا زرّ.
    html += '<div class="idx-band" style="background:transparent;border:0;padding:0 2px 10px;' +
      'display:flex;gap:8px;align-items:baseline;color:var(--ink-faint);font-size:12px">' +
      '<span>' + ({ surahs: '١١٤ سورة', juz: '٣٠ جزءًا', hizb: '٦٠ حزبًا', rub: '٦٠ حزبًا · ٢٤٠ ربعًا' }[tab]) + '</span>' +
      '<span style="opacity:.5">·</span>' +
      '<span>' + TITLE[tab] + '</span>' +
      '<span style="opacity:.5">·</span>' +
      '<span>٦٠٤ صفحة</span>' +
      '</div>';
    html += '<div class="seg" role="group" aria-label="فهرس" style="margin:0 0 12px">' +
      [['surahs', 'السور'], ['juz', 'الأجزاء'], ['hizb', 'الأحزاب'], ['rub', 'الأرباع']].map(function (o) {
        return '<button type="button" data-act="idxtab" data-v="' + o[0] + '" aria-pressed="' +
          (tab === o[0]) + '" style="flex:1">' + o[1] + '</button>';
      }).join('') +
      '</div>';
    html += '<div class="idx-list">';
    if (tab === 'juz') {
      JUZ_STARTS.forEach(function (j) {
        var ju = state.data.surahs[j[1] - 1] || { name: '' };
        html += '<button class="idx-row" type="button" data-act="go" data-to="#/page/' + j[3] + '">' +
          '<span class="idx-num"><span class="idx-ring">' + ar(j[0]) + '</span></span>' +
          '<span class="idx-main"><span class="idx-name">الجزء ' + ar(j[0]) + '</span>' +
          '<span class="idx-meta">من سورة ' + esc(ju.name) + ' · الآية ' + ar(j[2]) + '</span></span>' +
          '<span class="idx-page">' + ar(j[3]) + '<small>صفحة</small></span>' +
          '</button>';
      });
    } else if (tab === 'hizb' || tab === 'rub') {
      if (!AHZAB) { loadAhzab(function () { if (state.view === 'index') renderIndex(); }); }
      var hz = (AHZAB && AHZAB.hizbs) || [];
      if (!hz.length) { html += '<div class="empty">جارٍ فتح الفهرس…</div>'; }
      hz.forEach(function (h) {
        var open = tab === 'rub' || state.idxOpen === h.n;
        html += '<button class="idx-row" type="button" data-act="' +
          (tab === 'rub' ? 'go' : 'hizbtoggle') + '" data-h="' + h.n + '" data-to="#/page/' + h.p + '"' +
          (tab === 'hizb' ? ' aria-expanded="' + (open ? 'true' : 'false') + '"' : '') + '>' +
          '<span class="idx-num"><span class="idx-ring">' + ar(h.n) + '</span></span>' +
          '<span class="idx-main"><span class="idx-name">الحزب ' + ar(h.n) + '</span>' +
          '<span class="idx-meta">من سورة ' + esc((state.data.surahs[h.s - 1] || {}).name || '') +
          ' · الآية ' + ar(h.a) + (tab === 'hizb' ? ' · صفحة ' + ar(h.p) + ' · أربعة أرباع' : '') + '</span></span>' +
          (tab === 'hizb'
            ? '<span class="idx-page idx-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" style="transform:rotate(' + (open ? '180deg' : '0deg') + ');transition:transform .15s"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
            : '<span class="idx-page">' + ar(h.p) + '<small>صفحة</small></span>') +
          '</button>';
        if (open) {
          h.rubs.forEach(function (r, i) {
            html += '<button class="idx-row idx-sub" type="button" data-act="go" data-to="#/page/' + r.p + '">' +
              '<span class="idx-num"><span class="idx-ring">' + ar(r.n) + '</span></span>' +
              '<span class="idx-main"><span class="idx-name">الربع ' + ar(r.n) +
              (i === 2 ? ' <span class="idx-half">· النصف</span>' : '') + '</span>' +
              '<span class="idx-meta">من سورة ' + esc((state.data.surahs[r.s - 1] || {}).name || '') +
              ' · الآية ' + ar(r.a) + '</span></span>' +
              '<span class="idx-page">' + ar(r.p) + '<small>صفحة</small></span>' +
              '</button>';
          });
        }
      });
    } else {
    state.data.surahs.forEach(function (su) {
      var pg = pages[su.n] || '';
      html += '<button class="idx-row" type="button" data-act="go" data-to="#/page/' + pg + '">' +
        '<span class="idx-num"><span class="idx-ring">' + ar(su.n) + '</span></span>' +
        '<span class="idx-main"><span class="idx-name">سورة ' + esc(su.name) + '</span>' +
        '<span class="idx-meta">' + ar(su.verses.length) + ' ' + ayahWord(su.verses.length) + ' · ' + esc(su.type) + '</span></span>' +
        '<span class="idx-page">' + ar(pg) + '<small>صفحة</small></span>' +
        '</button>';
    });
    }
    html += '</div></div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
    window.scrollTo(0, 0);
  }

  // what page you are on, said in full: juz, hizb, quarter, page. the rail
  // under it is the way to move through the 604 pages.
  /* سطر الموضع يقول الصفحة والجزء معًا: القارئ يسأل «أنا فين» فيجدهما في
     سطر واحد. موضع واحد للنص، تقرأه كل كتابة عليه. */
  /* بند ٦٩ (تكملة): الحزب يُكتب بالكلمات كالجزء، لا رقمًا مجرّدًا في سطر فيه
     كلمات. الصيغ هي نفس صيغ JUZ_AR التي يسمّي بها التطبيق الأجزاء، مُتحقَّقًا
     منها حرفًا بحرف على الأجزاء ١..٣٠ (يُقاس في الاختبار). */
  function ordAr(n) {
    var u = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
    var c = ['', 'الحادي', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
    var t = { 20: 'العشرون', 30: 'الثلاثون', 40: 'الأربعون', 50: 'الخمسون', 60: 'الستون' };
    if (n >= 1 && n <= 10) return u[n];
    if (n > 10 && n < 20) return c[n - 10] + ' عشر';
    if (n >= 20 && n % 10 === 0 && t[n]) return t[n];
    if (n > 20 && n < 60) return c[n % 10] + ' و' + t[n - (n % 10)];
    return '';
  }

  function psLineText(pn, withRub) {
    /* ٣٢٢ v292 (قرار الوالد، ٢٩ ديسمبر): سطر واحد لكل صفحة، أربعة حقول دائمًا
       وبنفس الترتيب، وبأرقام بلا «ال»: «جزء ١ · حزب ١ · ربع ٢ · صفحة ٥».
       لا حقل يتبدّل بين حروف وأرقام ولا حقل يختفي. الرقم من بيانات الصفحة
       وRUB_PAGES — الجدول الذي يقرأ منه إطار الصفحة نفسه. */
    var pg = (state.mushaf || {})[pn] || {};
    var rp = rubOfPage(pn);
    var SP2 = spreadPair(pn);
    var tail = SP2 ? ('صفحتا ' + ar(SP2.r) + ' – ' + ar(SP2.l)) : ('صفحة ' + ar(pn));
    return 'جزء ' + ar(pg.j || 1) + ' · حزب ' + ar(rp.h || 1) + ' · ربع ' + ar(rp.q || 1) + ' · ' + tail;
  }

  /* السطر يُقاس بعد الرسم بعنصر السطر نفسه، لكن خارج صفّه: يُخرَج من التدفّق
     للحظة فيأخذ عرضه الطبيعي (داخل الصفّ يقصّه flex فيكذب القياس).
     الترتيب: الربع كاملًا بخطّ ١٣٫٥، ثم بلا ربع بخطّ ١٣٫٥، ثم بلا ربع بخطّ
     ١٢٫٥. لا لفّ إلى سطرين: ارتفاع الكتلة ثابت فلا يتغيّر احتياط الصفحة ولا
     يقفز مقاس الورقة بين صفحة وأخرى. */
  function measureLine(c, txt, fs) {
    var keep = c.getAttribute('style') || '';
    c.style.position = 'absolute';
    c.style.left = '-9999px';
    c.style.top = '0';
    c.style.whiteSpace = 'nowrap';
    if (fs) c.style.fontSize = fs + 'px';
    c.textContent = txt;
    var w = Math.round(c.getBoundingClientRect().width);
    c.setAttribute('style', keep);
    return w;
  }

  function fitStatusLine() {
    var st = document.querySelector('.pg-status');
    var c = st && st.querySelector('.ps-c');
    if (!c) return;
    var pn = state.page || 1;
    var avail = Math.round(st.clientWidth - 28 - 88);   // حشو الشريط + السهمان وفاصلاهما
    var txt = psLineText(pn, true);
    var step = st.querySelector('.ps-step');
    function tight(on) { if (step) step.classList.toggle('ps-tight', !!on); }
    function put(fs) {
      c.textContent = txt;
      c.setAttribute('aria-label', txt);
      c.style.fontSize = fs + 'px';
    }
    /* الحقول الأربعة تبقى كلها: لا يُسقَط حقل ليتّسع السطر، يُصغَّر الخطّ درجة
       درجة. آخر ما يُلمَس الفواصل (١٠ ← ٤) قبل أصغر حجم. */
    var sizes = [13.5, 13, 12.5, 12, 11.5, 11];
    var i;
    for (i = 0; i < sizes.length; i++) {
      if (measureLine(c, txt, sizes[i]) <= avail - 2) { tight(false); put(sizes[i]); return; }
    }
    var avail2 = avail + 12;
    for (i = 0; i < sizes.length; i++) {
      if (measureLine(c, txt, sizes[i]) <= avail2 - 2) { tight(true); put(sizes[i]); return; }
    }
    tight(true);
    put(sizes[sizes.length - 1]);
  }

  /* ---------- ١٠٥: عدّاد «كم مرة راجعت هذا الوجه» ----------
     عنصر ظاهر في سطر الكابشن، لا فوق النصّ. اللمس يسجّل مراجعة واحدة لهذا
     الوجه، والعدد يُحفظ في localStorage ويُقرأ منه عند الرسم. */
  function reviewCount(pn) {
    var r = state.reviews || {};
    return +r[pn] || 0;
  }
  function reviewChip(pn) {
    var n = reviewCount(pn);
    var label = n ? ('راجعت هذا الوجه ' + ar(n)) : 'راجعت هذا الوجه';
    return '<button type="button" class="ps-rev" data-rev="' + pn + '" aria-label="' +
      esc(n ? ('سجّل مراجعة أخرى لهذا الوجه، سجّلت ' + ar(n)) : 'سجّل مراجعة لهذا الوجه') + '">' +
      '<span aria-hidden="true">✓</span> ' + esc(label) + '</button>';
  }
  function pgStatus() {
    reviewCSS();
    var pn = state.page || 1;
    var page = (state.mushaf || {})[pn] || {};
    var rp = rubOfPage(pn);
    // the frame above already names the juz, the hizb and the quarter, so the
    // line under the page says one thing only: the page, and the way to turn it.
    return '<div class="pg-status">' +
      '<div class="ps-step">' +
        '<button class="ps-arrow" data-d="-1" aria-label="الصفحة السابقة">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
            '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" ' +
              'stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<span class="ps-c" aria-label="' + psLineText(pn) + '">' + psLineText(pn) + '</span>' +
        '<button class="ps-arrow" data-d="1" aria-label="الصفحة التالية">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
            '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7" ' +
              'stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '</div>' +
      '<input class="pg-rail" type="range" min="1" max="604" step="1" value="' + pn + '" ' +
        'aria-label="انتقال إلى صفحة" data-pg="' + pn + '">' +
      '<div class="ps-draw" role="group" aria-label="وضع الرسم" ' +
        'style="display:flex;gap:6px;align-items:center;margin-inline-start:10px">' + drawPills() +
        /* rev13: تقدّم حفظ خطوط المصحف — «جاهز/الإجمالي». على السطر نفسه وبحجم
           صغير، فلا يزيد ارتفاع سطر الحالة ولا يتغيّر مقياس الصفحة. */
        '<span class="qcf-ready" aria-label="خطوط المصحف المحفوظة" ' +
          'style="font-size:11px;opacity:.75;white-space:nowrap;font-variant-numeric:tabular-nums"></span>' +
      '</div>' + reviewChip(pn) +
      '</div>';
  }

  /* A link to an ayah opened on a cold start used to leave him on the page he
     last read: the page map (data/pages.json) is still in flight, so the verse
     could not be turned into a page and the stored page was kept. The request
     is held here and applied the moment the map lands, so the reader is never
     left on a page he did not ask for. */
  var pendingJump = null;
  var pendingAnchor = null;

  /* يقفز إلى الذكر المطلوب، ويعيد المحاولة حتى يُرسم: قائمة الأذكار تُجلب
     بعد الانتقال، فالوقت الثابت كان يسبق وجود العنصر. */
  function anchorKick(tries) {
    if (!pendingAnchor) return;
    var target = document.getElementById(pendingAnchor);
    if (target) {
      target.scrollIntoView({ block: 'center' });
      pendingAnchor = null;
      return;
    }
    if (tries < 25) setTimeout(function () { anchorKick(tries + 1); }, 120);
    else pendingAnchor = null;
  }

  /* ---------- مقارنة الطبعات (البند ٣٧) ----------
     على الصفحات التي تختلف فيها بداية الوجه بين طبعة ١٤٠٥ والمطبوع عندنا،
     سطر واحد يقول أين ينتهي الوجه في الطبعة الأخرى. الرقم من ملف مولَّد
     بالمقارنة، لا مكتوب بيد، ومصدر الخريطة مذكور تحته شرط الرخصة. */
  function loadEdition(then) {
    if (state.ed) { if (then) then(); return; }
    var p = window.__EDITION__ ? Promise.resolve(window.__EDITION__)
      : fetch('data/edition-1405.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.ed = d; if (then) then(); })
      .catch(function () { state.ed = { pages: {} }; });
  }
  function ayahRef(su, ay) {
    var s2 = surah(su);
    return (s2 ? 'سورة ' + s2.name + '، ' : '') + 'الآية ' + ar(ay);
  }
  function editionNoteHTML(pn) {
    editionCss();
    var ed = state.ed;
    if (!ed || !ed.pages || !pn) return '';
    var e = ed.pages[String(pn)];
    if (!e) return '';
    return '<div class="pg-note ed-note">في طبعة ١٤٠٥ ينتهي هذا الوجه عند ' + ayahRef(e.e1405[0], e.e1405[1]) + '.' +
      '<span class="ed-src">خريطة الصفحات: Tanzil Quran Metadata v1.0 — CC BY 3.0. وهندسة الصفحة من ملف الطبعة نفسه.</span></div>';
  }

  function renderMushaf(s, jumpTo) {
    wardMark(state.page);
    var keepS = s;
    function rerender() {
      if (state.view !== 'read') return;
      // the jump stays pending until the page it names has actually been drawn,
      // so a late load of the layout or the page map cannot drop it
      if (pendingJump) {
        if (!state.pages || !state.mushaf) return;
        state.s = pendingJump.s;
        renderRead(pendingJump.a);
        return;
      }
      if (state.s === keepS) renderRead();
    }
    // hold the jump before anything can return early: on a cold start the layout
    // is still in flight, and the early return below used to drop the request
    if (jumpTo && (!state.pages || !state.mushaf)) pendingJump = { s: s, a: jumpTo };
    if (state.tajweed && !state.tjData) loadTajweed(rerender);
    if (!state.pages) loadPages(rerender);
    if (!state.ed) loadEdition(rerender);
    if (!state.tfData) loadTafkhim(rerender);
    if (!state.mushaf) {
      loadMushaf(rerender);
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الصفحة' +
        (state.page ? ' ' + ar(state.page) : '') + '…</div>';
      return;
    }
    if (jumpTo && (!state.pages || !state.mushaf)) {
      // he asked for a verse, and where that verse sits is not known yet
      pendingJump = { s: s, a: jumpTo };
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الآية…</div>';
      return;
    }
    if (jumpTo || !state.page || (state.pageSurah !== null && state.pageSurah !== s)) {
      var pg = pageOfVerse(s, jumpTo || 1);
      if (pg) state.page = pg;
      state.pageSurah = s;
      if (jumpTo) pendingJump = null;      // it has been applied; nothing is waiting now
      store.set('page', state.page);
    }
    // صفحة لم يصل خطّها بعد لا تحلّ محلّ التي على الشاشة: القديمة تبقى حتى
    // تصير الجديدة جاهزة، فلا يرى القارئ فراغًا ولا نصًّا يتغيّر حجمه.
    if (state.qcf && state.qcodes && state.qfonts[state.page] !== 'ok' &&
        String(state.qfonts[state.page] || '').indexOf('error') !== 0) {
      qcfKickFont(state.page);
      // الشرط: صفحة معروضة فعلًا على الشاشة الآن. لو الخرج فاضي (رجع من
      // الفهرس) نرسم سكيلتون بمقاس الصندوق، لا شاشة فاضية.
      if (el.view.querySelector('.pg-wrap .m-page') && state.drawnPage && state.drawnPage !== state.page) return;
    }
    el.view.className = 'reading page-mode' + (state.tajweed ? ' tjw-on' : '');
    window.__TJW_ON__ = !!state.tajweed;
    zg = { k: 1, tx: 0, ty: 0 };
    turn = null; prepared = null;
    var SP = spreadPair(state.page);
    if (SP) spreadCSS();
    var phoneLand = !!(SP && window.innerHeight < 520);
    document.documentElement.classList.toggle('sp-land', phoneLand);
    el.view.innerHTML = (SP
        ? ('<div class="pg-wrap spread">' +
            '<div class="sp-half sp-r"><div class="sp-in">' + pageHTML(SP.r) + '</div>' +
              '<span class="sp-num">' + ar(SP.r) + '</span></div>' +
            '<div class="sp-half sp-l"><div class="sp-in">' + pageHTML(SP.l) + '</div>' +
              '<span class="sp-num">' + ar(SP.l) + '</span></div>' +
            ftlaHTML() + '</div>')
        : ('<div class="pg-wrap">' + pageHTML(state.page) + ftlaHTML() + '</div>')) +

      editionNoteHTML(state.page) + wardLateHTML() + pgStatus();
    if (!SP && document.documentElement.classList.contains('sp-land')) document.documentElement.classList.remove('sp-land');
    if (SP) {
      /* ٢ يناير (rev25): الوجه المقابل كان يُرسم بلا خطّ — `qcfKickFont` كانت تُنادى
         للصفحة الحالية وحدها، فلا أحد يطلب خطّ المقابلة، فتُرسم بحروف مقطّعة ثم
         (بعد بوابة «لا حروف قبل ok») تُرسم فاضية. الآن يُطلب خطّ الوجهين، ويُوسم
         كل `.m-lines` برقم صفحته حتى تحكم البوابة على كل وجه بخطّه هو. */
      var __spLines = el.view.querySelectorAll('.sp-in .m-lines');
      if (__spLines[0]) __spLines[0].setAttribute('data-pg', String(SP.r));
      if (__spLines[1]) __spLines[1].setAttribute('data-pg', String(SP.l));
      try { qcfKickFont(SP.r); } catch (eKr) {}
      try { qcfKickFont(SP.l); } catch (eKl) {}
      Array.prototype.forEach.call(__spLines, function (node) {
        try { fitLines(node); } catch (eS) {}
      });
      var spHost = el.view.querySelector('.pg-wrap.spread');
      fitSpread(spHost);
      /* إخفاء الشرائط يغيّر ارتفاع الحاوية، والقياس الفوري قد يسبقه: يُعاد
         الضبط بعد أن يستقرّ التخطيط. (قِيس: بقيت ١٦٢ عرضًا بعد الإخفاء.) */
      if (phoneLand) {
        setTimeout(function () { fitSpread(spHost); }, 60);
        setTimeout(function () { fitSpread(spHost); }, 320);
      }
    }
    /* في الفتحة، مقياس الصفحة يحسبه fitSpread لكل صفحة. applyPageK تعمل على
       أول .m-page وحدها، فكانت تُلغي مقياس اليمين وتترك اليسار — قِيس على
       ١٠٢٤×٧٦٨: ٢٨١ و٣٧٤ في فتحة واحدة. */
    if (!SP) applyPageK(el.view.querySelector('.pg-wrap .m-page'));
    paintLineCounts();
    var anPn = SP ? SP.r : state.page;
    announcePage((SP ? ('صفحتا ' + ar(SP.r) + ' – ' + ar(SP.l)) : ('صفحة ' + ar(state.page))) +
      (pageAnnounce(anPn) ? '، ' + pageAnnounce(anPn) : ''));
    var pgwBox = el.view.querySelector('.pg-wrap');
    if (pgwBox) pgwBox.style.position = 'relative';   // الشريط يُثبَّت بإطار الصفحة لا بالنافذة
    fitStatusLine();
    placeJuzBar();
    markSajdah();
    rememberPage(state.page);
    state.drawnPage = state.page;
    applyLineMark();

    var pgw = Math.min(el.view.clientWidth || 340, 900);  /* صفحة مطبوعة: سقف عرض ثابت */
    document.documentElement.style.setProperty('--pgw', pgw + 'px');
    fitPage();
    if (!window.__fsReady && document.fonts && document.fonts.ready) { window.__fsReady = 1; document.fonts.ready.then(function () { try { fitPage(); } catch (eF) {} }); }
    fitHeight();
    // الشريط السفلي يظهر بعد الرسم، فالقياس يُعاد حتى يستقرّ
    if (!window.__fitPoll) {
      var nf = 0;
      window.__fitPoll = setInterval(function () {
        fitHeight();
        if (++nf > 15) { clearInterval(window.__fitPoll); window.__fitPoll = 0; }
      }, 400);
    }
    setTimeout(zoomRestore, 60);
    if (state.qcf) { qcfTextLayerSoon(); setTimeout(qcfTextLayer, 420); setTimeout(qcfTextLayer, 1200); }
    if (state.qcf) setTimeout(function () { qcfState(state.page); }, 300);
    if (window.requestIdleCallback) requestIdleCallback(prepareTurns); else setTimeout(prepareTurns, 90);
    setTimeout(applyLineMark, 160);
    setTimeout(applyLineMark, 700);
    if (jumpTo) {
      requestAnimationFrame(function () {
        var node = document.getElementById('a' + jumpTo);
        if (!node) return;
        node.scrollIntoView({ block: 'center' });
        // a link names one ayah: mark the line it sits on, then let it fade
        // prepareTurns clones the page a moment later and would drop a class put
        // on the line now, so mark it again once that has happened
        function mark() {
          var n = document.getElementById('a' + jumpTo);
          if (!n) return;
          var ln = n.closest('.m-ln') || n;
          ln.classList.add('jump-mark');
          setTimeout(function () { ln.classList.remove('jump-mark'); }, 4000);
        }
        mark();
        setTimeout(mark, 400);
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  // each word is its own span so the recitation can light it; the spans carry
  // no styling of their own, so the page looks exactly as it did before.
  function verseHTML(s, a) {
    var text = surah(s).verses[a - 1];
    /* ٢ يناير (طلب المالك): «مفيش ألوان خالص». وضع «آية آية» كان لسه بيلوّن
       بالبيانات، فبقى يعرض النص واحدًا بلا spans ملوّنة. البيانات باقية كما هي. */
    var segs = null;
    var pieces = [];
    if (segs) {
      segs.forEach(function (seg) {
        var meta = state.tjData.classes[seg[0]];
        var style = meta && meta.name ? CLASS_STYLE[meta.name] : null;
        pieces.push([seg[1], style ? 'tj f-' + style[0] : '']);
      });
    } else {
      pieces.push([text, '']);
    }
    var out = '', wi = 0, inWord = false;
    pieces.forEach(function (piece) {
      String(piece[0]).split(/(\s+)/).forEach(function (chunk) {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) {
          if (inWord) { out += '</span>'; inWord = false; }
          out += chunk;
          return;
        }
        if (!inWord) { out += '<span class="w" data-w="' + (wi++) + '">'; inWord = true; }
        out += piece[1] ? '<span class="' + piece[1] + '">' + esc(chunk) + '</span>' : esc(chunk);
      });
    });
    if (inWord) out += '</span>';
    return '<div class="ayah" id="a' + a + '" data-a="' + a + '">' + out +
      ' <span class="num">' + ar(a) + '</span></div>';
  }

  var TJ_KEY = [
    { family: 'lazim', name: 'مدّ ٦ حركات لزوماً', count: '٦ حركات',
      text: 'حرف مدّ بعده سكون لازم أو حرف مشدّد. يُمدّ ستّ حركات.' },
    { family: 'wajib', name: 'مدّ واجب ٤ أو ٥ حركات', count: '٤ أو ٥',
      text: 'حرف مدّ بعده همزة في الكلمة نفسها (متّصل)، أو همزة في أول الكلمة التالية (منفصل).' },
    { family: 'jais', name: 'مدّ ٢ أو ٤ أو ٦ جوازاً', count: '٢ أو ٤ أو ٦',
      text: 'حرف مدّ بعده سكون عارض عند الوقف. يجوز فيه الوجهان.' },
    { family: 'tabii', name: 'مدّ حركتان', count: 'حركتان',
      text: 'حرف المدّ بلا همز ولا سكون بعده، ومدّ الصلة الصغرى. يُمدّ حركتين.' },
    { family: 'idgham', name: 'إدغام', count: 'حركتان مع الغنّة',
      text: 'إدخال حرف في حرف: مع حروف (ينمو) تبقى غنّة حركتين، ومع اللام والراء يُدغم بلا غنّة.' },
    { family: 'ikhfa', name: 'إخفاء، ومواقع الغُنّة', count: 'حركتان',
      text: 'النون الساكنة أو التنوين عند حروف الإخفاء، والنون والميم المشدّدتان، والإخفاء الشفوي. غنّة بمقدار حركتين.' },
    { family: 'tafkhim', name: 'تفخيم', count: 'بلا عدد',
      text: 'كل حرف يُنطق مفخّمًا: حروف الاستعلاء السبعة، والراء بحسب حركتها وما قبلها، ولام لفظ الجلالة بعد الفتح أو الضم.' },
    { family: 'qalqalah', name: 'قلقلة', count: 'بلا عدد',
      text: 'اضطراب الحرف عند سكونه في حروف (قطب جد): صغرى في وسط الكلمة، ومتطرّفة في آخرها، وكبرى على رأس الآية.' }
  ];

  // لا يُرسم لون بلا سطر في المفتاح: أي صنف يظهر في CLASS_STYLE ولم يُذكر
  // في TJ_KEY يُضاف تلقائيًا، فلا يمكن أن يُلوَّن حكم ولا يظهر في المفتاح.
  function tjKeySync() {
    var have = {};
    TJ_KEY.forEach(function (k) {
      have[k.family] = true;
      (k.families || []).forEach(function (f) { have[f] = true; });
    });
    Object.keys(CLASS_STYLE).forEach(function (rule) {
      var fam = CLASS_STYLE[rule][0];
      // «ساكن» مذكور في CLASS_STYLE لكن كوربس التلوين لا يحمل
      // صنفه: لا يُرسم في الصفحة ولا في عرض الآيات. فلا يُضاف له صفّ في
      // المفتاح، لأن الصفّ كان سيَعِد بلونٍ لا يظهر أبدًا.
      if (fam === 'silent') return;
      if (have[fam]) return;
      have[fam] = true;
      TJ_KEY.push({ family: fam, name: fam, count: 'بلا عدد',
        text: 'صنف يُلوَّن في الصفحة، وليس في مفتاح المطبوع.' });
    });
  }
  /* نسبة اللوحة عامة على كل الصفحات، والقرصة تخصّ الصفحة وحدها. فإذا اجتمعا
     على الصفحة نفسها يجب أن يرى القارئ أنهما اثنان: الصفّ يقول النسبة العامة،
     ويقول بعدها تكبير هذه الصفحة إن كان لها تكبير. وهذا يفسّر أيضًا لماذا
     صفحةٌ أكبر من النسبة المكتوبة. */
  function pgZoomLabel() {
    var s = ar(Math.round(state.pgZoom * 100)) + '٪';
    var k = zoomForPage(state.page);
    if (k > 1.05) s += ' · هذه الصفحة ' + ar(Math.round(k * 100)) + '٪';
    return s;
  }

  function applyPgZoom() {
    var z = state.pgZoom || 1;
    document.documentElement.style.setProperty('--pg-zoom', String(z));
    document.documentElement.classList.toggle('pg-zoomed', z > 1);
    pgZoomAnchor();
  }
  /* الصفحة عربية تُقرأ من اليمين: في وضع التكبير تبدأ من حافة اليمين لا من
     اليسار، وإلا استقبل القارئَ هامشٌ فارغ وقطعٌ من الصفحة. */
  function pgZoomAnchor() {
    if (!(state.pgZoom > 1)) return;
    var v = document.getElementById('view');
    if (!v) return;
    var put = function () { if (v.scrollWidth > v.clientWidth) v.scrollLeft = v.scrollWidth - v.clientWidth; };
    requestAnimationFrame(put);
    setTimeout(put, 120);
    setTimeout(put, 600);
  }
  window.addEventListener('resize', pgZoomAnchor);
  applyPgZoom();

  /* عند التكبير تصير الصفحة أعرض من الشاشة، وكانت تُقصّ من الشمال (آخر كل
     سطر في العربية) بلا طريق للوصول إليها: اللمس كان يُقرأ قلبَ صفحة، فلا
     يتحرّك الحاوي. هنا نسحب الصفحة أفقيًّا بأنفسنا على الحاوي، فكل عمود
     يصير قابلًا للوصول. لا يمسّ النصّ ولا هندسته، ولا يعمل إلا عند التكبير. */
  (function () {
    var v = document.getElementById('view');
    if (!v) return;
    var lastX = null;
    v.addEventListener('touchstart', function (e) {
      lastX = (e.touches.length === 1) ? e.touches[0].clientX : null;
    }, { capture: true, passive: true });
    v.addEventListener('touchmove', function (e) {
      if (!(state.pgZoom > 1) || e.touches.length !== 1 || lastX === null) return;
      if (v.scrollWidth <= v.clientWidth) return;
      var x = e.touches[0].clientX, dx = x - lastX;
      lastX = x;
      v.scrollLeft -= dx;
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    }, { capture: true, passive: false });
    v.addEventListener('touchend', function () { lastX = null; }, { capture: true, passive: true });
    v.addEventListener('touchcancel', function () { lastX = null; }, { capture: true, passive: true });
  })();
  (function () {
    // الفكرة ٤٦: زرّ القارئ يُبنى فارغًا ثم يُملأ؛ نعطيه اسمًا ثابتًا لقارئ الشاشة.
    var r = document.getElementById('pl-reciter');
    if (r && !r.getAttribute('aria-label')) r.setAttribute('aria-label', 'القارئ');
  })();
  tjKeySync();
  waqfBind();

  // the condensed strip that sits under the page, in his mushaf's order
  var TJ_STRIP = [
    ['lazim', 'لازم ٦'], ['wajib', 'واجب ٤-٥'], ['jais', 'جائز ٢-٤-٦'], ['tabii', 'طبيعي ٢'],
    ['ikhfa', 'إخفاء ٢'], ['idgham', 'إدغام'], ['tafkhim', 'تفخيم'], ['qalqalah', 'قلقلة']
  ];

  // the key is no longer a strip across the top of the page: it is one round
  // button in the corner, and the sheet behind it explains every colour
  function legendStrip() { return ''; }

  /* الأزرار الثلاثة في مكان واحد: كانت تُبنى داخل سطر حالة الصفحة وحده،
     فإذا انتقل القارئ إلى «تجويد» (وضع الآيات) اختفت ولم يبقَ سبيل للرجوع
     إلى المصحف. تُبنى هنا وتُستخدم في الوجهين. */
  /* ثلاثة أزرار، ثلاثة عروض، لكل زر وضعه ورسمه معًا:
     «مصحف» الصفحة المطبوعة، «تجويد» الصفحة نفسها بحروف ملوّنة، «آية آية»
     قائمة الآيات. كان «تجويد» يرمي القارئ من الصفحة إلى قائمة آيات بحجم
     ٣٢px، وهو ما لم يتوقّعه ولم يطلبه. */
  (function litWordsCSS() {
    if (document.getElementById('lit-words-css')) return;
    var st = document.createElement('style');
    st.id = 'lit-words-css';
    st.textContent =
      '.ayah .q.hl{background:rgba(198,171,114,.28);border-radius:4px}' +
      /* ٢ يناير: «مفيش ألوان خالص» — وضع «آية آية» يرسم spans تجويد؛ تُلغى ألوانها
         في العرض وحده، والبيانات باقية كما هي في data/. */
      '.ayah .tj{color:inherit!important;background:none!important}' +
      'html[data-theme="dark"] .ayah .q.hl{background:rgba(201,169,97,.34);box-shadow:0 0 0 1px rgba(201,169,97,.24)}';
    document.head.appendChild(st);
  })();

  /* ---------- صفحتان متقابلتان في الوضع الأفقي (البند ٥١) ----------
     القاعدة من الورقة لا من التخمين: صفحة ١ وجه الورقة الأولى وتُفتح وحدها على
     اليمين، وكل فتحة بعدها تُظهر ظهر الورقة ن يسارًا ووجه الورقة ن+١ يمينًا،
     أي الأزواج (٢،٣) (٤،٥)… فالصفحة الأصغر على اليمين دائمًا.
     الهندسة: كل صفحة تُرسم بمقاسها الكامل كما في الوضع الرأسي، ثم تُصغَّر بمقياس
     واحد محسوب من الطول والعرض معًا: k = min(نصف العرض ÷ عرض الصفحة، الطول
     المتاح ÷ ارتفاع الصفحة). لا يتغيّر خطّ ولا تقسيم — الصفحة نفسها مصغّرة،
     وهذا هو معنى فتحة كتاب. */
  function spreadPair(p) {
    if (!(window.matchMedia && window.matchMedia('(orientation: landscape)').matches)) return null;
    /* الفتحة للشاشات التي تسع صفحتين مقروءتين فقط: عرض ≥ ٩٠٠ وطول ≥ ٥٦٠.
       تحت ذلك تبقى صفحة واحدة كما هي. (على ٨٤٤×٣٩٠ تخرج الصفحة ٢٣٨ عرضًا
       بخطّ صغير غير مقروء، والتكبير على الفتحة غير معمول — فلا تُعرض أصلًا.) */
    /* عتبة الفتحة تُحسب من مقاس الصفحة نفسه لا من رقم عرض ثابت: نسبة عرض
       الصفحة المطبوعة إلى ارتفاعها ٠٫٦٢٨ (مقيسة: ٤٤٤/٧٠٧ و٣٣٥/٥٣٣). تُفتح
       صفحتان فقط إذا كان العرض يكفي صفحتين بعد سقف الارتفاع. */
    /* الفتحة سطح مكتب فقط: أي جهاز أقصر بُعد فيه أقل من ٦٠٠px (تليفون، بالطول
       أو بالعرض) يبقى صفحة واحدة دايمًا. */
    if (Math.min(window.innerWidth || 0, window.innerHeight || 0) < 600) return null;
    var availH0 = (el.view && el.view.clientHeight) ? el.view.clientHeight : (window.innerHeight || 0);
    var pageW0 = Math.round(availH0 * 0.628);
    if ((window.innerWidth || 0) < (2 * pageW0 + 40) || availH0 < 420) return null;
    if (state.view !== 'read') return null;
    if (state.mode === 'verses' || (state.draw === 'verses' || state.draw === 'tajweed')) return null;
    var m = state.mushaf || {};
    p = p || state.page || 1;
    if (p <= 1) return null;
    /* ترتيب القراءة: العين تبدأ بالصفحة اليمنى ثم تنتقل لليسرى، فاليمنى هي
       الصفحة الحالية واليسرى هي التالية لها في المصحف — لا السابقة. (كان
       العكس: ٥ يمين و٤ يسار، فيقرأ القارئ ٢٥ ثم يعود إلى ١٧.) */
    var right = p;
    var left = p + 1;
    if (!m[right] || !m[left]) return null;
    return { r: right, l: left };
  }
  function spreadCSS() {
    if (document.getElementById('sp-css')) return;
    var st = document.createElement('style');
    st.id = 'sp-css';
    st.textContent =
      '.pg-wrap.spread{display:flex;flex-direction:row;align-items:flex-start;justify-content:center;' +
        'gap:8px;width:100%;position:relative}' +
      /* عرض محدَّد لكل نصف قبل القياس: بعرض تلقائي كان .m-page ينهار إلى ٢ بكسل
         على ١٠٢٤×٧٦٨ (قِيس). */
      '.pg-wrap.spread .sp-half{flex:0 0 calc(50% - 4px);width:calc(50% - 4px);' +
        'position:relative;overflow:visible}' +
      '.pg-wrap.spread .sp-in{width:100%;transform-origin:top right}' +
      /* الصفحة تحتفظ بنسبتها الطبيعية داخل النصف: لو ورثت ارتفاع الحاوية
         انضغطت إلى ١٦٢×٢٥٨ (قِيس)، والمقياس يُحسب بعدها من صندوق مضغوط أصلًا. */
      '.pg-wrap.spread .sp-in .m-page{height:auto!important}' +
      '.pg-wrap.spread .sp-l .sp-in{transform-origin:top left}' +
      '.pg-wrap.spread .sp-num{position:absolute;bottom:1px;font-size:10px;color:var(--ink-faint,#777)}' +
      '.pg-wrap.spread .sp-r .sp-num{right:8px}' +
      '.pg-wrap.spread .sp-l .sp-num{left:8px}' +
      /* في أفقي الموبايل الطول هو القيد: الشريط العلوي والسفلي وسطر الحالة
         يأخذون ١٣١ من ٣٩٠، فتخرج الصفحة ١٦٢ عرضًا. تُخفى فيأخذ المصحف الطول
         كله (قِيس: ٢٣٩ عرضًا بدل ١٦٢). صفحة المصحف لا تُسكرول. */
      'html.sp-land #topbar,html.sp-land .topbar,html.sp-land #tabbar,html.sp-land .pg-status,' +
        'html.sp-land #rbar,html.sp-land .rbar{display:none!important}' +
      'html.sp-land .reading.page-mode{padding-bottom:0!important}';
    document.head.appendChild(st);
  }
  /* ٤٠٢: مقاس واحد للنصفين في وضع الفتحة.
     ما قِيس على الحيّ (١٣٦٦×٧٦٨ · صفحة ٣): اليمين ٣١٫٢٦٨px وأوسع سطر ٤٧٥ داخل
     صندوق ٣٥٠ · الشمال ٢٢٫٠٦٦px و٣٤٨. والسبب أن القياس جرى قبل قسمة العرض
     وقبل وصول خط الصفحة، ولا شيء يعيده. هنا: يُقاس بعد وصول الخطوط، ويُوحَّد
     النصفان على مقاس واحد = الأصغر الذي يدخل كل سطر في صندوقه.
     الطبقات الشفافة (.u-ln / .sr-line) تُخفى أثناء القياس فقط، لأن عرضها لا
     يتبع المقاس وكانت تُفشل كل محاولة تصغير. */
  function measStyle() {
    if (document.getElementById('sp-meas')) return;
    var st = document.createElement('style');
    st.id = 'sp-meas';
    st.textContent = '.m-lines.sp-measuring .u-ln,.m-lines.sp-measuring .sr-line{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
  }
  function widestLine(ln) {
    var m = 0;
    /* ٤٠٣: سطور العنوان (m-band) والبسملة (m-bas) عناصر ثابتة العرض لا تتبع
       المقاس، وكانت تُفشل كل ملاءمة فتُرجع الصفحة لحجمها الأصلي الكبير (قِيس:
       ٢٩٣ يمين ٣١٫٣px · ٥٩٧ شمال ٣٤٫٩px). تُستثنى من قياس الملاءمة. */
    Array.prototype.forEach.call(ln.querySelectorAll('.m-ln'), function (l) {
      if (l.classList.contains('m-band') || l.classList.contains('m-bas')) return;
      var r = document.createRange(); r.selectNodeContents(l);
      var w = r.getBoundingClientRect().width;
      if (w > m) m = w;
    });
    return m;
  }
  function fitHalves(halves) {
    measStyle();
    var fits = [];
    Array.prototype.forEach.call(halves, function (h) {
      var ln = h.querySelector('.m-lines');
      if (!ln || ln.clientWidth < 20) return;
      var box = ln.clientWidth;
      var start = parseFloat(getComputedStyle(ln).fontSize) || 18;
      var orig = start;
      ln.classList.add('sp-measuring');
      ln.style.fontSize = '8px';
      if (widestLine(ln) > box) {
        /* لا يوجد مقاس يدخل: يُعاد الأصلي ولا يُترك على ٨ (قِيس على ٢٩٣ و٥٩٧) */
        ln.classList.remove('sp-measuring');
        ln.style.fontSize = orig.toFixed(4) + 'px';
        return;
      }
      var lo = 16, hi = Math.max(start * 1.6, 40);
      ln.style.fontSize = lo.toFixed(4) + 'px';
      if (widestLine(ln) > box) { ln.classList.remove('sp-measuring'); ln.style.fontSize = orig.toFixed(4) + 'px'; return; }
      for (var it = 0; it < 9; it++) {
        var mid = (lo + hi) / 2;
        ln.style.fontSize = mid.toFixed(4) + 'px';
        if (widestLine(ln) <= box + 0.5) lo = mid; else hi = mid;
      }
      ln.classList.remove('sp-measuring');
      ln.style.fontSize = lo.toFixed(4) + 'px';
      fits.push(lo);
    });
    if (fits.length === 0) fits = [20];
    if (fits.length === 1) fits.push(fits[0]);
    /* ٤٠٣: مكان عمود النص من إطار الصفحة نفسها، لا من الصفحة الأخرى.
       على الحيّ (صفحة ٦٠٠): اليمين `.m-lines` عند ١١٤٫٢٥px والشمال ١٤٫١٩px —
       فرق ١٠٠px حشو كعب، فالنص بيطلع ٣٩px برّه الإطار. القياس على الصفحات
       الستة أكّد أن التوسيط داخل الإطار يرجّع كل سطر جوّه (صفر سطر خارج). */
    Array.prototype.forEach.call(halves, function (h) {
      var pg = h.querySelector('.m-page'), ln = h.querySelector('.m-lines');
      if (!pg || !ln) return;
      var cs = getComputedStyle(pg);
      var padL = parseFloat(cs.paddingLeft) || 0, padR = parseFloat(cs.paddingRight) || 0;
      var inner = pg.offsetWidth - padL - padR;
      if (inner < 40 || ln.offsetWidth >= inner) return;
      ln.style.left = (padL + (inner - ln.offsetWidth) / 2).toFixed(2) + 'px';
    });
    var fsMin = Math.min(fits[0], fits[1]);
    Array.prototype.forEach.call(halves, function (h) {
      var ln = h.querySelector('.m-lines');
      if (ln) ln.style.fontSize = fsMin.toFixed(4) + 'px';
    });
    return fsMin;
  }
  /* بعد وصول الخط يتغيّر عرض الحروف؛ يُعاد الضبط مرتين فقط ثم يتوقف. */
  function settleSpread(host, tries) {
    if (!host || !document.body.contains(host)) return;
    var halves = host.querySelectorAll('.sp-half');
    if (halves.length !== 2) return;
    fitHalves(halves);
    fitSpread(host, true);
    if ((tries || 0) < 2) setTimeout(function () { settleSpread(host, (tries || 0) + 1); }, 800);
  }
  function scheduleSettle(host) {
    var h = host || document.querySelector('.pg-wrap.spread');
    if (!h) return;
    if (h.__settleT) clearTimeout(h.__settleT);
    h.__settleT = setTimeout(function () { settleSpread(h, 0); }, 60);
  }
  if (!window.__settleBound) {
    window.__settleBound = 1;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { scheduleSettle(); });
    /* ملاءمة التطبيق نفسها تعمل عند وصول خط الصفحة وقد تعلو على ضبطنا (قِيس:
       ٢٩٣ يمين ٣١٫٣px · ٥٩٧ شمال ٣٤٫٩px بعد ضبطنا). الضبط يُعاد متأخرًا فيكون
       الأخير، وهو idempotent: لا يكبّر ولا يغيّر إلا المتجاوز. */
    [600, 1500, 3000, 5000, 8000].forEach(function (ms) { setTimeout(function () { scheduleSettle(); }, ms); });
    window.addEventListener('resize', function () { setTimeout(function () { scheduleSettle(); }, 250); });
  }
  function fitSpread(host, quiet) {
    if (!host) return;
    var halves = host.querySelectorAll('.sp-half');
    if (halves.length !== 2) return;
    /* القياس يبدأ من الحالة الطبيعية: بعد أول ضبط صار عرض النصف مقفلًا على
       المقاس السابق، فكان إعادة الضبط تقيس ١٦٢ وتعيد ١٦٢ (قِيس). */
    Array.prototype.forEach.call(halves, function (h) {
      h.style.width = ''; h.style.height = '';
      var inn = h.querySelector('.sp-in');
      if (inn) inn.style.transform = '';
    });
    fitHalves(halves);
    var availW = (host.clientWidth || window.innerWidth) - 8;
    var hostH = host.parentElement ? host.parentElement.clientHeight : 0;
    /* الحاوية قد تكون أطول من الشاشة (تتمدد مع محتواها)، فحدّ الطول هو الشاشة
       لا الحاوية: بها كان المقياس ١ والصفحة ٥٩٦ في شاشة ٣٩٠ (قِيس). */
    var topY = host.getBoundingClientRect().top || 0;
    var availH = Math.max(200, Math.min(hostH || window.innerHeight, window.innerHeight - topY - 8));
    /* 432ز: في الفتحة كانت المساحة تُحسب من طول الشاشة وحده، فتطلع الصفحتان فوق سطر
       الحالة (قِيس: ٨ أسطر مغطّاة على ١٢٨٠×٧٢٠). الحدّ هو أعلى سطر الحالة. */
    try { var __spSt = document.querySelector('.pg-status');
      if (__spSt) { var __spTop = __spSt.getBoundingClientRect().top;
        /* ٢ يناير: الحدّ معناه «لا تمدّ الصفحة تحت سطر الحالة». وقت التشغيل صار
           السطر فوق الصفحة (في فراغ الأزرار)، فكان الحدّ سالبًا يُقصّ إلى ٢٠٠
           فتنكمش الفتحة إلى ١٢٦×٢٠٠ (قِيس على ١٢٨٠×٧٢٠). الحدّ يُطبَّق فقط لما
           يكون السطر تحت أعلى الصفحة. */
        if (__spTop > topY) availH = Math.min(availH, Math.max(200, __spTop - topY - 10)); } } catch (e) {}
    /* وقت التشغيل السطر فوق الصفحة، فالحدّ يصير أعلى المشغّل: بدونه كبرت الصفحة
       إلى ٥٨٢ ونزلت تحت شريط المشغّل (قِيس على ١٢٨٠×٧٢٠). */
    try { var __spPl = document.getElementById('player');
      if (__spPl) { var __spPr = __spPl.getBoundingClientRect();
        if (__spPr.height > 10 && __spPr.top > topY) availH = Math.min(availH, Math.max(200, __spPr.top - topY - 10)); } } catch (e) {}
    /* مقاس الفتحة لا يتغيّر عند التشغيل: يُحفظ المتاح في حالة السكون ويُلتزم به
       وقت التشغيل (كان يكبر ٤١٠ ← ٤٥٢ عند الضغط على تشغيل — قِيس). */
    try {
      if (document.body.classList.contains('player-on')) {
        if (window.__spAvailOff) availH = Math.min(availH, window.__spAvailOff);
      } else { window.__spAvailOff = availH; }
    } catch (e) {}
    var k = 1, i, w = 0, h = 0;
    for (i = 0; i < 2; i++) {
      var inn = halves[i].querySelector('.sp-in');
      var pg = inn && inn.querySelector('.m-page');
      if (!pg) continue;
      w = pg.offsetWidth || 0; h = pg.offsetHeight || 0;
      if (!w || !h) continue;
      k = Math.min(k, (availW / 2) / w, availH / h);
    }
    /* الصفحة تُقاس قبل أن يستقرّ التخطيط أحيانًا فتخرج بعرض صفر أو ٢ بكسل —
       قِيس فعلًا ٢×٣ على ١٠٢٤×٧٦٨. لا يُطبَّق مقياس على قياس فاسد: يُعاد
       القياس في الإطار التالي. */
    if (!w || !h || w < 40 || h < 40) {
      if (!host.__spTries) host.__spTries = 0;
      if (host.__spTries < 5) {
        host.__spTries++;
        setTimeout(function () { fitSpread(host); }, 120);
      }
      return;
    }
    /* الصفحتان بنفس العرض على الشاشة مهما اختلف عرضهما الطبيعي: العرض الهدف
       هو أصغر عرض ممكن، ولكل صفحة مقياسها = الهدف ÷ عرضها. (قِيس على
       ١٠٢٤×٧٦٨: بمقياس واحد مشترك طلعت ٣٢١ و٣٧٤ — صفحتان بمقاسين في فتحة
       واحدة، وهو خطأ.) */
    var targetW = 0;
    for (i = 0; i < 2; i++) {
      var pgi = halves[i].querySelector('.sp-in .m-page');
      if (!pgi) continue;
      var wi = pgi.offsetWidth || 0;
      if (!wi) continue;
      var ki = Math.min(k, (availW / 2) / wi);
      var cand = wi * ki;
      if (!targetW || cand < targetW) targetW = cand;
    }
    for (i = 0; i < 2; i++) {
      var inn2 = halves[i].querySelector('.sp-in');
      var page = inn2 && inn2.querySelector('.m-page');
      if (!page) continue;
      var pw = page.offsetWidth || 0, ph = page.offsetHeight || 0;
      if (!pw) continue;
      var kk = targetW ? (targetW / pw) : k;
      inn2.style.transform = 'scale(' + kk.toFixed(5) + ')';
      halves[i].style.width = Math.round(pw * kk) + 'px';
      halves[i].style.height = Math.round(ph * kk) + 'px';
    }
    /* بند ٧٥ في الفتحة: المقياس فوق يُحسب من المساحة، لكن سطر الحالة والحشو
       أسفل الصفحة يزيدان المستند، فبقي ١٢٩ بكسل تمرير على ١٠٢٤×٧٦٨ و١٥٥ على
       ١٢٨٠×٧٢٠. هنا تُقاس الزيادة من المستند وتُطرح من مقياس النصفين معًا —
       الصفحتان تبقى بنفس المقاس، وهو شرط الوالد. */
    var se2 = document.scrollingElement || document.documentElement;
    for (var pass = 0; pass < 3; pass++) {
      var over = se2.scrollHeight - se2.clientHeight;
      if (over <= 1) break;
      var drawnH = 0;
      Array.prototype.forEach.call(halves, function (h) {
        var r2 = h.getBoundingClientRect();
        if (r2.height > drawnH) drawnH = r2.height;
      });
      if (!drawnH) break;
      var f = (drawnH - over) / drawnH;
      if (!isFinite(f) || f <= 0.2 || f >= 1) break;
      Array.prototype.forEach.call(halves, function (h) {
        var inn3 = h.querySelector('.sp-in');
        if (!inn3) return;
        var m2 = /scale\(([0-9.]+)\)/.exec(inn3.style.transform || '');
        var kOld = m2 ? parseFloat(m2[1]) : 1;
        inn3.style.transform = 'scale(' + (kOld * f).toFixed(5) + ')';
        h.style.width = Math.round(parseFloat(h.style.width || '0') * f) + 'px';
        h.style.height = Math.round(parseFloat(h.style.height || '0') * f) + 'px';
      });
    }
    if (!quiet) scheduleSettle(host);
  }
  /* ---------- ٣٤٣: عدد الأسطر على الصفحة ----------
     نصّ مربوط بالصفحة نفسها: يُكتب داخل .pg-wrap (أو نصف الفتحة) لا كطبقة
     فوق النصّ، والعدد يُقرأ من الصفحة المرسومة نفسها لا من رقم مكتوب بالإيد. */
  function reviewCSS() {
    if (document.getElementById('rev-css')) return;
    var st = document.createElement('style');
    st.id = 'rev-css';
    st.textContent = '.ps-rev{font-family:var(--ui);font-size:12px;line-height:1.5;' +
      'color:var(--ink-soft,#4c6157);background:transparent;border:1px solid rgba(76,97,87,.28);' +
      'border-radius:999px;padding:4px 10px;margin:4px auto 0;display:inline-flex;gap:5px;' +
      'align-items:center;cursor:pointer}.ps-rev:active{background:rgba(76,97,87,.10)}' +
      '.pg-status .ps-rev{flex:0 0 100%;justify-content:center}';
    document.head.appendChild(st);
  }
  function lineCountCSS() {
    if (document.getElementById('plc-css')) return;
    var st = document.createElement('style');
    st.id = 'plc-css';
    st.textContent = '.pg-lines{display:block;font-size:12px;line-height:1.7;' +
      'color:var(--ink-soft,#4a5a4a);text-align:center;padding:3px 0 0;letter-spacing:.2px}';
    document.head.appendChild(st);
  }
  function paintLineCounts() {
    var wrap = el.view.querySelector('.pg-wrap');
    if (!wrap) return;
    lineCountCSS();
    Array.prototype.forEach.call(wrap.querySelectorAll('.m-page'), function (pg) {
      var n = pg.querySelectorAll('.m-ln').length;
      var host = pg.closest('.sp-half') || wrap;
      var out = host.querySelector('.pg-lines');
      if (!out) {
        out = document.createElement('span');
        out.className = 'pg-lines';
        out.setAttribute('role', 'note');
        host.appendChild(out);
      }
      out.textContent = n ? (ar(n) + ' سطرًا') : '';
    });
  }
  /* ---------- ١٦٢: وضع الدراسة ----------
     يمنع إطفاء الشاشة أثناء القراءة بـScreen Wake Lock. القفل يُفكّ عند إخفاء
     التبويب (المتصفح يفعلها بنفسه) ويُعاد عند الرجوع، والخيار يُحفظ. لا شيء
     يُرسل لأي جهة، ولا يعمل في متصفح لا يدعمه. */
  var wakeSentinel = null;
  function wakeSupported() { return !!(navigator.wakeLock && navigator.wakeLock.request); }
  function wakeRelease() {
    try { if (wakeSentinel) { wakeSentinel.release(); wakeSentinel = null; } } catch (e) {}
  }
  function wakeSync() {
    if (!(state.study || state.night) || !wakeSupported() || document.visibilityState !== 'visible') { wakeRelease(); return; }
    if (wakeSentinel) return;
    navigator.wakeLock.request('screen').then(function (s) {
      wakeSentinel = s;
      nightWake = 'ok';
      nightNoteRefresh();
      s.addEventListener('release', function () { if (wakeSentinel === s) wakeSentinel = null; });
    }).catch(function () { wakeSentinel = null; nightWake = 'refused'; nightNoteRefresh(); });
  }
  /* ---------- ٤٦٤: وضع «قبل النوم» ----------
     أذكار النوم (الباب ٢٦ من حصن المسلم) بخط أكبر، والشاشة لا تنطفئ.
     الحجم يُقاس من الحجم المرسوم نفسه ثم يُضرب، فيرجع كما كان بالضبط عند
     الإنهاء — لا رقم مكتوب في الكود يفترض حجمًا. */
  var nightPrev = null;
  var nightWake = null;   // 'ok' أو 'refused' — الرفض يبان في النص، لا يُسكت عنه
  function nightApply() {
    var texts = el.view.querySelectorAll('.hisn-text');
    if (!texts.length) return;
    if (nightPrev === null) nightPrev = getComputedStyle(texts[0]).fontSize;
    var base = parseFloat(nightPrev) || 17;
    var px = Math.round(base * 1.4 * 10) / 10;
    for (var i = 0; i < texts.length; i++) texts[i].style.fontSize = px + 'px';
    document.body.classList.add('night-mode');
  }
  function nightClear() {
    var texts = el.view.querySelectorAll('.hisn-text');
    for (var i = 0; i < texts.length; i++) texts[i].style.fontSize = '';
    document.body.classList.remove('night-mode');
    nightPrev = null;
  }
  function nightNoteRefresh() {
    var n = document.getElementById('night-note');
    if (!n || !state.night) return;
    n.textContent = !wakeSupported()
      ? 'هذا المتصفح لا يمنع إطفاء الشاشة، والخط الكبير يعمل.'
      : (nightWake === 'refused'
        ? 'رفض المتصفح طلب إبقاء الشاشة مضاءة — قد تنطفئ الشاشة، والخط الكبير يعمل.'
        : 'نطلب من المتصفح ألا تُطفأ الشاشة أثناء القراءة — بعض المتصفحات تقبل وبعضها لا.');
  }

  function nightOff() {
    state.night = false;
    store.set('night', false);
    nightClear();
    wakeSync();
  }

  function studyNote() {
    return wakeSupported()
      ? 'الشاشة تبقى مضاءة وأنت تقرأ، وتُفكّ عند تبديل التبويب وتُعاد عند الرجوع.'
      : 'هذا المتصفح لا يدعم إبقاء الشاشة مضاءة. الخيار يُحفظ، وسيعمل على متصفح يدعمه.';
  }
  /* ---------- ٣٢٤: تباعد الأسطر داخل الصفحة ----------
     الصفحة المطبوعة حقل ثابت: ١٥ سطرًا بمسافة واحدة بينها، لا تتحرّك.
     فالتباعد هنا يأتي من الفراغ بين السطور: يُصغَّر الخط داخل المسافة نفسها
     فيزداد البياض بين السطر والسطر، ويكبر فيقلّ. الأسطر تبقى ١٥، وإطار
     الصفحة لا يتغيّر، والقيمة تُحفظ. */
  /* ٣٢٤: تباعد أسطر صفحة النصّ. هنا يتحقّق فعلًا: لا حقل مطبوع يفرض عرضًا ولا
     محرّك قياس يعيد ضبط الحرف، فالمسافة بين الأسطر تُضبط مباشرة. */
  function applyVerseSpace(root) {
    var sp = +state.lineSpace || 1;
    var host = (root || el.view).querySelector('#verses');
    if (!host) return;
    Array.prototype.forEach.call(host.querySelectorAll('.ayah, .ayah-place'), function (node) {
      var base = parseFloat(node.dataset.baseLh || 0);
      if (!base) {
        node.style.lineHeight = '';
        base = parseFloat(getComputedStyle(node).lineHeight) || 0;
        if (!base) return;
        node.dataset.baseLh = base;
      }
      node.style.lineHeight = (base * sp).toFixed(2) + 'px';
    });
  }
  /* بند ١٧٠: إعلان الصفحة لقارئ الشاشة عند كل قلبة. لا aria-live في التطبيق
     كلّه قبل اليوم، فالقارئ الكفيف يقلب ولا يعرف أين صار. الإقليم مخفيّ بصريًا
     (١ بكسل ومقصوص) ومهذّب: يُقرأ التغيير وحده. */
  /* اسم السورة والجزء في الإعلان نفسه: سجل الأفكار قاس ٢٨٧ وقال إن الإعلان
     ينطق رقم الصفحة وحده، والفكرة طلبت السورة والجزء. المصدر هو رأس الصفحة
     الذي يسمّيه المطبوع (pageHead) ورقم الجزء من بيانات الصفحة. */
  function pageAnnounce(pn) {
    /* ١٧٠ + ٢٩٢: المسموع يحمل الأربعة مثل المرئي — الجزء والحزب والربع —
       لكن بالحروف لأن القارئ الكفيف يسمعها لا يراها. الأرقام من نفس المصدر:
       بيانات الصفحة وRUB_PAGES. */
    var page = (state.mushaf || {})[pn] || {};
    var hh = pageHead(pn);
    var rp = rubOfPage(pn);
    var bits = [];
    if (hh && hh.name) bits.push('سورة ' + hh.name);
    bits.push('جزء ' + ar(page.j || 1));
    bits.push('حزب ' + ar(rp.h || 1));
    bits.push('ربع ' + ar(rp.q || 1));
    return bits.join('، ');
  }
  function announcePage(txt) {
    var r = document.getElementById('sr-live');
    if (!r) {
      r = document.createElement('div');
      r.id = 'sr-live';
      r.setAttribute('role', 'status');
      r.setAttribute('aria-live', 'polite');
      r.setAttribute('aria-atomic', 'true');
      r.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;' +
        'overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0';
      document.body.appendChild(r);
    }
    if (r.textContent !== txt) r.textContent = txt;
  }
  function drawState() {
    if (state.mode === 'verses' && (state.draw === 'verses' || state.draw === 'tajweed')) return 'verses';
    if (state.mode === 'verses') return 'verses';
    return 'mushaf';
  }
  function drawPills() {
    var cur = drawState();
    var mk = function (v, label) {
      var on = cur === v;
      return '<button type="button" class="ps-db' + (on ? ' on' : '') +
        '" data-act="draw" data-v="' + v + '" aria-pressed="' + on + '" ' +
        'style="font:inherit;font-size:12px;padding:3px 9px;border-radius:999px;cursor:pointer;' +
        'border:1px solid ' + (on ? 'var(--accent)' : 'var(--line)') + ';' +
        'background:' + (on ? 'var(--accent)' : 'transparent') + '">' + label + '</button>';
    };
    // «تجويد الصفحة» = الصفحة المطبوعة نفسها (نفس السطور ونفس الترقيم) بحروف
    // ملوّنة؛ عاد الزرّ بعد أن صار يلوّن حرفًا حرفًا.
    /* ٢ يناير: زرّ «تجويد الصفحة» أُخفي بطلب المالك — الصفحة المطبوعة وحدها في العرض. */
    return mk('mushaf', 'مصحف') + mk('verses', 'آية آية');
  }

  /* شريط الحالة يُبنى أحيانًا قبل أن يُطبَّق الوضع المحفوظ، فيبقى الزرّ
     يُضيء غير وضعه. هذه الدالة تُعيد ضبط الأزرار الثلاثة على الحالة الفعلية
     وتُنادى بعد كل رسم. */
  function syncPills() {
    var cur = drawState();
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="draw"]'), function (b) {
      var on = b.getAttribute('data-v') === cur;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) b.classList.add('on'); else b.classList.remove('on');
      b.style.border = '1px solid ' + (on ? 'var(--accent)' : 'var(--line)');
      b.style.background = on ? 'var(--accent)' : 'transparent';
      b.style.color = on ? '#fff' : 'var(--ink)';
    });
  }


  /* the key does not sit on the page. The round button opens it as a panel
     that slides down over the page from the top edge: it closes on a touch
     anywhere on the page, closes itself after a few seconds, and carries a
     pin for a reader who wants it to stay while he reads. */
  /* ---------- وضع الطفل (البند ٤٧) ----------
     آية واحدة كبيرة، وتكرار مسموع، ونجوم على الجهاز وحده: بلا حساب، وبلا
     مقارنة بأحد، وبلا ترتيب. لا يمسّ نص القرآن: النصّ نفسه بخطّ أكبر. */
  function childState() {
    var c = store.get('child', null) || {};
    if (!c.s || c.s < 1 || c.s > 114) c.s = 1;
    if (!c.a || c.a < 1) c.a = 1;
    if (typeof c.stars !== 'number' || c.stars < 0) c.stars = 0;
    if (c.lvl !== 'sm' && c.lvl !== 'md' && c.lvl !== 'lg') c.lvl = 'sm';
    return c;
  }
  function childSave(c) { store.set('child', c); }

  function childCss() {
    if (document.getElementById('child-css')) return;
    var st = document.createElement('style');
    st.id = 'child-css';
    st.textContent =
      '.child-wrap{padding:14px 16px 96px;text-align:center}' +
      '.child-ayah{font-size:2.05rem;line-height:2.2;margin:14px 0 8px;text-wrap:balance}' +
      '@media (max-width:379px){.child-ayah{font-size:1.85rem}}' +
      '.child-ayah .num{font-size:.5em;opacity:.6;margin-inline-start:.4em}' +
      '.child-where{font-size:12.5px;opacity:.7;margin-bottom:12px}' +
      '.child-stars{font-size:20px;color:#b8860b;margin:4px 0 2px;direction:ltr;word-break:break-all;min-height:24px}' +
      '.child-stars-n{font-size:12.5px;opacity:.7}' +
      '.child-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}' +
      '.child-btns.two{grid-template-columns:repeat(2,1fr)}' +
      '.child-btns button{box-sizing:border-box;width:100%;font:inherit;font-size:14.5px;min-height:48px;padding:8px 4px;border-radius:14px;border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit}' +
      '.child-btns button.primary{background:#1d8f48;border-color:#1d8f48;color:#fff}' +
      '.child-btns button:disabled{opacity:.45}' +
      '.child-count{font-size:13px;margin-top:12px;opacity:.8;min-height:18px}' +
      '.child-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 12px}' +
      '.child-seg button{font:inherit;font-size:12.5px;min-height:40px;padding:6px 2px;border-radius:12px;border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit;line-height:1.25}' +
      '.child-seg button[aria-pressed="true"]{background:#14533f;border-color:#14533f;color:#fff}' +
      '.child-ayat{font-size:1.62rem;line-height:2.1;text-align:center;margin:6px 0 10px}' +
      '@media (max-width:379px){.child-ayat{font-size:1.42rem}}' +
      '.child-ayah-g{display:block;margin:12px 0}' +
      '.child-ayah-g .num{font-size:.45em;opacity:.6;margin-inline-start:.35em}' +
      '.child-mean{margin:10px 2px 0;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.04);font-size:13.5px;line-height:1.7;text-align:right}' +
      '.child-mean b{display:block;font-size:12px;font-weight:600;opacity:.75;margin-bottom:4px}' +
      '.child-mean-t{display:block}' +
      '.child-more{margin-top:8px;font:inherit;font-size:12.5px;min-height:36px;padding:6px 12px;border-radius:10px;border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit}';
    document.head.appendChild(st);
  }

  function childStars(n) {
    if (!n) return '';   // لا علامة وحدها في نص الشاشة: الصفر يقوله السطر تحته
    var full = Math.min(n, 24);
    return new Array(full + 1).join('★') + (n > 24 ? ' +' + ar(n - 24) : '');
  }
  function childPaintStars() {
    var c = childState();
    var a = document.getElementById('child-stars'), b = document.getElementById('child-stars-n');
    if (a) a.textContent = childStars(c.stars);
    if (b) b.textContent = arCountPhrase(c.stars, 'نجمة واحدة', 'نجمتان', 'نجوم', 'نجمة');
  }

  /* ثلاثة مستويات (محمد، ٢٥ ديسمبر): صغير ٦–٨، متوسط ٩–١٢، كبير ١٣+.
     المبدّل ظاهر أعلى الشاشة دائمًا، والاختيار محفوظ على الجهاز. */
  var CHILD_LEVELS = [
    ['sm', 'صغير ٦–٨'],
    ['md', 'متوسط ٩–١٢'],
    ['lg', 'كبير ١٣+']
  ];

  /* التلوين للمستوى المتوسط: نفس مقاطع التجويد التي تُلوَّن بها الصفحة،
     ونفس أصناف الألوان — لا مجموعة ألوان ثانية تُخترع هنا. */
  function childAyahHTML(s, a) {
    var text = surah(s).verses[a - 1];
    var runs = (state.tjData && state.tjData.verses) ? state.tjData.verses[s + ':' + a] : null;
    if (!runs) return esc(text);
    var arr = new Array(text.length), i, k;
    runs.forEach(function (r) {
      var fam = REF_FAMILY[r[2]];
      for (k = r[0]; k < r[1] && k < arr.length; k++) arr[k] = fam;
    });
    var out = '', buf = '', cur = '';
    for (i = 0; i < text.length; i++) {
      var f = arr[i] || '';
      if (f !== cur) {
        if (buf) out += cur ? '<span class="tj f-' + cur + '">' + esc(buf) + '</span>' : esc(buf);
        buf = ''; cur = f;
      }
      buf += text[i];
    }
    if (buf) out += cur ? '<span class="tj f-' + cur + '">' + esc(buf) + '</span>' : esc(buf);
    return out;
  }

  /* سطر المعنى: من تفسير مسمّى، مكتوب كما هو ومقطوع عند آخر جملة.
     لا يُكتب شرح من عندنا، ولا يُعرض معنى بلا اسم التفسير على الشاشة. */
  var CHILD_TAFSIR = 16;   // الميسّر
  function childMeanCut(t) {
    t = String(t || '').replace(/\s+/g, ' ').trim();
    if (t.length <= 220) return t;
    var cut = t.slice(0, 220), dot = cut.lastIndexOf('.');
    if (dot > 90) cut = cut.slice(0, dot + 1);
    return cut + ' …';
  }
  /* سطر المعنى مقطوع عند ٢٢٠ حرفًا تربويًا، والنص الكامل يُفتح بزرّ.
     ولأننا نقطع، لا نقول «كما هو»: نقول «من تفسير كذا» فقط. */
  function childMeanHTML(a, txt, full) {
    var cut = childMeanCut(txt);
    var truncated = cut !== String(txt || '').replace(/\s+/g, ' ').trim();
    state.childMeanFull = truncated ? String(txt || '').replace(/\s+/g, ' ').trim() : '';
    var open = !!state.childMeanOpen;
    return '<b>معنى الآية ' + ar(a) + ' · تفسير ' + tafsirLabel(CHILD_TAFSIR) + '</b>' +
      '<span class="child-mean-t">' + esc(open && state.childMeanFull ? state.childMeanFull : cut) + '</span>' +
      (truncated
        ? '<button type="button" class="child-more" data-child="meanmore">' +
          (open ? 'اختصر المعنى' : 'اقرأ المعنى كاملًا') + '</button>'
        : '');
  }
  /* الزرّ يُرسم بعد تركيب مستمعي الشاشة، فيُربط هنا مباشرة:
     لو انتظر التمرير العام لما كانش الزرّ موجودًا وقت التركيب. */
  function childMeanToggle() {
    var mb = document.getElementById('child-mean');
    if (!mb || !state.childMeanFull) return;
    state.childMeanOpen = !state.childMeanOpen;
    var t = mb.querySelector('.child-mean-t'), btn = mb.querySelector('.child-more');
    if (t) t.textContent = state.childMeanOpen ? state.childMeanFull : childMeanCut(state.childMeanFull);
    if (btn) btn.textContent = state.childMeanOpen ? 'اختصر المعنى' : 'اقرأ المعنى كاملًا';
  }
  function childMeanPaint(s, a) {
    var box = document.getElementById('child-mean');
    if (!box) return;
    var key = s + ':' + a;
    if (state.childMeanKey === key && state.childMeanFull !== undefined) return;
    state.childMeanKey = key;
    state.childMeanFull = '';
    box.textContent = '…';
    tafsirText(CHILD_TAFSIR, s, a).then(function (t) {
      var b2 = document.getElementById('child-mean');
      if (!b2 || state.view !== 'child' || state.childMeanKey !== key) return;
      var txt = String(t || '').replace(/\s+/g, ' ').trim();
      if (!txt) { b2.innerHTML = '<b>معنى الآية ' + ar(a) + ' · تفسير ' + tafsirLabel(CHILD_TAFSIR) + '</b>' +
        'لا يوجد نصّ لهذه الآية في هذا التفسير.'; return; }
      b2.innerHTML = childMeanHTML(a, txt, true);
      var mb = b2.querySelector('.child-more');
      if (mb) mb.addEventListener('click', childMeanToggle);
    }).catch(function () {
      var b3 = document.getElementById('child-mean');
      if (!b3 || state.childMeanKey !== key) return;
      b3.innerHTML = '<b>تفسير ' + tafsirLabel(CHILD_TAFSIR) + '</b>' +
        'المعنى يحتاج اتصالًا بالإنترنت — ولا نكتب شرحًا من عندنا.';
    });
  }

  function childGroupStart(n) { return 1 + 3 * Math.floor((n - 1) / 3); }

  function renderChild() {
    state.view = 'child';
    setTab('surahs');
    childCss();
    var c = childState();
    var su = surah(c.s);
    if (!su) { c.s = 1; c.a = 1; su = surah(1); }
    if (c.a > su.verses.length) c.a = su.verses.length;
    if (c.a < 1) c.a = 1;
    childSave(c);
    /* كبير ١٣+: لا وضع طفل — التطبيق العادي مع التفسير، بنفس السورة والآية */
    if (c.lvl === 'lg') {
      location.hash = '#/read/' + c.s + '/' + c.a;
      return;
    }
    var seg = CHILD_LEVELS.map(function (l) {
      return '<button type="button" data-child="lvl" data-v="' + l[0] + '" aria-pressed="' +
        (c.lvl === l[0]) + '">' + l[1] + '</button>';
    }).join('');
    setTopbar({ title: 'وضع الطفل', lead: true,
      sub: (c.lvl === 'md' ? 'ثلاث آيات بلون التجويد، ومعناها من تفسير مسمّى'
                           : 'آية واحدة كبيرة، وتكرار، ونجوم'),
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }] });
    el.view.className = '';

    var body;
    if (c.lvl === 'md') {
      var n = su.verses.length, lastA = Math.min(c.a + 2, n), ayat = '';
      for (var i = c.a; i <= lastA; i++) {
        ayat += '<div class="child-ayah-g">' + childAyahHTML(c.s, i) +
          ' <span class="num">' + ar(i) + '</span></div>';
      }
      body =
        '<div class="child-ayat">' + ayat + '</div>' +
        '<div class="child-where">سورة ' + su.name + ' · الآيات ' + ar(c.a) + '–' + ar(lastA) +
          ' من ' + ar(n) + '</div>' +
        '<div class="child-mean" id="child-mean">…</div>';
    } else {
      body =
        '<div class="child-ayah">' + esc(su.verses[c.a - 1]) + '</div>' +
        '<div class="child-where">سورة ' + su.name + ' · الآية ' + ar(c.a) + ' من ' + ar(su.verses.length) + '</div>' +
        '<div class="child-stars" id="child-stars">' + childStars(c.stars) + '</div>' +
        '<div class="child-stars-n" id="child-stars-n">' +
          arCountPhrase(c.stars, 'نجمة واحدة', 'نجمتان', 'نجوم', 'نجمة') + '</div>';
    }

    el.view.innerHTML =
      '<div class="child-wrap">' +
        '<div class="child-seg" role="group" aria-label="المستوى">' + seg + '</div>' +
        body +
        (c.lvl === 'md'
          ? '<div class="child-btns two">' +
              '<button type="button" data-child="listen" class="primary">استمع</button>' +
              '<button type="button" data-child="rep">أعِد ٣ مرات</button>' +
            '</div>' +
            '<div class="child-btns two">' +
              '<button type="button" data-child="prev">السابق</button>' +
              '<button type="button" data-child="next">التالي</button>' +
            '</div>'
          : /* 438: المستوى الصغير كان ليه طريق واحد للصوت (تكرار ٣ مرات). زر استمع
               واحد يسمع الآية مرة، والتكرار يبقى كما هو. */
            '<div class="child-btns two">' +
              '<button type="button" data-child="listen" class="primary">استمع</button>' +
              '<button type="button" data-child="rep">أعِد ٣ مرات</button>' +
            '</div>' +
            '<div class="child-btns two">' +
              '<button type="button" data-child="prev">السابق</button>' +
              '<button type="button" data-child="next">التالي</button>' +
            '</div>') +
        (c.lvl === 'md' ? '' :
          '<div class="child-btns two">' +
            '<button type="button" data-child="mem">حفظت ★</button>' +
            '<button type="button" data-child="zero">تصفير النجوم</button>' +
          '</div>') +
        '<div class="child-count" id="child-count"></div>' +
        '<p class="hint">' + (c.lvl === 'md'
          ? 'من تفسير «' + tafsirLabel(CHILD_TAFSIR) + '» — ولا نكتب شرحًا من عندنا.'
          : 'النجوم محفوظة على جهازك وحده: بلا حساب، وبلا مقارنة بأحد.') + '</p>' +
      '</div>';
    if (typeof syncPills === 'function') syncPills();
    if (c.lvl === 'md') {
      if (state.childMeanKey !== c.s + ':' + c.a) state.childMeanOpen = false;
      childMeanPaint(c.s, c.a);
      if (!state.tjData) {
        loadTajweed(function () {
          if (state.view === 'child' && childState().lvl === 'md') { state.childMeanKey = null; renderChild(); }
        });
      }
    }
    Array.prototype.forEach.call(el.view.querySelectorAll('[data-child]'), function (b) {
      b.addEventListener('click', function () {
        var act = b.dataset.child, cc = childState();
        if (act === 'lvl') {
          var v = b.dataset.v;
          if (v !== cc.lvl) { cc.lvl = v; childSave(cc); state.childRun = null; renderChild(); }
          return;
        }
        if (act === 'prev') {
          if (cc.lvl === 'md') {
            if (cc.a > 1) cc.a = Math.max(1, cc.a - 3);
            else if (cc.s > 1) { cc.s--; cc.a = childGroupStart(surah(cc.s).verses.length); }
          } else if (cc.a > 1) cc.a--; else if (cc.s > 1) { cc.s--; cc.a = surah(cc.s).verses.length; }
          childSave(cc); state.childRun = null; renderChild(); return;
        }
        if (act === 'next') {
          if (cc.lvl === 'md') {
            if (cc.a + 3 <= surah(cc.s).verses.length) cc.a += 3;
            else if (cc.s < 114) { cc.s++; cc.a = 1; }
          } else if (cc.a < surah(cc.s).verses.length) cc.a++;
          else if (cc.s < 114) { cc.s++; cc.a = 1; }
          childSave(cc); state.childRun = null; renderChild(); return;
        }
        if (act === 'mem') {
          cc.stars += 1; childSave(cc); childPaintStars();
          var k = document.getElementById('child-count');
          if (k) k.textContent = 'نجمة على هذه الآية.';
          return;
        }
        if (act === 'zero') {
          cc.stars = 0; childSave(cc); childPaintStars();
          var z = document.getElementById('child-count');
          if (z) z.textContent = 'صُفّرت النجوم.';
          return;
        }
        if (act === 'meanmore') {
          state.childMeanOpen = !state.childMeanOpen;
          var mb = document.getElementById('child-mean');
          var mtxt = state.childMeanFull;
          if (mb && mtxt !== undefined) {
            var txtSpan = mb.querySelector('.child-mean-t');
            var btn = mb.querySelector('.child-more');
            if (txtSpan) txtSpan.textContent = state.childMeanOpen ? mtxt : childMeanCut(mtxt);
            if (btn) btn.textContent = state.childMeanOpen ? 'اختصر المعنى' : 'اقرأ المعنى كاملًا';
          }
          return;
        }
        if (act === 'rep') { childRepeat(3); return; }
        if (act === 'listen') { childPlay(cc.s, cc.a); return; }
      });
    });
  }

  // التكرار يقرأ الآية ثلاث مرات بنفس مشغّل التلاوة، وينتهي بنجمة واحدة.
  // بلا صوت (جهاز بلا تنزيل، أو اتصال مقطوع) يمضي العدّ بالوقت نفسه.
  // الصوت يُشغَّل هنا مباشرة، لا عبر مشغّل التلاوة: مشغّله يبدّل الشاشة
  // ويعلّق شريطًا، ووضع الطفل يجب أن يبقى على الآية وحدها.
  function childPlay(s, a) {
    try {
      if (!el.audio) return;
      var url = surahAudioUrl(s);
      if (el.audio.getAttribute('src') !== url) el.audio.src = url;
      loadTimings(s, function (t) {
        var st = ayahStart(t, a);
        if (st != null) { try { el.audio.currentTime = st / 1000; } catch (e) {} }
      });
      var pr = el.audio.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }

  function childRepeat(n) {
    var c = childState();
    state.childRun = { left: n, s: c.s, a: c.a, done: 0 };
    childStep();
  }
  function childStep() {
    var r = state.childRun;
    if (!r) return;
    if (state.view !== 'child') { state.childRun = null; return; }
    var cnt = document.getElementById('child-count');
    if (r.left <= 0) {
      state.childRun = null;
      var c = childState();
      c.stars += 1; childSave(c); childPaintStars();
      if (cnt) cnt.textContent = 'أتممت التكرار ثلاث مرات — نجمة.';
      return;
    }
    r.left--; r.done++;
    childPlay(r.s, r.a);
    if (cnt) cnt.textContent = 'التكرار ' + ar(r.done) + ' من ' + ar(r.done + r.left) + '…';
    // التوقيت يحدّد طول الآية إن وصل؛ وإن لم يصل (بلا اتصال أو بلا ملفّ توقيت)
    // يمضي العدّ بمؤقّت ثابت بدل أن يتوقّف التكرار في منتصفه.
    var moved = false;
    var advance = function (d) {
      if (moved) return;
      moved = true;
      setTimeout(function () { if (state.childRun === r) childStep(); }, d + 500);
    };
    loadTimings(r.s, function (t) {
      if (!state.childRun || state.childRun !== r) return;
      var st = ayahStart(t, r.a), en = ayahStart(t, r.a + 1);
      advance((st != null && en != null && en > st) ? (en - st) : 6000);
    });
    setTimeout(function () { advance(6000); }, 1500);
  }

  function editionCss() {
    if (document.getElementById('ed-css')) return;
    var st = document.createElement('style');
    st.id = 'ed-css';
    st.textContent = '.ed-note{line-height:1.7}.ed-src{display:block;font-size:11.5px;opacity:.72;margin-top:3px}';
    document.head.appendChild(st);
  }

  function langCountryCss() {
    if (document.getElementById('lc-css')) return;
    var st = document.createElement('style');
    st.id = 'lc-css';
    st.textContent = '.ed-country{display:block;width:100%;margin:2px 0 8px;padding:10px 12px;font:inherit;font-size:14px;text-align:start;border-radius:12px;border:1px solid rgba(0,0,0,.14);background:var(--btn-bg,#fff);color:inherit}' +
      '.ed-country b{font-weight:600}' +
      '.ed-share{font-size:11.5px;opacity:.65;font-weight:400}' +
      '.ed-search{box-sizing:border-box;width:100%;margin:0 0 8px;padding:10px 12px;font:inherit;font-size:14px;border-radius:12px;border:1px solid rgba(0,0,0,.16);background:var(--btn-bg,#fff);color:inherit}';
    document.head.appendChild(st);
  }

  /* ---------- علامات الوقف (البندان ٢ و٢١) ----------
     المعاني من مصدرين مكتوبين، لا من الذاكرة:
     islamqa.info/ar/answers/387048 و bayyinat.com/ar/guides/stopping-signs-in-quran.
     ولا نعرض علامة لا ترد في نصّ هذه الطبعة. */
  var WAQF = [
    { ch: '\u06D8', sym: 'م', name: 'وقف لازم', text: 'الوقف هنا لازم، والوصل ممنوع: تقف وتستأنف بما بعده.' },
    { ch: '\u06DA', sym: 'ج', name: 'وقف جائز', text: 'يجوز لك الوقف ويجوز الوصل، والأمران سواء.' },
    { ch: '\u06D6', sym: 'صلى', name: 'الوصل أولى', text: 'الوصل أولى، ويجوز الوقف.' },
    { ch: '\u06D7', sym: 'قلى', name: 'الوقف أولى', text: 'الوقف أولى، ويجوز الوصل.' },
    { ch: '\u06DB', sym: 'ۛ', name: 'معانقة', text: 'ثلاث نقط في موضعين: تقف على أحدهما لا عليهما معًا، ويجوز ألا تقف على أيّهما.' },
    { ch: '\u06DC', sym: 'ۜ', name: 'سكتة', text: 'تقطع الصوت زمنًا يسيرًا من غير تنفّس ثم تتابع.' }
  ];
  var WAQF_BY_CH = {};
  WAQF.forEach(function (w) { WAQF_BY_CH[w.ch] = w; });

  /* ---------- إثبات النصّ (الفكرة ٣) ----------
     كلُّ رقم في هذه الشاشة مقيسٌ من ملفٍّ باسمه، ومعه بصمةُ ذلك الملفّ.
     والبصمة تُحسَب عند الفتح من الملفّ المنشور نفسه، لا تُكتب وحدها: فإن
     تغيّر الملفّ قالته الشاشة بدل أن تكذب. ولا نُثبت مقابلةً لم نسجّلها:
     سطر «تاريخ المقابلة» يقول صريحًا إنّه غير مسجَّل. */
  var PROOF_FILES = [
    { key: 'text',  path: 'data/quran-print-1421.json', size: 1367579,
      sha: 'a0fa6d771b45858375c4f7c7632ed9d471efe6d6823838444189cdbd26443b69',
      label: 'نصّ المصحف', what: 'من أين النصّ' },
    { key: 'geo',   path: 'data/mushaf-v1421j.json', size: 202570,
      sha: 'b9c75d9ec0b7ec5c8df22c4cc9b693acb341707524ccdca87685fdcc4ff53813',
      label: 'هندسة الصفحات', what: 'أي طبعة' },
    { key: 'pages', path: 'data/pages.json', size: 73014,
      sha: 'd6eaedeaa2b9b83d190839d043061e6c7671d5e40d7f2f10074d0be41ffb5b69',
      label: 'توزيع الآيات على الصفحات', what: 'الصفحة والجزء' }
  ];
  function proofHex(buf) {
    if (!window.crypto || !window.crypto.subtle) return Promise.resolve('');
    return window.crypto.subtle.digest('SHA-256', buf).then(function (h) {
      return Array.prototype.map.call(new Uint8Array(h), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    }).catch(function () { return ''; });
  }
  /* ---------- عدّ الكلمات والحروف (الفكرة ٣١) ----------
     العدّ يُحسَب من نصّ الآيات نفسه، وتعريفه مكتوب على الشاشة: الكلمة ما
     بين مسافتين، والحرف كلُّ محرفٍ غير المسافة وغير علامة الوقف. لا رقم
     محفوظ ولا مقدَّر. */
  var WAQF_MARKS = /[\u06D6-\u06DC\u06DE\u06E9]/g;
  function countOfVerses(list) {
    var words = 0, letters = 0, chars = 0;
    list.forEach(function (t) {
      if (!t) return;
      var w = String(t).split(/\s+/).filter(Boolean);
      words += w.length;
      chars += String(t).replace(/\s+/g, '').length;
      letters += String(t).replace(/\s+/g, '').replace(WAQF_MARKS, '').length;
    });
    return { words: words, letters: letters, chars: chars };
  }
  function pageVerses(pg) {
    var pages = state.pages || {}, out = [];
    var surahs = (state.data && state.data.surahs) || [];
    surahs.forEach(function (su, si) {
      (su.verses || []).forEach(function (v, ai) {
        if (pages[(si + 1) + ':' + (ai + 1)] === pg) out.push(v);
      });
    });
    return out;
  }
  function countSheet() {
    var pg = state.page || 1;
    var pv = pageVerses(pg);
    var s = state.s || 1;
    var su = state.data && state.data.surahs && state.data.surahs[s - 1];
    var sv = (su && su.verses) || [];
    var a = countOfVerses(pv), b = countOfVerses(sv);
    var row = function (k, v) { return '<div class="pf-row"><span class="pf-k">' + esc(k) + '</span><span class="pf-v">' + v + '</span></div>'; };
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">عدّ الكلمات والحروف</div>' +
      '<div class="wk-body">' +
        '<section class="pf-block"><h2 class="pf-h">الصفحة ' + ar(pg) + '</h2>' +
          row('الآيات', ar(pv.length)) + row('الكلمات', ar(a.words)) + row('الحروف', ar(a.letters)) +
        '</section>' +
        '<section class="pf-block"><h2 class="pf-h">سورة ' + esc((su && su.name) || '') + '</h2>' +
          row('الآيات', ar(sv.length)) + row('الكلمات', ar(b.words)) + row('الحروف', ar(b.letters)) +
        '</section>' +
        '<p class="pf-note">التعريف: الكلمة ما بين مسافتين، والحرف كلُّ محرفٍ غير المسافة وغير علامة وقف، ومع الحرف حركتُه. والعدّ يُحسَب من نصّ الآيات في هذا الجهاز، لا من رقمٍ محفوظ.</p>' +
      '</div></div>';
    document.body.appendChild(back);
    proofCSS(); waqfCSS();
    var close = function () { if (back.parentNode) back.parentNode.removeChild(back); };
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
  }

  /* ---------- الإبلاغ عن خطأ بلا خادم ولا حساب (الفكرة ١٠) ----------
     لا يُرسل التطبيق شيئًا: يُركِّب نصَّ التقرير (الآية، الصفحة، السورة،
     إصدار التطبيق) ويعرضه، ثم ينسخه القارئ أو يشاركه بنفسه. لا شبكة،
     ولا حساب، ولا أثر. */
  function reportSheet() {
    var pg = state.page || 1, s = state.s || 1;
    var su = state.data && state.data.surahs && state.data.surahs[s - 1];
    var a = state.selected || 1;
    var verse = (su && su.verses && su.verses[a - 1]) || '';
    var txt = 'تقرير خطأ — المصحف\n' +
      'الإصدار: ' + (APP_REV || BUILD) + '\n' +
      'السورة: ' + ((su && su.name) || '') + ' (' + s + ')\n' +
      'الآية: ' + a + '\n' +
      'الصفحة: ' + pg + '\n' +
      'نصّ الآية: ' + verse + '\n' +
      'وصف الخطأ: ';
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">أبلغ عن خطأ</div>' +
      '<div class="wk-body">' +
        '<p class="pf-note">التطبيق لا يُرسل شيئًا ولا يحتاج حسابًا. هذا نصّ التقرير جاهزًا: انسخه أو شاركه كما تشاء، وأضف وصف الخطأ.</p>' +
        '<pre class="rp-pre" id="rp-txt"></pre>' +
        '<div class="rp-btns">' +
          '<button class="link-btn" type="button" id="rp-copy">انسخ التقرير</button>' +
          '<button class="link-btn" type="button" id="rp-share">شارك</button>' +
        '</div>' +
        '<p class="pf-note" id="rp-msg"></p>' +
      '</div></div>';
    document.body.appendChild(back);
    proofCSS();
    var pre = back.querySelector('#rp-txt');
    pre.textContent = txt;
    var msg = back.querySelector('#rp-msg');
    back.querySelector('#rp-copy').addEventListener('click', function () {
      var done = function () { msg.textContent = 'نُسخ.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { msg.textContent = 'لم يُسمح بالنسخ — حدّد النصّ وانسخه يدويًا.'; });
      else msg.textContent = 'حدّد النصّ وانسخه يدويًا.';
    });
    back.querySelector('#rp-share').addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: 'تقرير خطأ — المصحف', text: txt }).catch(function () {});
      else msg.textContent = 'المشاركة غير متاحة في هذا المتصفح — انسخ النصّ.';
    });
    var close = function () { if (back.parentNode) back.parentNode.removeChild(back); };
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
  }

  /* ---------- شرح علامة الوقف عند لمسها (الفكرة ٢) ----------
     لا نُغيّر حرفًا في الصفحة ولا نلفّ علامةً بوسم: نأخذ موضع الإصبع،
     ونسأل المتصفّح أيّ حرفٍ تحته، فإن كان حرف وقفٍ عُرض شرحه من جدول
     الوقف نفسه. الصفحة تبقى كما رسمها المطبوع بحرفيّتها. */
  /* علامة الوقف تُقاس على مستطيلات الحرف نفسه (النسخة الوحيدة: كان هنا تعريف
     ثانٍ يستخدم caretPositionFromPoint، وكان يحلّ محلّ الأول، ويُستدعى بثلاثة
     وسائط فيرمي استثناءً يقتل معالج اللمسة كلَّه — فلم تكن ورقة الآية تُفتح
     أصلًا. حُذف، وبقي هذا. */
  function waqfSheet(w) {
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    back.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' +
      '<div class="sheet-handle"></div>' +
      '<div class="sheet-title">علامة الوقف · ' + esc(w.sym) + '</div>' +
      '<div class="wk-body">' +
        '<p class="wk-name">' + esc(w.name) + '</p>' +
        '<p class="wk-text">' + esc(w.text) + '</p>' +
        '<button class="link-btn" type="button" data-act="go" data-to="#/waqf-key">مفتاح الوقف كاملًا</button>' +
      '</div></div>';
    document.body.appendChild(back);
    var close = function () { if (back.parentNode) back.parentNode.removeChild(back); };
    back.addEventListener('click', function (e) {
      if (e.target === back) close();
      var g = e.target.closest('[data-act="go"]');
      if (g) { close(); go(g.getAttribute('data-to')); }
    });
  }
  function waqfBind() {
    if (el.view.__waqfBound) return;
    el.view.__waqfBound = true;
    el.view.addEventListener('click', function (e) {
      if (state.view !== 'read' || state.mode !== 'mushaf') return;
      if (!e.target.closest || !e.target.closest('.m-page')) return;
      var w = waqfHit(e.clientX, e.clientY);
      if (w) { e.stopPropagation(); waqfCSS(); waqfSheet(w); }
    }, true);
  }

  function renderProof() {
    state.view = 'proof';
    setTab('more');
    el.view.className = '';
    el.view.innerHTML = '<p class="hint">جارٍ قياس الملفّات…</p>';
    setTopbar({
      title: 'إثبات النصّ',
      sub: 'الطبعة والبصمة',
      lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }]
    });
    var loads = PROOF_FILES.map(function (f) {
      return fetch(f.path, { cache: 'force-cache' })
        .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .catch(function () { return null; });
    });
    Promise.all(loads).then(function (bufs) {
      if (state.view !== 'proof') return;
      var res = {};
      var hashes = PROOF_FILES.map(function (f, i) {
        return bufs[i] ? proofHex(bufs[i]) : Promise.resolve('');
      });
      Promise.all(hashes).then(function (hs) {
        if (state.view !== 'proof') return;
        PROOF_FILES.forEach(function (f, i) { res[f.key] = { bytes: bufs[i] ? bufs[i].byteLength : 0, sha: hs[i] || '' }; });
        var text = null, geo = null;
        try { text = bufs[0] ? JSON.parse(new TextDecoder().decode(bufs[0])) : null; } catch (e) {}
        try { geo = bufs[1] ? JSON.parse(new TextDecoder().decode(bufs[1])) : null; } catch (e) {}
        var nSur = text && text.surahs ? text.surahs.length : 0;
        var nAy = 0;
        if (text && text.surahs) text.surahs.forEach(function (s) { nAy += (s.verses || s.ayahs || []).length; });
        var nPages = 0, nLines = 0, nHead = 0;
        if (geo) Object.keys(geo).forEach(function (k) {
          var v = geo[k], l = (v && v.l) || [];
          nPages++; nLines += l.length;
          l.forEach(function (ln) { if (Array.isArray(ln) && ln.length === 2 && ln[0] === 's') nHead++; });
        });
        var srcText = (text && text.source) || '';
        var srcGeo = '';
        try { var pj = JSON.parse(new TextDecoder().decode(bufs[2])); srcGeo = pj.source || ''; } catch (e) {}
        var row = function (k, v, src) {
          return '<div class="pf-row"><span class="pf-k">' + esc(k) + '</span>' +
            '<span class="pf-v">' + v + (src ? '<span class="pf-src" dir="ltr" data-latin data-raw="' + esc(src) + '">' + esc(src) + '</span>' : '') + '</span></div>';
        };
        var fileRow = function (f) {
          var r = res[f.key] || { bytes: 0, sha: '' };
          var ok = r.sha && r.sha === f.sha;
          var same = r.bytes === f.size;
          var mark = !r.sha ? '<span class="pf-warn">تعذّر حساب البصمة</span>'
            : (ok ? '<span class="pf-ok">مطابقة للبصمة المسجّلة</span>'
                  : '<span class="pf-warn">الملفّ المنشور يخالف البصمة المسجّلة</span>');
          return '<div class="pf-file">' +
            '<div class="pf-fname" dir="ltr" data-latin data-raw="' + esc(f.path) + '">' + esc(f.path) + '</div>' +
            '<div class="pf-fmeta">' + ar(r.bytes) + ' بايت · ' + (same ? 'الحجم مطابق' : 'الحجم مخالف') + '</div>' +
            '<div class="pf-fsha" dir="ltr" data-latin data-raw="' + esc((r.sha || '—').slice(0, 32)) + '">' + esc((r.sha || '—').slice(0, 32)) + '</div>' +
            '<div class="pf-fmark">' + mark + '</div>' +
          '</div>';
        };
        var html = '<div class="pf">' +
          '<p class="pf-intro">هذه صفحة الإثبات: من أين نصّ هذا المصحف، وأيّ طبعة تُرسم، وكم فيه. وكلُّ رقم تحته ملفُّه، وبصمته محسوبة الآن من الملفّ المنشور.</p>' +
          '<section class="pf-block"><h2 class="pf-h">من أين النصّ</h2>' +
            row('المصدر', '<span class="pf-lat" dir="ltr" data-latin>' + esc(srcText || 'غير مذكور في الملفّ') + '</span>', 'quran-print-1421.json') +
            row('الطبعة والهندسة', '<span class="pf-lat" dir="ltr" data-latin>' + esc(srcGeo || 'غير مذكور في الملفّ') + '</span>', 'pages.json') +
          '</section>' +
          '<section class="pf-block"><h2 class="pf-h">ما فيه</h2>' +
            row('السور', ar(nSur), 'quran-print-1421.json') +
            row('الآيات', ar(nAy), 'quran-print-1421.json') +
            row('الصفحات', ar(nPages), 'mushaf-v1421j.json') +
            row('الأسطر', ar(nLines) + ' <span class="pf-sub">منها ' + ar(nHead) + ' عنوان سورة، و' + ar(nLines - nHead) + ' سطر نصّ</span>', 'mushaf-v1421j.json') +
          '</section>' +
          '<section class="pf-block"><h2 class="pf-h">البصمة</h2>' +
            '<p class="pf-note">SHA-256 لكل ملفّ، محسوبة في هذه اللحظة من الملفّ المنشور ومقارنةً بالبصمة المسجّلة عند البناء.</p>' +
            PROOF_FILES.map(fileRow).join('') +
          '</section>' +
          '<section class="pf-block"><h2 class="pf-h">المقابلة</h2>' +
            '<p class="pf-note">تاريخ المقابلة: <strong>غير مسجَّل في التطبيق</strong>. لا نكتب تاريخًا لم نسجّله، ولا ندّعي مقابلةً لم نجرها.</p>' +
          '</section>' +
        '</div>';
        el.view.innerHTML = html;
        // أسماء الملفّات والبصمات تبقى لاتينية: التطبيق يحوّل الأرقام في النصّ
        // إلى عربية، والبصمة المحوَّلة ليست بصمة.
        Array.prototype.forEach.call(el.view.querySelectorAll('.pf-src,.pf-fname,.pf-fsha'), function (e) {
          if (e.getAttribute('data-raw')) e.textContent = e.getAttribute('data-raw');
        });
        proofCSS();
        window.scrollTo(0, 0);
        if (typeof syncPills === 'function') syncPills();
      });
    });
  }
  function waqfCSS() {
    if (document.getElementById('wk-st')) return;
    var st = document.createElement('style');
    st.id = 'wk-st';
    st.textContent = '.wk-body{padding:4px 2px 8px}' +
      '.wk-name{font-size:17px;margin:0 0 8px;color:var(--accent)}' +
      '.wk-text{font-size:15px;line-height:1.95;margin:0 0 12px;color:var(--ink)}';
    document.head.appendChild(st);
  }

  function proofCSS() {
    if (document.getElementById('pf-st')) return;
    var st = document.createElement('style');
    st.id = 'pf-st';
    st.textContent = '.pf{padding:6px 2px 30px}' +
      '.pf-intro{font-size:14px;line-height:1.9;color:var(--ink-2);margin:0 0 14px}' +
      '.pf-block{margin:0 0 18px}' +
      '.pf-h{font-size:13px;color:var(--ink-3);font-weight:600;margin:0 0 8px;letter-spacing:0}' +
      '.pf-row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)}' +
      '.pf-k{font-size:14px;color:var(--ink-2);flex:0 0 auto}' +
      '.pf-v{font-size:15px;text-align:left;flex:1}' +
      '.pf-src{display:block;font-size:11px;color:var(--ink-3);margin-top:3px;font-family:ui-monospace,monospace;direction:ltr;text-align:left;unicode-bidi:isolate}' +
      '.pf-sub{display:block;font-size:12px;color:var(--ink-3);margin-top:2px}' +
      '.pf-lat{display:block;direction:ltr;text-align:left;unicode-bidi:isolate;font-size:13px;line-height:1.7}' +
      '.pf-note{font-size:13px;line-height:1.9;color:var(--ink-2);margin:0 0 10px}' +
      '.pf-file{border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 8px}' +
      '.pf-fname{font-size:12px;font-family:ui-monospace,monospace;color:var(--ink-2);direction:ltr;text-align:left;unicode-bidi:isolate}' +
      '.pf-fmeta{font-size:12px;color:var(--ink-3);margin-top:3px}' +
      '.pf-fsha{font-size:11px;font-family:ui-monospace,monospace;color:var(--ink-3);margin-top:4px;word-break:break-all;direction:ltr;text-align:left;unicode-bidi:isolate}' +
      '.pf-fmark{font-size:12px;margin-top:5px}' +
      '.pf-ok{color:#1d6b46}.pf-warn{color:#9a3b2e}' +
      '.rp-pre{white-space:pre-wrap;font-size:12px;line-height:1.7;background:rgba(0,0,0,.03);border:1px solid var(--line);border-radius:8px;padding:10px;margin:0 0 10px;font-family:inherit;direction:rtl;text-align:right}' +
      '.rp-btns{display:flex;gap:10px;margin:0 0 8px}';
    document.head.appendChild(st);
  }

  function renderWaqfKey() {
    waqfCss();
    state.view = 'waqf-key';
    setTab('surahs');
    setTopbar({ title: 'علامات الوقف', sub: 'ما تعنيه العلامات في المصحف المطبوع', lead: true,
      actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }] });
    el.view.className = '';
    var html = '<p class="hint">العلامات ميراث المصحف المطبوع، ولا يفكّها إلا من تعلّم. ' +
      'المعاني هنا كما وردت في المصحف المدني، وهي تختلف من طبعة إلى أخرى.</p>' +
      '<div class="legend">';
    WAQF.forEach(function (w) {
      html += '<div class="legend-row">' +
        '<span class="waqf-sym">' + w.sym + '</span>' +
        '<span class="legend-name">' + w.name + '</span>' +
        '</div><p class="legend-note">' + w.text + '</p>';
    });
    html += '</div>';
    html += '<div class="card"><div class="card-head">من أين جاءت المعاني</div>' +
      '<p class="hint">المعاني من: الإسلام سؤال وجواب (islamqa.info/ar/answers/387048)، ' +
      'و«علامات الوقف في القرآن» (bayyinat.com/ar/guides/stopping-signs-in-quran). ' +
      'وهذه الطبعة التي يقرأ فيها التطبيق تحمل: ج وصلى وقلى وم ومعانقة وسكتة. ' +
      'أما علامة (لا) — النهي عن الوقف — فلا ترد في نصّها، فلا نعرض لها شكلًا هنا.</p></div>';
    el.view.innerHTML = html;
    padView(false);
    applyVerseSpace();
    if (typeof syncPills === 'function') syncPills();
  }

  // لمس العلامة في وضع الآيات يفتح معناها في سطر واحد

  function waqfCss() {
    if (document.getElementById('waqf-css')) return;
    var st = document.createElement('style');
    st.id = 'waqf-css';
    st.textContent = '.waqf-sym{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;border-radius:10px;background:rgba(0,0,0,.05);font-size:17px;margin-inline-end:10px}' +
      '.waqf-line{position:fixed;inset-inline:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:60;padding:10px 14px;border-radius:14px;background:#1b2a22;color:#fff;font-size:13.5px;line-height:1.8;box-shadow:0 6px 20px rgba(0,0,0,.25)}';
    document.head.appendChild(st);
  }

  /* ---------- سنرحل ويبقى الأثر ----------
     بطاقات معرفة، والمحتوى كلّه من data/athar.json: لا نصّ ديني مكتوب هنا.
     البطاقة التي لا بنود لها لا تُرسم، والقسم لا يظهر في «المزيد» قبل أن
     تصل أوّل بطاقة موثّقة. */



  var bioProgEl = null, bioProgBound = false;

  function bioProgress(on) {
    if (!on) {
      if (bioProgEl && bioProgEl.parentNode) bioProgEl.parentNode.removeChild(bioProgEl);
      bioProgEl = null;
      return;
    }
    if (!bioProgEl) {
      bioProgEl = document.createElement('div');
      bioProgEl.className = 'bio-prog';
      document.body.appendChild(bioProgEl);
    }
    if (bioProgBound) return;
    bioProgBound = true;
    window.addEventListener('scroll', function () {
      if (state.view !== 'athar-bio' || !bioProgEl) return;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bioProgEl.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    }, { passive: true });
  }


  /* المصدر والمنهج: الطبعة، وقاعدة النقل، وسبب موضع كل بطاقة، وما ليس في الأصل.
     هذه ليست زينة: سطر «الاقتباس بحروف المطبوع» هو وعد القسم كلّه. */
  var DEEDS_P = null, DEEDS_B = { figures: [] };
  function deedsBioLoad() {
    if (DEEDS_P) return DEEDS_P;
    DEEDS_P = fetch('data/athar-deeds.json', { cache: 'force-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) { DEEDS_B = d && d.figures ? d : { figures: [] };
        DEEDS_B.figures.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
        return DEEDS_B; })
      .catch(function () { DEEDS_B = { figures: [] }; return DEEDS_B; });
    return DEEDS_P;
  }
  var COMP_P = null, COMP_B = { figures: [] };
  function compBioLoad() {
    if (COMP_P) return COMP_P;
    COMP_P = fetch('data/athar-companions.json', { cache: 'force-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) { COMP_B = d && d.figures ? d : { figures: [] };
        COMP_B.figures.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
        return COMP_B; })
      .catch(function () { COMP_B = { figures: [] }; return COMP_B; });
    return COMP_P;
  }

  /* السيرة النبوية: ملفها المستقل، بنفس صفحة القراءة */
  var SIRA_B = null, SIRA_BP = null;
  function siraBioLoad() {
    if (SIRA_BP) return SIRA_BP;
    SIRA_BP = fetch('data/sira-merged.json', { cache: 'force-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        SIRA_B = d && d.figures ? d : { figures: [] };
        return SIRA_B;
      })
      .catch(function () { SIRA_B = { figures: [] }; return SIRA_B; });
    return SIRA_BP;
  }

  function renderAtharBio(id, which) {
    state.view = 'athar-bio';
    setTab(which === 'deeds' ? 'athar' : (which === 'comp' ? 'more' : 'surahs'));
    el.view.className = '';
    el.view.innerHTML = '<p class="hint">جارٍ التحميل…</p>';
    (which === 'sira' ? siraBioLoad() : (which === 'deeds' ? deedsBioLoad() : compBioLoad())).then(function (b) {
      if (state.view !== 'athar-bio') return;
      var idx = -1;
      b.figures.forEach(function (f, i) { if (f.id === id) idx = i; });
      var f = idx >= 0 ? b.figures[idx] : null;
      setTopbar({
        title: f ? f.name : 'سيرة',
        sub: f && f.epithet ? f.epithet : '',
        lead: true,
        actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }]
      });
      if (!f) {
        el.view.innerHTML = '<div class="card"><p class="hint">هذه السيرة لم تصل بعد.</p></div>';
        bioProgress(false);
        return;
      }
      var html = '<article class="bio">' +
        '<header class="bio-head">' +
          '<h1 class="bio-name">' + esc(f.name) + '</h1>' +
          (f.epithet ? '<p class="bio-epi">' + esc(f.epithet) + '</p>' : '') +
          (f.years ? '<p class="bio-years">' + esc(f.years) + '</p>' : '') +
        '</header>';
      if (f.opening) html += '<p class="bio-open">' + esc(f.opening) + '</p>';
      (f.sections || []).forEach(function (sec) {
        html += '<section class="bio-sec">';
        if (sec.h) html += '<h2 class="bio-h">' + esc(sec.h) + '</h2>';
        if (sec.src) html += '<p class="bio-sec-src">' + esc(sec.src) + '</p>';
        // مصدر المقطع افتراضيًا: سطر المصدر لا يُطبع إلا حين يخالف الافتراضي،
        // فيبقى الوفاء ظاهرًا والتكرار ساقطًا. والمصدر الاستثنائي يُطبع كاملًا.
        var secSrc = sec.src || '';
        (sec.paras || []).forEach(function (p) {
          var t = (typeof p === 'string') ? p : (p && p.t);
          var psrc = (p && typeof p === 'object' && p.src) ? p.src : '';
          var show = psrc && psrc !== secSrc;
          var src = show ? '<span class="bio-src">' + esc(psrc) + '</span>' : '';
          html += '<p class="bio-p">' + esc(t) + src + '</p>';
        });
        if (!secSrc && sec.paras && sec.paras.length && sec.paras.every(function (p) { return typeof p === 'string'; })) secSrc = '';
        // البطاقات طبقة الشاهد: نصوص ابن هشام كما هي، مطويّة تحت النثر.
        // <details> الأصليّة تفتح في مكانها فلا يقفز موضع القارئ في النثر.
        if (sec.cards && sec.cards.length) {
          html += '<div class="bio-cards">' +
            '<p class="bio-cards-h">الشواهد من الأصل <span>' + ar(sec.cards.length) + '</span></p>';
          sec.cards.forEach(function (c, k) {
            var cite = c.c || '';
            if (!cite && c.p) cite = c.p;
            html += '<details class="bio-card">' +
              '<summary class="bio-card-s">' +
                '<span class="bio-card-n">' + ar(k + 1) + '</span>' +
                '<span class="bio-card-t">' + esc(c.t || '') + '</span>' +
                (c.d ? '<span class="bio-card-d">' + esc(c.d) + '</span>' : '') +
              '</summary>' +
              '<div class="bio-card-b">' +
                (c.x ? '<p class="bio-card-x">' + esc(c.x) + '</p>' : '') +
                (c.q ? '<blockquote class="bio-card-q">' + esc(c.q) + '</blockquote>' : '') +
                (cite ? '<p class="bio-card-c">' + esc(cite) + '</p>' : '') +
              '</div></details>';
          });
          html += '</div>';
        }
        if (sec.note) html += '<p class="bio-note">' + esc(sec.note) + '</p>';
        html += '</section>';
      });
      html += '<p class="bio-close">' + esc(f.closing || 'حتى رحل وترك أثره') + '</p>';
      var prev = idx > 0 ? b.figures[idx - 1] : null;
      var next = idx >= 0 && idx < b.figures.length - 1 ? b.figures[idx + 1] : null;
      if (prev || next) {
        html += '<nav class="bio-nav">';
        /* 371: قسم «الأثر» أُزيل، فلا تُرسم أزرار تنقّل إلى مسار لم يبق له راوتر. */
        if (next && which === 'comp') html += '<button class="bio-nav-b" type="button" data-act="go" data-to="#/sahaba/bio/' + encodeURIComponent(next.id) + '">التالي · ' + esc(next.name) + '</button>';
        if (prev && which === 'comp') html += '<button class="bio-nav-b" type="button" data-act="go" data-to="#/sahaba/bio/' + encodeURIComponent(prev.id) + '">السابق · ' + esc(prev.name) + '</button>';
        html += '</nav>';
      }
      html += '</article>';
      el.view.innerHTML = html;
      window.scrollTo(0, 0);
      bioProgress(true);
      if (typeof syncPills === 'function') syncPills();
    });
  }

  /* ٢ يناير: شاشة «مفتاح الألوان» أُزيلت مع مسار التلوين — لا مدخل لها ولا دالة. */

  /* ---------- shared actions for the new screens ---------- */

  function handleNewAction(act, t) {
    if (act === 'go') {
      // نقطة الوصول تُحفظ قبل الانتقال، وتُستهلك بعد أن تُرسم القائمة:
      // كان الانتقال يقع ثم يعيد الرسم التمرير إلى أعلى الصفحة، فيصل
      // القارئ إلى «الأذكار» لا إلى الذكر نفسه.
      if (t.dataset.adhset) state.adhSet = (t.dataset.adhset === 'morning') ? 'm' : 'e';
      // البحث الحيّ يخفي بطاقات الأذكار، فالقفز إلى ذكر داخل قائمة مخفيّة لا
      // يصل إلى شيء. يُفرَّغ البحث أولًا فتُرسم البطاقات، ثم يقع القفز.
      if (t.dataset.anchor && t.dataset.anchor.indexOf('adh-') === 0) state.libQ = '';
      pendingAnchor = t.dataset.anchor || null;
      go(t.dataset.to);
      if (pendingAnchor) anchorKick(0);
      return true;
    }
    if (act === 'idxtab') { state.idxTab = t.dataset.v; renderIndex(); return true; }
    if (act === 'hizbtoggle') {
      var hn = parseInt(t.dataset.h, 10);
      state.idxOpen = (state.idxOpen === hn) ? null : hn;
      renderIndex();
      return true;
    }
    if (act === 'dev-clear') { clearDeviceText(); return true; }
    if (act === 'adh-set') {
      state.adhSet = t.dataset.v;
      renderAdhkar();
      return true;
    }
    if (act === 'adh-count') {
      var aset = adhPickSet();
      var ac = adhCounts();
      var aid = t.dataset.id;
      var alist = state.adh[aset === 'm' ? 'morning' : 'evening'] || [];
      var aitem = null;
      alist.forEach(function (x) { if (x.id === aid) aitem = x; });
      if (!aitem) return true;
      var aleft = adhLeft(ac, aset, aitem);
      aleft = aleft > 0 ? aleft - 1 : aitem.count;   // at zero, a tap starts it again
      ac[aset][aid] = aleft;
      store.set('adhCounts', ac);
      var acard = t.closest('.adh-card');
      if (acard) acard.classList.toggle('is-done', aleft <= 0);
      t.textContent = aleft > 0 ? ar(aleft) : '✓';
      return true;
    }
    if (act === 'pnext') { turnFlip(1); return true; }
    if (act === 'pprev') { turnFlip(-1); return true; }
    if (act === 'gps') {
      askLocation(function (ok) {
        if (!ok) { openCitySheet(); return; }
        if (state.view === 'qibla') renderQibla();
        else if (state.view === 'prayer') renderPrayer();
        else renderSettings();
      });
      return true;
    }
    if (act === 'city') { openCitySheet(); return true; }
    if (act === 'method') {
      state.method = t.dataset.id;
      store.set('method', state.method);
      renderSettings();
      return true;
    }
    if (act === 'adhan-on' || act === 'adhan-off') {
      if (state.silenceAll) return true;   // F427b/c: لا تغيير تحت الإسكات
      var p = t.dataset.p;
      state.adhan[p] = { on: act === 'adhan-on', sound: state.adhanSound };
      store.set('adhan', state.adhan);
      if (state.view === 'prayer') renderPrayer(); else renderSettings();
      return true;
    }
    if (act === 'sound') {
      state.adhanSound = t.dataset.v;
      store.set('adhanSound', state.adhanSound);
      Object.keys(state.adhan).forEach(function (k) { state.adhan[k].sound = state.adhanSound; });
      store.set('adhan', state.adhan);
      renderSettings();
      return true;
    }
    if (act === 'muezzin') {
      state.adhanMuezzin = t.dataset.v;
      store.set('adhanMuezzin', state.adhanMuezzin);
      adhanAudio = null;                 // the next play loads the chosen recording
      if (state.view === 'prayer') renderPrayer(); else renderSettings();
      return true;
    }
    if (act === 'silence') {
      var wantSilent = t.dataset.v === '1';
      if (wantSilent && !state.silenceAll) {
        // نحفظ الإعدادات كما هي، ثم نسكت كل صلاة
        store.set('adhanSaved', state.adhan);
        Object.keys(state.adhan).forEach(function (k) {
          if (state.adhan[k]) state.adhan[k].on = false;
        });
        store.set('adhan', state.adhan);
        state.silenceAll = true;
        store.set('silenceAll', true);
      } else if (!wantSilent && state.silenceAll) {
        var saved = store.get('adhanSaved', null);
        if (saved && typeof saved === 'object') {
          Object.keys(saved).forEach(function (k) { if (state.adhan[k]) state.adhan[k].on = !!saved[k].on; });
          store.set('adhan', state.adhan);
        }
        state.silenceAll = false;
        store.set('silenceAll', false);
      }
      if (state.view === 'prayer') renderPrayer(); else renderSettings();
      return true;
    }
    if (act === 'night-open') {
      state.night = true;
      store.set('night', true);
      go('#/hisn/26');
      return true;
    }
    if (act === 'night') {
      if (state.night) { nightOff(); } else { state.night = true; store.set('night', true); }
      if (state.view === 'hisn') renderHisnChapter(26);
      return true;
    }
    if (act === 'test-adhan') {
      // مسكوت: لا معاينة صوت أصلًا (وبدون إعادة رسم، عشان الشاشة تفضل زي ما هي)
      if (state.silenceAll) return true;
      playAdhanSound('adhan');
      return true;
    }
    if (act === 'notify') {
      if ('Notification' in window) {
        Notification.requestPermission().then(function () { renderSettings(); });
      } else {
        alert('هذا المتصفح لا يدعم التنبيهات.');
      }
      return true;
    }
    if (act === 'mode') {
      state.mode = t.dataset.v;
      store.set('mode', state.mode);
      renderSettings();
      return true;
    }
    if (act === 'export') { exportData(); return true; }
    if (act === 'import') {
      var f = document.getElementById('import-file');
      if (f) f.click();
      return true;
    }
    return false;
  }

})();

/* 393: تجاوزات مضمّنة — الشريط يتبع سطر الآية، وصفحة المصحف بعرض مسقوف موسّط.
   لا تلمس styles.css الحيّ: نفس القواعد تُحقن من الحزمة. */
(function () { try {
  /* أسماء مقيسة على الحيّ (ص٦٠١، ٣٩٠px): .pg-wrap ١ · .m-carte ٣ · .m-bas ٣ · .q-med ١٧.
     كل قاعدة هنا لازم تطابق عنصرًا واحدًا على الأقل؛ القاعدة التي لا تطابق شيئًا تُحذف لا تُترك. */
  var css = ''
    + '.pg-wrap{max-width:900px !important;margin-inline:auto !important}'
    /* سقف #app في styles.css هو 760px وهو القيد الحقيقي على 1600، لا سقف الصفحة:
       القياس قبل التعديل (ص٦٠١، مصحف، 1600px) = صفحة ٣٧٢ عرضًا، سطر ١٨٫٦٨px. رُفع
       إلى ٩٠٠ مع سقف الصفحة ليبقى الاثنان على عرض واحد. */
    + '#app{max-width:900px !important}'
    + '.m-page .m-lines .m-carte{font-size:max(12px,1.1em) !important}'
    + '.m-page .m-lines .m-bas{font-size:1em !important}'
    ;
  /* وردة رقم الآية (.q-med) حرفُ زخرفة داخل سطر، وعنصر inline: العرض والارتفاع
     لا يُطبَّقان عليه. قياس ٣٩٠px: الصندوق ١٣٫٥×٢٨٫٩px مع سطر ٢١٫٢٣px، والسطر ٢٨٫٢px —
     أي أنها تتبع حجم خط السطر. تكبيرها يعني تغيير شكل الصفحة المطبوعة، فلم يُفعل هنا. */
  var st = document.createElement('style'); st.id = 'fix393'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
} catch (e) {} })();

/* 434أ — الملاءمة الأولى كانت تحصل قبل استقرار التخطيط والخطوط، فيظهر المصحف
   بحجم حرف ثم يقفز لحجم آخر في أقل من نصف ثانية (مقيس: ص١٢٩ 16.49←19.39،
   ص٦٠٠ 13.27←15.15، ص٢ 8.46←7.56). الحل: الصفحة مستخبية حتى تتم ملاءمة واحدة
   على تخطيط مستقر وخطوط جاهزة، ثم تُكشف. ولا يُعاد رسم حرف واحد. */
(function () {
  try {
    var st = document.createElement('style');
    st.id = 'pgfit434';
    st.textContent = 'body:not(.pgfit-ready) .pg-wrap .m-page{visibility:hidden !important}';
    (document.head || document.documentElement).appendChild(st);
    var shown = false;
    function show() { if (shown) return; shown = true; try { document.body.classList.add('pgfit-ready'); } catch (e) {} }
    function refit() { try { window.dispatchEvent(new Event('resize')); } catch (e) {} }
    /* 435أ: مش كفاية ملاءمة واحدة — لازم ملاءمتان متتاليتان تتّفقان بالبكسل
       قبل كشف الصفحة، وإلا يظهر فرق صغير (مقيس على الحيّ: 19.17 ثم 19.39). */
    function sig() {
      try {
        var pg = document.querySelector('.pg-wrap .m-page'); if (!pg) return '';
        var ln = pg.querySelector('.m-ln');
        var r = pg.getBoundingClientRect();
        return Math.round(r.width * 100) / 100 + 'x' + Math.round(r.height * 100) / 100 + '@' + (ln ? getComputedStyle(ln).fontSize : '');
      } catch (e) { return ''; }
    }
    function settle() {
      var prev = '', tries = 0;
      (function step() {
        refit();
        var now = sig();
        if (now && now === prev) { show(); return; }
        prev = now; tries++;
        if (tries > 11) { show(); return; } /* سقف: ~١٫٤ ثانية */
        setTimeout(step, 120);
      })();
    }
    function start() {
      try { if (document.fonts && document.fonts.ready && document.fonts.ready.then) { document.fonts.ready.then(function () { setTimeout(settle, 40); }); } else { setTimeout(settle, 40); } } catch (e) { setTimeout(settle, 40); }
      setTimeout(show, 1800); /* أمان: لا تبقى الصفحة مخفيّة أبدًا */
      setTimeout(function () { if (shown) { refit(); } }, 2200);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (e) {}
})();

/* 436أ — المشغّل (fixed، ٦٤px) بيقعد فوق شريط التنقّل، فسطر الحالة بيتحرّك لفوق
   عشان يفضل فوقه، والملاءمة بتحترم سطر الحالة ⇒ الصفحة كانت تصغر من ٤٧٨ لـ٤١٤
   وقت التشغيل. الحل: وقت التشغيل بس، سطران من سطر الحالة يختفوا (سطر
   «جزء · حزب · ربع · صفحة» وسطر «✓ راجعت هذا الوجه»)، وأزرار
   «مصحف · آية آية · تجويد الصفحة» تفضل ظاهرة، والصفحة تفضل ٤٧٨.
   436ب: الترتيب مضبوط — إخفاء السطرين، ثم فريم واحد للمتصفح، ثم الملاءمة،
   ثم رفع السقف. مفيش ملاءمة في نفس الفريم اللي فيه تغيير في الـDOM. */
(function () {
  try {
    var st = document.createElement('style');
    st.id = 'pl436css';
    /* 437أ: الـ٨٣px تتاخد من الهيدر مش من سطر الحالة. سطر «راجعت هذا الوجه»
       و«جزء/حزب/ربع/صفحة» ما بيختفوش أبدًا. اللي بيختفي وقت التشغيل:
       صف أزرار التشغيل في الهيدر (.rbar) — المشغّل بيعيدها بنفسه —
       وخط تقدّم الصفحة (.pg-rail) الرفيع. سطر الحالة يفضل ١٣٥. */
    st.textContent = 'body.player-on header .rbar,body.player-on .pg-status .pg-rail{display:none !important}' +
      /* ٢ يناير: الفراغ الذي يتركه صفّ الأزرار المخفيّ يُملأ بسطر الموضع نفسه.
         كان السطر تحت الصفحة، ووقت التشغيل يدفعه المشغّل لأعلى فتضيق المساحة
         وتصغر الصفحة (٤٧٨ ← ٤١٤ طولًا، ٤٠٩ ← ٣٤٥ عرضًا). صار السطر في الفراغ:
         مرئيّ في الحالتين، وخارج التخطيط، فلا يدفع شيئًا. */
      /* ٢ يناير (قياس المالك): الهدَر sticky z-index 30 والستاتس 7 فالسطر بيترسم
         تحته، وخلفية --paper في الغامق = rgb(14,21,18) = نفس الخلفية. السطر قاعد
         على الهدَر مش على ورق الصفحة: خلفية شفافة وz-index فوق ٣٠. */
      /* وقت التشغيل في الفراغ: سطر التنقّل لوحده — بلا أزرار وضع وبلا «راجعت هذا
         الوجه» (مكانهم تحت الصفحة)، وتحت صفّ الأيقونات لا فوقه. */
      /* ٢ يناير: سطر التنقّل لوحده يطلع في الفراغ، وأزرار الوضع و«راجعت هذا الوجه»
         تفضل مكانها تحت الصفحة — تنقّل ووضع مش تشغيل، فما يختفيوش مع المشغّل. */
      /* الحاوية نفسها لازم تعلو الهدَر (٣٠): z-index الابن محبوس جوّه سياق ترتيب الأب. */
      '@media (orientation:portrait){body.player-on .pg-status{z-index:31}' +
      'body.player-on .pg-status .ps-step{position:fixed;left:0;right:0;top:88px;' +
      'background:transparent;justify-content:center;padding:0 10px}' +
      'body.player-on .pg-status .ps-step .ps-c{font-size:11px!important;white-space:nowrap;max-width:none!important;overflow:visible!important;text-overflow:clip!important}}' +
      /* العرضي: صفّ واحد بدل صفّين. بارتفاع ٨١ كان يأكل من مساحة الصفحة فتنكمش
         ١٢٪ وقت التشغيل (قِيس ٤١٠ ← ٣٦١ على ١٢٨٠×٧٢٠). صفّ واحد = ٤١px. */
      /* ٢ يناير: قاعدة nowrap/overflow-x في العرضي اتشالت — كانت تقصّ سطر التنقّل
         (قِيس على ١٦٠٠: العنصر ١٥٢٦→١٨٢٦ أي ٢٢٦px بره الشاشة، وشريط تمرير جوّه السطر). */

      'body.player-on .pg-status .ps-step{height:26px}' +
      'body.player-on .pg-status .ps-c{font-size:12.5px}';
    (document.head || document.documentElement).appendChild(st);
    var last = null, busy = false;
    /* ثبات الصفحة: صفّ الأزرار في الهيدر يختفي وقت التشغيل، فيقصر الهيدر ٨٤px
       وتهبط الصفحة معه — عين القارئ تفقد موضعها في كل ضغطة تشغيل. الحلّ: يُثبَّت
       ارتفاع الهيدر على قيمته بلا تشغيل، فلا يتحرّك الصندوق ولا يتغيّر مقاسه.
       يُقاس الارتفاع الحرّ مرة، ويُعاد قياسه كلّما كان المشغّل مقفولًا. */
    var hdr = document.querySelector('header');
    function freeHdr() {
      if (!hdr) return 0;
      if (document.body.classList.contains('player-on')) return 0;
      var h = Math.round(hdr.getBoundingClientRect().height);
      if (h > 20) window.__hdrH = h;
      return h;
    }
    freeHdr();
    window.addEventListener('resize', function () { freeHdr(); });
    function raf(fn) { if (window.requestAnimationFrame) requestAnimationFrame(function () { requestAnimationFrame(fn); }); else setTimeout(fn, 32); }
    function sync() {
      var pl = document.getElementById('player');
      var on = !!(pl && pl.classList.contains('on'));
      if (on === last || busy) return;
      last = on; busy = true;
      if (!on) freeHdr();
      var pg = document.querySelector('.pg-wrap .m-page');
      var h0 = pg ? Math.round(pg.getBoundingClientRect().height) : 0;
      try { document.body.classList.toggle('player-on', on); } catch (e) {}
      try {
        if (hdr) hdr.style.minHeight = (on && window.__hdrH) ? (window.__hdrH + 'px') : '';
      } catch (e) {}
      raf(function () {
        try { if (!on) window.__pgCapH = 0; } catch (e) {}
        raf(function () {
          try { window.dispatchEvent(new Event('resize')); } catch (e) {}
          setTimeout(function () { busy = false; }, 260);
        });
      });
    }
    function attach() { sync(); setInterval(sync, 350); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach);
    else attach();
  } catch (e) {}
})();
