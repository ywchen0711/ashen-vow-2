// Story bible for the AI-voiced NPCs (js/npcai.js). Spoiler-safe: an NPC is only told chapters the player has reached.
// Each chapter's `known` is what is common knowledge when that chapter BEGINS (the outcome of the chapter before and
// the situation now), never how the chapter itself turns out. STEPS carry the finer progress inside a chapter.
// Every flag read here is set by the story scripts (js/story3*.js) or by a map trigger's `once` (js/maps3*.js);
// `has_<id>` is set by E.join.

export const WORLD = {
  zh: '這裡是奧倫，舊大陸南方的大陸。北邊隔海是瓦恩這些北方國家，以前有船往來，現在幾乎斷了。' +
    '三年前，天上的紅月「燼月」碎了。碎片像火雨一樣落進南方的海和奧倫的大地。從此以後，每到夜裡，奧倫與舊大陸之間的海就發著紅光，大家叫它「誓火之海」。海上漂著燙人的火星，飛空艇的氣囊會被燒穿，只能走海路。' +
    '統治奧倫的是「白盟」，首領是「誓約者瑟蘭德」，底下有誓約騎士團與各地的白盟祭司。白盟收集落下的碎片，放進每個人的手掌裡，叫做「誓燼」。孩子多半在七歲時放誓燼，在祭司面前立下一個誓言：「一輩子當漁夫」、「每天幫媽媽打水」、「永不罷工」、「每年交足規定的麥子」……進港的外地人也得立「港之誓」。' +
    '每個誓言都抄成兩份：一份是手裡的誓燼，另一份叫「誓印」，送到首都白光之都的誓約書庫保管。' +
    '守住誓言，誓燼只是微微發溫；違背了，誓燼就會發燙，把整個人燒成灰色的人像，叫「灰化者」。白盟把灰化者立在廣場和路邊示眾，腳邊掛著牌子，寫著他違背了哪一條誓。大家不再吵架，也沒人敢說謊……可是笑的人也少了。老一輩還記得沒有誓燼的日子，那時候大家說話算話，靠的是臉皮跟交情。' +
    '奧倫的地方：白帆港是最大的港口，白色城牆，夜裡安靜得嚇人，城門口有祭司替外地人立誓；白光之都是首都，整座城都是白色大理石，有白光大聖堂和誓約書庫；灰麥原是一望無際的麥田，交不出收成的農夫就站在自己田裡變成了灰；麥田那頭的避風村，以前會收留逃誓的人；南邊鳴蟬林旁的畫眉村是獵人的村子，他們從不立誓，只說「話說出口，就用一輩子去做」，林裡住著守護靈「林之母」；東邊的斷誓峽谷底有個礦業小鎮燼門鎮，礦工立了「礦工之誓」替白盟挖燼，債永遠還不完；東南海上的珊瑚群島，島民跟大海約好不向任何人立誓，白盟的船一直找不到那裡。',
  en: "This is Auren, the southern continent. North across the sea lie the lands of the old continent, Varn among them; " +
    "ships used to run between the two, but hardly any do now. " +
    "Three years ago the red moon in the sky, the Ember, broke. Its pieces fell like a rain of fire into the southern sea and onto Auren. " +
    "Ever since, the sea between Auren and the old land glows red at night: people call it the Oathfire Sea. Hot embers drift on the water; " +
    "they burn through an airship's gasbag, so the only way across is by ship. " +
    "Auren is ruled by the Pale Concord, led by the Oathwright Serand, with its Oath Knights and its priests in every town. " +
    "The Concord gathers the fallen splinters and sets one in every citizen's palm: an oath-ember. Most children get theirs at seven, " +
    "and swear one oath on it before a priest: 'a fisherman all my life', 'fetch water for Mum every day', 'never strike', " +
    "'hand over my wheat quota every year'. Strangers entering a port must swear the Harbour Oath. " +
    "Every oath is written twice: once as the ember in your hand, once as an oath-seal kept in the Oath Archive in the capital, Lumenhold. " +
    "Keep your oath and the ember only feels warm. Break it and the ember burns, and turns the whole person into a grey statue: one of the Ashened. " +
    "The Concord stands the Ashened in squares and by the roads as a warning, with a plaque saying which oath they broke. " +
    "Nobody argues any more and nobody dares lie... but nobody laughs much either. On a day you are sick and miss your oath, your hand burns all night. " +
    "Old folk remember the years before the embers, when people kept their word for the sake of face and friendship. " +
    "Places: Whitesail is the greatest port, with white walls, eerily quiet streets at night, and priests at the gate swearing in strangers. " +
    "Lumenhold, the capital, is all white marble, with the Cathedral of Light and the Oath Archive. " +
    "The Ashwheat plains roll to the horizon; farmers who miss their harvest quota turn to ash in their own fields. " +
    "Haven, at the far edge of the wheat, used to take in oathbreakers. " +
    "Thrush, beside the Cicada Wood in the south, is a village of hunters who swear no oaths at all ('say it once, and spend your life doing it'); " +
    "the wood's guardian spirit is the Wood Mother. " +
    "In Brokenvow Canyon to the east lies Cindergate, a mining town whose miners swore the Miner's Oath to dig embers for the Concord until a debt that never shrinks is paid. " +
    "Out in the southeastern sea, the people of the Coral Isles promised the sea never to swear to anyone, and Concord ships have never found them.",
};

