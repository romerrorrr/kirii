// The Studio: a small room where things get made. The 3D room came from Illumi, another project by the same author;
// here it is furnished with what Kiri keeps. Finds hang on the wall, finished walks and answered leaves become
// small darumas, and every project is a big one: one eye to begin, the other when it is done.
import { h, render, Fragment } from '../vendor/preact.mjs';

const PAPER = '#EFEDE4', LEAF = '#F6F4EC', INK = '#171815', WINE = '#761D29', GREY = '#55564E', MONO = 'font:400 13px/1.45 var(--mono);color:' + GREY;
const LINK = 'height:44px;font-size:15px;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px', SOLID = 'height:48px;padding:0 18px;background:' + WINE + ';color:' + LEAF + ';font-size:15px';
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const said = (t) => { const d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()] + (d.getFullYear() === new Date().getFullYear() ? '' : ' ' + d.getFullYear()); };
const mark = (id) => { let n = 0; for (const c of String(id)) n = (n * 31 + c.charCodeAt(0)) >>> 0; return n; };
const eyes = (t) => new Set((t || []).map((x) => x.ojo)).size;

// The wall: where a new find goes first, and the prints that hold each place until then. 'city' is a plate drawn for the chosen city.
export const SPOTS = [0, 1, 7, 6, 5, 4, 2, 10, 8, 11, 25, 9, 12, 3, 24, 26];
export const PRINTS = { 0: 'k_gion', 1: 'r2_i07e', 2: 'k_alga', 3: 'k_noche', 4: 'city', 5: 'k_sesshu', 6: 'q_umbrella', 7: 'k_okiku', 8: 'r2_i02c', 9: 'city', 10: 'k_atget', 11: 'q_stairs', 12: 'r2_i19b', 13: 'r2_i24d', 14: 'r2_i04e', 15: 'city', 16: 'k_redon', 17: 'k_monte', 18: 'r2_i18b', 19: 'city', 20: 'q_leaf', 21: 'q_letter', 22: 'r2_i23c', 23: 'q_lamp', 24: 'city', 25: 'r2_i17b', 26: 'r2_i33e' };
export const TABLES = 8;

export const blank = () => ({ wall: {}, off: [], hung: [], past: [], known: [], year: {} });
// Finds with a picture take the next good place by themselves, once. What you take down stays down.
export function hangNew(studio, finds) {
  const S = { ...blank(), ...(studio || {}) }, has = new Set(finds.map((f) => f.id)), wall = {}, hung = new Set(S.hung);
  Object.keys(S.wall).forEach((n) => { if (S.wall[n] === '' || has.has(S.wall[n])) wall[n] = S.wall[n]; });
  const free = SPOTS.filter((n) => wall[n] === undefined), wait = finds.filter((f) => f.img && !hung.has(f.id)).sort((a, b) => (b.at || 0) - (a.at || 0));
  wait.slice(0, free.length).forEach((f, i) => { wall[free[i]] = f.id; }); wait.forEach((f) => hung.add(f.id));
  return { ...S, wall, hung: [...hung].filter((id) => has.has(id)) };
}
// Everything already done, oldest first: one daruma each.
export function doneThings(walks, finds, past) {
  const iso = (t) => new Date(t || 0).toISOString();
  return [
    ...(past || []).map((x) => ({ id: 'p' + x.id, tam: x.tam === 'm' ? 'm' : 'p', titulo: x.titulo, text: x.texto || '', cuando: iso(x.cuando), kanji: (x.kanji || 0) % 8, from: 'past' })),
    ...walks.filter((w) => w.endedAt).map((w) => ({ id: 'w' + (w.id || w.endedAt), tam: 'm', titulo: w.name, text: (w.sec && w.sec < 60 ? w.sec + ' s' : w.min + ' min') + ', ' + (w.ids || []).length + ((w.ids || []).length === 1 ? ' find' : ' finds'), cuando: iso(w.endedAt), kanji: mark(w.id || w.endedAt) % 8, from: 'walk' })),
    ...finds.filter((f) => f.ask).map((f) => ({ id: 'a' + f.id, tam: 'p', titulo: f.ask, text: f.title || '', cuando: iso(f.at), kanji: mark(f.id) % 8, from: 'ask', find: f.id }))
  ].sort((a, b) => (a.cuando < b.cuando ? -1 : 1)).slice(-160);
}

