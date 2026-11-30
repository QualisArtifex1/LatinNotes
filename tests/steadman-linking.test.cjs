// Every Steadman note should link to its own words in the app's Latin.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const m = require('../commentary-matching.js');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'lesson-readings.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'steadman-commentary.js'), 'utf8'), context);
const book = context.window.LATIN_STEADMAN_COMMENTARY.lessons;

let total = 0;
const unlinked = [];
const found = {};
for (const lesson of context.window.LATIN_LESSONS) {
  const source = book[lesson.number];
  assert(source, `Steadman notes for ${lesson.label}`);
  const words = lesson.text.split(/\s+/).filter(Boolean).map(text => ({ text, key: m.normalize(text) }));
  m.bookLines(words, source.latin).forEach((line, i) => { words[i].lineNumber = line; });
  assert(words.every(w => Number.isInteger(w.lineNumber)), `${lesson.label}: every word has a book line`);
  const notes = source.notes.map(([id, line, lineStart, lineEnd, lemma]) =>
    ({ id, line: String(line), lineStart, lineEnd, lemma, commentHtml: '', anchorPhrases: [lemma] }));
  const { assignments } = m.attach(notes, words, true);
  for (const note of notes) {
    total += 1;
    const linked = words.filter((w, i) => assignments[i].has(note.id)).map(w => w.text.replace(/[^\p{L}]/gu, ''));
    found[`${lesson.number}:${note.lemma}`] = linked;
    if (!linked.length) unlinked.push(`${lesson.number}:${note.line} ${note.lemma}`);
  }
}

// Known exceptions, all checked against the book:
// - Lesson 39: the app's reading stops at 1.508; Steadman's lesson runs to 1.512.
// - Lesson 47: lūce and custōs begin Lesson 48's Latin.
// - Lesson 53: (mōvērunt) is a verb Steadman supplies; it is not in the text.
const expected = [
  '39:509 cum…videt', '39:509 concursū…magnō', '39:509 accēdere…Anthea…aliōs',
  '39:511 āter quōs turbō…ōrās', '39:511 (in) aequore', '39:512 (ad) aliās…ōrās',
  '47:185 lūce', '47:185 custōs', '53:354 (mōvērunt)',
];
assert.deepEqual(unlinked, expected);
assert.deepEqual(found['52:Hic (est) amor (meus)'], ['hic', 'amor']);
assert.deepEqual(found['52:Haec patria (mea) est'], ['haec', 'patria', 'est']);
assert.deepEqual(found['61:Pulsus'], ['pulsus'], "the book's misprinted line 549 still finds line 539");
assert.deepEqual(found['1:posterīs'], ['posteris']);
console.log(`steadman-linking: ${total - unlinked.length} of ${total} notes linked to their words`);