export const CHAPTERS = [
  {
    n: 1, at: (f) => true,
    zh: { title: '漂流船', known: '紅隼港來了一艘從南方漂來的船，船帆燒焦，船身畫著陌生的白色紋章，船上的水手全成了灰色的人像，手裡握著發紅光的碎片。北方瓦恩的曙衛隊長海爾收到工匠朵琳的信，趕到港口調查。', place: '紅隼港是舊大陸最南端的港口，漁夫、碼頭和小店；這幾晚南方的海一直發紅光，大家心裡都發毛。' },
    en: { title: 'The Drifting Ship', known: 'A ship has drifted into Kestrel from the south: sails scorched, a strange white crest on the hull, and every sailor aboard turned into a grey figure clutching a glowing red splinter. Hale, captain of the Dawnguard of Varn, has come at Dorrin the artisan\'s letter to look into it.', place: 'Kestrel Harbour, the southernmost port of the old land: fishermen, piers, small shops. The southern sea has glowed red these past nights, and people are uneasy.' },
  },
  {
    n: 2, at: (f) => !!f.c2_voyage,
    zh: { title: '白帆港', known: '漂流船上躲著一個奧倫來的女孩瑟拉，她的誓燼裂了，手正慢慢變灰。她為了弟弟托比的藥替白盟當信使，白盟卻把托比關進了白帆港的監牢。海爾和朵琳答應幫她，搭朵琳的海燕號航行五天，越過誓火之海，夜裡抵達白帆港。', place: '白帆港是奧倫最大的港口，白色城牆在夜裡發亮，街上安靜得讓人發毛；廣場上立著灰化者示眾，城門口的祭司要外地人立「港之誓」。' },
    en: { title: 'Whitesail', known: 'Hiding on the drifting ship was Sela, a girl from Auren whose oath-ember has cracked; her hand is slowly turning grey. She swore to be the Concord\'s courier in exchange for medicine for her little brother Toby, but they threw Toby in the Whitesail jail anyway. Hale and Dorrin promised to help, and sailed five days across the Oathfire Sea on Dorrin\'s Petrel, reaching Whitesail by night.', place: 'Whitesail, the greatest port of Auren: white walls shining at night, streets so quiet it is eerie, Ashened statues in the square, and a priest at the gate swearing every stranger to the Harbour Oath.' },
  },
  {
    n: 3, at: (f) => !!f.c3_start,
    zh: { title: '麥田裡的灰像', known: '一行人從地下水道溜進白帆港，在監牢裡救出了被關的魔物學者歐文，可是托比已經被押去首都白光之都的誓約書庫。警鐘響起，他們從排水溝逃出城，往南到灰麥原另一頭的避風村躲避。', place: '灰麥原的麥田裡站著交不出收成而變灰的農夫；避風村三個月前被白盟放火燒了，只剩村長葛蕾塔婆婆、老人和孩子。' },
    en: { title: 'Ash in the Wheat', known: 'The party slipped into Whitesail through the Undercity and freed Owen, a beast scholar jailed for his writings, but Toby had already been sent to the Oath Archive in the capital, Lumenhold. With the alarm ringing they escaped through a drain and fled south across the wheat to Haven.', place: 'In the Ashwheat plains, farmers who missed their quota stand grey in the fields. Haven was burned by the Concord three months ago; only Granny Greta, the village head, a few old folk and the children are left.' },
  },
  {
    n: 4, at: (f) => !!f.c4_open,
    zh: { title: '鳴蟬林', known: '海爾答應重建避風村，還從古風車的稻草王手裡奪回了來年要播的麥種。畫眉村的獵人來報信：鳴蟬林的守護靈林之母發了瘋，進林子的獵人都回不來，白盟的騎士也在附近打轉。', place: '畫眉村是藏在鳴蟬林邊的獵人村，村民從不立誓；林子裡傳出刺耳的蟬鳴，像有人用指甲刮著耳朵。' },
    en: { title: 'The Cicada Wood', known: 'Hale promised to rebuild Haven, and the party won back the village\'s seed grain from the Strawking in the old windmill. Then a hunter from Thrush brought word: the Wood Mother, guardian of the Cicada Wood, has gone mad, hunters who go in never come back, and Concord knights are prowling nearby.', place: 'Thrush, the hunters\' village at the edge of the Cicada Wood, where nobody swears oaths. A shrill drone of cicadas pours out of the wood, like a nail scraped down your ear.' },
  },
  {
    n: 5, at: (f) => !!f.c5_open,
    zh: { title: '斷誓峽谷', known: '獵人蘿溫加入了一行人。她們治好了林之母，從她身上取出白盟打進去的燼核；蘿溫的哥哥凱德是白盟的誓約騎士，他取走了燼核，放他們離開，卻說下次見面誓言會逼他動手。一行人跟著獵人小徑翻過東邊的山，來到斷誓峽谷。', place: '燼門鎮在紅褐色的峽谷底，空中飄著細細的火星；礦工手掌都亮著紅光，立了「礦工之誓」替白盟挖燼，債越挖越多。' },
    en: { title: 'Brokenvow Canyon', known: 'Rowan, a hunter of Thrush, joined the party. They freed the Wood Mother from the ember-core the Concord had driven into her. Rowan\'s brother Cade, an Oath Knight, took the core but let them go, warning that next time his oath would make him kill them. The party crossed the mountains east by the hunters\' path to Brokenvow Canyon.', place: 'Cindergate lies at the bottom of red-brown cliffs with fine embers drifting in the air. Every miner\'s palm glows: they swore the Miner\'s Oath to dig embers for the Concord, and their debts only grow.' },
  },
  {
    n: 6, at: (f) => !!f.c6_begin,
    zh: { title: '珊瑚之歌', known: '一直混在礦工裡的老朋友武僧塔爾加入了，一行人打倒了礦坑監工和最深處的燼塊巨像。礦工們燒了欠債的帳本，不再替白盟挖燼，還把運礦船借給他們，順著河流出海到了珊瑚群島。瑟拉手上的灰已經爬過了手腕。', place: '珊瑚村的島民赤著腳，手上沒有誓燼，跟大海約好不向任何人立誓；海風很乾淨，可是最近海底有一隻大眼睛盯著東邊淺海的古神殿。' },
    en: { title: 'Coral Song', known: 'Tal, an old friend who had been hiding among the miners, rejoined, and the party brought down the mine overseer and the ember colossus in the deepest vein. The miners burned their debt ledger, stopped digging for the Concord, and lent the party their ore barge down the river to the Coral Isles. The grey on Sela\'s hand has crept past her wrist.', place: 'Coral Village: barefoot islanders with no embers in their hands, who promised the sea never to swear to anyone. The sea wind is clean, but lately a huge eye on the sea floor watches the old temple in the eastern shallows.' },
  },
  {
    n: 7, at: (f) => !!f.c7_begin,
    zh: { title: '白光之都', known: '朵琳帶著北方的老朋友蜜兒和奈菈趕來會合。一行人打倒了沉沒神殿裡的深海之眼，潮鏡照出了真相：誓約者瑟蘭德要把所有誓燼熔成一顆新的月亮「審月」，而托比被關在誓約書庫裡，身體已經一半變灰。他們搭船到了白盟的首都。瑟拉的灰已經爬到了手肘。', place: '白光之都整座城都是白色大理石，乾淨得連一粒灰塵都沒有，廣場上卻站著一排排灰像；誓約騎士守著白光大聖堂，沒有誓燼的人連台階都不許踏上。' },
    en: { title: 'Lumenhold', known: 'Dorrin returned with Miel and Nyra, old friends from the north. The party defeated the Deep Eye in the sunken temple, and the Tide Mirror showed the truth: the Oathwright Serand means to melt every ember into a new moon, the Judging Moon, and Toby is held in the Oath Archive, already half grey. They sailed to the Concord\'s capital. The grey on Sela\'s arm has reached her elbow.', place: 'Lumenhold is all white marble, so clean there is not a speck of dust, yet rows of grey figures stand in its squares. Oath Knights guard the Cathedral of Light; no one without an ember may set foot on its steps.' },
  },
  {
    n: 8, at: (f) => !!f.c8,
    zh: { title: '灰之夜', known: '北方曙衛隊的布琳帶著船隊在港口牽制騎士，一行人闖進白光大聖堂底下的誓約書庫。凱德打碎了自己的誓印、加入了他們，也救出了托比；可是瑟蘭德把書庫裡所有的誓印都帶走了，說要拿去鍛造審月，還叫瑟拉到誓火山找他。就在這一夜，奧倫所有的誓燼同時燒了起來。', place: '天上沒有月亮，大地升起無數紅光，灰像下不停的雪一樣落下；避風村又著火了，灰裡爬出了怪物，逃來的人一個個開始變灰。' },
    en: { title: 'Night of Ash', known: 'While Brin of the northern Dawnguard drew the knights off with her fleet, the party broke into the Oath Archive beneath the Cathedral of Light. Cade shattered his own oath-seal and joined them, and Toby was saved; but Serand carried off every seal in the Archive to forge the Judging Moon, and told Sela to come to him at the Oathfire Forge. That same night, every oath-ember in Auren began to burn at once.', place: 'There is no moon; countless red lights rise from the land and ash falls like snow that will not stop. Haven is burning again, monsters crawl out of the ash, and the people who fled there are turning grey one by one.' },
  },
  {
    n: 9, at: (f) => !!f.c9,
    zh: { title: '誓火山', known: '一行人守住了避風村。瑟拉倒下、幾乎整個人化成灰，是北方來的伊爾賽唱出她的名字，才把她拉了回來。他們打倒了村子北邊灰燼巢裡的灰化巨龍，灰終於停了。朵琳的新鷦鷯號包上了不怕火星的船殼，載著大家飛向東方的誓火山。', place: '誓火山的山腰流著岩漿，空氣燙得像在燃燒；火山口上空懸著一個還沒成形的紅色球體，奧倫各地的紅光都被它吸了過去。' },
    en: { title: 'The Oathfire Forge', known: 'The party held Haven. Sela collapsed and nearly turned wholly to ash, until Ilse, come from the north, sang her name back to her. They slew the Ash Wyrm in the Ash Nest north of the village, and the ash stopped. Dorrin\'s new Wren, its hull plated against the embers, flew them east to the Oathfire Forge.', place: 'Lava runs down the flanks of the Oathfire Forge and the air burns to breathe. Above the crater hangs a vast red sphere, not yet whole, drawing in threads of red light from all over Auren.' },
  },
  {
    n: 10, at: (f) => !!f.c10_start,
    zh: { title: '審月', known: '一行人在熔爐之心打倒了瑟蘭德。他說故鄉曾被背棄和約的人燒光，所以相信只有恐懼能讓人守約；他死前化成了灰，可是審月已經鍛造完成，升上了誓火之海的正上方，要審判世上每一個誓言。鷦鷯號載著所有同伴飛向了審月。', place: '審月懸在誓火之海上空的雲層上，像一隻睜開的白色眼睛；奧倫每個人手中的誓燼都化成細細的紅線，被它拉向天空。' },
    en: { title: 'The Judging Moon', known: 'The party defeated Serand at the heart of the Forge. His homeland had been burned by people who broke a sworn peace, so he believed only fear makes people keep their word; he turned to ash, but the Judging Moon was already forged and rose to hang over the Oathfire Sea, to judge every oath in the world. The Wren carried every friend up to it.', place: 'The Judging Moon hangs above the clouds over the Oathfire Sea like an open white eye, and every ember in Auren is drawn up to it as a thin red thread.' },
  },
  {
    n: 11, at: (f) => !!f.c10_done || !!f.cleared,
    zh: { title: '尾聲', known: '審月之心碎了，審月化成一場流星雨。那一夜，奧倫每個人手中的誓燼都同時熄滅，瑟拉手上的誓燼也脫落了，灰色褪去。灰化的人沒有回來，可是再也不會有人因為一句話而變成灰。托比回到了姊姊身邊，凱德要回畫眉村，誓火之海又變回了藍色。', place: '避風村正在一點一點重建，南北之間的航線又通了；大家開始學著不靠誓燼，用自己想守的約定過日子。' },
    en: { title: 'Epilogue', known: 'The Judging Heart broke and the Judging Moon fell apart in a rain of shooting stars. That night every oath-ember in Auren went dark at once; Sela\'s came away from her hand and the grey faded. The Ashened did not come back, but no one will ever again turn to ash for a word. Toby is back with his sister, Cade is going home to Thrush, and the Oathfire Sea is blue again.', place: 'Haven is being rebuilt bit by bit, and ships and airships run between north and south again. People are learning to live without embers, by the promises they choose to keep.' },
  },
];