// ---- the room is built once and kept while the app is open -------------------------------------------
let room = null, making = null, hear = {};
function build(onStep) {
  if (making) { making.step = onStep; return making; }
  const box = document.createElement('div'); box.className = 'cuarto'; box.style.cssText = 'position:absolute;inset:0';
  const steps = { step: onStep };
  making = (async () => {
    const { montar } = await import('../studio/room.js');
    const c = await montar(box, { alTocar: (x) => hear.touch && hear.touch(x), alPintar: (id, t) => hear.paint && hear.paint(id, t), alAcercar: (id) => hear.near && hear.near(id), alDesordenar: (si) => hear.mess && hear.mess(si), alAvanzar: (k) => making.step && making.step(k) });
    room = { box, c }; return room;
  })();
  making.step = steps.step; making.catch(() => { making = null; }); return making;
}

export const theRoom = () => room;
// Pictures go up at the size of a print, not of a photograph
const small = new Map();
const shrink = (key, src) => small.get(key) || small.set(key, new Promise((ok) => { const im = new Image(); im.onload = () => { const k = Math.min(1, 720 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const g = c.getContext('2d'); g.fillStyle = LEAF; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); try { ok(c.toDataURL('image/jpeg', .86)); } catch (e) { ok(src); } }; im.onerror = () => ok(null); im.src = src; })).get(key);

// A daruma made of dots, filling up while the room is being lit
function daruma(x, y) {
  const r = Math.hypot(x / .47, (y - .04) / (y > .04 ? .46 : .54)); if (r > 1) return 0;
  const f = Math.hypot(x / .33, (y + .1) / .24);
  if (f < 1) { for (const s of [-1, 1]) { const e = Math.hypot(x - s * .135, y + .1); if (e < .082) return e > .064 ? .9 : 0; const b = Math.hypot((x - s * .15) / .15, (y + .235) / .05); if (b < 1) return .95; } if (Math.hypot(x / .05, (y + .005) / .025) < 1) return .6; if (Math.hypot(x / .13, (y - .075) / .022) < 1) return .9; return .12 + .1 * f; }
  const fold = Math.sin(Math.hypot(x, y + .1) * 46) > .55 ? .25 : 0; return Math.min(1, .62 + .3 * r + fold * .5);
}

export class Studio {
  constructor(el, app) {
    this.el = el; this.app = app; this.ui = { on: null }; this.alive = true; this.k = 0;
    el.innerHTML = '<div class="stu-room" style="position:absolute;inset:0;overflow:hidden;overflow:clip;background:' + PAPER + '"></div><canvas style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas><div class="stu-ui"></div>';
    [this.at, this.cv, this.top] = el.children;
    Object.assign(hear, { touch: (x) => this.touch(x), paint: (id, t) => this.paint(id, t), near: (id) => this.near(id), mess: (si) => this.set({ mess: si }) });
    const S = app.state; app.setState({ studio: hangNew(S.studio, S.finds) }, () => this.open());
    this.draw();
  }
  get s() { return { ...blank(), ...(this.app.state.studio || {}) }; }
  get projects() { return this.app.state.projects || []; }
  keep(o, then) { this.app.setState(o, () => { this.draw(); then && then(); }); }
  save(o) { this.keep({ studio: { ...this.s, ...o } }, () => this.fill()); }
  project(id, o) { this.keep({ projects: this.projects.map((p) => (p.id === id ? { ...p, ...(typeof o === 'function' ? o(p) : o) } : p)) }, () => this.fill()); }
  set(o) { if (!this.alive) return; Object.assign(this.ui, o); this.draw(); }

  async open() {
    const was = !!room; if (!was) this.load(0); this.set({ wait: !was });
    try { if (!room) await build((k) => this.load(k)); } catch (e) { if (this.alive) { cancelAnimationFrame(this.raf); this.raf = 1; this.cv.style.display = 'none'; this.set({ wait: false, flat: true }); } return; }
    if (!this.alive) return;
    room.box.classList.add('lista'); this.at.append(room.box); await this.fill(); if (!this.alive) return; room.c.mostrar(true);
    setTimeout(() => { if (!this.alive) return; this.set({ wait: false, ready: true }); if (!was) this.wake(); else this.cv.style.display = 'none'; }, was ? 0 : 500);
  }
  close() { this.alive = false; cancelAnimationFrame(this.raf); if (room) { room.c.mostrar(false); room.box.remove(); } Object.keys(hear).forEach((k) => delete hear[k]); render(null, this.top); }

