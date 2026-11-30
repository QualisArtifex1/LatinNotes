// AP Course Project passages: every note links to its words in the app's preloaded reading.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const m = require('../commentary-matching.js');
const context = { window: {} };
vm.runInNewContext(read('project-commentary.js'), context);
const project = context.window.LATIN_PROJECT_COMMENTARY.passages;

// The preloaded readings live in the app bundle (same lookup as lesson-readings.test.cjs).
const bundle = read('assets/app.js');
const startMatch = /zc\s*=\s*Object\.assign\(\s*\{\},\s*\(?window\.LATIN_READINGS\s*=\s*/.exec(bundle);
const start = startMatch.index + startMatch[0].length;
const endPattern = /\)?,\s*window\.LATIN_LESSON_READINGS/g; endPattern.lastIndex = start;
const readings = vm.runInNewContext('(' + bundle.slice(start, endPattern.exec(bundle).index) + ')');
const textFor = key => Object.values(readings).map(group => group[key]).find(Boolean);

assert.equal(Object.keys(project).length, 4);
let total = 0;
const unlinked = [];
const found = {};
for (const [key, passage] of Object.entries(project)) {
  const text = textFor(key);
  assert(text, `preloaded reading for ${key}`);
  const words = text.split(/\s+/).filter(Boolean).map(t => ({ text: t, key: m.normalize(t) }));
  m.bookLines(words, passage.latin).forEach((line, i) => { words[i].lineNumber = line; });
  const notes = passage.notes.map(([id, line, lineStart, lineEnd, lemma]) =>
    ({ id, line: String(line), lineStart, lineEnd, lemma, commentHtml: '', anchorPhrases: lemma ? [lemma] : [] }));
  const { assignments } = m.attach(notes, words, true);
  for (const note of notes) {
    total += 1;
    const linked = words.filter((w, i) => assignments[i].has(note.id)).map(w => w.text.replace(/[^\p{L}]/gu, ''));
    found[`${passage.number}:${note.lemma}`] = linked;
    if (!linked.length && note.lemma) unlinked.push(`${passage.number}:${note.line} ${note.lemma}`);
  }
}
assert.deepEqual(unlinked, [], 'every project headword links to the reading');
assert.deepEqual(found['4:enigma'], ['enigmata'], 'booklet headword enigma names the word enigmata');
assert.deepEqual(found['1:superavit'], ['superavit']);
console.log(`project-commentary: ${total} notes in 4 passages, all headwords linked`);
