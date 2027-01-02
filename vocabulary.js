'use strict';
// Shared, lightweight outline icons; controls retain accessible names and tooltips.
const JIcon=(name)=>{
 const shapes={
 memory:'<path d="M12 18V5M12 5a3 3 0 0 0-5.6-1.4A4 4 0 0 0 4 10a4 4 0 0 0 1 7 3.5 3.5 0 0 0 7 1m0-13a3 3 0 0 1 5.6-1.4A4 4 0 0 1 20 10a4 4 0 0 1-1 7 3.5 3.5 0 0 1-7 1M6 9h2v3m10-3h-2v3M6 16h2m10 0h-2"/>',
 studied:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 forms:'<path d="M4 5h6v5H4zM14 3h6v4h-6zM14 10h6v4h-6zM14 17h6v4h-6zM10 7.5h2v11.5h2M12 5h2m-2 7h2"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 more:'<path d="M12 5v14M5 12h14"/>',
 book:'<path d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2zM12 6v15"/>',
 speaker:'<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
 order:'<path d="M10 6h11M10 12h11M10 18h11M3 4h2v4M3 8h4M3 11h3v3H3v3h3"/>',
 trace:'<path d="m14 5 5 5M5 19l-1 1 1-5L16 4a2 2 0 0 1 3 3L8 18z"/><path d="M4 7l3-3 13 13-3 3-4-4M7 10l2-2m5 9 2-2"/>',
 write:'<path d="m15 5 4 4M4 20l2-6L16 4a2.2 2.2 0 0 1 4 3L9 18zM12 20h9"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/>',
 reset:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
 undo:'<path d="m9 7-5 5 5 5M4 12h10a6 6 0 0 1 6 6"/>',
 clear:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5"/>'
 };
 return '<svg class="j-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(shapes[name]||'')+'</svg>';
};
// One reusable vocabulary detail and writing-practice experience for all study word lists.
const Vocabulary=(()=>{
 const records=[],lookup=new Map();
 const key=w=>w[0]+'|'+w[1];
 function add(w,meaning){
  const k=key(w);if(lookup.has(k))return;
  const id='w'+records.length;
  const kanaOnly=!/[\p{Script=Han}]/u.test(w[0])&&w[1]===w[2]&&tamilSounds[w[1]];
  const rec={id,jp:w[0],reading:w[1],en:w[0]==='大切'?'Important · Precious':w[2],ta:meaning||(kanaOnly?tamilSounds[w[1]]:''),kanaOnly:!!kanaOnly,
   chars:[...new Set(Array.from(w[0]).filter(c=>Object.hasOwn(STROKES,c)))]};
  records.push(rec);lookup.set(k,rec);
 }
 for(const l of course)l.words.forEach((w,i)=>add(w,tamilLessons[l.id]?.words?.[i]));
 for(const p of readingPassages)p.words.forEach((w,i)=>add(w,tamilReading[p.id]?.words?.[i]));
 // Learning-level estimates for the current vocabulary, not an official JLPT word list.
 // Use word keys so future inserts do not shift existing categories.
 const levelWords={
  N5:'おはようございます こんにちは こんばんは ありがとうございます すみません 名前 学生 初めまして 学校 本 読む 行く 食べる 図書館 友達 電車 起きます 寝ます 飲みます 食べます 勉強します 働きます 見ます 話します 一 二 三 四 五 六 七 八 九 十 日本 人 水 月 火 木 山 川 時間 家族 大切 旅行 写真 去年 便利 問題 仕事 毎朝 起きる 牛乳 かかる 友だち 歳 音楽 円 午前 午後',
  N4:'趣味 健康 性格 文化 運動 祭り 経験 思い出 観光 情報 携帯電話 利用 社会 地域 教育 規則 ごみ 体育館 場所 持ってくる 練習 雨でも 平日 予約 予定 天気予報 美術館 散歩 近所',
  N3:'食生活 伝統 技術 発明 協力 活動 責任 環境 営業時間 定休日 運行 運賃 道路工事 延長 手続き 半額 集合時間 開催 演奏 有料 持参 生徒会 実験 集中力 清掃 単純 身近 一方で 共通',
  N2:'公共交通 節電 資源 分別 使い捨て 市立博物館 貸出期間 返却日 仕組み 端末 適切 視点 交換留学生 尊重 築く',
  N1:'人工知能 地域社会 公共交通機関 補給 全面的'
 };
 const levelByWord=new Map(Object.entries(levelWords).flatMap(([level,words])=>words.split(' ').filter(Boolean).map(w=>[w,level])));
 const categories=[
  {id:'all',title:'All',ta:'அனைத்தும்',icon:'全',style:''},
  {id:'hiragana',title:'Hiragana',ta:'ஹிரகானா',icon:'あ',style:''},
  {id:'katakana',title:'Katakana',ta:'கடகானா',icon:'ア',style:'blue'},
  {id:'N5',title:'N5',ta:'N5',icon:'N5',style:''},
  {id:'N4',title:'N4',ta:'N4',icon:'N4',style:'blue'},
  {id:'N3',title:'N3',ta:'N3',icon:'N3',style:'violet'},
  {id:'N2',title:'N2',ta:'N2',icon:'N2',style:'amber'},
  {id:'N1',title:'N1',ta:'N1',icon:'N1',style:'violet'}
 ];
 for(const r of records)r.category=r.kanaOnly?(/[\p{Script=Hiragana}]/u.test(r.jp)?'hiragana':'katakana'):(levelByWord.get(r.jp)||null);
 const combined=id=>typeof id==='string'&&id.includes('+')&&scopeLevels(id).length>1&&levelKey(scopeLevels(id))===id;
 const category=id=>categories.find(c=>c.id===id)||(combined(id)?{id,title:scopeLabel(id),ta:scopeLabel(id),icon:'語',style:''}:null);
 const categoryName=id=>{const c=category(id);return c?(JLanguage.isTamil()?c.ta:c.title):''};
 const levels=new Map(),external=new Map(),jobs=new Map(),errors=new Set();
 const supplementKeys=new Set(JLPT_META.supplements.map(([jp,reading,level])=>jp+'|'+reading+'|'+level));
 const supplements=records.filter(r=>supplementKeys.has(r.jp+'|'+r.reading+'|'+r.category));
 const jlptLevels=categories.filter(c=>c.id.startsWith('N')).map(c=>c.id);
 const categoryWords=id=>combined(id)?[...new Map(scopeLevels(id).flatMap(categoryWords).map(r=>[r.id,r])).values()]:id==='all'?categories.filter(c=>c.id!=='all').flatMap(c=>categoryWords(c.id)):id.startsWith('N')?(levels.get(id)||[]):records.filter(r=>r.category===id);
 const categoryCount=id=>combined(id)?scopeLevels(id).reduce((n,l)=>n+categoryCount(l),0):id==='all'?totalCount():id.startsWith('N')?(JLPT_META.counts[id]||0)+supplements.filter(r=>r.category===id).length:categoryWords(id).length;
 const totalCount=()=>categories.filter(c=>c.id!=='all').reduce((n,c)=>n+categoryCount(c.id),0);
 // Persist list preferences per level combination, and study state per vocabulary ID.
 const typeDefs=[
 ['all','All types','அனைத்து வகைகள்'],['verb','Verbs','வினைச்சொற்கள்'],['noun','Nouns','பெயர்ச்சொற்கள்'],['i-adj','い-adjectives','い பெயரடைகள்'],['na-adj','な-adjectives','な பெயரடைகள்'],['adj','Other adjectives','பிற பெயரடைகள்'],['adverb','Adverbs','வினையடைகள்'],['particle','Particles','இடைச்சொற்கள்'],['pronoun','Pronouns','பதிலிப்பெயர்கள்'],['conjunction','Conjunctions','இணைப்புச்சொற்கள்'],['expression','Expressions','சொற்றொடர்கள்'],['number','Numbers & counters','எண்கள் மற்றும் எண்ணிக்கைகள்'],['affix','Prefixes & suffixes','முன்னொட்டுகள் மற்றும் பின்னொட்டுகள்'],['character','Kana characters','கானா எழுத்துகள்'],['other','Other / unclassified','பிற / வகைப்படுத்தப்படாதவை']
 ];
 const statusDefs=[['all','All','அனைத்தும்'],['new','Not studied','படிக்காதவை'],['studied','Studied','படித்தவை']];
 const knownType=x=>typeDefs.some(t=>t[0]===x),knownStatus=x=>statusDefs.some(t=>t[0]===x);
 const typeLabel=t=>{const x=typeDefs.find(d=>d[0]===t);return x?text(x[1],x[2]):''};
 const typesFor=r=>{
  if(r.kanaOnly)return ['character'];
  const tags=String(r.pos||'').split(/\s*;\s*/).filter(Boolean),types=[];
  const has=fn=>tags.some(fn);
  if(has(t=>/^v(?:[1245]|s|k|z|n|r)/.test(t)||t==='vi'||t==='vt'))types.push('verb');
  if(has(t=>t==='n'||t==='n-pr'||t==='n-adv'||t==='n-t'))types.push('noun');
  if(has(t=>t==='adj-i'||t==='adj-ix'))types.push('i-adj');
  if(tags.includes('adj-na'))types.push('na-adj');
  if(has(t=>t.startsWith('adj-')&&!['adj-i','adj-ix','adj-na'].includes(t)))types.push('adj');
  if(has(t=>t==='adv'||t==='adv-to'))types.push('adverb');
  if(tags.includes('prt'))types.push('particle');
  if(tags.includes('pn'))types.push('pronoun');
  if(tags.includes('conj'))types.push('conjunction');
  if(has(t=>t==='exp'||t==='int'))types.push('expression');
  if(has(t=>t==='num'||t==='ctr'))types.push('number');
  if(has(t=>['pref','suf','n-pref','n-suf'].includes(t)))types.push('affix');
  if(!tags.length){for(const f of VerbForms.buildAll(r)){const t=f.kind==='verb'?'verb':f.kind==='i-adjective'?'i-adj':f.kind==='na-adjective'?'na-adj':'';if(t&&!types.includes(t))types.push(t)}}
  return types.length?types:['other'];
 };
 const validWordId=id=>typeof id==='string'&&(/^j-[a-f0-9]{10}$/.test(id)||/^w\d+$/.test(id)&&records.some(r=>r.id===id));
 const cleanView=v=>({query:typeof v?.query==='string'?v.query.slice(0,300):'',type:knownType(v?.type)?v.type:'all',status:knownStatus(v?.status)?v.status:'all',limit:Number.isInteger(v?.limit)?Math.max(40,Math.min(10000,v.limit)):40,anchor:validWordId(v?.anchor)?v.anchor:'',offset:Number.isFinite(v?.offset)?Math.max(-2000,Math.min(2000,v.offset)):0,scroll:Number.isFinite(v?.scroll)?Math.max(0,Math.min(2000000,v.scroll)):0});
 function restoreProgress(target,source){
  const studied=Object.entries(source?.vocabStudied||{}),views=Object.entries(source?.vocabViews||{});
  target.vocabStudied={};target.vocabViews={};
  for(const [id,value] of studied)if(validWordId(id)&&value===true)target.vocabStudied[id]=true;
  for(const [id,v] of views)if(category(id))target.vocabViews[id]=cleanView(v);
 }
 let query='',limit=40,type='all',status='all',anchor='',offset=0,savedScroll=0,pendingResume=false,scrollTimer=null;
 const isStudied=id=>state.vocabStudied?.[id]===true;
 const ready=id=>!errors.has(id)&&((id==='all'||combined(id))?scopeLevels(id).every(l=>levels.has(l)):!id.startsWith('N')||levels.has(id));
 const matchesFor=id=>{const q=JLPTDatabase.normalize(query.trim());return categoryWords(id).filter(r=>(type==='all'||typesFor(r).includes(type))&&(status==='all'||(status==='studied'?isStudied(r.id):!isStudied(r.id)))&&(!q||[r.jp,r.reading,r.romaji,r.en,r.ta].some(v=>JLPTDatabase.normalize(v).includes(q))))};
 function persistView(){if(page!=='dictionaryCategory'||!category(lessonId))return;const v={query,type,status,limit,anchor,offset,scroll:savedScroll};if(JSON.stringify(state.vocabViews[lessonId])!==JSON.stringify(v)){state.vocabViews[lessonId]=v;save()}}
 function headerBottom(){return shell.getBoundingClientRect?.().bottom||0}
 function capturePosition(preferred=''){
  if(page!=='dictionaryCategory'||pendingResume||!ready(lessonId))return;
  const cards=[...app.querySelectorAll('#words [data-vocab-id]')],top=headerBottom();
  const item=(preferred&&cards.find(n=>n.dataset.vocabId===preferred))||cards.find(n=>{const b=n.getBoundingClientRect();return b.bottom>top+1&&b.top<(window.innerHeight||800)});
  anchor=item?.dataset.vocabId||'';offset=item?item.getBoundingClientRect().top-top:0;savedScroll=window.scrollY||0;persistView();
 }
 function onScroll(){if(page!=='dictionaryCategory'||pendingResume)return;clearTimeout(scrollTimer);const id=lessonId;scrollTimer=setTimeout(()=>{if(page==='dictionaryCategory'&&lessonId===id)capturePosition()},180)}
 function afterRender(){
  if(page!=='dictionaryCategory'||!pendingResume||!ready(lessonId))return;
  pendingResume=false;
  const item=anchor&&app.querySelector('[data-vocab-id="'+anchor+'"]');
  window.scrollTo(0,item?Math.max(0,(window.scrollY||0)+item.getBoundingClientRect().top-headerBottom()-offset):savedScroll);
 }
 function resetPosition(){anchor='';offset=0;savedScroll=0;limit=40;pendingResume=false}
 function setFilter(key,value){if(page!=='dictionaryCategory')return;if(key==='type'&&knownType(value))type=value;else if(key==='status'&&knownStatus(value))status=value;else return;resetPosition();persistView();render();window.scrollTo(0,0)}
 function resume(){
  if(page!=='dictionaryCategory'||!ready(lessonId))return;
  const list=matchesFor(lessonId),target=list.find(r=>r.id===anchor)||list.find(r=>!isStudied(r.id))||list[0];if(!target)return;
  anchor=target.id;offset=8;limit=Math.max(limit,Math.ceil((list.indexOf(target)+1)/40)*40);pendingResume=true;persistView();render();
 }
 function toggleStudied(id){
  if(!byId(id))return;
  const isList=page==='dictionaryCategory';
  if(isList){capturePosition(id);if(status!=='all'){const list=matchesFor(lessonId),i=list.findIndex(r=>r.id===id);if(i>=0)anchor=list[i+1]?.id||list[i-1]?.id||''}}
  if(isStudied(id))delete state.vocabStudied[id];else state.vocabStudied[id]=true;
  if(isList){pendingResume=true;persistView()}save();render();
 }
 function studyButton(r){const checked=isStudied(r.id);return iconButton('vocab-studied:'+r.id,'studied',checked?text('Mark as not studied','படிக்காததாகக் குறி'):text('Mark as studied','படித்ததாகக் குறி'),'vocab-studied',checked)}
 function typeBadges(r){const ts=typesFor(r);const first=type!=='all'&&ts.includes(type)?type:ts[0];return first==='character'?'':'<span class="vocab-pos" data-pos="'+first+'">'+esc(typeLabel(first))+'</span>'}
 function dictionaryCredits(id){
  return id==='all'||id.startsWith('N')?sourceInfo('<p>'+text('OpenJLPT community list + JStudy supplements. JLPT levels are estimates.','OpenJLPT மற்றும் JStudy சொற்கள். JLPT நிலைகள் தோராயமானவை.')+'</p><p><a href="https://github.com/evanclan/OpenJLPT" target="_blank" rel="noopener">OpenJLPT</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></p><a href="data/LICENSE.md" target="_blank" rel="noopener">'+text('Full attribution','முழு மூல விவரங்கள்')+'</a>'):'';
 }
 function filterControls(id){
  if(!ready(id))return '';
  const list=categoryWords(id),count=list.filter(r=>isStudied(r.id)).length;
  const option=(x,value)=>'<option value="'+x[0]+'" '+(x[0]===value?'selected':'')+'>'+esc(text(x[1],x[2]))+'</option>';
  return '<div class="vocab-study-controls"><div class="row vocab-progress-heading"><strong>'+text('Study progress','கற்றல் முன்னேற்றம்')+'</strong><div class="row vocab-progress-meta"><span class="tag">'+count.toLocaleString()+' / '+list.length.toLocaleString()+'</span>'+dictionaryCredits(id)+'</div></div>'+bar(count,list.length)+button(text('Continue study','தொடர்ந்து படிக்கவும்'),'vocab-resume','full')+'<div class="field"><label for="vocabType">'+text('Word type','சொல் வகை')+'</label><select id="vocabType">'+typeDefs.map(x=>option(x,type)).join('')+'</select></div><div class="vocab-status-filter" role="group" aria-label="'+text('Study status','கற்றல் நிலை')+'">'+statusDefs.map(x=>'<button class="button secondary" data-action="vocab-status:'+x[0]+'" aria-pressed="'+(status===x[0])+'">'+esc(text(x[1],x[2]))+'</button>').join('')+'</div></div>';
 }
 function refresh(id){if(page==='dictionaryCategory'&&lessonId===id)render()}
 function load(id){
  if(id==='all'||combined(id)){
   if(jobs.has(id))return jobs.get(id);
   errors.delete(id);
   const wanted=id==='all'?jlptLevels:scopeLevels(id);
   const job=Promise.all(wanted.map(load)).then(()=>{if(wanted.some(level=>!levels.has(level)))errors.add(id);return categoryWords(id)}).finally(()=>{jobs.delete(id);refresh(id)});
   jobs.set(id,job);return job;
  }
  if(!id.startsWith('N')||levels.has(id))return Promise.resolve(categoryWords(id));
  if(jobs.has(id))return jobs.get(id);
  errors.delete(id);
  const job=JLPTDatabase.load(id).then(rows=>{
   const list=rows.map(row=>{
    const starter=records.find(r=>!r.kanaOnly&&r.jp===row.jp&&(JLPTDatabase.normalize(r.reading)===row.readingKey||JLPTDatabase.normalize(r.reading)===row.romajiKey));
    if(starter&&!starter.pos)starter.pos=row.pos;
    const r={...row,category:id,ta:starter?.ta||'',kanaOnly:false,external:true,chars:[...new Set(Array.from(row.jp).filter(c=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々]/u.test(c)))]};
    external.set(r.id,r);return r;
   });
   list.push(...supplements.filter(r=>r.category===id));levels.set(id,list);return list;
  }).catch(e=>{console.warn('Vocabulary load failed',e);errors.add(id);return []}).finally(()=>{jobs.delete(id);refresh(id)});
  jobs.set(id,job);return job;
 }
 function enter(id){const v=cleanView(state.vocabViews[id]);({query,limit,type,status,anchor,offset,scroll:savedScroll}=v);pendingResume=!!(anchor||savedScroll);return load(id)}
 function setQuery(value){query=value.slice(0,300);resetPosition();persistView()}
 function snapshot(){return {query,limit,type,status,anchor,offset,savedScroll,current,char,mode,playing,ink,examplesOpen,examplesLimit}}
 function restoreView(view){({query,limit,type,status,anchor,offset,savedScroll,current,char,mode,playing,ink,examplesOpen,examplesLimit}=view);pendingResume=page==='dictionaryCategory'&&!!(anchor||savedScroll);active=null;pad=null}
 function more(){capturePosition();limit+=40;persistView()}
 function categoryList(id){
  if(errors.has(id))return '<p class="empty">'+text('Vocabulary could not be loaded. Connect to the internet and retry.','சொற்களை ஏற்ற முடியவில்லை. இணையத்துடன் இணைத்து மீண்டும் முயலவும்.')+'</p>'+iconButton('vocab-retry','reset',text('Retry','மீண்டும் முயலவும்'),'tool-icon');
  if((id==='all'||combined(id))?scopeLevels(id).some(level=>!levels.has(level)):(id.startsWith('N')&&!levels.has(id)))return '<p class="empty" role="status">'+text('Loading vocabulary…','சொற்கள் ஏற்றப்படுகின்றன…')+'</p>';
  const matches=matchesFor(id);
  if(pendingResume&&anchor){const i=matches.findIndex(r=>r.id===anchor);if(i>=0)limit=Math.max(limit,Math.ceil((i+1)/40)*40);else{anchor=''}}
  if(!matches.length)return '<p class="empty">'+text('No matching words.','பொருந்தும் சொற்கள் இல்லை.')+'</p>';
  return matches.slice(0,limit).map(r=>previewRecord(r,id==='all'||combined(id),true)).join('')+'<div class="row vocab-page-controls"><span class="muted">'+Math.min(limit,matches.length)+' / '+matches.length+'</span>'+(matches.length>limit?'<button class="vocab-icon-btn tool-icon" data-action="vocab-more" title="'+text('Show more','மேலும் காண்க')+'" aria-label="'+text('Show more','மேலும் காண்க')+'">↓</button>':'')+'</div>';
 }
 function menu(){
  return '<div class="module-list vocabulary-category-list">'+categories.map(c=>card(c.icon,categoryName(c.id),categoryCount(c.id).toLocaleString('en-US')+' '+(c.id==='all'?text('cards','அட்டைகள்'):text(c.id.startsWith('N')?'words & kanji':'characters',c.id.startsWith('N')?'சொற்களும் காஞ்சியும்':'எழுத்துகள்')),'vocab-category:'+c.id,c.style)).join('')+'</div>';
 }
 function categoryPage(id){
  if(!category(id))return menu();
  return (id===scope&&includesLevel('N5')?'<div class="module-list kana-shortcuts">'+['hiragana','katakana'].map(k=>{const c=category(k);return card(c.icon,categoryName(k),categoryCount(k)+' '+text('characters','எழுத்துகள்'),'vocab-category:'+k,c.style)}).join('')+'</div>':'')+'<div class="card vocab-category-header">'+(ready(id)?filterControls(id):'<div class="row"><span class="tag">'+categoryCount(id).toLocaleString('en-US')+' '+text(id==='all'||id.startsWith('N')?'cards':'characters',id==='all'||id.startsWith('N')?'அட்டைகள்':'எழுத்துகள்')+'</span>'+dictionaryCredits(id)+'</div>')+'<div class="field"><label for="search">'+text('Search','தேடல்')+'</label><input id="search" type="search" value="'+esc(query)+'" aria-label="'+esc(text('Search vocabulary','சொற்களைத் தேடவும்'))+'" placeholder="'+esc(text('Japanese, romaji, English or Tamil','ஜப்பானியம், ரோமாஜி, ஆங்கிலம் அல்லது தமிழ்'))+'"></div></div>'+(id==='N5'||id==='all'||combined(id)&&scopeLevels(id).includes('N5')?KanjiMemory.listButton():'')+'<div id="words" class="vocabulary-category-words">'+categoryList(id)+'</div>';
 }
 const byId=id=>external.get(id)||records.find(r=>r.id===id);
 const byWord=w=>lookup.get(key(w));
 let current='',char='',mode='order',playing=false,ink={},active=null,pad=null,examplesOpen=false,examplesLimit=5;
 const text=(en,ta)=>JLanguage.isTamil()?ta:en;
 const labels=()=>({title:text('Writing practice','எழுத்துப் பயிற்சி'),order:text('Stroke order','எழுத்துக் கோடுகளின் வரிசை'),trace:text('Trace','மேலெழுதுதல்'),write:text('Write','எழுதுதல்'),stroke:text('strokes','கோடுகள்'),play:text('Play animation','அசைவூட்டத்தைக் காண்க'),replay:text('Replay','மீண்டும் காண்க'),reset:text('Reset animation','அசைவூட்டத்தை மீட்டமைக்கவும்'),undo:text('Undo','பின்செல்'),clear:text('Clear','அழி')});
 const iconButton=(action,icon,label,classes='',pressed=null)=>'<button class="vocab-icon-btn '+classes+'" data-action="'+esc(action)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'"'+(pressed!==null?' aria-pressed="'+pressed+'"':'')+'>'+JIcon(icon)+'</button>';
 function open(id){
  const r=byId(id);if(!r)return false;
  current=id;char=r.chars.find(c=>/\p{Script=Han}/u.test(c))||r.chars[0]||'';mode='order';playing=false;ink={};active=null;examplesOpen=false;examplesLimit=5;requestStroke(char);return true;
 }
 function preview(w){
  const r=byWord(w);if(!r)return '<div class="word-row"><div><div class="jp">'+esc(w[0])+'</div><div class="muted">'+esc(w[1])+'</div></div><div>'+esc(w[2])+'</div>'+speaker(w[0])+'</div>';
  return previewRecord(JLanguage.isTamil()&&!r.ta&&TamilTranslation.hasTamil(w[2])?{...r,ta:w[2]}:r);
 }
 function wordMarkup(r){return r.external?'<span data-raw-jp>'+ (state.furigana?Furigana.align(esc(r.jp),esc(r.reading)):esc(r.jp))+'</span>':esc(r.jp)}
 function requestStroke(c,retry=false){if(!c||StrokeStore.get(c))return;const id=current,popup=readingPopup;StrokeStore.ensure(c,retry).then(()=>{if(popup){if(readingPopup===popup&&popup.tab==='write'&&char===c)renderReadingPopup()}else if(page==='vocabularyCard'&&lessonId===id&&char===c)render()})}
 function previewRecord(r,showCategory=false,studyList=false){
  const tamilFirst=JLanguage.isTamil()&&!!r.ta;
  const primary=tamilFirst?r.ta:r.en,secondary=tamilFirst?r.en:r.ta,primaryLang=tamilFirst?'ta':'en',secondaryLang=tamilFirst?'en':'ta';
  return '<div class="vocab-preview" data-level="'+esc(r.category||'')+'"'+(studyList?' data-vocab-id="'+esc(r.id)+'" data-pos="'+(type!=='all'&&typesFor(r).includes(type)?type:typesFor(r)[0])+'"':'')+'><button class="vocab-open" data-action="vocab:'+r.id+'" aria-label="'+esc(text('Open vocabulary card: ','சொல் அட்டையைத் திறக்கவும்: ')+r.jp)+'"><div class="vocab-preview-jp jp" lang="ja">'+wordMarkup(r)+(showCategory?'<span class="vocab-result-level">'+esc(categoryName(r.category))+'</span>':'')+'</div>'+(JLanguage.isTamil()&&!r.ta?'<span class="vocab-meaning-primary" lang="ta">'+TamilTranslation.slot(r.en,{cacheOnly:true})+'</span>':'')+'<span class="vocab-meaning-primary" lang="'+primaryLang+'">'+esc(primary)+'</span>'+(secondary&&secondary!==primary?'<span class="vocab-meaning-secondary" lang="'+secondaryLang+'">'+esc(secondary)+'</span>':'')+(studyList?typeBadges(r):'')+'</button><div class="vocab-side">'+speaker(r.jp)+iconButton('vocab:'+r.id,'write',text('Writing practice: ','எழுத்துப் பயிற்சி: ')+r.jp,'vocab-write')+(studyList?studyButton(r):'')+'</div></div>';
 }
 const grid='<path class="stroke-grid" d="M54.5 0V109 M0 54.5H109"/>';
 const path=(d,cls,style='')=>'<path class="'+cls+'" d="'+esc(d)+'" pathLength="100"'+(style?' style="'+style+'"':'')+'/>';
 function diagram(paths,index){
  return '<svg class="stroke-tile-svg" viewBox="0 0 109 109" aria-hidden="true">'+grid+paths.map((d,i)=>path(d,i===index?'stroke-current':i<index?'stroke-done':'stroke-future')).join('')+'</svg>';
 }
 function animation(paths){
  return '<div class="stroke-demo"><svg class="animated-kanji" viewBox="0 0 109 109" role="img" aria-label="'+esc(text('Stroke order animation','எழுத்துக் கோடு அசைவூட்டம்'))+'">'+grid+paths.map(d=>path(d,'stroke-future')).join('')+paths.map((d,i)=>path(d,'stroke-animated','--stroke-delay:'+(i*.62).toFixed(2)+'s')).join('')+'</svg></div>';
 }
 const drawingKey=()=>char+'|'+mode;
 function pointsToD(points){return points.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2)).join(' ')+(points.length===1?' l.01 .01':'')}
 function renderPad(paths){
  const strokes=ink[drawingKey()]||[];
  return '<div class="writing-pad-wrap"><svg id="writingPad" class="writing-pad" viewBox="0 0 109 109" role="img" aria-label="'+esc(text('Draw the character with your finger or mouse','விரல் அல்லது மவுஸ் மூலம் எழுத்தை எழுதுங்கள்'))+'">'+grid+(mode==='trace'?paths.map(d=>path(d,'stroke-guide')).join(''):'')+'<g id="writingInk">'+strokes.map(points=>'<path class="handwritten-stroke" d="'+pointsToD(points)+'"/>').join('')+'</g></svg></div><div class="row writing-actions"><span class="muted" id="writingCount">'+text('Your strokes: ','நீங்கள் எழுதிய கோடுகள்: ')+strokes.length+' / '+paths.length+'</span>'+iconButton('vocab-undo','undo',labels().undo,'tool-icon')+iconButton('vocab-clear','clear',labels().clear,'tool-icon')+'</div><p class="hint">'+(mode==='trace'?text('Trace over the guide, following the stroke order.','வழிகாட்டியின் மேல் சரியான வரிசையில் எழுதிப் பழகுங்கள்.'):text('Write from memory. Compare with the stroke-order diagrams.','நினைவிலிருந்து எழுதுங்கள். பின்னர் கோடுகளின் வரிசையுடன் ஒப்பிடுங்கள்.'))+'</p>';
 }
 function exampleCredit(s){
  return '<a href="https://tatoeba.org/sentences/show/'+s.id+'" target="_blank" rel="noopener">#'+s.id+(s.owner?' · '+esc(s.owner):' · Tatoeba')+'</a> · <a href="'+esc(ExampleStore.licenseUrl(s))+'" target="_blank" rel="noopener">'+esc(s.license)+'</a>';
 }
 function exampleJapanese(r,jp,action=""){
  const value=jp.text,forms=ExampleStore.forms(r).sort((a,b)=>b.jp.length-a.jp.length),ranges=[];
  for(let offset=0;offset<value.length;){
   const f=forms.find(x=>x.jp&&value.startsWith(x.jp,offset));
   if(f){ranges.push({start:offset,end:offset+f.jp.length,form:f});offset+=f.jp.length}else offset++;
  }
  const wrap=(html,highlight)=>highlight?(action?'<button type="button" class="example-target example-reading-link" data-action="'+esc(action)+'" title="'+esc(text('Study word','சொல்லைப் பயிலவும்'))+'">'+html+'</button>':'<span class="example-target">'+html+'</span>'):html;
  // Plain text and the selected word still work when a source transcription is missing.
  function fallback(start,end){
   let out='',offset=start;
   for(const range of ranges){if(range.end<=start||range.start>=end)continue;
    const a=Math.max(range.start,start),b=Math.min(range.end,end);
    out+=esc(value.slice(offset,a));
    const whole=range.start===a&&range.end===b,word=value.slice(a,b);
    out+=wrap(state.furigana&&whole&&range.form.reading?Furigana.align(esc(word),esc(range.form.reading)):esc(word),true);offset=b;
   }
   return out+esc(value.slice(offset,end));
  }
  const pieces=jp.reading?.pieces;
  if(!state.furigana||!Array.isArray(pieces)||pieces.map(x=>x[0]).join('')!==value)return fallback(0,value.length);
  let offset=0,out='';
  for(const [base,reading] of pieces){
   const end=offset+base.length;
   if(reading&&/[\p{Script=Han}々]/u.test(base)){
    const hit=ranges.some(x=>x.start<end&&x.end>offset);
    out+=wrap(Furigana.align(esc(base),esc(reading)),hit);
   }else out+=fallback(offset,end);
   offset=end;
  }
  return out;
 }

 function verbSection(r){
  if(!VerbForms.buildAll(r).length)return '';
  const title=text('Forms','சொல் வடிவங்கள்');
  return '<section class="vocab-verb-section"><div class="row writing-heading"><h2>'+esc(title)+'</h2>'+iconButton('vocab-forms','forms',title,'tool-icon')+'</div></section>';
 }
 function verbContent(r,writing=false){
  const variants=VerbForms.buildAll(r);if(!variants.length)return '';
  const groups=[[],['Group 1 · Godan','குழு 1 · Godan','Change the final kana to the required a/i/e/o row; て and た use sound changes.','இறுதி கானாவை a/i/e/o வரிசைக்கு மாற்றவும்; て, た வடிவங்களில் ஒலி மாற்றம் உண்டு.'],['Group 2 · Ichidan','குழு 2 · Ichidan','Remove the final る and add the new ending.','இறுதி る ஐ நீக்கி புதிய விகுதியைச் சேர்க்கவும்.'],['Group 3 · Irregular','குழு 3 · விதிவிலக்கு','Use the special conjugation patterns for する and 来る.','する, 来る ஆகியவற்றுக்கான சிறப்பு வினை வடிவங்களைப் பயன்படுத்தவும்.']];
  const adjectiveGroups={'i-adjective':['い形容詞 · I-adjective','い形容詞 · இ-பெயரடை','Replace the final い with the appropriate ending; for です, keep the dictionary form.','இறுதி い ஐ உரிய விகுதியாக மாற்றவும்; です சேர்க்கும்போது அகராதி வடிவத்தை வைத்திருக்கவும்.'],'na-adjective':['な形容詞 · Na-adjective','な形容詞 · ந-பெயரடை','Keep the adjective stem and add the appropriate ending. Use な before a noun and に for an adverb.','பெயரடையின் அடிப்படையை மாற்றாமல் உரிய விகுதியைச் சேர்க்கவும். பெயர்ச்சொல் முன் な, வினையடைக்கு に சேர்க்கவும்.']};
  const trans={transitive:['Transitive','செயப்படுபொருள் குன்றா வினை'],intransitive:['Intransitive','செயப்படுபொருள் குன்றிய வினை'],both:['Transitive / intransitive','இருவகை வினை']};
  const notes={ii:['いい uses the stem よ in negative, past and other changed forms (よくない, よかった).','いい இன் எதிர்மறை, இறந்தகாலம் மற்றும் பிற மாற்று வடிவங்களில் よ அடிப்படை வரும் (よくない, よかった).'],iku:['行く uses った / って instead of いた / いて.','行く இல் いた / いて க்கு பதில் った / って வரும்.'],uException:['This verb has exceptional た and て forms.','இந்த வினையின் た, て வடிவங்கள் விதிவிலக்கானவை.'],kureru:['The imperative of くれる is くれ.','くれる இன் கட்டளை வடிவம் くれ.'],special:['This compound has special forms; uncertain forms are omitted.','இந்த கூட்டுவினைக்கு சிறப்பு வடிவங்கள் உண்டு; உறுதியற்ற வடிவங்கள் விடப்பட்டுள்ளன.'],kuru:['The reading changes between き, こ and く.','உச்சரிப்பு き, こ, く என மாறும்.'],aru:['The negative of ある is ない.','ある இன் எதிர்மறை ない.'],honorific:['This honorific verb has an exceptional ます stem.','இந்த மரியாதை வினைக்கு சிறப்பு ます அடிப்படை உள்ளது.'],unsupported:['This irregular verb needs individually verified forms.','இந்த விதிவிலக்கு வினையின் வடிவங்கள் தனித்தனியாகச் சரிபார்க்கப்பட வேண்டும்.']};
  const jp=(word,reading)=>'<span lang="ja" data-raw-jp>'+(state.furigana&&reading?Furigana.align(esc(word),esc(reading)):esc(word))+'</span>';
  const title=text('Forms','சொல் வடிவங்கள்');
  let formIndex=0;
  const sections=variants.map(v=>{
   const g=adjectiveGroups[v.kind]||groups[v.group];
   const d=v.rows.find(x=>x.id==='dictionary');
   return '<div class="verb-summary"><div class="verb-dictionary jp">'+jp(v.dictionary,d?.reading||r.reading)+'</div><div class="verb-group">'+esc(text(g[0],g[1]))+(v.trans?' · '+esc(text(...trans[v.trans])):'')+'</div><p>'+esc(text(g[2],g[3]))+'</p>'+(v.note?'<p class="verb-note">'+esc(text(...notes[v.note]))+'</p>':'')+'</div>'+v.rows.map(row=>'<article class="verb-form-row"><div class="verb-form-main"><div class="verb-form-label">'+esc(text(...row.label))+'</div><div class="verb-form-word jp">'+jp(row.jp,row.reading)+'</div>'+(row.id==='dictionary'?'':'<div class="verb-rule"><span data-raw-jp>'+esc(row.rule)+'</span></div>')+'</div>'+(writing?'<div class="reading-form-actions">'+speaker(row.reading||row.jp)+iconButton('reading-popup-example:'+formIndex,'book',text('Examples for this form','இந்த வடிவத்திற்கான உதாரணங்கள்'),'tool-icon form-example-icon')+iconButton('reading-popup-form:'+(formIndex++),'write',text('Practice writing','எழுத்துப் பயிற்சி'),'tool-icon')+'</div>':speaker(row.reading||row.jp))+'</article>').join('')
  }).join('<hr class="forms-divider">');
  return sections+'<p class="hint">'+esc(text('∅ = remove the ending. These are grammatical patterns; some forms may not be natural for every meaning.','∅ = விகுதியை நீக்கு. இவை இலக்கண வடிவங்கள்; எல்லாப் பொருள்களுக்கும் எல்லா வடிவங்களும் இயல்பாக இருக்காது.'))+'</p>';
 }
 function verbDialogMarkup(r){
  const content=verbContent(r);if(!content)return '';
  return '<div class="verb-dialog-header"><h2 id="verbFormsTitle">'+esc(text('Forms','சொல் வடிவங்கள்'))+'</h2>'+closeDialogButton()+'</div><div class="verb-dialog-body">'+content+'</div>';
 }
 function closeDialogButton(){return '<form method="dialog"><button class="vocab-icon-btn tool-icon" aria-label="'+esc(text('Close','மூடு'))+'" title="'+esc(text('Close','மூடு'))+'">'+JIcon('close')+'</button></form>'}

 function showVerbForms(r){return showReadingForms(r,r.jp)}
 let readingPopup=null;
 const writingChars=word=>[...new Set(Array.from(word).filter(c=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々]/u.test(c)))];
 function showReadingForms(r,surface){
  if(readingPopup||document.getElementById('verbFormsDialog')||!VerbForms.buildAll(r).some(v=>v.rows.length))return false;
  const dialog=document.createElement('dialog'),trigger=document.activeElement,variants=VerbForms.buildAll(r);
  const forms=variants.flatMap(v=>v.rows);
  const dict=variants.find(v=>v.dictionary===surface)?.dictionary||variants[0].dictionary;
  // With kana aliases (ひきます), the dictionary form may use kanji (弾く).
  const original=forms.find(f=>f.jp===surface)||{jp:surface,reading:/^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(surface)?surface:''};
  const base=forms.find(f=>f.jp===dict)||{jp:dict,reading:r.reading};
  readingPopup={dialog,trigger,r,surface:original,base,forms,tab:'forms',formsScroll:0,formsAction:'',word:original,writingRecord:null,saved:{char,mode,playing,ink,active,pad}};
  dialog.id='readingWordDialog';dialog.className='verb-forms-dialog reading-word-dialog';dialog.setAttribute('aria-labelledby','readingWordTitle');
  dialog.addEventListener('close',()=>{const p=readingPopup;readingPopup=null;dialog.remove();if(p){({char,mode,playing,ink,active,pad}=p.saved);if(page==='vocabularyCard'&&pad!==document.querySelector('#writingPad'))bind();if(p.trigger?.isConnected)p.trigger.focus({preventScroll:true});else if(page==='exampleReading')Array.from(document.querySelectorAll('.example-reading-link')).find(b=>b.dataset.action===p.trigger?.dataset.action)?.focus({preventScroll:true});else document.querySelector(page==='vocabularyCard'?'[data-action="vocab-forms"]':page==='flash'?'[data-action="flash-forms"]':'[data-action="reading-word:'+encodeURIComponent(surface)+'"]')?.focus({preventScroll:true})}},{once:true});
  dialog.addEventListener('cancel',e=>{if(readingPopup&&readingPopup.tab!=='forms'){e.preventDefault();returnToForms()}});
  document.body.appendChild(dialog);renderReadingPopup();dialog.showModal();
  return true;
 }
 function showCharacterPractice(c){
  if(readingPopup||document.getElementById('verbFormsDialog')||!/\p{Script=Han}/u.test(c))return false;
  const dialog=document.createElement('dialog'),trigger=document.activeElement,word={jp:c,reading:'',chars:[c]};
  readingPopup={standalone:true,dialog,trigger,r:word,surface:word,base:word,forms:[],tab:'write',word,writingRecord:word,saved:{char,mode,playing,ink,active,pad}};
  dialog.id='readingWordDialog';dialog.className='verb-forms-dialog reading-word-dialog';dialog.setAttribute('aria-labelledby','readingWordTitle');
  dialog.addEventListener('close',()=>{const p=readingPopup;readingPopup=null;dialog.remove();if(p){({char,mode,playing,ink,active,pad}=p.saved);if(p.trigger?.isConnected)p.trigger.focus({preventScroll:true})}},{once:true});
  char=c;mode='trace';playing=false;ink={};active=null;pad=null;
  document.body.appendChild(dialog);requestStroke(c);renderReadingPopup();dialog.showModal();return true;
 }
 function selectPopupWord(word,action=''){
  if(!readingPopup)return;
  if(readingPopup.tab==='forms'){readingPopup.formsScroll=readingPopup.dialog.scrollTop;readingPopup.formsAction=action||'reading-popup-tab:write'}
  readingPopup.word=word;readingPopup.tab='write';readingPopup.writingRecord={...readingPopup.r,jp:word.jp,reading:word.reading,chars:writingChars(word.jp)};
  char=readingPopup.writingRecord.chars.find(c=>/\p{Script=Han}/u.test(c))||readingPopup.writingRecord.chars[0]||'';
  mode='order';playing=false;ink={};active=null;pad=null;requestStroke(char);renderReadingPopup();
 }
 function returnToForms(){
  const p=readingPopup;if(!p||p.tab==='forms')return;
  p.tab='forms';playing=false;active=null;renderReadingPopup();
  p.dialog.scrollTop=p.formsScroll;
  const button=p.dialog.querySelector('[data-action="'+p.formsAction+'"]');
  button?.focus({preventScroll:true});
  p.dialog.scrollTop=p.formsScroll;
 }
 function closePopup(){if(!readingPopup)return false;if(!readingPopup.standalone&&readingPopup.tab!=='forms')returnToForms();else readingPopup.dialog.close();return true}
 function openFormExamples(row,index){
  const p=readingPopup;if(!p||p.tab!=='forms')return;
  p.formsScroll=p.dialog.scrollTop;p.formsAction='reading-popup-example:'+index;p.tab='examples';
  p.example={row,record:{jp:row.jp,reading:row.reading,exact:true},limit:5};
  requestFormExamples();p.dialog.scrollTop=0;
 }
 function requestFormExamples(action='load'){
  const p=readingPopup,e=p?.example;if(!e||p.tab!=='examples')return;
  const r=e.record;
  const job=action==='more'?ExampleStore.more(r):ExampleStore.load(r,action==='retry');
  renderReadingPopup();
  job.then(()=>{if(readingPopup!==p||p.tab!=='examples'||p.example!==e)return;
   renderReadingPopup();if(state.furigana)ExampleStore.hydrate(r,e.limit).then(changed=>{if(changed&&readingPopup===p&&p.tab==='examples'&&p.example===e)renderReadingPopup()})
  });
 }
 function formExamplesContent(p,japanese){
  const e=p.example,r=e.record;
  return '<div class="verb-summary"><div class="verb-form-label">'+esc(text(...e.row.label))+'</div><div class="verb-dictionary jp">'+japanese(r)+'</div></div><p class="hint">'+esc(text(e.row.id==='stem'?'Stem examples may appear inside a longer word or form.':'Examples contain this spelling; meanings may vary by context.',e.row.id==='stem'?'வினை அடிப்படை நீண்ட சொல் அல்லது வடிவத்தினுள் வரலாம்.':'இந்த எழுத்து வடிவம் உள்ள உதாரணங்கள்; சூழலுக்கு ஏற்ப பொருள் மாறலாம்.'))+'</p>'+Furigana.markup(exampleResults(r,e.limit,'form-examples'),state.furigana);
 }
 function renderReadingPopup(){
  const p=readingPopup;if(!p)return;
  const tabs=p.standalone?'':iconButton('reading-popup-tab:forms','forms',text('Forms','சொல் வடிவங்கள்'),'tool-icon'+(p.tab==='forms'?' active':''),p.tab==='forms')+(p.tab==='examples'?'':iconButton('reading-popup-tab:write','write',text('Writing practice','எழுத்துப் பயிற்சி'),'tool-icon'+(p.tab==='write'?' active':''),p.tab==='write'));
  const japanese=w=>'<span lang="ja" data-raw-jp>'+(state.furigana&&w.reading?Furigana.align(esc(w.jp),esc(w.reading)):esc(w.jp))+'</span>';
  const choices=p.surface.jp===p.base.jp?'': '<div class="char-tabs reading-writing-choices">'+[p.surface,p.base].map((w,i)=>'<button class="char-tab '+(p.word.jp===w.jp?'active':'')+'" data-action="reading-popup-word:'+i+'" aria-pressed="'+(p.word.jp===w.jp)+'">'+japanese(w)+'</button>').join('')+'</div>';
  const section=p.tab==='forms'?verbContent(p.r,true):p.tab==='examples'?formExamplesContent(p,japanese):'<div class="reading-writing-summary"><div class="verb-dictionary jp">'+japanese(p.word)+'</div>'+choices+'</div>'+writingContent(p.writingRecord)+'<div class="study-source-footer">'+sourceInfo(strokeCredits())+'</div>';
  const scroll=p.dialog.scrollTop;
  p.dialog.innerHTML='<div class="verb-dialog-header"><div><h2 id="readingWordTitle">'+esc(p.tab==='forms'?text('Forms','சொல் வடிவங்கள்'):p.tab==='examples'?text('Examples','உதாரணங்கள்'):text('Writing practice','எழுத்துப் பயிற்சி'))+'</h2><div class="reading-popup-context">'+japanese(p.surface)+(p.base.jp!==p.surface.jp?' → '+japanese(p.base):'')+'</div></div><div class="reading-popup-controls">'+tabs+iconButton('reading-popup-close','close',!p.standalone&&p.tab!=='forms'?text('Return to forms','வடிவங்களுக்குத் திரும்பு'):text('Close','மூடு'),'tool-icon')+'</div></div><div class="verb-dialog-body">'+section+'</div>';
  p.dialog.scrollTop=scroll||0;
  TamilTranslation.hydrate(p.dialog);
  if(p.tab==='write')bind();else{pad=null;active=null}
 }
 function refreshWriting(){if(readingPopup)renderReadingPopup();else render()}
 function exampleMeanings(x){
  const en='<div lang="en" class="example-translation">'+esc(x.en.text)+'</div>';
  const ta=x.ta?'<div lang="ta" class="example-translation example-tamil">'+esc(x.ta.text)+'</div>':JLanguage.isTamil()?'<div lang="ta" class="example-translation example-tamil">'+TamilTranslation.slot(x.en.text)+'</div>':'';
  return JLanguage.isTamil()?ta+en:en+ta;
 }
 function readingExampleCard(r,x,action){
  return '<article class="example-row example-reading-card"><div class="row example-jp"><div lang="ja">'+exampleJapanese(r,x.jp,action)+'</div>'+speaker(x.jp.text)+'</div><div class="example-bottom"><details class="example-reading-translation"><summary>'+esc(text('Show translation','மொழிபெயர்ப்பைக் காட்டு'))+'</summary><div class="example-meanings">'+exampleMeanings(x)+'</div></details><details class="example-source"><summary aria-label="'+esc(text('Source and license','மூலம் மற்றும் உரிமம்'))+'" title="'+esc(text('Source and license','மூலம் மற்றும் உரிமம்'))+'">'+JIcon('info')+'</summary><div class="example-credit"><a href="https://tatoeba.org/" target="_blank" rel="noopener">Tatoeba</a><br>JP: '+exampleCredit(x.jp)+'<br>EN: '+exampleCredit(x.en)+(x.ta?'<br>TA: '+exampleCredit(x.ta):'')+'</div></details></div></article>';
 }
 function exampleResults(r,limit,prefix){
  const status=ExampleStore.status(r),rows=ExampleStore.get(r),shown=rows.slice(0,limit),more=rows.length>shown.length||ExampleStore.hasMore(r);
  const jisho='<a class="example-jisho" href="https://jisho.org/search/'+encodeURIComponent(r.jp+' #sentences')+'" target="_blank" rel="noopener">Jisho '+text('examples','உதாரணங்கள்')+' ↗</a>';
   let body=shown.map(x=>'<article class="example-row"><div class="row example-jp"><div lang="ja">'+exampleJapanese(r,x.jp)+'</div>'+speaker(x.jp.text)+'</div><div class="example-bottom"><div class="example-meanings">'+exampleMeanings(x)+'</div><details class="example-source"><summary aria-label="'+esc(text('Source and license','மூலம் மற்றும் உரிமம்'))+'" title="'+esc(text('Source and license','மூலம் மற்றும் உரிமம்'))+'">'+JIcon('info')+'</summary><div class="example-credit"><a href="https://tatoeba.org/" target="_blank" rel="noopener">Tatoeba</a><br>JP: '+exampleCredit(x.jp)+'<br>EN: '+exampleCredit(x.en)+(x.ta?'<br>TA: '+exampleCredit(x.ta):'')+'</div></details></div></article>').join('');
   if(status==='loading'||status==='new')body+='<p class="muted" role="status">'+text('Loading examples…','உதாரணங்கள் ஏற்றப்படுகின்றன…')+'</p>';
   else if(status==='error')body+='<div class="row"><p class="muted" role="status">'+text('Could not load more examples. Try again or open Jisho.','மேலும் உதாரணங்களை ஏற்ற முடியவில்லை. மீண்டும் முயலவும்.')+'</p>'+iconButton(prefix+'-retry','reset',text('Retry examples','மீண்டும் முயலவும்'),'tool-icon')+'</div>';
   else if(more)body+='<div class="row example-more"><span class="muted">'+shown.length+' '+text('examples shown','உதாரணங்கள்')+'</span>'+iconButton(prefix+'-more','more',text('Load more examples','மேலும் உதாரணங்கள்'),'tool-icon')+'</div>';
   else body+='<p class="hint" role="status">'+(shown.length?text('All available examples shown.','கிடைக்கும் உதாரணங்கள் அனைத்தும் காட்டப்பட்டுள்ளன.'):text('No suitable examples found.','பொருத்தமான உதாரணங்கள் கிடைக்கவில்லை.'))+'</p>';
   if(shown.length)body+='<p class="hint">'+'<a href="https://tatoeba.org/" target="_blank" rel="noopener">Tatoeba</a> · '+text('Tamil shown where available.','தமிழ் கிடைக்காவிட்டால் ஆங்கிலத்திலிருந்து தானியங்கி மொழிபெயர்ப்பு காட்டப்படும்.')+'</p>';
  return '<div id="'+(r.exact?'formExampleResults':'exampleResults')+'" aria-live="polite">'+body+jisho+'</div>';
 }
 function examplesSection(r){
  if(r.kanaOnly)return '';
  const title=text('Examples','உதாரணங்கள்');
  return '<section class="vocab-examples"><div class="row writing-heading"><h2>'+title+'</h2>'+iconButton('vocab-examples','book',examplesOpen?text('Hide examples','உதாரணங்களை மறை'):text('Show examples','உதாரணங்களைக் காண்க'),'tool-icon'+(examplesOpen?' active':''),examplesOpen)+'</div>'+(examplesOpen?exampleResults(r,examplesLimit,'vocab-examples'):'')+'</section>';
 }
 function requestExamples(r,action='load'){
  const id=r.id,job=action==='more'?ExampleStore.more(r):ExampleStore.load(r,action==='retry');
  job.then(()=>{if(page==='vocabularyCard'&&lessonId===id&&examplesOpen){render();refreshReadings()}});
 }
 function refreshReadings(){
  if(!state.furigana||!examplesOpen||page!=='vocabularyCard')return;
  const id=current,r=byId(id);if(!r)return;
  ExampleStore.hydrate(r,examplesLimit).then(changed=>{if(changed&&page==='vocabularyCard'&&lessonId===id&&examplesOpen&&state.furigana)render()});
 }
 function writingContent(r){
  const L=labels(),paths=StrokeStore.get(char)||[];
  const modeLabel=mode==='order'?L.order:mode==='trace'?L.trace:L.write;
  const modes=[['order',L.order],['trace',L.trace],['write',L.write]];
  return (r.chars.length>1?'<div class="char-tabs" role="group" aria-label="'+esc(text('Choose a character','எழுத்தைத் தேர்ந்தெடுக்கவும்'))+'">'+r.chars.map((c,i)=>'<button class="char-tab '+(c===char?'active':'')+'" data-action="vocab-char:'+i+'" aria-label="'+esc(c+(StrokeStore.get(c)?' · '+StrokeStore.get(c).length+' '+L.stroke:''))+'" title="'+esc(c+(StrokeStore.get(c)?' · '+StrokeStore.get(c).length+' '+L.stroke:''))+'" aria-pressed="'+(c===char)+'"><span data-raw-jp lang="ja">'+esc(c)+'</span></button>').join('')+'</div>':'')+
  (paths.length?'<div class="writing-modes'+(KanjiMemory.has(char)?' memory-enabled':'')+'" role="group" aria-label="'+esc(L.title)+'">'+modes.map(([id,name])=>iconButton('vocab-mode:'+id,id,name,mode===id?'active':'',mode===id)).join('')+KanjiMemory.button(char)+'</div>'+
  '<div class="row stroke-toolbar"><h3>'+esc(modeLabel)+'</h3>'+(mode==='order'?'<div class="stroke-controls">'+iconButton('vocab-play','play',playing?L.replay:L.play,'tool-icon play-icon')+iconButton('vocab-reset','reset',L.reset,'tool-icon')+'</div>':'')+'</div>'+
  (mode==='order'?(playing?animation(paths):'')+'<div class="stroke-grid-tiles">'+paths.map((_,i)=>'<div class="stroke-tile"><span class="stroke-index">'+(i+1)+'</span>'+diagram(paths,i)+'</div>').join('')+'</div>':renderPad(paths)):(KanjiMemory.has(char)?'<div class="row memory-no-strokes">'+KanjiMemory.button(char)+'</div>':'')+'<p class="muted">'+ (StrokeStore.status(char)==='loading'?text('Loading stroke order…','கோடுகளின் வரிசை ஏற்றப்படுகிறது…'):text('Stroke data not available. Connect to the internet and retry.','கோட்டுத் தரவு இல்லை. இணையத்துடன் இணைத்து மீண்டும் முயலவும்.'))+'</p>'+(char&&StrokeStore.status(char)!=='loading'?iconButton('vocab-stroke-retry','reset',text('Retry stroke data','மீண்டும் முயலவும்'),'tool-icon'):''));
 }
 function detail(id){
  const r=byId(id);if(!r)return '<p class="empty">Vocabulary not found.</p>';
  if(current!==id)open(id);
  const L=labels(),paths=StrokeStore.get(char)||[];
  const tamilFirst=JLanguage.isTamil();
  const primary=tamilFirst?r.ta:r.en,secondary=tamilFirst?r.en:r.ta,primaryLang=tamilFirst?'ta':'en',secondaryLang=tamilFirst?'en':'ta';
  const kind=r.kanaOnly?(/[\p{Script=Hiragana}]/u.test(r.jp)?text('Hiragana','ஹிரகானா'):text('Katakana','கடகானா')):/[\p{Script=Han}]/u.test(r.jp)?text('Kanji','காஞ்சி'):text('Kana','கானா');
  const modeLabel=mode==='order'?L.order:mode==='trace'?L.trace:L.write;
  const modes=[['order',L.order],['trace',L.trace],['write',L.write]];
  return '<section class="card vocabulary-detail'+(r.kanaOnly?' kana-detail':'')+'" data-level="'+esc(r.category||'')+'"><div class="row vocab-meta"><span>'+esc(kind)+(r.category&&r.category.startsWith('N')?' <span class="vocab-level-marker">'+esc(r.category)+'</span>':'')+'</span><span>'+(paths.length?paths.length+' '+esc(L.stroke):'—')+'</span></div><div class="vocab-top"><div><div class="vocab-detail-word jp" lang="ja">'+wordMarkup(r)+'</div>'+(!r.kanaOnly&&!/[\p{Script=Han}]/u.test(r.jp)&&r.reading!==r.jp?'<div class="vocab-reading">'+esc(r.reading)+'</div>':'')+(r.external&&r.romaji?'<div class="vocab-reading">'+esc(r.romaji)+'</div>':'')+'</div><div class="vocab-detail-actions">'+speaker(r.jp)+studyButton(r)+'</div></div>'+
  (r.kanaOnly?'<div class="kana-meanings"><div><span>Romaji</span><strong class="vocab-reading">'+esc(r.reading)+'</strong></div><div><span lang="ta">தமிழ்</span><strong lang="ta">'+esc(r.ta||r.en)+'</strong></div></div>':'<p class="vocab-detail-primary" lang="'+primaryLang+'">'+(tamilFirst&&!primary?TamilTranslation.slot(r.en):esc(primary))+'</p>'+(secondary&&secondary!==primary?'<p class="vocab-detail-secondary" lang="'+secondaryLang+'">'+esc(secondary)+'</p>':''))+
  verbSection(r)+examplesSection(r)+'<div class="vocab-writing"><div class="row writing-heading study-source-heading"><h2>'+esc(L.title)+'</h2>'+sourceInfo('<a href="https://jisho.org/search/'+encodeURIComponent(r.jp)+'" target="_blank" rel="noopener">Jisho.org</a><br>'+strokeCredits())+'</div>'+
  writingContent(r)+
  '</div></section>';
 }
 function count(){const el=(readingPopup?.tab==='write'?readingPopup.dialog:document).querySelector('#writingCount');if(el)el.textContent=text('Your strokes: ','நீங்கள் எழுதிய கோடுகள்: ')+(ink[drawingKey()]||[]).length+' / '+(StrokeStore.get(char)||[]).length}
 function point(e){
  const r=pad.getBoundingClientRect();if(!r.width||!r.height)return [0,0];return [Math.max(0,Math.min(109,(e.clientX-r.left)*109/r.width)),Math.max(0,Math.min(109,(e.clientY-r.top)*109/r.height))];
 }
 function finish(e){
  if(!active||e.pointerId!==active.id)return;
  const list=ink[drawingKey()]||(ink[drawingKey()]=[]);list.push(active.points);
  active=null;count();
 }
 function bind(){
  pad=(readingPopup?.tab==='write'?readingPopup.dialog:document).querySelector('#writingPad');active=null;if(!pad)return;
  pad.addEventListener('pointerdown',e=>{if(active||e.button>0)return;e.preventDefault();pad.setPointerCapture?.(e.pointerId);const points=[point(e)],el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('class','handwritten-stroke');el.setAttribute('d',pointsToD(points));pad.querySelector('#writingInk').appendChild(el);active={id:e.pointerId,points,el}});
  pad.addEventListener('pointermove',e=>{if(!active||active.id!==e.pointerId)return;e.preventDefault();const events=e.getCoalescedEvents?.()||[e];for(const sample of events){const p=point(sample),last=active.points.at(-1);if(Math.hypot(p[0]-last[0],p[1]-last[1])>.25)active.points.push(p)}active.el.setAttribute('d',pointsToD(active.points))});
  pad.addEventListener('pointerup',finish);pad.addEventListener('pointercancel',finish);pad.addEventListener('lostpointercapture',finish);
 }
 function handle(action,value){
  if(action==='reading-popup-example'&&readingPopup){const row=readingPopup.forms[Number(value)];if(row)openFormExamples(row,value);return}
  if(action==='form-examples-more'&&readingPopup?.tab==='examples'){const e=readingPopup.example;e.limit=Math.min(e.limit,ExampleStore.get(e.record).length)+5;if(ExampleStore.get(e.record).length<e.limit&&ExampleStore.hasMore(e.record))requestFormExamples('more');else{renderReadingPopup();if(state.furigana)ExampleStore.hydrate(e.record,e.limit).then(changed=>{if(changed&&readingPopup?.tab==='examples'&&readingPopup.example===e)renderReadingPopup()})}return}
  if(action==='form-examples-retry'&&readingPopup?.tab==='examples'){requestFormExamples('retry');return}
  if(action==='reading-popup-close'){closePopup();return}
  if(action==='reading-popup-tab'&&readingPopup){if(value==='write'&&readingPopup.tab==='forms'){selectPopupWord(readingPopup.word,'reading-popup-tab:write');readingPopup.dialog.scrollTop=0}else if(value==='forms')returnToForms();return}
  if(action==='reading-popup-form'&&readingPopup){const row=readingPopup.forms[Number(value)];if(row){selectPopupWord(row,'reading-popup-form:'+value);readingPopup.dialog.scrollTop=0}return}
  if(action==='reading-popup-word'&&readingPopup){const row=[readingPopup.surface,readingPopup.base][Number(value)];if(row){selectPopupWord(row);readingPopup.dialog.scrollTop=0}return}
  const r=readingPopup?readingPopup.writingRecord:byId(current);if(!r)return;
  if(action==='vocab-forms')showVerbForms(r);
  else if(action==='vocab-examples'&&!r.kanaOnly){examplesOpen=!examplesOpen;if(examplesOpen)requestExamples(r);render()}
  else if(action==='vocab-examples-more'&&!r.kanaOnly&&examplesOpen){examplesLimit=Math.min(examplesLimit,ExampleStore.get(r).length)+5;if(ExampleStore.get(r).length<examplesLimit&&ExampleStore.hasMore(r))requestExamples(r,'more');else refreshReadings();render()}
  else if(action==='vocab-examples-retry'&&!r.kanaOnly){examplesOpen=true;requestExamples(r,'retry');render()}
  else if(action==='vocab-char'){const c=r.chars[Number(value)];if(c){char=c;playing=false;active=null;requestStroke(c);refreshWriting()}}
  else if(action==='vocab-stroke-retry'){requestStroke(char,true);refreshWriting()}
  else if(action==='vocab-mode'&&['order','trace','write'].includes(value)){mode=value;playing=false;active=null;refreshWriting()}
  else if(action==='vocab-play'){if(mode!=='order')return;playing=true;refreshWriting()}
  else if(action==='vocab-reset'){playing=false;refreshWriting()}
  else if(action==='vocab-undo'){(ink[drawingKey()]||[]).pop();refreshWriting()}
  else if(action==='vocab-clear'){ink[drawingKey()]=[];refreshWriting()}
 }
 return {snapshot,restoreView,closePopup,readingExampleCard,verbDialogMarkup,showReadingForms,showCharacterPractice,flashAnimation:animation,records,byId,byWord,open,preview,detail,bind,handle,refreshReadings,categories,category,categoryName,categoryWords,categoryCount,totalCount,categoryList,menu,categoryPage,enter,load,setQuery,more,restoreProgress,capturePosition,onScroll,afterRender,setFilter,resume,toggleStudied,typesFor,wordTypes:()=>typeDefs.map(x=>[...x]),isStudied};
})();
