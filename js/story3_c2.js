// Chapters 2 and 3: the voyage to Whitesail, the Undercity, the jail and Owen; then Haven, the wheat and the windmill.
import { L, NAMES } from './i18n.js';
import { S } from './party.js';
import { ITEMS, nm } from './data.js';
import { SCRIPTS, def, has, inn, shopTalk, smithTalk, chapter } from './scriptkit.js';

Object.assign(NAMES, {
  小魚: 'Minnow', 葛蕾塔: 'Greta', 夜釣客: 'Night Angler', 海燕號水手: 'Petrel Deckhand', 灰鱷: 'Cinder Gator',
  木匠: 'Carpenter', 鬥士: 'Brawler', 旅人: 'Traveller', 農婦: 'Farmwife', 書記: 'Clerk',
});
const F = () => S.flags;
const count = (id) => S.inv[id] || 0;

// =====================================================================================
// chapter 2: Whitesail
// =====================================================================================
def('c2_begin', async (E) => {
  await chapter(E, 2, '白帆港', 'Whitesail');
  await E.warp('petrel_deck', 9, 7, 'u');
  E.music('airship');
  await E.say(null, L('出航後的第四個夜晚。\n海面上漂著數不清的紅色火星，像是有人把星空打翻在海裡。', 'The fourth night out.\nCountless red embers drift on the water, as if someone had spilled the night sky into the sea.'));
  await E.say('朵琳', L('別盯著看太久。那些火星會燙，海燕號的船殼我包了三層銅皮才敢開過來。', "Don't stare too long. They're hot. I put three layers of copper on the Petrel's hull before I'd sail her through this."));
  await E.say('瑟拉', L('……從奧倫看過來，這片海是很漂亮的。小時候，托比每天晚上都要我抱他去碼頭看。', "...From Auren, this sea is beautiful. When Toby was little he made me carry him down to the docks every night to watch it."));
  await E.say('海爾', L('妳弟弟幾歲了？', 'How old is your brother?'));
  await E.say('瑟拉', L('九歲。他得了「灰肺」——在礦場附近長大的孩子，肺裡都是灰。咳起來整晚睡不著。', 'Nine. He has ash lung. Kids who grow up near the mines breathe in the dust. When he coughs, he can\'t sleep all night.'));
  await E.say('瑟拉', L('白盟說，只要我發誓當信使，就每個月給他藥。……我發誓了。結果呢？', "The Concord said if I swore to be their courier, they'd give him medicine every month. ...I swore. And then?"));
  await E.say('海爾', L('……', '...'));
  await E.say('瑟拉', L('你呢，騎士大人？你說你燒過一個村子。', "And you, Sir Knight? You said you burned a village."));
  await E.say('海爾', L('荊棘村。國王說那裡藏著叛徒。我沒有問為什麼，就帶著灰衛隊去了。', 'Thornby. The King said traitors were hiding there. I never asked why. I just took the Ashguard and went.'));
  await E.say('海爾', L('後來我才知道，那裡只有一群守著老樹的人。……我現在還記得那天的風往哪裡吹。', "Later I learned there was nobody there but people tending an old tree. ...I still remember which way the wind blew that day."));
  await E.say('瑟拉', L('……所以你才要跟來？贖罪？', "...So that's why you came? To make up for it?"));
  await E.say('海爾', L('贖不了的。我只是不想再做一個不問為什麼的人。', "There's no making up for it. I just don't want to be a man who doesn't ask why, ever again."));
  E.shake(14); E.sfx('boom');
  await E.say('朵琳', L('什麼東西撞上船底了！所有人抓穩——是海蛇！', 'Something hit the hull! Hold on, everyone. Sea serpents!'));
  await E.battle(['drainserpent', 'gullwyrm', 'drainserpent'], { bg: 'sea' });
  await E.say('朵琳', L('……呼。船沒事。前面那片白色的燈光，就是白帆港了。', "...Phew. She's all right. Those white lights ahead: that's Whitesail."));
  S.flags.c2_voyage = true;
  await E.warp('ws_harbour', 14, 13, 'u');
  E.music('town');
  await E.say(null, L('白帆港——奧倫最大的港口。白色的城牆在月光下發亮，城門口排著長長的人龍。', "Whitesail, the greatest port of Auren. Its white walls shine under the moon, and a long line waits at the gate."));
  await E.say('瑟拉', L('記住：不管別人說什麼，都別把手伸出去。進城的「港之誓」一發下去，誓燼就跟著你一輩子了。', "Remember: whatever they tell you, don't hold out your hand. Swear the Harbour Oath to get in, and an ember stays with you for life."));
  await E.say('朵琳', L('船交給水手們看著。我跟你們走——要撬鎖、拆柵欄，總得有個懂機關的人。', "The deckhands will mind the ship. I'm coming with you. Locks and grates want someone who knows machines."));
});
// the harbour
def('c2_gate', async (E) => {
  if (F().c2_gate) {
    await E.say('白盟衛兵', L('又是你們？不立誓的人不准進城。滾回你們的船上去。', 'You again? Nobody gets in without the oath. Back to your boat.'));
    await E.walkPlayer('dd');
    return;
  }
  E.music('villain');
  await E.say('白盟祭司', L('外地人，止步。凡踏入白帆港者，須於誓燼前立下「港之誓」：', 'Halt, stranger. All who enter Whitesail must swear the Harbour Oath upon an ember:'));
  await E.say('白盟祭司', L('「我以此身起誓：在奧倫的土地上，我將服從白盟的律法，不違、不逃、不問。」', '"I swear upon my body: on the soil of Auren I will obey the law of the Concord. I will not defy it, flee it, or question it."'));
  await E.say('白盟祭司', L('伸出你的手。誓燼只會燙一下。', 'Hold out your hand. The ember only burns for a moment.'));
  const r = await E.ask('海爾', L('（祭司捧著一顆發紅光的碎片，等著。）', '(The priest holds out a glowing splinter, waiting.)'), [L('伸出手', 'Hold out your hand'), L('拒絕', 'Refuse')]);
  if (r === 0) {
    await E.say('瑟拉', L('——別！', '—Don\'t!'));
    await E.say(null, L('瑟拉一把抓住海爾的手腕，把它按了回去。', "Sela grabs Hale's wrist and pushes it back down."));
  }
  await E.say('海爾', L('……我不會對著一顆會燒死人的石頭發誓。', "...I won't swear on a stone that burns people to death."));
  await E.say('白盟祭司', L('「不問」，是誓言的第一條。你已經問得太多了。', '"Do not question" is the first line of the oath. You have questioned too much already.'));
  await E.say('白盟衛兵', L('祭司大人，這幾個人……那個女的，手上的誓燼好像是裂的？', "Your Grace, these people... that girl, isn't her ember cracked?"));
  await E.say('瑟拉', L('（小聲）……走。現在就走。', '(quietly) ...Walk. Now.'));
  await E.walkPlayer('ddd');
  S.flags.c2_gate = true;
  E.music('town');
  await E.say('瑟拉', L('他們會記住我們的臉。正門是不可能了。……得找別的路。', "They'll remember our faces. The front gate's no good now. ...We need another way."));
  await E.say('瑟拉', L('港口這裡應該有走私的人。那種人身上沒有誓燼的光——你看他們的手就知道。', "There'll be smugglers around the harbour. Their hands don't glow. Look at the hands and you'll know."));
});
def('c2_oathpriest', async (E) => {
  if (!F().c2_gate) await E.say('白盟祭司', L('誓言帶來秩序，秩序帶來和平。上前來吧，外地人。', 'Oaths bring order, and order brings peace. Step forward, stranger.'));
  else await E.say('白盟祭司', L('拒絕立誓者，就是心中藏著背叛的人。', 'Whoever refuses to swear is hiding betrayal in his heart.'));
});
def('c2_gateguard', async (E) => {
  await E.say('白盟衛兵', L('夜間只開這一道門。手伸出來，讓我看看你的誓燼。', "This is the only gate open at night. Hold out your hand. Let me see your ember."));
});
def('c2_minnow', async (E) => {
  if (!F().c2_gate) {
    await E.say('小魚', L('你們不是本地人吧？手上沒有發光。……喂，那個女的，妳的手套底下有東西喔。', "You're not from here, are you? Your hands don't glow. ...Hey, you, the girl. There's something under your glove."));
    await E.say('瑟拉', L('小鬼，管好你自己的手。', 'Mind your own hands, kid.'));
    return;
  }
  if (!F().c2_grate) {
    await E.say('小魚', L('被趕出來了吧？我看到了。嘿嘿。', 'Got turned away, huh? I saw. Heh heh.'));
    await E.say('小魚', L('我知道一條路。那邊的排水口通到「地下水道」，從水道可以爬到城裡的老井。走私的大叔們都走那裡。', 'I know a way. That drain over there goes down to the Undercity. From there you can climb up the old well in town. All the smugglers use it.'));
    await E.say('小魚', L('不過最近水道裡住了一隻好大的鱷魚，背上會冒火。大叔們都不敢下去了。', "But lately there's a huge gator living down there. Its back smokes like a fire. The smugglers won't go down any more."));
    await E.say('小魚', L('告訴你們這些，要五十金幣。', 'That information costs fifty gold.'));
    await E.say('瑟拉', L('……你說的是這個錢袋嗎？', '...You mean this purse?'));
    await E.say('小魚', L('欸？！那是我的——什麼時候？！', 'Eh?! That\'s mine—when did you—?!'));
    await E.say('瑟拉', L('開玩笑的，還你。這五十金幣是我的，算你帶路費。', "Kidding. Here. And these fifty are mine. Call it your guide's fee."));
    S.gold = Math.max(0, S.gold - 50);
    await E.say('小魚', L('……姊姊好厲害。排水口的柵欄我幫你們撬開了。', "...You're good, lady. I've prised the grate open for you."));
    S.flags.c2_grate = true;
    return;
  }
  await E.say('小魚', L('我也想像姊姊一樣厲害。等我長大，我才不要被放誓燼。', "I want to be good like you, lady. When I grow up I'm not letting them put an ember in me."));
});
def('c2_nightfisher', async (E) => {
  await E.say('夜釣客', L('晚上的魚會被海上的火星引過來。在碼頭邊的漣漪那裡下竿吧。', 'At night the fish come up after the embers. Drop your line where the rings show by the pier.'));
  await E.say('夜釣客', L('我手上的誓燼，是出生第七天放進去的。我發的誓是「一輩子當漁夫」。……也好，我本來就喜歡釣魚。', "My ember went in on my seventh day. The oath I swore was 'a fisherman all my life'. ...Fine by me. I always did like fishing."));
});
def('c2_deckhand', async (E) => {
  const r = await E.ask('海燕號水手', L('朵琳小姐交代過，你們隨時可以回船上休息。要睡一下嗎？', 'Miss Dorrin said you can rest aboard any time. Want to sleep a while?'), [L('休息', 'Rest'), L('不用', 'No')]);
  if (r === 0) await E.rest(L('海浪輕輕地搖著船。大家都睡得很沉。', 'The waves rock the ship gently. Everyone sleeps deeply.'), '海燕號水手');
});
// the Undercity
def('c2_gatorfight', async (E) => {
  E.music(null);
  await E.say(null, L('通往梯子的通道上，汙水忽然翻騰起來。', 'The sewage across the passage to the ladder suddenly churns.'));
  E.shake(12); E.sfx('boom');
  await E.say(null, L('一條巨大的鱷魚爬了出來。牠的背上嵌滿了發紅光的碎片，冒著煙。', "A huge gator hauls itself out. Its back is studded with glowing red splinters, and it smokes."));
  await E.say('瑟拉', L('那些是……誓燼？白盟把死人的誓燼倒進水道裡，被這傢伙吞下去了！', "Those are... oath-embers? The Concord dumps dead people's embers in the sewers, and this thing swallowed them!"));
  await E.say('海爾', L('退到我後面。', 'Get behind me.'));
  await E.battle('gator', { bg: 'cave' });
  await E.say(null, L('灰鱷沉進了汙水裡，再也沒有浮上來。水面上漂著幾顆熄滅的碎片。', 'The Cinder Gator sinks into the sewage and does not come up again. A few dead splinters float on the surface.'));
  await E.say('瑟拉', L('……前面就是老井的梯子。上去就是城裡了。', "...The old well's ladder is just ahead. Up there is the city."));
});
def('c2_climb', async (E) => {
  if (!F().c2_city) {
    await E.say(null, L('你們順著生鏽的梯子往上爬，推開了井蓋。', 'You climb the rusted ladder and push the well cover aside.'));
    S.flags.c2_city = true;
    await E.warp('whitesail', 5, 15, 'd');
    await E.say(null, L('白帆港的夜。白色的街道上沒有半個醉漢，連吵架聲都沒有。安靜得讓人發毛。', "Whitesail at night. Not a drunk on the white streets, not even a quarrel. It's so quiet it makes your skin crawl."));
    await E.say('瑟拉', L('監牢在東邊。托比就關在那裡。……我知道後門的守衛什麼時候會打瞌睡。', "The jail's on the east side. Toby's in there. ...I know when the guard on the back door dozes off."));
    return;
  }
  await E.warp('whitesail', 5, 15, 'd');
});
def('c2_down', async (E) => {
  const r = await E.ask(null, L('老井的梯子通往地下水道。', "The old well's ladder leads down to the Undercity."), [L('下去', 'Climb down'), L('算了', 'Stay')]);
  if (r === 0) await E.warp('undercity2', 14, 13, 'u');
});
// the city
def('ws_priest', async (E) => {
  await E.say('白盟祭司', L('看那三尊灰像。他們曾經是人，因為違背了誓言，所以成了灰。', 'Look upon those three grey figures. They were people once. They broke their oaths, and so they became ash.'));
  await E.say('白盟祭司', L('不要恨他們，也不要可憐他們。記住他們。這就是秩序的樣子。', 'Do not hate them. Do not pity them. Remember them. This is what order looks like.'));
});
def('ws_statue1', async (E) => {
  await E.say(null, L('灰像的腳邊立著一塊牌子：「此人違背了『勤勉之誓』：連續三日未完成工時。」', 'A plaque at its feet: "This man broke the Oath of Diligence: three days short of his hours."'));
});
def('ws_statue2', async (E) => {
  await E.say(null, L('牌子上寫著：「此人違背了『忠誠之誓』：私藏逃誓者。」灰像的手還伸著，像是要把誰拉進門裡。', 'The plaque reads: "This woman broke the Oath of Loyalty: she hid an oathbreaker." The grey hand is still reaching out, as if to pull someone in through a door.'));
});
def('ws_statue3', async (E) => {
  await E.say(null, L('是一個孩子。牌子上寫著：「此人違背了『誠實之誓』：說謊。」', 'It is a child. The plaque reads: "This boy broke the Oath of Honesty: he told a lie."'));
  if (!F().c2_child) { S.flags.c2_child = true; await E.say('瑟拉', L('……他叫泰爾，跟托比同一年放誓燼。他打破了鄰居的窗戶，說是貓弄的。', "...His name was Tyll. He got his ember the same year as Toby. He broke a neighbour's window and said the cat did it.")); await E.say('海爾', L('…………', '......')); }
});
def('ws_mother', async (E) => {
  await E.say('村民', L('我兒子下個月滿七歲，就要放誓燼了。祭司說，要選一個他一輩子都守得住的誓言。', "My son turns seven next month. He gets his ember then. The priest says to choose an oath he can keep his whole life."));
  await E.say('村民', L('……七歲的孩子，怎麼知道自己一輩子守得住什麼呢？', '...How can a seven-year-old know what he can keep for a whole life?'));
});
def('ws_docker', async (E) => {
  await E.say('水手', L('我發的是「永不罷工」之誓。碼頭工人都一樣。工錢一年比一年少，可是誰敢停手？', "I swore the Oath of No Strike. All the dockers did. Pay drops every year, but who dares down tools?"));
});
def('ws_clerk', async (E) => {
  await E.say('書記', L('每個人的誓言都抄寫成兩份。一份是你手裡的誓燼，另一份叫「誓印」，送到白光之都的「誓約檔案館」保管。', 'Every oath is written twice. One copy is the ember in your hand. The other, the oath-seal, goes to the Oath Archive in Lumenhold for keeping.'));
  await E.say('書記', L('……我怎麼會跟陌生人說這些。這不違反任何誓言吧？應該不會吧？', "...Why am I telling a stranger this? That doesn't break any oath, does it? Surely not?"));
});
def('ws_oldwoman', async (E) => {
  await E.say('老婦人', L('年輕的時候，奧倫是沒有誓燼的。那時候大家說話算話，靠的是臉皮跟交情。', 'When I was young, Auren had no embers. People kept their word because of face and friendship.'));
  await E.say('老婦人', L('紅月碎掉、白盟來了以後，大家都不吵架了。……可是也沒人笑了。', 'After the red moon broke and the Concord came, nobody argues any more. ...Nobody laughs either.'));
});
def('ws_girl', async (E) => {
  await E.say('女孩', L('我的誓言是「每天幫媽媽打水」。很簡單喔！可是上次發燒那天，手好燙好燙……', "My oath is 'fetch water for Mum every day'. It's easy! But the day I had a fever, my hand got so hot..."));
});
def('ws_quay', async (E) => {
  await E.say('釣客', L('晚上釣魚是被允許的——只要你的誓言裡沒寫「早睡」。哈哈。', "Night fishing's allowed—as long as your oath doesn't say 'early to bed'. Ha ha."));
});
def('ws_jailguard', async (E) => {
  if (F().has_owen) { await E.say('白盟衛兵', L('呼……呼……', 'Zzz... zzz...')); return; }
  await E.say('白盟衛兵', L('呼……呼……（衛兵站著睡著了。）', 'Zzz... zzz... (The guard is asleep on his feet.)'));
  await E.say('瑟拉', L('跟以前一樣。他每天這個時候都會睡著，一刻鐘都不差。……走吧。', 'Same as ever. He nods off at this hour every night, to the minute. ...Come on.'));
});
def('ws_southguard', async (E) => {
  if (!F().c2_done) await E.say('白盟衛兵', L('城門天亮才開。', 'The gate opens at dawn.'));
  else await E.say('白盟衛兵', L('通行證……沒問題，進出吧。（他沒認出你們。）', "Pass... in order. Go on through. (He doesn't recognise you.)"));
});
def('ws_shop', shopTalk('whitesail', () => L('歡迎。……您的手好像沒有誓燼？沒關係，這裡只看錢。', "Welcome. ...No ember on your hand? Never mind. Here only the coin counts.")));
def('ws_inn', inn(60));
def('ws_smith', smithTalk(() => L('精煉？可以。白帆港的鐵匠只發過一個誓：「不打壞的刀。」', 'Refining? Sure. Whitesail smiths swear only one oath: "never forge a bad blade."')));
// the jail
def('c2_jailer', async (E) => {
  if (F().c2_keys) { await E.say('獄卒', L('呼嚕……呼嚕……', 'Snrrk... snrrk...')); return; }
  await E.say(null, L('獄卒趴在桌上睡著了。腰間掛著一大串鑰匙。', 'The jailer is asleep face-down on the desk. A big ring of keys hangs at his belt.'));
  await E.say('瑟拉', L('交給我。', 'Leave this to me.'));
  E.sfx('chest');
  await E.say(null, L('瑟拉像一陣風一樣掠過桌邊。鑰匙不見了，獄卒連鼾聲都沒停。', 'Sela slips past the desk like a breath of wind. The keys are gone, and the jailer never misses a snore.'));
  S.flags.c2_keys = true;
  await E.say('瑟拉', L('偷東西也是一種手藝。……別用那種眼神看我，騎士大人。', "Stealing is a craft too. ...Don't look at me like that, Sir Knight."));
});
def('c2_patrol', async (E) => {
  E.sfx('buzz');
  await E.say('白盟衛兵', L('什麼人？！深夜闖入監牢——違背了「守夜之誓」的是你們吧！', "Who's there?! Breaking into the jail at night—you've broken the Night Watch Oath!"));
  await E.say('瑟拉', L('我們根本沒發過那種誓！', "We never swore that!"));
  await E.battle(['whiteguard', 'whiteguard'], { bg: 'castle' });
});
def('c2_tobycell', async (E) => {
  await E.say(null, L('空的牢房。牆上用炭筆畫著一艘船，船上有兩個火柴人，一大一小。', 'An empty cell. Someone has drawn a ship on the wall in charcoal, with two stick figures on it, one big and one small.'));
  if (!F().c2_toby) {
    S.flags.c2_toby = true;
    await E.say('瑟拉', L('……托比？托比！', '...Toby? Toby!'));
    await E.say('瑟拉', L('這是他畫的。他每次都把我畫得比較高。……他人呢？他去哪裡了？！', "He drew this. He always draws me taller than I am. ...Where is he? Where did he go?!"));
    await E.say('？？？', L('那個咳嗽的小男孩嗎？三天前被帶走了。', 'The little boy with the cough? They took him three days ago.'));
    await E.say(null, L('隔壁牢房傳來一個沙啞的聲音。', 'A hoarse voice from the next cell.'));
  }
});
def('c2_tobywall', async (E) => { await SCRIPTS.c2_tobycell(E); });
def('c2_cellc', async (E) => {
  await E.say(null, L('牢房裡站著一尊灰像。他抓著鐵欄杆，臉朝著外面。', "A grey figure stands in this cell, gripping the bars, its face turned outward."));
});
def('c2_prisoner', async (E) => { await SCRIPTS.c2_cellc(E); });
def('c2_store', async (E) => {
  if (!F().c2_keys) { await E.say(null, L('門上寫著「沒收品」。鎖住了。', 'The door says CONFISCATED GOODS. Locked.')); return; }
  E.removeEnt('ws_store');
  await E.say(null, L('鑰匙轉動了。沒收品倉庫的門打開了。', 'The key turns. The store of confiscated goods swings open.'));
});
def('c2_owendoor', async (E) => {
  if (F().has_owen) { const r = await E.ask('歐文', L('牢房後面的排水溝直通城外。東西都拿好了嗎？', 'The drain behind the cell runs right out of the city. Got everything?'), [L('出發', 'Go'), L('等一下', 'Wait')]); if (r === 0) await SCRIPTS.c2_escape(E); return; }
  if (!F().c2_toby) { await E.say('？？？', L('……噓。如果你們是來劫獄的，請先去看看隔壁那間空牢房。', "...Shh. If you're here to break someone out, look in the empty cell next door first.")); return; }
  await E.say('？？？', L('你們找的那個孩子，被押上了往東邊去的囚車，說是要送到白光之都的「誓約檔案館」。', 'The boy you are looking for was put on a prison cart going east. To the Oath Archive in Lumenhold, they said.'));
  await E.say('瑟拉', L('白光之都……那是白盟的首都。', "Lumenhold... that's the Concord's capital."));
  await E.say('？？？', L('還有，小姐，請讓我看一下妳的手。……我一聽妳的腳步就知道了。妳走路的時候，一直護著右手。', "And, miss, may I see your hand? ...I knew from your footsteps. You walk guarding your right hand."));
  await E.say(null, L('瑟拉猶豫了一下，脫下手套，把手伸到鐵欄杆前。', 'Sela hesitates, then pulls off her glove and holds her hand up to the bars.'));
  await E.say('？？？', L('裂開的誓燼……！真的會裂！我就說它會裂！我寫了三本書說它會裂，結果被關了四個月！', 'A cracked ember...! It does crack! I said it would! I wrote three books saying so and got four months in a cell for it!'));
  await E.say('歐文', L('啊，失禮了。我叫歐文，是研究魔物的學者。誓燼是燼月的碎片，燼月的力量跟魔物的力量是同一種東西——所以我才研究它。', "Ah, forgive me. My name is Owen. I study monsters. The embers are pieces of the Ember, and the Ember's power is the same stuff monsters are made of. That's why I study it."));
  await E.say('歐文', L('每一個誓言都有兩半：手裡的誓燼，和存在檔案館裡的「誓印」。只要誓印被解開，誓燼就會安靜下來。……理論上。', 'Every oath has two halves: the ember in your hand, and the oath-seal kept in the Archive. Free the seal, and the ember goes quiet. ...In theory.'));
  await E.say('海爾', L('所以，只要去檔案館，就能救瑟拉，也能找到托比。', 'So if we reach the Archive, we can save Sela and find Toby.'));
  await E.say('歐文', L('沒錯！而且，呃……如果你們願意把這扇門打開的話，我知道一條出城的路。', "Exactly! And, ah... if you'd be so kind as to open this door, I know a way out of the city."));
  if (!F().c2_keys) { await E.say('瑟拉', L('牢門鎖著。鑰匙……在獄卒身上吧。等我一下。', "The cell's locked. The keys... the jailer will have them. Give me a moment.")); return; }
  E.sfx('door');
  await E.say(null, L('瑟拉用偷來的鑰匙打開了牢門。', 'Sela opens the cell with the stolen keys.'));
  E.removeEnt('ws_owen');
  E.join('owen', 8);
  S.lore = S.lore || [];
  if (!S.lore.includes('lr_mend')) S.lore.push('lr_mend');
  await E.say(null, L('歐文加入了隊伍！\n（歐文的「魔物技」：被敵人的特殊技能打中時，他會記下來，之後就能自己使用。）', "Owen joined the party!\n(Owen's Lore: when a foe uses a special skill on the party, he writes it down and can use it himself.)"));
  await E.say('歐文', L('我已經記下了泥怪的「自癒」。在牢裡觀察蟑螂也是學問喔。……騙你們的，是之前在野外記的。', "I already have the slimes' Mend written down. One learns a lot watching cockroaches in a cell. ...I'm joking. I took it in the field before."));
  await E.say('歐文', L('我的牢房後面有一條排水溝，通到城外的海崖。要走的時候，到我的牢房來。……對了，獄卒的「沒收品」倉庫裡，說不定有好東西。', "There's a drain behind my cell that comes out on the sea cliffs. Come to my cell when you're ready to go. ...Oh, and the jailer's store of confiscated goods might hold something worth having."));
});
def('c2_escape', async (E) => {
  E.sfx('buzz'); E.shake(10);
  await E.say(null, L('噹——噹——噹——警鐘響了。', 'CLANG—CLANG—CLANG— the alarm bell rings.'));
  await E.say('歐文', L('被發現了！跟我來，牢房後面的排水溝直通城外的海崖。我被關的這四個月，可沒有閒著。', "We've been found! This way: the drain behind the cells runs straight out to the sea cliffs. I didn't spend four months in here doing nothing."));
  await E.fadeOut();
  E.music('rebels');
  S.flags.c2_done = true;
  await E.say(null, L('你們鑽過狹窄的排水溝，爬上了城外的海崖。回頭望去，白帆港的燈火一盞一盞亮了起來，像是整座城都醒了。', "You squeeze through the narrow drain and climb out onto the sea cliffs beyond the walls. Looking back, Whitesail's lights come on one by one, as if the whole city has woken."));
  await E.say('瑟拉', L('……托比在白光之都。我要去。', "...Toby's in Lumenhold. I'm going."));
  await E.say('歐文', L('白光之都在東方，隔著一整排山脈跟海峽。白盟的人現在一定在所有的路上找我們。', "Lumenhold lies east, past a wall of mountains and a strait. The Concord will be watching every road for us now."));
  await E.say('歐文', L('往南走兩天，在麥田的那一頭，有個叫「避風村」的地方。那裡的人以前會收留逃誓的人。……如果村子還在的話。', "Two days south, at the far edge of the wheat, there's a village called Haven. Its people used to take in oathbreakers. ...If it's still there."));
  await E.say('海爾', L('去避風村。', 'To Haven, then.'));
  await SCRIPTS.c3_begin(E);
});

