#!/usr/bin/env python3
"""Extract Steadman's Pliny and Vergil commentary (plus the Teacher's Choice
Vergil lessons) from the source PDF into one readable JSON file.

Usage:
    pip install pymupdf
    python3 scripts/extract-steadman-commentary.py PATH/TO/steadman.pdf \
        [--out commentary/steadman-commentary.json]

The PDF's own formatting is used to recover structure:
  * bold text            -> the headword (lemma) of a note
  * italic text          -> a translation inside the note
  * a leading number     -> the line (Vergil verse or Pliny book line)
  * drawn ruled lines    -> the end of the Latin text and the start of boxes

Each note becomes one record.  Nothing is reworded: the record keeps the
PDF's wording, punctuation, macrons, and Steadman's deliberate "..." gaps.
"""

import argparse
import html
import json
import re
import sys
import unicodedata

import pymupdf

FIRST_PAGE = 14      # Lesson 1 starts here (1-based page numbers)
LAST_PAGE = 177      # Lesson 70 ends here; later pages are appendices
HEADER_BOTTOM = 52   # page number and running title sit above this y
LATIN_MIN_SIZE = 10.9
WIDE_DRAWING = 300   # ruled lines and shaded boxes span the page width


def nfc(text):
    return unicodedata.normalize("NFC", text)


# ---------------------------------------------------------------- characters

class Char:
    __slots__ = ("c", "x0", "y0", "x1", "y1", "bold", "italic", "sup", "under", "strike", "size")

    def __init__(self, c, bbox, bold, italic, size):
        self.c = c
        self.x0, self.y0, self.x1, self.y1 = bbox
        self.bold, self.italic, self.size = bold, italic, size
        self.sup = False
        self.under = False
        self.strike = False


class Row:
    """One printed line within one column (PDF text lines at the same height merged)."""

    def __init__(self, chars, col):
        ordered = sorted(chars, key=lambda ch: ch.x0)
        self.chars = []
        for ch in ordered:
            prev = self.chars[-1] if self.chars else None
            if prev and prev.c.strip() and ch.c.strip() and ch.x0 - prev.x1 > 1.8:
                # a visible word gap with no space character encoded in the PDF
                self.chars.append(Char(" ", (prev.x1, prev.y0, ch.x0, prev.y1), prev.bold, prev.italic, prev.size))
            self.chars.append(ch)
        self.col = col
        self.x0 = min(ch.x0 for ch in self.chars)
        self.x1 = max(ch.x1 for ch in self.chars if ch.c.strip()) if self.text.strip() else self.x0
        self.y0 = min(ch.y0 for ch in self.chars)
        self.y1 = max(ch.y1 for ch in self.chars)
        self.size = max(ch.size for ch in self.chars)

    @property
    def text(self):
        return "".join(ch.c for ch in self.chars)


def page_rows(page):
    """Return all text rows on a page with per-character style."""
    underlines = [d["rect"] for d in page.get_drawings()
                  if d["rect"].height < 1.6 and 2 < d["rect"].width < 250]
    rows = {}
    mid = page.rect.width / 2
    for block in page.get_text("rawdict")["blocks"]:
        for line in block.get("lines", []):
            for span in line["spans"]:
                font = span["font"]
                if font.startswith("Arial"):
                    continue  # reader's own notes typed onto the PDF, not Steadman's text
                bold = "Bold" in font
                italic = "Italic" in font or "Ital" in font
                for ch in span["chars"]:
                    char = Char(nfc(ch["c"]), ch["bbox"], bold, italic, span["size"])
                    key_y = round((line["bbox"][1] + line["bbox"][3]) / 2)
                    col = 0 if line["bbox"][0] < mid - 5 else 1
                    rows.setdefault((col, key_y), []).append(char)
    # merge rows whose heights differ by a point or two (separate PDF lines on one printed line)
    merged = []
    rows = {k: v for k, v in rows.items() if v}
    for (col, y) in sorted(rows, key=lambda k: (k[0], k[1])):
        if merged and merged[-1][0] == col and abs(merged[-1][1] - y) <= 2:
            merged[-1][2].extend(rows[(col, y)])
        else:
            merged.append([col, y, list(rows[(col, y)])])
    result = []
    for col, _, chars in merged:
        row = Row(chars, col)
        body = max((ch.size for ch in chars if ch.c.strip()), default=row.size)
        base = max((ch.y1 for ch in chars if ch.size >= body - 0.1), default=row.y1)
        for ch in chars:
            if ch.c.strip() and ch.size < body * 0.8 and ch.y1 < base - 1:
                ch.sup = True
            for r in underlines:
                if not (r.x0 - 1 <= (ch.x0 + ch.x1) / 2 <= r.x1 + 1):
                    continue
                if ch.y1 - 3 <= r.y0 <= ch.y1 + 2.5:
                    ch.under = True
                elif ch.y0 + 3 < r.y0 < ch.y1 - 3:
                    ch.strike = True
        result.append(row)
    return result


