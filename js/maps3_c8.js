// Chapters 8 and 9: Haven on the Night of Ash, the Ash Wyrm's nest, and the Oathfire Forge.
import { L } from './i18n.js';
import { grid, npc, warp, chest, trig, save, def, MAPS } from './maps.js';
import { S } from './party.js';

const nm = (zh, en) => () => L(zh, en);

// while the Night of Ash lasts, the way into Haven leads to the burning village
setTimeout(() => {
  const w = MAPS.world;
  if (!w) return;
  const b = w.build;
  w.build = (...a) => {
    const r = b(...a);
    if (S.flags.c8 && !S.flags.c8_done) for (const e of r.ents) if (e.type === 'warp' && e.to === 'haven') { e.to = 'haven_night'; e.tx = 12; e.ty = 19; e.dir = 'u'; }
    return r;
  };
}, 0);

// an ash beast standing in the way: talk to it to fight
const beast = (k, id, sprite, troop) => ({ k, e: { type: 'npc', id, sprite, talk: 'c8_beast', troop, lookGrey: true, fixed: true, dir: 'd', cond: (f) => !f['c8b_' + id] } });

// =====================================================================================
// chapter 8: Haven burning
// =====================================================================================
def('haven_night', {
  name: nm('避風村　灰之夜', 'Haven, the Night of Ash'), music: 'rage', night: true, weather: 'ash',
  build: () => grid([
    'TTTTTTTTTTTT^^TTTTTTTTTTTT',
    'T...A.......==.......A...T',
    'T.RRRRR.....==.....RRRRR.T',
    'T.#w#d#..Z..==..Z..#d#w#.T',
    'T....=......==......=....T',
    'T....=======1========..A.T',
    'T.Z.........==..........ZT',
    'T..RRRR.....==.....RRRR..T',
    'T..ZZ#d.....==.....#d##..T',
    'T.....=..A..==..A..=.....T',
    'T.....=====L2=L=====.....T',
    'T....AAAAAAAAAAAAAAAA....T',
    'T....A4.5........y..A....T',
    'T....AAAAAAAAAAAAAAAA....T',
    'T.Z........==.........3..T',
    'T...RRRR...==...RRRR.....T',
    'T...#d##...==...ZZ#d.....T',
    'T....=.....==.....=......T',
    'T....========9========...T',
    'T..A........==........A..T',
    'TTTTTTTTTTTT<<TTTTTTTTTTTT',
  ], {
    '.': 'ashgrass', 'T': 'ashtree',
    '1': beast('dirt', 'nb1', 'drakeling', ['ashwitch', 'ashdrake']),
    '2': beast('dirt', 'nb2', 'ninja', ['shadowblade', 'shadowblade']),
    '3': beast('ashgrass', 'nb3', 'drakeling', ['ashhulk', 'ashdrake']),
    '4': npc('ash', 'c8_head', 'devout7', 'c8_head', { fixed: true, dir: 'r' }),
    '5': npc('ash', 'c8_child', 'boy', 'c8_child', { fixed: true, dir: 'l' }),
    '9': save('dirt'),
    '^': warp('dirt', 'ashnest1', 11, 16, 'u', { need: (fl) => fl.c8_sela, msg: () => L('北邊的灰霧太濃了。先守住村子。', 'The ash to the north is too thick. Hold the village first.') }),
    '<': warp('dirt', 'world', 18, 27, 'd'),
  }, { id: 'haven_night', night: true, weather: 'ash' }),
});
// the Ash Wyrm's nest: a hollow under the burned fields, north of Haven
def('ashnest1', {
  name: nm('灰燼巢　上層', 'The Ash Nest, Upper'), music: 'dungeon', dark: 0.45, weather: 'ash',
  build: () => grid([
    '&&&&&&&&&&&&&&&&&&&&&&&&',
    '&&&AAAA&&&&&&&&&AAAAA&&&',
    '&&AA1AAA&&&&&&&AAA2AAA&&',
    '&&AAAAAAA&&&&&AAAAAAAA&&',
    '&&&AAAEAAAA&&AAAAEAAA&&&',
    '&&&&AAAAAAAAAAAAAAAA&&&&',
    '&&&&&&AAA&&&&&&AAA&&&&&&',
    '&&&&&AAAA&&&&&&AAAA&&&&&',
    '&&&&AAAAAAA&&AAAAAAA&&&&',
    '&&&AAAEAAAAAAAAAAEAAA&&&',
    '&&&AAAAAA&&vv&&AAAAAA&&&',
    '&&&&AAAA&&&AA&&&AAAA&&&&',
    '&&&&&AAAAAAAAAAAAAA&&&&&',
    '&&&&&&AAA&&&&&&AAA&&&&&&',
    '&&&&&&AAAAAAAAAAAA&&&&&&',
    '&&&&&&&&&&AAAA&&&&&&&&&&',
    '&&&&&&&&&&&AA&&&&&&&&&&&',
    '&&&&&&&&&&&<<&&&&&&&&&&&',
  ], {
    '1': chest('ash', 'an_a', 'vowblade', 1),
    '2': chest('ash', 'an_b', 'ore3', 1),
    'v': warp('stairs', 'ashnest2', 11, 1, 'd'),
    '<': warp('ash', 'haven_night', 12, 1, 'd'),
  }, { id: 'ashnest1', zone: () => 'ashnight', dark: 0.45, weather: 'ash' }),
});
def('ashnest2', {
  name: nm('灰燼巢　深處', 'The Ash Nest, Depths'), music: 'dungeon', dark: 0.35, weather: 'ash',
  build: () => grid([
    '&&&&&&&&&&&^^&&&&&&&&&&&',
    '&&&&&&&&&&&AA&&&&&&&&&&&',
    '&&&&&&&&AAAAAAAA&&&&&&&&',
    '&&&&&&AAAA9AAAAAAA&&&&&&',
    '&&&&&AAAAAAAAAAAAAA&&&&&',
    '&&&&AAAEAAAAAAAAEAAA&&&&',
    '&&&AAAAAAAAAAAAAAAAAA&&&',
    '&&&AAA1AAA444444AAAAA&&&',
    '&&&AAAAAAAAAAAAAAAAAA&&&',
    '&&&AAAEAAAAAAAAAAEAAA&&&',
    '&&&AAAAAAAA6AAAAAAAAA&&&',
    '&&&&AAAAAAAAAAAAAAAA&&&&',
    '&&&&&AAAAAAAAAAAAAA&&&&&',
    '&&&&&&&AAAA2AAAAA&&&&&&&',
    '&&&&&&&&&&&&&&&&&&&&&&&&',
  ], {
    '^': warp('bstairs', 'ashnest1', 11, 11, 'd'),
    '9': save('ash'),
    '1': chest('ash', 'an_c', 'shadowgarb', 1),
    '2': chest('ash', 'an_d', 'etherdew', 3),
    '4': trig('ash', 'c8_wyrm', { once: 'c8_wyrm_seen' }),
    '6': npc('ash', 'c8_wyrm_npc', 'drakeling', 'c8_wyrm', { lookGrey: true, fixed: true, dir: 'u', cond: (fl) => !fl.c8_done }),
  }, { id: 'ashnest2', zone: (x, y) => (y < 6 ? 'ashnight' : null), dark: 0.35, weather: 'ash' }),
});

