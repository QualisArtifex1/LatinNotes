import { allReadings, originalText, replaceReadings } from './reading-notes.js?v=20261228-backup';
import { validateSnapshot } from './snapshot.js?v=20261228-backup';

const FORMAT = 'latin-notes-backup';
const DRAFT = 'qa-autosave';
const slotKey = n => 'qualis-artifex-save-' + n;
const slotNumbers = [1,2,3,4,5];
const invalid = () => { throw Error('Invalid or incomplete Latin Notes backup.'); };

// Keep the same word/line validation as shared snapshots. Explicitly allow only
// passage data, never browser settings, OAuth state or arbitrary storage keys.
export function cleanRecord(data, library=false) {
  if (!data || !Array.isArray(data.linesOfWords)) invalid();
  const { words, ...rest } = validateSnapshot({
    format:'latin-notes-snapshot', version:1,
    session:{ ...data, words:data.linesOfWords, lines:data.lines ?? [],
      notes:data.notes ?? '', translation:data.translation ?? '',
      fontSize:data.fontSize ?? 48, lineSpacing:data.lineSpacing ?? 32 }
  }, {backup:true}).session;
  if (!words.some(row=>row.some(w=>w.text.trim()))) invalid();
  const record={linesOfWords:words,...rest};
  for (const key of ['title','readingId','customTitle','sourceText','revision']) {
    if (data[key] == null) continue;
    if (typeof data[key]!=='string') invalid();
    record[key]=data[key];
  }
  if (library && (!record.readingId || !record.revision)) invalid();
  if (data.timestamp!=null) {
    if (!Number.isFinite(data.timestamp) || !Number.isFinite(new Date(data.timestamp).getTime())) invalid();
    record.timestamp=data.timestamp;
  }
  if (data.ancestors!==undefined) {
    if (!Array.isArray(data.ancestors) || !data.ancestors.every(id=>typeof id==='string')) invalid();
    record.ancestors=data.ancestors;
  }
  return record;
}

export function validateBackup(file) {
  if (file?.format==='latin-notes-snapshot') throw Error('This file contains one passage. Open it with Share & open.');
  if (file?.format!==FORMAT || file.version!==1 || !Number.isFinite(file.created) ||
      !Array.isArray(file.readings) || !Array.isArray(file.slots) || file.draft===undefined) invalid();
  const readings=file.readings.map(r=>cleanRecord(r,true));
  const slots=file.slots.map(s=>{
    if (!slotNumbers.includes(s?.number)) invalid();
    return {number:s.number,data:cleanRecord(s.data)};
  });
  if (new Set(readings.map(r=>r.readingId)).size!==readings.length ||
      new Set(slots.map(s=>s.number)).size!==slots.length) invalid();
  return {format:FORMAT, version:1, created:file.created, readings, slots,
    draft:file.draft===null ? null : cleanRecord(file.draft)};
}

export async function collectBackup(current) {
  const readings=await allReadings();
  const slots=[];
  for (const number of slotNumbers) {
    const raw=localStorage.getItem(slotKey(number));
    if (raw!==null) slots.push({number,data:JSON.parse(raw)});
  }
  const draft=current ? {...current,timestamp:Date.now()} : JSON.parse(localStorage.getItem(DRAFT));
  return validateBackup({format:FORMAT,version:1,created:Date.now(),readings,slots,draft});
}

const count=(n,label)=>n+' '+label+(n===1?'':'s');
function summary(file) {
  return [count(file.readings.length,'saved reading'),count(file.slots.length,'slot'),
    file.draft?'1 draft':'no draft'].join(' · ');
}
async function download(current) {
  const file=await collectBackup(current);
  if (!file.readings.length && !file.slots.length && !file.draft) return 'No notes saved in this browser yet.';
  const blob=new Blob([await encodeBackup(file)],{type:'application/json'});
  const date=new Date(file.created);
  const stamp=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,19).replace(/:/g,'-');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='Latin-Notes-Backup-'+stamp+'.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  return 'Backup prepared · '+summary(file)+'. Keep this private file outside your browser.';
}

// Detect an incomplete or accidentally edited file before any replacement.
async function checksum(file) {
  const bytes=new TextEncoder().encode(JSON.stringify(file));
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
}

export async function encodeBackup(file) {
  return JSON.stringify({...file,checksum:await checksum(file)});
}

export async function decodeBackup(text) {
  const {checksum:expected,...file}=JSON.parse(text);
  if(file.format==='latin-notes-snapshot') throw Error('This file contains one passage. Open it with Share & open.');
  if(!expected || await checksum(file)!==expected) invalid();
  const data=validateBackup(file);
  if(!data.readings.length && !data.slots.length && !data.draft) invalid();
  return data;
}

