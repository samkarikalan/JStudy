'use strict';
// Original graded reading practice. 【word|reading】 renders optional furigana.
const readingPassages=[
{id:'morning',level:'Beginner',title:'My morning',jp:'わたしの朝',type:'Daily life',minutes:5,
text:'わたしは【毎朝|まいあさ】六時半に【起|お】きます。七時にパンを食べて、【牛乳|ぎゅうにゅう】を【飲|の】みます。八時に【学校|がっこう】へ行きます。【学校|がっこう】まで【電車|でんしゃ】で二十分かかります。',
translation:'I get up at 6:30 every morning. At seven I eat bread and drink milk. At eight I go to school. It takes twenty minutes by train to get to school.',
words:[['毎朝','まいあさ','every morning'],['起きる','おきる','to get up'],['牛乳','ぎゅうにゅう','milk'],['電車','でんしゃ','train'],['かかる','かかる','to take (time)']],
questions:[
['何時に起きますか。',['六時半','七時','八時'],0,'六時半に起きます means “I get up at 6:30.”'],
['朝、何を飲みますか。',['水','牛乳','お茶'],1,'The passage says 牛乳を飲みます (drink milk).'],
['学校まで何分かかりますか。',['十分','三十分','二十分'],2,'二十分 means twenty minutes.']]},
{id:'friend',level:'Beginner',title:'My friend',jp:'友だち',type:'Personal profile',minutes:5,
text:'わたしの【友|とも】だちはミカさんです。ミカさんは十六【歳|さい】です。【音楽|おんがく】が【好|す】きで、ピアノをひきます。【土曜日|どようび】はよく【図書館|としょかん】へ行きます。【日曜日|にちようび】は【家族|かぞく】と【公園|こうえん】を【散歩|さんぽ】します。',
translation:'My friend is Mika. She is sixteen years old. She likes music and plays the piano. She often goes to the library on Saturdays. On Sundays she takes a walk in the park with her family.',
words:[['友だち','ともだち','friend'],['歳','さい','years old'],['音楽','おんがく','music'],['図書館','としょかん','library'],['散歩','さんぽ','a walk']],
questions:[
['ミカさんは何歳ですか。',['十五歳','十七歳','十六歳'],2,'十六歳 means 16 years old.'],
['ミカさんは何が好きですか。',['音楽','料理','スポーツ'],0,'音楽が好きです means she likes music.'],
['日曜日はだれと散歩しますか。',['友だち','家族','先生'],1,'家族と means with her family.']]},
{id:'cafe',level:'Beginner',title:'At the café',jp:'カフェのメニュー',type:'Menu',minutes:6,
text:'【桜|さくら】カフェ\n\nコーヒー　300【円|えん】\n紅茶（こうちゃ）　350円\nケーキ　450円\nサンドイッチ　500円\n\n【営業時間|えいぎょうじかん】：【午前|ごぜん】十時〜【午後|ごご】六時\n【定休日|ていきゅうび】：【月曜日|げつようび】\nケーキとコーヒーのセットは700円です。',
translation:'Sakura Café. Coffee ¥300, tea ¥350, cake ¥450, sandwich ¥500. Open 10 a.m.–6 p.m. Closed on Mondays. A cake and coffee set costs ¥700.',
words:[['円','えん','yen'],['営業時間','えいぎょうじかん','opening hours'],['定休日','ていきゅうび','regular closing day'],['午前','ごぜん','a.m.'],['午後','ごご','p.m.']],
questions:[
['コーヒーはいくらですか。',['350円','300円','450円'],1,'The menu lists coffee at 300 yen.'],
['何曜日が休みですか。',['月曜日','土曜日','日曜日'],0,'定休日：月曜日 indicates Monday is the regular closing day.'],
['ケーキとコーヒーのセットはいくらですか。',['750円','500円','700円'],2,'The last line lists the set price as 700 yen.']]},
{id:'badminton',level:'Beginner',title:'Badminton invitation',jp:'バドミントンのおさそい',type:'Message',minutes:6,
text:'ケンさんへ\n\n【土曜日|どようび】にバドミントンをしませんか。【午後|ごご】二時から四時までです。【場所|ばしょ】は【駅|えき】の【近く|ちかく】の【体育館|たいいくかん】です。ラケットと水を【持|も】ってきてください。【雨|あめ】でも【練習|れんしゅう】があります。\n\nユキ',
translation:'Dear Ken, Would you like to play badminton on Saturday? It is from 2 to 4 p.m. The place is the gym near the station. Please bring a racket and water. Practice will take place even if it rains. Yuki.',
words:[['体育館','たいいくかん','gymnasium'],['場所','ばしょ','place'],['持ってくる','もってくる','to bring'],['練習','れんしゅう','practice'],['雨でも','あめでも','even if it rains']],
questions:[
['練習は何時からですか。',['午前二時','午後四時','午後二時'],2,'午後二時から marks the start at 2 p.m.'],
['何を持っていきますか。',['ラケットと水','本とノート','お金と弁当'],0,'ラケットと水を持ってきてください asks the recipient to bring a racket and water.'],
['雨のときはどうしますか。',['中止します','練習があります','駅に行きません'],1,'雨でも means even if it rains, so practice still takes place.']]},
{id:'station',level:'Elementary',title:'Finding the right bus',jp:'バスの案内',type:'Public notice',minutes:8,
text:'【駅前|えきまえ】から【市立博物館|しりつはくぶつかん】へ行く方へ\n\n博物館へは三番のバスに【乗|の】ってください。【平日|へいじつ】は二十分ごとに【運行|うんこう】していますが、【日曜日|にちようび】は三十分ごとです。【運賃|うんちん】は【大人|おとな】二百円、【子ども|こども】百円です。博物館前で【降|お】りてください。なお、今週の【土曜日|どようび】は【道路工事|どうろこうじ】のため、バスが【遅|おく】れることがあります。',
translation:'For people going from the station to the municipal museum: take bus number 3. It runs every 20 minutes on weekdays and every 30 minutes on Sundays. The fare is ¥200 for adults and ¥100 for children. Get off at the Museum stop. This Saturday, buses may be delayed due to roadworks.',
words:[['市立博物館','しりつはくぶつかん','municipal museum'],['平日','へいじつ','weekday'],['運行','うんこう','service operation'],['運賃','うんちん','fare'],['道路工事','どうろこうじ','roadworks']],
questions:[
['日曜日、バスはどのくらいの間隔で来ますか。',['二十分ごと','三十分ごと','一時間ごと'],1,'日曜日は三十分ごとです gives the Sunday interval.'],
['大人一人と子ども一人の運賃はいくらですか。',['三百円','二百円','四百円'],0,'The adult fare is ¥200 and the child fare is ¥100, totaling ¥300.'],
['今週の土曜日に注意することは何ですか。',['博物館が閉まる','三番のバスがなくなる','バスが遅れる可能性がある'],2,'道路工事のため、バスが遅れることがあります explains possible delays due to roadworks.']]},
{id:'library',level:'Elementary',title:'School library rules',jp:'図書館の利用',type:'Notice',minutes:8,
text:'【図書館|としょかん】では【一人|ひとり】三【冊|さつ】まで本を【借|か】りることができます。【貸出期間|かしだしきかん】は【二週間|にしゅうかん】です。【返却日|へんきゃくび】までに本を返せない【場合|ばあい】は、カウンターで【延長|えんちょう】の手続きをしてください。ただし、ほかの人が【予約|よやく】している本は延長できません。【図書館|としょかん】の中では【飲食|いんしょく】をしないでください。',
translation:'At the library, each person may borrow up to three books for two weeks. If you cannot return a book by the due date, request an extension at the counter. However, books reserved by someone else cannot be renewed. Please do not eat or drink inside the library.',
words:[['貸出期間','かしだしきかん','loan period'],['返却日','へんきゃくび','return date'],['延長','えんちょう','extension'],['手続き','てつづき','procedure'],['予約','よやく','reservation']],
questions:[
['一人何冊まで借りられますか。',['二冊','四冊','三冊'],2,'一人三冊まで means a maximum of three books per person.'],
['延長できないのはどんな本ですか。',['ほかの人が予約している本','二週間前に借りた本','カウンターにある本'],0,'ただし introduces the exception: reserved books cannot be extended.'],
['図書館の中でしてはいけないことは何ですか。',['本を読むこと','飲食すること','本を予約すること'],1,'飲食をしないでください specifically prohibits eating and drinking.']]},
{id:'weekend',level:'Elementary',title:'A change of plans',jp:'週末の予定',type:'Email',minutes:8,
text:'アヤさん、こんにちは。\n\n今度の【日曜日|にちようび】、一緒に【動物園|どうぶつえん】へ行く【予定|よてい】でしたね。でも、【天気予報|てんきよほう】によると一日中【雨|あめ】が降るそうです。そこで、【駅|えき】前の【美術館|びじゅつかん】に行くのはどうでしょうか。【学生|がくせい】は【入場料|にゅうじょうりょう】が【半額|はんがく】になるので、【学生証|がくせいしょう】を忘れないでください。【集合時間|しゅうごうじかん】は【予定|よてい】どおり【午前|ごぜん】十一時にしましょう。\n\nリナ',
translation:'Hello Aya. We were planning to go to the zoo together this Sunday. But according to the weather forecast, it will rain all day. So why not go to the art museum near the station instead? Students get half-price admission, so please remember your student ID. Let us keep the planned meeting time at 11 a.m. Rina.',
words:[['予定','よてい','plan'],['天気予報','てんきよほう','weather forecast'],['美術館','びじゅつかん','art museum'],['半額','はんがく','half price'],['集合時間','しゅうごうじかん','meeting time']],
questions:[
['なぜ動物園に行く予定を変えますか。',['雨が降りそうだから','美術館が無料だから','動物園が遠いから'],0,'The forecast predicts rain all day, motivating the new indoor plan.'],
['学生証を持っていく理由は何ですか。',['予約するため','入場料が半額になるから','駅で必要だから'],1,'学生は入場料が半額になる means student admission is half price.'],
['集合時間はどうなりますか。',['午後十一時になる','変更する','変更しない'],2,'予定どおり means as planned, so 11 a.m. remains unchanged.']]},
{id:'festival',level:'Elementary',title:'Community festival',jp:'地域のお祭り',type:'Event announcement',minutes:9,
text:'今年の【地域|ちいき】のお祭りは、七月二十日に【開催|かいさい】されます。【会場|かいじょう】の公園には、【地元|じもと】の店が【食べ物|たべもの】や【飲み物|のみもの】を【販売|はんばい】する【予定|よてい】です。【午後|ごご】三時から【子ども|こども】向けのゲームがあり、【午後|ごご】五時からは【太鼓|たいこ】の【演奏|えんそう】が行われます。【参加|さんか】は【無料|むりょう】ですが、【飲食|いんしょく】物は【有料|ゆうりょう】です。車で来ると【駐車場|ちゅうしゃじょう】が足りない【場合|ばあい】があるので、できるだけ【公共交通機関|こうきょうこうつうきかん】を利用してください。',
translation:'This year the community festival will be held on July 20. Local shops plan to sell food and drinks at the park venue. Games for children start at 3 p.m., and a taiko performance begins at 5 p.m. Participation is free, but food and drinks cost money. Parking may be insufficient, so please use public transport if possible.',
words:[['地域','ちいき','community / area'],['開催','かいさい','holding an event'],['演奏','えんそう','musical performance'],['有料','ゆうりょう','paid / chargeable'],['公共交通機関','こうきょうこうつうきかん','public transport']],
questions:[
['太鼓の演奏はいつ始まりますか。',['午後三時','午前五時','午後五時'],2,'午後五時からは太鼓の演奏 gives the performance start time.'],
['無料なのは何ですか。',['食べ物','参加すること','飲み物'],1,'参加は無料ですが、飲食物は有料です contrasts free participation with paid refreshments.'],
['公共交通機関をすすめる理由は何ですか。',['駐車場が足りないかもしれないから','会場が駅の中だから','車は禁止されているから'],0,'The notice says parking may be insufficient, not that cars are forbidden.']]},
{id:'environment',level:'Intermediate',title:'Reducing waste at school',jp:'学校のごみを減らす',type:'IB theme · Sharing the planet',minutes:12,
text:'私の【学校|がっこう】では、毎日たくさんのごみが出ています。以前は昼食の後に【使い捨て|つかいすて】の【容器|ようき】を捨てる生徒が多かったのですが、最近、【生徒会|せいとかい】は【水筒|すいとう】や【弁当箱|べんとうばこ】を【持参|じさん】する【活動|かつどう】を始めました。最初は面倒だと感じる生徒もいました。しかし、一か月後にごみの量を調べたところ、【活動|かつどう】を始める前より少なくなっていました。\n\nごみを減らすためには、【一人|ひとり】【一人|ひとり】の【努力|どりょく】だけでなく、【学校|がっこう】が続けやすい【仕組|しく】みを作ることも必要です。例えば、水を【補給|ほきゅう】できる場所を増やせば、【水筒|すいとう】を使う生徒がさらに増えるかもしれません。小さな行動でも、多くの人が続ければ、大きな【変化|へんか】につながると思います。',
translation:'My school produces a lot of waste every day. Previously, many students threw away disposable containers after lunch, but recently the student council started a campaign to bring reusable bottles and lunchboxes. At first some students found it troublesome. However, when the amount of rubbish was checked a month later, it was lower than before the campaign. Reducing waste requires not only individual effort but also systems that make it easy for students to keep going. For example, more water refill stations might encourage more students to use bottles. I think small actions can lead to big changes when many people continue them.',
words:[['使い捨て','つかいすて','disposable'],['持参','じさん','bringing something'],['生徒会','せいとかい','student council'],['仕組み','しくみ','system / mechanism'],['補給','ほきゅう','replenishment']],
questions:[
['生徒会はどんな活動を始めましたか。',['水筒や弁当箱の持参をすすめる活動','昼食を食べない活動','容器をもっと使う活動'],0,'The first paragraph explicitly describes bringing water bottles and lunchboxes.'],
['一か月後、ごみの量はどうなりましたか。',['変わらなかった','減った','増えた'],1,'前より少なくなっていました means there was less waste than before.'],
['筆者が最も伝えたいことは何ですか。',['環境問題は学校だけの責任だ','一人で行動しても意味がない','個人の努力と続けやすい仕組みの両方が大切だ'],2,'The final paragraph uses だけでなく…も to emphasize both personal effort and supportive systems.']]},
{id:'technology',level:'Intermediate',title:'Smartphones in the classroom',jp:'授業とスマートフォン',type:'IB theme · Human ingenuity',minutes:12,
text:'スマートフォンは【学習|がくしゅう】に役立つ道具です。分からない言葉をすぐに調べたり、写真で【実験|じっけん】の【記録|きろく】を残したりすることができます。一方で、【授業中|じゅぎょうちゅう】に【関係|かんけい】のない動画を見たり、メッセージを送ったりすると、【集中力|しゅうちゅうりょく】が【低下|ていか】するおそれがあります。\n\nある【学校|がっこう】では、スマートフォンを【全面的|ぜんめんてき】に【禁止|きんし】するのではなく、先生の【指示|しじ】があるときだけ使えるようにしました。生徒は必要な場面で便利な【機能|きのう】を利用しながら、普段は【端末|たんまつ】をしまいます。私は、【技術|ぎじゅつ】を使うこと自体よりも、【目的|もくてき】に合わせて【適切|てきせつ】に使う方法を学ぶことが重要だと考えます。',
translation:'Smartphones are useful learning tools. Students can look up unfamiliar words and photograph experiments to record them. On the other hand, watching unrelated videos or sending messages in class may reduce concentration. One school did not ban smartphones completely, but instead allowed their use only when teachers instructed students to use them. Students use convenient functions when necessary and otherwise put their devices away. I believe learning to use technology appropriately for a purpose matters more than simply using it.',
words:[['実験','じっけん','experiment'],['集中力','しゅうちゅうりょく','concentration'],['全面的','ぜんめんてき','complete / comprehensive'],['端末','たんまつ','device'],['適切','てきせつ','appropriate']],
questions:[
['スマートフォンを学習に使う利点は何ですか。',['授業中に動画を見ること','知らない言葉をすぐ調べられること','先生の指示が必要なくなること'],1,'The first paragraph cites looking up unfamiliar words immediately as a benefit.'],
['ある学校はどのような規則を作りましたか。',['スマートフォンを完全に禁止した','いつでも自由に使えるようにした','先生の指示があるときだけ使えるようにした'],2,'全面禁止ではなく、先生の指示があるときだけ is the school’s chosen rule.'],
['筆者の意見に最も近いものは何ですか。',['目的に合った使い方を学ぶことが大切だ','技術を使うほど必ず成績が上がる','学校には技術が必要ない'],0,'The final sentence directly emphasizes appropriate use based on purpose.']]},
{id:'volunteer',level:'Intermediate',title:'A volunteer experience',jp:'ボランティアの経験',type:'IB theme · Social organization',minutes:12,
text:'先月、私は地域の【清掃|せいそう】【活動|かつどう】に初めて【参加|さんか】しました。【参加|さんか】する前は、ごみを拾うだけの【単純|たんじゅん】な【活動|かつどう】だと思っていました。ところが、【活動|かつどう】中に【近所|きんじょ】の人と話をして、どの場所にごみが集まりやすいのか、なぜその場所が汚れやすいのかを知ることができました。【地元|じもと】の人々が長い間、地域の【環境|かんきょう】を守るために【努力|どりょく】していることも分かりました。\n\n【活動|かつどう】が終わった後、私は自分の町を以前より【身近|みぢか】に感じるようになりました。ボランティアは誰かを助けるだけではなく、自分自身が新しい【視点|してん】を得る機会でもあると感じています。',
translation:'Last month I joined a local cleanup for the first time. Before participating, I thought it was simply a matter of picking up rubbish. Yet, during the activity, I talked with neighbors and learned where rubbish tends to gather and why those places easily get dirty. I also discovered that local people have been working to protect the environment for a long time. After the event, I felt closer to my town than before. I feel that volunteering is not only about helping others but also an opportunity to gain new perspectives myself.',
words:[['清掃','せいそう','cleaning'],['単純','たんじゅん','simple'],['近所','きんじょ','neighborhood'],['身近','みぢか','close / familiar'],['視点','してん','perspective']],
questions:[
['参加する前、筆者は活動をどう考えていましたか。',['難しい研究だと思っていた','地域の人と話す会だと思っていた','ごみを拾うだけだと思っていた'],2,'The opening says the writer initially regarded the activity as simply picking up rubbish.'],
['活動中に筆者は何を学びましたか。',['ごみが集まる場所や理由','外国語の勉強方法','仕事の探し方'],0,'The conversations revealed where rubbish gathers and why.'],
['活動後、筆者の気持ちはどう変わりましたか。',['自分の町が嫌いになった','自分の町をより身近に感じた','ボランティアに価値がないと思った'],1,'The second paragraph explicitly describes feeling closer to the town.']]},
{id:'exchange',level:'Intermediate',title:'Learning through cultural exchange',jp:'文化交流から学んだこと',type:'IB theme · Identities & experiences',minutes:13,
text:'今年、私の【学校|がっこう】に海外からの【交換留学生|こうかんりゅうがくせい】が来ました。最初、私は【相手|あいて】の国の【文化|ぶんか】についてほとんど知りませんでした。昼休みに一緒に食事をすると、【食べ物|たべもの】の好みや【学校|がっこう】生活には【違い|ちがい】がある一方で、音楽やスポーツなど【共通|きょうつう】する【趣味|しゅみ】も多いことに気づきました。\n\n以前は、【文化|ぶんか】の【違い|ちがい】を【意識|いしき】すると、何を話せばよいか分からなくなることがありました。しかし、【相手|あいて】に【質問|しつもん】し、自分の考えも伝えることで、お互いを少しずつ【理解|りかい】できるようになりました。【文化|ぶんか】【交流|こうりゅう】とは、【違い|ちがい】をなくすことではなく、【違い|ちがい】を【尊重|そんちょう】しながら【関係|かんけい】を【築く|きずく】ことだと思います。',
translation:'This year an exchange student from overseas came to my school. At first I knew almost nothing about the culture of the student’s country. When we ate together at lunch, I realized that although there were differences in food preferences and school life, we shared many interests, such as music and sports. Previously, when aware of cultural differences, I sometimes did not know what to talk about. But by asking questions and sharing my ideas, we gradually came to understand each other. I think cultural exchange is not about eliminating differences but about building relationships while respecting them.',
words:[['交換留学生','こうかんりゅうがくせい','exchange student'],['一方で','いっぽうで','while / on the other hand'],['共通','きょうつう','shared / common'],['尊重','そんちょう','respect'],['築く','きずく','to build']],
questions:[
['昼休みの交流で筆者は何に気づきましたか。',['文化の違いしかなかった','違いも共通する趣味もあった','食事の好みは全く同じだった'],1,'The phrase 違いがある一方で…共通する趣味も多い identifies both differences and similarities.'],
['筆者はどうやって相手を理解するようになりましたか。',['質問したり考えを伝えたりして','相手と話さないようにして','同じ趣味だけを選んで'],0,'質問し、自分の考えも伝えることで explains how mutual understanding grew.'],
['筆者が考える文化交流とは何ですか。',['すべての人が同じ文化になること','文化の違いを避けること','違いを尊重しながら関係を築くこと'],2,'The final sentence states that respect, not eliminating differences, is central to exchange.']]}
];

