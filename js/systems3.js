// Part III's town services: refining gear at a smithy, rebuilding Haven, and fishing off a pier.
import { ctx, W, H, text, textW, windowBox, bar } from './gfx.js';
import { input } from './input.js';
import { sfx } from './audio.js';
import { menu, panel, push } from './ui.js';
import { S, addItem, count, plusOf } from './party.js';
import { ITEMS, EQUIP, REFINE, HAVEN, FISHING, nm } from './data.js';
import { L } from './i18n.js';

// ---------- refining ----------
// every piece of gear the party owns, worn or carried
function ownedGear() {
  const ids = new Set();
  for (const m of [...S.members, ...S.reserve]) for (const id of Object.values(m.equip)) if (id && EQUIP[id]) ids.add(id);
  for (const id of Object.keys(S.inv)) if (EQUIP[id]) ids.add(id);
  // armour and weapons only: rings and charms have nothing to sharpen
  return [...ids].filter((id) => EQUIP[id].slot !== 'acc').sort((a, b) => ['weapon', 'armor', 'head'].indexOf(EQUIP[a].slot) - ['weapon', 'armor', 'head'].indexOf(EQUIP[b].slot));
}
const stepCost = (id) => REFINE[plusOf(id) + 1] || null;
export async function refine(E) {
  let info = '';
  const close = panel(() => {
    windowBox(170, 4, 82, 22); text(`${S.gold} G`, 244, 9, '#f8e070', { align: 'right' });
    windowBox(4, 168, W - 8, 52); info.split('\n').forEach((l, i) => text(l, 12, 174 + i * 15, i === 0 ? '#f8e070' : '#f8f8f8'));
  });
  for (;;) {
    const list = ownedGear();
    if (!list.length) { close(); await E.say('鐵匠', L('你們身上沒有能精煉的東西。', "You've nothing on you worth sharpening.")); return; }
    const can = (id) => { const c = stepCost(id); return c && S.gold >= c[2] && count(c[0]) >= c[1]; };
    const r = await menu(list.map((id) => ({ label: nm(EQUIP[id]) + (plusOf(id) ? ` +${plusOf(id)}` : ''), right: plusOf(id) >= 5 ? 'MAX' : '', disabled: !can(id) })), {
      x: 4, y: 28, w: 200, maxRows: 8, title: L('精煉哪一件？', 'Refine which piece?'),
      onMove: (i) => {
        const id = list[i], c = stepCost(id);
        if (!c) { info = L(`${nm(EQUIP[id])} +5\n已經精煉到極限了。`, `${nm(EQUIP[id])} +5\nIt can be refined no further.`); return; }
        info = L(`精煉到 +${plusOf(id) + 1}：主要數值提升約 8%`, `To +${plusOf(id) + 1}: its main numbers rise about 8%`) + '\n' +
          `${nm(ITEMS[c[0]])} ${count(c[0])}/${c[1]}　${c[2]} G`;
      },
    });
    if (r < 0) break;
    const id = list[r], c = stepCost(id);
    if (!c || !can(id)) { sfx('buzz'); continue; }
    S.gold -= c[2]; addItem(c[0], -c[1]);
    S.refine = S.refine || {}; S.refine[id] = plusOf(id) + 1;
    sfx('boom'); await E.flash('#ffffff', 8); sfx('level');
    await E.say('鐵匠', L(`好了，「${nm(EQUIP[id])} +${plusOf(id)}」！每一件都一樣鋒利了。`, `There: ${nm(EQUIP[id])} +${plusOf(id)}! Every one you own is that keen now.`));
  }
  close();
}

// ---------- Haven ----------
// returns true when something new was built (the map should be reloaded to show it)
export async function havenBuild(E) {
  const stage = S.flags.haven || 0;
  if (stage >= HAVEN.length) { await E.say('村長', L('避風村已經完全重建了。……謝謝你們。這裡永遠是你們的家。', 'Haven is whole again. ...Thank you. This will always be your home.')); return false; }
  const [gold, [mat, n], what] = HAVEN[stage];
  const need = L(`${gold} 金幣和「${nm(ITEMS[mat])}」${n} 個`, `${gold} gold and ${n} ${nm(ITEMS[mat])}`);
  const r = await E.ask('村長', L(`下一步是重建${what[0]}。需要 ${need}。\n（持有：${S.gold} 金幣、${nm(ITEMS[mat])} ${count(mat)} 個）`, `Next we'd rebuild ${what[1]}. We need ${need}.\n(You have ${S.gold} gold and ${count(mat)} ${nm(ITEMS[mat])}.)`),
    [L('捐出', 'Give'), L('下次再說', 'Not now')]);
  if (r !== 0) return false;
  if (S.gold < gold || count(mat) < n) { sfx('buzz'); await E.say('村長', L('……好像還不太夠。不急，慢慢來。', "...It's not quite enough yet. No hurry.")); return false; }
  S.gold -= gold; addItem(mat, -n);
  S.flags.haven = stage + 1;
  sfx('boom'); await E.fadeOut();
  await E.wait(40);
  sfx('fanfare');
  return true;
}

