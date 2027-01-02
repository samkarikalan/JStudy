'use strict';
// Public learning text only. Never send personal notes, search input or progress.
// MyMemory's GET service supports small segments; no API key or paid plan.
const TamilTranslation=(()=>{
 const bundled=new Map([
 ['I play the piano.','நான் பியானோ வாசிக்கிறேன்.'],
 ['She plays the guitar.','அவள் கிட்டார் வாசிக்கிறாள்.'],
 ['She plays the piano.','அவள் பியானோ வாசிக்கிறாள்.'],
 ['I play the violin.','நான் வயலின் வாசிக்கிறேன்.'],
 ['this year','இந்த ஆண்டு'],
 ['both parents','பெற்றோர் இருவரும்'],
 ['to close; to be closed','மூடுதல்; மூடிக்கொள்ளுதல்'],
 ['department store','பல்பொருள் அங்காடி'],
 ['to take out; to produce; to pick out','வெளியே எடுத்தல்; உருவாக்குதல்; தேர்ந்தெடுத்தல்']
 ]);
 const cache=new Map(),jobs=new Map(),failed=new Set();
 let queue=Promise.resolve(),blockedUntil=0;
 const tidy=s=>String(s??'').trim().replace(/\s+/g,' ');
 const hasTamil=s=>/[\p{Script=Tamil}]/u.test(s||'');
 const key=s=>'en-ta:v1:'+s;
 const valid=r=>r&&typeof r.text==='string'&&r.text.length<=20000&&hasTamil(r.text)&&['jstudy','mymemory'].includes(r.source);
 const bundledResult=s=>bundled.has(s)?{text:bundled.get(s),source:'jstudy'}:null;
 function peek(source){const s=tidy(source);return bundledResult(s)||cache.get(s)||null}
 async function cached(source){const s=tidy(source),known=peek(s);if(known)return known;const r=await JLPTDatabase.getTranslation(key(s));if(valid(r)){cache.set(s,r);return r}return null}
 const bytes=s=>encodeURIComponent(s).replace(/%[0-9A-F]{2}/gi,'x').length;
 function segments(source){const parts=[],words=source.split(/\s+/);let chunk='';
  for(const w of words){if(bytes(w)>480)throw Error('Segment too long');const next=chunk?chunk+' '+w:w;if(bytes(next)>480){parts.push(chunk);chunk=w}else chunk=next}if(chunk)parts.push(chunk);return parts;
 }
 function budget(n){
  const today=new Date().toISOString().slice(0,10),k='JStudy:translation-budget:v1';
  try{let b=JSON.parse(localStorage.getItem(k)||'null');if(b?.day!==today)b={day:today,count:0};if(!Number.isFinite(b.count)||b.count+n>4500)return false;b.count+=n;localStorage.setItem(k,JSON.stringify(b));return true}catch{return true}
 }
 async function translate(s){
  if(Date.now()<blockedUntil||s.length>3000||!budget(s.length))throw Error('Translation limit reached');
  const translated=[];
  for(const part of segments(s)){
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);
   try{
    const params=new URLSearchParams({q:part,langpair:'en|ta',mt:'1'});
    const res=await fetch('https://api.mymemory.translated.net/get?'+params,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(res.status===429){blockedUntil=Date.now()+3600000;throw Error('Translation limit reached')}
    if(!res.ok)throw Error('Translation service unavailable');
    const data=await res.json();
    if(data.quotaFinished||Number(data.responseStatus)===429){blockedUntil=Date.now()+3600000;throw Error('Translation limit reached')}
    const result=data.responseData?.translatedText;
    if(Number(data.responseStatus)!==200||typeof result!=='string'||!hasTamil(result))throw Error('No Tamil translation available');
    translated.push(result.replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,'&').trim());
   }finally{clearTimeout(timer)}
  }
  return {text:translated.join(' '),source:'mymemory'};
 }
 function load(source,retry=false){
  const s=tidy(source);if(!s||hasTamil(s))return Promise.resolve(null);
  const known=peek(s);if(known)return Promise.resolve(known);
  if(jobs.has(s))return jobs.get(s);if(failed.has(s)&&!retry)return Promise.resolve(null);
  failed.delete(s);
  const job=(async()=>{const old=await cached(s);if(old)return old;
   const pending=queue.then(()=>translate(s));queue=pending.catch(()=>{});
   const r=await pending;if(!valid(r))return null;cache.set(s,r);await JLPTDatabase.putTranslation(key(s),r);return r;
  })().catch(()=>{failed.add(s);return null}).finally(()=>jobs.delete(s));
  jobs.set(s,job);return job;
 }
 function slot(source,{cacheOnly=false}={}){
  const s=tidy(source);if(!s)return '';
  if(hasTamil(s))return esc(s);
  const value=peek(s);
  return '<span class="tamil-auto" lang="ta" data-tamil-source="'+esc(s)+'"'+(cacheOnly?' data-cache-only="true"':'')+(cacheOnly&&!value?' hidden':'')+'>'+
   (value?esc(value.text)+' <span class="translation-note">· '+(value.source==='jstudy'?'JStudy':'தானியங்கி · MyMemory')+'</span>':cacheOnly?'':'தமிழ் மொழிபெயர்ப்பு ஏற்றப்படுகிறது…')+'</span>';
 }
 function paint(node,r){
  if(!node.isConnected)return;
  node.textContent=r.text;node.hidden=false;
  const note=document.createElement('span');note.className='translation-note';note.textContent=' · '+(r.source==='jstudy'?'JStudy':'தானியங்கி · MyMemory');node.appendChild(note);
 }
 async function fill(node,retry=false){
  if(node.closest?.('details:not([open])')||(!retry&&node.dataset.tamilBusy==='1'))return;
  node.dataset.tamilBusy='1';const s=node.dataset.tamilSource,cacheOnly=node.dataset.cacheOnly==='true';
  if(retry)node.textContent='தமிழ் மொழிபெயர்ப்பு ஏற்றப்படுகிறது…';
  try{
   const r=cacheOnly?await cached(s):await load(s,retry);
   if(!node.isConnected)return;
   if(r){paint(node,r);return}
   if(cacheOnly){node.hidden=true;return}
   node.textContent='தமிழ் மொழிபெயர்ப்பு தற்போது கிடைக்கவில்லை. ';
   const b=document.createElement('button');b.type='button';b.className='vocab-icon-btn translation-retry';b.setAttribute('aria-label','மீண்டும் முயலவும்');b.title='மீண்டும் முயலவும்';b.innerHTML=JIcon('reset');b.addEventListener('click',()=>fill(node,true));node.appendChild(b);
  }finally{delete node.dataset.tamilBusy}
 }
 function hydrate(root){if(!JLanguage.isTamil())return;for(const n of root?.querySelectorAll?.('[data-tamil-source]')||[]){if(n.dataset.tamilDone==='1')continue;n.dataset.tamilDone='1';if(n.closest?.('details:not([open])')){delete n.dataset.tamilDone;continue}fill(n)}}
 return {hasTamil,peek,cached,load,slot,hydrate,segments};
})();