// GitHub-hosted, append-only reading packs. The manifest is refreshed on every More click.
const ReadingLibrary=(()=>{
 const packs=new Map(),records=new Map(),status=new Map(),levels=['N5','N4','N3','N2','N1'];
 const pathPattern=/^reading-n[1-5]-[a-z0-9-]+\.json$/,idPattern=/^rp-N[1-5]-[a-z0-9-]+$/;
 const text=x=>typeof x==='string'&&x.length>0&&x.length<=16000;
 function valid(path,rows){
  return pathPattern.test(path)&&Array.isArray(rows)&&rows.length>0&&rows.length<=50&&new Set(rows.map(p=>p?.id)).size===rows.length&&rows.every(p=>p&&idPattern.test(p.id)&&p.id.startsWith('rp-'+p.level+'-')&&path.startsWith('reading-'+p.level.toLowerCase()+'-')&&levels.includes(p.level)&&['title','titleTa','jp','type','text','translation','translationTa'].every(k=>text(p[k]))&&Number.isFinite(p.minutes)&&p.minutes>0&&p.minutes<=60&&Array.isArray(p.words)&&p.words.every(w=>Array.isArray(w)&&w.length===4&&w.every(text))&&Array.isArray(p.questions)&&p.questions.length>0&&p.questions.length<=10&&p.questions.every(q=>q&&text(q.jp)&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=5&&q.options.every(text)&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&text(q.en)&&text(q.ta)&&text(q.questionTa)));
 }
 function ingest(path,rows){if(!valid(path,rows))return false;packs.set(path,true);for(const p of rows)if(!records.has(p.id))records.set(p.id,p);return true}
 let hydration;
 function hydrate(){if(!hydration)hydration=JLPTDatabase.getReadingPacks().then(saved=>{for(const p of saved)ingest(p.path,p.rows)}).catch(()=>{});return hydration}
 function localized(p){const ta=JLanguage.isTamil(),types={'Daily life':'அன்றாட வாழ்க்கை',Notice:'அறிவிப்பு',Information:'தகவல்',Essay:'கட்டுரை',Argument:'வாதம்',Schedule:'அட்டவணை',Email:'மின்னஞ்சல்',Workplace:'பணியிடம்'};return {...p,title:ta?p.titleTa:p.title,type:ta?(types[p.type]||p.type):p.type,translation:ta?p.translationTa:p.translation,words:p.words.map(w=>[w[0],w[1],ta?w[3]:w[2]]),questions:p.questions.map(q=>[q.jp,q.options,q.answer,ta?q.ta:q.en,ta?q.questionTa:''])}}
 function all(){return [...records.values()].map(localized)}
 function getStatus(level){return status.get(level)||'idle'}
 async function more(level){
  if(getStatus(level)==='loading')return;
  status.set(level,'loading');
  const update=()=>{if(typeof page!=='undefined'&&['reading','dashboard','progress'].includes(page)&&(scope===level||scope==='all'||level==='all'))render()};
  update();
  try{
   await hydrate();
   const r=await fetch('./data/reading-index.json',{cache:'no-cache'});if(!r.ok)throw Error('Reading index unavailable');
   const index=await r.json();if(index.schema!==1||!Array.isArray(index.packs)||index.packs.length>10000||index.packs.some(p=>!p||!levels.includes(p.level)||!pathPattern.test(p.path)||!p.path.startsWith('reading-'+p.level.toLowerCase()+'-')))throw Error('Invalid reading index');
   const candidates=index.packs.filter(p=>(level==='all'||p.level===level)&&!packs.has(p.path));
   if(!candidates.length){status.set(level,'complete');return}
   const path=candidates[0].path,res=await fetch('./data/'+path);if(!res.ok)throw Error('Reading pack unavailable');
   const rows=await res.json();if(!valid(path,rows))throw Error('Invalid reading pack');
   const saved=await JLPTDatabase.putReadingPack(path,rows);
   ingest(path,rows);status.set(level,saved?'added':'added-session');
  }catch(e){console.warn('Reading load failed',e);status.set(level,'error')}
  finally{update()}
 }
 return {hydrate,all,more,getStatus,idPattern};
})();

