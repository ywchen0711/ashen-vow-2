// Boot, the main loop, title, prologue, transitions, the story toolbox, game over and the ending.
import { ctx, W, H, canvas, text, textW, windowBox, HAND, tint } from './gfx.js';
import * as gfx from './gfx.js';
import { input, pollInput, endInput, setupTouch, touchUI, K } from './input.js';
import { initAudio, playMusic, stopMusic, sfx, currentSong } from './audio.js';
import { UI, uiTick, say, talk, ask, wait, menu, notice, panel } from './ui.js';
import { S, reset, resetPlus, addMember, removeMember, addItem, fullHeal, save, load, hasSave, saveInfo, setSpellNamer, stats, member, spriteOf, heroName, dropSave, spellsOf } from './party.js';
import { SPELLS, ZONES, BOSSES, BG, ITEMS, nm } from './data.js';
import { MAPS, WORLD, DIG } from './maps.js';
import './maps3.js';
import { arena, race, forge, beastPrizes, digAt } from './systems.js';
import { refine, havenBuild, fish } from './systems3.js';
import { F, setMaps, loadMap, updateField, drawField, walkEnt, walkPlayer, findEnt, solidAt } from './field.js';
import { startBattle, updateBattle, drawBattle, _B, settings as bset } from './battle.js';
import { fieldMenu, shop, loadSettings } from './menu.js';
import { SCRIPTS } from './story3.js';
import { sprite } from './sprites.js';
import { solidKind } from './tiles.js';
import { L, LANG, isEn, setLang, onLang } from './i18n.js';
import * as NPCAI from './npcai.js';

setMaps(MAPS);
function pageLang() {
  document.documentElement.lang = isEn() ? 'en' : 'zh-Hant';
  const mb = document.getElementById('menuBtn'); if (mb) mb.textContent = L('選單', 'MENU');
}
pageLang(); onLang(pageLang);
setSpellNamer((s) => nm(SPELLS[s]));
loadSettings(); NPCAI.resume();
for (const m of Object.values(MAPS)) { const b = m.build; m.build = () => b(S.flags); }

let scene = 'boot';
const G = (window.G = { S, F, get scene() { return scene; }, SCRIPTS, UI, _B, bset });