export const STEPS = [
  // ---- chapter 1: Kestrel and the drifting ship
  { ch: 1, at: (f) => true, zh: '朵琳小姐就在紅隼港的鎮上等海爾隊長，在鎮裡四處找找她吧。', en: 'Miss Dorrin is waiting somewhere in Kestrel town. Find her first.' },
  { ch: 1, at: (f) => !!f.has_dorrin, zh: '港務官想請曙衛隊調查那艘漂流船，去碼頭邊找港務官問清楚。', en: 'The harbourmaster wants the Dawnguard to look into the drifting ship. Go and hear him out by the quay.' },
  { ch: 1, at: (f) => !!f.c1_brief, zh: '漂流船停在東邊的碼頭，上船去看看；守夜的說聽見貨艙裡有聲音。', en: 'The drifting ship is tied up at the east pier. Go aboard; the night watchman heard something moving down in the hold.' },
  { ch: 1, at: (f) => !!f.c1_done, zh: '在紅隼港準備好之後，到碼頭找朵琳的海燕號，出航去南方的奧倫。', en: "Get ready in Kestrel, then find Dorrin's Petrel at the pier and set sail south for Auren." },
  // ---- chapter 2: Whitesail
  { ch: 2, at: (f) => !!f.c2_voyage, zh: '白帆港的城門在外港上頭，可是外地人要進城，得先對著誓燼立「港之誓」。', en: 'The city gate is up past the outer harbour, but any stranger who wants in must swear the Harbour Oath on an ember.' },
  { ch: 2, at: (f) => !!f.c2_gate, zh: '被城門趕回來了？外港有個叫小魚的小鬼，知道走私的人怎麼溜進城，去問問他。', en: 'Turned away at the gate? There is a boy called Minnow round the outer harbour who knows how the smugglers get in. Ask him.' },
  { ch: 2, at: (f) => !!f.c2_grate, zh: '排水口的柵欄撬開了，從那裡下到地下水道，小心那隻背上冒火的大鱷魚，盡頭的老井梯子能爬進城裡。', en: 'The drain grate has been prised open. Go down into the Undercity, watch out for the great gator with the smoking back, and climb the old well ladder at the far end into town.' },
  { ch: 2, at: (f) => !!f.c2_city, zh: '監牢在白帆港的東邊，後門的守衛這時候會站著打瞌睡，進去找托比的牢房。', en: "The jail is on the east side of Whitesail, and the back-door guard dozes off at this hour. Go in and find Toby's cell." },
  { ch: 2, at: (f) => !!f.c2_toby, zh: '托比被帶走了；跟隔壁牢房那個沙啞聲音的人談談。牢門的鑰匙在睡著的獄卒腰上。', en: "Toby has been taken away. Talk to the hoarse-voiced prisoner in the next cell. The keys to the cells hang at the sleeping jailer's belt." },
  { ch: 2, at: (f) => !!f.has_owen, zh: '歐文的牢房後面有條排水溝直通城外的海崖，準備好就從那裡逃出白帆港。（沒收品倉庫也許有好東西。）', en: "The drain behind Owen's cell runs right out to the sea cliffs. When you are ready, escape Whitesail that way. (The confiscated-goods store may hold something useful.)" },
  // ---- chapter 3: Haven and the windmill
  { ch: 3, at: (f) => !!f.c3_start, zh: '避風村的麥種被古風車裡的稻草王佔了，沿著大路走到古風車把麥種搶回來；重建村子的事，帶金幣和材料找葛蕾塔婆婆。', en: "Haven's seed grain is in the old windmill, held by the Strawking. Follow the main road to the windmill and win it back. For the rebuilding, bring gold and materials to Granny Greta." },
  { ch: 3, at: (f) => !!f.c3_strawking, zh: '稻草王倒了，把麥種帶回避風村，交給村長葛蕾塔婆婆。', en: 'The Strawking has fallen. Take the seed back to Haven, to Granny Greta, the village head.' },
  { ch: 3, at: (f) => !!f.c3_done, zh: '畫眉村的獵人需要幫忙，往南走，村子在鳴蟬林的西邊；他們的首領叫蘿溫。', en: "The hunters of Thrush need help. Head south; the village is on the west side of the Cicada Wood, and their leader is called Rowan." },
  // ---- chapter 4: Thrush and the Cicada Wood
  { ch: 4, at: (f) => !!f.c4_open, zh: '先去找畫眉村的獵長，他就在村子中間。', en: "Go and see the hunt master of Thrush; he's in the middle of the village." },
  { ch: 4, at: (f) => !!f.c4_wood, zh: '蘿溫認得林子的路，跟著她進鳴蟬林，林之母就在林子最深處。', en: 'Rowan knows the paths. Follow her into the Cicada Wood; the Wood Mother stands at its very heart.' },
  { ch: 4, at: (f) => !!f.c4_done, zh: '獵人小徑打開了，翻過畫眉村東邊的山，就是斷誓峽谷和礦業小鎮燼門鎮。', en: "The hunters' path is open. Cross the mountains east of Thrush to Brokenvow Canyon and the mining town of Cindergate." },
  // ---- chapter 5: Cindergate and the ember mines
  { ch: 5, at: (f) => !!f.c5_open, zh: '燼門鎮上有個新來的大個子礦工，話很少，好像不是本地人，去跟他聊聊；礦坑口有白盟衛兵守著。', en: "There's a big, quiet new miner in Cindergate who doesn't seem to be from here. Go and talk to him; Concord guards are holding the mine mouth." },
  { ch: 5, at: (f) => !!f.c5_mine, zh: '趁今晚換班，從鎮子東南邊的燼礦坑進去，監工帶著礦工的誓約帳本，就在監工室裡。', en: "Slip into the Ember Mines southeast of town at tonight's shift change. The overseer keeps the miners' ledger in his hall." },
  { ch: 5, at: (f) => !!f.c5_overseer, zh: '監工室辦公桌後面有往下的樓梯，燼脈的「心」和守著它的巨像在礦坑最深處。', en: "Behind the overseer's desk a stair leads down. The heart of the seam, and the colossus that guards it, are in the deepest vein." },
  { ch: 5, at: (f) => !!f.c5_done, zh: '礦工們把運礦船借給你們了，到燼門鎮的碼頭找船夫，順著河去東南邊的珊瑚群島。', en: "The miners have lent you their ore barge. Find the boatman at Cindergate's dock and ride down the river to the Coral Isles in the southeast." },
  // ---- chapter 6: Coral Village and the sunken temple
  { ch: 6, at: (f) => !!f.c6_begin, zh: '珊瑚巫女想見你們，她說海告訴她你們會來；去村裡找她。', en: 'The Coral Priestess wants to see you; she says the sea told her you would come. Find her in the village.' },
  { ch: 6, at: (f) => !!f.c6_temple, zh: '請碼頭的船夫送你們到沉沒神殿，潮鏡在神殿最深處，守著它的眼睛不喜歡光，也不喜歡雷。', en: "Ask the boatman at the pier to take you to the Sunken Temple. The Tide Mirror lies at its heart, and the Eye that guards it dislikes light, and lightning more." },
  { ch: 6, at: (f) => !!f.c6_done, zh: '潮鏡讓你們看見了托比；回珊瑚村請船夫送你們去白光之都的港口。', en: "The Mirror showed you where Toby is. Back in Coral Village, ask the boatman to take you to Lumenhold's harbour." },
  // ---- chapter 7: Lumenhold
  { ch: 7, at: (f) => !!f.c7_begin, zh: '從港口往北走進城裡，白光大聖堂在城的最北邊，不過門口有誓約騎士守著。', en: 'Head north from the harbour into the city. The Cathedral of Light stands at the far north end, but Oath Knights guard its door.' },
  { ch: 7, at: (f) => !!f.c7_brin, zh: '騎士們全跑去港口了，大聖堂門口沒人守，趁現在進去，走到最裡面的祭壇前。', en: "The knights have all run to the harbour and the cathedral door is unguarded. Get inside now and go up to the altar at the far end." },
  { ch: 7, at: (f) => !!f.c7_hale, zh: '祭壇滑開，露出往下的階梯，下面就是誓約書庫；托比應該就在書庫深處。', en: 'The altar has slid aside onto a stair down into the Oath Archive. Toby should be somewhere deep inside it.' },
  { ch: 7, at: (f) => !!f.c7_cade, zh: '往書庫更深處走，下樓到「封印之間」，托比就關在那裡。', en: 'Go deeper into the Archive and down to the Hall of Seals. Toby is being held there.' },
  { ch: 7, at: (f) => !!f.c7_done, zh: '托比得救了，可是誓印全被瑟蘭德帶走了；通往東方的大橋已經放下，出城上路吧。', en: 'Toby is safe, but Serand has taken every seal. The great bridge east has been lowered. Leave the city and take the road.' },
  // ---- chapter 8: the Night of Ash
  { ch: 8, at: (f) => !!f.c8, zh: '避風村著火了，灰裡爬出了怪物！把村子裡那三隻灰燼魔物趕走，孩子們躲在水井邊。', en: 'Haven is burning and monsters are crawling out of the ash! Drive off the three ash beasts in the village; the children are hiding by the well.' },
  { ch: 8, at: (f) => !!f.c8_sela, zh: '灰是從村子北邊的田裡湧出來的，那個塌陷的舊採石場就是灰燼巢，進去找出源頭。', en: 'The ash is pouring out of the fields north of the village. The sunken old quarry there is the Ash Nest. Go in and find its source.' },
  { ch: 8, at: (f) => !!f.c8_done, zh: '朵琳的鷦鷯號就停在避風村外的麥田，搭上它飛往東方的誓火山，降落在火山腳的灰燼地上。', en: "Dorrin's Wren sits in the wheat outside Haven. Board it, fly east to the Oathfire Forge, and land on the cinder fields at its foot." },
  // ---- chapter 9: the Oathfire Forge
  { ch: 9, at: (f) => !!f.c9, zh: '爬上誓火山，穿過熔岩隧道，到最深的「熔爐之心」找瑟蘭德。', en: "Climb the Oathfire Forge, through the lava tunnels, down to the Heart of the Forge, and find Serand." },
  { ch: 9, at: (f) => !!f.c9_done, zh: '審月懸在誓火之海上空。準備好之後找朵琳（她在火山旁，任何存檔點也行），搭鷦鷯號飛上去。', en: "The Judging Moon hangs over the Oathfire Sea. When you're ready, find Dorrin (she waits by the Forge, or at any save point) and take the Wren up to it." },
  // ---- chapter 10: the Judging Moon
  { ch: 10, at: (f) => !!f.c10_start, zh: '穿過審月的外環和內環，一路往下走到中心的「審月之心」。', en: 'Cross the Judging Moon\'s outer and inner rings, all the way down to the Heart of the Moon at its centre.' },
  // ---- epilogue and after
  { ch: 11, at: (f) => !!f.c10_done, zh: '審月碎了，誓燼全都熄了。現在大家只想好好過日子。', en: 'The moon is broken and every ember has gone dark. Now people only want to live their lives.' },
  { ch: 11, at: (f) => !!f.cleared, zh: '沒有急事了：可以幫葛蕾塔把避風村蓋完、去鬥技場或碼頭釣魚；聽說西南邊海岸的灰燼海蝕洞深處，有個很大的東西在呼吸。', en: "Nothing urgent now: help Greta finish rebuilding Haven, try the arena or fish off the pier. They say something huge breathes deep in the Ashen Sea Cave on the southwest coast." },
];
