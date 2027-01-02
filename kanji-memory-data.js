// JStudy original beginner mnemonics. Components are visual memory cues, not historical etymologies.
// Character | meaning (EN) | meaning (TA) | common on | common kun | visual parts | mnemonic EN | mnemonic TA
const KANJI_MEMORY_N5 = Object.freeze(Object.fromEntries(`
一|one|ஒன்று|イチ、イツ|ひと、ひとつ|一|One horizontal line is one.|ஒரே ஒரு கிடைக்கோடு — ஒன்று.
二|two|இரண்டு|ニ|ふた、ふたつ|一 一|Two horizontal lines make two.|இரண்டு கிடைக்கோடுகள் — இரண்டு.
三|three|மூன்று|サン|み、みっつ|一 一 一|Count three horizontal lines.|மூன்று கிடைக்கோடுகளை எண்ணுங்கள்.
四|four|நான்கு|シ|よん、よ、よっつ|囗 儿|Imagine four corners of a box.|ஒரு பெட்டியின் நான்கு மூலைகளை நினையுங்கள்.
五|five|ஐந்து|ゴ|いつ、いつつ|五|Imagine a little gate with five fingers holding it.|ஐந்து விரல்களால் பிடித்த சிறிய கதவை நினையுங்கள்.
六|six|ஆறு|ロク|む、むっつ|亠 八|Imagine a roof and two legs on a six-sided tent.|ஆறு பக்கக் கூடாரத்தின் கூரையையும் கால்களையும் நினையுங்கள்.
七|seven|ஏழு|シチ|なな、なの|七|Imagine a bent hook shaped like a rotated seven.|திருப்பிய ஏழு போல வளைந்த கொக்கியை நினையுங்கள்.
八|eight|எட்டு|ハチ|や、やっつ|八|Two strokes spread apart like an open fan with eight ribs.|எட்டு கம்பிகள் கொண்ட விசிறி விரிவதை நினையுங்கள்.
九|nine|ஒன்பது|キュウ、ク|ここの、ここのつ|九|Picture a hook carrying nine rings.|ஒன்பது வளையங்களைத் தூக்கும் கொக்கியை நினையுங்கள்.
十|ten|பத்து|ジュウ、ジッ|とお、と|十|Two strokes cross: ten fingers meet.|இரண்டு கோடுகள் குறுக்கிடுகின்றன; பத்து விரல்கள் சந்திக்கின்றன.
百|hundred|நூறு|ヒャク|—|一 白|A white card with one line above it says one hundred.|வெள்ளை அட்டையின் மேல் ஒரு கோடு; அது நூறு என்று நினையுங்கள்.
千|thousand|ஆயிரம்|セン|ち|十 丿|Add a slant to ten to remember a thousand.|பத்தின் மேல் சாய்வுக்கோடு சேர்த்து ஆயிரத்தை நினையுங்கள்.
万|ten thousand|பத்தாயிரம்|マン、バン|—|一 万|Imagine a ticket with a curled corner worth ten thousand yen.|வளைந்த மூலையுள்ள பத்தாயிரம் யென் சீட்டை நினையுங்கள்.
円|yen; circle|யென்; வட்டம்|エン|まるい|冂 円|A coin is stored in a little open-bottom frame.|சிறிய சட்டத்துக்குள் ஒரு நாணயம் இருப்பதாக நினையுங்கள்.
日|sun; day|சூரியன்; நாள்|ニチ、ジツ|ひ、か|日|A square picture of the sun with a line through its middle.|நடுவே கோடுள்ள சதுர சூரியனை நினையுங்கள்.
月|moon; month|நிலா; மாதம்|ゲツ、ガツ|つき|月|A crescent moon has two little lines marking the month.|இரண்டு கோடுகளுள்ள பிறை நிலா மாதத்தைக் குறிக்கிறது.
火|fire|நெருப்பு|カ|ひ、ほ|火|Flames leap out to both sides.|இருபுறமும் பாயும் தீச்சுடர்களை நினையுங்கள்.
水|water|நீர்|スイ|みず|水|A stream splits into splashes on either side.|இருபுறமும் சிதறும் நீரோடையை நினையுங்கள்.
木|tree|மரம்|モク、ボク|き、こ|木|A trunk, branches and roots make a tree.|தண்டு, கிளைகள், வேர்கள் சேர்ந்தால் மரம்.
金|gold; money|தங்கம்; பணம்|キン、コン|かね、かな|金|Imagine shiny gold pieces under a pointed lid.|கூரான மூடியின் கீழ் மின்னும் தங்கத் துண்டுகளை நினையுங்கள்.
土|earth; soil|மண்|ド、ト|つち|十 一|A plant stands on a long ground line.|நீண்ட தரைக்கோட்டின் மேல் ஒரு செடி நிற்கிறது.
曜|day of week|வாரத்தின் நாள்|ヨウ|—|日 翟|The sun beside a feathered shape reminds you of the days flying by.|சூரியனருகே இறகுகள்; வார நாட்கள் பறந்து செல்வதை நினையுங்கள்.
年|year|ஆண்டு|ネン|とし|年|Imagine a calendar with several lines marking a full year.|பல கோடுகளால் ஓர் ஆண்டைக் குறிக்கும் நாட்காட்டியை நினையுங்கள்.
時|time; hour|நேரம்; மணி|ジ|とき|日 寺|The sun over the temple tells the time.|கோயிலருகே சூரியன் நேரத்தைக் காட்டுகிறது.
分|minute; divide|நிமிடம்; பிரி|ブン、フン、ブ|わける、わかる|八 刀|A blade divides something into separate pieces.|கத்தி ஒன்றைப் பல துண்டுகளாகப் பிரிக்கிறது.
半|half|பாதி|ハン|なかば|半|A central line splits the shape into two sides.|நடுக்கோடு வடிவத்தை இரண்டு பாதிகளாகப் பிரிக்கிறது.
今|now|இப்போது|コン、キン|いま|今|Imagine a roof over a clock hand pointing to right now.|கூரையின் கீழ் உள்ள கடிகார முள் இப்போதைய நேரத்தைக் காட்டுகிறது.
午|noon|நண்பகல்|ゴ|—|午|Imagine a signpost standing in the midday sun.|நண்பகல் வெயிலில் நிற்கும் அடையாளக் கம்பியை நினையுங்கள்.
前|front; before|முன்|ゼン|まえ|前|Picture a marker at the front of a line.|வரிசையின் முன்புறத்தில் ஒரு குறியீட்டை நினையுங்கள்.
後|after; behind|பின்|ゴ、コウ|あと、うしろ、のち|彳 夂|Footsteps follow behind someone on the path.|பாதையில் ஒருவருக்குப் பின்னால் காலடிகள் தொடர்கின்றன.
毎|every|ஒவ்வொரு|マイ|—|毎|Imagine the same daily mark repeated every morning.|ஒவ்வொரு காலையிலும் மீண்டும் இடப்படும் குறியை நினையுங்கள்.
週|week|வாரம்|シュウ|—|辶 周|Walk around a circuit once each week.|வாரத்திற்கு ஒருமுறை ஒரு சுற்றுப்பாதையில் நடப்பதாக நினையுங்கள்.
間|interval; between|இடைவெளி|カン、ケン|あいだ、ま|門 日|Sunlight shines between two gate doors.|இரு கதவுகளுக்கு இடையில் சூரிய ஒளி வருகிறது.
人|person|மனிதர்|ジン、ニン|ひと|人|Two legs support a standing person.|இரண்டு கால்களில் நிற்கும் மனிதரை நினையுங்கள்.
男|man|ஆண்|ダン、ナン|おとこ|田 力|Picture a man using strength in a field.|வயலில் வலிமையுடன் உழைக்கும் ஆணை நினையுங்கள்.
女|woman|பெண்|ジョ、ニョ|おんな|女|Imagine a woman drawn with three flowing strokes.|மூன்று வளைந்த கோடுகளால் வரையப்பட்ட பெண்ணை நினையுங்கள்.
子|child|குழந்தை|シ、ス|こ|子|A small head and outstretched arms suggest a child.|சிறிய தலை, விரித்த கைகளுடன் ஒரு குழந்தையை நினையுங்கள்.
父|father|தந்தை|フ|ちち|父|Picture a father holding two crossed tools.|இரண்டு கருவிகளைக் குறுக்காகப் பிடித்த தந்தையை நினையுங்கள்.
母|mother|தாய்|ボ|はは|母|Two dots inside a protective outline remind you of a mother.|பாதுகாப்பான வடிவத்துக்குள் இரு புள்ளிகள்; தாயை நினையுங்கள்.
友|friend|நண்பர்|ユウ|とも|友 又|Imagine two hands reaching toward each other in friendship.|நட்புடன் ஒன்றையொன்று நோக்கி நீளும் இரு கைகளை நினையுங்கள்.
先|ahead; previous|முன்னால்|セン|さき|先 儿|A pair of legs is already ahead of you.|உங்களுக்கு முன்னால் சென்றுவிட்ட இரண்டு கால்களை நினையுங்கள்.
生|life; birth|உயிர்; பிறப்பு|セイ、ショウ|いきる、うまれる、なま|生|A fresh sprout grows from the ground.|மண்ணிலிருந்து புதிய முளை வளர்கிறது.
学|study; learning|கற்றல்|ガク|まなぶ|学 子|A child learns under a roof.|கூரையின் கீழ் ஒரு குழந்தை கற்கிறது.
校|school|பள்ளி|コウ|—|木 交|Imagine students meeting by a tree at school.|பள்ளியில் மரத்தருகே சந்திக்கும் மாணவர்களை நினையுங்கள்.
本|book; origin|புத்தகம்; மூலம்|ホン|もと|木 一|Mark a tree at its root; paper and books come from trees.|மரத்தின் வேரில் ஒரு குறி; மரத்திலிருந்து காகிதமும் புத்தகமும் வருகின்றன.
語|language; word|மொழி; சொல்|ゴ|かたる|言 吾|Speech beside a mouth reminds you of spoken language.|வாயும் பேச்சும் சேர்ந்தால் மொழி நினைவுக்கு வரும்.
文|sentence; writing|வாக்கியம்; எழுத்து|ブン、モン|ふみ|文|Crossed lines look like marks written on paper.|காகிதத்தில் எழுதப்பட்ட குறுக்குக் கோடுகளை நினையுங்கள்.
英|English; outstanding|ஆங்கிலம்; சிறப்பு|エイ|—|艹 央|Imagine an English book in the centre of a garden.|தோட்டத்தின் நடுவே ஆங்கிலப் புத்தகத்தை நினையுங்கள்.
何|what|என்ன|カ|なに、なん|亻 可|A person opens their mouth to ask what.|ஒருவர் வாய் திறந்து என்ன என்று கேட்கிறார்.
名|name|பெயர்|メイ、ミョウ|な|夕 口|At evening a mouth calls your name.|மாலையில் ஒரு குரல் உங்கள் பெயரை அழைக்கிறது.
大|big|பெரிய|ダイ、タイ|おおきい|大|A person stretches arms wide to show how big.|ஒருவர் கைகளை அகலமாக விரித்துப் பெரியதைக் காட்டுகிறார்.
小|small|சிறிய|ショウ|ちいさい、こ、お|小|A tiny middle line with two little marks beside it.|நடுவில் சிறிய கோடும் இருபுறம் சிறு குறிகளும் உள்ளன.
中|middle; inside|நடு; உள்ளே|チュウ|なか|口 丨|A line passes straight through the middle of a box.|பெட்டியின் நடுவே ஒரு நேர்க்கோடு செல்கிறது.
上|up; above|மேல்|ジョウ|うえ、あがる、のぼる|上|A short mark sits above the baseline.|அடிக்கோட்டுக்கு மேலே ஒரு சிறிய குறி உள்ளது.
下|down; below|கீழ்|カ、ゲ|した、さがる、くだる|下|A short mark hangs below the top line.|மேல்கோட்டிலிருந்து கீழே தொங்கும் குறியை நினையுங்கள்.
左|left|இடது|サ|ひだり|𠂇 工|Imagine a left hand holding a tool.|இடது கையில் ஒரு கருவியைப் பிடிப்பதாக நினையுங்கள்.
右|right|வலது|ウ、ユウ|みぎ|𠂇 口|Imagine your right hand lifting food toward your mouth.|வலது கையால் உணவை வாய்க்குக் கொண்டு செல்வதை நினையுங்கள்.
外|outside|வெளியே|ガイ、ゲ|そと、はずす、ほか|夕 卜|Step outside in the evening and look around.|மாலையில் வெளியே சென்று சுற்றிப் பார்ப்பதை நினையுங்கள்.
内|inside|உள்ளே|ナイ|うち|冂 人|A person stands inside an enclosure.|ஒருவர் ஓர் அடைப்புக்குள் நிற்கிறார்.
東|east|கிழக்கு|トウ|ひがし|木 日|Imagine the rising sun shining through a tree to the east.|கிழக்கில் மரத்தின் வழியே உதிக்கும் சூரியனை நினையுங்கள்.
西|west|மேற்கு|セイ、サイ|にし|西|Imagine the sunset framed in a western window.|மேற்குச் சாளரத்தில் மறையும் சூரியனை நினையுங்கள்.
南|south|தெற்கு|ナン|みなみ|南|Imagine a sign hanging at the south gate.|தெற்கு வாயிலில் தொங்கும் பலகையை நினையுங்கள்.
北|north|வடக்கு|ホク|きた|北|Two people stand back to back in the cold northern wind.|குளிர்ந்த வடக்குக் காற்றில் முதுகோடு முதுகாக நிற்கும் இருவரை நினையுங்கள்.
山|mountain|மலை|サン|やま|山|Three peaks form a mountain silhouette.|மூன்று சிகரங்கள் மலையின் வடிவத்தை உருவாக்குகின்றன.
川|river|ஆறு|セン|かわ|川|Three streams run side by side.|மூன்று நீரோடைகள் அருகருகே ஓடுகின்றன.
田|rice field|நெல் வயல்|デン|た|田|A square field is divided into four plots.|சதுர வயல் நான்கு பகுதிகளாகப் பிரிக்கப்பட்டுள்ளது.
天|sky; heaven|வானம்|テン|あめ、あま|一 大|The sky is the line above a big person.|பெரிய மனிதருக்கு மேலே உள்ள கோடு வானம்.
気|spirit; air|மனநிலை; காற்று|キ、ケ|—|气 気|Imagine a swirl of air rising above crossed marks.|குறுக்குக் கோடுகளுக்கு மேலே எழும் காற்றுச் சுழலை நினையுங்கள்.
雨|rain|மழை|ウ|あめ、あま|雨|Four drops fall under a cloud frame.|மேகத்தின் கீழ் நான்கு மழைத்துளிகள் விழுகின்றன.
電|electricity|மின்சாரம்|デン|—|雨 电|A lightning tail comes down from a raincloud.|மழைமேகத்திலிருந்து மின்னல் கீழே இறங்குகிறது.
車|vehicle; car|வாகனம்; கார்|シャ|くるま|車|Picture a cart with an axle through its body.|உடலின் நடுவே அச்சுள்ள வண்டியை நினையுங்கள்.
駅|station|நிலையம்|エキ|—|馬 尺|A horse waits at a station beside a distance marker.|தூரக் குறிக்கு அருகே நிலையத்தில் காத்திருக்கும் குதிரையை நினையுங்கள்.
道|road; way|சாலை; வழி|ドウ、トウ|みち|辶 首|A head leads the way along a road.|ஒருவர் தலையை முன்னோக்கி வைத்துச் சாலையில் செல்கிறார்.
国|country|நாடு|コク|くに|囗 玉|A country's border protects a treasure inside.|நாட்டின் எல்லை உள்ளேயுள்ள பொக்கிஷத்தைப் பாதுகாக்கிறது.
白|white|வெள்ளை|ハク、ビャク|しろ、しろい|白|Imagine a white sunlit window with a tiny mark on top.|மேலே சிறிய குறியுள்ள வெள்ளைச் சாளரத்தை நினையுங்கள்.
赤|red|சிவப்பு|セキ、シャク|あか、あかい|赤|Imagine red-hot sparks rising from the ground.|தரையிலிருந்து எழும் சிவந்த தீப்பொறிகளை நினையுங்கள்.
青|blue; green|நீலம்; பச்சை|セイ、ショウ|あお、あおい|青|Imagine blue sky above a blue reflection in water.|நீரில் பிரதிபலிக்கும் நீல வானத்தை நினையுங்கள்.
黒|black|கருப்பு|コク|くろ、くろい|黒 灬|Imagine black soot above four tiny flames.|நான்கு தீச்சுடர்களுக்கு மேலே கரிய புகையை நினையுங்கள்.
高|high; expensive|உயரமான; விலையுயர்ந்த|コウ|たかい|高|A tall tower has two windows stacked vertically.|இரண்டு சாளரங்கள் ஒன்றன்மேல் ஒன்றாக உள்ள உயர்ந்த கோபுரம்.
安|cheap; peaceful|மலிவு; அமைதி|アン|やすい|宀 女|Imagine someone safe and peaceful under a roof.|கூரையின் கீழ் பாதுகாப்பாகவும் அமைதியாகவும் இருக்கும் ஒருவரை நினையுங்கள்.
新|new|புதிய|シン|あたらしい、あらた|立 木 斤|An axe cuts wood for something new.|புதிய ஒன்றைச் செய்ய கோடரியால் மரம் வெட்டப்படுகிறது.
古|old|பழைய|コ|ふるい|十 口|Ten mouths pass an old story down.|பத்துப் பேர் வாய்வழியாகப் பழைய கதையைச் சொல்கிறார்கள்.
長|long; leader|நீண்ட; தலைவர்|チョウ|ながい|長|Imagine long hair trailing down in a curve.|வளைந்து கீழே தொங்கும் நீண்ட தலைமுடியை நினையுங்கள்.
多|many|பல|タ|おおい|夕 夕|Two evenings suggest many more evenings to come.|இரண்டு மாலைகளைப் பார்த்துப் பல மாலைகளை நினையுங்கள்.
少|few; little|சில; குறைந்த|ショウ|すくない、すこし|小 丿|Small with one extra slant reminds you of just a few.|சிறிய வடிவத்தில் ஒரு சாய்வுக்கோடு; சிலவற்றை நினையுங்கள்.
入|enter|நுழை|ニュウ|はいる、いれる|入|Two strokes converge as if entering a doorway.|கதவுக்குள் நுழைவது போல இரு கோடுகள் இணைகின்றன.
出|exit; go out|வெளியேறு|シュツ、スイ|でる、だす|山 山|Imagine stepping up and out from one mountain shape to another.|ஒரு மலை வடிவத்திலிருந்து மேலே ஏறி வெளியேறுவதை நினையுங்கள்.
立|stand|நில்|リツ、リュウ|たつ、たてる|立|A figure stands firmly on the bottom line.|அடிக்கோட்டின் மேல் உறுதியாக நிற்கும் உருவம்.
休|rest|ஓய்வு|キュウ|やすむ、やすみ|亻 木|A person rests next to a tree.|ஒருவர் மரத்தருகே ஓய்வெடுக்கிறார்.
見|see|பார்|ケン|みる、みえる|目 儿|An eye on legs goes to see things.|கால்களுள்ள கண் பொருட்களைப் பார்க்கச் செல்கிறது.
聞|hear; ask|கேள்|ブン、モン|きく、きこえる|門 耳|An ear listens through the gate.|கதவுக்குள் இருந்து ஒரு காது கேட்கிறது.
読|read|வாசி|ドク、トク、トウ|よむ|言 売|Imagine reading the words on a shop's sale sign.|கடையின் விற்பனைப் பலகையிலுள்ள சொற்களை வாசிப்பதாக நினையுங்கள்.
書|write|எழுது|ショ|かく|聿 日|A brush moves across a page to write.|ஒரு தூரிகை தாளின் மேல் எழுத்துகளை எழுதுகிறது.
食|eat; food|சாப்பிடு; உணவு|ショク、ジキ|たべる、くう|食|Imagine a covered bowl filled with food.|மூடியுள்ள பாத்திரம் நிறைய உணவு இருப்பதாக நினையுங்கள்.
飲|drink|குடி|イン|のむ|飠 欠|Picture food on one side and a thirsty person opening their mouth.|ஒருபுறம் உணவு; மறுபுறம் தாகத்தால் வாய் திறக்கும் ஒருவர்.
行|go|செல்|コウ、ギョウ|いく、ゆく、おこなう|行|Two paths meet at a crossroads; choose one and go.|இரு பாதைகள் சந்திக்கின்றன; ஒன்றைத் தேர்ந்து செல்லுங்கள்.
来|come|வா|ライ|くる|来|Imagine someone coming toward a tree-shaped meeting point.|மரம் போன்ற சந்திப்பிடத்தை நோக்கி ஒருவர் வருவதை நினையுங்கள்.
帰|return|திரும்பு|キ|かえる、かえす|帰|Imagine a broom waiting at home when you return.|நீங்கள் வீடு திரும்பும்போது காத்திருக்கும் விளக்குமாற்றை நினையுங்கள்.
会|meet|சந்தி|カイ、エ|あう|𠆢 云|People meet under one roof to talk.|ஒரே கூரையின் கீழ் மக்கள் சந்தித்துப் பேசுகிறார்கள்.
話|talk; story|பேசு; கதை|ワ|はなす、はなし|言 舌|Words and a tongue make a conversation.|சொற்களும் நாக்கும் உரையாடலை உருவாக்குகின்றன.
買|buy|வாங்கு|バイ|かう|罒 貝|Imagine a basket above a shell-shaped coin while buying things.|பொருள் வாங்கும்போது சங்கு போன்ற நாணயத்தின் மேல் கூடையை நினையுங்கள்.
店|shop|கடை|テン|みせ|广 占|A shop sign stands under a roof.|கூரைக்குக் கீழே கடையின் பலகை உள்ளது.
朝|morning|காலை|チョウ|あさ|日 月|The sun rises while the moon is still visible in the morning.|காலையில் நிலா தெரியும்போதே சூரியன் உதிக்கிறது.
昼|daytime; noon|பகல்; நண்பகல்|チュウ|ひる|尺 日 一|The sun stays above the ground during the daytime.|பகலில் சூரியன் தரைக்கு மேலே உள்ளது.
夜|night|இரவு|ヤ|よる、よ|夜|Imagine a person walking beneath the night sky.|இரவு வானத்தின் கீழ் நடக்கும் ஒருவரை நினையுங்கள்.
夕|evening|மாலை|セキ|ゆう|夕|A crescent shape appears in the evening sky.|மாலை வானத்தில் தோன்றும் பிறை நிலாவை நினையுங்கள்.
空|sky; empty|வானம்; வெறுமை|クウ|そら、あく、から|穴 工|Imagine an open space above a little workbench.|சிறிய வேலைமேசைக்கு மேலே உள்ள வெற்றிடத்தை நினையுங்கள்.
花|flower|மலர்|カ|はな|艹 化|A plant changes into a blooming flower.|ஒரு செடி மலராகப் பூக்கிறது.
力|strength|வலிமை|リョク、リキ|ちから|力|Imagine a bent arm showing strength.|வலிமையைக் காட்டும் மடங்கிய கையை நினையுங்கள்.
手|hand|கை|シュ|て、た|手|Imagine fingers spreading from a palm.|உள்ளங்கையிலிருந்து விரியும் விரல்களை நினையுங்கள்.
足|foot; enough|கால்; போதும்|ソク|あし、たりる|口 足|A leg extends from a square joint to make a foot.|சதுர மூட்டிலிருந்து கீழே நீளும் காலை நினையுங்கள்.
目|eye|கண்|モク、ボク|め、ま|目|A tall rectangle with two lines is an eye turned sideways.|இரண்டு கோடுகளுள்ள நீள்சதுரம் திருப்பிய கண் போல உள்ளது.
耳|ear|காது|ジ|みみ|耳|Picture the outline and ridges of an ear.|காதின் வெளிவடிவத்தையும் உள்ள கோடுகளையும் நினையுங்கள்.
口|mouth|வாய்|コウ、ク|くち|口|A simple square is an open mouth.|எளிய சதுரம் திறந்த வாய் போல உள்ளது.
明|bright|பிரகாசமான|メイ、ミョウ|あかるい、あける|日 月|Sun and moon together make a bright sky.|சூரியனும் நிலாவும் வானத்தைப் பிரகாசமாக்குகின்றன.
切|cut|வெட்டு|セツ、サイ|きる、きれる|七 刀|A blade cuts through a bent strip of material.|வளைந்த துண்டைக் கத்தி வெட்டுகிறது.
便|convenience; mail|வசதி; அஞ்சல்|ベン、ビン|たより|亻 更|Imagine a person finding a more convenient way to do something.|ஒருவர் இன்னும் வசதியான வழியைக் கண்டுபிடிப்பதாக நினையுங்கள்.
利|benefit; advantage|நன்மை; பயன்|リ|きく|禾 刂|A blade harvests grain for your benefit.|கத்தியால் தானியத்தை அறுவடை செய்து பயன் பெறுகிறோம்.
社|company; shrine|நிறுவனம்; ஆலயம்|シャ|やしろ|礻 土|Imagine a shrine on a plot of land.|ஒரு நிலப்பகுதியில் உள்ள ஆலயத்தை நினையுங்கள்.
魚|fish|மீன்|ギョ|さかな、うお|魚|A fish has a head, body and tail at the bottom.|மீனுக்குத் தலை, உடல், கீழே வால் உள்ளது.
肉|meat|இறைச்சி|ニク|—|肉|Imagine two cuts of meat in a butcher's display.|இறைச்சிக் கடையில் இரண்டு இறைச்சித் துண்டுகளை நினையுங்கள்.
茶|tea|தேநீர்|チャ、サ|—|艹 茶|Imagine green tea leaves above a little tea stand.|தேநீர் மேசையின் மேலுள்ள பச்சைத் தேயிலைகளை நினையுங்கள்.
町|town|நகரம்|チョウ|まち|田 丁|A street sign beside fields marks a town.|வயலருகே உள்ள தெருப்பலகை நகரத்தைக் குறிக்கிறது.
早|early|சீக்கிரம்|ソウ、サッ|はやい|日 十|The sun rises above a cross-shaped sign early in the morning.|அதிகாலையில் குறுக்குப் பலகைக்கு மேலே சூரியன் உதிக்கிறது.
物|thing; object|பொருள்|ブツ、モツ|もの|牛 勿|Imagine a cow beside the things it carries.|தான் சுமக்கும் பொருட்களுடன் ஒரு மாட்டை நினையுங்கள்.
`.trim().split('\n').map(line=>{const [char,en,ta,on,kun,parts,storyEn,storyTa]=line.split('|');return [char,{char,en,ta,on,kun,parts:parts.split(' '),storyEn,storyTa}]})));
