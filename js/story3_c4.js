// Chapters 4 and 5: the Cicada Wood (Rowan joins; the Wood Mother; Cade) and Brokenvow Canyon (Tal; the ember
// mines; the Overseer and the Oath Colossus; the ferry to the Coral Isles).
import { L } from './i18n.js';
import { S } from './party.js';
import { SCRIPTS, def, has, inn, shopTalk, smithTalk, chapter } from './scriptkit.js';

const F = () => S.flags;

// =====================================================================================
// chapter 4: the Cicada Wood
// =====================================================================================
def('c4_open', async (E) => {
  await chapter(E, 4, '鳴蟬林', 'The Cicada Wood');
  E.music('pagoda');
  await E.say(null, L('畫眉村——藏在鳴蟬林邊緣的獵人村落。\n空氣裡飄著一陣陣尖銳的蟬鳴，像有人用指甲刮著耳朵。', "Thrush, the hunters' village at the edge of the Cicada Wood.\nA shrill drone of cicadas hangs in the air, like a nail drawn along the inside of your ear."));
  await E.say('歐文', L('這、這個頻率！一般的蟬不會這樣叫，牠們在害怕……不，是在警告！我得記下來——', "Th-that pitch! Ordinary cicadas don't sing like that. They're afraid... no, they're warning! I have to write this down—"));
  await E.say('瑟拉', L('你先把筆收起來。有人在看我們。', 'Put the pen away. Someone is watching us.'));
  const r = E.spawn({ type: 'npc', id: 'c4_rowan_gate', sprite: 'scout6', x: 13, y: 15, dir: 'd' });
  E.sfx('special');
  await E.say('？？？', L('站住。再往前一步，這支箭就不是射在地上了。', "Stop there. One more step and this arrow won't land in the dirt."));
  await E.say('海爾', L('我們沒有惡意。我是瓦恩的曙衛隊長，海爾。', 'We mean no harm. I am Hale, captain of the Dawnguard of Varn.'));
  await E.say('？？？', L('瓦恩？北方人跑到奧倫來做什麼……', "Varn? What's a northerner doing in Auren..."));
  await E.say(null, L('她的目光落到瑟拉的手套上，停住了。', "Her eyes fall on Sela's glove, and stay there."));
  await E.say('？？？', L('……妳的誓燼裂了。我第一次看到裂開的誓燼。', "...Your ember's cracked. I've never seen a cracked one."));
  await E.say('瑟拉', L('稀奇吧。要摸摸看嗎？會燙喔。', "Rare, isn't it. Want to touch it? It's warm."));
  await E.say('？？？', L('……哼。我叫蘿溫，村裡的獵人。去找獵長吧，他在村子中間。不過先說好——', "...Hmph. I'm Rowan, one of the hunters here. Go see the hunt master, he's in the middle of the village. But be warned—"));
  await E.say('蘿溫', L('如果你們是白盟派來的，這座林子會替我解決你們。', "If the Concord sent you, the wood will deal with you for me."));
  await E.walk(r, 'rr', 1);
  E.removeEnt(r);
});
def('th_elder', async (E) => {
  if (F().c4_done) {
    await E.say('獵長', L('林子安靜下來了。蟬又開始唱夏天的歌，不再是尖叫。……謝謝你們。', 'The wood has gone quiet. The cicadas sing of summer again instead of screaming. ...Thank you.'));
    await E.say('獵長', L('翻過東邊的山，有一條獵人小徑通往斷誓峽谷。蘿溫知道怎麼走。', "Over the eastern mountains there's a hunters' path down to Brokenvow Canyon. Rowan knows the way."));
    return;
  }
  if (F().c4_wood) { await E.say('獵長', L('林之母在林子最深處。蘿溫，帶他們去……然後活著回來。', 'The Wood Mother stands in the heart of the wood. Rowan, take them... and come back alive.')); return; }
  await E.say('獵長', L('北方的騎士啊。你們來得不是時候。', 'A knight from the north. You have come at a bad time.'));
  await E.say('獵長', L('鳴蟬林是我們的獵場，也是林之母的家。她是這片林子的守護靈，一棵比村子還老的大樹。', "The Cicada Wood is our hunting ground, and the Wood Mother's home. She is the wood's guardian, a tree older than this village."));
  await E.say('獵長', L('三個月前，白盟的騎士進了林子。他們出來以後，林之母就瘋了。蟬開始尖叫，進林子的獵人一個也沒回來。', 'Three months ago, Concord knights went into the wood. When they came out, the Wood Mother had gone mad. The cicadas began to scream, and no hunter who has gone in since has come back.'));
  await E.say('歐文', L('騎士們對她做了什麼？林之母這種古老的樹靈，一般是不會發狂的……除非有什麼東西插進了她的身體。', "What did the knights do to her? Old tree spirits like the Wood Mother don't go mad on their own... unless something has been driven into them."));
  await E.say('瑟拉', L('……像是一顆誓燼。', '...Like an oath-ember.'));
  const s = E.ent('th_rowan') || E.spawn({ type: 'npc', id: 'th_rowan', sprite: 'scout6', x: 15, y: 12, dir: 'l' });
  await E.say('蘿溫', L('我要進林子。我已經等三個月了，獵長。', "I'm going into the wood. I've waited three months, master."));
  await E.say('獵長', L('蘿溫。妳一個人進去，跟那些沒回來的人有什麼不同？', 'Rowan. If you go in alone, how are you any different from the ones who never came back?'));
  await E.say('蘿溫', L('所以我不是一個人。', "That's why I won't be alone."));
  await E.say(null, L('蘿溫轉向海爾。', 'Rowan turns to Hale.'));
  await E.say('蘿溫', L('北方人。你的劍看起來不只是裝飾。林子的路我熟，你們的命我負責一半。', "Northerner. Your sword doesn't look like it's just for show. I know the paths in the wood. Half of your lives are on me."));
  await E.say('海爾', L('另一半呢？', 'And the other half?'));
  await E.say('蘿溫', L('你們自己顧。', 'Is on you.'));
  await E.say('朵琳', L('哈！我喜歡這個人。', 'Ha! I like her.'));
  await E.say('蘿溫', L('……還有一件事。白盟的誓約騎士裡，有一個人叫凱德。他是我哥哥。', "...One more thing. Among the Concord's Oath Knights there's one called Cade. He's my brother."));
  await E.say('蘿溫', L('三年前，他在手上放了一顆誓燼，發了騎士之誓，就再也沒回來過。如果在林子裡遇到他……他是我的。', "Three years ago he put an ember in his hand, swore the Knight's Oath, and never came home. If we meet him in the wood... he's mine."));
  E.removeEnt(s);
  E.join('rowan', 14);
  F().c4_wood = true;
  await E.say(null, L('蘿溫加入了隊伍！\n（蘿溫的「瞄準」從後排也能全力射擊，狙擊必定命中。）', "Rowan joined the party!\n(Rowan's Aim shoots at full strength from the back row; Snipe never misses.)"));
  await E.say('獵長', L('林子的入口在村子東南邊。……願林之母還認得你們。', 'The way into the wood is southeast of the village. ...May the Wood Mother still know you.'));
});
def('th_rowan', async (E) => {
  await E.say('蘿溫', L('去找獵長。在那之前，別碰我的弓。', "Go see the hunt master. And until then, don't touch my bow."));
});
def('th_child', async (E) => {
  if (F().c4_done) { await E.say('小孩', L('蟬不尖叫了！我晚上終於可以睡覺了！', "The cicadas stopped screaming! I can finally sleep at night!")); return; }
  await E.say('小孩', L('蘿溫姊姊是村裡射箭最準的人！她可以射中一百步外的蘋果喔。', "Big sister Rowan is the best shot in the village! She can hit an apple a hundred paces off."));
});
def('th_widow', async (E) => {
  if (F().c4_done) { await E.say('村民', L('我丈夫沒能回來……可是至少，林子不會再吃掉別人的丈夫了。', "My husband didn't come back... but at least the wood won't take anyone else's.")); return; }
  await E.say('村民', L('我丈夫一個月前進了林子，說要去看看林之母。……他出門前，還跟我約好晚上回來吃飯。', "My husband went into the wood a month ago to see the Wood Mother. ...He promised he'd be home for supper."));
  await E.say('村民', L('這裡的人手上沒有誓燼。可是約定就是約定。我每天晚上都還是會多煮一份。', "Nobody here carries an ember. But a promise is a promise. I still cook for two every night."));
});
def('th_hunter', async (E) => {
  await E.say('獵人', L('畫眉村的人從來不發誓。祖先說過：「話說出口，就用一輩子去做。」不需要燒人的石頭來逼。', "Thrush folk never swear oaths. Our forebears said: 'Say it once, and spend your life doing it.' No burning stone needed to make you."));
  if (has('rowan')) await E.say('獵人', L('……所以凱德那小子拿了誓燼的時候，蘿溫哭了一整晚。別跟她說是我講的。', "...So when that boy Cade took an ember, Rowan cried all night. Don't tell her I told you."));
});
def('th_archer', async (E) => {
  await E.say('獵人', L('林子裡的蟬會偷聽。牠們一叫，大家就會沉默——用不了魔法。耳朵靈的人最好帶潤喉糖。', "The cicadas in the wood listen. When they drone, people fall silent: no spells. Bring throat drops if you've sensitive ears."));
});
def('th_path', async (E) => {
  await E.say('獵人', L('往東的獵人小徑打開了。翻過山，就是斷誓峽谷。那邊是白盟的礦場，小心點。', "The hunters' path east is open. Over the mountains lies Brokenvow Canyon, the Concord's mines. Watch yourselves."));
});
def('th_shop', shopTalk('thrush', () => L('獵人的店，什麼都賣一點。弓和箭特別好。', "A hunters' shop. A bit of everything, and the bows are good.")));
def('th_inn', inn(80));
// the wood
def('c4_mother_tree', async (E) => {
  await E.say(null, L('一棵巨大的古樹。樹皮的裂縫裡，滲出紅色的光。', 'A vast old tree. Red light seeps from the cracks in its bark.'));
});
def('c4_mother', async (E) => {
  E.music(null);
  await E.say(null, L('林子的最深處，蟬鳴大得像暴雨。一棵巨大的古樹站在那裡，樹皮上爬滿了紅色的裂痕。', 'In the heart of the wood the drone is loud as a storm. A vast old tree stands there, its bark webbed with red cracks.'));
  await E.say('蘿溫', L('林之母……', 'Wood Mother...'));
  await E.say('歐文', L('看那裡！樹幹正中央，那顆紅色的東西——是誓燼！而且好大一顆，比人手上的大十倍！', "Look there! Right in the trunk, that red thing — an ember! And it's huge, ten times bigger than the ones in people's hands!"));
  await E.say('瑟拉', L('……白盟把誓燼釘進了一棵樹？他們要一棵樹發什麼誓？', "...The Concord nailed an ember into a tree? What oath do they want a tree to swear?"));
  await E.say('歐文', L('不是發誓——是「收成」。誓燼會吸收持有者的力量。這片林子幾百年的生命，都被那顆燼吸走了！', "Not an oath — a harvest. An ember drinks from whoever holds it. Centuries of this wood's life are being drained into that thing!"));
  E.shake(14); E.sfx('boom');
  await E.say('林之母', L('……痛……好痛……出去……全部……出去！', '...It hurts... it hurts... out... all of you... OUT!'));
  await E.say('海爾', L('她聽不見我們了。只能先讓她停下來。', "She can't hear us any more. We'll have to stop her first."));
  await E.say('蘿溫', L('林之母，對不起。……我會把那根刺拔出來。', "Wood Mother, I'm sorry. ...I'll pull that thorn out of you."));
  await E.battle('woodmother', { bg: 'forest' });
  await SCRIPTS.c4_after(E);
});
def('c4_after', async (E) => {
  E.music('deities');
  await E.say(null, L('古樹的枝葉垂了下來。蘿溫爬上樹幹，用獵刀把那顆紅色的燼核撬了出來。', "The great tree's boughs sink low. Rowan climbs the trunk and prises the red ember-core loose with her hunting knife."));
  await E.say('林之母', L('……啊……好安靜。孩子們，謝謝你們。', '...Ah... how quiet it is. Thank you, children.'));
  await E.say(null, L('尖銳的蟬鳴停了。取而代之的，是夏天傍晚那種懶洋洋的歌聲。', 'The shrill drone stops. In its place comes the lazy song of a summer evening.'));
  E.sfx('door');
  const a = E.spawn({ type: 'npc', id: 'c4_cade', sprite: 'd_helm', x: 13, y: 8, dir: 'u' });
  const k1 = E.spawn({ type: 'npc', id: 'c4_k1', sprite: 'soldier2', x: 11, y: 8, dir: 'u', look: { sat: 0.2, lum: 1.35 } });
  const k2 = E.spawn({ type: 'npc', id: 'c4_k2', sprite: 'soldier2', x: 15, y: 8, dir: 'u', look: { sat: 0.2, lum: 1.35 } });
  await E.walk(a, 'uuu', 1);
  await E.say('？？？', L('把燼核交出來。那是白盟的財產。', 'Hand over the ember-core. It is the property of the Concord.'));
  await E.say('蘿溫', L('……凱德。', '...Cade.'));
  await E.say('凱德', L('蘿溫。妳長高了。', "Rowan. You've grown."));
  await E.say('蘿溫', L('三年！你三年沒回家，第一句話就是這個？林之母差點死了！村裡的人死了！就為了這顆石頭！', "Three years! Three years without coming home, and that's the first thing you say? The Wood Mother nearly died! People from the village died! For this stone!"));
  await E.say('凱德', L('我知道。', 'I know.'));
  await E.say('蘿溫', L('你知道？！', 'You KNOW?!'));
  await E.say('凱德', L('我的誓言是「服從團長的命令，保護白盟的秩序」。命令是取回燼核。……把它給我，蘿溫。', "My oath is to obey the Knight-Captain's orders and keep the Concord's order. The order is to bring back the core. ...Give it to me, Rowan."));
  await E.say('海爾', L('如果她不給呢？', "And if she won't?"));
  await E.say(null, L('凱德的手背亮起紅光。他咬著牙，握劍的手在發抖。', "The back of Cade's hand flares red. He grits his teeth; the hand on his sword shakes."));
  await E.say('瑟拉', L('……他的誓燼在燒。他在抵抗自己的誓言。', "...His ember's burning. He's fighting his own oath."));
  await E.say('凱德', L('……蘿溫。拜託。', '...Rowan. Please.'));
  await E.say(null, L('蘿溫盯著哥哥發紅的手背看了很久。然後，把燼核丟了過去。', "Rowan stares at her brother's glowing hand for a long time. Then she throws him the core."));
  await E.say('蘿溫', L('拿去。我不想看你變成灰。……還不想。', "Take it. I don't want to watch you turn to ash. ...Not yet."));
  await E.say('凱德', L('……命令只說要取回燼核。沒有說要逮捕你們。', '...My orders were to bring back the core. They said nothing about arresting you.'));
  await E.say('凱德', L('北方的騎士。帶我妹妹離開奧倫。下一次見面，我的誓言會逼我殺了你們。', 'Knight of the north. Take my sister away from Auren. The next time we meet, my oath will make me kill you.'));
  await E.walk(a, 'ddd', 1);
  E.removeEnt(a); E.removeEnt(k1); E.removeEnt(k2);
  await E.say('蘿溫', L('……笨蛋哥哥。', '...Stupid brother.'));
  await E.say('海爾', L('他的手在發抖。一個不想服從的人，才會抖。', "His hand was shaking. Only a man who doesn't want to obey shakes like that."));
  await E.say('歐文', L('而且他在抵抗的時候，誓燼燒得最厲害……誓燼不只是懲罰違約，它在逼人服從。這比我想的還要可怕。', "And his ember burned hardest while he resisted... It doesn't only punish broken oaths, it forces obedience. That's worse than I thought."));
  await E.say('蘿溫', L('我不會離開奧倫。我要把他手上那顆該死的石頭拿掉。……海爾，我跟你們走。', "I'm not leaving Auren. I'm going to get that damned stone out of his hand. ...Hale, I'm coming with you."));
  F().c4_done = true;
  await E.warp('thrush', 13, 12, 'd');
  E.music('pagoda');
  await E.say('獵長', L('林子安靜了。你們做到了。', 'The wood is quiet. You did it.'));
  await E.say('蘿溫', L('獵長，東邊的獵人小徑。我帶他們翻山，去斷誓峽谷。', "Master, the hunters' path east. I'll take them over the mountains to Brokenvow Canyon."));
  await E.say('蘿溫', L('白盟的燼核都送到峽谷的礦場去。凱德……當年也是在那裡受訓的。', "The Concord sends every ember-core to the canyon mines. Cade... trained there, back then."));
  await E.say(null, L('（翻過畫眉村東邊的山脈，前往斷誓峽谷。）', '(Cross the mountains east of Thrush to Brokenvow Canyon.)'));
});

