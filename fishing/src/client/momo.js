// ── momo-quiz: Momo 钓鱼乐 learning layer (added by kidlearning; not in fishing123) ──
// A question banner sits over the sky; some fish carry answer bubbles; landing the right one gives +150 points.
// Questions come from Momo (localStorage "momo-fish-pack", made by openFishing() in js/games/fishing.js) and every
// first answer to a question, plus the minutes played, goes straight into "momo-fish-inbox", which Momo turns into
// word/maths records and stars (applyFish). New species get a 华文 / English / BM name card that is read aloud.
const MQ_PACK = "momo-fish-pack", MQ_INBOX = "momo-fish-inbox", MQ_PASS = "momo-fish-pass";
const MQ_BONUS = 150;
const FISH_MS = {
  clown:"ikan badut", small:"ikan biru", starfish:"tapak sulaiman", jelly:"obor-obor", medium:"ikan emas",
  seahorse:"kuda laut", puffer:"ikan buntal", crab:"ketam", big:"ikan merah", lobster:"udang karang", turtle:"penyu",
  squid:"sotong", manta:"ikan pari manta", sword:"ikan todak", ghostjelly:"obor-obor hantu", shark:"ikan jerung",
  king:"raja ikan", magmacrab:"ketam lava", chest:"peti harta karun", narwhal:"narwhal", amphora:"tempayan purba",
  angler:"ikan tanglung", oarfish:"ikan dayung", crown:"mahkota laut", whale:"ikan paus", boss:"raksasa laut dalam",
};
const MQ_TXT = {
  zh: { en:"用英文怎么说？", ms:"用国文怎么说？", count:"一共有几个？", how:"🐼 钓出写着<b>正确答案</b>的鱼：+150 分，还有 Momo 的 ⭐！",
        yes:"答对了！", no:"不是 {a} 哦，再找找", got:"🎣 答对 <b>{n}</b> 题 · 第一次就答对 {f} 题 → Momo ⭐ +{f}",
        none:"这一局还没钓到答案鱼，下次试试看 🐼", newf:"认识新朋友！", look:"💡 发光的鱼就是答案！" },
  en: { en:"in English?", ms:"in Malay (BM)?", count:"How many?", how:"🐼 Catch the fish with the <b>right answer</b>: +150 points and Momo ⭐!",
        yes:"Correct!", no:"Not {a} — keep looking", got:"🎣 {n} answers caught · {f} right the first time → Momo ⭐ +{f}",
        none:"No answer fish this round — try again 🐼", newf:"New friend!", look:"💡 The glowing fish has the answer!" },
};
const mqT = (k, v) => String((MQ_TXT[lang] || MQ_TXT.zh)[k] || "").replace(/\{(\w+)\}/g, (_, x) => v && v[x] != null ? v[x] : "");
const mqEsc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const mqStr = (v, n) => typeof v === "string" ? v.slice(0, n) : typeof v === "number" && isFinite(v) ? String(v) : "";

function mqLoadPack() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem(MQ_PACK) || "null"); } catch (_) {}
  let pass = null;
  try { pass = JSON.parse(localStorage.getItem(MQ_PASS) || "null"); } catch (_) {}
  const qs = [];
  if (p && Array.isArray(p.qs)) for (const q of p.qs.slice(0, 120)) {
    if (!q || typeof q !== "object" || !Array.isArray(q.o)) continue;
    const a = mqStr(q.a, 24), o = [...new Set(q.o.map(x => mqStr(x, 24)).filter(x => x && x !== a))].slice(0, 4);
    if (!a || o.length < 2) continue;
    qs.push({ k: q.k === "m" ? "m" : "w", lang: q.lang === "ms" ? "ms" : "en", t: mqStr(q.t, 40), w: mqStr(q.w, 60),
      g: mqStr(q.g, 20), l: Math.min(3, Math.max(1, +q.l || 1)), e: mqStr(q.e, 40), p: mqStr(q.p, 40), say: mqStr(q.say, 80), a, o });
  }
  if (!qs.length) for (let i = 0; i < 20; i++) { // opened on its own: simple sums, recorded for nobody
    const x = 1 + Math.floor(Math.random() * 9), y = 1 + Math.floor(Math.random() * (10 - x)), s = x + y;
    const o = [...new Set([s - 1, s + 1, s + 2, s - 2].filter(v => v >= 0 && v !== s))].slice(0, 3).map(String);
    qs.push({ k: "m", g: "add", l: 1, e: "", p: `${x} + ${y} = ?`, say: `${x}加${y}等于几？`, a: String(s), o });
  }
  const kid = (pass && typeof pass.kid === "string" && pass.kid) || (p && typeof p.kid === "string" && p.kid) || "";
  return { qs, kid: kid.slice(0, 60) };
}

