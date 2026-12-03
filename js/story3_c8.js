// Chapters 8 and 9: the Night of Ash (Haven burning, Sela's name sung back, the Ash Wyrm) and the Oathfire Forge
// (Serand). Chapter 8 starts on the first step onto the world after chapter 7 ends.
import { L } from './i18n.js';
import { S } from './party.js';
import { F } from './field.js';
import { SCRIPTS, def, has, chapter } from './scriptkit.js';

// ---------- the start of chapter 8: the first step on the world map after chapter 7 ----------
let pending = false;
setTimeout(() => {
  const prev = F.onStep;
  F.onStep = () => {
    if (prev) prev();
    if (pending || !S.flags.c7_done || S.flags.c8 || !F.def || !F.def.world || F.flying) return;
    pending = true;
    F.encCount = 99; // no random battle on the same step
    const go = () => {
      if (F.busy) { setTimeout(go, 50); return; }
      pending = false;
      if (!S.flags.c8 && F.def && F.def.world) F.runScript('c8_begin');
    };
    setTimeout(go, 0);
  };
}, 0);

// =====================================================================================
// chapter 8: the Night of Ash
// =====================================================================================
def('c8_begin', async (E) => {
  S.flags.c8 = true;
  await chapter(E, 8, '灰之夜', 'Night of Ash');
  E.music('rage');
  E.sfx('boom'); E.shake(24);
  await E.flash('#f83800', 16);
  await E.say(null, L('那一夜，奧倫的天空沒有月亮。\n取而代之的，是從大地上升起的、無數細小的紅光。', 'That night there was no moon over Auren.\nIn its place, countless tiny red lights rose from the land.'));
  await E.say(null, L('每一顆誓燼，在同一個瞬間燒了起來。', 'Every oath-ember, in the same instant, began to burn.'));
  if (has('sela')) {
    await E.say('瑟拉', L('……嗚！', '...Ngh!'));
    await E.say(null, L('瑟拉抓著手腕跪了下去。手背上的碎片紅得刺眼，灰色像水漬一樣，往她的肩膀爬上去。', "Sela drops to her knees, clutching her wrist. The splinter on her hand blazes red, and the grey creeps toward her shoulder like spilled water."));
    await E.say('海爾', L('瑟拉！', 'Sela!'));
    await E.say('瑟拉', L('……沒事。還……還撐得住。先別管我。', "...I'm fine. I can... still hold. Never mind me."));
  }
  await E.say('歐文', L('是瑟蘭德！他把奧倫所有的誓燼一口氣點燃了！他手上有全部的誓印——他根本不需要誰違背誓言！', "It's Serand! He's lit every ember in Auren at once! He has every oath-seal now; he doesn't need anyone to break an oath at all!"));
  if (has('rowan')) await E.say('蘿溫', L('你們看西邊的天空……那是煙。是麥田那一帶。', "Look at the western sky... that's smoke. Over the wheat."));
  await E.say('朵琳', L('……避風村。', '...Haven.'));
  await E.say('海爾', L('走。', "We go."));
  await E.warp('haven_night', 12, 19, 'u');
  await E.say(null, L('避風村著火了。灰從天上落下來，像一場不會停的雪。', 'Haven is on fire. Ash falls from the sky like a snow that will not stop.'));
  await E.say('村長', L('海爾大人！你們回來了……灰裡爬出了怪物！孩子們都躲在水井邊——', "Lord Hale! You came back... monsters are crawling out of the ash! The children are hiding by the well—"));
  await E.say('海爾', L('三年前，我站在另一個燃燒的村子裡，什麼也沒做。', 'Three years ago I stood in another burning village and did nothing.'));
  await E.say('海爾', L('這一次不一樣。把牠們全部擋下來！', 'Not this time. Stop every one of them!'));
  await E.say(null, L('（擊退村子裡的三隻灰燼魔物。）', '(Drive off the three ash beasts in the village.)'));
});
def('c8_beast', async (E, e) => {
  if (S.flags['c8b_' + e.id]) return;
  await E.say(null, L('灰燼凝成的魔物發出嘶啞的吼聲。', 'The beast of ash lets out a hoarse roar.'));
  await E.battle(e.troop, { bg: 'burnt' });
  S.flags['c8b_' + e.id] = true;
  E.removeEnt(e.id);
  const left = ['nb1', 'nb2', 'nb3'].filter((id) => !S.flags['c8b_' + id]).length;
  if (left) await E.say(null, L(`還有 ${left} 隻。`, `${left} more.`));
  else await SCRIPTS.c8_sela(E);
});
def('c8_head', async (E) => {
  if (S.flags.c8_done) { await E.say('村長', L('灰停了。……你們又一次救了這個村子。', 'The ash has stopped. ...You saved this village again.')); return; }
  if (S.flags.c8_sela) { await E.say('村長', L('灰是從北邊的田裡湧出來的。那裡有個塌陷的大洞，以前是採石場。', "The ash is pouring out of the fields to the north. There's a great sunken hole there, an old quarry.")); return; }
  await E.say('村長', L('我們沒有誓燼的人還好……可是逃到村裡的那些人，一個一個都開始變灰了。', "Those of us without embers are all right... but the people who fled here are turning grey, one after another."));
});
def('c8_child', async (E) => {
  if (S.flags.c8_done) { await E.say('小孩', L('灰停了！大哥哥大姊姊好厲害！', "The ash stopped! You're amazing!")); return; }
  await E.say('小孩', L('……我不怕。媽媽說，害怕的時候就唸自己的名字。', "...I'm not scared. Mum says when you're scared, you say your own name."));
});
def('c8_sela', async (E) => {
  E.music(null);
  await E.say(null, L('最後一隻魔物化成灰燼散去。就在這時——', 'The last beast crumbles away. And then—'));
  await E.say(null, L('瑟拉倒在地上，不動了。', 'Sela falls to the ground and does not move.'));
  await E.say('海爾', L('瑟拉！', 'Sela!'));
  await E.say(null, L('她的半邊臉已經變成了灰色。誓燼的紅光，像心跳一樣，一下比一下慢。', "Half her face has gone grey. The ember's red light pulses like a heartbeat, each beat slower than the last."));
  await E.say('瑟拉', L('……海爾。我……想不起來了。我弟弟……叫什麼名字……', "...Hale. I... can't remember. My brother's... name..."));
  if (has('miel')) await E.say('蜜兒', L('治癒術沒有用……這不是傷，是她整個人正在被抹掉！', "Healing doesn't work... this isn't a wound. She's being erased!"));
  await E.say('歐文', L('誓燼最後會先燒掉記憶……再燒掉身體。不行，我不知道該怎麼辦——', "The ember burns the memory first... then the body. No, I don't know what to do—"));
  E.music('reunion');
  await E.say('？？？', L('瑟拉。', 'Sela.'));
  const ilse = E.spawn({ type: 'npc', id: 'ilse_c8', sprite: 'bluegirl', x: 12, y: 17, dir: 'u' });
  await E.walk(ilse, 'uuu', 1);
  await E.say(null, L('一個提著小鈴鐺的少女，從灰霧裡走了出來。', 'A girl carrying a little bell walks out of the ash.'));
  await E.say('海爾', L('……伊爾賽？', '...Ilse?'));
  await E.say('伊爾賽', L('布琳的信上說，這裡有人正在忘記自己的名字。我就跟著曙衛隊的船來了。', "Brin's letter said someone here was forgetting her own name. So I came on the Dawnguard ship."));
  if (has('brin')) await E.say('布琳', L('我就說吧，叫她來準沒錯！', 'Told you! Calling her was the right move!'));
  await E.say('伊爾賽', L('讓我來。……名字是一根線。只要還有人握著另一頭，就斷不了。', "Let me. ...A name is a thread. As long as someone holds the other end, it can't be cut."));
  E.sfx('special');
  await E.say(null, L('伊爾賽搖響了鈴鐺，輕輕地唱了起來。', 'Ilse rings her bell and begins, softly, to sing.'));
  await E.say('伊爾賽', L('♪ 妳叫瑟拉。白帆港的瑟拉。偷過國王的錢袋，也還回去了。', "♪ You are Sela. Sela of Whitesail. You stole a king's purse, and gave it back."));
  await E.say('伊爾賽', L('♪ 妳有一個弟弟，他叫托比。他在等妳。', '♪ You have a brother. His name is Toby. He is waiting for you.'));
  await E.flash('#ffffff', 12);
  await E.say(null, L('誓燼的紅光一閃，暗了下去。灰色停在瑟拉的肩膀上，沒有再往上爬。', "The ember flares once, and dims. The grey stops at Sela's shoulder and climbs no further."));
  await E.say('瑟拉', L('……托比。對，托比。那個笨蛋，每次都把藥偷偷倒掉。', '...Toby. Yes, Toby. That idiot always tipped his medicine out when I wasn\'t looking.'));
  await E.say('瑟拉', L('……謝謝。我欠妳一次。', "...Thank you. I owe you one."));
  await E.say('伊爾賽', L('不，是妳的名字自己回來的。我只是叫了它。', 'No. Your name came back on its own. I only called it.'));
  await E.say('伊爾賽', L('我會留下來。在這個晚上，有太多名字正在被燒掉了。', "I'll stay. Too many names are burning tonight."));
  E.removeEnt('ilse_c8');
  E.join('ilse');
  await E.say(null, L('伊爾賽加入了隊伍！', 'Ilse joined the party!'));
  E.heal();
  await E.say('歐文', L('聽著！灰不是從天上來的，是從北邊的地底湧出來的。那裡有東西在「吃」灰化者的灰——然後吐出更多的灰。', "Listen! The ash isn't falling from the sky; it's welling up from under the ground to the north. Something there is eating the ash of the Ashened, and breathing out more."));
  await E.say('歐文', L('一隻用灰養大的龍。只要牠還活著，灰就會一直擴散。', 'A dragon grown fat on ash. As long as it lives, the ash keeps spreading.'));
  await E.say('瑟拉', L('……那還等什麼。我還有帳要跟那些灰算。', "...Then what are we waiting for? I've got a score to settle with that ash."));
  S.flags.c8_sela = true;
  E.music('rage');
  await E.say(null, L('（灰燼巢在村子北邊。）', '(The Ash Nest lies north of the village.)'));
});
def('c8_wyrm', async (E) => {
  if (S.flags.c8_done) return;
  E.music(null);
  await E.say(null, L('洞窟的底部，一座灰燼堆成的山動了起來。', 'At the bottom of the hollow, a mountain of ash begins to move.'));
  E.shake(16); E.sfx('boom');
  await E.say(null, L('那是一條巨龍。牠的鱗片是千百個灰化者的輪廓，胸口嵌著一顆和瑟蘭德手上同樣的誓燼。', "It is a great dragon. Its scales are the outlines of hundreds of the Ashened, and in its chest is an ember like the ones in Serand's hand."));
  await E.say('伊爾賽', L('……我聽得見。牠身體裡有好多名字，全都在哭。', "...I can hear them. There are so many names inside it, all crying."));
  if (has('cade')) await E.say('凱德', L('那些是白盟處決的違誓者。……我也曾經押送過其中幾個。', "Those are the oath-breakers the Concord executed. ...I escorted some of them myself."));
  await E.say('海爾', L('那就讓他們安息。', 'Then let them rest.'));
  await E.battle('ashwyrm', { bg: 'burnt' });
  await SCRIPTS.c8_after(E);
});
def('c8_after', async (E) => {
  E.removeEnt('c8_wyrm_npc');
  E.music('reunion');
  await E.say(null, L('巨龍崩塌成一陣柔軟的灰，像嘆息一樣，散進了地底。', 'The dragon collapses into soft ash that drifts down into the earth like a sigh.'));
  await E.say('伊爾賽', L('……他們走了。很安靜地。', "...They've gone. Quietly."));
  await E.say(null, L('灰停了。可是遠方的天空，誓燼的紅光仍然在燒。', 'The ash has stopped. But far off, the red light of the embers still burns in the sky.'));
  S.flags.c8_done = true;
  S.flags.wren = true;
  S.flags.c9_open = true;
  E.setShip('world', 19, 28);
  await E.warp('world', 18, 27, 'd');
  E.music('airship');
  await E.say(null, L('避風村外的麥田上，停著一艘熟悉的飛空艇。船身包上了一層暗紅色的金屬。', 'In the wheat outside Haven sits a familiar airship. Its hull has been plated in dark red metal.'));
  await E.say('朵琳', L('看到了嗎？鷦鷯號二號。我把礦坑裡撿來的誓燼合金熔了，整個包在船身上。', "See it? The Wren II. I melted down the ember alloy we hauled out of the mines and plated the whole hull."));
  await E.say('朵琳', L('火星燒不穿它。這次，我們可以飛了。', "The embers can't burn through it. This time, we fly."));
  await E.say('歐文', L('瑟蘭德一定在東方的誓火山。所有的誓印都被帶到那裡，那座火山就是他的熔爐。', 'Serand must be at the Oathfire Forge in the east. Every oath-seal went there. That volcano is his forge.'));
  if (has('cade')) await E.say('凱德', L('火山口的灰太厚，徒步上不去。從空中降落到火山腳的灰燼地上。', "The ash at the crater is too thick to climb through. Land on the cinder fields at its foot."));
  await E.say('瑟拉', L('……走吧。趁我還記得所有人的名字。', "...Let's go. While I still remember everyone's name."));
  await E.say(null, L('（搭乘鷦鷯號，飛往東方的誓火山。踩上飛空艇就能登船，按 Z 降落。）', '(Take the Wren to the Oathfire Forge in the east. Step onto the airship to board; press Z to land.)'));
});

