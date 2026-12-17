// NPC AI 對白：開啟後，鎮民不再只講固定台詞，而是由瀏覽器裡的語言模型 (llm.js) 依
//   - 世界設定與歷史 (bible3.js 的 WORLD)
//   - 玩家已經走過的章節 (CHAPTERS，沒到的章節一個字都不給，不會爆雷)
//   - 現在的目標 (STEPS：遊戲照劇情旗標算出來的，不是模型猜的)
//   - 這位 NPC 原本的台詞 (他知道的事、說話的樣子；在當下的劇情狀態下「試跑」他的腳本取得)
// 即時說出符合劇情與個性的話：重要提示、生活對白、劇情鋪墊、地方傳說。也可以自己打字問他。
//
// 安全原則：
//   - 只接手「純對話」的 NPC：腳本只呼叫 say/talk。商店、旅店、給道具、改劇情旗標、劇情事件……一律照原本的腳本跑。
//   - 第一次在某個劇情狀態下和他說話時，原本台詞裡的重要資訊 (人名、地名、道具名) 一定要講到；
//     模型漏掉就改回原本的台詞。
//   - 沒有 AI (關閉、不支援 WebGPU、太久沒回應) 時一律用原本的台詞。
import { SCRIPTS } from './scriptkit.js';
import { S } from './party.js';
import { L, LANG, NAMES, isEn } from './i18n.js';
import { NAMES3 } from './data3.js';
import { ITEMS } from './data.js';
import { MAPS } from './maps.js';
import { say, ask, push } from './ui.js';
import { ctx, W, H, text, textW, windowBox } from './gfx.js';
import * as AI from './llm.js';
import { WORLD, CHAPTERS, STEPS } from './bible3.js';

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const SET_KEY = 'ashen-vow-2-npcai';
export const npcOn = () => { try { return localStorage.getItem(SET_KEY) !== 'off'; } catch (e) { return true; } };
export const setNpcOn = (v) => { try { localStorage.setItem(SET_KEY, v ? 'on' : 'off'); } catch (e) { /* */ } };
export const active = () => AI.ready() && npcOn();

// ---------------------------------------------------------------- 劇情位置
export function chapterNow(f = S.flags) { let c = CHAPTERS[0]; for (const x of CHAPTERS) if (x.at(f)) c = x; return c; }
export function stepNow(f = S.flags) { let s = null; for (const x of STEPS) if (x.at(f)) s = x; return s; }
const lg = () => (isEn() ? 'en' : 'zh');
function storySoFar() {
  const now = chapterNow(), k = lg();
  return CHAPTERS.filter((c) => c.n <= now.n && c.at(S.flags)).map((c) => `${isEn() ? 'Ch.' : '第'}${c.n}${isEn() ? ' ' : '章'}「${c[k].title}」：${c[k].known}`).join('\n');
}

// 名詞解釋：小模型讀長篇設定常會講錯，最重要的幾個詞給它一句話的標準答案
const GLOSS = {
  zh: [['誓燼', '白盟把落進海裡的燼月碎片分給奧倫的每個人，嵌在手心。每個人都要對它發一個誓：守誓就相安無事，破了誓，誓燼會從手開始把人燒成灰。'],
    ['灰化者', '破了誓、被誓燼燒成灰色石像的人。奧倫的路邊到處都是。'],
    ['白盟', '統治南方奧倫大陸的勢力，首領是誓約者瑟蘭德。他們收集燼月碎片、發給每個人誓燼，靠人們怕被燒成灰來維持秩序。'],
    ['誓火之海', '三年前燼月熄滅時碎成碎片，落進南方的海裡，所以舊大陸和奧倫之間的海夜裡會發紅光。'],
    ['紅隼港', '舊大陸南岸的港口，海爾一行人的冒險從這裡開始。'],
    ['白帆港', '奧倫大陸北岸的大港，白盟管得很嚴，夜裡只開一道城門。']],
  en: [['oath-ember', 'The Pale Concord gives every person on Auren a shard of the broken Ember, set into the palm. Each swears an oath on it: keep the oath and all is well; break it, and the ember burns them to ash from the hand up.'],
    ['Ashened', 'People who broke their oath and were burned into grey statues by their oath-ember. They line the roads of Auren.'],
    ['Pale Concord', 'The power that rules the southern continent of Auren, led by the Oathwright Serand. It gathers the Ember shards, hands out oath-embers, and keeps order through fear of the ash.'],
    ['Oathfire Sea', 'When the Ember went out three years ago it broke, and its shards fell into the southern sea, so the sea between the old land and Auren glows red at night.'],
    ['Kestrel', "A port on the old land's southern coast, where Hale's journey begins."],
    ['Whitesail', "Auren's great northern harbour, tightly held by the Concord; only one gate opens at night."]],
};
const glossary = () => GLOSS[lg()].map(([w, d]) => `${w}：${d}`).join('\n');

