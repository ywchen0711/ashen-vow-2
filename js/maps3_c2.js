// Chapters 2 and 3: the Petrel's deck, Whitesail's harbour, the Undercity, the city of Whitesail and its jail;
// Haven (which grows back as it is rebuilt) and the old windmill.
import { L } from './i18n.js';
import { grid, npc, warp, chest, trig, save, def, fishspot, ashened } from './maps.js';

const nm = (zh, en) => () => L(zh, en);

// ---------- a little drawing kit for the bigger maps: rows built by stamping, so every row is the same width ----------
const blank = (w, h, ch) => Array.from({ length: h }, () => Array(w).fill(ch));
// stamp a string at (x, y); a space leaves what is there
const put = (g, x, y, s) => { for (let i = 0; i < s.length; i++) if (s[i] !== ' ' && g[y] && x + i < g[y].length) g[y][x + i] = s[i]; };
const fill = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g[y] && x < g[y].length) g[y][x] = ch; };
const rowsOf = (g) => g.map((r) => r.join(''));
// a house front: two rows of roof, then a wall with windows and a door (at x + door)
function house(g, x, y, w, door, roof = 'R', wall = '#', win = 'w', dch = 'd') {
  fill(g, x, y, x + w - 1, y + 1, roof);
  for (let i = 0; i < w; i++) g[y + 2][x + i] = i === door ? dch : i % 2 ? win : wall;
}

// =====================================================================================
// chapter 2: the voyage
// =====================================================================================
def('petrel_deck', {
  name: nm('海燕號　甲板', 'The Petrel, Deck'), music: 'airship', night: true, weather: 'embers', safe: true,
  build: () => grid([
    '~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~##~~~~~~~~~~',
    '~~~~~~##++##~~~~~~~~',
    '~~~~~#++++++#~~~~~~~',
    '~~~~#++x++x++#~~~~~~',
    '~~~~#++++++++#~~~~~~',
    '~~~~#+++a++++#~~~~~~',
    '~~~~#++++++++#~~~~~~',
    '~~~~#+x++++x+#~~~~~~',
    '~~~~~#++++++#~~~~~~~',
    '~~~~~~######~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~',
  ], { '~': 'emberwater' }, { id: 'petrel_deck', night: true, weather: 'embers' }),
});

// Whitesail's outer harbour, under the city wall: the gate where outsiders must swear
def('ws_harbour', {
  name: nm('白帆港　外港', 'Whitesail, Outer Harbour'), music: 'town', night: true,
  build: () => grid([
    'YYYYYYYYYYMMYYYYYYYYYYYY',
    'YYYYYYYYY1MM2YYYYYYYYYYY',
    'cccccLcccc44c3cccLcccccc',
    'cxxcccccccccccccccccxxcc',
    'ccccccccccccccccccccxccc',
    'cccc5ccccccccccccccccccc',
    'ccccccccccc9cccccccccccc',
    'cxccccccccccccccc6cccccc',
    'cccvccccccccccccccccLccc',
    'cccccccccccccccccccccccc',
    'Lxcccccccccccc++cccccccL',
    '~~~~~~~~~~~~~~++~~~~~~~~',
    '~~~~~~~~~~~~~f++~~~~~~~~',
    '~~~~~~~~~~~~~~++~~~~~~~~',
    '~~~~~~~~~~~~~~++~~~~~~~~',
    '~~~~~~~~~~~~~~+7~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~',
  ], {
    'Y': 'marblewall', 'M': 'marble',
    '1': npc('marble', 'ws_gate1', 'soldier2', 'c2_gateguard', { fixed: true, dir: 'd', look: { sat: 0.3, lum: 1.3 } }),
    '2': npc('marble', 'ws_gate2', 'soldier2', 'c2_gateguard', { fixed: true, dir: 'd', look: { sat: 0.3, lum: 1.3 } }),
    '3': npc('cobble', 'ws_oathpriest', 'devout2', 'c2_oathpriest', { fixed: true, dir: 'd', look: { sat: 0.15, lum: 1.4 } }),
    '4': trig('cobble', 'c2_gate'),
    '5': npc('cobble', 'ws_minnow', 'boy', 'c2_minnow', { look: { hue: 120 } }),
    '6': npc('cobble', 'ws_nightfisher', 'd_oldman', 'c2_nightfisher', { fixed: true, dir: 'd' }),
    '7': npc('plank', 'ws_deckhand', 'scout4', 'c2_deckhand', { fixed: true, dir: 'u' }),
    '9': save('cobble'),
    'f': fishspot('water', 'sea'),
    'v': warp('stairs', 'undercity1', 1, 2, 'd', { need: (fl) => fl.c2_grate, msg: () => L('鏽蝕的鐵柵欄。底下傳來流水聲和臭味。', 'A rusted iron grate. Running water and a stench come up from below.') }),
  }, { id: 'ws_harbour', night: true }),
});