const MQ = { on: true, qs: [], kid: "", order: [], cur: null, idx: -1, tt: 0, wait: 0, glow: false,
  n: 0, first: 0, cards: [], cardT: 0, seenRound: new Set(), sayAt: 0, secs: 0, secsAt: Date.now() };

function mqSpeak(text, l, cancel) {
  try {
    const ss = window.speechSynthesis; if (!ss || !text || !soundOn) return;
    if (cancel) ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const want = l === "ms" ? ["ms", "id"] : l === "en" ? ["en"] : ["zh"];
    const vs = ss.getVoices();
    let v = null;
    for (const w of want) { v = vs.find(x => x.lang && x.lang.toLowerCase().startsWith(w)); if (v) break; }
    u.lang = v ? v.lang : l === "ms" ? "ms-MY" : l === "en" ? "en-GB" : "zh-CN";
    if (v) u.voice = v;
    u.rate = l === "zh" ? 0.95 : 0.9;
    ss.speak(u);
  } catch (_) {}
}

// Each first answer goes to Momo straight away, so nothing is lost when the time is up mid-round.
function mqPost(entry) {
  if (!MQ.kid) return;
  try {
    const box = JSON.parse(localStorage.getItem(MQ_INBOX) || "null");
    const list = box && Array.isArray(box.list) ? box.list : [];
    list.push(Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), kid: MQ.kid, t: Date.now() }, entry));
    localStorage.setItem(MQ_INBOX, JSON.stringify({ list: list.slice(-500) }));
  } catch (_) {}
}
function mqFlushSecs() {
  const s = Math.round(MQ.secs); if (s < 1) return;
  MQ.secs = 0; mqPost({ secs: Math.min(600, s) });
}
setInterval(() => { // count the minutes the page is in front, for Momo's daily time limit
  const now = Date.now(), d = Math.min(5, (now - MQ.secsAt) / 1000); MQ.secsAt = now;
  if (!document.hidden) MQ.secs += d;
  if (MQ.secs >= 30) mqFlushSecs();
}, 1000);
window.addEventListener("pagehide", mqFlushSecs);
document.addEventListener("visibilitychange", () => { if (document.hidden) mqFlushSecs(); });
window.momoFishFlush = mqFlushSecs;

function mqNext() {
  if (!MQ.qs.length) { MQ.cur = null; return; }
  if (!MQ.order.length) {
    MQ.order = MQ.qs.map((_, i) => i);
    for (let i = MQ.order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [MQ.order[i], MQ.order[j]] = [MQ.order[j], MQ.order[i]]; }
    if (MQ.order.length > 1 && MQ.order[MQ.order.length - 1] === MQ.idx) MQ.order.unshift(MQ.order.pop());
  }
  MQ.idx = MQ.order.pop();
  const q = MQ.qs[MQ.idx];
  MQ.cur = { q, idx: MQ.idx, uid: Math.random(), miss: 0, missed: false };
  MQ.glow = false; MQ.tt = 0;
  for (const it of items) it.mq = null;
  mqBanner(true);
}

