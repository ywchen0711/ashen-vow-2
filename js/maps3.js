// Part III's maps: the world of Auren and the first chapter's harbour and drifting ship. The later chapters add
// their own maps in maps3_c*.js. Rows of characters; the legend in maps.js turns them into tiles and people.
import { L } from './i18n.js';
import { hash } from './gfx.js';
import { grid, npc, warp, chest, trig, save, def, MAPS, WORLD, fishspot, ashened } from './maps.js';
import './maps3_c2.js';
import './maps3_c4.js';
import './maps3_c6.js';
import './maps3_c8.js';
import './maps3_c10.js';

const nm = (zh, en) => () => L(zh, en);
// =====================================================================================
// the world: the southern continent of Auren
// =====================================================================================
// places: [x, y]
Object.assign(WORLD, {
  Ws: [12, 12], Hv: [18, 26], Wm: [27, 31], Th: [12, 44], Cw: [22, 40], Cg: [40, 34], Mn: [47, 41],
  Cv: [62, 50], Ct: [71, 54], Lh: [58, 16], Of: [69, 24], Sc: [5, 55],
});
function auren(f) {
  const w = 80, h = 60;
  const g = Array.from({ length: h }, () => Array(w).fill('water'));
  const set = (x, y, k) => { if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = k; };
  const get = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? g[y][x] : 'water');
  const rect = (x0, y0, x1, y1, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, k); };
  const blob = (cx, cy, rx, ry, k, seed = 1) => { for (let y = cy - ry - 1; y <= cy + ry + 1; y++) for (let x = cx - rx - 1; x <= cx + rx + 1; x++) { const dx = (x - cx) / (rx + 0.5), dy = (y - cy) / (ry + 0.5), n = hash(x, y, seed) * 0.35; if (dx * dx + dy * dy < 1 - n + 0.15) set(x, y, k); } };
  // the land, with ragged coasts
  rect(4, 8, 74, 47, 'grass');
  rect(10, 48, 50, 52, 'grass');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (get(x, y) !== 'grass') continue;
    const edge = get(x - 1, y) === 'water' || get(x + 1, y) === 'water' || get(x, y - 1) === 'water' || get(x, y + 1) === 'water';
    if (edge && hash(x, y, 7) < 0.35) set(x, y, 'water');
  }
  // the northern sea glows: the Oathfire Sea
  for (let y = 0; y < 8; y++) for (let x = 0; x < w; x++) if (get(x, y) === 'water') set(x, y, 'emberwater');
  for (let y = 8; y < 12; y++) for (let x = 0; x < w; x++) if (get(x, y) === 'water' && hash(x, y, 9) < 0.5) set(x, y, 'emberwater');
  // the strait that cuts the east off (bridged once Lumenhold opens its gate)
  rect(52, 8, 53, 47, 'water');
  if (f.c7_done) rect(52, 30, 53, 30, 'bridge');
  // the Ashwheat plains
  for (let y = 19; y < 36; y++) for (let x = 5; x < 32; x++) if (get(x, y) === 'grass') { const r = hash(x, y, 13); set(x, y, r < 0.55 ? 'wheatfield' : r < 0.7 ? 'stubble' : 'grass'); }
  // the Cicada Wood
  for (let y = 37; y < 53; y++) for (let x = 5; x < 32; x++) if (get(x, y) === 'grass' && hash(x, y, 17) < 0.72) set(x, y, 'forest');
  // the spine of mountains between west and east, with one pass into the canyon
  for (let y = 9; y < 50; y++) for (let x = 32; x <= 34; x++) if (get(x, y) !== 'water') set(x, y, 'mount');
  rect(32, 37, 34, 38, f.c4_done ? 'canyon' : 'mount');
  // Brokenvow Canyon
  for (let y = 27; y < 47; y++) for (let x = 35; x < 52; x++) if (get(x, y) !== 'water') set(x, y, hash(x, y, 19) < 0.12 ? 'dmount' : 'canyon');
  // the east: Lumenhold's plateau and the cinder fields round the Forge
  for (let y = 9; y < 30; y++) for (let x = 54; x < 75; x++) if (get(x, y) === 'grass' && hash(x, y, 23) < 0.1) set(x, y, 'forest');
  blob(68, 24, 6, 5, 'cinder', 29);
  for (const [x, y] of [[64, 20], [72, 21], [66, 28], [73, 27]]) rect(x, y, x + 1, y + 1, 'ashrock');
  for (const [x, y] of [[60, 12], [56, 22], [64, 14], [70, 12]]) rect(x, y, x + 1, y + 1, 'mount');
  // the Coral Isles, and the sea cave's islet
  blob(62, 51, 4, 3, 'coralsand', 31); blob(71, 54, 3, 2, 'coralsand', 37); blob(5, 55, 2, 2, 'sand', 41);
  for (const [x, y] of [[58, 54], [66, 47], [75, 51]]) set(x, y, 'coralsand');
  // scattered hills and woods in the west
  for (const [x, y] of [[8, 16], [22, 14], [28, 22], [6, 30], [24, 36]]) rect(x, y, x + 1, y + 1, 'mount');
  // roads
  const road = (pts) => { for (let i = 0; i < pts.length - 1; i++) { let [x, y] = pts[i]; const [x1, y1] = pts[i + 1]; while (x !== x1 || y !== y1) { if (!['water', 'bridge', 'emberwater'].includes(get(x, y))) set(x, y, 'road'); if (x !== x1) x += Math.sign(x1 - x); else y += Math.sign(y1 - y); } set(x1, y1, 'road'); } };
  road([[12, 13], [12, 20], [18, 20], [18, 25]]);
  road([[18, 27], [18, 31], [26, 31]]);
  road([[18, 31], [18, 38], [14, 38], [12, 43]]);
  if (f.c4_done) road([[18, 38], [31, 38], [36, 38], [40, 35]]);
  // the places
  const P = WORLD;
  const place = (k, t) => set(P[k][0], P[k][1], t);
  place('Ws', 'i_wsail'); place('Hv', 'i_haven'); place('Wm', 'i_mill'); place('Th', 'i_thrush'); place('Cw', 'i_cave'); place('Cg', 'i_cgate'); place('Mn', 'i_mine');
  place('Cv', 'i_cvillage'); place('Ct', 'i_coral'); place('Lh', 'i_lumen'); place('Of', 'i_forge'); place('Sc', 'i_seacave');
  // a clear step round every place
  for (const [x, y] of Object.values(P)) for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const k = get(x + dx, y + dy); if (['forest', 'mount', 'dmount'].includes(k)) set(x + dx, y + dy, k === 'forest' ? 'grass' : 'canyon'); }
  const ents = [];
  // (key, map, x, y, dir, need, closed message)
  const wp = (key, to, tx, ty, dir = 'u', need, msg) => ents.push({ type: 'warp', x: P[key][0], y: P[key][1], to, tx, ty, dir, need, msg });
  const shutMsg = (zh, en) => () => L(zh, en);
  wp('Ws', 'whitesail', 14, 22, 'u');
  wp('Hv', 'haven', 13, 19, 'u');
  wp('Wm', 'mill1', 9, 14, 'u', (fl) => fl.c3_mill, shutMsg('風車的門被木板釘死了。也許避風村的人知道些什麼。', "The windmill's door is boarded shut. Someone in Haven may know why."));
  wp('Th', 'thrush', 13, 19, 'u', (fl) => fl.c3_done, shutMsg('獵人村的柵門關著。守門的人說：「外地人，等麥田的事了結再來。」', 'The gate of Thrush is shut. The watchman says, "Outsiders wait till the wheat business is done."'));
  wp('Cw', 'cicada1', 13, 21, 'u', (fl) => fl.c4_wood, shutMsg('林子深處傳來刺耳的蟬鳴，沒有嚮導，進去一定會迷路。', 'A shrill drone pours out of the wood. Without a guide you would be lost.'));
  wp('Cg', 'cindergate', 15, 21, 'u');
  wp('Mn', 'mine1', 13, 20, 'u', (fl) => fl.c5_mine, shutMsg('礦坑口站著白盟的衛兵，不讓任何人靠近。', 'Concord guards stand at the mine mouth and let no one near.'));
  wp('Lh', 'lumenhold', 15, 23, 'u', (fl) => fl.c7_open, shutMsg('白光之都的城門緊閉。', 'The gates of Lumenhold are shut.'));
  wp('Of', 'forge1', 13, 20, 'u', (fl) => fl.c9_open, shutMsg('火山口噴出灼熱的灰燼，無法靠近。', 'The crater spits burning ash. You cannot get near.'));
  wp('Cv', 'coralvillage', 13, 19, 'u');
  wp('Ct', 'temple1', 12, 20, 'u', (fl) => fl.c6_temple, shutMsg('神殿沉在淺海裡，只露出屋頂。', 'The temple lies in the shallows; only its roof shows.'));
  wp('Sc', 'seacave1', 12, 20, 'u', (fl) => fl.cleared, shutMsg('洞窟深處傳來沉重的呼吸聲。……現在還不是時候。', 'Something breathes deep inside the cave. ...Not yet.'));
  return {
    w, h, kindAt: (x, y) => g[y][x], ents, world: true,
    weather: f.c8 && !f.c8_done ? 'ash' : null,
    night: !!(f.c8 && !f.c8_done),
    // the Wren lands only on open ground, and not on the Forge's cinders until its time
    noLand(x, y) {
      if (get(x, y) === 'cinder' && !f.c9_open) return L('灼熱的灰燼太厚了，無法降落。', 'The burning ash lies too thick to land.');
      return null;
    },
    landable: (k) => ['grass', 'grass2', 'wheatfield', 'stubble', 'road', 'canyon', 'coralsand', 'sand', 'cinder', 'dirt'].includes(k),
    zone(x, y) {
      if (f.c8 && !f.c8_done) return 'ashnight';
      const k = get(x, y);
      if (k === 'coralsand') return 'coral';
      if (k === 'cinder') return 'forge';
      if (x >= 54) return 'auren2';
      if (x >= 35) return 'canyon';
      if (y >= 37) return 'cicada';
      if (y >= 19) return 'wheat';
      return 'whiteroad';
    },
  };
}
def('world', { name: null, music: 'world', world: true, build: auren, bg: 'plains' });