  // ---- what stands and hangs in the room
  async fill() {
    if (!room) return; const S = this.s, { finds, walks } = this.app.state, done = doneThings(walks, finds, S.past), ids = done.map((d) => d.id), known = new Set(S.known), fresh = S.known.length || done.length < 2 ? ids.filter((i) => !known.has(i)).pop() : null;
    const big = this.projects.filter((p) => !p.away).map((p) => ({ id: p.id, nombre: p.name, trazos: p.eyes || [], terminado: !!p.done, kanji: [4, 1, 5, 7, 6, 0, 2, 3][mark(p.id) % 8] })), year = S.year[new Date().getFullYear()] || {};
    room.c.poner({ viejo: year.eyes || [], grandes: big, hechos: done }, this.born || fresh); this.born = null;
    if (ids.some((i) => !known.has(i))) this.app.setState({ studio: { ...this.s, known: ids } });
    const turn = this.turn = (this.turn || 0) + 1, plates = this.app.cityPlates ? this.app.cityPlates(5) : [], wall = new Map(); let c = 0;
    await Promise.all(Object.keys(PRINTS).map(async (n) => {
      const id = S.wall[n], f = id && finds.find((x) => x.id === id), p = PRINTS[n]; if (id === '') { wall.set(+n, { vacio: true }); return; }
      const city = !f && p === 'city' ? plates[c++ % (plates.length || 1)] : null, src = f ? await shrink(id + (f.title || ''), f.img) : city ? city.src : 'assets/' + (p === 'city' ? 'k_ilsted' : p) + '.webp';
      wall.set(+n, src ? { src, cuando: f ? new Date(f.at || 1).toISOString() : '' } : { vacio: true });
    }));
    if (turn === this.turn && room) room.c.afiches(wall);
  }

  // ---- hands
  touch(x) {
    if (!x) { if (this.ui.on) this.set({ on: null }); return; }
    if (x.id) { const d = doneThings(this.app.state.walks, this.app.state.finds, this.s.past).find((q) => q.id === x.id); if (d) this.set({ on: 'small', d }); return; }
    if (x.afiche) { const n = x.afiche.n, f = this.app.state.finds.find((q) => q.id === this.s.wall[n]); this.set({ on: f ? 'print' : 'pick', n, f, chosen: [], forWall: true }); }
  }
  near(id) { this.set({ on: id ? 'near' : null, id, wish: undefined }); }
  paint(id, t) {
    if (id === 'daruma') { const y = new Date().getFullYear(), Y = this.s.year; this.save({ year: { ...Y, [y]: { ...(Y[y] || {}), eyes: t } } }); return; }
    const n = eyes(t); this.project(id, (p) => ({ eyes: t, began: n ? p.began || Date.now() : null }));
  }
  begin(name, then) {
    const id = 'j' + Date.now().toString(36); this.born = id;
    this.keep({ projects: this.projects.concat([{ id, name: name.trim(), at: Date.now(), eyes: [], items: [] }]) }, async () => { await this.fill(); then && then(id); });
  }

