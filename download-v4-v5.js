/* المصحف — تنزيل التلاوة سورةً سورة
   Built alongside the player, not replacing it. The player already asks for the
   same file, so once the service worker answers from this cache, offline playback
   follows with no change to the player itself.

   Rules this file follows:
   - No «download the whole Quran» button. One surah at a time, on purpose.
   - The size of every surah is read from the host (HEAD, Content-Length) and shown
     BEFORE anything is downloaded, with a warning on the large ones.
   - Nothing leaves the device: downloads go into Cache Storage only. */
(function () {
  'use strict';

  var CACHE = 'quran-audio-v1';
  var BIG = 50000000;
  var NAMES = ['الفاتحة', 'البقرة', 'آل عمران', 'النساء', 'المائدة', 'الأنعام', 'الأعراف', 'الأنفال', 'التوبة', 'يونس', 'هود', 'يوسف', 'الرعد', 'إبراهيم', 'الحجر', 'النحل', 'الإسراء', 'الكهف', 'مريم', 'طه', 'الأنبياء', 'الحج', 'المؤمنون', 'النور', 'الفرقان', 'الشعراء', 'النمل', 'القصص', 'العنكبوت', 'الروم', 'لقمان', 'السجدة', 'الأحزاب', 'سبأ', 'فاطر', 'يس', 'الصافات', 'ص', 'الزمر', 'غافر', 'فصلت', 'الشورى', 'الزخرف', 'الدخان', 'الجاثية', 'الأحقاف', 'محمد', 'الفتح', 'الحجرات', 'ق', 'الذاريات', 'الطور', 'النجم', 'القمر', 'الرحمن', 'الواقعة', 'الحديد', 'المجادلة', 'الحشر', 'الممتحنة', 'الصف', 'الجمعة', 'المنافقون', 'التغابن', 'الطلاق', 'التحريم', 'الملك', 'القلم', 'الحاقة', 'المعارج', 'نوح', 'الجن', 'المزمل', 'المدثر', 'القيامة', 'الإنسان', 'المرسلات', 'النبأ', 'النازعات', 'عبس', 'التكوير', 'الانفطار', 'المطففين', 'الانشقاق', 'البروج', 'الطارق', 'الأعلى', 'الغاشية', 'الفجر', 'البلد', 'الشمس', 'الليل', 'الضحى', 'الشرح', 'التين', 'العلق', 'القدر', 'البينة', 'الزلزلة', 'العاديات', 'القارعة', 'التكاثر', 'العصر', 'الهمزة', 'الفيل', 'قريش', 'الماعون', 'الكوثر', 'الكافرون', 'النصر', 'المسد', 'الإخلاص', 'الفلق', 'الناس'];
  var REC = {
    'Ibrahim_Akhdar_32kbps': ['إبراهيم الأخضر', 'https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/'],
    'MaherAlMuaiqly128kbps': ['ماهر المعيقلي', 'https://cdn.mp3quran.net/audio/maher-muaiqly/r3/'],
    'Mohammad_al_Tablaway_128kbps': ['محمد محمود الطبلاوي', 'https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/'],
    'Muhammad_Ayyoub_128kbps': ['محمد أيوب', 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/'],
    'Minshawy_Murattal_128kbps': ['محمد صديق المنشاوي (مرتّل)', 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/'],
    'Husary_128kbps_Mujawwad': ['محمود خليل الحصري (مجوّد)', 'https://cdn.mp3quran.net/audio/mahmoud-husary/r2/'],
    'Husary_128kbps': ['محمود خليل الحصري', 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/'],
    'mahmoud_ali_al_banna_32kbps': ['محمود علي البنا', 'https://cdn.mp3quran.net/audio/mahmoud-banna/r2/'],
    'Alafasy_128kbps': ['مشاري راشد العفاسي', 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/'],
    // محمد رفعت على mp3quran: 31 سورة فقط (حفص مرتل). القائمة من عندهم،
    // وكان غياب هذا السطر سبب فتح قائمة العفاسي عند طلب تنزيله.
    'muhammad-refaat': ['محمد رفعت', 'https://cdn.mp3quran.net/audio/muhammad-refaat/r1/',
      [1,10,11,12,17,18,19,20,48,54,55,56,69,72,73,75,76,77,78,79,81,82,83,85,86,87,88,89,96,98,100]],
    'Mustafa_Ismail_48kbps': ['مصطفى إسماعيل', 'https://cdn.mp3quran.net/audio/mustafa-ismail/r2/'],
    'Khaalid_Abdullaah_al-Qahtaanee_192kbps': ['خالد القحطاني', 'https://cdn.mp3quran.net/audio/khalid-qahtani/r1/'],
    'Ghamadi_40kbps': ['سعد الغامدي', 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/'],
    'Saood_ash-Shuraym_128kbps': ['سعود الشريم', 'https://cdn.mp3quran.net/audio/saud-shuraim/r1/'],
    'Abu_Bakr_Ash-Shaatree_128kbps': ['أبو بكر الشاطري', 'https://cdn.mp3quran.net/audio/abubakr-shatri/r1/'],
    'Salah_Al_Budair_128kbps': ['صلاح البدير', 'https://cdn.mp3quran.net/audio/salah-budair/r1/'],
    'Abdul_Basit_Murattal_192kbps': ['عبد الباسط عبد الصمد (مرتّل)', 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/'],
    'Abdul_Basit_Mujawwad_128kbps': ['عبد الباسط عبد الصمد (مجوّد)', 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/'],
    'Abdurrahmaan_As-Sudais_192kbps': ['عبد الرحمن السديس', 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/'],
    'Abdullah_Matroud_128kbps': ['عبد الله المطرود', 'https://cdn.mp3quran.net/audio/abdullah-matrood/r1/'],
    'Abdullaah_3awwaad_Al-Juhaynee_128kbps': ['عبد الله عواد الجهني', 'https://cdn.mp3quran.net/audio/abdullah-juhani/r1/'],
    'Muhsin_Al_Qasim_192kbps': ['عبدالمحسن القاسم', 'https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/'],
    'Hudhaify_128kbps': ['علي بن عبد الرحمن الحذيفي', 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/'],
    'Ali_Jaber_64kbps': ['علي جابر', 'https://cdn.mp3quran.net/audio/ali-jaber/r1/'],
    'Fares_Abbad_64kbps': ['فارس عباد', 'https://cdn.mp3quran.net/audio/fares-abbad/r1/'],
    'Nasser_Alqatami_128kbps': ['ناصر القطامي', 'https://cdn.mp3quran.net/audio/nasser-qatami/r1/'],
    'Hani_Rifai_192kbps': ['هاني الرفاعي', 'https://cdn.mp3quran.net/audio/hani-rifai/r1/'],
    'Yasser_Ad-Dussary_128kbps': ['ياسر الدوسري', 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/'],
    'akram-alaqmi-r1': ['أكرم العلاقمي', 'https://cdn.mp3quran.net/audio/akram-alaqmi/r1/'],
    'muhammad-shah-r1': ['محمد صالح عالم شاه', 'https://cdn.mp3quran.net/audio/muhammad-shah/r1/'],
    'muhammad-abdulkareem-r1': ['محمد عبدالكريم', 'https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/'],
    'zain-ahmad-r1': ['الزين محمد أحمد', 'https://cdn.mp3quran.net/audio/zain-ahmad/r1/'],
    'muhammad-saayed-r1': ['محمد سايد — ورش عن نافع', 'https://cdn.mp3quran.net/audio/muhammad-saayed/r1/'],
    'noreen-siddiq-r1': ['نورين محمد صديق — الدوري عن أبي عمرو', 'https://cdn.mp3quran.net/audio/noreen-siddiq/r1/'],
    'majed-zamil-r1': ['ماجد الزامل', 'https://cdn.mp3quran.net/audio/majed-zamil/r1/'],
    'khalid-mohanna-r1': ['خالد المهنا', 'https://cdn.mp3quran.net/audio/khalid-mohanna/r1/'],
    'tawfeeq-sayegh-r1': ['توفيق الصايغ', 'https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/'],
    'jamaan-osaimi-r1': ['جمعان العصيمي', 'https://cdn.mp3quran.net/audio/jamaan-osaimi/r1/'],
    'yousef-ahmad-r1': ['يوسف بن نوح أحمد', 'https://cdn.mp3quran.net/audio/yousef-ahmad/r1/'],
    'muhammad-shareef-r1': ['محمد رشاد الشريف', 'https://cdn.mp3quran.net/audio/muhammad-shareef/r1/'],
    'ahmad-amer-r1': ['أحمد عامر', 'https://cdn.mp3quran.net/audio/ahmad-amer/r1/'],
    'fateh-zubair-r1': ['الفاتح محمد الزبير — الدوري عن أبي عمرو', 'https://cdn.mp3quran.net/audio/fateh-zubair/r1/'],
    'muhammad-burhaji-r1': ['محمد برهجي', 'https://cdn.mp3quran.net/audio/muhammad-burhaji/r1/'],
    'hassan-daghriri-r1': ['حسن الدغريري', 'https://cdn.mp3quran.net/audio/hassan-daghriri/r1/'],
    'abdelmoujib-benkirane-r1': ['عبد المجيب بنكيران — ورش عن نافع', 'https://cdn.mp3quran.net/audio/abdelmoujib-benkirane/r1/'],
    'tareq-daawob-r1': ['طارق عبدالغني دعوب — قالون عن نافع', 'https://cdn.mp3quran.net/audio/tareq-daawob/r1/'],
    'wadee-yamani-r1': ['وديع اليمني', 'https://cdn.mp3quran.net/audio/wadee-yamani/r1/'],
    'khalid-abdulkafi-r1': ['خالد عبدالكافي', 'https://cdn.mp3quran.net/audio/khalid-abdulkafi/r1/'],
    'raad-kurdi-r1': ['رعد محمد الكردي', 'https://cdn.mp3quran.net/audio/raad-kurdi/r1/'],
    'abdulrahman-oosi-r1': ['عبدالرحمن العوسي', 'https://cdn.mp3quran.net/audio/abdulrahman-oosi/r1/'],
    'muhammad-khalil-r1': ['محمد خليل القارئ', 'https://cdn.mp3quran.net/audio/muhammad-khalil/r1/'],
    'abdulrahman-majed-r1': ['عبدالرحمن الماجد', 'https://cdn.mp3quran.net/audio/abdulrahman-majed/r1/'],
    'marwan-akri-r1': ['مروان العكري — قالون عن نافع', 'https://cdn.mp3quran.net/audio/marwan-akri/r1/'],
    'khalifa-tunaiji-r1': ['خليفة الطنيجي', 'https://cdn.mp3quran.net/audio/khalifa-tunaiji/r1/'],
    'abdullah-mousa-r1': ['عبدالله الموسى', 'https://cdn.mp3quran.net/audio/abdullah-mousa/r1/'],
    'abdullah-khalaf-r1': ['عبدالله الخلف', 'https://cdn.mp3quran.net/audio/abdullah-khalaf/r1/'],
    'mansour-salimi-r1': ['منصور السالمي', 'https://cdn.mp3quran.net/audio/mansour-salimi/r1/'],
    'dawood-hamza-r1': ['داود حمزة', 'https://cdn.mp3quran.net/audio/dawood-hamza/r1/'],
    'muhammad-bukhait-r1': ['محمد البخيت', 'https://cdn.mp3quran.net/audio/muhammad-bukhait/r1/'],
    'ahmad-shaheen-r1': ['أحمد خليل شاهين', 'https://cdn.mp3quran.net/audio/ahmad-shaheen/r1/'],
    'ahmad-nufais-r1': ['أحمد النفيس', 'https://cdn.mp3quran.net/audio/ahmad-nufais/r1/'],
    'ahmad-deeban-r1': ['أحمد ديبان', 'https://cdn.mp3quran.net/audio/ahmad-deeban/r1/'],
    'peshawa-kurdi-r1': ['بيشه وا قادر الكردي', 'https://cdn.mp3quran.net/audio/peshawa-kurdi/r1/'],
    'haitham-dukhain-r1': ['هيثم الدخين (تلاوة مميزة)', 'https://cdn.mp3quran.net/audio/haitham-dukhain/r1/'],
    'muhammad-abusnaina-r1': ['محمد أبو سنينة — قالون عن نافع', 'https://cdn.mp3quran.net/audio/muhammad-abusnaina/r1/'],
    'muhammad-qeniwa-r1': ['محمد الأمين قنيوة — قالون عن نافع', 'https://cdn.mp3quran.net/audio/muhammad-qeniwa/r1/'],
    'ahmad-masarawi-r1': ['أحمد عيسى المعصراوي', 'https://cdn.mp3quran.net/audio/ahmad-masarawi/r1/'],
    'ibrahim-kshidan-r1': ['إبراهيم كشيدان — قالون عن نافع', 'https://cdn.mp3quran.net/audio/ibrahim-kshidan/r1/'],
    'sayed-hashemi-r1': ['سيد أحمد هاشمي', 'https://cdn.mp3quran.net/audio/sayed-hashemi/r1/'],
    'khalid-mohammadi-r1': ['خالد كريم محمدي', 'https://cdn.mp3quran.net/audio/khalid-mohammadi/r1/'],
    'hassan-saleh-r1': ['حسن صالح', 'https://cdn.mp3quran.net/audio/hassan-saleh/r1/'],
    'issa-sanankoua-r1': ['عيسى عمر سناكو', 'https://cdn.mp3quran.net/audio/issa-sanankoua/r1/'],
    'ibrahim-asiri-r1': ['إبراهيم العسيري', 'https://cdn.mp3quran.net/audio/ibrahim-asiri/r1/'],
    'anas-emadi-r1': ['أنس العمادي', 'https://cdn.mp3quran.net/audio/anas-emadi/r1/'],
    'sahl-yassin-r1': ['سهل ياسين', 'https://cdn.mp3quran.net/audio/sahl-yassin/r1/'],
    'zaki-daghistani-r1': ['زكي داغستاني', 'https://cdn.mp3quran.net/audio/zaki-daghistani/r1/'],
    'shirzad-taher-r1': ['شيرزاد عبدالرحمن طاهر', 'https://cdn.mp3quran.net/audio/shirzad-taher/r1/'],
    'saber-abdulhakam-r1': ['صابر عبدالحكم', 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r1/'],
    'saleh-sahood-r1': ['صالح الصاهود', 'https://cdn.mp3quran.net/audio/saleh-sahood/r1/'],
    'saleh-habdan-r1': ['صالح الهبدان', 'https://cdn.mp3quran.net/audio/saleh-habdan/r1/'],
    'salah-hashim-r1': ['صلاح الهاشم', 'https://cdn.mp3quran.net/audio/salah-hashim/r1/'],
    'adel-rayyan-r1': ['عادل ريان', 'https://cdn.mp3quran.net/audio/adel-rayyan/r1/'],
    'abdulbari-thubaiti-r1': ['عبدالبارئ الثبيتي', 'https://cdn.mp3quran.net/audio/abdulbari-thubaiti/r1/'],
    'abdulbari-muhammad-r1': ['عبدالبارئ محمد', 'https://cdn.mp3quran.net/audio/abdulbari-muhammad/r1/'],
    'abdulaziz-ahmad-r1': ['عبدالعزيز الأحمد', 'https://cdn.mp3quran.net/audio/abdulaziz-ahmad/r1/'],
    'abdulaziz-zahrani-r1': ['عبدالعزيز الزهراني', 'https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/'],
    'abdullah-buaijan-r1': ['عبدالله البعيجان', 'https://cdn.mp3quran.net/audio/abdullah-buaijan/r1/'],
    'ahmad-hawashi-r1': ['أحمد الحواشي', 'https://cdn.mp3quran.net/audio/ahmad-hawashi/r1/'],
    'abdullah-khayyat-r1': ['عبدالله خياط', 'https://cdn.mp3quran.net/audio/abdullah-khayyat/r1/'],
    'abdulmohsen-harthi-r1': ['عبدالمحسن الحارثي', 'https://cdn.mp3quran.net/audio/abdulmohsen-harthi/r1/'],
    'abdulmohsen-obaikan-r1': ['عبدالمحسن العبيكان', 'https://cdn.mp3quran.net/audio/abdulmohsen-obaikan/r1/'],
    'abdulhadi-kanakeri-r1': ['عبدالهادي أحمد كناكري', 'https://cdn.mp3quran.net/audio/abdulhadi-kanakeri/r1/'],
    'abdulwadood-haneef-r1': ['عبدالودود حنيف', 'https://cdn.mp3quran.net/audio/abdulwadood-haneef/r1/'],
    'abdulwali-arkani-r1': ['عبدالولي الأركاني', 'https://cdn.mp3quran.net/audio/abdulwali-arkani/r1/'],
    'ali-souissi-r1': ['علي حجاج السويسي', 'https://cdn.mp3quran.net/audio/ali-souissi/r1/'],
    'imad-hafez-r1': ['عماد زهير حافظ', 'https://cdn.mp3quran.net/audio/imad-hafez/r1/'],
    'abdulaziz-turki-r1': ['عبدالعزيز التركي', 'https://cdn.mp3quran.net/audio/abdulaziz-turki/r1/'],
    'ahmad-saber-r1': ['أحمد صابر', 'https://cdn.mp3quran.net/audio/ahmad-saber/r1/'],
    'nabil-rifai-r1': ['نبيل الرفاعي', 'https://cdn.mp3quran.net/audio/nabil-rifai/r1/'],
    'neama-hassan-r1': ['نعمة الحسان', 'https://cdn.mp3quran.net/audio/neama-hassan/r1/'],
    'ahmad-naina-r1': ['أحمد نعينع', 'https://cdn.mp3quran.net/audio/ahmad-naina/r1/'],
    'waleed-naehi-r1': ['وليد النائحي — قالون عن نافع من طريق أبي نشيط', 'https://cdn.mp3quran.net/audio/waleed-naehi/r1/'],
    'muhammad-iraoui-r1': ['محمد الأيراوي — ورش عن نافع من طريق الأزرق', 'https://cdn.mp3quran.net/audio/muhammad-iraoui/r1/'],
    'abdulrahman-suwayid-r1': ['عبدالرحمن السويّد', 'https://cdn.mp3quran.net/audio/abdulrahman-suwayid/r1/'],
    'ahmad-humaid-r1': ['أحمد طالب بن حميد', 'https://cdn.mp3quran.net/audio/ahmad-humaid/r1/'],
    'saleh-shamrani-r1': ['صالح الشمراني', 'https://cdn.mp3quran.net/audio/saleh-shamrani/r1/'],
    'hicham-lharraz-r1': ['هشام الهراز — ورش عن نافع', 'https://cdn.mp3quran.net/audio/hicham-lharraz/r1/']
  };

  function pad3(n) { return ('00' + n).slice(-3); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function cntPhrase(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return ar(n) + ' ' + (n >= 3 && n <= 10 ? few : many);
  }


  function reciterMeta2(id) {
    if (REC[id]) return REC[id];
    var T = window.__RECITERS || [];
    for (var i = 0; i < T.length; i++) {
      if (T[i] && T[i].id === id && T[i].folder) {
        return [T[i].name, T[i].folder, T[i].surahs || null, 'fromApp'];
      }
    }
    return null;
  }

  function reciterId() {
    try {
      var v = JSON.parse(localStorage.getItem('quran.reciter'));
      if (v && reciterMeta2(v)) return v;
      // قارئ لا نعرفه: لا نعرض قائمة قارئ آخر مكانه إطلاقًا.
      if (v) { window.__DL_SUBSTITUTED = v; return '__none__'; }
    } catch (e) {}
    var a = document.getElementById('audio');
    if (a && a.src) {
      var m = a.src.match(/^(https:\/\/cdn\.mp3quran\.net\/audio\/[^\/]+\/[^\/]+\/)/);
      if (m) {
        for (var k in REC) { if (REC[k][1] === m[1]) return k; }
      }
    }
    return 'Alafasy_128kbps';
  }

  function urlFor(id, s) { var m = reciterMeta2(id); return m[1] + pad3(s) + '.mp3'; }

  function fmt(b) {
    if (b == null) return '—';
    if (b < 1000) return ar(b) + ' بايت';
    if (b < 1000000) return ar(Math.round(b / 1000)) + ' ك.ب';
    return ar((b / 1000000).toFixed(1)) + ' م.ب';
  }

  function sizesKey(id) { return 'quran.sizes.' + id; }
  function loadSizes(id) {
    try { return JSON.parse(localStorage.getItem(sizesKey(id))) || {}; } catch (e) { return {}; }
  }
  function saveSizes(id, o) {
    try { localStorage.setItem(sizesKey(id), JSON.stringify(o)); } catch (e) {}
  }

  var css = ''
    // الزر يجلس في الحاشية اليسرى حيث لا نص في صفوف القرّاء (الصفوف تبدأ من
    // اليمين)، فلا يغطّي اسم قارئ ولا زرّه
    + '#dl-fab{position:fixed;bottom:76px;left:12px;z-index:60;'
    + 'background:#14533f;color:#f8f5ed;border:1px solid #a3812f;border-radius:999px;'
    + 'padding:8px 14px;font:600 13px/1 "Noto Naskh Arabic","Segoe UI",sans-serif;'
    + 'box-shadow:0 4px 16px rgba(0,0,0,.22);display:none}'
    + '#dl-fab.on{display:block}'
    + 'body.dl-fab-on #view{padding-bottom:132px}'
    + '#dl-wrap{position:fixed;inset:0;z-index:70;background:#f8f5ed;display:none;'
    + 'flex-direction:column;font-family:"Noto Naskh Arabic","Segoe UI",sans-serif;color:#1b2a22}'
    + '#dl-wrap.on{display:flex}'
    + '#dl-top{background:#14533f;color:#f8f5ed;padding:14px 16px;display:flex;align-items:center;gap:12px}'
    + '#dl-top h2{margin:0;font-size:17px;font-weight:700;flex:1}'
    + '#dl-top button{background:transparent;border:0;color:#f8f5ed;font-size:22px;line-height:1;cursor:pointer}'
    + '#dl-meta{padding:10px 16px;font-size:13px;color:#5d6b61;border-bottom:1px solid #e5deca;background:#fffdf7}'
    + '#dl-list{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 0 90px}'
    + '.dl-row{display:flex;align-items:center;gap:10px;padding:11px 14px;border-bottom:1px solid #efe9d8}'
    + '.dl-n{width:34px;height:34px;border:1px solid #d9cfae;border-radius:50%;display:flex;'
    + 'align-items:center;justify-content:center;font-size:12px;color:#8a7a4a;flex:none}'
    + '.dl-t{flex:1;min-width:0}'
    + '.dl-t b{display:block;font-size:15px;font-weight:600}'
    + '.dl-t span{font-size:12px;color:#5d6b61}'
    + '.dl-t span.big{color:#a1502f;font-weight:700}'
    + '.dl-btn{border:1px solid #14533f;color:#14533f;background:transparent;border-radius:999px;'
    + 'padding:7px 14px;font:600 13px/1 inherit;cursor:pointer;flex:none}'
    + '.dl-btn.have{background:#14533f;color:#f8f5ed}'
    + '.dl-btn.busy{opacity:.6}'
    + '.dl-btn.warn{border-color:#a1502f;color:#a1502f;font-size:12px}'
    + '.dl-warn{margin:10px 14px;padding:10px 12px;border:1px solid #e0c9a8;background:#fdf6e9;'
    + 'border-radius:10px;font-size:13px;line-height:1.7;color:#6b4f2a}'
    + '.dl-confirm{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;'
    + 'background:#fdf6e9;border-bottom:1px solid #e0c9a8;font-size:13px;line-height:1.65;color:#6b4f2a}'
    + '.dl-confirm>span{flex:1 1 100%}'
    + '.dl-cf-btns{display:flex;gap:8px}'
    + '.dl-cf-btns button{border-radius:999px;padding:9px 18px;font:600 13px/1 inherit;cursor:pointer;'
    + 'border:1px solid #a1502f;background:#a1502f;color:#fff}'
    + '.dl-cf-btns button[data-cf="no"]{background:transparent;color:#14533f;border-color:#14533f}'
    + '#dl-undo{position:absolute;left:12px;right:12px;bottom:12px;display:none;align-items:center;gap:10px;'
    + 'padding:10px 14px;border-radius:14px;background:#1b2a22;color:#f8f5ed;font-size:13.5px;'
    + 'box-shadow:0 6px 20px rgba(0,0,0,.25)}'
    + '#dl-undo.on{display:flex}'
    + '#dl-undo span{flex:1}'
    + '#dl-undo button{border:1px solid #c8a94f;background:transparent;color:#f0d696;border-radius:999px;'
    + 'padding:7px 14px;font:600 13px/1 inherit;cursor:pointer}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var fab = document.createElement('button');
  fab.id = 'dl-fab';
  fab.type = 'button';
  fab.textContent = 'تنزيل السور';
  document.body.appendChild(fab);

  var wrap = document.createElement('div');
  wrap.id = 'dl-wrap';
  wrap.innerHTML = '<div id="dl-top"><h2>تنزيل التلاوة</h2>'
    + '<button type="button" id="dl-close" aria-label="إغلاق">✕</button></div>'
    + '<div id="dl-meta"></div>'
    + '<div id="dl-list"></div>'
    + '<div id="dl-undo" role="status"><span id="dl-undo-t"></span>'
    + '<button type="button" id="dl-undo-b">تراجع</button></div>';
  document.body.appendChild(wrap);

  var id = reciterId();
  var sizes = loadSizes(id);
  var have = {};
  var busy = {};

  function syncFab() {
    var on = location.hash.indexOf('#/listen') === 0;
    fab.classList.toggle('on', on);
    // the button floats over the reciter list, so the list gets room to clear it
    document.body.classList.toggle('dl-fab-on', on);
  }
  window.addEventListener('hashchange', syncFab);
  setInterval(syncFab, 1200);

  function open() {
    id = reciterId();
    wrap.classList.add('on');
    document.body.style.overflow = 'hidden';
    if (id === '__none__') {
      var list = document.getElementById('dl-list');
      if (list) list.innerHTML = '<div class="dl-note" style="padding:18px 14px;line-height:1.7">' +
        'التنزيل غير متاح للقارئ المختار بعد. اختر قارئًا آخر من «القارئ»، ' +
        'أو استمع إليه بالبثّ دون تنزيل.</div>';
      var meta0 = document.getElementById('dl-meta');
      if (meta0) meta0.textContent = 'لا يوجد مصدر تنزيل موثّق لهذا القارئ';
      return;
    }
    sizes = loadSizes(id);
    build();
    scanCache().then(function () { paint(); refreshMeta(); });
    fetchSizes();
  }
  function close() {
    wrap.classList.remove('on');
    document.body.style.overflow = '';
  }

  fab.addEventListener('click', open);
  window.__openDownload = open;   // the More sheet's «الصوت المنزّل» opens this panel, not the listen screen
  document.getElementById('dl-close').addEventListener('click', close);

  function cacheOpen() { return (window.caches ? caches.open(CACHE) : Promise.reject(new Error('no caches'))); }

  function scanCache() {
    return cacheOpen().then(function (c) {
      return c.keys().then(function (reqs) {
        have = {};
        reqs.forEach(function (r) {
          var m = r.url.match(/\/(\d{3})\.mp3$/);
          if (m) have[parseInt(m[1], 10)] = true;
        });
      });
    }).catch(function () {});
  }

  function build() {
    var list = document.getElementById('dl-list');
    var html = '';
    var have = reciterMeta2(id)[2] || null;
    for (var s = 1; s <= 114; s++) {
      if (have && have.indexOf(s) < 0) continue;
      html += '<div class="dl-row" data-s="' + s + '">'
        + '<div class="dl-n">' + ar(s) + '</div>'
        + '<div class="dl-t"><b>سورة ' + NAMES[s - 1] + '</b><span class="dl-sz">—</span></div>'
        + '<button class="dl-btn" type="button" data-act="get" data-s="' + s + '">تنزيل</button>'
        + '</div>';
    }
    list.innerHTML = html;
    list.addEventListener('click', onClick);
    paint();
  }

  function rowOf(s) { return document.querySelector('.dl-row[data-s="' + s + '"]'); }

  function paint() {
    for (var s = 1; s <= 114; s++) {
      var row = rowOf(s);
      if (!row) continue;
      var sz = row.querySelector('.dl-sz');
      var btn = row.querySelector('.dl-btn');
      var b = sizes[s];
      var txt = b ? fmt(b) : '—';
      sz.textContent = txt;
      sz.className = 'dl-sz' + (b && b > 20000000 ? ' big' : '');
      if (busy[s]) { btn.textContent = 'جارٍ…'; btn.className = 'dl-btn busy'; btn.disabled = true; }
      else if (have[s]) { btn.textContent = 'حذف'; btn.className = 'dl-btn have'; btn.disabled = false; btn.dataset.act = 'del'; }
      else { btn.textContent = 'تنزيل'; btn.className = 'dl-btn'; btn.disabled = false; btn.dataset.act = 'get'; }
    }
  }

  function refreshMeta() {
    var total = 0, count = 0;
    for (var s in have) { if (sizes[s]) total += sizes[s]; count++; }
    var meta = document.getElementById('dl-meta');
    var line = 'القارئ: ' + reciterMeta2(id)[0] + ' · على جهازك: ' + cntPhrase(count, 'سورة واحدة', 'سورتان', 'سور', 'سورة') + '، ' + fmt(total);
    meta.textContent = line;
    if (window.navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (e) {
        if (!e || !e.quota) return;
        var free = Math.max(0, e.quota - (e.usage || 0));
        meta.textContent = line + ' · مساحة جهازك الحرة: ' + fmt(free);
      }).catch(function () {});
    }
  }

  function fetchSizes() {
    var missing = [];
    var have2 = reciterMeta2(id)[2] || null;
    for (var s = 1; s <= 114; s++) if (!sizes[s] && (!have2 || have2.indexOf(s) >= 0)) missing.push(s);
    if (!missing.length) { refreshMeta(); return; }
    var i = 0;
    function next() {
      if (i >= missing.length) { saveSizes(id, sizes); refreshMeta(); return; }
      var s = missing[i++];
      fetch(urlFor(id, s), { method: 'HEAD', mode: 'cors', cache: 'no-store' })
        .then(function (r) { if (!r.ok) return; var cl = r.headers.get('content-length'); var n = cl ? parseInt(cl, 10) : 0; if (n > 0) sizes[s] = n; })
        .catch(function () {})
        .then(function () {
          var row = rowOf(s);
          if (row && sizes[s]) {
            var sz = row.querySelector('.dl-sz');
            sz.textContent = fmt(sizes[s]);
            sz.className = 'dl-sz' + (sizes[s] > 20000000 ? ' big' : '');
          }
          if (i % 12 === 0) { saveSizes(id, sizes); refreshMeta(); }
          next();
        });
    }
    for (var k = 0; k < 4; k++) next();
  }

  function onClick(ev) {
    var btn = ev.target.closest('.dl-btn');
    if (!btn) return;
    var s = parseInt(btn.dataset.s, 10);
    if (btn.dataset.act !== 'get') { askRemove(s); return; }
    if (sizes[s] && sizes[s] > BIG && !btn.dataset.ok) {
      btn.dataset.ok = '1';
      btn.textContent = 'تأكيد · ' + fmt(sizes[s]) + ' — واي فاي أفضل';
      btn.className = 'dl-btn warn';
      return;
    }
    download(s);
  }

  function download(s) {
    if (busy[s]) return;
    /* تنزيل جديد لنفس السورة يلغي حذفًا معلّقًا: لا يُترك مؤقّت الحذف ليمحو
       الملفّ الذي نُزّل للتوّ. */
    if (pending[s]) { clearInterval(pending[s].timer); delete pending[s]; if (undoS === s) undoHide(); }
    busy[s] = true; paint();
    cacheOpen().then(function (c) {
      /* يُخزَّن الملفّ باستجابة نظيفة: «vary: accept-encoding» في استجابة
         المصدر تمنع مطابقة طلب الصوت لاحقًا، وهو ما جعل السورة المنزَّلة
         لا تعمل دون شبكة. */
      return fetch(urlFor(id, s), { mode: 'cors' }).then(function (res) {
        if (!res || !res.ok) throw new Error('http ' + (res ? res.status : 0));
        return res.blob().then(function (blob) {
          return c.put(new Request(urlFor(id, s)), new Response(blob, {
            status: 200,
            headers: {
              'Content-Type': 'audio/mpeg',
              'Content-Length': String(blob.size),
              'Accept-Ranges': 'bytes'
            }
          }));
        });
      }).then(function () {
        have[s] = true;
        if (!sizes[s]) {
          return fetch(urlFor(id, s), { method: 'HEAD', mode: 'cors' })
            .then(function (r) { if (!r.ok) return; var cl = r.headers.get('content-length'); var n = cl ? parseInt(cl, 10) : 0; if (n > 0) sizes[s] = n; saveSizes(id, sizes); })
            .catch(function () {});
        }
      });
    }).catch(function (e) {
      alert('تعذّر التنزيل: ' + (e && e.message ? e.message : 'تحقّق من الاتصال'));
    }).then(function () {
      busy[s] = false; paint(); refreshMeta();
    });
  }

  /* الحذف لا يقع بضغطة واحدة: أوّلًا سؤال يقول الحجم وأثر الحذف، وبعد الحذف
     شريط «تراجع» عشر ثوانٍ. والتراجع حقيقي: الملفّ لا يُمحى من الكاش إلا بعد
     انتهاء العشر ثوانٍ، فمن ضغط بالخطأ لا يحتاج تنزيلًا آخر. */
  var pending = {};

  function askRemove(s) {
    var row = rowOf(s);
    if (!row) return;
    var open = row.querySelector('.dl-confirm');
    if (open) { open.remove(); return; }
    Array.prototype.forEach.call(document.querySelectorAll('.dl-confirm'), function (x) { x.remove(); });
    var b = sizes[s];
    var box = document.createElement('div');
    box.className = 'dl-confirm';
    box.innerHTML = '<span>هتحذف سورة ' + NAMES[s - 1] + (b ? ' (' + fmt(b) + ')' : '') +
      '؟ هتحتاج تنزّلها تاني.</span>' +
      '<span class="dl-cf-btns"><button type="button" data-cf="yes">احذف</button>' +
      '<button type="button" data-cf="no">إلغاء</button></span>';
    row.appendChild(box);
    box.addEventListener('click', function (e) {
      var a = e.target.closest('[data-cf]');
      if (!a) return;
      e.stopPropagation();
      if (a.dataset.cf === 'no') { box.remove(); return; }
      box.remove();
      remove(s);
    });
  }

  var undoS = null;
  function undoBar(s) {
    undoS = s;
    var bar = document.getElementById('dl-undo');
    var t = document.getElementById('dl-undo-t');
    if (bar) bar.classList.add('on');
    if (t) t.textContent = 'حُذفت سورة ' + NAMES[s - 1] + ' — تراجع خلال ' + ar(10) + ' ثانية';
  }
  function undoBarTick(s, left) {
    var t = document.getElementById('dl-undo-t');
    if (t && undoS === s) t.textContent = 'حُذفت سورة ' + NAMES[s - 1] + ' — تراجع خلال ' + ar(left) + ' ثانية';
  }
  function undoHide() {
    undoS = null;
    var bar = document.getElementById('dl-undo');
    if (bar) bar.classList.remove('on');
  }

  function remove(s) {
    if (pending[s]) return;
    var url = urlFor(id, s);
    cacheOpen().then(function (c) {
      var p = { c: c, url: url, secs: 10 };
      pending[s] = p;
      delete have[s];
      paint(); refreshMeta(); undoBar(s);
      p.timer = setInterval(function () {
        var q = pending[s];
        if (!q) return;
        q.secs--;
        if (q.secs <= 0) { purge(s); return; }
        undoBarTick(s, q.secs);
      }, 1000);
    }).catch(function () {});
  }

  function purge(s) {
    var p = pending[s];
    if (!p) return;
    clearInterval(p.timer);
    p.c.delete(p.url, { ignoreVary: true }).catch(function () {});
    delete pending[s];
    if (undoS === s) undoHide();
  }

  function undo(s) {
    var p = pending[s];
    if (!p) return;
    clearInterval(p.timer);
    delete pending[s];
    have[s] = true;
    paint(); refreshMeta(); undoHide();
  }

  var undoBtn = document.getElementById('dl-undo-b');
  if (undoBtn) undoBtn.addEventListener('click', function () { if (undoS) undo(undoS); });

  syncFab();
})();
