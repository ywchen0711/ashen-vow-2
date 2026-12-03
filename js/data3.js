// Part III, "The Oathfire Sea": four new friends and their commands (steal, lore, aim, oath), helmets and hats for
// the new head slot, refining ores, fish, the Ashen status, monsters, troops and shops for the southern continent.
// data.js merges all of this into its tables. Names are [Chinese, English].

// ---------- new friends ----------
export const HEROES3 = {
  sela: {
    n: ['瑟拉', 'Sela'], job: ['盜賊', 'Thief'], sprite: 'ninja', row: 'front',
    base: { hp: 44, mp: 6, str: 8, def: 4, mag: 4, mdef: 4, spd: 10 }, grow: { hp: 21, mp: 1.2, str: 1.5, def: 0.9, mag: 0.6, mdef: 0.8, spd: 0.34 },
    cmds: ['fight', 'steal', 'item'], wpn: 'dagger', arm: ['light'],
    equip: { weapon: 'knife', armor: 'leather', head: 'bandanna', acc: null },
  },
  owen: {
    n: ['歐文', 'Owen'], job: ['魔物學者', 'Beast Scholar'], sprite: 'conjurer3', row: 'back',
    base: { hp: 38, mp: 18, str: 4, def: 3, mag: 9, mdef: 8, spd: 6 }, grow: { hp: 16, mp: 3.8, str: 0.6, def: 0.6, mag: 1.6, mdef: 1.3, spd: 0.22 },
    cmds: ['fight', 'lore', 'scan', 'item'], wpn: 'tome', arm: ['robe', 'light'],
    equip: { weapon: 'notebook', armor: 'cotton', head: 'wizardhat', acc: null },
  },
  rowan: {
    n: ['蘿溫', 'Rowan'], job: ['遊俠', 'Ranger'], sprite: 'scout6', row: 'back',
    base: { hp: 46, mp: 8, str: 9, def: 4, mag: 5, mdef: 5, spd: 9 }, grow: { hp: 20, mp: 1.6, str: 1.6, def: 0.9, mag: 0.7, mdef: 0.9, spd: 0.3 },
    cmds: ['fight', 'aim', 'item'], wpn: 'bow', arm: ['light'],
    equip: { weapon: 'shortbow', armor: 'leather', head: 'leathercap', acc: null },
  },
  cade: {
    n: ['凱德', 'Cade'], job: ['誓約騎士', 'Oath Knight'], sprite: 'd_helm', row: 'front',
    base: { hp: 72, mp: 0, str: 11, def: 7, mag: 3, mdef: 4, spd: 7 }, grow: { hp: 30, mp: 0, str: 1.8, def: 1.3, mag: 0.4, mdef: 0.8, spd: 0.22 },
    cmds: ['fight', 'oath', 'item'], wpn: 'greatsword', arm: ['heavy'],
    equip: { weapon: 'oathsword', armor: 'chainmail', head: 'ironhelm', acc: null },
  },
};
export const CMD3 = { steal: ['偷竊', 'Steal'], mug: ['搶奪', 'Mug'], lore: ['魔物技', 'Lore'], aim: ['瞄準', 'Aim'], oath: ['誓約', 'Oath'] };
// skills by level
export const AIMS = [[1, 'snipe'], [1, 'pinshot'], [8, 'volley'], [15, 'venomarrow'], [24, 'arrowrain'], [36, 'starshot']];
export const OATHS = [[1, 'oathcut'], [8, 'oathward'], [18, 'oathsweep'], [32, 'unbroken']];

