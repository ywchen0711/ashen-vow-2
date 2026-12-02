// Part III's story, chapter 1; the later chapters are in story3_c*.js. The shared pieces are in scriptkit.js.
import { L } from './i18n.js';
import { S, member } from './party.js';
import { SCRIPTS, def, has, inn, shopTalk, chapter } from './scriptkit.js';
import './story3_c2.js';
import './story3_c4.js';
import './story3_c6.js';
import './story3_c8.js';
import './story3_c10.js';
export { SCRIPTS };

// =====================================================================================
// chapter 1: the drifting ship
// =====================================================================================
def('opening', async (E) => {
  await chapter(E, 1, '漂流船', 'The Drifting Ship');
  E.music('town');
  await E.say(null, L('紅隼港——舊大陸最南端的港口。\n曙衛隊長海爾，收到了朵琳的一封信。', "Kestrel Harbour, the southernmost port of the old land.\nHale, captain of the Dawnguard, has had a letter from Dorrin."));
  await E.say('海爾', L('「有艘船漂進了港口。船上一個人也沒有，只有灰。快來。——朵琳」', '"A ship drifted into the harbour. Nobody on board. Only ash. Come quickly. — Dorrin"'));
  await E.say('海爾', L('……只有灰。', '...Only ash.'));
  await E.say('老釣客', L('喔，這不是瓦恩的騎士大人嗎？那艘船就停在東邊的碼頭。……這幾個晚上，南方的海都在發紅光哪。', "Oh, a knight of Varn? That ship's tied up at the east pier. ...The southern sea's been glowing red these nights."));
  S.flags.c1_start = true;
});
def('k_angler', async (E) => {
  if (!S.flags.got_rod) {
    await E.say('老釣客', L('騎士大人會釣魚嗎？在碼頭邊的漣漪那裡，就能釣到魚。', 'Do you fish, sir knight? Where the rings show on the water by a pier, the fish are biting.'));
    await E.say('老釣客', L('拿去吧，我的舊釣竿。魚上鉤時，看準綠色的地方收線。', 'Take my old rod. When something bites, reel in while the marker is in the green.'));
    E.give('rod'); E.sfx('chest'); S.flags.got_rod = true;
    await E.say(null, L('得到了「釣竿」！', 'Got a Fishing Rod!'));
    return;
  }
  const n = S.flags.fishCaught || 0;
  if (n >= 5) await E.say('老釣客', L(`已經釣了 ${n} 條啦？你比我年輕時還厲害。`, `${n} fish already? You're better than I was at your age.`));
  else await E.say('老釣客', L('南方的海裡有一種會發紅光的大魚，叫「誓海之王」。我這輩子只見過一次。', "There's a great fish in the southern sea that glows red. The Oathsea King. I've seen it once in my life."));
});
def('dorrin_k', async (E) => {
  await E.say('朵琳', L('海爾！你終於來了。……你又長白頭髮了。', "Hale! Finally. ...You've gone greyer."));
  await E.say('海爾', L('朵琳。鷦鷯號還好嗎？', 'Dorrin. How is the Wren?'));
  await E.say('朵琳', L('好得很。可是那艘船……你自己去看吧。船上的人，全都變成了灰色的石像。', "Fine. But that ship... see for yourself. Everyone aboard has turned into grey statues."));
  await E.say('朵琳', L('港務官想請曙衛隊去調查。我跟你一起去，船艙裡的機關我比較熟。', "The harbourmaster wants the Dawnguard to look into it. I'm coming with you. I know my way round a ship's hold."));
  E.removeEnt('dorrin_k');
  E.join('dorrin', 2);
  await E.say(null, L('朵琳加入了隊伍！', 'Dorrin joined the party!'));
});
def('k_harbour', async (E) => {
  if (!has('dorrin')) { await E.say('港務官', L('海爾隊長！朵琳小姐在鎮上等您，先去和她會合吧。', 'Captain Hale! Miss Dorrin is waiting for you in town. Find her first.')); return; }
  if (!S.flags.c1_brief) {
    await E.say('港務官', L('那艘船是三天前漂進來的。船帆燒得焦黑，船身上畫著陌生的白色紋章。', 'The ship drifted in three days ago. Its sails were scorched black, and a strange white crest is painted on the hull.'));
    await E.say('港務官', L('船上的水手……全都變成了灰色的人像，手裡還握著發紅光的小石頭。沒人敢上去。', "The sailors... every one of them has turned into a grey figure, still holding a little stone that glows red. Nobody dares go aboard."));
    await E.say('港務官', L('昨晚守夜的說，聽見船艙裡有聲音。……拜託了，隊長。', 'Last night the watchman heard something moving in the hold. ...Please, Captain.'));
    S.flags.c1_brief = true;
    return;
  }
  await E.say('港務官', L('船就停在東邊的碼頭。小心點。', 'The ship is at the east pier. Be careful.'));
});
def('k_smith', async (E) => {
  if (!S.flags.c1_ore) {
    await E.say('鐵匠', L('我這裡不打新刀，專門「精煉」。把你們的武器和防具交給我，加上礦石，就能讓它們更鋒利、更堅固。', "I don't forge new blades here. I refine. Bring me your weapons and armour, and some ore, and I'll make them keener and tougher."));
    await E.say('鐵匠', L('精煉過的裝備，你們手上同樣的每一件都會一起變強。最多到 +5。', 'Refine a piece, and every copy of it you own gets better too. Up to +5.'));
    await E.say('鐵匠', L('這兩塊鐵礦石送你們，試試看吧。', 'Here, two lumps of iron ore. Give it a try.'));
    E.give('ore1', 2); E.sfx('chest'); S.flags.c1_ore = true;
    await E.say(null, L('得到了「鐵礦石」×2！', 'Got Iron Ore x2!'));
  }
  await E.refine();
});
def('k_shop', shopTalk('kestrel3', () => L('歡迎！最近南方來的船都不見了，貨也少了很多。', 'Welcome! No ships come up from the south any more, so the shelves are thin.')));
def('k_inn', inn(30));
def('k_child', async (E) => {
  await E.say('小孩', L('晚上的海是紅色的喔！媽媽說不可以看太久，不然會被帶走。', 'The sea goes red at night! Mum says not to look too long or it takes you.'));
});
def('k_woman', async (E) => {
  await E.say('村民', L('我丈夫是漁夫。他說南邊的海裡漂著一顆一顆的火星，像是天上的月亮碎掉掉下來的。', "My husband fishes. He says the southern sea is full of floating embers, like the moon in the sky broke and fell."));
});
def('k_guard', async (E) => {
  await E.say('曙衛兵', L('隊長！曙衛隊紅隼分隊報到。……那艘船的事，您要小心。', 'Captain! Kestrel squad of the Dawnguard, reporting. ...Be careful with that ship.'));
  if (S.flags.c1_brief) await E.say('曙衛兵', L('船上的人像……我不敢碰。總覺得它們還在看我。', "The figures on that ship... I didn't dare touch them. It feels like they're still watching."));
});
def('k_sailor', async (E) => {
  await E.say('水手', L('鷦鷯號？那艘會飛的船？飛不過南方的海啦。火星會燒穿氣囊。要往南，只能走海路。', "The Wren? That flying ship? It'll never cross the southern sea. The embers burn through the gasbag. Going south, it's by sea or nothing."));
});
// the drifting ship
def('ash_statue', async (E) => {
  await E.say(null, L('灰色的人像。是一名水手，手掌攤開，掌心嵌著一顆發出微弱紅光的碎片。', 'A grey figure. A sailor, palm open, a splinter glowing faint red set in the hand.'));
  if (!S.flags.c1_look) { S.flags.c1_look = true; await E.say('朵琳', L('……摸起來是溫的。這不是雕像，海爾。這是人。', "...It's warm. This isn't a statue, Hale. This was a person.")); }
});
def('ash_statue2', async (E) => {
  await E.say(null, L('灰色的人像抱著一本航海日誌。最後一頁寫著：', 'A grey figure clutches a ship\'s log. The last page reads:'));
  await E.say(null, L('「我們違背了誓言，離開了奧倫。誓燼開始發燙了。一個接一個……」', '"We broke the oath and left Auren. The oath-embers began to burn. One by one..."'));
});
def('bosun_statue', async (E) => {
  await E.say(null, L('魁梧的水手長人像。胸口的碎片紅得發亮。', "The burly bosun's figure. The splinter in its chest glows bright red."));
});
def('sela_barrel', async (E) => {
  await E.say(null, L('桶子裡傳來輕輕的呼吸聲。', 'Soft breathing comes from inside the barrel.'));
});
def('c1_hold', async (E) => {
  E.music(null);
  await E.say('朵琳', L('海爾，你看那個——', 'Hale, look at that—'));
  await E.say(null, L('貨艙的盡頭，站著一尊高大的灰色人像。胸口的紅光一明一滅，像是在呼吸。', 'At the end of the hold stands a tall grey figure. The red light in its chest flares and fades, as if it breathes.'));
  E.shake(8); E.sfx('bump');
  await E.say(null, L('喀噠——旁邊的木桶晃了一下。', 'Clack — the barrel beside it rocks.'));
  // a girl in blue bursts out of the barrel
  const e = E.ent('sela_barrel');
  const sela = E.spawn({ type: 'npc', id: 'sela_c1', sprite: 'ninja', x: e ? e.x : 13, y: (e ? e.y : 16) - 0, dir: 'u' });
  if (e) E.removeEnt(e);
  E.sfx('special');
  await E.say('？？？', L('別過來！你們是白盟的人？', 'Stay back! Are you with the Concord?'));
  await E.say('海爾', L('白盟？我們是瓦恩的曙衛隊。我是海爾。', 'The Concord? We are the Dawnguard of Varn. I am Hale.'));
  await E.say('？？？', L('瓦恩……北方的國家。……你們不知道誓燼的事，對吧。', "Varn... the northern kingdom. ...You don't know about the oath-embers, do you."));
  await E.say('？？？', L('那就快走！水手長的誓燼還在燒。他要醒過來了——', "Then get out! The bosun's ember is still burning. He's waking up—"));
  E.flash('#f83800', 10); E.shake(16); E.sfx('boom');
  await E.say('灰化水手長', L('……誓……言……背……叛……者……', '...Oath... breakers...'));
  await E.say('朵琳', L('人像動了？！', 'The statue moved?!'));
  await E.say('？？？', L('……沒辦法了。我叫瑟拉。借我一把刀的位子！', "...No choice, then. I'm Sela. Make room for one more blade!"));
  E.removeEnt('sela_c1');
  E.join('sela', 3);
  await E.say(null, L('瑟拉暫時加入了隊伍！\n（瑟拉的「偷竊」可以從敵人身上偷到道具。）', "Sela joined the party for now!\n(Sela's Steal takes items from foes.)"));
  await E.battle('bosun', { bg: 'castle' });
  S.flags.c1_bosun = true;
  E.removeEnt('bosun_statue');
  await SCRIPTS.c1_after(E);
});
def('c1_after', async (E) => {
  E.music('rebels');
  await E.say(null, L('水手長的身體碎成了一地灰燼。紅色的碎片「叮」地一聲落在地上，熄滅了。', "The bosun's body crumbles into a heap of ash. The red splinter falls with a clink, and goes dark."));
  await E.say('瑟拉', L('……對不起，水手長。你一直很照顧我。', "...I'm sorry, Bosun. You always looked out for me."));
  await E.say('海爾', L('瑟拉。這艘船發生了什麼事？', 'Sela. What happened on this ship?'));
  await E.say('瑟拉', L('我們從奧倫逃出來的。南方的大陸。那裡由「白盟」統治。', 'We fled Auren. The southern continent. The Pale Concord rules it.'));
  await E.say('瑟拉', L('每個人一出生，手裡就會被放進一顆「誓燼」——燼月掉下來的碎片。然後對它發誓：不離開奧倫、服從白盟。', "Everyone there gets an oath-ember set in their hand at birth: a splinter of the fallen moon. Then they swear on it. Never to leave Auren. To obey the Concord."));
  await E.say('瑟拉', L('違背誓言的人，誓燼會發燙……然後整個人變成灰。就像他們一樣。', 'Break the oath and the ember burns... and the whole person turns to ash. Like them.'));
  await E.say('朵琳', L('所以這艘船上的人，離開奧倫就違背了誓言……', 'So everyone on this ship broke their oath just by leaving Auren...'));
  await E.say('海爾', L('那妳呢？', 'And you?'));
  await E.say(null, L('瑟拉拉開手套。手背上嵌著一顆紅色的碎片，碎片上有一道裂痕。裂痕旁邊的皮膚，已經變成了灰色。', "Sela pulls off her glove. A red splinter is set in the back of her hand, a crack running through it. The skin round the crack has already gone grey."));
  await E.say('瑟拉', L('我的誓燼裂了。所以我燒得比較慢。……大概還有一兩個月吧。', 'Mine cracked. So I burn slower. ...A month or two, maybe.'));
  await E.say('瑟拉', L('我發過誓，要替白盟當十年的信使，換我弟弟托比的藥。可是他們拿了我的誓言，還是把托比關進了白帆港的監牢。', "I swore to be the Concord's courier for ten years, in exchange for medicine for my little brother Toby. They took my oath, and they threw Toby in the Whitesail jail anyway."));
  await E.say('瑟拉', L('所以我偷了鑰匙，逃了。……然後誓言就開始燒了。', 'So I stole the keys and ran. ...And the oath started to burn.'));
  await E.say('海爾', L('……', '...'));
  await E.say('海爾', L('三年前，我也守過一個誓言。國王叫我燒村子，我就燒了。我以為那叫忠誠。', 'Three years ago I kept an oath too. The King told me to burn a village, and I burned it. I thought that was loyalty.'));
  await E.say('海爾', L('靠恐懼守住的誓言，跟一道命令沒有兩樣。', 'An oath kept by fear is no different from an order.'));
  await E.say('瑟拉', L('……你在說什麼？', "...What are you talking about?"));
  await E.say('海爾', L('我跟妳去奧倫。救出妳弟弟，再想辦法把那顆誓燼拿掉。', "I'll go to Auren with you. We'll get your brother out, and find a way to take that ember off you."));
  await E.say('朵琳', L('就知道你會這麼說。鷦鷯號飛不過誓火之海，不過——我的「海燕號」可以。走海路，大概五天。', "Knew you'd say that. The Wren can't fly over the Oathfire Sea, but my Petrel can sail it. Five days by sea, give or take."));
  await E.say('瑟拉', L('你們……真是一群怪人。', "You're... a strange bunch."));
  await E.say('瑟拉', L('……謝謝。啊，還有這個，還你。', "...Thank you. Oh, and this. Here, it's yours."));
  await E.say(null, L('瑟拉把一個錢袋塞回海爾手裡。是海爾的。', "Sela presses a coin purse back into Hale's hand. It's Hale's."));
  await E.say('瑟拉', L('習慣了，抱歉。', 'Force of habit. Sorry.'));
  E.give('oathember');
  S.flags.has_sela = true;
  await E.say(null, L('瑟拉正式加入了隊伍！', 'Sela is one of the party now!'));
  S.flags.c1_done = true;
  await E.say(null, L('（回到紅隼港準備好之後，到碼頭找朵琳的海燕號出航。）', '(Get ready in Kestrel, then find Dorrin\'s Petrel at the pier to set sail.)'));
});
// the Petrel waits at the west pier once the ship has been searched
def('petrel', async (E) => {
  const r = await E.ask('朵琳', L('海燕號準備好了。要出發去奧倫嗎？出了海，就有一陣子回不來了。', "The Petrel's ready. Set sail for Auren? Once we're out, there's no coming back for a while."), [L('出航', 'Set sail'), L('再等一下', 'Not yet')]);
  if (r !== 0) return;
  if (SCRIPTS.c2_begin) await SCRIPTS.c2_begin(E);
  else await E.say(null, L('（第二章製作中。）', '(Chapter 2 is still being made.)'));
});
void member;
