// Chapter 10, "The Judging Moon": the Wren flies up, each friend answers the moon about the promise they keep,
// the Judging Heart falls. Then the epilogue (SCRIPTS.epilogue, played by main.js's ending()) and, after the
// credits, the Ash King's sea cave.
import { L, NAMES } from './i18n.js';
import { S, fullHeal } from './party.js';
import { F } from './field.js';
import { MAPS } from './maps.js';
import { SCRIPTS, def, has, chapter } from './scriptkit.js';

Object.assign(NAMES, { 審月之心: 'The Judging Heart', 瑟蘭德的聲音: "Serand's Voice", 村民們: 'Villagers', 曙衛隊員: 'Dawnguard' });

// a line from a friend only if they are travelling with you
const by = async (E, id, who, zh, en) => { if (has(id)) await E.say(who, L(zh, en)); };

// ---------- the way up ----------
// once every module has loaded (main.js sets the field hooks and maps3.js defines the world last):
// Dorrin waits beside the Forge on the world map after chapter 9, and boarding the Wren offers the flight
setTimeout(() => {
  const w = MAPS.world;
  if (w) {
    const prev = w.extra;
    w.extra = (f) => [...(prev ? prev(f) : []), ...(f.c9_done && !f.c10_done ? [{ id: 'c10_dorrin', sprite: 'scout5', x: 70, y: 25, dir: 'l', talk: 'c10_dorrin', fixed: true }] : [])];
  }
  const board = F.onBoard;
  F.onBoard = () => {
    if (board) board();
    if (S.flags.c9_done && !S.flags.c10_done && F.runScript) F.runScript('c10_dorrin');
  };
}, 0);
def('c10_dorrin', async (E) => {
  const r = await E.ask('朵琳', L('審月就在誓火之海的正上方。鷦鷯號的新船殼撐得住。……要出發了嗎？', 'The Judging Moon hangs right over the Oathfire Sea. The Wren\'s new hull will hold. ...Ready to go?'), [L('飛往審月', 'Fly to the moon'), L('再準備一下', 'Not yet')]);
  if (r === 0) await SCRIPTS.c10_begin(E);
});
// after chapter 9 any save point outside the moon offers the flight (chapter 9's ending can also call c10_begin)
const save0 = SCRIPTS.save;
def('save', async (E, e) => {
  if (S.flags.c9_done && !S.flags.c10_done && !String(S.map).startsWith('moon')) {
    const r = await E.ask('朵琳', L('鷦鷯號隨時可以起飛。要飛往審月嗎？', 'The Wren can lift off any time. Fly to the Judging Moon?'), [L('出發', 'Fly'), L('還沒', 'Not yet')]);
    if (r === 0) { await SCRIPTS.c10_begin(E); return; }
  }
  await save0(E, e);
});
def('c10_begin', async (E) => {
  if (S.flags.c10_start) {
    await E.say('朵琳', L('抓穩了——鷦鷯號，上升！', 'Hold on — Wren, climb!'));
    await E.warp('moon1', 12, 18, 'u');
    return;
  }
  await chapter(E, 10, '審月', 'The Judging Moon');
  await E.warp('wren_deck', 8, 6, 'u');
  E.music('airship');
  await E.say(null, L('誓火之海的上空。審月懸在雲層之上，像一隻睜開的白色眼睛。\n奧倫每一個人手中的誓燼，都化成細細的紅線，被它拉向天空。', 'High over the Oathfire Sea. The Judging Moon hangs above the clouds like an open white eye.\nFrom every hand in Auren, the oath-embers rise as thin red threads, drawn up into the sky.'));
  await by(E, 'dorrin', '朵琳', '新的船殼撐得住！老爸要是看到，一定會說「笨蛋，鉚釘歪了」。', "The new hull's holding! If Dad saw it he'd say, \"Idiot, the rivets are crooked.\"");
  await by(E, 'owen', '歐文', '那些紅線……是誓言本身。它在收集每一個說過的「我發誓」。', "Those red threads... they're the oaths themselves. It's gathering every \"I swear\" ever spoken.");
  await by(E, 'sela', '瑟拉', '……我的手在發燙。它也在拉我。', "...My hand is burning. It's pulling at me too.");
  await E.say('海爾', L('瑟拉。撐住。', 'Sela. Hold on.'));
  await by(E, 'sela', '瑟拉', '我沒事。我答應過托比，要回去陪他吃早餐的。……這次，我想自己守住。', "I'm fine. I promised Toby I'd be back for breakfast. ...This time I want to keep it myself.");
  await by(E, 'cade', '凱德', '審月會審判每一個誓言。守住的留下，違背的燒成灰。瑟蘭德說，這就是「公正」。', 'The Judging Moon judges every oath. Kept ones stay; broken ones burn to ash. Serand called that justice.');
  await by(E, 'rowan', '蘿溫', '哥，那你覺得呢？', 'And what do you think, brother?');
  await by(E, 'cade', '凱德', '……我覺得，一個人要是因為怕被燒掉才守約，那他守的就不是約定，是籠子。', "...I think if a man keeps his word only because he's afraid of burning, he isn't keeping a promise. He's keeping a cage.");
  E.shake(10); E.sfx('boom');
  await E.say('朵琳', L('要降落了！所有人，抓緊！', "We're setting down! Everyone, hold tight!"));
  S.flags.c10_start = true;
  await E.warp('moon1', 12, 18, 'u');
  E.music('deities');
  await E.say(null, L('審月的表面冰冷又光滑。腳下傳來低沉的心跳聲。\n遠處，有個聲音在說話——像是一千個人同時開口。', "The moon's surface is cold and smooth. A low heartbeat rises from beneath your feet.\nFar off a voice speaks, like a thousand people talking at once."));
  await E.say('審月', L('來者。報上你們的誓言。我會一一秤量。', 'You who come. Name your oaths. I will weigh each one.'));
});
// the Wren waits at the landing: back to Auren if you need to rest
def('c10_wren', async (E) => {
  const r = await E.ask('朵琳', L('要先回奧倫整頓一下嗎？從任何一個存檔點都能再飛上來。', 'Head back to Auren to regroup? You can fly up again from any save point.'), [L('回去', 'Go back'), L('繼續前進', 'Press on')]);
  if (r !== 0) return;
  E.setShip('world', 69, 26);
  await E.warp('world', 69, 27, 'd');
});

