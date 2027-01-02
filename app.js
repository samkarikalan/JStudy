'use strict';
const app=document.querySelector('#app'),shell=document.querySelector('#shell'),KEY='JStudy:progress:v1';
const initial=()=>({completed:{},reviews:{},scores:{},notes:{},sessions:[],reading:{},grammar:{},theme:'system',contrast:'normal',language:'en',furigana:true,selectedLevels:[],vocabStudied:{},vocabViews:{},flashCreator:{}});
let state=initial(),storageOK=true;
try{const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw);state={...state,...saved};}}catch(e){storageOK=false}
if(!['en','ta'].includes(state.language))state.language='en';
JLanguage.apply(state.language);document.documentElement.lang=state.language;
if(typeof state.furigana!=='boolean')state.furigana=true;
if(!['normal','high'].includes(state.contrast))state.contrast='normal';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch(e){storageOK=false}};
const media=matchMedia('(prefers-color-scheme: dark)');
function theme(){document.documentElement.dataset.theme=state.theme==='dark'||(state.theme==='system'&&media.matches)?'dark':'light';document.documentElement.dataset.contrast=state.contrast;document.querySelector('meta[name=theme-color]').content=document.documentElement.dataset.theme==='dark'?(state.contrast==='high'?'#151e24':'#1a2a2e'):'#ffffff'}
theme();media.addEventListener?.('change',theme);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=id=>course.find(l=>l.id===id), allWords=()=>course.flatMap(l=>l.words.map((w,i)=>({id:JLanguage.id(l.id,i),lesson:l.id,w})));
const LEVELS=['all','N5','N4','N3','N2','N1'],JLPT_LEVELS=LEVELS.slice(1);
const validLevels=values=>JLPT_LEVELS.filter(l=>Array.isArray(values)&&values.includes(l));
const levelKey=values=>{const list=validLevels(values);return list.length===JLPT_LEVELS.length?'all':list.join('+')};
const scopeLevels=id=>id==='all'?JLPT_LEVELS:validLevels(String(id).split('+'));
const includesLevel=(level,id=scope)=>id==='all'||scopeLevels(id).includes(level);
const scopeLabel=id=>id==='all'?local('All','அனைத்தும்'):scopeLevels(id).join(' + ');
state.selectedLevels=validLevels(state.selectedLevels);
let selectedDraft=[...state.selectedLevels];
// Existing lessons/passages are grouped by approximate teaching difficulty, not official JLPT certification.
const lessonLevel={hiragana:'N5',katakana:'N5',greetings:'N5',particles:'N5',verbs:'N5',kanji:'N5',identities:'N4',experiences:'N4',human:'N3',social:'N3',planet:'N3'};
const passageLevel={Beginner:'N5',Elementary:'N4',Intermediate:'N3'};
let scope=levelKey(state.selectedLevels)||'all',scopeStatus='idle',scopeRequest=0,levelActive=state.selectedLevels.length>0;
const local=(en,ta)=>JLanguage.isTamil()?ta:en;
const scopeName=()=>scopeLabel(scope);
Vocabulary.restoreProgress(state,state);
const scopedLessons=()=>course.filter(l=>includesLevel(lessonLevel[l.id]));
const scopedPassages=()=>Reading.allPassages().filter(p=>includesLevel(passageLevel[p.level]||p.level));
const scopeCount=()=>Vocabulary.categoryCount(scope);
const uniqueWords=()=>{
 const old=allWords(),legacy=new Map(),seen=new Set();
 for(const x of old){const r=Vocabulary.byWord(x.w);if(r)legacy.set(r.id,x);const k=JLPTDatabase.normalize(x.w[0])+'|'+JLPTDatabase.normalize(x.w[1]);if(!legacy.has(k))legacy.set(k,x)}
 return Vocabulary.categoryWords(scope).flatMap(r=>{
  const k=JLPTDatabase.normalize(r.jp)+'|'+JLPTDatabase.normalize(r.reading),roman=JLPTDatabase.normalize(r.jp)+'|'+JLPTDatabase.normalize(r.romaji);
  const x=legacy.get(r.id)||legacy.get(k)||legacy.get(roman),id=x?.id&&!seen.has(x.id)?x.id:r.id;
  if(seen.has(id))return [];seen.add(id);
  return [{id,lesson:x?.lesson||'',record:r,w:[r.jp,r.reading,JLanguage.isTamil()&&r.ta?r.ta:r.en]}];
 });
};
const selectWords=id=>id==='all'||id==='due'?uniqueWords().filter(x=>id!=='due'||due(x.id)):allWords().filter(x=>x.lesson===id&&scopedLessons().some(l=>l.id===id));
// Include lesson-only cards (including kana) in the flashcard module, de-duplicated by review ID.
const flashWords=()=>{const words=new Map(uniqueWords().map(x=>[x.id,x]));const lessons=new Set(scopedLessons().map(l=>l.id));for(const x of allWords())if(lessons.has(x.lesson)&&!words.has(x.id))words.set(x.id,{...x,record:Vocabulary.byWord(x.w)});return [...words.values()]};
const flashGroups=['all','hard','good','easy'];
function reviewRating(id){const r=state.reviews[id];if(!r)return '';return ['hard','good','easy'].includes(r.rating)?r.rating:r.interval===0?'hard':'good'}
function flashGroupName(id){return ({all:local('All cards','அனைத்து அட்டைகள்'),hard:local('Hard','கடினம்'),good:local('Good','நன்று'),easy:local('Easy','எளிது')})[id]||''}
const flashGroupWords=(group,words=flashWords())=>words.filter(x=>group==='all'||reviewRating(x.id)===group);
const due=id=>!state.reviews[id]||state.reviews[id].next<=Date.now();
const done=()=>scopedLessons().filter(l=>state.completed[l.id]).length;
const reviewed=()=>uniqueWords().filter(w=>state.reviews[w.id]).length;
const scopedSessions=()=>state.sessions.filter(s=>includesLevel(lessonLevel[s.id]));
const sumMinutes=()=>scopedSessions().reduce((sum,s)=>sum+s.minutes,0);
const scoreKey=id=>id==='all'&&scope!=='all'?'all-'+scope:id;
const scoreVisible=id=>scope==='all'||(id.startsWith('all-N')?scopeLevels(id.slice(4)).length>0&&scopeLevels(id.slice(4)).every(l=>includesLevel(l)):includesLevel(lessonLevel[id]));
function loadScope(){
 const ticket=++scopeRequest,level=scope;scopeStatus='loading';
 Vocabulary.load(level).then(()=>{if(ticket!==scopeRequest||level!==scope)return;scopeStatus=Vocabulary.categoryWords(level).length===Vocabulary.categoryCount(level)?'ready':'error';if(['dashboard','flash','flashList','quiz','progress'].includes(page)&&!flash&&!quiz)render()});
}
function toggleLevel(level){
 if(level==='all')selectedDraft=selectedDraft.length===JLPT_LEVELS.length?[]:[...JLPT_LEVELS];
 else if(JLPT_LEVELS.includes(level))selectedDraft=validLevels(selectedDraft.includes(level)?selectedDraft.filter(l=>l!==level):[...selectedDraft,level]);
 render();
}
function chooseLevels(){
 if(!selectedDraft.length)return;
 state.selectedLevels=validLevels(selectedDraft);save();
 openSelectedHome();
}
function openSelectedHome(){
 Vocabulary.capturePosition();
 const key=levelKey(state.selectedLevels);
 if(!key){if(page==='home')setMenu(false);else navigate('home');return}
 scopeRequest++;viewHistory.length=0;scope=key;levelActive=true;scopeStatus='loading';page='dashboard';lessonId='';menu=false;flash=null;quiz=null;exampleReading=null;render();window.scrollTo(0,0);loadScope();
}
function openLevels(){selectedDraft=[...state.selectedLevels];if(page==='home'){setMenu(false);render()}else navigate('home')}
function deckLoading(){return scopeStatus==='error'?'<section class="card"><p>'+local('Vocabulary could not be loaded.','சொற்களை ஏற்ற முடியவில்லை.')+'</p>'+button(local('Retry','மீண்டும் முயலவும்'),'retry-level','full secondary')+'</section>':'<p class="empty" role="status">'+local('Loading vocabulary…','சொற்கள் ஏற்றப்படுகின்றன…')+'</p>'}
function noContent(en,ta){return '<section class="card"><p class="muted">'+local(en,ta)+'</p>'+button(local('Vocabulary & kanji','சொற்களும் காஞ்சியும்'),'nav:dictionary','full secondary')+'</section>'}
const card=(icon,title,sub,act,style='')=>'<button class="module-card" data-action="'+esc(act)+'"><span class="module-icon '+style+'">'+esc(icon)+'</span><span class="module-text"><strong>'+esc(title)+'</strong><span>'+esc(sub)+'</span></span><span class="chevron" aria-hidden="true">›</span></button>';
const button=(label,act,style='')=>'<button class="button '+style+'" data-action="'+esc(act)+'">'+esc(label)+'</button>';
// Source details remain discoverable without occupying normal study space.
const sourceInfo=content=>'<details class="study-source-info"><summary aria-label="'+esc(local('Source and license','மூலமும் உரிமமும்'))+'" title="'+esc(local('Source and license','மூலமும் உரிமமும்'))+'">'+JIcon('info')+'</summary><div class="study-source-panel">'+content+'</div></details>';
const strokeCredits=()=>'<a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener">KanjiVG</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><p><a href="STROKE-DATA-LICENSE.md" target="_blank" rel="noopener">'+local('Full attribution','முழு மூல விவரங்கள்')+'</a></p>';
const bar=(n,max)=>'<div class="bar" role="progressbar" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+max+'"><span style="width:'+Math.min(100,Math.round(n/Math.max(1,max)*100))+'%"></span></div>';
const speaker=(text)=>'<button class="speak" aria-label="Listen to '+esc(text)+'" title="'+esc(JLanguage.isTamil()?'உச்சரிப்பைக் கேளுங்கள்':'Pronunciation')+'" data-say="'+esc(text)+'">'+JIcon('speaker')+'</button>';
const pages={home:'JStudy',dashboard:'Study',study:'Study',grammar:'Grammar',grammarDetail:'Grammar',plan:'Weekly plan',flash:'Flashcards',flashList:'Flashcards',quiz:'Practice quiz',progress:'My progress',settings:'Settings',resources:'Resources',dictionary:'Vocabulary & kanji',dictionaryCategory:'Vocabulary',lesson:'Lesson',reading:'Reading practice',readingPractice:'Reading practice',exampleReading:'Reading practice',vocabularyCard:'Vocabulary'};
let page=levelActive?'dashboard':'home', lessonId='',menu=false, flash=null,quiz=null, startTime=0;
let flashListQuery='',flashListLimit=60,exampleReading=null;
const viewHistory=[];
// A page's actual caller, not its usual parent, owns the return destination.
function rememberView(preferred=''){
 Vocabulary.capturePosition(preferred);
 viewHistory.push({page,lessonId,scope,levelActive,scopeStatus,startTime,flash,quiz,flashListQuery,flashListLimit,exampleReading,scroll:window.scrollY||0,reading:Reading.snapshot(),grammar:Grammar.snapshot(),vocabulary:Vocabulary.snapshot()});
}
function navigate(p,id='',selectedLevel=null){
 if(p==='dictionary'){p='dictionaryCategory';id=scope}
 if(p==='home'){if(page!=='home')rememberView();selectedDraft=[...state.selectedLevels]}
 else if(p!==page||id!==lessonId||selectedLevel!==null||flash||quiz)rememberView();
 if(selectedLevel!==null){scope=selectedLevel;levelActive=true;scopeStatus='loading'}
 page=p;lessonId=id;menu=false;exampleReading=null;
 if(p==='lesson')startTime=Date.now();
 if(p==='readingPractice')Reading.start(id);
 if(p==='grammarDetail')Grammar.start(id);
 if(p==='flashList'){flashListQuery='';flashListLimit=60}
 if(p==='dictionaryCategory')Vocabulary.enter(id);
 flash=null;quiz=null;window.scrollTo(0,0);render()
}
function openVocabulary(id){
 if(!Vocabulary.byId(id))return;
 rememberView(id);Vocabulary.open(id);page='vocabularyCard';lessonId=id;menu=false;render();window.scrollTo(0,0)
}
function goBack(){
 if(menu){setMenu(false);return}
 if(KanjiMemory.close())return;
 if(Vocabulary.closePopup())return;
 const dialog=document.getElementById('verbFormsDialog');if(dialog?.open){dialog.close();return}
 Vocabulary.capturePosition();
 const origin=viewHistory.pop();
 if(!origin){if(page!=='dashboard'&&state.selectedLevels.length)openSelectedHome();else if(page!=='home'&&page!=='dashboard')openLevels();return}
 const reload=scope!==origin.scope||levelActive!==origin.levelActive,latestStatus=scopeStatus;
 ({page,lessonId,scope,levelActive,scopeStatus,startTime,flash,quiz,flashListQuery,flashListLimit,exampleReading}=origin);
 if(reload)scopeRequest++;
 menu=false;Reading.restoreView(origin.reading);Grammar.restoreView(origin.grammar);Vocabulary.restoreView(origin.vocabulary);
 if(levelActive){const loaded=Vocabulary.categoryWords(scope).length===Vocabulary.categoryCount(scope);scopeStatus=loaded?'ready':reload?origin.scopeStatus:latestStatus;if(!loaded&&(reload||scopeStatus==='idle'))loadScope()}
 window.scrollTo(0,origin.scroll);render();if(page!=='dictionaryCategory')window.scrollTo(0,origin.scroll)
}
function setMenu(open){menu=open;header();if(open)document.querySelector('#app-menu button')?.focus({preventScroll:true});else document.querySelector('[data-action="menu"]')?.focus({preventScroll:true})}
function menuHome(){
 if(page==='dashboard'&&levelActive){setMenu(false);return}
 openSelectedHome();
}
function header(){const l=page==='lesson'?byId(lessonId):page==='readingPractice'?Reading.byId(lessonId):null;const title=page==='dashboard'?scopeName():page==='dictionaryCategory'?(lessonId===scope?pages.dictionary:Vocabulary.categoryName(lessonId)):l?.title||pages[page];shell.innerHTML=Furigana.markup(JLanguage.markup('<div class="header-inner">'+((page==='home'&&!viewHistory.length||page==='dashboard'&&!viewHistory.length)?'<span class="brand-mark" aria-hidden="true">日</span>':'<button class="head-button" aria-label="Back" data-action="back">‹</button>')+'<div class="header-title"><h1>'+esc(title)+'</h1>'+(page==='home'?'<small>日本語学習 · '+(JLanguage.isTamil()?'ஜப்பானிய மொழி கற்றல்':'Japanese learning')+'</small>':l?'<small>'+esc(l.jp)+' · '+esc(scopeName())+'</small>':!['home','dashboard','settings','resources'].includes(page)?'<small>'+esc(scopeName())+'</small>':'')+'</div><button class="furigana-toggle" aria-label="'+esc(local('Furigana','காஞ்சி வாசிப்பு உதவி')+' · '+(state.furigana?'ON':'OFF'))+'" title="'+esc(local('Furigana','காஞ்சி வாசிப்பு உதவி')+' · '+(state.furigana?'ON':'OFF'))+'" aria-pressed="'+state.furigana+'" data-action="furigana"><span lang="ja" data-raw-jp aria-hidden="true">あ</span></button><button class="head-button" aria-label="Menu" aria-expanded="'+menu+'" aria-controls="app-menu" data-action="menu">☰</button></div>'+(menu?'<button class="menu-shade" data-action="menu-close" tabindex="-1" aria-label="'+esc(local('Close menu','பட்டியலை மூடு'))+'"></button><nav id="app-menu" class="menu-panel" aria-label="'+esc(local('Main navigation','முதன்மை வழிசெலுத்தல்'))+'"><button data-action="menu-home">'+local('Home','முகப்பு')+'</button><button data-action="menu-levels">'+local('Levels','நிலைகள்')+'</button><button data-action="menu-settings">'+local('Settings','அமைப்புகள்')+'</button></nav>':'')),state.furigana);app.inert=menu}
function render(){header();const views={home,dashboard,study,grammar:Grammar.list,grammarDetail:()=>Grammar.display(lessonId),plan,lesson,flash:flashView,flashList:flashListView,quiz:quizView,progress,dictionary,dictionaryCategory:()=>Vocabulary.categoryPage(lessonId),settings,resources,reading:Reading.list,readingPractice:()=>Reading.display(lessonId),exampleReading:exampleReadingView,vocabularyCard:()=>Vocabulary.detail(lessonId)};app.innerHTML=Furigana.markup(JLanguage.markup(views[page]()),state.furigana);if(page==='dictionaryCategory')Vocabulary.afterRender();if(page==='vocabularyCard')Vocabulary.bind();if(page==='flash')hydrateFlashKanji();TamilTranslation.hydrate(app);if(!storageOK)app.insertAdjacentHTML('afterbegin','<div class="notice" role="alert">Progress cannot be saved on this device. Your current session still works.</div>')}
function home(){
 const all=selectedDraft.length===JLPT_LEVELS.length;
 const rows=LEVELS.map((id,i)=>{
  const checked=id==='all'?all:selectedDraft.includes(id);
  return '<button class="module-card level-choice" data-action="level:'+id+'" aria-pressed="'+checked+'"><span class="module-icon '+['','blue','','violet','amber','violet'][i]+'">'+(id==='all'?'全':id)+'</span><span class="module-text"><strong>'+esc(id==='all'?local('All','அனைத்தும்'):id)+'</strong><span>'+Vocabulary.categoryCount(id).toLocaleString('en-US')+' '+local('study cards','கற்றல் அட்டைகள்')+'</span></span><span class="level-check" aria-hidden="true">'+(checked?'✓':'')+'</span></button>';
 }).join('');
 const key=levelKey(selectedDraft);
 return '<div class="row level-home-heading"><h2>'+local('Study levels','கற்றல் நிலைகள்')+'</h2><span class="tag">v1.39</span></div><div class="module-list level-selector">'+rows+'</div><section class="card level-confirm"><div class="row"><strong>'+local('Selected levels','தேர்ந்தெடுத்த நிலைகள்')+'</strong><span class="level-summary">'+esc(key?scopeLabel(key):'—')+'</span></div><button class="button full" data-action="apply-levels" '+(!key?'disabled':'')+'>'+esc(local('Continue','தொடரவும்')+(key?' · '+scopeLabel(key):''))+'</button></section>';
}
function dashboard(){const lessons=scopedLessons(),next=lessons.find(l=>!state.completed[l.id])||lessons[0],passages=scopedPassages();return '<section class="hero card"><div class="row"><span>'+scopeName()+'</span><span class="tag">v1.39</span></div><h2>日本語を学ぼう</h2><p class="muted">'+(lessons.length?done()+' of '+lessons.length+' lessons completed':local('Vocabulary study','சொல் பயிற்சி'))+'</p>'+(lessons.length?bar(done(),lessons.length):'')+button(next?'Continue · '+next.title:local('Vocabulary & kanji','சொற்களும் காஞ்சியும்'),next?'lesson:'+next.id:'nav:dictionary','full')+'</section><div class="module-list">'+card('学','Study lessons',lessons.length+' '+local('lessons','பாடங்கள்'),'nav:study')+card('週','Weekly plan',lessons.length?'One focused lesson each day':local('No dedicated lessons yet','தனிப்பாடங்கள் இன்னும் இல்லை'),'nav:plan','blue')+card('語','Vocabulary & kanji',scopeCount().toLocaleString('en-US')+' '+local('study cards','கற்றல் அட்டைகள்'),'nav:dictionary','violet')+card('文',local('Grammar','இலக்கணம்'),Grammar.count()+' '+local('patterns','வடிவங்கள்')+' · '+Grammar.completed()+' '+local('practised','பயிற்சி முடிந்தது'),'nav:grammar','violet')+card('札','Flashcards',scopeStatus==='ready'?flashWords().filter(x=>due(x.id)).length.toLocaleString('en-US')+' '+local('ready for review','மீளாய்வுக்குத் தயார்'):scopeCount().toLocaleString('en-US')+' '+local('study cards','கற்றல் அட்டைகள்'),'nav:flash','amber')+card('✓','Practice quiz','Test your knowledge and review mistakes','nav:quiz','blue')+card('読','Reading practice',passages.length+' passages · '+Reading.completed()+' completed','nav:reading','violet')+card('進','My progress',reviewed()+' cards reviewed · '+sumMinutes()+' minutes logged','nav:progress')+card('本','Resources','Listening, reading and useful links','nav:resources','violet')+'</div>'}
function study(){const list=scopedLessons();return (list.length?['Foundations','IB Japanese B themes'].filter(g=>list.some(l=>l.group===g)).map(g=>'<h2 class="sectiontitle">'+g+'</h2><div class="module-list">'+list.filter(l=>l.group===g).map(l=>card(state.completed[l.id]?'✓':l.jp[0],l.title,l.jp+' · '+l.minutes+' min'+(state.completed[l.id]?' · Completed':''),'lesson:'+l.id,g==='Foundations'?'':'blue')).join('')+'</div>').join(''):noContent('Dedicated lessons for this level have not been added yet. Study its vocabulary in the meantime.','இந்த நிலைக்கான பாடங்கள் இன்னும் சேர்க்கப்படவில்லை. இப்போது சொற்களைப் பயிலலாம்.'))+'<p class="foot">'+local('Lesson levels are approximate; this is not a complete official JLPT curriculum.','பாடநிலைகள் தோராயமானவை; இது முழுமையான அதிகாரப்பூர்வ JLPT பாடத்திட்டம் அல்ல.')+'</p>'}
function lesson(){const l=byId(lessonId);if(!l)return study();const cards=l.words;return '<section class="card"><span class="tag">'+esc(l.group)+'</span><h2 style="margin-top:10px">'+esc(l.goal)+'</h2><p class="muted">'+l.minutes+' min suggested · '+cards.length+' study cards</p>'+l.notes.map(t=>'<p class="example">'+esc(t)+'</p>').join('')+'</section><section class="card"><h2>Examples</h2>'+l.examples.map(w=>'<div class="example"><div class="row"><span class="jp">'+esc(w[0])+'</span>'+speaker(w[0])+'</div><p class="muted">'+esc(w[1])+'</p><p>'+esc(w[2])+'</p></div>').join('')+'</section>'+(l.reading?'<section class="card"><div class="row"><h2>Reading & listening</h2>'+speaker(l.reading)+'</div><p class="reading jp" lang="ja">'+esc(l.reading)+'</p><p class="hint">Read aloud, listen, and summarize the main idea in English.</p></section>':'')+'<section class="card"><h2>'+(['hiragana','katakana'].includes(l.id)?'Character chart':'Vocabulary')+'</h2>'+(['hiragana','katakana'].includes(l.id)?'<div class="kana-grid">'+cards.map(w=>'<button data-action="vocab:'+Vocabulary.byWord(w)?.id+'" aria-label="'+esc(w[0]+' '+w[1]+' · Writing practice')+'">'+esc(w[0])+'<small>'+esc(JLanguage.kanaHint(w[1]))+'</small></button>').join('')+'</div>'+(JLanguage.isTamil()?'<p class="hint">தமிழ் எழுத்துகள் தோராயமான உச்சரிப்பு உதவி மட்டுமே. சரியான ஜப்பானிய ஒலியைக் கேட்டு பழகுங்கள்.</p>':''):cards.map(wordRow).join(''))+'<div class="controls">'+button('Flashcards','deck:'+l.id,'secondary')+button('Practice quiz','test:'+l.id,'secondary')+'</div></section><section class="card"><h2>Written practice</h2><p>'+esc(l.task)+'</p><details><summary>Show example answer</summary><p class="example">'+esc(l.answer)+'</p></details><div class="field"><label for="note">My answer or notes</label><textarea id="note" rows="4" placeholder="'+(JLanguage.isTamil()?'ஜப்பானியம் அல்லது தமிழில் எழுதுங்கள்…':'Write in Japanese or English…')+'">'+esc(state.notes[l.id]||'')+'</textarea></div>'+button(state.completed[l.id]?'Save notes & study time':'Finish lesson','finish','full')+'</section>'}
function wordRow(w){return Vocabulary.preview(w)}
function plan(){const list=scopedLessons();if(!list.length)return noContent('A lesson plan is not yet available at this level. Use flashcards and vocabulary practice.','இந்த நிலைக்கான பாடத் திட்டம் இன்னும் இல்லை. சொல் அட்டைகளைப் பயிலலாம்.');const remaining=list.filter(l=>!state.completed[l.id]);const items=(remaining.length?remaining:list).slice(0,7);const now=new Date();return '<section class="card"><h2>7-day study plan</h2><p class="muted">'+(remaining.length?'Your next unfinished lessons, one per day.':'Review week: all lessons completed.')+'</p></section>'+items.map((l,i)=>{const day=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);return '<section class="card day" data-day="'+day.getDay()+'"><div class="day-label">'+day.toLocaleDateString(JLanguage.isTamil()?'ta-IN':'en-GB',{weekday:'long',month:'short',day:'numeric'})+'</div><div class="row"><h3>'+esc(l.title)+'</h3><span class="tag">'+l.minutes+' min</span></div><p class="muted">'+esc(l.goal)+'</p>'+button(remaining.length?'Start study':'Review lesson','lesson:'+l.id,'full secondary')+'</section>'}).join('')}
function picker(kind){
 if(scopeStatus!=='ready')return deckLoading();
 const lessons=scopedLessons().map(l=>card(l.jp[0],l.title,l.words.length+' cards',kind+':'+l.id,'violet')).join('');
 if(kind!=='deck')return '<h2 class="sectiontitle">Choose a deck</h2><div class="module-list">'+card(scope==='all'?'全':scopeLevels(scope).length>1?'語':scope,scope==='all'?'All vocabulary':scopeName()+' vocabulary',uniqueWords().length+' cards',kind+':all','blue')+lessons+'</div>';
 const words=flashWords(),icons=['全','!','✓','★'],styles=['blue','hard','good','amber'];
 return '<div class="module-list flash-group-menu">'+flashGroups.map((g,i)=>card(icons[i],flashGroupName(g),flashGroupWords(g,words).length.toLocaleString()+' '+local('cards','அட்டைகள்'),'flash-list:'+g,styles[i])).join('')+card('↻',local('Due for review','மீளாய்வு'),words.filter(x=>due(x.id)).length.toLocaleString()+' '+local('cards','அட்டைகள்'),'deck:due')+'</div>'+(lessons?'<h2 class="sectiontitle">'+local('Lesson decks','பாட அட்டைகள்')+'</h2><div class="module-list">'+lessons+'</div>':'');
}
// Smart creator settings are remembered per review list, independent of card review data.
const flashCreatorTypes=[...Vocabulary.wordTypes().slice(0,1),['adjectives','All adjectives','அனைத்துப் பெயரடைகள்'],['verb-adj','Verbs + adjectives','வினைச்சொற்கள் + பெயரடைகள்'],...Vocabulary.wordTypes().slice(1)];
const flashCreatorSizes=['5','10','20','30','50','100','all','custom'];
function cleanFlashCreator(p){
 const type=flashCreatorTypes.some(row=>row[0]===p?.type)?p.type:'all';
 const size=flashCreatorSizes.includes(p?.size)?p.size:'20';
 const order=p?.order==='ordered'?'ordered':'random';
 const custom=p?.custom===''?'':Number.isInteger(p?.custom)&&p.custom>=1&&p.custom<=10000?p.custom:20;
 return {type,size,order,custom};
}
function restoreFlashCreator(target,source){target.flashCreator=Object.fromEntries(flashGroups.map(g=>[g,cleanFlashCreator(source?.flashCreator?.[g])]))}
restoreFlashCreator(state,state);
const creatorPrefs=()=>cleanFlashCreator(state.flashCreator?.[lessonId]);
function flashTypeMatches(x,type){
 if(type==='all')return true;
 const record=x.record||Vocabulary.byWord(x.w);
 const types=record?Vocabulary.typesFor(record):['other'];
 if(type==='adjectives'||type==='verb-adj')return types.some(t=>['i-adj','na-adj','adj'].includes(t)||(type==='verb-adj'&&t==='verb'));
 return types.includes(type);
}
function flashListMatches(words,prefs=creatorPrefs(),query=flashListQuery){
 const q=JLPTDatabase.normalize(query.trim());
 return words.filter(x=>flashTypeMatches(x,prefs.type)&&(!q||[...x.w,x.record?.romaji,x.record?.en,x.record?.ta].some(v=>JLPTDatabase.normalize(v).includes(q))));
}
function flashCreatorCount(prefs,available){
 if(prefs.size==='all')return available;
 const count=prefs.size==='custom'?prefs.custom:Number(prefs.size);
 return Number.isInteger(count)&&count>0?Math.min(count,available):0;
}
function flashCreatorDeck(matches,prefs){
 const count=flashCreatorCount(prefs,matches.length);
 return (prefs.order==='random'?shuffle(matches):matches).slice(0,count);
}
const creatorStartLabel=n=>local('Start '+n.toLocaleString()+' flashcards',n.toLocaleString()+' அட்டைகளைத் தொடங்கு');
function creatorControls(prefs,count){
 const opt=(id,label,value)=>'<option value="'+esc(id)+'"'+(id===value?' selected':'')+'>'+esc(label)+'</option>';
 const sizes=flashCreatorSizes.map(id=>opt(id,id==='all'?local('All','அனைத்தும்'):id==='custom'?local('Custom','விருப்ப எண்ணிக்கை'):id,prefs.size)).join('');
 const types=flashCreatorTypes.map(([id,en,ta])=>opt(id,local(en,ta),prefs.type)).join('');
 return '<div class="flash-creator"><div class="field"><label for="flashCreatorType">'+local('Word type','சொல் வகை')+'</label><select id="flashCreatorType">'+types+'</select></div><div class="flash-creator-grid"><div class="field"><label for="flashCreatorSize">'+local('No. of cards','அட்டைகளின் எண்ணிக்கை')+'</label><select id="flashCreatorSize">'+sizes+'</select></div><div class="field"><label for="flashCreatorOrder">'+local('Order','வரிசை')+'</label><select id="flashCreatorOrder">'+opt('random',local('Random','சீரற்ற வரிசை'),prefs.order)+opt('ordered',local('In order','நேர்வரிசை'),prefs.order)+'</select></div></div><div class="field flash-custom-count"'+(prefs.size==='custom'?'':' hidden')+'><label for="flashCreatorCustom">'+local('Custom number','விருப்ப எண்ணிக்கை')+'</label><input id="flashCreatorCustom" type="number" inputmode="numeric" min="1" max="10000" step="1" value="'+esc(prefs.custom)+'"></div><button id="flashCreatorStart" class="button full" data-action="flash-list-start"'+(count?'':' disabled')+'>'+esc(creatorStartLabel(count))+'</button><button id="flashCreatorReading" class="button full secondary flash-reading-start" data-action="flash-list-reading"'+(count?'':' disabled')+'>'+JIcon('book')+esc(local('Create reading practice','வாசிப்புப் பயிற்சியை உருவாக்கு'))+'</button></div>';
}
function setCreatorPreference(key,value){
 if(page!=='flashList'||!flashGroups.includes(lessonId))return;
 const p=creatorPrefs();
 if(key==='custom'){const number=Number(value);p.custom=value!==''&&Number.isInteger(number)&&number>=1&&number<=10000?number:''}
 else p[key]=value;
 state.flashCreator[lessonId]=cleanFlashCreator(p);save();
 if(key==='size'){const field=app.querySelector('.flash-custom-count');if(field)field.hidden=p.size!=='custom'}
 if(key==='type'){flashListLimit=60;updateFlashListRows()}else updateCreatorStart();
}
function updateCreatorStart(matches=flashListMatches(flashGroupWords(lessonId))){
 const badge=app.querySelector('#flashCreatorAvailable'),start=app.querySelector('#flashCreatorStart');
 if(badge)badge.textContent=matches.length.toLocaleString();
 if(start){const count=flashCreatorCount(creatorPrefs(),matches.length);start.textContent=creatorStartLabel(count);start.disabled=!count}const reading=app.querySelector('#flashCreatorReading');if(reading)reading.disabled=!flashCreatorCount(creatorPrefs(),matches.length)
}
function flashListRows(matches){
 if(!matches.length)return '<p class="muted flash-list-empty">'+local(flashListQuery.trim()||creatorPrefs().type!=='all'?'No matching cards.':'No cards in this list yet.',flashListQuery.trim()||creatorPrefs().type!=='all'?'பொருந்தும் அட்டைகள் இல்லை.':'இந்தப் பட்டியலில் இன்னும் அட்டைகள் இல்லை.')+'</p>';
 return '<div class="module-list">'+matches.slice(0,flashListLimit).map(x=>{const [jp,reading,meaning]=x.w,rating=reviewRating(x.id);const ruby=state.furigana?(/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(reading)?Furigana.align(esc(jp),esc(reading)):Furigana.text(esc(jp))):esc(jp);return '<button class="flash-list-row" data-action="flash-list-word:'+encodeURIComponent(x.id)+'"><span class="flash-list-word"><strong><span lang="ja" data-raw-jp>'+ruby+'</span></strong><span>'+esc(meaning)+'</span></span>'+(rating?'<span class="flash-rating-marker" data-rating="'+rating+'" aria-label="'+esc(flashGroupName(rating))+'"></span>':'')+'<span class="chevron" aria-hidden="true">›</span></button>'}).join('')+'</div>'+(matches.length>flashListLimit?button(local('Show more','மேலும் காட்டு')+' ('+Math.min(60,matches.length-flashListLimit)+')','flash-list-more','full secondary'):'');
}
function flashListView(){
 if(scopeStatus!=='ready')return deckLoading();
 const words=flashGroupWords(lessonId),prefs=creatorPrefs(),matches=flashListMatches(words,prefs);
 return '<section class="card flash-list-head"><div class="row"><h2>'+esc(flashGroupName(lessonId))+'</h2><span class="tag" id="flashCreatorAvailable" aria-live="polite" aria-label="'+esc(local('Matching cards','பொருந்தும் அட்டைகள்'))+'">'+matches.length.toLocaleString()+'</span></div>'+creatorControls(prefs,flashCreatorCount(prefs,matches.length))+'<div class="field"><label for="flashListSearch">'+local('Search','தேடு')+'</label><input id="flashListSearch" type="search" value="'+esc(flashListQuery)+'" placeholder="'+esc(local('Japanese, reading or meaning','ஜப்பானியம், வாசிப்பு அல்லது பொருள்'))+'"></div></section><div id="flash-list-rows">'+flashListRows(matches)+'</div>';
}
function updateFlashListRows(){const rows=app.querySelector('#flash-list-rows');if(rows){const matches=flashListMatches(flashGroupWords(lessonId));rows.innerHTML=Furigana.markup(JLanguage.markup(flashListRows(matches)),state.furigana);updateCreatorStart(matches)}}
function startFlashList(id=null){
 if(page!=='flashList'||!flashGroups.includes(lessonId)||scopeStatus!=='ready')return;
 const group=lessonId,prefs=creatorPrefs(),matches=flashListMatches(flashGroupWords(group),prefs);
 const words=id===null?flashCreatorDeck(matches,prefs):matches.filter(x=>x.id===id);
 // Deck is already ordered and limited; do not shuffle it again.
 if(words.length)setFlash('group-'+group,words,'ordered');
}
// Reading practice uses a fixed selection and independent, attributed example sentences.
const EXAMPLE_READING_BATCH=5;
function startExampleReading(){
 if(page!=='flashList'||!flashGroups.includes(lessonId)||scopeStatus!=='ready')return;
 const prefs=creatorPrefs(),words=flashCreatorDeck(flashListMatches(flashGroupWords(lessonId),prefs),prefs);
 if(!words.length)return;
 const entries=words.map(item=>({item,record:item.record||Vocabulary.byWord(item.w),status:'pending',example:null}));
 rememberView();exampleReading={entries,limit:0,busy:false,group:lessonId};
 page='exampleReading';lessonId='';menu=false;flash=null;quiz=null;window.scrollTo(0,0);
 loadReadingBatch();
}
function readingRecordEligible(e){return e.record&&!e.record.kanaOnly&&!['hiragana','katakana'].includes(e.item.lesson)}
function pickReadingExample(e,rows,used){
 const forms=ExampleStore.forms(e.record).filter(f=>f.jp);
 const suitable=rows.filter(x=>x?.jp?.text&&x?.en?.text&&!used.has(x.jp.text)&&forms.some(f=>x.jp.text.includes(f.jp)));
 return suitable.find(x=>x.jp.text.length>=8&&x.jp.text.length<=65)||suitable[0]||null;
}
async function loadReadingEntries(session,indices,retry=false){
 if(session.busy)return;
 session.busy=true;
 for(const i of indices)session.entries[i].status='loading';
 if(page==='exampleReading'&&exampleReading===session)render();
 try{
  // Only two lookups at once; use the existing cache and bounded Tatoeba requests.
  for(let k=0;k<indices.length;k+=2){
   const results=await Promise.all(indices.slice(k,k+2).map(async i=>{
    const e=session.entries[i];if(!readingRecordEligible(e))return {i,skip:true,rows:[]};
    try{return {i,rows:await (retry&&ExampleStore.status(e.record)!=='error'&&ExampleStore.hasMore(e.record)?ExampleStore.more(e.record):ExampleStore.load(e.record,retry))}}
    catch{return {i,rows:[],error:true}}
   }));
   const used=new Set(session.entries.filter(e=>e.example).map(e=>e.example.jp.text));
   for(const {i,rows,skip,error} of results){
    const e=session.entries[i];e.example=skip?null:pickReadingExample(e,rows,used);
    e.status=skip?'skipped':e.example?'ready':error||ExampleStore.status(e.record)==='error'?'error':'empty';
    if(e.example)used.add(e.example.jp.text);
   }
  }
 }finally{session.busy=false;if(page==='exampleReading'&&exampleReading===session)render()}
}
function loadReadingBatch(){
 const session=exampleReading;if(page!=='exampleReading'||!session||session.busy||session.limit>=session.entries.length)return;
 const start=session.limit;session.limit=Math.min(start+EXAMPLE_READING_BATCH,session.entries.length);
 loadReadingEntries(session,Array.from({length:session.limit-start},(_,i)=>start+i));
}
function exampleReadingView(){
 const s=exampleReading;if(!s)return '<p class="muted">'+local('No reading practice selected.','வாசிப்புப் பயிற்சி தேர்ந்தெடுக்கப்படவில்லை.')+'</p>';
 const ready=s.entries.filter(e=>e.status==='ready').length,selected=s.entries.length;
 const items=s.entries.slice(0,s.limit).map((e,i)=>{
  if(e.example)return Vocabulary.readingExampleCard(e.record,e.example,'example-reading-word:'+i);
  const label=e.status==='loading'?local('Loading example…','உதாரணம் ஏற்றப்படுகிறது…'):e.status==='skipped'?local('No sentence practice for this card.','இந்த அட்டைக்கு வாக்கியப் பயிற்சி இல்லை.'):e.status==='error'?local('Unable to load example.','உதாரணத்தை ஏற்ற முடியவில்லை.'):local('No suitable unique example found.','பொருத்தமான தனித்த உதாரணம் கிடைக்கவில்லை.');
  return '<article class="card example-reading-missing"><div class="row"><strong lang="ja">'+esc(e.item.w[0])+'</strong>'+(['empty','error'].includes(e.status)?'<button class="vocab-icon-btn tool-icon" data-action="example-reading-retry:'+i+'" aria-label="'+esc(local('Retry examples','மீண்டும் முயலவும்'))+'"'+(s.busy?' disabled':'')+'>'+JIcon('reset')+'</button>':'')+'</div><p class="muted">'+esc(label)+'</p></article>';
 }).join('');
 return '<section class="card example-reading-header"><div class="row"><h2>'+esc(flashGroupName(s.group))+'</h2><span class="tag" role="status">'+ready+' / '+selected+'</span></div>'+bar(ready,selected)+'<p class="muted">'+local('Independent example sentences using the selected words. Tap a highlighted word to study it.','தேர்ந்தெடுத்த சொற்களுக்கான தனித்தனி உதாரண வாக்கியங்கள். சிறப்பித்த சொல்லைத் தொட்டுப் படியுங்கள்.')+'</p>'+sourceInfo('<a href="https://tatoeba.org/" target="_blank" rel="noopener">Tatoeba</a> · '+local('Each sentence has its own source credit.','ஒவ்வொரு வாக்கியத்திற்கும் தனி மூல விவரம் உள்ளது.'))+'</section><div class="example-reading-list">'+items+'</div>'+(s.busy?'<p class="muted" role="status">'+local('Loading examples…','உதாரணங்கள் ஏற்றப்படுகின்றன…')+'</p>':s.limit<selected?button(local('Next '+Math.min(EXAMPLE_READING_BATCH,selected-s.limit)+' words','அடுத்த '+Math.min(EXAMPLE_READING_BATCH,selected-s.limit)+' சொற்கள்'),'example-reading-more','full secondary'):button(local('Done','முடிந்தது'),'back','full'));
}
function openExampleReadingWord(i){
 const e=page==='exampleReading'&&exampleReading?.entries[i];if(!e?.record||!e.example)return;
 if(VerbForms.buildAll(e.record).some(v=>v.rows.length))Vocabulary.showReadingForms(e.record,e.record.jp);
 else if(e.record.id&&Vocabulary.byId(e.record.id))openVocabulary(e.record.id);
}
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function setFlash(id,items=null,order='random'){if(scopeStatus!=='ready'&&['all','due'].includes(id))return;if(page==='flash'){if(!flash)rememberView()}else navigate('flash');const source=items??(id==='due'?flashWords().filter(x=>due(x.id)):id==='all'?flashWords():selectWords(id));flash={id,items:order==='ordered'?[...source]:shuffle(source),i:0,reveal:false,rated:0,setup:true,mode:null};render();window.scrollTo(0,0)}
// Direction selection is part of the same flashcard session, not a separate navigation step.
function startFlash(mode){if(!flash?.setup||!['jp','en'].includes(mode))return;flash={...flash,setup:false,mode};render();window.scrollTo(0,0)}
function flashDeckName(){if(flash.id.startsWith('group-'))return flashGroupName(flash.id.slice(6));return flash.id==='all'?(scope==='all'?local('All vocabulary','அனைத்துச் சொற்கள்'):scopeName()+' '+local('Vocabulary','சொற்கள்')):flash.id==='due'?local('Due for review','மீளாய்வு'):byId(flash.id)?.title||local('Flashcards','சொல் அட்டைகள்')}
function flashCharacters(){if(!flash||flash.setup||(!flash.reveal&&flash.mode!=='jp'))return [];return [...new Set(Array.from(flash.items[flash.i]?.w[0]||'').filter(c=>/\p{Script=Han}/u.test(c)))]}
function flashStrokeCount(c){const paths=StrokeStore.get(c);return paths?paths.length+' '+local(paths.length===1?'stroke':'strokes','கோடுகள்'):StrokeStore.status(c)==='unavailable'?local('Unavailable','தரவு இல்லை'):local('Loading…','ஏற்றுகிறது…')}
function flashKanjiRows(){const chars=flashCharacters();return chars.length?'<section class="flash-kanji-list"><div class="row study-source-heading"><h2>'+local('Kanji','காஞ்சி')+'</h2>'+sourceInfo(strokeCredits())+'</div>'+chars.map((c,i)=>'<div class="flash-kanji-row"><div class="flash-kanji-tile" data-flash-tile="'+i+'"><span lang="ja" data-raw-jp>'+esc(c)+'</span></div><strong class="flash-kanji-count" data-flash-count="'+i+'">'+esc(flashStrokeCount(c))+'</strong><button class="flash-kanji-button flash-play" data-action="flash-kanji-play:'+i+'" aria-label="'+esc(local('Animate ','கோட்டு வரிசை: ')+c)+'" title="'+esc(local('Stroke animation','கோட்டு வரிசை'))+'">'+JIcon('play')+'</button><button class="flash-kanji-button flash-write" data-action="flash-kanji-write:'+i+'" aria-label="'+esc(local('Practice writing ','எழுத்துப் பயிற்சி: ')+c)+'" title="'+esc(local('Writing practice','எழுத்துப் பயிற்சி'))+'">'+JIcon('write')+'</button></div>').join('')+'</section>':''}
function hydrateFlashKanji(){const session=flash,i=flash?.i;flashCharacters().forEach((c,k)=>{if(StrokeStore.get(c))return;StrokeStore.ensure(c).then(()=>{if(page!=='flash'||flash!==session||flash.i!==i)return;const el=app.querySelector('[data-flash-count="'+k+'"]');if(el)el.textContent=flashStrokeCount(c)})})}
async function playFlashKanji(k){const session=flash,i=flash?.i,c=flashCharacters()[k];if(!c)return;const paths=StrokeStore.get(c)||await StrokeStore.ensure(c,true);if(page!=='flash'||flash!==session||flash.i!==i||flashCharacters()[k]!==c)return;const tile=app.querySelector('[data-flash-tile="'+k+'"]'),count=app.querySelector('[data-flash-count="'+k+'"]');if(count)count.textContent=flashStrokeCount(c);if(tile&&paths)tile.innerHTML=Vocabulary.flashAnimation(paths)}
function flashFormRecord(item){
 if(!item)return null;
 const record=item.record||Vocabulary.byWord(item.w);
 return record&&VerbForms.buildAll(record).some(v=>v.rows.length)?record:null;
}
function flashFormsButton(item){
 if(!flashFormRecord(item))return '';
 const title=esc(local('Forms','சொல் வடிவங்கள்'));
 return '<button type="button" class="vocab-icon-btn tool-icon flash-forms" data-action="flash-forms" aria-label="'+title+'" title="'+title+'">'+JIcon('forms')+'</button>';
}
function openFlashForms(){
 if(page!=='flash'||!flash||flash.setup||(!flash.reveal&&flash.mode!=='jp'))return;
 const item=flash.items[flash.i],record=flashFormRecord(item);
 if(record)Vocabulary.showReadingForms(record,item.w[0]);
}
function flashView(){
 if(!flash)return picker('deck');
 const {items,i,reveal,mode}=flash,item=items[i],name=flashDeckName(),language=local('English','தமிழ்');
 if(!item)return '<section class="card"><h2>'+local(items.length?'Review complete!':'No cards due right now',items.length?'மீளாய்வு முடிந்தது!':'இப்போது அட்டைகள் இல்லை')+'</h2><p>'+flash.rated+' '+local('cards reviewed.','அட்டைகள் மீளாய்வு செய்யப்பட்டன.')+'</p>'+button(local('Done','முடிந்தது'),'back','full')+'</section>';
 if(flash.setup)return '<section class="flash-setup"><div class="row"><h2>'+esc(name)+'</h2><span class="tag">'+items.length+'</span></div><h2>'+local('Learning direction','கற்கும் திசை')+'</h2><div class="module-list">'+card('日',local('Japanese','ஜப்பானியம்')+' → '+language,local('Read Japanese and recall the meaning','ஜப்பானிய சொல்லின் பொருளை நினைவுகூருங்கள்'),'flash-start:jp')+card('↔',language+' → '+local('Japanese','ஜப்பானியம்'),local('Recall the Japanese word','ஜப்பானிய சொல்லை நினைவுகூருங்கள்'),'flash-start:en','blue')+'</div></section>';
 const [jp,reading,meaning]=item.w,showJapanese=mode==='jp'||reveal;
 const jpMarkup='<span lang="ja" data-raw-jp>'+(state.furigana?(/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(reading)?Furigana.align(esc(jp),esc(reading)):Furigana.text(esc(jp))):esc(jp))+'</span>';
 const meaningMarkup=JLanguage.isTamil()&&!TamilTranslation.hasTamil(meaning)&&!['hiragana','katakana'].includes(item.lesson)?TamilTranslation.slot(meaning)+'<span class="flash-secondary" lang="en">'+esc(meaning)+'</span>':esc(meaning);
 const prompt=mode==='jp'?'<div class="flash-word">'+jpMarkup+'</div>':'<div class="flash-meaning">'+meaningMarkup+'</div>';
 const answer=reveal?(mode==='jp'?'<div class="flash-meaning flash-answer">'+meaningMarkup+'</div>':'<div class="flash-word flash-answer">'+jpMarkup+'</div>'):'<span class="flash-reveal-hint">'+local('Tap to reveal the answer','பதிலைக் காண தட்டவும்')+'</span>';
 return '<section class="flash-deck-header"><div class="row"><h2>'+esc(name)+'</h2><span class="tag">'+(i+1)+' / '+items.length+'</span></div>'+bar(i,items.length)+'</section><section class="card flash-stage"><button class="flash-flip-cover" data-action="flip" aria-label="'+esc(reveal?local('Hide answer','பதிலை மறை'):local('Show answer','பதிலைக் காட்டு'))+'"></button><div class="flash-face-content">'+prompt+answer+'</div>'+(showJapanese?flashFormsButton(item)+speaker(jp):'')+'</section>'+flashKanjiRows()+(reveal?'<div class="controls flash-review">'+button(local('Hard','கடினம்'),'rate:hard','secondary')+button(local('Good','நன்று'),'rate:good')+button(local('Easy','எளிது'),'rate:easy','secondary')+'</div>':button(local('Show answer','பதிலைக் காட்டு'),'flip','full'));
}
function rate(r){if(!flash?.reveal||!['hard','good','easy'].includes(r))return;const x=flash.items[flash.i],old=state.reviews[x.id]||{count:0,interval:0};const interval=r==='hard'?0:r==='good'?Math.min(60,Math.max(1,old.interval*2)):Math.min(90,Math.max(3,old.interval*3));state.reviews[x.id]={count:old.count+1,rating:r,interval,next:Date.now()+(interval?interval*86400000:10*60000)};save();flash.i++;flash.rated++;flash.reveal=false;render();window.scrollTo(0,0)}
function setQuiz(id){if(scopeStatus!=='ready'&&id==='all')return;if(page==='quiz'){if(!quiz)rememberView()}else navigate('quiz');const source=selectWords(id);const pool=uniqueWords().length?uniqueWords():source;const questions=shuffle(source).slice(0,10).map(x=>{const kanaTest=['hiragana','katakana'].includes(x.lesson);const candidates=kanaTest?source:pool.filter(y=>!['hiragana','katakana'].includes(y.lesson));const right=x.w[2];const alternatives=[...new Set(shuffle(candidates).map(y=>y.w[2]).filter(y=>y!==right))].slice(0,3);return {w:x.w,options:shuffle([right,...alternatives]),right}});quiz={id,questions,i:0,score:0,chosen:null,results:[],saved:false};render()}
function quizView(){if(!quiz)return picker('test');const q=quiz.questions[quiz.i];if(!q)return '<section class="card"><h2>Practice results</h2><div class="metric"><div><strong>'+quiz.score+' / '+quiz.questions.length+'</strong>Correct</div><div><strong>'+Math.round(quiz.score/Math.max(1,quiz.questions.length)*100)+'%</strong>Score</div></div>'+quiz.results.filter(x=>!x.correct).map(x=>'<div class="example"><strong class="jp">'+esc(x.w[0])+'</strong><p>Your answer: '+esc(x.choice)+'</p><p>Correct: '+esc(x.w[2])+' · '+esc(x.w[1])+'</p></div>').join('')+button('Practice again','test:'+quiz.id,'full')+'<div class="controls">'+button('Choose another quiz','nav:quiz','secondary')+'</div></section>';return '<section class="card"><div class="row"><strong>Choose the meaning</strong><span class="tag">'+(quiz.i+1)+' / '+quiz.questions.length+'</span></div>'+bar(quiz.i,quiz.questions.length)+'<div class="row"><h2 class="jp" lang="ja" style="font-size:48px;margin:18px 0">'+esc(q.w[0])+'</h2>'+speaker(q.w[0])+'</div>'+q.options.map((o,i)=>'<button class="option '+(quiz.chosen!==null?(o===q.right?'correct':i===quiz.chosen?'wrong':''):'')+'" data-action="answer:'+i+'" '+(quiz.chosen!==null?'disabled':'')+'>'+esc(o)+'</button>').join('')+(quiz.chosen!==null?'<div class="notice" role="status">'+(q.options[quiz.chosen]===q.right?'Correct!':'Correct answer: '+esc(q.right))+' · '+esc(q.w[1])+'</div>'+button('Next','next-question','full'):'')+'</section>'}
function progress(){const total=scopeCount();return '<section class="card"><h2>Learning progress</h2><div class="metric"><div><strong>'+done()+' / '+scopedLessons().length+'</strong>Lessons</div><div><strong>'+reviewed()+' / '+total+'</strong>Cards reviewed</div><div><strong>'+sumMinutes()+'</strong>Minutes</div><div><strong>'+flashWords().filter(x=>due(x.id)).length+'</strong>Cards due</div></div>'+bar(done(),scopedLessons().length)+'</section><section class="card"><h2>Latest quiz scores</h2>'+ (Object.keys(state.scores).some(scoreVisible)?Object.entries(state.scores).filter(([id])=>scoreVisible(id)).map(([id,s])=>'<p class="word-row"><span>' +esc(id==='all'?'All vocabulary':id.startsWith('all-N')?scopeLabel(id.slice(4))+' vocabulary':byId(id)?.title||id)+'</span><strong>'+s.score+' / '+s.total+'</strong></p>').join(''):'<p class="muted">No quizzes completed yet.</p>')+'</section><section class="card"><h2>Recent study sessions</h2>'+ (scopedSessions().length?scopedSessions().slice(-10).reverse().map(s=>'<div class="word-row"><div><strong>'+esc(byId(s.id)?.title||s.id)+'</strong><div class="muted">'+new Date(s.at).toLocaleDateString()+'</div></div><span>'+s.minutes+' min</span></div>').join(''):'<p class="muted">No study sessions yet.</p>')+'</section>'+Reading.progress()+Grammar.progress()}
function dictionary(){return Vocabulary.categoryPage(scope)}
function settings(){return '<section class="card language-card">'+JLanguage.selector()+'<p class="hint">'+local('Tamil mode translates missing public learning text using MyMemory. Translations are saved on this device; personal notes and searches are not sent.','தமிழ் முறையில் இல்லாத பொருள்கள் MyMemory மூலம் மொழிபெயர்க்கப்படும். மொழிபெயர்ப்புகள் இந்தச் சாதனத்தில் சேமிக்கப்படும்; தனிப்பட்ட குறிப்புகள் மற்றும் தேடல்கள் அனுப்பப்படாது.')+'</p></section><section class="card"><h2>Appearance</h2><div class="field"><label for="theme">Theme</label><select id="theme">'+['system','light','dark'].map(x=>'<option value="'+x+'" '+(x===state.theme?'selected':'')+'>'+x[0].toUpperCase()+x.slice(1)+'</option>').join('')+'</select></div><div class="field"><label for="contrast">Text contrast</label><select id="contrast"><option value="normal"'+(state.contrast==='normal'?' selected':'')+'>Normal</option><option value="high"'+(state.contrast==='high'?' selected':'')+'>High contrast</option></select><p class="hint">Stronger text colors, clearer card outlines and more visible controls.</p></div></section><section class="card"><h2>Progress & privacy</h2><p>Study progress is stored on this device only. No login or personal data is uploaded to GitHub.</p>'+button('Export progress backup','export','full secondary')+'<div class="field"><label for="import">Restore a JStudy backup</label><input type="file" id="import" accept="application/json,.json"></div><p class="muted">Restoring replaces this device’s progress after confirmation.</p></section><p class="foot">JStudy v1.39</p>'}
function resources(){return '<section class="card"><h2>Japanese learning resources</h2><p><a href="https://www.jpf.go.jp/jft-basic/e/support/index.html" target="_blank" rel="noopener">Japan Foundation · Learning support</a></p><p><a href="https://minato-jf.jp/" target="_blank" rel="noopener">JF Japanese e-Learning Minato</a></p><p><a href="https://www.irodori.jpf.go.jp/en/" target="_blank" rel="noopener">Irodori · Japanese for life in Japan</a></p><p><a href="https://www.ibo.org/programmes/diploma-programme/curriculum/language-acquisition/language-b/" target="_blank" rel="noopener">IB Language B overview</a></p><p class="muted">External resources require an internet connection. These links supplement the lessons; JStudy is not affiliated with the providers.</p></section>'}
function speak(t){if(!('speechSynthesis' in window)){alert('Japanese speech playback is unavailable on this device.');return}const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.8;const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ja'));if(voice)u.voice=voice;u.onerror=()=>alert('Speech could not play. Check that a Japanese voice is installed on your device.');speechSynthesis.cancel();speechSynthesis.speak(u)}
// Keep native text selection and context menus limited to editable fields.
function preventStudySelection(e){
 const target=e.target?.closest?e.target:e.target?.parentElement;
 if(!target?.closest('input,textarea,[contenteditable]:not([contenteditable="false"])'))e.preventDefault();
}
document.addEventListener('selectstart',preventStudySelection);
document.addEventListener('contextmenu',preventStudySelection);
document.addEventListener('keydown',e=>{if(menu&&e.key==='Escape'){e.preventDefault();setMenu(false)}});
document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open)TamilTranslation.hydrate(e.target)},true);
document.addEventListener('input',e=>{if(e.target.id==='flashCreatorCustom'){setCreatorPreference('custom',e.target.value);return}if(e.target.id==='flashListSearch'&&page==='flashList'){flashListQuery=e.target.value;flashListLimit=60;updateFlashListRows();return}if(e.target.id==='note'&&page==='lesson'){state.notes[lessonId]=e.target.value;save()}if(e.target.id==='search'&&page==='dictionaryCategory'){Vocabulary.setQuery(e.target.value);const html=Vocabulary.categoryList(lessonId);document.querySelector('#words').innerHTML=Furigana.markup(JLanguage.markup(html),state.furigana);TamilTranslation.hydrate(document.querySelector('#words'))}});
document.addEventListener('change',async e=>{const creatorFields={flashCreatorType:'type',flashCreatorSize:'size',flashCreatorOrder:'order'};if(creatorFields[e.target.id]){setCreatorPreference(creatorFields[e.target.id],e.target.value);return}if(e.target.id==='vocabType'&&page==='dictionaryCategory'){Vocabulary.setFilter('type',e.target.value);return}if(e.target.id==='learningLanguage'&&['en','ta'].includes(e.target.value)){state.language=e.target.value;JLanguage.apply(state.language);document.documentElement.lang=state.language;save();flash=null;quiz=null;render();return}if(e.target.id==='theme'){state.theme=e.target.value;save();theme()}if(e.target.id==='contrast'&&['normal','high'].includes(e.target.value)){state.contrast=e.target.value;save();theme()}if(e.target.id==='import'&&e.target.files[0]){try{const d=JSON.parse(await e.target.files[0].text());if(d.format!=='jstudy-v1'||!d.data)throw Error();const n=initial(),a=d.data;for(const l of course){if(a.completed?.[l.id]===true)n.completed[l.id]=true;if(typeof a.notes?.[l.id]==='string')n.notes[l.id]=a.notes[l.id].slice(0,20000);const s=a.scores?.[l.id];if(s&&Number.isInteger(s.score)&&Number.isInteger(s.total)&&s.score>=0&&s.score<=s.total&&s.total<=10)n.scores[l.id]=s}for(const w of allWords()){const r=a.reviews?.[w.id];if(r&&[r.count,r.next,r.interval].every(Number.isFinite)&&r.count>=0&&r.interval>=0)n.reviews[w.id]=r}for(const [id,r] of Object.entries(a.reviews||{})){if((/^j-[a-f0-9]{10}$/.test(id)||/^w\d+$/.test(id)&&Vocabulary.byId(id))&&r&&[r.count,r.next,r.interval].every(Number.isFinite)&&r.count>=0&&r.interval>=0)n.reviews[id]=r}for(const id of Object.keys(a.scores||{}).filter(id=>id.startsWith('all-N')&&levelKey(id.slice(4).split('+'))===id.slice(4))){const s=a.scores?.[id];if(s&&Number.isInteger(s.score)&&Number.isInteger(s.total)&&s.score>=0&&s.score<=s.total&&s.total<=10)n.scores[id]=s}if(Array.isArray(a.sessions))n.sessions=a.sessions.filter(s=>byId(s.id)&&Number.isFinite(s.minutes)&&s.minutes>=0&&s.minutes<=1440&&Number.isFinite(s.at));Reading.restore(n.reading,a.reading);Grammar.restore(n.grammar,a.grammar);if(['en','ta'].includes(a.language))n.language=a.language;if(typeof a.furigana==='boolean')n.furigana=a.furigana;n.selectedLevels=Array.isArray(a.selectedLevels)?validLevels(a.selectedLevels):[...state.selectedLevels];Vocabulary.restoreProgress(n,a);restoreFlashCreator(n,a);if(['system','light','dark'].includes(a.theme))n.theme=a.theme;if(['normal','high'].includes(a.contrast))n.contrast=a.contrast;const s=a.scores?.all;if(s&&Number.isInteger(s.score)&&Number.isInteger(s.total)&&s.score>=0&&s.score<=s.total&&s.total<=10)n.scores.all=s;if(confirm('Replace current device progress with this backup?')){state=n;JLanguage.apply(state.language);document.documentElement.lang=state.language;save();theme();if(n.selectedLevels.length){page='dashboard';openSelectedHome();}else{scopeRequest++;viewHistory.length=0;scope='all';scopeStatus='idle';levelActive=false;page='home';lessonId='';flash=null;quiz=null;selectedDraft=[];render()}}}catch{alert('This is not a valid JStudy backup.')}}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.say){speak(b.dataset.say);return}const a=b.dataset.action;if(!a)return;const [verb,val]=a.split(':');switch(verb){case'level':if(page==='home')toggleLevel(val);break;case'apply-levels':if(page==='home')chooseLevels();break;case'retry-level':loadScope();render();break;case'menu':setMenu(!menu);break;case'menu-close':setMenu(false);break;case'menu-home':menuHome();break;case'menu-levels':openLevels();break;case'menu-settings':if(page==='settings')setMenu(false);else navigate('settings');break;case'furigana':state.furigana=!state.furigana;save();render();if(state.furigana&&page==='vocabularyCard')Vocabulary.refreshReadings();break;case'nav':if(((val==='flash'&&page==='flash'&&flash)||(val==='quiz'&&page==='quiz'&&quiz))&&viewHistory.at(-1)?.page===val)goBack();else navigate(val);break;case'back':goBack();break;case'lesson':navigate('lesson',val);break;case'grammar-open':case'grammar-answer':case'grammar-retry':case'grammar-done':Grammar.handle(verb,val);break;case'vocab':openVocabulary(val);break;case'vocab-category':if(Vocabulary.category(val))navigate('dictionaryCategory',val);break;case'vocab-more':Vocabulary.more();render();break;case'vocab-resume':Vocabulary.resume();break;case'vocab-status':Vocabulary.setFilter('status',val);break;case'vocab-studied':Vocabulary.toggleStudied(val);break;case'vocab-retry':Vocabulary.load(lessonId);render();break;case'reading-popup-example':case'form-examples-more':case'form-examples-retry':case'reading-popup-close':case'reading-popup-tab':case'reading-popup-form':case'reading-popup-word':case'vocab-forms':case'vocab-examples':case'vocab-examples-retry':case'vocab-examples-more':case'vocab-stroke-retry':case'vocab-char':case'vocab-mode':case'vocab-play':case'vocab-reset':case'vocab-undo':case'vocab-clear':Vocabulary.handle(verb,val);break;case'read':navigate('readingPractice',val);break;case'reading-word':case'reading-more':case'reading-answer':case'reading-check':case'reading-retry':Reading.handle(verb,val);break;case'deck':setFlash(val);break;case'flash-list':if(flashGroups.includes(val))navigate('flashList',val);break;case'flash-list-start':startFlashList();break;case'flash-list-reading':startExampleReading();break;case'example-reading-more':loadReadingBatch();break;case'example-reading-retry':{const i=Number(val),s=exampleReading;if(page==='exampleReading'&&s&&!s.busy&&i>=0&&i<s.limit&&['empty','error'].includes(s.entries[i]?.status))loadReadingEntries(s,[i],true);break;}case'example-reading-word':openExampleReadingWord(Number(val));break;case'flash-list-word':startFlashList(decodeURIComponent(val));break;case'flash-list-more':if(page==='flashList'){flashListLimit+=60;updateFlashListRows()}break;case'flash-start':startFlash(val);break;case'flash-forms':openFlashForms();break;case'flash-kanji-play':playFlashKanji(Number(val));break;case'flash-kanji-write':{const c=flashCharacters()[Number(val)];if(c)Vocabulary.showCharacterPractice(c);break;}case'test':setQuiz(val);break;case'flip':if(flash){flash.reveal=!flash.reveal;render()}break;case'rate':rate(val);break;case'answer':if(quiz&&quiz.chosen===null){const q=quiz.questions[quiz.i];quiz.chosen=Number(val);const choice=q.options[quiz.chosen],correct=choice===q.right;if(correct)quiz.score++;quiz.results.push({w:q.w,choice,correct});render()}break;case'next-question':if(quiz?.chosen!==null){quiz.i++;quiz.chosen=null;if(quiz.i>=quiz.questions.length&&!quiz.saved){state.scores[scoreKey(quiz.id)]={score:quiz.score,total:quiz.questions.length,at:Date.now()};quiz.saved=true;save()}render()}break;case'finish':if(page==='lesson'){state.completed[lessonId]=true;state.sessions.push({id:lessonId,minutes:Math.min(1440,Math.max(0,Math.round((Date.now()-startTime)/60000))),at:Date.now()});save();goBack()}break;case'export':{const blob=new Blob([JSON.stringify({format:'jstudy-v1',data:state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='JStudy-progress.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);break}}});
window.addEventListener('scroll',Vocabulary.onScroll,{passive:true});
window.addEventListener('pagehide',()=>Vocabulary.capturePosition());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')Vocabulary.capturePosition()});
render();
if(levelActive)loadScope();
ReadingLibrary.hydrate().then(()=>{if(['dashboard','reading','progress'].includes(page))render()});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(console.warn);
