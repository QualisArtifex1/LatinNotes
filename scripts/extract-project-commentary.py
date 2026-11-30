#!/usr/bin/env python3
"""Extract the AP Latin 2026-2027 Project Passages commentary into readable JSON.

Usage:
    pip install pymupdf
    python3 scripts/extract-project-commentary.py "PATH/TO/Project Passages 26-27.pdf" \
        [--out commentary/project-passages-2026-27.json]

The College Board booklet is set in InDesign with consistent styles:
  * "Project Passage #N" opens each passage; its title follows.
  * Under "Text", the Latin is set in Minion Pro; small blue numbers ("Line 5",
    "10") in the margin mark every fifth line.
  * Under "Commentary", each note starts on its own paragraph (extra space above),
    optionally with a small blue line number, then an italic Latin headword,
    then ":" or "=" and the note.  Italic words inside a note are Latin.
Nothing is reworded.  Notes keep the booklet's wording and punctuation.
"""

import argparse
import html
import json
import re
import sys
import unicodedata

import pymupdf

PASSAGE_PAGES = range(5, 22)          # passages 1-4; the appendix repeats the texts
FOOTER_TOP = 740
RIGHT_TAB = 430                       # "Project Passage" tab at the top right
PARAGRAPH_GAP = 15                    # line pitch at which a commentary row starts a new paragraph


def nfc(s):
    return unicodedata.normalize("NFC", s).replace("ﬁ", "fi").replace("ﬀ", "ff").replace("ﬂ", "fl")


def spans_of(page):
    rows = []
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            spans = [s for s in line["spans"] if s["text"]]
            if not spans:
                continue
            x0, y0, x1, y1 = line["bbox"]
            if y0 > FOOTER_TOP or x0 > RIGHT_TAB:
                continue
            rows.append({"x0": x0, "y0": y0, "y1": y1, "spans": spans,
                         "text": nfc("".join(s["text"] for s in spans))})
    rows.sort(key=lambda r: (round(r["y0"]), r["x0"]))
    return rows


def is_heading(row, *names):
    return any(row["spans"][0]["font"].endswith("Lexia-SemiBold") and row["text"].strip().startswith(n) for n in names)


def is_marker(span):
    return "SemiBold" in span["font"] and span["size"] < 8.5


def italic(span):
    return "Italic" in span["font"] or span["font"].endswith("-It")


def runs_html(runs):
    out = []
    for text, ital in runs:
        t = html.escape(text, quote=False)
        out.append(f"<em>{t}</em>" if ital and t.strip() else t)
    s = "".join(out)
    s = re.sub(r"</em>(\s*)<em>", r"\1", s)
    for _ in range(3):
        s = re.sub(r"(\s+)</em>", r"</em>\1", s)
        s = re.sub(r"<em>(\s+)", r"\1<em>", s)
    return re.sub(r"\s+", " ", s).strip()


def finish(note):
    # An italic headword sometimes carries its own "= ..." (e.g. "inanest = inane est");
    # split such runs so the separator is seen.
    runs = []
    for text, ital in note["runs"]:
        m = re.search(r"\s=\s", text) if ital else None
        if m and not runs or (m and all(i for _, i in runs)):
            runs += [(text[:m.start()], True), (" = ", False), (text[m.end():], True)]
        else:
            runs.append((text, ital))
    lemma, rest, sep = [], [], ":"
    i = 0
    while i < len(runs):
        text, ital = runs[i]
        if not ital:
            m = re.match(r"^(\s*)(:|=)", text)
            if m or text.strip() and not re.fullmatch(r"[\s…\.\(\)\[\],]*", text):
                break
        lemma.append(runs[i])
        i += 1
    rest = runs[i:]
    if rest:
        text, ital = rest[0]
        m = re.match(r"^\s*(:|=)\s*", text)
        if m:
            sep = m.group(1)
            rest = [(text[m.end():], ital)] + rest[1:]
    lemma_text = re.sub(r"\s+", " ", "".join(t for t, _ in lemma)).strip()
    start, end = line_range(note["line"])
    return {
        "line": note["line"],
        "lineStart": start,
        "lineEnd": end,
        "lemma": lemma_text,
        "separator": sep,
        "glossHtml": runs_html(rest),
        "page": note["page"],
    }


