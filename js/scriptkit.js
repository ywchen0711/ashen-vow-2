// The toolkit every chapter's script file uses: the script table, generic scripts (chests, save points, inns,
// shops, smithies, fishing) and the chapter title card. A script is async (E, ent) => {...}; E is main.js's toolbox.
import { L } from './i18n.js';
import { S } from './party.js';
import { ITEMS, SHOPS, nm } from './data.js';
import { ctx, W, H, text } from './gfx.js';
import { push } from './ui.js';

export const SCRIPTS = {};
export const def = (id, f) => { SCRIPTS[id] = f; };
export const has = (id) => S.members.some((m) => m.id === id) || S.reserve.some((m) => m.id === id);

// ---------- generic ----------
def('chest', async (E, e) => {
  if (e.open) { await E.say(null, L('寶箱是空的。', 'The chest is empty.')); return; }
  e.open = true; S.flags['chest:' + e.id] = true;
  E.sfx('chest');
  if (e.gold) { S.gold += e.gold; await E.say(null, L(`得到了 ${e.gold} 金幣！`, `Found ${e.gold} gold!`)); return; }
  E.give(e.item, e.n || 1);
  await E.say(null, L(`得到了「${nm(ITEMS[e.item])}」${e.n > 1 ? '×' + e.n : ''}！`, `Found ${nm(ITEMS[e.item])}${e.n > 1 ? ' x' + e.n : ''}!`));
});
def('save', async (E) => {
  E.sfx('save');
  const tents = S.inv.tent || 0;
  const r = await E.ask(null, L('柔和的藍光包圍著你們。', 'A soft blue light surrounds you.'), [L('記錄', 'Save'), L(`使用帳篷（${tents}）`, `Use a Tent (${tents})`), L('離開', 'Leave')]);
  if (r === 0) { const ok = E.save(); E.sfx(ok ? 'save' : 'buzz'); await E.say(null, ok ? L('冒險已記錄。', 'Your journey has been saved.') : L('無法存檔。', 'Could not save.')); }
  if (r === 1) { if (!tents) { await E.say(null, L('沒有帳篷。', 'You have no tents.')); return; } E.give('tent', -1); await E.rest(L('在帳篷裡好好休息了一晚。', 'You rest well in the tent.')); }
});
// an innkeeper's script for a price
export const inn = (price, who = '旅店老闆') => async (E) => {
  const r = await E.ask(who, L(`歡迎光臨！住一晚 ${price} 金幣，要休息嗎？`, `Welcome! A night is ${price} gold. Will you stay?`), [L('住宿', 'Stay'), L('不用了', 'No thanks')]);
  if (r !== 0) return;
  if (S.gold < price) { await E.say(who, L('……錢好像不太夠呢。', "...You don't seem to have enough.")); return; }
  S.gold -= price;
  await E.rest(L('早安！路上小心喔。', 'Good morning! Take care out there.'), who);
};
// a shopkeeper's script: a line, then the shop
export const shopTalk = (list, line, who = '商人') => async (E) => { await E.say(who, line()); await E.shop(SHOPS[list]); };
// a smith who refines
export const smithTalk = (line, who = '鐵匠') => async (E) => { await E.say(who, line()); await E.refine(); };
def('fishspot', async (E, e) => { await E.fish(e.spot || 'pier'); });

// ---------- the chapter title card ----------
const NUM = ['序', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
export function chapter(E, n, zh, en) {
  E.music(null);
  const card = { t: 0, update() { if (++this.t > 170) this.done(); }, draw() {
    const a = Math.min(1, this.t / 30, (170 - this.t) / 30);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = Math.max(0, a);
    text(L(`第${NUM[n]}章`, `Chapter ${n}`), W / 2, 86, '#f8b878', { align: 'center' });
    text(L(zh, en), W / 2, 110, '#f8f8f8', { align: 'center' });
    ctx.globalAlpha = 1;
  } };
  return push(card);
}