// =====================================================================================
// chapter 1: Kestrel, on the old continent's south coast
// =====================================================================================
// the drifting ship moored at Kestrel's east pier: a scorched hull and a torn grey sail, with the white crest
function drawWreck(g, x, y, f) {
  y += Math.round(Math.sin(f / 20));
  // the hull, three tiles long, lying below the pier's end
  g.fillStyle = '#101010'; g.fillRect(x - 22, y - 2, 70, 22); g.fillRect(x - 26, y + 2, 4, 12); g.fillRect(x + 48, y + 2, 4, 12);
  g.fillStyle = '#503000'; g.fillRect(x - 21, y - 1, 68, 10);
  g.fillStyle = '#7c3c00'; g.fillRect(x - 21, y + 9, 68, 9);
  g.fillStyle = '#ac7c00'; g.fillRect(x - 21, y - 1, 68, 2);
  g.fillStyle = '#fcfcfc'; g.fillRect(x + 28, y + 11, 6, 4); g.fillRect(x + 30, y + 9, 2, 8);
  // a mast and a torn grey sail
  g.fillStyle = '#101010'; g.fillRect(x - 6, y - 34, 3, 34);
  g.fillStyle = '#a8a8a8'; g.fillRect(x - 3, y - 32, 18, 12); g.fillRect(x - 3, y - 20, 13, 9);
  g.fillStyle = '#5c5c6c'; g.fillRect(x + 6, y - 29, 4, 3); g.fillRect(x, y - 16, 5, 3);
  if ((f >> 4) % 2) { g.fillStyle = '#f86020'; g.fillRect(x - 14, y + 2, 1, 1); g.fillRect(x + 38, y + 1, 1, 1); g.fillRect(x + 8, y + 4, 1, 1); }
}