// Word colors are based on verified vocabulary tags and known surface forms.
// Unknown or ambiguous words stay in the normal text color. Keep ruby markup intact.
const ReadingTypography=(()=>{
 const lex={"noun":"かさ りんご ケーキ コーヒー サンドイッチ スーパー バドミントン パン 一人 一度 一時 一緒 一部 世代 予報 予定 予約 交流 交通 仕事 仕組み 代金 以降 会 会場 会社 会話 会議 低下 体育館 作業 依存 価格 保存 個々 側面 働き 公園 内容 円 写真 出席 出来事 判断 利用 利用者 前提 努力 効果 動物園 区別 区域 単語 博物館 原文 原材料 参加 友 友だち 唯一 商品 商店街 問題 図書館 地域 場 場合 場所 増加 声 変化 変更 外部 天気予報 太鼓 姉 存在 学校 学生 学習 安心 定休日 実現 実績 実験 家 家族 容器 対応 尊重 導入 小学生 展示 市 希望 延長 強調 形 形式 役割 情報 意味 意図 意見 意識 成功 手段 手続き 技術 持参 指標 指示 改善 教室 散歩 数値 文化 文章 料理 料金 方法 有料 本 材料 来館者 桜 検討 構造 機会 機能 欠席 正解 歩 比較 水筒 活動 消費者 混雑 清掃 測定 準備 演奏 無料 牛乳 理解 環境 生活 産地 用意 留守 発言 登録 目的 相手 相談窓口 短縮 確保 確認 禁止 移動 紅茶 経験 結果 練習 美術館 習慣 翻訳 自転車 荷物 行 行為 表現 補給 要求 視点 解決 言語 記号 記憶 記録 訳 訳文 評価 説明 読み 読書 議題 販売 責任 資料 質 質問 趣味 距離 近く 近所 通勤 連絡 運賃 違い 選択 配達 重視 量 開催 間 関係 関心 際 集中 雨 電話 電車 青 音楽 食べ物 食品 飲み物 駅 駐車場","verb":"かかります かかる 乗って 乗ります 予約して 会います 会話できる 余った 作った 作る 使え 使える 使って 使わない 保存される 借りた 借りる 偏る 働け 働ける 写す 出かける 出て 分からない 分かりました 分ける 判断すれば 利用して 加えて 助ける 努力して 参加した 参加したい 参加しました 参加できます 合え 合える 合わせ 合わせて 向け 含まれる 増えた 増えて 増やす 増やせ 増やせば 変更します 失う 始まった 始めた 始めて 始めました 存在しない 学ぶ 安心できる 実現する 導入した 届ける 帰って 帰る 忘れない 応じた 応じる 思います 思って 思われる 感じて 感じない 成功させる 持って 持ってきて 持ってきます 持って行きます 捉える 捨てる 撮る 散歩します 整え 整える 書き出し 来ました 果たして 歩きます 歩く 残した 求める 決める 減らす 減る 理解できる 生じる 用いる 用意して 申し込む 申し込んだ 申し込んで 異なる 着け 着ける 知りません 知りませんでした 確かめる 確認する 確認できる 示さない 示した 示す 移動させている 空いて 築く 終わった 終わったら 終わって 経験した 続け 続ければ 繰り返す 考えます 考える 聞く 行う 行きます 補う 補給できる 要求される 見た 見る 見落とす 覚えて 覚えている 解決した 訳した 話して 話し合え 話し合える 話せ 話せば 認める 説明できる 読む 読め 読める 読書した 読書したい 調べた 調べれば 買います 買う 起きます 起きる 足りない 込んだ 込んで 返して 返せ 迫られる 送った 連絡します 過ごす 選ぶ 選べ 選べます 開きます 降りて 集まる 集中して 電話して 頼って 食べて 食べます 飲みます 飲む","adjective":"きれい 丁寧 丁寧な 不便 不自然 便利 便利な 共通 別 別な 単純 単純な 危険 同じ 多い 多かった 大人 大切 好き 好きで 妥当 妥当だ 安心で 容易 容易にする 少ない 必要 必要で 必要です 必要な 忠実 新しい 明るい 有利 有利だ 望ましい 楽しい 正確 特別 特別な 確か 自由 自由な 若い 複雑 複雑で 詳しい 豊か 豊かにする 身近 適切 重要 重要だ 重要な 長い 青い 静か 非効率 面倒だ","time":"あした きのう きょう 今日 今朝 前日 午前 午後 営業時間 土曜日 夜 平日 日曜日 明日 昨日 昼 時間 月曜日 朝 木曜日 本日 来週 毎日 毎月 毎朝 水曜日 火曜日 第一日曜日 終了時刻 貸出期間 返却日 通勤時間 週末 金曜日 開始時刻 集合時間"};
 const byFirst=new Map();
 const surfaceIndex=typeof READING_FORM_INDEX!=='undefined'?READING_FORM_INDEX:{dict:[],entries:{},overrides:{}};
 const fallback=new Map();
 function formRef(word,id){return surfaceIndex.overrides[id]?.[word]||surfaceIndex.entries[word]||fallback.get(id)?.get(word)}
 function record(word,id){const ref=formRef(word,id);if(!ref)return null;if(ref.record)return ref.record;
  const row=surfaceIndex.dict[ref[0]];if(!row)return null;
  const [jp,reading,en,pos,category]=row;
  const starter=typeof Vocabulary!=='undefined'?Vocabulary.byWord([jp,reading]):null;
  return {jp,reading,en,pos,category,ta:starter?.ta||'',external:true};
 }
 function prepare(p){
  // New reading packs also get forms for their vocabulary helper words, when
  // the dictionary has already been loaded. Do not guess POS from spelling.
  const rows=new Map();
  const candidates=typeof Vocabulary!=='undefined'&&typeof scope!=='undefined'?Vocabulary.categoryWords(scope):[];
  for(const [jp,yomi] of p.words){
   const matches=candidates.filter(r=>r.jp===jp&&r.reading===yomi&&r.pos);
   if(matches.length!==1)continue;
   const r=matches[0];
   for(const v of VerbForms.buildAll(r))for(const f of v.rows){if(f.id==='stem'||f.id==='noun'||f.jp.length<2)continue;const kind=v.kind==='verb'?'verb':'adjective';const existing=rows.get(f.jp);if(existing?.record&&existing.record.jp!==r.jp){rows.set(f.jp,{ambiguous:true});continue}if(!existing?.ambiguous)rows.set(f.jp,{record:r,kind})}
  }
  fallback.set(p.id,new Map([...rows].filter(([,r])=>!r.ambiguous)));
 }
 for(const [kind,words] of Object.entries(lex))for(const word of words.split(' ')){
  if(!byFirst.has(word[0]))byFirst.set(word[0],[]);
  byFirst.get(word[0]).push({word,kind});
 }
 for(const rows of byFirst.values())rows.sort((a,b)=>b.word.length-a.word.length);
 const han=c=>!!c&&/[\p{Script=Han}々]/u.test(c);
 const timed=/^(?:[〇零一二三四五六七八九十百千]+|[0-9０-９]+)(?:時間|時(?:半|(?:[一二三四五六七八九十]+|[0-9０-９]+)分)?|分間?|日間?|週間|か月|ヶ月|円|歳|人|個|つ|冊|本|回)/u;
 function markup(source,enabled,id='',interactive=false){
  // Map visible offsets back to the original string. An explicit furigana run
  // remains indivisible, so a color span never cuts through a ruby annotation.
  let text='',rawAt=[],boundaries=new Set(),rawPos=0;
  const ordinary=end=>{while(rawPos<end){rawAt[text.length]=rawPos;text+=source[rawPos++]}rawAt[text.length]=rawPos};
  for(const m of source.matchAll(/【([^|]+)\|([^】]+)】/g)){
   ordinary(m.index);boundaries.add(text.length);rawAt[text.length]=m.index;text+=m[1];rawPos=m.index+m[0].length;rawAt[text.length]=rawPos;boundaries.add(text.length);
  }
  ordinary(source.length);
  const render=(from,to)=>Furigana.annotated(source.slice(rawAt[from],rawAt[to]),enabled);
  let out='',start=0,i=0,lastMatch=-1;
  const formsByFirst=new Map();
  if(interactive){for(const word of new Set([...Object.keys(surfaceIndex.entries),...Object.keys(surfaceIndex.overrides[id]||{}),...(fallback.get(id)?.keys()||[])])){const ref=formRef(word,id);if(!ref)continue;const kind=ref.kind||ref[1];if(!formsByFirst.has(word[0]))formsByFirst.set(word[0],[]);formsByFirst.get(word[0]).push({word,kind,tappable:true})}}
  while(i<text.length){
   if(rawAt[i]===undefined){i++;continue}
   const time=text.slice(i).match(timed)?.[0];
   const options=[...(time?[{word:time,kind:'time'}]:[]),...(formsByFirst.get(text[i])||[]),...(byFirst.get(text[i])||[])].sort((a,b)=>b.word.length-a.word.length||(a.kind==='time'?-1:b.kind==='time'?1:0)||(Number(!!b.tappable)-Number(!!a.tappable)));
   const match=options.find(({word})=>{
    const end=i+word.length;
    if(!text.startsWith(word,i)||rawAt[end]===undefined)return false;
    // Do not color a partial unknown kanji compound.
    if(han(text[i-1])&&han(word[0])&&!boundaries.has(i)&&lastMatch!==i)return false;
    if(han(word.at(-1))&&han(text[end])&&!boundaries.has(end)&&!text.slice(end).match(timed))return false;
    return true;
   });
   if(!match){i++;continue}
   const end=i+match.word.length;
   const content=render(i,end),cls='reading-word reading-word--'+match.kind;
   out+=render(start,i)+(interactive&&match.tappable?'<button type="button" class="'+cls+' reading-word-link" data-action="reading-word:'+encodeURIComponent(match.word)+'" title="'+esc(local('Word forms & writing','சொல் வடிவங்களும் எழுத்துப் பயிற்சியும்'))+'" aria-label="'+esc(match.word+' · '+local('Forms and writing','வடிவங்களும் எழுத்தும்'))+'">'+content+'</button>':'<span class="'+cls+'">'+content+'</span>');
   start=end;i=end;lastMatch=end;
  }
  return out+render(start,text.length);
 }
 return {markup,prepare,record};
})();

