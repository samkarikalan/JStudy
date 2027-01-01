'use strict';
// Japanese conjugation rules using explicit dictionary POS codes; no guessing from る alone.
const VerbForms=(()=>{
 const labels={
 dictionary:['Dictionary','அகராதி வடிவம்'],stem:['Masu stem','ます அடிப்படை'],polite:['Polite','மரியாதை வடிவம்'],negative:['Negative','எதிர்மறை'],politeNegative:['Polite negative','மரியாதை எதிர்மறை'],past:['Past','இறந்தகாலம்'],politePast:['Polite past','மரியாதை இறந்தகாலம்'],pastNegative:['Past negative','இறந்தகால எதிர்மறை'],politePastNegative:['Polite past negative','மரியாதை இறந்தகால எதிர்மறை'],te:['Te-form','て வடிவம்'],negativeTe:['Negative te-form','எதிர்மறை て வடிவம்'],conditional:['Conditional (ば)','நிபந்தனை (ば)'],tara:['Conditional (たら)','நிபந்தனை (たら)'],volitional:['Volitional','விருப்ப வடிவம்'],imperative:['Imperative (direct)','கட்டளை வடிவம்'],potential:['Potential','திறன் வடிவம்'],passive:['Passive','செயப்பாட்டு வடிவம்'],causative:['Causative','செய்வித்தல்'],causativePassive:['Causative-passive','செய்வித்தல் செயப்பாட்டு'],desire:['Desire (たい)','விருப்பம் (たい)']
 };
 // [dictionary ending, a-row, i-row, e-row, o-row, past, te]
 const godan={v5u:['う','わ','い','え','お','った','って'],v5k:['く','か','き','け','こ','いた','いて'],v5g:['ぐ','が','ぎ','げ','ご','いだ','いで'],v5s:['す','さ','し','せ','そ','した','して'],v5t:['つ','た','ち','て','と','った','って'],v5n:['ぬ','な','に','ね','の','んだ','んで'],v5b:['ぶ','ば','び','べ','ぼ','んだ','んで'],v5m:['む','ま','み','め','も','んだ','んで'],v5r:['る','ら','り','れ','ろ','った','って'],'v5k-s':['く','か','き','け','こ','った','って'],'v5u-s':['う','わ','い','え','お','うた','うて']};
 const starterTags={'読む':'v5m; vt','行く':'v5k-s; vi','食べる':'v1; vt','起きる':'v1; vi','かかる':'v5r; vi','築く':'v5k; vt','持ってくる':'vk; vt'};
 function build(r){
  if(!r||r.kanaOnly)return null;
  const pos=String(r.pos||starterTags[r.jp]||'').split(/\s*;\s*/);let jp=r.jp,reading=r.reading||'',group=0,note='',rows=[];
  let end='',stem='',readStem='';
  const trans=pos.includes('vt')&&pos.includes('vi')?'both':pos.includes('vt')?'transitive':pos.includes('vi')?'intransitive':'';
  const result=()=>({group,trans,note,rows,dictionary:jp});
  function direct(id,word,yomi,rule){rows.push({id,label:labels[id],jp:word,reading:yomi,rule})}
  function setup(suffix){if(!jp.endsWith(suffix))return false;end=suffix;stem=jp.slice(0,-suffix.length);readStem=reading.endsWith(suffix)?reading.slice(0,-suffix.length):null;return true}
  function add(id,suffix,rule=suffix){direct(id,stem+suffix,readStem===null?'':readStem+suffix,end+' → '+rule)}
  const dict=()=>direct('dictionary',jp,reading,'—');
  const tag=pos.find(t=>Object.hasOwn(godan,t));
  if(tag){
   const [u,a,i,e,o,past,te]=godan[tag];if(!setup(u))return null;group=1;dict();
   add('stem',i,i);add('polite',i+'ます',i+' + ます');add('negative',a+'ない',a+' + ない');add('politeNegative',i+'ません',i+' + ません');add('past',past,past);add('politePast',i+'ました',i+' + ました');add('pastNegative',a+'なかった',a+' + なかった');add('politePastNegative',i+'ませんでした',i+' + ませんでした');add('te',te,te);add('negativeTe',a+'なくて',a+' + なくて');add('conditional',e+'ば',e+' + ば');add('tara',past+'ら',past+' + ら');add('volitional',o+'う',o+' + う');add('imperative',e,e);add('potential',e+'る',e+' + る');add('passive',a+'れる',a+' + れる');add('causative',a+'せる',a+' + せる');add('causativePassive',a+'せられる',a+' + せられる');add('desire',i+'たい',i+' + たい');
   if(tag==='v5k-s')note='iku';if(tag==='v5u-s')note='uException';
   return result();
  }
  if(pos.includes('v1')||pos.includes('v1-s')){
   if(!setup('る'))return null;group=2;dict();add('stem','','∅');
   // Group 2 drops the final る. The replacement itself is shown in each rule.
   for(const [id,suffix] of [['polite','ます'],['negative','ない'],['politeNegative','ません'],['past','た'],['politePast','ました'],['pastNegative','なかった'],['politePastNegative','ませんでした'],['te','て'],['negativeTe','なくて'],['conditional','れば'],['tara','たら'],['volitional','よう']])add(id,suffix);
   add('imperative',pos.includes('v1-s')?'':'ろ',pos.includes('v1-s')?'∅':'ろ');
   if(!pos.includes('v1-s'))add('potential','られる');
   add('passive','られる');add('causative','させる');add('causativePassive','させられる');add('desire','たい');
   if(pos.includes('v1-s'))note='kureru';return result();
  }
  // Ordinary suru verbs, including nouns explicitly tagged as taking する.
  if(pos.includes('vs')||pos.includes('vs-i')||pos.includes('vs-s')){
   if(!jp.endsWith('する')){if(!pos.includes('vs'))return null;jp+='する';reading+='する'}
   if(!setup('する'))return null;group=3;dict();
   const special=pos.includes('vs-s');const unusual=pos.includes('vs-i')&&stem&&!pos.includes('vs');
   for(const [id,suffix] of [['stem','し'],['polite','します'],['negative',special?'さない':'しない'],['politeNegative','しません'],['past','した'],['politePast','しました'],['pastNegative',special?'さなかった':'しなかった'],['politePastNegative','しませんでした'],['te','して'],['negativeTe',special?'さなくて':'しなくて'],['conditional','すれば'],['tara','したら'],['volitional','しよう'],['imperative','しろ']])if(!special||!['negative','pastNegative','negativeTe','imperative','volitional'].includes(id))add(id,suffix);
   // Special suru compounds vary by verb; omit unverified derived forms rather than guess.
   if(!special){if(!unusual)add('potential','できる');add('passive','される');add('causative','させる');add('causativePassive','させられる');add('desire','したい')}if(special||unusual)note='special';
   return result();
  }
  if(pos.includes('vk')){
   const kanji=jp.endsWith('来る'),ending=kanji?'来る':'くる';
   if(!jp.endsWith(ending))return null;
   group=3;dict();const prefix=jp.slice(0,-2),rp=reading.endsWith('くる')?reading.slice(0,-2):null;
   for(const [id,k,h] of [['stem','来','き'],['polite','来ます','きます'],['negative','来ない','こない'],['politeNegative','来ません','きません'],['past','来た','きた'],['politePast','来ました','きました'],['pastNegative','来なかった','こなかった'],['politePastNegative','来ませんでした','きませんでした'],['te','来て','きて'],['negativeTe','来なくて','こなくて'],['conditional','来れば','くれば'],['tara','来たら','きたら'],['volitional','来よう','こよう'],['imperative','来い','こい'],['potential','来られる','こられる'],['passive','来られる','こられる'],['causative','来させる','こさせる'],['causativePassive','来させられる','こさせられる'],['desire','来たい','きたい']])direct(id,prefix+(kanji?k:h),rp===null?'':rp+h,'くる → '+h);
   note='kuru';return result();
  }
  // ある: irregular negative; potential/passive/causative are not normally used.
  if(pos.includes('v5r-i')&&jp==='ある'){
   group=1;dict();
   for(const [id,f] of [['stem','あり'],['polite','あります'],['negative','ない'],['politeNegative','ありません'],['past','あった'],['politePast','ありました'],['pastNegative','なかった'],['politePastNegative','ありませんでした'],['te','あって'],['negativeTe','なくて'],['conditional','あれば'],['tara','あったら'],['volitional','あろう']])direct(id,f,f,'ある → '+f);
   note='aru';return result();
  }
  if(pos.includes('v5aru')&&setup('る')){
   group=1;dict();for(const [id,suffix] of [['stem','い'],['polite','います'],['negative','らない'],['politeNegative','いません'],['past','った'],['politePast','いました'],['pastNegative','らなかった'],['politePastNegative','いませんでした'],['te','って'],['negativeTe','らなくて'],['conditional','れば'],['tara','ったら'],['volitional','ろう']])add(id,suffix);
   note='honorific';return result();
  }
  if(pos.includes('vz'))return {group:3,trans,note:'unsupported',rows:[],dictionary:jp};
  return null;
 }
 return {build};
})();