# ---------------------------------------------------------------- page layout

LESSON_RE = re.compile(r"Lesson\s+(\d+):\s*(.+?)\s*$")
NUMBER_RE = re.compile(r"^\s*(\d+(?:\s*[-–/]\s*\d+)?)\s+")


def page_layout(page):
    rows = page_rows(page)
    header = [r for r in rows if r.y1 <= HEADER_BOTTOM]
    body = [r for r in rows if r.y1 > HEADER_BOTTOM and r.text.strip()]
    title = None
    for r in header:
        m = LESSON_RE.search(r.text.strip())
        if m:
            title = (int(m.group(1)), m.group(2).strip())
    teachers_choice = any("Teacher" in r.text and "Choice" in r.text for r in header)
    wide = sorted((d["rect"] for d in page.get_drawings() if d["rect"].width > WIDE_DRAWING),
                  key=lambda r: r.y0)
    latin_rows, rule_y = [], None
    if title:
        # a lesson's opening page: Latin text, then a ruled line, then vocabulary and notes
        rules = [r for r in wide if r.y0 > HEADER_BOTTOM + 10 and r.height < 3]
        if rules:
            rule_y = rules[0].y0
        else:
            # no drawn rule: the Latin is the run of large-type rows at the top
            ordered = sorted(body, key=lambda r: r.y0)
            run = []
            for r in ordered:
                if r.size < LATIN_MIN_SIZE and not re.fullmatch(r"\s*\d+\s*", r.text):
                    break
                run.append(r)
            if run:
                rule_y = max(r.y1 for r in run) + 1
        if rule_y is not None:
            latin_rows = [r for r in body if r.y1 <= rule_y]
    start_y = rule_y if rule_y is not None else HEADER_BOTTOM
    stops = [r.y0 for r in wide if r.y0 > start_y + 2]
    stop_y = stops[0] if stops else page.rect.height
    region = [r for r in body if start_y < r.y0 and r.y1 <= stop_y + 1]
    if rule_y is not None:
        region = skip_vocabulary(region)
    region.sort(key=lambda r: (r.col, r.y0))
    return {
        "title": title,
        "teachersChoice": teachers_choice,
        "latin": latin_rows,
        "commentary": region,
    }


def skip_vocabulary(region):
    """Below the Latin, each column holds vocabulary, a blank gap, then commentary."""
    numbered = [r.y0 for r in region if starts_numbered_note(r)]
    if not numbered:
        return []
    first = min(numbered)
    kept = []
    for col in (0, 1):
        rows = sorted((r for r in region if r.col == col), key=lambda r: r.y0)
        start = None
        for a, b in zip(rows, rows[1:]):
            if b.y0 - a.y1 > 5 and b.y0 <= first + 1:
                start = b.y0
        if start is None:
            start = first
        kept.extend(r for r in rows if r.y0 >= start - 1)
    return kept


def is_heading(row):
    """Steadman marks section headings inside the notes with plain underlined text."""
    visible = [ch for ch in row.chars if ch.c.strip()]
    return bool(visible) and all(ch.under and not ch.bold for ch in visible)


def starts_numbered_note(row):
    m = NUMBER_RE.match(row.text)
    if not m:
        return False
    rest = [ch for ch in row.chars[m.end():] if ch.c.strip()]
    return bool(rest) and rest[0].bold and not row.chars[m.start(1)].bold


# ---------------------------------------------------------------- Latin text

def latin_lines(rows):
    """Pair Latin text rows with their printed line numbers (right margin)."""
    texts, numbers = [], []
    for r in sorted(rows, key=lambda r: r.y0):
        t = r.text.strip()
        mid = (r.y0 + r.y1) / 2
        if re.fullmatch(r"\d+(?:/\d+)?", t) and r.x0 > 300:
            numbers.append((mid, t))
        elif t and r.x0 < 200:
            texts.append([mid, re.sub(r"\s+", " ", t), None])
    for row in texts:
        close = [n for n in numbers if abs(n[0] - row[0]) <= 5]
        if close:
            row[2] = min(close, key=lambda n: abs(n[0] - row[0]))[1]
    return [{"printed": n, "text": t} for _, t, n in texts]


