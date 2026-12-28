import {BeforeYouRead} from './before-you-read.js?v=20261223-latin23';
export const SNAPSHOT_APP_URL="https://notes.qualisartifex.com/";
const LIMIT=2_000_000;
export function validateSnapshot(data,{backup=false}={}) {
 if(data?.format!=='latin-notes-snapshot'||data.version!==1)throw Error('This is not a supported Latin Notes snapshot.');
 const s=data.session, ids=new Set();
 if(!s||!Array.isArray(s.words)||(!backup && s.words.length>5000)||!Array.isArray(s.lines)||(!backup && s.lines.length>10000))throw Error('Invalid passage or connections.');
 let count=0;
 const words=s.words.map(row=>{if(!Array.isArray(row))throw Error('Invalid passage.');return row.map(w=>{
 if((!backup && ++count>20000)||typeof w.id!=='string'||ids.has(w.id)||typeof w.text!=='string')throw Error('Invalid word data.');ids.add(w.id);
 const clean={id:w.id,text:w.text};
 for(const key of ['highlight','marker','interlinearNote'])if(w[key]!==undefined){if(typeof w[key]!=='string')throw Error('Invalid annotation.');clean[key]=w[key];}
 if(clean.highlight&&!['red','green','blue','yellow','purple','orange'].includes(clean.highlight))throw Error('Invalid highlight.');
 for(const key of ['underline','participle','annotationBracket'])if(w[key]!==undefined)clean[key]=!!w[key];
 if(Array.isArray(w.scanMarks)){const marks=w.scanMarks.filter(m=>m&&typeof m.id==='string'&&['L','S','F','X','U'].includes(m.t)&&Number.isFinite(m.x)).slice(0,backup?undefined:40).map(m=>({id:m.id.slice(0,64),t:m.t,x:Math.min(1.6,Math.max(-0.6,m.x))}));if(marks.length)clean.scanMarks=marks;}
 return clean;
 });});
 const lineIds=new Set();const lines=s.lines.map(l=>{if(typeof l.id!=='string'||lineIds.has(l.id)||!ids.has(l.fromWordId)||!ids.has(l.toWordId))throw Error('Invalid connection.');lineIds.add(l.id);return {id:l.id,fromWordId:l.fromWordId,toWordId:l.toWordId};});
 if(typeof s.translation!=='string'||typeof s.notes!=='string'||!Number.isFinite(s.fontSize)||s.fontSize<12||s.fontSize>72||!Number.isFinite(s.lineSpacing)||s.lineSpacing<0||s.lineSpacing>300)throw Error('Invalid notes or display settings.');
 const legend={};if(s.legend&&typeof s.legend==='object')for(const c of ['red','green','blue','yellow','purple','orange'])if(typeof s.legend[c]==='string'&&s.legend[c].length<=40)legend[c]=s.legend[c];
 const from=typeof data.from==='string'&&data.from.trim()?data.from.trim().slice(0,60):undefined;
 return {format:data.format,version:1,...(from?{from}:{}),session:{words,lines,translation:s.translation,notes:s.notes,fontSize:s.fontSize,lineSpacing:s.lineSpacing,...(Object.keys(legend).length?{legend}:{})}};
}
export async function encodeSnapshot(session,from) {
 const data=validateSnapshot({format:'latin-notes-snapshot',version:1,session,from});const json=JSON.stringify(data);
 if(new TextEncoder().encode(json).length>LIMIT)throw Error('This snapshot is too large. Try a shorter passage.');
 const zipped=new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 let binary='';for(const byte of zipped)binary+=String.fromCharCode(byte);
 return {data,code:btoa(binary).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')};
}
export async function decodeSnapshot(code) {
 if(!/^[A-Za-z0-9_-]+$/.test(code)||code.length>LIMIT)throw Error('The snapshot link is invalid or too large.');
 const bytes=Uint8Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();let size=0;const chunks=[];
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>LIMIT){await reader.cancel();throw Error('The snapshot is too large.');}chunks.push(value);}
 return validateSnapshot(JSON.parse(await new Blob(chunks).text()));
}
// One "Share & open" window: send your work as a link or file, or open someone else's.
const NAME_KEY='qa-share-name';
function readingName(){try{const k=localStorage.getItem('qa-commentary-current-reading');return k?(k.includes('||')?k.split('||')[1]:k):'latin-notes'}catch{return 'latin-notes'}}
const slug=t=>t.replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'latin-notes';