// ---------------------------------------------------------------- 試跑 NPC 的腳本：拿到他在現在的劇情狀態下會說的話
const STOP = new Error('npcai: not plain talk');
export async function record(name, ent, base) {
  const fn = SCRIPTS[name]; if (!fn) return null;
  const lines = [], who = new Set(), snap = JSON.stringify(S.flags), gold = S.gold, inv = JSON.stringify(S.inv);
  const E = new Proxy({}, { get: (_, k) => {
    if (k === 'then') return undefined;
    if (k === 'say') return async (n, m) => { if (n) who.add(n); lines.push({ n, m: String(m) }); };
    if (k === 'talk') return async (n, ...ms) => { if (n) who.add(n); for (const m of ms) lines.push({ n, m: String(m) }); };
    if (k === 'has' || k === 'ent') return base[k];
    throw STOP;
  } });
  let pure = true;
  try { await fn(E, ent); } catch (e) { pure = false; if (e !== STOP) console.warn(e); }
  // 腳本偷偷改了劇情、錢或道具：還原，交給原本的腳本
  if (JSON.stringify(S.flags) !== snap) { for (const k of Object.keys(S.flags)) delete S.flags[k]; Object.assign(S.flags, JSON.parse(snap)); pure = false; }
  if (S.gold !== gold || JSON.stringify(S.inv) !== inv) pure = false;
  const named = [...who];
  return { pure: pure && named.length === 1 && lines.some((l) => l.n), who: named[0], lines };
}

