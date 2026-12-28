import {allReadings,originalText,readNotes,matchingSlots} from './reading-notes.js?v=20261228-personal';

const shelves = [
  ['Latin 2/3', 'Vulgate, Hyginus, Eutropius, Augustine and Vergil', 'cicero-maccari.webp'],
  ['AP Latin', 'Pliny the Younger and Vergil', '../cultural-notes/images/vergil.jpg'],
  ['Caesar', 'De Bello Gallico', '../cultural-notes/images/figures/caesar-1-1-gallia-map.jpg'],
  ['AP Projects', 'Selections by year', 'library.webp'],
  ['My Passages', 'Latin you paste or gather and save', 'cicero.webp']
];
const letters = [
  [9, 'The Eruption of Vesuvius'], [17, 'Pliny’s Escape'],
  [25, 'The Haunted House'], [32, 'Selected Letters']
];
const authors = ['The Vulgate Bible', 'Hyginus · Fabulae', 'Eutropius · Breviarium',
  'Augustine · The Pear Theft', 'Vergil · The Death of Laocoön'];
const projectAuthors = {'Policraticus':'John of Salisbury','Epistulae':'Seneca','De Rerum':'Lucretius'};
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();

export function buildLibrary(readings, coursepack) {
  const course = new Map(coursepack.map(l => [l.label,l]));
  const parts = [...new Set(coursepack.map(l => l.part))];
  const rows = [];
  for (const [author, texts] of Object.entries(readings)) {
    for (const [label,text] of Object.entries(texts)) {
      const lesson = Number(label.match(/^Lesson (\d+)/)?.[1]);
      const item = course.get(label);
      const book = label.match(/(?:Aeneid |Gallico, )(\d+)\./)?.[1];
      let shelf, group, extra = '';
      if (item) {
        shelf = 0;
        group = authors[parts.indexOf(item.part)] || item.part;
        extra = item.part;
      } else if (author === 'Caesar') {
        shelf = 2;
        group = 'Book ' + book;
      } else if (author.startsWith('AP Project')) {
        shelf = 3;
        group = author.slice(-4);
        extra = Object.entries(projectAuthors).find(([title]) => label.startsWith(title))?.[1] || '';
      } else {
        shelf = 1;
        group = author === 'Vergil' ? 'Aeneid · Book ' + book : letters.find(([last]) => lesson <= last)[1];
        if (book === '2') extra = 'Laocoön';
      }
      const collection = shelves[shelf][0];
      const heading = shelf === 1 ? author : collection;
      const title = extra && shelf === 3 ? extra + ' · ' + label : label;
      rows.push({id:author+'||'+label, title, text, lesson, shelf, collection, group, heading,
        index:fold([collection,author,group,label,extra].join(' ')), latin:fold(text)});
    }
  }
  return rows.sort((a,b)=>a.shelf-b.shelf);
}

export function searchLibrary(rows, input) {
  let query = fold(input);
  const number = query.match(/\blesson\s*(\d+)\b|^(?:ap (?:latin )?)?(\d{1,2})$/);
  if (number) query = query.replace(number[0],'').trim();
  const reference = query.match(/\b(?:aeneid|pliny|gallico|genesis) \d+(?: \d+)?\b/);
  const terms = query.split(/ +/).filter(Boolean);
  return rows.filter(r => {
    if (reference && !(' '+r.index+' ').includes(' '+reference[0]+' ')) return false;
    if (number?.[0].startsWith('ap ') && r.shelf !== 1) return false;
    if (number && r.lesson !== Number(number[1] || number[2])) return false;
    return terms.every(term => {
      if (term === 'ap' || /^\d+$/.test(term)) return (' '+r.index+' ').includes(' '+term+' ');
      return r.index.includes(term) || (term.length >= 4 && (' '+r.latin+' ').includes(' '+term+' '));
    });
  });
}

const recentKey = 'qa-library-recent';
function recentIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(recentKey));
    if (Array.isArray(ids)) return ids.slice(0,5);
  } catch {}
  return [];
}
export function rememberReading(id) {
  if (!id) return;
  try { localStorage.setItem(recentKey, JSON.stringify([id,...recentIds().filter(i=>i!==id)].slice(0,5))); } catch {}
}