// ---------- skills ----------
const S = (n, o) => ({ n, ...o });
export const SPELLS3 = {
  // Rowan's arrows: physical, from any row
  snipe: S(['狙擊', 'Snipe'], { mp: 0, kind: 'phys', tgt: 'foe', power: 1.5, pierce: true, sure: true, skill: true, aim: true, fx: 'hit', d: ['必中，無視防禦。', 'Never misses and ignores defence.'] }),
  pinshot: S(['釘影箭', 'Pinning Shot'], { mp: 3, kind: 'phys', tgt: 'foe', power: 0.9, st: 'slow', hit: 0.8, skill: true, aim: true, fx: 'hit', d: ['射中影子，讓敵人減速。', "Pins a foe's shadow and slows it."] }),
  volley: S(['連射', 'Volley'], { mp: 5, kind: 'phys', tgt: 'foe', power: 0.75, hits: 3, skill: true, aim: true, fx: 'hit', d: ['向敵人隨機連射三箭。', 'Three arrows at random foes.'] }),
  venomarrow: S(['毒箭', 'Venom Arrow'], { mp: 6, kind: 'phys', tgt: 'foe', power: 1.1, st: 'poison', hit: 0.9, skill: true, aim: true, fx: 'poison', d: ['讓敵人中毒。', 'Poisons a foe.'] }),
  arrowrain: S(['箭雨', 'Arrow Rain'], { mp: 14, kind: 'phys', tgt: 'foes', power: 0.95, skill: true, aim: true, fx: 'hit', d: ['箭雨落在所有敵人身上。', 'Arrows fall on every foe.'] }),
  starshot: S(['流星箭', 'Starshot'], { mp: 26, kind: 'phys', tgt: 'foe', power: 3.2, pierce: true, sure: true, el: 'holy', skill: true, aim: true, fx: 'star', d: ['一支帶著星光的箭。', 'An arrow trailing starlight.'] }),
  // Cade's oaths: paid in HP, harder the closer he is to falling
  oathcut: S(['誓斬', 'Oathcut'], { mp: 0, hpcost: 0.08, kind: 'phys', tgt: 'foe', power: 1.8, desperate: true, skill: true, oath: true, fx: 'ash', d: ['以體力為代價的重擊。體力越少越強。', 'A heavy blow paid for in HP. Stronger the lower his HP.'] }),
  oathward: S(['守誓', 'Oathward'], { mp: 0, hpcost: 0.12, kind: 'buff2', tgt: 'allies', st: ['protect', 'ward'], skill: true, oath: true, cast: 0.3, fx: 'buff', d: ['以體力為代價，讓全體同伴獲得護壁與魔障。', 'Paid for in HP: Protect and Ward on every friend.'] }),
  oathsweep: S(['誓約橫掃', 'Oathsweep'], { mp: 0, hpcost: 0.12, kind: 'phys', tgt: 'foes', power: 1.3, desperate: true, skill: true, oath: true, fx: 'ash', d: ['橫掃所有敵人。體力越少越強。', 'Sweeps every foe. Stronger the lower his HP.'] }),
  unbroken: S(['不破之誓', 'Unbroken'], { mp: 0, hpcost: 0.25, kind: 'phys', tgt: 'foe', power: 4.0, desperate: true, pierce: true, skill: true, oath: true, fx: 'star', d: ['賭上一切的一劍。', 'One cut with everything on it.'] }),
  // Owen's lore: monster skills he has seen (see LORE_FROM)
  lr_flame: S(['火焰吐息', 'Flame Breath'], { mp: 10, kind: 'dmg', tgt: 'foes', power: 42, el: 'fire', cast: 0.5, fx: 'fire', lore: true }),
  lr_frost: S(['冰息', 'Frost Breath'], { mp: 10, kind: 'dmg', tgt: 'foes', power: 42, el: 'ice', cast: 0.5, fx: 'ice', lore: true }),
  lr_rock: S(['落石', 'Rockfall'], { mp: 9, kind: 'dmg', tgt: 'foes', power: 38, el: 'earth', cast: 0.5, fx: 'quake', lore: true }),
  lr_storm: S(['雷暴', 'Thunderstorm'], { mp: 18, kind: 'dmg', tgt: 'foes', power: 80, el: 'bolt', cast: 0.7, fx: 'bolt', lore: true }),
  lr_wave: S(['巨浪', 'Tidal Wave'], { mp: 18, kind: 'dmg', tgt: 'foes', power: 80, el: 'water', cast: 0.7, fx: 'water', lore: true }),
  lr_spore: S(['睡眠粉', 'Sleep Dust'], { mp: 8, kind: 'status', tgt: 'foes', st: 'sleep', hit: 0.55, cast: 0.4, fx: 'dark', lore: true }),
  lr_hush: S(['無聲之歌', 'Hushing Song'], { mp: 8, kind: 'status', tgt: 'foes', st: 'mute', hit: 0.6, cast: 0.4, fx: 'dark', lore: true }),
  lr_drain: S(['吸血', 'Bloodsuck'], { mp: 8, kind: 'drain', tgt: 'foe', power: 55, cast: 0.4, fx: 'dark', lore: true }),
  lr_mend: S(['自癒', 'Mend'], { mp: 6, kind: 'heal', tgt: 'ally', multi: 1, power: 46, cast: 0.3, fx: 'heal', lore: true }),
  lr_spores: S(['毒孢子', 'Spore Cloud'], { mp: 10, kind: 'status', tgt: 'foes', st: 'poison', hit: 0.7, cast: 0.4, fx: 'poison', lore: true }),
  lr_gaze: S(['凝視', 'Gaze'], { mp: 6, kind: 'status', tgt: 'foe', st: 'slow', hit: 0.8, cast: 0.3, fx: 'dark', lore: true }),
  lr_eye: S(['邪眼', 'Evil Eye'], { mp: 16, kind: 'status', tgt: 'foe', st: 'stop', hit: 0.6, cast: 0.5, fx: 'dark', lore: true }),
  lr_acid: S(['強酸', 'Acid'], { mp: 7, kind: 'status', tgt: 'foe', st: 'brk', hit: 0.85, cast: 0.3, fx: 'poison', lore: true }),
  lr_ink: S(['墨噴', 'Ink Spray'], { mp: 7, kind: 'status', tgt: 'foes', st: 'blind', hit: 0.6, cast: 0.3, fx: 'dark', lore: true }),
  lr_coral: S(['珊瑚之歌', 'Coral Song'], { mp: 20, kind: 'heal', tgt: 'allies', power: 70, regen: true, cast: 0.7, fx: 'song', lore: true }),
  lr_whirl: S(['漩渦', 'Whirlpool'], { mp: 26, kind: 'dmg', tgt: 'foes', power: 120, el: 'water', cast: 0.9, fx: 'water', lore: true }),
  lr_magma: S(['岩漿噴發', 'Eruption'], { mp: 32, kind: 'dmg', tgt: 'foes', power: 150, el: 'fire', cast: 1.0, fx: 'fire', lore: true }),
  lr_blizzard: S(['暴風雪', 'Blizzard'], { mp: 32, kind: 'dmg', tgt: 'foes', power: 150, el: 'ice', cast: 1.0, fx: 'ice', lore: true }),
  lr_cyclone: S(['龍捲風', 'Cyclone'], { mp: 30, kind: 'dmg', tgt: 'foes', power: 140, el: 'wind', cast: 1.0, fx: 'wind', lore: true }),
  lr_laser: S(['光線', 'Beam'], { mp: 20, kind: 'dmg', tgt: 'foe', power: 165, el: 'bolt', cast: 0.6, fx: 'bolt', lore: true }),
  lr_holy: S(['聖光', 'Holy Ray'], { mp: 22, kind: 'dmg', tgt: 'foe', power: 175, el: 'holy', cast: 0.6, fx: 'holy', lore: true }),
  lr_ash: S(['灰之觸', 'Ashen Touch'], { mp: 24, kind: 'status', tgt: 'foe', st: 'ash', hit: 0.55, cast: 0.6, fx: 'ash', lore: true, d: ['宣告灰化：幾回合後倒下。', 'A sentence of ash: it falls after a few turns.'] }),
  lr_judge: S(['審判', 'Judgment'], { mp: 48, kind: 'dmg', tgt: 'foes', power: 230, el: 'holy', cast: 1.3, fx: 'holy', lore: true }),
};
// monster skill -> the lore Owen learns from it
export const LORE_FROM = {
  flame: 'lr_flame', frost: 'lr_frost', rockfall: 'lr_rock', storm: 'lr_storm', wave: 'lr_wave', spore: 'lr_spore', hush: 'lr_hush',
  drainbite: 'lr_drain', heal: 'lr_mend', sporecloud: 'lr_spores', gaze: 'lr_gaze', eyebeam: 'lr_eye', acid: 'lr_acid', inkjet: 'lr_ink',
  coralsong: 'lr_coral', whirl: 'lr_whirl', magma: 'lr_magma', blizzard: 'lr_blizzard', cyclone: 'lr_cyclone', laser: 'lr_laser',
  holyray: 'lr_holy', ashtouch: 'lr_ash', judgment: 'lr_judge',
};
export const PASSIVES3 = {
  stealup: { n: ['妙手', 'Sticky Fingers'], d: ['偷竊的成功率加倍。', 'Steals succeed twice as often.'] },
  ashward: { n: ['護灰', 'Ashguard'], d: ['不會被灰化。', 'Cannot be turned to ash.'] },
};

// ---------- items ----------
const I = (n, o) => ({ n, ...o });
export const ITEMS3 = {
  ashsalve: I(['灰化軟膏', 'Ash Salve'], { price: 80, use: 'cure', st: ['ash'], tgt: 'ally', d: ['治好灰化。', 'Cures Ashen.'] }),
  seabiscuit: I(['海餅乾', 'Sea Biscuit'], { price: 12, use: 'heal', power: 30, tgt: 'ally', d: ['水手的乾糧。回復 30 體力。', "A sailor's ration. Restores 30 HP."] }),
  // ores: refining at a smithy
  ore1: I(['鐵礦石', 'Iron Ore'], { price: 40, mat: true, d: ['精煉 +1、+2 用的礦石。', 'Ore for refining to +1 and +2.'] }),
  ore2: I(['秘銀礦', 'Mithril Ore'], { price: 260, mat: true, d: ['精煉 +3、+4 用的礦石。', 'Ore for refining to +3 and +4.'] }),
  ore3: I(['誓燼晶', 'Oathshard'], { price: 900, mat: true, d: ['燼月的碎片。精煉 +5 用。', 'A splinter of the Ember. For refining to +5.'] }),
  // fish: eaten, sold or traded at Haven
  f_minnow: I(['小銀魚', 'Silverling'], { price: 8, use: 'heal', power: 40, tgt: 'ally', fish: 1, d: ['回復 40 體力。', 'Restores 40 HP.'] }),
  f_carp: I(['湖鯉', 'Lake Carp'], { price: 40, use: 'heal', power: 160, tgt: 'ally', fish: 2, d: ['回復 160 體力。', 'Restores 160 HP.'] }),
  f_eel: I(['雷鰻', 'Thunder Eel'], { price: 90, use: 'dmg', power: 120, el: 'bolt', tgt: 'foes', fish: 3, d: ['丟出去！對全體敵人造成雷電傷害。', 'Throw it! Lightning damage to every foe.'] }),
  f_lantern: I(['燈籠魚', 'Lanternfish'], { price: 120, use: 'mp', power: 60, tgt: 'ally', fish: 3, d: ['回復 60 魔力。', 'Restores 60 MP.'] }),
  f_tuna: I(['赤鮪', 'Red Tuna'], { price: 300, use: 'heal', power: 600, tgt: 'ally', fish: 4, d: ['回復 600 體力。', 'Restores 600 HP.'] }),
  f_gold: I(['金鱗鯉', 'Goldscale'], { price: 1500, fish: 5, d: ['閃閃發光的稀有魚。避風村的魚販很想要。', "A rare, glittering fish. Haven's fishmonger wants these."] }),
  f_king: I(['誓海之王', 'Oathsea King'], { price: 0, fish: 6, d: ['傳說中的大魚。牠的鱗片會發出紅光。', 'The fish of legend. Its scales glow red.'] }),
  // key items
  rod: I(['釣竿', 'Fishing Rod'], { key: true, d: ['在碼頭的釣魚點按 Z 釣魚。', 'Press Z at a fishing spot on a pier.'] }),
  goodrod: I(['好釣竿', 'Fine Rod'], { key: true, d: ['更容易釣到大魚。', 'Big fish bite more often.'] }),
  oathember: I(['瑟拉的誓燼', "Sela's Oath-Ember"], { key: true, d: ['嵌在瑟拉手背上的紅色碎片。裂了一道縫。', "The red splinter set in the back of Sela's hand. It has cracked."] }),
};
// how Ashen is cured
export const CURE_ASH = ['remedy'];

