// Study tools layered on the annotator: scansion, tap-to-connect (phones),
// a passage word list, a printable worksheet, and "Check my cases".
import { COLORS, DEFAULT_LEGEND, legendFor } from './enhancements.js?v=20261122-qol-1';

let dictionaryModule = null;
const dictionary = () => (dictionaryModule ||= import('./dictionary/open-words.js?v=2026-11-22-1'));
export const lookup = async word => (await dictionary()).lookupLatinWord(word);

// ---------- Latin syllables ----------
const VOWEL = 'aeiouyāēīōūȳăĕĭŏŭäëïöüÿ';
const isVowel = ch => !!ch && VOWEL.includes(ch.toLowerCase());
const plain = ch => ch.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const DIPHTHONGS = ['ae', 'au', 'oe'];
// 'eu' and 'ui' are diphthongs only in a handful of short words.
const EU_WORDS = ['heu', 'ceu', 'seu', 'neu', 'eheu'], UI_WORDS = ['cui', 'huic', 'cuique', 'huicque'];
const MUTE = 'pbtdcgf', LIQUID = 'lr';
export const lettersOnly = text => text.replace(/[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſȲȳ]/g, '');

// Split a Latin word into syllables. Returns [{text, long, short}] where long/short are
// what the spelling alone can tell (macron or diphthong = long by nature; vowel before vowel = short).
export function syllabify(raw) {
  const w = lettersOnly(raw);
  if (!w) return [];
  const chars = [...w];
  const lower = chars.map(plain);
  // Mark consonantal i/u: qu, ngu+vowel, initial i/u before a vowel, i/u between vowels.
  const consonant = chars.map(() => false);
  for (let i = 0; i < chars.length; i++) {
    const c = lower[i], next = lower[i + 1], prev = lower[i - 1];
    if (c === 'u' && (prev === 'q' || (prev === 'g' && lower[i - 2] === 'n' && isVowel(next)))) consonant[i] = true;
    else if ((c === 'i' || c === 'u') && isVowel(next) && (i === 0 || (isVowel(prev) && !consonant[i - 1]))) consonant[i] = true;
    if (c === 'u' && i > 0 && consonant[i] && i === 0) consonant[i] = true;
  }
  // Find vowel nuclei (diphthongs count once).
  const nuclei = [];
  for (let i = 0; i < chars.length; i++) {
    if (!isVowel(chars[i]) || consonant[i]) continue;
    const pair = lower[i] + (lower[i + 1] || '');
    const word = lower.join('');
    const special = (pair === 'eu' && EU_WORDS.includes(word)) || (pair === 'ui' && UI_WORDS.includes(word));
    if ((DIPHTHONGS.includes(pair) || special) && isVowel(chars[i + 1]) && !consonant[i + 1] && !/[̈]/.test(chars[i + 1].normalize('NFD'))) {
      nuclei.push({ start: i, end: i + 1, diphthong: true }); i++;
    } else nuclei.push({ start: i, end: i, diphthong: false });
  }
  if (!nuclei.length) return [{ text: w, long: false, short: false }];
  // Decide where each consonant cluster splits.
  const cuts = [];
  for (let n = 0; n < nuclei.length - 1; n++) {
    const from = nuclei[n].end + 1, to = nuclei[n + 1].start; // consonants are [from, to)
    // Group the consonants into units (qu, ph, th, ch count as one).
    const units = [];
    for (let k = from; k < to; k++) {
      const two = lower[k] + (lower[k + 1] || '');
      units.push({ start: k, letter: lower[k] });
      if (['qu', 'ph', 'th', 'ch'].includes(two) && k + 1 < to) k++;
    }
    let cut;
    if (units.length <= 1) cut = from;                                                   // V-CV
    else if (units.length === 2 && MUTE.includes(units[0].letter) && LIQUID.includes(units[1].letter)) cut = from; // V-pr
    else cut = units[1].start;                                                            // VC-CV
    cuts.push(cut);
  }
  const out = [];
  let start = 0;
  nuclei.forEach((nucleus, n) => {
    const end = n < cuts.length ? cuts[n] : chars.length;
    const text = chars.slice(start, end).join('');
    const vowelChars = chars.slice(nucleus.start, nucleus.end + 1).join('');
    const macron = /[āēīōūȳ]/i.test(vowelChars);
    const nextNucleus = nuclei[n + 1];
    const vowelBeforeVowel = !nucleus.diphthong && nextNucleus && nextNucleus.start === nucleus.end + 1;
    out.push({ text, long: macron || nucleus.diphthong, short: vowelBeforeVowel && !macron, coda: chars.slice(nucleus.end + 1, end).map(plain).join('') });
    start = end;
  });
  return out;
}

