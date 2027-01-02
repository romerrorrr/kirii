import { DCLogic } from './runtime.js';
import { BANK } from './invitations.js';
import { FIELD, VARIANTS, PHOTO_PLATES } from './field-images.js';
import { familySubject, familyKey, labelsOf } from './species.js';
import { KO, onlyToday } from './almanac.js';
import { zoneOf } from './local.js';

// Today: which leaves each day brings, how they look, and the prints on them
export class Day extends DCLogic {
  bank() { return this.BK || (this.BK = (BANK).trim().split('\n').filter((l) => l && l[0] !== '#').map((l) => { const i = l.indexOf(' | '), a = l.slice(0, i).split(' '), x = (c) => { const q = a.find((v) => v[0] === c); return q ? q.slice(1) : null; }; return { s: a[0][0], g: 'pfsn'.indexOf(a[0][1]), m: a[1], w: x('='), ph: x('@'), visual: x('!'), t: l.slice(i + 3) }; })); }
  // prints made of dots: [image, width, height, o = cut out or p = whole plate, what it is]
  art() { return this.AR || (this.AR = { ...PHOTO_PLATES, noh: ['assets/d_noh.png', 470, 700, 'o', 'Noh mask, 16th c.'], perro: ['assets/d_perro.png', 553, 560, 'o', 'Netsuke, Japan'], silla: ['assets/d_silla.png', 482, 760, 'o', 'Hunzinger, c. 1869'], anfora: ['assets/d_anfora.png', 280, 800, 'o', 'Ixion Painter, 330 BC'], oro: ['assets/d_oro.png', 464, 700, 'o', 'Egypt, 1st c. BC'], inro: ['assets/d_inro.png', 244, 820, 'o', 'Zeshin, inro'], bicho: ['assets/d_bicho.png', 551, 600, 'o', 'Coclé, insect bell'], barca: ['assets/d_barca.png', 637, 600, 'o', 'Enamel inkstand'], wagasa: ['assets/d_wagasa.png', 660, 660, 'o', ''], chochin: ['assets/d_chochin.png', 440, 760, 'o', ''], sensu: ['assets/d_sensu.png', 688, 430, 'o', ''], kaki: ['assets/d_kaki.png', 640, 620, 'o', ''], chawan: ['assets/d_chawan.png', 640, 620, 'o', ''], tsuru: ['assets/d_tsuru.png', 688, 620, 'o', ''], koi: ['assets/d_koi.png', 688, 640, 'o', ''], watch: ['assets/d_watch.png', 560, 760, 'o', ''], radio: ['assets/d_radio.png', 688, 520, 'o', ''], cassette: ['assets/d_cassette.png', 688, 440, 'o', ''], keyhole: ['assets/d_keyhole.png', 420, 760, 'o', ''], okiku: ['assets/d_okiku.png', 688, 720, 'p', 'Hokusai, 1831'], gion: ['assets/d_gion.png', 688, 520, 'p', 'Hiroshige, c. 1834'], flauta: ['assets/d_flauta.png', 688, 620, 'p', 'Yoshitoshi, c. 1883'], fong: ['assets/d_fong.png', 688, 760, 'p', 'Lai Fong, c. 1880'], goya: ['assets/d_goya.png', 688, 470, 'p', 'Goya, c. 1816'], alga: ['assets/d_alga.png', 688, 680, 'p', 'Anna Atkins, cyanotype'], noche: ['assets/d_noche.png', 688, 520, 'p', 'Stieglitz, 1898'], cubo: ['assets/d_cubo.png', 688, 460, 'p', 'Muybridge, motion'], ilsted: ['assets/d_ilsted.png', 688, 660, 'p', 'Ilsted, 1920'], destello: ['assets/d_destello.png', 688, 720, 'p', 'Redon, 1896'], redon: ['assets/d_redon.png', 688, 640, 'p', 'Redon, 1879'], atget: ['assets/d_atget.png', 688, 760, 'p', 'Atget, Paris'], colcha: ['assets/d_colcha.png', 688, 600, 'p', 'Quilt, New York'], mihrab: ['assets/d_mihrab.png', 688, 800, 'p', 'Mihrab, Isfahan'], niebla: ['assets/d_niebla.png', 688, 720, 'p', 'Li Shizhuo, 18th c.'], tinta: ['assets/d_tinta.png', 688, 560, 'p', 'Sesshu, splashed ink'], monte: ['assets/d_monte.png', 688, 780, 'p', 'Zhang Ning'], pez: ['assets/d_pez.png', 688, 420, 'p', 'Bada Shanren, 17th c.'], calaveras: ['assets/d_calaveras.png', 688, 300, 'p', 'Posada, c. 1900'], rostro: ['assets/d_rostro.png', 688, 740, 'p', 'Julia M. Cameron'], leon: ['assets/d_leon.png', 688, 470, 'p', 'Rousseau, 1897'], frasco: ['assets/d_frasco.png', 688, 800, 'p', 'Tiffany, glass'], seigaiha: ['assets/d_seigaiha.png', 688, 620, 'p', ''], moongate: ['assets/d_moongate.png', 688, 720, 'p', ''] }); }
  // old pictures in the public domain, as they are
  old() { return this.OL || (this.OL = { alga: ['assets/k_alga.webp', 'Anna Atkins, cyanotype'], anfora: ['assets/k_anfora.webp', 'Ixion Painter, 330 BC'], atget: ['assets/k_atget.webp', 'Atget, Paris'], colcha: ['assets/k_colcha.webp', 'Quilt, New York'], dague: ['assets/k_dague.webp', 'Daguerreotype, c. 1855'], flauta: ['assets/k_flauta.webp', 'Yoshitoshi, c. 1883'], fong: ['assets/k_fong.webp', 'Lai Fong, c. 1880'], frasco: ['assets/k_frasco.webp', 'Tiffany, glass'], gion: ['assets/k_gion.webp', 'Hiroshige, c. 1834'], hammer: ['assets/k_hammer.webp', 'Hammershøi, 1907'], ilsted: ['assets/k_ilsted.webp', 'Ilsted, 1920'], lalique: ['assets/k_lalique.webp', 'Lalique, glass'], leon: ['assets/k_leon.webp', 'Rousseau, 1897'], mihrab: ['assets/k_mihrab.webp', 'Mihrab, Isfahan'], monte: ['assets/k_monte.webp', 'Zhang Ning'], niebla: ['assets/k_niebla.webp', 'Li Shizhuo, 18th c.'], noche: ['assets/k_noche.webp', 'Stieglitz, 1898'], noh: ['assets/k_noh.webp', 'Noh mask, 16th c.'], okiku: ['assets/k_okiku.webp', 'Hokusai, 1831'], perro: ['assets/k_perro.webp', 'Netsuke, Japan'], redon: ['assets/k_redon.webp', 'Redon, 1879'], rostro: ['assets/k_rostro.webp', 'Julia M. Cameron'], sesshu: ['assets/k_sesshu.webp', 'Sesshu, splashed ink'], silla: ['assets/k_silla.webp', 'Hunzinger, c. 1869'], witte: ['assets/k_witte.webp', 'De Witte, interior'] }); }
  // Rotation is stable for the whole day; the concrete photo key is stored on each leaf.
  variant(key, D, off = [], salt = '') {
    if (!key || !VARIANTS[key]) return key;
    const all = VARIANTS[key], at = ((D + parseInt(this.name(key + salt), 36)) % all.length + all.length) % all.length;
    for (let i = 0; i < all.length; i++) { const k = all[(at + i) % all.length]; if (!off.includes(k)) return k; }
    return all[at];
  }
  visualVariant(key, l, D, off = [], salt = '') {
    const k = this.variant(key, D, off, salt);
    // The new choices for printed objects are real photographs, not synthetic prints.
    // Preserve the wide frame when the chosen photograph is landscape.
    if (PHOTO_PLATES[k] && k !== key) {
      const a = PHOTO_PLATES[k];
      return [k, l === 'lines' ? 'lines' : a[1] > a[2] ? 'plate' : 'photo'];
    }
    return [k, l];
  }
  // which of them belong to each subject: prints | pictures
  goes(m, g, l, D, off) {
    const M = {"chair":"|q_chair q_cafe2","stairs":"|q_stairs","window":"|q_window q_windowcover q_window2","cup":"chawan|q_cafe q_cupcover q_tablecover","door":"moongate keyhole|q_knob q_door","lamp":"chochin|q_lamp","rain":"wagasa|q_umbrella q_rain","wave":"seigaiha|","bottle":"frasco|","fog":"|q_lamp","wire":"|q_wire","road":"|q_rain q_wire","shade":"|q_window q_stairs","knob":"keyhole|q_knob","letter":"|q_letter","clock":"watch|","bird":"tsuru|","stone":"|","thread":"|q_thread","fruit":"kaki|","wind":"sensu|q_wind","paper":"|","mirror":"|q_windowcover","roof":"|q_rain q_wire","moon":"|","glass":"frasco|q_glass q_windowcover","shoe":"|","snow":"|","flower":"|","leaf":"|q_leaf","sun":"|q_window q_stairs"}, A = this.art(), q = (M[m] || '|').split('|'), P = (g === 2 && l !== 'word' ? 'cassette radio' : q[0]).split(' ').filter(Boolean), turn = (x) => { const y = x.filter((k) => k && !off.includes(this.variant(k, D, off, m))); return y.length ? y[(D + this.name(m).length + m.charCodeAt(0)) % y.length] : null; };
    const o = turn(P.filter((k) => A[k][3] === 'o')), p = turn(P.filter((k) => A[k][3] === 'p')), k = turn(q[1].split(' '));
    const T = { photo: [[k, 'photo'], [p, 'plate'], [o, 'object']], plate: [[k, 'photo'], [p, 'plate'], [o, 'object']], object: [[o, 'object'], [k, 'photo'], [p, 'plate']], date: [[p || o, 'date'], [k, 'photo']], lines: [[o, 'lines']] }[l]; const selected = T && T.find((x) => x[0]); return selected ? this.visualVariant(selected[0], selected[1], D, off, m) : [null, { photo: 'print', plate: 'print', object: 'bare' }[l] || l];
  }
  // the same day always gives the same numbers
  dice(a, b) { let h = (a | 0) * 374761393 + (b | 0) * 668265263 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
  name(t) { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0; return (h >>> 0).toString(36); }
  epoch(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  // winter, spring, summer, autumn where the phone is; no seasons near the equator
  season(d, zone) {
    const z = zone || (this.live && zoneOf(this.state.city)) || (this.live ? Intl.DateTimeFormat().resolvedOptions().timeZone || '' : '');
    if (/Bogota|Lima|Guayaquil|Caracas|Panama|Costa_Rica|Singapore|Kuala|Jakarta|Makassar|Manila|Bangkok|Saigon|Ho_Chi|Colombo|Nairobi|Lagos|Accra|Honolulu|Manaus|Fortaleza|Recife|Bahia|Puerto_Rico|Santo_Domingo/.test(z)) return '-';
    const south = /Australia|Auckland|Chatham|Argentina|Buenos|Sao_Paulo|Santiago|Montevideo|Asuncion|Johannesburg|Maputo|Harare|Windhoek|La_Paz|Campo_Grande|Cuiaba|Porto_Velho/.test(z);
    const q = Math.floor(((d.getMonth() * 30.5 + d.getDate() + 10) % 366) / 91.5); return 'wpua'[(q + (south ? 2 : 0)) % 4];
  }
  // Shared layout selection for the live calendar and the review catalogue.
  dressLeaf(o, n, D, y, off = [], opening = false) {
    const LAY = ['plate', 'photo', 'object', 'date', 'plate', 'type', 'photo', 'object', 'numeral', 'plate'];
    const r = this.dice(D, n + 71); let l = o.ph ? 'photo' : o.w && this.dice(D, n + 31) > .3 ? 'word' : o.g === 3 ? 'lines' : LAY[(D * 3 + n * 4) % 10], a = null, ph = o.ph; if (opening) { l = o.ph ? 'photo' : ['photo','object','plate'][Math.abs(D) % 3]; } if (!opening && o.visual === 'type') { l = 'type'; ph = null; } else if (!ph) { [a, l] = this.goes(o.m, o.g, l, D, off); if (l === 'photo') { ph = a; a = null; } } else if (ph !== '*') { ph = this.variant(ph, D, off, o.t); } off.push(a || ph); return { g: o.g, m: o.m, w: o.w, ph, a, t: o.t, of: o.of || null, l, c: Math.floor(r * 3), y, D, id: this.name(o.t) + '-' + D };
  }
  // A number, word or abstract generated pattern is not a cover.
  // The cover must have a concrete photograph or a full existing artwork/engraving.
  isCover(x, finds = []) {
    if (!x) return false;
    if (x.l === 'photo') return x.ph === '*' ? finds.some((f) => f.id === x.of && f.img) : !!(Object.hasOwn(FIELD,x.ph) || Object.hasOwn(this.old(),x.ph) || x.ph === 'porton');
    return ['plate','object'].includes(x.l) && !!x.a && Object.hasOwn(this.art(),x.a);
  }
  coverLeaf(x, D, off, finds) {
    // Keep the exact invitation and its saved identity; only choose its visual treatment.
    const o = this.bank().find((b) => b.t === x.t) || x;
    const f = this.dressLeaf(o, 0, D, x.y, off.slice(), true);
    const restyle = (k,l) => ({ ...x, l, ph: l === 'photo' ? k : null, a: l === 'photo' ? null : k });
    const v = restyle(f.ph || f.a, f.l);
    if (this.isCover(v, finds)) return v;
    // Try the same subject before using a related image from the existing catalogue.
    const [key, layout] = this.goes(x.m, x.g, 'photo', D, []);
    const direct = restyle(key, layout);
    if (this.isCover(direct, finds)) return direct;
    // Some quiet motifs have no dedicated field photograph. Use the existing engraved
    // or photographed related subject, never a bare date or a made-up new photo.
    const fallback = {stone:'moongate',paper:'tsuru',moon:'moongate',shoe:'q_stairs',snow:'q_glass',flower:'q_leaf'};
    const base = Object.hasOwn(fallback,x.m) ? fallback[x.m] : 'q_window';
    const art = this.art()[base], mode = art ? (art[3] === 'o' ? 'object' : 'plate') : 'photo';
    const [k,l] = this.visualVariant(base, mode, D, off, x.t);
    return restyle(k,l);
  }
  // Keep the already torn prefix unchanged. Reorder only today's unfinished stack.
  visualOpening(L, D, start = 0, finds = []) {
    start = Math.max(0,Math.min(L.length,start));
    if (start >= L.length) return L;
    const eligible = (x,i) => i >= start && x.D === D;
    if (eligible(L[start],start) && this.isCover(L[start],finds)) return L;
    let i = L.findIndex((x,i) => eligible(x,i) && x.g < 2 && this.isCover(x,finds));
    if (i < 0) i = L.findIndex((x,i) => eligible(x,i) && this.isCover(x,finds));
    if (i < 0) i = L.findIndex((x,i) => eligible(x,i) && x.g < 2);
    if (i < 0) i = L.findIndex(eligible);
    if (i < 0) return L;
    const M = L.slice(), [x] = M.splice(i,1);
    const cover = this.isCover(x,finds) ? x : this.coverLeaf(x,D,M.map((y) => y.ph || y.a).filter(Boolean),finds);
    M.splice(start,0,cover);
    return M;
  }
  // three leaves for one day, from the date, the season and what is already kept
  pickDay(d, finds, seen) {
    const D = this.epoch(d), S = this.season(d), B = this.bank(), out = [], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], SN = { w: 'Winter', p: 'Spring', u: 'Summer', a: 'Autumn' };
    const OUT = ['door', 'rain', 'wire', 'road', 'shade', 'letter', 'bird', 'stone', 'wind', 'roof', 'stairs', 'moon', 'flower', 'leaf', 'sun', 'snow'], rest = d.getDay() === 0 || d.getDay() === 6;
    const own = finds.filter((f) => f.at), far = (k) => { const L = own.filter((f) => f.kind === k); return L.length ? D - this.epoch(new Date(Math.max(...L.map((f) => f.at)))) : 99; };
    const TAG = Object.create(null), NAMES = new Map(); own.slice(-40).forEach((f) => { for (const t of new Set(labelsOf(f).map((n) => { const key = familyKey(n), name = familySubject(n)?.[0] || NAMES.get(key) || n; NAMES.set(key,name); return name; }))) (TAG[t] = TAG[t] || []).push(f); });
    const top = Object.keys(TAG).filter((n) => TAG[n].length > 2).sort((a, b) => TAG[b].length - TAG[a].length);
    const day = { '0-1': 'Photograph the first light of the year.', '1-29': 'This day is a loan. Keep something from it.', '11-31': 'Keep one thing from this year. Only one.', '5-21': 'Photograph the longest day at its very end.', '11-21': 'Find the light on the shortest day.' }[d.getMonth() + '-' + d.getDate()];
    const off = [], dress = (o, n, y) => this.dressLeaf(o, n, D, y, off, n === 0);
    for (let n = 0; n < 3; n++) {
      if (n === 0 && day) { out.push(dress({ g: 0, m: D % 2 ? 'sun' : 'window', t: day }, n, SN[S] || '')); continue; }
      // now and then the page looks back at what you keep
      if (n === (day ? 1 : 0) && top.length && D % 4 === 2) {
        const c = top[Math.floor(D / 4) % Math.min(2, top.length)], k = TAG[c].length, lc = c.toLowerCase(), subject = familySubject(c), one = subject?.[1];
        const Q = one ? ['You have ' + k + ' ' + lc + '. Find the one that disagrees.', 'Another ' + one + ', but only if it surprises you.', 'You keep ' + lc + '. Today, turn your back to one.', 'Go back to your favourite ' + one + '. Something has changed.', 'Find a ' + one + ' older than all the ones you kept.'] : ['Look again at your collection of ' + lc + '. Find the exception.', 'Keep something for ' + lc + ' that does not quite belong.', 'Go back to a favourite from ' + lc + '. Something has changed.', 'Find a new detail to add to ' + lc + '.', 'Look for a different version of something you kept.'];
        const pic = TAG[c].filter((f) => f.img); out.push(dress({ g: 0, m: subject?.[2] || 'chair', t: Q[Math.floor(D / 4) % 5], ph: pic.length ? '*' : null, of: pic.length ? pic[pic.length - 1].id : null }, n, 'From your archive')); continue;
      }
      const used = out.map((o) => o.t), ms = out.map((o) => o.m), gs = out.map((o) => o.g), quiet = own.length > 4 && far('sound') > 6, mute = own.length > 4 && far('note') > 9;
      const wants = n === 1 ? (quiet ? 2 : mute ? 3 : D % 2 ? 2 : 3) : -1, year = (D + n) % 3 === 1;
      let best = null, bs = -99;
      B.forEach((o, i) => {
        if (used.includes(o.t) || (o.s !== '-' && o.s !== S) || (!n && (o.g > 1 || o.visual === 'type'))) return;
        let v = this.dice(D * 3 + n, i); const k = seen[this.name(o.t)], ago = k === undefined ? 999 : D - k;
        if (ago < 360) v -= 5 + (360 - ago) / 30; if (o.s !== '-') v += year ? 1 : -1;
        if (ms.includes(o.m)) v -= 1; if (o.g > 0 && gs.includes(o.g)) v -= 2; if (wants >= 0) v += o.g === wants ? 2 : 0; else if (o.g > 0) v -= n ? .6 : .25;
        v += (rest === OUT.includes(o.m)) ? .22 : 0; if (n === 0 && o.ph) v += .1;
        if (v > bs) { bs = v; best = o; }
      });
      out.push(dress(best, n, n === 1 && best.g === 2 && quiet ? 'No sound kept lately' : n === 1 && best.g === 3 && mute ? 'No note kept lately' : best.s !== '-' ? SN[S] : rest ? DAY[d.getDay()] + ', go further' : 'Close to where you are'));
    }
    return this.visualOpening(out,D,0,finds);
  }
  // today's three leaves; a new day brings new ones
  dayDeck() {
    const s = this.state, d = this.live ? new Date() : new Date(2027, 0, 2), D = this.epoch(d);
    if (s.deck && s.deck.D === D && s.deck.v === 7) return !this.live || s.deck.city === s.city ? s.deck : this.otherCity(s.deck, d, D);
    // the last leaf of an open day can still become the one that belongs only to today
    if (s.deck && s.deck.D === D && s.deck.v === 6) {
      if (this.revisedFrom === s.deck) return this.revisedDeck;
      const x = s.deck.L[2], free = s.deck.L.length === 3 && s.deck.n < 2 && x && !x.done && !(s.pages || []).some((p) => p.id === x.id);
      this.revisedFrom = s.deck; return this.revisedDeck = { ...s.deck, v: 7, L: free ? this.special(s.deck.L, d, D) : s.deck.L };
    }
    if (s.deck && s.deck.D === D && s.deck.v === 5) {
      if (this.revisedFrom === s.deck) return this.revisedDeck;
      this.revisedFrom = s.deck;
      return this.revisedDeck = { ...s.deck, v: 6, L: this.visualOpening(s.deck.L,D,s.deck.n,s.finds) };
    }
    // A visual revision is not a new day: keep the prompts, IDs, order and progress.
    // Previously kept archive leaves remain their original prints.
    if (s.deck && s.deck.D === D && [2,3,4].includes(s.deck.v)) {
      if (this.revisedFrom === s.deck) return this.revisedDeck;
      const used = [], bank = new Map(this.bank().map((o) => [o.t, o]));
      const L = s.deck.v >= 3 ? s.deck.L : s.deck.L.map((x) => {
        if (x.D !== D || x.of || x.ph === '*' || FIELD[x.ph]) { used.push(x.ph || x.a); return x; }
        const o = bank.get(x.t);
        if (o && o.visual === 'type') return { ...x, l: 'type', ph: null, a: null };
        if (o && o.ph) { used.push(o.ph); return { ...x, l: 'photo', ph: o.ph, a: null }; }
        if (!x.ph && !x.a && !['print','bare'].includes(x.l)) return x;
        const wanted = x.g === 0 && ['print','bare','plate','object','photo'].includes(x.l) ? 'photo' : x.l;
        const [key, l] = this.goes(x.m, x.g, wanted, D, used);
        used.push(key);
        return { ...x, l, ph: l === 'photo' ? key : null, a: l === 'photo' ? null : key };
      });
      const kept = new Set((s.pages || []).map((p) => p.id)), off = [];
      const refreshed = L.map((x) => {
        if (x.D !== D || x.done || x.of || x.ph === '*' || kept.has(x.id)) { off.push(x.ph || x.a); return x; }
        const key = x.ph || x.a;
        if (!VARIANTS[key]) { off.push(key); return x; }
        const [k, l] = this.visualVariant(key, x.l, D, off, x.t);
        off.push(k);
        if (k === key && l === x.l) return x;
        return { ...x, l, ph: l === 'photo' ? k : null, a: l === 'photo' ? null : k };
      });
      this.revisedFrom = s.deck;
      return this.revisedDeck = { ...s.deck, v: 6, L: this.visualOpening(refreshed, D, s.deck.n, s.finds) };
    }
    if (this.made && this.made.D === D && (!this.live || this.made.city === s.city)) return this.made;
    let L = this.pickDay(d, s.finds, s.seen || {}); if (this.live) L = this.special(L, d, D);
    if (!this.live) { const q = (i, g, m, l, t, c, x) => ({ g, m, t, l, c, y: '', D, id: i + '-' + D, ...x }); L.splice(0, 3, q('a', 0, 'chair', 'waiting', 'Find something that looks like it is waiting.', 0), q('d', 0, 'mirror', 'photo', 'Find a face in something that has none.', 2, { ph: 'q_face' }), q('e', 0, 'thread', 'photo', 'Find something ordinary that looks haunted.', 0, { ph: 'q_thread' }), q('b', 0, 'door', 'photo', 'Stand where the light ends.', 0, { ph: 'q_window2' }), q('f', 0, 'lamp', 'object', 'Look for a lamp in the middle of the day.', 1, { a: 'chochin' }), q('g', 0, 'rain', 'photo', 'Tell the weather by what people carry.', 0, { ph: 'q_umbrella' }), q('c', 2, 'glass', 'word', 'Record a sound you usually ignore.', 0, { w: 'hush' }), q('h', 2, 'wire', 'object', 'Record something electric.', 2, { a: 'radio' })); }
    if (!this.live) for (let i=0, off=[]; i<L.length; i++) { const x=L[i], key=x.ph||x.a; if (VARIANTS[key]) { const [k,l]=this.visualVariant(key,x.l,D,off,x.t); L[i]={...x,l,ph:l==='photo'?k:null,a:l==='photo'?null:k}; } off.push(L[i].ph||L[i].a); }
    return this.made = { D, v: this.live ? 7 : 6, n: 0, ...(this.live ? { city: s.city } : {}), L: this.visualOpening(L,D,0,s.finds) };
  }
  // the same day in another city: what was done or kept stays, and the rest is chosen again for the new place
  otherCity(deck, d, D) {
    const s = this.state, key = s.city + '|' + D; if (this.movedFrom === deck && this.movedKey === key) return this.movedDeck;
    const seen = Object.fromEntries(Object.entries(s.seen || {}).filter((q) => q[1] !== D)), fresh = this.visualOpening(this.special(this.pickDay(d, s.finds, seen), d, D), D, 0, s.finds), kept = new Set((s.pages || []).map((p) => p.id)), stay = (x, i) => x.done || i < deck.n || kept.has(x.id);
    const held = new Set(deck.L.filter(stay).map((x) => x.t)), L = deck.L.map((x, i) => (stay(x, i) ? x : fresh[i] && !held.has(fresh[i].t) ? fresh[i] : fresh.find((q) => !held.has(q.t) && !fresh.slice(0, deck.L.length).includes(q)) || (x.k ? fresh.find((q) => !held.has(q.t)) || x : x)));
    this.movedFrom = deck; this.movedKey = key; return this.movedDeck = { ...deck, city: s.city, L };
  }
  // one of the three may belong to this day alone: a small season, a moon, a market, the hour of the light
  special(L, d, D) {
    const o = onlyToday(this.state.city, d.getTime()); if (!o || L.length < 3) return L;
    const x = this.dressLeaf(o, 2, D, o.y, L.slice(0, 2).map((q) => q.ph || q.a)); return L.slice(0, 2).concat([{ ...x, k: o.k, ...(o.ko !== undefined ? { ko: o.ko } : {}), ...(o.place ? { place: o.place } : {}) }]);
  }
  // what the archive says about you, once there is enough in it
  habit(IT, MEM) {
    const W = { Chairs: 'You keep stopping for chairs.', Tables: 'You keep coming back to tables.', Doorways: 'You are always near a doorway.', Windows: 'You look at windows more than through them.', Cups: 'You have a soft spot for cups.' };
    const c = MEM && Object.keys(MEM).sort((a, b) => MEM[b].length - MEM[a].length)[0], ids = c ? MEM[c].filter((id) => IT[id] && IT[id].img).slice(-3).reverse() : [];
    return { hab: ids.length > 2, habT: (Object.hasOwn(W,c) ? W[c] : '') || 'You keep coming back to ' + (c || '').toLowerCase() + '.', habC: c || '', habP: ids.length > 2 ? ids.map((id, i) => ({ img: IT[id].img, s: 'object-fit:cover;width:' + [150, 104, 78][i] + 'px;height:' + [124, 96, 70][i] + 'px' })) : [] };
  }
  // the dot meter under Sound and Note: loudness, or how much paper is left
  dots() {
    const s = this.state; if (this.view() !== 'capture' || s.mode < 2) return { dotA: 'M0 0', dotB: 'M0 0', dotT: '' }; let A = '', B = '';
    if (s.mode === 2) { const lv = this.ear ? this.ear.lv : s.rec ? Array.from({ length: s.rec.n }, (x, i) => Math.abs(Math.sin(i * .37) * .5 + Math.sin(i * .083) * .5) * .9) : [], l = lv.slice(-43); for (let i = 0; i < 43; i++) { const x = 4 + i * 8; A += 'M' + x + ' 60V3'; const v = l[i - 43 + l.length]; if (v !== undefined) B += 'M' + x + ' 60V' + (60 - Math.round(Math.min(1, v) * 7) * 8 - .1); } return { dotA: A, dotB: B || 'M-9 -9', dotG: '0 8', dotT: s.rec ? 'listening' : 'up to ' + (this.live ? 30 : 12) + ' seconds' }; }
    const n = s.note.length; for (let y = 0; y < 4; y++) { A += 'M4 ' + (12 + y * 12) + 'H341'; const k = Math.min(40, n - y * 40); if (k > 0) B += 'M4 ' + (12 + y * 12) + 'H' + (4 + (k - 1) * 8.6 + .1).toFixed(1); } return { dotA: A, dotB: B || 'M-9 -9', dotT: 160 - n + ' letters left', dotG: '0 8.6' };
  }
  newDay() { const s = this.state, k = this.dayDeck(); if (!this.live || s.deck === k) return; if (s.deck && s.deck.D === k.D) { this.setState({ deck: k }); return; } const seen = {}; Object.keys(s.seen || {}).forEach((q) => { if (k.D - s.seen[q] < 420) seen[q] = s.seen[q]; }); k.L.forEach((L) => { seen[this.name(L.t)] = k.D; }); this.setState({ deck: k, seen, torn: -1, ask: null }); }
  rows(t, z, ls, w) { const g = (this.mc || (this.mc = document.createElement('canvas'))).getContext('2d'); g.font = '400 ' + z + 'px Georgia,Gelasio,serif'; let n = 1, x = 0; const sp = g.measureText(' ').width + ls; t.split(' ').forEach((q) => { const k = g.measureText(q).width + q.length * ls; if (x && x + k > w) { n++; x = 0; } x += k + sp; }); return n; }
  // how one leaf looks: nine art directions, one set of flags for the template
  // the small leaves in the archive are the same leaves, made smaller
  miniFace(L, IT, i) { const f = this.face(L, IT); return { ...f, im: (f.im || '').replace('image-rendering:pixelated', ''), rule: (f.rule || '').replace('transparent 0 31px,rgba(23,60,173,.42) 31px 32px', 'transparent 0 28px,rgba(23,60,173,.5) 30px,transparent 32px'), box: 'position:relative;width:165px;height:241px;overflow:hidden;box-shadow:0 1px 1px rgba(23,24,21,.25),0 6px 10px rgba(23,24,21,.13);transform:rotate(' + [-.7, .9, .5, -1][i % 4] + 'deg)', aria: 'Put back on Today: ' + L.t }; }
  face(L, IT) {
    const d = new Date(L.D * 864e5), two = (n) => String(n).padStart(2, '0'), DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const RGB = [[118, 29, 41], [23, 60, 173], [23, 24, 21]], HEX = ['#761D29', '#173CAD', '#171815'], CR = [239, 237, 228], n = L.t.length, long = Math.max(...L.t.split(' ').map((q) => q.length)), fit = (a, room) => Math.round(Math.min(a, room / (long * .5)));
    const PH = { porton: 'assets/porton.webp' }, A = L.a && this.art()[L.a], OL = FIELD[L.ph] || this.old()[L.ph], JP = { chair: '椅子', stairs: '階段', window: '窓', cup: '器', door: '扉', lamp: '灯', rain: '雨', wave: '波', bottle: '瓶', fog: '霧', wire: '線', road: '道', shade: '木陰', knob: '取手', letter: '文字', clock: '時', bird: '鳥', stone: '石', thread: '糸', fruit: '実', wind: '風', paper: '紙', mirror: '鏡', roof: '屋根', moon: '月', glass: '硝子', shoe: '足跡', snow: '雪', flower: '花', leaf: '葉', sun: '陽' };
    const own = L.of ? IT[L.of] && IT[L.of].img : null, pic = L.ph === '*' ? own : OL ? OL[0] : PH[L.ph]; let l = L.ko !== undefined && KO[L.ko] ? 'ko' : L.l; if (l === 'photo' && !pic || (l === 'plate' || l === 'object') && !A) l = 'print';
    const col = HEX[L.c], serif = 'var(--serif)', f = { dn: two(d.getUTCDate()), dw: DAY[d.getUTCDay()], dm: MON[d.getUTCMonth()], ds: two(d.getUTCDate()) + ' ' + MON[d.getUTCMonth()].slice(0, 3), dy: d.getUTCFullYear(), t: L.t, jp: l === 'photo' && L.ph === 'porton' ? '光の端' : JP[L.m], y: L.y, why: /^(From|No )/.test(L.y || '') ? L.y : '', nojp: /^(From|No )/.test(L.y || '') ? L.y : null, jx: /^(From|No )/.test(L.y || '') ? '56px' : '24px', done: L.done ? 'observed ' + L.done : null, cr: [A ? A[4] : OL ? OL[1] : ''].map((c) => c === 'Pexels' ? '' : c)[0] };
    ['waiting', 'date', 'photo', 'print', 'bare', 'type', 'numeral', 'word', 'lines', 'plate', 'object', 'ko'].forEach((q) => { f[q] = q === l; });
    const dark = l === 'photo' || l === 'print' || (l === 'word' && L.c === 2);
    f.stamp = 'position:absolute;left:19px;bottom:15px;padding:4px 7px;border:1.5px solid;transform:rotate(-3deg);font:500 12px/1.2 var(--mono);color:' + (dark ? '#EFEDE4;background:' + (l === 'word' ? '#173CAD' : col) : '#761D29;background:#F6F4EC');
    const gr = L.c === 2 ? '#C3CE79' : '#F6F4EC', mix = 'mix-blend-mode:multiply;', dn = L.done ? 30 : 0;
    // a small season: the year as a ring of 72 dots, and the five days we are in
    if (l === 'ko') {
      const K = KO[L.ko], q = Math.floor(L.ko / 18), [bg, ink, hot] = [['#C3CE79', '#171815', '#761D29'], ['#173CAD', '#EFEDE4', '#C3CE79'], ['#761D29', '#EFEDE4', '#C3CE79'], ['#F6F4EC', '#171815', '#761D29']][q], P = (i, R) => { const a = (i - 54) / 72 * Math.PI * 2; return (172 + Math.cos(a) * R).toFixed(1) + ' ' + (188 + Math.sin(a) * R).toFixed(1); };
      f.bg = 'position:absolute;inset:0;overflow:hidden;background:' + bg + ';color:' + ink; f.ring = Array.from({ length: 72 }, (_, i) => (i === L.ko ? '' : 'M' + P(i, 142) + 'h0' + (i % 18 === 0 ? 'M' + P(i, 130) + 'h0' : ''))).join(''); f.hot = 'M' + P(L.ko, 142) + 'h0'; f.ink = ink; f.hotInk = hot; f.kj = [...K.jp]; f.kt = 188 - f.kj.length * 26 + 'px'; f.en = K.en;
      // the words keep clear of the name of the season, which ends at 362: they shrink before they touch it
      let z = fit(n < 40 ? 38 : n < 56 ? 34 : 30, 306); while (z > 22 && this.rows(L.t, z, -1.5, 304) * z * 1.02 > (L.done ? 76 : 104)) z--; f.h = 'position:absolute;left:20px;width:306px;bottom:' + (L.done ? 54 : 26) + 'px;font:400 ' + z + 'px/1.02 ' + serif + ';letter-spacing:-1.5px';
    }
    // a whole plate, printed to the edge: above the words or below them
    if (l === 'plate') { const up = this.dice(L.D, 9 + L.c) < .6, lo = n < 32 ? 50 : n < 48 ? 42 : 36, room = 502 - (up ? 98 : 92) - dn - 344 * A[2] / A[1]; let z = fit(62, 306); while (z > lo && this.rows(L.t, z, -2, 304) * z > room) z--; const th = this.rows(L.t, z, -2, 304) * z, hh = Math.min(Math.round(344 * A[2] / A[1]), 502 - th - (up ? 76 : 96) - dn); f.bg = 'position:absolute;inset:0;overflow:hidden;color:#171815;background:' + gr; f.img = A[0]; f.im = 'position:absolute;left:0;' + (up ? 'top:0' : 'bottom:' + dn * 1.7 + 'px') + ';width:344px;height:' + hh + 'px;object-fit:cover;object-position:50% ' + (L.a === 'okiku' || L.a === 'noh' ? 0 : 50) + '%;' + mix; f.tag = 'position:absolute;left:0;top:' + (up ? 0 : 14) + 'px;padding:' + (up ? '22px 14px 10px' : '8px 14px 6px') + ' 20px;font:400 13px/1.5 var(--mono);background:' + gr; f.line = up; f.h = 'position:absolute;left:20px;width:308px;' + (up ? 'bottom:' + (34 + (dn && 16)) + 'px' : 'top:58px') + ';font:400 ' + z + 'px/1 ' + serif + ';letter-spacing:-2px;color:' + (L.c === 1 ? '#173CAD' : L.c ? '#171815' : '#761D29'); f.cap = 'position:absolute;right:16px;font:400 12px/1.3 var(--mono);' + (up ? 'top:' + (hh + 9) + 'px' : 'top:24px'); f.ttl = up ? 'position:absolute;left:20px;font:500 15px/1.1 var(--jp);letter-spacing:.2em;top:' + (hh + 8) + 'px' : 'display:none'; }
    // one thing, cut out, next to the number of the day
    if (l === 'object') { const z = fit(n < 32 ? 44 : n < 48 ? 38 : 33, 306), th = this.rows(L.t, z, -1.7, 304) * z, tall = A[2] > A[1] * 1.25, y = tall ? 22 : 128, k = Math.min((tall ? 226 : 318) / A[1], (502 - th - 54 - (dn && 16) - y) / A[2]), w = Math.round(A[1] * k); f.bg = 'position:absolute;inset:0;overflow:hidden;color:#171815;background:' + gr; f.num = 'position:absolute;left:14px;top:18px;font:400 148px/1 ' + serif + ';letter-spacing:-11px;font-variant-numeric:lining-nums;color:' + (L.c === 1 ? '#173CAD' : '#761D29'); f.img = A[0]; f.im = 'position:absolute;right:' + (tall ? Math.round((226 - w) * .25) - 2 : Math.round((344 - w) * .36)) + 'px;top:' + y + 'px;width:' + w + 'px;' + mix; f.tag = 'position:absolute;font:400 13px/1.5 var(--mono);' + (tall ? 'left:20px;top:172px' : 'right:18px;top:30px;text-align:right'); f.cap = 'position:absolute;font:400 12px/1.3 var(--mono);left:20px;' + (tall ? 'top:252px;width:88px' : 'display:none'); f.h = 'position:absolute;left:20px;width:308px;bottom:' + (34 + (dn && 16)) + 'px;font:400 ' + z + 'px/1 ' + serif + ';letter-spacing:-1.7px'; }
    if (l === 'date') { const z = n > 52 ? 30 : 35; f.num = 'position:absolute;left:16px;top:20px;font:400 148px/1 ' + serif + ';letter-spacing:-11px;font-variant-numeric:lining-nums;color:' + col; f.h = 'position:absolute;left:20px;top:184px;width:306px;font:400 ' + z + 'px/1.04 ' + serif + ';letter-spacing:-1.4px'; f.img = this.ink(L, 132, 86, RGB[L.c]); f.im = 'position:absolute;left:20px;top:299px;width:264px;height:172px;image-rendering:pixelated'; if (A) { const o = A[3] === 'o'; f.img = A[0]; f.im = 'position:absolute;left:20px;top:' + (o ? 290 : 299) + 'px;width:264px;height:' + (o ? 196 : 180) + 'px;object-fit:' + (o ? 'contain;object-position:0 50%;' : 'cover;') + mix; } }
    if (l === 'photo') { const big = n < 30; f.bg = 'position:absolute;inset:0;color:#EFEDE4;background:' + col; f.img = pic; f.im = 'position:absolute;left:116px;top:12px;width:228px;object-fit:cover;height:' + (big ? 372 : 322) + 'px'; f.h = 'position:absolute;left:20px;width:306px;' + (big ? 'top:318px;font:400 47px/.98 ' : 'bottom:' + (L.done ? 54 : 42) + 'px;font:400 ' + (n > 46 ? 34 : 39) + 'px/1.02 ') + serif + ';letter-spacing:' + (big ? -2.2 : -1.6) + 'px'; }
    if (l === 'print') { f.bg = 'position:absolute;inset:0;color:#EFEDE4;background:' + col; f.tag = 'position:absolute;left:0;top:12px;padding:12px 14px 10px 20px;font:400 13px/1.5 var(--mono);background:' + col; const z = fit(n < 34 ? 47 : n < 52 ? 39 : 34, 306), hh = Math.min(172, Math.round((502 - 74 - (L.done ? 14 : 0) - this.rows(L.t, z, -1.9, 304) * z) / 2)); f.img = this.ink(L, 172, hh, CR, 'neg'); f.im = 'position:absolute;left:0;top:12px;width:344px;height:' + hh * 2 + 'px;image-rendering:pixelated'; f.h = 'position:absolute;left:20px;bottom:' + (L.done ? 50 : 36) + 'px;width:306px;font:400 ' + z + 'px/1 ' + serif + ';letter-spacing:-1.9px'; }
    if (l === 'bare') { const r = this.dice(L.D, 5), p = r < .34 ? [20, 250] : r < .67 ? [152, 178] : [98, 268]; f.img = this.ink(L, 148, 100, RGB[L.c]); f.im = 'position:absolute;left:' + p[0] + 'px;top:' + p[1] + 'px;width:148px;height:100px;image-rendering:pixelated'; f.h = 'position:absolute;left:' + p[0] + 'px;top:' + (p[1] + 114) + 'px;width:' + (344 - p[0] - 22) + 'px;max-width:232px;font:400 23px/1.1 ' + serif + ';letter-spacing:-.8px'; }
    if (l === 'type') { const z = fit(n < 32 ? 68 : n < 46 ? 57 : 48, 308); f.bg = 'position:absolute;inset:0;background:' + (L.c === 2 ? '#C3CE79' : '#F6F4EC') + ';color:' + (L.c === 2 ? '#171815' : col); f.h = 'position:absolute;left:18px;top:74px;width:312px;font:400 ' + z + 'px/.94 ' + serif + ';letter-spacing:' + (-z * .05).toFixed(1) + 'px'; }
    // the number of the day, cut out of a photograph of its subject and pressed with one ink
    if (l === 'numeral') { const [k] = this.goes(L.m, L.g, 'photo', L.D, []), P = FIELD[k] || this.old()[k] || FIELD.q_window, flat = (c) => 'linear-gradient(' + c + ',' + c + ')'; f.numBg = 'position:absolute;left:12px;top:52px;width:332px;height:290px;font:400 292px/290px ' + serif + ';letter-spacing:-21px;font-variant-numeric:lining-nums;white-space:nowrap;color:transparent;background:' + flat('#C2BDAE') + ',' + flat(col) + ',url(' + P[0] + ') 50% 50%/cover;background-blend-mode:multiply,screen,normal;-webkit-background-clip:text;background-clip:text'; f.h = 'position:absolute;left:20px;bottom:' + (L.done ? 54 : 40) + 'px;width:306px;font:400 ' + (n > 50 ? 33 : 38) + 'px/1.03 ' + serif + ';letter-spacing:-1.5px'; }
    if (l === 'word') { const k = L.w.length, v = L.c; f.v0 = v === 0; f.v1 = v === 1; f.v2 = v === 2; f.w = L.w; f.bg = 'position:absolute;inset:0;overflow:hidden;background:' + (v === 2 ? '#173CAD;color:#EFEDE4' : '#F6F4EC');
      const q = Math.round(142 * Math.min(1, 3.9 / k)), wd = 'position:absolute;left:0;top:0;'; f.wb = 'position:absolute;left:' + (168 + (142 - q) * .5) + 'px;top:34px;transform-origin:0 0;transform:scaleY(1.62);font:400 ' + q + 'px/1.3 ' + serif + ';letter-spacing:' + (-q * .07) + 'px;writing-mode:vertical-rl;height:280px;width:160px'; f.w1 = wd + 'filter:blur(13px);opacity:.75'; f.w2 = wd + 'filter:blur(2.5px);-webkit-mask:linear-gradient(#000 20%,transparent 82%);mask:linear-gradient(#000 20%,transparent 82%)';
      const e = Math.round(Math.min(150, 560 / k)); f.echo = [0, 1, 2, 3, 4, 5].map((i) => ({ s: 'position:absolute;left:12px;top:' + (64 + i * 38) + 'px;font:400 ' + e + 'px/1 ' + serif + ';letter-spacing:' + (-e * .06) + 'px;white-space:nowrap;color:#173CAD;opacity:' + [1, .62, .42, .27, .16, .09][i] + ';filter:blur(' + i * 1.5 + 'px)' }));
      f.hg = [0, 1, 2].map((i) => ({ s: 'position:absolute;left:' + (-14 - i * 9) + 'px;top:' + (70 + i * 13) + 'px;font:400 232px/1 ' + serif + ';letter-spacing:-15px;white-space:nowrap;' + (i ? 'color:transparent;-webkit-text-stroke:1px rgba(239,237,228,' + (i === 1 ? .7 : .35) + ')' : '') }));
      f.h = 'position:absolute;left:20px;' + (v ? 'bottom:' + (L.done ? 52 : 26) + 'px;width:290px;font:400 36px/1.04 ' : 'top:326px;width:' + (n > 40 ? 200 : 168) + 'px;font:400 29px/1.08 ') + serif + ';letter-spacing:-1.2px'; }
    if (l === 'lines') { f.h = 'position:absolute;left:34px;top:80px;width:284px;padding:0 16px 7px 10px;background:#F6F4EC;font:400 ' + (n > 50 ? 31 : 35) + 'px/32px ' + serif + ';letter-spacing:-1.3px'; f.rule = 'position:absolute;left:0;right:0;top:86px;bottom:0;background:repeating-linear-gradient(transparent 0 31px,rgba(23,60,173,.42) 31px 32px)'; f.pic = !!A || L.c !== 2; if (f.pic) { f.img = this.ink(L, 148, 100, RGB[L.c]); f.im = 'position:absolute;right:20px;bottom:' + (L.done ? 54 : 32) + 'px;width:148px;height:95px;object-fit:cover;background:#F6F4EC;image-rendering:pixelated'; if (A) { f.img = A[0]; f.im = 'position:absolute;right:20px;bottom:' + (L.done ? 54 : 30) + 'px;width:190px;height:180px;object-fit:contain;object-position:100% 100%;' + mix; } } }
    return f;
  }
  // ---- small scenes, drawn in greys and printed as ink dots ------------------
  scene(m, c, w, h, R) {
    const u = Math.min(w, h), g = (v) => { const q = Math.round(255 * (1 - v)); return 'rgb(' + q + ',' + q + ',' + q + ')'; }, T = Math.PI * 2;
    const P = (p, v) => { c.fillStyle = typeof v === 'number' ? g(v) : v; c.beginPath(); for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); c.fill(); };
    const B = (x, y, a, b, v) => { c.fillStyle = typeof v === 'number' ? g(v) : v; c.fillRect(x, y, a, b); };
    const S = (v, k) => { c.strokeStyle = g(v); c.lineWidth = k; c.lineCap = c.lineJoin = 'round'; }, Ln = (p, v, k) => { S(v, k); c.beginPath(); for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); c.stroke(); };
    const O = (x, y, r, v, ry, a) => { c.fillStyle = typeof v === 'number' ? g(v) : v; c.beginPath(); c.ellipse(x, y, r, ry || r, a || 0, 0, T); c.fill(); };
    const V = (x, y, X, Y, a) => { const q = c.createLinearGradient(x, y, X, Y); a.forEach((v, i) => q.addColorStop(i / (a.length - 1), g(v))); return q; };
    const Q = (x, y, r, a, ox, oy) => { const q = c.createRadialGradient(x + (ox || 0), y + (oy || 0), 0, x, y, r); a.forEach((v, i) => q.addColorStop(i / (a.length - 1), g(v))); return q; };
    const I = {
      chair() { B(0, h * .72, w, h * .3, V(0, h * .72, 0, h, [.42, .05])); B(0, 0, w, h * .72, V(0, 0, w, 0, [.3, .04])); const x = w * .56, y = h * .78, k = u * .3; P([x - k * .55, y, x + k * .6, y, x - k * 2.3, h, x - k * 3.5, h], .6); for (let i = 0; i < 5; i++) B(x - k * .5 + i * k * .22, y - k * 2, k * .12, k * 1.15, .95); B(x - k * .56, y - k * 2.06, k * 1.12, k * .15, 1); P([x - k * .58, y - k * .92, x + k * .58, y - k * .92, x + k * .72, y - k * .7, x - k * .72, y - k * .7], 1); B(x - k * .68, y - k * .7, k * .11, k * .98, 1); B(x + k * .57, y - k * .7, k * .11, k * .98, 1); B(x - k * .5, y - k * .7, k * .08, k * .7, .8); B(x + k * .42, y - k * .7, k * .08, k * .7, .8); },
      stairs() { B(0, 0, w, h, V(0, 0, w, h, [0, .25])); const n = 7, a = w / n, b = h * .9 / n; for (let i = 0; i < n; i++) { const x = i * a, y = h - (i + 1) * b; B(x, y, w - x, b + 1, V(x, 0, w, 0, [.95, .5])); B(x, y, w - x, b * .22, .06); } },
      window() { B(0, 0, w, h, V(0, 0, w, h, [.96, .62])); const x = w * .2, y = h * .14, a = w * .24, b = h * .32, k = h * .17; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const X = x + i * a * 1.1 + j * k * .8, Y = y + j * b * 1.12 + i * k * .5; P([X, Y, X + a, Y + k * .46, X + a + k * .74, Y + b + k * .46, X + k * .74, Y + b], V(X, Y, X, Y + b, [0, .1])); } },
      cup() { const x = w * .54, y = h * .52, r = u * .43; B(0, 0, w, h, V(0, 0, w, h, [.04, .2])); O(x + r * .22, y + r * .2, r * 1.02, .55); O(x, y, r, Q(x, y, r, [.2, .02, .16], -r * .3, -r * .3)); O(x + r * .68, y - r * .44, r * .2, .9); O(x + r * .68, y - r * .44, r * .1, .1); O(x + r * .1, y + r * .1, r * .6, .5); O(x, y, r * .6, .02); S(.95, r * .03); c.beginPath(); c.arc(x, y, r * .6, 0, T); c.stroke(); O(x, y, r * .5, Q(x, y, r * .5, [.6, .98, 1], -r * .2, -r * .24)); },
      door() { B(0, 0, w, h, V(0, 0, w, 0, [.98, .8])); const x = w * .5, a = u * .3, t = h * .1, b = h * .7; B(x - a * .5, t, a, b, V(0, t, 0, t + b, [0, .12])); P([x + a * .5, t, x + a * 1.15, t - h * .05, x + a * 1.15, t + b + h * .1, x + a * .5, t + b], V(x + a * .5, 0, x + a * 1.2, 0, [.9, .45])); P([x - a * .5, t + b, x + a * .5, t + b, x - a * .1, h, x - a * 2.3, h], V(0, t + b, 0, h, [.02, .5])); O(x + a * 1.02, t + b * .55, a * .04, 0); },
      lamp() { B(0, 0, w, h, .97); const x = w * .5, y = h * .3, k = u * .2; P([x - k * .8, y, x + k * .8, y, w * .96, h, w * .04, h], V(0, y, 0, h, [0, .25, .55])); O(x, h * .96, w * .4, V(0, h * .86, 0, h, [.02, .1]), h * .09); Ln([x, 0, x, y - k], .25, 1.4); P([x - k * .22, y - k, x + k * .22, y - k, x + k * 1.05, y, x - k * 1.05, y], V(x - k, 0, x + k, 0, [.3, .75])); },
      rain() { B(0, 0, w, h, V(0, 0, 0, h, [.5, .12, .3])); for (let i = 0; i < w * .9; i++) { const x = R() * w * 1.2, y = R() * h * .8, l = u * (.06 + R() * .2); Ln([x, y, x - l * .22, y + l], .5 + R() * .5, .6 + R() * 1.1); } for (let i = 0; i < 6; i++) { const x = w * (.08 + i * .17), y = h * (.84 + R() * .12), r = u * (.05 + R() * .1); for (let j = 1; j < 3; j++) { S(.95, 1); c.beginPath(); c.ellipse(x, y, r * j * .7, r * j * .22, 0, 0, T); c.stroke(); } } },
      wave() { for (let j = 0; j < 13; j++) { const y = h * (j + .4) / 12.5; S(1, u * (.012 + .004 * j)); c.beginPath(); for (let x = -2; x <= w + 2; x += 2) { const a = u * .055 * Math.sin(x / w * 7 + j * .55) * (1 + Math.sin(x / w * 2.2 + j * .2)); c[x < 0 ? 'moveTo' : 'lineTo'](x, y + a); } c.stroke(); } },
      bottle() { B(0, h * .8, w, h * .2, V(0, h * .8, 0, h, [.5, .1])); [[.24, .2, .78, .2], [.5, .24, .58, .36], [.76, .18, .9, .09]].forEach((b, i) => { const x = w * b[0], a = u * b[1], t = h * (.9 - b[2] * .9) + h * .02, e = h * .86, n = a * .3; const f = V(x - a / 2, 0, x + a / 2, 0, [[.9, .1, .5, .98], [.5, .05, .3, .7], [1, .55, .8, 1]][i]); c.fillStyle = f; c.beginPath(); c.moveTo(x - n / 2, t); c.lineTo(x + n / 2, t); c.lineTo(x + n / 2, t + (e - t) * .26); c.quadraticCurveTo(x + a / 2, t + (e - t) * .32, x + a / 2, t + (e - t) * .46); c.lineTo(x + a / 2, e); c.lineTo(x - a / 2, e); c.lineTo(x - a / 2, t + (e - t) * .46); c.quadraticCurveTo(x - a / 2, t + (e - t) * .32, x - n / 2, t + (e - t) * .26); c.fill(); B(x - n * .62, t - h * .012, n * 1.24, h * .035, .95); }); },
      fog() { B(0, 0, w, h, V(0, 0, 0, h, [.34, .06, 0])); O(w * .7, h * .24, u * .09, 0); for (let j = 0; j < 4; j++) { const y = h * (.38 + j * .15), v = .2 + j * .25, p = [0, h]; for (let x = 0; x <= w; x += 3) p.push(x, y + Math.sin(x / w * (5 + j * 1.7) + j * 2.1) * u * .07 + Math.sin(x / w * 17 + j) * u * .018); p.push(w, h); P(p, V(0, y - u * .06, 0, y + h * .2, [v, v * .1])); } },
      wire() { B(0, 0, w, h, V(0, 0, w, h, [.02, .26])); const x = w * .74; B(x, h * .06, u * .035, h, .98); B(x - u * .17, h * .13, u * .38, u * .028, .98); B(x - u * .13, h * .24, u * .3, u * .024, .98); [[.13, .5], [.16, .58], [.24, .76], [.27, .88]].forEach((q, i) => { S(1, 1 + i * .25); c.beginPath(); c.moveTo(-4, h * (q[0] + .12)); c.quadraticCurveTo(w * .36, h * q[1], x + (i % 2 ? .14 : -.14) * u, h * q[0]); c.quadraticCurveTo(w * .94, h * (q[0] + .12), w + 4, h * (q[0] - .03)); c.stroke(); }); [.2, .26, .44].forEach((q) => { O(w * q, h * (.315 + q * .02), u * .024, 1, u * .034, .3); }); },
      road() { const y = h * .36, x = w * .6; B(0, 0, w, y, V(0, 0, 0, y, [.3, 0])); B(0, y, w, h, V(0, y, 0, h, [.1, .32])); P([x - 1, y, x + 1, y, w * 1.06, h, -w * .1, h], V(0, y, 0, h, [.5, 1])); for (let i = 0; i < 6; i++) { const a = Math.pow(i / 6, 2), b = Math.pow((i + .55) / 6, 2), f = (t, k) => x + (w * .48 - x) * t + k * (.5 + t * w * .022), Y = (t) => y + (h - y) * t; P([f(a, -1), Y(a), f(a, 1), Y(a), f(b, 1), Y(b), f(b, -1), Y(b)], 0); } },
      shade() { B(0, 0, w, h, V(0, 0, w, h, [0, .2])); for (let i = 0; i < 4; i++) { c.save(); c.translate(w * (1.04 - i * .3), -h * .06); c.rotate(1.95 + (i % 2) * .22 - i * .09); const l = h * (.98 - i * .1); S(.8, u * .012); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, u * .08, l, 0); c.stroke(); for (let j = 1; j < 8; j++) for (let k = -1; k < 2; k += 2) { c.save(); c.translate(j / 7.6 * l, u * .05 * Math.sin(j / 7.6 * 3)); c.rotate(k * .82); const q = u * (.1 - j * .006); O(q, 0, q, .55 + R() * .45, q * .36); c.restore(); } c.restore(); } },
      knob() { B(0, 0, w, h, .1); const n = Math.max(3, Math.round(w / u * 3)), r = w / n * .33, rows = Math.max(2, Math.round(h / (w / n))), hit = Math.floor(R() * n * rows); for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const x = w * (i + .5) / n, y = h * (j + .5) / rows, on = j * n + i === hit; O(x + r * .25, y + r * .3, r, .6); O(x, y, r, on ? 1 : Q(x, y, r, [0, .12, .55], -r * .3, -r * .35)); O(x, y, r * .12, on ? 0 : .9); } },
      letter() { const l = 'RagkSQ&e'[Math.floor(R() * 8)]; B(0, 0, w, h, V(0, 0, w, h, [0, .22])); c.fillStyle = V(0, 0, w * .6, h, [1, .95, .55]); c.font = '400 ' + u * 1.75 + 'px Georgia,Gelasio,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(l, w * .5, h * (/[agkeQ]/.test(l) ? .42 : .52)); },
      clock() { const x = w * .5, y = h * .5, r = u * .43; B(0, 0, w, h, V(0, 0, w, h, [.05, .4])); O(x + r * .14, y + r * .18, r, .85); O(x, y, r, Q(x, y, r, [0, .04, .2], -r * .3, -r * .3)); for (let i = 0; i < 12; i++) { const a = i / 12 * T, k = i % 3 ? .88 : .78; Ln([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, x + Math.cos(a) * r * .94, y + Math.sin(a) * r * .94], 1, i % 3 ? 1 : 2.2); } const a = R() * T, b = R() * T; Ln([x, y, x + Math.cos(a) * r * .5, y + Math.sin(a) * r * .5], 1, r * .07); Ln([x, y, x + Math.cos(b) * r * .74, y + Math.sin(b) * r * .74], 1, r * .035); O(x, y, r * .06, 1); },
      bird() { B(0, 0, w, h, V(0, 0, 0, h, [0, 0, .42])); for (let i = 0; i < 17; i++) { const q = i / 16, x = w * (.08 + q * .84), y = h * (.72 - Math.sin(q * 2.5) * .5 + (i % 2 ? .13 : -.05) + R() * .05), k = u * (.026 + q * .055), f = .2 + R() * .5; S(1, k * .34); c.beginPath(); c.moveTo(x - k, y - k * f); c.quadraticCurveTo(x - k * .35, y - k * .6, x, y); c.quadraticCurveTo(x + k * .35, y - k * .7, x + k, y - k * (f + .2)); c.stroke(); } },
      stone() { B(0, h * .84, w, h, V(0, h * .84, 0, h, [.4, .04])); let y = h * .88; [[.34, .13, 0], [.25, .105, .03], [.27, .07, -.05], [.14, .085, .04], [.085, .045, 0]].forEach((q, i) => { const a = u * q[0], b = u * q[1] * 1.25, x = w * .5 + u * q[2]; y -= b * .94; O(x, y, a, Q(x, y, a * 1.1, [.04, .35, 1], -a * .4, -b * .7), b, q[2] * .8); y -= b * .9; }); },
      thread() { for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) if ((x + y) % 2) B(x, y, 2, 2, .34 + .2 * Math.sin(x / w * 3)); P([w * .5, 0, w, 0, w, h, w * .5, h], 'rgba(0,0,0,.34)'); Ln([w * .5, 0, w * .5, h], .95, 1.4); for (let i = 0; i < 9; i++) { const y = h * (i + .2) / 9; Ln([w * .5 - u * .07, y, w * .5 + u * .07, y + h * .05], 1, u * .03); } S(1, u * .016); c.beginPath(); c.moveTo(w * .5, h * .46); c.bezierCurveTo(w * .1, h * .3, w * .06, h * .8, w * .26, h * .7); c.bezierCurveTo(w * .42, h * .62, w * .2, h * .5, w * .1, h * .96); c.stroke(); },
      fruit() { B(0, h * .66, w, h, V(0, h * .66, 0, h, [.34, .04])); const r = u * .27, a = [w * .36, h * .58], b = [w * .68, h * .66]; O(a[0] - r * .6, a[1] + r * .86, r * 1.2, .6, r * .24); O(b[0] + r * .1, b[1] + r * .8, r * 1.05, .6, r * .2); O(a[0], a[1], r, Q(a[0], a[1], r, [.04, .5, 1], r * .4, -r * .45)); S(1, r * .07); c.beginPath(); c.moveTo(a[0], a[1] - r * .8); c.quadraticCurveTo(a[0], a[1] - r * 1.3, a[0] + r * .3, a[1] - r * 1.45); c.stroke(); O(a[0] + r * .6, a[1] - r * 1.3, r * .34, .8, r * .13, -.4); O(b[0], b[1], r * .84, .98); O(b[0], b[1], r * .74, .03); for (let i = 0; i < 9; i++) { const q = i / 9 * T; Ln([b[0], b[1], b[0] + Math.cos(q) * r * .72, b[1] + Math.sin(q) * r * .72], .6, 1); O(b[0] + Math.cos(q + .35) * r * .36, b[1] + Math.sin(q + .35) * r * .36, r * .09, 1, r * .045, q + .35); } },
      wind() { B(0, 0, w, h, V(0, 0, 0, h, [.02, .1, .5])); for (let i = 0; i < w * .8; i++) { const x = -w * .2 + R() * w * 1.1, l = h * (.25 + R() * .55), k = u * (.25 + R() * .4); S(.5 + R() * .5, .7 + R() * 1.4); c.beginPath(); c.moveTo(x, h + 2); c.quadraticCurveTo(x + k * .1, h - l * .8, x + k, h - l); c.stroke(); } },
      paper() { const A = [[0, 0, .46, 0, .3, .42], [.46, 0, 1, 0, .74, .36], [.46, 0, .74, .36, .3, .42], [0, 0, .3, .42, 0, .7], [.3, .42, .74, .36, .56, .78], [1, 0, 1, .6, .74, .36], [.74, .36, 1, .6, .56, .78], [0, .7, .3, .42, .56, .78], [0, .7, .56, .78, .2, 1, 0, 1], [.56, .78, 1, .6, 1, 1, .2, 1]], v = [.05, .38, .14, .5, .02, .8, .3, .22, .7, .1]; A.forEach((p, i) => { const q = p.map((t, k) => t * (k % 2 ? h : w)); P(q, V(q[0], q[1], q[4], q[5], [v[i], Math.min(1, v[i] + .24)])); }); },
      mirror() { const y = h * .5, x = w * .5, r = u * .27; B(0, 0, w, y, V(0, 0, 0, y, [.5, .04])); B(0, y, w, h, V(0, y, 0, h, [.5, .95])); O(x, y - r * .4, r, 1); for (let i = 0; i < 13; i++) { const t = i / 13, Y = y + u * .02 + t * r * 1.5, k = Math.sqrt(Math.max(0, 1 - Math.pow((t * 1.5 - .4), 2))) * r * (1 + Math.sin(i * 2.3) * .22); B(x - k + Math.sin(i * 1.7) * r * .1, Y, k * 2, r * .065, 0); } B(0, y - 1, w, 1.6, 1); },
      roof() { B(0, 0, w, h, V(0, 0, 0, h, [.3, 0])); O(w * .24, h * .22, u * .08, .9); const s = (x, a, t, p, v) => { B(w * x, h * t, w * a, h, v); P([w * (x - .03), h * t, w * (x + a * .5), h * (t - p), w * (x + a + .03), h * t], Math.min(1, v + .12)); }; s(.05, .3, .56, .1, .34); s(.58, .36, .5, .13, .5); s(.3, .38, .68, .13, .84); B(w * .7, h * .28, 1.6, h * .16, 1); B(w * .7 - u * .07, h * .3, u * .14, 1.4, 1); B(w * .7 - u * .05, h * .33, u * .1, 1.4, 1); for (let i = 0; i < 3; i++) B(w * (.37 + i * .09), h * .76, w * .045, h * .1, i === 1 ? 0 : .5); B(0, h * .92, w, h, 1); },
      moon() { B(0, 0, w, h, V(0, 0, 0, h, [1, .86])); const r = u * .4, x = w * .52, y = h * .5; O(x, y, r, Q(x, y, r * 1.15, [0, .06, .42, .95], -r * .36, -r * .3)); for (let i = 0; i < 11; i++) { const a = R() * T, q = Math.sqrt(R()) * r * .76, k = r * (.05 + R() * .12); O(x + Math.cos(a) * q, y + Math.sin(a) * q, k, .5, k * .8); O(x + Math.cos(a) * q - k * .16, y + Math.sin(a) * q - k * .12, k * .8, .12, k * .62); } for (let i = 0; i < 26; i++) B(R() * w, R() * h, 1, 1, 0); },
      glass() { const y = h * .7, a = u * .23, x = w * .5, t = h * .16; B(0, 0, w, y, V(0, 0, w, 0, [.08, .42])); B(0, y, w, h, V(0, y, 0, h, [.7, .25])); P([x + a * .8, h * .84, x + a * .9, h * .8, w, h * .9, w, h], .02); P([x - a, t, x + a, t, x + a * .82, h * .85, x - a * .82, h * .85], V(x - a, 0, x + a, 0, [.85, .08, .1, .02, .7])); P([x - a * .93, h * .4, x + a * .93, h * .4, x + a * .8, h * .84, x - a * .8, h * .84], V(x - a, 0, x + a, 0, [.95, .7, .2, 0, .5, .95])); O(x, h * .4, a * .93, .04, a * .15); S(1, 1.1); c.beginPath(); c.ellipse(x, t, a, a * .15, 0, 0, T); c.stroke(); Ln([x + a * .5, t - h * .1, x + a * .05, h * .4, x - a * .4, h * .8], .98, u * .02); },
      shoe() { B(0, 0, w, h, V(0, h, 0, 0, [.3, .04])); for (let i = 0; i < 6; i++) { const q = i / 5, k = u * (.2 - q * .12), x = w * (.26 + q * .46) + (i % 2 ? 1 : -1) * k * .8, y = h * (.9 - q * .8), v = 1 - q * .35; c.save(); c.translate(x, y); c.rotate(.34); O(0, -k * .5, k * .4, v, k * .62); O(0, k * .48, k * .3, v, k * .33); for (let j = 0; j < 4; j++) B(-k * .5, -k * .95 + j * k * .27, k, k * .07, .08); c.restore(); } },
      snow() { B(0, 0, w, h, V(0, 0, 0, h, [.5, .1, 0])); const t = (x, y, a, l, k) => { if (l < u * .022 || k < .3) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; Ln([x, y, X, Y], 1, k); t(X, Y, a - .22 - R() * .34, l * (.7 + R() * .12), k * .66); t(X, Y, a + .2 + R() * .38, l * (.68 + R() * .12), k * .64); }; t(w * .5, h * .92, -1.54, h * .23, u * .045); O(w * .5, h * 1.1, w * .75, 0, h * .2); for (let i = 0; i < 40; i++) O(R() * w, R() * h * .9, .9, 0); },
      flower() { const x = w * .5, y = h * .48, r = u * .42; B(0, 0, w, h, V(0, 0, 0, h, [.02, .2])); S(.9, u * .02); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + r * .1, h * .8, x - r * .2, h); c.stroke(); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { c.save(); c.translate(x, y); c.rotate(i / 9 * T + k * .35); const l = r * (k ? .72 : 1), q = c.createLinearGradient(0, 0, l, 0); q.addColorStop(0, g(1)); q.addColorStop(.55, g(k ? .3 : .5)); q.addColorStop(1, g(k ? .02 : .2)); O(l * .55, 0, l * .46, q, l * .17); S(.9, .8); c.beginPath(); c.ellipse(l * .55, 0, l * .46, l * .17, 0, 0, T); c.stroke(); c.restore(); } O(x, y, r * .17, 1); for (let i = 0; i < 9; i++) O(x + (R() - .5) * r * .22, y + (R() - .5) * r * .22, 1, 0); },
      leaf() { B(0, 0, w, h, V(0, 0, w, h, [.02, .2])); c.save(); c.translate(w * .5, h * .5); c.rotate(-.7); const l = Math.min(u * .62, Math.hypot(w, h) * .4), b = l * .5; const f = (k, v) => { c.fillStyle = v; c.beginPath(); c.moveTo(-l, 0); c.bezierCurveTo(-l * .5, k * b * 1.15, l * .4, k * b * 1.05, l, 0); c.fill(); }; f(-1, V(-l, 0, l, 0, [.75, .3, .6])); f(1, V(-l, 0, l, 0, [1, .78, .95])); Ln([-l * 1.28, 0, l, 0], 0, u * .016); for (let i = 0; i < 8; i++) { const x = -l * .8 + i * l * .2, q = Math.sin((x + l) / (2 * l) * Math.PI) * b * .74; Ln([x, 0, x + q * .8, -q], 1, 1); Ln([x, 0, x + q * .8, q], 0, 1); } c.restore(); },
      sun() { const x = w * .5, y = h * .46, r = u * .25; B(0, 0, w, h, V(0, 0, 0, h, [.46, .02, .02])); for (let i = 0; i < 44; i++) { const a = i / 44 * T, k = i % 2 ? 1.9 : 1.5; Ln([x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2, x + Math.cos(a) * r * k, y + Math.sin(a) * r * k], .9, .9); } O(x, y, r, V(0, y - r, 0, y + r, [1, .9, .4])); for (let i = 0; i < 6; i++) B(0, h * (.8 + i * .036), w, h * (.006 + i * .004), .9); }
    };
    (I[m] || I.fog)();
  }
  // an ink print: dark where the scene is dark, nothing where it is light
  ink(L, w, h, rgb, how) {
    const key = [L.id, w, h, rgb, how].join(), K = this.inks || (this.inks = new Map()); if (K.has(key)) return K.get(key);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    let n = parseInt(L.id, 36) % 9973 | 0; const R = () => this.dice(n++, 11); this.scene(L.m, x, w, h, R);
    const a = x.getImageData(0, 0, w, h), p = a.data, M = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = (j * w + i) * 4; let v = Math.max(0, Math.min(1, (1 - p[q] / 255 - .09) / .84)); if (how === 'neg') v = 1 - v; if (how && how[0] === '#') v = .24 + .76 * v; if (how === 'neg' || how === 'fall') v *= Math.min(1, (1 - j / h) * 3.2); const on = v > (M[(j % 8) * 8 + i % 8] + 1) / 65; p[q] = rgb[0]; p[q + 1] = rgb[1]; p[q + 2] = rgb[2]; p[q + 3] = on ? 255 : 0; }
    x.putImageData(a, 0, 0);
    if (how && how.startsWith('#')) { x.globalCompositeOperation = 'destination-in'; x.fillStyle = '#000'; x.font = '400 ' + h * 1.13 + 'px Georgia,Gelasio,serif'; x.textBaseline = 'alphabetic'; const t = how.slice(1), k = Math.min(1.2, w / x.measureText(t).width); x.scale(k, 1); x.fillText(t, 0, h * .93); }
    const u = c.toDataURL('image/png'); if (K.size > 40) K.delete(K.keys().next().value); K.set(key, u); return u;
  }
}
