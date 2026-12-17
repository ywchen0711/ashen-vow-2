// node tools/npcaitest.mjs [shot-prefix|-] [llm] [model] [en]
// NPC AI 對白：哪些 NPC 是純對話 (可以交給 AI)、劇情位置與目標、不開 AI 時照原本台詞；加 llm 就實際載入模型和鎮民聊天
import { createRequire } from 'module';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('C:/WulinBricks/package.json');
const puppeteer = require('puppeteer-core');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const shot = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : null, LLM = process.argv[3] === 'llm', MODEL = process.argv[4] || 'Qwen2.5-1.5B-Instruct', EN = process.argv[5] === 'en';
const browser = await puppeteer.launch({ protocolTimeout: 0, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--enable-unsafe-webgpu', '--use-angle=d3d11', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage(); await page.setViewport({ width: 1024, height: 900 });
const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => m.type() === 'error' && !/404|Failed to load resource/.test(m.text()) && errs.push(m.text()));
await page.setRequestInterception(true);
page.on('request', (req) => { const u = new URL(req.url()); if (u.host !== 'localhost:5555') return LLM ? req.continue() : req.respond({ status: 404, body: '' });
  const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return req.respond({ status: 404, body: '' });
  req.respond({ status: 200, body: fs.readFileSync(f), contentType: { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.webmanifest': 'application/json' }[path.extname(f)] || 'application/octet-stream' }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await page.goto('http://localhost:5555/index.html'); await page.evaluate((en) => { localStorage.clear(); localStorage.setItem('ashen-vow-2-lang', en ? 'en' : 'zh'); }, EN); await page.reload();
await page.waitForFunction(() => window.READY, { timeout: 30000 }); await wait(800);
// start a new game and get to the first town
for (let i = 0; i < 40 && (await page.evaluate(() => G.scene)) !== 'field'; i++) { await page.keyboard.press('Enter'); await wait(400); }
for (let i = 0; i < 60 && (await page.evaluate(() => G.UI.active || G.F.busy)); i++) { await page.keyboard.press('Enter'); await wait(250); }
ok(await page.evaluate(() => G.scene === 'field'), 'a new game reaches the field');

// 1) every NPC in every map: which are plain talk (AI may voice them) and which keep their script (shops, inns, events)
const census = await page.evaluate(async () => {
  const A = await import('/js/npcai.js'), { MAPS } = await import('/js/maps.js');
  const ents = []; for (const m of Object.values(MAPS)) { let b = null; try { b = m.build?.(); } catch (e) { continue; } for (const e of b?.ents || []) if (e.type === 'npc') ents.push({ map: m.id, ...e }); }
  const flags0 = JSON.stringify(G.S.flags), gold0 = G.S.gold; let pure = 0, kept = 0; const sample = [], keptN = [];
  for (const e of ents) { const r = await A.record(e.talk, e, G.F.E); if (r?.pure) { pure++; if (sample.length < 4) sample.push({ who: r.who, terms: A.keyTerms(r.lines), line: r.lines[0].m.slice(0, 40) }); } else { kept++; keptN.push(e.talk); } }
  return { n: ents.length, pure, kept, sample, keptN: keptN.slice(0, 12), same: JSON.stringify(G.S.flags) === flags0 && G.S.gold === gold0, ch: A.chapterNow().n, step: A.stepNow()?.zh };
});
console.log(`   ${census.n} NPCs: ${census.pure} plain talk, ${census.kept} keep their scripts (${census.keptN.join(', ')}…)`);
for (const s of census.sample) console.log(`   ${s.who}: ${s.line}… key terms: ${s.terms.join('、')}`);
console.log(`   chapter ${census.ch}, current goal: ${census.step}`);
ok(census.n > 50 && census.pure > 20 && census.kept > 5, 'most townsfolk are plain talk; shops, inns and events keep their scripts');
ok(census.same, 'dry-running every NPC script changed no flags and no gold');
ok(census.ch === 1 && !!census.step, 'a new game is in chapter 1 with a current goal');

// 2) the story position follows the flags, and never runs ahead
const prog = await page.evaluate(async () => {
  const A = await import('/js/npcai.js'), B = await import('/js/bible3.js'), out = [];
  for (const f of [{}, { c1_start: 1, c1_done: 1, c2_voyage: 1, c2_city: 1 }, { c1_done: 1, c2_done: 1, c3_done: 1, has_sela: 1, haven: 1, c6_done: 1, c7_open: 1, c7_begin: 1 }]) out.push(`${A.chapterNow(f).n}: ${A.stepNow(f)?.zh}`);
  return { out, nCh: B.CHAPTERS.length, nSt: B.STEPS.length };
});
console.log('   ' + prog.out.join('\n   '));
ok(prog.nCh >= 10 && prog.nSt >= 30, `story bible: ${prog.nCh} chapters, ${prog.nSt} goals`);

// 3) without AI the NPCs say their written lines (nothing changes)
const plain = await page.evaluate(async () => (await import('/js/npcai.js')).active());
ok(!plain, 'with no model loaded the NPC AI is inactive (written lines)');

if (LLM) {
  console.log('-- loading ' + MODEL);
  const t0 = Date.now();
  await page.evaluate(() => { globalThis.NPCAI_PRE = []; });
  page.evaluate((m) => import('/js/llm.js').then((A) => A.load(m)), MODEL);
  for (let i = 0; i < 1800; i++) { await wait(1000); const st = await page.evaluate(async () => (await import('/js/llm.js')).LLM.state); if (i % 30 === 29) console.log(`   ${st} ${await page.evaluate(async () => { const L = (await import('/js/llm.js')).LLM; return Math.round(L.progress * 100) + '% ' + (L.text || ''); })}`); if (st !== 'loading' && st !== 'off') { console.log('   ' + st + ' after ' + Math.round((Date.now() - t0) / 1000) + 's'); break; } }
  ok(await page.evaluate(async () => (await import('/js/npcai.js')).active()), 'the model loaded and the NPC AI is active');
  // talk to plain-talk NPCs in the current map: the first talk, then "chat", then a typed question, then goodbye
  const said = [];
  await page.exposeFunction('__said', (n, m) => said.push(`${n || '（旁白）'}：${m}`));
  const talkAll = async (label) => {
  const npcs = await page.evaluate(async () => { const A = await import('/js/npcai.js'); const out = []; for (const e of G.F.ents.filter((x) => x.type === 'npc')) { const r = await A.record(e.talk, e, G.F.E); if (r?.pure) out.push(e.id); } return out; });
  console.log(`   plain-talk NPCs here (${await page.evaluate(() => { const n = G.F.def.name; return typeof n === 'function' ? n() : n; })}): ${npcs.join(', ')}`);
  await page.evaluate(() => { globalThis.NPCAI_LOG = []; });
  // pre-generation: while the player stands around, the lines get thought up in the background
  const tp = Date.now(), want = Math.min(npcs.length, 3) * 2;
  for (let k = 0; k < 600; k++) { if ((await page.evaluate(() => (globalThis.NPCAI_PRE || []).length)) >= want) break; await wait(1000); }
  const pre = await page.evaluate(() => (globalThis.NPCAI_PRE || []).splice(0));
  console.log(`   pre-generated ${pre.length} lines in ${Math.round((Date.now() - tp) / 1000)}s: ` + pre.map((x) => `${x.who}/${x.topic}${x.line ? '' : '(orig)'}`).join(', '));
  ok(pre.length >= want, `pre-generation made ${pre.length}/${want} lines`);
  const QS = EN ? ['Where should we go now?', 'What is an oath-ember?'] : ['我們現在該去哪裡？', '誓燼是什麼？'];
  for (const [i, id] of npcs.slice(0, 3).entries()) {
    said.length = 0; const t1 = Date.now(); let first = 0;
    const done = page.evaluate(async (id) => { const A = await import('/js/npcai.js'), e = G.F.ents.find((x) => x.id === id), E = { ...G.F.E, say: (n, m) => { window.__said(n, m); return G.F.E.say(n, m); } }; G.F.busy = true; const r = await A.talk(e.talk, e, E, G.F); G.F.busy = false; return r; }, id);
    let round = 0, asked = false;
    for (let k = 0; k < 400; k++) {
      await wait(300);
      const top = await page.evaluate(() => { const t = G.UI._stack.at(-1); return !t ? 'none' : document.getElementById('npcask') ? 'type' : 'page' in t ? 'say' : t.update.toString().includes('t++') ? 'think' : 'menu'; });
      if (top === 'none') { if (await Promise.race([done.then(() => 1), wait(50).then(() => 0)])) break; continue; }
      if (top === 'think') continue;
      if (top === 'say') { if (!first) first = Date.now() - t1; await page.keyboard.press('Enter'); continue; }
      if (top === 'type') { await page.type('#npcask input', QS[i % QS.length]); said.push('我：' + QS[i % QS.length]); await page.keyboard.press('Enter'); asked = true; continue; }
      if (top === 'menu') { round++; if (round === 1) await page.keyboard.press('Enter'); else if (round === 2) { await page.keyboard.press('ArrowDown'); await wait(80); await page.keyboard.press('Enter'); } else await page.keyboard.press('Escape'); }
    }
    const r = await done;
    console.log(`   == ${id} (first line after ${first}ms)\n   ` + said.join('\n   '));
    if (i === 0) ok(first < 2500, `${id}: the first line came at once (${first}ms), pre-generated`);
    const lg = await page.evaluate(() => (globalThis.NPCAI_LOG || []).splice(0)); for (const x of lg) if (x.ooc || !x.tidy) console.log('     (rejected) ' + JSON.stringify(x.raw).slice(0, 140));
    ok(r === true && said.length >= 3 && asked, `${id}: AI talk, chat and a typed question`);
    if (shot && i === 0) await page.screenshot({ path: shot + '_' + label + '.png' });
  }
  };
  await talkAll('kestrel');
  // chapter 2: Whitesail at night, after getting into the city
  await page.evaluate(async () => { const { loadMap } = await import('/js/field.js'); Object.assign(G.S.flags, { c1_start: true, c1_brief: true, c1_done: true, has_dorrin: true, has_sela: true, c2_voyage: true, c2_gate: true }); loadMap('ws_harbour', 12, 8, 'u'); });
  await page.evaluate(() => { globalThis.NPCAI_PRE = []; });
  await wait(800);
  console.log('   goal now: ' + (await page.evaluate(async () => (await import('/js/npcai.js')).stepNow()?.zh)));
  await talkAll('whitesail');
}
ok(!errs.length, 'no page errors' + (errs.length ? ':\n' + errs.slice(0, 8).join('\n') : ''));
await browser.close(); console.log(fails ? `${fails} FAILED` : 'all passed'); process.exit(fails ? 1 : 0);
