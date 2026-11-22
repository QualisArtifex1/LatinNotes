import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const T = await import('../study-tools.js');
const { encodeSnapshot, decodeSnapshot } = await import('../snapshot.js');
const split = w => T.syllabify(w).map(s => s.text).join('-');

// Syllables: qu, muta cum liquida, consonantal i, diphthongs, digraphs, enclitics.
assert.equal(split('virumque'), 'vi-rum-que');
assert.equal(split('Lāvīniaque'), 'Lā-vī-ni-a-que');
assert.equal(split('patrēs'), 'pa-trēs');
assert.equal(split('Trōiae'), 'Trō-iae');
assert.equal(split('deum'), 'de-um');
assert.equal(split('huic'), 'huic');
assert.equal(split('aethera'), 'ae-the-ra');
assert.equal(split('pulcherrima'), 'pul-cher-ri-ma');
assert(T.syllabify('canō')[1].long, 'macron = long');
assert(T.syllabify('Ītaliam')[2].short, 'vowel before vowel = short');

// Suggested marks: position, elision, and no elision before consonantal i.
const line = text => [text.split(' ').flatMap((t, i) => [{ id: 'w' + i, text: t }, { id: 's' + i, text: ' ' }])];
const marks = (text, word) => T.suggestScansion(line(text))[0].find(w => w.text === word)?.scansion?.marks || [];
assert.equal(marks('Arma virumque canō', 'Arma')[0], 'L');
assert.equal(marks('multum ille et', 'multum')[1], 'E');
assert.equal(marks('memorem Iūnōnis', 'memorem')[2], undefined);

// Tapping cycles long → short → elided → blank; foot and caesura toggle.
let w = { id: 'a', text: 'arma' };
for (const expected of ['L', 'S', 'E']) { w = T.updateSyllable(w, 0, 'mark'); assert.equal(w.scansion.marks[0], expected); }
w = T.updateSyllable(w, 0, 'mark'); assert.equal(w.scansion, undefined);
w = T.updateSyllable(w, 1, 'foot'); assert.deepEqual(w.scansion.feet, [1]);
w = T.updateSyllable(w, 1, 'caesura'); assert.deepEqual(w.scansion.caesura, [1]);

// Snapshots keep scansion.
const session = { words: [[{ id: 'a', text: 'arma', scansion: { marks: ['L', 'S'], feet: [1], caesura: [] } }]], lines: [], translation: '', notes: '', fontSize: 48, lineSpacing: 32 };
assert.deepEqual((await decodeSnapshot((await encodeSnapshot(session)).code)).session.words[0][0].scansion, { marks: ['L', 'S'], feet: [1], caesura: [] });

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
console.log('PASS: syllables, suggested scansion, syllable marking, scansion in snapshots, dictionary ranking, word list, worksheet lines, case checking.');
