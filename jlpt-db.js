'use strict';
// Local cache backed by IndexedDB; the GitHub-hosted per-level files remain the master.
const JLPTDatabase=(()=>{
 const NAME='JStudy-learning-content',VERSION=4;
 let dbPromise=null;
 const pending=new Map();
 const normalize=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
 const req=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 const complete=tx=>new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Transaction aborted'))});
 function open(){
  if(dbPromise)return dbPromise;
  if(!('indexedDB' in window))return Promise.resolve(null);
  dbPromise=new Promise(resolve=>{
   let request;
   try{request=indexedDB.open(NAME,VERSION)}catch(e){resolve(null);return}
   request.onupgradeneeded=()=>{const db=request.result;
    if(!db.objectStoreNames.contains('vocabulary')){const words=db.createObjectStore('vocabulary',{keyPath:'id'});
    words.createIndex('level','level',{unique:false});words.createIndex('word','wordKey',{unique:false});words.createIndex('reading','readingKey',{unique:false});words.createIndex('romaji','romajiKey',{unique:false});words.createIndex('terms','terms',{unique:false,multiEntry:true});
    db.createObjectStore('meta',{keyPath:'level'});db.createObjectStore('strokes',{keyPath:'char'});}
    if(!db.objectStoreNames.contains('examples'))db.createObjectStore('examples',{keyPath:'key'});
    if(!db.objectStoreNames.contains('translations'))db.createObjectStore('translations',{keyPath:'key'});
    if(!db.objectStoreNames.contains('readingPacks'))db.createObjectStore('readingPacks',{keyPath:'path'});
   };
   request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();dbPromise=null};resolve(db)};
   request.onerror=()=>resolve(null);request.onblocked=()=>resolve(null);
  });return dbPromise;
 }
 function record(row,level){const [id,jp,reading,romaji,en,pos]=row;const wordKey=normalize(jp),readingKey=normalize(reading),romajiKey=normalize(romaji);return {id:'j-'+id,jp,reading,romaji,en,pos,level,wordKey,readingKey,romajiKey,terms:[...new Set([wordKey,readingKey,romajiKey,...normalize(en).split(/[^\p{L}\p{N}]+/u)].filter(Boolean))]}}
 async function cached(level){
  const db=await open();if(!db)return null;
  try{const tx=db.transaction(['meta','vocabulary'],'readonly'),[meta,rows]=await Promise.all([req(tx.objectStore('meta').get(level)),req(tx.objectStore('vocabulary').index('level').getAll(level))]);if(meta?.version!==JLPT_META.version)return null;
   return rows.length===JLPT_META.counts[level]?rows:null
  }catch(e){console.warn('IndexedDB read fallback',e);return null}
 }
 async function write(level,rows){
  const db=await open();if(!db)return false;
  try{const tx=db.transaction(['meta','vocabulary'],'readwrite'),done=complete(tx),store=tx.objectStore('vocabulary'),old=store.index('level').openKeyCursor(IDBKeyRange.only(level));
   old.onsuccess=()=>{const cur=old.result;if(cur){store.delete(cur.primaryKey);cur.continue()}else{for(const row of rows)store.put(row);tx.objectStore('meta').put({level,version:JLPT_META.version,count:rows.length})}};
   await done;return true
  }catch(e){console.warn('IndexedDB write fallback',e);return false}
 }
 async function download(level){
  const old=await cached(level);if(old)return old;
  const r=await fetch('./data/jlpt-'+level.toLowerCase()+'.json?v='+encodeURIComponent(JLPT_META.version));if(!r.ok)throw Error('Vocabulary download failed');
  const raw=await r.json();if(!Array.isArray(raw)||raw.length!==JLPT_META.counts[level]||raw.some(row=>!Array.isArray(row)||row.length!==6||row.some(v=>typeof v!=='string')||!row[0]||!row[1]||!row[2]||!row[4]))throw Error('Invalid vocabulary dataset');
  const rows=raw.map(r=>record(r,level));if(new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Duplicate vocabulary ID');
  await write(level,rows);return rows;
 }
 function load(level){if(!Object.hasOwn(JLPT_META.counts,level))return Promise.reject(Error('Unknown level'));if(!pending.has(level))pending.set(level,download(level).catch(e=>{pending.delete(level);throw e}));return pending.get(level)}
 async function getStroke(char){const db=await open();if(!db)return null;try{return (await req(db.transaction('strokes','readonly').objectStore('strokes').get(char)))?.paths||null}catch(e){return null}}
 async function putStroke(char,paths){const db=await open();if(!db)return;try{const tx=db.transaction('strokes','readwrite'),done=complete(tx);tx.objectStore('strokes').put({char,paths});await done}catch(e){console.warn('Stroke cache unavailable',e)}}
 async function getExamples(key){const db=await open();if(!db)return null;try{return (await req(db.transaction('examples','readonly').objectStore('examples').get(key)))?.rows||null}catch(e){return null}}
 async function putExamples(key,rows){const db=await open();if(!db)return;try{const tx=db.transaction('examples','readwrite'),done=complete(tx);tx.objectStore('examples').put({key,rows,savedAt:Date.now()});await done}catch(e){console.warn('Example cache unavailable',e)}}
 async function getReadingPacks(){const db=await open();if(!db)return [];try{return await req(db.transaction('readingPacks','readonly').objectStore('readingPacks').getAll())}catch(e){return []}}
 async function putReadingPack(path,rows){const db=await open();if(!db)return false;try{const tx=db.transaction('readingPacks','readwrite'),done=complete(tx);tx.objectStore('readingPacks').put({path,rows});await done;return true}catch(e){console.warn('Reading cache unavailable',e);return false}}
 async function getTranslation(key){const db=await open();if(!db)return null;try{return (await req(db.transaction('translations','readonly').objectStore('translations').get(key)))?.value||null}catch{return null}}
 async function putTranslation(key,value){const db=await open();if(!db)return;try{const tx=db.transaction('translations','readwrite'),done=complete(tx);tx.objectStore('translations').put({key,value});await done}catch(e){console.warn('Translation cache unavailable',e)}}
 return {getTranslation,putTranslation,getReadingPacks,putReadingPack,load,normalize,getStroke,putStroke,getExamples,putExamples,open};
})();