function replaceStorage(entries) {
  const previous=entries.map(([key])=>[key,localStorage.getItem(key)]);
  function write(values) {
    // Release space before adding any larger replacements.
    for(const [key] of values) localStorage.removeItem(key);
    for(const [key,value] of values) if(value!==null) localStorage.setItem(key,value);
  }
  try {write(entries);}
  catch(error) {write(previous); throw error;}
  return ()=>write(previous);
}

export async function restoreBackup(file,catalog) {
  const records=file.readings.map(record=>{
    if (record.readingId.startsWith('custom:') || catalog.has(record.readingId)) return record;
    // Preserve passages that a future edition might remove from the catalog.
    const title=record.title||'Restored passage';
    return {...record,readingId:'custom:'+crypto.randomUUID(),title,customTitle:title,
      sourceText:originalText(record),revision:crypto.randomUUID(),ancestors:[]};
  });
  const entries=slotNumbers.map(n=>{
    const slot=file.slots.find(item=>item.number===n);
    return [slotKey(n), slot ? JSON.stringify(slot.data) : null];
  });
  entries.push([DRAFT,file.draft?JSON.stringify(file.draft):null],['qa-library-recent',null]);
  await replaceReadings(records,()=>replaceStorage(entries));
  window.dispatchEvent(new Event('library-synced'));
}

export function BackupControls({React,readings,onRestored,current,drivePilot}) {
  const h=React.createElement;
  const input=React.useRef(), dialog=React.useRef();
  const [file,setFile]=React.useState(null), [busy,setBusy]=React.useState(false), [message,setMessage]=React.useState('');
  React.useEffect(()=>{if(file) dialog.current.showModal()},[file]);
  async function run(action,error) {
    setBusy(true);
    setMessage('');
    try {setMessage(await action()||'');}
    catch (e) { setMessage(e.message?.startsWith('This file contains')?e.message:error); }
    finally { setBusy(false); }
  }
  function close(){dialog.current.close();setFile(null)}
  function choose(event) {
    const upload=event.target.files[0];
    event.target.value='';
    if (!upload) return;
    run(async()=>{
      const data=await decodeBackup(await upload.text());
      setFile(data);
    },'This file could not be read as a complete Latin Notes backup. Nothing was changed.');
  }
  function restore() {
    const backup=file;
    close();
    run(async()=>{
      const ids=new Set(Object.entries(readings).flatMap(([author,items])=>Object.keys(items).map(title=>author+'||'+title)));
      if (drivePilot && !drivePilot.pauseForRestore()) return 'Wait for Google Drive to finish, then choose the backup again.';
      await restoreBackup(backup,ids);
      onRestored();
      return 'Restored · '+summary(backup)+'.';
    },'Restore could not finish. Check available browser storage and try again. Keep your backup file.');
  }
  return h('div',{className:'ln-backup'},
    h('button',{type:'button',disabled:busy,onClick:()=>run(()=>download(current),
      'Could not prepare a complete backup. Keep your browser data and try again.'),
      title:'Download all library saves, My Passages, numbered slots and the draft from this browser'},'Download backup'),
    !current && h(React.Fragment,null,
      h('button',{type:'button',disabled:busy,onClick:()=>input.current.click()},'Restore backup'),
      h('input',{ref:input,hidden:true,type:'file',accept:'.json,application/json',onChange:choose,'aria-label':'Choose a Latin Notes backup'}),
      h('dialog',{ref:dialog,className:'rl-dialog ln-restore','aria-labelledby':'ln-restore-title',onCancel:()=>setFile(null)},
        file && h(React.Fragment,null,
          h('h3',{id:'ln-restore-title'},'Replace all saved notes?'),
          h('p',null,'Backup from '+new Date(file.created).toLocaleString()),
          h('strong',null,summary(file)),
          h('p',null,'This replaces every saved reading, My Passages, all five slots and the draft in this browser. Anything missing from the file will be removed.'),
          h('p',null,'Close other Latin Notes tabs first. Only restore a file you trust. This cannot be undone.'),
          drivePilot && h('p',null,'Drive will disconnect. Its files will stay unchanged and can return if you reconnect.'),
          h('div',{className:'rl-actions'},h('button',{type:'button',className:'rl-clean',onClick:close},'Cancel'),
            h('button',{type:'button',className:'rl-use',onClick:restore},'Replace everything'))))),
    (message||busy) && h('small',{role:'status'},busy?'Working…':message));
}
