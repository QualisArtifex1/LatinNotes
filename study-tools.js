// Study tools layered on the annotator: scansion marks, tap-to-connect (phones),
// a passage word list, a printable worksheet, and "Check my cases".
import { COLORS, DEFAULT_LEGEND, legendFor } from './enhancements.js?v=20261202-steady-7';

let dictionaryModule = null;
const dictionary = () => (dictionaryModule ||= import('./dictionary/open-words.js?v=2026-11-22-1'));
export const lookup = async word => (await dictionary()).lookupLatinWord(word);

const plain = ch => ch.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export const lettersOnly = text => text.replace(/[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſȲȳ]/g, '');

// ---------- Scansion: symbols dragged above words ----------
// Each word keeps its marks as {id, t, x}: t is the symbol, x is where it sits across the
// word (0 = left edge, 1 = right edge; a little past either edge reaches the gap between words).
export const SCAN_MARKS = [
  { t: 'L', name: 'Long', hint: 'Long syllable' },
  { t: 'S', name: 'Short', hint: 'Short syllable' },
  { t: 'F', name: 'Foot', hint: 'Foot division' },
  { t: 'X', name: 'Elide', hint: 'Cross out an elided syllable' },
  { t: 'U', name: 'Link', hint: 'Join elided words' },
];
const MARK_TYPES = SCAN_MARKS.map(m => m.t);
const newId = () => (globalThis.crypto?.randomUUID?.() || `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`);
const clampX = x => Math.round(Math.min(1.6, Math.max(-0.6, x)) * 1000) / 1000;

export function addScanMark(lines, wordId, t, x, id = newId()) {
  if (!MARK_TYPES.includes(t)) return lines;
  return lines.map(row => row.map(w => (w.id === wordId ? { ...w, scanMarks: [...(w.scanMarks || []), { id, t, x: clampX(x) }] } : w)));
}
export function removeScanMark(lines, id) {
  return lines.map(row => row.map(w => {
    if (!w.scanMarks?.some(m => m.id === id)) return w;
    const scanMarks = w.scanMarks.filter(m => m.id !== id);
    const { scanMarks: _, ...rest } = w;
    return scanMarks.length ? { ...w, scanMarks } : rest;
  }));
}
export function findScanMark(lines, id) {
  for (const w of lines.flat()) { const m = w.scanMarks?.find(m => m.id === id); if (m) return { word: w, mark: m }; }
  return null;
}
export function moveScanMark(lines, id, toWordId, x) {
  const found = findScanMark(lines, id);
  if (!found) return lines;
  return addScanMark(removeScanMark(lines, id), toWordId, found.mark.t, x, id);
}
export function clearScanMarks(lines) {
  return lines.map(row => row.map(w => { if (!w.scanMarks) return w; const { scanMarks, ...rest } = w; return rest; }));
}
export const countScanMarks = lines => lines.flat().reduce((n, w) => n + (w.scanMarks?.length || 0), 0);

