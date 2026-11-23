import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const T = await import('../study-tools.js');
const { encodeSnapshot, decodeSnapshot } = await import('../snapshot.js');
// Scansion marks: add, move between words, delete, clear.
let lines = [[{ id: 'a', text: 'Arma' }, { id: 's', text: ' ' }, { id: 'b', text: 'virumque' }]];
lines = T.addScanMark(lines, 'a', 'L', 0.3, 'm1');
lines = T.addScanMark(lines, 'a', 'S', 0.8, 'm2');
lines = T.addScanMark(lines, 'b', 'Q', 0.5, 'bad');
assert.deepEqual(lines[0][0].scanMarks, [{ id: 'm1', t: 'L', x: 0.3 }, { id: 'm2', t: 'S', x: 0.8 }]);
assert.equal(lines[0][2].scanMarks, undefined, 'unknown symbols are ignored');
lines = T.moveScanMark(lines, 'm2', 'b', 9);
assert.deepEqual(lines[0][2].scanMarks, [{ id: 'm2', t: 'S', x: 1.6 }], 'moved and clamped');
assert.equal(lines[0][0].scanMarks.length, 1);
lines = T.removeScanMark(lines, 'm1');
assert.equal(lines[0][0].scanMarks, undefined, 'empty list removed');
assert.equal(T.countScanMarks(lines), 1);
assert.equal(T.countScanMarks(T.clearScanMarks(lines)), 0);
assert.deepEqual(T.SCAN_MARKS.map(m => m.t), ['L', 'S', 'F', 'X', 'U']);

// Shared copies keep marks and drop bad ones.
const session = { words: [[{ id: 'a', text: 'arma', scanMarks: [{ id: 'k', t: 'U', x: 1.1 }, { id: 'z', t: 'Q', x: 0 }] }]], lines: [], translation: '', notes: '', fontSize: 48, lineSpacing: 32 };
assert.deepEqual((await decodeSnapshot((await encodeSnapshot(session)).code)).session.words[0][0].scanMarks, [{ id: 'k', t: 'U', x: 1.1 }]);

// Dictionary ranking: common, non-imperative entries first; duplicate headwords merge.
const ranked = T.rankEntries([
  { lemma: 'armo, armare', part: 'verb', meaning: 'equip', forms: ['present · active · imperative · 2nd person · singular'], metadata: { frequency: 'A' } },
  { lemma: 'armum, armi', part: 'noun · neuter', meaning: 'arms', forms: ['nominative · plural · neuter'], metadata: { frequency: 'A' } },
]);
assert.equal(ranked[0].lemma, 'armum, armi');

// Word list de-duplicates and skips punctuation and brackets.
assert.deepEqual(T.uniqueWords([[{ text: 'Arma' }, { text: ' ' }, { text: 'arma,' }, { text: '[', annotationBracket: true }]]).map(u => u.word), ['Arma']);

// Worksheet: prose is split into sentences; verse keeps its lines.
const prose = T.worksheetHtml({ lines: [[{ text: 'Gallia est omnis divisa. Hi omnes differunt.' }]], title: 'T', options: { numbers: true, spacing: 'wide', size: 18 } });
assert.equal((prose.match(/class="line"/g) || []).length, 2);

// Check my cases: only case-labelled colors are checked.
assert.equal(T.caseForLabel('Nominative'), 'nominative');
assert.equal(T.caseForLabel('Direct object'), null);
const fake = async word => ({ tres: [{ forms: ['nominative · plural · masculine', 'accusative · plural · masculine'] }], Gallia: [{ forms: ['nominative · singular · feminine'] }], incolunt: [{ forms: ['present · active · indicative · 3rd person · plural'] }] })[word] || [];
const results = await T.checkCases([[{ id: 'a', text: 'Gallia', highlight: 'red' }, { id: 'b', text: 'tres,', highlight: 'green' }, { id: 'c', text: 'incolunt', highlight: 'red' }, { id: 'd', text: 'est', highlight: 'blue' }]], { blue: 'Verbs' }, fake);
assert.equal(results.a.status, 'ok');
assert.equal(results.b.status, 'bad');
assert.deepEqual(results.b.possible.sort(), ['accusative', 'nominative']);
assert.equal(results.c.status, 'unknown');
assert.equal(results.d, undefined, 'renamed colors are not checked');
console.log('PASS: scansion marks (add, move, delete, clear, shared), dictionary ranking, word list, worksheet lines, case checking.');
