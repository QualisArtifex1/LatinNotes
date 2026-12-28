import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {buildLibrary,searchLibrary,rememberReading} from '../reading-library.js';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const context = {window:{}};
for (const file of ['lesson-readings.js','coursepack-readings.js']) vm.runInNewContext(read(file),context);
const app=read('assets/app.js');
const catalog=vm.runInNewContext(app.slice(app.indexOf('zc = Object.assign('),app.indexOf('  Op = ({ onStartAnnotating')).trim().replace(/,$/,''),context);
const rows=buildLibrary(catalog,context.window.LATIN_COURSEPACK);
assert.deepEqual([0,1,2,3].map(i=>rows.filter(r=>r.shelf===i).length),[46,69,9,8]);
assert.equal(new Set(rows.map(r=>r.id)).size,132);
for (const row of rows) {
  const [author,label]=row.id.split('||');
  assert.equal(row.text,catalog[author][label]);
  assert(row.group && row.heading && !row.group.includes('undefined'));
}
const search=q=>searchLibrary(rows,q);
assert.deepEqual(search('Lesson 42').map(r=>r.collection),['Latin 2/3','AP Latin']);
assert.equal(search('AP Lesson 42').length,1);
assert.equal(search('AP 33').length,0);
assert.equal(search('Pliny').length,32);
assert.equal(search('Aeneid 4').length,9);
assert.equal(search('Laocoon').length,10);
assert.equal(search('Caesar').filter(r=>r.shelf===2).length,9);
assert.equal(search('2027').length,4);
assert.equal(search('Vergil 47').length,1);
assert.equal(search('Seneca').length,1);
let stored;
globalThis.localStorage={getItem:()=>stored,setItem:(_,value)=>stored=value};
for (const id of ['1','2','3','4','5','6','4','']) rememberReading(id);
assert.deepEqual(JSON.parse(stored),['4','6','5','3','2']);
console.log('PASS: 132 unique library passages, cross-course and accent-insensitive search, five recent readings.');

const {matchReading,matchingSlots}=await import('../reading-notes.js');
const annotated={linesOfWords:[[{text:'arma'},{text:' ',highlight:'red'},{text:'[',annotationBracket:true},{text:'virumque'}]]};
const sources={Vergil:{One:'arma\nvirumque'}};
assert.equal(matchReading(annotated,sources),'Vergil||One');
assert.equal(matchReading(annotated,{...sources,Other:{Same:'arma virumque'}}),'');
assert.equal(matchReading({...annotated,readingId:'Vergil||One'},{Vergil:{One:'different words'}}),'');
localStorage.getItem=key=>key.endsWith('-3')?JSON.stringify(annotated):null;
assert.deepEqual(matchingSlots(sources).get('Vergil||One'),[3]);

const {originalText}=await import('../reading-notes.js');
assert.equal(originalText(annotated),'arma virumque');
const custom={...annotated,readingId:'custom:example',sourceText:'arma  virumque\ncanō'};
assert.equal(originalText(custom),custom.sourceText);
localStorage.getItem=key=>key.endsWith('-4')?JSON.stringify(custom):null;
assert.deepEqual(matchingSlots(sources).get(custom.readingId),[4]);
for (const path of ['index.html','assets/app.js','library-backup.js']) {
  assert.doesNotMatch(read(path), /drive-pilot|drivePilot|accounts\.google\.com\/gsi|googleapis\.com\/drive/i);
}
console.log('PASS: pasted text, independent custom slot identity and no Drive integration.');