// the Undercity: Whitesail's sewers
def('undercity1', {
  name: nm('白帆港　地下水道', 'The Undercity'), music: 'dungeon', dark: 0.4,
  build: () => grid([
    'KKKKKKKKKKKKKKKKKKKKKKKK',
    'K^OOOOOOK~~~~~~~KOOOOOOK',
    'KOOOOOOOK~~~~~~~KOO1OOOK',
    'KOOKKKOOK~~++~~~KOOOOOOK',
    'KOOK2KOOOO++OOOOOOOKKOOK',
    'KOOKOKOOK~~++~~~KOOK3OOK',
    'KOOOOOOOK~~~~~~~KOOKKOOK',
    'KKKKOKKKK~~~~~~~KKKKKOKK',
    'K~~~O~~~~~~~~~~~~~~~~O~K',
    'K~~~+~~~~~~~~~~~~~~~~+~K',
    'K~~~O~~~~~~~~~~~~~~~~O~K',
    'KKKKOKKKKKKKKKKKKKKKKOKK',
    'KOOOOOOOOOOOOOKOOOOOOOOK',
    'KOOKKKKKKKKOOOKOOKKKKKOK',
    'KOOK4OOOOOKOOOOOOK5OOKOK',
    'KOOOOOOOOOKOOOKOOOOOOOvK',
    'KKKKKKKKKKKKKKKKKKKKKKKK',
  ], {
    '~': 'swamp',
    '^': warp('bstairs', 'ws_harbour', 3, 9, 'd'),
    '1': chest('rockfloor', 'uc1_a', 'ore1', 2),
    '2': chest('rockfloor', 'uc1_b', 'ashsalve', 2),
    '3': chest('rockfloor', 'uc1_c', 'ether', 1),
    '4': chest('rockfloor', 'uc1_d', 'potion', 3),
    '5': chest('rockfloor', 'uc1_e', 'ore1', 1),
    'v': warp('stairs', 'undercity2', 1, 2, 'd'),
  }, { id: 'undercity1', zone: () => 'sewer', dark: 0.4 }),
});
def('undercity2', {
  name: nm('白帆港　地下水道深處', 'The Undercity, Depths'), music: 'dungeon', dark: 0.4,
  build: () => grid([
    'KKKKKKKKKKKKKKKKKKKKKK',
    'K^OOOOOKOOOOOOOOOOOOOK',
    'KOOOOOOKOKKKKKKKKKKOOK',
    'KOOKKOOKOK~~~~~~~~KOOK',
    'KOOK1OOOOK~~~~~~~~KOOK',
    'KOOKKKKKKK~~~~~~~~KOOK',
    'KOOOOOOOOK~~~~~~~~KOOK',
    'KKKKKKKOOK~~~~~~~~KOOK',
    'KOOOOOOOOK~~OOOO~~KOOK',
    'KOO9OOOOOK~~OOOO~~KOOK',
    'KOOOOOOOOK~~OOOO~~KOOK',
    'KOOOOOOOOOOOOOOOOOOOOK',
    'KKKKKKKKKKKK4444KKKKKK',
    'KKKKKKKKKKKKOOvOKKKKKK',
    'KKKKKKKKKKKKKKKKKKKKKK',
  ], {
    '~': 'swamp',
    '^': warp('bstairs', 'undercity1', 21, 15, 'l'),
    '1': chest('rockfloor', 'uc2_a', 'hipotion', 1),
    '9': save('rockfloor'),
    '4': trig('rockfloor', 'c2_gatorfight', { once: 'c2_gator' }),
    'v': trig('stairs', 'c2_climb'),
  }, { id: 'undercity2', zone: (x, y) => (y < 11 ? 'sewer' : null), dark: 0.4 }),
});