export function ReadingLibrary({React,readings,value,onChoose,onOpen,onSlot}) {
  const h = React.createElement;
  const [custom,setCustom]=React.useState([]);
  const builtIn = React.useMemo(()=>buildLibrary(readings,window.LATIN_COURSEPACK),[readings]);
  const rows = [...builtIn,...custom];
  const dialog = React.useRef(), list = React.useRef(), search = React.useRef(), previous = React.useRef();
  const [shelf,setShelf] = React.useState(null), [query,setQuery] = React.useState('');
  const [preview,setPreview] = React.useState(null), [recent,setRecent] = React.useState([]);
  const [saved,setSaved] = React.useState(new Set()), [slots,setSlots] = React.useState(new Map());
  const [savedOnly,setSavedOnly] = React.useState(false);
  const [warning,setWarning] = React.useState('');
  const current = rows.find(r=>r.id===value);
  const results = query.trim() || savedOnly
    ? searchLibrary(savedOnly ? rows.filter(row=>saved.has(row.id)) : rows, query)
    : null;
  const button = (cls,click,content,props={}) => h('button',{type:'button',className:cls,onClick:click,...props},content);
  function open() {
    setSavedOnly(false);
    setSlots(matchingSlots(readings));
    setWarning('');
    refreshLibrary();
    setShelf(null); setPreview(null); setQuery('');
    dialog.current.showModal();
    if (innerWidth<=640) dialog.current.querySelector('.rl-close').focus();
    requestAnimationFrame(()=>{ if (!list.current) return; list.current.scrollTop=0; if (innerWidth>640) search.current.focus(); });
  }
  function refreshLibrary() {
    allReadings().then(records=>{
      setSaved(new Set(records.map(r=>r.readingId)));
      const mine=records.filter(r=>r.readingId.startsWith('custom:')).sort((a,b)=>b.timestamp-a.timestamp).map(data=>{
        const text=originalText(data);
        return {id:data.readingId,title:data.title,text,shelf:4,collection:'My Passages',heading:'My Passages',
          group:'Personal texts',index:fold(data.title),latin:fold(text)};
      });
      setCustom(mine);
      setRecent(recentIds().map(id=>[...builtIn,...mine].find(r=>r.id===id)).filter(Boolean));
    }).catch(()=>{
      setSaved(new Set());
      setWarning('Reading saves are unavailable in this browser. You can still use the numbered slots.');
    });
  }
  React.useEffect(()=>{
    const refresh=()=>{if(dialog.current?.open) refreshLibrary()};
    window.addEventListener('library-synced',refresh);
    return ()=>window.removeEventListener('library-synced',refresh);
  },[builtIn]);
  function chooseShelf(n) {
    setShelf(n); setQuery(''); list.current.scrollTop=0;
    requestAnimationFrame(()=>list.current.focus());
  }
  async function openSaved(r) {
    try {
      const data=await readNotes(r.id);
      if (!data?.linesOfWords?.length) throw new Error('Missing notes');
      if (!dialog.current?.open || !dialog.current.querySelector(".rl-preview")) return;
      dialog.current.close();
      onOpen(r.id,r.text,data);
    } catch { setWarning('Could not open the saved notes. Try reopening the library.'); }
  }
  function row(r,context=false) {
    return button('rl-row',e=>{
      previous.current=e.currentTarget;
      setPreview(r);
      requestAnimationFrame(()=>dialog.current?.querySelector('.rl-preview .rl-use')?.focus({preventScroll:true}));
    },h('span',null,context && h('small',null,r.collection+' · '+(r.shelf===1?r.heading:r.group )),r.title,
      saved.has(r.id) && h('b',{className:'rl-badge'},'Saved notes'),
      slots.get(r.id)?.map(n=>h('b',{className:'rl-slot',key:n},'Slot '+n))),
    {key:r.id,'data-reading':r.id,'aria-current':r.id===value?'true':undefined});
  }
  function sections() {
    const items=rows.filter(r=>r.shelf===shelf);
    if (shelf===4) return [h('section',null,h('h3',null,'My Passages'),
      items.length ? items.map(r=>row(r)) :
        h('p',null,'Paste Latin on the opening page, start annotating, then choose Save and give the passage a title.'))];
    return [...new Set(items.map(r=>r.heading))].map(heading=>{
      const subset=items.filter(r=>r.heading===heading);
      return h('section',{key:heading},h('h3',null,heading),
        ...[...new Set(subset.map(r=>r.group))].map(group=>{
          const entries=subset.filter(r=>r.group===group);
          const first=entries[0].lesson, last=entries.at(-1).lesson;
          return h('details',{key:group},h('summary',null,group,
            h('small',null,first?'Lessons '+first+'–'+last:entries.length+' readings')),
            ...entries.map(r=>row(r)));
        }));
    });
  }
  const back = preview ? ()=>{
    setPreview(null);
    requestAnimationFrame(()=>previous.current?.focus({preventScroll:true}));
  } : ()=>chooseShelf(null);
  return h(React.Fragment,null,
    button('rl-launch',open,h('span',null,'Reading Library',current && h('small',null,current.collection+' · '+current.title)),{'aria-haspopup':'dialog'}),
    h('dialog',{ref:dialog,className:'rl-dialog','aria-label':'Reading Library',
      onClick:e=>{if(e.target===dialog.current) dialog.current.close()},
      onKeyDown:e=>{if(e.key==='Enter' && e.target===search.current) {
        e.preventDefault(); list.current.querySelector('button,summary')?.focus();
      }}},
      h('div',{className:'rl-frame'},
        h('div',{className:'rl-banner'},h('h2',null,'Reading Library'),
          button('rl-close',()=>dialog.current.close(),'×',{'aria-label':'Close library'})),
        warning && h('p',{role:'alert',className:'rl-warning'},warning),
        h('div',{hidden:!!preview,className:'rl-search'},
          h('input',{ref:search,type:'search',placeholder:'Lesson, author or title',
            'aria-label':'Search all readings',value:query,onChange:e=>{setQuery(e.target.value);list.current.scrollTop=0}}),
          saved.size>0 && button('rl-filter',()=>{setSavedOnly(!savedOnly);list.current.scrollTop=0},
            'Saved notes ('+saved.size+')',{'aria-pressed':savedOnly})),
        h('div',{ref:list,className:'rl-list',hidden:!!preview,tabIndex:-1},
          results ? h(React.Fragment,null,h('h3',{role:'status'},results.length+' '+(results.length===1?'match':'matches')+(savedOnly?' in saved notes':' across all collections')),
            !results.length && h('p',null,savedOnly?'Turn off the Saved notes filter to search the full library.':'Try a lesson number, author or passage title.'),
            ...results.map(r=>row(r,true))) :
          shelf!==null ? h(React.Fragment,null,button('rl-back',back,'‹ All collections'),
            shelf===1 && h('h3',{className:'rl-course'},'AP Latin'),...sections()) :
          h(React.Fragment,null,h('div',{className:'rl-grid'},...shelves.map(([name,desc,img],i)=>
            button('rl-card',()=>chooseShelf(i),h(React.Fragment,null,
              h('img',{src:'./assets/'+img,alt:'',loading:'lazy'}),
              h('span',null,h('strong',null,name),h('small',null,desc))),
              {key:name}))),
            recent.length>0 && h('section',null,h('h3',null,'Recently opened'),...recent.map(r=>row(r,true))))),
        preview && h('div',{className:'rl-preview'},
          button('rl-back',back,'‹ Back to readings'),
          h('small',null,preview.collection+' · '+(preview.shelf===1?preview.heading+' · ':'')+preview.group),
          h('h3',null,preview.title),h('p',{lang:'la',tabIndex:0},preview.text),
          h('div',{className:'rl-actions'},
            saved.has(preview.id) && button('rl-use',()=>openSaved(preview),'Open saved notes'),
            saved.has(preview.id) || slots.has(preview.id)
              ? button(saved.has(preview.id)?'rl-clean':'rl-use',()=>{dialog.current.close();onOpen(preview.id,preview.text,null,preview.title)},'Open clean copy')
              : button('rl-use',()=>{dialog.current.close();onChoose(preview.id,preview.text)},'Use this passage')),
          slots.has(preview.id) && h('div',{className:'rl-slots'},'Separate copies',
            ...slots.get(preview.id).map(n=>button('rl-clean',()=>{dialog.current.close();onSlot(n)},'Open slot '+n,{key:n}))),
          h('small',{className:'rl-info'},'Save keeps this reading in your browser. Numbered slots are separate.')))));

}