// ---------- transitions ----------
const T = { dark: 0, col: '#000', mosaic: 0, job: null };
function trans(kind, n = 16, col = '#000') { return new Promise((res) => { T.job = { kind, n, t: 0, res }; T.col = col; }); }
function updateTrans() {
  const j = T.job;
  if (!j) return;
  j.t++;
  const k = Math.min(1, j.t / j.n);
  if (j.kind === 'out') T.dark = Math.ceil(k * 8) / 8;
  if (j.kind === 'in') T.dark = Math.floor((1 - k) * 8) / 8;
  if (j.kind === 'battle') { T.swirl = k; T.dark = k > 0.7 ? (k - 0.7) / 0.3 : 0; }
  if (j.t >= j.n) { T.job = null; T.swirl = 0; if (j.kind === 'battle') T.dark = 1; j.res(); }
}
function drawTrans() {
  if (T.swirl) {
    // the screen breaks into stripes that slide apart
    const snap = canvas(W, H); snap.x.drawImage(ctx.canvas, 0, 0, W, H);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 8) { const o = ((y / 8) % 2 ? 1 : -1) * T.swirl * W; ctx.drawImage(snap, 0, y, W, 8, o, y, W, 8); }
  }
  if (T.dark > 0) { ctx.globalAlpha = T.dark; ctx.fillStyle = T.col; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (FX.flash > 0) { ctx.globalAlpha = Math.min(1, FX.flash / FX.flashN); ctx.fillStyle = FX.flashCol; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}
const FX = { flash: 0, flashN: 1, flashCol: '#fff' };

// ---------- the toolbox handed to story scripts ----------
const mapMusic = () => F.def.music;
const E = {
  say, talk, ask, wait, sfx,
  music: (n) => (n ? playMusic(n) : stopMusic(0.6)),
  ent: (id) => findEnt(id),
  walk: (e, path, sp) => walkEnt(e, path, sp),
  walkPlayer,
  join(id, lv) { addMember(id, lv); S.flags['has_' + id] = true; sfx('comrade'); },
  leave(id) { removeMember(id); },
  give(id, n = 1) { addItem(id, n); },
  heal: fullHeal,
  save: () => save(0),
  async rest(msg, name = null) {
    await trans('out', 20);
    playMusic('inn', { restart: true });
    fullHeal();
    await wait(200);
    playMusic(mapMusic());
    await trans('in', 20);
    await say(name, msg);
  },
  shop,
  battle: (troop, opts) => runBattle(troop, opts),
  arena: () => arena(E), race: () => race(E), forge: () => forge(E), beastPrizes: () => beastPrizes(E),
  refine: () => refine(E), haven: () => havenBuild(E), fish: (spot) => fish(E, spot),
  has: (id) => S.members.some((m) => m.id === id),
  setShip(map, x, y) { S.ship = { map, x, y }; },
  scene: (s) => { scene = s; },
  removeEnt(x) { const e = typeof x === 'string' ? findEnt(x) : x; if (e) e.gone = true; },
  spawn(e) { const o = { px: e.x * 16, py: e.y * 16, ...e }; F.ents.push(o); return o; },
  flash(col, n) { FX.flash = n; FX.flashN = n; FX.flashCol = col; return wait(Math.ceil(n / 2)); },
  shake(n) { F.shake = n; },
  async fadeOut() { await trans('out', 30); },
  async warp(to, x, y, dir, keepDark) { await warpTo(to, x, y, dir, keepDark); },
  ending: () => ending(),
  trans: (kind, n, col) => trans(kind, n, col),
  setDark(v, col = '#000') { T.dark = v; T.col = col; },
};
F.E = E;
NPCAI.prewarm(F, E);   // 背景預先想好鎮民要說的話 (沒開 AI 時只是閒置等待)
F.runScript = async (name, ent) => {
  const fn = SCRIPTS[name];
  if (!fn) { console.warn('no script', name); return; }
  F.busy = true;
  try { if (!(ent?.type === 'npc' && await NPCAI.talk(name, ent, E, F))) await fn(E, ent); } catch (err) { console.error(err); }
  F.busy = false;
  if (T.dark > 0 && !T.job) await trans('in', 20);
};
F.onWarp = async (w) => {
  if (w.need && !w.need(S.flags)) { F.busy = true; await say(null, w.msg ? w.msg() : L('前面過不去。', "You can't go that way.")); F.busy = false; return; }
  F.busy = true;
  sfx(MAPS[w.to] && MAPS[w.to].world ? 'door' : 'stairs');
  await warpTo(w.to, w.tx, w.ty, w.dir);
  F.busy = false;
};
F.onMenu = async () => {
  F.busy = true; sfx('ok');
  const zone = !F.flying && F.map.zone && F.map.zone(F.p.x, F.p.y);
  const r = await fieldMenu({ canSave: !!(F.def.world && !F.flying), train: !!(zone && ZONES[zone]) });
  // auto-training runs once the menu has closed, so no window sits over the battles
  if (r === 'train') await autoTrain();
  F.busy = false;
};
// a random troop from a zone's table
function pickTroop(zone) {
  const table = ZONES[zone], total = table.reduce((s, [w]) => s + w, 0);
  let r = Math.random() * total;
  for (const [w, t] of table) { r -= w; if (r <= 0) return t; }
  return table[0][1];
}

// ---------- auto-training: the party fights this spot's battles on its own ----------
// Between battles it patches itself up: Raise or a Phoenix Down for the fallen, healing spells, then potions.
// It stops when asked (C / the menu button), when the count is reached, after a loss, or when it can no
// longer heal well enough to go on.
const healIds = ['curaga', 'cura', 'cure', 'lr_mend'];
const spellsOfField = (m) => (m.hp > 0 ? spellsOf(m).concat(m.id === 'owen' ? S.lore || [] : []) : []);
function mendParty() {
  const live = () => S.members.filter((m) => m.hp > 0);
  const low = (m) => m.hp < stats(m).maxhp * 0.6;
  for (const m of S.members.filter((x) => x.hp <= 0)) {
    const caster = live().find((c) => c.mp >= SPELLS.raise.mp && spellsOfField(c).includes('raise'));
    if (caster) { caster.mp -= SPELLS.raise.mp; m.hp = Math.max(1, Math.round(stats(m).maxhp * SPELLS.raise.power)); }
    else if (S.inv.phoenix) { addItem('phoenix', -1); m.hp = Math.max(1, Math.round(stats(m).maxhp * 0.25)); }
  }
  for (let guard = 0; guard < 40; guard++) {
    const hurt = live().filter(low).sort((a, b) => a.hp / stats(a).maxhp - b.hp / stats(b).maxhp)[0];
    if (!hurt) break;
    let done = false;
    for (const id of healIds) {
      const sp = SPELLS[id];
      const c = live().find((x) => spellsOfField(x).includes(id) && x.mp >= sp.mp);
      if (!c) continue;
      c.mp -= sp.mp;
      hurt.hp = Math.min(stats(hurt).maxhp, hurt.hp + Math.round(sp.power * (1 + stats(c).mag / 12)));
      done = true; break;
    }
    if (done) continue;
    const pot = ['hipotion', 'potion'].find((id) => S.inv[id]);
    if (!pot) break;
    addItem(pot, -1); hurt.hp = Math.min(stats(hurt).maxhp, hurt.hp + ITEMS[pot].power);
  }
}
let onStep = null;
async function autoTrain() {
  const zone = F.map.zone && F.map.zone(F.p.x, F.p.y);
  if (!zone || !ZONES[zone]) { await notice(L('這裡不會遇到敵人。', 'No monsters around here.')); return; }
  const counts = [10, 30, 100, 0];
  const k = await menu(counts.map((n) => (n ? L(`${n} 場`, `${n} battles`) : L('直到我停下', 'Until I stop it'))), { x: 60, y: 60, w: 140, title: L('自動練功', 'Auto-Train') });
  if (k < 0) return 'back';
  const n = counts[k] || Infinity;
  const before = S.members.map((m) => [m.id, m.lv]), gold0 = S.gold, inv0 = { ...S.inv };
  const stop = { asked: false };
  let fought = 0, won = 0, why = '';
  const key = () => (touchUI() ? L('選單鈕', 'MENU') : 'C');
  // the stop key is read every logic step: at turbo speed a draw sees only the last of several steps
  onStep = () => { if (input.pressed('menu') || input.held('menu')) stop.asked = true; };
  const band = panel(() => {
    windowBox(4, H - 26, W - 8, 22);
    text(stop.asked ? L('這場打完就停……', 'Stopping after this battle...') : L(`自動練功中　${fought}${n === Infinity ? '' : '/' + n}　按 ${key()} 停止`, `Auto-training  ${fought}${n === Infinity ? '' : '/' + n}  ${key()} to stop`), W / 2, H - 21, '#f8e070', { align: 'center' });
  });
  const turbo = G.turbo;
  G.turbo = 3; _B.auto = true;
  try {
    while (fought < n) {
      if (stop.asked) { why = L('依你的指示停下了。', 'Stopped as you asked.'); break; }
      mendParty();
      const live = S.members.filter((m) => m.hp > 0);
      if (live.length < S.members.length || live.some((m) => m.hp < stats(m).maxhp * 0.35)) { why = L('回復的手段用完了，先去休息吧。', 'Out of ways to heal. Time to rest.'); break; }
      fought++;
      const r = await runBattle(pickTroop(zone), { bg: BG[zone], noGameOver: true });
      if (r === 'win') won++;
      else if (r === 'lose') { why = L('隊伍被打倒了，練功中止。', 'The party was beaten. Training stopped.'); break; }
      await wait(6);
    }
  } finally { G.turbo = turbo; _B.auto = false; onStep = null; band(); }
  if (!why) why = L('預定的場數打完了。', 'All the battles are done.');
  const ups = S.members.map((m) => { const b = before.find(([id]) => id === m.id); return b && m.lv > b[1] ? `${heroName(m)} Lv${b[1]}→${m.lv}` : null; }).filter(Boolean);
  const got = Object.keys(S.inv).filter((id) => (S.inv[id] || 0) > (inv0[id] || 0) && ITEMS[id] && !ITEMS[id].key).map((id) => `${nm(ITEMS[id])}×${S.inv[id] - (inv0[id] || 0)}`);
  await say(null, `${why}\n` + L(`戰鬥 ${fought} 場，勝 ${won} 場，金幣 +${S.gold - gold0}。`, `${fought} battles, ${won} won, +${S.gold - gold0} gold.`));
  if (ups.length) await say(null, ups.join(L('、', ', ')));
  if (got.length) await say(null, L('得到：', 'Found: ') + got.slice(0, 8).join(L('、', ', ')));
}
F.onEncounter = async (zone) => {
  F.busy = true;
  const table = ZONES[zone], total = table.reduce((s, [w]) => s + w, 0);
  let r = Math.random() * total, troop = table[0][1];
  for (const [w, t] of table) { r -= w; if (r <= 0) { troop = t; break; } }
  const first = S.members.some((m) => m.hp > 0 && stats(m).pass.has('firststrike'));
  await runBattle(troop, { bg: BG[zone], preempt: Math.random() < (first ? 0.25 : 0.06) });
  F.busy = false;
};
// the upgraded Wren climbs to the Cloud Sea and back down, staying over the same spot
F.onAltitude = async () => {
  F.busy = true;
  const up = !F.def.sky, x = F.p.x, y = F.p.y;
  sfx('warp');
  await trans('out', 20, '#ffffff');
  F.flying = true;
  loadMap(up ? 'sky' : 'world', x, y, F.p.dir);
  F.flying = true;
  playMusic('airship');
  await trans('in', 20, '#ffffff');
  F.busy = false;
};
F.onNoLand = async (why) => { F.busy = true; await say(null, why); F.busy = false; };
// digging with the treasure spade
F.onDig = async (x, y) => {
  F.busy = true;
  sfx('bump');
  const i = digAt(x, y);
  if (i < 0) { await say(null, L('挖了一會兒……什麼也沒有。', 'You dig for a while... nothing.')); F.busy = false; return; }
  S.flags['dug' + (i + 1)] = true;
  const prize = DIG[i][1];
  if (prize === 'goldmaw') {
    await say(null, L('鏟子敲到了什麼硬硬的東西……是一隻巨大的金色螃蟹！', 'The spade strikes something hard... a gigantic golden crab!'));
    await runBattle('goldmaw', { bg: 'desert' });
    sfx('chest'); addItem('giantbelt'); S.gold += 20000;
    await say(null, L('螃蟹守著的寶箱裡有「巨人腰帶」和 20000 金幣！', "The chest the crab guarded holds a Giant's Belt and 20000 gold!"));
  } else { sfx('chest'); addItem(prize); await say(null, L(`挖到了寶箱！得到了「${nm(ITEMS[prize])}」！`, `You dig up a chest! Found ${nm(ITEMS[prize])}!`)); }
  F.busy = false;
};
F.onStep = () => {
  if (S.steps % 6 === 0) for (const m of S.members) if (m.st.poison && m.hp > 1) { m.hp--; FX.flash = 3; FX.flashN = 6; FX.flashCol = '#a040c0'; }
};
F.onBoard = () => playMusic('airship');
F.onLand = () => playMusic(mapMusic());

async function warpTo(to, x, y, dir, keepDark) {
  if (!keepDark || T.dark < 1) await trans('out', 14);
  const wasFlying = F.flying;
  if (MAPS[to] && !MAPS[to].world) F.flying = false;
  loadMap(to, x, y, dir);
  playMusic(F.flying ? 'airship' : mapMusic());
  await trans('in', 14);
  void wasFlying;
}
async function runBattle(troop, opts = {}) {
  if (typeof troop === 'string') troop = BOSSES[troop];
  sfx('encounter');
  stopMusic();
  await trans('battle', 34);
  scene = 'battle';
  T.dark = 0;
  const r = await startBattle(troop, opts);
  if (r === 'lose' && opts.noGameOver) { for (const m of S.members) if (m.hp <= 0) m.hp = 1; }
  else if (r === 'lose') { gameOver(); return new Promise(() => {}); }
  scene = 'field';
  T.dark = 1;
  playMusic(F.flying ? 'airship' : mapMusic(), { restart: true });
  await trans('in', 16);
  return r;
}

// ---------- title ----------
const title = { t: 0, sel: 0, ready: false };
function updateTitle() {
  title.t++;
  if (!title.ready) { if (input.anyPressed()) { title.ready = true; sfx('ok'); } return; }
  if (UI.active || T.job) return;
  const opts = titleOpts();
  if (input.repeat('down')) { title.sel = (title.sel + 1) % opts.length; sfx('cursor'); }
  if (input.repeat('up')) { title.sel = (title.sel + opts.length - 1) % opts.length; sfx('cursor'); }
  if (input.pressed('a')) {
    if (opts[title.sel].disabled) { sfx('buzz'); return; }
    sfx('ok');
    const id = opts[title.sel].id;
    if (id === 'new') newGame();
    else if (id === 'plus') newGame(true);
    else if (id === 'lang') setLang(LANG === 'en' ? 'zh' : 'en');
    else continueGame();
  }
  if (input.pressed('b')) title.ready = false;
}
const titleOpts = () => {
  const o = [{ id: 'new', label: L('新的旅程', 'New Game') }, { id: 'cont', label: hasSave('r') ? L('從中斷處繼續', 'Resume') : L('繼續旅程', 'Continue'), disabled: !hasSave(0) && !hasSave('r') }];
  if (hasSave(1)) o.push({ id: 'plus', label: L('再一次的旅程（繼承）', 'New Game+') });
  o.push({ id: 'lang', label: LANG === 'en' ? 'Language: English' : '語言：中文' });
  return o;
};
function bigText(s, x, y, top, bot, scale = 2) {
  const w = textW(s) + 4, c = canvas(w, 16);
  c.x.drawImage(gfx.glyphs(s, '#ffffff'), 1, 0);
  const id = c.x.getImageData(0, 0, w, 16), d = id.data;
  for (let yy = 0; yy < 16; yy++) for (let xx = 0; xx < w; xx++) {
    const i = (yy * w + xx) * 4;
    if (d[i + 3] > 110) { const t = Math.floor((yy / 13) * 3) / 3; d[i] = top[0] + (bot[0] - top[0]) * t; d[i + 1] = top[1] + (bot[1] - top[1]) * t; d[i + 2] = top[2] + (bot[2] - top[2]) * t; d[i + 3] = 255; } else d[i + 3] = 0;
  }
  c.x.putImageData(id, 0, 0);
  const o = canvas(w + 2, 18);
  for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2], [2, 2]]) o.x.drawImage(tint(c, '#000000'), dx, dy);
  o.x.drawImage(c, 1, 1);
  ctx.drawImage(o, Math.round(x - (o.width * scale) / 2), y, o.width * scale, o.height * scale);
}
function drawSky(t) {
  ctx.fillStyle = '#000018'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const x = (i * 97 + 13) % W, y = (i * 61) % 130; if ((t + i * 11) % 120 < 100) { ctx.fillStyle = i % 7 ? '#5c5c9c' : '#fcfcfc'; ctx.fillRect(x, y, 1, 1); } }
  // the white moon alone: the Ember is gone
  ctx.fillStyle = '#fcfce0'; ctx.beginPath(); ctx.arc(196, 44, 14, 0, 7); ctx.fill();
  ctx.fillStyle = '#000018'; ctx.beginPath(); ctx.arc(203, 40, 13, 0, 7); ctx.fill();
  // the Oathfire Sea: dark water full of red embers, rising and fading in rows
  for (let y = 150; y < H; y++) { const k = (y - 150) / (H - 150); ctx.fillStyle = k < 0.33 ? '#100820' : k < 0.66 ? '#180828' : '#200830'; ctx.fillRect(0, y, W, 1); }
  for (let i = 0; i < 60; i++) {
    const y = 152 + ((i * 37) % 70), x = (i * 53 + Math.floor(t / (6 + (i % 5))) * (i % 2 ? 1 : -1)) % W;
    const on = (t + i * 17) % 90 < 60;
    if (on) { ctx.fillStyle = i % 4 ? '#c82800' : '#fc9838'; ctx.fillRect((x + W) % W, y, i % 3 ? 2 : 3, 1); }
  }
  // a ship on the horizon
  ctx.fillStyle = '#000000';
  ctx.fillRect(40, 146, 34, 5); ctx.fillRect(44, 151, 26, 2);
  ctx.fillRect(56, 120, 2, 26); ctx.beginPath(); ctx.moveTo(58, 122); ctx.lineTo(72, 140); ctx.lineTo(58, 140); ctx.fill();
  ctx.beginPath(); ctx.moveTo(56, 124); ctx.lineTo(44, 140); ctx.lineTo(56, 140); ctx.fill();
  if ((t >> 5) % 3) { ctx.fillStyle = '#f8b800'; ctx.fillRect(66, 147, 2, 2); }
  // the horizon line
  ctx.fillStyle = '#301040'; ctx.fillRect(0, 150, W, 1);
}
function drawTitle() {
  const t = title.t;
  drawSky(t);
  if (isEn()) { bigText('THE ASHEN VOW II', W / 2, 64, [252, 252, 252], [248, 120, 88], 2); text('The Oathfire Sea', W / 2, 102, '#f8b878', { align: 'center' }); text('灰誓騎士Ⅱ　誓火之海', W / 2, 118, '#c0a8a0', { align: 'center' }); }
  else { bigText('灰誓騎士Ⅱ', W / 2, 58, [252, 252, 252], [248, 120, 88], 3); text('誓火之海', W / 2, 106, '#f8b878', { align: 'center' }); text('THE ASHEN VOW II  The Oathfire Sea', W / 2, 122, '#c0a8a0', { align: 'center' }); }
  if (!title.ready) {
    if ((t >> 5) % 2) text('PRESS START', W / 2, 150, '#ffffff', { align: 'center' });
    text((touchUI() ? L('A 決定　B 取消　選單鈕 選單', 'A: OK   B: Cancel   MENU: Menu') : L('Z 決定　X 取消　C 選單', 'Z: OK   X: Cancel   C: Menu')), W / 2, 196, '#a0a0c0', { align: 'center' });
  } else {
    const opts = titleOpts();
    const bw = Math.max(128, ...opts.map((o) => textW(o.label) + 40)), by = 136 - (opts.length - 3) * 17;
    windowBox(W / 2 - bw / 2, by, bw, 11 + opts.length * 17);
    opts.forEach((o, i) => text(o.label, W / 2 - bw / 2 + 24, by + 7 + i * 17, o.disabled ? '#8088a8' : '#f8f8f8'));
    ctx.drawImage(HAND, W / 2 - bw / 2 + 8 + ((t >> 3) % 2), by + 8 + title.sel * 17);
  }
  text(L('© 2026 原創作品', '© 2026 An original game'), W / 2, H - 14, '#7c7ca0', { align: 'center', shadow: null });
}