// ---------------------------------------------------------------- 重要資訊：人名、地名、道具名、引號裡的話
let gaz = null;
function gazetteer() {
  if (gaz) return gaz;
  const s = new Set(['誓燼', '白盟', '灰化者', '誓火之海', '誓約騎士', '海燕號', 'oath-ember', 'Pale Concord', 'Ashened', 'Oathfire Sea', 'Oath Knight', 'Petrel']);
  for (const [a, b] of [...Object.entries(NAMES), ...Object.entries(NAMES3)]) { s.add(a); s.add(b); }
  for (const m of Object.values(MAPS)) for (const n of [nameOf(m.name)]) for (const p of n.split(/[　,，]/)) if (p.length >= 2) s.add(p.trim());
  for (const it of Object.values(ITEMS)) if (it?.name && String(it.name).length >= 2) s.add(String(it.name));
  return (gaz = [...s].filter((w) => w && w.length >= 2 && !/^(The|A|Old|Child|Girl|Man|Woman|Sister|Guard|Soldier|Sailor|Villager|Merchant|Elder)$/.test(w)));
}
export function keyTerms(lines) {
  const t = lines.map((l) => l.m).join('\n'), out = new Set();
  for (const w of gazetteer()) if (t.includes(w)) out.add(w);
  for (const m of t.matchAll(/[「『"“]([^」』"”]{2,14})[」』"”]/g)) out.add(m[1]);
  // 較長的詞涵蓋較短的就只留長的
  const arr = [...out]; return arr.filter((w) => !arr.some((o) => o !== w && o.includes(w)));
}

// ---------------------------------------------------------------- 個性：從名字、樣子、原本的台詞推
const ROLE = [[/soldier|guard|knight/, ['白盟的衛兵', 'a Concord guard']], [/devout|priest|nun/, ['虔誠的信徒', 'a devout believer']], [/boy|girl|kid|child/, ['孩子', 'a child']],
  [/oldman|oldwoman|elder|granny/, ['老人', 'an old person']], [/bard/, ['商人或藝人', 'a merchant or performer']], [/scout|sailor/, ['水手或漁民', 'a sailor or fisher']], [/miner|worker/, ['工人', 'a worker']]];
const MOODS = [['開朗愛聊天', 'cheerful and chatty'], ['謹慎、壓低聲音說話', 'cautious, speaks in a low voice'], ['疲憊但溫和', 'tired but kind'], ['愛發牢騷', 'a grumbler'],
  ['熱心助人', 'eager to help'], ['迷信、什麼都往誓燼上扯', 'superstitious, sees the oath-embers in everything'], ['直腸子、說話很衝', 'blunt and quick-tempered']];
function personaOf(ent, rec) {
  const h = [...(ent.id || rec.who)].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7), k = isEn() ? 1 : 0;
  const role = ROLE.find(([re]) => re.test(ent.sprite || ''))?.[1][k] || '';
  return { mood: MOODS[h % MOODS.length][k], role };
}
const nameOf = (n) => String((typeof n === 'function' ? n() : n) || '');
const mapName = (F) => nameOf(F.def?.name);

// ---------------------------------------------------------------- 說什麼：每次換個話題
const TOPICS = ['core', 'hint', 'life', 'lore', 'rumor', 'self'];
const visits = {};   // 這次遊玩中和每位 NPC 說過幾次 (以劇情狀態分開)
function topicFor(key, first) {
  if (first) return 'core';
  const n = (visits[key] = (visits[key] || 0) + 1);
  return TOPICS[1 + ((n - 1) % (TOPICS.length - 1))];
}
const TOPIC_ASK = {
  zh: {
    core: '把「你原本會說的話」裡的事情，用你自己的口吻重新說一遍：裡面提到的人名、地名、東西都要講到，可以多加一點你的心情或生活細節。',
    hint: '順口提醒主角們現在該做的事（見【主角們現在的目標】），像鎮民聊天時順便說的，不要像在下命令。',
    life: '聊聊你在這裡的日常生活：工作、天氣、吃的、家人，還有誓燼和白盟怎麼影響你的生活。',
    lore: '說一段你從長輩那裡聽來的這片土地的往事或傳說（只能用【世界設定】裡有的事）。',
    rumor: '說說你最近聽到的消息或傳聞（只能用【目前為止的故事】裡有的事），加上你自己的看法。',
    self: '說說你自己手上的誓燼：你發過什麼誓、你對這個誓的感覺（自己想一個合理的、平凡的誓）。',
  },
  en: {
    core: "Say the things from 'What you usually say' again in your own words: mention every name, place and thing in it; you may add a little feeling or daily detail.",
    hint: "Casually remind the heroes of what they should do now (see 'The heroes' current goal'), the way a local mentions it in passing, not as an order.",
    life: 'Talk about your daily life here: work, weather, food, family, and how the oath-embers and the Pale Concord shape it.',
    lore: "Tell an old story or legend of this land you heard from your elders (only things in 'The world').",
    rumor: "Share news or rumours you heard lately (only things in 'The story so far'), with your own opinion.",
    self: 'Talk about the oath-ember in your own hand: what you swore (invent an ordinary, plausible oath) and how you feel about it.',
  },
};

function system(rec, ent, F, extra = '', task = '') {
  // 白盟的人不知道 (也不在乎) 主角們要做什麼：不給他們目標，免得說溜嘴
  const en = isEn(), p = personaOf(ent, rec), step = CONCORD.test(rec.who) ? null : stepNow(), ch = chapterNow(), k = lg();
  const said = rec.lines.map((l) => (l.n ? `${l.n}：${l.m}` : `（${l.m}）`)).join('\n');
  if (en) return `You are "${NAMES[rec.who] || NAMES3[rec.who] || rec.who}", ${p.role ? p.role + ', ' : ''}a person in the RPG "The Ashen Vow II: The Oathfire Sea". Personality: ${p.mood}.
You are at: ${mapName(F)} (you are already here; never tell the heroes to go to the place they are standing in).

[The world]
${WORLD.en}

[Key words] (use exactly these meanings)
${glossary()}

[The story so far] (you know only this; never talk about anything later)
${storySoFar()}
This chapter: ${ch.en.place}

[The heroes' current goal]
${step ? step.en : 'Nothing in particular.'}

[What you usually say] (what you know and how you talk)
${said}
${extra}${task ? `
[What to talk about now]
${task}
` : ''}
Rules: "${NAMES[rec.who] || NAMES3[rec.who] || rec.who}" is only what people call you: do not introduce yourself or say it. Speak as this character to the heroes (Hale and friends), 1 to 3 short sentences, in English. No narration, no stage directions, no quotation marks. Never mention being an AI or a game. Use only names and places from the text above; do not invent new characters, places or plot.`;
  return `你是 RPG《灰誓騎士Ⅱ 誓火之海》裡的「${rec.who}」${p.role ? `，${p.role}` : ''}。個性：${p.mood}。
你現在就在：${mapName(F)}（主角們也在這裡，不要叫他們「去」這個地方）。

【世界設定】
${WORLD.zh}

【名詞解釋】（一定照這個意思說）
${glossary()}

【目前為止的故事】（你只知道這些，之後的事一概不知道，也不要猜）
${storySoFar()}
這一章：${ch.zh.place}

【主角們現在的目標】
${step ? step.zh : '沒有特別的事。'}

【你原本會說的話】（你知道的事和說話的樣子）
${said}
${extra}${task ? `
【這次要說的】
${task}
` : ''}
規則：「${rec.who}」只是別人對你的稱呼，不要自我介紹、不要說出自己的稱呼。用這個角色的身分對主角們（海爾一行人）說話，1 到 3 句，用繁體中文。不要旁白、動作描寫或引號，不要提到 AI 或遊戲。人名和地名只能用上面出現過的，不要編新的人物、地點或劇情。`;
}

// ---------------------------------------------------------------- 等待中的對話框 (模型在想)
function thinking(name) {
  let t = 0; const w = { update() { t++; }, draw() {
    windowBox(4, H - 66, W - 8, 60);
    if (name) { windowBox(8, H - 81, textW(name) + 14, 18); text(name, 15, H - 78, '#f8e070'); }
    text('…'.repeat(1 + ((t >> 4) % 3)), 14, H - 57, '#a0a8d0');
  } };
  push(w); return () => w.done?.();
}
const cutTo = (s, n) => (s.match(/[^。！？!?.]+[。！？!?.]?/g) || [s]).slice(0, n).join('').trim();
// 小模型常把自己的稱呼和引號寫在前面：「村民」，……／白盟祭司：「……」；只留下引號裡真正說的話
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function clean(t, name) {
  let s = AI.toTrad(String(t)).trim();
  const names = [name, NAMES[name], NAMES3[name]].filter(Boolean).map(esc).join('|');
  if (names) s = s.replace(new RegExp(`^[「『"“]?(${names})[」』"”]?\\s*[（(][^）)]*[）)]?\\s*`), '').replace(new RegExp(`^[「『"“]?(${names})[」』"”]?\\s*[，,：:]\\s*`), '');
  const q = s.match(/^[^「『"“\n]{0,12}[「『"“]([^」』"”]{4,})[」』"”]/);   // 開頭就是一句引號裡的話
  if (q) s = q[1];
  return s;
}
// 模型一次只能跑一段：背景預先生成 (bg) 和玩家當下的對話排隊；玩家說話時插隊，背景那段直接中斷作廢
const ABORT = Symbol('npcai: background cut');
let chain = Promise.resolve(), live = 0, bgNow = false, bgCut = false;
async function gen(name, msgs, temperature = 0.7, bg = false) {
  if (bg && live) return ABORT;
  const close = bg ? () => {} : thinking(name && isEn() ? NAMES[name] || NAMES3[name] || name : name);
  if (!bg) { live++; if (bgNow) { bgCut = true; AI.stop(); } }
  const prev = chain; let release; chain = new Promise((r) => { release = r; });
  try {
    await prev;
    if (bg && (live || !active())) return ABORT;
    bgNow = bg; bgCut = false;
    const t = await AI.chat(msgs, { maxTokens: isEn() ? 110 : 120, temperature, timeout: 20000 });
    if (bg && bgCut) return ABORT;
    let s = t ? AI.tidy(clean(t, name), name) : '';
    globalThis.NPCAI_LOG?.push({ who: name, raw: t, tidy: s, ooc: !!s && OOC.test(s) });
    if (!s || OOC.test(s) || s.replace(/[\s，。！？、,.!?…]/g, '').length < (isEn() ? 12 : 6)) return null;
    // 照抄給它的指令 (「不要幫他們，警告他們守好誓言」)：拿掉引號裡的話 (那是要它轉述的目標) 再比
    const task = (msgs[0]?.content.split(/【這次要說的】|\[What to talk about now\]/)[1] || '').replace(/[「"“][^」"”]*[」"”]/g, '');
    if (task && overlap(s, task) > 0.5) return null;
    s = cutTo(s, 3); if (s.length > (isEn() ? 320 : 120)) s = s.slice(0, isEn() ? 320 : 120) + '…';
    return s;
  } finally { bgNow = false; if (!bg) live--; release(); close(); }
}
const OOC = /^(作為一個|我是一個|我無法|好的[，,]|I'm sorry, but|As an AI|I cannot|Sure[,!]|Okay[,!])|我是(白盟衛兵|白盟祭司|小孩|村民|衛兵)|有什麼我可以幫|How can I help|語言模型|人工智慧|告訴主角|^我們(現在)?(應該|該)去|^We should (go|head)|回答道|說道|鞠躬|[:：]$|^[^「]*」|language model|\bAI\b|the heroes|\b(replied|answered|said):?$/i;
const GREET = () => pick(isEn() ? ['(Hale and his friends walk up to you.)', '(The travellers stop to talk with you.)'] : ['（海爾一行人走過來和你說話。）', '（旅人們停下腳步，跟你打招呼。）']);

// 兩段話有多像：共有的兩字詞 (英文用單字) 占新句子的比例
function overlap(a, b) {
  const grams = (s) => { const t = s.toLowerCase(); if (isEn()) return new Set(t.match(/[a-z']{3,}/g) || []); const g = new Set(); const c = t.replace(/[^一-鿿]/g, ''); for (let i = 0; i + 1 < c.length; i++) g.add(c.slice(i, i + 2)); return g; };
  const A = grams(a), B = grams(b); if (!A.size) return 0; let n = 0; for (const x of A) if (B.has(x)) n++; return n / A.size;
}
// ---------------------------------------------------------------- 提示現在的目標：意思由遊戲決定，模型只換個說法；漏掉地名人名就直接說目標
const HEROES_N = ['海爾', 'Hale', '海爾隊長', 'Captain Hale'];
const WHERE = /去哪|該做|做什麼|怎麼辦|接下來|下一步|目標|該怎麼|where|what (should|do) we|what now|next|goal/i;
// 一句話裡提到、但原本台詞和所在地都沒有的人名地名 (白盟的人亂指路、說溜嘴)
const strayTerms = (s, rec, F, ok = '') => keyTerms([{ m: s }]).filter((w) => !ok.includes(w) && !mapName(F).includes(w) && !rec.lines.some((l) => l.m.includes(w)) && !HEROES_N.includes(w) && w !== rec.who && !/誓燼|白盟|灰化者|oath-ember|Pale Concord|Ashened/.test(w));
// 叫主角「去」他們現在就站著的地方 (「現在就去白帆港」)
export const goHere = (s, F) => mapName(F).split(/[　\s,，]/).some((p) => p.length >= 2 && new RegExp(`(去|到|前往|go to|head to)\\s*(the\\s+)?${esc(p)}`, 'i').test(s));
const CONCORD = /白盟|誓約|審判|Concord|Oath Knight|Oathwright/;
async function goalLine(rec, ent, F, q, bg = false) {
  // 白盟的人不會幫外地人：打發他們
  if (CONCORD.test(rec.who)) {
    const task = isEn() ? 'You serve the Pale Concord and distrust these outsiders. Do not help them or tell them anything useful; brush them off, warn them to keep their oaths.' : '你是白盟的人，對這些外地人很有戒心。不要幫他們、不要透露任何有用的事，打發他們走，警告他們守好誓言。';
    const b = await gen(rec.who, [{ role: 'system', content: system(rec, ent, F, '', task) }, { role: 'user', content: q || GREET() }], 0.7, bg);
    if (b === ABORT) return ABORT;
    return b && !strayTerms(b, rec, F).length && !goHere(b, F) ? b : pick(rec.lines.filter((l) => l.n)).m;
  }
  const step = stepNow(); if (!step) return L('最近也沒什麼特別的事，四處走走吧。', 'Nothing much going on. Have a look around.');
  const goal = step[lg()], need = keyTerms([{ m: goal }]);
  const task = isEn() ? `Tell them what they should do now, with exactly this meaning (keep every name and place): "${goal}"` : `告訴他們現在該做的事，意思要和這句一模一樣（人名地名都要講到）：「${goal}」`;
  const s = await gen(rec.who, [{ role: 'system', content: system(rec, ent, F, '', task) }, { role: 'user', content: q || GREET() }], 0.4, bg);
  if (s === ABORT) return ABORT;
  // 主角自己的名字可以省略 (NPC 對著他說話)；其他人名、地名、東西要講到大部分
  const must = need.filter((w) => !HEROES_N.includes(w));
  // 多講了目標裡沒有的地名人名 (常是亂指方向)，也不行
  const extra = s ? keyTerms([{ m: s }]).filter((w) => !goal.includes(w) && !mapName(F).includes(w) && !HEROES_N.includes(w) && w !== rec.who) : [];
  if (s && !extra.length && !goHere(s, F) && must.filter((w) => s.includes(w)).length >= Math.ceil(must.length * 0.7)) return s;
  return goal;
}

// ---------------------------------------------------------------- 和 NPC 說話 (main.js 的 runScript 呼叫；回傳 false 就照原本的腳本跑)
const known = () => WORLD[lg()] + storySoFar() + (stepNow()?.[lg()] || '') + glossary();
// 生成一句某個話題的話並檢查；不合格回傳 null (由呼叫的人改用原本的台詞)，背景被中斷回傳 ABORT
async function makeLine(rec, ent, F, topic, bg = false) {
  let line = topic === 'hint' ? await goalLine(rec, ent, F, undefined, bg) : await gen(rec.who, [{ role: 'system', content: system(rec, ent, F, '', TOPIC_ASK[lg()][topic]) }, { role: 'user', content: GREET() }], topic === 'core' ? 0.5 : 0.85, bg);
  if (line === ABORT) return ABORT;
  // 第一次一定要把原本的重要資訊講到；漏掉就照原本的台詞
  const terms = keyTerms(rec.lines);
  if (line && topic === 'core' && terms.length && terms.filter((w) => line.includes(w)).length < Math.ceil(terms.length * 0.6)) line = null;
  if (line && (strayTerms(line, rec, F, known()).length || goHere(line, F))) line = null;
  if (line && topic === 'core' && overlap(line, rec.lines.map((l) => l.m).join('')) < 0.2) line = null;
  return line || null;
}

// ---------------------------------------------------------------- 預先生成：進城後趁玩家走路時，先幫附近的人想好要說的話
// cache[key] = { rec, core: 字串 / null (用原本的台詞) / undefined (還沒想), lines: { 話題: [句子…] } }
const cache = {};
const keyOf = (name) => `${name}|${chapterNow().n}|${stepNow() ? STEPS.indexOf(stepNow()) : -1}`;
const AHEAD = 8;   // 在城裡就一直想下去：每個人先備好接下來 8 次「隨便聊聊」(一次對話最多 6 輪)，說掉了馬上補；所有人都先補到同一層再往下
const upcoming = (key) => { const v = visits[key] || 0; return Array.from({ length: AHEAD }, (_, i) => TOPICS[1 + ((v + i) % (TOPICS.length - 1))]); };
function takeLine(key, topic) { const a = cache[key]?.lines[topic]; return a?.length ? a.shift() : undefined; }
// 現在最該先想的一句：先把地圖上每個人的第一句想好 (近的先)，再輪流補每個人接下來的話題
async function nextJob(F, E) {
  if (!F?.def || !F.ents) return null;
  const px = F.p?.x ?? 0, py = F.p?.y ?? 0, d = (e) => Math.abs(e.x - px) + Math.abs(e.y - py);
  const npcs = F.ents.filter((e) => e.type === 'npc' && !e.gone && e.talk && SCRIPTS[e.talk]).sort((a, b) => d(a) - d(b));
  const list = [];
  for (const e of npcs) {
    const key = keyOf(e.talk);
    if (!cache[key]) { const rec = await record(e.talk, e, E); cache[key] = { rec: rec?.pure ? rec : null, core: undefined, lines: {} }; }
    if (cache[key].rec) list.push([e, key, cache[key]]);
  }
  for (const [e, key, c] of list) if (visits[key] == null && c.core === undefined) return { e, key, c, topic: 'core' };
  for (let i = 0; i < AHEAD; i++) for (const [e, key, c] of list) {
    const want = upcoming(key).slice(0, i + 1), t = want[i], need = want.filter((x) => x === t).length;
    if ((c.lines[t]?.length || 0) < need) return { e, key, c, topic: t };
  }
  return null;
}
let pumping = false;
const nap = (ms) => new Promise((r) => setTimeout(r, ms));
export async function prewarm(F, E) {
  if (pumping) return; pumping = true;
  for (;;) {
    try {
      if (!active() || live) { await nap(800); continue; }
      const job = await nextJob(F, E);
      if (!job) { await nap(1000); continue; }
      const line = await makeLine(job.c.rec, job.e, F, job.topic, true);
      if (line === ABORT) { await nap(300); continue; }
      if (cache[job.key] !== job.c) continue;   // 這段時間劇情變了
      if (job.topic === 'core') job.c.core = line;
      else if (line) (job.c.lines[job.topic] ||= []).push(line);
      else (job.c.lines[job.topic] ||= []).push(job.topic === 'hint' ? stepNow()?.[lg()] || null : null);
      globalThis.NPCAI_PRE?.push({ who: job.c.rec.who, topic: job.topic, line });
    } catch (err) { console.warn(err); await nap(2000); }
  }
}

export async function talk(name, ent, E, F) {
  if (!active() || ent?.type !== 'npc') return false;
  const key = keyOf(name);
  const rec = cache[key]?.rec || await record(name, ent, E);
  if (!rec?.pure) return false;
  const first = visits[key] == null; if (first) visits[key] = 0;
  const topic = topicFor(key, first);
  // 預先想好的就直接說；還沒想好才當場生成
  const pre = topic === 'core' ? cache[key]?.core : takeLine(key, topic);
  const line = pre !== undefined ? pre : await makeLine(rec, ent, F, topic);
  if (!line) { for (const l of rec.lines) await E.say(l.n, l.m); }
  else await E.say(rec.who, line);
  // 想多聊嗎？
  for (let round = 0; round < 6; round++) {
    const r = await ask(null, L('還要聊什麼嗎？', 'Anything else?'), [L('隨便聊聊', 'Chat'), L('問他一件事', 'Ask something'), L('道別', 'Goodbye')], { cancel: true });
    if (r === 0) {
      const tp = topicFor(key, false), p = takeLine(key, tp), s = p !== undefined ? p : await makeLine(rec, ent, F, tp);
      await E.say(rec.who, s || pick(rec.lines.filter((l) => l.n)).m);
    } else if (r === 1) {
      const q = await typeLine(L(`想問${rec.who}什麼？`, `What do you ask ${NAMES[rec.who] || NAMES3[rec.who] || rec.who}?`));
      if (!q) continue;
      if (WHERE.test(q)) { const h = takeLine(key, 'hint'); await E.say(rec.who, h || await goalLine(rec, ent, F, q)); continue; }
      const extra = isEn() ? `\n[The heroes ask you]\n${q}\nIf they ask where to go or what to do, answer with the current goal. If you do not know, say so honestly.` : `\n【主角們問你】\n${q}\n如果問的是該去哪裡、該做什麼，就照【主角們現在的目標】回答。不知道的事就老實說不知道。`;
      const s = await gen(rec.who, [{ role: 'system', content: system(rec, ent, F, extra) }, { role: 'user', content: q }], 0.5);
      await E.say(rec.who, s || L('……這個嘛，我也不太清楚。', "...Hm, I couldn't tell you."));
    } else break;
  }
  return true;
}

// ---------------------------------------------------------------- 打字輸入 (蓋在畫面上的輸入框)
export function typeLine(prompt) {
  return new Promise((res) => {
    const box = document.createElement('form'); box.id = 'npcask';
    box.innerHTML = `<label></label><input maxlength="60" autocomplete="off"><button>${L('問', 'Ask')}</button>`;
    box.querySelector('label').textContent = prompt;
    document.body.appendChild(box);
    const input = box.querySelector('input');
    const blocker = { update() {}, draw() {} }; push(blocker);   // 遊戲畫面停住，不吃按鍵
    const done = (v) => { box.remove(); blocker.done(v); res(v); };
    box.onsubmit = (e) => { e.preventDefault(); done(input.value.trim()); };
    input.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') done(''); });
    input.addEventListener('keyup', (e) => e.stopPropagation());
    setTimeout(() => input.focus(), 30);
  });
}

// ---------------------------------------------------------------- 設定選單
export async function settings(menu) {
  for (;;) {
    const st = AI.LLM.state, gpu = await AI.webgpu();
    const items = [
      { label: L('NPC AI 對白', 'NPC AI talk'), right: !npcOn() ? L('關', 'Off') : st === 'ready' ? L('開', 'On') : st === 'loading' ? `${Math.round(AI.LLM.progress * 100)}%` : L('未載入', 'Not loaded') },
      ...AI.MODELS.map((m, i) => ({ label: L(['載入：輕巧', '載入：標準', '載入：聰明'][i], ['Load: light', 'Load: standard', 'Load: smart'][i]), right: AI.LLM.model === m.id && st === 'ready' ? '●' : m.size, disabled: !gpu || st === 'loading' })),
      { label: L('卸載模型', 'Unload model'), disabled: st !== 'ready' },
    ];
    const r = await menu(items, { x: 20, y: 50, w: 220, title: L('NPC AI 對白', 'NPC AI talk') });
    if (r < 0) return;
    if (r === 0) { setNpcOn(!npcOn()); continue; }
    if (r === items.length - 1) { AI.unload(); continue; }
    if (!gpu) { await say(null, L('這個瀏覽器不支援 WebGPU（請用電腦版 Chrome 或 Edge），NPC 會照原本的台詞說話。', 'This browser has no WebGPU (use desktop Chrome or Edge); NPCs keep their written lines.')); continue; }
    const m = AI.MODELS[r - 1];
    const ok = await ask(null, L(`要下載並載入 ${m.size} 的語言模型嗎？\n在你的瀏覽器裡執行，不用帳號，也不會上傳存檔。下載一次之後會存在瀏覽器裡。`, `Download and load the ${m.size} language model?\nIt runs in your browser: no account, nothing uploaded. It is kept in the browser after the first download.`), [L('載入', 'Load'), L('取消', 'Cancel')], { cancel: true });
    if (ok !== 0) continue;
    setNpcOn(true); watch(); AI.load(m.id); return;
  }
}
// 載入進度條 (HTML，畫在畫面角落)
function watch() {
  let bar = document.getElementById('aibar'); if (!bar) { bar = document.createElement('div'); bar.id = 'aibar'; document.body.appendChild(bar); }
  const upd = (s) => {
    if (s.state === 'loading') bar.innerHTML = `${L('NPC AI 載入中', 'Loading NPC AI')} ${Math.round(s.progress * 100)}%<i style="width:${Math.round(s.progress * 100)}%"></i>`;
    else { AI.LLM.listeners.delete(upd); bar.textContent = s.state === 'ready' ? L('NPC AI 已就緒：和鎮民說話試試看', 'NPC AI ready: talk to the townsfolk') : s.state === 'unsupported' ? L('不支援 WebGPU', 'No WebGPU') : L('NPC AI 載入失敗', 'NPC AI failed to load'); setTimeout(() => bar.remove(), 4000); }
  };
  AI.LLM.listeners.add(upd); upd(AI.LLM);
}
// 之前開過：開遊戲時自動從瀏覽器快取載入
export async function resume() { const m = AI.savedModel(); if (m && npcOn() && AI.LLM.state === 'off' && await AI.webgpu()) { watch(); AI.load(m); } }
void LANG;