// ---------- the moon weighs each friend ----------
// one friend steps forward and answers; a friend not in the party is simply not asked
async function weigh(E, id, who, ask, lines) {
  if (!has(id)) return;
  E.sfx('special'); E.flash('#f0f0d8', 8);
  await E.say('審月', L(ask[0], ask[1]));
  for (const [z, e, w] of lines) await E.say(w || who, L(z, e));
}
def('c10_v1', async (E) => {
  await weigh(E, 'dorrin', '朵琳', ['機巧師。妳對誰發過誓？', 'Artisan. To whom did you swear?'], [
    ['我沒發過誓。我只是答應過老爸，要讓鷦鷯號一直飛下去。', "I never swore. I just told my dad I'd keep the Wren flying."],
    ['他忘了我的名字那幾年，我也沒停過。沒有誓燼燒我，是我自己不想停。', "All those years he couldn't remember my name, I didn't stop. No ember was burning me. I just didn't want to."],
    ['這種東西，你秤得出來嗎？', 'Can you weigh something like that?'],
  ]);
  await E.say('審月', L('……無誓之約。不可秤量。', '...A promise without an oath. It cannot be weighed.'));
});
def('c10_v2', async (E) => {
  await weigh(E, 'owen', '歐文', ['學者。你違背了白盟的戒律，教人誓燼可以碎裂。', 'Scholar. You broke the Concord\'s law. You taught that an ember can break.'], [
    ['我的老師臨死前，要我把魔物圖譜寫完。他說：「知道的事，就該讓所有人知道。」', 'When my teacher was dying he asked me to finish the bestiary. He said, "What is known should be known to everyone."'],
    ['白盟把我關起來，燒掉了我的筆記。我就在牢房的牆上重寫。', 'The Concord locked me up and burned my notes. So I wrote them again on my cell wall.'],
    ['如果這叫「違誓」，那我很樂意再違背一百次。', "If that is oath-breaking, I'd gladly break it a hundred times more."],
  ]);
});
def('c10_v3', async (E) => {
  await weigh(E, 'tal', '塔爾', ['武僧。你守著泉鏡，為了什麼？', 'Monk. You guard the Lenses. For what?'], [
    ['奧羅師父臨走時說：「守護不是命令，是選擇。」', 'Master Oro said, before he left us: "Guarding is not an order. It is a choice."'],
    ['我每天早上都重新選一次。今天也一樣。', 'I choose it again every morning. Today as well.'],
  ]);
  await weigh(E, 'miel', '蜜兒', ['修女。妳治癒過妳的敵人。為什麼？', 'Sister. You have healed your enemies. Why?'], [
    ['伊索爾德院長倒下的時候，對我說：「不要恨他們。」', 'When Prioress Ysolde fell, she told me: "Don\'t hate them."'],
    ['那不是一道命令。是她最後送給我的禮物。我一直帶著它。', 'It was not an order. It was the last gift she gave me. I have carried it ever since.'],
  ]);
  E.shake(6);
  await E.say(null, L('白色的地面開始龜裂，裂縫裡透出紅光。審月在動搖。', 'The white ground begins to crack, red light seeping through. The moon is shaken.'));
});
def('c10_v4', async (E) => {
  await weigh(E, 'nyra', '奈菈', ['喚靈師。精靈聽從妳的誓約嗎？', 'Caller. Do the spirits obey your oath?'], [
    ['不，牠們不聽我的。牠們是我的朋友。', "No. They don't obey me. They're my friends."],
    ['高文爺爺教我，要記得每一個離開的人。我答應過他，就算很痛，也不會忘記。', 'Grandpa Gowan taught me to remember everyone who leaves. I promised him I would, even when it hurts.'],
  ]);
});
def('c10_v5', async (E) => {
  await weigh(E, 'brin', '布琳', ['騎士。妳曾經對國王舉起槍。妳是叛徒。', 'Knight. You once raised your lance against your king. You are a traitor.'], [
    ['是啊。那天我選了海爾，沒選命令。', 'Yes. That day I chose Hale over an order.'],
    ['我答應過他一杯酒。三年了，那傢伙還欠我一次喝個痛快。我可不會讓他燒成灰賴掉。', "I promised him a drink. Three years on he still owes me a proper night of it. I won't let him turn to ash to dodge it."],
  ]);
});
def('c10_v6', async (E) => {
  if (has('cade') && has('rowan')) {
    E.sfx('special'); E.flash('#f0f0d8', 8);
    await E.say('審月', L('誓約騎士。你立下騎士之誓，又親手打破它。你的灰，本該在這裡落下。', 'Oath Knight. You swore the Knight\'s Oath and broke it with your own hand. Your ash should fall here.'));
    await E.say('凱德', L('我小時候答應過蘿溫，打獵之後一定會回家。後來我穿上白盟的鎧甲，就再也沒回去過。', "When I was a boy I promised Rowan I'd always come home after the hunt. Then I put on the Concord's armour, and never went back."));
    await E.say('蘿溫', L('笨蛋哥哥。你現在不就回來了。', "Idiot brother. You came back, didn't you."));
    await E.say('凱德', L('……嗯。我回來了。這個約定，我遲到了十年。可我沒有違背它。', "...Yes. I came back. I'm ten years late on that promise. But I never broke it."));
  } else {
    await weigh(E, 'rowan', '蘿溫', ['獵人。妳在等誰？', 'Hunter. Who are you waiting for?'], [['我哥哥。他答應過會回家。我也答應過，會一直等他。', 'My brother. He promised he would come home. And I promised I would wait.']]);
    await weigh(E, 'cade', '凱德', ['騎士。你為何背棄白盟？', 'Knight. Why did you forsake the Concord?'], [['我的誓言是保護無辜的人。白盟要我燒掉的，正是他們。', 'My oath was to protect the innocent. The Concord wanted me to burn them.']]);
  }
});
def('c10_v7', async (E) => {
  await weigh(E, 'ilse', '伊爾賽', ['記名師。妳記住了多少名字？', 'Namekeeper. How many names do you keep?'], [
    ['每一個。包括那些已經變成灰的人。', "Every one. Even those who have already turned to ash."],
    ['你把他們稱作「違誓者」。我只叫他們的名字。漢娜、老傑克、水手長布蘭……', 'You call them oath-breakers. I only call them by their names. Hanna. Old Jack. Bran the bosun...'],
    ['只要還有人記得，他們就不只是灰。', "As long as someone remembers, they are more than ash."],
  ]);
  E.shake(12); E.sfx('boom');
  await E.say('審月', L('……不可秤量。不可秤量。不可秤量。', '...Cannot be weighed. Cannot be weighed. Cannot be weighed.'));
  await E.say(null, L('通往審月之心的路打開了。', 'The way to the heart of the moon lies open.'));
});

