// The library uses IndexedDB so a full set of annotated lessons doesn't
// compete with the five localStorage slots and the single recovery draft.
function openDatabase() {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('latin-notes-library',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('readings');
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>resolve(request.result);
  });
}

async function transaction(mode, run) {
  const db=await openDatabase();
  try {
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('readings',mode);
      let result;
      tx.oncomplete=()=>resolve(result);
      tx.onabort=()=>reject(tx.error || new Error('Save cancelled'));
      run(tx.objectStore('readings'),value=>{result=value});
    });
  } finally { db.close(); }
}

export function savedIds() {
  return transaction('readonly',(store,done)=>{
    const request=store.getAllKeys();
    request.onsuccess=()=>done(new Set(request.result));
  });
}

export function readNotes(id) {
  return transaction('readonly',(store,done)=>{
    const request=store.get(id);
    request.onsuccess=()=>done(request.result);
  });
}

// Test the revision and write in one transaction, including across tabs.
export async function saveNotes(session, merged=[]) {
  const {readingId,revision}=session;
  if (!readingId) throw new Error('Missing reading');
  let expected=revision;
  for (;;) {
    const result=await transaction('readwrite',(store,done)=>{
      const check=store.get(readingId);
      check.onsuccess=()=>{
        const old=check.result;
        if (old && old.revision!==expected) return done({conflict:old});
        const next=crypto.randomUUID();
        const ancestors=old ? [...(old.ancestors||[]),old.revision] : [];
        store.put({...session,ancestors:[...new Set([...ancestors,...merged])],revision:next,timestamp:Date.now()},readingId);
        done({revision:next});
      };
    });
    if (!result.conflict) return result.revision;
    const when=new Date(result.conflict.timestamp).toLocaleString();
    if (!confirm('Replace the notes saved for '+session.title+' on '+when+'?\n\nChoose Cancel to keep them and use Save to slot for this copy.')) return null;
    expected=result.conflict.revision;
  }
}

const normalize=text=>text.trim().replace(/\s+/g,' ');
export function matchReading(session,readings) {
  if (!session?.linesOfWords) return '';
  const text=normalize(session.linesOfWords.map(line=>line.filter(w=>!w.annotationBracket).map(w=>w.text).join('')).join('\n'));
  if (!text) return '';
  const matches=[];
  for (const [author,passages] of Object.entries(readings)) {
    for (const [label,latin] of Object.entries(passages)) {
      if (normalize(latin)===text) matches.push(author+'||'+label);
    }
  }
  if (matches.includes(session.readingId)) return session.readingId;
  return matches.length===1 ? matches[0] : '';
}

export function matchingSlots(readings) {
  const slots=new Map();
  for (let n=1;n<=5;n++) {
    try {
      const data=JSON.parse(localStorage.getItem('qualis-artifex-save-'+n));
      const id=data?.readingId?.startsWith('custom:') ? data.readingId : matchReading(data,readings);
      if (id) slots.set(id,[...(slots.get(id)||[]),n]);
    } catch { /* A damaged slot must not block other readings. */ }
  }
  return slots;
}

export const originalText = data => data.sourceText ?? data.linesOfWords
  .map(line=>line.filter(word=>!word.annotationBracket).map(word=>word.text).join('')).join('\n');

export function allReadings() {
  return transaction('readonly',(store,done)=>{
    const request=store.getAll();
    request.onsuccess=()=>done(request.result);
  });
}

export function receiveReading(data) {
  return transaction('readwrite',(store,done)=>{
    const check=store.get(data.readingId);
    check.onsuccess=()=>{
      const old=check.result;
      if (old?.revision===data.revision || old?.ancestors?.includes(data.revision)) return done(false);
      if (old && !data.ancestors.includes(old.revision)) return done('conflict');
      store.put(data,data.readingId);
      done(true);
    };
  });
}

// Stage library changes in one transaction. Only touch the small localStorage
// records once all inserts succeeded. A failed write aborts the library changes.
export async function replaceReadings(records, updateStorage) {
  const db=await openDatabase();
  try {
    await new Promise((resolve,reject)=>{
      const tx=db.transaction('readings','readwrite');
      const store=tx.objectStore('readings');
      let undo, failure;
      tx.oncomplete=()=>resolve();
      tx.onabort=()=>{
        try { undo?.(); } catch (error) { failure=error; }
        reject(failure || tx.error || Error('Restore aborted'));
      };
      try {
        store.clear();
        for (const record of records) store.add(record,record.readingId);
        store.count().onsuccess=()=>{
          try { undo=updateStorage(); }
          catch(error) { failure=error; tx.abort(); }
        };
      } catch(error) { failure=error; tx.abort(); }
    });
  } finally { db.close(); }
}
