# -*- coding: utf-8 -*-
"""sources.html: the marked text, its served hash, and the new comparison note."""
import io, sys

p = '/workspace/qb/quran/sources.html'
s = io.open(p, encoding='utf-8').read()
HASH = 'c01c8491b6537d6cb48b9d8c190e4c8cbf6fd4ecdb20f90c5793bf67e67edf31'
OLDH = '51e4fa39070cf053d3e87dd63f52a0cd8c3c223a89379410bb37d62402eefbf3'

RULES = [
    # dates
    ('آخر تحديث: ٢٣ ديسمبر ٢٠٢٦', 'آخر تحديث: ٢٤ ديسمبر ٢٠٢٦'),
    ('Last updated: 23 December 2026', 'Last updated: 24 December 2026'),

    # the source row
    ('<tr><th>المصدر</th><td>مشروع تنزيل (Tanzil Project)، النص العثماني، <a href="https://tanzil.net/"',
     '<tr><th>المصدر</th><td>مشروع تنزيل (Tanzil Project)، النص العثماني، مع علامات الوقف والسجود، <a href="https://tanzil.net/"'),

    # the file and its hash
    ('<span dir="ltr">data/quran.json</span> — يُحمَّل من داخل التطبيق ويعمل دون إنترنت',
     '<span dir="ltr">data/quran-marked.json</span> — يُحمَّل من داخل التطبيق ويعمل دون إنترنت'),
    ('<span class="hash">' + OLDH + '</span>', '<span class="hash">' + HASH + '</span>'),

    # the Arabic summary
    ('نص القرآن من مشروع تنزيل بالرسم العثماني، وقُوبل آية بآية مع نسخة مستقلة في ٢٢ ديسمبر ٢٠٢٦:\n'
     '    تطابقت ٦٢٣١ آية من ٦٢٣٦ بعد إسقاط علامات الضبط، والفروق الخمسة الباقية في رسم الكلمة لا في لفظها،\n'
     '    وهي مذكورة أدناه كلها. ويمكنك أن تتحقق من النص بنفسك من هذه الصفحة دون أن تثق بنا.',
     'نص القرآن من مشروع تنزيل بالرسم العثماني مع علامات الوقف والسجود، وقوبل آية بآية مع ملف المشروع نفسه\n'
     '    في ٢٤ ديسمبر ٢٠٢٦: ٦٢٣٦ آية من ٦٢٣٦ متطابقة حرفًا بحرف، لا زيادة ولا نقصان. والعلامات فيه هي نفسها\n'
     '    علامات نسخة مجمع الملك فهد التي بُني عليها ترتيب الصفحات: ٢٧١٦ آية فيها علامة، وعدد كل نوع من العلامات\n'
     '    مطابق في النسختين. ويمكنك أن تتحقق من النص بنفسك من هذه الصفحة دون أن تثق بنا.'),

    # the English summary
    ('The Quran text is the Uthmani text of the Tanzil Project, compared ayah by\n'
     '    ayah against an independent copy on 22 December 2026: 6231 of 6236 ayat are identical once vowel marks\n'
     '    and ornaments are set aside, and the five remaining differences are in how a word is written, not in\n'
     '    which words they are. All five are listed above.',
     'The Quran text is the Uthmani text of the Tanzil Project with its waqf and sajdah marks. It was compared\n'
     '    ayah by ayah against the project\u2019s own file on 24 December 2026: 6,236 of 6,236 ayat identical,\n'
     '    character for character. The marks are the same set as the King Fahd Complex copy the page layout is\n'
     '    built on: the same 2,716 ayat carry a mark, with identical counts of each mark type.'),

    # the English file sentence
    ('<p>The text file is <span dir="ltr">data/quran.json</span> (114 surahs, 6236 ayat, 77433',
     '<p>The text file is <span dir="ltr">data/quran-marked.json</span> (114 surahs, 6236 ayat, 77433'),

    # the verify button
    ("var EXPECTED = '" + OLDH + "';", "var EXPECTED = '" + HASH + "';"),
    ("fetch('data/quran.json', { cache: 'no-store' })", "fetch('data/quran-marked.json', { cache: 'no-store' })")
]

for old, new in RULES:
    n = s.count(old)
    if n != 1:
        print('MISS (%d): %s' % (n, old[:60]))
        sys.exit(1)
    s = s.replace(old, new)

# the old comparison section, replaced whole
start = s.index('<p>في ٢٢ ديسمبر ٢٠٢٦ نُزّلت نسخة مستقلة')
end = s.index('</table>', start) + len('</table>')
NEW = ('<p>النص هو ملف مشروع تنزيل نفسه بالرسم العثماني مع علامات الوقف والسجود، نُزّل من tanzil.net، '
       'وقوبل آية بآية مع ملف المشروع في ٢٤ ديسمبر ٢٠٢٦: ٦٢٣٦ آية من ٦٢٣٦ متطابقة حرفًا بحرف، لا زيادة '
       'ولا نقصان. والعلامات فيه هي نفسها علامات نسخة مجمع الملك فهد التي بُني عليها ترتيب الصفحات: ٢٧١٦ آية '
       'فيها علامة، وعدد كل نوع من العلامات مطابق في النسختين.</p>')
s = s[:start] + NEW + s[end:]

# the reading-choice paragraph becomes the rub note
start = s.index('<p><b>وأي القراءتين نعتمد؟</b>')
end = s.index('</p>', start) + len('</p>')
NOTE = ('<p><b>علامة الحزب ۞ ليست في النص عن قصد:</b> الإطار يسمّي الربع في أعلى الصفحة، '
        'فمن قابل النص بنسخة مطبوعة لن يجد هذه العلامة على الصفحة، وهذا مقصود لا نقص.</p>')
s = s[:start] + NOTE + s[end:]

io.open(p, 'w', encoding='utf-8').write(s)
print('sources.html written, %d bytes' % len(s.encode('utf-8')))