// ---------- equipment ----------
const E = (n, slot, cls, price, st, o = {}) => ({ n, slot, cls, price, ...st, ...o });
export const EQUIP3 = {
  // daggers (Sela)
  knife: E(['小刀', 'Knife'], 'weapon', 'dagger', 80, { atk: 9, spd: 1 }),
  dirk: E(['匕首', 'Dirk'], 'weapon', 'dagger', 480, { atk: 17, spd: 1 }),
  kris: E(['波刃短劍', 'Kris'], 'weapon', 'dagger', 1500, { atk: 26, spd: 2 }),
  maingauche: E(['左手短劍', 'Main Gauche'], 'weapon', 'dagger', 3600, { atk: 36, def: 4, spd: 2 }, { teach: 'counter', ap: 60 }),
  assassin: E(['刺客之刃', "Assassin's Edge"], 'weapon', 'dagger', 7200, { atk: 48, spd: 3 }, { teach: 'critup', ap: 60 }),
  starfang: E(['星牙', 'Starfang'], 'weapon', 'dagger', 0, { atk: 64, spd: 4 }, { el: 'holy' }),
  thiefking: E(['盜王之刃', "Thief King's Blade"], 'weapon', 'dagger', 0, { atk: 96, spd: 6 }, { pass: ['breaker', 'stealup'], d: ['傳說中盜賊之王的短劍。', 'The dagger of the legendary King of Thieves.'] }),
  // tomes (Owen)
  notebook: E(['觀察筆記', 'Field Notes'], 'weapon', 'tome', 60, { atk: 4, mag: 3 }),
  bestiary: E(['魔物圖譜', 'Bestiary Folio'], 'weapon', 'tome', 900, { atk: 8, mag: 7 }),
  runetome: E(['符文之書', 'Rune Tome'], 'weapon', 'tome', 3000, { atk: 12, mag: 11 }, { teach: 'mpplus', ap: 50 }),
  tidetome: E(['潮汐之書', 'Tide Tome'], 'weapon', 'tome', 6600, { atk: 15, mag: 15 }, { boost: 'water' }),
  deeptome: E(['深淵之書', 'Abyssal Codex'], 'weapon', 'tome', 0, { atk: 18, mag: 20 }, { teach: 'mphalf', ap: 90 }),
  worldtome: E(['萬象之書', 'Book of All Things'], 'weapon', 'tome', 0, { atk: 24, mag: 30 }, { pass: ['mphalf'] }),
  // bows (Rowan): full damage from the back row
  shortbow: E(['短弓', 'Short Bow'], 'weapon', 'bow', 150, { atk: 12 }),
  longbow: E(['長弓', 'Long Bow'], 'weapon', 'bow', 800, { atk: 20 }),
  hunterbow: E(['獵弓', "Hunter's Bow"], 'weapon', 'bow', 2300, { atk: 30, spd: 1 }),
  windbow: E(['疾風弓', 'Gale Bow'], 'weapon', 'bow', 5800, { atk: 42, spd: 2 }, { el: 'wind' }),
  cicadabow: E(['蟬鳴弓', 'Cicada Bow'], 'weapon', 'bow', 0, { atk: 50, spd: 2 }, { teach: 'firststrike', ap: 60 }),
  starbow: E(['星弓', 'Star Bow'], 'weapon', 'bow', 0, { atk: 66 }, { el: 'holy' }),
  sunbow: E(['射日弓', 'Sunshooter'], 'weapon', 'bow', 0, { atk: 98 }, { pass: ['breaker'], d: ['據說曾射下一顆太陽。', 'Said to have shot down a sun.'] }),
  // greatswords (Cade)
  oathsword: E(['誓約大劍', 'Oath Greatsword'], 'weapon', 'greatsword', 0, { atk: 34 }, { d: ['白盟誓約騎士的大劍。', 'The greatsword of a Concord Oath Knight.'] }),
  claymore: E(['巨劍', 'Claymore'], 'weapon', 'greatsword', 4200, { atk: 46 }),
  flamberge: E(['焰形大劍', 'Flamberge'], 'weapon', 'greatsword', 8200, { atk: 60 }, { el: 'fire' }),
  oathbreaker: E(['斷誓之劍', 'Oathbreaker'], 'weapon', 'greatsword', 0, { atk: 100 }, { pass: ['breaker'], d: ['斬斷誓約的劍。', 'The sword that cuts oaths.'] }),
  // armour
  sailcoat: E(['帆布外套', 'Sailcloth Coat'], 'armor', 'light', 260, { def: 6, mdef: 3 }),
  thiefgarb: E(['盜賊裝', "Thief's Garb"], 'armor', 'light', 0, { def: 14, mdef: 7, spd: 2 }, { teach: 'stealup', ap: 40 }),
  scholarrobe: E(['學者長袍', "Scholar's Robe"], 'armor', 'robe', 2600, { def: 12, mdef: 16, mag: 2 }),
  rangercoat: E(['遊俠斗篷', "Ranger's Cloak"], 'armor', 'light', 3400, { def: 18, mdef: 11, spd: 1 }),
  coralmail: E(['珊瑚鎧', 'Coral Mail'], 'armor', 'heavy', 6000, { def: 34, mdef: 14 }, { resists: ['water'] }),
  oathmail: E(['誓約之鎧', 'Oath Mail'], 'armor', 'heavy', 0, { def: 44, mdef: 18 }, { pass: ['ashward'] }),
  ashcloak: E(['灰燼斗篷', 'Ashen Cloak'], 'armor', 'light', 0, { def: 40, mdef: 30, spd: 3 }, { pass: ['ashward'], resists: ['fire'] }),
  // helmets and hats (the head slot)
  bandanna: E(['頭巾', 'Bandanna'], 'head', 'any', 40, { def: 1 }),
  leathercap: E(['皮帽', 'Leather Cap'], 'head', 'light', 120, { def: 2, mdef: 1 }),
  ironhelm: E(['鐵盔', 'Iron Helm'], 'head', 'heavy', 300, { def: 4, mdef: 1 }),
  wizardhat: E(['尖頂帽', 'Pointed Hat'], 'head', 'robe', 220, { def: 1, mdef: 3, mag: 1 }),
  featherhat: E(['羽毛帽', 'Plumed Hat'], 'head', 'light', 1100, { def: 5, mdef: 3, spd: 1 }),
  steelhelm: E(['鋼盔', 'Steel Helm'], 'head', 'heavy', 1400, { def: 8, mdef: 2 }),
  circlet: E(['頭環', 'Circlet'], 'head', 'robe', 2200, { def: 4, mdef: 8, mag: 2 }),
  greenberet: E(['綠色貝雷帽', 'Green Beret'], 'head', 'light', 3000, { def: 8, mdef: 6, spd: 1 }, { teach: 'firststrike', ap: 40 }),
  mithrilhelm: E(['秘銀盔', 'Mithril Helm'], 'head', 'heavy', 4200, { def: 13, mdef: 5 }),
  sagehat: E(['賢者之帽', "Sage's Hat"], 'head', 'robe', 5200, { def: 7, mdef: 13, mag: 4 }, { teach: 'mpplus', ap: 50 }),
  thiefhood: E(['盜賊兜帽', "Thief's Hood"], 'head', 'light', 0, { def: 10, mdef: 7, spd: 2 }, { pass: ['stealup'] }),
  crystalhelm: E(['水晶盔', 'Crystal Helm'], 'head', 'heavy', 8400, { def: 18, mdef: 9 }),
  coralcrown: E(['珊瑚冠', 'Coral Crown'], 'head', 'any', 0, { def: 10, mdef: 14, mag: 3 }, { resists: ['water'] }),
  oathhelm: E(['誓約之盔', 'Oath Helm'], 'head', 'heavy', 0, { def: 22, mdef: 12 }, { teach: 'hpplus', ap: 80 }),
  starcrown: E(['星冠', 'Star Crown'], 'head', 'robe', 0, { def: 14, mdef: 22, mag: 6 }, { teach: 'autoward', ap: 80 }),
  dawncrown: E(['曙光之冠', 'Dawn Crown'], 'head', 'any', 0, { def: 24, mdef: 24, str: 4, mag: 4 }, { immune: true, d: ['防止所有異常狀態。', 'Wards off every ailment.'] }),
  // accessories
  thiefgloves: E(['盜賊手套', "Thief's Gloves"], 'acc', 'any', 2400, { spd: 1 }, { pass: ['stealup'], teach: 'stealup', ap: 50 }),
  ashcharm: E(['護灰符', 'Ash Charm'], 'acc', 'any', 3600, { mdef: 4 }, { pass: ['ashward'] }),
  anglerring: E(['釣者之戒', "Angler's Ring"], 'acc', 'any', 0, { def: 2, mdef: 2 }, { d: ['戴著釣魚時，大魚更常上鉤。', 'Big fish bite more often while you wear it.'] }),
  promisering: E(['約定之戒', 'Promise Ring'], 'acc', 'any', 0, { str: 6, mag: 6, def: 6, mdef: 6, spd: 2 }, { d: ['瑟拉送的戒指。「這次是我自己想守的約定。」', 'A ring from Sela. "This time it\'s a promise I want to keep."'] }),
};