// =====================================================================================
// chapter 9: the Oathfire Forge
// =====================================================================================
const SLOPE = { ',': 'cinder', 'M': 'ashrock', '~': 'lava' };
def('forge1', {
  name: nm('誓火山　山腰', 'The Oathfire Forge, Slopes'), music: 'villain', weather: 'embers',
  build: () => grid([
    'MMMMMMMMMMMMvMMMMMMMMMMMMM',
    'MMMMMMMMMMM,,,MMMMMMMMMMMM',
    'MMM~~~MMMM,,,,,MMMM~~~MMMM',
    'MM~~~~~,,,,,~,,,,,~~~~~MMM',
    'MM~~~,,,,,~~~~~,,,,,~~~MMM',
    'MM~,,,,1~~~~~~~~~,,,,,~MMM',
    'MM~,,,~~~~~~~~~~~~~,,,~MMM',
    'MM,,,,~~~~,,,,,~~~~,,,,MMM',
    'MM,,~~~~,,,E,,,,~~~~,,MMMM',
    'MM,,~~,,,,,,,,,,,,~~,,MMMM',
    'MM,,,,,,~~~~~~~~,,,,,,MMMM',
    'MMM,,,,~~~~~~~~~~,,,,MMMMM',
    'MMM,,~~~~,,,,,,~~~~,,MMMMM',
    'MMM,,~~,,,,2,,,,,~~,,MMMMM',
    'MMM,,~~,,~~~~~~,,~~,,MMMMM',
    'MMMM,,,,,~~~~~~,,,,,MMMMMM',
    'MMMMM,,,,,,,,,,,,,,MMMMMMM',
    'MMMMMMM,,,,,,,,,,MMMMMMMMM',
    'MMMMMMMMMM,,,,,,MMMMMMMMMM',
    'MMMMMMMMMMM444MMMMMMMMMMMM',
    'MMMMMMMMMMM,,,MMMMMMMMMMMM',
    'MMMMMMMMMMM<<<MMMMMMMMMMMM',
  ], {
    ...SLOPE,
    '1': chest('cinder', 'f1_a', 'cosmosrod', 1),
    '2': chest('cinder', 'f1_b', 'xpotion', 3),
    '4': trig('cinder', 'c9_begin', { once: 'c9' }),
    'v': warp('stairs', 'forge2', 12, 2, 'd'),
    '<': warp('cinder', 'world', 69, 25, 'd'),
  }, { id: 'forge1', zone: (x, y) => (y < 19 ? 'forge' : null), weather: 'embers' }),
});
const FORGE = { 'f': 'forgefloor', 'K': 'forgewall', '~': 'lava', 'b': 'bridge' };
def('forge2', {
  name: nm('誓火山　熔岩隧道', 'The Oathfire Forge, Lava Tunnels'), music: 'villain', dark: 0.2,
  build: () => grid([
    'KKKKKKKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKKK^KKKKKKKKKKKKK',
    'KKffffKKKKKffffKKKKKffffKK',
    'KKf1ffK~~~~ffff~~~~Kff2fKK',
    'KKffff~~~~~~ff~~~~~~ffffKK',
    'KKKff~~~~~~~ff~~~~~~~ffKKK',
    'KKKff~~~ffffffffff~~~ffKKK',
    'KKKffbbbffKKKKKKffbbbffKKK',
    'KKKff~~~ffK~~~~Kff~~~ffKKK',
    'KKKKf~~~ffK~~~~Kff~~~fKKKK',
    'KKKKffffffK~~~~Kffffff9KKK',
    'KKKKKKKKffK~~~~KffKKKKKKKK',
    'KKKKKKKKffbbbbbbffKKKKKKKK',
    'KKKKKKKKffK~~~~KffKKKKKKKK',
    'KKKKKKKKff~~~~~~ffKKKKKKKK',
    'KKKKKKKKKffffffffKKKKKKKKK',
    'KKKKKKKKKKKffffKKKKKKKKKKK',
    'KKKKKKKKKKKKvKKKKKKKKKKKKK',
    'KKKKKKKKKKKKKKKKKKKKKKKKKK',
  ], {
    ...FORGE,
    '^': warp('bstairs', 'forge1', 12, 1, 'd'),
    '1': chest('forgefloor', 'f2_a', 'aurorastaff', 1),
    '2': chest('forgefloor', 'f2_b', 'thunderpike', 1),
    '9': save('forgefloor'),
    'v': warp('stairs', 'forge3', 11, 2, 'd'),
  }, { id: 'forge2', zone: () => 'forge', dark: 0.2 }),
});
def('forge3', {
  name: nm('誓火山　熔爐之心', 'The Heart of the Forge'), music: 'deities',
  build: () => grid([
    'KKKKKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKK^KKKKKKKKKKKK',
    'KKKKKKKKKKfffKKKKKKKKKKK',
    'KKKKKKKJffff9ffJKKKKKKKK',
    'KKKKKKffffffffffffKKKKKK',
    'KKKK~~ffffffffffff~~KKKK',
    'KKK~~~ff1fffffffff~~~KKK',
    'KK~~~~ffff444444ff~~~~KK',
    'KK~~~ffffffffffffff~~~KK',
    'KK~~fffJffffffffJfff~~KK',
    'KK~~ffffff!6!fffffff~~KK',
    'KK~~ffffffffffffffff~~KK',
    'KKK~~~ffffffffffff~~~KKK',
    'KKKK~~~~~~~~~~~~~~~~KKKK',
    'KKKKKKKKKKKKKKKKKKKKKKKK',
  ], {
    ...FORGE,
    '^': warp('bstairs', 'forge2', 12, 16, 'u'),
    '9': save('forgefloor'),
    '1': chest('forgefloor', 'f3_a', 'oathbreaker', 1),
    '!': 'altar',
    '4': trig('forgefloor', 'c9_serand', { once: 'c9_met' }),
    '6': npc('forgefloor', 'c9_serand_npc', 'devout0', 'c9_serand', { look: { sat: 0.15, lum: 1.4 }, fixed: true, dir: 'u', cond: (fl) => !fl.c9_done }),
  }, { id: 'forge3' }),
});