def number_latin(lines, previous_last):
    """Fill in unprinted line numbers (Pliny prints only every fifth)."""
    known = [(i, int(l["printed"].split("/")[0])) for i, l in enumerate(lines) if l["printed"]]
    for i, line in enumerate(lines):
        if line["printed"]:
            line["line"] = int(line["printed"].split("/")[0])
            continue
        if known:
            j, n = min(known, key=lambda k: abs(k[0] - i))
            line["line"] = n + (i - j)
        else:
            line["line"] = previous_last + 1 + i
    return lines


# ---------------------------------------------------------------- notes

def runs_to_html(chars, allow_bold=True):
    out, cur, text = [], None, []

    def flush():
        if not text:
            return
        s = html.escape("".join(text), quote=False)
        bold, italic, sup, under, strike = cur
        if strike: s = f"<s>{s}</s>"
        if under: s = f"<u>{s}</u>"
        if sup: s = f"<sup>{s}</sup>"
        if italic: s = f"<em>{s}</em>"
        if bold and allow_bold: s = f"<strong>{s}</strong>"
        out.append(s)

    for ch in chars:
        style = (ch.bold, ch.italic, ch.sup, ch.under, ch.strike) if ch.c.strip() else (cur or (False,) * 5)
        if style != cur:
            flush()
            cur, text = style, []
        text.append(ch.c)
    flush()
    joined = "".join(out)
    # keep spaces outside formatting tags: "<em>soon </em>after" -> "<em>soon</em> after"
    for _ in range(3):
        joined = re.sub(r"(\s+)(</(?:strong|em|u|s|sup)>)", r"\2\1", joined)
        joined = re.sub(r"(<(?:strong|em|u|s|sup)>)(\s+)", r"\2\1", joined)
    joined = re.sub(r"</(strong|em|u|s|sup)>(\s*)<\1>", r"\2", joined)
    return re.sub(r"\s+", " ", joined).strip()


def first_word_width(row, offset):
    chars = [ch for ch in row.chars[offset:]]
    while chars and not chars[0].c.strip():
        chars.pop(0)
    word = []
    for ch in chars:
        if not ch.c.strip():
            break
        word.append(ch)
    return (word[-1].x1 - word[0].x0) if word else 0


SPACE = Char(" ", (0, 0, 0, 0), False, False, 10)


def parse_notes(rows_by_page):
    """Turn commentary rows (in reading order) into note records."""
    notes, headings, intro = [], [], []
    current = None
    line = None
    col_right = {}
    for page_no, rows in rows_by_page:
        for r in rows:
            key = (page_no, r.col)
            col_right[key] = max(col_right.get(key, 0), r.x1)
    prev_row = None
    for page_no, rows in rows_by_page:
        for r in rows:
            if is_heading(r):
                text = re.sub(r"\s+", " ", r.text).strip()
                if prev_row is None and headings and headings[-1]["page"] == page_no and headings[-1]["_open"]:
                    headings[-1]["text"] += " " + text  # heading wrapped onto a second row
                else:
                    headings.append({"page": page_no, "afterLine": line, "text": text, "_open": True})
                prev_row = None
                continue
            if headings:
                headings[-1]["_open"] = False
            offset = 0
            m = NUMBER_RE.match(r.text)
            numbered = starts_numbered_note(r)
            if numbered:
                line = re.sub(r"\s+", "", m.group(1))
                offset = m.end()
            content = r.chars[offset:]
            visible = [ch for ch in content if ch.c.strip()]
            if not visible:
                continue
            starts_bold = visible[0].bold
            new_note = numbered or current is None
            if not new_note and starts_bold:
                lemma_open = current is not None and not current["closed"]
                wrapped = False
                if lemma_open and prev_row is not None:
                    right = col_right[(prev_row[0], prev_row[1].col)]
                    wrapped = prev_row[1].x1 + first_word_width(r, offset) + 4 >= right
                new_note = not (lemma_open and wrapped)
            if current is None and not numbered and not starts_bold:
                intro.append("".join(ch.c for ch in content))
                prev_row = (page_no, r)
                continue
            if new_note:
                current = {"line": line, "page": page_no, "chars": [], "closed": False}
                notes.append(current)
            elif current["chars"]:
                current["chars"].append(SPACE)
            current["chars"].extend(content)
            if any(ch.c == ":" for ch in content) or any(ch.c.strip() and not ch.bold and ch.c not in "()[]…." for ch in content):
                current["closed"] = True
            prev_row = (page_no, r)
    for h in headings:
        h.pop("_open", None)
    intro_text = re.sub(r"\s+", " ", " ".join(intro)).strip()
    return [finish_note(n) for n in notes], headings, intro_text


