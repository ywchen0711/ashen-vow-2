// Chapters 6 and 7: Coral Song (Coral Village and the sunken temple) and Lumenhold (the cathedral and the Oath Archive).
import { L } from './i18n.js';
import { S } from './party.js';
import { SCRIPTS, def, has, inn, shopTalk, smithTalk, chapter } from './scriptkit.js';
import { NAMES } from './i18n.js';

Object.assign(NAMES, { 誓約騎士: 'Oath Knight', 深海之眼: 'The Deep Eye', 灰化水手長: 'The Ashened Bosun' });

// =====================================================================================
// chapter 6: Coral Song
// =====================================================================================
// the arrival: the Cindergate ferry calls c6_arrive; the pier's trigger runs c6_begin if the party came another way
def('c6_arrive', async (E) => { if (!S.flags.c6_begin) await SCRIPTS.c6_begin(E); });
def('c6_begin', async (E) => {
  S.flags.c6_begin = true; S.flags.c6_open = true;
  await chapter(E, 6, '珊瑚之歌', 'Coral Song');
  E.music('waltz');
  await E.say(null, L('礦工們的駁船順著峽谷的河流出了海，在一座長滿珊瑚的小島靠岸。\n島上的人赤著腳，手掌乾乾淨淨——沒有誓燼。', "The miners' barge rode the canyon river out to sea and put in at a little island grown over with coral.\nThe islanders go barefoot, and their palms are bare: no embers."));
  if (has('owen')) await E.say('歐文', L('沒有誓燼！你們看到了嗎？他們的手！這座島竟然還沒被白盟「宣誓」過！', 'No embers! Do you see? Their hands! The Concord has never sworn this island!'));
  if (has('tal')) await E.say('塔爾', L('海風很乾淨。這裡沒有灰的味道。', 'The sea wind is clean. There is no smell of ash here.'));
  E.sfx('door');
  await E.say(null, L('碼頭那邊傳來熟悉的汽笛聲。一艘船身漆著紅隼紋章的小船，正慢慢靠岸。', 'A familiar whistle sounds from the pier. A small ship with the Kestrel crest on its hull is easing in.'));
  await E.say('瑟拉', L('……海燕號？那是朵琳的船！她真的趕回來了。', "...The Petrel? That's Dorrin's ship! She really made it back."));
  const dorrin = has('dorrin') ? null : E.spawn({ type: 'npc', id: 'c6_dorrin', sprite: 'scout5', x: 12, y: 19, dir: 'u' });
  const miel = E.spawn({ type: 'npc', id: 'c6_miel', sprite: 'devout1', x: 13, y: 19, dir: 'u' });
  const nyra = E.spawn({ type: 'npc', id: 'c6_nyra', sprite: 'bard7', x: 14, y: 19, dir: 'u' });
  await E.say('朵琳', L('喲。說好在珊瑚島碰頭，一天都沒遲到吧？……順路撿了兩個人回來。', "Yo. We said we'd meet at the coral island, and I'm not a day late, am I? ...Picked up two passengers on the way."));
  await E.say('蜜兒', L('海爾隊長！……還有大家。太好了，你們都平安。', "Captain Hale! ...And everyone. Thank goodness, you're all safe."));
  await E.say('奈菈', L('朵琳衝進荊棘村，只說了三句話。「南方。誓燼。上船。」……然後就把我們塞進了船艙。', 'Dorrin burst into Thornby and said three things. "South. Embers. Get on." ...Then she stuffed us into the hold.'));
  await E.say('朵琳', L('有聽懂就好。', 'You understood, didn\'t you?'));
  await E.say('海爾', L('朵琳，蜜兒，奈菈。謝謝妳們。', 'Dorrin. Miel. Nyra. Thank you.'));
  await E.say('蜜兒', L('這位就是朵琳說的……瑟拉小姐？讓我看看妳的手。', 'And this is... Miss Sela, the one Dorrin told us about? Let me see your hand.'));
  await E.say(null, L('瑟拉遲疑了一下，捲起了袖子。灰色已經爬過了手腕，一路爬到了手肘。皮膚像燒過的紙一樣，一碰就會碎。', "Sela hesitates, then rolls up her sleeve. The grey has climbed past her wrist, all the way up to the elbow. The skin is like burnt paper, as if it would flake at a touch."));
  await E.say('瑟拉', L('……在峽谷的時候，還只到手腕。', '...In the canyon it was only past my wrist.'));
  E.sfx('heal'); await E.flash('#a0f0c0', 8);
  await E.say('蜜兒', L('……治癒之光沒有反應。這不是傷，也不是詛咒。這是——', "...The healing light finds nothing to mend. This isn't a wound, and it isn't a curse. It's—"));
  await E.say('瑟拉', L('誓言。我知道。', 'An oath. I know.'));
  await E.say('瑟拉', L('……我沒事。真的。只是有時候半夜醒來，會想看看自己還剩下多少。', "...I'm fine. Really. It's just, some nights I wake up and check how much of me is left."));
  await E.say('奈菈', L('那就不要一個人看。叫醒我們。', "Then don't check alone. Wake us."));
  if (dorrin) E.removeEnt(dorrin);
  E.removeEnt(miel); E.removeEnt(nyra);
  if (!has('dorrin')) E.join('dorrin');
  E.join('miel'); E.join('nyra');
  E.sfx('comrade');
  await E.say(null, L('朵琳回到了隊伍！蜜兒和奈菈加入了隊伍！\n（隊伍最多五人上場，其餘的同伴可以在選單的「隊伍」裡替換。）', 'Dorrin is back! Miel and Nyra joined the party!\n(Five can fight at once; swap friends in and out under Party in the menu.)'));
  await E.say('村民', L('外地人，巫女大人想見你們。她說，海告訴她你們會來。', 'Strangers, the priestess wishes to see you. She says the sea told her you would come.'));
});
def('cv_priestess', async (E) => {
  if (!S.flags.c6_begin) { await E.say('珊瑚巫女', L('海的聲音今天很吵。……有誰要來了。', 'The sea is loud today. ...Someone is coming.')); return; }
  if (!S.flags.c6_temple) {
    await E.say('珊瑚巫女', L('我等你們很久了。手上沒有火的人，和手上的火裂開的孩子。', 'I have waited long for you. People with no fire in their hands, and a child whose fire has cracked.'));
    await E.say('珊瑚巫女', L('這座島的祖先跟大海約好了：我們不向任何人發誓，大海就保護我們。所以白盟的船，始終找不到這座島。', 'The ancestors of this island made a promise with the sea: we swear to no one, and the sea keeps us. So the Concord\'s ships have never found us.'));
    await E.say('珊瑚巫女', L('可是最近，海變了。燼月的碎片沉進了東邊的淺海，那裡有一座古老的神殿——裡面有一面「潮鏡」，能照出被隱藏的真相。', 'But the sea has changed. Splinters of the Ember sank into the eastern shallows, where an old temple lies. In it is the Tide Mirror, which shows what has been hidden.'));
    await E.say('珊瑚巫女', L('白盟在那裡放了一隻「眼睛」，守著潮鏡，不讓任何人看。', 'The Concord has set an Eye there to guard the Mirror, so that no one may look.'));
    if (has('owen')) await E.say('歐文', L('一面能照出真相的鏡子……！如果誓燼和封印之間的關係能被看見——', 'A mirror that shows the truth...! If we could see how the embers and the seals are bound—'));
    await E.say('瑟拉', L('……也許能看見托比在哪裡。', '...Maybe we could see where Toby is.'));
    await E.say('珊瑚巫女', L('船夫會送你們過去。去吧。海會看著你們。', 'The boatman will take you there. Go. The sea will watch over you.'));
    S.flags.c6_temple = true;
    return;
  }
  if (!S.flags.c6_done) { await E.say('珊瑚巫女', L('潮鏡在神殿最深處。那隻眼睛不喜歡光，也不喜歡雷。', 'The Mirror lies at the temple\'s heart. The Eye dislikes light, and lightning more.')); return; }
  await E.say('珊瑚巫女', L('鏡子給你們看見的，是很重的東西。……可是看見了，就不能假裝沒看見。去白光之都吧。', 'What the Mirror showed you is heavy. ...But once seen, it cannot be unseen. Go to Lumenhold.'));
});
def('cv_shop', shopTalk('coral3', () => L('貝殼不收喔，我們收金幣！……呃，白盟的金幣也行。', "No shells, coins only! ...Er, Concord coin is fine too."), '商人'));
def('cv_inn', inn(80));
def('cv_child', async (E) => {
  await E.say('小孩', L('你們手上有沒有那個紅紅的石頭？媽媽說，手上有石頭的人不可以說「不」。', 'Do you have one of those red stones in your hand? Mum says people with stones in their hands aren\'t allowed to say no.'));
  if (has('sela')) await E.say('瑟拉', L('……你媽媽說得對。所以你要好好保護你的手，知道嗎？', '...Your mum\'s right. So look after your hands, all right?'));
});
def('cv_diver', async (E) => {
  await E.say('村民', L('我是潛水採珍珠的。這陣子，海底有一隻好大的眼睛，一直盯著神殿的方向。我都不敢靠近了。', "I dive for pearls. Lately there's a huge eye on the sea floor, staring toward the temple. I don't dare go near."));
  if (S.flags.c6_done) await E.say('村民', L('眼睛不見了！謝謝你們，今天我撈到三顆大珍珠！', "The eye's gone! Thank you. I brought up three big pearls today!"));
});
def('cv_elder', async (E) => {
  await E.say('老人', L('五十年前，白盟的人來過一次。他們拿著誓燼，說只要發誓，島上就會有學校、有醫生。', 'Fifty years ago the Concord came once. They held out embers and said: swear, and the island would have a school and a doctor.'));
  await E.say('老人', L('我們的巫女問他們：「如果我們不想要了，可以反悔嗎？」他們沒有回答。所以我們拒絕了。', '"If we stop wanting it," our priestess asked them, "may we change our minds?" They gave no answer. So we refused.'));
  await E.say('老人', L('一個不能反悔的約定，就不叫約定了。', 'A promise you can never take back is no promise at all.'));
});
def('cv_weaver', async (E) => {
  await E.say('村民', L('我在織漁網。每一個結都要打兩次，一次給大海，一次給回家的人。', 'I\'m weaving a net. Every knot is tied twice: once for the sea, once for whoever comes home.'));
  if (has('miel')) await E.say('蜜兒', L('……文湖的修女們，以前也這樣替旅人祈禱。', '...The sisters of Wenmere used to pray for travellers like that.'));
});
// the ferry: to Cindergate, the temple, and (once the Mirror has spoken) Lumenhold
def('cv_boatman', async (E) => {
  const opts = [{ id: 'cg', label: L('紅燼門', 'Cindergate') }];
  if (S.flags.c6_temple) opts.push({ id: 'temple', label: L('沉沒神殿', 'The Sunken Temple') });
  if (S.flags.c7_open) opts.push({ id: 'lh', label: L('白光之都的港口', "Lumenhold's harbour") });
  opts.push({ id: 'no', label: L('不用了', 'Not now') });
  const r = await E.ask('船夫', L('要去哪裡？海今天很溫柔。', 'Where to? The sea is gentle today.'), opts.map((o) => o.label));
  const o = opts[r];
  if (!o || o.id === 'no') return;
  E.sfx('door');
  if (o.id === 'cg') await E.warp('cindergate', 15, 21, 'u');
  if (o.id === 'temple') await E.warp('temple1', 12, 20, 'u');
  if (o.id === 'lh') {
    await E.warp('lumenhold', 4, 21, 'r');
    if (!S.flags.c7_begin) await SCRIPTS.c7_begin(E);
  }
});
// the sunken temple
def('c6_altar', async (E) => {
  await E.say(null, L('祭壇上刻著一條盤起來的龍，龍的眼睛是兩顆藍色的珍珠。', 'A coiled dragon is carved on the altar. Its eyes are two blue pearls.'));
  if (!has('nyra')) return;
  await E.say('奈菈', L('……潮龍。文湖的潮龍。牠在這裡。', '...The Tidewyrm. Wenmere\'s Tidewyrm. It\'s here.'));
  await E.say('奈菈', L('三年前牠回到了大海裡，我以為再也見不到牠了。原來牠一直在南方的海裡，守著這些碎片，不讓它們燒起來。', 'Three years ago it went back into the sea, and I thought I\'d never see it again. All this time it has been in the southern sea, holding the splinters down so they cannot burn.'));
  E.sfx('warp'); await E.flash('#3cbcfc', 12); E.shake(10);
  await E.say('？？？', L('……荊棘村的孩子。妳長高了。', '...Child of Thornby. You have grown.'));
  await E.say('奈菈', L('借我你的力量。我答應你，等這一切結束，我會讓南方的海重新變藍。', 'Lend me your strength. I promise you: when this is over, I will make the southern sea blue again.'));
  await E.say('？？？', L('那是妳自己選的約定。……好。', 'That is a promise of your own choosing. ...Then yes.'));
  if (!S.calls.includes('tide')) S.calls.push('tide');
  E.sfx('fanfare');
  await E.say(null, L('奈菈能召喚「潮龍」了！', 'Nyra can call the Tidewyrm again!'));
});
def('c6_eye', async (E) => {
  E.music(null);
  await E.say(null, L('大廳的盡頭是一池靜止的水。水面像鏡子一樣，映不出任何東西。', 'At the end of the hall lies a still pool. Its surface is like a mirror, yet it reflects nothing.'));
  E.shake(12); E.sfx('boom');
  await E.say(null, L('水底睜開了一隻巨大的眼睛。', 'Beneath the water, a huge eye opens.'));
  await E.say('深海之眼', L('……未宣誓者。誓約者大人禁止任何人照見真相。', '...Unsworn. The Oathwright forbids any to look upon the truth.'));
  if (has('owen')) await E.say('歐文', L('會說話！而且是白盟的口氣！牠的體內一定也被放了誓燼——小心，牠的眼神能讓人停住！', "It talks! And like the Concord, too! There must be an ember in it as well. Careful, its gaze can freeze you!"));
  await E.battle('deepeye', { bg: 'coral' });
  S.flags.c6_eye = true;
  E.removeEnt('c6_eye_ent');
  await SCRIPTS.c6_vision(E);
});
def('c6_vision', async (E) => {
  E.music('deities');
  await E.say(null, L('眼睛碎成了一片片珊瑚。水面慢慢亮了起來，映出一幅畫面——', 'The eye breaks apart into flakes of coral. Slowly the pool brightens, and a picture rises in it—'));
  await E.flash('#f83800', 14);
  await E.say(null, L('一座火山。山腹裡有一座巨大的熔爐，無數的紅色碎片像河一樣流進爐中。', 'A volcano. In its belly a vast forge, and countless red splinters pouring into it like a river.'));
  await E.say(null, L('一個穿著白袍的男人站在爐前。他的聲音冷靜而溫柔。', 'A man in white robes stands before the forge. His voice is calm and gentle.'));
  await E.say('瑟蘭德', L('「人會遺忘、會背叛、會說謊。所以需要一個永不閉上的眼睛。一顆會審判的月亮。」', '"People forget. They betray, they lie. So there must be an eye that never closes. A moon that judges."'));
  await E.say('瑟蘭德', L('「當審月升起，世上所有的誓言都會被它照看。不只是奧倫——連北方也一樣。」', '"When the Judging Moon rises, every oath in the world will lie under its light. Not only Auren. The north as well."'));
  if (has('owen')) await E.say('歐文', L('把所有的誓燼……熔成一顆新的月亮？那瑟拉的誓燼、所有人的誓燼都會被拉過去——', 'Melt every ember... into a new moon? Then Sela\'s ember, everyone\'s ember, would be pulled into it—'));
  await E.say('海爾', L('燼月又要升起來了。', 'The Ember is going to rise again.'));
  await E.flash('#ffffff', 10);
  await E.say(null, L('畫面一轉。白色的書庫裡，一排排架子上放著發光的水晶。角落裡，一個瘦小的男孩靠著牆坐著，身體一半已經是灰色的。', "The picture changes. A white archive, rows of shelves of glowing crystal. In a corner a thin little boy sits against the wall, half of him already grey."));
  await E.say('瑟拉', L('托比！', 'Toby!'));
  await E.say('瑟拉', L('……托比，托比，你聽得到嗎！我在這裡——', "...Toby, Toby, can you hear me! I'm here—"));
  await E.say(null, L('水面晃了一下，畫面消失了。', 'The water ripples, and the picture is gone.'));
  await E.say('瑟拉', L('……那是白光之都的誓約書庫。我送過信，我知道那個地方。', "...That's the Oath Archive in Lumenhold. I carried letters there. I know the place."));
  await E.say('瑟拉', L('他還活著。……還活著。', "He's alive. ...He's still alive."));
  await E.say('海爾', L('那我們就去白光之都。', 'Then we go to Lumenhold.'));
  if (has('nyra')) await E.say('奈菈', L('這次換我們去敲他們的門。', "This time we're the ones knocking on their door."));
  S.flags.c6_done = true; S.flags.c7_open = true;
  await E.say(null, L('（回到珊瑚村，請船夫送你們去白光之都的港口。）', '(Back in Coral Village, ask the boatman to take you to Lumenhold\'s harbour.)'));
  await E.warp('coralvillage', 13, 17, 'u');
});
def('c6_mirror', async (E) => {
  if (!S.flags.c6_eye) { await E.say(null, L('水底有什麼東西在看著你。', 'Something is watching you from under the water.')); return; }
  await E.say(null, L('潮鏡靜靜地映著天花板上的珊瑚。剛才看見的畫面，已經不會再出現了。', 'The Tide Mirror quietly reflects the coral on the ceiling. The pictures it showed will not come again.'));
});

