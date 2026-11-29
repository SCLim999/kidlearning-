/* Island3D — a small 3D treasure-hunt island shared by Momo (学习世界) and Brain Island. No library, plain canvas 2D.
   One world, two cameras the child can switch at any time:
     · 'iso' — a bird's-eye 3D view (turn it with ⟲ ⟳, tap a tile to walk there)
     · 'fp'  — first person, moving one tile at a time and turning in quarter turns (gentle on young eyes)
   The host app supplies the look, the words and the questions:
     Island3D.start(el, {
       seed, theme:{sea,sea2,sand,sandSide,grass,grassSide,hill,hillSide,sky1,sky2,trees:[emoji],props:[emoji],landmark},
       guide, avatar, hat, chests:3, found:[indexes opened today], view:'iso'|'fp', pos?:{x,y,dir,rotT} (to carry on after a redraw),
       labels:{exit,quest,questDone,talk,open,hint,iso,fp,turnL,turnR,close,next,tryAgain,locked,intro:[lines],done:[lines],
               chestTitle,hiddenHint,moveHelp},
       ask(i) → {prompt, peek?, peekMs?, options:[{html, ok}], hint?, explain?}   // safe HTML from the host
       onAnswer(i, firstTry, ok), onChest(i) → reward html, onAll() → reward html, onView(v), onExit(), sfx(name)
     }) → { destroy(), refresh(), state, world, act(), press(dir) }
   Everything is keyboard-operable: arrows / WASD move, Enter or Space acts, V switches the view, Q / E turn the bird's-eye view.
   Chests are buried: they only show up within 2 tiles (💡 shows the nearest one for a few seconds). */