function mqPrompt(q) {
  if (q.k === "w") return { pic: q.e, txt: `<b>${mqEsc(q.p)}</b> ${mqT(q.lang)}`, say: lang === "en" ? `${q.p}, ${mqT(q.lang)}` : `${q.p}，${q.lang === "ms" ? "国文" : "英文"}怎么说？`, sl: "zh" };
  if (q.e) return { pic: q.e, txt: mqEsc(q.p || mqT("count")), say: q.say || mqT("count"), sl: "zh" };
  return { pic: "", txt: `<b class="mq-eq">${mqEsc(q.p)}</b>`, say: q.say || q.p, sl: "zh" };
}

function mqBanner(speak) {
  const box = document.getElementById("mq"); if (!box) return;
  const c = MQ.cur;
  if (!c || state !== "playing") { box.classList.add("hidden"); return; }
  const pr = mqPrompt(c.q);
  box.querySelector(".mq-pic").textContent = pr.pic;
  box.querySelector(".mq-pic").classList.toggle("hidden", !pr.pic);
  box.querySelector(".mq-txt").innerHTML = pr.txt + (MQ.glow ? `<span class="mq-hint">${mqT("look")}</span>` : "");
  box.querySelector(".mq-n").textContent = "✔ " + MQ.n;
  box.classList.remove("hidden", "pop"); void box.offsetWidth; box.classList.add("pop");
  if (speak) mqSpeak(pr.say, pr.sl, true);
}

function mqStart() {
  if (online) { MQ.on = false; return; }
  MQ.on = true;
  const pk = mqLoadPack(); MQ.qs = pk.qs; MQ.kid = pk.kid;
  MQ.n = 0; MQ.first = 0; MQ.order = []; MQ.seenRound.clear(); MQ.cards = []; MQ.wait = 0;
  mqCardHide();
  setTimeout(() => { if (state === "playing") mqNext(); }, 900);
}

function mqEnd() {
  MQ.cur = null; MQ.wait = 0;
  for (const it of items) it.mq = null;
  mqBanner(false); mqCardHide(); mqFlushSecs();
}

function mqResults() {
  const r = document.getElementById("mq-res"); if (!r) return;
  r.innerHTML = MQ.n ? mqT("got", { n: MQ.n, f: MQ.first }) : mqT("none");
}

const mqEligible = it => !it.mq && !it.kind.hazard && !it.kind.power && it.id !== "coin" && it.id !== "shard" &&
  itemScore(it) < 400 && it.x > 60 && it.x < W - 60 && it.y > SEA_Y + 90 && it.y < FLOOR_Y - 40;

function mqTick(dt) {
  if (!MQ.on || online || state !== "playing") return;
  if (MQ.wait > 0) { MQ.wait -= dt; if (MQ.wait <= 0) mqNext(); return; }
  mqCardTick(dt);
  const c = MQ.cur; if (!c) return;
  MQ.tt -= dt; if (MQ.tt > 0) return; MQ.tt = 0.4;
  const tagged = items.filter(it => it.mq && it.mq.uid === c.uid);
  const shown = new Set(tagged.map(it => it.mq.t));
  const need = [];
  if (!tagged.some(it => it.mq.ok)) need.push({ t: c.q.a, ok: true });
  const wrongs = c.q.o.filter(x => !shown.has(x));
  for (let i = tagged.filter(it => !it.mq.ok).length; i < 2 && wrongs.length; i++) need.push({ t: wrongs.splice(Math.floor(Math.random() * wrongs.length), 1)[0], ok: false });
  if (!need.length) return;
  const cand = items.filter(mqEligible).sort(() => Math.random() - 0.5);
  for (const n of need) {
    const it = cand.pop(); if (!it) break;
    it.mq = { t: n.t, ok: n.ok, uid: c.uid };
    it.vx *= 0.55; if (it.life < 12) it.life = 12; it.stun = 0;
  }
}

