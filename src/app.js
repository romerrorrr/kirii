import { Shelf } from './shelf.js';
import { WHO, TIMES, MINUTES, CITIES, ALL_PLACES, cityAreas, hasCity, areaLabel, normalizeCity, locationMatch, recommend, planFor, today, lensNow, light as lightOf, savedPlans, legacyPlan, elapsed, upgradeWalk, createWalk, pauseWalk } from './explore.js';
import { outing, again, lightAt, routeUrl, legUrl, chart, descent } from './outing.js';
import { plate, sunAt } from './plates.js';
import { Studio } from './studio.js';
import { printer, printOne, BLANK } from './print.js';
import { PHOTOS } from './photos.js';
import { cityTiles, shadowNow, noShadow, photoFile } from './tiles.js';
import { smallSeason, moon, moonDots, sunArc, sunDay, lightNow, cityNow, hasLight } from './almanac.js';
import { seasonWord, hearNow } from './seasons.js';
import { citySeason } from './local.js';
import { KINDS, kindKey, drawerNow, placesFor, FILMS } from './guide.js';
import { readDays, hourDots, colourOf, ENOUGH } from './patterns.js';
import { FAMILIES, INITIAL_FAMILIES, cleanFamily, familyKey, familyName, labelsOf, speciesIndex, drawerBox, drawerBottom } from './species.js';