export function SnapshotPanel({React,session,onLoad,onSaveSlot,savedSlots=[],backupButton}) {
 const h=React.createElement;
 const [open,setOpen]=React.useState(false),[tab,setTab]=React.useState('send'),[status,setStatus]=React.useState('');
 const [name,setName]=React.useState(()=>{try{return localStorage.getItem(NAME_KEY)||''}catch{return ''}});
 const [pasted,setPasted]=React.useState(''),[busy,setBusy]=React.useState(false),[dragging,setDragging]=React.useState(false);
 const [manual,setManual]=React.useState(''),[received,setReceived]=React.useState(null),[previous,setPrevious]=React.useState(null),[slotMenu,setSlotMenu]=React.useState(false);
 const current=React.useRef({session,onLoad});current.current={session,onLoad};
 const dialog=React.useRef(null),file=React.useRef(null);
 React.useEffect(()=>{try{localStorage.setItem(NAME_KEY,name)}catch{}},[name]);

 // Loading someone's work keeps yours one click away.
 const accept=data=>{const value=validateSnapshot(data);
  setPrevious(current.current.session.words.length?current.current.session:null);
  current.current.onLoad(value.session);setReceived({from:value.from||null});setOpen(false);setStatus('');setPasted('');};
 React.useEffect(()=>{let live=true;const read=async()=>{if(!location.hash.startsWith('#snapshot='))return;
  try{const value=await decodeSnapshot(location.hash.slice(10));if(live)accept(value);}
  catch(e){if(live){setTab('open');setStatus('Could not open that link: '+e.message);setOpen(true);}}};
  read();window.addEventListener('hashchange',read);return()=>{live=false;window.removeEventListener('hashchange',read)};},[]);
 React.useEffect(()=>{if(open&&!dialog.current.open)dialog.current.showModal();else if(!open&&dialog.current?.open)dialog.current.close();},[open]);

 const show=t=>{setTab(t);setStatus('');setManual('');setOpen(true)};
 const copyLink=async()=>{setBusy(true);setStatus('Making link…');
  try{const {code}=await encodeSnapshot(current.current.session,name);const link=new URL(SNAPSHOT_APP_URL);link.hash='snapshot='+code;
   const long=link.href.length>8000;
   try{await navigator.clipboard.writeText(link.href);setStatus(long?'Link copied, but it is very long. If it doesn’t work where you paste it, use Download file instead.':'Link copied. Paste it into Google Classroom, an email, or a message.');}
   catch{setManual(link.href);setStatus('Your browser blocked automatic copying. Select the link below and copy it.');}
  }catch(e){setStatus(e.message)}finally{setBusy(false)}};
 const download=async()=>{try{const {data}=await encodeSnapshot(current.current.session,name);
  const u=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));const a=document.createElement('a');
  a.href=u;a.download=`${slug(readingName())}${name.trim()?'-'+slug(name.trim()):''}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
  setStatus(`Downloaded ${a.download}. Attach or upload that file.`);}catch(e){setStatus(e.message)}};
 // The Open box accepts a pasted link, pasted file contents, or a dropped/chosen file.
 const openText=async text=>{setBusy(true);
  try{text=text.trim();if(!text)throw Error('Paste a link or choose a file first.');
   if(text.startsWith('{'))return accept(JSON.parse(text));
   const hash=text.startsWith('#snapshot=')?text:(()=>{try{return new URL(text).hash}catch{return ''}})();
   if(!hash.startsWith('#snapshot='))throw Error('That doesn’t look like a Qualis Artifex link. Paste the whole link.');
   accept(await decodeSnapshot(hash.slice(10)));
  }catch(e){setStatus(e.message)}finally{setBusy(false)}};
 const openFile=async f=>{if(!f)return;try{if(f.size>LIMIT)throw Error('That file is too large.');await openText(await f.text());}catch(e){setStatus(e.message)}};
 const backToMine=()=>{if(previous)current.current.onLoad(previous);setPrevious(null);setReceived(null);history.replaceState(null,'',location.pathname+location.search);};
 const tabBtn=(id,label)=>h('button',{type:'button',role:'tab','aria-selected':tab===id,className:tab===id?'is-active':'',onClick:()=>{setTab(id);setStatus('')}},label);

 return h(React.Fragment,null,
  h('div',{className:'snapshot-bar'},
   h(BeforeYouRead,{React,words:session.words}),
   received&&h('div',{className:'qa-received'},
    h('span',null,received.from?`Viewing ${received.from}’s work`:'Viewing shared work'),
    onSaveSlot&&h('span',{className:'qa-received-save'},
     h('button',{type:'button',onClick:()=>setSlotMenu(!slotMenu),'aria-expanded':slotMenu},'Save to a slot'),
     slotMenu&&h('span',{className:'qa-received-slots'},[1,2,3,4,5].map(n=>h('button',{key:n,type:'button',title:savedSlots.includes(n)?`Slot ${n} (will ask before replacing)`:`Slot ${n} (empty)`,className:savedSlots.includes(n)?'is-full':'',onClick:()=>{setSlotMenu(false);onSaveSlot(n)}},n)))),
    previous&&h('button',{type:'button',onClick:backToMine},'Back to my work')),
   h('button',{type:'button',className:'qa-share-button',onClick:()=>show(session.words.length?'send':'open')},'Share & open')),
  h('dialog',{ref:dialog,className:'snapshot-dialog qa-share-dialog',onCancel:()=>setOpen(false),'aria-labelledby':'snapshot-title'},
   h('div',{className:'qa-share-head'},h('h2',{id:'snapshot-title'},'Share & open'),h('button',{type:'button',className:'qa-share-close','aria-label':'Close',onClick:()=>setOpen(false)},'×')),
   h('div',{className:'qa-share-tabs',role:'tablist'},tabBtn('send','Send my work'),tabBtn('open','Open someone’s work')),
   tab==='send'?h('div',{role:'tabpanel'},
    !session.words.length?h('p',null,'Start annotating a passage first, then come back here to send it.'):h(React.Fragment,null,
     h('label',{htmlFor:'qa-share-name'},'Your name (optional)'),
     h('input',{id:'qa-share-name',value:name,maxLength:60,placeholder:'So your teacher knows whose work this is',onChange:e=>setName(e.target.value)}),
     h('div',{className:'qa-share-actions'},
      h('button',{type:'button',className:'qa-btn qa-btn-primary',onClick:copyLink,disabled:busy},'Copy link'),
      h('button',{type:'button',className:'qa-btn',onClick:download},'Download file')),
     backupButton,
    h('p',{role:'status',className:'qa-share-status'},status),
     manual&&h('textarea',{readOnly:true,value:manual,className:'qa-manual-link','aria-label':'Shared link',onFocus:e=>e.target.select()}),
     h('p',{className:'qa-share-note'},'Sends a copy of the passage with your highlights, connections, notes, translation, and color key. No account or upload — anyone with the link or file can open it.')))
   :h('div',{role:'tabpanel'},
    h('div',{className:`qa-drop ${dragging?'is-dragging':''}`,onDragOver:e=>{e.preventDefault();setDragging(true)},onDragLeave:()=>setDragging(false),onDrop:e=>{e.preventDefault();setDragging(false);openFile(e.dataTransfer.files[0])}},
     h('label',{htmlFor:'qa-open-link'},'Paste a shared link'),
     h('textarea',{id:'qa-open-link',value:pasted,onChange:e=>setPasted(e.target.value),placeholder:'https://notes.qualisartifex.com/#snapshot=…'}),
     h('p',{className:'qa-drop-or'},'— or drop a file here, or —'),
     h('button',{type:'button',className:'qa-btn',onClick:()=>file.current.click()},'Choose a file…'),
     h('input',{ref:file,type:'file',accept:'.json,application/json',hidden:true,onChange:e=>{openFile(e.target.files[0]);e.target.value=''}})),
    h('div',{className:'qa-share-actions'},h('button',{type:'button',className:'qa-btn qa-btn-primary',disabled:busy||!pasted.trim(),onClick:()=>openText(pasted)},busy?'Opening…':'Open')),
    h('p',{role:'status',className:'qa-share-status'},status),
    h('p',{className:'qa-share-note'},'Your own work isn’t lost: “Back to my work” brings it back. Opening a link here never sends anything anywhere.'))));
}