const Reading=(()=>{
 let current='',choices=[],result=null;
 const levels=['N5','N4','N3','N2','N1'];
 const allPassages=()=>[...readingPassages,...ReadingLibrary.all()];
 const byId=id=>allPassages().find(p=>p.id===id);
 const plain=s=>s.replace(/【([^|]+)\|([^】]+)】/g,'$1');
 const annotated=s=>Furigana.annotated(s,state.furigana);
 const colored=(s,interactive=false)=>ReadingTypography.markup(s,state.furigana,current,interactive);
 const entries=()=>state.reading||{};
 const completed=()=>scopedPassages().filter(p=>entries()[p.id]).length;
 const record=p=>entries()[p.id];
 function snapshot(){return {current,choices:choices.slice(),result}}
 function restoreView(view){({current,choices,result}=view)}
 function start(id){const p=byId(id);if(!p)return;current=id;choices=Array(p.questions.length).fill(null);result=null}
 function list(){
  const passages=scopedPassages(),status=ReadingLibrary.getStatus(scope),title=local('Load more reading passages','மேலும் வாசிப்புப் பகுதிகளை ஏற்று');
  const msg={loading:local('Loading…','ஏற்றப்படுகிறது…'),added:local('New practice saved for offline use.','புதிய பயிற்சி இணையமின்றி பயன்படுத்த சேமிக்கப்பட்டது.'),'added-session':local('New practice loaded. Offline storage was unavailable.','புதிய பயிற்சி ஏற்றப்பட்டது. இணையமில்லா சேமிப்பு கிடைக்கவில்லை.'),complete:local('All available passages loaded. Tap + to check for new ones.','கிடைக்கும் பகுதிகள் அனைத்தும் ஏற்றப்பட்டன. புதியவற்றைத் தேட + அழுத்தவும்.'),error:local('Could not download more. Check your connection and try again.','மேலும் பதிவிறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும்.')};
  return '<section class="card reading-library-header"><div class="row"><div><h2>'+local('JStudy practice','JStudy பயிற்சி')+'</h2><span class="muted">'+completed()+' / '+passages.length+' '+local('completed','முடிந்தது')+'</span></div><button class="vocab-icon-btn tool-icon reading-more" data-action="reading-more" aria-label="'+esc(title)+'" title="'+esc(title)+'" '+(status==='loading'?'disabled':'')+'>'+JIcon('more')+'</button></div>'+bar(completed(),passages.length)+(msg[status]?'<p class="hint" role="status">'+esc(msg[status])+'</p>':'')+'</section><a class="reading-official card" href="https://www.jlpt.jp/e/samples/sampleindex.html" target="_blank" rel="noopener"><span class="module-icon blue">試</span><span class="module-text"><strong>'+local('Official JLPT practice papers','அதிகாரப்பூர்வ JLPT பயிற்சித் தாள்கள்')+'</strong><span>'+local('2012 & 2018 workbooks · official site','2012 & 2018 பயிற்சித் தொகுப்புகள் · அதிகாரப்பூர்வ தளம்')+'</span></span><span aria-hidden="true">↗</span></a>'+
  (passages.length?levels.filter(level=>passages.some(p=>(passageLevel[p.level]||p.level)===level)).map((level,i)=>'<h2 class="sectiontitle">'+level+'</h2><div class="module-list">'+passages.filter(p=>(passageLevel[p.level]||p.level)===level).map(p=>{const r=record(p);return card(r?'✓':'読',p.title,p.jp+' · '+p.type+' · '+p.minutes+' min'+(r?' · Best '+r.best+'/'+p.questions.length:''),'read:'+p.id,['','blue','violet','amber','violet'][i])}).join('')+'</div>').join(''):'<section class="card"><p class="muted">'+local('Tap + to download reading practice for this level.','இந்த நிலைக்கான வாசிப்புப் பயிற்சியைப் பதிவிறக்க + அழுத்தவும்.')+'</p></section>');
 }
 function display(id){const p=byId(id);if(!p)return list();if(current!==id)start(id);
 ReadingTypography.prepare(p);
 const tally=choices.filter(x=>x!==null).length, checked=result!==null;
 return '<section class="card reading-passage"><div class="row"><span class="tag">'+esc(passageLevel[p.level]||p.level)+'</span><span class="muted">'+p.minutes+' min · '+esc(p.type)+'</span></div><h2 class="reading-title jp" lang="ja">'+esc(p.jp)+'</h2><div class="row reading-tools"><span class="hint">Listen to Japanese</span>'+speaker(plain(p.text))+'</div><p class="reading jp" lang="ja">'+colored(p.text,true)+'</p><p class="reading-word-hint">'+local('Tap underlined words for forms and writing.','வடிவங்களுக்கும் எழுத்துப் பயிற்சிக்கும் அடிக்கோடிட்ட சொற்களைத் தொடவும்.')+'</p><details><summary>Vocabulary help</summary>'+p.words.map(wordRow).join('')+'</details></section><section class="card"><div class="row"><h2>Comprehension</h2><span class="tag">'+tally+'/'+p.questions.length+'</span></div>'+bar(tally,p.questions.length)+p.questions.map((q,i)=>'<fieldset class="reading-question"><legend><span class="question-number">'+(i+1)+'.</span> <span class="jp" lang="ja">'+colored(q[0])+'</span></legend>'+(q[4]?'<details class="question-help"><summary>தமிழில் கேள்வி</summary><p class="muted">'+esc(q[4])+'</p></details>':'')+q[1].map((option,j)=>'<button class="option reading-option '+(checked?(j===q[2]?'correct':choices[i]===j?'wrong':''):choices[i]===j?'selected':'')+'" data-action="reading-answer:'+i+'-'+j+'" aria-pressed="'+(choices[i]===j)+'" '+(checked?'disabled':'')+'><span class="option-marker" aria-hidden="true">'+(checked?(j===q[2]?'✓':choices[i]===j?'×':'○'):choices[i]===j?'●':'○')+'</span><span class="jp" lang="ja">'+annotated(option)+'</span></button>').join('')+(checked?'<p class="notice">'+esc(q[3])+'</p>':'')+'</fieldset>').join('')+(!checked?'<button class="button full" data-action="reading-check" '+(tally!==p.questions.length?'disabled':'')+'>Check answers</button>':'')+'</section>'+(checked?'<section class="card" id="reading-result" tabindex="-1"><h2>Result</h2><div class="metric"><div><strong>'+result+' / '+p.questions.length+'</strong>Correct</div><div><strong>'+Math.round(result/p.questions.length*100)+'%</strong>Score</div></div><p class="muted">Your best score: '+record(p).best+'/'+p.questions.length+'</p><details><summary>'+local('English translation','தமிழ் மொழிபெயர்ப்பு')+'</summary><p class="reading-translation">'+(JLanguage.isTamil()&&!TamilTranslation.hasTamil(p.translation)?TamilTranslation.slot(p.translation)+'<span class="translation-original">'+esc(p.translation)+'</span>':esc(p.translation))+'</p></details><div class="controls">'+button('Try again','reading-retry','secondary')+button('Reading list','nav:reading')+'</div></section>':'');
 }
 function handle(verb,val){if(verb==='reading-more'){ReadingLibrary.more(scope);return}if(verb==='reading-word'){if(page!=='readingPractice')return;const word=decodeURIComponent(val||''),r=ReadingTypography.record(word,current);if(r)Vocabulary.showReadingForms(r,word);return}const p=byId(current);if(!p)return;
 if(verb==='reading-answer'&&result===null){const [i,j]=val.split('-').map(Number);if(p.questions[i]?.[1][j]!==undefined){choices[i]=j;render();app.querySelector('[data-action="reading-answer:'+i+'-'+j+'"]')?.focus({preventScroll:true})}}
 if(verb==='reading-check'&&result===null&&choices.every(x=>x!==null)){result=p.questions.reduce((n,q,i)=>n+(q[2]===choices[i]?1:0),0);const old=record(p)||{best:0,attempts:0};state.reading={...entries(),[p.id]:{last:result,best:Math.max(old.best,result),attempts:old.attempts+1,at:Date.now()}};save();render();app.querySelector('#reading-result')?.focus()}
 if(verb==='reading-retry'){start(p.id);render();window.scrollTo(0,0)}
 }
 function restore(target,source){const known=new Map(allPassages().map(p=>[p.id,p.questions.length]));for(const [id,r] of Object.entries(source||{})){const max=known.get(id)||(ReadingLibrary.idPattern.test(id)?10:0);if(max&&r&&Number.isInteger(r.last)&&Number.isInteger(r.best)&&r.last>=0&&r.best>=r.last&&r.best<=max&&Number.isInteger(r.attempts)&&r.attempts>0&&Number.isFinite(r.at))target[id]={last:r.last,best:r.best,attempts:r.attempts,at:r.at}}}
 function progress(){const passages=scopedPassages();return '<section class="card"><h2>Reading practice</h2><p>'+completed()+' / '+passages.length+' passages completed</p>'+bar(completed(),passages.length)+(completed()?passages.filter(p=>record(p)).map(p=>'<div class="word-row"><div><strong>'+esc(p.title)+'</strong><div class="muted">'+esc(p.level)+' · '+record(p).attempts+' attempt(s)</div></div><span class="tag">Best '+record(p).best+'/'+p.questions.length+'</span></div>').join(''):'<p class="muted">Your reading results will appear here.</p>')+button('Reading practice','nav:reading','full secondary')+'</section>'}
 return {snapshot,restoreView,list,display,start,handle,restore,progress,completed,byId,allPassages};
})();