(function () {
  'use strict';
  const N = 15, Z = { sea: -0.18, sand: 0.12, grass: 0.38, hill: 0.9 };
  const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // east, south, west, north (grid)
  function rng(seed) { let h = 1779033703 ^ String(seed).length; for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; }
    return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- world ---------- */
  function makeWorld(seed, nChests, theme) {
    for (let attempt = 0; attempt < 30; attempt++) {
      const R = rng(seed + ':' + attempt), c = (N - 1) / 2, land = [], T = [];
      const wob = Array.from({ length: 6 }, () => R() * 1.2 - 0.6);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const dx = x - c, dy = y - c, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy), edge = 5.6 + wob[0] * Math.sin(2 * a + wob[1] * 3) + wob[2] * Math.sin(3 * a + wob[3] * 3);
        const k = r > edge ? 'sea' : r > edge - 1.3 ? 'sand' : 'grass'; T.push({ x, y, k, obj: null });
      }
      const at = (x, y) => (x >= 0 && y >= 0 && x < N && y < N ? T[y * N + x] : null);
      // hills: one or two round lumps on the grass
      for (let h = 0; h < 2; h++) { const hx = Math.round(c + (R() * 6 - 3)), hy = Math.round(c + (R() * 6 - 3)), hr = 1.2 + R() * 1.1;
        for (const t of T) if (t.k === 'grass' && Math.hypot(t.x - hx, t.y - hy) <= hr) t.k = 'hill'; }
      // landmark in the middle, the spawn on the south shore, the guide next to it
      const mid = at(Math.round(c), Math.round(c)); if (mid.k === 'sea') continue; mid.obj = { t: 'landmark' };
      let spawn = null; for (let y = N - 1; y >= 0 && !spawn; y--) { const t = at(Math.round(c), y); if (t.k === 'sand') spawn = t; }
      if (!spawn) continue;
      const g = [at(spawn.x + 1, spawn.y), at(spawn.x - 1, spawn.y), at(spawn.x, spawn.y - 1)].find(t => t && t.k !== 'sea' && !t.obj); if (!g) continue; g.obj = { t: 'guide' };
      // trees and props
      for (const t of T) if (!t.obj && t !== spawn && Math.hypot(t.x - spawn.x, t.y - spawn.y) > 1.5) {
        if ((t.k === 'grass' || t.k === 'hill') && R() < 0.16) t.obj = { t: 'tree', e: theme.trees[Math.floor(R() * theme.trees.length)] };
        else if (t.k !== 'sea' && R() < 0.05) t.obj = { t: 'prop', e: theme.props[Math.floor(R() * theme.props.length)] };
      }
      // walkable land reachable from spawn
      const walk = t => t && t.k !== 'sea' && (!t.obj || t.obj.t === 'chest');
      const dist = new Map([[spawn, 0]]), q = [spawn];
      while (q.length) { const t = q.shift(); for (const [dx, dy] of DIRS) { const n = at(t.x + dx, t.y + dy); if (walk(n) && !dist.has(n)) { dist.set(n, dist.get(t) + 1); q.push(n); } } }
      const spots = [...dist.entries()].filter(([t, d]) => d >= 4 && !t.obj).map(([t]) => t);
      const chests = [];
      for (const t of spots.sort(() => R() - 0.5)) { if (chests.length >= nChests) break; if (chests.every(o => Math.abs(o.x - t.x) + Math.abs(o.y - t.y) >= 4)) chests.push(t); }
      if (chests.length < nChests || dist.size < 40) continue;
      chests.forEach((t, i) => { t.obj = { t: 'chest', i }; });
      return { T, at, spawn, chests };
    }
    throw new Error('island3d: no island');
  }

  /* ---------- engine ---------- */
  function start(el, o) {
    const L = o.labels, th = o.theme, W0 = makeWorld(o.seed, o.chests || 3, th), at = W0.at;
    const found = new Set(o.found || []), S = { view: o.view === 'fp' ? 'fp' : 'iso', rot: 0, rotT: 0, x: W0.spawn.x, y: W0.spawn.y, px: W0.spawn.x, py: W0.spawn.y, dir: 3, yaw: -Math.PI / 2,
      moving: null, path: [], hintUntil: 0, hintChest: null, modal: null, alive: true, t0: performance.now(), dirty: true };
    W0.chests.forEach(t => { if (found.has(t.obj.i)) t.obj.open = true; });
    if (o.pos) { const p = o.pos, t = at(p.x, p.y); if (t && t.k !== 'sea' && !t.obj) Object.assign(S, { x: p.x, y: p.y, px: p.x, py: p.y }); if (p.dir >= 0 && p.dir < 4) { S.dir = p.dir; S.yaw = p.dir * Math.PI / 2 - (p.dir === 3 ? 2 * Math.PI : 0); } if (Number.isInteger(p.rotT)) { S.rotT = p.rotT; S.rot = p.rotT * Math.PI / 2; } }
    el.innerHTML = `<div class="i3d" tabindex="0" aria-label="${L.moveHelp}">
      <canvas class="i3d-c" aria-hidden="true"></canvas>
      <div class="i3d-top"><button class="i3d-b i3d-exit" data-i="exit" aria-label="${L.exit}">✕</button>
        <div class="i3d-quest" aria-live="polite"></div>
        <button class="i3d-b" data-i="hint" aria-label="${L.hint}">💡</button>
        <button class="i3d-b i3d-view" data-i="view"></button></div>
      <div class="i3d-pad" role="group" aria-label="${L.moveHelp}">
        <button class="i3d-b u" data-i="up">▲</button><button class="i3d-b l" data-i="left">◀</button><button class="i3d-b r" data-i="right">▶</button><button class="i3d-b d" data-i="down">▼</button></div>
      <div class="i3d-rot"><button class="i3d-b" data-i="rotl" aria-label="${L.turnL}">⟲</button><button class="i3d-b" data-i="rotr" aria-label="${L.turnR}">⟳</button></div>
      <button class="i3d-act" data-i="act" disabled></button>
      <div class="i3d-modal" hidden></div></div>`;
    const root = el.querySelector('.i3d'), cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), modal = root.querySelector('.i3d-modal');
    let W = 0, H = 0, dpr = 1;
    function size() { const r = root.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(240, r.height); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; S.dirty = true; }
    const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro ? ro.observe(root) : window.addEventListener('resize', size); size();

    /* ---- shading ---- */
    const hex = c => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128]; };
    const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
    const hillTop = th.hill || mix(th.grass, '#FFFFFF', 0.22), hillSide = th.hillSide || th.grassSide;
    const top = t => ({ sea: th.sea, sand: th.sand, grass: th.grass, hill: hillTop })[t.k], side = t => ({ sea: th.sea2, sand: th.sandSide, grass: th.grassSide, hill: hillSide })[t.k];
    const zOf = t => t ? Z[t.k] : Z.sea;

    /* ---- the two cameras: world (x, y, z) → screen ---- */
    function camIso() { const a = S.rot, ca = Math.cos(a), sa = Math.sin(a), s = Math.min(W / (N * 0.6), H / (N * 0.42)), cx = W / 2, cy = H * 0.52, c = N / 2;
      return { iso: true, p(x, y, z) { const dx = x - c, dy = y - c, rx = dx * ca - dy * sa, ry = dx * sa + dy * ca; return [cx + (rx - ry) * s * 0.5, cy + (rx + ry) * s * 0.25 - z * s * 0.62, rx + ry]; }, s }; }
    function camFp() { const fx = Math.cos(S.yaw), fy = Math.sin(S.yaw), ex = S.px + 0.5 - fx * 0.35, ey = S.py + 0.5 - fy * 0.35, ez = zOf(at(Math.round(S.px), Math.round(S.py))) + 0.62, f = W * 0.62, hy = H * 0.46;
      return { iso: false, f, hy, ex, ey, ez, cam(x, y, z) { const dx = x - ex, dy = y - ey; return [dx * -fy + dy * fx, z - ez, dx * fx + dy * fy]; }, proj(v) { return [W / 2 + v[0] / v[2] * f, hy - v[1] / v[2] * f]; } }; }
    /* polygon in camera space, clipped at the near plane, then projected */
    function fpPoly(cam, pts) { const near = 0.06, out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], ai = a[2] >= near, bi = b[2] >= near;
        if (ai) out.push(a); if (ai !== bi) { const k = (near - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, near]); } }
      return out.length >= 3 ? out.map(v => cam.proj(v)) : null; }
    const area = P => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
    function fill(P, col, stroke) { ctx.beginPath(); P.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } }

    /* ---- sprites ---- */
    function emoji(e, x, y, size) { ctx.fillStyle = '#000'; ctx.font = `${Math.round(size)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(e, x, y); }
    function shadow(x, y, w) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y - w * 0.04, w * 0.32, w * 0.1, 0, 0, Math.PI * 2); ctx.fill(); }
    function chest(x, y, s, open, t) {
      const w = s * 0.62, h = s * 0.42; ctx.save(); ctx.translate(x, y); shadow(0, 0, s);
      ctx.lineWidth = Math.max(1.5, s * 0.04); ctx.strokeStyle = '#3b2412';
      ctx.fillStyle = '#B5732F'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-w / 2, -h, w, h, s * 0.05) : ctx.rect(-w / 2, -h, w, h); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E0B243'; ctx.fillRect(-w / 2, -h * 0.62, w, h * 0.14); ctx.strokeRect(-w / 2, -h * 0.62, w, h * 0.14);
      if (open) { ctx.fillStyle = '#FFE58A'; ctx.beginPath(); ctx.ellipse(0, -h, w * 0.42, h * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8A5422'; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + w * 0.08, -h - h * 0.9); ctx.lineTo(w / 2 + w * 0.08, -h - h * 0.9); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fill(); ctx.stroke();
        emoji('✨', 0, -h * 1.1 - Math.sin(t / 300) * s * 0.05, s * 0.42); }
      else { ctx.fillStyle = '#C98340'; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.quadraticCurveTo(0, -h - h * 0.75, w / 2, -h); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFD23F'; ctx.fillRect(-w * 0.08, -h * 0.75, w * 0.16, h * 0.22); ctx.strokeRect(-w * 0.08, -h * 0.75, w * 0.16, h * 0.22); }
      ctx.restore();
    }
    const near = t => Math.abs(t.x - S.px) + Math.abs(t.y - S.py) <= 2.2;
    function visibleObj(t, now) { const o = t.obj; if (!o) return null; if (o.t !== 'chest') return o; return o.open || near(t) || (S.hintChest === t && now < S.hintUntil) ? o : null; }
    function drawObj(t, o, x, y, s, now) {
      if (o.t === 'chest') { chest(x, y, s, o.open, now); if (!o.open && S.hintChest === t && now < S.hintUntil) { ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - s * 0.3, s * (0.55 + 0.08 * Math.sin(now / 150)), 0, Math.PI * 2); ctx.stroke(); } return; }
      shadow(x, y, s);
      if (o.t === 'tree') emoji(o.e, x, y + s * 0.05, s * 1.05);
      else if (o.t === 'prop') emoji(o.e, x, y + s * 0.04, s * 0.6);
      else if (o.t === 'landmark') emoji(th.landmark, x, y + s * 0.06, s * 1.35);
      else if (o.t === 'guide') { emoji(o2guide(), x, y + s * 0.04, s * 0.9); const allDone = found.size >= W0.chests.length;
        ctx.fillStyle = allDone ? '#2FB36E' : '#FF8A3D'; ctx.beginPath(); ctx.arc(x + s * 0.32, y - s * 0.95, s * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = `800 ${Math.round(s * 0.24)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(allDone ? '✓' : '!', x + s * 0.32, y - s * 0.94); }
    }
    const o2guide = () => o.guide;
    function drawPlayer(x, y, s) { shadow(x, y, s); const bob = reduced() || !S.moving ? 0 : Math.sin(performance.now() / 70) * s * 0.04; emoji(o.avatar, x, y - bob + s * 0.04, s * 0.85); if (o.hat) emoji(o.hat, x, y - bob - s * 0.62, s * 0.42); }

    /* ---- draw ---- */
    function drawIso(now) {
      const cam = camIso(), s = cam.s, items = [];
      ctx.fillStyle = th.sea; ctx.fillRect(0, 0, W, H);
      for (const t of W0.T) { const z = zOf(t), P = [[t.x, t.y], [t.x + 1, t.y], [t.x + 1, t.y + 1], [t.x, t.y + 1]].map(([x, y]) => cam.p(x, y, z)); items.push({ d: cam.p(t.x + 0.5, t.y + 0.5, 0)[2], t, P, z }); }
      items.sort((a, b) => a.d - b.d);
      const pl = cam.p(S.px + 0.5, S.py + 0.5, zOf(at(Math.round(S.px), Math.round(S.py)))); const pd = pl[2] + 0.02; let pDone = false;
      for (const it of items) {
        if (!pDone && it.d > pd) { drawPlayer(pl[0], pl[1], s); pDone = true; }
        const t = it.t, z = it.z;
        if (t.k !== 'sea') for (let e = 0; e < 4; e++) { // sides down to the neighbour (or the sea floor)
          const a = it.P[e], b = it.P[(e + 1) % 4], [dx, dy] = [[0, -1], [1, 0], [0, 1], [-1, 0]][e], nb = at(t.x + dx, t.y + dy), nz = nb ? zOf(nb) : Z.sea - 0.2; if (nz >= z) continue;
          const lo = Math.max(nz, Z.sea - 0.25), A = [a[0], a[1] + (z - lo) * s * 0.62], B = [b[0], b[1] + (z - lo) * s * 0.62], Q = [a, b, B, A]; if (area(Q) <= 0) continue; fill(Q, side(t)); }
        const wave = t.k === 'sea' && !reduced() ? 0.06 * Math.sin(now / 700 + t.x * 0.9 + t.y * 0.7) : 0;
        fill(it.P, t.k === 'sea' ? mix(th.sea, '#FFFFFF', Math.max(0, wave)) : top(t), t.k === 'sea' ? null : 'rgba(0,0,0,.06)');
        const ob = visibleObj(t, now); if (ob) { const c = cam.p(t.x + 0.5, t.y + 0.5, z); drawObj(t, ob, c[0], c[1], s, now); }
      }
      if (!pDone) drawPlayer(pl[0], pl[1], s);
      S.lastIso = { cam, items };
    }
    function drawFp(now) {
      const cam = camFp(), g = ctx.createLinearGradient(0, 0, 0, cam.hy); g.addColorStop(0, th.sky1); g.addColorStop(1, th.sky2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, cam.hy + 1); ctx.fillStyle = th.sea; ctx.fillRect(0, cam.hy, W, H - cam.hy);
      emoji('☀️', W * 0.82 - ((S.yaw % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (2 * Math.PI) * W * 0.6, cam.hy * 0.45, Math.min(W, H) * 0.1);
      const list = [];
      for (const t of W0.T) { const dx = t.x + 0.5 - cam.ex, dy = t.y + 0.5 - cam.ey, d = Math.hypot(dx, dy); if (d > 11) continue; list.push({ t, d }); }
      list.sort((a, b) => b.d - a.d);
      const pl = Math.round(S.px) + ',' + Math.round(S.py);
      for (const { t, d } of list) {
        const z = zOf(t), fog = Math.min(0.7, Math.max(0, (d - 4) / 9)), C = [[t.x, t.y], [t.x + 1, t.y], [t.x + 1, t.y + 1], [t.x, t.y + 1]].map(([x, y]) => cam.cam(x, y, z));
        if (t.k !== 'sea') for (let e = 0; e < 4; e++) { const [dx, dy] = [[0, -1], [1, 0], [0, 1], [-1, 0]][e], nb = at(t.x + dx, t.y + dy), nz = nb ? zOf(nb) : Z.sea - 0.2; if (nz >= z) continue;
          const a = C[e], b = C[(e + 1) % 4], lo = Math.max(nz, Z.sea - 0.25), P = fpPoly(cam, [a, b, [b[0], b[1] - (z - lo), b[2]], [a[0], a[1] - (z - lo), a[2]]]); if (P && area(P) < 0) fill(P, mix(side(t), th.sky2, fog)); }
        const P = fpPoly(cam, C); if (P) fill(P, t.k === 'sea' ? mix(th.sea, th.sky2, fog * 0.6) : mix(top(t), th.sky2, fog), t.k === 'sea' ? null : 'rgba(0,0,0,.05)');
        const ob = visibleObj(t, now);
        if (ob && t.x + ',' + t.y !== pl) { const v = cam.cam(t.x + 0.5, t.y + 0.5, z); if (v[2] > 0.25) { const key = ob.t === 'chest' || ob.t === 'guide', [sx, sy0] = cam.proj(v), sz = Math.min(cam.f / v[2] * 0.95, H * (key ? 0.5 : 0.38));
          const sy = key ? Math.min(sy0, H - sz * 0.12) : sy0; // a chest or guide one step lower than the child stays fully on screen
          // things right beside the child (trees, the landmark) would fill the screen and look blurry: cap their size and fade them
          const fade = key ? 1 : Math.max(0.22, Math.min(1, (v[2] - 0.6) / 1.4)) * (Math.abs(sx - W / 2) > W * 0.3 && v[2] < 1.6 ? 0.6 : 1);
          if (sx > -sz && sx < W + sz) { ctx.save(); ctx.globalAlpha = fade; drawObj(t, ob, sx, sy, sz, now); ctx.restore(); } } }
      }
      // what is right in front, so the child knows where they are looking
      const ft = frontTile(); if (ft && ft.k !== 'sea') { const v = cam.cam(ft.x + 0.5, ft.y + 0.5, zOf(ft)); if (v[2] > 0.1) { const [sx, sy] = cam.proj(v); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(sx, sy, cam.f / v[2] * 0.3, cam.f / v[2] * 0.08, 0, 0, Math.PI * 2); ctx.stroke(); } }
    }
    function frame(now) {
      if (!S.alive) return; requestAnimationFrame(frame);
      // turn / move animation
      const rt = S.rotT * Math.PI / 2; if (Math.abs(S.rot - rt) > 0.001) { S.rot += (rt - S.rot) * (reduced() ? 1 : 0.2); S.dirty = true; } else S.rot = rt;
      const yt = S.dir * Math.PI / 2 - (S.dir === 3 ? 2 * Math.PI : 0); let dy = ((yt - S.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; if (Math.abs(dy) > 0.001) { S.yaw += dy * (reduced() ? 1 : 0.25); S.dirty = true; }
      if (S.moving) { const m = S.moving, k = Math.min(1, (now - m.t) / m.ms); S.px = m.fx + (m.tx - m.fx) * k; S.py = m.fy + (m.ty - m.fy) * k; S.dirty = true; if (k >= 1) { S.moving = null; S.px = S.x; S.py = S.y; arrived(); } }
      const animated = !reduced() && (S.view === 'iso' || W0.chests.some(t => t.obj.open)) || now < S.hintUntil + 200;
      if (!S.dirty && !animated) return; S.dirty = false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); S.view === 'iso' ? drawIso(now) : drawFp(now);
    }
    requestAnimationFrame(frame);

    /* ---- moving ---- */
    const walkable = t => t && t.k !== 'sea' && (!t.obj || (t.obj.t === 'chest' && t.obj.open));
    function frontTile() { const [dx, dy] = DIRS[S.dir]; return at(S.x + dx, S.y + dy); }
    function step(dx, dy) { if (S.moving || S.modal) return false; const t = at(S.x + dx, S.y + dy); S.dir = DIRS.findIndex(d => d[0] === dx && d[1] === dy); S.dirty = true;
      if (!walkable(t)) { if (t && t.obj && t.obj.t !== 'tree' && t.obj.t !== 'prop' && t.obj.t !== 'landmark') updateAct(); else bump(); return false; }
      S.moving = { fx: S.x, fy: S.y, tx: t.x, ty: t.y, t: performance.now(), ms: reduced() ? 1 : 170 }; S.x = t.x; S.y = t.y; o.sfx && o.sfx('step'); return true; }
    function bump() { o.sfx && o.sfx('bump'); root.classList.remove('i3d-bump'); void root.offsetWidth; root.classList.add('i3d-bump'); }
    function arrived() { if (S.path.length) { const n = S.path.shift(); if (!step(n.x - S.x, n.y - S.y)) S.path = []; } updateAct(); }
    /* a direction button: in the bird's-eye view arrows follow the screen, in first person ▲ / ▼ walk and ◀ / ▶ turn */
    function press(k) {
      if (S.modal) return; S.path = [];
      if (S.view === 'fp') { if (k === 'left') { S.dir = (S.dir + 3) % 4; S.dirty = true; updateAct(); } else if (k === 'right') { S.dir = (S.dir + 1) % 4; S.dirty = true; updateAct(); }
        else { const [dx, dy] = DIRS[k === 'up' ? S.dir : (S.dir + 2) % 4]; if (k === 'down') { const t = at(S.x + dx, S.y + dy); if (walkable(t) && !S.moving) { S.moving = { fx: S.x, fy: S.y, tx: t.x, ty: t.y, t: performance.now(), ms: reduced() ? 1 : 170 }; S.x = t.x; S.y = t.y; } else bump(); } else step(dx, dy); }
        return; }
      // screen ↑ → ↓ ← map onto the grid after the view's quarter turns
      const base = { up: 3, right: 0, down: 1, left: 2 }[k], d = DIRS[(base - S.rotT % 4 + 8) % 4]; step(d[0], d[1]);
    }
    function pathTo(t) { // shortest walk to a tile, or to the side of an object
      const goal = n => n === t || (t.obj && !walkable(t) && Math.abs(n.x - t.x) + Math.abs(n.y - t.y) === 1);
      const startT = at(S.x, S.y), prev = new Map([[startT, null]]), q = [startT];
      while (q.length) { const c = q.shift(); if (goal(c)) { const p = []; for (let n = c; n !== startT; n = prev.get(n)) p.unshift(n); return p; }
        for (const [dx, dy] of DIRS) { const n = at(c.x + dx, c.y + dy); if (n && !prev.has(n) && walkable(n)) { prev.set(n, c); q.push(n); } } }
      return null;
    }
    cv.addEventListener('click', e => { if (S.view !== 'iso' || S.modal || !S.lastIso) return; const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      const hit = [...S.lastIso.items].reverse().find(it => it.t.k !== 'sea' && inside(it.P, mx, my)); if (!hit) return;
      const p = pathTo(hit.t); if (!p) { bump(); return; } S.path = p; if (p.length) { const n = S.path.shift(); step(n.x - S.x, n.y - S.y); }
      if (hit.t.obj && !walkable(hit.t)) S.faceAfter = hit.t; });
    const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };

    /* ---- acting: the guide or a chest next to you ---- */
    function target() {
      if (S.faceAfter && Math.abs(S.faceAfter.x - S.x) + Math.abs(S.faceAfter.y - S.y) === 1 && !S.moving) { const t = S.faceAfter; S.dir = DIRS.findIndex(d => d[0] === t.x - S.x && d[1] === t.y - S.y); S.faceAfter = null; }
      const cand = S.view === 'fp' ? [frontTile()] : [frontTile(), ...DIRS.map(([dx, dy]) => at(S.x + dx, S.y + dy))];
      return cand.find(t => t && t.obj && (t.obj.t === 'guide' || (t.obj.t === 'chest' && !t.obj.open))) || null;
    }
    const actBtn = root.querySelector('.i3d-act');
    function updateAct() { const t = S.moving ? null : target(); actBtn.disabled = !t; actBtn.textContent = !t ? '…' : t.obj.t === 'guide' ? '💬 ' + L.talk : '🗝️ ' + L.open; actBtn.dataset.ready = t ? '1' : ''; S.dirty = true; }
    function act() { const t = target(); if (!t || S.modal) return; S.dir = DIRS.findIndex(d => d[0] === t.x - S.x && d[1] === t.y - S.y); if (t.obj.t === 'guide') talk(); else challenge(t); }
    function questText() { root.querySelector('.i3d-quest').innerHTML = found.size >= W0.chests.length ? `🏆 ${L.questDone}` : `🗝️ ${L.quest} <b>${found.size} / ${W0.chests.length}</b>`; }
    function viewBtn() { const b = root.querySelector('.i3d-view'), txt = S.view === 'iso' ? L.fp : L.iso; b.innerHTML = (S.view === 'iso' ? '👁️' : '🏝️') + `<span> ${txt}</span>`; b.setAttribute('aria-label', txt); root.classList.toggle('fp', S.view === 'fp'); }
    function showModal(html) { S.modal = true; modal.innerHTML = `<div class="i3d-card" role="dialog" aria-modal="true">${html}</div>`; modal.hidden = false; const f = modal.querySelector('button'); if (f) f.focus(); }
    function closeModal() { S.modal = false; modal.hidden = true; modal.innerHTML = ''; root.focus(); updateAct(); S.dirty = true; }
    function talk() { const lines = found.size >= W0.chests.length ? L.done : L.intro; let i = 0;
      const show = () => showModal(`<div class="i3d-npc"><span class="i3d-face">${o.guide}</span><p>${lines[i]}</p></div><div class="i3d-row"><button class="i3d-ok" data-m="${i + 1 < lines.length ? 'next' : 'close'}">${i + 1 < lines.length ? L.next + ' ▶' : L.close}</button></div>`);
      S.talkNext = () => { i++; show(); }; show(); }
    function challenge(t) {
      const i = t.obj.i, q = o.ask(i); let tries = 0;
      const render = peek => showModal(`<h3>🧰 ${L.chestTitle}</h3><div class="i3d-q">${peek ? q.peek : q.prompt}</div>${peek ? '' : `<div class="i3d-opts">${q.options.map((op, k) => `<button class="i3d-opt" data-m="opt" data-k="${k}">${op.html}</button>`).join('')}</div><div class="i3d-fb" aria-live="polite"></div><div class="i3d-row"><button class="i3d-ghost" data-m="close">${L.close}</button></div>`}`);
      S.pick = k => { const op = q.options[k]; if (!op) return; const fb = modal.querySelector('.i3d-fb');
        if (op.ok) { o.onAnswer && o.onAnswer(i, tries === 0, true); t.obj.open = true; found.add(i); o.sfx && o.sfx('good'); const rew = o.onChest ? o.onChest(i) : ''; questText();
          const all = found.size >= W0.chests.length, allRew = all && o.onAll ? o.onAll() : '';
          showModal(`<div class="i3d-win"><div class="i3d-big">💰</div><p>${q.explain || ''}</p><p class="i3d-rew">${rew}</p>${all ? `<p class="i3d-rew all">🏆 ${allRew}</p>` : `<p class="i3d-small">${L.hiddenHint}</p>`}</div><div class="i3d-row"><button class="i3d-ok" data-m="close">${L.close}</button></div>`);
        } else { tries++; if (tries === 1) { o.onAnswer && o.onAnswer(i, true, false); } o.sfx && o.sfx('oops'); const btn = modal.querySelector(`[data-k="${k}"]`); if (btn) btn.disabled = true; fb.innerHTML = `💡 ${L.tryAgain}${q.hint ? ' ' + q.hint : ''}`; } };
      if (q.peek) { render(true); setTimeout(() => { if (S.modal) render(false); }, q.peekMs || 3000); } else render(false);
    }
    /* ---- input ---- */
    root.addEventListener('click', e => { const b = e.target.closest('[data-i],[data-m]'); if (!b || b.disabled) return; const k = b.dataset.i || b.dataset.m;
      if (b.dataset.i) { if (k === 'exit') { o.onExit && o.onExit(); return; } if (k === 'view') { S.view = S.view === 'iso' ? 'fp' : 'iso'; viewBtn(); o.onView && o.onView(S.view); S.dirty = true; updateAct(); return; }
        if (k === 'rotl') { S.rotT--; S.dirty = true; return; } if (k === 'rotr') { S.rotT++; S.dirty = true; return; }
        if (k === 'hint') { const left = W0.chests.filter(c => !c.obj.open).sort((a, b) => (Math.abs(a.x - S.x) + Math.abs(a.y - S.y)) - (Math.abs(b.x - S.x) + Math.abs(b.y - S.y))); if (left[0]) { S.hintChest = left[0]; S.hintUntil = performance.now() + 3500; if (S.view === 'fp') { const t = left[0], dx = t.x - S.x, dy = t.y - S.y; S.dir = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 0 : 2) : (dy > 0 ? 1 : 3); } S.dirty = true; } return; }
        if (k === 'act') { act(); return; } press(k); return; }
      if (k === 'next') S.talkNext(); else if (k === 'close') closeModal(); else if (k === 'opt') S.pick(+b.dataset.k); });
    const keyMap = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
    function onKey(e) { if (!S.alive || e.ctrlKey || e.metaKey || e.altKey) return; if (S.modal) { if (e.key === 'Escape') closeModal(); return; }
      if (/^(input|textarea|select)$/i.test(e.target.tagName || '')) return;
      const k = keyMap[e.key] || keyMap[(e.key || '').toLowerCase()]; if (k) { e.preventDefault(); press(k); return; }
      if (e.key === 'Enter' || e.key === ' ') { if (e.target.tagName === 'BUTTON' && e.target.closest('.i3d-top,.i3d-pad,.i3d-rot')) return; e.preventDefault(); act(); }
      else if (e.key === 'v' || e.key === 'V') root.querySelector('.i3d-view').click(); else if (e.key === 'q' || e.key === 'Q') { S.rotT--; S.dirty = true; } else if (e.key === 'e' || e.key === 'E') { S.rotT++; S.dirty = true; } }
    document.addEventListener('keydown', onKey);
    viewBtn(); questText(); updateAct(); root.focus();
    if (!found.size && !o.pos) setTimeout(() => { if (S.alive && !S.modal) talk(); }, 400);
    return { refresh() { S.dirty = true; updateAct(); }, destroy() { S.alive = false; document.removeEventListener('keydown', onKey); ro && ro.disconnect(); el.innerHTML = ''; }, state: S, world: W0, act, press };
  }
  window.Island3D = { start, makeWorld };
})();