// Suggest marks across the passage: long by nature (macron/diphthong) or position
// (two consonants or x/z follow, also across word breaks), short before another vowel,
// and elision (final vowel or -m before a word starting with a vowel or h).
export function suggestScansion(lines) {
  return lines.map(row => {
    const words = row.filter(w => !/^\s+$/.test(w.text) && !w.annotationBracket);
    const sylls = words.map(w => syllabify(w.text));
    const firstLetters = words.map(w => plain(lettersOnly(w.text)[0] || ''));
    const result = new Map();
    words.forEach((w, wi) => {
      const s = sylls[wi];
      if (!s.length) return;
      const marks = (w.scansion?.marks || []).slice(0, s.length);
      s.forEach((syl, si) => {
        if (marks[si]) return;
        const isLast = si === s.length - 1;
        const nextOnset = isLast ? (firstLetters[wi + 1] || '') : plain(s[si + 1].text[0] || '');
        const nextOnset2 = isLast ? plain(lettersOnly(words[wi + 1]?.text || '')[1] || '') : plain(s[si + 1].text[1] || '');
        const coda = syl.coda || '';
        const consonantsAfter = coda.replace(/[^bcdfghjklmnpqrstvwxz]/g, '').length + (nextOnset && !isVowel(nextOnset) && nextOnset !== 'h' ? 1 : 0)
          + (!isLast && nextOnset && !isVowel(nextOnset) && nextOnset2 && !isVowel(nextOnset2) && !(MUTE.includes(nextOnset) && LIQUID.includes(nextOnset2)) ? 1 : 0);
        const doubleLetter = /[xz]/.test(coda + nextOnset);
        if (isLast && wi < words.length - 1) {
          const end = plain(lettersOnly(w.text).slice(-1)), end2 = plain(lettersOnly(w.text).slice(-2));
          const nextWord = plain(lettersOnly(words[wi + 1]?.text || ''));
          // Initial i before a vowel (Iūnō, iam) is a consonant, so it blocks elision.
          const consonantalI = nextWord[0] === 'i' && isVowel(nextWord[1]);
          const nextStartsVowel = (isVowel(firstLetters[wi + 1]) && !consonantalI) || firstLetters[wi + 1] === 'h';
          if (nextStartsVowel && (isVowel(end) || (end === 'm' && isVowel(end2[0])))) { marks[si] = 'E'; return; }
        }
        if (syl.long || doubleLetter || consonantsAfter >= 2) marks[si] = 'L';
        else if (syl.short) marks[si] = 'S';
      });
      if (marks.some(Boolean)) result.set(w.id, marks);
    });
    return row.map(w => result.has(w.id) ? { ...w, scansion: { ...(w.scansion || {}), marks: result.get(w.id) } } : w);
  });
}

export function updateSyllable(word, index, tool) {
  const s = { marks: [], feet: [], caesura: [], ...(word.scansion || {}) };
  if (tool === 'foot' || tool === 'caesura') {
    const key = tool === 'foot' ? 'feet' : 'caesura';
    const set = new Set(s[key]);
    set.has(index) ? set.delete(index) : set.add(index);
    s[key] = [...set].sort((a, b) => a - b);
  } else {
    const order = [undefined, 'L', 'S', 'E'];
    const marks = [...s.marks];
    marks[index] = order[(order.indexOf(marks[index] || undefined) + 1) % order.length];
    s.marks = marks;
  }
  const empty = !s.marks.some(Boolean) && !s.feet.length && !s.caesura.length;
  const { scansion, ...rest } = word;
  return empty ? rest : { ...rest, scansion: s };
}

const MARK = { L: '¯', S: '˘', E: '' };
export function ScansionRow({ React, word, editing, onSyllable }) {
  const h = React.createElement;
  const sylls = syllabify(word.text);
  if (!sylls.length) return null;
  const s = word.scansion || {};
  return h('span', { className: `qa-scan-row ${editing ? 'is-editing' : ''}` },
    sylls.map((syl, i) => h(React.Fragment, { key: i },
      h(editing ? 'button' : 'span', {
        type: editing ? 'button' : undefined,
        className: `qa-syl qa-syl-${s.marks?.[i] || 'none'}`,
        title: editing ? 'Tap to mark' : undefined,
        onClick: editing ? e => { e.stopPropagation(); onSyllable(word.id, i); } : undefined,
      }, h('i', null, MARK[s.marks?.[i]] || ''), syl.text.toLowerCase()),
      s.caesura?.includes(i) ? h('b', { className: 'qa-caesura' }, '‖') : s.feet?.includes(i) ? h('b', { className: 'qa-foot' }, '|') : null)));
}

export function ScansionBar({ React, tool, onTool, onSuggest, onClear, onDone }) {
  const h = React.createElement;
  const t = (id, label, hint) => h('button', { type: 'button', className: tool === id ? 'is-on' : '', 'aria-pressed': tool === id, onClick: () => onTool(id), title: hint }, label);
  return h('div', { className: 'qa-scan-bar', role: 'region', 'aria-label': 'Scansion' },
    h('strong', null, 'Scansion'),
    h('span', { className: 'qa-scan-tools' }, t('mark', '¯ ˘ Mark syllables', 'Tap a syllable: long ¯ → short ˘ → elided → blank'), t('foot', '| Foot breaks', 'Tap the syllable that ends a foot'), t('caesura', '‖ Caesura', 'Tap the syllable before the caesura')),
    h('button', { type: 'button', onClick: onSuggest, title: 'Fill in syllables whose length the spelling shows: diphthongs, macrons, position, vowel before vowel, and elisions. Check them — meter is up to you.' }, 'Suggest marks'),
    h('button', { type: 'button', onClick: onClear }, 'Clear'),
    h('span', { className: 'qa-scan-help' }, tool === 'mark' ? 'Tap a syllable to cycle: long ¯, short ˘, elided, blank.' : tool === 'foot' ? 'Tap the last syllable of each foot.' : 'Tap the syllable just before the caesura.'),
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
