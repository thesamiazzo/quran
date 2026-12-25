# -*- coding: utf-8 -*-
"""يبني خريطة علامات الوقف للصفحات المرسومة من غير أن يمسّ حرفًا من رسمنا.
المصدر: نص quran.com العثماني (كلمة بكلمة). المرجع يُقرأ مرة واحدة ويُحفظ.
المخرج: data/waqf.json  {page: {line: {word_index(1-based): "علامات"}}}
وتقرير: عدد العلامات لكل صفحة، وقائمة ما في المرجع وليس عندنا (لا يُدخل)."""
import json, io, sys, collections, os, urllib.request

REPO = '/workspace/qb/quran'
REF  = '/tmp/uthmani.json'
MARKS = set('ۖۗۘۙۚۛۜ۞')
EXTRA = set('ۭۣۢۤۥۦۧۨ۩')          # ليست وقفًا: تُجمع في قائمة ولا تُدخل
SIGNS = MARKS | EXTRA

lead_marks = {}

def ref_verses():
    if not os.path.exists(REF):
        urllib.request.urlretrieve('https://api.quran.com/api/v4/quran/verses/uthmani', REF)
    d = json.load(io.open(REF, encoding='utf-8'))
    out = {}
    for v in d['verses']:
        s, a = v['verse_key'].split(':')
        raw = v['text_uthmani'].split()
        # العلامة المفردة ليست كلمة: تُرفع من الصف وتُعلَّق على الكلمة التي قبلها
        # (أو على التي بعدها إن جاءت في أول الآية)، فلا ينزاح ترتيب الكلمات
        ws = []
        lead = ''
        for tok in raw:
            if all(ch in SIGNS for ch in tok):
                if ws:
                    ws[-1] = ws[-1] + tok
                else:
                    lead += tok
                continue
            ws.append(tok)
        if lead:
            lead_marks[(int(s), int(a))] = lead
        out[(int(s), int(a))] = ws
    return out

def main():
    q = json.load(io.open(REPO + '/data/quran.json', encoding='utf-8'))
    m = json.load(io.open(REPO + '/data/mushaf.json', encoding='utf-8'))
    ref = ref_verses()
    ours_words = {}
    for si, s in enumerate(q['surahs'], 1):
        for ai, v in enumerate(s['verses'], 1):
            ours_words[(si, ai)] = v.split()

    pages = {}
    per_page = {}
    seen = set()
    extra = []
    mismatch = []
    dup = []
    for p in range(1, 605):
        pg = m.get(str(p))
        if not pg: continue
        lines = {}
        n = 0
        for li, ln in enumerate(pg['l'], 1):
            if not ln or isinstance(ln[0], str): continue
            for run in ln:
                s, a, w0, w1 = run[0], run[1], run[2], run[3]
                rw = ref.get((s, a))
                ow = ours_words.get((s, a))
                if not rw or not ow:
                    mismatch.append((s, a)); continue
                lm = lead_marks.get((s, a), '')
                for wi in range(w0, w1 + 1):
                    if wi > len(ow) or wi > len(rw): 
                        mismatch.append((s, a, wi)); continue
                    r = rw[wi - 1]
                    # العلامات في آخر كلمة المرجع
                    tail = ''
                    while r and r[-1] in SIGNS:
                        tail = r[-1] + tail; r = r[:-1]
                    for ch in tail:
                        if ch in EXTRA:
                            extra.append((s, a, wi, ch))
                    keep = ''.join(ch for ch in tail if ch in MARKS)
                    if wi == 1 and lm:
                        keep = ''.join(ch for ch in lm if ch in MARKS) + keep
                    if keep:
                        key = (s, a, wi)
                        if key in seen:
                            dup.append(key); continue
                        seen.add(key)
                        lines.setdefault(str(li), {})[str(wi)] = keep
                        n += len(keep)
        if lines:
            pages[str(p)] = lines
        per_page[p] = n
    json.dump(pages, io.open(REPO + '/data/waqf.json', 'w', encoding='utf-8'), ensure_ascii=False)
    json.dump({'per_page': per_page,
               'total': sum(per_page.values()),
               'extra': extra,
               'mismatch': mismatch[:50]},
              io.open('/tmp/waqf_report.json', 'w', encoding='utf-8'), ensure_ascii=False)
    print('pages with marks', len(pages), 'total marks', sum(per_page.values()))
    print('extra marks not inserted', len(extra), collections.Counter(e[3] for e in extra).most_common())
    print('mismatches', len(mismatch), mismatch[:5])
    print('duplicate word seen on two pages', len(dup), dup[:5])

main()