// ---------- monster skills ----------
const K = (n, o) => ({ n, ...o });
export const FSK3 = {
  ashtouch: K(['灰之觸', 'Ashen Touch'], { kind: 'status', tgt: 'one', st: 'ash', hit: 0.45, fx: 'ash' }),
  oathbind: K(['誓縛', 'Oathbind'], { kind: 'status', tgt: 'one', st: 'stop', hit: 0.4, fx: 'dark' }),
  emberspit: K(['燼彈', 'Ember Spit'], { kind: 'magic', tgt: 'one', power: 40, el: 'fire', fx: 'fire' }),
  harpoon: K(['魚叉', 'Harpoon'], { kind: 'phys', tgt: 'one', power: 1.6 }),
  scatter: K(['散射', 'Scattershot'], { kind: 'phys', tgt: 'all', power: 0.8 }),
  inkjet: K(['墨噴', 'Ink Spray'], { kind: 'status', tgt: 'all', st: 'blind', hit: 0.35, fx: 'dark' }),
  coralsong: K(['珊瑚之歌', 'Coral Song'], { kind: 'heal', tgt: 'self', power: 0.12 }),
  quill: K(['尖刺', 'Quills'], { kind: 'phys', tgt: 'all', power: 0.7 }),
  chaffwhip: K(['麥鞭', 'Chaff Lash'], { kind: 'phys', tgt: 'one', power: 1.3, st: 'blind', hit: 0.3 }),
  buzz: K(['蟬鳴', 'Drone'], { kind: 'status', tgt: 'all', st: 'mute', hit: 0.3, fx: 'song' }),
  webshot: K(['蛛網', 'Web'], { kind: 'status', tgt: 'one', st: 'slow', hit: 0.7, fx: 'dark' }),
  pickaxe: K(['十字鎬', 'Pickaxe'], { kind: 'phys', tgt: 'one', power: 1.7, st: 'brk', hit: 0.3 }),
  orebeam: K(['燼光', 'Emberlight'], { kind: 'magic', tgt: 'all', power: 90, el: 'fire', fx: 'fire' }),
  judgment: K(['審判', 'Judgment'], { kind: 'magic', tgt: 'all', power: 200, el: 'holy', fx: 'holy' }),
  vowshatter: K(['碎誓', 'Vowshatter'], { kind: 'magic', tgt: 'all', power: 260, el: 'dark', fx: 'star' }),
  edict: K(['敕令', 'Edict'], { kind: 'buff', tgt: 'allfoes', st: 'haste' }),
  ashstorm: K(['灰燼風暴', 'Ashstorm'], { kind: 'magic', tgt: 'all', power: 170, fx: 'ash' }),
  moonfall: K(['月墜', 'Moonfall'], { kind: 'magic', tgt: 'all', power: 320, fx: 'star' }),
};