def line_range(label):
    nums = [int(n) for n in re.findall(r"\d+", label or "")]
    if not nums:
        return None, None
    return nums[0], nums[-1]


def extract(path):
    doc = pymupdf.open(path)
    passages, current, section = [], None, None
    note, prev = None, None
    for page_no in PASSAGE_PAGES:
        page = doc[page_no - 1]
        rows = spans_of(page)
        for row in rows:
            text = row["text"].strip()
            m = re.match(r"Project Passage #(\d+)", text)
            if m:
                current = {"number": int(m.group(1)), "title": None, "latin": [], "notes": [], "pages": []}
                passages.append(current)
                section, note, prev = "title", None, None
                continue
            if current is None:
                continue
            if page_no not in current["pages"]:
                current["pages"].append(page_no)
            if is_heading(row, "Text"):
                section, prev = "text", None
                continue
            if is_heading(row, "Vocabulary"):
                section = "vocab"
                continue
            if is_heading(row, "Commentary"):
                section, prev = "commentary", None
                continue
            if is_heading(row, "Introduction", "Project Passage", "AUTHOR", "DATE"):
                section = "other"
                continue
            if section == "text":
                latin = [s for s in row["spans"] if "Minion" in s["font"]]
                if latin:
                    current["latin"].append(nfc("".join(s["text"] for s in latin)).strip())
            elif section == "commentary":
                spans = row["spans"]
                number = None
                if is_marker(spans[0]):
                    number = re.sub(r"\s+", "", spans[0]["text"])
                    spans = spans[1:]
                pitch = row["y0"] - prev["y0"] if prev and prev["page"] == page_no else None
                starts_italic = bool(spans) and italic(spans[0])
                # Within a note the line pitch is about 13pt; a new paragraph adds about 3pt.
                new = (number is not None or note is None
                       or (starts_italic and (pitch is None or pitch >= PARAGRAPH_GAP)))
                if new:
                    note = {"line": number or (note["line"] if note else None), "page": page_no, "runs": []}
                    current["notes"].append(note)
                elif note["runs"]:
                    note["runs"].append((" ", False))
                note["runs"].extend((nfc(s["text"]), italic(s)) for s in spans)
                prev = {"y0": row["y0"], "y1": row["y1"], "page": page_no}
    titles = {
        1: "Policraticus 5.8.1-2",
        2: "Epistulae Morales (Letters on Ethics) 3.2-3",
        3: "De Rerum Natura (On the Nature of Things) 3.995-1005, 1008-1011, 1013-1015, 1018-1019, 1023",
        4: "Regensburg Poem 46",
    }
    for p in passages:
        p["title"] = titles[p["number"]]
        p["latin"] = [{"line": i + 1, "text": re.sub(r"\s+", " ", t)} for i, t in enumerate(p["latin"])]
        p["notes"] = [finish(n) for n in p["notes"]]
        for i, n in enumerate(p["notes"], 1):
            n["id"] = f"P{p['number']}-{i:03d}"
    return {
        "source": {
            "title": "AP Latin 2026–2027 Project Passages",
            "publisher": "College Board",
            "note": "Commentary from the College Board's Course Project booklet; line numbers refer to the booklet's text.",
        },
        "passages": passages,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("--out", default="commentary/project-passages-2026-27.json")
    args = ap.parse_args()
    data = extract(args.pdf)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")
    for p in data["passages"]:
        print(f"Passage {p['number']}: {len(p['latin'])} lines, {len(p['notes'])} notes", file=sys.stderr)


if __name__ == "__main__":
    main()
