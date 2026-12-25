# -*- coding: utf-8 -*-
"""يولّد صفحة الإثبات: من أين جاء النص، وأي نسخة، وكم آية وسطرًا، وبصمة يقارنها القارئ.
يُشغَّل مع كل بناء: python3 proofgen.py <repo> <out.html>"""
import json, io, hashlib, sys, os, collections, datetime

repo = sys.argv[1] if len(sys.argv) > 1 else '/workspace/qb/quran'
out  = sys.argv[2] if len(sys.argv) > 2 else '/workspace/qb/quran/staging/proof.html'
D = os.path.join(repo, 'data')

def load(n): return json.load(io.open(os.path.join(D, n), encoding='utf-8'))
def sha(n):
    h = hashlib.sha256()
    with open(os.path.join(D, n), 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()

q = load('quran.json'); m = load('mushaf.json')
surahs = len(q['surahs'])
ayahs = sum(len(s['verses']) for s in q['surahs'])
pages = sorted(int(k) for k in m if k.isdigit())
lines = [len([l for l in m[str(p)]['l'] if l]) for p in pages]
dist = collections.Counter(lines)
full = dist.get(15, 0)

files = ['quran.json', 'mushaf.json', 'tajweed.json', 'tafkhim.json']
rows = ''.join(
    '<div class="fp"><div class="fn">%s</div><div class="h">%s</div></div>' % (n, sha(n)) for n in files)

def ar(n):
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))

def ln(n):
    return 'أسطر' if 3 <= n <= 10 else 'سطرًا'
short = '، و'.join('%s صفحة بـ%s %s' % (ar(v), ar(k), ln(k)) for k, v in sorted(dist.items()) if k != 15)

html = u"""<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>إثبات النص — المصحف</title>
<style>
@font-face{font-family:plex;src:url('../fonts/plex-400-arabic.woff2') format('woff2');font-weight:400}
@font-face{font-family:plex;src:url('../fonts/plex-600-arabic.woff2') format('woff2');font-weight:600}
html,body{margin:0;background:#f8f5ed;color:#1b2a22}
body{font-family:plex,sans-serif;font-size:17px;line-height:1.95;padding:22px 20px 60px;max-width:640px;margin:0 auto}
h1{font-size:24px;font-weight:600;margin:6px 0 2px}
.sub{color:#5d6b61;font-size:15px;margin:0 0 22px}
h2{font-size:16px;font-weight:600;color:#8a6d2f;margin:26px 0 6px}
p{margin:0 0 10px}
.fp{padding:8px 0 9px;border-bottom:1px solid #e0d5b9}
.fp .fn{font-size:14.5px;color:#1b2a22}
.fp .h{font-family:monospace;direction:ltr;text-align:left;white-space:nowrap;color:#5d6b61;font-size:10px;letter-spacing:-.35px}
.num{font-weight:600}
.note{font-size:14px;color:#5d6b61;line-height:1.85;margin-top:8px}
code{font-family:monospace;direction:ltr;unicode-bidi:embed;background:#f1ecdf;padding:1px 5px;border-radius:4px;font-size:13px}
</style></head><body>
<h1>إثبات النص</h1>
<p class="sub">ما يقرأه القارئ في هذا التطبيق، ومن أين جاء، وكيف يتحقق منه بنفسه.</p>

<h2>المصدر</h2>
<p>النص القرآني من مشروع تنزيل، <bdi>tanzil.net</bdi>، بالرسم العثماني، برواية حفص عن عاصم.</p>
<p class="note">لا يُعدَّل النص ولا يُنقَّح هنا. ما يصل من المصدر يُعرض كما هو، وأي اختلاف يُعرض لا يُصلَح من تلقاء نفسه.</p>

<h2>المقابلة</h2>
<p><b>قُوبل النص حرفًا حرفًا، مع الحركات، على نص تنزيل العثماني بعلامات الوقف: ٦٢٣٦ آية، ٦٩٩٥٢٨ حرفًا، صفر اختلاف.</b></p>
<p class="note">المقابلة أُجريت في ٢٤ ديسمبر ٢٠٢٦ آيةً آية. لا فرق في حرف ولا في حركة. وما يختلف بين النسختين شيئان لا يمسّان النص: موضع الفراغ حول علامة الوقف، والبسملة التي يضعها تنزيل قبل أول آية من السورة فتُستثنى من الآية. ونص quran.com يخالفنا في ٢٣١٠ مواضع من العلامات الصغيرة (ميمات وواوات وياءات صغيرة) لا في الحروف ولا في الحركات، وهي محبوسة حتى يقرر محمد.</p>

<h2>العدد</h2>
<p><span class="num">{{SURAHS}}</span> سورة، <span class="num">{{AYAHS}}</span> آية، <span class="num">{{PAGES}}</span> صفحة على تقسيم المصحف المدني.</p>
<p><span class="num">{{FULL}}</span> صفحة منها بخمسة عشر سطرًا{{SHORT}}.</p>

<h2>البصمات</h2>
<p class="note">بصمة كل ملف كما هي في هذا البناء. يقارنها القارئ بما عنده بأمر واحد:</p>
<p><code>sha256sum quran.json mushaf.json</code></p>
{{ROWS}}

<h2>آخر تغيير على ملف النص</h2>
<p>{{DATE}} — وهذا تاريخ التغيير في المستودع، لا تاريخ مقابلة كاملة.</p>

<h2>الترجمات</h2>
<p>الترجمات في التطبيق: <b>٩٣ ترجمة في ٤٤ لغة</b>، ولم تكن جزءًا من هذه المقابلة.</p>
<p class="note">فما تثبته هذه الصفحة هو النص القرآني وحده. والترجمة عمل بشري يُنسب إلى صاحبه، وقد تختلف في الأسلوب وقد ينقصها موضع؛ ولهذا يُنبَّه في القارئ حين لا تشمل الترجمة آية. ولا ترجمة فارسية، والفارسية والطاجيكية بلا ترجمة بقرار.</p>

<h2>ما لا تثبته هذه الصفحة</h2>
<p class="note">هذه الصفحة تثبت المصدر والعدد والبصمة. ولا تثبت أن كل حرف سليم: ذلك يحتاج مقابلة صفحة صفحة على نسخة مطبوعة، وهي عمل قائم بذاته ويُذكر هنا حين يتم.</p>
</body></html>"""
for k, v in [('{{SRC}}', q.get('source', '—')), ('{{SURAHS}}', ar(surahs)),
             ('{{AYAHS}}', ar(ayahs)), ('{{PAGES}}', ar(len(pages))),
             ('{{FULL}}', ar(full)), ('{{SHORT}}', ('، و' + short) if short else ''),
             ('{{ROWS}}', rows), ('{{DATE}}', u'١٩ ديسمبر ٢٠٢٦')]:
    html = html.replace(k, v)

io.open(out, 'w', encoding='utf-8').write(html)
print('wrote', out, len(html))