// ---------- the heart ----------
def('c10_heart', async (E) => {
  E.music(null);
  await E.say(null, L('審月的中心。一顆巨大的心臟懸在半空，由無數紅色碎片拼成，每一片都在低語著不同的誓言。', 'The centre of the moon. A vast heart hangs in the air, pieced together from countless red splinters, each one whispering a different oath.'));
  await E.say('瑟蘭德的聲音', L('……你們來了。我已經不在了，可審月還記得我的願望。', '...You came. I am gone, but the moon still remembers what I wished.'));
  await E.say('瑟蘭德的聲音', L('讓每一句承諾都有代價。讓背叛的人再也無處可逃。這樣，就再也不會有村子在一夜之間被出賣、被燒光。', 'Let every promise carry a price. Let no betrayer escape again. Then no village will ever again be sold out and burned in a single night.'));
  await E.say('海爾', L('……我燒過一個村子。不是因為有人背叛，是因為我太聽話。', '...I burned a village once. Not because anyone betrayed me. Because I obeyed too well.'));
  await E.say('海爾', L('你的審月，三年前一定會把我留下。因為我從來沒有違背過一道命令。', 'Your moon would have spared me three years ago. I never once broke an order.'));
  await E.say('海爾', L('一個用恐懼秤量的世界，留下來的不是守約的人。是不敢反抗的人。', 'A world weighed by fear does not keep the people who keep their word. It keeps the people who dare not refuse.'));
  if (has('sela')) {
    await E.say('瑟拉', L('瑟蘭德。我偷過東西，說過謊，也違背過誓言。', 'Serand. I have stolen, I have lied, and I broke my oath.'));
    await E.say('瑟拉', L('可是我對托比說的「我會回來」——那句話沒有誓燼，也沒有人逼我。我會守住它，因為我想。', 'But when I told Toby "I\'ll come back" — there was no ember in that, and no one made me say it. I will keep it because I want to.'));
  }
  await E.say('審月之心', L('……秤……量……不……能……全部……化為……灰……', '...Cannot... weigh... Then... all... become... ash...'));
  E.flash('#f83800', 14); E.shake(20); E.sfx('boom');
  await E.battle('judgingheart', { bg: 'moon' });
  await SCRIPTS.c10_after(E);
});
def('c10_after', async (E) => {
  E.music(null);
  E.shake(30); E.sfx('boom');
  await E.say(null, L('審月之心裂開了。紅色的碎片一片一片剝落，在空中化成細細的火星，然後——熄滅。', 'The Judging Heart splits open. The red splinters peel away one by one, turn to fine sparks in the air, and then — go out.'));
  for (let i = 0; i < 3; i++) { E.flash('#ffffff', 10); E.sfx('boom'); E.shake(14); await E.wait(24); }
  await by(E, 'dorrin', '朵琳', '月亮要垮了！快上船！', "The moon's coming apart! Back to the ship!");
  if (has('sela')) {
    await E.say(null, L('瑟拉忽然停下腳步，看著自己的手背。', 'Sela suddenly stops and stares at the back of her hand.'));
    await E.say(null, L('那顆裂開的誓燼，像一顆熟透的果實般，輕輕地從皮膚上脫落了。底下的皮膚，不再是灰色。', 'The cracked oath-ember comes away from her skin, gently, like a ripe fruit. The skin underneath is no longer grey.'));
    await E.say('瑟拉', L('……海爾。你看。', '...Hale. Look.'));
    await E.say('海爾', L('嗯。我看到了。', 'Yes. I see it.'));
    await E.say('瑟拉', L('這個給你。在白帆港的市場……呃，買的。真的是買的。', 'This is for you. From the market in Whitesail... um, bought. I really did buy it.'));
    E.give('promisering'); E.sfx('chest');
    await E.say(null, L('得到了「約定之戒」！', 'Got the Promise Ring!'));
    await E.say('瑟拉', L('不是誓言喔。是約定。以後的旅行，也算我一份。', "It's not an oath, all right? It's a promise. Count me in on whatever journey comes next."));
  }
  S.flags.c10_done = true;
  await E.ending();
});