// Native modal keeps keyboard focus inside the naming form, including on mobile.
export function askPassageTitle(suggestion) {
  return new Promise(resolve=>{
    const dialog=document.createElement('dialog');
    dialog.className='rl-dialog rl-title-dialog';
    dialog.setAttribute('aria-labelledby','rl-save-heading');
    dialog.innerHTML=`<form method="dialog">
      <h3 id="rl-save-heading">Save to My Passages</h3>
      <label>Passage title<input name="title" maxlength="120" required autocomplete="off"></label>
      <small>Save the Latin text, annotations, translation and notes together.</small>
      <div class="rl-actions">
        <button type="button" class="rl-clean">Cancel</button>
        <button type="submit" value="save" class="rl-use">Save passage</button>
      </div>
    </form>`;
    const input=dialog.querySelector('input');
    input.value=suggestion.slice(0,120);
    const validate=()=>{dialog.querySelector('[type=submit]').disabled=!input.value.trim()};
    input.oninput=validate;
    validate();
    dialog.querySelector('.rl-clean').onclick=()=>dialog.close();
    dialog.onclose=()=>{
      const title=dialog.returnValue==='save'?input.value.trim():null;
      dialog.remove();
      resolve(title);
    };
    document.body.append(dialog);
    dialog.showModal();
    input.focus();
    input.select();
  });
}