// ---------- monsters ----------
// one stat line from level and build, as in Part II
const BUILD = {
  base: {}, tank: { hp: 1.3, def: 1.35, spd: 0.7 }, brute: { hp: 1.25, def: 1.1, mag: 0.5 }, caster: { hp: 0.8, def: 0.8, mag: 1.35, mdef: 1.3 },
  fast: { hp: 0.85, def: 0.9, spd: 1.5 }, swarm: { hp: 0.6, exp: 0.6, gold: 0.6 }, elite: { hp: 1.6, exp: 1.7, gold: 1.5, def: 1.1 },
};
function line(lv, b = 'base') {
  const m = BUILD[b], k = (n) => m[n] || 1;
  return {
    lv, hp: Math.round((0.8 * lv * lv + 20) * k('hp')), atk: Math.round(2.4 * lv + 5), def: Math.round((0.8 * lv + 2) * k('def')), mag: Math.round((lv + 2) * k('mag')),
    mdef: Math.round(0.75 * lv * k('mdef')), spd: Math.round((6 + lv * 0.22) * k('spd')), exp: Math.round((0.2 * lv * lv + 4) * k('exp') * 1.4), gold: Math.round((0.14 * lv * lv + 10) * k('gold')),
  };
}
const M = (n, art, lv, b, o = {}) => ({ n, art, ...line(lv, b), ...o });
// a boss: a level line with its own HP, harder hits and the rewards of a boss
const BOSS = (n, art, lv, hp, o = {}) => ({ n, art, ...line(lv, 'base'), hp, atk: Math.round(3.0 * lv + 8), exp: Math.round(lv * lv * 6 + 120), gold: Math.round(lv * lv * 4 + 100), ...o });
const GREY = { sat: 0.1, lum: 1.05 }; // the Ashened
export const MON3 = {
  // chapter 1: the Kestrel shore and the drifting ship
  brineslime: M(['鹹水黏液', 'Brine Slime'], 'i_fslimeblue', 1, 'swarm', { weak: ['bolt'], steal: ['seabiscuit', 0.6] }),
  shorecrawler: M(['礁蛛', 'Reef Crawler'], 's_12', 2, 'base', { weak: ['fire'], acts: [['atk', 3], ['webshot', 1]], steal: ['potion', 0.5] }),
  gullwyrm: M(['鷗翼蛇', 'Gullwyrm'], 'e_agyvogh', 3, 'fast', { weak: ['bolt'], acts: [['atk', 3], ['dive', 1]], steal: ['seabiscuit', 0.6] }),
  bilgeling: M(['艙底魚人', 'Bilgeling'], 'i_zibgrey', 4, 'base', { weak: ['bolt'], acts: [['atk', 3], ['harpoon', 1]], drop: ['ore1', 0.15], steal: ['ore1', 0.4] }),
  ashsailor: M(['灰化水手', 'Ashened Sailor'], 'person:scout2', 5, 'brute', { scale: 2, human: true, look: GREY, weak: ['holy', 'water'], acts: [['atk', 3], ['ashtouch', 1]], drop: ['ashsalve', 0.2], steal: ['ashsalve', 0.5] }),
  bosun: BOSS(['灰化水手長', 'The Ashened Bosun'], 'person:soldier5', 7, 800, { boss: 'bosun', scale: 3, human: true, look: GREY, weak: ['holy', 'water'], acts: [['atk', 3], ['harpoon', 2], ['ashtouch', 1]], steal: ['sailcoat', 0.5] }),
  // chapter 2: the road from Whitesail and the Undercity
  gutterooze: M(['溝渠黏液', 'Gutter Ooze'], 'i_fslimegreen', 6, 'swarm', { weak: ['fire'], acts: [['atk', 2], ['poisonbite', 1]], steal: ['antidote', 0.6] }),
  sewerlizard: M(['下水道蜥', 'Sewer Lizard'], 's2_29', 7, 'fast', { look: { hue: 70, sat: 0.9 }, weak: ['ice'], acts: [['atk', 3], ['bite', 1]], drop: ['ore1', 0.15], steal: ['potion', 0.5] }),
  drainserpent: M(['排水蛇', 'Drain Serpent'], 'e_alcaetalo', 8, 'base', { weak: ['bolt'], absorb: ['water'], acts: [['atk', 2], ['squirt', 2]], steal: ['ether', 0.15] }),
  whiteguard: M(['白盟衛兵', 'Concord Guard'], 'person:soldier2', 8, 'base', { scale: 2, human: true, look: { sat: 0.3, lum: 1.3 }, acts: [['atk', 3], ['slash', 1]], drop: ['potion', 0.3], steal: ['ironhelm', 0.25] }),
  axeooze: M(['斧頭泥', 'Axe Ooze'], 's_22', 9, 'brute', { weak: ['fire'], acts: [['atk', 3], ['slash', 1]], drop: ['ore1', 0.2], steal: ['ore1', 0.5] }),
  cindergator: BOSS(['灰鱷', 'Cinder Gator'], 's2_29', 11, 3000, { boss: 'gator', scale: 2, look: { hue: -40, sat: 1.3, lum: 0.75 }, weak: ['ice'], acts: [['atk', 3], ['bite', 2], ['emberspit', 2]], steal: ['dirk', 0.6] }),
  // chapter 3: the Ashwheat plains and the old windmill
  wheatling: M(['麥穗妖', 'Wheatling'], 'e_skallagine', 10, 'swarm', { look: { hue: -55, sat: 1.2, lum: 1.2 }, weak: ['fire'], acts: [['atk', 2], ['chaffwhip', 1]], steal: ['potion', 0.6] }),
  fieldtoad: M(['田蛙人', 'Field Toad'], 's2_26', 11, 'base', { weak: ['ice'], acts: [['atk', 3], ['ink', 1]], steal: ['eyedrop', 0.6] }),
  harvestgob: M(['收割小鬼', 'Harvest Goblin'], 'i_gob', 11, 'fast', { weak: ['fire'], acts: [['atk', 3], ['goldsnatch', 1]], drop: ['ore1', 0.2], steal: ['featherhat', 0.08] }),
  crowimp: M(['烏鴉魔', 'Crow Imp'], 'e_bloomegas', 12, 'fast', { weak: ['bolt'], acts: [['atk', 2], ['peck', 2]], steal: ['ether', 0.2] }),
  mothsheep: M(['蛾綿羊', 'Mothsheep'], 'silkwool', 12, 'tank', { weak: ['fire'], acts: [['atk', 2], ['spore', 1]], drop: ['m_silk', 0.2], steal: ['m_silk', 0.4] }),
  millwraith: M(['磨坊怨靈', 'Mill Wraith'], 'e_romoath', 13, 'caster', { look: { sat: 0.25, lum: 0.9 }, undead: true, weak: ['holy', 'fire'], acts: [['drainbite', 2], ['hush', 1]], steal: ['ashsalve', 0.5] }),
  granarysnake: M(['穀倉蛇', 'Granary Snake'], 'e_nephorro', 13, 'base', { weak: ['ice'], acts: [['atk', 2], ['poisonbite', 2]], steal: ['antidote', 0.6] }),
  strawking: BOSS(['稻草王', 'The Strawking'], 'e_striptoban', 15, 5200, { boss: 'strawking', scale: 2, weak: ['fire'], acts: [['atk', 3], ['chaffwhip', 2], ['spore', 1], ['ashtouch', 1]], steal: ['thiefgloves', 0.4] }),
  // chapter 4: the Cicada Wood
  cicadabug: M(['鳴蟬', 'Cicada'], 's_05', 14, 'fast', { weak: ['fire', 'ice'], acts: [['atk', 2], ['buzz', 1]], steal: ['lozenge', 0.6] }),
  bluetreant: M(['藍樹精', 'Blue Treant'], 'e_amsah', 15, 'tank', { weak: ['fire'], acts: [['atk', 2], ['thornlash', 1], ['heal', 1]], drop: ['m_root', 0.2], steal: ['m_root', 0.5] }),
  leafimp: M(['葉精', 'Leaf Imp'], 'e_nodelugg', 15, 'caster', { weak: ['fire'], acts: [['spore', 1], ['ember', 1], ['atk', 1]], steal: ['ether', 0.25] }),
  gnat: M(['吸血蚋', 'Bloodgnat'], 's_16', 16, 'swarm', { weak: ['fire', 'wind'], acts: [['atk', 2], ['drainbite', 2]], steal: ['potion', 0.6] }),
  sporepuff: M(['孢子球', 'Sporepuff'], 'e_malaselora', 16, 'caster', { weak: ['fire'], acts: [['sporecloud', 2], ['spore', 1]], steal: ['remedy', 0.15] }),
  webspinner: M(['織網蛛', 'Webspinner'], 's_28', 17, 'base', { weak: ['fire'], acts: [['atk', 2], ['webshot', 2], ['poisonbite', 1]], drop: ['m_silk', 0.25], steal: ['m_silk', 0.5] }),
  woodmother: BOSS(['林之母', 'The Wood Mother'], 'e_aioln', 19, 5200, { boss: 'woodmother', scale: 2, look: { hue: 80, sat: 0.9 }, weak: ['fire'], acts: [['thornlash', 3], ['atk', 2], ['heal', 1], ['sporecloud', 1], ['buzz', 1]], steal: ['cicadabow', 0.5] }),
  // chapter 5: Brokenvow Canyon and the ember mines
  rockback: M(['岩背獸', 'Rockback'], 'scortoise', 18, 'tank', { weak: ['ice'], resist: ['earth'], acts: [['atk', 3], ['rockfall', 1]], drop: ['ore1', 0.3], steal: ['ore2', 0.15] }),
  minegolem: M(['礦坑機偶', 'Mine Golem'], 's2_25', 19, 'brute', { weak: ['bolt'], acts: [['atk', 3], ['pickaxe', 2]], drop: ['ore2', 0.15], steal: ['ore2', 0.35] }),
  cinderbones: M(['燼骨', 'Cinderbones'], 's2_18', 20, 'base', { undead: true, weak: ['holy', 'water'], acts: [['atk', 2], ['emberspit', 2]], steal: ['ashsalve', 0.5] }),
  embercrag: M(['燼岩怪', 'Embercrag'], 'e_vascabog', 20, 'caster', { weak: ['water', 'ice'], absorb: ['fire'], acts: [['emberspit', 2], ['orebeam', 1]], drop: ['ore3', 0.04], steal: ['ore2', 0.3] }),
  mineghoul: M(['礦坑食屍鬼', 'Mine Ghoul'], 'i_zibred', 21, 'fast', { undead: true, weak: ['holy', 'fire'], acts: [['atk', 3], ['poisonbite', 1], ['ashtouch', 1]], steal: ['ashsalve', 0.5] }),
  cinderskull: M(['燼火旋風', 'Cinder Whirl'], 'e_merollith', 22, 'caster', { weak: ['water'], absorb: ['fire'], acts: [['flame', 1], ['emberspit', 2]], steal: ['ether', 0.3] }),
  overseer: BOSS(['礦坑監工', 'The Overseer'], 'person:soldier4', 22, 4800, { boss: 'overseer', scale: 3, human: true, look: { sat: 0.4, lum: 1.2 }, acts: [['atk', 3], ['pickaxe', 2], ['oathbind', 1], ['shout', 1]], steal: ['steelhelm', 0.6] }),
  colossus3: BOSS(['誓燼巨像', 'The Oath Colossus'], 'golem', 24, 9000, { boss: 'colossus3', look: { hue: -20, sat: 1.4, lum: 0.9 }, weak: ['water', 'bolt'], absorb: ['fire'], acts: [['atk', 3], ['orebeam', 2], ['quake2', 1]], steal: ['ore3', 0.5] }),
  // chapter 6: the Coral Isles and the sunken temple
  jellyfloat: M(['浮游水母', 'Drift Jelly'], 's2_08', 23, 'caster', { weak: ['bolt'], absorb: ['water'], acts: [['zap', 2], ['spore', 1]], steal: ['f_lantern', 0.4] }),
  coralpolyp: M(['珊瑚蟲', 'Coral Polyp'], 'e_poeala', 24, 'tank', { weak: ['bolt', 'fire'], acts: [['atk', 2], ['coralsong', 1], ['quill', 1]], drop: ['m_crystal', 0.2], steal: ['m_crystal', 0.5] }),
  brainreef: M(['腦礁', 'Brain Reef'], 'e_tonor', 25, 'caster', { weak: ['bolt'], acts: [['gaze', 2], ['wave', 1]], steal: ['ether', 0.3] }),
  deepanemone: M(['深海海葵', 'Deep Anemone'], 'e_dhornagg', 25, 'base', { weak: ['fire'], acts: [['atk', 2], ['poisonbite', 2], ['inkjet', 1]], steal: ['f_eel', 0.4] }),
  seaslug: M(['海兔', 'Sea Slug'], 's2_15', 26, 'swarm', { weak: ['bolt'], acts: [['atk', 2], ['acid', 2]], steal: ['f_carp', 0.5] }),
  reefserpent: M(['礁海蛇', 'Reef Serpent'], 's2_16', 27, 'fast', { weak: ['bolt'], absorb: ['water'], acts: [['atk', 2], ['whirl', 1], ['bite', 1]], drop: ['m_scale', 0.15], steal: ['coralmail', 0.05] }),
  deepeye: BOSS(['深海之眼', 'The Deep Eye'], 'i_eyeball', 29, 18000, { boss: 'deepeye', scale: 3, weak: ['bolt'], absorb: ['water'], acts: [['eyebeam', 1], ['whirl', 2], ['gaze', 1], ['laser', 1]], steal: ['coralcrown', 0.5] }),
  // chapter 7: Lumenhold
  oathknight: M(['誓約騎士', 'Oath Knight'], 'person:soldier2', 28, 'elite', { scale: 2, human: true, look: { sat: 0.2, lum: 1.35 }, acts: [['atk', 3], ['slash', 2], ['oathbind', 1]], drop: ['ore2', 0.2], steal: ['mithrilhelm', 0.1] }),
  watcheye: M(['監視之眼', 'Watching Eye'], 'i_sender', 28, 'caster', { weak: ['holy'], acts: [['eyebeam', 1], ['laser', 1], ['gaze', 1]], steal: ['ether', 0.3] }),
  archivebrain: M(['檔案之腦', 'Archive Mind'], 'e_balahozodh', 29, 'caster', { weak: ['fire'], acts: [['hush', 1], ['storm', 1], ['gaze', 1]], steal: ['etherdew', 0.15] }),
  gargoyle: M(['石像鬼', 'Gargoyle'], 'i_zeoblue', 30, 'tank', { weak: ['earth'], acts: [['atk', 3], ['bite', 1]], drop: ['ore2', 0.2], steal: ['ore2', 0.4] }),
  inkwraith: M(['墨之怨靈', 'Ink Wraith'], 'e_empireus', 31, 'caster', { undead: true, weak: ['holy'], acts: [['inkjet', 1], ['drainbite', 2], ['ashtouch', 1]], steal: ['ashsalve', 0.5] }),
  velis: BOSS(['維莉絲團長', 'Knight-Captain Velis'], 'person:soldier1', 33, 30000, { boss: 'velis', scale: 3, human: true, look: { sat: 0.25, lum: 1.3 }, acts: [['atk', 3], ['thrust', 2], ['judgment', 1], ['edict', 1]], steal: ['oathhelm', 0.5] }),
  cade_boss: BOSS(['凱德', 'Cade'], 'person:d_helm', 30, 16000, { boss: 'cade', scale: 3, human: true, acts: [['atk', 3], ['slash', 2], ['oathbind', 1]], exp: 2000, gold: 0 }),
  // chapter 8: the Night of Ash
  ashwitch: M(['灰燼魔女', 'Ash Witch'], 'i_witch', 33, 'caster', { look: GREY, weak: ['holy'], acts: [['ashtouch', 1], ['darkfire', 1], ['frost', 1]], steal: ['ashcharm', 0.05] }),
  ashdrake: M(['灰化幼龍', 'Ashen Drakeling'], 'e_krodebb', 34, 'base', { look: GREY, weak: ['water'], acts: [['atk', 2], ['flame', 2]], drop: ['m_scale', 0.2], steal: ['m_scale', 0.4] }),
  shadowblade: M(['影刃', 'Shadowblade'], 's_07', 35, 'fast', { weak: ['holy'], acts: [['atk', 3], ['slash', 2]], steal: ['assassin', 0.05] }),
  ashhulk: M(['灰之巨人', 'Ash Hulk'], 's2_27', 36, 'brute', { look: GREY, weak: ['water'], acts: [['atk', 3], ['bodyslam', 1]], drop: ['ore2', 0.25], steal: ['ore3', 0.1] }),
  ashwyrm: BOSS(['灰化巨龍', 'The Ash Wyrm'], 'reddragon', 38, 42000, { boss: 'ashwyrm', look: GREY, weak: ['water', 'holy'], acts: [['atk', 2], ['ashstorm', 2], ['ashtouch', 1], ['bite', 1]], steal: ['ashcloak', 0.5] }),
  // chapter 9: the Oathfire Forge
  magmaface: M(['熔岩面', 'Magma Face'], 'i_zeobrown', 38, 'tank', { weak: ['water', 'ice'], absorb: ['fire'], acts: [['atk', 2], ['magma', 1]], steal: ['ore3', 0.15] }),
  sulfurdrake: M(['硫磺龍', 'Sulfur Drake'], 'e_ashgaroth', 39, 'fast', { weak: ['ice'], absorb: ['fire'], acts: [['atk', 2], ['flame', 1], ['sporecloud', 1]], steal: ['m_ember', 0.4] }),
  cindertwist: M(['燼旋', 'Cindertwist'], 'e_avamo', 40, 'caster', { weak: ['water'], absorb: ['fire'], acts: [['scorch', 2], ['magma', 1]], steal: ['etherdew', 0.2] }),
  forgeknight: M(['熔爐騎士', 'Forge Knight'], 'person:soldier4', 41, 'elite', { scale: 2, human: true, look: { hue: -20, sat: 1.3, lum: 0.8 }, acts: [['atk', 3], ['slash', 2], ['oathbind', 1]], drop: ['ore3', 0.1], steal: ['crystalhelm', 0.08] }),
  firebrain: M(['火之腦', 'Fire Mind'], 'e_motao', 42, 'caster', { look: { hue: -100, sat: 1.4 }, weak: ['ice'], acts: [['magma', 1], ['hush', 1], ['scorch', 1]], steal: ['etherdew', 0.25] }),
  serand: BOSS(['瑟蘭德', 'Serand, the Oathwright'], 'person:devout0', 44, 42000, { boss: 'serand', scale: 3, human: true, look: { sat: 0.15, lum: 1.4 }, acts: [['atk', 2], ['judgment', 1], ['oathbind', 1], ['ashtouch', 1], ['holyray', 1]], steal: ['starcrown', 0.5] }),
  // chapter 10: the Judging Moon
  mooneye: M(['審月之眼', 'Moon Eye'], 'i_eyeballgold', 44, 'caster', { weak: ['dark'], acts: [['eyebeam', 1], ['holyray', 2]], steal: ['etherdew', 0.3] }),
  moonroc: M(['月鵬', 'Moon Roc'], 'e_vosaol', 45, 'fast', { weak: ['wind'], acts: [['atk', 2], ['galedive', 1], ['cyclone', 1]], steal: ['m_feather', 0.5] }),
  dreamwyrm: M(['夢龍', 'Dream Wyrm'], 'e_dreamludd', 46, 'base', { weak: ['holy'], acts: [['atk', 2], ['blizzard', 1], ['spore', 1]], steal: ['m_star', 0.2] }),
  moonstalk: M(['月莖', 'Moonstalk'], 'e_tadama', 46, 'tank', { weak: ['fire'], acts: [['atk', 2], ['rootbind', 1], ['heal', 1]], steal: ['m_star', 0.25] }),
  judgebrain: M(['審判之腦', 'Judging Mind'], 'e_clerego', 47, 'caster', { weak: ['dark'], acts: [['judgment', 1], ['eyebeam', 1], ['hush', 1]], steal: ['ore3', 0.3] }),
  judgingheart: BOSS(['審月之心', 'The Judging Heart'], 'e_tinymenhalycid', 50, 42000, { boss: 'judgingheart', scale: 3, mag: 20, atk: 140, weak: ['dark'], acts: [['atk', 3], ['judgment', 2], ['moonfall', 1], ['vowshatter', 1], ['ashtouch', 1]] }),
  // the sea cave, after the story
  ashking: BOSS(['灰燼之王', 'The Ash King'], 'reddragon', 70, 120000, { boss: 'ashking', mag: 40, look: { sat: 0.05, lum: 0.45 }, weak: [], acts: [['atk', 2], ['ashstorm', 2], ['vowshatter', 1], ['moonfall', 1]] }),
};
// random encounters
export const ZONES3 = {
  kshore: [[4, ['brineslime', 'brineslime']], [3, ['shorecrawler']], [3, ['gullwyrm', 'brineslime']], [1, ['shorecrawler', 'shorecrawler']]],
  wreck: [[3, ['bilgeling', 'brineslime']], [3, ['ashsailor']], [2, ['bilgeling', 'bilgeling']], [2, ['gullwyrm', 'bilgeling']]],
  whiteroad: [[3, ['sewerlizard', 'gutterooze']], [3, ['whiteguard']], [2, ['drainserpent']], [2, ['sewerlizard', 'sewerlizard']]],
  sewer: [[3, ['gutterooze', 'gutterooze', 'sewerlizard']], [3, ['drainserpent', 'gutterooze']], [3, ['axeooze']], [2, ['sewerlizard', 'axeooze']]],
  wheat: [[4, ['wheatling', 'wheatling', 'wheatling']], [3, ['fieldtoad', 'wheatling']], [3, ['harvestgob', 'harvestgob']], [2, ['crowimp', 'mothsheep']]],
  mill: [[3, ['millwraith', 'granarysnake']], [3, ['crowimp', 'crowimp']], [2, ['mothsheep', 'millwraith']], [2, ['granarysnake', 'harvestgob']]],
  cicada: [[3, ['cicadabug', 'cicadabug']], [3, ['bluetreant', 'leafimp']], [3, ['gnat', 'gnat', 'gnat']], [2, ['sporepuff', 'webspinner']], [1, ['webspinner', 'webspinner']]],
  canyon: [[3, ['rockback', 'rockback']], [3, ['minegolem']], [2, ['embercrag', 'cinderbones']], [2, ['cinderbones', 'cinderbones', 'rockback']]],
  mine: [[3, ['minegolem', 'mineghoul']], [3, ['embercrag', 'cinderskull']], [2, ['mineghoul', 'mineghoul']], [2, ['cinderskull', 'cinderbones', 'cinderbones']]],
  coral: [[3, ['jellyfloat', 'jellyfloat']], [3, ['coralpolyp', 'seaslug']], [2, ['brainreef', 'deepanemone']], [2, ['reefserpent']]],
  temple3: [[3, ['brainreef', 'reefserpent']], [3, ['deepanemone', 'deepanemone']], [2, ['seaslug', 'seaslug', 'jellyfloat']], [2, ['coralpolyp', 'brainreef']]],
  auren2: [[3, ['oathknight']], [3, ['gargoyle', 'watcheye']], [2, ['reefserpent', 'rockback']], [2, ['crowimp', 'crowimp', 'crowimp']]],
  lumen: [[3, ['oathknight', 'watcheye']], [3, ['archivebrain', 'inkwraith']], [2, ['gargoyle', 'gargoyle']], [2, ['inkwraith', 'watcheye', 'watcheye']]],
  ashnight: [[3, ['ashwitch', 'ashdrake']], [3, ['shadowblade', 'shadowblade']], [2, ['ashhulk']], [2, ['ashdrake', 'ashwitch', 'ashdrake']]],
  forge: [[3, ['magmaface', 'sulfurdrake']], [3, ['cindertwist', 'firebrain']], [2, ['forgeknight']], [2, ['sulfurdrake', 'sulfurdrake', 'cindertwist']]],
  moon: [[3, ['mooneye', 'moonroc']], [3, ['dreamwyrm']], [2, ['moonstalk', 'judgebrain']], [2, ['moonroc', 'mooneye', 'mooneye']]],
};
export const BOSSES3 = {
  bosun: ['ashsailor', 'bosun', 'ashsailor'], gator: ['cindergator'], strawking: ['wheatling', 'strawking', 'wheatling'], woodmother: ['woodmother'],
  overseer: ['minegolem', 'overseer', 'minegolem'], colossus3: ['colossus3'], deepeye: ['deepeye'], velis: ['oathknight', 'velis', 'oathknight'],
  cade: ['cade_boss'], ashwyrm: ['ashwyrm'], serand: ['serand'], judgingheart: ['judgingheart'], ashking: ['ashking'],
};
export const BG3 = {
  kshore: 'plains', wreck: 'castle', whiteroad: 'plains', sewer: 'cave', wheat: 'wheat', mill: 'castle', cicada: 'forest', canyon: 'desert', mine: 'cave',
  coral: 'coral', temple3: 'shrine', auren2: 'plains', lumen: 'marble', ashnight: 'marble', forge: 'forge', moon: 'moon',
};
export const SHOPS3 = {
  kestrel3: ['potion', 'antidote', 'eyedrop', 'seabiscuit', 'ashsalve', 'tent', 'knife', 'ironsword', 'leather', 'sailcoat', 'bandanna', 'leathercap'],
  whitesail: ['potion', 'antidote', 'eyedrop', 'phoenix', 'ashsalve', 'tent', 'dirk', 'ironsword', 'spear', 'notebook', 'shortbow', 'longbow', 'oakrod', 'willow', 'ironarmor', 'traveler', 'magerobe', 'ironhelm', 'leathercap', 'wizardhat', 'ring'],
  haven: ['potion', 'hipotion', 'antidote', 'eyedrop', 'phoenix', 'ashsalve', 'ether', 'tent', 'kris', 'steelsword', 'longspear', 'bestiary', 'longbow', 'healstaff', 'firerod', 'icerod', 'chainmail', 'traveler', 'magerobe', 'steelhelm', 'featherhat', 'circlet'],
  thrush: ['hipotion', 'remedy', 'phoenix', 'ashsalve', 'ether', 'tent', 'bomb', 'frost', 'kris', 'hunterbow', 'catclaw', 'ironclaw', 'silkvest', 'featherhat', 'greenberet', 'powerband'],
  cindergate: ['hipotion', 'remedy', 'phoenix', 'ashsalve', 'ether', 'tent', 'bomb', 'thunderjar', 'maingauche', 'runetome', 'mithrilsword', 'windlance', 'ironhammer', 'steamhammer', 'tigerfang', 'claymore', 'steelplate', 'silkvest', 'scholarrobe', 'mithrilhelm', 'circlet', 'ashcharm', 'runebracelet'],
  coral3: ['hipotion', 'xpotion', 'remedy', 'phoenix', 'ether', 'healmist', 'tent', 'thunderjar', 'holywater', 'tidetome', 'windbow', 'sagestaff', 'silverstaff', 'coralmail', 'rangercoat', 'sagerobe', 'sagehat', 'tideguard', 'stormguard'],
  lumen3: ['xpotion', 'remedy', 'phoenix', 'etherdew', 'healmist', 'tent', 'holywater', 'galefan', 'smokebomb', 'assassin', 'flamberge', 'runeblade', 'silverlance', 'galerod', 'moonstaff', 'flameclaw', 'gearhammer', 'silverharp', 'crystalplate', 'stormcoat', 'lumenrobe', 'crystalhelm', 'swiftboots', 'protectring', 'wardamulet'],
  late3: ['xpotion', 'remedy', 'phoenix', 'etherdew', 'healmist', 'tent', 'holywater', 'galefan', 'quickdraught', 'irontonic', 'wardtonic', 'smokebomb', 'keenring', 'ashcharm'],
};
// refining: ore and gold for each step up (index = the plus being reached)
export const REFINE = [null, ['ore1', 1, 200], ['ore1', 2, 600], ['ore2', 1, 1500], ['ore2', 2, 4000], ['ore3', 1, 9000]];
// Haven's rebuilding: [gold, [material, n], what it builds]
export const HAVEN = [
  [300, ['ore1', 2], ['旅店', 'the inn']],
  [1200, ['m_silk', 2], ['道具店', 'the shop']],
  [3000, ['ore2', 2], ['鐵匠鋪', 'the smithy']],
  [5000, ['m_crystal', 2], ['釣魚碼頭', 'the fishing pier']],
  [12000, ['ore3', 1], ['鬥技場', 'the arena']],
];
// fishing: by spot, [weight, fish]; better rods and the Angler's Ring move the odds toward the end of the list
export const FISHING = {
  pier: [[6, 'f_minnow'], [4, 'f_carp'], [2, 'f_eel'], [1, 'f_lantern'], [0.3, 'f_gold']],
  sea: [[4, 'f_minnow'], [4, 'f_carp'], [3, 'f_eel'], [2, 'f_lantern'], [1.2, 'f_tuna'], [0.5, 'f_gold']],
  deep: [[3, 'f_carp'], [3, 'f_eel'], [3, 'f_lantern'], [2, 'f_tuna'], [1, 'f_gold'], [0.25, 'f_king']],
};
// speaker names
export const NAMES3 = {
  瑟拉: 'Sela', 歐文: 'Owen', 蘿溫: 'Rowan', 凱德: 'Cade', 瑟蘭德: 'Serand', 維莉絲: 'Velis', 維莉絲團長: 'Knight-Captain Velis', 誓約者: 'The Oathwright',
  水手長: 'Bosun', 港務官: 'Harbourmaster', 白盟衛兵: 'Concord Guard', 白盟祭司: 'Concord Priest', 獄卒: 'Jailer', 村長: 'Village Head', 魚販: 'Fishmonger',
  礦工: 'Miner', 監工: 'Overseer', 獵人: 'Hunter', 珊瑚巫女: 'Coral Priestess', 灰化者: 'The Ashened', 瑟拉的弟弟: "Sela's Brother", 托比: 'Toby',
  曙衛兵: 'Dawnguard', 船夫: 'Boatman', 稻草王: 'The Strawking', 林之母: 'The Wood Mother', 審月: 'The Judging Moon', 灰燼之王: 'The Ash King', 釣客: 'Angler',
};
