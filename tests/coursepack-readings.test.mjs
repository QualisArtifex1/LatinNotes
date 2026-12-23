import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {findCulturalLesson,coursepackEntry,renderCulturalEntry} from '../before-you-read.js';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const context={window:{}};
vm.runInNewContext(read('lesson-readings.js'),context);
vm.runInNewContext(read('coursepack-readings.js'),context);
const lessons=JSON.parse(JSON.stringify(context.window.LATIN_COURSEPACK));
const readings=context.window.LATIN_COURSEPACK_READINGS['Latin 2/3'];
assert.deepEqual(lessons.map(l=>l.number),Array.from({length:46},(_,i)=>i+1));
assert.equal(Object.keys(readings).length,46);
assert.equal(new Set(lessons.map(l=>l.text)).size,46);
for(const lesson of lessons){
 assert(lesson.label.startsWith(`Lesson ${lesson.number}: `)&&lesson.part&&lesson.summary);
 assert.equal(readings[lesson.label],lesson.text);
 assert(!/[*#\\]/.test(lesson.text+lesson.label+lesson.summary),lesson.label);
 const words=lesson.text.split('\n').map(line=>line.split(/\s+/).map(text=>({text})));
 assert.equal(findCulturalLesson(words,lessons),lesson.number);
 assert(renderCulturalEntry(coursepackEntry(lesson)).includes('Summary'));
}
// Aeneid lessons keep one verse per line, numbered 199-233.
assert.deepEqual(lessons.slice(42).flatMap(l=>l.text.split('\n').map(v=>parseInt(v))),Array.from({length:35},(_,i)=>199+i));
const html=read('index.html');
assert(html.indexOf('coursepack-readings.js')<html.indexOf('assets/app.js')&&html.includes('coursepack-readings.js'));
assert(read('assets/app.js').includes('window.LATIN_COURSEPACK_READINGS'));
console.log('PASS: 46 coursepack lessons, summaries, verse lines, and load order.');
