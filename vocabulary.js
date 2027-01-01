'use strict';
// Shared, lightweight outline icons; controls retain accessible names and tooltips.
const JIcon=(name)=>{
 const shapes={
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
 const byId=id=>records.find(r=>r.id===id);
 const byWord=w=>lookup.get(key(w));
 let current='',char='',mode='order',playing=false,ink={},active=null,pad=null;
 const text=(en,ta)=>JLanguage.isTamil()?ta:en;
 const labels=()=>({title:text('Writing practice','எழுத்துப் பயிற்சி'),order:text('Stroke order','எழுத்துக் கோடுகளின் வரிசை'),trace:text('Trace','மேலெழுதுதல்'),write:text('Write','எழுதுதல்'),stroke:text('strokes','கோடுகள்'),play:text('Play animation','அசைவூட்டத்தைக் காண்க'),replay:text('Replay','மீண்டும் காண்க'),reset:text('Reset animation','அசைவூட்டத்தை மீட்டமைக்கவும்'),undo:text('Undo','பின்செல்'),clear:text('Clear','அழி')});
 const iconButton=(action,icon,label,classes='',pressed=null)=>'<button class="vocab-icon-btn '+classes+'" data-action="'+esc(action)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'"'+(pressed!==null?' aria-pressed="'+pressed+'"':'')+'>'+JIcon(icon)+'</button>';
 function open(id){
  const r=byId(id);if(!r)return false;
  current=id;char=r.chars.find(c=>/\p{Script=Han}/u.test(c))||r.chars[0]||'';mode='order';playing=false;ink={};active=null;return true;
 }
 function preview(w){
  const r=byWord(w);if(!r)return '<div class="word-row"><div><div class="jp">'+esc(w[0])+'</div><div class="muted">'+esc(w[1])+'</div></div><div>'+esc(w[2])+'</div>'+speaker(w[0])+'</div>';
  const primary=JLanguage.isTamil()?(r.ta||r.en):r.en,secondary=JLanguage.isTamil()?r.en:r.ta;
  return '<div class="vocab-preview"><button class="vocab-open" data-action="vocab:'+r.id+'" aria-label="'+esc(text('Open vocabulary card: ','சொல் அட்டையைத் திறக்கவும்: ')+r.jp)+'"><div class="vocab-preview-jp jp" lang="ja">'+esc(r.jp)+'</div><span class="vocab-meaning-primary">'+esc(primary)+'</span>'+(secondary&&secondary!==primary?'<span class="vocab-meaning-secondary">'+esc(secondary)+'</span>':'')+'</button><div class="vocab-side">'+speaker(r.jp)+iconButton('vocab:'+r.id,'write',text('Writing practice: ','எழுத்துப் பயிற்சி: ')+r.jp,'vocab-write')+'</div></div>';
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
 function detail(id){
  const r=byId(id);if(!r)return '<p class="empty">Vocabulary not found.</p>';
  if(current!==id)open(id);
  const L=labels(),paths=STROKES[char]||[];
  const primary=JLanguage.isTamil()?(r.ta||r.en):r.en,secondary=JLanguage.isTamil()?r.en:r.ta;
  const kind=r.kanaOnly?(/[\p{Script=Hiragana}]/u.test(r.jp)?text('Hiragana','ஹிரகானா'):text('Katakana','கடகானா')):/[\p{Script=Han}]/u.test(r.jp)?text('Kanji','காஞ்சி'):text('Kana','கானா');
  const modeLabel=mode==='order'?L.order:mode==='trace'?L.trace:L.write;
  const modes=[['order',L.order],['trace',L.trace],['write',L.write]];
  return '<section class="card vocabulary-detail'+(r.kanaOnly?' kana-detail':'')+'"><div class="row vocab-meta"><span>'+esc(kind)+'</span><span>'+paths.length+' '+esc(L.stroke)+'</span></div><div class="vocab-top"><div><div class="vocab-detail-word jp" lang="ja">'+esc(r.jp)+'</div>'+(!r.kanaOnly&&!/[\p{Script=Han}]/u.test(r.jp)&&r.reading!==r.jp?'<div class="muted">'+esc(r.reading)+'</div>':'')+'</div>'+speaker(r.jp)+'</div>'+
  (r.kanaOnly?'<div class="kana-meanings"><div><span>Romaji</span><strong>'+esc(r.reading)+'</strong></div><div><span lang="ta">தமிழ்</span><strong lang="ta">'+esc(r.ta||r.en)+'</strong></div></div>':'<p class="vocab-detail-primary">'+esc(primary)+'</p>'+(secondary&&secondary!==primary?'<p class="vocab-detail-secondary">'+esc(secondary)+'</p>':''))+
  '<div class="vocab-writing"><div class="row writing-heading"><h2>'+esc(L.title)+'</h2>'+JIcon('write')+'</div>'+
  (r.chars.length>1?'<div class="char-tabs" role="group" aria-label="'+esc(text('Choose a character','எழுத்தைத் தேர்ந்தெடுக்கவும்'))+'">'+r.chars.map((c,i)=>'<button class="char-tab '+(c===char?'active':'')+'" data-action="vocab-char:'+i+'" aria-label="'+esc(c+' · '+STROKES[c].length+' '+L.stroke)+'" title="'+esc(c+' · '+STROKES[c].length+' '+L.stroke)+'" aria-pressed="'+(c===char)+'"><span data-raw-jp lang="ja">'+esc(c)+'</span></button>').join('')+'</div>':'')+
  (paths.length?'<div class="writing-modes" role="group" aria-label="'+esc(L.title)+'">'+modes.map(([id,name])=>iconButton('vocab-mode:'+id,id,name,mode===id?'active':'',mode===id)).join('')+'</div>'+
  '<div class="row stroke-toolbar"><h3>'+esc(modeLabel)+'</h3>'+(mode==='order'?'<div class="stroke-controls">'+iconButton('vocab-play','play',playing?L.replay:L.play,'tool-icon play-icon')+iconButton('vocab-reset','reset',L.reset,'tool-icon')+'</div>':'')+'</div>'+
  (mode==='order'?(playing?animation(paths):'')+'<div class="stroke-grid-tiles">'+paths.map((_,i)=>'<div class="stroke-tile"><span class="stroke-index">'+(i+1)+'</span>'+diagram(paths,i)+'</div>').join('')+'</div>':renderPad(paths)):'<p class="muted">'+text('No stroke data for this character.','இந்த எழுத்துக்கான கோட்டுத் தரவு இல்லை.')+'</p>')+
  '</div><div class="vocab-source"><a href="https://jisho.org/search/'+encodeURIComponent(r.jp)+'" target="_blank" rel="noopener">Jisho.org</a><span>·</span><a href="https://kanjivg.tagaini.net/" target="_blank" rel="noopener">KanjiVG</a><span>·</span><a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a></div></section>';
 }
 function count(){const el=document.querySelector('#writingCount');if(el)el.textContent=text('Your strokes: ','நீங்கள் எழுதிய கோடுகள்: ')+(ink[drawingKey()]||[]).length+' / '+(STROKES[char]||[]).length}
 function point(e){
  const r=pad.getBoundingClientRect();if(!r.width||!r.height)return [0,0];return [Math.max(0,Math.min(109,(e.clientX-r.left)*109/r.width)),Math.max(0,Math.min(109,(e.clientY-r.top)*109/r.height))];
 }
 function finish(e){
  if(!active||e.pointerId!==active.id)return;
  const list=ink[drawingKey()]||(ink[drawingKey()]=[]);list.push(active.points);
  active=null;count();
 }
 function bind(){
  pad=document.querySelector('#writingPad');active=null;if(!pad)return;
  pad.addEventListener('pointerdown',e=>{if(active||e.button>0)return;e.preventDefault();pad.setPointerCapture?.(e.pointerId);const points=[point(e)],el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('class','handwritten-stroke');el.setAttribute('d',pointsToD(points));pad.querySelector('#writingInk').appendChild(el);active={id:e.pointerId,points,el}});
  pad.addEventListener('pointermove',e=>{if(!active||active.id!==e.pointerId)return;e.preventDefault();const events=e.getCoalescedEvents?.()||[e];for(const sample of events){const p=point(sample),last=active.points.at(-1);if(Math.hypot(p[0]-last[0],p[1]-last[1])>.25)active.points.push(p)}active.el.setAttribute('d',pointsToD(active.points))});
  pad.addEventListener('pointerup',finish);pad.addEventListener('pointercancel',finish);pad.addEventListener('lostpointercapture',finish);
 }
 function handle(action,value){
  const r=byId(current);if(!r)return;
  if(action==='vocab-char'){const c=r.chars[Number(value)];if(c){char=c;playing=false;active=null;render()}}
  else if(action==='vocab-mode'&&['order','trace','write'].includes(value)){mode=value;playing=false;active=null;render()}
  else if(action==='vocab-play'){if(mode!=='order')return;playing=true;render()}
  else if(action==='vocab-reset'){playing=false;render()}
  else if(action==='vocab-undo'){(ink[drawingKey()]||[]).pop();render()}
  else if(action==='vocab-clear'){ink[drawingKey()]=[];render()}
 }
 return {records,byId,byWord,open,preview,detail,bind,handle};
})();
