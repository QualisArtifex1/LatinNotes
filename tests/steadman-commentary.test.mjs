import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../commentary/steadman-commentary.json", import.meta.url)));
const lessons = data.lessons;

assert.equal(lessons.filter(l => l.series === "Steadman").length, 69, "Steadman reading lessons 1-32 and 34-70 (Lesson 33 is an introduction)");
assert.equal(lessons.filter(l => l.series === "Teacher's Choice").length, 12, "Teacher’s Choice Vergil lessons 4-7, 13-16, 37 and 49-51");

const ids = new Set();
for (const lesson of lessons) {
  assert.ok(lesson.latin.length > 0, `${lesson.id} has Latin`);
  const lines = lesson.latin.map(l => l.line);
  assert.ok(lines.every(Number.isInteger), `${lesson.id} Latin lines are numbered`);
  for (const note of lesson.notes) {
    assert.ok(!ids.has(note.id), `duplicate id ${note.id}`);
    ids.add(note.id);
    assert.ok(note.lemma.trim(), `${note.id} has a headword`);
    assert.ok(Number.isInteger(note.lineStart) && note.lineEnd >= note.lineStart, `${note.id} has a line range`);
    assert.ok(!/<(?!\/?(strong|em|u|s|sup)>)/.test(note.glossHtml), `${note.id} uses only inline formatting tags`);
    assert.ok(!/<strong>/.test(note.lemmaHtml), `${note.id} headword is stored without bold tags`);
  }
}

// Notes the previous extraction lost, checked against the printed PDF.
const find = (id, lemma) => lessons.find(l => l.id === id).notes.find(n => n.lemma === lemma);
assert.ok(find("S-1", "beātissimōs vērō (putō) quibus"), "Lesson 1 line 8");
assert.ok(find("S-1", "(et) quamvīs...condiderit"), "Lesson 1 line 5");
assert.ok(find("S-52", "Hic (est) amor (meus)"), "Lesson 52 line 347");
assert.ok(find("S-52", "Gryneus Apollō (iussit mē capessere)"), "Lesson 52 line 345");
assert.match(find("S-1", "C. Plīnius Tacitō suō s(alūtem dīcit)").glossHtml, /often abbreviated\.$/);
assert.equal(find("S-46", "ille diēs (fuit) prīmus prīma (causa) lētī et prīmus prīma causa malōrum fuit").lemmaHtml.match(/<s>/g).length, 2,
  "Steadman's struck-through prīmus is kept as strikethrough");
// Section headings are kept apart from the notes.
assert.ok(lessons.every(l => l.notes.every(n => !/Dido and Aeneas to the same cave/.test(n.glossHtml))));

console.log(`steadman-commentary: ${lessons.length} lessons, ${ids.size} notes ok`);