// =====================================================================================
// the city of Whitesail (night until chapter 2 is done)
// =====================================================================================
function whitesail(f) {
  const W = 30, H = 24, g = blank(W, H, 'c');
  fill(g, 0, 0, W - 1, 2, '~');
  put(g, 10, 1, '++'); put(g, 10, 2, '++'); put(g, 9, 2, 'f');
  put(g, 0, 3, 'cxxccccccc++cccccccccccccxxccc');
  put(g, 0, 4, 'ccccccLcccccccccc0ccccLcccccPc');
  // the shop and the inn, with counters in front
  house(g, 1, 5, 6, 3, 'R', 'Y', 'w', 'D'); put(g, 1, 9, 'kkk'); put(g, 1, 10, '+1+');
  house(g, 23, 5, 6, 3, 'R', 'Y', 'w', 'D'); put(g, 25, 9, 'kkk'); put(g, 25, 10, '+2+');
  // the Concord chapel
  house(g, 10, 5, 10, 5, 'R', 'Y', 'w', 'D');
  put(g, 14, 9, '4');
  // the square: marble, with three grey figures set up as a warning
  fill(g, 9, 10, 20, 16, 'M');
  put(g, 12, 13, '5'); put(g, 15, 12, '6'); put(g, 18, 13, '7');
  put(g, 10, 11, 'I'); put(g, 19, 11, 'I'); put(g, 10, 15, 'I'); put(g, 19, 15, 'I');
  // the well the Undercity ladder comes up through
  put(g, 5, 14, 'v'); put(g, 4, 14, 'L');
  // the smithy and the jail on the east side, houses on the west
  house(g, 23, 12, 6, 2, 'r', 'Y', 'w', 'D'); put(g, 25, 15, '3');
  house(g, 23, 17, 6, 3, 'r', 'K', 'w', 'J'); put(g, 24, 20, 'E');
  house(g, 1, 17, 6, 3, 'r', 'Y', 'w', 'D');
  house(g, 9, 18, 5, 2, 'R', 'Y', 'w', 'D');
  // people, chests, the save point
  put(g, 7, 11, '8'); put(g, 21, 16, '9'); put(g, 16, 19, 'A'); put(g, 3, 12, 'B'); put(g, 6, 21, 'G');
  put(g, 16, 17, 'S'); put(g, 28, 3, 'C'); put(g, 1, 21, 'H');
  put(g, 8, 20, 'L'); put(g, 21, 20, 'L');
  // the south wall and gate
  fill(g, 0, 23, W - 1, 23, 'Y'); put(g, 14, 23, '<<');
  put(g, 12, 22, 'N'); put(g, 17, 22, 'N');
  return grid(rowsOf(g), {
    'Y': 'marblewall', 'M': 'marble', 'I': 'marblepillar', 'R': 'whiteroof', 'D': 'door2', 'K': 'barrackwall', 'P': 'lamp',
    'J': warp('door2', 'ws_jail', 10, 12, 'u', { need: (fl) => !fl.c2_done, msg: () => L('監牢的門上了三道鎖。', 'The jail door is locked three times over.') }),
    'f': fishspot('water', 'sea'),
    '0': npc('cobble', 'ws_quayfisher', 'scout1', 'ws_quay', { fixed: true, dir: 'u' }),
    '1': npc('plank', 'ws_shop', 'bard3', 'ws_shop', { fixed: true, dir: 'u' }),
    '2': npc('plank', 'ws_inn', 'mychars3', 'ws_inn', { fixed: true, dir: 'u' }),
    '3': npc('cobble', 'ws_smith', 'd_bald', 'ws_smith', { fixed: true, dir: 'd', look: { hue: 30 } }),
    '4': npc('cobble', 'ws_priest', 'devout2', 'ws_priest', { fixed: true, dir: 'd', look: { sat: 0.15, lum: 1.4 } }),
    '5': ashened('marble', 'ws_statue1', 'mychars2', 'ws_statue1'),
    '6': ashened('marble', 'ws_statue2', 'bard5', 'ws_statue2'),
    '7': ashened('marble', 'ws_statue3', 'boy', 'ws_statue3'),
    '8': npc('cobble', 'ws_mother', 'bard1', 'ws_mother', { wander: true, look: { hue: -40 } }),
    '9': npc('cobble', 'ws_docker', 'mychars6', 'ws_docker', { wander: true }),
    'A': npc('cobble', 'ws_clerk', 'conjurer1', 'ws_clerk', { wander: true, look: { sat: 0.4, lum: 1.2 } }),
    'B': npc('cobble', 'ws_oldwoman', 'devout5', 'ws_oldwoman'),
    'G': npc('cobble', 'ws_girl', 'devout1', 'ws_girl', { wander: true, look: { hue: 90 } }),
    'E': npc('cobble', 'ws_jailguard', 'soldier2', 'ws_jailguard', { fixed: true, dir: 'd', look: { sat: 0.3, lum: 1.3 } }),
    'N': npc('cobble', 'ws_southguard', 'soldier2', 'ws_southguard', { fixed: true, dir: 'u', look: { sat: 0.3, lum: 1.3 } }),
    'C': chest('cobble', 'ws_a', 'featherhat', 1),
    'H': chest('cobble', 'ws_b', 'ether', 1),
    'S': save('cobble'),
    'v': trig('stairs', 'c2_down'),
    '<': warp('cobble', 'world', 12, 13, 'd', { need: (fl) => fl.c2_done, msg: () => L('夜裡城門關著。衛兵說：「天亮之前，誰也不准出城。」', 'The gate is shut for the night. The guard says, "Nobody leaves before dawn."')
      + (f.has_owen ? L('\n（歐文說過：他牢房後面的排水溝通到城外。回監牢，到歐文原本的牢房去。）', "\n(Owen said the drain behind his cell leads out of the city. Go back to the jail, to Owen's old cell.)")
        : f.c2_patrol ? L('\n（城門出不去。也許監牢裡有人知道別的路。）', '\n(Not through the gate. Someone in the jail might know another way.)') : '') }),
  }, { id: 'whitesail', night: !f.c2_done });
}
def('whitesail', { name: nm('白帆港', 'Whitesail'), music: 'town', safe: true, build: whitesail });
def('ws_jail', {
  name: nm('白帆港　監牢', 'Whitesail Jail'), music: 'villain', dark: 0.3,
  build: () => grid([
    'KKKKKKKKKKKKKKKKKKKK',
    'KOOOKOOOKOOOKOOOOOOK',
    'KO3OKO4OKO7OKO5O6OOK',
    'KOOOKOOOKOOOKOOOOOOK',
    'KIAIKIBIKICIKKKDKKKK',
    'KOOOOOOOOOOOOOOOOOOK',
    'KOOOOOOOOOOOOOOOOOOK',
    'KOOOOOOOOOOOOOOOOOOK',
    'KOOOOOOOOOOOOOOOOOOK',
    'KKKKKKKK888KKKKKKKKK',
    'KOOOOOOOOOOOOO1OOOOK',
    'KOOOOOOOOOOOOaOOOOOK',
    'KOOOOOOOOOOOOOOOOOOK',
    'KKKKKKKKKK<KKKKKKKKK',
  ], {
    'K': 'barrackwall', 'O': 'barrackfloor', 'I': 'pillar',
    '3': { k: 'barrackfloor', e: { type: 'npc', id: 'ws_tobywall', sprite: null, talk: 'c2_tobywall' } },
    '6': chest('barrackfloor', 'wj_a', 'ether', 2),
    '5': chest('barrackfloor', 'wj_b', 'thiefgarb', 1),
    '4': npc('barrackfloor', 'ws_owen', 'conjurer3', 'c2_owendoor', { fixed: true, dir: 'd', cond: (fl) => !fl.has_owen }),
    '7': ashened('barrackfloor', 'ws_prisoner', 'mychars0', 'c2_prisoner'),
    'A': { k: 'barrackfloor', e: { type: 'npc', id: 'cell_a', sprite: null, talk: 'c2_tobycell', fixed: true } },
    'B': { k: 'barrackfloor', e: { type: 'npc', id: 'cell_b', sprite: null, talk: 'c2_owendoor', fixed: true } },
    'C': { k: 'barrackfloor', e: { type: 'npc', id: 'cell_c', sprite: null, talk: 'c2_cellc', fixed: true } },
    'D': { k: 'door2', e: { type: 'npc', id: 'ws_store', sprite: null, talk: 'c2_store', fixed: true, cond: (fl) => !fl.c2_keys } },
    '8': trig('barrackfloor', 'c2_patrol', { once: 'c2_patrol' }),
    '1': npc('barrackfloor', 'ws_jailer', 'soldier4', 'c2_jailer', { fixed: true, dir: 'd', look: { sat: 0.4, lum: 1.1 } }),
    'a': 'table',
    '<': warp('barrackfloor', 'whitesail', 26, 20, 'd'),
  }, { id: 'ws_jail', dark: 0.3 }),
});

