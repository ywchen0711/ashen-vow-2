// The map kit: rows of characters; the legend turns a character into a tile kind and, for some,
// an entity (people, chests, doors, story triggers). The maps themselves are in maps3*.js.
import { hash } from './gfx.js';
import { L } from './i18n.js';

const BASE = {
  ' ': 'void', '.': 'grass', ',': 'grass2', ';': 'leafy', '=': 'dirt', '*': 'flowers', '_': 'earth', 'c': 'cobble', '+': 'plank', 's': 'sand',
  'b': 'bluefloor', 'q': 'bluetile', 'n': 'whitefloor', 'i': 'darkblue', 'O': 'rockfloor', 'o': 'darkrock', 'A': 'ash', 'E': 'ember', 'Z': 'burnt',
  '#': 'woodwall', 'X': 'brick', 'K': 'darkbrick', 'Y': 'goldbrick', 'g': 'greenbrick', 'h': 'mossbrick', 'Q': 'bluewall', 'V': 'bluewall2', 'R': 'roof', 'r': 'roof2',
  'W': 'castlewall', 'M': 'greystone', 'k': 'counter', 'l': 'shelf', 'e': 'bed', 'a': 'table', 'x': 'barrel', 'y': 'pot', 'I': 'pillar', 'S': 'statue',
  'j': 'torch', 'J': 'brazier', 'z': 'crystal', 'U': 'urn', '!': 'altar', '[': 'rug', ']': 'bluerug', 'w': 'window', 'd': 'door', 'D': 'door2',
  '%': 'cliff', '&': 'cave', '@': 'woods', '$': 'thicket', 'p': 'pit', '~': 'water', 'T': 'tree', 't': 'ftree', 'P': 'pine', 'B': 'bigtree', 'u': 'stump',
  'F': 'fence', 'G': 'grave', 'L': 'lamp', 'm': 'mossrock', 'v': 'stairs', '^': 'bstairs', 'H': 'sapling', 'f': 'forest', 'C': 'chasm',
};

export function grid(rows, legend = {}, meta = {}) {
  const Lg = { ...BASE, ...legend }, h = rows.length, w = Math.max(...rows.map((r) => r.length));
  rows.forEach((r, i) => { if (r.length !== w) throw new Error(`${meta.id} row ${i} is ${r.length} wide, not ${w}`); });
  const ents = [], kinds = [];
  for (let y = 0; y < h; y++) {
    kinds.push([]);
    for (let x = 0; x < w; x++) {
      const ch = rows[y][x], v = Lg[ch];
      if (v === undefined) throw new Error(`${meta.id}: no legend for '${ch}' at ${x},${y}`);
      if (typeof v === 'string') { kinds[y].push(v); continue; }
      kinds[y].push(v.k);
      const e = typeof v.e === 'function' ? v.e(x, y) : v.e;
      if (e) for (const one of [].concat(e)) ents.push({ x, y, ...one });
    }
  }
  return { w, h, kindAt: (x, y) => kinds[y][x], ents, ...meta };
}
// shorthands for legend entries
export const npc = (k, id, sprite, talk, o = {}) => ({ k, e: { type: 'npc', id, sprite, talk, ...o } });
export const warp = (k, to, tx, ty, dir = 'd', o = {}) => ({ k, e: { type: 'warp', to, tx, ty, dir, ...o } });
export const chest = (k, id, item, n = 1) => ({ k, e: { type: 'chest', id, item, n } });
export const trig = (k, run, o = {}) => ({ k, e: { type: 'trigger', run, ...o } });
export const save = (k) => ({ k, e: { type: 'save' } });
export const both = (k, ...es) => ({ k, e: es });

export const MAPS = {};
export const def = (id, o) => { MAPS[id] = { id, ...o }; };
const nm = (zh, en) => () => L(zh, en);
void nm;

// a fishing spot on the water beside a pier: rings on the water, talk to it to fish
export const fishspot = (k, spot = 'pier') => ({ k, e: { type: 'npc', id: 'fish_' + spot, sprite: null, ripple: true, talk: 'fishspot', spot, fixed: true } });
// a person who is part of the Ashened: a grey statue that once was someone
export const ashened = (k, id, sprite, talk) => ({ k, e: { type: 'npc', id, sprite, talk, lookGrey: true, fixed: true } });
// a closed way out, with what is said when you try it
export const shut = (k, zh, en) => ({ k, e: { type: 'warp', to: '_', tx: 0, ty: 0, need: () => false, msg: () => L(zh, en) } });

// the world map's places and the buried treasure spots ([[x, y], prize]); maps3.js fills these in
export const WORLD = {};
export const DIG = [];