// ---------- prologue ----------
const PRO = () => (isEn() ? [
  'Three years have passed since',
  'the bell of Belltoll rang out.',
  '',
  'The red moon, the Ember, went out.',
  'But it did not vanish. It broke,',
  'and its embers fell into the sea.',
  '',
  'Now the southern sea glows red',
  'at night. Sailors call it',
  'the Oathfire Sea...',
] : [
  '鐘鳴村的鐘聲響徹大地，',
  '已經過了三年。',
  '',
  '紅色的「燼月」熄滅了。',
  '可它並沒有消失——它碎了，',
  '碎片落進了南方的大海。',
  '',
  '從此，南方的海在夜裡發著紅光。',
  '水手們叫它——',
  '「誓火之海」……',
]);
const intro = { t: 0 };
async function newGame(plus = false) {
  await trans('out', 30);
  if (plus) { const old = saveInfo(1); reset(); if (old) resetPlus(old); } else reset();
  addMember('hale', 1);
  // three years of peace: the Dawn Knight carries a plain sword again
  S.members[0].equip.weapon = 'ironsword';
  scene = 'intro'; intro.t = 0; intro.leaving = false;
  playMusic('prelude', { restart: true });
  T.dark = 0;
}
function updateIntro() {
  intro.t++;
  const done = intro.t > PRO().length * 46 + 220;
  if ((input.pressed('a') || done) && !T.job && !intro.leaving) {
    intro.leaving = true;
    (async () => {
      await trans('out', 30);
      scene = 'field';
      loadMap('kestrel', 15, 20, 'u');
      F.banner = 0;
      playMusic('town');
      await trans('in', 30);
      F.runScript('opening');
    })();
  }
}
function drawIntro() {
  drawSky(intro.t);
  ctx.fillStyle = 'rgba(0,0,16,0.55)'; ctx.fillRect(0, 0, W, H);
  PRO().forEach((l, i) => {
    const a = Math.max(0, Math.min(1, (intro.t - i * 46) / 40));
    if (a <= 0) return;
    ctx.globalAlpha = a;
    text(l, W / 2, 18 + i * 16, '#e8e8f8', { align: 'center' });
  });
  ctx.globalAlpha = 1;
}

