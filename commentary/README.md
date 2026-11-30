# Steadman commentary data

`steadman-commentary.json` holds Geoffrey Steadman's line-by-line notes for the
Pliny and Vergil readings, extracted from *College Pliny and Vergil* (plus the
Teacher's Choice Vergil lessons bound into the same PDF). The commentary is
used under CC BY-NC-SA 3.0.

## Structure

```jsonc
{
  "source": { "title": "...", "author": "Geoffrey Steadman", "license": "CC BY-NC-SA 3.0" },
  "lessons": [{
    "id": "S-52",                  // "S-" Steadman lesson, "TC-" Teacher's Choice lesson
    "series": "Steadman",
    "lesson": 52,
    "title": "Aeneid 4.340-50",
    "author": "Vergil",
    "pages": [134, 135],           // PDF pages, for checking against the book
    "latin": [{ "line": 347, "printed": "347", "text": "hic amor, haec patria est. ..." }],
    "headings": [],                // underlined section headings printed among the notes
    "intro": "",                   // unnumbered paragraph before the first note, if any
    "notes": [{
      "id": "S-52-014",
      "line": "347",               // exactly as printed, e.g. "44-45"
      "lineStart": 347, "lineEnd": 347,
      "lemma": "Hic (est) amor (meus)",
      "lemmaHtml": "Hic (est) amor (meus)",
      "glossHtml": "",             // <em> translation, <u> term, <s> struck, <sup> ordinal
      "text": "Hic (est) amor (meus)",
      "page": 134
    }]
  }]
}
```

Each note is one bold headword and its gloss. The wording, punctuation,
macrons, and Steadman's deliberate `...` gaps are kept as printed, including
the book's own typos and line-number slips. Those are listed in
`EXTRACTION_REPORT.md` for a human check rather than silently changed.

Not included: vocabulary lists, grammar and culture boxes, short-answer
questions, and Lesson 33 (an introduction, not a reading).

## Rebuilding

```bash
pip install pymupdf
python3 scripts/extract-steadman-commentary.py "PATH/TO/Steadman Pliny & Vergil plus TC Vergil.pdf"
python3 scripts/verify-steadman-commentary.py --old-data
node tests/steadman-commentary.test.mjs
```

The extractor reads the PDF's formatting: bold starts a headword, italics mark
translations, a leading number sets the line, the ruled line under the Latin
ends the text, and drawn boxes end the commentary on a page. Text typed onto
the PDF by a reader (Arial annotations) is ignored.

# AP Course Project passages, 2026–2027

`project-passages-2026-27.json` holds the commentary for the four Course
Project passages from the College Board booklet *AP Latin 2026–2027 Project
Passages*: Policraticus 5.8.1-2, Seneca's Epistulae Morales 3.2-3, Lucretius'
De Rerum Natura 3.995–1023 (selections), and Regensburg Poem 46. Each passage
keeps the booklet's Latin and line numbers (1, 2, 3 … as printed in the
booklet), and each note is one italic headword with its note, split at the
booklet's ":" or "=" (kept as `separator`). A note with no headword, such as
"9-10 Some editions swap these two lines.", is shown for its lines.

```bash
python3 scripts/extract-project-commentary.py "PATH/TO/Project Passages 26-27.pdf"
node scripts/build-steadman-commentary.mjs   # writes steadman-commentary.js and project-commentary.js
node tests/project-commentary.test.cjs
```
