import {allReadings,receiveReading,readNotes,saveNotes} from './reading-notes.js?v=20261228-backup';
const clientId='877862035517-7ib2vm7qbgbr46vjlbbq5jctm5kvpg4u.apps.googleusercontent.com';
const scope='https://www.googleapis.com/auth/drive.appdata';
const api='https://www.googleapis.com/drive/v3/files';
const upload='https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
let token='', expiry=0, running=false, again=false;
let state='Local only', notify=()=>{};
let timer, ready=false, waiting=false;
function loadGoogle() {
  if (document.getElementById('pilot-google')) return;
  const script=document.createElement('script');
  script.id='pilot-google';
  script.src='https://accounts.google.com/gsi/client';
  script.async=true;
  script.onload=()=>{ready=true; status('Sync saved readings')};
  script.onerror=()=>{script.remove();status('Google unavailable · reload to retry')};
  document.head.append(script);
}
function disconnect(message='Local only') {
  clearTimeout(timer);
  token='';expiry=0;waiting=false;status(message);
}
const status=text=>{state=text;notify(text)};
const connected=()=>token && Date.now()<expiry;
async function call(url,init={}) {
  if (!connected()) throw Error('Reconnect Drive');
  const res=await fetch(url,{...init,headers:{...init.headers,Authorization:'Bearer '+token},signal:AbortSignal.timeout(30000)});
  if (res.status===401) {token='';throw Error('Reconnect Drive')}
  if(!res.ok) throw Error('Drive error '+res.status);
  return res.json();
}
async function listFiles() {
  const files=[];
  let pageToken;
  do {
    const q=new URLSearchParams({spaces:'appDataFolder',q:"trashed=false and name contains 'ln-pilot-'",fields:'nextPageToken,files(id,name)',pageSize:'100'});
    if(pageToken) q.set('pageToken',pageToken);
    const page=await call(api+'?'+q);
    files.push(...page.files);pageToken=page.nextPageToken;
  } while(pageToken);
  return files;
}
async function send(data) {
  const boundary='ln'+crypto.randomUUID();
  const meta={name:'ln-pilot-'+data.revision+'.json',parents:['appDataFolder'],mimeType:'application/json'};
  const parts=[meta,data].map(value=>'--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(value)+'\r\n');
  await call(upload,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body:parts.join('')+'--'+boundary+'--\r\n'});
}

// Immutable revisions prevent a late, offline write destroying another copy.
async function sync() {
  if(running){again=true;return}
  running=true;
  status('Syncing…');
  try {
    const files=await listFiles(), local=await allReadings();
    const known=new Set(local.flatMap(r=>[r.revision,...(r.ancestors||[])]));
    const cloud=new Set(), remote=new Map();
    for(const f of files) {
      const revision=f.name.match(/^ln-pilot-([a-f0-9-]+)\.json$/)?.[1];
      if(!revision || cloud.has(revision)) continue;
      cloud.add(revision);
      if(known.has(revision)) continue;
      const d=await call(api+'/'+encodeURIComponent(f.id)+'?alt=media');
      if(d?.revision!==revision || !Array.isArray(d.ancestors) || !d.readingId || !Array.isArray(d.linesOfWords)) throw Error('Unreadable Drive save');
      remote.set(revision,d);
    }
    for(const d of remote.values()) for(const old of d.ancestors) remote.delete(old);
    let conflicts=0,received=0;
    for(const d of remote.values()) {
      const changed=await receiveReading(d);
      if(changed==='conflict') {
        const local=await readNotes(d.readingId);
        const pick=prompt('Two edits of “'+d.title+'” were saved separately. Type LOCAL or DRIVE to choose the version to keep. Cancel to leave both unchanged.\nLocal '+new Date(local.timestamp).toLocaleString()+'\nDrive '+new Date(d.timestamp).toLocaleString())?.toUpperCase();
        if(!['LOCAL','DRIVE'].includes(pick)){conflicts++;continue}
        const chosen=pick==='LOCAL'?local:d;
        const result=await saveNotes({...chosen,revision:local.revision},[...d.ancestors,d.revision]);
        if(!result) conflicts++; else received++;
      } else if(changed) received++;
    }
    const latest=await allReadings();
    for(const d of latest) if(!cloud.has(d.revision)) await send({...d,ancestors:d.ancestors||[]});
    if(received) window.dispatchEvent(new Event('library-synced'));
    status(conflicts?'Conflicting edits · sync again':('Synced · '+latest.length+' saved'+(received?' · '+received+' received':'')+' · '+new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})));
  } catch(e) {status((e.message||'Offline')+' · local saves retained')}
  finally {running=false;if(again){again=false;sync()}}
}

export function syncAfterSave(){
  if(connected()) sync();
  else status(token?'Reconnect to sync':'Saved on this device');
}
function connect() {
  if(!window.google?.accounts?.oauth2){status('Google unavailable · retry');return}
  waiting=true;status('Waiting for Google…');
  google.accounts.oauth2.initTokenClient({
    client_id:clientId,scope,include_granted_scopes:false,
    callback:r=>{
      waiting=false;
      if(r.error||!r.access_token||!google.accounts.oauth2.hasGrantedAllScopes(r,scope)){status('Drive permission needed');return}
      token=r.access_token;expiry=Date.now()+(Number(r.expires_in)-60)*1000;
      clearTimeout(timer);
      timer=setTimeout(()=>disconnect('Reconnect to sync'),Math.max(0,expiry-Date.now()));
      sync();
    },
    error_callback:()=>disconnect('Sign-in incomplete')
  }).requestAccessToken({prompt:'select_account'});
}
export function DriveBar({React}){
  const h=React.createElement;
  const [message,setMessage]=React.useState(state);
  React.useEffect(()=>{
    notify=setMessage;
    loadGoogle();
    const online=()=>{if(connected())sync()};
    window.addEventListener('online',online);
    return ()=>{notify=()=>{};window.removeEventListener('online',online)};
  },[]);
  const active=connected();
  return h('div',{className:'pilot-bar'},
    h('strong',null,'Personal Drive test'),
    h('span',{role:'status'},message),
    h('button',{type:'button',disabled:running||!ready||waiting,onClick:()=>connected()?sync():connect()},active?'Sync now':'Connect Google Drive'),
    active&&h('button',{type:'button',disabled:running,onClick:()=>disconnect()},'Disconnect'));
}

export function pauseForRestore() {
  if(running || waiting) return false;
  disconnect('Local only');
  return true;
}