def finish_note(note):
    chars = note["chars"]
    # lemma: leading bold text up to the first colon (or the first plain-text character)
    i = 0
    while i < len(chars) and (chars[i].bold or not chars[i].c.strip()) and chars[i].c != ":":
        i += 1
    lemma_chars = chars[:i]
    rest = chars[i:]
    if rest and rest[0].c == ":":
        rest = rest[1:]
    while lemma_chars and lemma_chars[-1].c in " :":
        lemma_chars = lemma_chars[:-1]
    lemma_html = runs_to_html(lemma_chars, allow_bold=False)
    gloss_html = runs_to_html(rest)
    lemma = html.unescape(re.sub(r"<[^>]+>", "", lemma_html))
    text = re.sub(r"\s+", " ", "".join(ch.c for ch in chars)).strip()
    start, end = line_range(note["line"])
    return {
        "line": note["line"],
        "lineStart": start,
        "lineEnd": end,
        "lemma": lemma,
        "lemmaHtml": lemma_html,
        "glossHtml": gloss_html,
        "text": text,
        "page": note["page"],
    }


def line_range(label):
    if not label:
        return None, None
    nums = [int(n) for n in re.findall(r"\d+", label)]
    if len(nums) == 1:
        return nums[0], nums[0]
    a, b = nums[0], nums[1]
    if b < a:  # abbreviated range such as 798-800 printed 798-00
        width = len(str(b))
        b = a - a % 10 ** width + b
        if b < a:
            b += 10 ** width
    return a, b


# ---------------------------------------------------------------- main

def lesson_meta(number, title, teachers_choice):
    author = "Pliny" if title.startswith("Pliny") else "Vergil"
    work = re.sub(r"\bI\.", "1.", title)
    return {
        "id": ("TC-" if teachers_choice else "S-") + str(number),
        "series": "Teacher's Choice" if teachers_choice else "Steadman",
        "lesson": number,
        "title": title,
        "author": author,
    }


def extract(pdf_path):
    doc = pymupdf.open(pdf_path)
    lessons = []
    current = None
    last_line = {}
    for page_no in range(FIRST_PAGE, LAST_PAGE + 1):
        layout = page_layout(doc[page_no - 1])
        if layout["title"]:
            number, title = layout["title"]
            current = lesson_meta(number, title, layout["teachersChoice"])
            current.update(pages=[], latin=[], rows=[])
            lessons.append(current)
        if current is None:
            continue
        current["pages"].append(page_no)
        if layout["latin"]:
            work_key = current["title"].split()[0]
            lines = latin_lines(layout["latin"])
            number_latin(lines, last_line.get(work_key, 0))
            current["latin"].extend({"line": l["line"], "printed": l["printed"], "text": l["text"]} for l in lines)
        if layout["commentary"]:
            current["rows"].append((page_no, layout["commentary"]))
    for lesson in lessons:
        lesson["notes"], lesson["headings"], lesson["intro"] = parse_notes(lesson.pop("rows"))
        for i, note in enumerate(lesson["notes"], 1):
            note["id"] = f"{lesson['id']}-{i:03d}"
    # keep reading lessons only (Lesson 33 is an introduction with a timeline, not a reading)
    lessons = [l for l in lessons if l["notes"] and l["latin"]
               and re.match(r"(Pliny|Aeneid)\b", l["title"])]
    return {
        "source": {
            "title": "College Pliny and Vergil: Latin Text with Facing Vocabulary and Commentary",
            "author": "Geoffrey Steadman",
            "license": "CC BY-NC-SA 3.0",
            "note": "Lessons with series \"Teacher's Choice\" come from Steadman's supplementary "
                    "Teacher's Choice Vergil pages bound into the same PDF.",
        },
        "lessons": lessons,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("pdf")
    parser.add_argument("--out", default="commentary/steadman-commentary.json")
    args = parser.parse_args()
    data = extract(args.pdf)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")
    n = sum(len(l["notes"]) for l in data["lessons"])
    print(f"{len(data['lessons'])} lessons, {n} notes -> {args.out}", file=sys.stderr)


if __name__ == "__main__":
    main()