// ---------- continue / game over ----------
async function continueGame() {
  await trans('out', 20);
  const slot = hasSave('r') ? 'r' : 0;
  if (!load(slot)) { await trans('in', 10); return; }
  dropSave('r');
  scene = 'field';
  F.flying = false;
  loadMap(S.map, S.x, S.y, S.dir);
  playMusic(mapMusic());
  await trans('in', 20);
}
const over = { t: 0 };
function gameOver() {
  scene = 'over'; over.t = 0; T.dark = 0; UI.clear(); F.busy = false;
  playMusic('gameover', { restart: true });
}
function updateOver() {
  over.t++;
  if (over.t > 90 && input.pressed('a') && !T.job) {
    (async () => { await trans('out', 30); scene = 'title'; title.ready = false; playMusic('title'); await trans('in', 30); })();
  }
}
function drawOver() {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = Math.min(1, over.t / 60);
  bigText('GAME OVER', W / 2, 80, [248, 96, 96], [160, 24, 40], 2);
  text(L('灰燼散去，誓言未竟……', 'The ashes scatter; the vow unkept...'), W / 2, 130, '#c0c0d0', { align: 'center' });
  if (over.t > 90 && (over.t >> 5) % 2) text(K(L('按 Z 回到標題畫面', 'Press Z to return to the title')), W / 2, 170, '#f8f8f8', { align: 'center' });
  ctx.globalAlpha = 1;
}

