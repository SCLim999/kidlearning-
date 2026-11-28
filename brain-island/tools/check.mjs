// node brain-island/tools/check.mjs — run before committing. Checks that:
//  · every script index.html loads exists and parses, and every .js under js/ is loaded,
//  · zh / en / ms have exactly the same keys and no empty strings,
//  · every key the code asks for (t('…') / T('…') and the keys built from the island, game and badge data) exists.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
let bad = 0; const fail = (m) => { bad++; console.log("✗ " + m); };
const html = readFileSync(ROOT + "index.html", "utf8");
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const walk = (d) => readdirSync(ROOT + d).flatMap((f) => (statSync(ROOT + d + "/" + f).isDirectory() ? walk(d + "/" + f) : [d + "/" + f]));
for (const f of scripts) { if (!existsSync(ROOT + f)) { fail("missing script " + f); continue; } try { new vm.Script(readFileSync(ROOT + f, "utf8"), { filename: f }); } catch (e) { fail(f + ": " + e.message); } }
for (const f of walk("js").filter((f) => f.endsWith(".js"))) if (!scripts.includes(f)) fail("not loaded by index.html: " + f);
const L = Object.fromEntries(["zh", "en", "ms"].map((l) => [l, JSON.parse(readFileSync(ROOT + "languages/" + l + ".json", "utf8"))]));
const keys = new Set(Object.keys(L.en));
for (const l of ["zh", "ms"]) {
  for (const k of keys) if (!(k in L[l])) fail(l + ".json is missing " + k);
  for (const k of Object.keys(L[l])) if (!keys.has(k)) fail(l + ".json has an extra key " + k);
}
for (const l in L) for (const [k, v] of Object.entries(L[l])) if (typeof v !== "string" || !v.trim()) fail(l + ".json: empty " + k);
// keys used literally in the code
const code = scripts.map((f) => (existsSync(ROOT + f) ? readFileSync(ROOT + f, "utf8") : "")).join("\n");
for (const m of code.matchAll(/\b[tT]\('([a-z][\w.-]*)'(?!\s*\+)/g)) if (!m[1].endsWith('.') && !keys.has(m[1])) fail("code uses a missing key " + m[1]);
// keys built from the data
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(readFileSync(ROOT + "js/data/islands.js", "utf8") + readFileSync(ROOT + "js/data/rewards.js", "utf8") + ";this.D={ISLANDS,GAMES,BADGES,ACCESSORIES,DECOR};", ctx);
const { ISLANDS, GAMES, BADGES, ACCESSORIES, DECOR } = ctx.D;
const need = [...ISLANDS.flatMap((i) => ["island." + i.id + ".name", "island." + i.id + ".intro", i.skill]), ...GAMES.flatMap((g) => ["game." + g.id + ".name", "game." + g.id + ".desc", ...g.skills]),
  ...BADGES.flatMap((b) => ["badge." + b.id + ".name", "badge." + b.id + ".how"]), ...["6-8", "9-10", "11-12"].map((a) => "age." + a), ...["easy", "medium", "hard"].map((l) => "level." + l),
  ...GAMES.filter((g) => g.phase <= 2).map((g) => "game." + g.id + ".how"), ...[1, 2, 3].flatMap((i) => ["fb.right" + i, "res.title" + i, "res.encourage" + i]),
  ...["ones", "tens", "hundreds", "thousands"].map((p) => "place." + p), ...["add", "sub", "mul", "div", "two"].map((o) => "ma.hint." + o),
  ...["1", "2", "3"].map((n) => "trophy." + n), ...["decor", "acc"].map((k) => "my.tab." + k), ...["hat", "face", "hand"].map((k) => "my.slotName." + k), "my.wear", "my.wearing", ...["parent", "teacher", "admin"].map((r) => "role." + r), "role.parent.what", "role.teacher.what",
  ...["parents", "teachers", "admins", "students", "classes", "rounds", "rounds7"].map((k) => "adm." + k), "rep.perQ", "rep.minutes",
  ...["even", "odd", "animal", "fruit", "gt", "lt", "mult", "between", "evenGt", "notMult", "digitSum"].map((r) => "lb.rule." + r)];
need.push(...ACCESSORIES.map((x) => "acc." + x.id), ...DECOR.map((x) => "decor." + x.id));
for (const k of need) if (!keys.has(k)) fail("data needs a missing key " + k);
for (const g of GAMES) if (!ISLANDS.some((i) => i.id === g.island && i.games.includes(g.id))) fail("game " + g.id + " is not on its island");
console.log(bad ? bad + " problem(s)" : `✓ ${scripts.length} scripts parse and are all loaded · ${keys.size} keys in zh/en/ms · every key the code uses exists`);
process.exit(bad ? 1 : 0);
