'use strict';
// Level-scoped grammar study, using the same app navigation, speech, ruby and local backup.
const Grammar=(()=>{
 const topics=Object.entries(GRAMMAR_DATA).flatMap(([level,rows])=>rows.map(([id,pattern,en,ta,formEn,formTa,ruleEn,ruleTa,examples,distractors])=>({id,level,pattern,en,ta,formEn,formTa,ruleEn,ruleTa,examples,distractors})));
 const byId=id=>topics.find(t=>t.id===id);
 const scoped=()=>topics.filter(t=>includesLevel(t.level));
 const count=()=>scoped().length;
 const entries=()=>state.grammar||{};
 const completed=()=>scoped().filter(t=>entries()[t.id]?.passed===true).length;
 let current='',selected=null;
 function start(id){current=id;selected=null}
 function snapshot(){return {current,selected}}
 function restoreView(s){current=s?.current||'';selected=s?.selected??null}
 const plain=s=>s.replace(/【([^|]+)\|([^】]+)】/g,'$1').replace(/[{}]/g,'');
 const annotated=s=>Furigana.annotated(s,state.furigana);
 const ruby=s=>'<span lang="ja" data-raw-jp>'+annotated(s)+'</span>';
 const sentence=(s,blank=false)=>s.split(/(\{[^}]+\})/g).map(part=>part.startsWith('{')?(blank?'<span class="grammar-blank">＿＿</span>':'<span class="grammar-target" lang="ja">'+ruby(part.slice(1,-1))+'</span>'):ruby(part)).join('');
 const example=x=>'<div class="grammar-example"><div class="grammar-example-top"><div class="grammar-jp" lang="ja">'+sentence(x[0])+'</div>'+speaker(plain(x[0]))+'</div><p class="grammar-translation" lang="'+(JLanguage.isTamil()?'ta':'en')+'">'+esc(local(x[1],x[2]))+'</p>'+(JLanguage.isTamil()?'<p class="grammar-secondary" lang="en">'+esc(x[1])+'</p>':'')+'</div>';
 function list(){
  const list=scoped(),levels=['N5','N4','N3','N2','N1'];
  return '<section class="card grammar-progress"><div class="row"><h2>'+local('Grammar patterns','இலக்கண வடிவங்கள்')+'</h2><span class="tag">'+completed()+' / '+list.length+'</span></div>'+bar(completed(),list.length)+'<p class="muted">'+local('Choose a pattern to study its formation and examples.','விதிகளையும் உதாரணங்களையும் படிக்க ஒரு வடிவத்தைத் தேர்ந்தெடுக்கவும்.')+'</p></section>'+levels.filter(level=>list.some(t=>t.level===level)).map(level=>(scopeLevels(scope).length>1?'<h2 class="sectiontitle">'+level+'</h2>':'')+'<div class="module-list">'+list.filter(t=>t.level===level).map(t=>'<button class="module-card grammar-row" data-action="grammar-open:'+esc(t.id)+'"><span class="module-icon '+(entries()[t.id]?.passed?'':'violet')+'">'+(entries()[t.id]?.passed?'✓':'文')+'</span><span class="module-text"><strong lang="ja">'+esc(t.pattern)+'</strong><span>'+esc(local(t.en,t.ta))+'</span></span><span class="chevron" aria-hidden="true">›</span></button>').join('')+'</div>').join('')+'<p class="foot">'+local('JStudy grammar topics are grouped by approximate learning level.','JStudy இலக்கணப் பாடங்கள் தோராயமான கற்றல் நிலைப்படி தொகுக்கப்பட்டுள்ளன.')+'</p>';
 }
 const answerPosition=t=>Array.from(t.id).reduce((n,c)=>n+c.charCodeAt(0),0)%3;
 function question(t){
  const x=t.examples[0],correct=x[0].match(/\{([^}]+)\}/)[1],values=[correct,...t.distractors],pos=answerPosition(t);
  const choices=[...values.slice(1)];choices.splice(pos,0,correct);
  const checked=selected!==null;
  return '<section class="card grammar-practice"><h2>'+local('Quick practice','விரைவுப் பயிற்சி')+'</h2><p class="muted">'+local('Complete the example with the correct form.','சரியான வடிவத்தைப் பயன்படுத்தி உதாரணத்தை நிறைவு செய்யவும்.')+'</p><div class="grammar-jp grammar-question" lang="ja">'+sentence(x[0],!checked)+'</div><p class="grammar-translation">'+esc(local(x[1],x[2]))+'</p>'+choices.map((value,i)=>'<button class="option grammar-option'+(checked?(i===pos?' correct':selected===i?' wrong':''):'')+'" data-action="grammar-answer:'+i+'"'+(checked?' disabled':'')+'><span>'+ruby(value)+'</span>'+(checked&&i===pos?'<span aria-hidden="true">✓</span>':checked&&selected===i?'<span aria-hidden="true">×</span>':'')+'</button>').join('')+(checked?'<div class="grammar-feedback '+(selected===pos?'correct':'wrong')+'" role="status"><strong>'+local(selected===pos?'Correct!':'Not quite.',''+(selected===pos?'சரி!':'இன்னும் முயலுங்கள்.'))+'</strong><p>'+esc(local(t.formEn,t.formTa))+'</p><p>'+esc(local(t.ruleEn,t.ruleTa))+'</p></div>'+(selected===pos?button(local('Done','முடிந்தது'),'grammar-done','full'):button(local('Try again','மீண்டும் முயலுங்கள்'),'grammar-retry','full secondary')):'')+'</section>';
 }
 function display(id){
  const t=byId(id);if(!t||!scoped().includes(t))return list();if(current!==id)start(id);
  return '<section class="card grammar-detail"><div class="row"><span class="tag">'+t.level+'</span>'+(entries()[t.id]?.passed?'<span class="tag">'+local('Practised','பயிற்சி முடிந்தது')+'</span>':'')+'</div><div class="grammar-pattern" lang="ja">'+esc(t.pattern)+'</div><p class="grammar-meaning">'+esc(local(t.en,t.ta))+'</p><div class="grammar-formation"><h2>'+local('Sentence formation','வாக்கிய அமைப்பு')+'</h2><p class="grammar-formula">'+esc(local(t.formEn,t.formTa))+'</p></div><h2 class="grammar-rule-title">'+local('Rule & usage','விதி மற்றும் பயன்பாடு')+'</h2><p class="grammar-rule">'+esc(local(t.ruleEn,t.ruleTa))+'</p></section><section class="card grammar-examples"><h2>'+local('Examples','உதாரணங்கள்')+'</h2>'+t.examples.map(example).join('')+'</section>'+question(t);
 }
 function handle(verb,val){
  if(verb==='grammar-open'){if(scoped().some(t=>t.id===val))navigate('grammarDetail',val);return}
  if(page!=='grammarDetail')return;const t=byId(lessonId);if(!t)return;
  if(verb==='grammar-done'){if(selected===answerPosition(t))goBack();return}
  if(verb==='grammar-retry'){if(selected!==null&&selected!==answerPosition(t)){selected=null;render()}return}
  if(verb==='grammar-answer'&&selected===null&&['0','1','2'].includes(val)){
   selected=Number(val);const correct=selected===answerPosition(t),old=entries()[t.id];
   state.grammar={...entries(),[t.id]:{passed:correct||old?.passed===true,attempts:(old?.attempts||0)+1}};save();const y=window.scrollY;render();window.scrollTo(0,y);
  }
 }
 function restore(target,source){for(const t of topics){const r=source?.[t.id];if(r&&typeof r.passed==='boolean'&&Number.isSafeInteger(r.attempts)&&r.attempts>0)target[t.id]={passed:r.passed,attempts:r.attempts}}}
 function progress(){return '<section class="card"><h2>'+local('Grammar','இலக்கணம்')+'</h2><p>'+completed()+' / '+count()+' '+local('patterns practised successfully','வடிவங்கள் வெற்றிகரமாகப் பயிற்சி செய்யப்பட்டன')+'</p>'+bar(completed(),count())+'</section>'}
 return {list,display,start,snapshot,restoreView,handle,restore,progress,count,completed,topics};
})();