// ---------- ending ----------
// the epilogue (story3.js) walks through its own scenes, then the credits roll
async function ending() {
  stopMusic(1);
  await trans('out', 60, '#ffffff');
  T.col = '#000';
  S.flags.cleared = true;
  await SCRIPTS.epilogue(E);
  await trans('out', 60);
  scene = 'credits'; credits.t = 0;
  playMusic('finale', { restart: true });
  T.dark = 0;
  // the cleared game carries on in Haven (the sea cave is open), and seeds New Game+
  S.map = 'haven'; S.x = 13; S.y = 16; S.dir = 'u';
  fullHeal();
  save(1); save(0);
}
const CREDITS = () => (isEn() ? [
  ['THE ASHEN VOW II', 'big'], ['The Oathfire Sea'], ['灰誓騎士Ⅱ 誓火之海'], [''], [''],
  ['- CAST -', 'y'], ['Hale, the Dawn Knight'], ['Sela, thief of Whitesail'], ['Owen, scholar of beasts'], ['Rowan, ranger of Thrush'], ['Cade, the Oath Knight'],
  ['Dorrin, artisan of Kestrel'], ['Tal, monk of Salt'], ['Miel, sister of Wenmere'], ['Nyra, caller of Thornby'], ['Brin of the Dawnguard'], ['Ilse, Namekeeper'], [''],
  ['Serand, the Oathwright'], ['Knight-Captain Velis'], ['Toby'], ['and the Judging Moon'], [''], [''],
  ['- ART -', 'y'], ['Characters and monsters: Ctske,'], ['Erbarlow, devurandom'], ['Monsters: Emerald (Heather Harvey),'], ['NES colours by ImogiaGames'], ['More monsters: Redshrike,'], ['NES version by devurandom;'], ['ImogiaGames (after Redshrike, Balmer,'], ['MoikMellah, Umplix, codeinfernogames,'], ['devnewton, titleknown, artisticdude,'], ['Spring Spring, Technopeasant)'], ['Tiles: Demetrius (Nestor), devurandom'], ['Icons: ETTiNGRiNDER'], [''],
  ['- MUSIC -', 'y'], ['"Generic 8-bit JRPG Soundtrack"'], ['by AVGVSTA (CC-BY)'], [''], ['Font: Cubic 11'], ['Hosted by OpenGameArt.org'], [''], [''],
  ['THANK YOU FOR PLAYING!', 'y'], [''], [''], ['THE END', 'big'],
] : [
  ['灰誓騎士Ⅱ', 'big'], ['誓火之海'], ['THE ASHEN VOW II'], [''], [''],
  ['— 登場人物 —', 'y'], ['海爾　曙光騎士'], ['瑟拉　白帆港的盜賊'], ['歐文　魔物學者'], ['蘿溫　畫眉村的遊俠'], ['凱德　誓約騎士'],
  ['朵琳　紅隼港的機巧師'], ['塔爾　沙爾特的武僧'], ['蜜兒　文湖的修女'], ['奈菈　荊棘村的喚靈師'], ['布琳　曙衛隊'], ['伊爾賽　記名師'], [''],
  ['誓約者瑟蘭德'], ['維莉絲團長'], ['托比'], ['以及　審月'], [''], [''],
  ['— 美術 —', 'y'], ['人物與怪物：Ctske、Erbarlow、devurandom'], ['怪物：Emerald (Heather Harvey)'], ['NES 配色：ImogiaGames'], ['更多怪物：Redshrike'], ['（NES 版：devurandom）'], ['ImogiaGames（改編自 Redshrike、Balmer、'], ['MoikMellah、Umplix、codeinfernogames、'], ['devnewton、titleknown、artisticdude、'], ['Spring Spring、Technopeasant）'], ['地圖：Demetrius (Nestor)、devurandom'], ['圖示：ETTiNGRiNDER'], [''],
  ['— 音樂 —', 'y'], ['「Generic 8-bit JRPG Soundtrack」'], ['AVGVSTA (CC-BY)'], [''], ['字型：俐方體11號 (Cubic 11)'], ['素材來自 OpenGameArt.org'], [''], [''],
  ['感謝你的遊玩！', 'y'], [''], [''], ['—— 完 ——', 'big'],
]);
const credits = { t: 0 };
function updateCredits() {
  credits.t++;
  const end = CREDITS().length * 18 * 2 + H * 2;
  if (credits.t > end && input.pressed('a') && !T.job) {
    (async () => { await trans('out', 40); scene = 'title'; title.ready = false; playMusic('title'); await trans('in', 40); })();
  }
}
function drawCredits() {
  drawSky(credits.t);
  ctx.fillStyle = 'rgba(0,0,16,0.6)'; ctx.fillRect(0, 0, W, H);
  const y0 = H - credits.t / 2, list = CREDITS();
  list.forEach(([s, k], i) => {
    let y = y0 + i * 18;
    if (k === 'big' && i === list.length - 1) y = Math.max(y, 90);
    if (y < -20 || y > H) return;
    if (k === 'big') bigText(s, W / 2, y - 6, [252, 252, 252], [248, 120, 88], 2);
    else text(s, W / 2, y, k === 'y' ? '#f8e070' : '#e8e8f8', { align: 'center' });
  });
  [...S.members, ...S.reserve].forEach((m, i) => { const fr = sprite(spriteOf(m)).r[Math.floor(credits.t / 8) % 4]; ctx.drawImage(fr, ((credits.t * 0.5 + 40 - i * 20) % (W + 120)) - 40, H - 30); });
}

