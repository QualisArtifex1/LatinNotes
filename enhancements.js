// Classroom quality-of-life features layered on the annotator:
// autosave + restore, a passage color key, a quick dictionary
// popup, a keyboard-shortcut sheet, and a resizable commentary panel.

export const AUTOSAVE_KEY = 'qa-autosave';
export const HOME_URL = 'https://qualisartifex.com/';
export const COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];
// Default meaning of each highlight color (the six cases). A passage can rename any of them.
export const DEFAULT_LEGEND = { red: 'Nominative', orange: 'Dative', yellow: 'Vocative', green: 'Genitive', blue: 'Accusative', purple: 'Ablative' };
export const legendFor = legend => ({ ...DEFAULT_LEGEND, ...Object.fromEntries(Object.entries(legend || {}).filter(([, v]) => v)) });
// Phones and larger screens remember their own commentary height.
const panelHeightKey = () => `qa-commentary-height${window.innerWidth < 640 ? '-phone' : ''}`;

// ---------- Autosave ----------
export function readAutosave() {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!Array.isArray(data.linesOfWords) || !data.linesOfWords.flat().length) return null;
    return data;
  } catch { return null; }
}
export function writeAutosave(session) {
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ ...session, timestamp: Date.now() }));
    return true;
  } catch { return false; }
}
export function clearAutosave() {
  try { localStorage.removeItem(AUTOSAVE_KEY); } catch {}
}
export function passageTitle(words) {
  try {
    const key = localStorage.getItem('qa-commentary-current-reading');
    if (key) return key.includes('||') ? key.split('||')[1] : key;
  } catch {}
  const first = (words || []).flat().filter(w => w.text.trim()).slice(0, 4).map(w => w.text).join(' ');
  return first ? `${first}…` : 'Untitled passage';
}
function timeLabel(ts) {
  const d = new Date(ts), today = new Date();
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return d.toDateString() === today.toDateString() ? `today at ${time}` : `${d.toLocaleDateString()} at ${time}`;
}

export function RestoreBanner({ React, data, onRestore, onDiscard }) {
  const h = React.createElement;
  if (!data) return null;
  const words = data.linesOfWords.flat();
  const marked = words.filter(w => w.highlight || w.underline || w.participle || w.marker || w.interlinearNote).length;
  return h('div', { className: 'qa-restore', role: 'status' },
    h('div', null,
      h('strong', null, 'Continue where you left off?'),
      h('p', null, `${data.title || passageTitle(data.linesOfWords)} · ${marked} marked word${marked === 1 ? '' : 's'} · saved ${timeLabel(data.timestamp)}`)),
    h('div', { className: 'qa-restore-actions' },
      h('button', { type: 'button', className: 'qa-btn qa-btn-primary', onClick: onRestore }, 'Restore'),
      h('button', { type: 'button', className: 'qa-btn', onClick: onDiscard }, 'Start fresh')));
}