// =====================================================================================
// chapter 3: Haven
// =====================================================================================
def('c3_begin', async (E) => {
  await chapter(E, 3, '麥田裡的灰像', 'Ash in the Wheat');
  await E.warp('haven', 13, 19, 'u');
  E.music('sanctuary');
  await E.say(null, L('奧倫的「灰麥原」。金色的麥浪一路延伸到天邊。\n可是麥田裡，到處站著灰色的人影。', "Auren's Ashwheat plains. Golden wheat rolls away to the edge of the sky.\nBut all through the fields stand grey figures."));
  await E.say('歐文', L('那些是農夫。「收成之誓」：每個人每年要交出規定的麥子。交不出來的人……就在自己的田裡變成了灰。', "Those are farmers. The Harvest Oath: everyone must hand over a set amount of wheat each year. Those who can't... turn to ash in their own fields."));
  await E.say('瑟拉', L('今年夏天很乾。', 'The summer was dry this year.'));
  await E.say(null, L('避風村。房子幾乎都燒光了，只剩焦黑的樑柱和滿地的灰。', 'Haven. Almost every house has burned. Only blackened beams and ash remain.'));
  await E.say('海爾', L('………………', '..........'));
  await E.say('瑟拉', L('海爾？你的臉色好白。', "Hale? You've gone white."));
  await E.say('海爾', L('……荊棘村燒完以後，也是這個樣子。', '...Thornby looked like this, after it burned.'));
  await E.walkPlayer('uuuuuuuuuu');
  await E.say('葛蕾塔', L('站住。你們是白盟的人嗎？這裡已經沒有東西可以燒了。', "Stop there. Are you Concord? There's nothing left here to burn."));
  await E.say('歐文', L('葛蕾塔婆婆！是我，歐文。我們不是白盟的人。這位女孩，是逃誓的人。', "Granny Greta! It's me, Owen. We're not Concord. This girl here is an oathbreaker."));
  await E.say('葛蕾塔', L('歐文……你還活著。……進來吧，雖然也沒剩什麼好招待的。', "Owen... you're alive. ...Come in, then, though there's little left to offer."));
  await E.say('葛蕾塔', L('三個月前，白盟說我們收留逃誓的人，一把火把村子燒了。年輕人被抓走了，剩下的只有我們這些老骨頭和孩子。', "Three months ago the Concord said we were hiding oathbreakers, and put the whole village to the torch. The young ones were taken. Only old bones like me and the children are left."));
  await E.say('葛蕾塔', L('更糟的是，明年春天要播的麥種，都藏在村子東北邊的古風車裡。現在那裡被一個「稻草王」佔了。沒有麥種，明年大家都得餓死。', "Worse, the seed for next spring is all stored in the old windmill northeast of the village, and a Strawking has taken it over. Without seed, we'll all starve next year."));
  await E.say('海爾', L('……婆婆。我們會把麥種拿回來。', '...Grandmother. We will bring your seed back.'));
  await E.say('海爾', L('還有，這個村子。我會幫你們把它重建起來。', 'And this village. I will help you rebuild it.'));
  await E.say('葛蕾塔', L('你這個外地人，說得倒輕鬆。……為什麼？', "Easy words from a stranger. ...Why?"));
  await E.say('海爾', L('因為我曾經燒掉一個像這樣的村子，卻一次也沒有回去過。', "Because I once burned a village like this one, and never once went back."));
  await E.say('葛蕾塔', L('…………好吧。重建要錢，也要材料。你們有的話，就拿來找我。', "......All right. Rebuilding takes money, and it takes materials. When you have them, bring them to me."));
  await E.say(null, L('（和村長說話，捐出金幣和材料，就能一步一步重建避風村：旅店、道具店、鐵匠鋪、釣魚碼頭、鬥技場。）', '(Talk to the village head and give gold and materials to rebuild Haven step by step: the inn, the shop, the smithy, the fishing pier, the arena.)'));
  S.flags.c3_start = true; S.flags.c3_mill = true; S.flags.haven = S.flags.haven || 0;
  E.music('town');
});
const BUILT = [
  null,
  ['旅店的屋頂蓋好了。旅店老闆在門口掛上了燈籠。', 'The inn has its roof again. The innkeeper hangs a lantern by the door.'],
  ['道具店重新開張了。貨架上擺著從白帆港運來的藥。', 'The shop is open again, its shelves stocked with medicine from Whitesail.'],
  ['鐵匠鋪的爐火燒起來了。（可以在這裡精煉裝備。）', "The smithy's forge is lit. (You can refine gear here.)"],
  ['池塘邊搭起了新的碼頭，魚販也搬來了。（可以在碼頭釣魚。）', 'A new pier stands by the pond, and a fishmonger has moved in. (You can fish off the pier.)'],
  ['村子東邊圍起了一座小小的鬥技場。附近的鬥士都聞風而來。', 'A little arena ring stands on the east side of the village. Fighters from all around have come to try it.'],
];
def('hv_head', async (E) => {
  if (F().c3_strawking && !F().c3_done) { await SCRIPTS.c3_report(E); return; }
  const st = F().haven || 0;
  const r = await E.ask('葛蕾塔', st >= 5 ? L('避風村已經完全重建好了。……你們隨時都可以回來。', "Haven is whole again. ...You can always come home.") : L('來啦。要談重建的事嗎？', "There you are. Come to talk about the rebuilding?"), [L('重建村子', 'Rebuild'), L('聊聊', 'Talk'), L('沒事', 'Nothing')]);
  if (r === 0) {
    if (await E.haven()) {
      await E.warp('haven', 12, 6, 'u');
      const n = F().haven;
      if (BUILT[n]) await E.say(null, L(BUILT[n][0], BUILT[n][1]));
      await E.say('葛蕾塔', n >= 5 ? L('……謝謝你，海爾。這個村子，又是一個村子了。', "...Thank you, Hale. This village is a village again.") : L('又多了一棟。孩子們今天笑得特別大聲。', 'One more building. The children laughed extra loud today.'));
    }
    return;
  }
  if (r !== 1) return;
  if (!F().c3_strawking) await E.say('葛蕾塔', L('古風車在村子東北邊，沿著大路走就看得到。那個稻草王……聽說牠是被一顆誓燼弄瘋的稻草人。', "The old windmill's northeast of here, along the main road. That Strawking... they say it's a scarecrow an ember drove mad."));
  else if (!F().c4_done) await E.say('葛蕾塔', L('畫眉村的獵人們以前常跟我們換麥子。他們的村子在南邊的鳴蟬林旁邊。', "The hunters of Thrush used to trade with us for wheat. Their village is south, beside the Cicada Wood."));
  else await E.say('葛蕾塔', L('你們走得越遠，回來的時候帶的故事就越多。我老太婆就喜歡聽故事。', 'The further you go, the more stories you bring back. This old woman loves a story.'));
});
def('hv_oldman', async (E) => {
  const st = F().haven || 0;
  if (st < 1) await E.say('老人', L('我老婆的誓言是「一輩子照顧這棟房子」。房子被燒掉那天，她就……', "My wife's oath was to look after this house all her life. The day it burned, she..."));
  else if (st < 3) await E.say('老人', L('旅店開了以後，偶爾有旅人來。聽到別人的聲音，真好。', 'Since the inn opened, a traveller drops in now and then. It is good to hear other voices.'));
  else await E.say('老人', L('鐵匠鋪的聲音、孩子們的聲音……這才是村子啊。', "The smithy's clang, the children's noise... now this is a village."));
});
def('hv_child', async (E) => {
  if (!F().c3_strawking) await E.say('小孩', L('稻草王會在晚上唱歌喔。很難聽！', "The Strawking sings at night. It's horrible!"));
  else await E.say('小孩', L('大哥哥打倒稻草王了！明年我也要種麥子！', "You beat the Strawking! Next year I'm going to plant wheat too!"));
  if (has('sela')) await E.say('瑟拉', L('……托比也這麼大。', '...Toby is about this size.'));
});
def('hv_farmwife', async (E) => {
  await E.say('農婦', L('站在田裡的那兩個，是我的鄰居。每天早上我都會跟他們說早安。', 'Those two standing in the field were my neighbours. Every morning I still say good morning to them.'));
});
def('hv_ashfarmer1', async (E) => {
  await E.say(null, L('灰色的農夫握著鐮刀，望著乾裂的田。', 'A grey farmer gripping a sickle, looking out over the cracked field.'));
  if (has('owen') && !F().c3_owen) { S.flags.c3_owen = true; await E.say('歐文', L('灰化的人……還能救嗎？如果誓印被解開，誓燼熄滅，他們會不會……不，我不能隨便給人希望。', "The Ashened... can they be saved? If the seal were freed and the ember went out, might they... No. I mustn't hand out hope I can't back.")); }
});
def('hv_ashfarmer2', async (E) => {
  await E.say(null, L('灰色的女人彎著腰，手裡還捧著一把麥穗。', 'A grey woman, bent over, still cupping a handful of wheat ears.'));
});
def('hv_traveler', async (E) => {
  await E.say('旅人', L('聽說避風村在重建，我就繞過來了。白盟的地圖上已經沒有這個村子了喔。', "I heard Haven was rebuilding, so I came round this way. It's not even on the Concord's maps any more."));
});
def('hv_carpenter', async (E) => {
  await E.say('木匠', L('我是從畫眉村來的木匠。蓋房子嘛，就跟守約定一樣，一根樑一根樑來。', "I'm a carpenter from Thrush. Building a house is like keeping a promise: one beam at a time."));
});
def('hv_fighter', async (E) => {
  await E.say('鬥士', L('鬥技場的對手都是從各地來的怪物。聽說冠軍戰的對手，強得不像話。', "The arena fights monsters from all over. They say the champion's bout is beyond reason."));
});
def('hv_inn', inn(40));
def('hv_shop', shopTalk('haven', () => L('貨不多，不過都是好東西！', "Not much stock, but all of it good!")));
def('hv_smith', smithTalk(() => L('爐子又燒起來了。拿來吧，我幫你們精煉。', "The forge is burning again. Hand it over, I'll refine it for you.")));
def('hv_arena', async (E) => {
  await E.say('鬥技場主', L('歡迎來到避風村鬥技場！雖然小，對手可都是真貨。', "Welcome to the Haven arena! Small, but the fights are the real thing."));
  await E.arena();
});
def('hv_fishmonger', async (E) => {
  const opts = [], acts = [];
  if (!F().hv_goodrod) { opts.push(L('用 1 條金鱗鯉換「好釣竿」', 'Trade 1 Goldscale for a Fine Rod')); acts.push('rod'); }
  if (!F().hv_angler) { opts.push(L('用 3 條金鱗鯉換「釣者之戒」', "Trade 3 Goldscale for an Angler's Ring")); acts.push('ring'); }
  if (count('f_king')) { opts.push(L('獻上「誓海之王」', 'Offer the Oathsea King')); acts.push('king'); }
  opts.push(L('釣魚的訣竅', 'Fishing tips')); acts.push('tips');
  opts.push(L('不了', 'Never mind')); acts.push('no');
  const r = await E.ask('魚販', L(`嘿！我收稀有的魚。（金鱗鯉：${count('f_gold')} 條）`, `Hey! I collect rare fish. (Goldscale: ${count('f_gold')})`), opts);
  const a = acts[r];
  const got = async (id) => { E.give(id); E.sfx('chest'); await E.say(null, L(`得到了「${nm(ITEMS[id])}」！`, `Got ${nm(ITEMS[id])}!`)); };
  if (a === 'rod') {
    if (count('f_gold') < 1) { await E.say('魚販', L('金鱗鯉呢？碼頭的漣漪那裡偶爾會釣到。', 'Where\'s the Goldscale? You get one off the pier now and then.')); return; }
    E.give('f_gold', -1); S.flags.hv_goodrod = true; await got('goodrod');
    await E.say('魚販', L('用好釣竿的話，大魚更容易上鉤。', 'Big fish bite more often on a fine rod.'));
  } else if (a === 'ring') {
    if (count('f_gold') < 3) { await E.say('魚販', L('還差幾條喔。', 'A few short yet.')); return; }
    E.give('f_gold', -3); S.flags.hv_angler = true; await got('anglerring');
  } else if (a === 'king') {
    E.give('f_king', -1);
    await E.say('魚販', L('這、這是……誓海之王！鱗片真的會發紅光！我一輩子都在等這一天！', "Th-this is... the Oathsea King! The scales really glow red! I've waited my whole life for this!"));
    if (!F().hv_king) { S.flags.hv_king = true; await got('phoenixcharm'); }
    S.gold += 8000; E.sfx('chest');
    await E.say(null, L('得到了 8000 金幣！', 'Got 8000 gold!'));
  } else if (a === 'tips') {
    await E.say('魚販', L('越稀有的魚，綠色的地方越小、跑得越快。看準了再收線，三次機會用完魚就跑了。', 'The rarer the fish, the smaller and quicker the green. Reel in when it lines up. Miss three times and it\'s gone.'));
    await E.say('魚販', L('南方的大海、深一點的水裡，才有真正的大傢伙。', 'The really big ones live in the southern sea, in deeper water.'));
  }
});
// the windmill
def('c3_straw', async (E) => {
  await E.say(null, L('一個巨大的稻草人坐在麥種袋子堆成的王座上。胸口塞著一顆發紅光的碎片。', 'A huge scarecrow sits on a throne of seed sacks. A glowing red splinter is stuffed into its chest.'));
});
def('c3_boss', async (E) => {
  E.music(null);
  await E.say('稻草王', L('……守……住……麥……田……', '...Guard... the... wheat...'));
  await E.say('歐文', L('牠在說話！稻草人的誓言？有人把誓燼塞進稻草人裡，讓它發誓守護麥田……', "It speaks! A scarecrow's oath? Someone put an ember in a scarecrow and had it swear to guard the fields..."));
  await E.say('稻草王', L('偷……麥……的……人……變……成……灰……！', 'Wheat... thieves... become... ASH!'));
  await E.say('瑟拉', L('喂，這些麥種本來就是村子的！', "Hey, this seed belongs to the village in the first place!"));
  await E.say('海爾', L('它聽不見了。一個只剩下誓言的東西，什麼都聽不見。', 'It cannot hear. A thing that is nothing but its oath hears nothing at all.'));
  await E.battle('strawking', { bg: 'wheat' });
  S.flags.c3_strawking = true;
  E.removeEnt('mill_straw');
  await E.say(null, L('稻草王散成了一地乾草。紅色的碎片滾到地上，熄滅了。', 'The Strawking falls apart into a heap of dry straw. The red splinter rolls across the floor and goes out.'));
  await E.say('歐文', L('它守著麥田……守到最後，連要守護的人都分不清了。', "It guarded the wheat... guarded it so hard that in the end it couldn't tell the people it was guarding from thieves."));
  await E.say('瑟拉', L('……走吧。把麥種帶回去給婆婆。', "...Come on. Let's take the seed back to Granny."));
  await E.say(null, L('（回避風村，向村長葛蕾塔報告。）', '(Return to Haven and report to Greta.)'));
});
def('c3_report', async (E) => {
  await E.say('葛蕾塔', L('這是……麥種！全部都在！', "That's... the seed! All of it!"));
  await E.say('葛蕾塔', L('孩子們，明年春天，我們又可以種麥子了！', 'Children, next spring we can plant wheat again!'));
  await E.say('瑟拉', L('……婆婆，妳的手在發抖。', '...Granny, your hands are shaking.'));
  await E.say('葛蕾塔', L('老了嘛。……謝謝你們。避風村欠你們一份情，這份情，我們會記住的——不是因為發過誓，是因為我們想記住。', "I'm old. ...Thank you. Haven owes you a debt, and we'll remember it. Not because we swore to. Because we want to."));
  E.sfx('door');
  const h = E.spawn({ type: 'npc', id: 'c3_hunter', sprite: 'scout7', x: 13, y: 9, dir: 'u' });
  await E.say('獵人', L('葛蕾塔婆婆！……還好，村子還在。我是從畫眉村來的。', "Granny Greta! ...Thank goodness, the village is still here. I've come from Thrush."));
  await E.say('獵人', L('鳴蟬林出事了。林子裡的守護神「林之母」發了瘋，獵人進去就回不來。白盟的騎士也在林子附近打轉。', "Something's wrong in the Cicada Wood. The wood's guardian, the Wood Mother, has gone mad. Hunters go in and don't come out. And Concord knights are prowling round the wood."));
  await E.say('獵人', L('我們的首領蘿溫說，如果遇到肯幫忙的外地人，就請他們到畫眉村來。', "Our leader, Rowan, said that if we met outsiders willing to help, to ask them to Thrush."));
  await E.say('歐文', L('鳴蟬林……是往東邊山脈去的方向。獵人們應該知道翻山的小路。', "The Cicada Wood... that's toward the eastern mountains. The hunters must know paths over them."));
  await E.say('海爾', L('去畫眉村吧。', 'To Thrush, then.'));
  await E.say('獵人', L('畫眉村在南邊，鳴蟬林的西邊。我先回去通報了！', "Thrush is south, on the west side of the Cicada Wood. I'll go ahead and tell them!"));
  E.removeEnt(h);
  S.flags.c3_done = true;
  E.music('town');
});