// ---------- the epilogue (main.js calls this from ending(), then rolls the credits) ----------
const HAVEN_LINE = [
  ['避風村還只剩下燒黑的木樑。可村長每天早上都會在廢墟前，種下一排新的麥子。', "Haven is still only blackened beams. But every morning the village head plants a new row of wheat before the ruins."],
  ['避風村的旅店重新開張了。第一位客人，是從白帆港逃出來的一家人。', "Haven's inn opened its doors again. Its first guests were a family who fled Whitesail."],
  ['避風村的道具店掛上了新招牌，店裡賣的第一樣東西，是灰化軟膏——現在已經沒有人需要了。', "Haven's shop hung up a new sign. The first thing it sold was Ash Salve, which nobody needs any more."],
  ['避風村的鐵匠鋪敲打聲不斷。鐵匠說，要把白盟留下的鎧甲，全部熔成犁頭。', "The smithy in Haven rings all day. The smith says he will melt every scrap of Concord armour into ploughshares."],
  ['避風村的碼頭上，孩子們排成一排在釣魚。魚販說，今年的金鱗鯉特別多。', "On Haven's pier the children fish in a row. The fishmonger says the Goldscales are plentiful this year."],
  ['避風村的鬥技場每個週末都擠滿了人。冠軍的獎品，是一大籃新收的麥子。', "Haven's arena is packed every weekend. The champion's prize is a big basket of new-harvested wheat."],
];
def('epilogue', async (E) => {
  E.setDark(1);
  E.music('reunion');
  await E.say(null, L('那一夜，奧倫的人們看見天上的白色月亮碎裂，化成一場流星雨。\n每一個人手中的誓燼，都在同一刻暗了下來。', 'That night the people of Auren saw the white moon in the sky shatter into a shower of falling stars.\nIn every hand, the oath-embers went dark at the same moment.'));
  await E.say(null, L('灰化的人們沒有回來。可是再也沒有人，會因為一句話而變成灰。', 'The Ashened did not come back. But no one would ever again turn to ash for a word.'));
  F.hideParty = true;
  // the cliffs above Whitesail, the next morning
  S.flags.ep_scene = 'cliff';
  await E.warp('ep_cliff', 9, 9, 'u');
  await E.say(null, L('第二天早上。白帆港外的海崖。', 'The next morning. The cliffs above Whitesail.'));
  await E.say('托比', L('姊姊！姊姊——！', 'Sis! Sis—!'));
  await E.say('瑟拉', L('托比！……你看，我說過我會回來吃早餐的。', "Toby! ...See? I told you I'd be back for breakfast."));
  await E.say('托比', L('妳的手……不灰了！', "Your hand... it's not grey any more!"));
  await E.say('瑟拉', L('嗯。有一群怪人幫我治好了。', 'Mm. A strange bunch of people fixed it.'));
  await E.say('蘿溫', L('哥，回畫眉村吧。娘做了你最愛吃的燉菜，等你十年了。', 'Come home to Thrush, brother. Mother made your favourite stew. It has been waiting ten years.'));
  await E.say('凱德', L('……那我得先跟她道歉十年份。', "...Then I owe her ten years of apologies first."));
  await E.say('歐文', L('我要把這一路上的魔物全寫進圖譜。書名我想好了，叫《沒有誓燼的奧倫》。', 'I am going to put every beast from this journey into the bestiary. I have the title already: "Auren Without Embers."'));
  await E.setDark(0);
  // Haven, some months on
  S.flags.ep_scene = 'haven';
  await E.warp('ep_haven', 11, 9, 'u');
  const stage = Math.max(0, Math.min(5, S.flags.haven || 0));
  await E.say(null, L('幾個月後。', 'Some months later.'));
  await E.say(null, L(HAVEN_LINE[stage][0], HAVEN_LINE[stage][1]));
  await E.say('村長', L('騎士大人說過，要把這裡重建起來。……他做到了。剩下的，我們自己來。', 'The knight said he would build this place again. ...He did. The rest we can do ourselves.'));
  await E.say('朵琳', L('鷦鷯號以後每個月都會來送貨。南北之間的航線，我包了！', "The Wren will run a cargo flight here every month. The route between north and south is mine now!"));
  await E.say('塔爾', L('燼月的碎片都熄了。我會把它們沉進深海，好好看守。', 'The splinters of the Ember have all gone dark. I will sink them in the deep sea and keep watch over them.'));
  await E.say('蜜兒', L('我想在這裡蓋一間小小的診所。白帆港和文湖，都有人需要幫忙。', 'I want to build a little clinic here. There are people in Whitesail and in Wenmere who need help.'));
  await E.say('奈菈', L('我也留下來幫忙！石龜說，這裡的土很好，適合種花。', "I'm staying to help too! Stonebak says the soil here is good for flowers."));
  await E.say('伊爾賽', L('我在村口立了一塊石碑。每一個灰化的人，名字都刻在上面。', 'I raised a stone at the village gate. The name of everyone who turned to ash is carved on it.'));
  await E.say('布琳', L('隊長！曙衛隊已經在港口集合，等著回瓦恩了。……那一杯，回去就喝。這次你跑不掉。', "Captain! The Dawnguard is gathered at the harbour, ready for home. ...That drink. As soon as we're back. You're not getting away this time."));
  // the last scene: the cliff at dusk, Hale and Sela
  await E.fadeOut();
  S.flags.ep_scene = 'last';
  E.music('finale');
  await E.warp('ep_cliff', 10, 7, 'u');
  await E.say(null, L('黃昏。誓火之海不再發紅光了。只剩下普通的、藍色的海。', "Dusk. The Oathfire Sea no longer glows. Only an ordinary blue sea remains."));
  await E.say('瑟拉', L('海爾。你要回瓦恩了吧。', "Hale. You're going back to Varn, aren't you."));
  await E.say('海爾', L('嗯。可是曙衛隊需要一個熟悉南方的人，負責兩邊的聯絡。', 'Yes. But the Dawnguard needs someone who knows the south, to keep the two lands talking.'));
  await E.say('瑟拉', L('……你是在邀請一個小偷當騎士？', '...Are you asking a thief to be a knight?'));
  await E.say('海爾', L('我是在邀請一個守約的人。', "I'm asking someone who keeps her word."));
  await E.say('瑟拉', L('……好啊。不過我不會發誓喔。', "...All right. But I'm not swearing any oath."));
  await E.say('海爾', L('不用發誓。', "You don't need to."));
  await E.say('海爾', L('我會在。這不是誓言，是我自己想守的約定。', 'I will be there. That is not an oath. It is a promise I want to keep.'));
  F.hideParty = false;
  delete S.flags.ep_scene;
  fullHeal();
});