// Screens, state and gestures
export class App extends Shelf {
  constructor(p) {
    super(p);
    this.state = { v: null, deck: null, seen: {}, pages: [], ask: null, P: null, pull: 0, fall: 0, torn: -1, a: 0, blur: 0, turning: false, time: 2, rx: null, city: 'Hangzhou', area: 'all', exploreVersion: 1, position: null, locateStatus: '', draft: '', ticket: null, ticketFrom: '', walkTick: 0, sheet: null, tk: 0, saved: {}, col: 'Chairs', opening: null, dense: false, item: 'mimbre', notes: true, pet: true, say: null, kind: 'luna', ra: 0, film: 0, gr: 1, zm: 0, finds: [], things: [], walks: [], walk: null, projects: [], studio: null, kinds: {}, kind1: null, tip: false, mode: 0, sc: 0, cx: .5, cy: .5, own: null, shut: false, rec: null, loud: false, play: null, shot: null, lab: null, familyPicker: false, familyQuery: '', note: '', tab: 'time', q: null, echo: null, zo: 0, ed: 0, open: null, place: 'Shanghai', pg: 0, wi: 0, samples: true, cam: null, front: false, mic: null, warn: null, gone: false, H: 844 };
    this.live = !!p.live; if (this.live) { this.state.H = p.h || 844; Object.assign(this.state, p.saved || {}); this.state.samples = false; if (!p.saved?.exploreVersion && (!p.saved?.city || p.saved.city === 'Shanghai')) { this.state.city = 'Hangzhou'; this.state.area = 'all'; } this.state.exploreVersion = 1; this.state.city = normalizeCity(this.state.city); this.state.position = null; this.state.walk = upgradeWalk(this.state.walk); this.state.ra = -30 * this.state.film; this.away = (e) => { if (document.visibilityState !== 'visible') { this.eyeShut(); this.keepNow(); } else this.newDay(); }; }
    this.stuRef = (el) => { if (el && !this.stu) setTimeout(() => { if (el.isConnected && !this.stu) this.stu = new Studio(el, this); }); else if (!el && this.stu) { this.stu.close(); this.stu = null; } };
    this.vidRef = (el) => { this.vid = el; if (!el && this.eye) this.eyeShut(); };
    const st = this.props.start;
    if (st === 'walk' && !this.live) this.state.walk = upgradeWalk({ tk: 0, wi: 0, t: 724, ids: ['lilong', 'porton'], clue: 0, off: false });
    if (st === 'walk' && this.live && !this.state.walk) this.state.v = 'dial';
    if (st === 'print') this.state.shot = { kind: 'photo', src: 'assets/rojas.webp', img: 'assets/rojas.webp', cx: .5, cy: .5, tags: [], title: '' };
    if (st === 'capture') { this.state.film = 3; this.state.ra = -3 * 30; }
    this.vcRef = (el) => { this.vc = el; this.ck = null; }; this.reRef = (el) => { this.re = el; this.tk = null; this.ti = 0; };
    this.vfRef = (el) => { this.vf = el; }; this.frRef = (el) => { this.frEl = el; }; this.petsRef = (el) => { this.petsEl = el; }; this.roadRef = (el) => { this.roadEl = el; };
    this.petRef = (el) => { this.petEl = el; if (this.pt) this.petDraw(); };
    this.scRef = (el) => { this.sc = el; };
    this.cineRef = (el) => { this.cineEl = el; if (el) { el.muted = true; el.loop = true; el.play().catch(() => {}); } };
  }
  componentDidMount() {
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (this.live) { document.addEventListener('visibilitychange', this.away); this.props.keep.sized = (h) => { if (h !== this.state.H) this.setState({ H: h }); }; }
    this.newDay(); this.petInit(); this.civ = setInterval(() => this.camStep(), 30);
    if (this.props.start === 'print' || (this.state.shot && !this.state.shot.film)) { const go = () => { if (!this.ci || !this.ci.im) { this.camLoad('assets/rojas.webp'); this.ptm = setTimeout(go, 80); return; } const c = document.createElement('canvas'); this.state.cx = .5; this.state.cy = .5; if (this.state.shot && this.camFilm(c, 4, 688, 660, 2, 0)) this.setState({ shot: { ...this.state.shot, img: c.toDataURL('image/png'), film: 'Ink' } }); }; go(); }
    this.iv = setInterval(() => { const w = this.state.walk; if (w && !w.off && this.view() === 'walk') this.setState({ walkTick: elapsed(w) }); }, 1000);
  }
  componentWillUnmount() { document.removeEventListener('input', this.petTyping); if (this.live) { document.removeEventListener('visibilitychange', this.away); this.eyeShut(); } clearInterval(this.iv); clearInterval(this.civ); clearTimeout(this.ptm); clearInterval(this.ri); this.hush(); cancelAnimationFrame(this.petRaf); cancelAnimationFrame(this.raf); clearTimeout(this.to); clearTimeout(this.ts); clearTimeout(this.ts2); }
  // ink trace for sounds: one pen line, wrapped over several rows
  wave(seed, n, per, w, gap, amp) {
    const A = Array.isArray(seed) ? (i) => (seed[Math.min(seed.length - 1, Math.floor(i * seed.length / n))] || 0) * (i % 2 ? 1 : -1) * .95 + (i % 2 ? .03 : -.03) : (i) => Math.pow(Math.abs(Math.sin(i * .37 + seed)) * .5 + Math.abs(Math.sin(i * .083 + seed * 2)) * .6, 2) * (i % 2 ? 1 : -1) * (.55 + .45 * Math.abs(Math.sin(i * 2.4 + seed)));
    let d = ''; for (let i = 0; i < n; i++) { const c = i % per, r = Math.floor(i / per); d += (c ? 'L' : 'M') + (c / (per - 1) * w).toFixed(1) + ' ' + (gap * (r + .5) + A(i) * amp).toFixed(1); } return d || 'M0 0';
  }
  hush() { if (this.tape) { this.tape.pause(); this.tape = null; } if (this.au) { try { this.au.close(); } catch (e) { /* closed */ } this.au = null; } clearInterval(this.pi); }
  // a soft synthetic murmur stands in for the recorded sample
  listen(id, sec) {
    this.hush(); if (this.state.play && this.state.play.id === id) { this.setState({ play: null }); return; }
    const own = this.state.finds.find((f) => f.id === id);
    if (own && own.audio) { const a = this.tape = new Audio(own.audio); a.onended = () => { if (this.tape === a) { this.hush(); this.setState({ play: null }); } }; a.play().catch(() => { this.hush(); this.setState({ play: null }); }); this.setState({ play: { id, k: 0 } }); this.petEvent('listen'); this.pi = setInterval(() => this.setState({ play: { id, k: Math.min(1, a.currentTime / sec) } }), 90); return; }
    try { const C = window.AudioContext || window.webkitAudioContext, a = this.au = new C(), b = a.createBuffer(1, a.sampleRate * 3, a.sampleRate), x = b.getChannelData(0); let l = 0; for (let i = 0; i < x.length; i++) { l = (l + .03 * (Math.random() * 2 - 1)) / 1.03; x[i] = l * 2.6; } const n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), o = a.createOscillator(), og = a.createGain(); n.buffer = b; n.loop = true; f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(0, a.currentTime); g.gain.linearRampToValueAtTime(.3, a.currentTime + .6); o.frequency.value = .35; og.gain.value = .12; o.connect(og); og.connect(g.gain); n.connect(f); f.connect(g); g.connect(a.destination); n.start(); o.start(); } catch (e) { /* silent */ }
    const t0 = performance.now(); this.setState({ play: { id, k: 0 } }); this.petEvent('listen');
    this.pi = setInterval(() => { const k = (performance.now() - t0) / 1000 / sec; if (k >= 1) { this.hush(); this.setState({ play: null }); } else this.setState({ play: { id, k } }); }, 90);
  }
  // keep exactly what the window showed; if the browser refuses to cut the original, the whole photo is kept
  crop(src) {
    const c = document.createElement('canvas'), s = this.state, on = this.eyeOn(); try {
      if (s.film) { if (this.camFilm(c, s.film, 1032, 990, 3, performance.now() / 1000)) return s.film === 1 || s.film === 4 ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .9); }
      else { const im = on ? this.vid : this.vf, W = 344, H = 330, z = this.near(), w = im.videoWidth || im.naturalWidth, h = im.videoHeight || im.naturalHeight, k = Math.max(W / w, H / h), o = Math.max(688, Math.min(1376, Math.round(W / z / k))); c.width = o; c.height = Math.round(o * H / W); const g = c.getContext('2d'); if (on && s.front) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(im, (s.cx * W * (1 - 1 / z) - (W - w * k) * s.cx) / k, (s.cy * H * (1 - 1 / z) - (H - h * k) * s.cy) / k, W / z / k, H / z / k, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .9); }
    } catch (e) { /* not readable */ } return src;
  }
  // ---- what kind of day it is, told differently on each screen ---------------
  almanac(v, now, visit) {
    if (!this.live || v !== 'today') return { alm: false }; const city = this.state.city, key = city + Math.floor(now / 6e4);
    if (this.almKey !== key) {
      const a = sunArc(city, now, 344, 96), sh = shadowNow(city, now), left = (x) => Math.max(0, Math.min(290, x - 18)), lab = 'position:absolute;top:100px;font:400 12px/1.3 var(--mono);color:#55564E;left:';
      this.almKey = key; this.tiles = cityTiles(city, now);
      this.almMade = { alm: true, almT: city + ' today', hasSun: !!a, ...(a ? { sunN: a.night || 'M-9 -9', sunD: a.day || 'M-9 -9', sunG: a.gold || 'M-9 -9', sunP: 'M' + a.x.toFixed(1) + ' ' + Math.min(a.y, 84).toFixed(1) + 'h0', rise: a.d.hour.rise, sset: a.d.hour.golden + ' gold, ' + a.d.hour.set + ' set', riseS: lab + left(a.riseX) + 'px', setS: lab + Math.min(196, left(a.setX) - 60) + 'px', sunAria: 'Sunrise ' + a.d.hour.rise + ', golden light from ' + a.d.hour.golden + ', sunset ' + a.d.hour.set } : {}), noSun: sh ? '' : noShadow(city, now), shade: !!sh, ...(sh ? { shB: sh.body, shC: sh.cast, shT: 'Your shadow is ' + sh.m + ' m long', shS: 'margin-top:4px;font:400 13px/1.4 var(--mono);color:#55564E;text-align:' + (sh.left ? 'left' : 'right') } : {}) };
    }
    return { ...this.almMade, almL: this.tiles.map((t) => this.tile(t, visit)) };
  }
  /** One picture of the day: a print, a colour, the sky, or big type when there is no picture. */
  tile(t, visit) {
    const w = t.wide ? 344 : 168, h = t.wide ? 204 : 176, img = this.tilePic(t, t.wide), flat = t.hex || (t.night ? '#171815' : t.tone || (img === null ? '#DAD6C8' : '#E4E1D6')), big = !img && !t.night && t.big || '';
    return { id: t.id, k: t.k, v: t.v, go: t.place ? () => visit(t.place) : () => this.setState({ sheet: 'tile', tileId: t.id }), img: img || '', big, sky: !!t.night, A: t.A || 'M-9 -9', B: t.B || 'M-9 -9', rain: !!t.rain,
      s: 'display:block;text-align:left;width:' + w + 'px', box: 'position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;width:' + w + 'px;height:' + h + 'px;background:' + flat, pic: 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover',
      bigS: 'font:400 ' + (big.length > 3 ? 40 : big.length > 2 ? 48 : 64) + 'px/1 var(--serif);letter-spacing:-1px;color:' + (t.pale || (t.tone === '#761D29' ? '#F6F4EC' : '#171815')), skyBox: t.wide ? '-62 -40 220 130' : '-22 -22 140 140', vS: 'display:block;margin-top:1px;font:400 ' + (t.wide ? 26 : 21) + 'px/1.12 var(--serif);letter-spacing:-.6px;text-wrap:balance' };
  }
  tilePic(t, wide) {
    if (t.pic) return this.printed(t.pic.id, photoFile(t.pic.id), t.pic.lens, wide ? 430 : 260, wide ? 255 : 272);
    if (!t.art || !t.art.draw) return null; const K = this.tileArt || (this.tileArt = new Map()), id = t.id + new Date(this.now ? this.now() : Date.now()).getMonth(); if (!K.has(id)) { if (K.size > 8) K.clear(); try { K.set(id, plate({ ...t.art, plain: true, month: new Date().getMonth() + 1 })); } catch (e) { K.set(id, null); } } return K.get(id);
  }
  get printed() { return this.press_ || (this.press_ = printer(() => { clearTimeout(this.inkT); this.inkT = setTimeout(() => this.setState({ ink: (this.state.ink || 0) + 1 }), 30); })); }
  /** The story behind a picture, and the way to go and look for it. */
  tileSheet(s) {
    const t = s.sheet === 'tile' && (this.tiles || []).find((x) => x.id === s.tileId); if (!t) return { sTile: false }; const img = this.tilePic(t, t.wide), ph = t.pic && PHOTOS[t.pic.id];
    return { sTile: true, tiK: t.k, tiV: t.v, tiSay: t.say, tiAsk: t.ask, tiImg: img || '', tiFlat: !img && !t.night, tiFlatS: 'display:flex;align-items:center;justify-content:center;height:150px;margin:-24px -23px 20px;background:' + (t.hex || t.tone || '#DAD6C8') + ';color:' + (t.pale || (t.tone === '#761D29' ? '#F6F4EC' : '#171815')) + ';font:400 76px/1 var(--serif)', tiBig: t.big || '', tiBy: ph ? 'Photograph: ' + ph[0] + ', ' + ph[1] : '', tiUrl: ph ? ph[2] : '',
      tiGo: () => { const dk = this.dayDeck(); this.setState({ sheet: null, mode: 0, ask: { t: t.full, id: null, D: dk.D, hue: t.hue || null } }); this.goTo('capture'); } };
  }
  // the light in the camera, and the film it suits: a tap turns the wheel to it
  lightLine(v, now, rec) {
    if (this.live && v === 'capture' && this.state.mode > 1) {
      if (this.state.mode === 2) return { hasLit: true, lit: 'Listen for ' + hearNow(this.state.city, now), litAria: 'What to listen for at this hour', litGo: () => {} };
      const w = seasonWord(now, this.state.city); return { hasLit: true, lit: (w.jp ? w.jp + ', ' : '') + w.en, litAria: 'Word of the season: ' + (w.ro ? w.ro + ', ' : '') + w.en + '. Put it in the note', litGo: () => { const t = this.state.note || '', x = w.en.charAt(0).toUpperCase() + w.en.slice(1); if (!t.includes(x)) this.setState({ note: t ? t.replace(/\s*$/, '\n') + x : x + '. ' }); } };
    }
    const l = this.live && v === 'capture' ? lightNow(this.state.city, now) : null; if (!l) return { hasLit: false }; const N = ['Clear', 'Pixel', 'Ascii', 'Cloud', 'Ink', 'Thread', 'Fog', 'Riso', 'Contour', 'Stitch', 'Glass', 'Melt'], to = l.films[this.state.film === l.films[0] ? 1 : 0];
    return { hasLit: true, lit: l.t, tipC: 'Right now: ' + l.say.charAt(0).toLowerCase() + l.say.slice(1), litAria: l.t + '. Try ' + N[to], litGo: () => { if (rec) return; this.click(1900, .2); const from = this.state.ra; let end = -30 * to; while (end - from > 180) end -= 360; while (from - end > 180) end += 360; this.petEvent('film', to); this.ease(520, (x) => this.setState({ ra: from + (end - from) * x }), () => this.setState({ film: to, tip: true })); } };
  }
  // six kinds for every drawer, filled with your own finds
  fieldGuide(v, fam, list, IT, top, now, { go, visit, openItem, dk }) {
    const K = this.live && v === 'col' ? KINDS[fam] : null; if (!K) return { set: false }; const s = this.state, mine = s.kinds || {}, has = (n) => { const id = mine[kindKey(fam, n)]; return id && IT[id] && IT[id].img ? id : null; }, q = K.kinds.find((x) => x.n === s.kind1), id = q && has(q.n), nw = drawerNow(fam, s.city, now), near = placesFor(fam, s.city, now), n = K.kinds.filter((x) => has(x.n)).length;
    const put = (to) => { const o = { ...mine }, key = kindKey(fam, q.n); if (to) o[key] = to; else delete o[key]; this.setState({ kinds: o }); if (to) this.petEvent('kept'); };
    return { set: true, setAt: 'position:absolute;left:23px;width:344px;top:' + top + 'px', setN: n === 6 ? 'all six' : n + ' of 6', kinds: K.kinds.map((x, i) => { const at = has(x.n), on = s.kind1 === x.n; return { i: i + 1, n: x.n, img: at && IT[at].img, none: !at, on: on ? 'true' : 'false', aria: x.n + (at ? ', found' : ', not found yet'), go: () => this.setState({ kind1: on ? null : x.n }), box: 'position:relative;display:block;width:108px;height:108px;overflow:hidden;' + (on ? 'box-shadow:0 0 0 2px #EFEDE4,0 0 0 4px #761D29' : '') }; }),
      kindOn: !!q, kindT: q && q.n, kindHow: q && q.how, kindAsk: !!q && !id && list.length > 0, kindMine: list.slice().reverse().map((x) => ({ img: IT[x].img, aria: IT[x].t, go: () => put(x) })), kindOpen: !!id, kindFree: !!q && !id, kindSee: () => openItem(id)(), kindOff: () => put(null), kindSeek: () => { this.setState({ mode: 0, ask: { t: 'Still looking for: ' + q.n.toLowerCase(), id: null, kind: kindKey(fam, q.n), D: dk.D } }); go('capture')(); },
      nowLine: nw && nw.line, hasNear: near.length > 0, nearCity: s.city, nearL: near.map((p) => ({ n: p.name, k: today(planFor(p, p.home, 2), now).tag, go: () => visit(p) })) };
  }
  // the season of the place where that day was spent, when it is known
  seasonAt(g, noon) { const f = this.state.finds.find((x) => x.d === g.d && (x.city || x.walkCity || CITIES.includes(x.p))), c = f ? f.city || f.walkCity || f.p : this.state.city, z = citySeason(c, noon); return z ? z.name : smallSeason(noon).en; }
  // the sky of a day that is already in the archive
  daySky(d, g, v) { if (!this.live || v !== 'archive' || !g.l.length) return {}; const noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 21).getTime(), K = this.skies || (this.skies = new Map()); if (!K.has(g.d)) { const [mA, mB] = moonDots(moon(noon).age); K.set(g.d, { sky: true, mA, mB, ko: this.seasonAt(g, noon) }); } return { ...K.get(g.d), skyS: 'position:absolute;left:22px;width:146px;top:' + (g.y + 186) + 'px' }; }
  // everything you kept, read as one thing
  patterns(v, IT, MEM, now, { go, openEcho, dk }) {
    const s = this.state; if (!this.live || v !== 'archive' || s.tab !== 'patterns' || s.q !== null) return { aPatterns: false }; const R = readDays(s.finds, s.walks, s.city, now), miss = ENOUGH - R.n, pics = s.finds.filter((f) => f.img).slice(-63), C = this.tonesFor(pics);
    const px = (h) => h / 24 * 344, most = R.what.length ? R.what[0][1] : 1, size = pics.length <= 10 ? 344 / Math.max(5, pics.length) : pics.length <= 27 ? 344 / 9 : 344 / 12;
    return { aPatterns: true, patFew: !R.enough, patOk: R.enough, patWait: miss === 1 ? 'One more find and your days start to say something.' : 'Keep ' + miss + ' more finds and your days start to say something.', patWhen: R.when, patDots: hourDots(R.hours), patDay: R.band ? 'position:absolute;top:0;height:96px;background:#F6F4EC;left:' + px(R.band.rise) + 'px;width:' + px(R.band.set - R.band.rise) + 'px' : 'display:none', patGold: R.band ? 'position:absolute;top:0;height:96px;background:#C3CE79;left:' + px(R.band.golden) + 'px;width:' + Math.max(4, px(R.band.set - R.band.golden)) + 'px' : 'display:none',
      patCol: pics.map((f) => ({ aria: 'Open ' + (f.title || 'a find'), go: openEcho(f.id), s: 'display:block;width:' + size.toFixed(2) + 'px;height:' + Math.round(size) + 'px;transition:background .5s;background:' + (C.get(f.id) ? 'rgb(' + C.get(f.id).join(',') + ')' : '#DAD6C8') })),
      patHas: R.what.length > 0, patWhat: R.what.map(([n, c]) => ({ n, c, d: Array.from({ length: Math.max(1, Math.round(c / Math.max(18, most) * 18)) }, (_, i) => 'M' + (5 + i * 10) + ' 5h0').join(''), go: () => { this.setState({ col: familyName(n, Object.keys(MEM)) || n, dense: false }); go('col')(); } })),
      patGap: R.gaps.length > 0, gaps: R.gaps.map((g) => ({ t: g.t, go: g.go, act: () => { if (g.walk) return go('dial')(); this.setState({ mode: g.mode, ...(g.ask ? { ask: { t: g.ask, id: null, D: dk.D } } : {}) }); go('capture')(); } })) };
  }
  // the Studio borrows the city plates, and can hand over to any other screen
  cityPlates(n) { const K = this.hung || (this.hung = new Map()), c = this.state.city; if (!K.has(c)) { const L = ALL_PLACES.filter((p) => p.city === c && p.draw), step = Math.max(1, Math.floor(L.length / n)); K.set(c, L.filter((p, i) => i % step === 0).slice(0, n).map((p) => { try { return { id: p.id, name: p.name, src: PHOTOS[p.id] ? printOne(photoFile(p.id), p.draw[0], p.id).catch(() => plate(p)) : plate(p) }; } catch (e) { return null; } }).filter(Boolean)); } return K.get(c); }
  leaveTo(v, o) { this.goTo(v); if (o) this.setState(o); }
  showFind(id) { this.goTo('archive'); this.from = [150, 300, 90, 110]; this.setState({ tab: 'time', echo: id, zo: 1, ed: 0 }); }
  view() { return this.state.v || this.props.start || 'today'; }
  ease(ms, step, done) {
    cancelAnimationFrame(this.raf);
    if (this.calm && this.calm.matches) { step(1); done && done(); return; }
    const t0 = performance.now(), go = (t) => { const k = Math.min(1, (t - t0) / ms); step(1 - Math.pow(1 - k, 3)); if (k < 1) this.raf = requestAnimationFrame(go); else done && done(); };
    this.raf = requestAnimationFrame(go);
  }
  fold(P) {
    const W = 344, H = 502, C = [W, H], M = [(P[0] + W) / 2, (P[1] + H) / 2], n = [W - P[0], H - P[1]], L = Math.hypot(n[0], n[1]) || 1, u = [n[0] / L, n[1] / L];
    const s = (q) => (q[0] - M[0]) * u[0] + (q[1] - M[1]) * u[1];
    const cut = (keep) => { const R = [[0, 0], [W, 0], [W, H], [0, H]], o = []; R.forEach((a, i) => { const b = R[(i + 1) % 4], x = s(a) * keep, y = s(b) * keep; if (x >= 0) o.push(a); if (x * y < 0) { const t = x / (x - y); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return o; };
    const poly = (l, d) => 'polygon(' + l.map((q) => (q[0] + d).toFixed(1) + 'px ' + (q[1] + d).toFixed(1) + 'px').join(',') + ')';
    const back = cut(1).map((q) => { const d = 2 * s(q); return [q[0] - u[0] * d, q[1] - u[1] * d]; });
    const ang = Math.atan2(u[1], u[0]) * 180 / Math.PI + 90, at = 50 + ((M[0] - W / 2) * u[0] + (M[1] - H / 2) * u[1]) / (Math.abs(1144 * u[0]) + Math.abs(1302 * u[1])) * 100, px = (v) => (at - v / (Math.abs(1144 * u[0]) + Math.abs(1302 * u[1])) * 100).toFixed(2) + '%';
    return { front: poly(cut(-1), 0), flap: poly(back, 400), bg: 'linear-gradient(' + ang.toFixed(1) + 'deg,#F3F0E6 ' + px(L / 2) + ',#FBFAF4 ' + px(L / 2 * .55) + ',#DAD6C8 ' + px(L / 2 * .16) + ',#C4BFAF ' + px(0) + ')' };
  }
  renderVals() {
    const s = this.state, v = this.view(), set = (o) => this.setState(o), self = this, live = this.live;
    // what the window of this phone leaves for each screen: fixed ones shrink a little, the rest just scroll
    const fixed = ['dial', 'tickets', 'walk', 'capture', 'print', 'pets'].includes(v), fit = fixed ? Math.min(1, (s.H - 72) / 772) : 1, VH = this.VH = s.H / fit, bleed = (390 / fit - 390) / 2, less = Math.max(0, 844 - VH);
    const two = (n) => String(n).padStart(2, '0'), now = live ? new Date() : new Date(2027, 0, 2), DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const stamp = (d) => two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear(), TD = stamp(now), day = (t) => { const a = t.split('.').map(Number); return new Date(a[2], a[1] - 1, a[0]); }, brief = (t) => { const d = day(t); return d.getDate() + ' ' + MON[d.getMonth()].slice(0, 3); };
    const go = (to) => () => { clearTimeout(this.to); this.hush(); clearInterval(this.ri); this.dropRec(); set({ v: to, loud: false, sheet: null, opening: null, say: null, play: null, rec: null, echo: null, q: null, lab: null, familyPicker: false, familyQuery: '', kind1: null, tip: false }); this.sy = 0; this.look = null; this.petNow = ''; this.perch = null; this.hid = false; Object.assign(this.pt, { sit: 0, sink: to === 'col' ? 90 : 0, h: 0, x: to === 'species' || to === 'print' ? 250 : to === 'tickets' || to === 'capture' ? 318 : to === 'walk' ? 190 : to === 'archive' ? 300 : 110, free: null }); if (!this.calm.matches) this.petLife(); else setTimeout(() => this.petDraw(), 60); };
    this.goTo = (to) => go(to)();
    const placeById = (id) => ALL_PLACES.find((p) => p.id === id), clockNowMs = now.getTime();
    const k = (e) => { const r = e.currentTarget.closest('[data-root]').getBoundingClientRect(); return { z: r.width / 390, l: r.left, t: r.top }; };
    const grab = (e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { /* no capture */ } };
    const IT = {
      mimbre: { tm: '14:10', t: 'Chairs waiting', p: 'Belgium', d: '01.01.2027', n: 'The weave is coming loose at the top, as if someone kept picking at it.', img: 'assets/mimbre.webp', f: [['Material', 'Woven cane, metal'], ['Form', 'Armchair'], ['Colour', 'Straw, black']], m: [[246, 124, 60, 34, 'loose ends'], [144, 352, 196, 384, 'thin legs']] },
      rojas: { tm: '16:25', t: 'A seat in the park', p: 'Toronto', d: '01.01.2027', n: 'Two of them, facing the same way.', img: 'assets/rojas.webp', f: [['Material', 'Painted wood'], ['Form', 'Adirondack'], ['Colour', 'Red']], m: [[214, 130, 40, 48, 'fanned slats'], [120, 236, 30, 360, 'wide arm']] },
      mesa: { tm: '17:42', t: 'Room for a conversation', p: 'No place recorded', d: '31.12.2026', n: 'The chairs turn towards the light.', img: 'assets/r2_i06e.webp', f: [['Form', 'Café table and wooden chairs'], ['Light', 'Window light']], m: [] },
      terraza: { tm: '14:02', t: 'Round table, open air', p: 'Belgium', d: '01.01.2027', n: 'Same terrace as the woven chairs.', img: 'assets/terraza.webp', f: [['Form', 'Round'], ['Setting', 'Terrace']], m: [[116, 120, 40, 40, 'an ashtray']] },
      porton: { tm: '18:20', t: 'An alley, folded in time', p: 'Shanghai', d: '30.12.2026', n: 'Ordinary passages can carry so much history.', img: 'assets/porton.webp', f: [['Form', 'Barred gate'], ['Setting', 'Alley']], m: [[262, 200, 120, 60, 'left open']] },
      lilong: { tm: '11:36', t: 'An opening between houses', p: 'Shanghai', d: '30.12.2026', n: 'A quiet moment between buildings.', img: 'assets/lilong.webp', f: [['Material', 'Brick'], ['Setting', 'Lane']], m: [[250, 150, 110, 44, 'red brick']] },
      taza: { tm: '08:15', t: 'The morning cup', p: 'No place recorded', d: '31.12.2026', n: 'The cup is empty. The camera is ready.', img: 'assets/r2_i11b.webp', f: [['Colour', 'White ceramic'], ['Surface', 'Wood']], m: [] }
    };
    s.finds.forEach((f) => { IT[f.id] = { t: f.title || { photo: 'Untitled', frame: 'A video', sound: 'A sound', note: 'A note' }[f.kind], tm: f.tm, p: f.p, d: f.d || TD, seed: f.seed, sec: f.sec, n: f.text || '', img: f.img, kind: f.kind, track: f.track, src: f.src, reel: f.reel, video: f.video, z: f.z, f: [['Kept', (!f.d || f.d === TD ? 'Today' : brief(f.d)) + ', ' + f.tm]].concat(f.film && f.film !== 'Clear' ? [['Film', f.film]] : []).concat(f.walk ? [['Found on', f.walk]].concat(f.walkCity?[['City',f.walkCity]]:[]).concat(f.walkPlace?[['Place',f.walkPlace]]:[]) : []).concat(f.ask ? [['Today asked', f.ask]] : []).concat(Object.keys(s.kinds || {}).filter((q) => s.kinds[q] === f.id).map((q) => ['Kind', q.split('/')[1]])), m: [] }; });
    const samples = { Chairs: ['mimbre', 'rojas', 'mesa'], Tables: ['mesa', 'terraza'], Doorways: ['porton', 'lilong'], Windows: ['lilong'], Cups: ['taza'] };
    const SM = ['mimbre', 'rojas', 'mesa', 'terraza', 'porton', 'lilong', 'taza'], ok = (id) => s.samples || !SM.includes(id);
    const MEM = speciesIndex(s.finds, s.samples ? samples : {}), families = Object.keys(MEM);
    this.counts = {}; Object.keys(MEM).forEach((c) => { this.counts[c] = MEM[c].length; });
    const line = 'text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;';

    // Today
    const REST = [306, 470], dk = this.dayDeck(), cur = dk.n, page = dk.L[cur], deckTo = (n, L) => ({ deck: { ...dk, L: L || dk.L, n } }), isKept = (L) => !!L && s.pages.some((p) => p.id === L.id);
    const putBack = (L) => {
      if (!L) return;
      clearTimeout(this.ts);
      const M = dk.L.slice(), i = M.findIndex((x) => x.id === L.id);
      const n = Math.min(cur - (i >= 0 && i < cur ? 1 : 0), M.length - (i >= 0 ? 1 : 0));
      const x = i >= 0 ? M.splice(i, 1)[0] : L;
      M.splice(Math.max(0, n), 0, x);
      set({ ...deckTo(Math.max(0, n), M), torn: -1, P: null, pull: 0, fall: 0 });
    };
    const restoreAll = () => { clearTimeout(this.ts); set({ ...deckTo(0, this.visualOpening(dk.L, dk.D, 0, s.finds)), torn: -1, P: null, pull: 0, fall: 0 }); };
    const keepPage = (L) => { if (!L) return; if (isKept(L)) set({ pages: s.pages.filter((p) => p.id !== L.id) }); else { set({ pages: [L].concat(s.pages) }); this.petEvent('kept'); } };
    const spring = (from) => this.ease(260, (q) => set({ P: [from[0] + (REST[0] - from[0]) * q, from[1] + (REST[1] - from[1]) * q] }), () => set({ P: null }));
    const tear = (from, pull) => {
      const f = from || REST; setTimeout(() => this.petEvent('torn'), 260);
      if (pull) this.ease(380, (q) => set({ fall: q, pull: pull }), () => set({ fall: 0, pull: 0, P: null, torn: cur, ...deckTo(cur + 1) }));
      else this.ease(460, (q) => set({ P: [f[0] + (-250 - f[0]) * q, f[1] + (40 - f[1]) * q], fall: Math.max(0, (q - .55) / .45) }), () => set({ P: null, fall: 0, torn: cur, ...deckTo(cur + 1) }));
    };
    const F = this.fold(s.P || REST);
    const leaf = (L, top) => ({ ...this.face(L, IT),
      wrap: 'position:absolute;left:23px;top:112px;width:344px;height:502px;z-index:' + (top ? 2 : 1) + ';touch-action:none;cursor:' + (top ? 'grab' : 'default') + ';' + (top ? 'transform-origin:20% 0;transform:translateY(' + (s.pull * .55 + s.fall * 760) + 'px) rotate(' + (-s.pull * .018 - s.fall * 9) + 'deg);filter:drop-shadow(0 1px 1px rgba(23,24,21,.22)) drop-shadow(0 ' + (s.P || s.pull ? 14 : 5) + 'px ' + (s.P || s.pull ? 16 : 9) + 'px rgba(23,24,21,.13));' : ''),
      page: 'position:absolute;inset:0;overflow:hidden;' + (top ? 'clip-path:' + F.front : ''),
      flap: top ? 'position:absolute;left:-400px;top:-400px;width:1144px;height:1302px;pointer-events:none;clip-path:' + F.flap + ';background:' + F.bg : 'display:none',
      down: (e) => { if (!top || s.fall) return; grab(e); const q = k(e), x = (e.clientX - q.l) / q.z - 23; const r = e.currentTarget.getBoundingClientRect(), y = (e.clientY - r.top) / q.z; self.g = { x: e.clientX, y: e.clientY, z: q.z, corner: x > 210 && y > 340, s: self.sc ? self.sc.scrollTop : 0 }; },
      move: (e) => {
        const g = self.g; if (!g) return; const dx = (e.clientX - g.x) / g.z, dy = (e.clientY - g.y) / g.z;
        if (Math.hypot(dx, dy) < 4) return;
        if (g.corner) self.petEvent('peel'); if (g.corner) set({ P: [Math.min(340, REST[0] + dx), Math.max(-300, Math.min(498, REST[1] + dy))] });
        else if (dy > 0) set({ pull: dy }); else if (self.sc) { self.sc.scrollTop = g.s - dy; if (s.pull) set({ pull: 0 }); }
      },
      up: () => {
        const g = self.g; self.g = null; if (!g) return; if (self.petNow === 'peel') self.petNow = ''; const z = self.state;
        if (z.P) { Math.hypot(z.P[0] - 344, z.P[1] - 502) > 210 ? tear(z.P) : spring(z.P); }
        else if (z.pull > 120) tear(null, z.pull);
        else if (z.pull) { const a = z.pull; self.ease(220, (q) => set({ pull: a * (1 - q) })); }
      }
    });

    // Explore
    const VIEW = Array.from({ length: 7 }, (_, i) => 'assets/q_view' + (i + 1) + '.png');
    const ST = 360 / 7, pos = -s.a / ST, wi = ((Math.round(pos) % 7) + 7) % 7;
    const rx = s.rx === null ? -s.time * 100 : s.rx;
    const snap = (to) => { if (s.say) set({ say: null }); const from = this.state.a; this.ease(240, (q) => set({ a: from + (to - from) * q, blur: 0 }), () => { set({ turning: false, wi: ((Math.round(-to / ST) % 7) + 7) % 7 }); this.petEvent('still'); }); };
    const ang = (e) => { const r = e.currentTarget.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
    const position = s.position && Date.now() - s.position.at < 900000 ? s.position : null;
    const TINT = ['#761D29','#173CAD','#C3CE79','#171815'];
    // two tickets side by side never share a colour
    const plans = recommend({city:s.city, area:s.area, wi, time:Math.min(4, s.time), position, history:s.walks}).reduce((L,p,i) => { const no = [L[i-1]?.c, p.draw && { 3: '#173CAD', 5: '#C3CE79' }[p.wi]]; return L.concat({...p, c: no.includes(p.c) ? TINT.find((c) => !no.includes(c) && c !== p.c && c !== L[i-2]?.c) || TINT.find((c) => !no.includes(c)) : p.c}); }, []);
    const saved = savedPlans(s.saved,wi,Math.min(4, s.time));
    const rememberTicket = (plan, key) => {
      const next = {...this.state.saved};
      if (next[key]) delete next[key]; else { next[key] = plan; this.petEvent('save'); }
      set({saved:next});
    };
    // drawn once a day, and only when a ticket is on screen
    const drawing = (t) => { if (!['tickets','place','day'].includes(v)) return ''; if (PHOTOS[t.id]) return this.printed(t.id, photoFile(t.id), Number.isInteger(t.wi) ? t.wi : t.draw[0]); const K = this.plates || (this.plates = new Map()), id = t.id + TD; if (!K.has(id)) { if (K.size > 24) K.delete(K.keys().next().value); try { K.set(id, plate({...t, month: today(t).month})); } catch (e) { return ''; } } return K.get(id); };
    const byLine = (t) => { const p = PHOTOS[t.id]; return { drawn: !!t.draw && t.real && !p, photo: !!p, by: p ? p[0] : '', lic: p ? p[1] : '', byUrl: p ? p[2] : '' }; };
    const present = (t, key=t.planId, origin='tickets') => {
      const live = today(t); t = {...t, draw: t.draw || (ALL_PLACES.find((p) => p.id === t.id) || {}).draw, tag: live.tag, facts: live.facts, hasFacts: live.facts.length > 0, img: (t.draw ? drawing(t) : t.img) || BLANK, ...byLine(t)};
      const on = !!s.saved[key], green = t.c === '#C3CE79', ink = green ? '#171815' : '#F6F4EC';
      const cut = 'polygon(0 0,100% 0,100% 84%,0 100%)';
      return {...t,key,ink, saved:on, on:on?'true':'false', saveText:on?'Ticket saved':'Save ticket', aria:'View '+t.name, look:t.real ? 'View place' : 'See the walk',
        save:()=>rememberTicket(t,key), open:()=>set({ticket:{plan:t,key},ticketFrom:origin,v:'place'}),
        shell:'flex:none;scroll-snap-align:center;width:322px;height:588px;filter:drop-shadow(0 1px 1px rgba(23,24,21,.25)) drop-shadow(0 8px 12px rgba(23,24,21,.14))',
        style:'position:relative;width:322px;height:588px;background:linear-gradient('+t.c+' 446px,#F6F4EC 446px);color:'+ink+';-webkit-mask:radial-gradient(circle at 0 446px,transparent 9px,#000 9.5px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 446px,transparent 9px,#000 9.5px) 100% 0/51% 100% no-repeat;mask:radial-gradient(circle at 0 446px,transparent 9px,#000 9.5px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% 446px,transparent 9px,#000 9.5px) 100% 0/51% 100% no-repeat',
        pic:'position:absolute;left:0;top:44px;width:322px;height:308px;object-fit:cover;clip-path:'+cut,
        back:'position:absolute;left:0;top:44px;width:322px;height:308px;clip-path:polygon(0 88%,100% 72%,100% 78%,0 94%);background:'+(green?'#173CAD':'#C3CE79'),
        titleStyle:'position:absolute;left:18px;right:18px;bottom:17px;font:400 '+(t.name.length>20?28:t.name.length>15?32:36)+'px/1.05 var(--serif);letter-spacing:-1.2px',
        perf:'position:absolute;left:14px;right:14px;top:445px;height:2px;background:repeating-linear-gradient(90deg,#171815 0 4px,transparent 4px 9px);opacity:.55'};
    };
    const visit = (p) => { const plan = planFor(p, p.home, Math.min(4, s.time || 2)); set({ city: p.city, ...(p.city === s.city ? {} : { area: 'all' }) }); go('place')(); set({ ticket: { plan, key: plan.planId }, ticketFrom: v }); };
    const T = plans.map(p=>present(p)), selected = s.ticket?.plan || plans[0], tk = present(selected,s.ticket?.key||selected.planId,s.ticketFrom||'tickets');
    // An afternoon: worked out once, and kept still from the moment somebody keeps it or begins it
    const heldDay = s.outing && s.outing.city === s.city ? again(s.outing, clockNowMs) : null, held = heldDay && clockNowMs < heldDay.sun.set + 36e5 ? heldDay : null, AFTER = 5;
    const dayOut = v === 'day' || v === 'place' && s.ticketFrom === 'day' ? held || (() => { const K = [s.city, s.area, wi, s.turn || 0, s.walks.length, !!position, Math.floor(clockNowMs / 6e5)].join(); if (!this.outBox || this.outBox.K !== K) this.outBox = { K, o: outing({ city: s.city, area: s.area, wi, position, history: s.walks, turn: s.turn || 0, now: clockNowMs }) }; return this.outBox.o; })() : null;
    const holdDay = (done) => ({ city: dayOut.city, ids: dayOut.stops.map((x) => x.p.id), at: dayOut.sun.noon, done: done || (held && s.outing.done) || [] });
    const dayVals = () => {
      if (v !== 'day') return {}; const o = dayOut; if (!o) return { dy: { none: true, some: false } };
      const done = (held && s.outing.done) || [], next = o.stops.find((x) => !done.includes(x.p.id)), c = o.sun.clock, P = o.stops.map((x) => x.p), M = chart(o), A = descent(o), lens = P.some((p) => p.home === wi) && !held, plan = (x) => planFor(x.p, x.p.home, x.to - x.from > 36 * 6e4 ? 3 : 2), dist = (k) => (k < .95 ? Math.round(k * 20) * 50 + ' m' : k.toFixed(1) + ' km');
      const open = (x) => () => { const t = plan(x); set({ ticket: { plan: t, key: t.planId }, ticketFrom: 'day', v: 'place' }); };
      return { dy: { none: false, some: true, city: o.city, when: (o.tomorrow ? 'Tomorrow, ' : 'Today, ') + c(o.stops[0].from) + ' to ' + c(o.stops[o.stops.length - 1].to), walk: dist(o.km * 1.3) + ' on foot' + (lens ? ', with ' + WHO[wi][0] : ''), alt: 'A drawn map: ' + P.map((p, i) => i + 1 + ', ' + p.name).join('; '), hills: M.hills.map((d, i) => ({ d: d || 'M-9 -9', o: .2 + i * .025 })), way: M.way, ray: M.ray, sunX: M.sun[0], sunY: M.sun[1], pins: M.S.map(([x, y], i) => ({ x, y, ty: y + 6.5, n: i + 1, f: done.includes(P[i].id) ? '#C3CE79' : '#F6F4EC' })), sc: 'M367 40h-' + M.scale.w.toFixed(1), scT: M.scale.t,
        day: A.day, gold: A.gold || 'M-9 -9', night: A.night || 'M-9 -9', setX: A.setX, setT: 'Sunset ' + o.sun.hour.set, nums: A.nums.map(([x, y], i) => ({ x, y, ty: y + 4.6, n: i + 1 })), base: A.base,
        stops: o.stops.map((x, i) => { const t = plan(x), d = done.includes(x.p.id), leg = o.legs[i]; return { n: x.n, t: x.p.name, when: c(x.from) + ', ' + Math.round((x.to - x.from) / 6e4) + ' min', light: d ? 'Done.' : lightAt(x, o.sun, lightOf(o.city, x.p.point, o.sun.noon).to), clue: t.task, img: drawing({ ...t, draw: t.draw || x.p.draw }) || t.img || BLANK, aria: 'See ' + x.p.name, open: open(x), leg: !!leg, legT: leg ? leg.min + ' min on foot, ' + dist(leg.km * 1.3) : '', legU: leg ? legUrl(x.p, P[i + 1], o.city) : '', numS: 'font:400 40px/.9 var(--serif);font-variant-numeric:lining-nums;color:' + (d ? '#A6A79D' : '#173CAD') }; }),
        hours: o.stops.some((x) => x.hours) ? 'Distances are measured without streets, and Kiri does not know what is open today. Look at the access of each place first.' : 'Distances are measured without streets. Your map knows the real way.', route: routeUrl(o.city === 'Hangzhou' && next ? [next.p] : P, o.city), routeT: o.city === 'Hangzhou' ? 'The way there, in Amap' : 'The route in Maps',
        act: s.walk ? 'Back to the walk' : !next ? '' : o.tomorrow ? (held ? 'Kept for tomorrow' : 'Keep it for tomorrow') : next === o.stops[0] ? 'Begin with the first' : 'Go on to ' + next.p.name, has: !!(s.walk || next), over: !s.walk && !next, go: () => { if (s.walk) return go('walk')(); if (o.tomorrow) { set({ outing: held ? null : holdDay() }); if (!held) this.petEvent('save'); return; } set({ outing: holdDay(), walk: createWalk(plan(next)), walkTick: 0 }); go('walk')(); },
        more: o.more || !!held && !done.length, another: (e) => { const b = e.currentTarget.closest('.sc'); set({ outing: null, turn: (s.turn || 0) + 1 }); if (b) b.scrollTop = 0; } } };
    };
    const openCity = () => set({sheet:'city',draft:s.city,locateStatus:''});
    const chooseArea = (area) => {this.geoSeq=(this.geoSeq||0)+1;set({area,position:null,sheet:null,draft:s.city,ticket:null,locateStatus:''});};
    const chooseGuide = city => {this.geoSeq=(this.geoSeq||0)+1;set({city,area:city===s.city?s.area:'all',draft:city,position:null,ticket:null,locateStatus:''});};
    const chooseCity = () => { const text=s.draft.split(',').map(x=>x.trim()), c=normalizeCity(text[0]||s.city), query=(text[1]||'').toLowerCase();
      const match = cityAreas(c).find(([id,label])=>query&&(id===query||label.toLowerCase().includes(query)));
      this.geoSeq=(this.geoSeq||0)+1;set({city:c,area:match?.[0]||(c===s.city?s.area:'all'),position:null,sheet:null,ticket:null,locateStatus:''}); };
    const locate = () => {
      if (!globalThis.navigator?.geolocation) {set({locateStatus:'Location is unavailable. Choose an area instead.'});return;}
      const seq=this.geoSeq=(this.geoSeq||0)+1;set({locateStatus:'Finding your approximate area…'});
      navigator.geolocation.getCurrentPosition((p)=>{
        if(seq!==this.geoSeq)return;
        const position={lat:p.coords.latitude,lon:p.coords.longitude,accuracy:p.coords.accuracy,at:Date.now()}, match=locationMatch(position);
        if(!match){set({locateStatus:'Not near a supported area, or location is imprecise. Choose your area or a free walk.',position:null});return;}
        set({city:match.city,area:match.area,position,sheet:null,draft:match.city,locateStatus:'',ticket:null});
      },()=>{if(seq===this.geoSeq)set({locateStatus:'Could not find your area. You can choose it manually.',position:null});},{enableHighAccuracy:false,timeout:10000,maximumAge:120000});
    };

    // Species
    const box = Object.fromEntries(families.map((c, i) => [c, drawerBox(i)])), cabinetEnd = drawerBottom(families.length);
    const gray = 'filter:grayscale(1) contrast(.94) brightness(1.3);mix-blend-mode:multiply;', specimen = 'filter:grayscale(1) contrast(1.03);mix-blend-mode:multiply;';
    const ART = {
      ...Object.fromEntries(FAMILIES.filter((f) => f[3]).map(([name, , , photo]) => [name, [['assets/' + photo, 'position:absolute;left:0;top:0;width:100%;height:135px;object-fit:cover;' + gray]]])),
      Chairs: [['assets/q_species_chaircover.webp', 'position:absolute;left:26px;top:4px;width:135px;height:151px;object-fit:contain;' + specimen], ['assets/q_species_chaircover2.webp', 'position:absolute;left:180px;top:10px;width:135px;height:143px;object-fit:contain;' + specimen]],
      Tables: [['assets/r2_i06e.webp', 'position:absolute;left:0;top:0;width:100%;height:135px;object-fit:cover;object-position:50% 60%;' + gray]],
      Doorways: [['assets/r2_i13d.webp', 'position:absolute;left:0;top:0;width:100%;height:135px;object-fit:cover;object-position:50% 46%;' + gray]],
      Windows: [['assets/r2_i05b.webp', 'position:absolute;left:0;top:0;width:100%;height:135px;object-fit:cover;object-position:50% 56%;' + gray]],
      Cups: [['assets/r2_species_cup.webp', 'position:absolute;left:15px;top:8px;width:140px;height:122px;object-fit:contain;' + specimen]]
    };
    // each drawer shows its newest find that is not already the face of another drawer
    const faces = {}, shown = new Set(); families.slice().sort((a, b) => MEM[a].length - MEM[b].length).forEach((c) => { const L = MEM[c].slice().reverse(), id = L.find((q) => !shown.has(q)) || L[0]; if (id) { faces[c] = id; shown.add(id); } });
    const openCol = (c) => () => { if (s.opening) return; self.mind.drawer = c; self.petEvent('drawer', box[c][0] + box[c][2] / 2); set({ opening: c, col: c, dense: false }); clearTimeout(self.to); self.to = setTimeout(go('col'), self.calm && self.calm.matches ? 0 : 520); };
    const currentFamily = familyName(s.col, families) || families[0], list = MEM[currentFamily], dense = s.dense;
    const CAT = [[23, 176, 196, 246], [227, 220, 140, 176], [23, 520, 344, 236]];
    const lay = (j) => dense ? [23 + (j % 3) * 117, 204 + Math.floor(j / 3) * 160, 110, 132] : [CAT[j % 3][0], CAT[j % 3][1] + Math.floor(j / 3) * 674, CAT[j % 3][2], CAT[j % 3][3]];
    const ease = 'transition:left .32s cubic-bezier(.2,.8,.2,1),top .32s cubic-bezier(.2,.8,.2,1),width .32s cubic-bezier(.2,.8,.2,1),height .32s cubic-bezier(.2,.8,.2,1);';
    const openItem = (id) => () => set({ item: id, v: 'item' });
    const it = IT[s.item], pad = (n) => String(n).padStart(3, '0'), NOS = Object.keys(IT).filter(ok), no = (id) => pad(NOS.indexOf(id) + 1);
    const tab = (on) => 'height:44px;font-size:15px;' + (on ? line + 'text-decoration-thickness:2px;text-decoration-color:#761D29;' : 'color:#55564E;');

    // Companion
    const spot = this.petSpot(), say = s.say;
    const syy = spot && spot.fix ? 0 : this.sy || 0, left = say && say.x > 205;
    const LINE = !say ? '' : say.at ? 'left:' + say.at.l.toFixed(0) + 'px;top:' + (say.at.t - (this.sy || 0)).toFixed(0) + 'px;width:' + say.at.w.toFixed(0) + 'px;text-align:' + (say.at.r ? 'right' : 'left') : v === 'tickets' ? 'left:192px;top:54px;width:96px;text-align:right' : v === 'capture' ? 'right:34px;top:122px;max-width:220px;background:#EFEDE4;padding:4px 8px' : 'top:' + (say.y - 50 - syy) + 'px;' + (left ? 'right:' + (390 - say.x + 34) + 'px;max-width:150px;text-align:right' : 'left:' + (say.x + 34) + 'px;max-width:150px') + (v === 'archive' ? ';background:#EFEDE4;padding:3px 6px' : '');

    const weekV = this.weekVals(v, clockNowMs);
    // Navigation
    const top = { today: 'today', walk: 'explore', studio: 'studio', print: 'capture', pets: 'today', dial: 'explore', day: 'explore', tickets: 'explore', place: 'explore', species: 'species', col: 'species', item: 'species', week: this.weekFrom === 'archive' ? 'archive' : 'today' }[v] || v;
    const NAV = [
      ['Today', 'today', 'M6 4H22V19L17 24H6Z', 'M6 4H22V13L11 24H6Z', 'M17 24V19H22', 'M11 24V13H22', 1.4],
      ['Explore', 'dial', 'M14 4A10 10 0 1 1 13.99 4', 'M14 4A10 10 0 1 1 13.99 4', 'M14 14V7', 'M14 14L20 10.5', 2.2],
      ['Capture', 'capture', 'M4 9V4H9M19 4H24V9M24 19V24H19M9 24H4V19', 'M7 11V7H11M17 7H21V11M21 17V21H17M11 21H7V17', 'M14 11.5V16.5M11.5 14H16.5', 'M14 11.5V16.5M11.5 14H16.5', 1.4],
      ['Studio', 'studio', 'M14 4C20 4 24.5 8.6 24.5 15C24.5 20.4 21 24 14 24C7 24 3.5 20.4 3.5 15C3.5 8.6 8 4 14 4Z', 'M14 3C20.6 3 25.5 8 25.5 15C25.5 21 21.6 25 14 25C6.4 25 2.5 21 2.5 15C2.5 8 7.4 3 14 3Z', 'M12.2 14A2.6 2.6 0 1 1 7 14A2.6 2.6 0 1 1 12.2 14M21 14A2.6 2.6 0 1 1 15.8 14A2.6 2.6 0 1 1 21 14M12.4 19.4H15.6', 'M11 14A1.4 1.4 0 1 1 8.2 14A1.4 1.4 0 1 1 11 14M19.8 14A1.4 1.4 0 1 1 17 14A1.4 1.4 0 1 1 19.8 14M12.4 20H15.6', 1.4],
      ['Archive', 'archive', 'M5 9H18V24H5Z', 'M3 11H16V25H3Z', 'M9 9V5H22V20H18', 'M9 11V4H24V20H16', 1.4],
      ['Species', 'species', 'M4 4H24V13H4ZM4 15H24V24H4Z', 'M4 4H24V12H4ZM2 15H26V26H2Z', 'M11 8.5H17M11 19.5H17', 'M11 8H17M11 20.5H17', 1.4]
    ];
    // Capture
    const SC = [['assets/r2_i07e.webp', 'two chairs in a quiet room'], ['assets/r2_i08b.webp', 'sunlight on a staircase'], ['assets/r2_i11b.webp', 'a hand holding a patterned plate'], ['assets/r2_i19b.webp', 'a reflection in a puddle']];
    const MODE = ['Photo', 'Video', 'Sound', 'Note'], VL = this.canCine() ? 30000 : 6000, ask = s.ask && s.ask.D === dk.D ? s.ask : null, photoish = s.mode < 2, on = this.eyeOn(), LONG = live ? 30000 : 12000, src = s.own || SC[s.sc][0], rec = s.rec, FILM = ['Clear', 'Pixel', 'Ascii', 'Cloud', 'Ink', 'Thread', 'Fog', 'Riso', 'Contour', 'Stitch', 'Glass', 'Melt'], FT = 360 / FILM.length; this.srcNow = on ? 'eye' : src;
    const cropped = (cx, cy, z) => 'object-position:' + cx * 100 + '% ' + cy * 100 + '%;transform-origin:' + cx * 100 + '% ' + cy * 100 + '%;transform:scale(' + (z || 1.5) + ');';
    const clockNow = () => { const d = new Date(); return pad(d.getHours()).slice(-2) + ':' + pad(d.getMinutes()).slice(-2); };
    const toPrint = (shot) => { set({ shot: { tags: [], title: '', ...shot }, rec: null }); go('print')(); setTimeout(() => this.petEvent('glance', [195, 300, 'wow']), 350); };
    const shoot = async () => {
      if (s.shut) return; clearInterval(this.ri);
      if (s.mode === 0) { set({ shut: true }); this.click(2400, .5); setTimeout(() => this.click(1300, .35), 90); this.petEvent('flash'); setTimeout(() => { const img = this.crop(src); set({ shut: false }); toPrint({ kind: 'photo', src: live ? null : src, img, film: FILM[s.film], z: this.near(), cx: this.state.cx, cy: this.state.cy }); }, 300); return; }
      if (s.mode === 3) { const t = s.note.trim(); if (!t) { if (this.noteEl) this.noteEl.focus(); return; } set({ note: '' }); toPrint({ kind: 'note', text: t }); return; }
      const end = s.mode === 1 ? VL : LONG, done = async () => { clearInterval(this.ri); const r = this.state.rec; if (!r) return; if (this.cine) { const cine = this.cine, img = this.crop(src), pos = { z: this.near(), cx: this.state.cx, cy: this.state.cy }; this.cine = null; set({ rec: null }); const video = await cine.end(); if (!video) { set({ warn: 'That video did not record. Try once more.' }); return; } toPrint({ kind: 'frame', src: img, img, video, film: FILM[s.film], sec: Math.max(1, Math.round(r.ms / 1000)), ...pos }); } else if (s.mode === 1) { const img = this.crop(src), rl = this.reel.length > 2 ? this.reel : null; toPrint({ kind: 'frame', src: rl ? rl[0] : src, img, film: FILM[s.film], z: this.near(), cx: this.state.cx, cy: this.state.cy, track: rl ? null : this.track, reel: rl, sec: Math.max(1, Math.round(r.ms / 1000)) }); } else if (this.ear) { const ear = this.ear; this.ear = null; set({ rec: null }); const audio = await ear.end(); if (!audio) { set({ mic: 'no' }); return; } toPrint({ kind: 'sound', n: Math.max(40, r.n), seed: ear.lv, audio, sec: Math.max(1, Math.round(r.ms / 1000)) }); } else toPrint({ kind: 'sound', n: Math.max(40, r.n), seed: 2.2, sec: Math.max(1, Math.round(r.ms / 1000)) }); };
      if (rec) { done(); return; }
      if (live && s.mode === 2) { if (this.earBusy) return; this.earBusy = true; this.hush(); const got = await this.earOpen(); this.earBusy = false; if (!got) return; if (this.view() !== 'capture' || this.state.mode !== 2) { this.ear.end(); this.ear = null; return; } set({ mic: 'on' }); }
      if (s.mode === 1 && this.canCine()) { if (this.earBusy) return; this.earBusy = true; this.hush(); await this.cineOpen(); this.earBusy = false; if (this.view() !== 'capture' || this.state.mode !== 1) { this.dropRec(); return; } }
      const t0 = performance.now(); this.track = []; this.reel = []; this.click(1700, .3); set({ rec: { ms: 0, n: 0 } }); if (s.mode === 2) this.petEvent('listen'); else this.petEvent('aside');
      this.ri = setInterval(() => { const ms = performance.now() - t0, z = this.state; if (this.cine) set({ rec: { ms, n: 0 } }); else if (s.mode === 1) { const m = z.rec && !this.vq && !on ? .004 : 0, cx = Math.max(0, Math.min(1, z.cx + Math.sin(ms / 420) * m * 1.5)), cy = Math.max(0, Math.min(1, z.cy + Math.cos(ms / 310) * m)); this.track.push([cx, cy]); if ((on || (s.film && this.vc)) && this.track.length % 2 === 1) { try { const c = document.createElement('canvas'); c.width = 344; c.height = 330; if (s.film) c.getContext('2d').drawImage(this.vc, 0, 0, 344, 330); else c.getContext('2d').putImageData(this.camGrab(344, 330), 0, 0); this.reel.push(c.toDataURL('image/jpeg', .82)); } catch (e) { /* not readable */ } } set({ cx, cy, rec: { ms, n: 0 } }); } else { if (this.ear) this.ear.tick(); set({ rec: { ms, n: Math.round(ms / LONG * 602) } }); } if (ms >= end) done(); }, 66);
    };
    const sh = s.shot || { kind: 'photo', tags: [], title: '' }, redo = v === 'print' && sh.edit ? s.finds.find((f) => f.id === sh.edit) : null, num = redo ? no(redo.id) : pad(Object.keys(IT).filter(ok).length + 1);
    const arcLen = !rec ? 0 : rec.ms / (s.mode === 1 ? VL : LONG) * 276;
    // the five labels you reach for most, then the first drawers
    const tags = families.filter((n) => n.length < 13).sort((a, b) => MEM[b].length - MEM[a].length).slice(0, 5), chip = 'height:40px;box-sizing:border-box;padding:0 13px;display:inline-flex;align-items:center;background:#FBFAF4;border:1px solid #171815;box-shadow:0 0 0 2px #F1EFE6,0 0 0 3px #A6A79D;font:400 20px/1 var(--serif);letter-spacing:-.6px;white-space:nowrap;';
    const stick = (name, x, y) => {
      const shot = this.state.shot; if (!shot) return;
      const raw = cleanFamily(name); if (!raw) return;
      const n = familyName(raw, families.concat(shot.tags.map((q) => q.n))) || raw;
      if (shot.tags.some((q) => familyKey(q.n) === familyKey(n))) return;
      const t = shot.tags, half = Math.min(118, Math.max(40, n.length * 5 + 14));
      const px = x === undefined ? (t.length % 2 ? 190 : 80) : x;
      set({ lab: null, familyPicker: false, familyQuery: '', shot: { ...shot, tags: t.concat([{ n, x: Math.max(half, Math.min(270 - half, px)), y: Math.max(24, Math.min(235, y === undefined ? 44 + (Math.floor(t.length / 2) % 4) * 56 : y)), r: (t.length % 2 ? 1 : -1) * (2 + Math.min(4,t.length)) }]) } });
      this.petEvent('stick', n);
    };
    const pickerFamilies = families.concat(sh.tags.map((q) => q.n).filter((n) => !familyName(n, families)));
    const query = cleanFamily(s.familyQuery), exactFamily = familyName(query, pickerFamilies);
    const newFamily = query && !exactFamily && Array.from(query).length <= 30 ? query.charAt(0).toLocaleUpperCase() + query.slice(1) : '';
    const chooseFamily = (n) => { if (sh.tags.some((q) => familyKey(q.n) === familyKey(n))) set({ familyPicker: false, familyQuery: '' }); else stick(n); };
    const canTag = sh.kind === 'photo' || sh.kind === 'frame';
    const putAway = () => { const id = sh.edit; set({ shot: null, tab: 'time' }); go('archive')(); set({ echo: id, zo: 1, ed: 0 }); };
    const keep = () => { if (sh.edit) { set({ finds: s.finds.map((f) => f.id === sh.edit ? { ...f, title: sh.title.trim(), tags: sh.tags } : f) }); putAway(); return; } const w = s.walk, id = 'n' + (live ? Date.now().toString(36) : s.finds.length + 1); if (live && navigator.storage && navigator.storage.persist) navigator.storage.persist(); this.mind.shots++; const f = { ...sh, id, title: sh.title.trim(), d: TD, at: Date.now(), tm: clockNow(), p: w ? (w.plan.real ? w.plan.name : w.plan.city) : s.city, walk: w ? 'Detour ' + w.plan.no : null, city: w ? w.plan.city : s.city, ...(w ? {walkId:w.id,walkCity:w.plan.city,walkPlace:w.plan.name}:{}), ...(ask ? { ask: ask.t } : {}) }; if (ask && ask.kind) { const fam = ask.kind.split('/')[0]; delete f.ask; f.kindOf = ask.kind; if (!f.tags.some((t) => familyKey(t.n) === familyKey(fam))) f.tags = f.tags.concat([{ n: fam, x: 135, y: 130, r: 2 }]); } const mark = (L) => L.id === (ask && ask.id) ? { ...L, done: f.tm } : L, o = { ...(ask ? { ask: null, deck: { ...dk, L: dk.L.map(mark) }, pages: s.pages.map(mark) } : {}), finds: s.finds.concat([f]), shot: null, ...(ask && ask.kind && f.img ? { kinds: { ...s.kinds, [ask.kind]: id } } : {}) }; if (w) o.walk = { ...w, ids: w.ids.concat([id]) }; set(o); if (live) this.placeFind(id); if (w) { go('walk')(); setTimeout(() => this.petEvent('save'), 300); } else { set({ tab: 'time' }); go('archive')(); } };

    // Archive
    const openEcho = (id) => (e) => { const r = e.currentTarget.getBoundingClientRect(), q = k(e); this.hush(); this.from = [(r.left - q.l) / q.z, (r.top - q.t) / q.z, r.width / q.z, r.height / q.z]; set({ echo: id, zo: 0, ed: 0, play: null, say: null }); this.ease(340, (x) => set({ zo: x })); };
    const shutEcho = () => { this.hush(); set({ loud: false }); const a = this.state.ed; set({ play: null }); this.ease(280, (x) => set({ zo: 1 - x, ed: a * (1 - x) }), () => { set({ echo: null, zo: 0, ed: 0 }); if (!this.calm.matches) this.petLife(); }); };
    const SEQ = ['lilong', 'porton', 'taza', 'mesa', 'terraza', 'mimbre', 'rojas'].filter(ok).concat(s.finds.map((f) => f.id));
    const WV = (id) => { const f = s.finds.find((x) => x.id === id); return f && f.kind === 'sound' ? { seed: f.seed, sec: f.sec } : id === 'terraza' || id === 'mimbre' ? { seed: 1.3, sec: 12 } : null; };
    const card = (id, x, y, w, h, extra) => { const o = IT[id], kd = o.kind || 'photo'; return { id, photo: !!o.img, sound: kd === 'sound', note: kd === 'note', img: o.img, t: o.t, text: o.n, tm: o.tm + (kd === 'frame' ? ', video' + (o.sec ? ' 0:' + pad(o.sec).slice(-2) : '') : ''), aria: 'Open ' + o.t, open: openEcho(id), d: kd === 'sound' ? this.wave(o.seed || 2.2, 360, 60, w - 24, 32, 15) : 'M0 0', pos: 'display:block;width:100%;height:100%;object-fit:cover;' + (id === 'terraza' ? 'object-position:0 50%' : ''), box: 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (kd === 'sound' || kd === 'note' ? 'background:#F6F4EC;box-shadow:0 0 0 1px #CFCBBD;overflow:hidden;' : '') + (extra || '') + (s.echo === id ? 'visibility:hidden;' : ''), cap: 'position:absolute;left:' + (x + (x === 0 ? 23 : 0)) + 'px;top:' + (y + h + 5) + 'px;font:400 12px/1.3 var(--mono);color:#55564E;white-space:nowrap' }; };
    const y0 = 142, mine = s.finds.slice().reverse(), own = [], groups = {}; mine.forEach((f) => { const d = f.d || TD; (groups[d] = groups[d] || []).push(f); }); if (!groups[TD]) groups[TD] = [];
    let gy = y0; Object.keys(groups).sort((a, b) => day(b) - day(a)).forEach((d) => { const l = groups[d]; own.push({ d, y: gy, l, hot: d === TD }); gy += l.length ? 306 + Math.ceil((l.length - 1) / 2) * 246 : 186; });
    const D2 = own.flatMap((g) => g.l.map((f, i) => i === 0 ? card(f.id, 184, g.y + 20, 206, 256) : card(f.id, i % 2 ? 23 : 205, g.y + 306 + Math.floor((i - 1) / 2) * 246, i % 2 ? 170 : 185, i % 2 ? 210 : 190))), h2 = gy - y0;
    const y1 = y0 + h2, y2 = y1 + 620, y3 = y2 + 500; this.arcY = s.samples ? y1 + 24 : y1 - 4;
    const WALKS = s.walks.concat(!s.samples ? [] : [
      { no: '017', c: '#173CAD', name: 'Once around the terrace', who: 'The Collector', min: 35, d: '1 Jan', ids: ['mimbre', 'terraza'] },
      { no: '016', c: '#761D29', name: 'A walk through the old streets', who: 'The Archaeologist', min: 42, d: '30 Dec', ids: ['lilong', 'porton'] }]);
    const PL = { Shanghai: [322, 236, 'porton', 64, 78, -12, -112], Belgium: [176, 128, 'mimbre', 58, 74, -66, -98], Toronto: [66, 176, 'rojas', 72, 62, -34, 30] };
    const inPlace = (p) => Object.keys(IT).filter((id) => ok(id) && IT[id].img && (IT[id].p === p || (p === 'Shanghai' && ['Brick lane houses','Huangjiaque Road alley'].includes(IT[id].p))));
    const qEg = s.samples ? 'wood' : (labelsOf(s.finds.slice().reverse().find((f) => labelsOf(f).length))[0] || s.city).toLowerCase();
    const qq = (s.q || '').trim().toLowerCase(), hits = !qq ? [] : Object.keys(IT).filter((id) => { const o = IT[id]; return ok(id) && [o.t, o.p, o.n, o.d].concat(o.f.map((x) => x.join(' ')), Object.keys(MEM).filter((c) => MEM[c].includes(id))).join(' ').toLowerCase().includes(qq); }), found = this.sift(hits, qq), asked = !!qq || this.sifted();
    const day4 = (d, y, c) => { const t = day(d); return [two(t.getDate()), DAY[t.getDay()], MON[t.getMonth()] + ' ' + t.getFullYear(), y, c]; };
    const eid = s.echo || 'mimbre', eo = IT[eid] || IT.mimbre, ei = SEQ.indexOf(eid), R0 = this.from || [23, 70, 344, 470], R1 = [23, 66, 344, 470 - less], zo = s.zo, EB = R0.map((a, i) => a + (R1[i] - a) * zo), ew = WV(eid);
    const step = (d) => { const n = SEQ[ei + d]; if (!n) return set({ ed: 0, ex: 0 }); this.hush(); this.from = [d > 0 ? 390 : -344, 66, 344, 470 - less]; set({ echo: n, zo: 0, ex: 0, ed: 0, play: null }); this.ease(260, (x) => set({ zo: x })); };
    this.frTrack = v === 'print' ? sh.track : s.echo ? eo.track : null; const fo = v === 'print' ? sh : eo; this.frReel = fo.reel && fo.reel.length > 2 ? fo.reel : null;
    const PG = 5, pgs = (i) => 'position:absolute;inset:0;overflow:hidden;background:#F6F4EC;transform-origin:0 50%;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 9px 0 12px -9px rgba(23,24,21,.35),0 0 0 1px #CFCBBD;transition:transform .55s cubic-bezier(.45,.05,.3,1);z-index:' + (10 - i) + ';transform:rotateY(' + (i < s.pg ? -178 : 0) + 'deg)';
    const w = s.walk, seconds = elapsed(w), mm = Math.floor(seconds/60), clues = w?.plan?.three?.length ? w.plan.three : [''];
    const saveWalk = () => { const w=this.state.walk; if(!w)return; const sec=elapsed(w),t=w.plan; set({walk:null,sheet:null,tab:'walks',open:0,walks:[{id:w.id,no:t.no,c:t.c==='#C3CE79'?'#171815':t.c,name:t.real?'A walk to '+t.name:t.name,who:t.who,endedAt:Date.now(),min:Math.floor(sec/60),sec,d:brief(TD),ids:w.ids.slice(),plan:t}].concat(this.state.walks)});const O=this.state.outing,mineToo=O&&O.ids.includes(t.id)&&O.city===t.city;if(mineToo){const done=[...new Set([...(O.done||[]),t.id])];set({outing:{...O,done}});go('day')();}else go('archive')();setTimeout(()=>this.petEvent('save'),400); };
    const thumb = (id) => ({ img: IT[id] && IT[id].img, has: !!(IT[id] && IT[id].img), none: !(IT[id] && IT[id].img), t: IT[id] ? IT[id].t : '', kind: IT[id] && IT[id].kind === 'note' ? 'note' : 'sound', open: openEcho(id) });
    const tb = (on) => 'height:44px;font-size:15px;' + (on ? 'text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px;' : 'color:#55564E;');
    const MORE = {
      vCapture: v === 'capture', vPrint: v === 'print', vArchive: v === 'archive', vWalk: v === 'walk' && !!w, vPets: v === 'pets', vStudio: v === 'studio', stuRef: this.stuRef,
      num, capWhere: w ? 'Detour ' + w.plan.no : s.city, isPhoto: photoish, isSound: s.mode === 2, isNote: s.mode === 3,
      vfRef: this.vfRef, src, sceneAlt: s.own ? 'Your photo' : 'Sample view: ' + SC[s.sc][1], vfPic: 'position:absolute;inset:0;width:344px;height:330px;object-fit:cover;' + cropped(s.cx, s.cy, this.near()), shut: s.shut, sceneTag: s.own ? 'your photo' : live && s.cam === 'no' ? 'Open the camera' : 'sample view', tagOn: !on && !(live && !s.own && s.cam !== 'no'), tagTap: () => { if (live && s.cam === 'no') set({ cam: null }); }, eyeHas: live && !s.own, vidRef: this.vidRef, vidStyle: 'position:absolute;inset:0;width:344px;height:330px;object-fit:cover;background:#171815;transition:opacity .25s;opacity:' + (on ? 1 : 0) + ';transform:scale(' + (s.front ? -1 : 1) * this.near() + ',' + this.near() + ')', micTag: !live ? 'sample sound' : s.mic === 'no' ? 'Kiri cannot hear. Allow the microphone.' : rec ? 'listening' : '',
      vDown: (e) => { if (on) return; grab(e); this.vq = { x: e.clientX, y: e.clientY, cx: s.cx, cy: s.cy, z: k(e).z }; },
      vMove: (e) => { const q = this.vq; if (!q) return; const im = this.vf, kk = im && im.naturalWidth ? Math.max(344 / im.naturalWidth, 330 / im.naturalHeight) : 1, ow = im && im.naturalWidth ? im.naturalWidth * kk * this.near() - 344 : 200, oh = im && im.naturalWidth ? im.naturalHeight * kk * this.near() - 330 : 200; if (!rec) this.petEvent('aside'); set({ cx: Math.max(0, Math.min(1, q.cx - (e.clientX - q.x) / q.z / Math.max(30, ow))), cy: Math.max(0, Math.min(1, q.cy - (e.clientY - q.y) / q.z / Math.max(30, oh))) }); },
      vUp: () => { this.vq = null; },
      modes: MODE.map((m, i) => ({ m, on: i === s.mode ? 'true' : 'false', go: () => { if (rec) return; this.petNow = ''; this.click(900, .25); set(i === 1 && live ? { mode: i, own: null } : { mode: i }); this.petLook(110 + i * 56, 460, 1); }, style: 'position:relative;height:34px;text-align:center;font:400 13px/34px var(--mono);transition:color .2s;color:' + (i === s.mode ? '#171815' : '#A6A79D') })),
      knob: 'position:absolute;left:' + (2 + s.mode * 57) + 'px;top:2px;width:57px;height:30px;background:repeating-linear-gradient(90deg,#BDB9AA 0 1px,transparent 1px 3px) 4px 0/6px 100% no-repeat,repeating-linear-gradient(90deg,#BDB9AA 0 1px,transparent 1px 3px) 48px 0/6px 100% no-repeat,#F3F1E8;box-shadow:0 1px 0 #8E8B7E;transition:left .2s cubic-bezier(.3,1.3,.5,1)',
      ...this.lightLine(v, clockNowMs, rec), tipOn: s.tip && !rec, tipX: s.tip ? 'true' : 'false', tipMark: s.tip ? '×' : '?', tipAria: FILM[s.film] + ', what it is good at', tipA: FILMS[s.film][0], tipB: FILMS[s.film][1], tipGo: () => { this.click(1400, .2); set({ tip: !s.tip }); },
      digits: num.split('').map((t) => ({ t })), lamp: 'width:11px;height:11px;border-radius:50%;background:' + (rec ? '#C3CE79' : '#3A3B35') + ';box-shadow:0 0 0 3px #0E0F0D', vcRef: this.vcRef, reRef: this.reRef, filmOn: s.film > 0, filmName: FILM[s.film], filmNo: s.film + 1,
      reelTurn: 'position:absolute;inset:0;border-radius:50%;transform:rotate(' + s.ra + 'deg)', reelSpin: 'position:absolute;inset:0;' + (rec && s.mode === 2 ? 'animation:k-reel 5s linear infinite' : ''),
      cells: FILM.map((f, i) => ({ n: i + 1, style: 'position:absolute;left:126px;top:14px;width:48px;height:48px;transform-origin:24px 136px;transform:rotate(' + i * FT + 'deg);border-radius:5px;overflow:hidden;background:#DAD6C8;box-shadow:0 0 0 ' + (i === s.film ? '2.5px #761D29' : '1px #A6A79D') , num: 'position:absolute;left:135px;top:4px;width:30px;text-align:center;font:400 13px/1 var(--mono);color:#55564E;transform-origin:15px 146px;transform:rotate(' + (i + .5) * FT + 'deg)' })),
      fDown: (e) => { if (rec) return; grab(e); cancelAnimationFrame(this.raf); this.fq = { p: ang(e), a0: s.ra, sum: 0, at: s.film }; },
      fMove: (e) => { const q = this.fq; if (!q) return; const n = ang(e); let d = n - q.p; if (d > 180) d -= 360; if (d < -180) d += 360; q.p = n; q.sum += d; const raw = q.a0 + q.sum, near = Math.round(raw / FT) * FT, off = raw - near, fi = ((Math.round(-raw / FT) % 12) + 12) % 12; if (fi !== q.at) { q.at = fi; this.click(3200, .16); this.petEvent('film', fi); } set({ ra: near + off * (Math.abs(off) < 4 ? .35 : 1), film: fi }); },
      fUp: (e) => { const q = this.fq; this.fq = null; if (!q) return; let to = Math.round(this.state.ra / FT) * FT; if (Math.abs(q.sum) < 3) { let n = ang(e) + 90; n = ((n % 360) + 540) % 360 - 180; if (Math.abs(n) > 13) { to = Math.round((this.state.ra - n) / FT) * FT; this.petEvent('film', 0); this.click(3200, .16); } } const from = this.state.ra; this.ease(260, (x) => set({ ra: from + (to - from) * x }), () => set({ film: ((Math.round(-to / FT) % 12) + 12) % 12 })); },
      grGo: () => { this.click(1900, .2); set({ gr: (s.gr + 1) % 3 }); }, zmGo: () => { this.click(1900, .2); set({ zm: (s.zm + 1) % 3 }); }, grDot: 'position:absolute;left:22px;top:5px;width:2px;height:15px;background:#761D29;transform-origin:1px 18px;transition:transform .2s;transform:rotate(' + (s.gr - 1) * 52 + 'deg)', zmDot: 'position:absolute;left:22px;top:5px;width:2px;height:15px;background:#761D29;transform-origin:1px 18px;transition:transform .2s;transform:rotate(' + (s.zm - 1) * 52 + 'deg)', grName: 'Grain, ' + ['fine', 'medium', 'coarse'][s.gr], zmName: 'Zoom, ' + ['wide', 'closer', 'closest'][s.zm], grT: ['fine', 'mid', 'coarse'][s.gr], zmT: ['wide', 'near', 'close'][s.zm],
      shoot, shootName: rec ? 'Stop' : ['Take photo', 'Record video', 'Record sound', 'Keep note'][s.mode], ring2: arcLen.toFixed(1) + ' 400',
      core: 'position:absolute;background:#761D29;box-shadow:inset 0 0 0 1px #5A131D,inset 0 3px 0 #8B2B38;transition:inset .18s,border-radius .18s;' + (rec ? 'inset:30px;border-radius:3px' : 'inset:12px;border-radius:50%'),
      turnAround: () => { if (rec) return; this.click(1100, .25); if (on) { this.eyeShut(); set({ front: !s.front, cam: null }); return; } if (live && s.own) { set({ own: null }); return; } set({ own: null, sc: s.own ? s.sc : (s.sc + 1) % SC.length, cx: .5, cy: .4 }); }, pick: (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; this.shrink(f, (own) => set({ own, cx: .5, cy: .5 })); e.target.value = ''; },
      pen: this.wave(this.ear ? this.ear.lv : 2.2, rec ? rec.n : 0, 86, 312, 38, 17), recT: rec ? '0:' + pad(Math.floor(rec.ms / 1000)).slice(-2) : '0:00', frameT: rec && s.mode === 1 ? '0:' + pad(Math.floor(rec.ms / 1000)).slice(-2) : null, isStill: s.mode === 0 || !live, askOn: !!ask, hueOn: !!(ask && ask.hue && s.mode < 2), hueRef: this.hueRef || (this.hueRef = (el) => { this.hueEl = el; this.hueHit = false; }), hueA: 'display:block;width:40px;height:40px;background:' + (ask && ask.hue), noAsk: !ask, askT: ask ? ask.t : '', askOff: () => set({ ask: null }), askZ: 'position:absolute;left:23px;top:11px;width:258px;font:400 ' + (ask && ask.t.length > 40 ? 18 : 22) + 'px/1.08 var(--serif);letter-spacing:-.6px',
      shootAt: 'position:absolute;left:145px;top:' + (photoish ? 582 : 608) + 'px;width:100px;height:100px;border-radius:50%;background:repeating-conic-gradient(#0E0F0D 0 3deg,#34352F 3deg 6deg)', isPen: s.mode > 1, ...this.dots(),
      note: s.note, typeNote: (e) => set({ note: e.target.value.slice(0, 160) }), noteRef: (el) => { this.noteEl = el; },

      prPhoto: sh.kind === 'photo', prFrame: sh.kind === 'frame' && !sh.video, prVideo: !!sh.video, prVid: v === 'print' ? this.reelUrl(sh.video) : null, cineRef: this.cineRef, loudFlip: () => { const el = this.cineEl; if (el) { el.muted = s.loud; if (!s.loud) el.play().catch(() => {}); } set({ loud: !s.loud }); }, still: (e) => e.stopPropagation(), loudT: s.loud ? 'Sound on' : 'Sound off', forLeaf: !!ask || !!redo, prFor: redo ? 'editing' : ask && ask.kind ? 'for ' + ask.kind.split('/')[0].toLowerCase() : 'for today’s leaf', againT: redo ? 'Cancel' : 'Again', prSound: sh.kind === 'sound', prNote: sh.kind === 'note', prImg: sh.img, prRaw: 'display:block;width:270px;height:259px;object-fit:cover;' + (sh.img === sh.src ? cropped(sh.cx || .5, sh.cy || .4, sh.z) : ''), prSrc: sh.src, prFr: 'display:block;width:270px;height:259px;object-fit:cover;' + (this.frReel ? '' : cropped(sh.cx || .5, sh.cy || .5, sh.z)), frRef: this.frRef, prText: sh.text, prWave: this.wave(sh.seed || 2, sh.n || 0, 86, 246, 30, 14), prCap: num + '  ' + (sh.film && sh.film !== 'Clear' ? sh.film + ', ' : '') + (redo ? [redo.walk || redo.p, redo.d ? brief(redo.d) : ''].filter(Boolean).join(', ') : (w ? 'Detour ' + w.plan.no : s.city) + ', ' + brief(TD)) + (sh.kind === 'sound' || sh.video ? ', 0:' + pad(sh.sec).slice(-2) : ''),
      canTag, title: sh.title, typeTitle: (e) => set({ shot: { ...sh, title: e.target.value.slice(0, 40) } }), retake: redo ? putAway : go('capture'), keep,
      tagHint: sh.tags.length ? sh.tags.length + (sh.tags.length === 1 ? ' label' : ' labels') + ' · tap a label to peel it off.' : 'Drag or tap a label to classify the thing.',
      familyPicker: s.familyPicker, familyQuery: s.familyQuery || '', openFamilies: () => set({ familyPicker: true, familyQuery: '', lab: null }), closeFamilies: () => set({ familyPicker: false, familyQuery: '' }),
      typeFamily: (e) => set({ familyQuery: Array.from(e.target.value).slice(0,30).join('') }),
      familyKeyDown: (e) => { if (e.key === 'Escape') set({familyPicker:false,familyQuery:''}); if(e.key === 'Enter' && (exactFamily || newFamily)) { e.preventDefault(); chooseFamily(exactFamily || newFamily); } },
      newFamily, canCreateFamily: !!newFamily, createFamily: () => { if (newFamily) chooseFamily(newFamily); },
      familyOptions: pickerFamilies.filter((n) => !query || familyKey(n).includes(familyKey(query))).map((n) => ({ n, count: (MEM[n] || []).length, selected: sh.tags.some((q) => familyKey(q.n) === familyKey(n)), choose: () => chooseFamily(n), aria: 'Label as ' + n })),
      stuck: sh.tags.map((t) => ({ n: t.n, off: () => set({ shot: { ...sh, tags: sh.tags.filter((q) => q.n !== t.n) } }), aria: 'Remove ' + t.n, style: chip + 'max-width:248px;overflow:hidden;text-overflow:ellipsis;font-size:' + (t.n.length > 16 ? 15 : 20) + 'px;pointer-events:auto;position:absolute;left:' + t.x + 'px;top:' + t.y + 'px;transform:translate(-50%,-50%) rotate(' + t.r + 'deg)' })),
      chips: tags.map((n, i) => { const on = sh.tags.some((t) => t.n === n), L = s.lab && s.lab.n === n ? s.lab : null; return { n, aria: 'Label as ' + n,
        down: (e) => { if (on) return; grab(e); this.lq = { x: e.clientX, y: e.clientY, z: k(e).z, far: false }; },
        move: (e) => { const q = this.lq; if (!q) return; const dx = (e.clientX - q.x) / q.z, dy = (e.clientY - q.y) / q.z; if (!q.far && Math.hypot(dx, dy) < 6) return; q.far = true; set({ lab: { n, dx, dy } }); },
        tap: (e) => { if (e.detail === 0 && !on) stick(n); }, cancel: () => { this.lq = null; set({ lab: null }); },
        up: (e) => { const q = this.lq; this.lq = null; if (!q) return; const r = k(e), x = (e.clientX - r.l) / r.z - 60, y = (e.clientY - r.t) / r.z - 96; if (!q.far) stick(n); else if (x > -10 && x < 280 && y > -10 && y < 275) stick(n, Math.max(46, Math.min(224, x)), Math.max(24, Math.min(236, y))); else set({ lab: null }); },
        style: chip + 'touch-action:none;cursor:grab;' + (L ? 'position:relative;z-index:30;transform:translate(' + L.dx + 'px,' + L.dy + 'px) rotate(-3deg);box-shadow:0 0 0 2px #F1EFE6,0 0 0 3px #A6A79D,0 10px 14px rgba(23,24,21,.25);' : on ? 'opacity:.28;' : '') }; }),

      tabs: [['time', 'Timeline'], ['walks', 'Walks'], ['map', 'Map'], ['leaves', 'Leaves'], ['pages', 'Memories']].concat(live ? [['patterns', 'Patterns']] : []).filter((t) => s.samples || t[0] === 'time' || t[0] === 'walks' || t[0] === 'map' && live || t[0] === 'leaves' || t[0] === 'patterns').map((t) => ({ t: t[1], on: s.tab === t[0] ? 'true' : 'false', go: () => { this.sy = 0; if (this.arcEl) this.arcEl.scrollTop = 0; this.mind.said.archive = 0; this.hush(); set({ tab: t[0], say: null, play: null, pg: 0 }); Object.assign(this.pt, { x: 300, sit: 0, sink: 0, h: 0 }); if (!this.calm.matches) setTimeout(() => this.petLife(), 30); }, style: tb(s.tab === t[0]) })),
      arcRef: (el) => { this.arcEl = el; }, showTabs: s.q === null, findOpen: () => set({ q: '', fq: {}, say: null }), findShut: () => set({ q: null, fq: {} }), searching: s.q !== null, q: s.q || '', typeQ: (e) => set({ q: e.target.value }), hits: found.slice(0, 80).map((id) => ({ ...thumb(id), n: IT[id].n, text: IT[id].n, isNote: IT[id].kind === 'note', isSound: IT[id].kind === 'sound', d: IT[id].kind === 'sound' ? this.wave(IT[id].seed || 2.2, 320, 64, 84, 27, 11) : 'M0 0' })), qEg, qNote: !asked ? s.finds.length ? 'A word, or a colour.' : 'Nothing to look through yet.' : found.length ? found.length + (found.length === 1 ? ' find' : ' finds') : qq ? 'Nothing called that yet.' : 'Nothing like that yet.',
      aLeaves: s.q === null && s.tab === 'leaves', noLeaves: !s.pages.length, minis: s.tab === 'leaves' && v === 'archive' ? s.pages.map((L, i) => ({ ...this.miniFace(L, IT, i), back: () => { putBack(L); go('today')(); } })) : [],
      aTime: s.q === null && s.tab === 'time', aWalks: s.q === null && s.tab === 'walks', aMap: s.q === null && s.tab === 'map' && s.samples, ...this.mapVals(v, IT, openEcho), ...this.siftVals(), aPages: s.q === null && s.tab === 'pages', ...this.patterns(v, IT, MEM, clockNowMs, { go, openEcho, dk }),
      days: own.map((g) => [...day4(g.d, g.y, g.hot ? '#761D29' : '#171815'), this.daySky(day(g.d), g, v)]).concat(!s.samples ? [] : [['01.01.2027', y1], ['31.12.2026', y2], ['30.12.2026', y3]].map((g) => day4(g[0], g[1], '#171815'))).map((d) => ({ n: d[0], a: d[1], m: d[2], ...(d[5] || {}), style: 'position:absolute;left:16px;top:' + (d[3] + 4) + 'px;font:400 148px/1 var(--serif);letter-spacing:-11px;font-variant-numeric:lining-nums;color:' + d[4], sub: 'position:absolute;left:24px;top:' + (d[3] + 138) + 'px;font:400 12px/1.3 var(--mono);color:#55564E' })),
      smp: s.samples, emptyDay: !groups[TD].length, emptyStyle: 'position:absolute;left:206px;top:' + (own.find((g) => g.hot).y + 18) + 'px;width:160px;text-align:left', dayRule: 'position:absolute;left:23px;right:23px;top:' + (y1 - 4) + 'px;height:1px;background:#A6A79D',
      cards: D2.concat(!s.samples ? [] : [card('rojas', 184, y1 + 24, 206, 176), card('mimbre', 0, y1 + 182, 176, 296), card('terraza', 196, y1 + 300, 150, 138), card('mesa', 0, y2 + 178, 390, 216), card('taza', 244, y2 + 20, 123, 123), card('porton', 23, y3 + 180, 206, 286), card('lilong', 241, y3 + 52, 149, 190)]),
      sndStyle: 'position:absolute;left:23px;top:' + (y1 + 520) + 'px;width:344px;height:70px', sndD: this.wave(1.3, 172, 172, 282, 54, 24), sndClip: 'position:absolute;left:62px;top:0;height:54px;overflow:hidden;width:' + (s.play && s.play.id === 'snd' ? s.play.k * 282 : 0) + 'px', sndGo: () => this.listen('snd', 12), sndIcon: s.play && s.play.id === 'snd' ? 'M8 6V22M18 6V22' : 'M8 5L22 14L8 23Z', sndName: s.play && s.play.id === 'snd' ? 'Pause' : 'Play the terrace',
      quote: 'position:absolute;left:23px;top:' + (y2 + 422) + 'px;width:330px;font:italic 27px/1.15 var(--serif);letter-spacing:-.8px', stub: 'position:absolute;left:241px;top:' + (y3 + 282) + 'px;width:126px', toWalk16: () => set({ tab: 'walks', open: WALKS.length - 1 }), arcEnd: 'position:absolute;left:0;top:' + (s.samples ? y3 + 510 : y1 + 40) + 'px;width:1px;height:1px',
      noWalks: WALKS.length === 0 && !Object.values(s.saved).some(Boolean), walks: WALKS.map((x, i) => ({ ...x, meta: x.who + ', ' + (Number.isFinite(x.sec)&&x.sec<60 ? x.sec+' s' : x.min+' min'), on: s.open === i, exp: s.open === i ? 'true' : 'false', go: () => { set({ open: s.open === i ? null : i }); if (s.open !== i) this.petEvent('glance', [195, 300 + i * 130, 'happy']); }, left: 'position:relative;width:96px;height:118px;box-sizing:border-box;padding:12px 0 0 12px;background:' + x.c + ';color:#F6F4EC', ph: x.ids.map(thumb), bare: !x.ids.length, cnt: x.ids.length + (x.ids.length === 1 ? ' find' : ' finds') })),
      waiting:saved.map(({plan,key})=>({no:plan.no,name:plan.name,go:()=>set({ticket:{plan,key},ticketFrom:'archive',v:'place'})})), hasWaiting:saved.length>0,
      pins: Object.keys(PL).map((p) => { const a = PL[p], on = s.place === p; return { p, img: IT[a[2]].img, aria: p, on: on ? 'true' : 'false', go: () => { set({ place: p }); this.petEvent('glance', [a[0], a[1] + 150, '']); }, dot: 'position:absolute;left:' + (a[0] - 5) + 'px;top:' + (a[1] - 5) + 'px;width:10px;height:10px;box-sizing:border-box;border:1.5px solid #EFEDE4;background:' + (on ? '#C3CE79' : '#173CAD'), box: 'position:absolute;left:' + (a[0] + a[5]) + 'px;top:' + (a[1] + a[6]) + 'px;width:' + a[3] + 'px;height:' + a[4] + 'px;outline:' + (on ? '3px solid #C3CE79' : '1px solid #EFEDE4'), name: 'position:absolute;left:' + (p === 'Shanghai' ? a[0] - 122 : p === 'Belgium' ? a[0] - 28 : a[0] + 14) + 'px;top:' + (a[1] + (p === 'Toronto' ? 6 : p === 'Belgium' ? 34 : 4)) + 'px;width:84px;text-align:' + (p === 'Shanghai' ? 'right' : 'left') + ';font:400 13px/1.2 var(--mono);color:#EFEDE4' }; }),
      place2: s.place, placeN: inPlace(s.place).length + (inPlace(s.place).length === 1 ? ' find' : ' finds'), placePh: inPlace(s.place).slice(-4).map(thumb), noPlace: Object.keys(IT).filter((id) => IT[id].p === 'No place recorded').length + ' finds have no place. That is fine.',
      p0: pgs(0), p1: pgs(1), p2: pgs(2), p3: pgs(3), p4: pgs(4), pgNext: () => { this.petLook(240, 400, 1); set({ pg: s.pg >= PG - 1 ? 0 : s.pg + 1 }); }, pgPrev: () => set({ pg: Math.max(0, s.pg - 1) }), pgText: (s.pg + 1) + ' of ' + PG, pgWord: s.pg >= PG - 1 ? 'Start again' : 'Turn the page', pgBack: s.pg > 0, pgW: this.wave(1.3, 172, 43, 250, 44, 20), pgCount: Object.values(IT).filter((x) => x.img).length,

      echoOn: !!s.echo, eUpT: 'position:absolute;left:19px;top:' + (548 - less) + 'px', eUpW: 'position:absolute;right:23px;top:' + (564 - less) + 'px', eUpN: 'position:absolute;left:23px;top:' + (638 - less) + 'px', eUpS: 'position:absolute;left:23px;top:' + (712 - less) + 'px;width:344px;height:50px', eMine: !!s.echo && !SM.includes(eid), eSend: () => { if (!eo.img && !eo.n) return; fetch(this.reelUrl(eo.video) || eo.img || 'data:text/plain;charset=utf-8,' + encodeURIComponent(eo.n)).then((r) => r.blob()).then((b) => this.handOver(b, 'kiri-' + eid + (b.type === 'image/png' ? '.png' : b.type === 'video/mp4' ? '.mp4' : b.type === 'video/webm' ? '.webm' : eo.img ? '.jpg' : '.txt'))); }, eCan: !!eo.img, eEdit: () => { const f = s.finds.find((x) => x.id === eid); if (!f) return; set({ shot: { ...f, title: f.title || '', tags: (f.tags || []).map((t, i) => typeof t === 'string' ? { n: t, x: i % 2 ? 190 : 80, y: 44 + (Math.floor(i / 2) % 4) * 56, r: i % 2 ? 3 : -3 } : t), edit: f.id } }); go('print')(); }, eDrop: () => { if (!s.gone) { set({ gone: true }); clearTimeout(this.gt); this.gt = setTimeout(() => this.setState({ gone: false }), 2600); return; } this.hush(); const cut = (x) => ({ ...x, ids: x.ids.filter((q) => q !== eid) }); set({ echo: null, zo: 0, ed: 0, gone: false, play: null, finds: s.finds.filter((f) => f.id !== eid), walks: s.walks.map(cut), walk: w ? cut(w) : null }); if (!this.calm.matches) setTimeout(() => this.petEvent('no'), 350); }, eDropT: s.gone ? 'Remove for good' : 'Remove', eBg: 'position:absolute;inset:0;background:#EFEDE4;opacity:' + Math.min(1, zo * 1.6) * (1 - Math.min(.7, s.ed / 400)), eBox: 'position:absolute;overflow:hidden;left:' + (EB[0] + (s.ex || 0)) + 'px;top:' + (EB[1] + s.ed) + 'px;width:' + EB[2] + 'px;height:' + EB[3] + 'px;touch-action:none;transform:scale(' + (1 - Math.min(.3, s.ed / 1100)) + ');' + (eo.img ? '' : 'background:#F6F4EC;box-shadow:0 0 0 1px #CFCBBD;'), ePhoto: !!eo.img && eo.kind !== 'frame', eFrame: eo.kind === 'frame' && !eo.video, eVideo: !!s.echo && !!eo.video, eVid: s.echo ? this.reelUrl(eo.video) : null, eSound: eo.kind === 'sound', eNote: eo.kind === 'note', eImg: eo.img, eSrc: eo.src, eFr: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;' + (this.frReel ? '' : 'transform:scale(' + (eo.z || 1.5) + ')'), eText: 'position:absolute;left:0;right:0;top:0;bottom:0;opacity:' + Math.max(0, zo * 2 - 1) * (1 - Math.min(1, s.ed / 120)), eTm: eo.tm, eWhere: eo.p + ', ' + brief(eo.d), eN: eo.kind === 'note' ? '' : eo.n, eT: eo.t, eBig: eo.n,
      eWave: !!ew, eD: ew ? this.wave(ew.seed, 172, 172, 284, 40, 18) : 'M0 0', eWbig: this.wave(eo.seed || 2.2, 860, 86, 300, 46, 20), eClip: 'position:absolute;left:60px;top:2px;height:40px;overflow:hidden;width:' + (s.play && s.play.id === eid ? s.play.k * 284 : 0) + 'px', eGo: () => this.listen(eid, ew ? ew.sec : 6), eIcon: s.play && s.play.id === eid ? 'M8 6V22M18 6V22' : 'M8 5L22 14L8 23Z', eName: s.play && s.play.id === eid ? 'Pause' : 'Play sound',
      shutEcho, ePrev: () => step(-1), eNext: () => step(1), hasPrev: ei > 0, hasNext: ei < SEQ.length - 1, ePos: (ei + 1) + ' of ' + SEQ.length,
      eDown: (e) => { grab(e); this.eq = { x: e.clientX, y: e.clientY, z: k(e).z, ax: 0 }; }, eMove: (e) => { const q = this.eq; if (!q) return; const dx = (e.clientX - q.x) / q.z, dy = (e.clientY - q.y) / q.z; if (!q.ax && Math.hypot(dx, dy) > 7) q.ax = Math.abs(dx) > Math.abs(dy) ? 1 : 2; if (q.ax === 1) set({ ex: dx }); if (q.ax === 2) set({ ed: Math.max(0, dy) }); }, eUp: () => { const q = this.eq, z = this.state; this.eq = null; if (!q) return; if (q.ax === 1) { if (Math.abs(z.ex) > 70) step(z.ex < 0 ? 1 : -1); else set({ ex: 0 }); } if (q.ax === 2) { if (z.ed > 90) shutEcho(); else set({ ed: 0 }); } },

      tixScroll: (e) => { const i = Math.round(e.currentTarget.scrollLeft / 336); this.petLook(195, 330, .8); if (i !== this.tixAt) { const a = this.tixAt; this.tixAt = i; if (a !== undefined) this.petEvent('glance', [195, 360, 'happy']); } },
      begin: () => { if(this.state.walk){go('walk')();return;}const next={...this.state.saved};delete next[tk.key];set({walk:createWalk(selected),saved:next,walkTick:0,...(s.ticketFrom==='day'&&dayOut&&!dayOut.tomorrow?{outing:holdDay()}:{})});go('walk')(); },
      wNo:w?'Detour '+w.plan.no:'', wName:w?w.plan.name:'', wMin:String(mm).padStart(2,'0'),wSec:String(seconds%60).padStart(2,'0')+' s',wGoal:w?'Plan: '+w.plan.duration:'',wClue:clues[w?w.clue%clues.length:0],wClueStyle:'position:absolute;left:23px;top:226px;width:340px;font:400 '+(clues[w?w.clue%clues.length:0].length>58?27:35)+'px/1.08 var(--serif);letter-spacing:-1px',
      wNextOn:clues.length>1,wNext:()=>{set({walk:{...this.state.walk,clue:(w.clue+1)%clues.length}});this.petEvent('glance',[120,260,'']);},wPh:w?w.ids.filter(id=>IT[id]).slice(-5).map(thumb):[],wCnt:w?(w.ids.length?w.ids.length+(w.ids.length===1?' find so far':' finds so far'):'No finds yet'):'',wOff:()=>{if(this.state.walk)set({walk:pauseWalk(this.state.walk)});},wOffText:w&&w.off?'Go on':'Pause',roadRef:this.roadRef,
      finish:()=>{if(!this.state.walk)return;if(!this.state.walk.ids.length)set({sheet:'finishWalk'});else saveWalk();},saveWalk,discardWalk:()=>{if(this.state.walk&&!this.state.walk.ids.length){set({walk:null,sheet:null});go('dial')();}},sFinishWalk:s.sheet==='finishWalk',

      petsRef: this.petsRef, toPets: go('pets'), petsBack: go('today'), kindName: { luna: 'Luna', sumi: 'Sumi', momo: 'Momo' }[s.kind],
      trio: [['luna', 'Luna', 'The one you know. Curious, follows everything with its eyes.'], ['sumi', 'Sumi', 'A drop of ink with one antenna. Shy, stares a lot.'], ['momo', 'Momo', 'Three antennas, each with its own opinion. Cannot stay still.']].map((x, i) => ({ id: x[0], n: x[1], t: x[2], on: s.kind === x[0] ? 'true' : 'false', word: s.kind === x[0] ? 'Coming along' : 'Take along', go: () => { set({ kind: x[0], pet: true }); }, row: 'position:absolute;left:0;top:' + (70 + i * 220) + 'px;width:390px;height:220px', btn: 'margin-top:12px;height:44px;' + (s.kind === x[0] ? 'padding:0 16px;background:#761D29;color:#F6F4EC;font-size:15px' : line + 'font-size:15px') }))
    };

    return {
      ...MORE,
      rootStyle: 'position:relative;width:390px;height:' + VH + 'px;--b:' + bleed + 'px;overflow:' + (fit < 1 ? 'visible' : 'hidden') + ';background:#EFEDE4;color:#171815;font-family:var(--sans);font-size:15px;line-height:1.4;user-select:none;-webkit-user-select:none;transform-origin:50% 0;' + (fit < 1 ? 'transform:scale(' + fit + ')' : ''), navFit: 'position:absolute;z-index:20;left:0;right:0;bottom:0;height:72px;background:#EFEDE4;border-top:1px solid #A6A79D;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));transform-origin:50% 100%;' + (fit < 1 ? 'transform:scale(' + 1 / fit + ')' : ''),
      live, warn: s.warn, unwarn: () => { const f = this.ready; set({ warn: null }); if (f) { f().finally(() => { this.ready = null; }); } }, sAdd: s.sheet === 'add', smpText: s.samples ? 'Shown' : 'Hidden', smpFlip: () => set({ samples: !s.samples, tab: 'time' }), keptN: s.finds.length + (s.finds.length === 1 ? ' find' : ' finds') + ', only in this phone', copyOut: () => this.copyOut(), copyIn: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) this.copyIn(f); },
      scRef: this.scRef,
      vToday: v === 'today', vDial: v === 'dial', vTickets: v === 'tickets', vDay: v === 'day', ...dayVals(), toDay: go('day'), canDay: hasCity(s.city), vPlace: v === 'place', vSpecies: v === 'species', vCol: v === 'col', vItem: v === 'item', 
      leaves: (dk.L[cur + 1] ? [leaf(dk.L[cur + 1], false)] : []).concat(page ? [leaf(page, true)] : []), noLeaf: !page && s.torn < 0, lastDay: 'Tomorrow, ' + DAY[(now.getDay() + 1) % 7] + '.', slips: page ? [] : dk.L.map((L) => ({ t: L.t, k: isKept(L) ? 'kept' : L.done ? 'observed' : '', back: () => putBack(L) })),
      canRestore: cur > 0 && !s.fall && !s.P && !s.pull, restoreAll, restoreLast: () => putBack(dk.L[s.torn]),
      notTorn: s.torn < 0 && !!page, observe: () => { set({ mode: page.g, ask: { t: page.t, id: page.id, D: dk.D } }); go('capture')(); }, obsText: page ? ['Observe', 'Film it', 'Listen', 'Write'][page.g] : '', torn: s.torn >= 0, tornText: isKept(dk.L[s.torn]) ? 'Kept.' : 'Torn off.',
      keepText: isKept(page) ? 'Kept' : 'Keep page', keepLeaf: () => keepPage(page),
      tearNow: () => { if (!s.fall && !s.P) tear(null); },
      keepTorn: () => { if (!isKept(dk.L[s.torn])) keepPage(dk.L[s.torn]); clearTimeout(this.ts); this.ts = setTimeout(() => set({ torn: -1 }), 1100); }, letGo: () => set({ torn: -1 }),
      ...this.habit(IT, s.samples ? null : MEM), toHabit: (e) => { const c = e.currentTarget.dataset.c; set({ col: c, dense: false }); go('col')(); },
      toToday: go('today'), toCapture: go('capture'), toChairs: () => { set({ col: 'Chairs', dense: false }); go('col')(); },

      city:s.city,cityTitle:'display:flex;align-items:center;gap:10px;font:400 '+(s.city.length>15?30:42)+'px/1.1 var(--serif);letter-spacing:-1.6px',cityNote:hasCity(s.city)?areaLabel(s.area,s.city):'Free walks · no verified local sites yet',openCity,
      ring: 'position:absolute;inset:0;border-radius:50%;overflow:hidden;transform:rotate(' + s.a + 'deg)',
      nums: WHO.map((w, i) => ({ n: i + 1, style: 'position:absolute;left:146px;top:8px;width:60px;height:58px;text-align:center;transform-origin:30px 168px;transform:rotate(' + i * ST + 'deg);font:400 43px/58px var(--serif);font-variant-numeric:lining-nums;color:' + (i === wi ? '#173CAD' : '#171815') })),
      bites: WHO.map((w, i) => ({ style: 'position:absolute;left:166px;top:-11px;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background:#EFEDE4;box-shadow:inset 0 -1px 0 #BDB9AA;transform-origin:10px 187px;transform:rotate(' + (i + .5) * ST + 'deg)' })),
      views: [-1, 0, 1].map((d) => { const j = Math.round(pos) + d; return { img: VIEW[((j % 7) + 7) % 7], style: 'position:absolute;left:0;top:0;width:225px;height:225px;max-width:none;image-rendering:pixelated;transform:translateX(' + ((j - pos) * 231).toFixed(1) + 'px)' }; }),
      big: [-1, 0, 1].map((d) => { const j = Math.round(pos) + d, b = s.blur; return { t: ((j % 7) + 7) % 7 + 1, style: 'position:absolute;left:0;right:0;top:0;text-align:left;font:400 140px/124px var(--serif);letter-spacing:-8px;font-variant-numeric:lining-nums;transform:translateY(' + ((j - pos) * 132).toFixed(1) + 'px);' + (b > 1 ? 'color:rgba(23,60,173,.45);text-shadow:0 ' + b * 1.6 + 'px ' + b + 'px rgba(23,60,173,.5),0 -' + b * 1.6 + 'px ' + b + 'px rgba(23,60,173,.5)' : 'color:#173CAD') }; }),
      who: WHO[wi][0], prevLens:()=>snap(Math.round(s.a/ST)*ST+ST),nextLens:()=>snap(Math.round(s.a/ST)*ST-ST),
      sees: say && v === 'dial' ? say.t : WHO[wi][1], seesNow: lensNow(s.city, wi),
      dDown: (e) => { grab(e); cancelAnimationFrame(this.raf); this.q = { p: ang(e), a0: s.a, sum: 0, t: performance.now() }; },
      dMove: (e) => { const q = this.q; if (!q) return; const n = ang(e); let d = n - q.p; if (d > 180) d -= 360; if (d < -180) d += 360; q.p = n; q.sum += d; const t = performance.now(), sp = Math.abs(d) / Math.max(8, t - q.t); q.t = t; this.petEvent('turn', d); const raw = q.a0 + q.sum, near = Math.round(raw / ST) * ST, off = raw - near; set({ say: null, a: near + off * (Math.abs(off) < 7 ? .35 : 1), blur: Math.min(9, sp * 14) | 0, turning: true, wi }); },
      dUp: (e) => { const q = this.q; this.q = null; if (!q) return; if (Math.abs(q.sum) < 3) { let n = ang(e) + 90; n = ((n % 360) + 540) % 360 - 180; if (Math.abs(n) > 20) return snap(Math.round((this.state.a - n) / ST) * ST); } snap(Math.round(this.state.a / ST) * ST); },
      ruler: 'position:absolute;left:195px;top:0;width:1px;height:84px;transform:translateX(' + rx + 'px);transition:' + (s.rx === null ? 'transform .26s cubic-bezier(.2,.8,.2,1)' : 'none'),
      times: TIMES.concat(hasCity(s.city) ? ['Afternoon'] : []).map((t, i) => ({ t, go: () => { if (!this.slid) set({ time: i }); }, style: 'position:absolute;left:' + (i * 100 - 50) + 'px;top:0;width:100px;height:84px;padding-top:44px;box-sizing:border-box;text-align:center;font:400 14px/1.3 var(--mono);color:' + (i === s.time ? '#173CAD' : '#55564E') })),
      rDown: (e) => { this.r = { x: e.clientX, z: k(e).z, o: -s.time * 100 }; this.slid = false; },
      rMove: (e) => { const r = this.r; if (!r) return; const d = (e.clientX - r.x) / r.z; if (Math.abs(d) < 5 && !this.slid) return; if (!this.slid) { this.slid = true; grab(e); } this.petLook(195, 620, .6); set({ rx: Math.max(hasCity(s.city) ? -530 : -430, Math.min(30, r.o + d)) }); },
      rUp: () => { this.r = null; if (this.state.rx !== null) set({ time: Math.max(0, Math.min(hasCity(s.city) ? AFTER : 4, Math.round(-this.state.rx / 100))), rx: null }); },
      backT: { today: 'Back to Today', col: 'Back to the drawer', archive: 'Back to walks', day: 'Back to the afternoon' }[s.ticketFrom] || 'Back to tickets',
      findT: s.time === AFTER && hasCity(s.city) ? 'Put it together' : 'Find a detour', findDetour:()=>{set({ticket:null,ticketFrom:'tickets'});go(s.time === AFTER && hasCity(s.city) ? 'day' : 'tickets')();},toDial:go('dial'),toTickets:()=>{if(['today','col','day'].includes(s.ticketFrom)){go(s.ticketFrom)();return;}if(s.ticketFrom==='archive'){set({tab:'walks'});go('archive')();}else go('tickets')();},query:WHO[wi][0]+', '+TIMES[Math.min(4, s.time)].toLowerCase(),q30:tk.duration,ticketScope:s.time===0?'Start where you are. No travel.':hasCity(s.city)?areaLabel(s.area,s.city)+', travel not included':'Free walks, no fixed place',tickets:T,blank:false,tk:{...tk,three:tk.three.map((t,i)=>({n:i+1,t}))},placePic: 'display:block;width:390px;height:400px;object-fit:cover',

      nFinds: ((n) => n + (n === 1 ? ' find' : ' finds'))(Object.keys(IT).filter((x) => ok(x) && IT[x].img).length), nDrawers: families.length + ' drawers', cabinetBg: 'position:absolute;left:23px;top:176px;width:344px;height:' + (cabinetEnd - 175) + 'px;background:#171815', cabinetTail: 'position:absolute;left:0;top:' + (cabinetEnd + 10) + 'px;width:1px;height:20px',
      drawers: families.map((c) => {
        const b = box[c], big = c === 'Chairs', op = s.opening === c;
        const nw = live && v === 'species' ? drawerNow(c, s.city, clockNowMs) : null;
        return { tag: nw && nw.tag, name: c, count: MEM[c].length, aria: 'Open ' + c, open: openCol(c), in: MEM[c].slice(-3).map((id) => ({ img: IT[id].img })),
          box: 'position:absolute;left:' + b[0] + 'px;top:' + b[1] + 'px;width:' + b[2] + 'px;height:' + b[3] + 'px;z-index:' + (op ? 5 : 1),
          front: 'position:absolute;inset:0;background:#F1EFE6;overflow:hidden;box-shadow:inset 0 1px 0 #fff,inset 0 -2px 0 #CFCBBD' + (op ? ',0 18px 22px rgba(23,24,21,.45)' : '') + ';transition:transform .46s cubic-bezier(.25,.8,.25,1),box-shadow .3s;transform:' + (op ? 'translateY(86px) scale(1.035)' : 'none'),
          art: ((!MEM[c].length || s.samples) && Object.hasOwn(ART,c) ? ART[c] : (faces[c] ? [faces[c]] : []).map((id) => [IT[id].img, 'position:absolute;left:0;top:0;width:100%;height:' + (big ? 158 : 135) + 'px;object-fit:cover;' + gray])).map((a) => ({ img: a[0], style: a[1] })),
          labelTitle: 'min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:400 ' + (c.length > 17 ? 15 : c.length > 12 ? 18 : 23) + 'px/1 var(--serif);letter-spacing:-.6px',
          label: 'position:absolute;left:' + (big ? 82 : 9) + 'px;bottom:8px;width:' + (big ? 178 : 152) + 'px;height:38px;box-sizing:border-box;padding:0 10px;display:flex;gap:5px;align-items:center;justify-content:space-between;background:#FBFAF4;border:1px solid #171815;box-shadow:0 0 0 2px #F1EFE6,0 0 0 3px #A6A79D' };
      }),
      col: currentFamily, colTitle: 'position:absolute;left:20px;right:20px;top:50px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 ' + Math.max(20,Math.min(76,Math.floor(360/(Math.max(4,currentFamily.length)*.54)))) + 'px/1.1 var(--serif);letter-spacing:-1.6px', colCount: pad(list.length) + (list.length === 1 ? ' specimen' : ' specimens'), toSpecies: go('species'), toCol: go('col'),
      toCat: () => set({ dense: false }), toSheet: () => set({ dense: true }), isCat: dense ? 'false' : 'true', isSheet: dense ? 'true' : 'false', catStyle: tab(!dense), sheetStyle: tab(dense),
      sheetBg: 'position:absolute;left:0;top:178px;width:390px;height:' + Math.max(682, 45 + Math.ceil(list.length / 3) * 160) + 'px;background:#171815;transition:opacity .25s;opacity:' + (dense ? 1 : 0),
      items: list.map((id, j) => { const q = lay(j); return { t: IT[id].t, p: IT[id].p + ', ' + IT[id].d, no: no(id), fr: (j + 1) + 'A', img: IT[id].img, open: openItem(id),
        box: 'position:absolute;' + ease + 'left:' + q[0] + 'px;top:' + q[1] + 'px;width:' + q[2] + 'px;height:' + q[3] + 'px',
        pic: 'display:block;width:100%;height:100%;object-fit:cover',
        cap: 'position:absolute;left:0;top:100%;width:' + Math.max(q[2], 140) + 'px;padding-top:7px;transition:opacity .2s;opacity:' + (dense ? 0 : 1),
        edge: 'position:absolute;left:2px;top:100%;padding-top:4px;color:#C3CE79;font:400 12px/1 var(--mono);transition:opacity .2s;opacity:' + (dense ? 1 : 0) }; }),
      blanks: Array.from({ length: Math.max(12,Math.ceil(list.length/3)*3) }, (x, j) => ({ style: 'position:absolute;box-sizing:border-box;left:' + (23 + (j % 3) * 117) + 'px;top:' + (26 + Math.floor(j / 3) * 160) + 'px;width:110px;height:132px;border:1px solid #44453E' })),
      ...this.fieldGuide(v, currentFamily, list, IT, 30 + (dense ? 223 + Math.ceil(list.length / 3) * 160 : !list.length ? 290 : [496, 496, 836][(list.length - 1) % 3] + Math.floor((list.length - 1) / 3) * 674), clockNowMs, { go, visit, openItem, dk }),
      colNone: !list.length, colEnd: 'position:absolute;left:0;top:' + (dense ? Math.max(859, 223 + Math.ceil(list.length / 3) * 160) : [540, 540, 850][Math.max(0, list.length - 1) % 3] + Math.floor(Math.max(0,list.length - 1) / 3) * 674) + 'px;width:1px;height:1px',
      it: { ...it, no: no(s.item), when: it.p + '  ' + it.d, f: it.f.map((x) => ({ k: x[0], v: x[1] })) },
      notesShown: s.notes, notesOn: s.notes ? 'true' : 'false', notesText: s.notes ? 'Hide notes' : 'Show notes', flipNotes: () => set({ notes: !s.notes }),
      marks: it.m.map((q) => { const dx = q[2] - q[0], dy = q[3] - q[1]; return { t: q[4], sq: 'position:absolute;box-sizing:border-box;left:' + (q[0] - 9) + 'px;top:' + (q[1] - 9) + 'px;width:18px;height:18px;border:1.5px solid #F6F4EC', line: 'position:absolute;left:' + q[0] + 'px;top:' + q[1] + 'px;width:' + Math.hypot(dx, dy) + 'px;height:1px;background:linear-gradient(90deg,transparent 11px,#F6F4EC 11px);transform-origin:0 50%;transform:rotate(' + Math.atan2(dy, dx) + 'rad)', tx: 'position:absolute;left:' + q[2] + 'px;top:' + q[3] + 'px;transform:translate(-50%,-50%);background:#F6F4EC;color:#171815;padding:5px 8px;font:400 13px/1.2 var(--mono);white-space:nowrap' }; }),
      hasRel: list.length > 1, rel: list.filter((x) => x !== s.item).map((id) => ({ img: IT[id].img, t: IT[id].t, open: openItem(id) })),

      petOn: s.pet && !['pets', 'studio'].includes(v) && !s.echo && !s.familyPicker, petSays: say && v !== 'dial' ? say.t : null, petText: s.pet ? 'Awake' : 'Away', petToggle: () => set({ pet: !s.pet }),
      petLine: 'position:absolute;z-index:7;pointer-events:none;margin:0;font:italic 17px/1.15 var(--serif);' + LINE,
      petRef: this.petRef, petDown: (e) => this.petDown(e), petMove: (e) => this.petMove(e), petUp: () => this.petUp(),
      onScroll: (e) => { this.sy = e.currentTarget.scrollTop; this.petDraw(); },
      watch: (e) => { const r = e.currentTarget.getBoundingClientRect(), z = r.width / 390; this.ptr = { x: (e.clientX - r.left) / z, y: (e.clientY - r.top) / z + (this.sy || 0) }; this.ptrAt = this.clock; this.ptrC = { x: e.clientX, y: e.clientY }; },

      dayRoom: 'position:relative;height:' + (s.samples ? 1004 : 706) + 'px', hasWhere: !!(page && page.place && placeById(page.place)), toWhere: () => visit(placeById(page.place)), ...this.almanac(v, clockNowMs, visit), ...weekV, ...this.copyVals(v, clockNowMs, weekV.weekNow),
      nav: NAV.map((n) => { const on = top === n[1] || (n[1] === 'dial' && top === 'explore'); return { name: n[0], go: go(n[1] === 'dial' && s.walk ? 'walk' : n[1]), d: on ? n[3] : n[2], e: on ? n[5] : n[4], w: n[6], ink: n[1] === 'capture' ? '#761D29' : '#171815', cur: on ? 'page' : 'false', style: 'font:400 11px/1 var(--mono);height:11px;color:#171815;opacity:' + (on ? 1 : 0) }; }),
      sheet: !!s.sheet, sCity: s.sheet === 'city', sSet: s.sheet === 'set', ...this.tileSheet(s), openSettings: () => set({ sheet: 'set' }), closeSheet: () => {this.geoSeq=(this.geoSeq||0)+1;set({sheet:null});},
      draft:s.draft,typeCity:(e)=>set({draft:e.target.value.slice(0,50)}),setCity:chooseCity,locate,locateStatus:s.locateStatus,cityOptions:CITIES.map(city=>({city,on:s.city===city?'true':'false',style:'min-height:38px;padding:0 10px;border:1px solid '+(s.city===city?'#173CAD':'#A6A79D')+';background:'+(s.city===city?'#173CAD':'transparent')+';color:'+(s.city===city?'#EFEDE4':'#171815')+';font:400 14px/1 var(--serif)',choose:()=>chooseGuide(city)})),areaOptions:hasCity(s.city)?cityAreas(s.city).map(([id,label])=>({label,on:s.area===id?'true':'false',choose:()=>chooseArea(id)})):[]
    };
  }
}
