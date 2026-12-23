
/* ============================================================
   المصحف — app
   Quran text: Tanzil Project (tanzil.net), Uthmani script.
   Audio: mp3quran.net, one file per surah. Word timings: Voltaro Studio, CC-BY 4.0.
   No ads, no tracking, no accounts, no network calls except audio.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); };
  var pad3 = function (n) { return String(n).padStart(3, '0'); };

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
    { id: 'Abdurrahmaan_As-Sudais_192kbps', slug: 'sudais', folder: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/', name: 'عبد الرحمن السديس', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdullah_Matroud_128kbps', slug: 'abdullah-matrood', folder: 'https://cdn.mp3quran.net/audio/abdullah-matrood/r1/', name: 'عبد الله المطرود', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps', slug: 'juhani', folder: 'https://cdn.mp3quran.net/audio/abdullah-juhani/r1/', name: 'عبد الله عواد الجهني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Muhsin_Al_Qasim_192kbps', slug: 'abdulmohsen-qasim', folder: 'https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/', name: 'محسن القاسم', riwayah: 'حفص عن عاصم', g: 'm' },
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
    { id: 'asim-luhaidan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/asim-luhaidan/r1/', name: 'عاصم اللحیدان', riwayah: 'حفص عن عاصم', g: 'm' },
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
    { id: 'ahmad-deeban-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r2/', name: 'أحمد ديبان — شعبة  عن عاصم', riwayah: 'شعبة  عن عاصم', g: 'o' },
    { id: 'ahmad-deeban-r1', slug: 'ahmad-deeban', folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r1/', name: 'أحمد ديبان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-kamel-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-kamel/r1/', name: 'عبدالله كامل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'peshawa-kurdi-r1', slug: 'peshawa-kurdi', folder: 'https://cdn.mp3quran.net/audio/peshawa-kurdi/r1/', name: 'بيشه وا قادر الكردي', riwayah: 'حفص عن عاصم', g: 'm' },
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
    { id: 'saber-abdulhakam-r4', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r4/', name: 'صابر عبدالحكم — الدوري عن أبي عمرو -التوسط-', riwayah: 'الدوري عن أبي عمرو -التوسط-', g: 'o' },
    { id: 'saber-abdulhakam-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r3/', name: 'صابر عبدالحكم — قالون عن نافع -بالقصر مع السكون-', riwayah: 'قالون عن نافع -بالقصر مع السكون-', g: 'o' },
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
    { id: 'ali-hudhaifi-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r3/', name: 'علي بن عبدالرحمن الحذيفي — شعبة  عن عاصم', riwayah: 'شعبة  عن عاصم', g: 'o' },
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
    { id: 'yasser-mazrouei-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yasser-mazrouei/r1/', name: 'ياسر المزروعي  — قراءة يعقوب الحضرمي بروايتي رويس وروح', riwayah: 'قراءة يعقوب الحضرمي بروايتي رويس وروح', g: 'o' },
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
  ];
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
    zh: 'الصينية', az: 'الأذرية', bn: 'البنغالية', cs: 'التشيكية', hi: 'الهندية', ml: 'الماليالامية',
    bs: 'البوسنية', dv: 'الديفهية', fr: 'الفرنسية', ha: 'الهوسا', it: 'الإيطالية', ja: 'اليابانية',
    ko: 'الكورية', ku: 'الكردية', no: 'النرويجية', pl: 'البولندية', pt: 'البرتغالية', ro: 'الرومانية',
    sd: 'السندية', so: 'الصومالية', sv: 'السويدية', sw: 'السواحيلية', ta: 'التاميلية', tg: 'الطاجيكية',
    th: 'التايلاندية', tt: 'التترية', ug: 'الأويغورية', uz: 'الأوزبكية', bg: 'البلغارية', ms: 'الماليزية',
    si: 'السنهالية', ba: 'الباشكيرية', my: 'البورمية', am: 'الأمهرية', ber: 'الأمازيغية', ps: 'البشتونية',
    ce: 'الشيشانية'
  };

  var BUILD = 'v38.2';   // shown in About so a device can be told which build it is running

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
    fontSize: store.get('fontSize', 1),
    theme: store.get('theme', 'light'),
    marks: store.get('marks', []),
    query: '',
    tafsir: store.get('tafsir', 14),
    trans: store.get('trans', 'en.sahih'),
    editions: null,
    mode: store.get('mode', 'mushaf'),
    pages: null,
    tajweed: store.get('tajweed', false),
    tfData: null,
    timings: {},
    tjData: null,
    mushaf: null,
    page: store.get('page', null),
    hisn: null,
    hisnQuery: '',
    searchQuery: '',
    khatma: null,       // {days, start, page, lastDone} or null
    repeat: (function () { var r = store.get('repeat', 'off'); return ['off', 'one', 'all', 'shuffle'].indexOf(r) >= 0 ? r : 'off'; })(),
    shufBag: [],
    nextUp: null,
    pageSurah: null,
    method: store.get('method', 'diyanet'),
    location: store.get('location', null),
    adhanSound: store.get('adhanSound', 'chime'),
    adhanMuezzin: store.get('adhanMuezzin', 'mecca'),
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
  };

  /* ---------------- chrome ---------------- */

  function setTopbar(opts) {
    Array.prototype.forEach.call(el.topbar.querySelectorAll('.tb-lead'), function (n) {
      n.parentNode.removeChild(n);
    });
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
    // in a right-to-left screen the back control belongs before the title,
    // on the right; opts.lead moves the first action there
    if (opts.lead && el.tbActions.firstChild) {
      var first = el.tbActions.querySelector('[aria-label="رجوع"]') || el.tbActions.firstChild;
      first.classList.add('tb-lead');
      el.topbar.insertBefore(first, el.topbar.firstChild);
    }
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
        '<span class="surah-meta">' + s.type + ' · ' + ar(s.verses.length) + ' ' + ayahWord(s.verses.length) + '</span></span>' +
        '</button></li>';
    });
    if (!out) out = '<li><div class="empty">لا توجد سورة بهذا الاسم</div></li>';
    return out;
  }

  function renderRead(jumpTo) {
    state.view = 'read';
    lastPaint = { a: -1, w: -2 };   // the DOM is rebuilt below, so nothing is painted any more
    setTab('surahs');
    if (state.mode === 'mushaf' && state.mushaf && state.page) {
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
      var hd = hpn ? state.mushaf[hpn] : null;
      if (hd) {
        var hs = [];
        hd.l.forEach(function (ln) {
          if (!ln) return;
          ln.forEach(function (r) {
            if (!r || !r.length) return;
            var sn = typeof r[0] === 'number' ? r[0] : (r[0] === 's' || r[0] === 'b') ? r[1] : null;
            if (sn && hs.indexOf(sn) < 0) hs.push(sn);
          });
        });
        if (hs.length) {
          headTitle = hs.length > 1
            ? 'سورة ' + surah(hs[0]).name + ' +' + ar(hs.length - 1)
            : 'سورة ' + surah(hs[0]).name;
          headSub = 'صفحة ' + ar(hpn) + ' · الجزء ' + ar(hd.j || 1);
          state.s = hs[0];          // play, tafsir and bookmarks follow the page on screen
          state.pageSurah = hs[0];
        }
      }
    }
    setTopbar({
      title: headTitle,
      sub: headSub,
      actions: [
        { label: 'فهرس السور', icon: ICON.list, onClick: function () { go('#/index'); } },
        {
          label: 'وضع العرض', icon: ICON.book, onClick: function () {
            state.mode = state.mode === 'mushaf' ? 'verses' : 'mushaf';
            store.set('mode', state.mode);
            renderRead();
          }
        },
        {
          label: 'تلوين التجويد', icon: ICON.compass, onClick: function () {
            state.tajweed = !state.tajweed;
            store.set('tajweed', state.tajweed);
            if (state.tajweed) loadTajweed(function () { if (state.view === 'read' && state.s === s) renderRead(); });
            else renderRead();
          }
        },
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

    if (state.mode === 'mushaf') {
      renderMushaf(s, jumpTo);
      return;
    }

    var html = legendStrip();
    if (su.basmala) {
      html += '<div class="basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
    }
    html += '<div class="verses" id="verses">';
    su.verses.forEach(function (t, i) {
      html += verseHTML(s, i + 1);
    });
    html += '</div><div class="surah-end">' + (s < 114
      ? 'انتهت سورة ' + esc(su.name) + ' · التالية: ' + esc(surah(s + 1).name)
      : 'انتهت سورة ' + esc(su.name)) + '</div>';

    el.view.className = 'reading' + (state.tajweed ? ' tj-on' : '');
    el.view.innerHTML = html;

    if (state.tajweed && !state.tjData) {
      loadTajweed(function () {
        if (state.view === 'read' && state.s === s) {
          var keep = window.scrollY;
          renderRead();
          requestAnimationFrame(function () { window.scrollTo(0, keep); });
        }
      });
    }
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
    setTopbar({ title: 'الاستماع', sub: ar(RECITERS.length) + ' تسجيلًا · اختر القارئ ثم السورة' });
    el.view.className = '';

    var html = '<div class="section-label">التكرار</div><div class="seg" role="group" aria-label="التكرار">';
    [['off', 'مغلق'], ['one', 'تكرار السورة'], ['all', 'تكرار المصحف'], ['shuffle', 'عشوائي']].forEach(function (o) {
      html += '<button type="button" data-act="repeat" data-v="' + o[0] + '" aria-pressed="' +
        (state.repeat === o[0]) + '">' + o[1] + '</button>';
    });
    html += '</div><p class="hint" id="repeat-hint">التكرار: أعِد السورة نفسها، أو شغّل المصحف كله بالترتيب، أو استمع عشوائيًا.</p>' +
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
      '<div id="rc-groups">';
    [['m', 'حفص مرتل'], ['j', 'حفص مجوّد'], ['o', 'روايات أخرى']].forEach(function (grp) {
      var rows = RECITERS.filter(function (r) { return (r.g || 'o') === grp[0]; });
      if (!rows.length) return;
      html += '<div class="rc-group"><div class="rc-head"><span>' + grp[1] + '</span>' +
        '<span class="rc-n">' + ar(rows.length) + '</span></div><ul class="reciter-list">';
      rows.forEach(function (r) {
        html += '<li><button class="reciter-row" type="button" role="radio" aria-checked="' +
          (r.id === state.reciter) + '" data-act="reciter" data-id="' + r.id + '" data-name="' + esc(normAr(r.name)) + '">' +
          '<span class="tick">' + ICON.tick + '</span><span class="rc-txt">' +
          '<span class="rc-name">' + esc(r.name) +
            (r.slug ? '<span class="rc-badge">تلوين الكلمات</span>' : '') + '</span>' +
          (grp[0] === 'o' ? '<span class="rc-sub">النص المعروض برواية حفص · التلاوة: ' + esc(r.riwayah) + '</span>' : '') +
          '</span></button></li>';
      });
      html += '</ul></div>';
    });
    html += '</div><p class="hint" id="rc-empty" hidden>لا قارئ بهذا الاسم.</p>' +
      '<div class="section-label">ابدأ الاستماع من سورة</div>' +
      '<p class="hint">يبدأ التشغيل من أول آية في السورة، ثم يكمل وحده حتى نهايتها. ' +
      'للتشغيل من آية معيّنة، افتح السورة واضغط على الآية. ' +
      'أثناء التلاوة يُضاء موضع الكلمة المقروءة، ويُضاء الآية كاملة حين لا يكون التوقيت دقيقًا.</p>' +
      '<div class="chips">';
    state.data.surahs.forEach(function (s) {
      html += '<button class="chip" type="button" data-act="playsurah" data-s="' + s.n + '">' +
        '<span class="n">' + ar(s.n) + '</span><span>' + esc(s.name) + '</span></button>';
    });
    html += '</div>';
    el.view.innerHTML = html;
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
        '<div class="mark-head">سورة ' + esc(su.name) + ' · الآية ' + ar(m.a) + '</div>' +
        '<div class="mark-text">' + esc(su.verses[m.a - 1]) + '</div></button>' +
        '<button class="icon-btn" type="button" aria-label="إزالة العلامة" data-act="unmark" data-s="' +
        m.s + '" data-a="' + m.a + '">' + ICON.bookmarkOn + '</button></div>';
    });
    el.view.innerHTML = html;
  }

  function renderAbout() {
    state.view = 'about';
    setTab('settings');
    setTopbar({ title: 'عن التطبيق' });
    el.view.className = '';

    el.view.innerHTML =
      '<div class="about-card privacy-note">' +
        '<h2>مجاني، بلا إعلانات، بلا تتبع</h2>' +
        '<p>لا إعلانات، ولا تحليلات، ولا حساب، ولا نجمع أي بيانات عنك. ' +
        'آخر موضع قراءة، والعلامات، واختيار القارئ وحجم الخط تُحفظ على جهازك وحده، ' +
        'ولا تُرسل إلى أي جهة.</p>' +
        '<p>لا يوجد حساب ولا مزامنة سحابية: المزامنة تحتاج حساباً وخادماً وتتبّعاً، وقد وعدناك بلا حساب ولا تتبع. ' +
        'لذلك تُحفظ العلامات على جهازك، ويمكنك تصديرها واستعادتها من الإعدادات.</p>' +
        '<p>الاتصال بالإنترنت يُستخدم للمحتوى وحده: صوت التلاوة من mp3quran.net، ' +
        'والتفسير من Quran.com، والترجمة وقائمة اللغات من AlQuran Cloud، وتوقيتات الكلمات من huggingface.co. ' +
        'ونص القرآن كامل محفوظ داخل التطبيق ويعمل دون إنترنت، وكذلك كل تفسير أو ترجمة فتحتها من قبل، ' +
        'وملف الأذان مضمَّن في التطبيق.</p>' +
        '<p><a class="policy-link" href="privacy.html" target="_blank" rel="noopener">سياسة الخصوصية كاملة</a>' +
        ' · <a class="policy-link" href="terms.html" target="_blank" rel="noopener">شروط الاستخدام</a>' +
        ' · <a class="policy-link" href="sources.html" target="_blank" rel="noopener">المصادر والتحقق</a></p>' +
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
          '<li>الترجمة: AlQuran Cloud، ونص الترجمات من مشروع تنزيل ' +
            '<a href="https://tanzil.net/trans/" target="_blank" rel="noopener">tanzil.net/trans</a>، ' +
            'وهو مصدرها الأصلي وشروط استخدامه تخصّ الاستخدام غير التجاري</li>' +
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
        '<h2>وضع صفحة المصحف</h2>' +
        '<p>العرض المتصل مرتّب على هيئة صفحة مطبوعة: نص متصل مضبوط الطرفين، وعلامات نهاية الآيات، ' +
        'وإطار الصفحة، وشريط اسم السورة. وحدود الصفحات هي تقسيم مصحف المدينة الحقيقي (٦٠٤ صفحات)، ' +
        'مأخوذ من واجهة Quran.com.</p>' +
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
        '<p style="font-size:12.5px"><a href="https://commons.wikimedia.org/wiki/File:Azan.ogg" target="_blank" rel="noopener">ملف المصدر الثاني على كومنز</a></p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>صدقة جارية</h2>' +
        '<p>هذا التطبيق صدقة جارية عن <strong>محمد محمود عبد العال محمد</strong> — ' +
        'مجاني بالكامل، بلا إعلانات ولا تبرعات ولا مقابل.</p>' +
        '<p>نسأل الله أن ينفع به، وأن يجعله صدقة جارية له ولمن قرأ فيه.</p>' +
        '<p style="color:var(--ink-faint);font-size:12.5px;margin-top:12px">الإصدار ١٫٠ · بناء ' + BUILD + ' · ' +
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
    var rm = reciterMeta(state.reciter);
    el.plSub.textContent = state.audioFailed
      ? (navigator.onLine === false
        ? 'التلاوة تحتاج اتصالًا — القراءة تعمل'
        : 'تعذّر تحميل التلاوة — تحقّق من الاتصال')
      : (rm && rm.g === 'o'
        ? esc(rm.name) + ' · التلاوة ' + rm.riwayah + ' والنص حفص'
        : ar(p.a) + ' من ' + ar(surah(p.s).verses.length));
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
    if (lastPaint.a === a && lastPaint.w === wi) return;
    if (lastPaint.a > 0) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-a="' + lastPaint.a + '"]'), function (n) {
        n.classList.remove('hl-ayah');
        Array.prototype.forEach.call(n.querySelectorAll('.w.hl'), function (w) { w.classList.remove('hl'); });
      });
    }
    var frags = document.querySelectorAll('[data-a="' + a + '"]');
    Array.prototype.forEach.call(frags, function (n) {
      n.classList.remove('hl-ayah');
      Array.prototype.forEach.call(n.querySelectorAll('.w.hl'), function (w) { w.classList.remove('hl'); });
    });
    if (wi === null) {
      Array.prototype.forEach.call(frags, function (n) { n.classList.add('hl-ayah'); });
    } else {
      var want = wi + 1;   // the data numbers the ayah's words from 1
      for (var i = 0; i < frags.length; i++) {
        var f = frags[i];
        var w0 = parseInt(f.getAttribute('data-w0') || '1', 10);
        var nodes = f.querySelectorAll('.w');
        if (want >= w0 && want < w0 + nodes.length) {
          nodes[want - w0].classList.add('hl');
          break;
        }
      }
    }
    lastPaint = { a: a, w: wi };
  }

  function clearHighlight() {
    Array.prototype.forEach.call(document.querySelectorAll('.hl-ayah'), function (n) { n.classList.remove('hl-ayah'); });
    Array.prototype.forEach.call(document.querySelectorAll('.w.hl'), function (n) { n.classList.remove('hl'); });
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
    if (p.a !== cur) { p.a = cur; store.set('last', { s: p.s, a: cur }); markPlaying(cur); updatePlayer(); }
    if (state.mode === 'mushaf' && state.view === 'read' && !el.audio.paused) {
      var want = pageOfVerse(p.s, cur);
      if (want && state.page && want !== state.page) {
        state.page = want;
        state.pageSurah = p.s;
        store.set('page', want);
        if (location.hash !== '#/page/' + want) { try { history.replaceState(null, '', '#/page/' + want); } catch (e) {} }
        lastPaint = { a: -1, w: -2 };
        renderRead();
        paintAyah(cur, wi);   // light the ayah on the page we just turned to
        return;
      }
    }
    paintAyah(cur, wi);
  }

  function playAyah(s, a) {
    var su = surah(s);
    if (a < 1) a = 1;
    if (a > su.verses.length) a = su.verses.length;
    var sameSurah = state.playing && state.playing.s === s && el.audio.getAttribute('src') === surahAudioUrl(s);
    state.playing = { s: s, a: a };
    store.set('last', { s: s, a: a });
    state.hlOff = false;
    state.audioFailed = false;
    if (!sameSurah) {
      clearHighlight();
      lastPaint = { a: -1, w: -2 };
      el.audio.src = surahAudioUrl(s);
    }
    loadTimings(s, function (t) {
      if (!state.playing || state.playing.s !== s) return;
      var st = ayahStart(t, state.playing.a);
      if (st != null && el.audio.getAttribute('src') === surahAudioUrl(s)) {
        el.audio.currentTime = st / 1000;
      }
      if (!t) {
        el.plSub.textContent = navigator.onLine === false
          ? 'لا تلاوة ولا تظليل بلا اتصال'
          : 'التلاوة تعمل — التوقيت غير متاح';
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
    var note = document.getElementById('pl-rep-note');
    if (note) note.textContent = REPEAT_NOTE[state.repeat] || '';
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
    if (r === 'one') return p.s;
    if (r === 'shuffle') {
      if (!state.shufBag.length) {
        var bag = [], i, j, k, t;
        for (i = 1; i <= 114; i++) bag.push(i);
        for (j = bag.length - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); t = bag[j]; bag[j] = bag[k]; bag[k] = t; }
        if (bag[0] === p.s && bag.length > 1) { t = bag[0]; bag[0] = bag[1]; bag[1] = t; }
        state.shufBag = bag;
      }
      return state.shufBag.shift();
    }
    if (r === 'all') return p.s % 114 + 1;
    return null;   // off: the surah ends and the player stops
  }

  // the next surah is chosen once, when a surah starts, so the audio can be
  // fetched in the background and the change is not heard as a wait
  function planNext() {
    var p = state.playing;
    state.nextUp = p ? nextSurahNumber(p) : null;
    if (state.nextUp && state.pre) {
      try { state.pre.src = surahAudioUrl(state.nextUp); state.pre.load(); } catch (e) {}
    }
  }

  function playSurahNext(s) {
    state.playing = { s: s, a: 1 };
    store.set('last', { s: s, a: 1 });
    state.hlOff = false;
    state.audioFailed = false;
    clearHighlight();
    lastPaint = { a: -1, w: -2 };
    el.audio.src = surahAudioUrl(s);
    loadTimings(s, function () {});
    var pr = el.audio.play();
    if (pr && pr.catch) pr.catch(function () { setPlayingIcon(false); });
    if (state.view === 'read') {
      state.s = s;
      if (state.mode === 'mushaf') {
        var pg = pageOfVerse(s, 1);
        if (pg) {
          state.page = pg;
          state.pageSurah = s;
          store.set('page', pg);
          if (location.hash !== '#/page/' + pg) { try { history.replaceState(null, '', '#/page/' + pg); } catch (e) {} }
        }
      }
      renderRead();
    }
    updatePlayer();
    setMediaSession({ s: s, a: 1 });
    planNext();
  }

  el.audio.addEventListener('ended', function () {
    var p = state.playing;
    if (!p) return;
    var next = (state.nextUp != null) ? state.nextUp : nextSurahNumber(p);
    if (next == null) { stopPlayback(); return; }
    playSurahNext(next);
  });
  el.audio.addEventListener('play', function () { setPlayingIcon(true); });
  el.audio.addEventListener('pause', function () { setPlayingIcon(false); });
  el.audio.addEventListener('timeupdate', function () {
    var d = el.audio.duration;
    if (d && isFinite(d)) el.progress.style.width = (el.audio.currentTime / d * 100).toFixed(1) + '%';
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
    el.plSub.textContent = navigator.onLine === false
      ? 'التلاوة تحتاج اتصالًا — القراءة تعمل'
      : 'تعذّر تحميل التلاوة — تحقّق من الاتصال';
  });

  el.plToggle.addEventListener('click', function () {
    if (!state.playing) return;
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
      lead: true,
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
    doc.innerHTML = '<div class="loading">جارٍ تحميل التفسير…</div>';
    tafsirText(id, s, a)
      .then(function (t) {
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
    transData(id, s, a)
      .then(function (d) {
        var t = d.text;
        var ed = d.edition || {};
        var lang = ed.language || 'en';
        doc.innerHTML = '<div class="doc-body trans" dir="auto" lang="' + esc(lang) + '">' + esc(t) + '</div>' +
          '<div class="doc-credit">' + esc(ed.name || '') + ' · ' + esc(LANG_AR[lang] || lang) + '</div>';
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
      '<p class="hint ed-note">كل ترجمة باسم صاحبها؛ وبعضها من مدارس مختلفة، فانظر اسم المترجم قبل الاختيار.</p>' +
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
    'id.jalalayn', 'ru.kuliev-alsaadi', 'ba.mehanovic',
    'fa.ansarian', 'fa.ayati', 'fa.bahrampour', 'fa.fooladvand', 'fa.gharaati',
    'fa.ghomshei', 'fa.khorramdel', 'fa.khorramshahi', 'fa.makarem', 'fa.moezzi',
    'fa.mojtabavi', 'fa.sadeqi', 'fa.safavi', 'tg.ayati',
    'ur.jawadi', 'ur.najafi', 'en.qarai',
    'tr.yuksel',
    'ur.kanzuliman', 'en.ahmedraza',
    'ur.qadri'
  ];

  function getEditions() {
    if (state.editions) return Promise.resolve(state.editions);
    return cachedJSON('https://api.alquran.cloud/v1/edition?format=text&type=translation', 'editions')
      .then(function (d) {
        state.editions = (d.data || []).filter(function (e) {
          return e.language !== 'ar' && EDITION_BLOCK.indexOf(e.identifier) < 0;
        });
        return state.editions;
      });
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

  function khatmaState() {
    if (state.khatma === null) state.khatma = store.get('khatma', null) || false;
    return state.khatma || null;
  }

  function khatmaSave(k) {
    state.khatma = k || false;
    store.set('khatma', k || null);
  }

  function khatmaPerDay(k) { return PAGES_TOTAL / k.days; }

  function khatmaDayNo(k) { return daysBetween(k.start, todayISO()) + 1; }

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
    if (!k) {
      html += '<div class="card"><div class="card-head">اختر مدة الختمة</div>' +
        '<p class="hint">يقسّم التطبيق المصحف كله (٦٠٤ صفحات) على المدة التي تختارها، ويعطيك كل يوم صفحة البداية التي تقف عندها. ' +
        'لا حساب ولا مزامنة: الورد محفوظ على جهازك وحده.</p>' +
        [30, 60, 90, 180].map(function (d) {
          return '<button class="radio-row" type="button" data-act="kh-start" data-days="' + d + '">' +
            '<span class="tick">' + ICON.bookmark + '</span>' +
            '<span>ختمة في ' + ar(d) + ' يومًا · ' + ar(Math.ceil(PAGES_TOTAL / d)) + ' صفحة كل يوم</span></button>';
        }).join('') + '</div>';
    } else {
      var per = khatmaPerDay(k);
      var dayNo = Math.max(1, khatmaDayNo(k));
      var from = Math.max(1, Math.min(PAGES_TOTAL, k.page));
      // where the plan says he should be by the end of today
      var onPlan = Math.min(PAGES_TOTAL, Math.floor(dayNo * per));
      var behindBy = onPlan - from + 1;
      var to = from > onPlan ? Math.min(PAGES_TOTAL, Math.floor(from + per - 1)) : onPlan;
      var pct = Math.round(((from - 1) / PAGES_TOTAL) * 100);
      var finished = k.page > PAGES_TOTAL;
      var today = todayISO();
      var already = k.lastDone === today;
      var catchingUp = !finished && behindBy > Math.ceil(per) + 1;
      var done = finished;
      html += '<div class="card"><div class="card-head">ورد اليوم</div>' +
        '<div class="row"><span>يوم ' + ar(Math.max(1, dayNo)) + ' من ' + ar(k.days) + '</span>' +
        '<span class="row-sub">' + pct + '٪ من المصحف</span></div>' +
        (done
          ? '<p class="hint">أتممت المصحف. تقبّل الله. يمكنك بدء ختمة جديدة من الأسفل.</p>'
          : '<div class="row"><span>الصفحات</span><span class="row-sub">' + ar(from) + ' – ' + ar(to) +
              (catchingUp ? ' · تشمل ما فات' : '') + '</span></div>' +
            (catchingUp
              ? '<p class="hint">فاتك ' + ar(Math.max(0, behindBy - 1)) + ' صفحة عن الجدول، فالورد اليوم أطول ليصل بك إلى موضع اليوم.</p>'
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
        '<button class="link-btn" type="button" data-act="kh-reset">إعادة ضبط الختمة</button></div>';
    }
    el.view.className = '';
    el.view.innerHTML = html;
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

  function searchQuran(query, limit) {
    var q = normSearch(query);
    if (q.length < 2) return [];
    var qw = q.split(' ');
    var idx = buildSearchIndex();
    var out = [];
    for (var i = 0; i < idx.length; i++) {
      var w = idx[i].w, j, k;
      if (!w.length) continue;
      var ok = false;
      if (qw.length === 1) {
        for (j = 0; j < w.length; j++) { if (wordHit(qw[0], w[j])) { ok = true; break; } }
      } else {
        for (j = 0; j + qw.length <= w.length && !ok; j++) {
          ok = true;
          for (k = 0; k < qw.length; k++) { if (!wordHit(qw[k], w[j + k])) { ok = false; break; } }
        }
        if (!ok) {
          ok = true;
          for (k = 0; k < qw.length; k++) {
            var found = false;
            for (j = 0; j < w.length; j++) { if (wordHit(qw[k], w[j])) { found = true; break; } }
            if (!found) { ok = false; break; }
          }
        }
      }
      if (!ok) continue;
      out.push(idx[i]);
      if (out.length >= limit) break;
    }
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

  function searchOut(q) {
    if (normSearch(q).length < 2) {
      return '<div class="empty">اكتب حرفين على الأقل. البحث يتجاهل التشكيل وصور الألف، ' +
        'فتجد «الرحمن» بكتابة «الرحمن» أو «الرحمان» أو «رحمن».</div>';
    }
    var res = searchQuran(q, 80);
    if (!res.length) return '<div class="empty">لا آية بهذه الكلمة. جرّب جذرًا أقصر منها.</div>';
    var qw = normSearch(q).split(' ');
    var html = '<div class="sres-count">' + ar(res.length) +
      (res.length >= 80 ? ' آية، وأول ٨٠ منها هنا' : ' آية') + '</div><ul class="sres">';
    res.forEach(function (r) {
      var su = surah(r.s);
      html += '<li><button class="sres-row" type="button" data-act="go" data-to="#/read/' + r.s + '/a' + r.a + '">' +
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
      '<input id="sq" type="search" inputmode="search" placeholder="ابحث في نص القرآن" value="' +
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
    if (!state.searchQuery) q.focus();
    window.scrollTo(0, 0);
  }

  /* ---------------- routing ---------------- */

  function go(hash) {
    if (location.hash === hash) { route(); return; }
    location.hash = hash;
  }

  function route() {
    var internal = internalNav; internalNav = false;
    stopCompass();
    if (prayerTick) { clearInterval(prayerTick); prayerTick = null; }
    var h = location.hash.replace(/^#/, '') || '/surahs';
    var parts = h.split('/').filter(Boolean);

    if (parts[0] === 'read' && parts[1]) {
      var s = parseInt(parts[1], 10);
      if (s >= 1 && s <= 114) {
        var jump = parts[2] === 'a' && parts[3] ? parseInt(parts[3], 10) : 0;
        state.s = s;
        if (!jump && !internal) { state.page = null; state.pageSurah = null; }   // a link to a surah opens its first page; restoring the saved place keeps it
        renderRead(jump);
        return;
      }
    }
    if (parts[0] === 'page' && parts[1]) {
      var pn = parseInt(parts[1], 10);
      if (pn >= 1 && pn <= 604) {
        state.mode = 'mushaf'; store.set('mode', 'mushaf');
        if (!state.s) state.s = 1;
        state.page = pn;
        state.pageSurah = null;   // renderRead sets the surah from the page itself
        store.set('page', pn);
        renderRead();
        return;
      }
    }
    if (parts[0] === 'listen') { renderListen(); return; }
    if (parts[0] === 'prayer') { renderPrayer(); return; }
    if (parts[0] === 'qibla') { renderQibla(); return; }
    if (parts[0] === 'settings') { renderSettings(); return; }
    if (parts[0] === 'index') { renderIndex(); return; }
    if (parts[0] === 'search') { renderSearch(); return; }
    if (parts[0] === 'khatma') { renderKhatma(); return; }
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
    if (parts[0] === 'sira') {
      if (parts[1] === 'about') { renderSiraAbout(); return; }
      if (parts[1] === 'append') { renderSiraAppendix(); return; }
      if (parts[1]) { var sn = parseInt(parts[1], 10); if (sn >= 1) { renderSiraChapter(sn); return; } }
      renderSira(); return;
    }
    if (parts[0] === 'tajweed-key') { renderTajweedKey(); return; }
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
    // an address that matches nothing falls back to the index, and the address says so
    if (location.hash && location.hash !== '#/index') {
      try { history.replaceState(null, '', '#/index'); } catch (e) {}
    }
    renderSurahs();
  }

  /* ---------------- global events ---------------- */

  el.view.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) {
      var ayah = e.target.closest('.ayah');
      if (ayah && state.view === 'read') {
        if (ayah.dataset.s) state.s = +ayah.dataset.s;
        openSheet(+ayah.dataset.a);
      }
      return;
    }
    var act = t.dataset.act;

    if (handleNewAction(act, t)) return;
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
    } else if (act === 'sira-open-list') {
      go('#/sira');
    } else if (act === 'sira-open') {
      go('#/sira/' + t.dataset.n);
    } else if (act === 'sira-about') {
      go('#/sira/about');
    } else if (act === 'sira-append') {
      go('#/sira/append');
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
        el.audio.src = surahAudioUrl(p.s);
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
    } else if (act === 'kh-start') {
      khatmaSave({ days: +t.dataset.days, start: todayISO(), page: 1, lastDone: null });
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

  window.addEventListener('resize', function () {
    if (state.view === 'read' && state.mode === 'mushaf') {
      var pgw = el.view.clientWidth || 340;
      document.documentElement.style.setProperty('--pgw', pgw + 'px');
      fitPage();
    }
  });

  /* ---------------- boot ---------------- */

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (state.view === 'about') renderAbout();
  });

  function boot(data) {
    state.data = data;
    if (!location.hash) {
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
        try { history.replaceState(null, '', hh); } catch (e) { location.hash = hh; }
      }
    }
    applyTheme();
    applyFontSize();
    route();
    renderRepeat();
    updatePlayer();
    startAdhanWatch();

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
    fetch('data/quran.json')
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
    { id: 'diyanet', name: 'ديانة تركيا (Diyanet)', fajr: 18, isha: 17,
      tamkin: { fajr: 0, sunrise: -7, dhuhr: 3, asr: 4, maghrib: 7, isha: 0 },
      note: 'مطابق لتقويم ديانة المنشور، باحتياطاته في الشروق والظهر والعصر والمغرب؛ وقد تختلف دقيقة أو دقيقتين عن مسجدك.' },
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
    if (h > 0) return ar(h) + ' ساعة و' + ar(m) + ' دقيقة';
    if (m > 0) return ar(m) + ' دقيقة و' + ar(s) + ' ثانية';
    return ar(s) + ' ثانية';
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
      '<div class="pn-time">' + fmtTime(target) + (np.tomorrow ? ' (غداً)' : '') + '</div>' +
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
      '<span class="card-meta">اضغط الصلاة لتشغيل تنبيهها أو إسكاته</span></div>' +
      '<div class="adh-toggles">' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; }).map(function (p) {
        var on = adhanEnabled(p.id);
        return '<button class="adh-toggle' + (on ? ' on' : '') + '" type="button" data-act="' +
          (on ? 'adhan-off' : 'adhan-on') + '" data-p="' + p.id + '" aria-pressed="' + on + '">' +
          p.name + '</button>';
      }).join('') + '</div>' +
      '<div class="row"><span>المؤذن</span><span class="seg">' +
        MUEZZINS.map(function (m) {
          return '<button type="button" data-act="muezzin" data-v="' + m.id + '" aria-pressed="' +
            (state.adhanMuezzin === m.id) + '">' + esc(m.name) + '</button>';
        }).join('') + '</span></div>' +
      '<button class="link-btn" type="button" data-act="test-adhan">تجربة صوت الأذان</button>' +
      '<p class="hint">التنبيه يعمل والتطبيق مفتوح أو مثبَّت ويعمل في الخلفية. إغلاق التطبيق يوقف الصوت في المتصفح، ' +
      'لأن المتصفحات تمنع الصوت في الخلفية؛ الأذان الذي يرنّ والجهاز مغلق يحتاج نسخة التطبيق من المتجر.</p>' +
      '<button class="link-btn" type="button" data-act="go" data-to="#/settings">إعدادات الموقع والحساب والتنبيهات</button></div>';

    html += '<div class="card"><div class="card-head">جدول الشهر</div>' +
      '<div class="month-wrap"><table class="month"><thead><tr><th>اليوم</th>' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; })
        .map(function (p) { return '<th>' + p.name + '</th>'; }).join('') +
      '</tr></thead><tbody>' + monthRows(loc) + '</tbody></table></div></div>';

    el.view.innerHTML = html;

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
      '<p class="hint">القبلة من موقعك هي ' + ar(bearing.toFixed(0)) + '° عن الشمال، والمسافة إلى الكعبة نحو ' +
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
      'إذا كان هاتفك يدعم البوصلة فسيدور السهم تلقائياً مع حركتك.</p>' +
      '<div class="card"><div class="card-head">الموقع المستخدم</div>' +
        '<p class="hint">' + esc(loc.label) + ' · ' + loc.lat.toFixed(3) + '، ' + loc.lng.toFixed(3) + '</p>' +
        '<button class="link-btn" type="button" data-act="gps">استخدام موقعي الحالي</button>' +
        '<button class="link-btn" type="button" data-act="city">اختيار مدينة يدوياً</button>' +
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
    if (typeof caches === 'undefined') { box.innerHTML = '<p class="hint">هذا المتصفح لا يخزّن نصاً على الجهاز.</p>'; return; }
    caches.open(TEXT_CACHE).then(function (c) {
      return c.keys().then(function (reqs) {
        var groups = {};
        var total = 0;
        return reqs.reduce(function (p, req) {
          return p.then(function () {
            var key = decodeURIComponent(req.url.split('/__text/')[1] || '');
            var parts = key.split('-');
            var kind = parts[0] === 'surah' ? parts[1] : parts[0];
            var id = parts[0] === 'surah' ? parts[2] : parts[1];
            var gk = kind + '-' + id;
            if (!groups[gk]) groups[gk] = { kind: kind, id: id, n: 0, bytes: 0 };
            return c.match(req).then(function (res) { return res ? res.clone().blob() : null; })
              .then(function (b) {
                var sz = b ? b.size : 0;
                groups[gk].n++;
                groups[gk].bytes += sz;
                total += sz;
              }).catch(function () {});
          });
        }, Promise.resolve()).then(function () {
          var keys = Object.keys(groups);
          if (!keys.length) {
            box.innerHTML = '<p class="hint">لا شيء محفوظ بعد. الترجمة والتفسير يُخزَّنان تلقائياً عند أول قراءة، وتبقى أسبوعاً ثم تُحذف.</p>';
            return;
          }
          var out = '';
          keys.sort().forEach(function (k) {
            var g = groups[k];
            var label = g.kind === 'tafsir' ? 'تفسير' : 'ترجمة';
            var name = g.id;
            if (g.kind === 'tafsir') {
              var tf = TAFSIRS.filter(function (x) { return String(x.id) === String(g.id); })[0];
              if (tf) name = tf.name;
            } else {
              var ed = (state.editions || []).filter(function (x) { return x.identifier === g.id; })[0];
              if (ed) name = (LANG_AR[ed.language] || ed.language) + ' — ' + ed.name;
            }
            out += '<div class="row"><span>' + label + ' · ' + esc(name) + '</span>' +
              '<span class="row-sub">' + ar(g.n) + ' سورة · ' + fmtSize(g.bytes) + '</span></div>';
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
      '<span class="row-sub">' + loc.lat.toFixed(3) + '، ' + loc.lng.toFixed(3) + '</span></div>' +
      '<button class="link-btn" type="button" data-act="gps">استخدام موقعي الحالي</button>' +
      '<button class="link-btn" type="button" data-act="city">اختيار مدينة يدوياً</button></div>';

    html += '<div class="card"><div class="card-head">طريقة حساب المواقيت</div>' +
      METHODS.map(function (m) {
        return '<button class="radio-row" type="button" role="radio" aria-checked="' + (m.id === state.method) +
          '" data-act="method" data-id="' + m.id + '"><span class="tick">' + ICON.tick + '</span>' +
          '<span>' + esc(m.name) + '</span></button>';
      }).join('') +
      '<p class="hint" style="margin-top:8px">الافتراضي ديانة تركيا لأنك في إسطنبول، وهي الجهة الرسمية هناك. ' + esc((METHODS.filter(function (m) { return m.id === state.method; })[0] || {}).note || '') + '</p></div>';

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
          'الأذان في الخلفية دائماً يحتاج نسخة المتجر.') +
      '</p></div>';

    html += '<div class="card"><div class="card-head">القراءة</div>' +
      '<div class="row"><span>وضع القراءة</span><span class="seg">' +
        '<button type="button" data-act="mode" data-v="mushaf" aria-pressed="' + (state.mode === 'mushaf') + '">صفحة مصحف</button>' +
        '<button type="button" data-act="mode" data-v="verses" aria-pressed="' + (state.mode === 'verses') + '">آية آية</button>' +
      '</span></div>' +
      '<div class="row"><span>تلوين التجويد</span><span class="seg">' +
        '<button type="button" data-act="tajweed-on" aria-pressed="' + state.tajweed + '">مُلوّن</button>' +
        '<button type="button" data-act="tajweed-off" aria-pressed="' + (!state.tajweed) + '">عادي</button>' +
      '</span></div>' +
      '<button class="link-btn" type="button" data-act="go" data-to="#/tajweed-key">مفتاح ألوان التجويد</button>' +
      '<div class="row"><span>حجم خط المصحف</span><span class="seg">' +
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
      'لأن ذلك يحتاج حساباً وتتبّعاً، وقد وعدناك بلا حساب ولا تتبع. يمكنك تصديرها في ملف واستعادتها.</p>' +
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
        alert('تمت الاستعادة: ' + state.marks.length + ' علامة.');
        renderSettings();
      } catch (err) {
        alert('الملف غير صالح.');
      }
    };
    reader.readAsText(file);
  }

  /* ---------- tajweed ---------- */

  function loadTafkhim(then) {
    if (state.tfData) { if (then) then(); return; }
    var p = window.__TAFKHIM__
      ? Promise.resolve(window.__TAFKHIM__)
      : fetch('data/tafkhim.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.tfData = d; if (then) then(); })
      .catch(function () { state.tfData = null; });
  }

  function loadTajweed(then) {
    if (state.tjData) { if (then) then(); return; }
    var p = window.__TAJWEED__
      ? Promise.resolve(window.__TAJWEED__)
      : fetch('data/tajweed.json').then(function (r) { return r.json(); });
    p.then(function (d) {
      state.tjData = d;
      if (then) then();
    }).catch(function () { state.tjData = null; });
  }

  // Conventional teaching-mushaf palette. Keyed by the rule classes the source
  // carries, so the colours follow the printed scheme rather than the API's.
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
    qalaqah: ['qalqalah', 0]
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
     layout published through the Quran.com API, so the 15 printed lines are
     reproduced instead of re-wrapped by the browser. */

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
      : fetch('data/mushaf.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.mushaf = d; if (then) then(); })
      .catch(function () { state.mushaf = null; });
  }

  // Ornaments drawn once as SVG symbols and reused: the rosette medallion,
  // the arabesque border tile and the surah-band cartouche. Same shapes on
  // every page, no per-line redrawing.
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

  function medallion(n) {
    return '<span class="m-end" aria-hidden="true">' +
      '<svg viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '<b>' + ar(n) + '</b></span>';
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
      var segs = state.tjData.verses[s + ':' + a];
      if (segs) {
        var stripped = text.replace(/ /g, '');
        var arr = new Array(stripped.length), i = 0;
        segs.forEach(function (seg) {
          var meta = state.tjData.classes[seg[0]];
          var style = meta && meta.name ? CLASS_STYLE[meta.name] : null;
          for (var k = 0; k < seg[1].length; k++) {
            var ch = seg[1][k];
            if (ch === ' ') continue;
            if (i < arr.length && stripped[i] === ch) { arr[i] = style ? style[0] : null; i++; }
          }
        });
        if (i === stripped.length) cls = arr;
      }
    }
    var out = [], g = 0, off = 0;   // g: char index with spaces removed; off: index in the verse text
    toks.forEach(function (tok) {
      var html = '', buf = '', cur = null;
      for (var j = 0; j < tok.length; j++, g++) {
        var c = cls ? (cls[g] || '') : '';
        var tf = flags.charAt(off + j) === '1';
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

  function fitPage() {
    var box = document.querySelector('.m-lines');
    if (!box) return;
    box.style.fontSize = '';
    var cur = parseFloat(getComputedStyle(box).fontSize) || 18;
    for (var it = 0; it < 7; it++) {
      var ratio = 0;
      Array.prototype.forEach.call(box.querySelectorAll('.m-ln'), function (l) {
        if (l.scrollWidth > l.clientWidth + 1) ratio = Math.max(ratio, l.scrollWidth / l.clientWidth);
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
          if (l.scrollWidth > l.clientWidth + 1) over++;
        });
        if (over) { box.style.fontSize = cur + 'px'; break; }
        cur = cur * 1.06;
      }
    }
  }

  function pageHTML(pn) {
    var m = state.mushaf || {}, page = m[pn];
    if (!page) return '<div class="empty">لا توجد هذه الصفحة.</div>';
    var startSurah = null, firstSurah = null;
    page.l.forEach(function (l) {
      if (l && typeof l[0] === 'string') { if (l[0] === 's' && !startSurah) startSurah = l[1]; }
      else if (l && l.length && !firstSurah) firstSurah = l[0][0];
    });
    var shown = surah(startSurah || firstSurah);
    var html = pageDefs() + '<div class="m-page"><div class="m-frame">' +
      '<svg class="m-bord" aria-hidden="true" focusable="false" preserveAspectRatio="none">' +
        '<rect x="0" y="0" width="100%" height="100%" fill="url(#m-arab)"/>' +
      '</svg>' +
      '<svg class="m-corner m-corner-tl" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-tr" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-bl" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-br" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '</div><div class="m-inner">';
    html += '<div class="m-top">' +
      '<span class="m-cart">الجزء ' + (JUZ_AR[page.j] || ar(page.j)) + '</span>' +
      '<span class="m-cart">سورة ' + esc(shown.name) + ' ' + ar(shown.n) + '</span></div>';
    // the print's two opening pages carry fewer lines and spread them over the
    // whole page; a page that is genuinely sparse does the same here
    var filled = page.l.filter(function (l) { return !!l; }).length;
    var lines = filled <= 11 ? page.l.filter(function (l) { return !!l; }) : page.l;
    html += '<div class="m-lines' + (filled <= 11 ? ' m-sparse' : '') + '">';
    var seen = {};
    lines.forEach(function (line) {
      if (!line) { html += '<div class="m-ln"></div>'; return; }
      if (typeof line[0] === 'string') {
        if (line[0] === 's') {
          var sb = surah(line[1]);
          html += '<div class="m-ln m-band">' +
            '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
            '<span class="m-rnd">' + ar(sb.verses.length) + ' آية</span>' +
            '<span class="m-carte">سُورَةُ ' + esc(sb.name) + '</span>' +
            '<span class="m-word">' + esc(sb.type) + '</span>' +
            '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
            '</div>';
        } else {
          html += '<div class="m-ln m-bas">' + BASMALA + '</div>';
        }
        return;
      }
      var parts = [], lineSurah = line[0][0];
      line.forEach(function (run) {
        var vs = run[0], va = run[1], w0 = run[2], w1 = run[3];
        var ex = m._x && m._x[vs + ':' + va];
        var words = ex ? ex.map(esc) : verseWords(vs, va);
        var id = seen[vs + ':' + va] ? '' : ' id="a' + va + '"';
        seen[vs + ':' + va] = 1;
        parts.push('<span class="ayah ayah-inline vwrap"' + id + ' data-s="' + vs + '" data-a="' + va + '" data-w0="' + w0 + '">');
        for (var i = w0; i <= w1 && i <= words.length; i++) {
          parts.push('<span class="w">' + words[i - 1] + '</span>');
        }
        parts.push('</span>');
        if (w1 >= words.length) parts.push(medallion(va));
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
    var pn = (state.page || 1) + d;
    if (!m[pn]) return;
    state.page = pn;
    state.pageSurah = state.s;
    store.set('page', pn);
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
      : fetch('data/hisn.json').then(function (r) { return r.json(); });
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
    var html = pageDefs() + '<div class="idx adh">' +
      '<div class="lib-grid">' +
        libTile('#/qisas', 'قصص القرآن', 'بألفاظ المصحف نفسه') +
        libTile('#/intro', 'التعريف بالإسلام', 'لمن يسأل أول مرة') +
        libTile('#/answers', 'أسئلة وأجوبة', 'بلا مواربة') +
        libTile('#/sira', 'السيرة النبوية', 'من المولد إلى الوفاة') +
        libTile('#/hisn', 'حصن المسلم', 'أذكار الكتاب والسنة، مع التخريج والدرجة', true) +
        '<a class="lib-tile wide" style="text-decoration:none;color:inherit"' +
          ' href="https://www.youtube.com/channel/UCijSEIUA72pyzSNOf_lx5ng"' +
          ' target="_blank" rel="noopener noreferrer">' +
          '<span class="lt-t">خواطر الشعراوي</span>' +
          '<span class="lt-s">الحلقات من القناة الرسمية على يوتيوب</span></a>' +
      '</div>' +
      '<p class="adh-note">الحلقات تُشاهد من القناة الرسمية لفضيلة الشيخ محمد متولي الشعراوي على يوتيوب. ' +
      'التسجيلات ملكٌ لورثة الشيخ ولجهة الإنتاج، وليست ملكًا لنا، فلا ننسخها ولا نستضيفها.</p>';
    html += '<div class="idx-band">' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '<span class="m-rnd">' + ar(list.length) + (list.length >= 3 && list.length <= 10 ? ' أذكار' : ' ذكر') + '</span>' +
      '<span class="m-carte">الأذكار</span>' +
      '<span class="m-word">' + (set === 'm' ? 'صباح' : 'مساء') + '</span>' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '</div>';
    html += '<div class="adh-seg">' +
      '<button type="button" data-act="adh-set" data-v="m" aria-pressed="' + (set === 'm') + '">الصباح</button>' +
      '<button type="button" data-act="adh-set" data-v="e" aria-pressed="' + (set === 'e') + '">المساء</button>' +
      '</div>';
    list.forEach(function (it) {
      var left = adhLeft(counts, set, it);
      var txt = (set === 'e' && it.evening) ? it.evening : it.text;
      html += '<div class="adh-card' + (left <= 0 ? ' is-done' : '') + '">' +
        '<div class="adh-text">' + esc(txt) + '</div>' +
        '<div class="adh-foot">' +
          '<button class="adh-count" type="button" data-act="adh-count" data-id="' + it.id + '"' +
            ' aria-label="عدّ التكرار">' + (left > 0 ? ar(left) : '✓') + '</button>' +
          '<div class="adh-src">' + esc(it.ref) + ' · ' + esc(it.grade) + '</div>' +
        '</div>' +
      '</div>';
    });
    html += '<div class="adh-note">الأذكار من «حصن المسلم» للإمام سعيد بن علي بن وهف القحطاني، ' +
      'ونص كل ذكر وتخريجه من الحديث المذكور تحته.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    window.scrollTo(0, 0);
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
  function libQuotes(c, srcLabel) {
    if (!(c.q_ref || c.h_ref)) {
      return (c.h ? '<div class="lib-h">«' + esc(c.h) + '»</div>' : '') +
             (c.q ? '<div class="lib-q">' + esc(c.q) + '</div>' : '') +
             (c.ref ? '<div class="lib-ref">' + esc(c.ref) + '</div>' : '');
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
      '<input id="hq" type="search" inputmode="search" placeholder="ابحث في أبواب حصن المسلم" value="' +
      esc(state.hisnQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="hisn-list">' + hisnRows(state.hisnQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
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
    return out || '<li><div class="empty">لا يوجد باب بهذا الاسم</div></li>';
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
      '</div>';
    c.d.forEach(function (x, k) {
      var body = esc(x.x).replace(/\*/g, '<span class="fn-mark">*</span>');
      html += '<div class="hisn-card">' +
        '<div class="hisn-text' + (x.v ? ' is-vocalised' : '') + '">' + body + '</div>' +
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
      '<input id="sq" type="search" inputmode="search" placeholder="ابحث في أحداث السيرة" value="' +
      esc(state.siraQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="sira-list">' + siraRows(state.siraQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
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
    return out || '<li><div class="empty">لا يوجد حدث بهذا الاسم</div></li>';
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

  function renderIndex() {
    state.view = 'index';
    setTab('surahs');
    if (!state.mushaf) {
      loadMushaf(function () { if (state.view === 'index') renderIndex(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الفهرس…</div>';
      return;
    }
    var pages = surahStartPages();
    var tab = state.idxTab === 'juz' ? 'juz' : 'surahs';
    setTopbar({
      title: tab === 'juz' ? 'فهرس الأجزاء' : 'فهرس السور',
      sub: tab === 'juz' ? 'ثلاثون جزءاً · اضغط جزءاً لتفتح أول صفحة فيه'
        : 'مائة وأربع عشرة سورة · اضغط سورةً لتفتح صفحتها',
      lead: true,
      actions: [
        { label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } },
        { label: 'بحث في القرآن', icon: ICON.search, onClick: function () { go('#/search'); } }
      ]
    });
    var html = pageDefs() + '<div class="idx">';
    html += '<div class="idx-band">' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '<span class="m-rnd">' + (tab === 'juz' ? '٣٠ جزءاً' : '١١٤ سورة') + '</span>' +
      '<span class="m-carte">' + (tab === 'juz' ? 'فهرس الأجزاء' : 'فهرس السور') + '</span>' +
      '<span class="m-rnd">٦٠٤ صفحة</span>' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '</div>';
    html += '<div class="seg" role="group" aria-label="فهرس" style="margin:0 0 12px">' +
      '<button type="button" data-act="idxtab" data-v="surahs" aria-pressed="' +
        (tab === 'surahs') + '" style="flex:1">السور</button>' +
      '<button type="button" data-act="idxtab" data-v="juz" aria-pressed="' +
        (tab === 'juz') + '" style="flex:1">الأجزاء</button>' +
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
    window.scrollTo(0, 0);
  }

  function renderMushaf(s, jumpTo) {
    var keepS = s;
    if (state.tajweed && !state.tjData) {
      loadTajweed(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
    }
    if (!state.pages) loadPages(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
    if (!state.tfData) {
      loadTafkhim(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
    }
    if (!state.mushaf) {
      loadMushaf(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الصفحة…</div>';
      return;
    }
    if (jumpTo || !state.page || (state.pageSurah !== null && state.pageSurah !== s)) {
      var pg = pageOfVerse(s, jumpTo || 1);
      if (pg) state.page = pg;
      state.pageSurah = s;
      store.set('page', state.page);
    }
    el.view.className = 'reading page-mode' + (state.tajweed ? ' tj-on' : '');
    el.view.innerHTML = legendStrip() +
      pageHTML(state.page) +
      '<div class="m-page-nav">' +
        '<button type="button" data-act="pnext">الصفحة التالية ›</button>' +
        '<span class="pnum">' + ar(state.page) + ' / ' + ar(604) + '</span>' +
        '<button type="button" data-act="pprev">‹ الصفحة السابقة</button>' +
      '</div>';
    var pgw = el.view.clientWidth || 340;
    document.documentElement.style.setProperty('--pgw', pgw + 'px');
    fitPage();
    if (jumpTo) {
      requestAnimationFrame(function () {
        var node = document.getElementById('a' + jumpTo);
        if (node) node.scrollIntoView({ block: 'center' });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  // each word is its own span so the recitation can light it; the spans carry
  // no styling of their own, so the page looks exactly as it did before.
  function verseHTML(s, a) {
    var text = surah(s).verses[a - 1];
    var segs = (state.tajweed && state.tjData) ? state.tjData.verses[s + ':' + a] : null;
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
    { family: 'lazim', name: 'مدّ لازم', count: '٦ حركات',
      text: 'حرف مدّ بعده سكون لازم أو حرف مشدّد. يُمدّ ستّ حركات.' },
    { family: 'wajib', name: 'مدّ واجب', count: '٤ أو ٥ حركات',
      text: 'حرف مدّ بعده همزة في الكلمة نفسها. يُمدّ أربع أو خمس حركات.' },
    { family: 'jais', name: 'مدّ جائز', count: '٢ أو ٤ أو ٦ حركات',
      text: 'حرف مدّ بعده همزة في كلمة أخرى، أو سكون عارض. يجوز فيه الوجهان.' },
    { family: 'tabii', name: 'مدّ طبيعي', count: 'حركتان',
      text: 'حرف المدّ بلا همز ولا سكون بعده. يُمدّ حركتين فقط.' },
    { family: 'ikhfa', name: 'إخفاء وغُنّة', count: 'حركتان',
      text: 'النون الساكنة أو التنوين عند حروف الإخفاء، والنون والميم المشدّدتان. غنّة بمقدار حركتين.' },
    { family: 'idgham', name: 'إدغام، وما لا يُلفظ', count: 'حركتان مع الغنّة',
      text: 'إدخال حرف في حرف. مع حروف (ينمو) تبقى غنّة حركتين، ومع اللام والراء يُدغم بلا غنّة. ' +
        'وفي هذا الرمادي نفسه همزة الوصل ولام (ال) الشمسية وحروف تُكتب ولا تُنطق في الوصل.' },
    { family: 'tafkhim', name: 'تفخيم', count: 'بلا عدد',
      text: 'كل حرف يُنطق مفخّماً: حروف الاستعلاء السبعة (خص ضغط قظ) دائماً، ' +
        'والراء بحسب حركتها وما قبلها، واللام في لفظ الجلالة بعد الفتح أو الضم. ' +
        'اللون على الحرف نفسه، وحيث اجتمع حكم آخر مع التفخيم بقي لون الحكم الآخر كما في المصحف المطبوع.' },
    { family: 'qalqalah', name: 'قلقلة', count: 'بلا عدد',
      text: 'اضطراب الحرف عند سكونه في حروف (قطب جد). تُنطق مقلقلة ولا تُمدّ بمقدار.' }
  ];

  // the condensed strip that sits under the page, in his mushaf's order
  var TJ_STRIP = [
    ['lazim', 'لازم ٦'], ['wajib', 'واجب ٤-٥'], ['jais', 'جائز ٢-٤-٦'], ['tabii', 'طبيعي ٢'],
    ['ikhfa', 'إخفاء ٢'], ['idgham', 'إدغام'], ['tafkhim', 'تفخيم'], ['qalqalah', 'قلقلة']
  ];

  function legendStrip() {
    if (!state.tajweed) return '';
    return '<button class="legend-strip" type="button" data-act="go" data-to="#/tajweed-key" aria-label="مفتاح الألوان">' +
      TJ_STRIP.map(function (x) {
        return '<span class="strip-item"><span class="chip f-' + x[0] + (x[2] ? ' pending' : '') + '"></span>' + x[1] + '</span>';
      }).join('') + '</button>';
  }

  function renderTajweedKey() {
    state.view = 'tajweed-key';
    setTab('settings');
    setTopbar({ title: 'مفتاح الألوان', sub: 'التجويد كما في المصحف المعلّم', lead: true, actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }] });
    el.view.className = '';

    var html = '<p class="hint">كل لون حكم من أحكام التجويد. الأعداد لا تظهر إلا هنا في المفتاح: ' +
      'مقدار المدّ أو الغنّة بالحركات. أما صفحة القراءة فخالية من الأرقام، ' +
      'واللون وحده يدلّ على الحكم حتى تبقى الصفحة هادئة كالمصحف.</p>';
    html += '<div class="legend">';
    TJ_KEY.forEach(function (k) {
      html += '<div class="legend-row">' +
        '<span class="chip f-' + k.family + (k.pending ? ' pending' : '') + '"></span>' +
        '<span class="legend-name">' + k.name + '</span>' +
        '<span class="legend-count' + (k.count === 'بلا عدد' ? ' none' : '') + '">' + k.count + '</span>' +
        '</div>' +
        '<p class="legend-note">' + k.text + '</p>';
    });
    html += '</div>';
    html += '<div class="card"><div class="card-head">من أين يأتي التلوين</div>' +
      '<p class="hint">حدود الأحكام من وسم التجويد في واجهة Quran.com، والنص نفسه هو نص تنزيل المُدقّق. ' +
      'الآيات التي لم يتوافق فيها الوسمان تُعرض بلا تلوين بدل أن تُلوَّن خطأً.</p></div>';
    el.view.innerHTML = html;
  }

  /* ---------- shared actions for the new screens ---------- */

  function handleNewAction(act, t) {
    if (act === 'go') { go(t.dataset.to); return true; }
    if (act === 'idxtab') { state.idxTab = t.dataset.v; renderIndex(); return true; }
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
    if (act === 'pnext') { turnPage(1); return true; }
    if (act === 'pprev') { turnPage(-1); return true; }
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
      var p = t.dataset.p;
      state.adhan[p] = { on: act === 'adhan-on', sound: state.adhanSound };
      store.set('adhan', state.adhan);
      if (state.view === 'prayer') renderPrayer(); else renderSettings();
      return true;
    }
    if (act === 'sound') {
      state.adhanSound = t.dataset.v;
/* ============================================================
   المصحف — app
   Quran text: Tanzil Project (tanzil.net), Uthmani script.
   Audio: mp3quran.net, one file per surah. Word timings: Voltaro Studio, CC-BY 4.0.
   No ads, no tracking, no accounts, no network calls except audio.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); };
  var pad3 = function (n) { return String(n).padStart(3, '0'); };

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
    { id: 'Abdurrahmaan_As-Sudais_192kbps', slug: 'sudais', folder: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/', name: 'عبد الرحمن السديس', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdullah_Matroud_128kbps', slug: 'abdullah-matrood', folder: 'https://cdn.mp3quran.net/audio/abdullah-matrood/r1/', name: 'عبد الله المطرود', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps', slug: 'juhani', folder: 'https://cdn.mp3quran.net/audio/abdullah-juhani/r1/', name: 'عبد الله عواد الجهني', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'Muhsin_Al_Qasim_192kbps', slug: 'abdulmohsen-qasim', folder: 'https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/', name: 'محسن القاسم', riwayah: 'حفص عن عاصم', g: 'm' },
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
    { id: 'asim-luhaidan-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/asim-luhaidan/r1/', name: 'عاصم اللحیدان', riwayah: 'حفص عن عاصم', g: 'm' },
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
    { id: 'ahmad-deeban-r2', slug: null, folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r2/', name: 'أحمد ديبان — شعبة  عن عاصم', riwayah: 'شعبة  عن عاصم', g: 'o' },
    { id: 'ahmad-deeban-r1', slug: 'ahmad-deeban', folder: 'https://cdn.mp3quran.net/audio/ahmad-deeban/r1/', name: 'أحمد ديبان', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'abdullah-kamel-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/abdullah-kamel/r1/', name: 'عبدالله كامل', riwayah: 'حفص عن عاصم', g: 'm' },
    { id: 'peshawa-kurdi-r1', slug: 'peshawa-kurdi', folder: 'https://cdn.mp3quran.net/audio/peshawa-kurdi/r1/', name: 'بيشه وا قادر الكردي', riwayah: 'حفص عن عاصم', g: 'm' },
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
    { id: 'saber-abdulhakam-r4', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r4/', name: 'صابر عبدالحكم — الدوري عن أبي عمرو -التوسط-', riwayah: 'الدوري عن أبي عمرو -التوسط-', g: 'o' },
    { id: 'saber-abdulhakam-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/saber-abdulhakam/r3/', name: 'صابر عبدالحكم — قالون عن نافع -بالقصر مع السكون-', riwayah: 'قالون عن نافع -بالقصر مع السكون-', g: 'o' },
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
    { id: 'ali-hudhaifi-r3', slug: null, folder: 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r3/', name: 'علي بن عبدالرحمن الحذيفي — شعبة  عن عاصم', riwayah: 'شعبة  عن عاصم', g: 'o' },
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
    { id: 'yasser-mazrouei-r1', slug: null, folder: 'https://cdn.mp3quran.net/audio/yasser-mazrouei/r1/', name: 'ياسر المزروعي  — قراءة يعقوب الحضرمي بروايتي رويس وروح', riwayah: 'قراءة يعقوب الحضرمي بروايتي رويس وروح', g: 'o' },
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
  ];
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
    zh: 'الصينية', az: 'الأذرية', bn: 'البنغالية', cs: 'التشيكية', hi: 'الهندية', ml: 'الماليالامية',
    bs: 'البوسنية', dv: 'الديفهية', fr: 'الفرنسية', ha: 'الهوسا', it: 'الإيطالية', ja: 'اليابانية',
    ko: 'الكورية', ku: 'الكردية', no: 'النرويجية', pl: 'البولندية', pt: 'البرتغالية', ro: 'الرومانية',
    sd: 'السندية', so: 'الصومالية', sv: 'السويدية', sw: 'السواحيلية', ta: 'التاميلية', tg: 'الطاجيكية',
    th: 'التايلاندية', tt: 'التترية', ug: 'الأويغورية', uz: 'الأوزبكية', bg: 'البلغارية', ms: 'الماليزية',
    si: 'السنهالية', ba: 'الباشكيرية', my: 'البورمية', am: 'الأمهرية', ber: 'الأمازيغية', ps: 'البشتونية',
    ce: 'الشيشانية'
  };

  var BUILD = 'v38.2';   // shown in About so a device can be told which build it is running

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
    fontSize: store.get('fontSize', 1),
    theme: store.get('theme', 'light'),
    marks: store.get('marks', []),
    query: '',
    tafsir: store.get('tafsir', 14),
    trans: store.get('trans', 'en.sahih'),
    editions: null,
    mode: store.get('mode', 'mushaf'),
    pages: null,
    tajweed: store.get('tajweed', false),
    tfData: null,
    timings: {},
    tjData: null,
    mushaf: null,
    page: store.get('page', null),
    hisn: null,
    hisnQuery: '',
    searchQuery: '',
    khatma: null,       // {days, start, page, lastDone} or null
    repeat: (function () { var r = store.get('repeat', 'off'); return ['off', 'one', 'all', 'shuffle'].indexOf(r) >= 0 ? r : 'off'; })(),
    shufBag: [],
    nextUp: null,
    pageSurah: null,
    method: store.get('method', 'diyanet'),
    location: store.get('location', null),
    adhanSound: store.get('adhanSound', 'chime'),
    adhanMuezzin: store.get('adhanMuezzin', 'mecca'),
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
  };

  /* ---------------- chrome ---------------- */

  function setTopbar(opts) {
    Array.prototype.forEach.call(el.topbar.querySelectorAll('.tb-lead'), function (n) {
      n.parentNode.removeChild(n);
    });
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
    // in a right-to-left screen the back control belongs before the title,
    // on the right; opts.lead moves the first action there
    if (opts.lead && el.tbActions.firstChild) {
      var first = el.tbActions.querySelector('[aria-label="رجوع"]') || el.tbActions.firstChild;
      first.classList.add('tb-lead');
      el.topbar.insertBefore(first, el.topbar.firstChild);
    }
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
        '<span class="surah-meta">' + s.type + ' · ' + ar(s.verses.length) + ' ' + ayahWord(s.verses.length) + '</span></span>' +
        '</button></li>';
    });
    if (!out) out = '<li><div class="empty">لا توجد سورة بهذا الاسم</div></li>';
    return out;
  }

  function renderRead(jumpTo) {
    state.view = 'read';
    lastPaint = { a: -1, w: -2 };   // the DOM is rebuilt below, so nothing is painted any more
    setTab('surahs');
    if (state.mode === 'mushaf' && state.mushaf && state.page) {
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
      var hd = hpn ? state.mushaf[hpn] : null;
      if (hd) {
        var hs = [];
        hd.l.forEach(function (ln) {
          if (!ln) return;
          ln.forEach(function (r) {
            if (!r || !r.length) return;
            var sn = typeof r[0] === 'number' ? r[0] : (r[0] === 's' || r[0] === 'b') ? r[1] : null;
            if (sn && hs.indexOf(sn) < 0) hs.push(sn);
          });
        });
        if (hs.length) {
          headTitle = hs.length > 1
            ? 'سورة ' + surah(hs[0]).name + ' +' + ar(hs.length - 1)
            : 'سورة ' + surah(hs[0]).name;
          headSub = 'صفحة ' + ar(hpn) + ' · الجزء ' + ar(hd.j || 1);
          state.s = hs[0];          // play, tafsir and bookmarks follow the page on screen
          state.pageSurah = hs[0];
        }
      }
    }
    setTopbar({
      title: headTitle,
      sub: headSub,
      actions: [
        { label: 'فهرس السور', icon: ICON.list, onClick: function () { go('#/index'); } },
        {
          label: 'وضع العرض', icon: ICON.book, onClick: function () {
            state.mode = state.mode === 'mushaf' ? 'verses' : 'mushaf';
            store.set('mode', state.mode);
            renderRead();
          }
        },
        {
          label: 'تلوين التجويد', icon: ICON.compass, onClick: function () {
            state.tajweed = !state.tajweed;
            store.set('tajweed', state.tajweed);
            if (state.tajweed) loadTajweed(function () { if (state.view === 'read' && state.s === s) renderRead(); });
            else renderRead();
          }
        },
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

    if (state.mode === 'mushaf') {
      renderMushaf(s, jumpTo);
      return;
    }

    var html = legendStrip();
    if (su.basmala) {
      html += '<div class="basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
    }
    html += '<div class="verses" id="verses">';
    su.verses.forEach(function (t, i) {
      html += verseHTML(s, i + 1);
    });
    html += '</div><div class="surah-end">' + (s < 114
      ? 'انتهت سورة ' + esc(su.name) + ' · التالية: ' + esc(surah(s + 1).name)
      : 'انتهت سورة ' + esc(su.name)) + '</div>';

    el.view.className = 'reading' + (state.tajweed ? ' tj-on' : '');
    el.view.innerHTML = html;

    if (state.tajweed && !state.tjData) {
      loadTajweed(function () {
        if (state.view === 'read' && state.s === s) {
          var keep = window.scrollY;
          renderRead();
          requestAnimationFrame(function () { window.scrollTo(0, keep); });
        }
      });
    }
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
    setTopbar({ title: 'الاستماع', sub: ar(RECITERS.length) + ' تسجيلًا · اختر القارئ ثم السورة' });
    el.view.className = '';

    var html = '<div class="section-label">التكرار</div><div class="seg" role="group" aria-label="التكرار">';
    [['off', 'مغلق'], ['one', 'تكرار السورة'], ['all', 'تكرار المصحف'], ['shuffle', 'عشوائي']].forEach(function (o) {
      html += '<button type="button" data-act="repeat" data-v="' + o[0] + '" aria-pressed="' +
        (state.repeat === o[0]) + '">' + o[1] + '</button>';
    });
    html += '</div><p class="hint" id="repeat-hint">التكرار: أعِد السورة نفسها، أو شغّل المصحف كله بالترتيب، أو استمع عشوائيًا.</p>' +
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
      '<div id="rc-groups">';
    [['m', 'حفص مرتل'], ['j', 'حفص مجوّد'], ['o', 'روايات أخرى']].forEach(function (grp) {
      var rows = RECITERS.filter(function (r) { return (r.g || 'o') === grp[0]; });
      if (!rows.length) return;
      html += '<div class="rc-group"><div class="rc-head"><span>' + grp[1] + '</span>' +
        '<span class="rc-n">' + ar(rows.length) + '</span></div><ul class="reciter-list">';
      rows.forEach(function (r) {
        html += '<li><button class="reciter-row" type="button" role="radio" aria-checked="' +
          (r.id === state.reciter) + '" data-act="reciter" data-id="' + r.id + '" data-name="' + esc(normAr(r.name)) + '">' +
          '<span class="tick">' + ICON.tick + '</span><span class="rc-txt">' +
          '<span class="rc-name">' + esc(r.name) +
            (r.slug ? '<span class="rc-badge">تلوين الكلمات</span>' : '') + '</span>' +
          (grp[0] === 'o' ? '<span class="rc-sub">النص المعروض برواية حفص · التلاوة: ' + esc(r.riwayah) + '</span>' : '') +
          '</span></button></li>';
      });
      html += '</ul></div>';
    });
    html += '</div><p class="hint" id="rc-empty" hidden>لا قارئ بهذا الاسم.</p>' +
      '<div class="section-label">ابدأ الاستماع من سورة</div>' +
      '<p class="hint">يبدأ التشغيل من أول آية في السورة، ثم يكمل وحده حتى نهايتها. ' +
      'للتشغيل من آية معيّنة، افتح السورة واضغط على الآية. ' +
      'أثناء التلاوة يُضاء موضع الكلمة المقروءة، ويُضاء الآية كاملة حين لا يكون التوقيت دقيقًا.</p>' +
      '<div class="chips">';
    state.data.surahs.forEach(function (s) {
      html += '<button class="chip" type="button" data-act="playsurah" data-s="' + s.n + '">' +
        '<span class="n">' + ar(s.n) + '</span><span>' + esc(s.name) + '</span></button>';
    });
    html += '</div>';
    el.view.innerHTML = html;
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
        '<div class="mark-head">سورة ' + esc(su.name) + ' · الآية ' + ar(m.a) + '</div>' +
        '<div class="mark-text">' + esc(su.verses[m.a - 1]) + '</div></button>' +
        '<button class="icon-btn" type="button" aria-label="إزالة العلامة" data-act="unmark" data-s="' +
        m.s + '" data-a="' + m.a + '">' + ICON.bookmarkOn + '</button></div>';
    });
    el.view.innerHTML = html;
  }

  function renderAbout() {
    state.view = 'about';
    setTab('settings');
    setTopbar({ title: 'عن التطبيق' });
    el.view.className = '';

    el.view.innerHTML =
      '<div class="about-card privacy-note">' +
        '<h2>مجاني، بلا إعلانات، بلا تتبع</h2>' +
        '<p>لا إعلانات، ولا تحليلات، ولا حساب، ولا نجمع أي بيانات عنك. ' +
        'آخر موضع قراءة، والعلامات، واختيار القارئ وحجم الخط تُحفظ على جهازك وحده، ' +
        'ولا تُرسل إلى أي جهة.</p>' +
        '<p>لا يوجد حساب ولا مزامنة سحابية: المزامنة تحتاج حساباً وخادماً وتتبّعاً، وقد وعدناك بلا حساب ولا تتبع. ' +
        'لذلك تُحفظ العلامات على جهازك، ويمكنك تصديرها واستعادتها من الإعدادات.</p>' +
        '<p>الاتصال بالإنترنت يُستخدم للمحتوى وحده: صوت التلاوة من mp3quran.net، ' +
        'والتفسير من Quran.com، والترجمة وقائمة اللغات من AlQuran Cloud، وتوقيتات الكلمات من huggingface.co. ' +
        'ونص القرآن كامل محفوظ داخل التطبيق ويعمل دون إنترنت، وكذلك كل تفسير أو ترجمة فتحتها من قبل، ' +
        'وملف الأذان مضمَّن في التطبيق.</p>' +
        '<p><a class="policy-link" href="privacy.html" target="_blank" rel="noopener">سياسة الخصوصية كاملة</a>' +
        ' · <a class="policy-link" href="terms.html" target="_blank" rel="noopener">شروط الاستخدام</a>' +
        ' · <a class="policy-link" href="sources.html" target="_blank" rel="noopener">المصادر والتحقق</a></p>' +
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
          '<li>الترجمة: AlQuran Cloud، ونص الترجمات من مشروع تنزيل ' +
            '<a href="https://tanzil.net/trans/" target="_blank" rel="noopener">tanzil.net/trans</a>، ' +
            'وهو مصدرها الأصلي وشروط استخدامه تخصّ الاستخدام غير التجاري</li>' +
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
        '<h2>وضع صفحة المصحف</h2>' +
        '<p>العرض المتصل مرتّب على هيئة صفحة مطبوعة: نص متصل مضبوط الطرفين، وعلامات نهاية الآيات، ' +
        'وإطار الصفحة، وشريط اسم السورة. وحدود الصفحات هي تقسيم مصحف المدينة الحقيقي (٦٠٤ صفحات)، ' +
        'مأخوذ من واجهة Quran.com.</p>' +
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
        '<p style="font-size:12.5px"><a href="https://commons.wikimedia.org/wiki/File:Azan.ogg" target="_blank" rel="noopener">ملف المصدر الثاني على كومنز</a></p>' +
      '</div>' +

      '<div class="about-card">' +
        '<h2>صدقة جارية</h2>' +
        '<p>هذا التطبيق صدقة جارية عن <strong>محمد محمود عبد العال محمد</strong> — ' +
        'مجاني بالكامل، بلا إعلانات ولا تبرعات ولا مقابل.</p>' +
        '<p>نسأل الله أن ينفع به، وأن يجعله صدقة جارية له ولمن قرأ فيه.</p>' +
        '<p style="color:var(--ink-faint);font-size:12.5px;margin-top:12px">الإصدار ١٫٠ · بناء ' + BUILD + ' · ' +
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
    var rm = reciterMeta(state.reciter);
    el.plSub.textContent = state.audioFailed
      ? (navigator.onLine === false
        ? 'التلاوة تحتاج اتصالًا — القراءة تعمل'
        : 'تعذّر تحميل التلاوة — تحقّق من الاتصال')
      : (rm && rm.g === 'o'
        ? esc(rm.name) + ' · التلاوة ' + rm.riwayah + ' والنص حفص'
        : ar(p.a) + ' من ' + ar(surah(p.s).verses.length));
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
    if (lastPaint.a === a && lastPaint.w === wi) return;
    if (lastPaint.a > 0) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-a="' + lastPaint.a + '"]'), function (n) {
        n.classList.remove('hl-ayah');
        Array.prototype.forEach.call(n.querySelectorAll('.w.hl'), function (w) { w.classList.remove('hl'); });
      });
    }
    var frags = document.querySelectorAll('[data-a="' + a + '"]');
    Array.prototype.forEach.call(frags, function (n) {
      n.classList.remove('hl-ayah');
      Array.prototype.forEach.call(n.querySelectorAll('.w.hl'), function (w) { w.classList.remove('hl'); });
    });
    if (wi === null) {
      Array.prototype.forEach.call(frags, function (n) { n.classList.add('hl-ayah'); });
    } else {
      var want = wi + 1;   // the data numbers the ayah's words from 1
      for (var i = 0; i < frags.length; i++) {
        var f = frags[i];
        var w0 = parseInt(f.getAttribute('data-w0') || '1', 10);
        var nodes = f.querySelectorAll('.w');
        if (want >= w0 && want < w0 + nodes.length) {
          nodes[want - w0].classList.add('hl');
          break;
        }
      }
    }
    lastPaint = { a: a, w: wi };
  }

  function clearHighlight() {
    Array.prototype.forEach.call(document.querySelectorAll('.hl-ayah'), function (n) { n.classList.remove('hl-ayah'); });
    Array.prototype.forEach.call(document.querySelectorAll('.w.hl'), function (n) { n.classList.remove('hl'); });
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
    if (p.a !== cur) { p.a = cur; store.set('last', { s: p.s, a: cur }); markPlaying(cur); updatePlayer(); }
    if (state.mode === 'mushaf' && state.view === 'read' && !el.audio.paused) {
      var want = pageOfVerse(p.s, cur);
      if (want && state.page && want !== state.page) {
        state.page = want;
        state.pageSurah = p.s;
        store.set('page', want);
        if (location.hash !== '#/page/' + want) { try { history.replaceState(null, '', '#/page/' + want); } catch (e) {} }
        lastPaint = { a: -1, w: -2 };
        renderRead();
        paintAyah(cur, wi);   // light the ayah on the page we just turned to
        return;
      }
    }
    paintAyah(cur, wi);
  }

  function playAyah(s, a) {
    var su = surah(s);
    if (a < 1) a = 1;
    if (a > su.verses.length) a = su.verses.length;
    var sameSurah = state.playing && state.playing.s === s && el.audio.getAttribute('src') === surahAudioUrl(s);
    state.playing = { s: s, a: a };
    store.set('last', { s: s, a: a });
    state.hlOff = false;
    state.audioFailed = false;
    if (!sameSurah) {
      clearHighlight();
      lastPaint = { a: -1, w: -2 };
      el.audio.src = surahAudioUrl(s);
    }
    loadTimings(s, function (t) {
      if (!state.playing || state.playing.s !== s) return;
      var st = ayahStart(t, state.playing.a);
      if (st != null && el.audio.getAttribute('src') === surahAudioUrl(s)) {
        el.audio.currentTime = st / 1000;
      }
      if (!t) {
        el.plSub.textContent = navigator.onLine === false
          ? 'لا تلاوة ولا تظليل بلا اتصال'
          : 'التلاوة تعمل — التوقيت غير متاح';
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
    var note = document.getElementById('pl-rep-note');
    if (note) note.textContent = REPEAT_NOTE[state.repeat] || '';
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
    if (r === 'one') return p.s;
    if (r === 'shuffle') {
      if (!state.shufBag.length) {
        var bag = [], i, j, k, t;
        for (i = 1; i <= 114; i++) bag.push(i);
        for (j = bag.length - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); t = bag[j]; bag[j] = bag[k]; bag[k] = t; }
        if (bag[0] === p.s && bag.length > 1) { t = bag[0]; bag[0] = bag[1]; bag[1] = t; }
        state.shufBag = bag;
      }
      return state.shufBag.shift();
    }
    if (r === 'all') return p.s % 114 + 1;
    return null;   // off: the surah ends and the player stops
  }

  // the next surah is chosen once, when a surah starts, so the audio can be
  // fetched in the background and the change is not heard as a wait
  function planNext() {
    var p = state.playing;
    state.nextUp = p ? nextSurahNumber(p) : null;
    if (state.nextUp && state.pre) {
      try { state.pre.src = surahAudioUrl(state.nextUp); state.pre.load(); } catch (e) {}
    }
  }

  function playSurahNext(s) {
    state.playing = { s: s, a: 1 };
    store.set('last', { s: s, a: 1 });
    state.hlOff = false;
    state.audioFailed = false;
    clearHighlight();
    lastPaint = { a: -1, w: -2 };
    el.audio.src = surahAudioUrl(s);
    loadTimings(s, function () {});
    var pr = el.audio.play();
    if (pr && pr.catch) pr.catch(function () { setPlayingIcon(false); });
    if (state.view === 'read') {
      state.s = s;
      if (state.mode === 'mushaf') {
        var pg = pageOfVerse(s, 1);
        if (pg) {
          state.page = pg;
          state.pageSurah = s;
          store.set('page', pg);
          if (location.hash !== '#/page/' + pg) { try { history.replaceState(null, '', '#/page/' + pg); } catch (e) {} }
        }
      }
      renderRead();
    }
    updatePlayer();
    setMediaSession({ s: s, a: 1 });
    planNext();
  }

  el.audio.addEventListener('ended', function () {
    var p = state.playing;
    if (!p) return;
    var next = (state.nextUp != null) ? state.nextUp : nextSurahNumber(p);
    if (next == null) { stopPlayback(); return; }
    playSurahNext(next);
  });
  el.audio.addEventListener('play', function () { setPlayingIcon(true); });
  el.audio.addEventListener('pause', function () { setPlayingIcon(false); });
  el.audio.addEventListener('timeupdate', function () {
    var d = el.audio.duration;
    if (d && isFinite(d)) el.progress.style.width = (el.audio.currentTime / d * 100).toFixed(1) + '%';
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
    el.plSub.textContent = navigator.onLine === false
      ? 'التلاوة تحتاج اتصالًا — القراءة تعمل'
      : 'تعذّر تحميل التلاوة — تحقّق من الاتصال';
  });

  el.plToggle.addEventListener('click', function () {
    if (!state.playing) return;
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
      lead: true,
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
    doc.innerHTML = '<div class="loading">جارٍ تحميل التفسير…</div>';
    tafsirText(id, s, a)
      .then(function (t) {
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
    transData(id, s, a)
      .then(function (d) {
        var t = d.text;
        var ed = d.edition || {};
        var lang = ed.language || 'en';
        doc.innerHTML = '<div class="doc-body trans" dir="auto" lang="' + esc(lang) + '">' + esc(t) + '</div>' +
          '<div class="doc-credit">' + esc(ed.name || '') + ' · ' + esc(LANG_AR[lang] || lang) + '</div>';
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
      '<p class="hint ed-note">كل ترجمة باسم صاحبها؛ وبعضها من مدارس مختلفة، فانظر اسم المترجم قبل الاختيار.</p>' +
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
    'id.jalalayn', 'ru.kuliev-alsaadi', 'ba.mehanovic',
    'fa.ansarian', 'fa.ayati', 'fa.bahrampour', 'fa.fooladvand', 'fa.gharaati',
    'fa.ghomshei', 'fa.khorramdel', 'fa.khorramshahi', 'fa.makarem', 'fa.moezzi',
    'fa.mojtabavi', 'fa.sadeqi', 'fa.safavi', 'tg.ayati',
    'ur.jawadi', 'ur.najafi', 'en.qarai',
    'tr.yuksel',
    'ur.kanzuliman', 'en.ahmedraza',
    'ur.qadri'
  ];

  function getEditions() {
    if (state.editions) return Promise.resolve(state.editions);
    return cachedJSON('https://api.alquran.cloud/v1/edition?format=text&type=translation', 'editions')
      .then(function (d) {
        state.editions = (d.data || []).filter(function (e) {
          return e.language !== 'ar' && EDITION_BLOCK.indexOf(e.identifier) < 0;
        });
        return state.editions;
      });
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

  function khatmaState() {
    if (state.khatma === null) state.khatma = store.get('khatma', null) || false;
    return state.khatma || null;
  }

  function khatmaSave(k) {
    state.khatma = k || false;
    store.set('khatma', k || null);
  }

  function khatmaPerDay(k) { return PAGES_TOTAL / k.days; }

  function khatmaDayNo(k) { return daysBetween(k.start, todayISO()) + 1; }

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
    if (!k) {
      html += '<div class="card"><div class="card-head">اختر مدة الختمة</div>' +
        '<p class="hint">يقسّم التطبيق المصحف كله (٦٠٤ صفحات) على المدة التي تختارها، ويعطيك كل يوم صفحة البداية التي تقف عندها. ' +
        'لا حساب ولا مزامنة: الورد محفوظ على جهازك وحده.</p>' +
        [30, 60, 90, 180].map(function (d) {
          return '<button class="radio-row" type="button" data-act="kh-start" data-days="' + d + '">' +
            '<span class="tick">' + ICON.bookmark + '</span>' +
            '<span>ختمة في ' + ar(d) + ' يومًا · ' + ar(Math.ceil(PAGES_TOTAL / d)) + ' صفحة كل يوم</span></button>';
        }).join('') + '</div>';
    } else {
      var per = khatmaPerDay(k);
      var dayNo = Math.max(1, khatmaDayNo(k));
      var from = Math.max(1, Math.min(PAGES_TOTAL, k.page));
      // where the plan says he should be by the end of today
      var onPlan = Math.min(PAGES_TOTAL, Math.floor(dayNo * per));
      var behindBy = onPlan - from + 1;
      var to = from > onPlan ? Math.min(PAGES_TOTAL, Math.floor(from + per - 1)) : onPlan;
      var pct = Math.round(((from - 1) / PAGES_TOTAL) * 100);
      var finished = k.page > PAGES_TOTAL;
      var today = todayISO();
      var already = k.lastDone === today;
      var catchingUp = !finished && behindBy > Math.ceil(per) + 1;
      var done = finished;
      html += '<div class="card"><div class="card-head">ورد اليوم</div>' +
        '<div class="row"><span>يوم ' + ar(Math.max(1, dayNo)) + ' من ' + ar(k.days) + '</span>' +
        '<span class="row-sub">' + pct + '٪ من المصحف</span></div>' +
        (done
          ? '<p class="hint">أتممت المصحف. تقبّل الله. يمكنك بدء ختمة جديدة من الأسفل.</p>'
          : '<div class="row"><span>الصفحات</span><span class="row-sub">' + ar(from) + ' – ' + ar(to) +
              (catchingUp ? ' · تشمل ما فات' : '') + '</span></div>' +
            (catchingUp
              ? '<p class="hint">فاتك ' + ar(Math.max(0, behindBy - 1)) + ' صفحة عن الجدول، فالورد اليوم أطول ليصل بك إلى موضع اليوم.</p>'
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
        '<button class="link-btn" type="button" data-act="kh-reset">إعادة ضبط الختمة</button></div>';
    }
    el.view.className = '';
    el.view.innerHTML = html;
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

  function searchQuran(query, limit) {
    var q = normSearch(query);
    if (q.length < 2) return [];
    var qw = q.split(' ');
    var idx = buildSearchIndex();
    var out = [];
    for (var i = 0; i < idx.length; i++) {
      var w = idx[i].w, j, k;
      if (!w.length) continue;
      var ok = false;
      if (qw.length === 1) {
        for (j = 0; j < w.length; j++) { if (wordHit(qw[0], w[j])) { ok = true; break; } }
      } else {
        for (j = 0; j + qw.length <= w.length && !ok; j++) {
          ok = true;
          for (k = 0; k < qw.length; k++) { if (!wordHit(qw[k], w[j + k])) { ok = false; break; } }
        }
        if (!ok) {
          ok = true;
          for (k = 0; k < qw.length; k++) {
            var found = false;
            for (j = 0; j < w.length; j++) { if (wordHit(qw[k], w[j])) { found = true; break; } }
            if (!found) { ok = false; break; }
          }
        }
      }
      if (!ok) continue;
      out.push(idx[i]);
      if (out.length >= limit) break;
    }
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

  function searchOut(q) {
    if (normSearch(q).length < 2) {
      return '<div class="empty">اكتب حرفين على الأقل. البحث يتجاهل التشكيل وصور الألف، ' +
        'فتجد «الرحمن» بكتابة «الرحمن» أو «الرحمان» أو «رحمن».</div>';
    }
    var res = searchQuran(q, 80);
    if (!res.length) return '<div class="empty">لا آية بهذه الكلمة. جرّب جذرًا أقصر منها.</div>';
    var qw = normSearch(q).split(' ');
    var html = '<div class="sres-count">' + ar(res.length) +
      (res.length >= 80 ? ' آية، وأول ٨٠ منها هنا' : ' آية') + '</div><ul class="sres">';
    res.forEach(function (r) {
      var su = surah(r.s);
      html += '<li><button class="sres-row" type="button" data-act="go" data-to="#/read/' + r.s + '/a' + r.a + '">' +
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
      '<input id="sq" type="search" inputmode="search" placeholder="ابحث في نص القرآن" value="' +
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
    if (!state.searchQuery) q.focus();
    window.scrollTo(0, 0);
  }

  /* ---------------- routing ---------------- */

  function go(hash) {
    if (location.hash === hash) { route(); return; }
    location.hash = hash;
  }

  function route() {
    var internal = internalNav; internalNav = false;
    stopCompass();
    if (prayerTick) { clearInterval(prayerTick); prayerTick = null; }
    var h = location.hash.replace(/^#/, '') || '/surahs';
    var parts = h.split('/').filter(Boolean);

    if (parts[0] === 'read' && parts[1]) {
      var s = parseInt(parts[1], 10);
      if (s >= 1 && s <= 114) {
        var jump = parts[2] === 'a' && parts[3] ? parseInt(parts[3], 10) : 0;
        state.s = s;
        if (!jump && !internal) { state.page = null; state.pageSurah = null; }   // a link to a surah opens its first page; restoring the saved place keeps it
        renderRead(jump);
        return;
      }
    }
    if (parts[0] === 'page' && parts[1]) {
      var pn = parseInt(parts[1], 10);
      if (pn >= 1 && pn <= 604) {
        state.mode = 'mushaf'; store.set('mode', 'mushaf');
        if (!state.s) state.s = 1;
        state.page = pn;
        state.pageSurah = null;   // renderRead sets the surah from the page itself
        store.set('page', pn);
        renderRead();
        return;
      }
    }
    if (parts[0] === 'listen') { renderListen(); return; }
    if (parts[0] === 'prayer') { renderPrayer(); return; }
    if (parts[0] === 'qibla') { renderQibla(); return; }
    if (parts[0] === 'settings') { renderSettings(); return; }
    if (parts[0] === 'index') { renderIndex(); return; }
    if (parts[0] === 'search') { renderSearch(); return; }
    if (parts[0] === 'khatma') { renderKhatma(); return; }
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
    if (parts[0] === 'sira') {
      if (parts[1] === 'about') { renderSiraAbout(); return; }
      if (parts[1] === 'append') { renderSiraAppendix(); return; }
      if (parts[1]) { var sn = parseInt(parts[1], 10); if (sn >= 1) { renderSiraChapter(sn); return; } }
      renderSira(); return;
    }
    if (parts[0] === 'tajweed-key') { renderTajweedKey(); return; }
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
    // an address that matches nothing falls back to the index, and the address says so
    if (location.hash && location.hash !== '#/index') {
      try { history.replaceState(null, '', '#/index'); } catch (e) {}
    }
    renderSurahs();
  }

  /* ---------------- global events ---------------- */

  el.view.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) {
      var ayah = e.target.closest('.ayah');
      if (ayah && state.view === 'read') {
        if (ayah.dataset.s) state.s = +ayah.dataset.s;
        openSheet(+ayah.dataset.a);
      }
      return;
    }
    var act = t.dataset.act;

    if (handleNewAction(act, t)) return;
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
    } else if (act === 'sira-open-list') {
      go('#/sira');
    } else if (act === 'sira-open') {
      go('#/sira/' + t.dataset.n);
    } else if (act === 'sira-about') {
      go('#/sira/about');
    } else if (act === 'sira-append') {
      go('#/sira/append');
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
        el.audio.src = surahAudioUrl(p.s);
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
    } else if (act === 'kh-start') {
      khatmaSave({ days: +t.dataset.days, start: todayISO(), page: 1, lastDone: null });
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

  window.addEventListener('resize', function () {
    if (state.view === 'read' && state.mode === 'mushaf') {
      var pgw = el.view.clientWidth || 340;
      document.documentElement.style.setProperty('--pgw', pgw + 'px');
      fitPage();
    }
  });

  /* ---------------- boot ---------------- */

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (state.view === 'about') renderAbout();
  });

  function boot(data) {
    state.data = data;
    if (!location.hash) {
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
        try { history.replaceState(null, '', hh); } catch (e) { location.hash = hh; }
      }
    }
    applyTheme();
    applyFontSize();
    route();
    renderRepeat();
    updatePlayer();
    startAdhanWatch();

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
    fetch('data/quran.json')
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
    { id: 'diyanet', name: 'ديانة تركيا (Diyanet)', fajr: 18, isha: 17,
      tamkin: { fajr: 0, sunrise: -7, dhuhr: 3, asr: 4, maghrib: 7, isha: 0 },
      note: 'مطابق لتقويم ديانة المنشور، باحتياطاته في الشروق والظهر والعصر والمغرب؛ وقد تختلف دقيقة أو دقيقتين عن مسجدك.' },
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
    if (h > 0) return ar(h) + ' ساعة و' + ar(m) + ' دقيقة';
    if (m > 0) return ar(m) + ' دقيقة و' + ar(s) + ' ثانية';
    return ar(s) + ' ثانية';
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
      '<div class="pn-time">' + fmtTime(target) + (np.tomorrow ? ' (غداً)' : '') + '</div>' +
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
      '<span class="card-meta">اضغط الصلاة لتشغيل تنبيهها أو إسكاته</span></div>' +
      '<div class="adh-toggles">' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; }).map(function (p) {
        var on = adhanEnabled(p.id);
        return '<button class="adh-toggle' + (on ? ' on' : '') + '" type="button" data-act="' +
          (on ? 'adhan-off' : 'adhan-on') + '" data-p="' + p.id + '" aria-pressed="' + on + '">' +
          p.name + '</button>';
      }).join('') + '</div>' +
      '<div class="row"><span>المؤذن</span><span class="seg">' +
        MUEZZINS.map(function (m) {
          return '<button type="button" data-act="muezzin" data-v="' + m.id + '" aria-pressed="' +
            (state.adhanMuezzin === m.id) + '">' + esc(m.name) + '</button>';
        }).join('') + '</span></div>' +
      '<button class="link-btn" type="button" data-act="test-adhan">تجربة صوت الأذان</button>' +
      '<p class="hint">التنبيه يعمل والتطبيق مفتوح أو مثبَّت ويعمل في الخلفية. إغلاق التطبيق يوقف الصوت في المتصفح، ' +
      'لأن المتصفحات تمنع الصوت في الخلفية؛ الأذان الذي يرنّ والجهاز مغلق يحتاج نسخة التطبيق من المتجر.</p>' +
      '<button class="link-btn" type="button" data-act="go" data-to="#/settings">إعدادات الموقع والحساب والتنبيهات</button></div>';

    html += '<div class="card"><div class="card-head">جدول الشهر</div>' +
      '<div class="month-wrap"><table class="month"><thead><tr><th>اليوم</th>' +
      PRAYER_NAMES.filter(function (p) { return p.id !== 'sunrise'; })
        .map(function (p) { return '<th>' + p.name + '</th>'; }).join('') +
      '</tr></thead><tbody>' + monthRows(loc) + '</tbody></table></div></div>';

    el.view.innerHTML = html;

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
      '<p class="hint">القبلة من موقعك هي ' + ar(bearing.toFixed(0)) + '° عن الشمال، والمسافة إلى الكعبة نحو ' +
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
      'إذا كان هاتفك يدعم البوصلة فسيدور السهم تلقائياً مع حركتك.</p>' +
      '<div class="card"><div class="card-head">الموقع المستخدم</div>' +
        '<p class="hint">' + esc(loc.label) + ' · ' + loc.lat.toFixed(3) + '، ' + loc.lng.toFixed(3) + '</p>' +
        '<button class="link-btn" type="button" data-act="gps">استخدام موقعي الحالي</button>' +
        '<button class="link-btn" type="button" data-act="city">اختيار مدينة يدوياً</button>' +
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
    if (typeof caches === 'undefined') { box.innerHTML = '<p class="hint">هذا المتصفح لا يخزّن نصاً على الجهاز.</p>'; return; }
    caches.open(TEXT_CACHE).then(function (c) {
      return c.keys().then(function (reqs) {
        var groups = {};
        var total = 0;
        return reqs.reduce(function (p, req) {
          return p.then(function () {
            var key = decodeURIComponent(req.url.split('/__text/')[1] || '');
            var parts = key.split('-');
            var kind = parts[0] === 'surah' ? parts[1] : parts[0];
            var id = parts[0] === 'surah' ? parts[2] : parts[1];
            var gk = kind + '-' + id;
            if (!groups[gk]) groups[gk] = { kind: kind, id: id, n: 0, bytes: 0 };
            return c.match(req).then(function (res) { return res ? res.clone().blob() : null; })
              .then(function (b) {
                var sz = b ? b.size : 0;
                groups[gk].n++;
                groups[gk].bytes += sz;
                total += sz;
              }).catch(function () {});
          });
        }, Promise.resolve()).then(function () {
          var keys = Object.keys(groups);
          if (!keys.length) {
            box.innerHTML = '<p class="hint">لا شيء محفوظ بعد. الترجمة والتفسير يُخزَّنان تلقائياً عند أول قراءة، وتبقى أسبوعاً ثم تُحذف.</p>';
            return;
          }
          var out = '';
          keys.sort().forEach(function (k) {
            var g = groups[k];
            var label = g.kind === 'tafsir' ? 'تفسير' : 'ترجمة';
            var name = g.id;
            if (g.kind === 'tafsir') {
              var tf = TAFSIRS.filter(function (x) { return String(x.id) === String(g.id); })[0];
              if (tf) name = tf.name;
            } else {
              var ed = (state.editions || []).filter(function (x) { return x.identifier === g.id; })[0];
              if (ed) name = (LANG_AR[ed.language] || ed.language) + ' — ' + ed.name;
            }
            out += '<div class="row"><span>' + label + ' · ' + esc(name) + '</span>' +
              '<span class="row-sub">' + ar(g.n) + ' سورة · ' + fmtSize(g.bytes) + '</span></div>';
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
      '<span class="row-sub">' + loc.lat.toFixed(3) + '، ' + loc.lng.toFixed(3) + '</span></div>' +
      '<button class="link-btn" type="button" data-act="gps">استخدام موقعي الحالي</button>' +
      '<button class="link-btn" type="button" data-act="city">اختيار مدينة يدوياً</button></div>';

    html += '<div class="card"><div class="card-head">طريقة حساب المواقيت</div>' +
      METHODS.map(function (m) {
        return '<button class="radio-row" type="button" role="radio" aria-checked="' + (m.id === state.method) +
          '" data-act="method" data-id="' + m.id + '"><span class="tick">' + ICON.tick + '</span>' +
          '<span>' + esc(m.name) + '</span></button>';
      }).join('') +
      '<p class="hint" style="margin-top:8px">الافتراضي ديانة تركيا لأنك في إسطنبول، وهي الجهة الرسمية هناك. ' + esc((METHODS.filter(function (m) { return m.id === state.method; })[0] || {}).note || '') + '</p></div>';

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
          'الأذان في الخلفية دائماً يحتاج نسخة المتجر.') +
      '</p></div>';

    html += '<div class="card"><div class="card-head">القراءة</div>' +
      '<div class="row"><span>وضع القراءة</span><span class="seg">' +
        '<button type="button" data-act="mode" data-v="mushaf" aria-pressed="' + (state.mode === 'mushaf') + '">صفحة مصحف</button>' +
        '<button type="button" data-act="mode" data-v="verses" aria-pressed="' + (state.mode === 'verses') + '">آية آية</button>' +
      '</span></div>' +
      '<div class="row"><span>تلوين التجويد</span><span class="seg">' +
        '<button type="button" data-act="tajweed-on" aria-pressed="' + state.tajweed + '">مُلوّن</button>' +
        '<button type="button" data-act="tajweed-off" aria-pressed="' + (!state.tajweed) + '">عادي</button>' +
      '</span></div>' +
      '<button class="link-btn" type="button" data-act="go" data-to="#/tajweed-key">مفتاح ألوان التجويد</button>' +
      '<div class="row"><span>حجم خط المصحف</span><span class="seg">' +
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
      'لأن ذلك يحتاج حساباً وتتبّعاً، وقد وعدناك بلا حساب ولا تتبع. يمكنك تصديرها في ملف واستعادتها.</p>' +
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
        alert('تمت الاستعادة: ' + state.marks.length + ' علامة.');
        renderSettings();
      } catch (err) {
        alert('الملف غير صالح.');
      }
    };
    reader.readAsText(file);
  }

  /* ---------- tajweed ---------- */

  function loadTafkhim(then) {
    if (state.tfData) { if (then) then(); return; }
    var p = window.__TAFKHIM__
      ? Promise.resolve(window.__TAFKHIM__)
      : fetch('data/tafkhim.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.tfData = d; if (then) then(); })
      .catch(function () { state.tfData = null; });
  }

  function loadTajweed(then) {
    if (state.tjData) { if (then) then(); return; }
    var p = window.__TAJWEED__
      ? Promise.resolve(window.__TAJWEED__)
      : fetch('data/tajweed.json').then(function (r) { return r.json(); });
    p.then(function (d) {
      state.tjData = d;
      if (then) then();
    }).catch(function () { state.tjData = null; });
  }

  // Conventional teaching-mushaf palette. Keyed by the rule classes the source
  // carries, so the colours follow the printed scheme rather than the API's.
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
    qalaqah: ['qalqalah', 0]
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
     layout published through the Quran.com API, so the 15 printed lines are
     reproduced instead of re-wrapped by the browser. */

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
      : fetch('data/mushaf.json').then(function (r) { return r.json(); });
    p.then(function (d) { state.mushaf = d; if (then) then(); })
      .catch(function () { state.mushaf = null; });
  }

  // Ornaments drawn once as SVG symbols and reused: the rosette medallion,
  // the arabesque border tile and the surah-band cartouche. Same shapes on
  // every page, no per-line redrawing.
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

  function medallion(n) {
    return '<span class="m-end" aria-hidden="true">' +
      '<svg viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '<b>' + ar(n) + '</b></span>';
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
      var segs = state.tjData.verses[s + ':' + a];
      if (segs) {
        var stripped = text.replace(/ /g, '');
        var arr = new Array(stripped.length), i = 0;
        segs.forEach(function (seg) {
          var meta = state.tjData.classes[seg[0]];
          var style = meta && meta.name ? CLASS_STYLE[meta.name] : null;
          for (var k = 0; k < seg[1].length; k++) {
            var ch = seg[1][k];
            if (ch === ' ') continue;
            if (i < arr.length && stripped[i] === ch) { arr[i] = style ? style[0] : null; i++; }
          }
        });
        if (i === stripped.length) cls = arr;
      }
    }
    var out = [], g = 0, off = 0;   // g: char index with spaces removed; off: index in the verse text
    toks.forEach(function (tok) {
      var html = '', buf = '', cur = null;
      for (var j = 0; j < tok.length; j++, g++) {
        var c = cls ? (cls[g] || '') : '';
        var tf = flags.charAt(off + j) === '1';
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

  function fitPage() {
    var box = document.querySelector('.m-lines');
    if (!box) return;
    box.style.fontSize = '';
    var cur = parseFloat(getComputedStyle(box).fontSize) || 18;
    for (var it = 0; it < 7; it++) {
      var ratio = 0;
      Array.prototype.forEach.call(box.querySelectorAll('.m-ln'), function (l) {
        if (l.scrollWidth > l.clientWidth + 1) ratio = Math.max(ratio, l.scrollWidth / l.clientWidth);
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
          if (l.scrollWidth > l.clientWidth + 1) over++;
        });
        if (over) { box.style.fontSize = cur + 'px'; break; }
        cur = cur * 1.06;
      }
    }
  }

  function pageHTML(pn) {
    var m = state.mushaf || {}, page = m[pn];
    if (!page) return '<div class="empty">لا توجد هذه الصفحة.</div>';
    var startSurah = null, firstSurah = null;
    page.l.forEach(function (l) {
      if (l && typeof l[0] === 'string') { if (l[0] === 's' && !startSurah) startSurah = l[1]; }
      else if (l && l.length && !firstSurah) firstSurah = l[0][0];
    });
    var shown = surah(startSurah || firstSurah);
    var html = pageDefs() + '<div class="m-page"><div class="m-frame">' +
      '<svg class="m-bord" aria-hidden="true" focusable="false" preserveAspectRatio="none">' +
        '<rect x="0" y="0" width="100%" height="100%" fill="url(#m-arab)"/>' +
      '</svg>' +
      '<svg class="m-corner m-corner-tl" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-tr" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-bl" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '<svg class="m-corner m-corner-br" viewBox="0 0 60 60"><use href="#m-corner"/></svg>' +
      '</div><div class="m-inner">';
    html += '<div class="m-top">' +
      '<span class="m-cart">الجزء ' + (JUZ_AR[page.j] || ar(page.j)) + '</span>' +
      '<span class="m-cart">سورة ' + esc(shown.name) + ' ' + ar(shown.n) + '</span></div>';
    // the print's two opening pages carry fewer lines and spread them over the
    // whole page; a page that is genuinely sparse does the same here
    var filled = page.l.filter(function (l) { return !!l; }).length;
    var lines = filled <= 11 ? page.l.filter(function (l) { return !!l; }) : page.l;
    html += '<div class="m-lines' + (filled <= 11 ? ' m-sparse' : '') + '">';
    var seen = {};
    lines.forEach(function (line) {
      if (!line) { html += '<div class="m-ln"></div>'; return; }
      if (typeof line[0] === 'string') {
        if (line[0] === 's') {
          var sb = surah(line[1]);
          html += '<div class="m-ln m-band">' +
            '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
            '<span class="m-rnd">' + ar(sb.verses.length) + ' آية</span>' +
            '<span class="m-carte">سُورَةُ ' + esc(sb.name) + '</span>' +
            '<span class="m-word">' + esc(sb.type) + '</span>' +
            '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
            '</div>';
        } else {
          html += '<div class="m-ln m-bas">' + BASMALA + '</div>';
        }
        return;
      }
      var parts = [], lineSurah = line[0][0];
      line.forEach(function (run) {
        var vs = run[0], va = run[1], w0 = run[2], w1 = run[3];
        var ex = m._x && m._x[vs + ':' + va];
        var words = ex ? ex.map(esc) : verseWords(vs, va);
        var id = seen[vs + ':' + va] ? '' : ' id="a' + va + '"';
        seen[vs + ':' + va] = 1;
        parts.push('<span class="ayah ayah-inline vwrap"' + id + ' data-s="' + vs + '" data-a="' + va + '" data-w0="' + w0 + '">');
        for (var i = w0; i <= w1 && i <= words.length; i++) {
          parts.push('<span class="w">' + words[i - 1] + '</span>');
        }
        parts.push('</span>');
        if (w1 >= words.length) parts.push(medallion(va));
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
    var pn = (state.page || 1) + d;
    if (!m[pn]) return;
    state.page = pn;
    state.pageSurah = state.s;
    store.set('page', pn);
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
      : fetch('data/hisn.json').then(function (r) { return r.json(); });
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
    var html = pageDefs() + '<div class="idx adh">' +
      '<div class="lib-grid">' +
        libTile('#/qisas', 'قصص القرآن', 'بألفاظ المصحف نفسه') +
        libTile('#/intro', 'التعريف بالإسلام', 'لمن يسأل أول مرة') +
        libTile('#/answers', 'أسئلة وأجوبة', 'بلا مواربة') +
        libTile('#/sira', 'السيرة النبوية', 'من المولد إلى الوفاة') +
        libTile('#/hisn', 'حصن المسلم', 'أذكار الكتاب والسنة، مع التخريج والدرجة', true) +
        '<a class="lib-tile wide" style="text-decoration:none;color:inherit"' +
          ' href="https://www.youtube.com/channel/UCijSEIUA72pyzSNOf_lx5ng"' +
          ' target="_blank" rel="noopener noreferrer">' +
          '<span class="lt-t">خواطر الشعراوي</span>' +
          '<span class="lt-s">الحلقات من القناة الرسمية على يوتيوب</span></a>' +
      '</div>' +
      '<p class="adh-note">الحلقات تُشاهد من القناة الرسمية لفضيلة الشيخ محمد متولي الشعراوي على يوتيوب. ' +
      'التسجيلات ملكٌ لورثة الشيخ ولجهة الإنتاج، وليست ملكًا لنا، فلا ننسخها ولا نستضيفها.</p>';
    html += '<div class="idx-band">' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '<span class="m-rnd">' + ar(list.length) + (list.length >= 3 && list.length <= 10 ? ' أذكار' : ' ذكر') + '</span>' +
      '<span class="m-carte">الأذكار</span>' +
      '<span class="m-word">' + (set === 'm' ? 'صباح' : 'مساء') + '</span>' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '</div>';
    html += '<div class="adh-seg">' +
      '<button type="button" data-act="adh-set" data-v="m" aria-pressed="' + (set === 'm') + '">الصباح</button>' +
      '<button type="button" data-act="adh-set" data-v="e" aria-pressed="' + (set === 'e') + '">المساء</button>' +
      '</div>';
    list.forEach(function (it) {
      var left = adhLeft(counts, set, it);
      var txt = (set === 'e' && it.evening) ? it.evening : it.text;
      html += '<div class="adh-card' + (left <= 0 ? ' is-done' : '') + '">' +
        '<div class="adh-text">' + esc(txt) + '</div>' +
        '<div class="adh-foot">' +
          '<button class="adh-count" type="button" data-act="adh-count" data-id="' + it.id + '"' +
            ' aria-label="عدّ التكرار">' + (left > 0 ? ar(left) : '✓') + '</button>' +
          '<div class="adh-src">' + esc(it.ref) + ' · ' + esc(it.grade) + '</div>' +
        '</div>' +
      '</div>';
    });
    html += '<div class="adh-note">الأذكار من «حصن المسلم» للإمام سعيد بن علي بن وهف القحطاني، ' +
      'ونص كل ذكر وتخريجه من الحديث المذكور تحته.</div>';
    html += '</div>';
    el.view.className = 'reading';
    el.view.innerHTML = html;
    window.scrollTo(0, 0);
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
  function libQuotes(c, srcLabel) {
    if (!(c.q_ref || c.h_ref)) {
      return (c.h ? '<div class="lib-h">«' + esc(c.h) + '»</div>' : '') +
             (c.q ? '<div class="lib-q">' + esc(c.q) + '</div>' : '') +
             (c.ref ? '<div class="lib-ref">' + esc(c.ref) + '</div>' : '');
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
      '<input id="hq" type="search" inputmode="search" placeholder="ابحث في أبواب حصن المسلم" value="' +
      esc(state.hisnQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="hisn-list">' + hisnRows(state.hisnQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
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
    return out || '<li><div class="empty">لا يوجد باب بهذا الاسم</div></li>';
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
      '</div>';
    c.d.forEach(function (x, k) {
      var body = esc(x.x).replace(/\*/g, '<span class="fn-mark">*</span>');
      html += '<div class="hisn-card">' +
        '<div class="hisn-text' + (x.v ? ' is-vocalised' : '') + '">' + body + '</div>' +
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
      '<input id="sq" type="search" inputmode="search" placeholder="ابحث في أحداث السيرة" value="' +
      esc(state.siraQuery || '') + '" autocomplete="off"></div>' +
      '<ul class="surah-list hisn-list" id="sira-list">' + siraRows(state.siraQuery) + '</ul>';
    el.view.className = '';
    el.view.innerHTML = html;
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
    return out || '<li><div class="empty">لا يوجد حدث بهذا الاسم</div></li>';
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

  function renderIndex() {
    state.view = 'index';
    setTab('surahs');
    if (!state.mushaf) {
      loadMushaf(function () { if (state.view === 'index') renderIndex(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الفهرس…</div>';
      return;
    }
    var pages = surahStartPages();
    var tab = state.idxTab === 'juz' ? 'juz' : 'surahs';
    setTopbar({
      title: tab === 'juz' ? 'فهرس الأجزاء' : 'فهرس السور',
      sub: tab === 'juz' ? 'ثلاثون جزءاً · اضغط جزءاً لتفتح أول صفحة فيه'
        : 'مائة وأربع عشرة سورة · اضغط سورةً لتفتح صفحتها',
      lead: true,
      actions: [
        { label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } },
        { label: 'بحث في القرآن', icon: ICON.search, onClick: function () { go('#/search'); } }
      ]
    });
    var html = pageDefs() + '<div class="idx">';
    html += '<div class="idx-band">' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '<span class="m-rnd">' + (tab === 'juz' ? '٣٠ جزءاً' : '١١٤ سورة') + '</span>' +
      '<span class="m-carte">' + (tab === 'juz' ? 'فهرس الأجزاء' : 'فهرس السور') + '</span>' +
      '<span class="m-rnd">٦٠٤ صفحة</span>' +
      '<svg class="m-band-rose" viewBox="0 0 40 40"><use href="#m-rose"/></svg>' +
      '</div>';
    html += '<div class="seg" role="group" aria-label="فهرس" style="margin:0 0 12px">' +
      '<button type="button" data-act="idxtab" data-v="surahs" aria-pressed="' +
        (tab === 'surahs') + '" style="flex:1">السور</button>' +
      '<button type="button" data-act="idxtab" data-v="juz" aria-pressed="' +
        (tab === 'juz') + '" style="flex:1">الأجزاء</button>' +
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
    window.scrollTo(0, 0);
  }

  function renderMushaf(s, jumpTo) {
    var keepS = s;
    if (state.tajweed && !state.tjData) {
      loadTajweed(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
    }
    if (!state.pages) loadPages(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
    if (!state.tfData) {
      loadTafkhim(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
    }
    if (!state.mushaf) {
      loadMushaf(function () { if (state.view === 'read' && state.s === keepS) renderRead(); });
      el.view.className = '';
      el.view.innerHTML = '<div class="empty">جارٍ فتح الصفحة…</div>';
      return;
    }
    if (jumpTo || !state.page || (state.pageSurah !== null && state.pageSurah !== s)) {
      var pg = pageOfVerse(s, jumpTo || 1);
      if (pg) state.page = pg;
      state.pageSurah = s;
      store.set('page', state.page);
    }
    el.view.className = 'reading page-mode' + (state.tajweed ? ' tj-on' : '');
    el.view.innerHTML = legendStrip() +
      pageHTML(state.page) +
      '<div class="m-page-nav">' +
        '<button type="button" data-act="pnext">الصفحة التالية ›</button>' +
        '<span class="pnum">' + ar(state.page) + ' / ' + ar(604) + '</span>' +
        '<button type="button" data-act="pprev">‹ الصفحة السابقة</button>' +
      '</div>';
    var pgw = el.view.clientWidth || 340;
    document.documentElement.style.setProperty('--pgw', pgw + 'px');
    fitPage();
    if (jumpTo) {
      requestAnimationFrame(function () {
        var node = document.getElementById('a' + jumpTo);
        if (node) node.scrollIntoView({ block: 'center' });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  // each word is its own span so the recitation can light it; the spans carry
  // no styling of their own, so the page looks exactly as it did before.
  function verseHTML(s, a) {
    var text = surah(s).verses[a - 1];
    var segs = (state.tajweed && state.tjData) ? state.tjData.verses[s + ':' + a] : null;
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
    { family: 'lazim', name: 'مدّ لازم', count: '٦ حركات',
      text: 'حرف مدّ بعده سكون لازم أو حرف مشدّد. يُمدّ ستّ حركات.' },
    { family: 'wajib', name: 'مدّ واجب', count: '٤ أو ٥ حركات',
      text: 'حرف مدّ بعده همزة في الكلمة نفسها. يُمدّ أربع أو خمس حركات.' },
    { family: 'jais', name: 'مدّ جائز', count: '٢ أو ٤ أو ٦ حركات',
      text: 'حرف مدّ بعده همزة في كلمة أخرى، أو سكون عارض. يجوز فيه الوجهان.' },
    { family: 'tabii', name: 'مدّ طبيعي', count: 'حركتان',
      text: 'حرف المدّ بلا همز ولا سكون بعده. يُمدّ حركتين فقط.' },
    { family: 'ikhfa', name: 'إخفاء وغُنّة', count: 'حركتان',
      text: 'النون الساكنة أو التنوين عند حروف الإخفاء، والنون والميم المشدّدتان. غنّة بمقدار حركتين.' },
    { family: 'idgham', name: 'إدغام، وما لا يُلفظ', count: 'حركتان مع الغنّة',
      text: 'إدخال حرف في حرف. مع حروف (ينمو) تبقى غنّة حركتين، ومع اللام والراء يُدغم بلا غنّة. ' +
        'وفي هذا الرمادي نفسه همزة الوصل ولام (ال) الشمسية وحروف تُكتب ولا تُنطق في الوصل.' },
    { family: 'tafkhim', name: 'تفخيم', count: 'بلا عدد',
      text: 'كل حرف يُنطق مفخّماً: حروف الاستعلاء السبعة (خص ضغط قظ) دائماً، ' +
        'والراء بحسب حركتها وما قبلها، واللام في لفظ الجلالة بعد الفتح أو الضم. ' +
        'اللون على الحرف نفسه، وحيث اجتمع حكم آخر مع التفخيم بقي لون الحكم الآخر كما في المصحف المطبوع.' },
    { family: 'qalqalah', name: 'قلقلة', count: 'بلا عدد',
      text: 'اضطراب الحرف عند سكونه في حروف (قطب جد). تُنطق مقلقلة ولا تُمدّ بمقدار.' }
  ];

  // the condensed strip that sits under the page, in his mushaf's order
  var TJ_STRIP = [
    ['lazim', 'لازم ٦'], ['wajib', 'واجب ٤-٥'], ['jais', 'جائز ٢-٤-٦'], ['tabii', 'طبيعي ٢'],
    ['ikhfa', 'إخفاء ٢'], ['idgham', 'إدغام'], ['tafkhim', 'تفخيم'], ['qalqalah', 'قلقلة']
  ];

  function legendStrip() {
    if (!state.tajweed) return '';
    return '<button class="legend-strip" type="button" data-act="go" data-to="#/tajweed-key" aria-label="مفتاح الألوان">' +
      TJ_STRIP.map(function (x) {
        return '<span class="strip-item"><span class="chip f-' + x[0] + (x[2] ? ' pending' : '') + '"></span>' + x[1] + '</span>';
      }).join('') + '</button>';
  }

  function renderTajweedKey() {
    state.view = 'tajweed-key';
    setTab('settings');
    setTopbar({ title: 'مفتاح الألوان', sub: 'التجويد كما في المصحف المعلّم', lead: true, actions: [{ label: 'رجوع', icon: ICON.back, onClick: function () { history.back(); } }] });
    el.view.className = '';

    var html = '<p class="hint">كل لون حكم من أحكام التجويد. الأعداد لا تظهر إلا هنا في المفتاح: ' +
      'مقدار المدّ أو الغنّة بالحركات. أما صفحة القراءة فخالية من الأرقام، ' +
      'واللون وحده يدلّ على الحكم حتى تبقى الصفحة هادئة كالمصحف.</p>';
    html += '<div class="legend">';
    TJ_KEY.forEach(function (k) {
      html += '<div class="legend-row">' +
        '<span class="chip f-' + k.family + (k.pending ? ' pending' : '') + '"></span>' +
        '<span class="legend-name">' + k.name + '</span>' +
        '<span class="legend-count' + (k.count === 'بلا عدد' ? ' none' : '') + '">' + k.count + '</span>' +
        '</div>' +
        '<p class="legend-note">' + k.text + '</p>';
    });
    html += '</div>';
    html += '<div class="card"><div class="card-head">من أين يأتي التلوين</div>' +
      '<p class="hint">حدود الأحكام من وسم التجويد في واجهة Quran.com، والنص نفسه هو نص تنزيل المُدقّق. ' +
      'الآيات التي لم يتوافق فيها الوسمان تُعرض بلا تلوين بدل أن تُلوَّن خطأً.</p></div>';
    el.view.innerHTML = html;
  }

  /* ---------- shared actions for the new screens ---------- */

  function handleNewAction(act, t) {
    if (act === 'go') { go(t.dataset.to); return true; }
    if (act === 'idxtab') { state.idxTab = t.dataset.v; renderIndex(); return true; }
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
    if (act === 'pnext') { turnPage(1); return true; }
    if (act === 'pprev') { turnPage(-1); return true; }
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
    if (act === 'test-adhan') {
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
    if (act === 'tajweed-on') {
      state.tajweed = true; store.set('tajweed', true);
      loadTajweed(function () { renderSettings(); });
      return true;
    }
    if (act === 'tajweed-off') {
      state.tajweed = false; store.set('tajweed', false);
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
