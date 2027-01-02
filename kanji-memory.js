'use strict';
// Shared popup: independent of writing practice so closing restores the exact calling view.
const KanjiMemory=(()=>{
 const data=KANJI_MEMORY_N5, chars=Object.keys(data);
 const t=(en,ta)=>JLanguage.isTamil()?ta:en;
 const has=c=>Object.hasOwn(data,c);
 const labels={
  '亻':['Person','மனிதர்'],'𠆢':['Person-like roof','கூரை போன்ற வடிவம்'],'宀':['Roof','கூரை'],'广':['Shelter','கூரை'],'艹':['Grass','புல்'],'礻':['Shrine sign','ஆலயக் குறி'],'飠':['Food','உணவு'],'彳':['Footsteps','காலடிகள்'],'辶':['Path','பாதை'],'門':['Gate','வாயில்'],'囗':['Enclosure','அடைப்பு'],'冂':['Frame','சட்டம்'],'儿':['Legs','கால்கள்'],'刀':['Blade','கத்தி'],'刂':['Blade','கத்தி'],'斤':['Axe','கோடரி'],'灬':['Flames','தீச்சுடர்கள்'],'禾':['Grain','தானியம்'],'言':['Speech','பேச்சு'],'寺':['Temple','கோயில்'],'交':['Crossing','சந்திப்பு'],'又':['Hand-like shape','கை போன்ற வடிவம்'],'丨':['Vertical line','நேர்க்கோடு'],'丿':['Slant','சாய்வுக்கோடு'],'貝':['Shell','சங்கு'],'罒':['Net','வலை'],'玉':['Jewel','மணிக்கல்'],'舌':['Tongue','நாக்கு'],'穴':['Opening','திறப்பு'],'工':['Work','வேலை'],'牛':['Cow','மாடு'],'化':['Change','மாற்றம்'],'馬':['Horse','குதிரை'],'尺':['Measure','அளவு'],'売':['Sell','விற்பனை'],'王':['King','அரசர்']
 };
 // Stroke groups verified for these uncomplicated visual decompositions; other characters use colored component tiles only.
 const ranges={休:[2,4],明:[4,4],林:[4,4],時:[4,6],分:[2,2],男:[5,2],見:[5,2],間:[8,4],聞:[8,6],名:[3,3],国:[3,5],花:[3,4],早:[4,2],切:[2,2],利:[5,2],町:[5,2],話:[7,6],何:[2,5],安:[3,3],新:[5,4,4]};
 // Groups that are not contiguous in the true stroke order are omitted.
 delete ranges.国;delete ranges.新;
 const compare={
  日:['目','Sun/day has one inner line; eye has two.','நாள் எழுத்தில் உள்ளே ஒரு கோடு; கண் எழுத்தில் இரண்டு.'],
  目:['日','Eye has two inner lines; sun/day has one.','கண் எழுத்தில் உள்ளே இரண்டு கோடுகள்; நாள் எழுத்தில் ஒன்று.'],
  人:['入','Person opens at the bottom; enter has a longer right stroke.','மனிதர் வடிவின் கீழ் பகுதி விரிகிறது; நுழை வடிவில் வலது கோடு நீளமானது.'],
  入:['人','Enter has a longer right stroke; compare the crossing at the top.','நுழை வடிவில் வலது கோடு நீளம்; மேலுள்ள இணைப்பைக் கவனியுங்கள்.'],
  土:['士','Earth has a longer bottom line; scholar has a longer top line.','மண்ணின் கீழ்க்கோடு நீளம்; அறிஞர் எழுத்தின் மேல்கோடு நீளம்.','scholar','அறிஞர்'],
  大:['太','Big has no dot; thick has a dot below.','பெரிய எழுத்தில் புள்ளி இல்லை; தடிமன் எழுத்தில் கீழே புள்ளி உள்ளது.','thick','தடிமன்'],
  木:['本','Book/origin has an extra short line near the root.','மூலம் எழுத்தில் வேரருகே ஒரு கூடுதல் சிறுகோடு உள்ளது.'],
  本:['木','Book/origin marks the root with a short line.','புத்தகம் எழுத்தில் வேரருகே சிறுகோடு உள்ளது.'],
  上:['下','Up has a mark above the baseline; down hangs below the top line.','மேல் எழுத்தின் குறி அடிக்கோட்டுக்கு மேலே; கீழ் எழுத்தின் குறி மேல்கோட்டுக்குக் கீழே.'],
  下:['上','Down has a mark below the top line; up has one above the baseline.','கீழ் எழுத்தில் மேல்கோட்டுக்குக் கீழே குறி; மேல் எழுத்தில் அடிக்கோட்டுக்கு மேலே குறி.'],
  千:['十','Thousand adds a slanted top stroke to ten.','பத்து எழுத்தின் மேலே சாய்வுக்கோடு சேர்ந்தால் ஆயிரம்.'],
  午:['牛','The vertical stroke in cow extends above the horizontal line.','மாடு எழுத்தில் நேர்க்கோடு கிடைக்கோட்டுக்கு மேலே நீள்கிறது.','cow','மாடு'],
  左:['右','Left has 工 underneath; right has 口.','இடது எழுத்தின் கீழே 工; வலது எழுத்தின் கீழே 口.'],
  右:['左','Right has 口 underneath; left has 工.','வலது எழுத்தின் கீழே 口; இடது எழுத்தின் கீழே 工.'],
  間:['聞','Between has 日 inside the gate; hear has 耳.','இடைவெளி எழுத்தில் கதவுக்குள் 日; கேள் எழுத்தில் 耳.'],
  聞:['間','Hear has 耳 inside the gate; between has 日.','கேள் எழுத்தில் கதவுக்குள் 耳; இடைவெளி எழுத்தில் 日.'],
  白:['日','White has an extra short slanted stroke at the top.','வெள்ளை எழுத்தில் மேலே ஒரு கூடுதல் சாய்வுக்கோடு உள்ளது.'],
  休:['体','Rest has 木; body has 本.','ஓய்வு எழுத்தில் 木; உடல் எழுத்தில் 本.','body','உடல்']
 };
 const fallback=[
 ['今年','ことし','this year','இந்த ஆண்டு'],['今日','きょう','today','இன்று'],['今月','こんげつ','this month','இந்த மாதம்'],['今週','こんしゅう','this week','இந்த வாரம்'],
 ['休む','やすむ','to rest','ஓய்வெடு'],['休日','きゅうじつ','day off','விடுமுறை நாள்'],['田んぼ','たんぼ','rice field','நெல் வயல்'],['田舎','いなか','countryside','கிராமப்புறம்'],['内側','うちがわ','inside','உள்புறம்'],['国内','こくない','within the country','நாட்டிற்குள்'],['円','えん','yen','யென்'],['百円','ひゃくえん','100 yen','நூறு யென்'],['力','ちから','strength','வலிமை'],['力持ち','ちからもち','strong person','வலிமையானவர்'],['明るい','あかるい','bright','பிரகாசமான'],['便利','べんり','convenient','வசதியான'],['大切','たいせつ','important','முக்கியமான']
 ].map(([jp,reading,en,ta])=>({jp,reading,en,ta}));
 let dialog=null, trigger=null, current='', fromList=false, listScroll=0, recalling=false, revealed=false, loaded=false, more=false;
 const title=()=>t('Kanji memory','காஞ்சி நினைவுப் பயிற்சி');
 const icon=(value,shape,label)=>'<button class="vocab-icon-btn tool-icon" data-memory="'+esc(value)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+JIcon(shape)+'</button>';
 const button=(c,classes='')=>has(c)?'<button class="vocab-icon-btn memory-open '+classes+'" data-memory="open:'+esc(c)+'" aria-label="'+esc(title()+' · '+c)+'" title="'+esc(title())+'">'+JIcon('memory')+'</button>':'';
 const listButton=()=>'<button class="module-card memory-list-entry" data-memory="list"><span class="module-icon violet">'+JIcon('memory')+'</span><span class="module-text"><strong>'+title()+'</strong><span>'+chars.length+' '+t('beginner kanji','தொடக்கநிலை காஞ்சி')+'</span></span><span class="chevron" aria-hidden="true">›</span></button>';
 const raw=c=>'<span lang="ja" data-raw-jp>'+esc(c)+'</span>';
 const meaning=r=>'<span class="memory-meaning">'+esc(t(r.en,r.ta||r.en))+'</span>'+(r.ta?'<span class="memory-secondary">'+esc(t(r.ta,r.en))+'</span>':'');
 function componentLabel(c){const v=labels[c]||(has(c)?[data[c].en,data[c].ta]:null);return v?t(...v):''}
 function drawing(r){
  const paths=StrokeStore.get(r.char), counts=ranges[r.char];
  if(!paths||!counts||counts.length!==r.parts.length||counts.reduce((a,b)=>a+b,0)!==paths.length)return '<div class="memory-character jp">'+raw(r.char)+'</div>';
  let i=0;return '<svg class="memory-character memory-colored" viewBox="0 0 109 109" role="img" aria-label="'+esc(r.char)+'">'+counts.map((n,k)=>paths.slice(i,i+=n).map(p=>'<path class="memory-color-'+(k%4)+'" d="'+esc(p)+'"/>').join('')).join('')+'</svg>';
 }
 function related(c){
  const selected=new Map();
  for(const r of [...fallback,...Vocabulary.categoryWords('N5')])if(r.jp.includes(c)&&!selected.has(r.jp+'|'+r.reading))selected.set(r.jp+'|'+r.reading,r);
  return [...selected.values()].sort((a,b)=>Array.from(a.jp).length-Array.from(b.jp).length);
 }
 function words(c){
  const rows=related(c), max=more?rows.length:6;
  return '<section class="memory-section"><h3>'+t('Related vocabulary','தொடர்புடைய சொற்கள்')+'</h3>'+(rows.length?rows.slice(0,max).map(r=>'<div class="memory-word"><div><div class="jp memory-word-jp" lang="ja" data-raw-jp>'+(state.furigana?Furigana.align(esc(r.jp),esc(r.reading)):esc(r.jp))+'</div><div class="memory-word-meaning">'+(JLanguage.isTamil()&&!r.ta?TamilTranslation.slot(r.en,{cacheOnly:true})+'<div class="muted" lang="en">'+esc(r.en)+'</div>':esc(t(r.en,r.ta||r.en)))+'</div>'+(JLanguage.isTamil()&&r.ta?'<div class="muted">'+esc(r.en)+'</div>':'')+'</div>'+speaker(r.jp)+'</div>').join(''):'<p class="muted">'+(loaded?t('No related N5 words in the dictionary yet.','N5 அகராதியில் தொடர்புடைய சொற்கள் இன்னும் இல்லை.'):t('Loading related words…','தொடர்புடைய சொற்கள் ஏற்றப்படுகின்றன…'))+'</p>')+(rows.length>6&&!more?'<div class="row"><span class="muted">6 / '+rows.length+'</span>'+icon('more','more',t('Show more words','மேலும் சொற்கள்'))+'</div>':'')+'<div class="row memory-source">'+sourceInfo('<a href="https://github.com/evanclan/OpenJLPT" target="_blank" rel="noopener">OpenJLPT</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> · <a href="data/LICENSE.md" target="_blank" rel="noopener">'+t('Full attribution','முழு மூல விவரங்கள்')+'</a>')+'</div></section>';
 }
 function contrast(c){const x=compare[c];if(!x)return '';const other=data[x[0]]||{en:x[3],ta:x[4]};return '<section class="memory-section"><h3>'+t('Similar-looking kanji','ஒத்த வடிவ எழுத்துகள்')+'</h3><div class="memory-compare"><div><strong>'+raw(c)+'</strong>'+esc(t(data[c].en,data[c].ta))+'</div><div><strong>'+raw(x[0])+'</strong>'+esc(t(other.en,other.ta))+'</div></div><p>'+esc(t(x[1],x[2]))+'</p></section>'}
 function render(){
  if(!dialog)return;const r=data[current],list=!r,header='<div class="verb-dialog-header"><h2 id="kanjiMemoryTitle">'+esc(title())+'</h2><div class="memory-header-actions">'+(!list&&fromList?icon('back','undo',t('Back to kanji list','காஞ்சி பட்டியலுக்குத் திரும்பு')):'')+icon('close','close',t('Close','மூடு'))+'</div></div>';
  let body;
  if(list)body='<div class="memory-kanji-grid">'+chars.map(c=>'<button data-memory="choose:'+esc(c)+'"><b lang="ja" data-raw-jp>'+esc(c)+'</b><span>'+esc(t(data[c].en,data[c].ta))+'</span></button>').join('')+'</div>';
  else if(recalling)body='<section class="memory-recall"><h3>'+t('Recall the kanji','காஞ்சியை நினைவுகூருங்கள்')+'</h3>'+meaning(r)+(revealed?drawing(r):'<div class="memory-question">?</div>')+'<button class="button full" data-memory="'+(revealed?'study':'reveal')+'">'+esc(revealed?t('Done','முடிந்தது'):t('Show answer','பதிலைக் காண்க'))+'</button></section>';
  else body='<section class="memory-hero">'+drawing(r)+meaning(r)+'</section><section class="memory-section"><h3>'+t('Visual memory cues','வடிவ நினைவுக் குறிகள்')+'</h3><div class="memory-components">'+r.parts.map((c,i)=>'<div class="memory-part memory-color-'+(i%4)+'"><strong>'+raw(c)+'</strong>'+(componentLabel(c)?'<span>'+esc(componentLabel(c))+'</span>':'')+'</div>').join('')+'</div><div class="memory-story"><strong>'+t('Memory trick','நினைவு உத்தி')+'</strong><p>'+esc(t(r.storyEn,r.storyTa))+'</p><p class="memory-secondary">'+esc(t(r.storyTa,r.storyEn))+'</p></div></section><section class="memory-readings"><div><span>Onyomi</span><strong lang="ja" data-raw-jp>'+esc(r.on)+'</strong></div><div><span>Kunyomi</span><strong lang="ja" data-raw-jp>'+esc(r.kun)+'</strong></div></section>'+contrast(current)+words(current)+'<button class="button full" data-memory="recall">'+esc(t('Try memory recall','நினைவுப் பயிற்சி செய்'))+'</button>';
  const top=dialog.scrollTop;dialog.innerHTML=header+'<div class="verb-dialog-body memory-body">'+body+(r?'<div class="row memory-source">'+sourceInfo(strokeCredits())+'</div>':'')+'</div>';dialog.scrollTop=top;
  TamilTranslation.hydrate(dialog);
 }
 function open(c='',list=false){
  if(dialog)return; if(!list&&!has(c))return;
  trigger=document.activeElement;current=list?'':c;fromList=list;listScroll=0;recalling=false;revealed=false;more=false;loaded=false;
  const d=document.createElement('dialog');dialog=d;d.className='verb-forms-dialog kanji-memory-dialog';d.setAttribute('aria-labelledby','kanjiMemoryTitle');
  d.addEventListener('close',()=>{if(dialog!==d)return;dialog=null;d.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true});trigger=null},{once:true});
  document.body.appendChild(d);render();d.showModal();
  Vocabulary.load('N5').then(()=>{if(dialog===d){loaded=true;if(current&&!recalling)render()}});
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-memory]');if(!b)return;
  const [a,c]=b.dataset.memory.split(':');
  if(a==='open'){open(c);return}if(a==='list'){open('',true);return}if(!dialog||!dialog.contains(b))return;
  if(a==='close'){dialog.close();return}
  if(a==='choose'&&has(c)){listScroll=dialog.scrollTop;current=c;more=false;recalling=false;revealed=false;render();dialog.scrollTop=0;}
  else if(a==='back'){current='';recalling=false;more=false;render();dialog.scrollTop=listScroll;}
  else if(a==='more'){more=true;render()}
  else if(a==='recall'){recalling=true;revealed=false;render();dialog.scrollTop=0}
  else if(a==='reveal'){revealed=true;render()}
  else if(a==='study'){recalling=false;revealed=false;render();dialog.scrollTop=0}
 });
 return {has,button,listButton,related,chars,close:()=>{if(dialog?.open){dialog.close();return true}return false}};
})();