// Called from land() for every fish that came up; returns bonus points.
function mqLand(it, x, y) {
  if (!MQ.on || online) return 0;
  mqCardQueue(it.id);
  const c = MQ.cur, tag = it.mq; it.mq = null;
  if (!c || !tag || tag.uid !== c.uid) return 0;
  const q = c.q;
  const rec = ok => q.k === "w" ? { k: "w", lang: q.lang, t: q.t, w: q.w, ok } : { k: "m", g: q.g, l: q.l, ok };
  if (tag.ok) {
    if (!c.missed) { MQ.first++; mqPost({ r: rec(true) }); }
    MQ.n++;
    pop(x, y - 40, "✔ " + mqT("yes") + " " + tag.t, "#8bf5a8", 26);
    splash(x, SEA_Y, 26, "#ffd6e7"); fanfare();
    MQ.sayAt = Date.now();
    mqSpeak(q.k === "w" ? q.a : (lang === "en" ? q.a : q.a), q.k === "w" ? q.lang : "zh", true);
    MQ.cur = null; MQ.wait = 1.4;
    for (const o of items) o.mq = null;
    const box = document.getElementById("mq"); if (box) box.querySelector(".mq-n").textContent = "✔ " + MQ.n;
    return MQ_BONUS;
  }
  if (hook.catches.some(o => o.mq && o.mq.ok && o.mq.uid === c.uid)) return 0; // the right one is on the same line: no miss
  if (!c.missed) { c.missed = true; mqPost({ r: rec(false) }); }
  c.miss++;
  pop(x, y - 40, mqT("no", { a: tag.t }), "#ffb3c7", 20);
  beep(260, 0.14, "triangle", 0.04);
  if (c.miss >= 2 && !MQ.glow) { MQ.glow = true; mqBanner(false); }
  return 0;
}

// Answer bubbles over the tagged fish; returns their boxes so the plain score labels keep clear of them.
function mqLabels() {
  const boxes = [];
  if (!MQ.on || online || !MQ.cur) return boxes;
  ctx.save();
  ctx.font = "900 21px 'Baloo 2','Segoe UI','PingFang SC',sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const it of items) {
    if (!it.mq || it.mq.uid !== MQ.cur.uid) continue;
    const x = clamp(it.x, 50, W - 50), y = it.y - it.kind.lo - 8;
    const w = Math.max(48, ctx.measureText(it.mq.t).width + 24), h = 34;
    const glow = MQ.glow && it.mq.ok;
    if (glow) {
      ctx.fillStyle = `rgba(255,226,92,${0.45 + Math.sin(waveT * 8) * 0.25})`;
      pill(ctx, x - w / 2 - 7, y - h / 2 - 7, w + 14, h + 14, 18); ctx.fill();
      ctx.beginPath(); ctx.arc(it.x, it.y, it.kind.hw + 10, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,226,92,.85)"; ctx.lineWidth = 4; ctx.stroke();
    }
    ctx.fillStyle = "#fffaf2"; pill(ctx, x - w / 2, y - h / 2, w, h, 14); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 7, y + h / 2 - 1); ctx.lineTo(x + 7, y + h / 2 - 1); ctx.lineTo(it.x, y + h / 2 + 9); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = glow ? "#ffb400" : "#ff8fb1"; pill(ctx, x - w / 2, y - h / 2, w, h, 14); ctx.stroke();
    ctx.fillStyle = "#3b2a4a"; ctx.fillText(it.mq.t, x, y + 1);
    boxes.push({ x, y }, { x: x - w / 3, y }, { x: x + w / 3, y });
  }
  ctx.restore();
  return boxes;
}

