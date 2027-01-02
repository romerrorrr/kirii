// What the archive gives back: the printed week, the safe copy, the search and the map
import { Companions } from './companions.js';
import { colourOf } from './patterns.js';
import { weekOf, weeksWith, mondayOf, shift, keyOf, sheet, LOOKS, lookOf, cityOf } from './weeks.js';
import { atlas, mapCity, colourName, palette, apart } from './atlas.js';
import { CITIES, ALL_PLACES } from './explore.js';

const DAY = 864e5, MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], day = (t) => { const d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()]; };
const some = (n, one, many) => n + ' ' + (n === 1 ? one : many), KIND = { photo: 'Photos', frame: 'Videos', sound: 'Sounds', note: 'Notes' };

export class Shelf extends Companions {
  redraw(ms = 60) { clearTimeout(this.drawT); this.drawT = setTimeout(() => this.setState({ ink: (this.state.ink || 0) + 1 }), ms); }
  // ---- the one colour of every picture, a few at a time so that the screen never waits
  toneOf(f) {
    const C = this.tones || (this.tones = new Map()); if (C.get(f.id) || !f.img) return Promise.resolve(C.get(f.id) || null); const W = this.toning || (this.toning = new Map()); if (W.has(f.id)) return W.get(f.id);
    const p = (this.toneLine || Promise.resolve()).then(() => new Promise((ok) => { const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 8, 8); C.set(f.id, colourOf(x.getImageData(0, 0, 8, 8).data)); } catch (e) { /* not readable */ } ok(C.get(f.id) || null); }; im.onerror = () => ok(null); im.src = f.img; }));
    W.set(f.id, p); this.toneLine = p; p.then(() => this.redraw()); return p;
  }
  tonesFor(L) { L.forEach((f) => { this.toneOf(f); }); return this.tones || new Map(); }

  // ---- the week ------------------------------------------------------------------------------
  weekAt(monday) { const s = this.state, K = this.weekBox; if (K && K.f === s.finds && K.w === s.walks) { if (!K.m.has(monday)) K.m.set(monday, weekOf(s.finds, s.walks, monday)); return K.m.get(monday); } this.weekBox = { f: s.finds, w: s.walks, m: new Map(), all: weeksWith(s.finds, s.walks) }; return this.weekAt(monday); }
  weekImg(d, turn) {
    const P = this.prints || (this.prints = new Map()), k = [d.key, turn, d.finds.map((f) => f.id + (f.title || '')).join(), d.walks].join('|'); if (P.has(k)) return P.get(k); const q = { url: '', blob: null }; P.set(k, q);
    while (P.size > 5) { const o = P.keys().next().value, u = P.get(o).url; P.delete(o); if (u) setTimeout(() => URL.revokeObjectURL(u), 4000); }
    Promise.all(d.pics.map((f) => this.toneOf(f))).then(() => sheet(d, this.tones || new Map(), turn)).then((c) => new Promise((ok) => c.toBlob(ok, 'image/png'))).then((b) => { q.blob = b; q.url = URL.createObjectURL(b); this.redraw(10); }).catch(() => { q.bad = true; this.redraw(10); }); return q;
  }
  openWeek(monday, from) { const key = keyOf(monday), w = this.state.weeks || {}; this.weekFrom = from || this.weekFrom || 'today'; this.goTo('week'); this.setState({ week: monday, weeks: { ...w, [key]: { ...(w[key] || {}), seen: true } } }); }
  weekVals(v, now) {
    const s = this.state, W = s.weeks || {}, off = { weekNow: false, vWeek: false, hasWeeks: false }; if (!this.live) return off; this.weekAt(mondayOf(now));
    if (v === 'today') {
      const dow = new Date(now).getDay(), m = dow === 0 ? mondayOf(now) : dow < 4 ? shift(mondayOf(now), -1) : null, d = m && this.weekAt(m), seen = d && (W[d.key] || {}).seen; if (!d || d.n + d.walks < 2 || (seen && dow)) return off;
      return { ...off, weekNow: true, wnImg: this.weekImg(d, (W[d.key] || {}).turn || 0).url, wnBox: 'flex:none;display:block;width:112px;height:140px;background:' + LOOKS[lookOf(d.monday, (W[d.key] || {}).turn || 0)][0], wnT: dow ? 'Last week, on paper' : 'Your week, on paper', wnS: [d.n ? some(d.n, 'thing', 'things') : '', d.walks ? some(d.walks, 'walk', 'walks') : ''].filter(Boolean).join(' and ') + ', ' + d.dates + '.', wnGo: () => this.openWeek(d.monday, 'today') };
    }
    if (v === 'archive' && s.tab === 'patterns' && s.q === null) return { ...off, hasWeeks: this.weekBox.all.length > 0, weekL: this.weekBox.all.slice(0, 60).map((m) => { const d = this.weekAt(m), [bg, ink] = LOOKS[lookOf(m, (W[d.key] || {}).turn || 0)]; return { t: d.title, ts: 'position:absolute;left:11px;right:6px;top:10px;font:400 ' + (d.title.length > 24 ? 18 : 22) + 'px/1.04 var(--serif);letter-spacing:-.6px', d: d.dates, aria: 'Open the week of ' + d.dates, go: () => this.openWeek(m, 'archive'), s: 'flex:none;position:relative;display:block;width:124px;height:155px;box-sizing:border-box;padding:12px 11px;text-align:left;overflow:hidden;background:' + bg + ';color:' + ink }; }) };
    if (v !== 'week') return off; const all = this.weekBox.all, m = s.week && this.weekAt(s.week) ? s.week : all[0], d = m && this.weekAt(m); if (!d) return { ...off, vWeek: true, wkNone: true, wkBack: () => this.goTo('today') };
    const i = all.indexOf(m), turn = (W[d.key] || {}).turn || 0, q = this.weekImg(d, turn), walk = (k) => () => this.openWeek(all[i + k]);
    return { ...off, vWeek: true, wkNone: false, wkImg: q.url, wkWait: !q.url, wkWord: q.bad ? 'This one could not be printed.' : 'Printing', wkAlt: d.title + '. ' + d.dates + '.', wkD: d.dates, wkPaper: 'position:relative;display:flex;align-items:center;justify-content:center;width:344px;height:430px;margin-top:14px;background:' + LOOKS[lookOf(m, turn)][0] + ';color:' + LOOKS[lookOf(m, turn)][1] + ';box-shadow:0 1px 1px rgba(23,24,21,.25),0 10px 18px rgba(23,24,21,.14)',
      wkOlder: i < all.length - 1, wkNewer: i > 0, wkPrev: walk(1), wkNext: walk(-1), wkSave: () => { if (q.blob) this.handOver(q.blob, 'kiri-week-' + d.key + '.png'); }, wkTurn: () => this.setState({ weeks: { ...W, [d.key]: { seen: true, turn: turn + 1 } } }), wkBackT: this.weekFrom === 'archive' ? 'Back to your weeks' : 'Back to Today', wkBack: () => { const to = this.weekFrom || 'today'; this.goTo(to); if (to === 'archive') this.setState({ tab: 'patterns' }); } };
  }

  // ---- the safe copy ---------------------------------------------------------------------------
  copyState(now) { const s = this.state, c = s.copied || {}, L = s.finds.filter((f) => (f.at || 0) > (c.at || 0)), first = L.length ? Math.min(...L.map((f) => f.at || now)) : now, old = (now - first) / DAY; return { c, fresh: L.length, due: (L.length >= 12 || (L.length >= 3 && old >= 14)) && !((c.wait || 0) > now) }; }
  copyVals(v, now, weekOn) {
    if (!this.live) return { copyNow: false }; const s = this.state, q = this.copyState(now), last = q.c.at ? 'Last copy on ' + day(q.c.at) + '.' : 'There is no copy yet.'; if (s.sheet === 'set' && this.safe === undefined) { this.safe = null; const S = navigator.storage; if (S && S.persisted) S.persisted().then((x) => { this.safe = x; this.redraw(0); }).catch(() => {}); }
    return { copyNow: v === 'today' && !weekOn && q.due, cpT: some(q.fresh, 'thing lives', 'things live') + ' only in this phone.', cpS: last + ' If the phone is lost, so are they.', cpGo: () => this.copyOut(), cpLater: () => this.setState({ copied: { ...(s.copied || {}), wait: now + 7 * DAY } }),
      keptCopy: last + (q.c.at ? (q.fresh ? ' ' + some(q.fresh, 'thing', 'things') + ' since.' : ' Nothing new since.') : ''), keptSafe: this.safe === true ? 'The phone has promised not to clear this archive.' : this.safe === false ? 'The phone could clear this archive if it runs out of room.' : '', hasSafe: this.safe === true || this.safe === false,
      whereT: s.where ? 'On' : 'Off', whereOn: s.where ? 'true' : 'false', whereGo: () => this.whereFlip() };
  }
  // ---- where things were, only if somebody wants to
  whereFlip() {
    if (this.state.where) { this.setState({ where: false }); return; } if (!navigator.geolocation) { this.setState({ warn: 'This phone does not share its place.' }); return; }
    navigator.geolocation.getCurrentPosition(() => this.setState({ where: true }), () => this.setState({ where: false, warn: 'The phone did not give its place. You can allow it in its settings.' }), { enableHighAccuracy: false, timeout: 12000, maximumAge: 6e5 });
  }
  placeFind(id) {
    if (!this.state.where || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((p) => { const pos = [p.coords.latitude, p.coords.longitude].map((x) => Math.round(x * 1e4) / 1e4), c = ALL_PLACES.filter((x) => x.point).map((x) => ({ c: x.city, d: apart(x.point, pos) })).sort((a, b) => a.d - b.d)[0]; this.setState({ finds: this.state.finds.map((f) => (f.id === id ? { ...f, pos, city: c && c.d < 60 ? c.c : '', ...(c && c.d < 60 || !CITIES.includes(f.p) ? {} : { p: '' }) } : f)) }); }, () => {}, { enableHighAccuracy: true, timeout: 15000, maximumAge: 6e4 });
  }

  // ---- the search: words, a colour, a city, a kind ------------------------------------------------
  sift(ids, qq) {
    const F = this.state.fq || {}, on = F.c || F.city || F.k; if (!on) return ids; const by = new Map(this.state.finds.map((f) => [f.id, f])), C = this.tones || new Map(), L = qq ? ids : this.state.finds.map((f) => f.id).reverse();
    return L.filter((id) => { const f = by.get(id); return f && (!F.k || f.kind === F.k) && (!F.city || cityOf(f) === F.city) && (!F.c || (C.get(id) && colourName(C.get(id)) === F.c)); });
  }
  siftVals() {
    const s = this.state; if (!this.live || s.q === null || !s.finds.length) return { sift: false }; const F = s.fq || {}, tap = (k, x) => () => this.setState({ fq: { ...F, [k]: F[k] === x ? null : x } }), T = this.tonesFor(s.finds), cols = palette(s.finds, T), cities = [...new Set(s.finds.map(cityOf).filter(Boolean))], kinds = Object.keys(KIND).filter((k) => s.finds.some((f) => f.kind === k)), chip = (on) => 'height:38px;padding:0 11px;border:1px solid ' + (on ? '#171815' : '#A6A79D') + ';background:' + (on ? '#171815' : 'transparent') + ';color:' + (on ? '#F6F4EC' : '#171815') + ';font:400 15px/1 var(--serif)';
    return { sift: cols.length > 0 || cities.length > 1 || kinds.length > 1, siftC: cols.map((c) => ({ aria: c.n + ', ' + some(c.k, 'find', 'finds'), on: F.c === c.n ? 'true' : 'false', go: tap('c', c.n), s: 'width:33px;height:44px;box-sizing:border-box;background:rgb(' + c.rgb.join(',') + ');' + (F.c === c.n ? 'box-shadow:0 0 0 2px #EFEDE4,0 0 0 4px #171815' : 'box-shadow:inset 0 0 0 1px rgba(23,24,21,.18)') })), siftB: (cities.length > 1 ? cities.map((c) => ({ t: c, on: F.city === c ? 'true' : 'false', go: tap('city', c), s: chip(F.city === c) })) : []).concat(kinds.length > 1 ? kinds.map((k) => ({ t: KIND[k], on: F.k === k ? 'true' : 'false', go: tap('k', k), s: chip(F.k === k) })) : []) };
  }
  sifted() { const F = this.state.fq || {}; return !!(F.c || F.city || F.k); }

  // ---- the map -------------------------------------------------------------------------------------
  mapVals(v, IT, openEcho) {
    const s = this.state; if (!this.live || v !== 'archive' || s.tab !== 'map' || s.q !== null || s.samples) return { lMap: false }; const cities = [...new Set(s.finds.slice().reverse().map(mapCity).filter(Boolean))], city = cities.includes(s.mapCity) ? s.mapCity : cities[0] || s.city, K = this.atlasBox; if (!K || K.f !== s.finds || K.c !== city) this.atlasBox = { f: s.finds, c: city, a: atlas(s.finds, city) };
    const A = this.atlasBox.a, at = A.groups[s.mapAt] ? s.mapAt : A.groups.length ? A.groups.reduce((b, g, i) => (g.finds.length > A.groups[b].finds.length ? i : b), 0) : -1, g = A.groups[at], small = (L) => L.slice(0, 40).map((f) => ({ t: IT[f.id].t, img: f.img || '', has: !!f.img, word: f.img ? '' : f.kind === 'note' ? (f.text || '').slice(0, 44) : f.kind === 'sound' ? 'A sound' : '', go: openEcho(f.id) }));
    return { lMap: true, mpCities: cities.length > 1 ? cities.map((c) => ({ t: c, on: c === city ? 'true' : 'false', go: () => this.setState({ mapCity: c, mapAt: -1 }), s: 'flex:none;height:44px;font:400 ' + (c === city ? '24px' : '19px') + '/1 var(--serif);letter-spacing:-.6px;color:' + (c === city ? '#171815' : '#55564E') })) : [], mpOne: cities.length > 1 ? '' : city, mpHills: A.hills.map((d, i) => ({ d: d || 'M-9 -9', w: i % 4 === 3 ? 1.7 : 1, o: Math.min(1, .46 + i * .06) })), mpMarks: A.marks.map(([x, y]) => 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0').join('') || 'M-9 -9',
      mpNames: A.names.map((n) => ({ t: n.t, s: 'position:absolute;' + (n.left ? 'right:' + (397 - n.x).toFixed(0) : 'left:' + (n.x + 7).toFixed(0)) + 'px;top:' + (n.y - 8).toFixed(0) + 'px;font:400 11px/16px var(--mono);white-space:nowrap;background:#173CAD;color:#C3CE79' })), mpScale: !!A.scale, mpKm: A.scale ? A.scale.t : '', mpBar: 'width:' + (A.scale ? A.scale.w.toFixed(0) : 0) + 'px;height:5px;border:1px solid #EFEDE4;border-top:0',
      mpPins: A.groups.map((q, i) => { const z = i === at ? 60 : q.finds.length > 2 ? 48 : 40, f = q.finds.find((x) => x.img); return { img: f ? f.img : '', has: !!f, n: q.finds.length, many: q.finds.length > 1, aria: q.name + ', ' + some(q.finds.length, 'find', 'finds'), on: i === at ? 'true' : 'false', go: () => this.setState({ mapAt: i }), s: 'position:absolute;left:' + (q.xy[0] - z / 2).toFixed(0) + 'px;top:' + (q.xy[1] - z / 2).toFixed(0) + 'px;width:' + z + 'px;height:' + z + 'px;z-index:' + (i === at ? 5 : 2) + ';background:#C3CE79;box-shadow:0 0 0 ' + (i === at ? '3px #C3CE79' : '2px #EFEDE4') }; }),
      mpHas: !!g, mpT: g ? g.name : '', mpN: g ? some(g.finds.length, 'find', 'finds') : '', mpL: g ? small(g.finds) : [], mpLost: A.lost.length > 0, mpLostT: (A.groups.length ? 'Also in ' : 'Somewhere in ') + city, mpLostL: small(A.lost.slice().reverse()), mpNone: !A.n, mpWhere: !s.where, mpHint: 'Walks put your finds on the map. Kiri can also remember the exact place of each new one. It stays in this phone.' };
  }
}
