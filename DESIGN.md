# 灰誓騎士Ⅱ　誓火之海 · The Ashen Vow II: The Oathfire Sea — design

The sequel runs on Ashen Vow's engine and keeps its data tables (heroes, spells, items, gear, monsters) as a library.
Everything new lives in files with a `3` in the name: `js/data3.js`, `js/maps3*.js`, `js/story3*.js`, `js/systems3.js`.
The old maps and story (`maps.js`, `maps2.js`, `story.js`, `story2.js`) are not loaded; `maps.js` still exports the
grid helpers (`grid`, `npc`, `warp`, `chest`, `trig`, `save`, `both`, `def`, `MAPS`) the new maps use.

All text is bilingual: `L('中文', 'English')`. Names in `say()` are Chinese (the UI translates known names through
`NAMES` in data3.js).

## Story

Three years after the bell of Belltoll. When the Ember went out, it did not vanish: it broke, and its embers fell into
the southern sea. At night the sea between the old land and the southern continent of **Auren (奧倫)** glows red:
the **Oathfire Sea (誓火之海)**.

On Auren the **Pale Concord (白盟)**, led by the **Oathwright Serand (誓約者瑟蘭德)**, gathers the fallen embers and
sets one in every citizen's hand: an **oath-ember (誓燼)**. Each person swears an oath on it. Break it, and the
ember burns you to ash: the **Ashened (灰化者)**, grey statues that line the roads. Order by fear. Serand means to
forge every ember into a new moon, the **Judging Moon (審月)**, that will bind the whole world to one oath.

Hale once obeyed every order he was given and burned a village for it. Now he meets **Sela (瑟拉)**, a thief from
Auren who broke her oath to save her brother's life and is slowly turning to ash from the hand up. Her clock is the
story's clock. The theme: a vow kept by fear is a chain; a promise kept freely is what makes people who they are.

### Chapters (level at the start → end)

| # | Title | Where | New friends / events | Boss |
|---|-------|-------|----------------------|------|
| 1 | 漂流船 The Drifting Ship (1→6) | Kestrel (紅隼港), the drifting ship | Hale (start), Sela, Dorrin | 灰化水手長 Ashened Bosun |
| 2 | 白帆港 Whitesail (6→10) | the voyage, Whitesail, the Undercity sewers | Owen (beast scholar, freed from the Concord jail) | 灰鱷 Cinder Gator |
| 3 | 麥田裡的灰像 Ash in the Wheat (10→14) | Ashwheat plains, Haven (a burned village to rebuild), the old windmill | rebuilding Haven begins; Steal pays off | 風車裡的稻草王 Strawking |
| 4 | 鳴蟬林 The Cicada Wood (14→18) | Cicada Wood, Thrush (畫眉村, hunters) | Rowan (ranger); her brother Cade is a Concord Oath Knight | 林之母 Wood Mother |
| 5 | 斷誓峽谷 Brokenvow Canyon (18→23) | Cindergate (mining town), the ember mines | Tal (wandering monk) rejoins; the miners are freed; the boat 海燕號 | 礦坑監工 + 誓燼巨像 Oath Colossus |
| 6 | 珊瑚之歌 Coral Song (23→28) | the Coral Isles by boat, the sunken temple | Miel and Nyra arrive (Nyra calls the Tidewyrm again); Sela's arm worsens | 深海之眼 The Deep Eye |
| 7 | 白光之都 Lumenhold (28→33) | the capital Lumenhold, its cathedral, the oath archive | Brin arrives with the Dawnguard; Cade fights Rowan, then defects and joins | 誓約騎士團長 Knight-Captain Velis |
| 8 | 灰之夜 Night of Ash (33→38) | Lumenhold falls into chaos; Haven is attacked; rescue | Sela nearly turns to ash; Ilse sings her name back (Ilse joins) | 灰化巨龍 Ash Wyrm |
| 9 | 誓火山 The Oathfire Forge (38→44) | the volcano where the Judging Moon is forged | Dorrin's new Wren (ember-proof hull) | 瑟蘭德 Serand |
| 10 | 審月 The Judging Moon (44→50) | the moon itself, floating over the sea | every friend; the promises each one made | 審月之心 The Judging Heart |
| — | 尾聲 Epilogue | Haven rebuilt, Kestrel | the oath-embers go dark; Sela's hand heals | |

Optional, after chapter 7: the Haven arena cups, the deep fishing hole, the Wren's hidden islands, a superboss
(灰燼之王 The Ash King) in the sea cave.

## Heroes

Returning (their old commands): Hale (Dawn Knight from the start: fight/vow/cover/white/item), Dorrin (gadget), Tal
(focus/kick), Miel (white/pray), Nyra (call/black), Brin (leap), Ilse (sing/scan). Gowan is gone.

