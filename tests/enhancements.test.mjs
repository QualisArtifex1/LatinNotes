import assert from 'node:assert/strict';
const store = new Map();
globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
const E = await import('../enhancements.js');
const { encodeSnapshot, decodeSnapshot } = await import('../snapshot.js');

const words = [[{ id: 'a', text: 'Gallia', highlight: 'red' }, { id: 'b', text: 'est' }]];

// Default case labels, with per-passage overrides.
assert.equal(E.legendFor({}).red, 'Nominative');
assert.equal(E.legendFor({}).purple, 'Ablative');
assert.equal(E.legendFor({ blue: 'Direct objects', red: '' }).blue, 'Direct objects');
assert.equal(E.legendFor({ red: '' }).red, 'Nominative');

// Autosave round trip.
assert.equal(E.readAutosave(), null);
assert(E.writeAutosave({ linesOfWords: words, lines: [], translation: '', notes: '', fontSize: 48, lineSpacing: 32, legend: { red: 'Subjects' } }));
assert.equal(E.readAutosave().legend.red, 'Subjects');
E.clearAutosave(); assert.equal(E.readAutosave(), null);

// Titles prefer the chosen reading.
store.set('qa-commentary-current-reading', 'De Bello Gallico, 1.1');
assert.equal(E.passageTitle(words), 'De Bello Gallico, 1.1');

// Snapshots carry the color key and drop bad labels.
const session = { words, lines: [], translation: '', notes: '', fontSize: 48, lineSpacing: 32, legend: { red: 'Subjects', blue: 'Verbs', pink: 'nope' } };
const { code } = await encodeSnapshot(session);
assert.deepEqual((await decodeSnapshot(code)).session.legend, { red: 'Subjects', blue: 'Verbs' });
// Sender name travels with the shared copy.
const named = await encodeSnapshot(session, '  Marcus  ');
assert.equal((await decodeSnapshot(named.code)).from, 'Marcus');
assert.equal((await decodeSnapshot((await encodeSnapshot(session, '')).code)).from, undefined);
console.log('PASS: sender name, default case colors, autosave round trip, passage titles, color key in snapshots.');