  // ---- waking up: the room is first a print in dots, then the colour comes in
  load(k) { this.k = Math.max(this.k, k); if (!this.raf) { const go = () => { this.raf = 0; if (!this.alive || this.ui.ready) return; this.now = (this.now || 0) + (this.k - (this.now || 0)) * .07; this.dots(this.now); this.raf = requestAnimationFrame(go); }; this.raf = requestAnimationFrame(go); } }
  size() { const r = Math.min(2, devicePixelRatio || 1), w = this.el.clientWidth || 390, H = this.el.clientHeight || 700; if (this.cv.width !== Math.round(w * r)) { this.cv.width = Math.round(w * r); this.cv.height = Math.round(H * r); } const g = this.cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); return [g, w, H]; }
  dots(k) {
    const [g, w, H] = this.size(), q = 5.5, sz = Math.min(300, w * .78); g.fillStyle = PAPER; g.fillRect(0, 0, w, H);
    for (let y = -sz / 2; y < sz / 2; y += q) for (let x = -sz / 2; x < sz / 2; x += q) { const t = daruma(x / sz, y / sz); if (!t) continue; const full = .5 - y / sz < k * 1.04; g.fillStyle = full ? (t > .85 ? INK : WINE) : '#A6A79D'; g.beginPath(); g.arc(w / 2 + x, H * .44 + y, (full ? .5 + t * 2.1 : .7), 0, 7); g.fill(); }
  }
  wake() {
    const [g, w, H] = this.size(), P = room.c.pruebas, q = 6, nx = Math.ceil(w / q), ny = Math.ceil(H / q), m = document.createElement('canvas'); m.width = nx; m.height = ny; let D = null;
    try { P.pintor.render(P.escena, P.camara); const y = m.getContext('2d', { willReadFrequently: true }); y.drawImage(room.c.lienzo, 0, 0, nx, ny); D = y.getImageData(0, 0, nx, ny).data; } catch (e) { /* no reading back */ }
    if (!D || (this.app.calm && this.app.calm.matches)) { this.cv.style.display = 'none'; return; }
    const t0 = performance.now(), far = Math.hypot(w / 2, H * .6), step = (t) => {
      if (!this.alive) return; const ms = t - t0, front = (Math.max(0, ms - 900) / 1500) ** 1.4 * (far + 130) - 1; g.clearRect(0, 0, w, H);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = (i + .5) * q, y = (j + .5) * q, d = front - Math.hypot(x - w / 2, y - H * .6), n = (i * 7 + j * 13) % 11 * 7, a = (d - n) / 60; if (a >= 1) continue;
        if (a <= 0) { g.fillStyle = PAPER; g.fillRect(i * q, j * q, q + .5, q + .5); }
        const o = (j * nx + i) * 4, l = (D[o] * .3 + D[o + 1] * .59 + D[o + 2] * .11) / 255, red = D[o] > D[o + 1] * 1.7 && D[o] > 60, r = (1 - l) ** 1.25 * q * .66 * (a > 0 ? 1 - a : 1); if (r < .25) continue; g.fillStyle = red ? WINE : INK; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      }
      if (ms < 2700) this.raf = requestAnimationFrame(step); else this.cv.style.display = 'none';
    }; this.raf = requestAnimationFrame(step);
  }

  // ---- paper over the room
  draw() { if (this.alive) render(this.view(), this.top); }
  view() {
    const u = this.ui, S = this.s, P = this.projects.filter((p) => !p.away), open = P.filter((p) => !p.done), shut = () => this.set({ on: null }), btn = (t, go, st, x) => h('button', { type: 'button', onclick: go, style: st || LINK, ...x }, t);
    const sheet = (title, ...kids) => h('div', { class: 'up', role: 'dialog', 'aria-label': title, style: 'position:absolute;left:0;right:0;bottom:0;max-height:86%;overflow-y:auto;background:' + LEAF + ';padding:20px 23px 18px;box-sizing:border-box;box-shadow:0 -1px 0 #A6A79D,0 -12px 30px rgba(23,24,21,.22)' }, h('div', { style: 'display:flex;justify-content:space-between;align-items:flex-start;gap:16px' }, h('h2', { style: 'font:400 30px/1.06 var(--serif);letter-spacing:-1.2px;overflow-wrap:anywhere;min-width:0' }, title), btn('Close', shut, LINK + ';margin-top:-7px;flex:none')), ...kids);
    const note = (t) => h('p', { style: MONO + ';margin-top:8px' }, t), row = (...k) => h('div', { style: 'display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-top:12px' }, ...k);
    if (u.on === 'board') return this.board(u.id);
    const count = open.length ? open.length + (open.length === 1 ? ' project' : ' projects') + ' on the tables' : 'The tables are free';
    const head = h('div', { style: 'position:absolute;left:23px;top:16px;right:13px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none' },
      h('div', { style: 'background:' + PAPER + ';padding:7px 14px 9px 12px' }, h('h1', { style: 'font:400 34px/1 var(--serif);letter-spacing:-1.5px' }, 'Studio'), h('p', { style: 'margin-top:5px;font:400 12px/1.3 var(--mono);color:' + GREY }, u.wait ? 'Turning the lights on' : count)),
      u.on === 'near' ? null : btn('Archive', () => this.app.leaveTo('archive'), 'pointer-events:auto;height:44px;padding:0 13px;background:' + PAPER + ';font-size:15px'));
    const bar = h('div', { style: 'position:absolute;left:23px;right:23px;bottom:16px;height:50px;display:flex;background:' + PAPER }, ...[['New project', () => this.set({ on: 'new', name: '' })], ['Projects', () => this.set({ on: 'list' })], u.mess && ['Tidy', () => room && room.c.ordenar()]].filter(Boolean).map(([t, go], i) => btn(t, go, 'flex:1;text-align:center;font-size:15px;' + (i ? 'border-left:1px solid #CFCBBD' : ''))));
    const line = (p) => h('button', { type: 'button', key: p.id, onclick: () => this.set({ on: 'board', id: p.id }), style: 'display:flex;align-items:center;gap:14px;width:100%;min-height:62px;border-bottom:1px solid #CFCBBD;text-align:left' },
      h('svg', { width: 40, height: 22, viewBox: '0 0 40 22', 'aria-hidden': 'true', style: 'flex:none' }, [11, 29].map((x, i) => h('circle', { cx: x, cy: 11, r: 8, fill: eyes(p.eyes) > i ? INK : 'none', stroke: INK }))), h('span', { style: 'flex:1;min-width:0' }, h('span', { style: 'display:block;font:400 23px/1.1 var(--serif);letter-spacing:-.7px;overflow-wrap:anywhere' }, p.name), h('span', { style: 'font:400 12px/1.5 var(--mono);color:' + GREY }, p.done ? 'Done, ' + said(p.done) : p.began ? 'Since ' + said(p.began) : 'Not started')), h('span', { style: 'font:400 12px/1 var(--mono);color:' + GREY }, (p.items || []).length || ''));
    if (u.wait) return h(Fragment, null, head);
    if (u.flat && !u.on) return h(Fragment, null, head, h('div', { style: 'position:absolute;left:23px;right:23px;top:104px' }, note('This phone could not open the room. Your projects are still here.'), P.map(line)), bar);
    if (u.on === 'new') { const full = open.length >= TABLES, ok = (u.name || '').trim() && !full; return h(Fragment, null, head, sheet('What do you want to make?', h('input', { type: 'text', value: u.name, maxlength: 40, 'aria-label': 'Name of the project', placeholder: 'A zine of chairs', oninput: (e) => this.set({ name: e.target.value }), style: 'width:100%;height:54px;margin-top:8px;border:0;border-bottom:1.5px solid ' + INK + ';border-radius:0;background:none;padding:0;outline:none;color:' + INK + ';font:400 26px/1 var(--serif);letter-spacing:-.8px' }), note(full ? 'The tables are full. Finish one or put it away first.' : 'It gets a daruma and a table of its own. Paint one eye to begin, the other when it is done.'), row(btn('Put it on a table', () => { if (!ok) return; const nm = u.name; this.set({ on: null }); this.begin(nm, (id) => { if (!room) this.set({ on: 'board', id }); }); }, SOLID + (ok ? '' : ';opacity:.35'), { disabled: !ok })))); }
    if (u.on === 'list') return h(Fragment, null, head, sheet('Projects', P.length ? h('div', { style: 'margin-top:6px' }, open.concat(P.filter((p) => p.done)).map(line)) : note('Nothing on the tables yet. A project can be as small as five photos of the same blue.'), this.projects.some((p) => p.away) ? h('div', null, h('p', { style: MONO + ';margin-top:16px' }, 'Put away'), this.projects.filter((p) => p.away).map((p) => h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #CFCBBD' }, h('span', { style: 'font:400 20px/1.1 var(--serif)' }, p.name), btn('Bring back', () => this.project(p.id, { away: 0 }))))) : null, row(btn('New project', () => this.set({ on: 'new', name: '' })))));
    if (u.on === 'small') { const d = u.d; return h(Fragment, null, head, sheet(d.titulo, note([{ walk: 'A walk', ask: 'A leaf you answered', past: 'Something you did' }[d.from] + ', ' + said(d.cuando), d.text].filter(Boolean).join('. ')), row(d.from === 'walk' ? btn('See your walks', () => this.app.leaveTo('archive', { tab: 'walks' })) : null, d.find ? btn('See what you found', () => this.app.showFind(d.find)) : null))); }
    if (u.on === 'print') return h(Fragment, null, head, sheet(u.f.title || 'Untitled', note([u.f.p, said(u.f.at || Date.now())].filter(Boolean).join(', ')), row(btn('Open it', () => this.app.showFind(u.f.id)), btn('Hang another', () => this.set({ on: 'pick', chosen: [], forWall: true })), btn('Take down', () => { const n = u.n; this.set({ on: null }); const wall = { ...this.s.wall }; delete wall[n]; this.save({ wall }); }))));
    if (u.on === 'pick') return h(Fragment, null, head, this.picker(sheet, note, row, btn));
    if (u.on === 'near') return this.nearView(u, btn, row, note);
    return h(Fragment, null, head, bar);
  }
  nearView(u, btn, row, note) {
    const undo = btn('Wipe it', () => room.c.borrarUltimo()), top = btn('Back', () => room.c.regresar(), 'position:absolute;right:13px;top:16px;height:44px;padding:0 13px;background:' + PAPER + ';font-size:15px'), card = (title, ...kids) => h(Fragment, null, top, h('div', { class: 'up', style: 'position:absolute;left:15px;right:15px;bottom:16px;background:' + LEAF + ';padding:16px 18px 14px' }, h('h2', { style: 'font:400 30px/1.06 var(--serif);letter-spacing:-1.2px;overflow-wrap:anywhere' }, title), ...kids));
    if (u.id === 'daruma') {
      const y = new Date().getFullYear(), Y = this.s.year, me = Y[y] || {}, n = eyes(me.eyes), text = u.wish === undefined ? me.wish || '' : u.wish;
      return card('One wish for ' + y, h('input', { type: 'text', value: text, maxlength: 80, 'aria-label': 'Your wish for ' + y, placeholder: 'Write it here', oninput: (e) => this.set({ wish: e.target.value }), onchange: (e) => this.save({ year: { ...this.s.year, [y]: { ...(this.s.year[y] || {}), wish: e.target.value.trim() } } }), style: 'width:100%;height:46px;border:0;border-bottom:1px solid ' + INK + ';border-radius:0;background:none;padding:0;outline:none;color:' + INK + ';font:italic 400 20px/1 var(--serif)' }), note(n > 1 ? 'Both eyes. It came true.' : n ? 'It sees with one eye. Paint the other when it comes true.' : 'Touch an eye to paint it. The other one waits until it comes true.'), n ? row(undo) : h('div', { style: 'height:8px' }));
    }
    const p = this.projects.find((x) => x.id === u.id); if (!p) return null; const n = eyes(p.eyes);
    if (n > 1 && !p.done) return card('Is it finished?', note('Both eyes are painted. It moves up to the shelf and stays there.'), row(btn('It is done', () => { room.c.regresar(); setTimeout(() => this.project(p.id, { done: Date.now() }), 1200); }, SOLID), btn('Not yet', () => room.c.borrarUltimo())));
    return card(p.name, note(p.done ? 'Done, ' + said(p.done) + '.' : n ? 'One eye open since ' + said(p.began) + '.' : 'Touch an eye to begin.'), row(btn('Open the table', () => this.set({ on: 'board', id: p.id }), SOLID), n && !p.done ? undo : null));
  }
  picker(sheet, note, row, btn) {
    const u = this.ui, L = this.app.state.finds.filter((f) => !u.forWall || f.img).slice().reverse(), on = (id) => u.chosen.includes(id);
    return sheet(u.forWall ? 'Hang a find here' : 'Bring finds to the table', L.length ? null : note('Your finds will wait here. Capture the first one.'),
      h('div', { style: 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px' }, L.map((f) => h('button', { type: 'button', key: f.id, 'aria-pressed': on(f.id) ? 'true' : 'false', 'aria-label': f.title || f.kind, onclick: () => { if (u.forWall) { const wall = { ...this.s.wall }; Object.keys(wall).forEach((n) => { if (wall[n] === f.id) delete wall[n]; }); wall[u.n] = f.id; this.set({ on: null }); this.save({ wall, hung: this.s.hung.concat(this.s.hung.includes(f.id) ? [] : [f.id]) }); } else this.set({ chosen: on(f.id) ? u.chosen.filter((x) => x !== f.id) : u.chosen.concat([f.id]) }); }, style: 'height:124px;overflow:hidden;background:' + PAPER + ';box-shadow:' + (on(f.id) ? '0 0 0 3px ' + WINE : '0 0 0 1px #CFCBBD') }, this.face(f)))),
      u.forWall ? row(btn('Leave it empty', () => { const n = u.n; this.set({ on: null }); this.save({ wall: { ...this.s.wall, [n]: '' } }); })) : h('div', { style: 'position:sticky;bottom:-18px;background:' + LEAF + ';padding:12px 6px 18px;margin:0 -6px -18px' }, btn(u.chosen.length ? 'Add ' + u.chosen.length : 'Choose some', () => { if (!u.chosen.length) return; this.addItems(u.id, u.chosen.map((id) => ({ k: 'find', id }))); this.set({ on: 'board' }); }, SOLID + (u.chosen.length ? '' : ';opacity:.35'))));
  }
  face(f) {
    if (f.img) return h('img', { src: f.img, alt: '', draggable: false, style: 'display:block;width:100%;height:100%;object-fit:cover;pointer-events:none' });
    if (f.kind === 'note') return h('span', { style: 'display:block;padding:9px;font:400 15px/1.14 var(--serif);letter-spacing:-.4px;overflow-wrap:anywhere' }, f.text);
    return h('svg', { width: '100%', height: '100%', viewBox: '0 0 104 124', fill: 'none', stroke: INK, 'stroke-width': 1.1, 'aria-hidden': 'true' }, h('path', { d: this.app.wave(f.seed || 2.2, 200, 40, 84, 21, 10), transform: 'translate(10 10)' }));
  }

  // ---- a table: finds and words, moved with the fingers
  addItems(id, L) { this.project(id, (p) => { const n = (p.items || []).length, sc = this.scroll ? this.scroll.scrollTop : 0; return { items: (p.items || []).concat(L.map((x, i) => ({ w: x.k === 'word' ? 200 : 150, r: ((n + i) * 37 % 9) - 4, x: x.k === 'word' ? 150 + (n * 29 % 60) : 95 + ((n + i) % 2) * 165 + ((n + i) * 29 % 23), y: sc + 190 + (Math.floor((x.k === 'word' ? i : n + i) / 2) * 175) % 470 + ((n + i) * 17 % 31), ...x, key: Date.now().toString(36) + i }))) }; }); }
  board(id) {
    const p = this.projects.find((x) => x.id === id), u = this.ui; if (!p) return null; const items = p.items || [], F = this.app.state.finds, sel = items.find((x) => x.key === u.sel), A = (t, go, st) => h('button', { type: 'button', onclick: go, style: st || LINK }, t);
    const put = (key, o, last) => { const it = items.find((x) => x.key === key); this.project(id, (q) => { const L = q.items.map((x) => (x.key === key ? { ...x, ...o } : x)); if (last) { const i = L.findIndex((x) => x.key === key); L.push(L.splice(i, 1)[0]); } return { items: L }; }); return it; };
    const z = () => this.el.getBoundingClientRect().width / (this.el.clientWidth || 390), tall = Math.max(900, ...items.map((x) => x.y + 320));
    const T = this.fingers || (this.fingers = new Map());
    const down = (x) => (e) => { e.stopPropagation(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (er) { /* gone */ } T.set(e.pointerId, [e.clientX, e.clientY]); if (T.size === 1) this.g = { key: x.key, el: e.currentTarget, x: x.x, y: x.y, w: x.w, r: x.r, ax: e.clientX, ay: e.clientY, far: false }; else if (this.g) { const [a, b] = [...T.values()]; Object.assign(this.g, { two: [Math.hypot(a[0] - b[0], a[1] - b[1]), Math.atan2(b[1] - a[1], b[0] - a[0])], w0: this.g.nw || this.g.w, r0: this.g.nr ?? this.g.r }); } };
    const move = (e) => { const g = this.g; if (!g || !T.has(e.pointerId)) return; T.set(e.pointerId, [e.clientX, e.clientY]); const k = z(); if (T.size > 1 && g.two) { const [a, b] = [...T.values()]; g.nw = Math.max(70, Math.min(340, g.w0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / g.two[0])); g.nr = g.r0 + (Math.atan2(b[1] - a[1], b[0] - a[0]) - g.two[1]) * 57.3; g.far = true; } else if (!g.two) { const dx = (e.clientX - g.ax) / k, dy = (e.clientY - g.ay) / k; if (!g.far && Math.hypot(dx, dy) < 5) return; g.far = true; g.nx = Math.max(20, Math.min(370, g.x + dx)); g.ny = Math.max(70, g.y + dy); } const s = g.el.style; if (g.nx !== undefined) { s.left = g.nx + 'px'; s.top = g.ny + 'px'; } if (g.nw) s.width = g.nw + 'px'; s.transform = 'translate(-50%,-50%) rotate(' + (g.nr ?? g.r) + 'deg)'; s.zIndex = 50; };
    const up = (e) => { T.delete(e.pointerId); const g = this.g; if (!g || T.size) return; this.g = null; g.el.style.zIndex = ''; if (g.far) put(g.key, { x: g.nx ?? g.x, y: g.ny ?? g.y, w: g.nw || g.w, r: g.nr ?? g.r }, true); else this.set({ sel: u.sel === g.key ? null : g.key }); };
    const grip = (x) => ({ onpointerdown: (e) => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.parentNode.getBoundingClientRect(), c = [(r.left + r.right) / 2, (r.top + r.bottom) / 2]; this.h = { c, d: Math.hypot(e.clientX - c[0], e.clientY - c[1]), a: Math.atan2(e.clientY - c[1], e.clientX - c[0]), el: e.currentTarget.parentNode, w: x.w, r: x.r }; }, onpointermove: (e) => { const q = this.h; if (!q) return; q.nw = Math.max(70, Math.min(340, q.w * Math.hypot(e.clientX - q.c[0], e.clientY - q.c[1]) / q.d)); q.nr = q.r + (Math.atan2(e.clientY - q.c[1], e.clientX - q.c[0]) - q.a) * 57.3; q.el.style.width = q.nw + 'px'; q.el.style.transform = 'translate(-50%,-50%) rotate(' + q.nr + 'deg)'; }, onpointerup: () => { const q = this.h; this.h = null; if (q && q.nw) put(x.key, { w: q.nw, r: q.nr }); } });
    const body = (x) => { if (x.k === 'word') return h('p', { style: 'padding:' + (x.w / 26).toFixed(1) + 'px ' + (x.w / 18).toFixed(1) + 'px ' + (x.w / 20).toFixed(1) + 'px;background:' + LEAF + ';box-shadow:0 1px 1px rgba(23,24,21,.22),0 5px 8px rgba(23,24,21,.1);font:400 ' + Math.max(13, x.w / 8) + 'px/1.08 var(--serif);letter-spacing:-.03em;overflow-wrap:anywhere;color:' + (x.c || INK) }, x.t); const f = F.find((q) => q.id === x.id); if (f.img) return h('img', { src: f.img, alt: f.title || '', draggable: false, style: 'display:block;width:100%;pointer-events:none;box-shadow:0 1px 1px rgba(23,24,21,.25),0 6px 9px rgba(23,24,21,.13)' }); return h('div', { style: 'background:' + LEAF + ';box-shadow:0 0 0 1px #CFCBBD,0 6px 9px rgba(23,24,21,.1);min-height:' + x.w * .7 + 'px' }, this.face(f)); };
    return h('div', { class: 'in', style: 'position:absolute;inset:0;background:' + PAPER },
      h('div', { class: 'sc', ref: (el) => { this.scroll = el; }, onpointerdown: () => { if (u.sel) this.set({ sel: null }); }, style: 'position:absolute;inset:0;overflow-y:auto;overflow-x:hidden' }, h('div', { style: 'position:relative;height:' + tall + 'px;background:radial-gradient(circle,#CFCBBD 1px,transparent 1.3px) 11px 4px/23px 23px' },
        items.filter((x) => x.k === 'word' || F.some((f) => f.id === x.id)).map((x) => h('div', { key: x.key, role: 'button', tabindex: 0, 'aria-label': x.t || 'A find', onpointerdown: down(x), onpointermove: move, onpointerup: up, onpointercancel: up, style: 'position:absolute;left:' + x.x + 'px;top:' + x.y + 'px;width:' + x.w + 'px;transform:translate(-50%,-50%) rotate(' + x.r + 'deg);touch-action:none;cursor:grab;' + (u.sel === x.key ? 'outline:1.5px solid ' + WINE + ';outline-offset:5px;' : '') }, body(x), u.sel === x.key ? h('button', { type: 'button', 'aria-label': 'Resize and turn', ...grip(x), style: 'position:absolute;right:-27px;bottom:-27px;width:44px;height:44px;display:grid;place-items:center;touch-action:none' }, h('span', { style: 'display:block;width:18px;height:18px;border-radius:50%;background:' + WINE + ';box-shadow:0 0 0 3px ' + PAPER })) : null)))),
      h('div', { style: 'position:absolute;left:0;right:0;top:0;padding:14px 23px 10px;display:flex;justify-content:space-between;align-items:flex-start;gap:14px;background:linear-gradient(' + PAPER + ' 78%,rgba(239,237,228,0));pointer-events:none' }, h('h1', { style: 'font:400 ' + (p.name.length > 20 ? 25 : 32) + 'px/1.05 var(--serif);letter-spacing:-1.3px;overflow-wrap:anywhere;min-width:0;padding-top:5px' }, p.name), A('Room', () => { this.set({ on: null, sel: null }); if (room) { if (room.box.classList.contains('cerca')) room.c.regresar(); } }, LINK + ';pointer-events:auto;flex:none')),
      items.length ? null : h('p', { style: 'position:absolute;left:23px;top:210px;width:270px;font:italic 24px/1.2 var(--serif);letter-spacing:-.5px;pointer-events:none' }, 'An empty table. Bring the finds that belong together and see what they say.'),
      u.writing ? h('div', { class: 'up', style: 'position:absolute;left:0;right:0;bottom:0;background:' + LEAF + ';padding:16px 23px 14px;box-shadow:0 -1px 0 #A6A79D' }, h('input', { type: 'text', value: u.text || '', maxlength: 120, 'aria-label': 'Words for the table', placeholder: 'A title, a question, a word', ref: (el) => { if (el && !this.typed) { this.typed = true; el.focus(); } }, oninput: (e) => this.set({ text: e.target.value }), style: 'width:100%;height:50px;border:0;border-bottom:1.5px solid ' + INK + ';border-radius:0;background:none;padding:0;outline:none;color:' + INK + ';font:400 24px/1 var(--serif);letter-spacing:-.7px' }), h('div', { style: 'display:flex;gap:22px;align-items:center;margin-top:12px' }, A('Put it down', () => { const t = (u.text || '').trim(); this.typed = false; if (t) this.addItems(id, [{ k: 'word', t }]); this.set({ writing: false, text: '' }); }, SOLID), A('Cancel', () => { this.typed = false; this.set({ writing: false, text: '' }); })))
        : h('div', { style: 'position:absolute;left:23px;right:23px;bottom:16px;height:50px;display:flex;background:' + LEAF + ';box-shadow:0 0 0 1px #CFCBBD' }, (sel ? [sel.k === 'find' ? ['Open it', () => this.app.showFind(sel.id)] : ['Colour', () => { const C = [INK, WINE, '#173CAD']; put(sel.key, { c: C[(C.indexOf(sel.c || INK) + 1) % 3] }); }], ['Take off', () => { this.set({ sel: null }); this.project(id, (q) => ({ items: q.items.filter((x) => x.key !== sel.key) })); }]] : [['Add finds', () => this.set({ on: 'pick', chosen: [], forWall: false })], ['Add words', () => this.set({ writing: true, text: '' })], ['Put away', () => { this.set({ on: null, sel: null }); if (room && room.box.classList.contains('cerca')) room.c.regresar(); this.project(id, { away: Date.now() }); }]]).map(([t, go], i) => A(t, go, 'flex:1;text-align:center;font-size:15px;' + (i ? 'border-left:1px solid #CFCBBD' : '')))));
  }
}