// =====================================================================================
// chapter 7: Lumenhold
// =====================================================================================
def('c7_begin', async (E) => {
  S.flags.c7_begin = true;
  await chapter(E, 7, '白光之都', 'Lumenhold');
  E.music('empire');
  await E.say(null, L('白光之都——白盟的都城。\n整座城都是白色的大理石，乾淨得連一粒灰塵都沒有。廣場上卻站著一排排灰色的人像。', "Lumenhold, the Concord's capital.\nThe whole city is white marble, so clean there isn't a grain of dust. Yet rows of grey figures stand in its squares."));
  await E.say('瑟拉', L('那些都是「示眾」用的。違背誓言的人，會被放在廣場上，讓大家看著他們變成灰。', "They're put on show. Oath-breakers get set up in the square, so everyone can watch them turn to ash."));
  if (has('rowan')) await E.say('蘿溫', L('……我哥就是在這種地方宣誓的。他說，站在這裡的時候，他覺得自己終於成了「正確的人」。', "...This is the kind of place my brother swore his oath. He said that standing here, he finally felt like the right kind of person."));
  await E.say('瑟拉', L('誓約書庫在大聖堂的地下。可是大聖堂門口有誓約騎士守著，我們這麼多人，一定會被認出來。', "The Oath Archive is under the cathedral. But Oath Knights guard its door, and there's too many of us not to be recognised."));
  await E.say('海爾', L('先在城裡看看。也許有別的路。', "Let's look around the city first. There may be another way."));
});
def('c7_brin', async (E) => {
  E.music(null);
  E.sfx('boom'); E.shake(10);
  await E.say(null, L('港口那邊傳來震耳的號角聲。一面面金色的旗子從海上升了起來——', 'A blaring horn sounds from the harbour. Banners of gold rise from the sea, one after another—'));
  await E.say('白盟衛兵', L('北方的船！有武裝的船隊！所有誓約騎士，到港口集合！', 'Ships from the north! An armed fleet! All Oath Knights to the harbour!'));
  E.removeEnt('lh_gateguard');
  const brin = E.spawn({ type: 'npc', id: 'c7_brin_ent', sprite: 'soldier3', x: 16, y: 15, dir: 'u' });
  E.music('rebels');
  await E.say('？？？', L('海——爾——！', 'Ha—le—!'));
  await E.say('布琳', L('你這個人！出門辦個案子，一去就是幾個月，連封信都不寄回瓦恩！', 'You! Off on one errand and gone for months, without so much as a letter back to Varn!'));
  await E.say('海爾', L('布琳？妳怎麼——', 'Brin? How did you—'));
  await E.say('布琳', L('朵琳的學徒跑來瓦恩，說你們在南方被整個國家追著跑。國王二話不說，就讓我帶曙衛隊的船來了。', "Dorrin's apprentices came running to Varn saying a whole nation was chasing you across the south. The King didn't say a word. He just sent me with the Dawnguard's ships."));
  await E.say('布琳', L('港口那邊我的人會負責鬧，鬧得越大越好。誓約騎士現在全都在往那裡跑。大聖堂的門，現在空了。', "My people will make a racket at the harbour, the louder the better. Every Oath Knight is running that way now. The cathedral door is empty."));
  if (has('dorrin')) await E.say('朵琳', L('布琳，妳的「鬧」通常是指把整個港口拆掉吧。', 'Brin, your "racket" usually means tearing the whole harbour down.'));
  await E.say('布琳', L('那就要看他們的港口有多堅固了。……那杯酒，海爾，你還欠我。', "Depends how sturdy their harbour is. ...You still owe me that drink, Hale."));
  E.removeEnt(brin);
  E.join('brin');
  S.flags.p2_brin = true;
  E.sfx('comrade');
  await E.say(null, L('布琳加入了隊伍！', 'Brin joined the party!'));
});
// the city's people
def('lh_gateguard', async (E) => {
  await E.say('誓約騎士', L('大聖堂今日不對外開放。沒有誓燼的人，連台階都不許踏上。', 'The cathedral is closed today. Those without an ember may not set foot on the steps.'));
});
def('lh_priest', async (E) => {
  await E.say('白盟祭司', L('旅人，你的手上沒有誓燼？那你一定很不安吧。沒有誓言的人，就像沒有錨的船。', 'Traveller, no ember in your hand? You must be so uneasy. A person without an oath is a ship without an anchor.'));
  await E.say('海爾', L('錨也能讓一艘船沉下去。', 'An anchor can sink a ship too.'));
});
def('lh_mother', async (E) => {
  await E.say('村民', L('我女兒今年七歲，下個月就要在大聖堂宣誓了。她每天晚上都在背誓詞……', "My daughter is seven. Next month she swears her oath at the cathedral. Every night she practises the words..."));
  await E.say('村民', L('……她背錯一個字就會哭。我也不知道該怎麼安慰她。', "...She cries whenever she gets a word wrong. I don't know how to comfort her."));
  if (S.flags.c7_done) await E.say('村民', L('聽說書庫裡的封印全被帶走了……我女兒的宣誓，也延期了。不知道為什麼，我鬆了一口氣。', "They say every seal in the Archive was carried off... My daughter's swearing has been put off. I don't know why, but I feel relieved."));
});
def('lh_knight', async (E) => {
  if (S.flags.c7_brin && !S.flags.c7_done) { await E.say('誓約騎士', L('港口！港口出事了！讓開！', 'The harbour! Something\'s happened at the harbour! Out of the way!')); return; }
  await E.say('誓約騎士', L('我發誓守護這座城，至死方休。……你們看起來很可疑，但我現在不能離開崗位。', 'I have sworn to guard this city until death. ...You look suspicious, but I cannot leave my post.'));
});
def('lh_scribe', async (E) => {
  await E.say('學者', L('我是書庫的抄寫員。每一份誓言都要抄兩份：一份交給大聖堂，一份封進水晶裡，就是「封印」。', "I'm a copyist for the Archive. Every oath is copied twice: once for the cathedral, once sealed into a crystal. That's the oath-seal."));
  await E.say('學者', L('封印碎了，誓燼就會安靜下來……不，不，我什麼也沒說。', "If the seal breaks, the ember goes quiet... No, no, I didn't say anything."));
  if (has('owen')) await E.say('歐文', L('果然！我的理論是對的！', 'I knew it! My theory was right!'));
});
def('lh_child', async (E) => {
  await E.say('小孩', L('哥哥姐姐，你們的手為什麼是空的？不會痛嗎？', "Why are your hands empty? Doesn't it hurt?"));
  await E.say('小孩', L('我的會。晚上很燙。媽媽說那是因為我有好好守約。', 'Mine does. It gets hot at night. Mum says that means I\'m keeping my promise properly.'));
});
def('lh_beggar', async (E) => {
  await E.say('老人', L('我年輕時發誓永遠不離開工坊。後來工坊倒了，我只好坐在這裡。', 'When I was young I swore never to leave my workshop. Then the workshop failed, and so I sit here.'));
  await E.say('老人', L('誓燼不燒我，因為我沒「離開」——工坊就在我屁股底下，只是它現在是一條街。', "My ember doesn't burn, because I never 'left'. The workshop is right under me. It's just a street now."));
});
def('lh_statue', async (E) => {
  await E.say(null, L('示眾的灰色人像。腳邊的牌子寫著：「此人違背了服從之誓。」', 'A grey figure set out on show. The plaque at its feet reads: "This one broke the Oath of Obedience."'));
  if (has('sela')) await E.say('瑟拉', L('……他以前是送麵包的。每天早上都會多給我一個。', '...He used to deliver bread. Every morning he\'d give me an extra roll.'));
});
def('lh_shop', shopTalk('lumen3', () => L('歡迎光臨白光商會！本店所有商品均經過誓約保證，絕無欺騙。', 'Welcome to the House of Light! Every item is guaranteed by oath. No deceit, ever.'), '商人'));
def('lh_smith', smithTalk(() => L('外地人？……白盟的騎士都跑去港口了，趁現在，我幫你們精煉吧。', "Outsiders? ...The Concord's knights have all run to the harbour. While they're gone, I'll refine for you.")));
def('lh_inn', inn(140));
def('lh_boatman', async (E) => {
  const r = await E.ask('船夫', L('要回珊瑚村嗎？', 'Back to Coral Village?'), [L('出發', 'Go'), L('不用了', 'Not now')]);
  if (r !== 0) return;
  E.sfx('door');
  await E.warp('coralvillage', 13, 19, 'u');
});
def('lh_toby', async (E) => {
  await E.say('托比', L('姐姐說，等手上的灰都消失了，要帶我去北方看雪。……雪是什麼顏色的？', "Sis says when the grey's all gone from her hand, she'll take me north to see snow. ...What colour is snow?"));
  await E.say('海爾', L('白色的。可是跟這座城的白不一樣。是會融化的那種白。', "White. But not the white of this city. The kind of white that melts."));
});
// the cathedral
def('ca_pilgrim', async (E) => {
  await E.say('村民', L('我每天都來這裡祈禱，祈禱我的誓燼不要燒起來。……祈禱的對象，好像也是讓它燒起來的人。', "I come here every day to pray that my ember won't burn. ...And the one I pray to seems to be the one who makes it burn."));
});
def('ca_priest', async (E) => {
  if (S.flags.c7_hale) { await E.say('白盟祭司', L('……你們……你們褻瀆了聖堂！', '...You... you have defiled the cathedral!')); return; }
  await E.say('白盟祭司', L('來到祭壇前的人，都要在誓燼前重新宣誓。', 'All who come before the altar must swear again before the ember.'));
});
def('c7_hale', async (E) => {
  E.music(null);
  await E.say(null, L('祭壇上放著一顆巨大的誓燼，像一顆跳動的心臟。一位老祭司擋在前面。', 'On the altar lies a huge ember, beating like a heart. An old priest stands before it.'));
  await E.say('白盟祭司', L('北方的騎士。想通過這裡，就把手放在誓燼上，發誓服從白盟。只要一句話，門就會為你打開。', 'Knight of the north. To pass, lay your hand on the ember and swear obedience to the Concord. One sentence, and the door opens for you.'));
  await E.say('瑟拉', L('海爾，別——', "Hale, don't—"));
  await E.say('海爾', L('……三年前，我也被要求說過一樣的話。「服從。」我說了，然後我燒了一座村子。', '...Three years ago I was asked to say those same words. "Obey." I said them, and then I burned a village.'));
  await E.say('海爾', L('我把那叫做忠誠，因為那樣比較輕鬆。只要服從，就不用自己做選擇，也不用自己背負。', "I called it loyalty, because that was easier. If you obey, you never have to choose. You never have to carry it yourself."));
  await E.say('海爾', L('我不會在恐懼前發誓。我只會對我自己選的事情許下承諾——然後自己背著它，走到最後。', 'I will not swear before fear. I make promises only to what I have chosen myself, and I carry them on my own back to the end.'));
  E.sfx('holy'); await E.flash('#ffffff', 14);
  await E.say(null, L('海爾胸口的曙光徽章亮了起來。那是三年前在試煉中得到的光——他曾經許下的誓約，回應了他。', "The dawn crest on Hale's breast flares. It is the light he won in his trial three years ago: the vows he once made answer him."));
  S.flags.p2_hale = true;
  E.sfx('fanfare');
  await E.say(null, L('海爾找回了「誓約」！', 'Hale\'s Vows have returned!'));
  E.shake(12); E.sfx('boom');
  await E.say('白盟祭司', L('誓燼……誓燼在發抖！它怕這個人！', 'The ember... the ember is trembling! It fears him!'));
  await E.say(null, L('祭壇向一旁滑開，露出了通往地下的階梯。老祭司慌忙逃走了。', 'The altar slides aside, baring a stair leading down. The old priest flees.'));
  await E.warp('cathedral', 9, 3, 'u');
});
// the Oath Archive
def('c7_cade', async (E) => {
  E.music(null);
  await E.say(null, L('書架之間的走廊上，站著一名高大的騎士。白色的鎧甲，手上的誓燼紅得刺眼。', 'In the aisle between the shelves stands a tall knight. White armour, the ember in his hand a piercing red.'));
  await E.say('凱德', L('……蘿溫。', '...Rowan.'));
  if (has('rowan')) {
    await E.say('蘿溫', L('哥。讓開。', 'Brother. Move.'));
    await E.say('凱德', L('我發過誓，要守護這座書庫裡的每一份誓言。妳知道我不能讓。', 'I swore to guard every oath in this Archive. You know I cannot.'));
    await E.say('蘿溫', L('你發誓的時候說的是「守護無辜的人」。不是守護一堆石頭！', 'When you swore, you said "protect the innocent." Not protect a pile of stones!'));
    await E.say('凱德', L('……在林子裡我說過了。下一次見面，我的誓言會讓我殺了你們。', '...I told you in the wood. The next time we meet, my oath will make me kill you.'));
    await E.say('蘿溫', L('那你就試試看。我的箭，可沒有發過誓要讓著你。', "Then try. My arrows never swore to go easy on you."));
  } else {
    await E.say('凱德', L('入侵者。我發誓守護這座書庫，至死方休。', 'Intruders. I have sworn to guard this Archive until death.'));
  }
  await E.battle('cade', { bg: 'marble' });
  E.music('rebels');
  await E.say(null, L('凱德單膝跪地，大劍插在地上。他沒有倒下，可是手已經舉不起劍了。', "Cade drops to one knee, his greatsword driven into the floor. He hasn't fallen, but he can no longer lift the blade."));
  await E.say('凱德', L('……為什麼不殺我。', "...Why don't you finish it."));
  await E.say('海爾', L('因為你不是我們的敵人。你只是還沒看見你守的是什麼。', "Because you aren't our enemy. You just haven't seen yet what you're guarding."));
  if (has('sela')) await E.say('瑟拉', L('書庫最裡面關著一個九歲的孩子。他叫托比。他是我弟弟。……騎士大人，你的誓言有說要守著他嗎？', "There's a nine-year-old boy shut in the back of this Archive. His name is Toby. He's my brother. ...Sir Knight, does your oath say to guard him too?"));
  await E.say('凱德', L('……孩子？書庫裡不可能有孩子。', '...A child? There can be no children in the Archive.'));
  await E.say('凱德', L('……我要親眼去看。', "...I will see it with my own eyes."));
  await E.say(null, L('凱德拔起大劍，朝書庫深處走去。', 'Cade pulls his sword free and walks on into the depths of the Archive.'));
});
def('ar_toby', async (E) => {
  await E.say(null, L('牆角坐著一個瘦小的男孩。他的半邊身體是灰色的，胸口還在微微起伏。', 'A thin little boy sits against the wall. Half of him is grey, but his chest still rises and falls, faintly.'));
});
def('c7_seals', async (E) => {
  E.music(null);
  await E.say(null, L('大廳裡擺滿了發光的水晶，每一顆裡面都封著一段誓言的聲音。低低的、數不清的聲音。', 'The hall is crowded with glowing crystals, and in each one the voice of an oath is sealed. Low, countless voices.'));
  await E.say('瑟拉', L('……托比！', '...Toby!'));
  await E.say(null, L('瑟拉衝向大廳深處的男孩。男孩慢慢抬起頭。', 'Sela runs to the boy at the back of the hall. Slowly he lifts his head.'));
  await E.say('托比', L('……姐姐？妳……妳的手……', '...Sis? Your... your hand...'));
  await E.say('瑟拉', L('沒事，姐姐沒事。你看，我回來了，我說過會回來的……', "It's fine, I'm fine. Look, I'm back. I said I'd come back..."));
  await E.say('托比', L('他們說，因為姐姐違背了誓言……所以要把我的誓言，也拿來賠……', "They said because you broke your oath... they'd take mine too, to make up for it..."));
  await E.say(null, L('腳步聲。凱德站在大廳的入口，看著那個半邊身體變成灰色的孩子。', "Footsteps. Cade stands at the hall's entrance, looking at the child half turned to ash."));
  await E.say('凱德', L('……這就是我守護的東西。', '...This is what I have been guarding.'));
  await E.say('凱德', L('我宣誓的那天，對著誓燼說的是：「我將守護無辜之人。」我一字一句都記得。', 'On the day I swore, I said to the ember: "I shall protect the innocent." I remember every word.'));
  await E.say('凱德', L('如果守著這座書庫，就要看著一個孩子變成灰……那我早就違背了誓言。', "If guarding this Archive means watching a child turn to ash... then I broke my oath long ago."));
  await E.say(null, L('凱德走到一排水晶前，找出刻著自己名字的那一顆，舉起大劍——', 'Cade goes to a row of crystals, finds the one carved with his own name, and raises his greatsword—'));
  E.sfx('boom'); await E.flash('#ffffff', 12); E.shake(14);
  await E.say(null, L('水晶碎了。凱德手上的誓燼閃了一下，然後安靜地暗了下去。', "The crystal shatters. The ember in Cade's hand flickers once, then quietly goes dark."));
  if (has('owen')) await E.say('歐文', L('暗了……誓燼暗了！封印一碎，誓燼就熄了！我的理論是對的！', "It's dark... the ember's gone dark! Break the seal and the ember dies! My theory was right!"));
  await E.say('凱德', L('……原來這麼輕。我背了七年的東西。', '...So light. The thing I carried for seven years.'));
  await E.say('蘿溫', L('哥……', 'Brother...'));
  await E.say('凱德', L('蘿溫。對不起。……我不會再為了任何人的命令舉劍了。只為了我自己選的人。', "Rowan. I'm sorry. ...I will never again raise my sword on anyone's order. Only for those I choose."));
  await E.say('瑟拉', L('……托比的封印。托比的封印在哪裡！', "...Toby's seal. Where's Toby's seal!"));
  await E.say(null, L('凱德沿著架子找出了刻著「托比」的小小水晶，交給瑟拉。瑟拉雙手發抖，把它摔在地上。', 'Cade searches along the shelves and finds the little crystal carved "Toby," and hands it to Sela. Her hands shaking, she throws it to the floor.'));
  E.sfx('boom'); await E.flash('#a0f0c0', 14);
  E.removeEnt('ar_toby');
  const toby = E.spawn({ type: 'npc', id: 'c7_toby', sprite: 'boy', x: 12, y: 17, dir: 'u' });
  await E.say(null, L('灰色從托比的身上一點一點褪去，像是雪融化了一樣。', 'The grey fades from Toby bit by bit, like snow melting.'));
  await E.say('托比', L('……姐姐。不燙了。手不燙了。', "...Sis. It doesn't burn. My hand doesn't burn any more."));
  await E.say('瑟拉', L('嗯……嗯。笨蛋。……笨蛋托比。', '...Yeah. Yeah. Idiot. ...You idiot, Toby.'));
  if (has('miel')) await E.say('蜜兒', L('……現在，治癒之光終於有用了。', '...Now, at last, the healing light can do its work.'));
  await E.say('海爾', L('瑟拉。妳的封印呢？', "Sela. Where's your seal?"));
  await E.say('瑟拉', L('……我找過了。這裡沒有我的名字。', "...I looked. My name isn't here."));
  E.join('cade');
  E.sfx('comrade');
  await E.say(null, L('凱德加入了隊伍！', 'Cade joined the party!'));
  E.removeEnt(toby);
  // Velis
  E.music('boss');
  await E.say('？？？', L('背誓者凱德。你竟然親手打碎了自己的封印。', 'Cade the Oathbreaker. You shattered your own seal with your own hand.'));
  await E.say(null, L('一名穿著銀白鎧甲的女騎士，帶著誓約騎士從階梯上走下來。', 'A woman knight in silver-white armour comes down the stair with a file of Oath Knights.'));
  await E.say('凱德', L('維莉絲團長。', 'Knight-Captain Velis.'));
  await E.say('維莉絲團長', L('瑟拉，信使瑟拉。妳在找妳的封印？誓約者大人親自保管背誓者的封印。妳的，就在他的手上。', "Sela. Courier Sela. Looking for your seal? The Oathwright keeps the seals of oath-breakers himself. Yours is in his hand."));
  await E.say('維莉絲團長', L('而你們，全都會在這裡變成灰。以誓約之名——', 'And all of you will turn to ash right here. In the name of the oath—'));
  await E.battle('velis', { bg: 'marble' });
  await SCRIPTS.c7_after(E);
});
def('c7_after', async (E) => {
  E.music(null);
  await E.say('維莉絲團長', L('……不可能。沒有誓言的人……怎麼會比我們強……', '...Impossible. How can people without oaths... be stronger than us...'));
  E.sfx('warp'); await E.flash('#ffffff', 16); E.shake(10);
  await E.say(null, L('大廳的空氣忽然變得冰冷。一個穿著白袍的男人，無聲地出現在水晶之間。', 'The air in the hall turns suddenly cold. A man in white robes appears among the crystals without a sound.'));
  await E.say('瑟蘭德', L('辛苦了，維莉絲。退下吧。', 'Well done, Velis. Stand down.'));
  await E.say('海爾', L('……你就是誓約者。', '...You are the Oathwright.'));
  await E.say('瑟蘭德', L('瑟蘭德。北方的曙光騎士，久仰。你燒過一座村子，對吧？那你應該最清楚，人心是多麼靠不住。', "Serand. The Dawn Knight of the north. I have heard of you. You burned a village, didn't you? Then you of all people know how little a human heart can be trusted."));
  await E.say('瑟蘭德', L('我只是想讓世上再也沒有被背叛的人。……這些封印，我就收下了。審月需要每一份誓言。', 'I only want a world where no one is betrayed again. ...I will take these seals. The Judging Moon needs every oath there is.'));
  E.sfx('boom'); await E.flash('#f83800', 20); E.shake(20);
  await E.say(null, L('整座大廳的水晶同時亮起，像流星一樣朝瑟蘭德湧去，消失在他的白袍裡。', "Every crystal in the hall flares at once and streams to Serand like falling stars, vanishing into his white robes."));
  await E.say('瑟拉', L('等一下！把我的封印還來——', 'Wait! Give me back my seal—'));
  await E.say('瑟蘭德', L('信使瑟拉。妳的誓燼已經裂了，妳比誰都清楚它還剩多久。來誓火山吧。在審月之下，妳會得到平靜。', "Courier Sela. Your ember is cracked; you know better than anyone how long it has left. Come to the Oathfire Forge. Under the Judging Moon, you will find peace."));
  E.sfx('warp'); await E.flash('#ffffff', 16);
  await E.say(null, L('瑟蘭德和維莉絲消失了。空蕩蕩的大廳裡，只剩下一排排空了的架子。', 'Serand and Velis are gone. In the emptied hall only rows of bare shelves remain.'));
  E.music('rebels');
  await E.say('凱德', L('誓火山在東邊的灰燼地帶。從這裡往東的大橋，平常只有騎士團能放下來。……我去放。', 'The Oathfire Forge lies in the ash fields to the east. The great bridge eastward can only be lowered by the knights. ...I\'ll lower it.'));
  await E.say('布琳', L('托比就交給曙衛隊。我讓人把他送去避風村，那裡有你們的人在。', "Leave Toby to the Dawnguard. I'll have him taken to Haven. Your people are there."));
  await E.say('瑟拉', L('……托比，聽話。姐姐很快就回來。這次是真的。', '...Toby, be good. I\'ll be back soon. For real, this time.'));
  await E.say('托比', L('姐姐每次都這樣說。……可是每次都有回來。', 'You always say that. ...But you always do come back.'));
  S.flags.c7_done = true;
  await E.say(null, L('（通往東方的大橋放下來了。）', '(The great bridge to the east has been lowered.)'));
  await E.warp('lumenhold', 15, 15, 'd');
});