export function ScanGlyph({ React, t }) {
  const h = React.createElement;
  const line = (x1, y1, x2, y2) => h('line', { x1, y1, x2, y2 });
  const shapes = {
    L: [20, line(3, 10, 17, 10)],
    S: [20, h('path', { d: 'M4 5 Q10 17 16 5' })],
    F: [20, line(10, 1, 10, 19)],
    X: [20, h(React.Fragment, null, line(4, 4, 16, 16), line(16, 4, 4, 16))],
    U: [40, h('path', { d: 'M3 6 Q20 21 37 6' })],
  };
  const [w, shape] = shapes[t] || shapes.L;
  return h('svg', { className: `qa-glyph qa-glyph-${t}`, viewBox: `0 0 ${w} 20`, width: `${w / 20}em`, height: '1em', 'aria-hidden': true, fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round' }, shape);
}

// Which word a point is over (or just above), and how far across it.
export function wordAtPoint(x, y) {
  let best = null;
  for (const el of document.querySelectorAll('#editor-container [data-word-wrap]')) {
    if (/^[\[\]<>┃]$/.test(el.textContent.trim())) continue;
    const r = el.getBoundingClientRect();
    if (!r.width) continue;
    const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
    // Inside the word's line: no penalty. Just above it (where long/short/foot marks go): a small
    // penalty, so a drop at the foot of one line never jumps to the line below.
    const above = r.top - r.height * 1.3;
    const dy = y >= r.top && y <= r.bottom + r.height * 0.25 ? 0
      : y < r.top && y >= above ? 8 + (r.top - y) * 0.2
      : y < above ? 8 + (above - y) * 3 + r.height * 0.26
      : (y - r.bottom) * 3;
    const score = dx + dy;
    if (!best || score < best.score) best = { score, id: el.dataset.wordWrap, x: (x - r.left) / r.width };
  }
  return best && best.score < 140 ? best : null;
}

// Pointer-based drag (mouse, pen and touch). A ghost copy follows the pointer.
export function startDrag(event, { t, threshold = 0, onDrop, onTap }) {
  const source = event.currentTarget;
  const startX = event.clientX, startY = event.clientY;
  const size = parseFloat(getComputedStyle(document.querySelector('#editor-container [data-word-id]') || document.body).fontSize) * 0.55;
  let ghost = null;
  try { source.setPointerCapture(event.pointerId); } catch {}
  const move = e => {
    if (!ghost && Math.hypot(e.clientX - startX, e.clientY - startY) < threshold) return;
    if (!ghost) {
      ghost = document.createElement('div');
      ghost.className = 'qa-scan-ghost';
      ghost.style.fontSize = `${Math.max(18, size)}px`;
      ghost.innerHTML = source.querySelector('svg')?.outerHTML || '';
      document.body.append(ghost);
      source.classList.add('is-dragging');
    }
    ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`;
    document.body.classList.toggle('qa-scan-over-palette', !!document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.qa-scan-bar'));
  };
  const end = e => {
    source.removeEventListener('pointermove', move); source.removeEventListener('pointerup', end); source.removeEventListener('pointercancel', end);
    source.classList.remove('is-dragging'); document.body.classList.remove('qa-scan-over-palette');
    if (ghost) {
      ghost.remove();
      const overPalette = !!document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.qa-scan-bar');
      if (e.type === 'pointerup') onDrop?.(e.clientX, e.clientY, overPalette);
    } else if (e.type === 'pointerup') onTap?.();
  };
  source.addEventListener('pointermove', move); source.addEventListener('pointerup', end); source.addEventListener('pointercancel', end);
}

// The marks on one word. Long, short and foot sit above the word; elide (✕) and link (‿)
// sit in the line of text: ✕ over the letters it crosses out, ‿ at the foot of the letters.
const INLINE = ['X', 'U'];
export function ScanMarksLayer({ React, word, editing, selectedId, onSelect, onMove, onDelete }) {
  const h = React.createElement;
  if (!word.scanMarks?.length) return null;
  const mark = m => h('span', { key: m.id, className: `qa-smark-wrap ${m.t === 'U' ? 'is-link' : ''} ${m.t === 'X' ? 'is-elide' : ''}`, style: { left: `${m.x * 100}%` } },
    h(editing ? 'button' : 'span', {
      type: editing ? 'button' : undefined,
      className: `qa-smark qa-smark-${m.t} ${selectedId === m.id ? 'is-selected' : ''}`,
      title: editing ? `${SCAN_MARKS.find(s => s.t === m.t)?.hint} — drag to move, select and press Delete to remove` : undefined,
      'aria-label': editing ? `${SCAN_MARKS.find(s => s.t === m.t)?.name} mark` : undefined,
      draggable: false,
      onDragStart: e => { e.preventDefault(); e.stopPropagation(); },
      onClick: e => e.stopPropagation(),
      onPointerDown: editing ? e => {
        e.preventDefault(); e.stopPropagation(); onSelect(m.id);
        startDrag(e, { t: m.t, threshold: 6, onDrop: (x, y, overPalette) => (overPalette ? onDelete(m.id) : onMove(m.id, x, y)) });
      } : undefined,
    }, h(ScanGlyph, { React, t: m.t })),
    editing && selectedId === m.id && h('button', {
      type: 'button', className: 'qa-smark-del', title: 'Delete this mark', 'aria-label': 'Delete this mark',
      onPointerDown: e => e.stopPropagation(), onClick: e => { e.stopPropagation(); onDelete(m.id); },
    }, '🗑'));
  const above = word.scanMarks.filter(m => !INLINE.includes(m.t));
  const inline = word.scanMarks.filter(m => INLINE.includes(m.t));
  return h(React.Fragment, null,
    above.length > 0 && h('div', { className: `qa-smarks ${editing ? 'is-editing' : ''}`, 'aria-hidden': editing ? undefined : true }, above.map(mark)),
    inline.length > 0 && h('div', { className: `qa-smarks qa-smarks-inline ${editing ? 'is-editing' : ''}`, 'aria-hidden': editing ? undefined : true }, inline.map(mark)));
}

export function ScansionBar({ React, count, selected, onPlace, onTapPlace, onDelete, onClear, onDone }) {
  const h = React.createElement;
  return h('div', { className: 'qa-scan-bar', role: 'region', 'aria-label': 'Scansion' },
    h('strong', null, 'Scansion'),
    h('div', { className: 'qa-scan-palette', role: 'group', 'aria-label': 'Drag a symbol above a word' },
      SCAN_MARKS.map(m => h('button', {
        key: m.t, type: 'button', className: 'qa-scan-tile', title: `${m.hint}: drag it above a word`,
        onPointerDown: e => { e.preventDefault(); startDrag(e, { t: m.t, onDrop: (x, y, overPalette) => { if (!overPalette) onPlace(m.t, x, y); }, onTap: () => onTapPlace(m.t) }); },
      }, h(ScanGlyph, { React, t: m.t }), h('span', null, m.name)))),
    h('span', { className: 'qa-scan-help' }, selected ? 'Mark selected: press Delete, tap 🗑, or drag it back here to remove it.' : 'Drag a symbol above a word. Tap a mark to select it.'),
    h('button', { type: 'button', disabled: !selected, onClick: onDelete }, 'Delete mark'),
    h('button', { type: 'button', disabled: !count, onClick: onClear }, `Clear all${count ? ` (${count})` : ''}`),
    h('button', { type: 'button', className: 'qa-btn qa-btn-primary', onClick: onDone }, 'Done'));
}

// ---------- Tap-to-connect (phone layouts) ----------
export function ConnectBanner({ React, onCancel }) {
  const h = React.createElement;
  return h('div', { className: 'qa-connect-banner', role: 'status' },
    h('span', null, 'Now tap the word to connect to'),
    h('button', { type: 'button', onClick: onCancel }, 'Cancel'));
}

// ---------- Word list ----------
// Rank dictionary entries: common words first, rare forms (imperative, locative, vocative-only) last;
// merge entries that share a headword.
const FREQ = { A: 0, B: 1, C: 2, D: 3, E: 5, F: 6 };
function entryScore(e) {
  const f = FREQ[e.metadata?.frequency] ?? 4;
  const forms = (e.forms || []).map(x => x.toLowerCase());
  const rareOnly = forms.length > 0 && forms.every(x => /imperative|locative|vocative/.test(x));
  const genderPenalty = /neuter/.test(e.part || '') && /^[a-z]+r, /i.test(e.lemma || '') ? 1 : 0; // e.g. vir (neuter, "venom") vs vir (man)
  const genPluralOnly = forms.length > 0 && forms.every(x => /genitive · plural/.test(x));
  return f * 2 + (rareOnly ? 3 : 0) + (genPluralOnly ? 2 : 0) + genderPenalty;
}
export function rankEntries(entries) {
  const groups = new Map();
  for (const e of [...(entries || [])].sort((a, b) => entryScore(a) - entryScore(b))) {
    const g = groups.get(e.lemma);
    const meaning = e.senses?.[0] || e.meaning;
    if (!g) groups.set(e.lemma, { lemma: e.lemma, part: e.part, meaning, forms: [...(e.forms || [])] });
    else { if (meaning && !g.meaning.includes(meaning)) g.meaning += `; ${meaning}`; g.forms.push(...(e.forms || [])); }
  }
  return [...groups.values()];
}
// Look a word up; if nothing is found, try again without -que/-ve/-ne.
export async function lookupRanked(word) {
  let entries = [];
  try { entries = await lookup(word); } catch {}
  if (!entries.length) {
    const bare = word.replace(/(que|ve|ne)$/i, '');
    if (bare !== word && bare.length > 1) { try { entries = await lookup(bare); } catch {} }
  }
  return rankEntries(entries);
}

export function uniqueWords(lines) {
  const seen = new Map();
  for (const w of lines.flat()) {
    if (w.annotationBracket) continue;
    const clean = lettersOnly(w.text);
    if (!clean || /^\d+$/.test(clean)) continue;
    const key = plain(clean);
    if (!seen.has(key)) seen.set(key, { word: clean, count: 0 });
    seen.get(key).count++;
  }
  return [...seen.values()];
}

export function WordListDialog({ React, words, title, onClose }) {
  const h = React.createElement;
  const [rows, setRows] = React.useState(null);
  const [sort, setSort] = React.useState('passage');
  const [copied, setCopied] = React.useState('');
  const dialog = React.useRef(null);
  React.useEffect(() => { dialog.current?.showModal(); }, []);
  React.useEffect(() => {
    let live = true;
    (async () => {
      const list = uniqueWords(words);
      const out = [];
      for (const item of list) {
        const ranked = await lookupRanked(item.word);
        const e = ranked[0], alt = ranked[1];
        const name = !e && /^[A-ZĀĒĪŌŪ]/.test(item.word);
        out.push({ ...item, lemma: e?.lemma || (name ? item.word.replace(/(que|ve)$/i, '') : '—'), part: e?.part || (name ? 'proper name' : ''), meaning: e ? e.meaning : name ? 'proper name — not in the dictionary' : 'not found in the dictionary', alt });
        if (live && out.length % 25 === 0) setRows([...out]);
      }
      if (live) setRows(out);
    })();
    return () => { live = false; };
  }, []);
  const shown = rows ? (sort === 'alpha' ? [...rows].sort((a, b) => a.lemma.localeCompare(b.lemma)) : rows) : [];
  const asText = () => shown.map(r => `${r.lemma}\t${r.meaning}`).join('\n');
  const copy = async () => { try { await navigator.clipboard.writeText(asText()); setCopied('Copied — paste into a flash card app or spreadsheet.'); } catch { setCopied('Copying was blocked by the browser.'); } };
  const print = () => printHtml(`Word list — ${title}`, `<h1>Word list</h1><p class="sub">${esc(title)}</p><table><thead><tr><th>Word in text</th><th>Dictionary form</th><th>Part of speech</th><th>Meaning</th></tr></thead><tbody>${shown.map(r => `<tr><td>${esc(r.word)}</td><td><b>${esc(r.lemma)}</b></td><td>${esc(r.part)}</td><td>${esc(r.meaning)}${r.alt ? `<br><small>or: ${esc(r.alt.lemma)} — ${esc(r.alt.meaning)}</small>` : ''}</td></tr>`).join('')}</tbody></table>`);
  return h('dialog', { ref: dialog, className: 'qa-study-dialog', onClose, 'aria-labelledby': 'qa-wordlist-title' },
    h('div', { className: 'qa-share-head' }, h('h2', { id: 'qa-wordlist-title' }, 'Word list'), h('button', { type: 'button', className: 'qa-share-close', 'aria-label': 'Close', onClick: () => dialog.current.close() }, '×')),
    h('p', { className: 'qa-share-note' }, `${title} · ${rows ? `${rows.length} different words` : 'Looking up words… (the first time loads the dictionary)'}`),
    h('div', { className: 'qa-study-actions' },
      h('label', null, 'Order: ', h('select', { value: sort, onChange: e => setSort(e.target.value) }, h('option', { value: 'passage' }, 'As in the passage'), h('option', { value: 'alpha' }, 'Alphabetical'))),
      h('button', { type: 'button', className: 'qa-btn', disabled: !rows, onClick: copy }, 'Copy for flash cards'),
      h('button', { type: 'button', className: 'qa-btn qa-btn-primary', disabled: !rows, onClick: print }, 'Print')),
    copied && h('p', { className: 'qa-share-status' }, copied),
    h('div', { className: 'qa-wordlist' },
      h('table', null,
        h('thead', null, h('tr', null, h('th', null, 'In text'), h('th', null, 'Dictionary form'), h('th', null, 'Meaning'))),
        h('tbody', null, shown.map(r => h('tr', { key: r.word },
          h('td', null, r.word),
          h('td', null, h('b', null, r.lemma), r.part && h('small', null, r.part)),
          h('td', null, r.meaning, r.alt ? h('small', null, `or: ${r.alt.lemma} — ${r.alt.meaning}`) : null)))))));
}

// ---------- Printing ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PRINT_CSS = `@page{margin:18mm}body{font:15px/1.5 'EB Garamond',Georgia,serif;color:#1c1917;margin:0}h1{font-size:26px;margin:0}.sub{color:#57534e;margin:2px 0 14px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:5px 6px;border-bottom:1px solid #d6d3d1;vertical-align:top}th{font:600 11px Inter,Arial,sans-serif;text-transform:uppercase;letter-spacing:.05em;color:#57534e}
.name{display:flex;gap:24px;margin:0 0 18px;font:13px Inter,Arial,sans-serif}.name span{flex:1;border-bottom:1px solid #1c1917;padding-bottom:2px}
.passage{counter-reset:line}.line{display:flex;gap:14px;align-items:baseline}.num{width:2.2em;text-align:right;color:#78716c;font-family:Inter,Arial,sans-serif;font-size:12px;flex:none}
.text{flex:1}.ruled .text{background-image:linear-gradient(to bottom,transparent calc(100% - 1px),#c8c2b8 1px);background-size:100% var(--lh)}
.directions{font:13px Inter,Arial,sans-serif;border:1px solid #d6d3d1;border-radius:6px;padding:8px 12px;margin:0 0 16px}
.gloss{margin-top:24px;page-break-before:auto}.gloss h2{font-size:18px;margin:0 0 6px}`;
export function printHtml(title, body) {
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400&family=Inter:wght@400;600&display=swap" rel="stylesheet"><style>${PRINT_CSS}</style></head><body>${body}</body></html>`;
  frame.onload = () => setTimeout(() => { frame.contentWindow.focus(); frame.contentWindow.print(); setTimeout(() => frame.remove(), 1000); }, 400);
  document.body.append(frame);
}

export function worksheetHtml({ lines, title, options, glossary }) {
  const lh = { wide: 2.6, extra: 3.4 }[options.spacing] || 2.6;
  const rows = lines.map(row => row.filter(w => !w.annotationBracket).map(w => w.text).join('').trim()).filter(Boolean);
  // Verse arrives one line per row; prose arrives as long rows, so split it into sentences.
  const verse = rows.length > 3;
  const printed = verse ? rows : rows.flatMap(r => r.split(/(?<=[.;:?!])\s+/)).filter(Boolean);
  const numberEvery = verse ? 5 : 1;
  const passage = printed.map((t, i) => `<div class="line"><span class="num">${options.numbers && ((i + 1) % numberEvery === 0 || i === 0) ? i + 1 : ''}</span><span class="text">${esc(t)}</span></div>`).join('');
  const gloss = options.glossary && glossary?.length ? `<section class="gloss"><h2>Vocabulary</h2><table><tbody>${glossary.map(g => `<tr><td><b>${esc(g.lemma)}</b></td><td>${esc(g.part)}</td><td>${esc(g.meaning)}</td></tr>`).join('')}</tbody></table></section>` : '';
  return `<h1>${esc(title)}</h1><p class="sub">Qualis Artifex</p>
  ${options.name ? '<div class="name"><span>Name</span><span>Date</span><span>Period</span></div>' : ''}
  ${options.directions ? `<div class="directions">${esc(options.directions)}</div>` : ''}
  <div class="passage ${options.ruled ? 'ruled' : ''}" style="--lh:${lh}em;line-height:${lh}em;font-size:${options.size}px">${passage}</div>${gloss}`;
}

export function WorksheetDialog({ React, words, title, onClose }) {
  const h = React.createElement;
  const dialog = React.useRef(null);
  const [opts, setOpts] = React.useState({ numbers: true, ruled: true, name: true, glossary: false, spacing: 'wide', size: 18, directions: 'Translate the passage. Mark each noun with its case and number above the word.' });
  const [busy, setBusy] = React.useState(false);
  const [glossary, setGlossary] = React.useState(null);
  React.useEffect(() => { dialog.current?.showModal(); }, []);
  const set = (k, v) => setOpts(o => ({ ...o, [k]: v }));
  const preview = worksheetHtml({ lines: words, title, options: opts, glossary });
  const ensureGlossary = async () => {
    if (glossary) return glossary;
    setBusy(true);
    const out = [];
    for (const item of uniqueWords(words)) { const e = (await lookupRanked(item.word))[0]; if (e && !out.some(g => g.lemma === e.lemma)) out.push({ lemma: e.lemma, part: e.part, meaning: e.meaning }); }
    out.sort((a, b) => a.lemma.localeCompare(b.lemma));
    setGlossary(out); setBusy(false); return out;
  };
  const toggleGlossary = async v => { set('glossary', v); if (v) await ensureGlossary(); };
  const print = async () => { const g = opts.glossary ? await ensureGlossary() : null; printHtml(`Worksheet — ${title}`, worksheetHtml({ lines: words, title, options: opts, glossary: g })); };
  const check = (k, label) => h('label', { className: 'qa-check' }, h('input', { type: 'checkbox', checked: opts[k], onChange: e => (k === 'glossary' ? toggleGlossary(e.target.checked) : set(k, e.target.checked)) }), label);
  return h('dialog', { ref: dialog, className: 'qa-study-dialog qa-worksheet-dialog', onClose, 'aria-labelledby': 'qa-ws-title' },
    h('div', { className: 'qa-share-head' }, h('h2', { id: 'qa-ws-title' }, 'Printable worksheet'), h('button', { type: 'button', className: 'qa-share-close', 'aria-label': 'Close', onClick: () => dialog.current.close() }, '×')),
    h('div', { className: 'qa-ws-layout' },
      h('div', { className: 'qa-ws-options' },
        check('numbers', 'Line numbers'), check('ruled', 'Writing lines'), check('name', 'Name / date / period'), check('glossary', busy ? 'Vocabulary list (loading…)' : 'Vocabulary list at the end'),
        h('label', null, 'Spacing', h('select', { value: opts.spacing, onChange: e => set('spacing', e.target.value) }, h('option', { value: 'wide' }, 'Wide'), h('option', { value: 'extra' }, 'Extra wide'))),
        h('label', null, 'Text size', h('select', { value: opts.size, onChange: e => set('size', +e.target.value) }, [16, 18, 20, 22].map(s => h('option', { key: s, value: s }, `${s} pt`)))),
        h('label', null, 'Directions (optional)', h('textarea', { value: opts.directions, rows: 3, onChange: e => set('directions', e.target.value) })),
        h('button', { type: 'button', className: 'qa-btn qa-btn-primary', onClick: print, disabled: busy }, 'Print worksheet')),
      h('div', { className: 'qa-ws-preview', 'aria-label': 'Preview' }, h('style', null, PRINT_CSS.replace(/body\{/, '.qa-ws-page{').replace('@page{margin:18mm}', '')), h('div', { className: 'qa-ws-page', dangerouslySetInnerHTML: { __html: preview } }))));
}

// ---------- Check my cases ----------
const CASES = ['nominative', 'genitive', 'dative', 'accusative', 'ablative', 'vocative', 'locative'];
export function caseForLabel(label) {
  const l = (label || '').toLowerCase();
  return CASES.find(c => l.startsWith(c.slice(0, 3)) && l.includes(c.slice(0, 4))) || null;
}
export function casesInEntries(entries) {
  const found = new Set();
  for (const e of entries || []) for (const f of e.forms || []) for (const c of CASES) if (f.toLowerCase().includes(c)) found.add(c);
  return found;
}
export async function checkCases(lines, legend, lookupFn = lookup) {
  const labels = legendFor(legend);
  const results = {};
  for (const w of lines.flat()) {
    if (!w.highlight) continue;
    const wanted = caseForLabel(labels[w.highlight]);
    if (!wanted) continue;
    const clean = lettersOnly(w.text);
    let entries = [];
    try { entries = await lookupFn(clean); } catch {}
    const possible = casesInEntries(entries);
    const status = !possible.size ? 'unknown' : possible.has(wanted) ? 'ok' : 'bad';
    results[w.id] = { status, color: w.highlight, word: w.text, wanted, possible: [...possible] };
  }
  return results;
}

export function CaseCheckBar({ React, loading, results, onSelect, onClose }) {
  const h = React.createElement;
  const list = Object.entries(results);
  const count = s => list.filter(([, r]) => r.status === s).length;
  const problems = list.filter(([, r]) => r.status !== 'ok');
  const [open, setOpen] = React.useState(true);
  return h('div', { className: 'qa-case-bar', role: 'region', 'aria-label': 'Case check' },
    h('div', { className: 'qa-case-summary' },
      h('strong', null, 'Check my cases'),
      loading ? h('span', null, 'Checking… (the first time loads the dictionary)') : list.length === 0 ? h('span', null, 'Highlight some words with a case color first.') : h(React.Fragment, null,
        h('span', { className: 'qa-case-ok' }, `✓ ${count('ok')} possible`),
        h('span', { className: 'qa-case-bad' }, `✗ ${count('bad')} can't be that case`),
        count('unknown') > 0 && h('span', { className: 'qa-case-unknown' }, `? ${count('unknown')} not checked`)),
      problems.length > 0 && h('button', { type: 'button', onClick: () => setOpen(!open) }, open ? 'Hide details' : 'Show details'),
      h('button', { type: 'button', className: 'qa-btn-quiet', onClick: onClose, 'aria-label': 'Close case check' }, '×')),
    open && problems.length > 0 && h('ul', null, problems.map(([id, r]) => h('li', { key: id },
      h('button', { type: 'button', onClick: () => onSelect(id) }, h('b', null, lettersOnly(r.word))),
      r.status === 'bad'
        ? ` is marked ${r.wanted}, but this form can only be ${r.possible.join(', ')}.`
        : ' isn’t a noun, adjective, or pronoun form the dictionary recognizes, so it wasn’t checked.'))),
    h('p', { className: 'qa-case-note' }, '✓ means the form can be that case — the context still decides. Only colors labeled with a case name are checked.'));
}
