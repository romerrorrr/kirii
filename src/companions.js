import { Device } from './device.js';
import { perchesOn, placeNow, inTheWay, roomToTalk, frameOf } from './perches.js';

// Luna, Sumi and Momo: drawing, movement and personality
export class Companions extends Device {
  /* The alien: drawn cell by cell, so every pose comes from the same body */
  petInit() {
    this.pt = { x: 90, h: 0, sink: 0, sq: 0, rot: 0, sit: 0, walk: 0, ph: 0, lx: 0, ly: 0, tx: 0, ty: 0, lid: 0, mood: '', al: 0, ar: 0, wave: 0, ant: 0, av: 0, free: null, lastx: 90, turn: 0, nod: 0, tilt: 0, melt: 0, spin: 0, cyc: 0, prop: '' };
    this.mind = { said: {}, torn: 0, kept: 0, drawer: null, label: null, shots: 0 }; this.road = 0;
    this.perch = null; this.seek = 1.2; this.stay = 4.5; this.bits = [];
    this.jobs = []; this.tok = 0; this.clock = 0; this.pokes = 0; this.ptrAt = -9;
    const loop = (t) => { this.petRaf = requestAnimationFrame(loop); const d = Math.min(.05, (t - (this.pT || t)) / 1000); this.pT = t; this.petStep(d); };
    if (!this.kind && this.live) document.addEventListener('input', this.petTyping = (e) => { const c = e.target, root = this.petRoot(); if (!root || !root.contains(c) || !c.getBoundingClientRect) return; const b = frameOf(root).of(c.getBoundingClientRect()), n = (c.value || '').length; this.ptr = { x: Math.min(b[2], b[0] + 12 + (n * 8) % Math.max(60, b[2] - b[0])), y: Math.min(b[3], b[1] + 24 + Math.floor(n * 8 / Math.max(60, b[2] - b[0])) * 22) + (this.sy || 0) }; this.ptrAt = this.clock; if (this.pt.mood === 'sleep') this.pt.mood = ''; });
    if (!this.calm.matches) { this.petRaf = requestAnimationFrame(loop); this.petLife(); } else this.petDraw();
  }
  petTween(ms, fn) { const k = this.tok; return new Promise((ok, no) => this.jobs.push({ k, t: 0, ms, fn: fn || (() => {}), ok, no })); }
  petTo(o, ms) { const p = this.pt, a = {}; for (const k in o) a[k] = p[k]; return this.petTween(ms, (t) => { const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; for (const k in o) p[k] = a[k] + (o[k] - a[k]) * e; }); }
  petRun(fn) {
    if (!this.pt || this.calm.matches) return; this.tok++; const k = this.tok;
    Object.assign(this.pt, { walk: 0, wave: 0, mood: '', nod: 0, prop: '' });
    (async () => { try { await fn(); if (k === this.tok) this.petLife(); } catch (e) { if (e !== 0) throw e; } })();
  }
  who() { return this.kind || this.state.kind; }
  // the place it is in: something on the screen it climbed, or its usual corner of each screen
  petSpot() { return this.perch ? this.petPerch() : this.petHome(); }
  petPerch() {
    const q = this.perch; if (q.at === this.clock && q.was !== undefined) return q.was || q.last; q.at = this.clock; const n = this.petRoot() && placeNow(q, this.petRoot()), sy = this.sy || 0; q.was = n ? null : false;
    if (n) { const side = q.how === 'side', x = side ? n.x + q.s * (-30 + 34 * (this.pt.peek || 0)) : 0; q.was = q.last = { a: side ? x : n.a, b: side ? x : n.b, y: n.y + sy, perch: q.how, low: q.how === 'rim', edge: n.x, s: q.s, box: n.box, pic: q.pic }; } return q.was || q.last;
  }
  petRoot() { const e = this.petEl; return e && e.closest ? e.closest('[data-root]') : null; }
  petHome() {
    const s = this.state; if (s.echo) return undefined; if (this.view() === 'archive') return s.q !== null ? undefined : { time: { a: 206, b: 356, y: this.arcY || 370 }, walks: { a: 130, b: 340, y: 186 }, map: this.live ? { a: 300, b: 346, y: 180 } : { a: 50, b: 340, y: 186 }, pages: { a: 96, b: 300, y: 186, calm: 1 } }[s.tab];
    return { capture: { a: 214, b: 345, y: 84 }, print: { a: 190, b: 340, y: 84 }, walk: { a: 110, b: 270, y: 574, march: 1 }, today: { a: 118, b: 306, y: 112 }, dial: { rim: 1, x: 303, y: 272, r: 37 }, tickets: { a: 292, b: 346, y: 140 }, day: { a: 300, b: 348, y: 294 }, species: { a: 50, b: 340, y: 176 }, week: { a: 190, b: 330, y: 66 } }[this.view()];
  }
  petStep(d) {
    const p = this.pt; this.clock += d; if (!this.kind) { this.petSide(d); this.petWatch(d); } const s = this.petSpot(); if (!s || !this.petEl) return;
    for (let i = this.bits ? this.bits.length : 0; i--;) { const b = this.bits[i]; b.t -= d; b.x += b.vx * d; b.y += b.vy * d; if (!b.z) b.vy += 30 * d; if (b.t < 0) this.bits.splice(i, 1); }
    for (const j of this.jobs.splice(0)) { if (j.k !== this.tok) { j.no(0); continue; } j.t += d * 1000; const t = Math.min(1, j.t / j.ms); j.fn(t); if (t < 1) this.jobs.push(j); else j.ok(); }
    const at = this.petAt(), at2 = this.look && this.look.till > this.clock ? this.look : null, near = at2 || (this.ptr && this.clock - this.ptrAt < 2.5), eyeOn = at2 || this.ptr;
    const gx = near ? Math.max(-1, Math.min(1, (eyeOn.x - at.x) / 90)) : p.tx, gy = near ? Math.max(-1, Math.min(1, (eyeOn.y - at.y + 40) / 110)) : p.ty;
    p.lx += (gx - p.lx) * Math.min(1, d * 9); p.ly += (gy - p.ly) * Math.min(1, d * 9);
    p.turn += ((p.walk ? p.dir || 1 : 0) - p.turn) * Math.min(1, d * 11);
    const wh = this.who();
    if (s.march) {
      const on = this.state.walk && !this.state.walk.off && !p.free && !this.busy; p.walk = on && wh === 'luna' ? 1 : 0; p.dir = 1; let go = 0;
      if (on && wh === 'luna') { go = 24 * d; p.ph += go * .714; }
      if (wh === 'sumi' && !this.busy) { p.melt += ((on ? .62 + Math.sin(this.clock * 2) * .08 : 0) - p.melt) * Math.min(1, d * 5); if (on) { go = 26 * d; p.turn = 1; } }
      if (wh === 'momo' && !this.busy) { if (on || p.h > .5) { p.cyc += d * 2.1; go = this.petBounce(p.cyc) ? 46 * d : 0; p.turn = .8; } else p.h = p.sq = 0; }
      this.road += go; if (go && this.roadEl) this.roadEl.style.backgroundPositionX = -this.road + 'px';
    } else if (p.walk && !s.rim) p.ph += Math.min(30, Math.abs(at.x - p.lastx)) * .714;
    const v = (at.x - p.lastx) / Math.max(d, .008); p.lastx = at.x;
    p.av += (-p.ant * 90 - p.av * 7 - Math.max(-500, Math.min(500, v)) * .35 + (p.h > 1 ? 10 : 0)) * d; p.ant += p.av * d; p.ant = Math.max(-2.6, Math.min(2.6, p.ant));
    this.blink = (this.blink === undefined ? 2 : this.blink) - d; if (this.blink < -.12) this.blink = 1.6 + Math.random() * 3.5;
    this.acc = (this.acc || 0) + d; if (this.acc > .034) { this.acc = 0; this.petDraw(); } else this.petDraw(true);
  }
  // one hop: squash on the ground, then a short flight; returns true while in the air
  petBounce(c) { const p = this.pt, f = c - Math.floor(c); if (f < .26) { p.h = 0; p.sq = -.24 * Math.sin(f / .26 * 3.14); p.al = p.ar = 0; return false; } const t = (f - .26) / .74; p.h = 15 * 4 * t * (1 - t); p.sq = .07; p.al = p.ar = t < .6 ? .7 : .2; return true; }
  petAt() { const p = this.pt, s = this.petSpot(); return p.free || { x: s.rim ? s.x : Math.max(s.a, Math.min(s.b, p.x)), y: s.y }; }
  petDraw(only) {
    const el = this.petEl, s = this.petSpot(); if (!el) return; if (el.style) { const gone = !s || (this.hid && !this.pt.free); if (gone !== (el.style.visibility === 'hidden')) el.style.visibility = gone ? 'hidden' : ''; } if (!s) return;
    const p = this.pt, cv = el.querySelector('canvas'), at = this.petAt(), held = !!p.free, rot = s.rim && !held ? s.r : p.rot, sink = p.sink;
    el.style.transform = 'translate(' + (at.x - 45).toFixed(1) + 'px,' + (at.y - 81 - p.h - (this.sy || 0) * (held || s.low || s.fix ? 0 : 1)).toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg)';
    cv.style.transformOrigin = '45px 52px'; cv.style.transform = 'translateY(' + (sink + (p.fall || 0)) + 'px) rotate(' + p.spin.toFixed(0) + 'deg)'; cv.style.clipPath = sink > .5 ? 'inset(-9px -9px ' + (21 + sink) + 'px)' : 'none';
    if (s.perch === 'side' && !held) { const c = Math.max(0, s.s > 0 ? s.edge - at.x + 45 : at.x + 45 - s.edge); cv.style.clipPath = s.s > 0 ? 'inset(-9px -9px -9px ' + c.toFixed(1) + 'px)' : 'inset(-9px ' + c.toFixed(1) + 'px -9px -9px)'; }
    el.lastElementChild.style.pointerEvents = sink > 55 || (s.perch === 'side' && (p.peek || 0) < .6) ? 'none' : 'auto';
    if (!only) this.petPaint(cv, p, this.who(), this.clock, this.blink < 0, held);
  }
  petPaint(cv, p, kind, clock, blink, held) {
    const g = cv.getContext('2d'), W = 60, H = 68, G = 54, K = 1.62, sumi = kind === 'sumi', momo = kind === 'momo';
    const INK = [23, 24, 21], PAP = [248, 246, 239], FOG = [176, 176, 166], ASH = [104, 105, 97], im = g.createImageData(W, H), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    let wet = (p.melt || 0) > .02;
    const put = (x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H || (wet && y >= G)) return; const i = (y * W + x) * 4; im.data[i] = c[0]; im.data[i + 1] = c[1]; im.data[i + 2] = c[2]; im.data[i + 3] = 255; };
    const sx = 1 + p.sq * -.55, sy = 1 + p.sq, hang = p.sit > .5 || held, drop = p.sit * 3.1;
    const wk = p.walk ? 1 : 0, tilt = (p.tilt || 0) - (wk ? Math.sin(p.ph) * .12 : 0), co = Math.cos(tilt), si = Math.sin(tilt), melt = p.melt || 0;
    const U = (x, y) => ((x + .5 - W / 2) / K * co + ((y + .5 - G) / K - drop) * si) / sx, V = (x, y) => (-(x + .5 - W / 2) / K * si + ((y + .5 - G) / K - drop) * co) / sy + 26 - melt * 9.5;
    const SX = (u, v) => Math.round((u * sx * co - (v - 26 + melt * 9.5) * sy * si) * K + W / 2 - .5), SY = (u, v) => Math.round((u * sx * si + (v - 26 + melt * 9.5) * sy * co + drop) * K + G - .5);
    const cell = (u, v, c) => put(SX(u, v), SY(u, v), c);
    // one body part: edge, fill, and a dithered shade from the same 4 x 4 screen as the prints
    const part = (f, sh, edge, fill, tone) => { const E = edge || INK, F = fill || (sumi ? INK : PAP), D = tone || (sumi ? ASH : FOG), m = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (f(U(x, y), V(x, y))) m[y * W + x] = 1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!m[i]) continue; const e = !m[i - 1] || !m[i + 1] || !m[i - W] || !m[i + W] || !m[i + W + 1] || !m[i + W - 1]; put(x, y, e ? E : sh && B[(y & 3) * 4 + (x & 3)] / 16 < sh(U(x, y), V(x, y)) ? D : F); } };
    const cap = (ax, ay, bx, by, r) => (u, v) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(u - ax - dx * t, v - ay - dy * t) < r; };
    const T = sumi ? [[3.2, 0], [4.4, 1.5], [5.8, 3.3], [7.2, 5.6], [8.8, 8], [10.4, 9.6], [12.2, 10.5], [14, 10.4], [15.6, 9.1], [16.9, 7], [17.9, 4.4], [18.3, 0]]
      : momo ? [[5.4, 0], [5.9, 4.4], [6.8, 7.4], [8.2, 9.7], [10, 11.2], [12, 11.9], [14, 11.6], [15.6, 10.3], [17, 7.9], [17.9, 5], [18.3, 0]]
        : [[4.4, 0], [5, 5.6], [6, 6.5], [7, 7.5], [8, 8.4], [9, 9.1], [10.5, 9.9], [12, 10.3], [13.5, 10.3], [14.8, 9.8], [16, 8.7], [17, 7.2], [17.9, 5], [18.3, 0]];
    const hw = (v) => { for (let i = 1; i < T.length; i++) if (v <= T[i][0]) { const a = T[i - 1], b = T[i]; return v < a[0] ? 0 : a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); } return 0; };
    const turn = p.turn || 0, md = p.mood;
    const bob = wk ? Math.abs(Math.sin(p.ph)) * .5 : Math.sin(clock * 2.1) * .28, hx = p.lx * .6 + turn * .5 , hy = -bob + (md === 'sleep' ? .9 + Math.sin(clock * 1.6) * .35 : 0) + (p.nod ? Math.abs(Math.sin(clock * 9)) * 1.3 : 0);
    const sw = Math.sin(clock * 3.2);
    // a toddler's waddle: the whole body tips over the planted foot while the other one lifts and passes, never crossing
    const foot = (o) => { const c = (((p.ph / 6.2832 + o) % 1) + 1) % 1; return c < .5 ? [.9 - 3.6 * c, 0] : [-.9 + 1.8 * (1 - Math.cos((c - .5) * 6.2832)) / 2, Math.sin((c - .5) * 6.2832) * 1.9]; };
    const dir = p.dir || 1, air = p.h > 2, legs = [0, 1].map((n) => { const q = n ? 1 : -1; if (wk) { const f = foot(n * .5); return cap(q * 2.5, 21, q * 2.9 + f[0] * dir, 24.1 - f[1], 1.95); } if (air) return cap(q * 2.5, 20.8, q * 4 - turn * .9, 23.2, 1.9); const k = hang ? sw * q * .7 : 0; return cap(q * 2.5, 21, q * 2.9 + k, 24.1 + (hang ? 2.1 : 0), 1.95); });
    // arms: always the same short length, they only turn at the shoulder
    const L = 4.7, sh = (q, a) => { const th = (58 + a * 76) * Math.PI / 180, ox = q * (3.5 + Math.max(0, a) * 1.9), oy = 19.6 - a * .5; return cap(ox, oy, ox + q * Math.sin(th) * L, oy + Math.cos(th) * L, 1.65); };
    const al = Math.min(1, p.al + (wk ? .1 + Math.sin(p.ph) * .16 : 0)), ar = p.wave ? .84 + Math.sin(clock * 13) * .16 : Math.min(1, p.ar + (wk ? .1 - Math.sin(p.ph) * .16 : 0)), up = [al > .3, ar > .3];
    const writing = p.prop === 'note', o = Math.sin(clock * 11) * .7;
    // The writing gesture uses the existing right arm, never an extra hand.
    const elbow = cap(3.5, 19.6, 6.2, 20.1, 1.48), wrist = cap(6.2, 20.1, 3.2 + o, 21.2, 1.48);
    const arms = [sh(-1, al), writing ? (u,v) => elbow(u,v) || wrist(u,v) : sh(1, ar)];
    if (writing) up[1] = true;
    const torso = (u, v) => v > 15.5 && v < 23.4 && Math.abs(u - turn * .2) < (momo ? 4.2 : 3.5) - Math.abs(turn) * .35 + (v - 16) * .16;
    const tint = sumi ? (u, v) => (u < -1.4 && v > 19 ? .34 : .04) : (u, v) => .06 + Math.min(.3, Math.max(0, u) * .07) + (v < 19.3 ? .36 : 0) + Math.max(0, v - 23) * .1;
    if (momo) part(cap(-dir * 3.6, 21.6, -dir * (6.3 + Math.sin(clock * 5) * .4), 20 + Math.sin(clock * 5) * .6, 1.3), () => .3);
    part((u, v) => torso(u, v) || legs[0](u, v) || legs[1](u, v) || (!up[0] && arms[0](u, v)) || (!up[1] && arms[1](u, v)), tint);
    if (momo) [[-1.6, 20.4], [1.2, 21.3], [-.4, 22.4]].forEach((q) => cell(q[0], q[1], INK));
    // antennae
    const sway = p.ant, low = md === 'sleep' ? 1 : 0;
    const stalk = (P, w) => { for (let i = 0; i <= 26; i++) { const t = i / 26, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t, pu = P[0] * a + P[2] * b + P[4] * c, pv = P[1] * a + P[3] * b + P[5] * c, X = SX(pu, pv), Y = SY(pu, pv); put(X, Y, INK); put(X + 1, Y, INK); if (w) { put(X, Y + 1, INK); put(X + 1, Y + 1, INK); } } };
    const ball = (x, y, r, dark) => part((u, v) => Math.hypot(u - x, v - y) < r, (u, v) => (u - x + v - y) * .28 + .12, INK, dark ? INK : PAP, FOG);
    if (sumi) { const tx = 4.6 + hx + sway * 1.9, ty = -.6 + hy + Math.abs(sway) * .5 + low * 2.4; stalk([hx, 4 + hy, hx - .9 + sway * .4, -2.4 + hy + low, tx, ty], 1); ball(tx, ty + .6, 2, 0); }
    else if (momo) [-1, 1, 0].forEach((q) => { const w = Math.sin(clock * 2.3 + q * 2) * .5, bx = q * 5.6 + hx * .7, tx = q * 9.6 + hx * .5 + sway * (1.1 + q * .3) + w, ty = (q ? 3 : .6) + hy + Math.abs(sway) * .2 + low * (q ? 2 : 1.2) - (md === 'wow' ? 1 : 0); stalk([bx, 6.6 + hy, bx + q * .6, 4.4 + hy, tx, ty], 0); ball(tx, ty, q ? 1.75 : 2.05, 1); });
    else if (!momo) [-1, 1].forEach((q) => { const bx = q * 5.1 + hx * .6, tx = q * 7.2 + hx * .5 + sway * 1.15, ty = 2.2 + hy + Math.abs(sway) * .25 + low; stalk([bx, 6.4 + hy, bx, 4 + hy, tx, ty]); ball(tx, ty, 2.05, 0); });
    // head
    part((u, v) => Math.abs(u - hx) < hw(v - hy), sumi ? (u, v) => { const d = Math.hypot(u - hx + 5.2, (v - hy - 8.8) * 1.2); return d < 2.6 ? .62 - d * .14 : 0; } : (u, v) => Math.max(0, (u - hx) * .045 + (v - hy - 11) * .062));
    if (writing) { part((u, v) => Math.abs(u + 1.2) < 4.2 && v > 17.8 && v < 23.6, null, INK, PAP); [19.4, 20.8, 22.2].forEach((y, n) => { for (let u = -4; u < (n === 2 ? -1 + o : 1.4); u += .55) cell(u, y, ASH); }); }
    // hands raised at the cheeks
    [0, 1].forEach((n) => up[n] && part(arms[n], () => .12, sumi ? ASH : INK));
    // face
    const fx = hx + p.lx * 1.2 + turn * 1.5, fy = hy + p.ly * .85, shut = blink && !md, line = sumi ? PAP : INK;
    const gap = momo ? 6 : 4.75, eye = momo ? 12.4 : 13;
    [-1, 1].forEach((q) => {
      const nar = 1 - Math.max(0, (p.lx * .6 + turn * .7) * q) * .2, ex = q * (gap - Math.max(0, turn * q) * .7) + fx, ey = eye + fy;
      if (md === 'happy') { for (let i = -6; i <= 6; i++) { const u = i / 6; cell(ex + u * 2.1, ey + u * u * 1.7 - .6, line); cell(ex + u * 2.1, ey + u * u * 1.7, line); } return; }
      if (md === 'sleep' || shut) { for (let i = -6; i <= 6; i++) { const u = i / 6; cell(ex + u * 2.1, ey + 1 - u * u * .7, line); cell(ex + u * 2.1, ey + 1.5 - u * u * .7, line); } return; }
      if (md === 'dizzy') { for (let i = 0; i < 46; i++) { const a = i * .34 + clock * 9 * q, r = i * .057; cell(ex + Math.cos(a) * r, ey + Math.sin(a) * r, line); } return; }
      const big = md === 'wow' ? 1.14 : 1;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const u = U(x, y) - ex, v = V(x, y) - ey, tl = momo ? 0 : sumi ? -.3 : .34, a = u * .94 + v * q * tl, b = v * .94 - u * q * tl;
        if (Math.hypot(a / ((momo ? 2.5 : sumi ? 2.9 : 2.35) * nar * big), b / ((momo ? 2.5 : sumi ? 2.7 : 3.25) * big)) >= 1) continue;
        if (sumi && v < -2.6 + (p.lid === undefined ? 0 : p.lid) * 2.6 && md !== 'wow') continue;
        if (sumi) { put(x, y, Math.hypot(u - p.lx * 1.05, v - p.ly * .8) < (md === 'wow' ? .95 : 1.45) ? INK : PAP); continue; }
        const i1 = Math.hypot(u - p.lx * .9 + .75, v + (momo ? .95 : 1.35) - p.ly * .7) < (momo ? .85 : .98), i2 = Math.hypot(u - p.lx * .7 - .75, v - (momo ? 1 : 1.25) - p.ly * .5) < .5; put(x, y, i1 || i2 ? PAP : INK);
      }
    });
    if (momo && md !== 'dizzy') [-1, 1].forEach((q) => [[0, 0], [1.3, 0], [.6, .8]].forEach((d) => cell(q * 8.6 + fx * .9 + d[0] - .6, 15.2 + fy + d[1], ASH)));
    const mx = fx * 1.05, my = (momo ? 15.4 : 16.3) + fy * .7;
    if (md === 'wow' || held) part((u, v) => Math.hypot(u - mx, (v - my) * .9) < 1.05, null, line, sumi ? PAP : INK);
    else if (momo && md !== 'sleep') [[-1.2, 0], [-.6, .6], [0, .6], [.6, .6], [1.2, 0]].forEach((d) => cell(mx + d[0], my + d[1], line));
    else if (md === 'happy' || p.wave) [-2, -1, 0, 1, 2].forEach((i) => cell(mx + i * .55, my + (Math.abs(i) < 2 ? .45 : 0), line)); else if (md !== 'sleep') [-.5, .1].forEach((i) => cell(mx + i, my, line));
    if (wet) { wet = false; const m = Math.min(1, melt), rx = 4.5 + 9 * m, ry = .8 + 1.5 * m; part((u, v) => { const w = v + melt * 9.5 - 26; return w < .1 && Math.pow(u / rx, 2) + Math.pow(w / (ry + Math.sin(u * 1.1 + clock * 5) * .3 * m), 2) < 1; }, (u) => (u < -rx * .35 && u > -rx * .7 ? .5 : 0)); }
    if (this.bits) for (const b of this.bits) for (const [x, y] of b.z === 2 ? [[0, 3], [0, 2], [0, 1], [0, 0], [1, 1], [2, 2], [3, 3], [3, 2], [3, 1], [3, 0]] : b.z ? [[0, 0], [1, 0], [2, 0], [3, 0], [2, 1], [1, 2], [0, 3], [1, 3], [2, 3], [3, 3]] : b.big ? [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] : [[0, 0]]) put(Math.round(b.x + (b.z === 1 ? Math.sin(b.t * 4) : 0)) + x, Math.round(b.y) + y, b.z ? ASH : [118, 29, 41]);
    g.putImageData(im, 0, 0);
  }
  petSparks() { if (this.bits) for (let i = 0; i < 6; i++) { const a = -3.14 * (.1 + i * .16); this.bits.push({ x: 30, y: 15, vx: Math.cos(a) * (16 + Math.random() * 9), vy: Math.sin(a) * (14 + Math.random() * 10), t: .6 + Math.random() * .4, big: i % 2 }); } }
  // ---- going somewhere: every few seconds it finds another thing on the screen to climb, and it leaves when it is in the way
  petWatch(d) {
    const root = this.petRoot(), busy = this.busy || this.hold || this.pt.free; if (!root || !this.state.pet) return; const v = this.view(), q = this.perch;
    if (this.pv !== v + (this.state.tab || '') + !!this.state.echo) { this.pv = v + (this.state.tab || '') + !!this.state.echo; this.perch = null; this.hid = false; this.pt.peek = 0; this.pt.sit = 0; this.stay = this.petHome() ? 4.5 : 1.4; this.seek = 1.2; this.checked = 0; return; }
    const sy = this.sy || 0, jump = sy - (this.sy0 || 0); this.sy0 = sy; if (jump) { this.pt.av += Math.max(-40, Math.min(40, jump * 1.6)); this.moved = this.clock; }
    this.stay -= d; const s = this.petSpot(), lost = q ? q.was === false : !s || (!s.rim && !s.low && !s.march && s.y - sy < 66);
    if (lost && !busy) { if (!this.hid && s) { this.hid = true; this.seek = Math.max(this.seek, .9); } this.seek -= d; if (this.seek < 0 && this.clock - (this.moved || 0) > .7) { this.seek = 2.5; if (this.petHome() && this.petHome().y - sy > 66 && Math.random() < .5) { this.perch = null; this.hid = false; this.petRun(() => this.petArrive()); } else { const L = this.petPlaces(); if (L.length) { const to = this.petPick(L); this.petRun(async () => { this.perch = to; await this.petArrive(); }); } } } return; }
    if (q && !busy && !this.leaving && (this.checked = (this.checked || 0) - d) < 0) { this.checked = 1.1; const a = this.petAt(); if (this.pt.sink < 60 && inTheWay(q, a.x, a.y - sy, root, this.petEl)) { this.leaving = 1; this.petRun(async () => { await this.petTo(q.how === 'side' ? { peek: 0 } : { sink: 92 }, 200); this.perch = null; this.hid = true; this.leaving = 0; this.seek = 1; for (;;) await this.petTween(900); }); } }
  }
  petPlaces() { const root = this.petRoot(); if (!root || ['capture', 'walk', 'dial', 'pets', 'studio'].includes(this.view()) || this.state.echo || this.state.familyPicker) return []; try { return perchesOn(root, this.petEl, root.querySelector('[data-bar]')); } catch (e) { return []; } }
  petPick(L) { const M = L.filter((q) => q.el !== this.last); return (M.length ? M : L).map((q) => [q, Math.random() ** (1 / q.weight)]).sort((a, b) => b[1] - a[1])[0][0]; }
  // the thing gives way a little when somebody lands on it
  petGive(k) { const q = this.perch; if (q && !q.bar && q.el.animate) q.el.animate([{ translate: '0 0' }, { translate: '0 ' + 4 * k + 'px' }, { translate: '0 ' + -1.2 * k + 'px' }, { translate: '0 0' }], { duration: 430, easing: 'ease-out' }); }
  async petGo(to) {
    const p = this.pt, w = this.who(), L = to ? null : this.petPlaces(), home = this.petHome(), canHome = this.perch && home && home.y - (this.sy || 0) > 66; if (!to && !L.length && !canHome) { this.stay = 6; return; }
    const next = to || (canHome && (Math.random() < .2 || !L.length) ? null : this.petPick(L)), here = this.petSpot(); this.look = null;
    if (w === 'momo' && next && next.how === 'on' && here && here.perch !== 'side' && !here.low && !here.rim) {
      await this.petTo({ sit: 0, sink: 0, sq: -.3 }, 150); const f = this.petAt(); this.perch = next; const n = this.petPerch(); if (next.was) { p.x = n.a + Math.random() * (n.b - n.a); const g = this.petAt(), h = Math.max(50, 30 + Math.abs(f.y - g.y) * .25); p.mood = 'happy'; p.al = p.ar = 1; p.dir = Math.sign(g.x - f.x) || 1;
        await this.petTween(560 + Math.hypot(f.x - g.x, f.y - g.y) * .7, (t) => { const q = this.petPerch(); p.free = { x: f.x + (g.x - f.x) * t, y: f.y + (q.y - f.y) * t - h * 4 * t * (1 - t) }; p.spin = p.dir * 360 * Math.min(1, t * 1.15); }); p.free = null; p.spin = 0; p.al = p.ar = 0; this.last = next.el; this.petGive(1.5); await this.petTo({ sq: -.28 }, 70); await this.petTo({ sq: 0 }, 150); p.mood = ''; this.stay = 7 + Math.random() * 8; return; }
    }
    if (here && here.perch === 'side') await this.petTo({ peek: 0 }, 320); else if (w === 'sumi') { await this.petTo({ sit: 0, melt: 1 }, 520); await this.petTo({ sink: 24 }, 260); } else { await this.petTo({ sit: 0, sq: -.2 }, 130); await this.petTo({ sq: 0, sink: 92 }, 300); }
    this.hid = true; this.perch = next; await this.petTween(260 + Math.random() * 500); await this.petArrive();
  }
  async petArrive() {
    const p = this.pt, w = this.who(), q = this.perch, s = this.petSpot(); this.last = q && q.el; this.stay = (w === 'sumi' ? 10 : w === 'momo' ? 5 : 7) + Math.random() * 6; this.checked = 1.5; if (!s) return;
    Object.assign(p, { sit: 0, h: 0, sq: 0, rot: 0, tilt: 0, spin: 0, fall: 0, al: 0, ar: 0, melt: 0, peek: 0, sink: 92 }); p.x = s.a + Math.random() * (s.b - s.a); p.lastx = this.petAt().x; this.look = null; const wait = (t) => this.petTween(t * 1000), put = s.perch === 'side' ? { peek: 1 } : { sink: 0 };
    if (s.rim) { p.sink = 0; this.hid = false; return; }
    if (s.perch === 'side') {
      p.sink = 0; p.tilt = s.s * .1; this.hid = false; p.tx = -s.s; p.ty = .2; await this.petTo({ peek: w === 'momo' ? .9 : .5 }, w === 'sumi' ? 1100 : 520); await wait(w === 'momo' ? .3 : .9); p.tx = 0; await this.petTo({ peek: 1, tilt: s.s * .2 }, 420); return;
    }
    if (s.low) { this.hid = false; await this.petTo({ sink: 25 }, w === 'sumi' ? 1000 : 480); p.tx = -1; await wait(.9); p.tx = 1; await wait(.9); p.tx = 0; return; }
    if (w === 'sumi') { p.sink = 24; p.melt = 1; this.hid = false; await this.petTo({ sink: 0 }, 420); await wait(.5); p.ty = -.2; await this.petTo({ melt: 0 }, 900); this.petGive(.6); }
    else if (w === 'momo') { this.hid = false; await this.petTo({ sink: 30 }, 160); p.al = p.ar = 1; p.mood = 'happy'; await this.petTween(420, (t) => { p.sink = Math.max(0, 30 * (1 - t * 2.4)); p.h = 34 * 4 * t * (1 - t); }); p.h = 0; p.al = p.ar = 0; this.petGive(1.5); await this.petTo({ sq: -.28 }, 70); await this.petTo({ sq: 0 }, 150); p.mood = ''; }
    else { this.hid = false; await this.petTo({ sink: 24 }, 460); p.tx = -1; p.ty = -.2; await wait(.8); p.tx = 1; await wait(.8); p.tx = 0; p.al = p.ar = .5; await this.petTo({ sink: 0 }, 380); p.al = p.ar = 0; this.petGive(1); await this.petTo({ sq: -.14 }, 80); await this.petTo({ sq: 0 }, 130); await this.petTo({ sit: 1 }, 260); }
    if (q && q.pic) await this.petStudy();
  }
  // it looks at the picture it is on, thinks about it, and then looks at you
  async petStudy() {
    const p = this.pt, w = this.who(), s = this.petSpot(), a = this.petAt(), wait = (t) => this.petTween(t * 1000); if (!s || !s.box) return; const mx = (s.box[0] + s.box[2]) / 2, my = (s.box[1] + s.box[3]) / 2 + (this.sy || 0), q = mx < a.x ? -1 : 1;
    if (s.perch === 'on') await this.petTo({ sit: 1 }, 220); this.petLook(mx, my + 60, 3); await wait(1.3); const lean = s.perch === 'side' ? -s.s * .12 : q * .16;
    if (w === 'sumi') { await this.petTo({ lid: .1, tilt: lean }, 500); this.petLook(mx, my + 60, 2.6); await wait(2.4); await this.petTo({ lid: .55, tilt: 0 }, 500); }
    else if (w === 'momo') { p.mood = 'wow'; await wait(.7); p.mood = ''; if (s.perch === 'on') { await this.petTo({ sit: 0 }, 90); await this.petHop(11, 2); this.petGive(1.2); } }
    else { await this.petTo({ tilt: lean }, 320); await wait(1.1); await this.petTo({ tilt: 0 }, 260); if (Math.random() < .5 && s.perch === 'on') await this.petNote(); }
    this.look = null; p.tx = 0; p.ty = 0; await wait(.9); if (Math.random() < .45) { p.mood = 'happy'; await wait(1); p.mood = ''; }
  }
  // it comes to where something happened, if it was far from there
  async petCome() {
    const c = this.ptr && this.clock - this.ptrAt < 2 ? this.ptr : null, a = this.petSpot() && !this.hid ? this.petAt() : null, sy = this.sy || 0; if (!c || (a && Math.abs(a.y - c.y) < 300 && a.y - sy > 60)) { if (this.hid && this.perch && this.perch.was) this.hid = false; return; }
    const far = (q) => { const r = this.petRoot(), n = r && placeNow(q, r); return n ? Math.abs(n.y + sy - c.y) : 9e3; }, L = this.petPlaces().filter((q) => q.how === 'on').sort((x, y) => far(x) - far(y)); if (!L.length || far(L[0]) > 420) return;
    this.perch = L[0]; this.last = L[0].el; this.stay = 9; this.checked = 2; const s = this.petPerch(); Object.assign(this.pt, { x: Math.max(s.a, Math.min(s.b, c.x)), sink: 92, sit: 0, melt: 0, peek: 0, tilt: 0 }); this.pt.lastx = this.petAt().x; this.hid = false; await this.petTo({ sink: 0 }, 230); this.petGive(1);
  }
  async petNo() { const p = this.pt; await this.petTo({ sit: 0 }, 60); p.mood = ''; this.look = null; p.ty = .2; for (const q of [-1, 1, -1, 1]) { p.tx = q; await this.petTo({ tilt: q * .09 }, 170); } p.tx = 0; await this.petTo({ tilt: 0 }, 140); }
  // things that move next to the companion: the lineup of three, and a playing frame
  petSide(d) {
    if (this.frEl && this.frReel) { const n = this.frReel.length, t = Math.floor(this.clock * 8) % (n * 2 - 2), k = t < n ? t : n * 2 - 2 - t; if (this.frK !== k) { this.frK = k; this.frEl.src = this.frReel[k]; } return; }
    if (this.frEl && this.frTrack && this.frTrack.length) { const n = this.frTrack.length, t = (this.clock * 15) % (n * 2 - 2 || 1), k = t < n ? t : n * 2 - 2 - t, q = this.frTrack[Math.max(0, Math.min(n - 1, Math.round(k)))]; this.frEl.style.objectPosition = this.frEl.style.transformOrigin = q[0] * 100 + '% ' + q[1] * 100 + '%'; }
    if (this.view() !== 'pets' || !this.petsEl || !d) { this.trio = null; return; }
    if (!this.trio) this.trio = ['luna', 'sumi', 'momo'].map((kind, i) => {
      const a = Object.create(this); a.kind = kind; a.pt = { ...this.pt, x: 86, free: null, sit: 0, sink: 0, h: 0, sq: 0, rot: 0, melt: 0, spin: 0, tilt: 0, al: 0, ar: 0, walk: 0, mood: '', fall: 0, lastx: 86 }; a.jobs = []; a.tok = 0; a.clock = this.clock + i * 3; a.pokes = 0; a.mind = { said: { pets: 1 } }; a.look = null; a.busy = 0;
      a.petSpot = () => ({ a: 70, b: 160, y: 290 + i * 220, big: 1 }); a.petSay = () => {}; a.petEl = {};
      a.petDraw = (only) => { const cv = this.petsEl && this.petsEl.querySelectorAll('canvas')[i], p = a.pt; if (!cv) return; cv.style.transformOrigin = '90px 104px'; cv.style.transform = 'translate(' + (p.x - 86).toFixed(1) + 'px,' + (-p.h * 2 + (p.sink || 0) * 2 + (p.fall || 0) * 2).toFixed(1) + 'px) rotate(' + p.spin.toFixed(0) + 'deg)'; if (!only) this.petPaint.call(a, cv, p, kind, a.clock, a.blink < 0, false); };
      a.petLife(); return a;
    });
    this.trio.forEach((a) => { a.ptrAt = this.ptrAt + a.clock - this.clock; a.petStep(d); });
  }
  // what it has seen you do decides what it says
  petThink() {
    const L = this.petNotes(), w = this.who(), v = this.view(), s = this.state; if (w === 'luna') return L;
    const V = w === 'sumi' ? { today: ['...', 'It is waiting for you too.', 'I liked the other page.'], dial: ['Slower.', 'Any. I do not mind.', 'I am not dizzy.'], tickets: ['Is it dark there?', 'I go if you go.'], species: ['I counted them. Twice.', 'The cup looks deep.', '...'], capture: ['Not me. The chair.', '...'], print: ['Oh.', 'It looks back.'], archive: ['Quiet in here.', 'I remember the rain.'], walk: ['Shade, please.', 'Walls have good corners.'] }
      : { today: ['Tear it! Tear it!', 'Chair! Two chairs!', 'Is it tomorrow yet?'], dial: ['Again! Faster!', 'Seven! Pick seven!', 'Wheeee.'], tickets: ['All of them!', 'I call the front seat!'], species: ['So many! Who won?', 'Open that one! No, that one!', 'A cup! For swimming?'], capture: ['Take me! Take me!', 'Do the dots one!', 'Say chaaair.'], print: ['It came out! Look!', 'Still warm! Smell it!'], archive: ['We did all that?', 'Best day. No, this one.'], walk: ['Race you to the door!', 'Left! No! Both!'] };
    const own = (V[v] || []).slice(), n = s.finds.length; if (v === 'print' && s.shot && s.shot.tags.length) own.unshift(w === 'sumi' ? 'It belongs there.' : this.mind.label + '! I knew it!'); if (v === 'archive' && n && s.tab === 'time') own.unshift(w === 'sumi' ? 'That one is from today.' : n + ' today! More!'); if (v === 'walk' && s.walk && s.walk.off) own.unshift(w === 'sumi' ? 'Good.' : 'Why did we stop?');
    return own;
  }
  petNotes() {
    const s = this.state, m = this.mind, v = this.view(), c = this.counts || {}, L = [], n = Object.keys(c).sort((a, b) => c[b] - c[a]), today = s.finds.length;
    if (v === 'today') { if (today) L.push(today === 1 ? 'One find today already.' : today + ' finds today. Busy eyes.'); if (m.torn > 1) L.push(m.torn + ' pages gone. Restless?'); if (m.kept) L.push('You kept a page. I saw.'); L.push('I can wait too.', 'Is that chair taken?'); }
    if (v === 'dial') { L.push(['Knock on a wall. Listen.', 'Squint. It helps.', 'One is a thing. Two is a collection.', 'Somebody decided that shape.', 'Look down. Older things are down.', 'Something is growing there.', "Let's take the long way."][s.wi || 0]); if (s.time === 0) L.push('Five minutes is plenty.'); if (s.time > 2) L.push('I will pack a snack.'); }
    if (v === 'tickets') { const k = Object.values(s.saved).filter(Boolean).length; L.push(k ? (k === 1 ? 'I have your ticket.' : 'I have your ' + k + ' tickets.') : 'Window seat, please.'); }
    if (v === 'species') { if (m.label && c[m.label]) L.push(m.label + ' has a new one.'); if (n.length && c[n[0]]) L.push(n[0] + ', ' + c[n[0]] + '. Is this serious?'); const lonely = n.find((k) => c[k] === 1); if (lonely) L.push(lonely + ' has only one. Lonely.'); L.push('Why do humans have so many kinds of things?'); if (m.drawer) L.push('What was in ' + m.drawer + '?'); }
    if (v === 'capture') L.push(['I will move. Go on.', 'Hold still. Or do not.', 'Shh.', 'Write it badly. It counts.'][s.mode]);
    if (v === 'print') {
      const phrases = { Chairs: 'Another chair!', Tables: 'It has legs too.', Doorways: 'Where does it go?', Windows: 'I can see me.', Cups: 'I would sleep in it.' };
      L.push(m.label && s.shot && s.shot.tags.length ? (Object.hasOwn(phrases,m.label) ? phrases[m.label] : 'A new kind of thing.') : 'Still warm.');
    }
    if (v === 'archive') { if (s.tab === 'time') L.push(today ? 'That one is new.' : 'Today is still empty.', 'I remember this one.'); if (s.tab === 'walks') L.push(s.walks.length ? 'My feet remember.' : 'We walked a lot.'); if (s.tab === 'map') L.push('You are far from that chair.'); if (s.tab === 'pages') L.push('Shh. Reading.'); }
    if (v === 'walk') L.push(s.walk && s.walk.off ? 'Break. Good.' : "Let's take the long way.", s.walk && s.walk.ids.length ? 'Show me the last one.' : 'Nothing yet. Good sign.');
    return L;
  }
  petSay(t) {
    const a = this.petAt(); if (!t || this.hid) return; const s = this.petSpot(), root = s && !s.rim && this.petRoot(), sy = s && s.low && !s.perch ? 0 : this.sy || 0; let at = null;
    if (root && !['capture', 'walk'].includes(this.view())) { const w = Math.min(150, 20 + t.length * 7.4), h = t.length * 7.4 > 150 ? 42 : 24; at = roomToTalk(a.x, a.y - sy, w, h, root, this.petEl, s.low); if (!at) return; at = { l: at[0], t: at[1] + sy, w, r: at[2] }; }
    this.setState({ say: { t, x: a.x, y: a.y, at } }); clearTimeout(this.ts2); this.ts2 = setTimeout(() => this.setState({ say: null }), 3000); }
  petLook(x, y, sec) { this.look = { x, y, till: this.clock + (sec || 1.5) }; }
  petLife() {
    const p = this.pt, R = (a, b) => a + Math.random() * (b - a), wait = (s) => this.petTween(s * 1000);
    this.petRun2 = async () => {
      const s0 = this.petSpot(); p.free = null; this.busy = 0; if (!this.leaving && this.perch && this.hid) { await wait(1); }
      await this.petTo({ h: 0, sq: 0, rot: 0, al: 0, ar: 0, tilt: 0, spin: 0, fall: 0, melt: s0 && s0.march ? p.melt : 0, sink: s0 && s0.low ? (this.hid ? p.sink : 25) : 0, peek: s0 && s0.perch === 'side' ? 1 : 0, sit: s0 && s0.perch === 'side' ? 0 : p.sit, lid: .55 }, 180);
      let idle = 0, hello = !s0 || this.mind.said[this.view()];
      for (;;) {
        const s = this.petSpot(), w = this.who(); if (!s) { await wait(.5); continue; }
        await wait(w === 'momo' ? R(.3, 1.1) : w === 'sumi' ? R(1.8, 3.6) : R(1, 2.2)); p.tx = R(-1, 1); p.ty = R(-.4, .8); idle++;
        const n = Math.random(), quiet = this.clock - this.ptrAt;
        if (!hello && idle > 1) { hello = true; this.mind.said[this.view()] = 1; this.petSay(this.petThink()[0]); await wait(1.5); continue; }
        if (this.hid) continue; if (!this.kind && this.stay < 0 && !s.march) { await this.petGo(); idle = 1; continue; }
        if (s.perch === 'side') { if (n < .4) await this.petStudy(); else if (n < .6) { p[s.s > 0 ? 'ar' : 'al'] = .9; p.mood = 'happy'; await wait(1); p.ar = p.al = 0; p.mood = ''; } else if (n < .8) { await this.petTo({ peek: .1 }, 300); await wait(R(.5, 1.4)); await this.petTo({ peek: 1 }, w === 'sumi' ? 900 : 340); } else await this.petTo({ tilt: s.s * R(.05, .24) }, 400); continue; }
        if (s.perch === 'on' && s.pic && n > .62 && idle > 1) { await this.petStudy(); continue; }
        if (s.march) { if (n < .2) { p.mood = 'happy'; await wait(1.4); p.mood = ''; } else if (n < .4 && w === 'luna') { p.wave = 1; await wait(1); p.wave = 0; } continue; }
        if (s.calm) { await this.petTo({ sit: 1 }, 240); this.petLook(195, 400, 3); await wait(R(4, 7)); if (w === 'momo') await this.petDance(1); continue; }
        if (s.low) { await this.petTo({ sink: n < .5 ? 20 + n * 30 : 90 }, 420); if (p.sink > 80) { p.x = R(s.a, s.b); await wait(R(1, 3)); await this.petTo({ sink: 25 }, 500); } continue; }
        if (quiet > (w === 'momo' ? 16 : 24) && idle > 5) { await this.petSleep(s); idle = 0; continue; }
        if (s.rim) { if (w === 'sumi') { if (n < .5) await this.petPeek(); } else if (w === 'momo') await this.petDance(1); else if (n < .5) await this.petTilt(); continue; }
        if (w === 'luna') { if (n < .34) await this.petWalk(R(s.a, s.b)); else if (n < .56) await this.petNote(); else if (n < .76) await this.petTilt(); else if (n < .9) { await this.petTo({ sit: 1 }, 240); p.ty = .9; await wait(R(2, 4)); await this.petTo({ sit: 0 }, 200); } else { p.wave = 1; p.mood = 'happy'; await wait(1.2); p.wave = 0; p.mood = ''; } }
        if (w === 'sumi') { if (n < .3) { p.tx = p.ty = 0; await this.petTo({ lid: .95 }, 300); await wait(2.6); p.mood = 'sleep'; await wait(.35); p.mood = ''; await this.petTo({ lid: .55 }, 300); } else if (n < .62) await this.petWalk(R(s.a, s.b)); else if (n < .86) await this.petPeek(); else { await this.petTo({ tilt: n < .93 ? .2 : -.2 }, 700); await wait(1.8); await this.petTo({ tilt: 0 }, 700); } }
        if (w === 'momo') { if (n < .42) await this.petWalk(R(s.a, s.b)); else if (n < .68) await this.petDance(3); else if (n < .84) await this.petFlip(); else await this.petTrip(); }
      }
    };
    this.tok++; const k = this.tok; Object.assign(p, { walk: 0, wave: 0, mood: '', nod: 0, prop: '' });
    this.petRun2().catch((e) => { if (e !== 0 && k === this.tok) throw e; });
  }
  // getting around: Luna waddles, Sumi sinks into its own ink and glides, Momo only knows how to bounce
  async petWalk(x, rush) {
    const p = this.pt, f = p.x, d = x - f, w = this.who(), k = rush || 1; if (Math.abs(d) < 8) return; await this.petTo({ sit: 0, sink: 0, tilt: 0 }, 120); p.dir = Math.sign(d); p.tx = p.dir; p.ty = .1;
    if (w === 'luna') { p.walk = 1; await this.petTween(Math.abs(d) / (25 * k) * 1000, (t) => { p.x = f + d * t; }); p.walk = 0; return; }
    if (w === 'sumi') { await this.petTo({ melt: .78 }, 420 / k); await this.petTween(Math.abs(d) / (48 * k) * 1000 + 200, (t) => { const e = t < .5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2; p.x = f + d * e; p.turn = p.dir; p.tilt = -p.dir * .08 * Math.sin(t * 3.14); }); await this.petTo({ melt: -.05, sq: .1 }, 360 / k); await this.petTo({ melt: 0, sq: 0 }, 160); return; }
    const n = Math.max(1, Math.round(Math.abs(d) / 27)); for (let i = 0; i < n; i++) { let was = 0; await this.petTween(430 / Math.min(2, k), (t) => { const c = Math.min(.999, t); this.petBounce(c); const g = Math.max(0, (c - .26) / .74); p.x += d / n * (g - was); was = g; p.turn = p.dir * .8; }); } p.h = 0; p.al = p.ar = 0; await this.petTo({ sq: -.2 }, 60); await this.petTo({ sq: 0 }, 120);
  }
  async petTilt() { const p = this.pt, q = Math.random() < .5 ? -1 : 1, a = this.petAt(); this.petLook(a.x + q * 70, a.y + 90, 2.2); await this.petTo({ sit: 0, tilt: q * .2 }, 260); await this.petTween(900); p.ant = q * 2; await this.petTween(700); await this.petTo({ tilt: 0 }, 240); }
  async petNote() { const p = this.pt; this.look = null; await this.petTo({ sit: 0, tilt: 0 }, 120); p.tx = Math.random() * 2 - 1; p.ty = .8; await this.petTween(600); p.prop = 'note'; p.tx = 0; p.ty = 1; await this.petTween(1500); p.ty = -.2; await this.petTween(600); p.ty = 1; await this.petTween(1000); p.prop = ''; p.nod = 1; await this.petTween(600); p.nod = 0; }
  async petPeek() { const p = this.pt; await this.petTo({ sit: 0, melt: .92 }, 700); await this.petTween(900); p.tx = -1; await this.petTween(700); p.tx = 1; await this.petTween(700); p.tx = 0; await this.petTo({ melt: .5 }, 500); await this.petTween(900); await this.petTo({ melt: 0 }, 600); }
  async petDance(n) { const p = this.pt; await this.petTo({ sit: 0 }, 80); p.mood = 'happy'; for (let i = 0; i < n * 2; i++) { const q = i % 2 ? 1 : -1; await this.petTween(270, (t) => { const e = Math.sin(t * 3.14); p.tilt = q * .2 * e; p.sq = -.12 * e; p.al = q < 0 ? .9 * e : 0; p.ar = q > 0 ? .9 * e : 0; }); } p.mood = ''; }
  async petFlip() { const p = this.pt, q = p.dir || 1; await this.petTo({ sit: 0, sq: -.3 }, 130); p.mood = 'happy'; await this.petTween(520, (t) => { p.h = 34 * 4 * t * (1 - t); p.sq = .05; p.spin = q * 360 * (t < .12 ? 0 : t > .88 ? 1 : (t - .12) / .76); p.al = p.ar = .8; }); p.h = 0; p.spin = 0; p.al = p.ar = 0; await this.petTo({ sq: -.28 }, 70); await this.petTo({ sq: 0 }, 140); p.mood = ''; }
  async petTrip() { const p = this.pt, s = this.petSpot(), q = p.x > (s.a + s.b) / 2 ? -1 : 1; await this.petWalk(p.x + q * 40, 1.6); p.mood = 'wow'; p.al = p.ar = .9; await this.petTween(260, (t) => { p.spin = q * 84 * t * t; p.fall = 12 * t * t; }); p.sq = -.08; p.mood = 'dizzy'; await this.petTween(1100); p.mood = 'happy'; p.al = p.ar = 0; await this.petTo({ spin: 0, fall: 0, sq: .08 }, 200); await this.petTo({ sq: 0 }, 100); await this.petTween(500); p.mood = ''; }
  async petSleep(s) {
    const p = this.pt, w = this.who(), up = () => { if (this.clock - this.ptrAt < .4) p.mood = ''; };
    if (w === 'sumi') await this.petTo({ melt: .74 }, 1100); else if (w === 'momo' && !s.rim) { await this.petDance(1); await this.petTween(260, (t) => { p.spin = 84 * t * t; p.fall = 12 * t * t; }); } else if (!s.rim) await this.petTo({ sit: 1, sq: 0 }, 260);
    p.mood = 'sleep'; let z = 0; await this.petTween(9000, (t) => { up(); if (t * 4 > z && this.bits && p.mood === 'sleep') { z++; this.bits.push(p.spin > 40 ? { x: 22, y: 14, vx: -5, vy: -1, t: 2.2, z: 2 } : { x: 42, y: 20, vx: 2, vy: -5, t: 2.2, z: 1 }); } }); p.mood = 'wow'; await this.petTo({ melt: 0, spin: 0, fall: 0 }, 260); await this.petTween(400); p.mood = '';
  }
  async petHop(h, n) { const p = this.pt; await this.petTo({ sit: 0, melt: 0, sink: (this.petSpot() || 0).low ? 30 : 0 }, 90); for (let i = 0; i < (n || 1); i++) { await this.petTo({ sq: -.2 }, 80); p.sq = .1; p.al = p.ar = 1; await this.petTween(330, (t) => { p.h = h * 4 * t * (1 - t); }); p.al = p.ar = 0; p.h = 0; await this.petTo({ sq: -.22 }, 60); await this.petTo({ sq: 0 }, 120); } }
  // the same feeling, three temperaments
  async petJoy() { const p = this.pt, w = this.who(); await this.petCome(); if (this.petSpot() && this.petSpot().perch === 'side') { p.mood = 'happy'; this.petSparks(); await this.petTween(1300); p.mood = ''; return; } this.petSparks(); await this.petTo({ sit: 0, sink: (this.petSpot() || 0).low ? 30 : 0 }, 80); if (w === 'momo') { await this.petHop(20); await this.petFlip(); } else if (w === 'sumi') { p.mood = 'happy'; for (let i = 0; i < 3; i++) await this.petTween(330, (t) => { p.sq = -.11 * Math.sin(t * 3.14); p.ant = Math.sin(t * 6.28) * 1.6; }); await this.petTo({ melt: .3 }, 260); await this.petTo({ melt: 0 }, 260); } else { p.mood = 'happy'; await this.petHop(13); p.nod = 1; await this.petTween(700); p.nod = 0; } p.mood = ''; }
  async petWow() { const p = this.pt, w = this.who(); await this.petTo({ sit: 0, sink: 0 }, 70); p.mood = 'wow'; if (w === 'momo') await this.petHop(28, 2); else if (w === 'sumi') { await this.petTo({ melt: 1 }, 130); await this.petTween(700); await this.petTo({ melt: .55 }, 380); await this.petTween(800); p.mood = ''; await this.petTo({ melt: 0 }, 420); } else { const q = this.ptr && this.ptr.x < this.petAt().x ? -1 : 1; await this.petTo({ tilt: q * .18, ar: .6 }, 150); await this.petTween(800); await this.petTo({ tilt: 0, ar: 0 }, 200); } p.mood = ''; }
  petEvent(e, v) {
    const p = this.pt, wait = (s) => this.petTween(s * 1000); if (!p || this.calm.matches || !this.state.pet || (!this.petSpot() && e !== 'save' && e !== 'kept')) return; if (this.hid && !['save', 'kept', 'stick'].includes(e)) return;
    if (e === 'peel') this.petLook(this.ptr ? this.ptr.x : 300, this.ptr ? this.ptr.y : 500, .4);
    const w = this.who(), run = (fn) => { this.busy = 1; this.petRun(async () => { await fn(); this.busy = 0; }); };
    if (e === 'peel' && this.petNow !== 'peel') { this.petNow = 'peel'; run(async () => { await this.petWow(); await wait(4); }); }
    if (e === 'torn') { this.petNow = ''; this.mind.torn++; run(async () => { await this.petWow(); if (w !== 'sumi') await this.petJoy(); }); }
    if (e === 'turn') {
      this.spin = (this.spin || 0) + Math.abs(v); if (this.petNow !== 'turn') { this.petNow = 'turn'; run(async () => { await this.petTo({ tilt: 0, sit: 0, melt: w === 'sumi' ? .7 : 0 }, 140); for (;;) await wait(1); }); }
      p.dir = -Math.sign(v) || 1; const arc = Math.abs(v) * 3.07; if (w === 'luna') { p.walk = 1; p.ph += arc * .714; } if (w === 'momo') { p.cyc += arc / 34; this.petBounce(p.cyc); p.turn = p.dir; } if (w === 'sumi') { p.turn = p.dir; p.tilt = Math.max(-.16, Math.min(.16, -v * .03)); }
    }
    if (e === 'still') { this.petNow = ''; const many = this.spin > 420; this.spin = 0; run(async () => { p.h = 0; if (many && w === 'momo') { p.mood = 'dizzy'; await this.petTween(900, (t) => { p.tilt = Math.sin(t * 16) * .2; }); this.petSay('Again!'); p.mood = ''; await this.petFlip(); } else if (many) { p.mood = 'dizzy'; await this.petTween(1700, (t) => { p.ant = Math.sin(t * 20) * 1.6; p.tilt = Math.sin(t * 13) * .14 * (1 - t); }); p.mood = ''; } else if (w === 'sumi') { await this.petTo({ melt: 0, tilt: 0 }, 420); } else if (w === 'momo') await this.petHop(10); else { p.nod = 1; await wait(.7); } }); }
    if (e === 'drawer') { this.petLook(v, 420, 2); run(async () => { await this.petTo({ sink: 0, sit: 0 }, 60); await this.petWalk(v, 4); p.ty = 1; p.mood = 'wow'; await this.petTo({ tilt: .12 }, 120); await wait(.7); }); }
    if (e === 'no') run(async () => { await this.petCome(); await this.petNo(); });
    if (e === 'save') run(async () => { await this.petJoy(); await wait(.4); });
    if (e === 'kept') { this.mind.kept++; run(async () => { await this.petTo({ sit: 0, sink: 0 }, 80); if (w === 'luna') await this.petNote(); else await this.petJoy(); }); }
    if (e === 'aside' && this.petNow !== 'aside') { this.petNow = 'aside'; run(async () => { await this.petTo({ sit: 0 }, 60); if (w === 'sumi') { await this.petTo({ melt: 1 }, 260); await wait(1.5); this.petNow = ''; await this.petTo({ melt: 0 }, 500); } else if (w === 'momo') { p.mood = 'happy'; await this.petTo({ al: 1, ar: 1, sq: -.18 }, 140); await wait(1.4); this.petNow = ''; await this.petTo({ al: 0, ar: 0, sq: 0 }, 160); } else { await this.petTo({ sink: 90 }, 200); await wait(1.3); this.petNow = ''; await this.petTo({ sink: 38 }, 300); await wait(.7); await this.petTo({ sink: 0 }, 200); } p.mood = ''; }); }
    if (e === 'flash') run(async () => { if (w === 'momo') { p.mood = 'happy'; p.al = p.ar = 1; await wait(1); p.mood = 'dizzy'; await wait(1); } else { p.mood = 'wow'; await this.petTo(w === 'sumi' ? { melt: 1 } : { sink: 90 }, 90); await wait(1.6); } });
    if (e === 'glance') { this.petLook(v[0], v[1], 1.6); run(async () => { const q = v[0] < this.petAt().x; await this.petTo({ sit: 0, sink: 0 }, 90); p.mood = v[2] || ''; if (w === 'sumi') { await this.petTo({ lid: 0, tilt: q ? -.12 : .12 }, 260); await wait(1.3); await this.petTo({ lid: .55, tilt: 0 }, 300); } else if (w === 'momo') await this.petHop(12, 2); else { await this.petTo(q ? { al: .8, tilt: -.1 } : { ar: .8, tilt: .1 }, 120); await wait(1.1); await this.petTo({ al: 0, ar: 0, tilt: 0 }, 140); } }); }
    if (e === 'stick') { this.mind.label = v; run(async () => { await this.petJoy(); this.petSay(this.petThink()[0]); await wait(1.2); }); }
    if (e === 'film') { this.petLook(195, 250, 1.2); run(async () => { if (w === 'momo') await this.petHop(9); else if (w === 'sumi') { await this.petTo({ lid: 0 }, 120); await wait(.7); await this.petTo({ lid: .55 }, 200); } else { await this.petTo({ tilt: .15 }, 140); await wait(.6); await this.petTo({ tilt: 0 }, 160); } }); }
    if (e === 'listen') run(async () => { if (w === 'sumi') await this.petTo({ melt: .5, sink: 0 }, 400); else if (w === 'luna') await this.petTo({ sit: 1, sink: 0 }, 200); for (let i = 0; i < 40 && (this.state.rec || this.state.play); i++) { p.mood = 'happy'; if (w === 'momo') { await this.petDance(1); continue; } await this.petTween(500, (t) => { p.ant = Math.sin(t * 6.28) * 1.2; if (w === 'sumi') p.melt = .5 + Math.sin(t * 6.28) * .06; }); } });
  }
  petDown(e) { const r = e.currentTarget.closest('[data-root]').getBoundingClientRect(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { /* no capture */ } this.hold = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, path: 0, r, z: r.width / 390, far: false }; }
  petMove(e) {
    const q = this.hold, p = this.pt; if (!q || this.calm.matches) return; const d = Math.hypot(e.clientX - q.x, e.clientY - q.y) / q.z;
    q.path += Math.hypot(e.clientX - q.lx, e.clientY - q.ly) / q.z; q.lx = e.clientX; q.ly = e.clientY;
    if (!q.far && d < 24) { if (q.path > 46 && !q.stroke) { q.stroke = true; this.petRun(async () => { await this.petTo({ sit: 0, sink: 0 }, 80); p.mood = 'happy'; for (;;) await this.petTween(420, (t) => { p.sq = -.07 * Math.sin(t * 3.14); p.ant = Math.sin(t * 6.28) * .9; }); }); } return; }
    if (!q.far) { q.far = true; this.petRun(async () => { this.busy = 1; const w = this.who(); Object.assign(p, { sit: 0, sink: 0, h: 0, sq: 0, al: 1, ar: 1, melt: 0, spin: 0, fall: 0, tilt: 0, mood: w === 'momo' ? 'happy' : 'wow' }); if (w === 'sumi') { p.al = p.ar = 0; await this.petTo({ sq: .22 }, 260); } for (;;) await this.petTween(500, (t) => { if (w !== 'sumi') p.tilt = Math.sin(t * 6.28) * (w === 'momo' ? .22 : .07); }); }); }
    p.free = { x: Math.max(30, Math.min(360, (e.clientX - q.r.left) / q.z)), y: Math.max(70, Math.min(770, (e.clientY - q.r.top) / q.z + 62)) };
  }
  petUp() {
    const q = this.hold, p = this.pt; this.hold = null; if (!q) return; if (q.stroke && !q.far) { this.petRun(async () => { p.sq = 0; p.mood = 'happy'; await this.petTween(900); }); return; } if (!q.far) return this.petPoke();
    const s = this.petSpot(), f = { ...p.free }, sy = this.sy || 0; let tx = s.rim ? s.x : Math.max(s.a, Math.min(s.b, f.x)), ty = s.y - (s.low && !s.perch ? 0 : sy);
    // let go over something and it lands on that
    const root = this.petRoot(), under = s.march || !root ? null : this.petPlaces().filter((q) => q.how === 'on').map((q) => [q, placeNow(q, root)]).filter(([, n]) => n && f.x > n.a - 30 && f.x < n.b + 30 && n.y > f.y - 24).sort((a, b) => a[1].y - b[1].y)[0];
    if (under && (this.perch || under[1].y < ty || ty < f.y)) { this.perch = this.petLand = under[0]; this.last = under[0].el; this.hid = false; this.stay = 12; tx = Math.max(under[1].a, Math.min(under[1].b, f.x)); ty = under[1].y; p.peek = 0; } else if (s.perch === 'side') { this.perch = null; this.hid = !this.petHome(); }
    const up = f.y > ty, hard = under ? 1.6 : 0;
    this.petRun(async () => { p.al = p.ar = 1; p.mood = 'wow'; await this.petTween(up ? 460 : 180 + Math.sqrt(Math.max(0, ty - f.y)) * 20, (t) => { p.free = { x: f.x + (tx - f.x) * t, y: f.y + (ty - f.y) * (up ? t : t * t) - (up ? 46 * 4 * t * (1 - t) : 0) }; }); p.free = null; p.x = tx; p.lastx = tx; p.al = p.ar = 0; if (hard) this.petGive(hard); if (this.petSpot() && this.petSpot().low) p.sink = 30; const w = this.who(); p.tilt = 0; if (w === 'sumi') { p.sq = 0; await this.petTo({ melt: 1 }, 110); await this.petTween(900); p.mood = ''; await this.petTo({ melt: 0 }, 700); return; } if (w === 'momo') { await this.petHop(16); await this.petHop(8); await this.petHop(4); this.petSay('Again!'); return; } await this.petTo({ sq: -.3 }, 70); await this.petTo({ sq: .1 }, 110); await this.petTo({ sq: 0 }, 110); p.mood = 'happy'; await this.petTween(800); p.mood = ''; });
  }
  petPoke() {
    const p = this.pt, n = this.pokes++;
    const L = this.petThink(); if (L.length) this.petSay(L[n % L.length]);
    const w = this.who(); this.busy = 1;
    this.petRun(async () => {
      if (w === 'luna') { if (n % 3 === 0) { await this.petTo({ sit: 0, sink: 0 }, 80); p.mood = 'happy'; p.wave = 1; await this.petTween(1200); p.wave = 0; p.mood = ''; } else if (n % 3 === 1) await this.petNote(); else await this.petJoy(); }
      if (w === 'sumi') { if (n % 3 === 0) { p.mood = 'wow'; await this.petTo({ sit: 0, melt: .95 }, 160); await this.petTween(900); p.mood = ''; await this.petTo({ melt: 0 }, 700); } else if (n % 3 === 1) { await this.petTo({ lid: 1, tilt: .14 }, 260); await this.petTween(1700); await this.petTo({ lid: .55, tilt: 0 }, 300); } else { p.mood = 'happy'; await this.petTween(1100); p.mood = ''; } }
      if (w === 'momo') { if (n % 4 === 3) { p.mood = 'dizzy'; await this.petTween(1200, (t) => { p.tilt = Math.sin(t * 16) * .2; }); p.mood = ''; } else if (n % 2) await this.petDance(3); else { await this.petFlip(); await this.petFlip(); } }
      p.tilt = 0; this.busy = 0; await this.petTween(900);
    });
  }
}