// =====================================================================================
// chapter 3: Haven, rebuilt in stages (S.flags.haven 0..5), and the old windmill
// =====================================================================================
// a burned plot: ash and charred beams
function ruin(g, x, y) { put(g, x, y, 'ZAAZA'); put(g, x, y + 1, 'AZAAZ'); put(g, x, y + 2, 'AAZAA'); }
function haven(f) {
  const st = f.haven || 0, W = 28, H = 22, g = blank(W, H, st >= 3 ? '.' : ',');
  // the wood round the village, open to the south
  fill(g, 0, 0, W - 1, 0, 'T');
  for (let y = 0; y < H; y++) { g[y][0] = 'T'; g[y][W - 1] = 'T'; }
  fill(g, 1, 21, W - 2, 21, 'T'); put(g, 12, 21, '<<<');
  // ash over the middle until the village has come back to life
  if (st < 2) for (const [x, y] of [[9, 7], [10, 8], [17, 7], [16, 9], [8, 12], [18, 16], [11, 15], [15, 13]]) put(g, x, y, 'A');
  // roads
  fill(g, 13, 6, 13, 20, '='); fill(g, 3, 10, 24, 10, '=');
  // the village head's house, the one left standing
  house(g, 10, 2, 7, 3, 'R'); put(g, 12, 5, '1'); put(g, 15, 6, '9');
  // the inn
  if (st >= 1) { house(g, 2, 2, 6, 3, 'r'); put(g, 4, 5, 'a'); } else ruin(g, 2, 2);
  // the shop
  if (st >= 2) { house(g, 19, 2, 6, 2, 'R'); put(g, 21, 5, 'b'); } else ruin(g, 19, 2);
  // the smithy
  if (st >= 3) { house(g, 2, 12, 6, 3, 'r'); put(g, 6, 15, 'c'); } else ruin(g, 2, 12);
  // the pond and, once rebuilt, its pier and the fishmonger
  fill(g, 18, 15, 25, 19, '~');
  if (st >= 4) { fill(g, 21, 15, 22, 17, '+'); put(g, 23, 17, 'f'); put(g, 19, 14, 'd'); } else { put(g, 21, 15, 'Z'); put(g, 22, 16, 'Z'); }
  // the arena ring
  if (st >= 5) { fill(g, 19, 11, 24, 13, 'O'); put(g, 19, 11, 'F'); put(g, 24, 11, 'F'); put(g, 19, 13, 'F'); put(g, 24, 13, 'F'); put(g, 18, 12, 'e'); }
  else { put(g, 20, 12, 'u'); put(g, 23, 11, 'u'); }
  // the wheat, with the grey farmers still standing in it
  fill(g, 2, 17, 9, 20, 'h'); put(g, 4, 18, '5'); put(g, 7, 19, '6');
  // flowers come back with the people
  if (st >= 3) for (const [x, y] of [[9, 4], [17, 4], [11, 8], [16, 8], [9, 14], [16, 14]]) put(g, x, y, '*');
  if (st >= 2) put(g, 11, 12, 'L');
  if (st >= 4) put(g, 16, 18, 'L');
  // people: more of them as Haven grows
  put(g, 9, 8, '2'); put(g, 16, 12, '3'); put(g, 10, 17, '4');
  if (st >= 2) put(g, 18, 8, '7');
  if (st >= 3) put(g, 8, 6, '8');
  if (st >= 5) put(g, 15, 16, 'j');
  return grid(rowsOf(g), {
    'h': 'wheatfield', 'A': 'ash', 'Z': 'burnt', 'O': 'cobble', 'u': 'stump',
    '1': npc('dirt', 'hv_head', 'devout5', 'hv_head', { fixed: true, dir: 'd', look: { hue: 160, sat: 0.6 } }),
    '2': npc('grass', 'hv_oldman', 'd_oldman', 'hv_oldman', { wander: true }),
    '3': npc('grass', 'hv_child', 'boy', 'hv_child', { wander: true, look: { hue: 40 } }),
    '4': npc('grass', 'hv_farmwife', 'bard6', 'hv_farmwife', { wander: true }),
    '5': ashened('wheatfield', 'hv_ashfarmer1', 'scout0', 'hv_ashfarmer1'),
    '6': ashened('wheatfield', 'hv_ashfarmer2', 'bard0', 'hv_ashfarmer2'),
    '7': npc('grass', 'hv_traveler', 'scout3', 'hv_traveler', { wander: true }),
    '8': npc('grass', 'hv_carpenter', 'd_capped', 'hv_carpenter', { wander: true }),
    '9': save('dirt'),
    'a': npc('grass', 'hv_inn', 'mychars4', 'hv_inn', { fixed: true, dir: 'd', look: { hue: 60 } }),
    'b': npc('grass', 'hv_shop', 'bard2', 'hv_shop', { fixed: true, dir: 'd', look: { hue: -60 } }),
    'c': npc('grass', 'hv_smith', 'd_bald', 'hv_smith', { fixed: true, dir: 'd' }),
    'd': npc('grass', 'hv_fishmonger', 'scout2', 'hv_fishmonger', { fixed: true, dir: 'd', look: { hue: 100 } }),
    'e': npc('grass', 'hv_arena', 'soldier6', 'hv_arena', { fixed: true, dir: 'r' }),
    'j': npc('grass', 'hv_fighter', 'soldier7', 'hv_fighter', { wander: true }),
    'f': fishspot('water', 'sea'),
    '<': warp('grass', 'world', 18, 27, 'd'),
  }, { id: 'haven' });
}
def('haven', { name: nm('避風村', 'Haven'), music: 'town', safe: true, build: haven });