// ---------- the sea cave: the Ash King ----------
def('sc_king', async (E) => {
  if (S.flags.sc_king) return;
  E.music(null);
  await E.say(null, L('洞窟最深處，一頭巨大的灰色龍蜷伏著。牠的鱗片上，嵌滿了熄滅的誓燼。', "In the deepest part of the cave lies a vast grey dragon, curled up. Its scales are studded with dead oath-embers."));
  await E.say('灰燼之王', L('……燼月碎落之時……我吞下了它最初的火……', '...When the Ember broke... I swallowed its first fire...'));
  await E.say('灰燼之王', L('小小的守約者們。讓我看看，你們的約定能否撐過真正的灰燼。', 'Little promise-keepers. Let me see if your word survives true ash.'));
  const r = await E.ask(null, L('要挑戰灰燼之王嗎？', 'Challenge the Ash King?'), [L('挑戰', 'Fight'), L('離開', 'Leave')]);
  if (r !== 0) { S.flags.sc_near = false; return; }
  await E.battle('ashking', { bg: 'burnt' });
  S.flags.sc_king = true;
  E.removeEnt('sc_king');
  E.music('fanfare');
  await E.say(null, L('灰燼之王化成一陣灰風，散進了大海。洞頂透下一束陽光。', 'The Ash King dissolves into a grey wind and scatters over the sea. A shaft of sunlight falls through the roof of the cave.'));
  await E.say('灰燼之王', L('……好。這世上……已經不需要我了……', '...Good. The world... has no more need of me...'));
  S.gold += 50000;
  E.give('elixir', 5);
  await E.say(null, L('得到了 50000 金幣與「靈藥」×5！', 'Got 50000 gold and Elixir x5!'));
});