// ---------- the loop ----------
let acc = 0, last = performance.now();
function step() {
  pollInput();
  uiTick();
  updateTrans();
  if (FX.flash > 0) FX.flash--;
  if (scene === 'field' || scene === 'battle') S.time++;
  if (UI.active) UI.update();
  switch (scene) {
    case 'title': updateTitle(); break;
    case 'intro': updateIntro(); break;
    case 'field': if (!T.job) updateField(); else F.frame++; break;
    case 'battle': updateBattle(); break;
    case 'over': updateOver(); break;
    case 'credits': updateCredits(); break;
  }
  if (onStep) onStep();
  endInput();
}
function draw() {
  switch (scene) {
    case 'boot': ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); text('Loading…', W / 2, H / 2 - 6, '#fff', { align: 'center' }); break;
    case 'title': drawTitle(); break;
    case 'intro': drawIntro(); break;
    case 'field': drawField(); break;
    case 'battle': drawBattle(); break;
    case 'over': drawOver(); break;
    case 'credits': drawCredits(); break;
  }
  // words stay readable over a faded-out screen
  drawTrans();
  UI.draw();
}
function frame(now) {
  acc += Math.min(100, now - last); last = now;
  let n = 0;
  const steps = G.turbo || 1;
  while (acc >= 1000 / 60 && n < 4 * steps) { for (let k = 0; k < steps; k++) step(); acc -= 1000 / 60; n += steps; }
  if (n) { draw(); gfx.present(!document.body.classList.contains('noscan')); }
  requestAnimationFrame(frame);
}
// iOS closes hidden tabs without warning. On a phone or tablet, hiding the page during free play keeps
// a resume point that Continue offers next time; coming back to the page (or hiding it in a scene
// that cannot be resumed) drops it again, so it only outlives a tab that really was closed.
const coarse = (() => { try { return navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } })();
const inGame = () => scene !== 'title' && scene !== 'boot';
function suspend() {
  if (!coarse) return;
  if (scene === 'field' && !F.busy && !F.flying && !UI.active && !T.job) save('r');
  else if (inGame()) dropSave('r');
}
addEventListener('pagehide', suspend);
document.addEventListener('visibilitychange', () => { if (document.hidden) suspend(); else if (inGame()) dropSave('r'); });