// Existing bundled KanjiVG paths work offline immediately. Additional characters are
// fetched from the same pinned open dataset when first selected and cached locally.
const StrokeStore=(()=>{
 const pin='9b39713b8901dbd8ac7fc69d27935168e3e44553',cache=new Map(),jobs=new Map(),failed=new Set();
 const valid=paths=>Array.isArray(paths)&&paths.length>0&&paths.every(d=>typeof d==='string'&&/^[MmLlHhVvCcSsQqTtAaZz0-9+.,eE\s-]+$/.test(d));
 const get=c=>STROKES[c]||cache.get(c)||null;
 function status(c){return get(c)?'ready':jobs.has(c)?'loading':failed.has(c)?'unavailable':'new'}
 async function fetchPaths(c){
  const cached=await JLPTDatabase.getStroke(c);if(valid(cached))return cached;
  const cp=c.codePointAt(0).toString(16).padStart(5,'0');
  const response=await fetch('https://raw.githubusercontent.com/KanjiVG/kanjivg/'+pin+'/kanji/'+cp+'.svg',{credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('Stroke data not available');
  const svg=await response.text(),paths=[...svg.matchAll(/<path\b[^>]*\bid="kvg:[^"]+-s(\d+)"[^>]*\bd="([^"]+)"[^>]*\/?\s*>/g)].map(m=>[Number(m[1]),m[2]]).sort((a,b)=>a[0]-b[0]);
  if(!paths.every((p,i)=>p[0]===i+1)||!valid(paths.map(p=>p[1])))throw Error('Invalid stroke data');
  const result=paths.map(p=>p[1]);await JLPTDatabase.putStroke(c,result);return result;
 }
 function ensure(c,retry=false){if(!c||get(c))return Promise.resolve(get(c));if(jobs.has(c))return jobs.get(c);if(failed.has(c)&&!retry)return Promise.resolve(null);failed.delete(c);const job=fetchPaths(c).then(p=>{cache.set(c,p);return p}).catch(()=>{failed.add(c);return null}).finally(()=>jobs.delete(c));jobs.set(c,job);return job}
 return {get,status,ensure};
})();