// ── fish name cards ──
function mqCardQueue(id) {
  if (!FISH_MS[id] || MQ.seenRound.has(id)) return;
  MQ.seenRound.add(id);
  if (MQ.cards.length < 3) MQ.cards.push(id);
  if (MQ.cardT <= 0) mqCardShow();
}
function mqCardShow() {
  const box = document.getElementById("mcard"); if (!box) return;
  const id = MQ.cards.shift(); if (!id) { mqCardHide(); return; }
  const k = KINDS[id];
  const th = box.querySelector(".mc-pic"); th.innerHTML = ""; th.appendChild(fishThumb(id, 64));
  box.querySelector(".mc-new").textContent = mqT("newf");
  box.querySelector(".mc-zh").textContent = k.name;
  box.querySelector(".mc-en").textContent = k.en;
  box.querySelector(".mc-ms").textContent = FISH_MS[id];
  box.classList.remove("hidden", "pop"); void box.offsetWidth; box.classList.add("pop");
  MQ.cardT = 3.6;
  const quiet = Date.now() - MQ.sayAt < 1500;
  setTimeout(() => {
    mqSpeak(k.name, "zh", false); mqSpeak(k.en, "en", false); mqSpeak(FISH_MS[id], "ms", false);
  }, quiet ? 1500 : 0);
}
function mqCardTick(dt) {
  if (MQ.cardT <= 0) return;
  MQ.cardT -= dt;
  if (MQ.cardT <= 0) { if (MQ.cards.length) mqCardShow(); else mqCardHide(); }
}
function mqCardHide() { MQ.cardT = 0; const b = document.getElementById("mcard"); if (b) b.classList.add("hidden"); }

// Momo the panda, drawn on the boat instead of the pirate.
function momoPanda(g, x, y) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#2b2b33"; g.beginPath(); g.ellipse(0, 12, 10, 9, 0, 0, Math.PI * 2); g.fill();       // body
  g.fillStyle = "#fff"; g.beginPath(); g.ellipse(0, 13, 6, 6, 0, 0, Math.PI * 2); g.fill();            // tummy
  g.fillStyle = "#2b2b33"; g.beginPath(); g.arc(-8, -10, 4.6, 0, Math.PI * 2); g.arc(8, -10, 4.6, 0, Math.PI * 2); g.fill(); // ears
  g.fillStyle = "#fff"; g.beginPath(); g.arc(0, -2, 10.5, 0, Math.PI * 2); g.fill();                   // head
  g.strokeStyle = "#2b2b33"; g.lineWidth = 1.2; g.stroke();
  g.fillStyle = "#2b2b33"; g.beginPath(); g.ellipse(-4.2, -3, 3, 3.6, -0.5, 0, Math.PI * 2); g.ellipse(4.2, -3, 3, 3.6, 0.5, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-3.6, -3.6, 1.1, 0, Math.PI * 2); g.arc(4.8, -3.6, 1.1, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#2b2b33"; g.beginPath(); g.ellipse(0, 1.6, 1.8, 1.2, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ff9fbf"; g.beginPath(); g.arc(-7, 2.5, 1.8, 0, Math.PI * 2); g.arc(7, 2.5, 1.8, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#2b2b33"; g.lineWidth = 1; g.beginPath(); g.arc(0, 3, 2.2, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = "#ffcf5c"; g.beginPath(); g.ellipse(0, -11.5, 9, 3, 0, 0, Math.PI * 2); g.fill();      // straw hat
  g.beginPath(); g.ellipse(0, -14, 5.5, 4, 0, Math.PI, 0); g.fill();
  g.fillStyle = "#ff7aa8"; g.fillRect(-5.5, -13.5, 11, 2);
  g.restore();
}

document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("#mq-say"); if (!b) return;
  e.stopPropagation(); if (MQ.cur) { const pr = mqPrompt(MQ.cur.q); mqSpeak(pr.say, pr.sl, true); }
});
{ const h = document.getElementById("mq-how"); if (h) h.innerHTML = mqT("how"); }
// read-only snapshot for automated tests
window.momoFishState = () => ({ n: MQ.n, first: MQ.first, cur: MQ.cur ? MQ.cur.q.a : null, state, W, H, hook: hook.state, hy: hook.y, hx: hook.x,
  fish: items.filter(i => i.mq).map(i => ({ x: i.x, y: i.y, vx: i.vx, t: i.mq.t, ok: i.mq.ok })) });