// ---------- fishing ----------
// pick a fish for this spot; a better rod or the Angler's Ring leans toward the rare end of the table
function rollFish(spot) {
  const table = FISHING[spot] || FISHING.pier;
  const lean = (S.inv.goodrod ? 1.6 : 1) * ([...S.members].some((m) => m.equip.acc === 'anglerring') ? 1.5 : 1);
  const ws = table.map(([w, id], i) => [w * Math.pow(lean, i / (table.length - 1)), id]);
  let r = Math.random() * ws.reduce((a, [w]) => a + w, 0);
  for (const [w, id] of ws) { r -= w; if (r <= 0) return id; }
  return ws[0][1];
}
// the reel: a marker swings along the line; stop it in the green while the fish pulls
function reel(tier) {
  const zw = Math.max(10, 46 - tier * 6), speed = 1.4 + tier * 0.45;
  const g = { t: 0, x: 0, v: speed, zone: 20 + Math.random() * (180 - zw), zw, tries: 0, result: null, msgT: 0 };
  return push({
    update() {
      g.t++;
      if (g.result !== null) { if (++g.msgT > 40) this.done(g.result); return; }
      g.x += g.v; if (g.x < 0 || g.x > 200) { g.v = -g.v; g.x = Math.max(0, Math.min(200, g.x)); }
      // the fish tugs: the green drifts
      g.zone += Math.sin(g.t / (16 - tier)) * (0.3 + tier * 0.15); g.zone = Math.max(0, Math.min(200 - g.zw, g.zone));
      if (input.pressed('a')) {
        const hit = g.x >= g.zone && g.x <= g.zone + g.zw;
        sfx(hit ? 'ok' : 'buzz');
        g.tries++;
        if (hit) g.result = true; else if (g.tries >= 3) g.result = false;
      }
      if (input.pressed('b')) { g.result = false; }
    },
    draw() {
      windowBox(20, 140, W - 40, 60);
      text(g.result === true ? L('釣到了！', 'Got it!') : g.result === false ? L('魚跑掉了……', 'It got away...') : L(`按 Z 收線！（剩 ${3 - g.tries} 次）`, `Press Z to reel in! (${3 - g.tries} left)`), W / 2, 146, '#f8f8f8', { align: 'center' });
      const x0 = 28, y0 = 168;
      ctx.fillStyle = '#101030'; ctx.fillRect(x0, y0, 200, 10);
      ctx.fillStyle = '#38b848'; ctx.fillRect(x0 + Math.round(g.zone), y0, g.zw, 10);
      ctx.fillStyle = '#f8f8f8'; ctx.fillRect(x0 + Math.round(g.x) - 1, y0 - 3, 3, 16);
      void bar; void textW; void H;
    },
  });
}
export async function fish(E, spot = 'pier') {
  if (!S.inv.rod && !S.inv.goodrod) { await E.say(null, L('水裡有魚影在游。要是有釣竿就好了。', 'Fish are moving in the water. If only you had a rod.')); return; }
  const r = await E.ask(null, L('要在這裡釣魚嗎？', 'Fish here?'), [L('釣魚', 'Fish'), L('不了', 'No')]);
  if (r !== 0) return;
  sfx('cursor');
  await E.say(null, L('你把釣線拋了出去……', 'You cast the line...'));
  await E.wait(30 + Math.floor(Math.random() * 50));
  const id = rollFish(spot), tier = ITEMS[id].fish || 1;
  sfx('special');
  await E.say(null, tier >= 5 ? L('釣竿猛地一沉！是大傢伙！', 'The rod bends double! Something huge!') : L('有東西上鉤了！', 'Something bites!'));
  const ok = await reel(tier);
  if (!ok) return;
  addItem(id);
  S.flags.fishCaught = (S.flags.fishCaught || 0) + 1;
  S.flags['fish_' + id] = (S.flags['fish_' + id] || 0) + 1;
  sfx('chest');
  await E.say(null, L(`釣到了「${nm(ITEMS[id])}」！`, `You caught a ${nm(ITEMS[id])}!`));
}
