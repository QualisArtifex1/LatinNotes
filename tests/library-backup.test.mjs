import assert from 'node:assert/strict';
import {encodeBackup,decodeBackup,validateBackup} from '../library-backup.js';

const passage = {
  readingId:'custom:1',revision:'r',ancestors:['previous'],customTitle:'Vergil',
  sourceText:'volvēns',linesOfWords:[[{id:'w',text:'volvēns',participle:true,
    interlinearNote:'rolling',scanMarks:[{id:'s',t:'L',x:0.5}]}]],
  lines:[],translation:'rolling',notes:'present active',fontSize:48,lineSpacing:32
};
const file = {
  format:'latin-notes-backup',version:1,created:Date.now(),readings:[passage],
  slots:[1,2,3,4,5].map(number=>({number,data:passage})),draft:passage
};
const encoded=await encodeBackup(file);
assert.deepEqual(await decodeBackup(encoded),file);
await assert.rejects(decodeBackup(encoded.replace('rolling','edited')));
await assert.rejects(decodeBackup(encoded.slice(0,-1)));
assert.throws(()=>validateBackup({...file,slots:[file.slots[0],file.slots[0]]}));
assert.throws(()=>validateBackup({...file,readings:[passage,passage]}));
assert.throws(()=>validateBackup({...file,draft:undefined}));
assert.deepEqual(validateBackup({...file,draft:{...passage,unrelated:'exclude'}}),file);
console.log('PASS: library backup round trip, five slots, draft, damage and duplicate checks.');