export function SaveStatus({ React, status }) {
  const h = React.createElement;
  if (!status) return null;
  return h('span', { className: `qa-save-status ${status.ok ? '' : 'is-error'}`, 'aria-live': 'polite' },
    status.ok ? `✓ Draft autosaved ${new Date(status.time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : '⚠ Draft could not be saved');
}

// Hover card for a saved slot: which reading it is, its opening words, and when it was saved.
export function slotSummary(slot) {
  try {
    const data = JSON.parse(localStorage.getItem(`qualis-artifex-save-${slot}`) || 'null');
    if (!data || !Array.isArray(data.linesOfWords)) return null;
    const words = data.linesOfWords.flat().filter(w => w.text.trim() && !w.annotationBracket);
    const snippet = words.slice(0, 8).map(w => w.text).join(' ') + (words.length > 8 ? ' …' : '');
    const marked = words.filter(w => w.highlight || w.underline || w.participle || w.marker || w.interlinearNote).length;
    return { title: data.title || null, snippet, marked, time: data.timestamp ? timeLabel(data.timestamp) : null };
  } catch { return null; }
}
export function SlotPreview({ React, slot }) {
  const h = React.createElement;
  const info = slotSummary(slot);
  if (!info) return null;
  return h('span', { className: 'qa-slot-tip', role: 'tooltip' },
    info.title && h('strong', null, info.title),
    h('em', null, info.snippet),
    h('small', null, [`${info.marked} marked`, info.time && `saved ${info.time}`].filter(Boolean).join(' · ')));
}

// ---------- Color key ----------
export function ColorKey({ React, legend, onChange, words, disabled }) {
  const h = React.createElement;
  const [editing, setEditing] = React.useState(null);
  const [draft, setDraft] = React.useState('');
  const labels = legendFor(legend);
  const used = new Set((words || []).flat().map(w => w.highlight).filter(Boolean));
  const start = c => { if (disabled) return; setEditing(c); setDraft(labels[c]); };
  // An empty or default label clears the override, so the color goes back to its default case.
  const commit = () => {
    const value = draft.trim();
    const next = { ...legend };
    if (!value || value === DEFAULT_LEGEND[editing]) delete next[editing]; else next[editing] = value;
    onChange(next); setEditing(null);
  };
  const changed = COLORS.some(c => legend?.[c]);
  return h('div', { className: 'qa-color-key', 'aria-label': 'Color key' },
    h('span', { className: 'qa-color-key-title' }, 'Color key'),
    COLORS.map(c =>
      editing === c
        ? h('form', { key: c, className: 'qa-key-item is-editing', onSubmit: e => { e.preventDefault(); commit(); } },
            h('span', { className: `qa-swatch qa-highlight-${c}` }),
            h('input', { autoFocus: true, value: draft, maxLength: 30, placeholder: DEFAULT_LEGEND[c], 'aria-label': `Label for ${c}`, onChange: e => setDraft(e.target.value), onFocus: e => e.target.select(), onBlur: commit, onKeyDown: e => { if (e.key === 'Escape') setEditing(null); } }))
        : h('button', { key: c, type: 'button', className: `qa-key-item ${used.has(c) ? 'is-used' : ''} ${legend?.[c] ? 'is-custom' : ''}`, onClick: () => start(c), title: disabled ? labels[c] : `Click to rename ${c} (default: ${DEFAULT_LEGEND[c]})` },
            h('span', { className: `qa-swatch qa-highlight-${c}` }),
            h('span', null, labels[c]))),
    changed && !disabled && h('button', { type: 'button', className: 'qa-key-reset', onClick: () => onChange({}), title: 'Go back to the default case colors' }, 'Reset to cases'));
}
// Static color key for the PDF: only the colors actually used, with their labels.
export function PrintColorKey({ React, legend, words }) {
  const h = React.createElement;
  const labels = legendFor(legend);
  const used = new Set((words || []).flat().map(w => w.highlight).filter(Boolean));
  const shown = COLORS.filter(c => used.has(c));
  if (!shown.length) return null;
  return h('div', { className: 'qa-pdf-legend' },
    h('b', null, 'Color key'),
    shown.map(c => h('span', { key: c }, h('i', { className: `qa-highlight-${c}` }), labels[c])));
}

// ---------- Quick dictionary popup ----------
let dictionaryModule = null;
function loadDictionary() {
  dictionaryModule ||= import('./dictionary/open-words.js?v=2026-11-22-1');
  return dictionaryModule;
}
export function QuickGloss({ React, word, wordId, onOpenFull, onClose }) {
  const h = React.createElement;
  const [state, setState] = React.useState({ loading: true });
  const [pos, setPos] = React.useState(null);
  React.useEffect(() => {
    let live = true;
    setState({ loading: true });
    loadDictionary().then(m => m.lookupLatinWord(word)).then(entries => live && setState({ entries }), () => live && setState({ error: true }));
    return () => { live = false; };
  }, [word]);
  React.useEffect(() => {
    document.querySelector(`[data-word-id="${wordId}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [wordId]);
  React.useLayoutEffect(() => {
    const place = () => {
      const el = document.querySelector(`[data-word-id="${wordId}"]`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const width = Math.min(360, window.innerWidth - 24);
      const left = Math.max(12, Math.min(r.left + r.width / 2 - width / 2, window.innerWidth - width - 12));
      const below = r.bottom + 12 + 240 < vh;
      // Keep the popup on screen even while its word is scrolling into view.
      const top = Math.min(Math.max(12, r.bottom + 12), vh - 120);
      const bottom = Math.min(Math.max(12, vh - r.top + 12), vh - 120);
      setPos({ left, width, top: below ? top : undefined, bottom: below ? undefined : bottom });
    };
    place();
    const ed = document.getElementById('editor-container');
    ed?.addEventListener('scroll', place); window.addEventListener('resize', place);
    return () => { ed?.removeEventListener('scroll', place); window.removeEventListener('resize', place); };
  }, [wordId, state]);
  React.useEffect(() => {
    const esc = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  if (!pos) return null;
  const entries = state.entries || [];
  return h('div', { className: 'qa-gloss', role: 'dialog', 'aria-label': `Dictionary: ${word}`, style: pos },
    h('div', { className: 'qa-gloss-head' },
      h('span', { className: 'qa-gloss-word' }, word),
      h('button', { type: 'button', className: 'qa-gloss-close', onClick: onClose, 'aria-label': 'Close' }, '×')),
    state.loading && h('p', { className: 'qa-gloss-muted' }, 'Looking up… (first lookup loads the dictionary)'),
    state.error && h('p', { className: 'qa-gloss-muted' }, 'The dictionary could not be loaded.'),
    !state.loading && !state.error && entries.length === 0 && h('p', { className: 'qa-gloss-muted' }, 'No dictionary match for this form.'),
    entries.slice(0, 3).map(e => h('div', { key: e.id, className: 'qa-gloss-entry' },
      h('div', { className: 'qa-gloss-lemma' }, e.lemma, h('span', null, e.part)),
      h('div', { className: 'qa-gloss-meaning' }, (e.senses?.length ? e.senses : [e.meaning]).slice(0, 2).join('; ')),
      e.forms?.length > 0 && h('div', { className: 'qa-gloss-forms' }, e.forms.slice(0, 4).map(f => h('span', { key: f }, f))))),
    entries.length > 3 && h('p', { className: 'qa-gloss-muted' }, `+${entries.length - 3} more`),
    h('button', { type: 'button', className: 'qa-gloss-full', onClick: onOpenFull }, 'Open full dictionary entry →'));
}

// ---------- Collapsed tools: floating palette ----------
const TOOLS_KEY = 'qa-tools-hidden';
export function readToolsHidden() { try { return localStorage.getItem(TOOLS_KEY) === '1'; } catch { return false; } }
export function writeToolsHidden(v) { try { localStorage.setItem(TOOLS_KEY, v ? '1' : '0'); } catch {} }

// Shown above the selected word while the toolbar is hidden.
export function FloatingPalette({ React, wordId, current, legend, onHighlight, onUnderline, onParticiple, onLookup, onNote, onClear, onConnect, canLookup }) {
  const h = React.createElement;
  const [pos, setPos] = React.useState(null);
  const box = React.useRef(null);
  React.useLayoutEffect(() => {
    const place = () => {
      const el = document.querySelector(`[data-word-id="${wordId}"]`);
      if (!el) return setPos(null);
      const r = el.getBoundingClientRect();
      const width = box.current?.offsetWidth || 400;
      const left = Math.max(8, Math.min(r.left + r.width / 2 - width / 2, window.innerWidth - width - 8));
      const above = r.top - 64 > 60;
      setPos({ left, top: above ? r.top - 60 : r.bottom + 12 });
    };
    place();
    const ed = document.getElementById('editor-container');
    ed?.addEventListener('scroll', place); window.addEventListener('resize', place);
    // Measure once rendered so the palette never runs off the edge.
    const raf = requestAnimationFrame(place);
    return () => { cancelAnimationFrame(raf); ed?.removeEventListener('scroll', place); window.removeEventListener('resize', place); };
  }, [wordId]);
  if (!pos) return null;
  const tool = (label, title, onClick, extra = {}) => h('button', { type: 'button', title, 'aria-label': title, onMouseDown: e => e.preventDefault(), onClick, ...extra }, label);
  return h('div', { ref: box, className: 'qa-palette', role: 'toolbar', 'aria-label': 'Mark this word', style: pos },
    COLORS.map(c => tool('', `${legendFor(legend)[c]} [${c[0].toUpperCase()}]`, () => onHighlight(c), { key: c, className: `qa-palette-color qa-highlight-${c} ${current?.highlight === c ? 'is-on' : ''}` })),
    h('span', { className: 'qa-palette-sep' }),
    tool('U', 'Underline [U]', onUnderline, { className: `qa-palette-u ${current?.underline ? 'is-on' : ''}` }),
    tool('P', 'Participle [Shift + U]', onParticiple, { 'aria-pressed': !!current?.participle, className: `qa-palette-u qa-dashed-glyph ${current?.participle ? 'is-on' : ''}` }),
    tool('📖', 'Look up [L]', onLookup, { disabled: !canLookup }),
    tool('✎', 'Interlinear note [N]', onNote),
    onConnect && tool('🔗', 'Connect to another word', onConnect, { className: 'qa-mobile-only' }),
    tool('✕', 'Clear marks [X]', onClear, { className: 'qa-palette-clear' }));
}

// ---------- Shortcut sheet ----------
const SHORTCUTS = [
  ['Click a word', 'Select it'], ['Drag word → word', 'Connect two words'],
  ['R O Y G B P', 'Highlight red / orange / yellow / green / blue / purple (default: nominative / dative / vocative / genitive / accusative / ablative)'],
  ['U', 'Underline'], ['Shift + U', 'Participle (dashed underline)'], ['1 – 5', 'Add marker ① – ⑤'], ['Shift + A  Shift + B  Shift + C', 'Add marker Ⓐ Ⓑ Ⓒ'], ['\\', 'Bold divider line after the word'], ['[  ]', 'Square brackets'], ['<  >', 'Caret brackets'],
  ['T', 'Hide / show the toolbar'], ['C', 'Turn commentary on / off'], ['V  L', 'Quick dictionary look-up'], ['N', 'Add interlinear note'], ['Backspace  X', 'Clear marks on word'],
  ['Space', 'Skip to next word'], ['← → ↑ ↓', 'Move to the previous / next word, or the word above / below'], ['Esc', 'Close popups'],
  ['Ctrl/Cmd + Z', 'Undo'], ['Ctrl/Cmd + Shift + Z', 'Redo'], ['Alt/Option + Shift + R', 'Reading view'], ['?', 'Show this list'],
];
export function showShortcuts() {
  let dialog = document.getElementById('qa-shortcuts');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'qa-shortcuts';
    dialog.setAttribute('aria-labelledby', 'qa-shortcuts-title');
    dialog.innerHTML = `<h2 id="qa-shortcuts-title">Keyboard shortcuts</h2><dl>${SHORTCUTS.map(([k, v]) => `<dt>${k.split(/\s{2,}/).map(x => `<kbd>${x}</kbd>`).join(' ')}</dt><dd>${v}</dd>`).join('')}</dl><button type="button" class="qa-btn qa-btn-primary">Got it</button>`;
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    document.body.append(dialog);
  }
  if (!dialog.open) dialog.showModal();
}

// ---------- Resizable commentary panel ----------
function enhancePanel(panel) {
  if (panel.querySelector('.qa-resize-handle')) return;
  const body = panel.querySelector('.qa-panel-body');
  if (!body) return;
  try { const saved = +localStorage.getItem(panelHeightKey()); if (saved) body.style.height = `${saved}px`; } catch {}
  const handle = document.createElement('div');
  handle.className = 'qa-resize-handle';
  handle.setAttribute('role', 'separator');
  handle.setAttribute('aria-orientation', 'horizontal');
  handle.setAttribute('aria-label', 'Drag to resize commentary');
  handle.tabIndex = 0;
  handle.title = 'Drag to make the commentary taller or shorter';
  const setHeight = px => {
    // Always leave room for a few lines of the Latin text above the panel.
    const editor = document.getElementById('editor-container');
    const current = body.getBoundingClientRect().height;
    const max = Math.max(120, current + (editor ? editor.clientHeight - 180 : 0));
    const value = Math.round(Math.min(max, Math.max(90, px)));
    body.style.height = `${value}px`;
    try { localStorage.setItem(panelHeightKey(), String(value)); } catch {}
  };
  handle.addEventListener('pointerdown', e => {
    e.preventDefault();
    const startY = e.clientY, startH = body.getBoundingClientRect().height;
    handle.setPointerCapture(e.pointerId);
    const move = ev => setHeight(startH + (startY - ev.clientY));
    const up = () => { handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); };
    handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up);
  });
  handle.addEventListener('keydown', e => {
    const h0 = body.getBoundingClientRect().height;
    if (e.key === 'ArrowUp') { e.preventDefault(); setHeight(h0 + 30); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHeight(h0 - 30); }
  });
  panel.prepend(handle);
}

export function flashMessage(text) {
  let el = document.getElementById('qa-flash');
  if (!el) { el = document.createElement('div'); el.id = 'qa-flash'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = text; el.classList.add('is-on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('is-on'), 2200);
}

export function installGlobalEnhancements() {
  if (window.__qaEnhancements) return;
  window.__qaEnhancements = true;
  window.addEventListener('keydown', e => {
    if (e.key.toLowerCase() !== 'c' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (e.target.closest?.('input,textarea,select,[contenteditable=true]') || document.querySelector('dialog[open]')) return;
    const toggle = document.getElementById('qa-commentary-toggle');
    if (toggle) { e.preventDefault(); toggle.click(); return; }
    if (document.getElementById('editor-container')) flashMessage('No commentary is available for this passage.');
  });
  window.addEventListener('keydown', e => {
    const question = e.key === '?' || (e.key === '/' && e.shiftKey);
    if (!question || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.('input,textarea,select,[contenteditable=true]')) return;
    e.preventDefault();
    showShortcuts();
  });
  new MutationObserver(() => {
    const panel = document.getElementById('qa-commentary-panel');
    if (panel) enhancePanel(panel);
  }).observe(document.body, { childList: true, subtree: true });
}
