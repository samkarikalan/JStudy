'use strict';
// Tatoeba v1 documented public API. Requests are initiated by the learner only.
const ExampleStore=(()=>{
 const cache=new Map(),jobs=new Map(),errors=new Set();
 const licenses={'CC BY 2.0 FR':'https://creativecommons.org/licenses/by/2.0/fr/','CC0 1.0':'https://creativecommons.org/publicdomain/zero/1.0/'};
 const key=r=>'tatoeba-v1:'+r.jp+'|'+r.reading;
 const allowed=s=>s&&Number.isSafeInteger(s.id)&&s.id>0&&typeof s.text==='string'&&s.text.trim()&&s.text.length<=400&&Object.hasOwn(licenses,s.license)&&s.is_unapproved!==true;
 const item=s=>({id:s.id,text:s.text,lang:s.lang,owner:typeof s.owner==='string'?s.owner:'',license:s.license,direct:s.is_direct!==false});
 function normalize(data){
  if(!Array.isArray(data))throw Error('Invalid Tatoeba response');
  const rows=[],seen=new Set();
  for(const s of data){
   if(!allowed(s)||s.lang!=='jpn'||seen.has(s.text)||!Array.isArray(s.translations))continue;
   const translations=s.translations.filter(t=>allowed(t)&&t.is_direct===true);
   const en=translations.find(t=>t.lang==='eng'),ta=translations.find(t=>t.lang==='tam');
   if(!en)continue;
   seen.add(s.text);rows.push({jp:item(s),en:item(en),ta:ta?item(ta):null});
  }
  return rows.slice(0,5);
 }
 function status(r){const k=key(r);return jobs.has(k)?'loading':errors.has(k)?'error':cache.has(k)?(cache.get(k).length?'ready':'empty'):'new'}
 async function download(r,force){
  const k=key(r);if(!force){const stored=await JLPTDatabase.getExamples(k);if(Array.isArray(stored)&&stored.length)return stored}
  // Quoting the term avoids interpreting dictionary punctuation as search operators.
  const term=r.jp.replace(/["\\]/g,' ').trim();if(!term)return [];
  const params=new URLSearchParams({lang:'jpn',q:'"'+term+'"',sort:'relevance',limit:'15',is_unapproved:'no','trans:lang':'eng','trans:is_direct':'yes','trans:is_unapproved':'no','showtrans:lang':'eng,tam','showtrans:is_direct':'yes','showtrans:is_unapproved':'no'});
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const res=await fetch('https://api.tatoeba.org/v1/sentences?'+params.toString(),{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error('Tatoeba request failed: '+res.status);
   const rows=normalize((await res.json()).data);
   if(rows.length)await JLPTDatabase.putExamples(k,rows);
   return rows;
  }finally{clearTimeout(timer)}
 }
 function load(r,force=false){
  const k=key(r);if(jobs.has(k))return jobs.get(k);
  if(cache.get(k)?.length&&!force)return Promise.resolve(cache.get(k));
  errors.delete(k);
  const job=download(r,force).then(rows=>{cache.set(k,rows);return rows}).catch(e=>{console.warn('Examples unavailable',e);errors.add(k);return []}).finally(()=>jobs.delete(k));
  jobs.set(k,job);return job;
 }
 const get=r=>cache.get(key(r))||[];
 const licenseUrl=s=>licenses[s.license]||'';
 return {load,get,status,licenseUrl,normalize};
})();
