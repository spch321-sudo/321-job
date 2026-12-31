/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321-job.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "Job", MEM_REF = "Job", MEM_ABBR = [], MEM_UNIT = "Chapter", MEM_APP = "321 Job Study Notes";
const MEM_BANK = {
  1: { ask: ["According to Job, who gave, and who has taken away?", 21, 21], cloze: ["naked will I return", "Blessed"],
       keys: [["Blameless", "Job is blameless and upright; he fears God and turns away from evil", "1:1–5"], ["Test", "Satan raises his challenge, God sets the limit, and Job suffers loss after loss", "1:6–19"], ["Praise", "Job falls down and worships, blessing the LORD’s name", "1:20–22"]],
       pic: "A man has torn his robe and shaved his head, yet he falls face down toward the sky in worship; behind him are a collapsed house and scattered sheep, and above his head is a beam of light." },
  2: { ask: ["How does Job answer his wife?", 10, 10], cloze: ["receive good", "receive evil"],
       keys: [["Ashes", "Job sits among the ashes, scraping himself with a potsherd", "2:1–8"], ["Wife", "His wife tells him to renounce God; Job refuses", "2:9–10"], ["Friends", "Three friends come and sit seven days and seven nights without a word", "2:11–13"]],
       pic: "A man sits among the ashes; three friends come walking from far off, put down their bags, and sit down beside him without speaking." },
  3: { ask: ["What does Job say has come on him?", 25, 25], cloze: ["which I fear", "comes to me"],
       keys: [["Curse", "Job opens his mouth and curses the day of his birth", "3:1–10"], ["Questions", "Why didn’t I die from the womb? Why is light given to him who is in misery?", "3:11–23"], ["Dread", "The thing which I fear comes on me; I am not at ease", "3:24–26"]],
       pic: "A man looks up at the sky in the dark of night and breathes out a long sigh; there are no stars above, only one small lamp far away." },
  4: { ask: ["What were the words that Eliphaz heard?", 17, 17], cloze: ["more just than God", "his Maker"],
       keys: [["Vision", "Eliphaz’s vision in the night: a spirit passed before his face", "4:12–16"], ["Pure", "Shall mortal man be more just than God, or more pure than his Maker?", "4:17–19"], ["Verdict", "He concludes that the one who suffers is a sinner (God later rebukes him)", "4:7–8"]],
       pic: "A man sees a blurred shadow in the dark of night; beside him sits the sufferer, who lifts his head with a question in his eyes.",
       who: "Eliphaz" },
  5: { ask: ["What does Eliphaz say he himself would do?", 8, 8], cloze: ["seek God", "commit my cause"],
       keys: [["Call", "Call now; is there any who will answer you?", "5:1–7"], ["Discipline", "Happy is the man whom God corrects (Eliphaz’s view)", "5:17–18"], ["Hope", "He says that if Job submits, he will have peace and a long life", "5:19–26"]],
       pic: "One friend points toward the sky while the other man bows his head and holds his chest; between the two hangs a half-open tent curtain.",
       who: "Eliphaz" },
  6: { ask: ["Where does Job wish his anguish and all his calamity could be laid and weighed?", 2, 2], cloze: ["anguish were weighed", "the balances"],
       keys: [["Weight", "Oh that my anguish were weighed and laid in the balances!", "6:1–13"], ["Kindness", "A friend should show kindness to one who is ready to faint", "6:14–23"], ["Teach", "Teach me, and cause me to understand where I have erred", "6:24–30"]],
       pic: "A man places a heavy black cloud on one pan of a balance; on the other pan are a bowl of clear water and a pair of outstretched hands." },
  7: { ask: ["What does Job say his life is?", 7, 7], cloze: ["remember", "a breath"],
       keys: [["Breath", "My life is but a breath", "7:1–10"], ["Night", "The weariness of the night, tossing and turning until the dawn", "7:3–6, 7:13–14"], ["Question", "Why do you not pardon my disobedience?", "7:11–21"]],
       pic: "A man lies on his bed with his eyes open; outside the window is a crescent moon. He speaks softly toward the sky, and a wisp of white breath drifts up from his mouth." },
  8: { ask: ["Bildad asks: what does God not pervert?", 3, 3], cloze: ["pervert justice", "pervert righteousness"],
       keys: [["Tradition", "Bildad tells Job to inquire of past generations and the learning of their fathers", "8:8–10"], ["Verdict", "He blames the children’s death directly on their own sin", "8:4–7"], ["Hope", "He says that if Job is pure and upright, God will surely awaken for him", "8:5–7, 8:20–22"]],
       pic: "An old man holding an ancient scroll points at the sufferer and shakes his head; the sufferer looks down at his own broken hands.",
       who: "Bildad" },
  9: { ask: ["What does Job say is missing between him and God, one who might lay his hand on them both?", 33, 33], cloze: ["no umpire", "hand on us both"],
       keys: [["Righteous", "How can man be just with God?", "9:1–4, 9:20"], ["Fear", "God does great things past finding out; how could I dare to argue with him?", "9:5–14"], ["Longing", "There is no umpire between us", "9:32–35"]],
       pic: "A tiny man stands before a huge mountain; between the mountain and the man is a chasm whose bottom cannot be seen, and at the edge of the chasm there is one empty place." },
  10: { ask: ["What does Job remember that God has granted him?", 12, 12], cloze: ["life and loving kindness", "visitation has preserved"],
       keys: [["Made", "Your hands have framed me and fashioned me altogether", "10:8–11"], ["Question", "Do not condemn me; show me why you contend with me", "10:1–7"], ["Plea", "Stop and leave me alone, that I may find a little comfort", "10:18–22"]],
       pic: "A pair of large hands shapes clay into a human figure; the figure lifts its head, tears glistening in its eyes, and speaks softly to those hands." },
  11: { ask: ["What does Zophar ask Job whether he can fathom?", 7, 7], cloze: ["mystery of God", "probe the limits"],
       keys: [["Fathom", "Can you fathom the mystery of God?", "11:7–12"], ["Rebuke", "Zophar accuses Job of being full of talk, and flatly concludes that he is guilty", "11:2–6"], ["Counsel", "He urges Job to set his heart aright and put iniquity away", "11:13–20"]],
       pic: "A friend points at the sky and goes on speaking at length; beside him the sufferer presses a hand to his chest and does not look up.",
       who: "Zophar" },
  12: { ask: ["What does Job say God uncovers out of darkness?", 22, 22], cloze: ["deep things", "shadow of death"],
       keys: [["Same", "I have understanding as well as you", "12:1–6"], ["Hand", "Who doesn’t know that the LORD’s hand has done this?", "12:7–10"], ["Light", "God uncovers deep things out of darkness", "12:13–25"]],
       pic: "A man sits in the ruins with birds and animals around him; from the sky a beam of light breaks through the dark clouds and shines on him." },
  13: { ask: ["Though he has no hope, what does Job say he will still do before God?", 15, 15], cloze: ["no hope", "maintain my ways"],
       keys: [["Reason", "I desire to reason with God", "13:1–12"], ["Trust", "He will kill me; I have no hope; yet I will maintain my ways before him", "13:13–19"], ["Plea", "Make me know my disobedience and my sin", "13:20–28"]],
       pic: "A man kneels in the dark, both hands stretched toward a door that stands slightly open; a thread of light leaks through the crack." },
  14: { ask: ["Job says that when God calls, what would he do?", 15, 15], cloze: ["You would call", "I would answer"],
       keys: [["Few Days", "Man, who is born of a woman, is of few days, and full of trouble", "14:1–6"], ["Tree", "A tree that is cut down may sprout again, but not so a man who dies", "14:7–12"], ["Hope", "You would call, and I would answer you", "14:13–17"]],
       pic: "A felled tree, with a tender shoot coming up beside the stump; a man stands by looking down at it, a faint light between his fingers." },
  15: { ask: ["According to Eliphaz, whose mouth condemns Job?", 6, 6], cloze: ["the first man", "before the hills"],
       keys: [["Accuse", "Your own mouth condemns you", "15:1–6"], ["Age", "The gray-headed and the very aged are with us, much older than your father", "15:7–13"], ["Wicked", "The wicked man is in pain all his days: a veiled reference to Job", "15:20–35"]],
       pic: "A white-haired old man sits high on a chair, pointing at the sufferer who sits on the ground; behind him is a row of friends, all just as stern.",
       who: "Eliphaz" },
  16: { ask: ["What does Job say he has in heaven?", 19, 19], cloze: ["my witness", "vouches for me"],
       keys: [["Comforters", "You come to comfort, but you only bring more misery", "16:1–5"], ["Witness", "My witness is in heaven; he who vouches for me is on high", "16:18–19"], ["Tears", "My friends scoff at me, but my eyes pour out tears to God", "16:20–22"]],
       pic: "A man with tears in his eyes lifts his head toward the sky; in heaven a pair of eyes looks gently on him, while on the ground his friends have their backs to him." },
  17: { ask: ["What does Job say the righteous will do?", 9, 9], cloze: ["hold to his way", "stronger and stronger"],
       keys: [["Pledge", "Give a pledge; be collateral for me with yourself. Who is there who will strike hands with me?", "17:1–5"], ["Hold", "The righteous will hold to his way", "17:6–10"], ["Hope", "Where then is my hope?", "17:11–16"]],
       pic: "A man in the dark grips a lamp post tightly; a hand reaches down from above and strikes hands with him as a pledge." },
  18: { ask: ["According to Bildad, what of the wicked will be put out?", 5, 5], cloze: ["perish", "no name in the street"],
       keys: [["Anger", "Why are we counted as animals, and unclean in your sight?", "18:1–4"], ["Put Out", "The light of the wicked will be put out", "18:5–14"], ["Perish", "His memory will perish from the earth", "18:15–21"]],
       pic: "A lamp is slowly blown out by a hand, while the man beside it points a finger at the sufferer sitting under the lamp.",
       who: "Bildad" },
  19: { ask: ["What does Job say he knows?", 25, 25], cloze: ["Redeemer lives", "stand upon the earth"],
       keys: [["Crushed", "How long will you crush me with words?", "19:1–5"], ["Lives", "I know that my Redeemer lives", "19:21–25"], ["See", "I myself will see him; my own eyes will see him", "19:26–29"]],
       pic: "A man on the ash heap points to the sky; there a figure stands on the horizon and comes walking toward him." },
  20: { ask: ["For what reason does Zophar say his thoughts answer him?", 2, 2], cloze: ["wickedness is sweet", "under his tongue"],
       keys: [["Haste", "Because of the haste that is in me, my thoughts answer me", "20:1–3"], ["Sweet", "Wickedness is sweet in his mouth, but turns to poison in his belly", "20:12–16"], ["Swift", "The triumph of the wicked is short, gone in a moment", "20:4–11, 20:17–29"]],
       pic: "A man holds a piece of candy, and black smoke rises from inside the wrapper; the man beside him cannot wait to point at the sufferer and speak.",
       who: "Zophar" },
  21: { ask: ["What does Job ask about the wicked?", 7, 7], cloze: ["Listen diligently", "your consolation"],
       keys: [["Old Age", "Why do the wicked live and become old?", "21:1–16"], ["Question", "How often is the lamp of the wicked ever put out?", "21:17–26"], ["False", "In your answers there remains only falsehood", "21:27–34"]],
       pic: "A man faces a neat row of mansions, a small lamp in his hand, and looks up at the sky in puzzlement." },
  22: { ask: ["What does Eliphaz say the Almighty will be to you?", 25, 25], cloze: ["The Almighty", "precious silver"],
       keys: [["Charge", "Isn’t your wickedness great?", "22:1–11"], ["Return", "Acquaint yourself with God, and return to the Almighty", "22:21–23"], ["Hope", "The Almighty will be your treasure, and precious silver to you", "22:24–30"]],
       pic: "A friend points to a long string of scrolls covered with charges; below, the sufferer shakes his head with tears in his eyes.",
       who: "Eliphaz" },
  23: { ask: ["According to Job, who knows the way that he takes?", 10, 10], cloze: ["knows the way", "like gold"],
       keys: [["Find", "Oh that I knew where I might find him!", "23:1–7"], ["Knows", "He knows the way that I take", "23:8–12"], ["Gold", "When he has tried me, I will come out like gold", "23:10–17"]],
       pic: "A man beside a blazing furnace holds a lump of ore in his hand; gold gleams from inside the ore, and beyond the firelight all is darkness." },
  24: { ask: ["Job asks why those who know the Almighty do not see what?", 1, 1], cloze: ["times laid up", "see his days"],
       keys: [["Wronged", "The fatherless, the widow, and the poor are oppressed", "24:1–12"], ["Darkness", "The wicked love the dark: murder, adultery, and theft", "24:13–17"], ["Prove", "Who will prove me a liar?", "24:18–25"]],
       pic: "A widow holds her child on a cold night, with a high wall in the distance; in heaven a pair of eyes watches quietly, and outside the wall a bystander has lit a lamp." },
  25: { ask: ["Bildad asks: how can man be what with God?", 4, 4], cloze: ["just with God", "be clean"],
       keys: [["Dominion", "Dominion and fear are with God", "25:1–3"], ["Just", "How then can man be just with God?", "25:4"], ["Worm", "Man, who is a worm, and the son of man, who is a worm", "25:5–6"]],
       pic: "A towering temple; before it a tiny figure kneels on the ground. The temple door stands half open, yet no one comes out from inside.",
       who: "Bildad" },
  26: { ask: ["On what does Job say God hangs the earth?", 7, 7], cloze: ["empty space", "nothing"],
       keys: [["Help", "How you have helped him who is without power!", "26:1–4"], ["Suspended", "God hangs the earth on nothing", "26:5–13"], ["Thunder", "These are but the outskirts of his ways; who can understand the thunder of his power?", "26:14"]],
       pic: "A round earth hangs in pitch-black space, held up by a pair of unseen hands; below, a tiny figure looks up." },
  27: { ask: ["What does Job say he holds fast to and will not let go?", 6, 6], cloze: ["my righteousness", "will not let it go"],
       keys: [["Oath", "“As God lives”: Job swears by the living God", "27:1–4"], ["Hold Fast", "I hold fast to my righteousness, and will not let it go", "27:5–6"], ["Heart", "My heart will not reproach me so long as I live", "27:6–12"]],
       pic: "A man raises one hand to heaven in an oath, while his other hand firmly grips a stone at his chest; on the stone is engraved “Honesty.”" },
  28: { ask: ["What did God tell man is wisdom?", 28, 28], cloze: ["the fear of the Lord", "depart from evil"],
       keys: [["Mine", "There is a mine for silver; man can dig out the treasures of the earth", "28:1–11"], ["Search", "Where can wisdom be found?", "28:12–22"], ["Reverence", "The fear of the Lord, that is wisdom; to depart from evil is understanding", "28:23–28"]],
       pic: "A miner digs sparkling gems out of the depths of the earth; looking up, he sees a beam of light above him, and in the light are written the words “The fear of the Lord.”" },
  29: { ask: ["What did Job put on as his clothing?", 14, 14], cloze: ["put on righteousness", "as a robe"],
       keys: [["Former Days", "Oh that I were as in the months of old", "29:1–6"], ["Help", "I delivered the poor who cried, and the fatherless also", "29:7–17"], ["Clothing", "I put on righteousness as my clothing; my justice was as a robe and a diadem", "29:14"]],
       pic: "A man wears a shining robe with “Righteousness” written on it; he bends down to help up an old man who has fallen, and behind him the people listen in silence." },
  30: { ask: ["Job cries to God. How does God respond?", 20, 20], cloze: ["I cry to you", "do not answer me"],
       keys: [["Mocked", "Those who are younger than I have me in derision", "30:1–15"], ["Lament", "I cry to you, and you do not answer me", "30:16–23"], ["Mourning", "My harp has turned to mourning", "30:24–31"]],
       pic: "A harp with broken strings leans against the wall; a man sits beside it singing softly, while rain falls outside the window." },
  31: { ask: ["Job says that the one who made him in the womb also made whom?", 15, 15], cloze: ["made me in the womb", "make him"],
       keys: [["Covenant", "I made a covenant with my eyes", "31:1–12"], ["Equal", "Didn’t he who made me in the womb make him?", "31:13–23"], ["Gold", "I have not made gold my hope, nor put my confidence in fine gold", "31:24–40"]],
       pic: "A man ties a thin cord in front of his own eyes; with his other hand he eats at the same table, sitting side by side with his servant." },
  32: { ask: ["According to Elihu, what gives man understanding?", 8, 8], cloze: ["a spirit in man", "Spirit of the Almighty"],
       keys: [["Anger", "Elihu’s anger burns against Job and the three friends", "32:1–5"], ["Spirit", "There is a spirit in man, and the Spirit of the Almighty gives understanding", "32:6–10"], ["Frank", "I will not respect any man’s person, nor flatter anyone", "32:11–22"]],
       pic: "A young man stands up before four seated elders; there is a ring of faint light on his chest, and he raises his hand to speak.",
       who: "Elihu" },
  33: { ask: ["God says, “Deliver him from going down to the pit.” What does he say he has found?", 24, 24], cloze: ["from going down to the pit", "found a ransom"],
       keys: [["Dream", "God speaks once, yes twice, in a dream, in a vision of the night", "33:13–18"], ["Ransom", "Deliver him from going down to the pit; I have found a ransom", "33:19–24"], ["Light", "My life will see the light", "33:25–33"]],
       pic: "In a dream at night a man sees a beam of light shining on the edge of a deep pit, and a hand reaches down and pulls him up.",
       who: "Elihu" },
  34: { ask: ["What does Elihu say God would never do?", 10, 10], cloze: ["do wickedness", "commit iniquity"],
       keys: [["Just", "Far be it from God to do wickedness, or from the Almighty to commit iniquity", "34:1–12"], ["Sees", "God’s eyes are on the ways of a man", "34:13–30"], ["Rebuke", "Elihu rebukes Job for speaking without knowledge and multiplying his words against God", "34:31–37"]],
       pic: "A young man holds a pair of scales up high, and the two sides look balanced; but the sufferer below looks down at his own hands.",
       who: "Elihu" },
  35: { ask: ["According to Elihu, who gives songs in the night?", 10, 10], cloze: ["Where is God my Maker", "songs in the night"],
       keys: [["Gain", "What do man’s righteousness and man’s sin add to God or take from him?", "35:1–8"], ["Ask", "No one says, “Where is God my Maker?”", "35:9–13"], ["Song", "He gives songs in the night", "35:10–16"]],
       pic: "At a window deep in the night, a person sings softly in the dark, and the stars in the sky light up one by one.",
       who: "Elihu" },
  36: { ask: ["According to Elihu, by what does God deliver the afflicted?", 15, 15], cloze: ["delivers the afflicted", "opens their ear"],
       keys: [["Mighty", "God is mighty, and doesn’t despise anyone", "36:1–7"], ["Deliver", "God delivers the afflicted by their affliction", "36:8–16"], ["Rain", "The rain comes from the clouds and pours down abundantly on man", "36:24–33"]],
       pic: "Under a dark cloud, raindrops fall through the cloud layer onto the fields; a suffering man opens both hands and lifts his face to catch the rain, with both tears and a smile on his face.",
       who: "Elihu" },
  37: { ask: ["According to Elihu, what will the Almighty not do to people?", 23, 23], cloze: ["can’t reach", "will not oppress"],
       keys: [["Thunder", "Hear the noise of God’s voice, the sound that goes out of his mouth; he thunders", "37:1–13"], ["Stand", "Listen to this, Job; stand still and consider", "37:14–20"], ["Reverence", "Men revere him; he is exalted in power, in justice and great righteousness", "37:21–24"]],
       pic: "Under a sky rolling with thunder, a man stands in the wilderness with his hands at his sides, looking up as a streak of light splits the dark clouds.",
       who: "Elihu" },
  38: { ask: ["What does the LORD say to the sea?", 11, 11], cloze: ["You may come here", "no further"],
       keys: [["Whirlwind", "The LORD answers Job out of the whirlwind", "38:1–3"], ["Question", "Where were you when I laid the foundations of the earth?", "38:4–7"], ["Boundary", "You may come here, but no further", "38:8–11"]],
       pic: "A huge figure in the whirlwind stretches out a hand toward the sea and the stars; on the ground a tiny man kneels, looking up and listening." },
  39: { ask: ["What does the LORD ask about the wild donkey?", 5, 5], cloze: ["set the wild donkey free", "loosened the bonds"],
       keys: [["Wild Donkey", "Who has set the wild donkey free?", "39:1–8"], ["Wild Ox", "Will the wild ox be content to serve you?", "39:9–12"], ["Hawk", "Is it by your wisdom that the hawk soars?", "39:26–30"]],
       pic: "In the wilderness a wild donkey runs free, and high above a hawk circles; the man watching from far off draws back his hand, and his clenched fist slowly opens." },
  40: { ask: ["According to the LORD, who made behemoth?", 15, 15], cloze: ["admit to you", "save you"],
       keys: [["Hand on Mouth", "I am of small account; I lay my hand on my mouth", "40:1–5"], ["Made", "See now behemoth, which I made as well as you", "40:6–19"], ["Admit", "Then I will admit to you that your own right hand can save you", "40:14, 40:20–24"]],
       pic: "A man presses his hand over his own mouth and looks up to see a huge behemoth standing quietly at the water’s edge, with a pair of great hands sheltering it." },
  41: { ask: ["According to the LORD, to whom does everything under the heavens belong?", 11, 11], cloze: ["first given to me", "under the heavens is mine"],
       keys: [["Leviathan", "Can you draw out Leviathan with a fish hook?", "41:1–10"], ["Repay", "Who has first given to me, that I should repay him?", "41:11"], ["King", "He is king over all the sons of pride", "41:12–34"]],
       pic: "A huge Leviathan glides beneath the water; on the surface a man holds an empty fish hook, and from the sky overhead a hand reaches out and holds all of this steady." },
  42: { ask: ["Job had heard of God by the hearing of the ear. What does he say happens now?", 5, 5], cloze: ["by the hearing of the ear", "my eye sees you"],
       keys: [["Know", "I know that you can do all things", "42:1–4"], ["See", "I had heard of you by the hearing of the ear, but now my eye sees you", "42:5–6"], ["Intercession", "Job prays for his friends, and the LORD restores his prosperity", "42:7–17"]],
       pic: "A man stands in the morning light with both hands raised to heaven; beside him three friends stand with heads bowed as he prays for them, and in the distance is a house whose lamps are lit again." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