New (data3.js `HEROES3`):
- **瑟拉 Sela**, 盜賊 Thief. `steal` (take an item; better at higher level), later `mug` (hit and steal). Dagger, light armour, hats.
- **歐文 Owen**, 魔物學者 Beast Scholar. `lore`: learns monster skills that hit the party while he is standing (blue magic). Tome, robe, hats.
- **蘿溫 Rowan**, 遊俠 Ranger (a young woman). `aim`: Snipe (never misses, ignores defence), Volley (three random arrows), Pinning Shot (slow), Venom Arrow, later Starshot. Bow, light armour.
- **凱德 Cade**, 誓約騎士 Oath Knight (Rowan's older brother; defects). `oath`: skills paid in HP that grow stronger the lower his HP (Oathcut, Oathward on all, Unbroken). Greatsword, heavy armour, helms.

## Systems added

1. **Head slot (頭部).** Every hero gets `head`. Gear with `slot: 'head'`; `cls` is the armour kind (`heavy` helms, `light` caps, `robe` hats, `any`).
2. **Refining (精煉) +1..+5.** Smiths raise a worn piece's level for gold and ore (`ore1` 鐵礦石, `ore2` 秘銀礦, `ore3` 誓燼晶).
   Each plus: weapons +8% atk (min +2), armour +8% def/mdef (min +1). Stored per item id in `S.refine` (every copy improves).
3. **Steal (偷竊).** Monsters carry `steal: [item, rate]`; the rare steal is often gear or ore you cannot buy.
4. **Lore (魔物技).** Monster skills marked `lore: true` in `LORE3` become spells Owen can learn by being hit (or seeing
   them hit a friend) while he is alive.
5. **Haven (重建避風村).** Talk to the village head and give gold and materials to rebuild, in five stages:
   inn → shop → smithy (refining) → fishing pier → arena. Each stage changes the map and adds people.
6. **Fishing (釣魚).** At piers with a rod: a timing game (stop the swinging marker in the green). Fish heal, sell, or
   trade at Haven's fishmonger for prizes.
7. **Weather and light.** Maps can set `weather: 'rain' | 'snow' | 'embers' | 'ash' | 'petals'` and `night: true`.

## Art (same 8-bit style, improved)

- New monsters from the unused art in `assets/mon` (e_*, i_*, s_*, s2_*) and recolours.
- Weather particles, night tint with lit windows, ember glow over the sea.
- New battle backdrops per region (`makeBg` kinds: wheat, coral, marble, forge, moon).
- Field portraits are not added (the original has none); people keep their 16x16 sprites.

## Flags

Chapter progress: `c1_start`, `c1_sela`, `c1_ship`, `c1_done`, `c2_*`, ... `c10_done`.
Friends: `has_<id>` (set by `E.join`). Haven: `haven` = stage 0..5.

## How the pieces fit (for whoever writes a chapter)

- Files: chapter N writes `js/maps3_cN.js` and `js/story3_cN.js` (c2 = chapters 2-3, c4 = 4-5, c6 = 6-7, c8 = 8-9,
  c10 = chapter 10, the epilogue and the post-game sea cave). Maps import from `./maps.js` (`grid, npc, warp, chest,
  trig, save, def, fishspot, ashened, shut`); scripts import from `./scriptkit.js` (`SCRIPTS, def, has, inn, shopTalk,
  smithTalk, chapter`). Do not import `maps3.js` or `story3.js` (they import you).
- Do not edit shared files (main.js, battle.js, data3.js, maps3.js, ...). The exception: the lines of your own chapters'
  monsters and bosses in data3.js, with small single-line Edit calls, when a playtest shows they need retuning.
  Key items and extra speaker names can be added from your own story file: `Object.assign(ITEMS, {...})` (import
  ITEMS from data.js) and `Object.assign(NAMES, {...})` (import NAMES from i18n.js).
- A chapter begins with `chapter(E, n, zh, en)` (the title card), sets `S.flags.cN_*` as it goes and `cN_done` at the end.
- The toolbox `E`: say, talk, ask, wait, sfx, music(name), ent(id), walk(ent, 'udlr', speed), walkPlayer('udlr'), join(id, lv),
  leave(id), give(id, n), heal(), save(), rest(msg), shop(list), battle(troopOrBossId, { bg, noRun, noGameOver }),
  refine(), haven(), fish(spot), arena(), has(id), setShip(map, x, y), removeEnt(idOrEnt), spawn({ type: 'npc', id,
  sprite, x, y, dir }), flash(col, frames), shake(n), fadeOut(), warp(map, x, y, dir), ending(), setDark(v, col).
- Map defs: `def(id, { name, music, safe, night, weather, dark, build: (flags) => grid(rows, legend, { id, zone, dark, night, weather }), extra: (flags) => [people] })`.
  Every row the same width (grid() throws otherwise). NPC options: `{ wander, fixed, dir, cond: (f) => bool, look: { hue, sat, lum } }`.
  `look` recolours a sprite so crowds vary. People sprites: see assets/meta.json `chars` (66 keys).
- Music names: airship battle boss comrade courtesan deities dungeon empire fanfare finale gameover inn pagoda potentiam
  prelude rage rebels reunion sanctuary title town victory villain waltz world.
- Battle backgrounds (`bg`): plains forest cave lake shrine desert castle tower well burnt cloister root temple volcano gear
  sky wheat coral marble forge moon sea.
- Shops (SHOPS3): kestrel3 whitesail haven thrush cindergate coral3 lumen3 late3. Zones (ZONES3): kshore wreck whiteroad
  sewer wheat mill cicada canyon mine coral temple3 auren2 lumen ashnight forge moon. Bosses (BOSSES3): bosun gator
  strawking woodmother overseer colossus3 deepeye velis cade ashwyrm serand judgingheart ashking.
- Text: every line `L('中文', 'English')`; Chinese is the main language, written naturally (Traditional Chinese, Taiwan).
  Write the files with the Write/Edit tools, never shell heredocs (they mangle backslashes and quotes here).

### Where the world map meets the places (map id: entry from the world, exit back onto the world)

| place | map id | enter at (x, y, facing) | leave to world (x, y) | gate flag |
|---|---|---|---|---|
| Whitesail | whitesail | 14, 22, u | 12, 13 | none |
| Haven | haven | 13, 19, u | 18, 27 | none |
| the windmill | mill1 | 9, 14, u | 27, 32 | c3_mill |
| Thrush | thrush | 13, 19, u | 12, 45 | c3_done |
| Cicada Wood | cicada1 | 13, 21, u | 22, 41 | c4_wood |
| Cindergate | cindergate | 15, 21, u | 40, 35 | (the pass opens with c4_done) |
| the mines | mine1 | 13, 20, u | 47, 42 | c5_mine |
| Coral Village | coralvillage | 13, 19, u | 62, 51 | (an island: reached by ferry) |
| the sunken temple | temple1 | 12, 20, u | 71, 55 | c6_temple |
| Lumenhold | lumenhold | 15, 23, u | 58, 17 | c7_open |
| the Forge | forge1 | 13, 20, u | 69, 25 | c9_open |
| the sea cave | seacave1 | 12, 20, u | 5, 56 | cleared |

The canyon pass opens with `c4_done`; the bridge east with `c7_done`. Coral Village and the temple are islands: ferries are
scripts (a boatman who asks, then `E.warp`): Cindergate's dock to and from Coral Village (from `c5_done`); Coral Village
to the temple (`c6_temple`); Coral Village to Lumenhold's harbour (`c7_open`). From chapter 8's end the Wren flies again:
`S.flags.wren = true; E.setShip('world', x, y)` parks it (step on it to board; Z lands).

### Chapter beats

**2 白帆港 Whitesail (6→10).** `c2_begin` (called by the Petrel in Kestrel): title card; the five-day voyage on the
Petrel (a small deck map `petrel_deck`, night, embers; Sela talks of Toby, nine, with "ash lung"; Hale of Thornby); a
sea-monster fight; arrival at Whitesail by night. At the gate every outsider must swear the Harbour Oath on an ember;
Hale refuses. Smugglers' way in: the Undercity (sewers `undercity1`, `undercity2`, zone sewer, boss gator). Whitesail:
white marble city, Concord priests, citizens with embers in their palms, Ashened statues in the square as a warning,
shop whitesail, inn, smith, a fishing pier. The jail: Toby is no longer there: moved to the Oath Archive in Lumenhold.
In the next cell: **Owen** (beast scholar, jailed for teaching that an ember can break; Sela's cracked ember is his
proof) joins (`E.join('owen')`; explain Lore). Owen's theory: every oath has a twin, the oath-seal kept in the Archive;
free the seal and the ember goes quiet. Leave by the outlet onto the world. `c2_done`. Chests: thiefgarb, featherhat,
ore1, ashsalve, ether.

**3 麥田裡的灰像 Ash in the Wheat (10→14).** The Ashwheat plains: Ashened farmers standing in the fields (missed harvest
quotas). Haven: burned for hiding oath-breakers, a handful of people left, the village head (村長, an old woman). Hale
sees Thornby in it and promises to rebuild: `E.haven()` (stages in HAVEN; the map changes with `S.flags.haven`: inn,
shop haven, smithy with refining, a fishing pier with `fishspot('water', 'sea')` and the fishmonger, an arena that uses
`E.arena()`). The fishmonger trades fish for prizes (3 Goldscale: Angler's Ring; an Oathsea King: the Fine Rod and
something good). The seed grain is in the old windmill, taken over by the Strawking (`c3_mill`; `mill1`, `mill2`, zone
mill, boss strawking). `c3_done`; a hunter says Thrush needs help.

**4 鳴蟬林 The Cicada Wood (14→18).** Thrush (畫眉村), the hunters' village (shop thrush). **Rowan** joins; her brother
**Cade** swore the Knight's Oath and is an Oath Knight. The wood's guardian, the Wood Mother, has gone mad: the Concord
drove an ember into her. Rowan guides (`c4_wood`; `cicada1`, `cicada2`, zone cicada, boss woodmother). Cade arrives
with Oath Knights to take the ember; he and Rowan face each other; he lets them go ("next time my oath will make me
kill you"). `c4_done` (the hunters' path through the mountains to the canyon opens).

**5 斷誓峽谷 Brokenvow Canyon (18→23).** Cindergate, the mining town (shop cindergate, smith): miners sworn to dig
embers. **Tal** is there undercover as a miner (he followed rumours of the fallen Ember, to guard it as he guards the
Lenses); he rejoins, and `S.flags.p2_ember = true` (Tiger Rush). The mines (`c5_mine`; `mine1` to `mine3`, zone mine,
bosses overseer then colossus3). The freed miners give their ore barge: the ferry from Cindergate's dock to Coral
Village. `c5_done`.

**6 珊瑚之歌 Coral Song (23→28).** Coral Village (islanders the Concord has not yet sworn; shop coral3; a pier).
**Miel and Nyra** arrive on the Petrel (Dorrin fetched them after Hale's letter) and join. Sela's grey has reached her
elbow. The Coral Priestess: the sunken temple's Tide Mirror shows the truth: Serand is forging every ember into the
Judging Moon. Nyra calls the Tidewyrm again (`S.calls.push('tide')`). The temple (`c6_temple`; `temple1`, `temple2`,
zone temple3, boss deepeye). The Mirror shows Toby in the Oath Archive. `c6_done`; `c7_open`; the ferry to Lumenhold.

**7 白光之都 Lumenhold (28→33).** The white capital (shop lumen3), the cathedral, the Oath Archive (`archive1`,
`archive2`, zone lumen). **Brin** arrives with the Dawnguard as a diversion; she joins and `S.flags.p2_brin = true`.
Hale's own moment: `S.flags.p2_hale = true` (his Vows return). Cade bars the Archive: battle `cade` (a spar the party
wins); Rowan reaches him; he sees Toby, half grey, and chooses: his oath was to protect the innocent. He frees his own
oath-seal and joins. They free Toby's seal: Toby lives. Knight-Captain Velis (boss velis). Serand appears and carries
every oath-seal away to the Forge. `c7_done` (the bridge east is lowered).

**8 灰之夜 Night of Ash (33→38).** Serand lights every ember at once: across Auren people begin to turn to ash (`c8`:
the world goes dark with falling ash, zone ashnight). Haven is attacked; the party defends it. Sela collapses: her
cracked ember is consuming her. **Ilse** arrives (with Brin's Dawnguard ship) and sings Sela's name back; Ilse joins.
The Ash Wyrm's nest (boss ashwyrm). `c8_done`; Dorrin's Wren II with an ember-proof hull: `S.flags.wren = true`,
`E.setShip('world', x, y)`; `c9_open`.

**9 誓火山 The Oathfire Forge (38→44).** The volcano (`forge1` to `forge3`, zone forge). Serand: his home was destroyed
in a war by people who broke their word; he believes only fear keeps promises. Boss serand. The Judging Moon rises
anyway, already forged, and starts pulling every ember into the sky. `S.flags.p2_wind = true` (Dorrin's Starburst).
`c9_done`.

**10 審月 The Judging Moon (44→50).** The Wren flies to the moon (`moon1`, `moon2`, `moonheart`, zone moon). Each
friend faces the promise they keep (short vignettes). Boss judgingheart. The moon breaks; the embers go dark. Sela gives
Hale the Promise Ring. `E.ending()` runs `SCRIPTS.epilogue(E)`: Haven rebuilt (whatever stage it reached), Sela's hand
whole, Toby, Cade and Rowan, the Dawnguard; the last line is Hale's. After the credits the game continues in Haven with
`cleared`: the sea cave (`seacave1`, `seacave2`, boss ashking) holds the best gear.

### Unique gear to place (chests; the steals are already set in data3.js)

ch2 thiefgarb featherhat · ch3 steelhelm (and the fishmonger's anglerring, goodrod) · ch4 greenberet cicadabow · ch5
runetome thiefhood ashcharm ore2 ore3 · ch6 starfang sagehat coralmail · ch7 deeptome starbow assassin oathmail · ch9
oathbreaker (Cade) cosmosrod aurorastaff · ch10 promisering (story), starplate skyweave cosmicrobe starharp skyfist
starforge · sea cave: sunbow thiefking worldtome dawncrown daybreaker skypiercer.
