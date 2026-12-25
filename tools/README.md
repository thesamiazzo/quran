# tools — how the data files are made

The app itself is hand-written and served as committed: `app-50-NN.js`, `index.html`,
`sw.js` are the live bytes, with no build step. What is generated is the data under
`data/`. This folder holds the generators that survive and the exact recipe for the rest.

Rule for every file here: a generator is only "the generator" when re-running it
reproduces the shipped file. Until that is shown, it is a recipe, not a generator.

## Order

```
./rebuild-all.sh /path/to/a/checkout      # runs the steps below, in order
```

1. `quran.json` — the text. Source: Tanzil Uthmani (tanzil.net), as recorded in the file's
   own `source` field. Fetched once, committed, never edited by hand.
2. `quran-print-1421.json` — the text laid out as the Madinah print (1421) has it, word by
   word, with the print's own breaks. Built from (1) plus the print images.
3. `mushaf-v1421j.json` — the page division the app draws: for each page, `j` (juz) and `l`
   (15 rows), each row a list of runs `[surah, ayah, firstWord, lastWord]`, or `["s", n]`
   for a surah cartouche, or `["b", n]` for a basmala row. Two rules from the print, and
   the file carries them in `_src`:
   - the print gives a row to the surah cartouche at the FOOT of the page before the surah;
     the band is drawn there, not at the head of the surah page;
   - there is no band at the head of the surah page.
   Any regeneration from a source that does not know these two rules will reintroduce the
   fault that cost us 26 pages.
4. `pages.json`, `ahzab.json` — page → surah/ayah index and the hizb/rub table.
   `ahzab.json` is read from `/quran/data/ahzab.json` by the app; it is not staging data.
5. `qcf-codes.json` — per ayah, the glyph codes of the QCF V2 page fonts:
   `codes[surah][ayah] = { w: [one code per word], e: <ayah medallion code> }`.
   Codes come from `https://api.quran.com/api/v4/quran/verses/code_v2?chapter_number=N`;
   the medallion code is the last glyph of the ayah in the page font.
   Word count must equal the ayah's word count in `quran.json` — checked for every ayah.
6. `tajweed*.json`, `tafkhim*.json`, `*-marked-v1421.json` — the colour data, derived from
   the same print text. They are frozen: the palette and the rules were settled and are not
   to be regenerated casually.
7. `hisn-v2.json`, `ruqya-v2.json`, `nawawi.json`, `adhkar.json`, `qisas.json`, `sira.json`,
   `intro.json`, `answers.json`, `istighfar.json` — library content. Every hadith and every
   religious claim carries its source under it. Never regenerated from a model; edited by
   hand or by a patch that states its source.
8. `waqf.json` — the waqf marks per page/line/word. `waqfmap.py` builds it from quran.com's
   Uthmani text; it never edits our own drawing.
9. `proof.html` — the proof page: where the text came from, its version, counts, and the
   SHA-256 of the served data. `proofgen.py <repo> <out.html>`.

## What is in this folder

| file | what it does | status |
|---|---|---|
| `proofgen.py` | builds the proof page from the repo's data | survives; run it |
| `waqfmap.py` | builds `data/waqf.json` from the reference text | survives; run it |
| `sources_fix.py` | sets the marked-text note and hash in `sources.html` | survives; run it |
| `rebuild-all.sh` | runs the three above in order | this file |

## What is NOT here, and must be rebuilt

The generators for steps 2, 3, 5 and 6 were written in scratch space and lost with it.
The shipped outputs are in `data/` and are correct; the code that produced them is gone.
They are to be rebuilt as validated scripts: write the script, regenerate, and diff against
the shipped file until the bytes match. A rebuild that does not reproduce the shipped file
is not finished. Order of rebuilding, by how much depends on it:

1. step 3 (`mushaf-v1421j.json`) — the page division, the two band rules, the walk over the
   604 pages against the print images. Everything the reader sees depends on it.
2. step 5 (`qcf-codes.json`) — needed if the page fonts are ever re-derived.
3. steps 2 and 6 — the print text and the colour data.

## Sources

- Text: Tanzil Uthmani — https://tanzil.net
- Page fonts and codes: Quran Foundation / QUL, QPC V2 —
  https://qul.tarteel.ai/resources/font/qpc-v2-font
  Font files: https://verses.quran.foundation/fonts/quran/hafs/v2/woff2/pNNN.woff2
- Print images used to verify the division:
  https://raw.githubusercontent.com/sufone/medina-mushaf/master/png-d150/NNN.png
- Tafsir and translations at runtime: api.quran.com (not stored beyond the cache TTL).

No secrets, keys or tokens belong in this folder.
