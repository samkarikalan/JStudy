'use strict';
// Tatoeba v1: exact examples first; then common inflections and cursor pagination.
const ExampleStore=(()=>{
 const cache=new Map(),jobs=new Map(),errors=new Set(),readingJobs=new Map();
 const licenses={'CC BY 2.0 FR':'https://creativecommons.org/licenses/by/2.0/fr/','CC0 1.0':'https://creativecommons.org/publicdomain/zero/1.0/'};
 const key=r=>(r.exact?'tatoeba-form-v1:':'tatoeba-v1:')+r.jp+'|'+r.reading;
 const allowed=s=>s&&Number.isSafeInteger(s.id)&&s.id>0&&typeof s.text==='string'&&s.text.trim()&&s.text.length<=400&&Object.hasOwn(licenses,s.license)&&s.is_unapproved!==true;
 const item=s=>({id:s.id,text:s.text,lang:s.lang,owner:typeof s.owner==='string'?s.owner:'',license:s.license,direct:s.is_direct!==false});
 // Tatoeba's Hrkt text format: [word|reading|reading]. Never inject remote HTML.
 function transcription(s){
  const candidates=(Array.isArray(s.transcriptions)?s.transcriptions:[]).filter(t=>t?.script==='Hrkt'&&typeof t.text==='string').sort((a,b)=>Number(!!a.needsReview)-Number(!!b.needsReview));
  for(const t of candidates){
   const pieces=[];let offset=0;
   for(const m of t.text.matchAll(/\[([^\[\]|]+)\|([^\[\]]*)\]/gu)){
    if(m.index>offset)pieces.push([t.text.slice(offset,m.index),'']);
    const reading=m[2].replace(/\|/g,'');
    pieces.push([m[1],/^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(reading)?reading:'']);
    offset=m.index+m[0].length;
   }
   if(offset<t.text.length)pieces.push([t.text.slice(offset),'']);
   if(pieces.some(x=>x[1])&&pieces.map(x=>x[0]).join('')===s.text)return {pieces,editor:typeof t.editor==='string'?t.editor:'',needsReview:!!t.needsReview};
  }
  return null;
 }
 function japaneseItem(s){return {...item(s),reading:transcription(s),readingChecked:Array.isArray(s.transcriptions)}}
 function normalize(data){
  if(!Array.isArray(data))throw Error('Invalid Tatoeba response');
  const rows=[],seen=new Set();
  for(const s of data){
   if(!allowed(s)||s.lang!=='jpn'||seen.has(s.text)||!Array.isArray(s.translations))continue;
   const translations=s.translations.filter(t=>allowed(t)&&t.is_direct===true);
   const en=translations.find(t=>t.lang==='eng'),ta=translations.find(t=>t.lang==='tam');
   if(!en)continue;
   seen.add(s.text);rows.push({jp:japaneseItem(s),en:item(en),ta:ta?item(ta):null});
  }
  return rows;
 }
 // Only derive forms from an explicit Japanese dictionary part-of-speech tag.
 function forms(r){
  if(r.exact)return [{jp:r.jp,reading:r.reading}];
  const out=[{jp:r.jp,reading:r.reading}],pos=String(r.pos||'').split(/\s*;\s*/),word=r.jp;
  function suffix(end,variants){if(!word.endsWith(end))return;for(const v of variants){const jp=word.slice(0,-end.length)+v,reading=String(r.reading||'').endsWith(end)?r.reading.slice(0,-end.length)+v:'';if(jp.length>=2)out.push({jp,reading})}}
  const godan={v5u:['う','い','わ','った','って'],v5k:['く','き','か','いた','いて'],v5g:['ぐ','ぎ','が','いだ','いで'],v5s:['す','し','さ','した','して'],v5t:['つ','ち','た','った','って'],v5n:['ぬ','に','な','んだ','んで'],v5b:['ぶ','び','ば','んだ','んで'],v5m:['む','み','ま','んだ','んで'],v5r:['る','り','ら','った','って'],'v5k-s':['く','き','か','った','って']};
  const tag=pos.find(p=>Object.hasOwn(godan,p));
  if(pos.includes('vs-i')||pos.includes('vs-s')||pos.includes('vs')&&word.endsWith('する'))suffix('する',['した','して','します','しました','しない','しなかった']);
  else if(pos.includes('vk')&&word.endsWith('来る'))out.push(...[['来た','きた'],['来て','きて'],['来ます','きます'],['来ない','こない']].map(([jp,reading])=>({jp:word.slice(0,-2)+jp,reading:String(r.reading||'').endsWith('くる')?r.reading.slice(0,-2)+reading:''})));
  else if(pos.includes('v1')||pos.includes('v1-s'))suffix('る',['た','て','ます','ました','ません','ない','なかった']);
  else if(tag){const [end,i,a,past,te]=godan[tag];suffix(end,[i+'ます',i+'ました',i+'ません',a+'ない',a+'なかった',past,te]);}
  else if(pos.includes('adj-i')&&!word.endsWith('いい'))suffix('い',['かった','くない','くなかった','くて']);
  return [...new Map(out.map(x=>[x.jp,x])).values()];
 }
 const blank=()=>({rows:[],phase:0,cursor:null});
 const get=r=>cache.get(key(r))?.rows||[];
 function status(r){const k=key(r);return jobs.has(k)?'loading':errors.has(k)?'error':cache.has(k)?(get(r).length?'ready':'empty'):'new'}
 function hasMore(r){return !cache.has(key(r))||cache.get(key(r)).phase<2}
 function advance(state,r){state.phase=state.phase===0&&forms(r).length>1?1:2;state.cursor=null}
 function merge(state,rows){const ids=new Set(state.rows.map(x=>x.jp.id)),texts=new Set(state.rows.map(x=>x.jp.text));for(const x of rows){if(ids.has(x.jp.id)||texts.has(x.jp.text))continue;state.rows.push(x);ids.add(x.jp.id);texts.add(x.jp.text)}}
 const quote=s=>'"'+s.replace(/["\\]/g,' ').trim()+'"';
 async function requestPage(r,state){
  const variants=forms(r),terms=state.phase===0?variants.slice(0,1):variants.slice(1);
  if(!terms.length){advance(state,r);return}
  const params=new URLSearchParams({lang:'jpn',q:terms.map(x=>quote(x.jp)).join(' | '),sort:'relevance',limit:'15',include:'transcriptions',is_unapproved:'no','trans:lang':'eng','trans:is_direct':'yes','trans:is_unapproved':'no','showtrans:lang':'eng,tam','showtrans:is_direct':'yes','showtrans:is_unapproved':'no'});
  if(state.cursor!==null)params.set('after',state.cursor);
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const res=await fetch('https://api.tatoeba.org/v1/sentences?'+params.toString(),{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error('Tatoeba request failed: '+res.status);
   const data=await res.json();
   merge(state,normalize(data.data).filter(x=>terms.some(t=>x.jp.text.includes(t.jp))));
   let next=null;
   if(data.paging?.has_next===true&&typeof data.paging.next==='string'){
    // Use only the API cursor, never an arbitrary URL returned by the service.
    try{next=new URL(data.paging.next,'https://api.tatoeba.org').searchParams.get('after')}catch{}
   }
   if(next&&next!==state.cursor)state.cursor=next;else advance(state,r);
  }finally{clearTimeout(timer)}
 }
 async function restore(r){
  const k=key(r);if(cache.has(k))return cache.get(k);
  const saved=await JLPTDatabase.getExamples(k);
  const state=Array.isArray(saved)?{...blank(),rows:saved}:saved&&Array.isArray(saved.rows)&&[0,1,2].includes(saved.phase)?{rows:saved.rows,phase:saved.phase,cursor:typeof saved.cursor==='string'?saved.cursor:null}:blank();
  cache.set(k,state);return state;
 }
 function run(r,more=false,retry=false){
  const k=key(r);if(jobs.has(k))return jobs.get(k);
  if(cache.has(k)&&!more&&!retry)return Promise.resolve(get(r));
  errors.delete(k);
  const job=(async()=>{
   const state=await restore(r);
   if(!more&&!retry&&state.rows.length)return state.rows;
   if(retry&&state.phase===2&&!state.rows.length){state.phase=0;state.cursor=null}
   const before=state.rows.length;
   // A bounded number of pages per tap prevents repeated empty-page requests.
   for(let i=0;i<3&&state.phase<2&&state.rows.length===before;i++)await requestPage(r,state);
   if(state.rows.length)await JLPTDatabase.putExamples(k,state);
   return state.rows;
  })().catch(e=>{console.warn('Examples unavailable',e);errors.add(k);return get(r)}).finally(()=>jobs.delete(k));
  jobs.set(k,job);return job;
 }
 // Upgrade only visible old cached sentences; preserve their text, translations and paging.
 async function hydrateOne(jp){
  if(jp.readingChecked||jp.reading)return;
  if(!/[\p{Script=Han}々]/u.test(jp.text)){jp.readingChecked=true;return}
  if(readingJobs.has(jp.id))return readingJobs.get(jp.id).then(result=>{if(result){jp.reading=result.reading;jp.readingChecked=true}});
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  const job=(async()=>{
   try{
    const res=await fetch('https://api.tatoeba.org/v1/sentences/'+jp.id+'?include=transcriptions',{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!res.ok)return null;const s=(await res.json()).data;
    if(s?.id!==jp.id||s.text!==jp.text)return null;
    return {reading:transcription(s)};
   }catch(e){return null}finally{clearTimeout(timer)}
  })().finally(()=>readingJobs.delete(jp.id));
  readingJobs.set(jp.id,job);const result=await job;
  if(result){jp.reading=result.reading;jp.readingChecked=true}
 }
 async function hydrate(r,limit){
  const state=cache.get(key(r));if(!state)return false;
  const missing=state.rows.slice(0,limit).filter(x=>!x.jp.readingChecked&&!x.jp.reading);
  if(!missing.length)return false;
  for(let i=0;i<missing.length;i+=3)await Promise.all(missing.slice(i,i+3).map(x=>hydrateOne(x.jp)));
  if(missing.some(x=>x.jp.readingChecked)){await JLPTDatabase.putExamples(key(r),state);return true}
  return false;
 }
 const load=(r,retry=false)=>run(r,false,retry);
 const more=r=>run(r,true);
 const licenseUrl=s=>licenses[s.license]||'';
 return {load,more,get,status,hasMore,licenseUrl,normalize,forms,hydrate,transcription};
})();