// the old windmill
def('mill1', {
  name: nm('古風車', 'The Old Windmill'), music: 'dungeon',
  build: () => grid([
    '##################',
    '#++++++#+++++++xx#',
    '#+S+1++#++++++++S#',
    '#++++++#++++++++x#',
    '#++++++++++####++#',
    '#####+####+#^+#++#',
    '#+++++++++++++#++#',
    '#+x+++++I++++++++#',
    '#+x++++III+++#####',
    '#++++++++I+++#+2+#',
    '####++++++++++++S#',
    '#++#+++++++++#++x#',
    '#+3#+++++++++#####',
    '#++++++++++++++++#',
    '#++++++++++++++++#',
    '#########<########',
  ], {
    'S': 'sack', 'I': 'pillar',
    '1': chest('plank', 'ml_a', 'hipotion', 2),
    '2': chest('plank', 'ml_b', 'steelhelm', 1),
    '3': chest('plank', 'ml_c', 'ore1', 2),
    '^': warp('stairs', 'mill2', 8, 10, 'u'),
    '<': warp('plank', 'world', 27, 32, 'd'),
  }, { id: 'mill1', zone: () => 'mill' }),
});
def('mill2', {
  name: nm('古風車　穀倉', 'The Old Windmill, Granary'), music: 'dungeon',
  build: (f) => grid([
    '################',
    '#SSS++SSSS++SSS#',
    '#S++++++++++++S#',
    '#S++++++++++++S#',
    '#S++++++6+++++S#',
    '#S++++++++++++S#',
    '#44444444444444#',
    '#++++++++++++++#',
    '#+x+++++++++++x#',
    '#++++++++++++9+#',
    '#++x++++++++++x#',
    '#+++++++v++++++#',
    '################',
  ], {
    'S': 'sack',
    '6': npc('plank', 'mill_straw', 'd_blond', 'c3_straw', { fixed: true, dir: 'd', look: { hue: 20, sat: 0.6, lum: 0.9 }, cond: (fl) => !fl.c3_strawking }),
    '4': trig('plank', 'c3_boss', { once: 'c3_bossseen' }),
    '9': save('plank'),
    'v': warp('stairs', 'mill1', 12, 6, 'd'),
  }, { id: 'mill2', zone: (x, y) => (y >= 7 && !f.c3_strawking ? 'mill' : null) }),
});
