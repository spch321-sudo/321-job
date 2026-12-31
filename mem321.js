/* 321聖經講義 · 記在心裡（mem321.js，約伯記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["約伯說，賞賜的是誰，收取的也是誰？",21,21], cloze: ["赤身歸回","應當稱頌"],
       keys: [["完","約伯完全正直，敬畏神，遠離惡事","1:1–5"],["試","撒但質疑，神設下界線，約伯接連失去","1:6–19"],["稱","約伯下拜，稱頌耶和華的名","1:20–22"]],
       pic: "一個人撕裂了外袍，剃了頭，卻向著天空俯伏下拜，背後是倒塌的房屋與散落的羊群，頭上有一道光。" },
  2: { ask: ["約伯怎樣回答他的妻子？",10,10], cloze: ["從神手裡得福","不也受禍嗎"],
       keys: [["灰","約伯坐在爐灰中，拿瓦片刮身體","2:1–8"],["妻","妻子叫他棄掉神，約伯不從","2:9–10"],["友","三個朋友來，坐七天七夜不說話","2:11–13"]],
       pic: "一個人坐在爐灰中，三個朋友遠遠地走來，放下行李，在他旁邊坐下，沒有說話。" },
  3: { ask: ["約伯說甚麼臨到了他身？",25,25], cloze: ["所恐懼的","迎我而來"],
       keys: [["咒","約伯開口咒詛自己的生日","3:1–10"],["問","為何不出母胎而死？為何有光賜給受患難的人？","3:11–23"],["懼","所恐懼的臨到我身，不得安逸","3:24–26"]],
       pic: "一個人在黑夜中仰望天空，口中吐出長長的歎息，天上沒有星光，只有一小盞遠遠的燈。" },
  4: { who: "以利法", ask: ["以利法聽見的那句話是甚麼？",17,17], cloze: ["比神公義","造他的主"],
       keys: [["異","以利法在夜中的異象，有靈從面前經過","4:12–16"],["潔","必死的人豈能比神公義、比造他的主潔淨","4:17–19"],["斷","他斷定受苦的是有罪的人（神後來責備他）","4:7–8"]],
       pic: "一個人在黑夜裡看見一團模糊的影子，旁邊坐著受苦的人，那個人抬頭，眼中帶著疑問。" },
  5: { who: "以利法", ask: ["以利法說，他自己會怎樣做？",8,8], cloze: ["仰望神","託付他"],
       keys: [["呼","你且呼求，有誰答應你","5:1–7"],["管","神所懲治的人是有福的（以利法的觀點）","5:17–18"],["盼","他說約伯若順服，必得平安與長壽","5:19–26"]],
       pic: "一位朋友手指向天空，另一個人低頭摀著胸口，兩人之間隔著一張半開的帳幕。" },
  6: { ask: ["約伯希望把他的煩惱放在哪裡稱一稱？",2,2], cloze: ["煩惱稱一稱","天平裡"],
       keys: [["稱","惟願我的煩惱稱一稱，放在天平裡","6:1–13"],["慈","朋友當以慈愛待灰心的人","6:14–23"],["教","請你們教導我，使我明白在何事上有錯","6:24–30"]],
       pic: "一個人把一團沉重的黑雲放在天平上，另一端放著一碗清水與一雙伸出的手。" },
  7: { ask: ["約伯說，他的生命不過是甚麼？",7,7], cloze: ["想念","一口氣"],
       keys: [["氣","我的生命不過是一口氣","7:1–10"],["夜","夜間的疲乏，反來覆去直到天亮","7:3–6、7:13–14"],["問","為何不赦免我的過犯？","7:11–21"]],
       pic: "一個人躺在床上睜著眼，窗外有一彎月亮，他對著天空輕聲說話，一縷白氣從口中飄上去。" },
  8: { who: "比勒達", ask: ["比勒達問：神豈能偏離甚麼？",3,3], cloze: ["偏離公平","偏離公義"],
       keys: [["傳","比勒達請約伯考問前代的傳統","8:8–10"],["斷","把兒女的死直接推到他們的罪","8:4–7"],["盼","他說約伯若清潔正直，神必為他起來","8:5–7、8:20–22"]],
       pic: "一位老人手持古老的卷軸，指著受苦的人搖頭，受苦的人低頭看著自己破碎的雙手。" },
  9: { ask: ["約伯說，他們中間沒有誰可以向兩造按手？",33,33], cloze: ["沒有聽訟的人","兩造按手"],
       keys: [["義","人在神面前怎能成為義","9:1–4、9:20"],["懼","神行大事不可測度，我怎敢與他辯論","9:5–14"],["求","我們中間沒有聽訟的人","9:32–35"]],
       pic: "一位小小的人站在一座巨大的山前，山與人之間有一道看不到底的深溝，溝邊有一個空位。" },
  10: { ask: ["約伯記得神賜給他甚麼？",12,12], cloze: ["生命和慈愛","眷顧保全"],
       keys: [["造","你的手創造我，造就我的四肢百體","10:8–11"],["問","不要定我有罪，指示我為何與我爭辯","10:1–7"],["懇","求你停手寬容我，使我稍得暢快","10:18–22"]],
       pic: "一雙大手把泥土捏成一個人形，人形抬起頭，眼裡有淚光，向那雙手小聲說話。" },
  11: { who: "瑣法", ask: ["瑣法問：你考察就能測透誰嗎？",7,7], cloze: ["測透神","盡情測透"],
       keys: [["測","你考察就能測透神嗎","11:7–12"],["責","瑣法指責約伯多嘴多舌，並直接斷定他有罪","11:2–6"],["勸","他勸約伯將心安正，除掉罪孽","11:13–20"]],
       pic: "一位朋友指著天空，說著長長的話，旁邊受苦的人把手按在胸口，沒有抬頭。" },
  12: { ask: ["約伯說神將甚麼從黑暗中彰顯？",22,22], cloze: ["深奧的事","死蔭顯為光明"],
       keys: [["同","我也有聰明，與你們一樣","12:1–6"],["手","誰不知道是耶和華的手做成的","12:7–10"],["光","神把深奧的事從黑暗中彰顯","12:13–25"]],
       pic: "一個人坐在廢墟中，周圍有飛鳥與走獸，天上一道光穿過烏雲，照在他身上。" },
  13: { ask: ["約伯說，雖無指望，他仍要在神面前做甚麼？",15,15], cloze: ["雖無指望","辯明我所行的"],
       keys: [["辯","我願與神理論","13:1–12"],["信","他必殺我，我雖無指望，仍在他面前辯明","13:13–19"],["求","求你叫我知道我的過犯與罪愆","13:20–28"]],
       pic: "一個人跪在黑暗中，雙手伸向一扇微開的門，門縫裡漏出一線光。" },
  14: { ask: ["約伯說，神呼叫，他便怎樣？",15,15], cloze: ["你呼叫","我便回答"],
       keys: [["短","人為婦人所生，日子短少，多有患難","14:1–6"],["樹","樹被砍下還可發芽，人死卻不然","14:7–12"],["盼","你呼叫，我便回答","14:13–17"]],
       pic: "一棵被砍的樹，樹樁旁冒出一根嫩芽；一個人在旁邊低頭看，指間有微弱的光。" },
  15: { who: "以利法", ask: ["以利法說，是誰的口定約伯有罪？",6,6], cloze: ["你豈是頭一個","受造在諸山之先"],
       keys: [["指","你自己的口定你有罪","15:1–6"],["老","白髮的和年紀老邁的，比你父親還老","15:7–13"],["惡","惡人一生痛苦，暗指約伯","15:20–35"]],
       pic: "一位白髮老人高高坐在椅子上，指著坐在地上的受苦人，後面有一排同樣嚴肅的朋友。" },
  16: { ask: ["約伯說，在天有他的甚麼？",19,19], cloze: ["在天有我的見證","在上有我的中保"],
       keys: [["愁","你們安慰人，反叫人愁煩","16:1–5"],["證","在天有我的見證，在上有我的中保","16:18–19"],["淚","我的朋友譏誚我，我卻向神眼淚汪汪","16:20–22"]],
       pic: "一個人眼含淚水，抬頭望向天空，天上有一雙眼睛溫柔地看著他，地上朋友們背對著他。" },
  17: { ask: ["約伯說，義人要怎樣？",9,9], cloze: ["持守所行的道","力上加力"],
       keys: [["保","願主為我作保，在你以外誰肯與我擊掌","17:1–5"],["持","義人要持守所行的道","17:6–10"],["望","我的指望在哪裡","17:11–16"]],
       pic: "一個人在黑暗中握緊一根燈柱，一隻手從上面伸下來，與他的手擊掌作約。" },
  18: { who: "比勒達", ask: ["比勒達說，惡人的甚麼必要熄滅？",5,5], cloze: ["必然滅亡","街上也不存留"],
       keys: [["怒","我們為何算為畜生，在你眼中看作污穢","18:1–4"],["熄","惡人的亮光必要熄滅","18:5–14"],["滅","他的記念在地上必然滅亡","18:15–21"]],
       pic: "一盞燈被一隻手慢慢吹熄，旁邊的人用手指著燈下坐著的受苦人。" },
  19: { ask: ["約伯說，他知道甚麼？",25,25], cloze: ["救贖主活著","站立在地上"],
       keys: [["壓","你們用言語壓碎我要到幾時","19:1–5"],["活","我知道我的救贖主活著","19:21–25"],["見","我自己要見他，親眼要看他","19:26–29"]],
       pic: "灰堆上的一個人，手指著天空，天上一位身影站立在地平線上，向他走來。" },
  20: { who: "瑣法", ask: ["瑣法說，他為何要回答？",2,2], cloze: ["以惡為甘甜","藏在舌頭底下"],
       keys: [["急","我心中急躁，所以我的思念叫我回答","20:1–3"],["甜","口內以惡為甘甜，腹中成為毒","20:12–16"],["速","惡人誇勝是暫時的，轉眼之間","20:4–11、20:17–29"]],
       pic: "一個人手拿著一顆糖，糖紙內冒出黑煙；旁邊的人迫不及待地指著受苦人說話。" },
  21: { ask: ["約伯問：惡人為何怎樣？",7,7], cloze: ["細聽我的言語","就算是你們安慰我"],
       keys: [["壽","惡人為何存活，享大壽數","21:1–16"],["問","惡人的燈何嘗熄滅","21:17–26"],["錯","你們對答的話中既都錯謬","21:27–34"]],
       pic: "一個人面對一排整齊的豪宅，手裡拿著一盞小燈，疑惑地抬頭看天空。" },
  22: { who: "以利法", ask: ["以利法說，全能者就必為你作甚麼？",25,25], cloze: ["全能者","寶銀"],
       keys: [["控","你的罪惡豈不是大嗎","22:1–11"],["歸","你要認識神，歸向全能者","22:21–23"],["盼","全能者就必為你的珍寶，作你的寶銀","22:24–30"]],
       pic: "一位朋友手指著一串長長的卷軸，卷軸寫滿了罪名；受苦人在下面搖頭，眼裡含淚。" },
  23: { ask: ["約伯說，誰知道他所行的路？",10,10], cloze: ["他知道我所行的路","必如精金"],
       keys: [["尋","惟願我能知道在哪裡可以尋見神","23:1–7"],["知","他知道我所行的路","23:8–12"],["金","他試煉我之後，我必如精金","23:10–17"]],
       pic: "一個人在熊熊的爐火旁，手握一塊礦石，礦石裡閃出金光，爐火外是一片黑暗。" },
  24: { ask: ["約伯問：全能者既定期罰惡，為何不使人看見甚麼？",1,1], cloze: ["定期罰惡","看見那日子"],
       keys: [["冤","孤兒、寡婦、窮人被欺壓","24:1–12"],["暗","惡人愛黑暗，殺人、姦淫、偷竊","24:13–17"],["證","誰能證實我是說謊的","24:18–25"]],
       pic: "一位寡婦在寒夜裡抱著孩子，遠處有高高的牆；天上有一雙眼睛靜靜地看著，牆外有一位旁觀者點亮了燈。" },
  25: { who: "比勒達", ask: ["比勒達問：在神面前，人怎能怎樣？",4,4], cloze: ["人怎能稱義","怎能潔淨"],
       keys: [["威","神有治理之權，有威嚴可畏","25:1–3"],["稱","在神面前，人怎能稱義","25:4"],["蟲","如蟲的人，如蛆的世人","25:5–6"]],
       pic: "一座高大的神殿，殿前一個小小的人影跪在地上，殿門半開著，卻沒有人從裡面走出來。" },
  26: { ask: ["約伯說，神將大地懸在哪裡？",7,7], cloze: ["神將北極鋪在空中","將大地懸在虛空"],
       keys: [["助","無能的人蒙你何等的幫助","26:1–4"],["懸","神將大地懸在虛空","26:5–13"],["聲","這不過是神工作的些微，他大能的雷聲誰能明透","26:14"]],
       pic: "一個圓圓的地球懸在漆黑的太空中，一雙看不見的手托住它，下面一個小小的人影仰頭看。" },
  27: { ask: ["約伯說，他持定甚麼，必不放鬆？",6,6], cloze: ["持定我的義","必不放鬆"],
       keys: [["誓","我指著永生的神起誓","27:1–4"],["持","我持定我的義，必不放鬆","27:5–6"],["心","在世的日子，我心必不責備我","27:6–12"]],
       pic: "一個人舉手向天發誓，另一隻手牢牢握住胸前的一塊石頭，石頭上刻著「誠實」。" },
  28: { ask: ["神對人說，甚麼就是智慧？",28,28], cloze: ["敬畏主就是智慧","遠離惡便是聰明"],
       keys: [["礦","銀子有礦，人能開掘地裡的寶物","28:1–11"],["尋","智慧有何處可尋","28:12–22"],["敬","敬畏主就是智慧，遠離惡便是聰明","28:23–28"]],
       pic: "一個礦工在地底挖出閃亮的寶石，抬頭看見上方有一道光，光裡寫著「敬畏主」。" },
  29: { ask: ["約伯以甚麼為衣服？",14,14], cloze: ["以公義為衣服","公平為外袍"],
       keys: [["昔","惟願我的景況如從前的月份","29:1–6"],["助","我拯救哀求的困苦人和孤兒","29:7–17"],["衣","我以公義為衣服，以公平為外袍和冠冕","29:14"]],
       pic: "一個人身穿一件閃著光的長袍，袍上寫著「公義」，他彎腰扶起一位跌倒的老人，背後是安靜聆聽的眾人。" },
  30: { ask: ["約伯向神呼求，神怎樣？",20,20], cloze: ["我呼求你","你不應允我"],
       keys: [["笑","比我年少的人戲笑我","30:1–15"],["哀","我呼求你，你不應允我","30:16–23"],["悲","我的琴音變為悲音","30:24–31"]],
       pic: "一把斷了弦的琴靠在牆邊，一個人坐在旁邊輕輕地唱，窗外的雨正下著。" },
  31: { ask: ["約伯說，造他的，不也是造誰嗎？",15,15], cloze: ["造我在腹中的","不也是造他嗎"],
       keys: [["約","我與眼睛立約","31:1–12"],["平","造我在腹中的，不也是造他嗎","31:13–23"],["金","不以黃金為指望，不倚靠精金","31:24–40"]],
       pic: "一個人把一條細繩繫在自己的眼前，另一隻手與僕人並肩坐在同一張桌子前吃飯。" },
  32: { who: "以利戶", ask: ["以利戶說，甚麼使人有聰明？",8,8], cloze: ["人裡面有靈","全能者的氣"],
       keys: [["怒","以利戶向約伯和三個朋友發怒","32:1–5"],["靈","在人裡面有靈，全能者的氣使人有聰明","32:6–10"],["直","我必不看人的情面，也不奉承人","32:11–22"]],
       pic: "一個年輕人站起來，面前坐著四位長者，年輕人胸口有一圈微光，他舉手要說話。" },
  33: { who: "以利戶", ask: ["神說：救贖他免得下坑，因為我已經得了甚麼？",24,24], cloze: ["救贖他免得下坑","已經得了贖價"],
       keys: [["夢","神說一次兩次，用夢和夜間的異象","33:13–18"],["贖","救贖他免得下坑，我已經得了贖價","33:19–24"],["光","我的生命也必見光","33:25–33"]],
       pic: "一個人在夜裡的夢中看見一束光，光照在深坑的邊緣，一隻手伸下來把他拉了上去。" },
  34: { who: "以利戶", ask: ["以利戶說，神斷不致怎樣？",10,10], cloze: ["神斷不致行惡","全能者斷不致作孽"],
       keys: [["義","神斷不致行惡，全能者斷不致作孽","34:1–12"],["察","神注目觀看人的道路","34:13–30"],["責","以利戶批評約伯言語輕慢","34:31–37"]],
       pic: "一個年輕人高舉一把天平，天平兩端看起來平衡，下面的受苦人卻低頭看著自己的雙手。" },
  35: { who: "以利戶", ask: ["以利戶說，誰使人夜間歌唱？",10,10], cloze: ["造我的神在哪裡","夜間歌唱"],
       keys: [["益","人的公義與罪過，對神有何益損","35:1–8"],["問","無人說：造我的神在哪裡","35:9–13"],["歌","他使人夜間歌唱","35:10–16"]],
       pic: "深夜的窗口，一個人在黑暗中輕輕唱歌，天上的星星一顆顆亮起來。" },
  36: { who: "以利戶", ask: ["以利戶說，神藉著甚麼救拔困苦人？",15,15], cloze: ["救拔困苦人","開通他們的耳朵"],
       keys: [["大","神有大能，並不藐視人","36:1–7"],["救","神藉著困苦救拔困苦人","36:8–16"],["雨","雨從雲霧而來，沛然降與世人","36:24–33"]],
       pic: "一朵烏雲下，雨點穿過雲層落在田地；一位受苦的人張開雙手，抬頭接雨，臉上有淚也有笑。" },
  37: { who: "以利戶", ask: ["以利戶說，全能者必不怎樣對人？",23,23], cloze: ["我們不能測度","必不苦待人"],
       keys: [["雷","神轟轟的聲音是他口中所發的響聲","37:1–13"],["站","約伯啊，你要留心聽，要站立思想","37:14–20"],["敬","人敬畏他，他大有能力，有公平和大義","37:21–24"]],
       pic: "雷聲滾滾的天空下，一個人站在曠野中，雙手垂下，抬頭看著烏雲裂開一道光。" },
  38: { ask: ["耶和華對海說甚麼？",11,11], cloze: ["你只可到這裡","不可越過"],
       keys: [["旋","耶和華從旋風中回答約伯","38:1–3"],["問","我立大地根基的時候，你在哪裡","38:4–7"],["界","你只可到這裡，不可越過","38:8–11"]],
       pic: "旋風中一個巨大的身影，伸手指著大海和星辰，地上一個小小的人跪著，抬頭聽。" },
  39: { ask: ["耶和華問：誰放野驢出去怎樣？",5,5], cloze: ["誰放野驢出去自由","誰解開快驢的繩索"],
       keys: [["野","誰放野驢出去自由","39:1–8"],["牛","野牛豈肯服事你","39:9–12"],["鷹","鷹雀飛翔，豈是藉你的智慧嗎","39:26–30"]],
       pic: "曠野上，野驢自由奔跑，高處一隻老鷹盤旋，遠遠看著的人把手收回，緊握的拳頭慢慢鬆開。" },
  40: { ask: ["耶和華說，河馬是誰造的？",15,15], cloze: ["我就認你","能以救自己"],
       keys: [["摀","我是卑賤的，只好用手摀口","40:1–5"],["造","你且觀看河馬，我造你也造牠","40:6–19"],["認","我就認你右手能以救自己","40:14、40:20–24"]],
       pic: "一個人用手按住自己的嘴，抬頭看見一頭巨大的河馬靜靜站在水邊，旁邊一雙大手護著牠。" },
  41: { ask: ["耶和華說，天下萬物都是誰的？",11,11], cloze: ["誰先給我甚麼","天下萬物都是我的"],
       keys: [["鱷","你能用魚鉤釣上鱷魚嗎","41:1–10"],["償","誰先給我甚麼，使我償還呢","41:11"],["王","牠在驕傲的水族上作王","41:12–34"]],
       pic: "一隻巨大的鱷魚在水中潛行，水面上一個人握著空空的魚鉤，頭頂的天空伸出一隻手，穩穩托住這一切。" },
  42: { ask: ["約伯說，他從前風聞有神，現在怎樣？",5,5], cloze: ["我從前風聞有你","親眼看見你"],
       keys: [["知","我知道，你萬事都能做","42:1–4"],["見","我從前風聞有你，現在親眼看見你","42:5–6"],["禱","約伯為他的朋友祈禱，耶和華使他從苦境轉回","42:7–17"]],
       pic: "一個人站在清晨的光中，雙手向天，旁邊三位朋友低頭站著，他為他們禱告，遠處有一座重新亮起燈的房屋。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^伯/, '約伯記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '約伯記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">這是${b.who}說的話，不是神的話——為了練習這一節經文本身而記。</p>` : ''; }
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【約伯記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321約伯記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += memWho(n);
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