const unlock = () => initAudio();
addEventListener('keydown', unlock); addEventListener('pointerdown', unlock); addEventListener('touchstart', unlock);

async function boot() {
  try { await document.fonts.load('12px Cubic11'); } catch (e) { /* fall back */ }
  await new Promise((r) => setTimeout(r, 30));
  setupTouch();
  scene = 'title';
  playMusic('title');
  window.READY = 1;
}
requestAnimationFrame(frame);
boot();

// hooks for automated checks
Object.assign(G, {
  solidAt, solidKind, T, newGame, continueGame, loadMap, trans, runBattle, E, addMember, stats, fullHeal, WORLD, MAPS, DIG, autoTrain,
  go(map, x, y, dir = 'd') { scene = 'field'; T.dark = 0; F.flying = !!(MAPS[map].sky); loadMap(map, x, y, dir); playMusic(MAPS[map].music); },

  setScene(s) { scene = s; },
  async sim(troop, opts = {}) { if (typeof troop === 'string') troop = BOSSES[troop]; scene = 'battle'; T.dark = 0; const r = await startBattle(troop, opts); scene = 'field'; return r; },
  uiActive: () => UI.active,
  // a walking route avoiding walls, for automated checks
  route(tx, ty) {
    const { w, h } = F.map, sx = F.p.x, sy = F.p.y, prev = new Map(), q = [[sx, sy]];
    const solid = (x, y) => x < 0 || y < 0 || x >= w || y >= h || (G.solidAt && G.solidAt(x, y)) || F.ents.some((e) => !e.gone && (e.type === 'warp' || e.type === 'trigger') && e.x === x && e.y === y);
    prev.set(sx + ',' + sy, null);
    while (q.length) { const [x, y] = q.shift(); if (x === tx && y === ty) break; for (const [dx, dy, d] of [[0, -1, 'u'], [0, 1, 'd'], [-1, 0, 'l'], [1, 0, 'r']]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (prev.has(k) || (solid(nx, ny) && !(nx === tx && ny === ty))) continue; prev.set(k, [x, y, d]); q.push([nx, ny]); } }
    let k = tx + ',' + ty, out = '';
    if (!prev.has(k)) return null;
    while (prev.get(k)) { const [x, y, d] = prev.get(k); out = d + out; k = x + ',' + y; }
    return out;
  },
  idle: () => scene === 'field' && !F.busy && !UI.active && !T.job,
});
void menu; void notice; void currentSong; void talk; void heroName; void stats;