def('kestrel', {
  name: nm('紅隼港', 'Kestrel Harbour'), music: 'town', safe: true,
  build: (f) => grid([
    '..T....T.......==.......T....T..',
    '.RRRRR..RRRRRRR==RRRRRR..RRRRRR.',
    '.RRRRR..RRRRRRR==RRRRRR..RRRRRR.',
    '.#w#d#..#w#d#w#==#w#d##..#d##w#.',
    '...=.......=...==...=......=....',
    '...=========...==...========....',
    '...........=...==...=...........',
    '.T....1....======...=...kkk...T.',
    '..........c===c===cc=...+2+.....',
    '.L....F.F...c....c......=.......',
    '...........c..3...c.....=.....L.',
    '.RRRRRR.....c....c...RRRRRRRR...',
    '.RRRRRR.....cc==cc...RRRRRRRR...',
    '.#w#d##.......==.....#w##d#w#...',
    '....=.........==.........=......',
    '....=====4====c====5=====c...6..',
    '.kkk......c.......c.........c...',
    '.+7+......c...8...c..9......c...',
    '..........c+++++++c........c....',
    '~~~~~~~~~~~+++++++~~~~~~~~~+~~~~',
    '~~~~~~~~~~~+++0+++~~~~~~~~~+~~~~',
    '~~~~~~~~~~~+++++++~~~~~~~~~<~~~~',
    '~~~~~~~~~~~~~~f~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  ], {
    '1': npc('grass', 'k_child', 'boy', 'k_child', { wander: true }),
    '2': npc('plank', 'k_shop', 'bard2', 'k_shop', { fixed: true, dir: 'd' }),
    '3': npc('grass', 'k_woman', 'bard1', 'k_woman', { wander: true, look: { hue: 60 } }),
    '4': npc('dirt', 'k_guard', 'soldier0', 'k_guard', { look: { hue: 200, sat: 0.8 } }),
    '5': npc('dirt', 'dorrin_k', 'scout5', 'dorrin_k', { cond: (fl) => !fl.has_dorrin }),
    '6': npc('grass', 'k_smith', 'd_bald', 'k_smith', { fixed: true, dir: 'l' }),
    '7': npc('plank', 'k_inn', 'mychars4', 'k_inn', { fixed: true, dir: 'd' }),
    '8': npc('cobble', 'k_harbour', 'conjurer0', 'k_harbour'),
    '9': npc('grass', 'k_sailor', 'scout2', 'k_sailor', { wander: true }),
    '0': npc('plank', 'k_angler', 'd_oldman', 'k_angler', { fixed: true, dir: 'd' }),
    'f': fishspot('water', 'pier'),
    '<': warp('plank', 'ship1', 12, 2, 'd', { need: (fl) => fl.c1_brief, msg: () => L('漂流船靜靜地停在碼頭邊。先去找港務官問清楚吧。', 'The drifting ship sits quietly at the pier. Ask the harbourmaster about it first.') }),
  }, { id: 'kestrel' }),
  extra: (fl) => [{ id: 'k_save', type: 'save', x: 16, y: 6 }, { id: 'k_ship', type: 'sprite', x: 26, y: 22, draw: drawWreck }, ...(fl.c1_done ? [{ id: 'petrel_k', sprite: 'scout4', x: 16, y: 21, dir: 'u', talk: 'petrel', fixed: true }] : [])],
});
// the drifting ship: the deck
def('ship1', {
  name: nm('漂流船　甲板', 'The Drifting Ship, Deck'), music: 'dungeon', weather: 'embers',
  build: () => grid([
    '~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~##+++<+++###~~~~~~',
    '~~~~~##++++++++++##~~~~~',
    '~~~~~#++5+++++++x+#~~~~~',
    '~~~~~#++++++++++++#~~~~~',
    '~~~~~#+x++++++4+++#~~~~~',
    '~~~~~#+++++v++++++#~~~~~',
    '~~~~~#++3+++++x+++#~~~~~',
    '~~~~~#++++++++++++#~~~~~',
    '~~~~~#+x++++x+++2+#~~~~~',
    '~~~~~#++++++++++++#~~~~~',
    '~~~~~~#++1+++++a+#~~~~~~',
    '~~~~~~~##+++x++##~~~~~~~',
    '~~~~~~~~~##++##~~~~~~~~~',
    '~~~~~~~~~~~##~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~',
  ], {
    '1': ashened('plank', 'ash_a', 'scout2', 'ash_statue'),
    '2': chest('plank', 's1_a', 'ashsalve', 2),
    '3': ashened('plank', 'ash_b', 'scout4', 'ash_statue'),
    '4': chest('plank', 's1_b', 'ore1', 2),
    '5': ashened('plank', 'ash_c', 'mychars0', 'ash_statue2'),
    'v': warp('stairs', 'ship2', 11, 2, 'd'),
    '<': warp('plank', 'kestrel', 27, 20, 'u'),
  }, { id: 'ship1', zone: () => 'wreck', weather: 'embers' }),
});
// the hold
def('ship2', {
  name: nm('漂流船　貨艙', 'The Drifting Ship, Hold'), music: 'dungeon', dark: 0.45,
  build: (f) => grid([
    '##########################',
    '#+++++++++^+++++++++++++x#',
    '#+xx+++++++++++++++++++++#',
    '#+x++++a+++##+++++1++++++#',
    '#+++++++++++#+++++++++xx+#',
    '####+######+#+######+#####',
    '#+++++++#+++#+++++++++++x#',
    '#+2+++++#++++++#####+++++#',
    '#+++x+++#+++++++++++#+++3#',
    '#++++++++++++x++++++#+++##',
    '####+#########+######+++##',
    '#+++++++++++++++++++++++x#',
    '#+x+++++9++++++++++++++++#',
    '#++++++++++++++++++++x+++#',
    '#+x++++++++44444++++++++x#',
    '#++++++++++++6+++++++++++#',
    '#+++x++++++++5+++++++x+++#',
    '##########################',
  ], {
    '^': warp('bstairs', 'ship1', 11, 5, 'd'),
    '1': chest('plank', 's2_a', 'potion', 3),
    '2': chest('plank', 's2_b', 'knife', 1),
    '3': chest('plank', 's2_c', 'leathercap', 1),
    '9': save('plank'),
    '4': trig('plank', 'c1_hold', { once: 'c1_hold' }),
    '6': npc('plank', 'bosun_statue', 'soldier5', 'bosun_statue', { lookGrey: true, fixed: true, dir: 'u', cond: (fl) => !fl.c1_bosun }),
    '5': { k: 'barrel', e: { type: 'npc', id: 'sela_barrel', sprite: null, talk: 'sela_barrel', cond: (fl) => !fl.has_sela } },
  }, { id: 'ship2', zone: (x, y) => (y < 10 ? 'wreck' : null), dark: 0.45 }),
});
void MAPS; void hash;