// =====================================================================================
// chapter 5: Brokenvow Canyon
// =====================================================================================
def('c5_open', async (E) => {
  await chapter(E, 5, '斷誓峽谷', 'Brokenvow Canyon');
  E.music('rebels');
  await E.say(null, L('燼門鎮——斷誓峽谷底的礦業小鎮。\n紅褐色的岩壁之間，飄著細細的火星。每個人的手掌裡，都亮著一點紅光。', "Cindergate, a mining town at the bottom of Brokenvow Canyon.\nFine embers drift between red-brown cliffs. In every palm, a small red light glows."));
  await E.say('朵琳', L('……這裡的人看起來好累。', '...Everyone here looks so tired.'));
  await E.say('蘿溫', L('他們發的是「礦工之誓」：替白盟挖燼，直到還清債務為止。', "They swore the Miner's Oath: dig embers for the Concord until their debt is paid."));
  await E.say('瑟拉', L('讓我猜猜。債務永遠還不完。', "Let me guess. The debt never gets paid."));
  await E.say('蘿溫', L('利息比挖出來的還多。', 'The interest grows faster than they can dig.'));
  await E.say('歐文', L('燼礦……誓燼就是從這裡挖出來的。燼月的碎片落進海裡，順著洋流被沖進了峽谷的地底……天啊，我真想下去看看！', "The ember mines... this is where oath-embers come from. The moon's shards fell into the sea and the currents carried them under the canyon... Oh, I'd give anything to go down there!"));
  await E.say('海爾', L('礦坑口有衛兵。先在鎮上打聽一下。', 'There are guards at the mine mouth. Let us ask around town first.'));
});
def('cg_tal', async (E) => {
  await E.say('礦工', L('……', '...'));
  await E.say('海爾', L('那個背影……塔爾？', 'That back... Tal?'));
  await E.say('塔爾', L('海爾。', 'Hale.'));
  await E.say('朵琳', L('塔爾？！你怎麼會在這裡？還穿成這樣，臉上全是灰！', "Tal?! What are you doing here? Dressed like that, covered in soot!"));
  await E.say('塔爾', L('燼月碎了。碎片落到南方。我守了泉鏡一輩子，不能放著它的碎片不管。', 'The Ember broke. Its pieces fell south. I have guarded the Lenses all my life. I could not leave its shards alone.'));
  await E.say('塔爾', L('所以我來了。在礦坑裡挖了兩個月。', 'So I came. I have dug in these mines for two months.'));
  await E.say('瑟拉', L('……你手上沒有誓燼。你是怎麼混進礦坑的？', "...You don't have an ember. How did you get into the mines?"));
  await E.say(null, L('塔爾攤開手掌。掌心握著一顆用泥巴塗紅的小石子。', 'Tal opens his hand. In his palm is a pebble smeared red with clay.'));
  await E.say('塔爾', L('天色暗，監工眼睛不好。', 'The light is poor. The overseer has bad eyes.'));
  await E.say('瑟拉', L('……噗。我喜歡你，大塊頭。', '...Pfft. I like you, big man.'));
  await E.say('塔爾', L('礦坑最深處有一具巨像，用燼塊堆成的。白盟把燼礦的「心」藏在那裡。監工手上，有礦工們的誓約帳本。', "In the deepest vein stands a colossus built of embers. The Concord hides the mine's heart there. The overseer keeps the miners' oath-ledger."));
  await E.say('塔爾', L('今晚換班。我帶你們進去。', 'The shift changes tonight. I will take you in.'));
  E.removeEnt('cg_tal');
  E.join('tal', 19);
  F().p2_ember = true;
  F().c5_mine = true;
  await E.say(null, L('塔爾加入了隊伍！\n（塔爾學會了「猛虎連擊」。）', 'Tal joined the party!\n(Tal learned Tiger Rush.)'));
  await E.say('塔爾', L('礦坑在鎮子東南。準備好再來。', 'The mines are southeast of town. Come when you are ready.'));
});
def('cg_guard', async (E) => {
  if (F().c5_mine) { await E.say('白盟衛兵', L('喂，你們不是礦工吧？……算了，換班時間到了，我才不想多管閒事。', "Oi, you're not miners, are you? ...Forget it. Shift's over, I'm not sticking my neck out.")); return; }
  await E.say('白盟衛兵', L('外地人？礦坑禁止進入。想進去，就先發礦工之誓。', 'Outsiders? The mines are closed. If you want in, swear the Miner\'s Oath first.'));
});
def('cg_child', async (E) => {
  if (F().c5_done) { await E.say('小孩', L('爸爸今天沒去礦坑！他說要帶我去看海！', "Dad didn't go to the mine today! He says he'll take me to see the sea!")); return; }
  await E.say('小孩', L('我十二歲就要發礦工之誓了。媽媽說那叫「長大」。……可是她說的時候在哭。', "When I'm twelve I have to swear the Miner's Oath. Mum says that's 'growing up'. ...But she was crying when she said it."));
});
def('cg_wife', async (E) => {
  if (F().c5_done) { await E.say('村民', L('監工不見了，巨像也倒了。誓燼還在手上……可是我們決定不再下礦坑了。要燒就燒吧。', "The overseer's gone and the colossus has fallen. The embers are still in our hands... but we've decided not to go down again. Let them burn if they will.")); return; }
  await E.say('村民', L('我丈夫的誓燼這幾天一直在發燙。他說只要多挖一點就好了……可是他已經瘦得像根柴了。', "My husband's ember has been hot for days. He says he only needs to dig a little more... but he's thin as a stick already."));
});
def('cg_miner', async (E) => {
  await E.say('礦工', L('燼塊挖出來的時候是溫的，像心跳一樣。挖久了，晚上做夢都會聽到。', "The embers are warm when you dig them out, like a heartbeat. Dig long enough and you hear it in your dreams."));
});
def('cg_miner2', async (E) => {
  if (F().c5_done) { await E.say('礦工', L('你們把帳本燒了？……哈哈哈！我欠了白盟四十年的債，一夜之間化成灰了！', "You burned the ledger? ...Hahaha! Forty years I owed the Concord, and it went up in smoke overnight!")); return; }
  await E.say('礦工', L('監工手上那本帳，寫著每個人欠多少。他說，等帳上的數字變成零，誓燼就會熄滅。', "The overseer's ledger says what each of us owes. He says when your number reaches zero, your ember goes dark."));
  await E.say('礦工', L('我挖了二十年。數字從來沒有變小過。', "I've dug twenty years. My number has never once gone down."));
});
def('cg_old', async (E) => {
  await E.say('老人', L('這座峽谷以前叫「誓約谷」。祖先在這裡互相許下承諾，建了這個鎮。', 'This canyon used to be called the Valley of Promises. Our forebears made their promises to one another here and built the town.'));
  await E.say('老人', L('後來白盟來了，把名字改成「斷誓峽谷」。說是要記住那些背叛誓言的人。……我看，背叛的是他們。', "Then the Concord came and renamed it Brokenvow Canyon, to remember those who broke their oaths. ...If you ask me, they're the ones who broke faith."));
});
def('cg_freed', async (E) => {
  await E.say('礦工', L('我們決定了：明天開始，整修舊的漁船，到海邊去捕魚。誓燼燒不燒……就看它了。', "We've decided: from tomorrow we fix up the old fishing boats and fish the coast. Whether the embers burn... that's up to them."));
});
def('cg_shop', shopTalk('cindergate', () => L('燼門鎮的雜貨店。礦工用的東西最多，炸藥也有喔。', "Cindergate's general store. Mostly miners' gear. Got blasting powder too.")));
def('cg_inn', inn(120));
def('cg_smith', smithTalk(() => L('我是礦坑的鐵匠。礦石我比誰都懂。拿來吧，我替你們精煉。', "I'm the mine's smith. Nobody knows ore better. Bring it here and I'll refine your gear.")));
def('cg_ferry', async (E) => {
  if (!F().c5_done) { await E.say('船夫', L('這艘是礦坑的運礦船。沒有監工的命令，一步也不能開。', "This is the mine's ore barge. Without the overseer's say-so it doesn't move an inch.")); return; }
  const r = await E.ask('船夫', L('要搭運礦船順著河去珊瑚群島嗎？兩天就到。', 'Ride the ore barge down the river to the Coral Isles? Two days.'), [L('出發', 'Go'), L('不了', 'Not now')]);
  if (r !== 0) return;
  await E.say('船夫', L('坐穩囉！', 'Hold on!'));
  await E.warp('coralvillage', 13, 19, 'u');
  if (SCRIPTS.c6_arrive && !F().c6_open) await SCRIPTS.c6_arrive(E);
});
// the mines
def('c5_overseer_talk', async (E) => {
  await E.say('監工', L('……', '...'));
});
def('c5_overseer', async (E) => {
  E.music(null);
  await E.say('監工', L('換班時間不准有人進來。……你們是誰？那個大個子，你的誓燼——是泥巴？', "No one comes in at shift change. ...Who are you? You, big man — your ember is CLAY?"));
  await E.say('塔爾', L('天色暗。你眼睛不好。', 'The light is poor. Your eyes are bad.'));
  await E.say('監工', L('混帳！你們知道我發了什麼誓嗎？「每個月交出一千塊燼，否則化為灰燼。」少一塊，我就會死！', "Damn you! Do you know what I swore? 'A thousand embers a month, or turn to ash.' One short, and I die!"));
  await E.say('海爾', L('所以你把同樣的誓言壓在他們身上。', 'So you put the same weight on all of them.'));
  await E.say('監工', L('我也只是個發了誓的人而已！要怪就去怪白盟！……衛兵，抓住他們！', "I'm only a man who swore an oath! Blame the Concord! ...Guards, seize them!"));
  await E.battle('overseer', { bg: 'cave' });
  E.music('dungeon');
  await E.say(null, L('監工倒在地上，手裡緊緊抱著一本厚厚的帳本。', 'The overseer lies on the floor, clutching a thick ledger.'));
  await E.say('監工', L('……巨像……在最深處……它會守住燼脈……誰也……', '...The colossus... in the deepest vein... it guards the seam... nobody can...'));
  await E.say('歐文', L('帳本裡記著每個礦工的名字、欠債，還有……「誓印編號」？每個人都有一個號碼。', "The ledger lists every miner's name, their debt, and... an 'oath-seal number'? Everyone has a number."));
  await E.say('歐文', L('果然沒錯。誓燼不是孤零零的一顆，每個誓言都有一個「另一半」，被白盟收在某個地方！', "I knew it. An ember isn't alone. Every oath has an 'other half', and the Concord keeps it somewhere!"));
  await E.say('瑟拉', L('……白光之都的「誓約檔案館」。我當信使的時候，送過這種號碼。', '...The Oath Archive in Lumenhold. When I was a courier, I carried numbers like these.'));
  F().c5_overseer = true;
  E.give('ore3');
  await E.say(null, L('得到了「誓燼晶」！', 'Got an Oathshard!'));
  await E.warp('mine2', 12, 15, 'd');
  await E.say(null, L('辦公桌後面的地板打開了，露出往下的樓梯。', 'Behind the desk the floor has opened onto a stair going down.'));
});
def('c5_colossus', async (E) => {
  E.music(null);
  await E.say(null, L('坑道的盡頭，是一整面發著紅光的燼脈。岩壁在呼吸。', 'At the end of the tunnel lies a whole wall of glowing ember-seam. The rock is breathing.'));
  await E.say('塔爾', L('……就是這裡。燼月的心臟，有一片落在這裡。', '...Here. A piece of the Ember\'s heart came to rest here.'));
  E.shake(20); E.sfx('boom');
  await E.say(null, L('燼塊一塊一塊地從岩壁上剝落，堆疊起來——變成一個巨大的人形。', 'Embers peel from the wall one by one and pile up: into a vast figure.'));
  await E.say('歐文', L('誓燼巨像！它不是被造出來的——是燼塊自己聚在一起的！它們……想變回一個完整的東西！', "The Oath Colossus! It wasn't built — the embers gathered on their own! They... want to be whole again!"));
  await E.say('海爾', L('想變回燼月嗎。……那就更不能讓它出去。', "Whole again, as the Ember. ...Then all the more reason it must not leave this place."));
  await E.battle('colossus3', { bg: 'volcano' });
  await SCRIPTS.c5_after(E);
});
def('c5_after', async (E) => {
  E.music('deities');
  await E.say(null, L('巨像崩塌了。燼脈的紅光一閃一閃，終於暗了下去。', 'The colossus falls apart. The seam flickers red, once, twice, and finally goes dark.'));
  await E.say('瑟拉', L('……我的手。好像沒那麼燙了。', "...My hand. It's not so hot any more."));
  await E.say(null, L('瑟拉拉下手套。灰色已經爬過了手腕，可是那道裂痕裡的紅光，比剛才淡了一點。', 'Sela pulls her glove down. The grey has crept past her wrist, but the red in the crack is a little fainter than before.'));
  await E.say('歐文', L('燼塊會互相呼應！巨像在的時候，所有的誓燼都燒得比較旺。這證明誓燼之間有連結……', "The embers answer one another! While the colossus stood, every ember burned hotter. That proves they're connected..."));
  await E.say('塔爾', L('瑟拉。妳的灰，到哪裡了。', 'Sela. How far has the grey gone.'));
  await E.say('瑟拉', L('……過手腕了。沒事，還早。', "...Past the wrist. It's fine. There's time."));
  await E.say('海爾', L('……', '...'));
  await E.warp('cindergate', 15, 13, 'd');
  E.music('reunion');
  await E.say(null, L('那天晚上，燼門鎮的礦工們把監工的帳本丟進了火堆。', "That night the miners of Cindergate threw the overseer's ledger on the fire."));
  await E.say('礦工', L('誓燼還在手上。可是我們不會再為白盟挖了。……你們給了我們一個選擇的機會。', "The embers are still in our hands. But we won't dig for the Concord again. ...You gave us the chance to choose."));
  await E.say('塔爾', L('誓言是他們的。選擇也是。', 'The oath is theirs. So is the choice.'));
  await E.say('礦工', L('運礦船給你們用吧。順著河往下游，就能到東南邊的珊瑚群島。', 'Take the ore barge. Follow the river down to the Coral Isles in the southeast.'));
  await E.say('朵琳', L('……海爾。我要離隊一陣子。', "...Hale. I'm leaving for a while."));
  await E.say('海爾', L('朵琳？', 'Dorrin?'));
  await E.say('朵琳', L('瑟拉的灰在擴散，我們需要幫手。我回白帆港開海燕號，去北邊把蜜兒和奈菈接過來。蜜兒的治癒術，說不定能拖慢灰化。', "Sela's grey is spreading. We need help. I'll take the Petrel from Whitesail and fetch Miel and Nyra from the north. Miel's healing might slow the ash."));
  await E.say('朵琳', L('在珊瑚群島等我。我一定到，這是約定。……不是用石頭逼出來的那種。', "Wait for me in the Coral Isles. I'll be there. That's a promise. ...Not the kind a stone forces out of you."));
  await E.say('瑟拉', L('……朵琳。路上小心。', '...Dorrin. Be careful out there.'));
  if (has('dorrin')) E.leave('dorrin');
  await E.say(null, L('朵琳暫時離開了隊伍。', 'Dorrin left the party for now.'));
  F().c5_done = true;
  await E.say(null, L('（從燼門鎮的碼頭搭運礦船，前往珊瑚群島。）', "(Take the ore barge from Cindergate's dock to the Coral Isles.)"));
});