// =====================================================================================
// chapter 9: the Oathfire Forge
// =====================================================================================
def('c9_begin', async (E) => {
  await chapter(E, 9, '誓火山', 'The Oathfire Forge');
  E.music('villain');
  await E.say(null, L('誓火山。山腰上流淌著岩漿，空氣燙得像在燃燒。', 'The Oathfire Forge. Lava runs down its flanks, and the air burns to breathe.'));
  await E.say(null, L('火山口的上空，懸著一個巨大的、尚未成形的紅色球體。無數條紅光從奧倫的四面八方飛來，被它吸了進去。', 'Above the crater hangs a vast red sphere, not yet whole. Countless threads of red light stream in from every corner of Auren, and it drinks them in.'));
  await E.say('歐文', L('那就是……審月。每一個誓言，都在變成它的一部分。', "That's... the Judging Moon. Every oath ever sworn, becoming part of it."));
  if (has('sela')) await E.say('瑟拉', L('我的手在往那邊拉。……它想把我的誓言也拿走。', "My hand is pulling toward it. ...It wants my oath too."));
  if (has('tal')) await E.say('塔爾', L('燼月墜落時，我師父說過：碎片會找回彼此。原來找它們的，是人。', 'When the Ember fell, my master said the pieces would find each other again. It was people who went looking for them.'));
  await E.say('海爾', L('上去。在它成形之前。', 'Up. Before it is finished.'));
  S.flags.c9 = true;
});
def('c9_serand', async (E) => {
  if (S.flags.c9_done) return;
  E.music(null);
  await E.say(null, L('熔爐的中心，一座巨大的鐵砧旁，站著一個穿白袍的男人。他的身邊，懸浮著成千上萬枚小小的誓印，像一群發光的蜂。', 'At the heart of the forge, beside a great anvil, stands a man in white. Thousands upon thousands of little oath-seals hang in the air round him like a swarm of glowing bees.'));
  await E.say('瑟蘭德', L('你們來了。曙光騎士海爾。……還有白帆港的小偷。', 'You came. Hale, the Dawn Knight. ...And the little thief of Whitesail.'));
  await E.say('瑟拉', L('把托比的誓印還來。把所有人的都還來。', "Give Toby's seal back. Give everyone's back."));
  await E.say('瑟蘭德', L('還？這些從來就不屬於你們。它們屬於「約定」本身。', 'Back? These were never yours. They belong to the promise itself.'));
  E.music('villain');
  await E.say('瑟蘭德', L('我出生在一個叫艾爾文的小國。三十年前，鄰國和我們簽下了和約，在神殿前發了誓。', 'I was born in a small country called Elwen. Thirty years ago our neighbours signed a peace with us, and swore it before the temple.'));
  await E.say('瑟蘭德', L('一個月後，他們的軍隊燒了我的村子。我的父母、我的妹妹……誓言只是一張紙。', 'A month later their army burned my village. My father, my mother, my sister... An oath was only paper.'));
  await E.say('瑟蘭德', L('於是我明白了：人不會自己守住約定。只有恐懼可以。燼月掉下來的那一夜，我看見了答案。', 'So I understood: people do not keep their word on their own. Only fear makes them. The night the Ember fell, I saw the answer.'));
  await E.say('瑟蘭德', L('審月升起之後，世上每一個人的每一句承諾，都會被它審判。從此再也沒有背叛。再也沒有燒毀的村子。', 'When the Judging Moon rises, every promise of every person in the world will be judged by it. No more betrayal. No more burned villages.'));
  await E.say('海爾', L('……我燒過一個村子。不是因為我背叛了誓言，是因為我守住了它。', "...I burned a village once. Not because I broke an oath. Because I kept one."));
  await E.say('海爾', L('瑟蘭德，靠恐懼守住的誓言，只會讓人去做最可怕的事，然後說「我別無選擇」。', 'Serand, an oath kept by fear only lets people do the worst things, and then say they had no choice.'));
  if (has('cade')) await E.say('凱德', L('我照著騎士之誓，押送過無數的人。每一次我都告訴自己，那是誓言要我做的。……那是謊話。', 'By the Knight\'s Oath I escorted more people than I can count. Every time I told myself the oath made me. ...That was a lie.'));
  if (has('rowan')) await E.say('蘿溫', L('哥哥回來，不是因為誓言。是因為他自己想回來。', "My brother came back. Not because of an oath. Because he wanted to."));
  await E.say('瑟拉', L('我答應托比要回去。沒有任何東西逼我。……被恐懼守住的，不叫約定，叫鎖鏈。', "I promised Toby I'd come back. Nothing makes me. ...What fear holds together isn't a promise. It's a chain."));
  await E.say('瑟蘭德', L('……說得很好聽。那就用你們的力量證明吧。證明沒有恐懼，人也能守住約定。', '...Prettily said. Then prove it with your strength. Prove that people can keep their word without fear.'));
  await E.battle('serand', { bg: 'forge' });
  await SCRIPTS.c9_after(E);
});
def('c9_after', async (E) => {
  E.removeEnt('c9_serand_npc');
  E.music(null);
  await E.say(null, L('瑟蘭德跪倒在鐵砧旁。白袍的下擺，正慢慢變成灰色。', 'Serand falls to his knees by the anvil. The hem of his white robe is slowly turning grey.'));
  await E.say('瑟蘭德', L('……原來如此。我也對自己發過誓：「絕不輸給背叛者。」', '...So that is how it ends. I swore an oath to myself, too: "I will never lose to the faithless."'));
  E.shake(30); E.sfx('boom');
  await E.flash('#f83800', 14);
  await E.say(null, L('整座火山劇烈地震動起來。懸浮的誓印一齊飛向火山口——飛向那個紅色的球體。', 'The whole volcano shudders. The floating seals fly as one up the crater, toward the red sphere.'));
  await E.say('瑟蘭德', L('太遲了。審月已經鍛造完成。就算我死了，它也會升起，去審判每一個人。', 'Too late. The Judging Moon is forged. Even with me dead, it will rise and judge everyone.'));
  await E.say('瑟蘭德', L('……去吧。證明給我看。如果你們能做到……就替我，去看看沒有恐懼的約定，是什麼樣子。', "...Go. Prove it to me. If you can... then for me, go and see what a promise without fear looks like."));
  await E.say(null, L('瑟蘭德化成了灰。在灰燼散開之前，他的嘴角，好像有一點點在笑。', 'Serand turns to ash. Before the ash drifts apart, the corner of his mouth seems, just a little, to smile.'));
  if (has('ilse')) await E.say('伊爾賽', L('……瑟蘭德。艾爾文的瑟蘭德。我會記住你的名字。', '...Serand. Serand of Elwen. I will remember your name.'));
  E.music('rage');
  await E.say(null, L('火山口傳來轟然巨響。紅色的月亮掙脫了熔爐，緩緩升上天空，停在誓火之海的正上方。', 'A roar shakes the crater. The red moon tears free of the forge, rises slowly into the sky, and comes to rest above the Oathfire Sea.'));
  await E.say('朵琳', L('……好，我懂了。要打月亮，就需要一個打得到月亮的東西。', "...Right. I get it. To hit a moon, you need something that can hit a moon."));
  await E.say('朵琳', L('給我一晚。我老爸留下的設計圖裡，有一個叫「星爆」的東西。一直沒人敢做。', "Give me one night. There's a thing in Dad's old plans called Starburst. Nobody ever dared build it."));
  S.flags.p2_wind = true;
  if (has('dorrin')) await E.say(null, L('朵琳的機關裡多了「星爆」！', 'Dorrin added Starburst to her gadgets!'));
  await E.say('海爾', L('審月。……這是最後一次了。', 'The Judging Moon. ...This is the last time.'));
  S.flags.c9_done = true;
  await E.warp('world', 69, 25, 'd');
  await E.say(null, L('（審月懸在誓火之海的上空。準備好之後，搭乘鷦鷯號飛向它。）', '(The Judging Moon hangs above the Oathfire Sea. When you are ready, take the Wren up to it.)'));
});
