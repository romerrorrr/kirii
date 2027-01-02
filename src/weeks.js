// A week, printed: the photographs of seven days in two inks, their colours, one line and the walk. Made on the phone when it is asked for.
import { press } from './print.js';
import { labelsOf } from './species.js';
import { normalizeCity, CITIES } from './explore.js';

const DAY = 864e5, MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], two = (n) => String(n).padStart(2, '0');
const WORD = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'], count = (n, one, many) => (WORD[n] || n) + ' ' + (n === 1 ? one : many);
/** Monday, at noon, of the week a moment belongs to. Noon, so that a change of hour never moves the day. */
export const mondayOf = (ms) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7, 12).getTime(); };
export const shift = (monday, weeks) => { const d = new Date(monday); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + weeks * 7, 12).getTime(); };
export const keyOf = (monday) => { const d = new Date(monday); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
export const cityOf = (f) => { const c = [f.city, f.walkCity, f.p].find((x) => x && CITIES.includes(normalizeCity(x))); return c ? normalizeCity(c) : ''; };
const most = (L) => { const C = new Map(); L.filter(Boolean).forEach((x) => C.set(x, (C.get(x) || 0) + 1)); return [...C].sort((a, b) => b[1] - a[1])[0] || ['', 0]; };
const span = (a, b) => { const A = new Date(a), B = new Date(b); return A.getDate() + (A.getMonth() === B.getMonth() ? '' : ' ' + MON[A.getMonth()]) + ' to ' + B.getDate() + ' ' + MON[B.getMonth()]; };
// one picture from every day before a second from any of them, the ones a leaf or a walk asked for first
function choose(pics, n) {
  const days = new Map(); pics.forEach((f) => { const d = new Date(f.at).getDay(); days.set(d, (days.get(d) || []).concat([f])); }); days.forEach((L) => L.sort((a, b) => (b.ask ? 2 : 0) + (b.walk ? 1 : 0) - (a.ask ? 2 : 0) - (a.walk ? 1 : 0) || a.at - b.at));
  const out = []; for (let i = 0; out.length < n && i < pics.length; i++) for (const L of days.values()) if (L[i] && out.length < n) out.push(L[i]); return out.sort((a, b) => a.at - b.at);
}
/** What a week was, in words and lists; null when nothing was kept in it. */
export function weekOf(finds, walks, monday) {
  const end = shift(monday, 1), a = new Date(monday).setHours(0, 0, 0, 0), b = new Date(end).setHours(0, 0, 0, 0), F = finds.filter((f) => f.at >= a && f.at < b).sort((x, y) => x.at - y.at), W = walks.filter((w) => w.endedAt >= a && w.endedAt < b); if (!F.length && !W.length) return null;
  const days = Array(7).fill(0); F.forEach((f) => { days[(new Date(f.at).getDay() + 6) % 7]++; }); const active = days.filter(Boolean).length, pics = F.filter((f) => f.img), sounds = F.filter((f) => f.kind === 'sound'), notes = F.filter((f) => f.kind === 'note' && f.text);
  const [thing, many] = most(F.flatMap((f) => [...new Set(labelsOf(f))])), [city, here] = most(F.map(cityOf).concat(W.map((w) => (w.plan && w.plan.city) || ''))), night = F.filter((f) => { const h = new Date(f.at).getHours(); return h >= 20 || h < 5; }).length;
  const title = many >= 3 && many >= F.length * .4 ? 'A week of ' + thing.toLowerCase() : sounds.length >= 2 && sounds.length >= F.length * .4 ? 'A week worth hearing' : F.length >= 3 && night >= F.length * .6 ? 'Kept after dark' : F.length === 1 ? 'One thing was enough' : W.length >= 2 ? count(W.length, 'walk', 'walks') + ' and what was on the way' : !F.length ? 'A walk, and empty hands' : active === 1 ? count(F.length, 'thing', 'things') + ' in one day' : here >= 3 && here === F.length + W.length ? count(active, 'day', 'days') + ' in ' + city : count(F.length, 'thing', 'things') + ', ' + count(active, 'day', 'days').toLowerCase();
  const line = notes.map((f) => f.text.trim().replace(/\s+/g, ' ')).filter((t) => t.length <= 150).sort((x, y) => y.length - x.length)[0] || F.map((f) => (f.title || '').trim()).filter((t) => t.split(' ').length > 2).sort((x, y) => y.length - x.length)[0] || '';
  const w = W.slice().sort((x, y) => (y.min || 0) - (x.min || 0))[0], walk = w ? { no: w.no, name: w.name, min: w.min || 0, more: W.length - 1 } : null;
  return { key: keyOf(monday), monday, title, dates: span(monday, new Date(monday).setDate(new Date(monday).getDate() + 6)), year: new Date(new Date(monday).setDate(new Date(monday).getDate() + 6)).getFullYear(), city, n: F.length, walks: W.length, days, finds: F, pics, sounds, line, walk };
}
export function weeksWith(finds, walks) { const S = new Set(); finds.forEach((f) => f.at && S.add(mondayOf(f.at))); walks.forEach((w) => w.endedAt && S.add(mondayOf(w.endedAt))); return [...S].sort((a, b) => b - a); }

// ---- the sheet -----------------------------------------------------------------------------
const P = '#EFEDE4', L = '#F6F4EC', I = '#171815', V = '#761D29', B = '#173CAD', G = '#C3CE79';
/** Paper, ink, second ink, and the presses that go well together on it. */
export const LOOKS = [[P, I, V, [2, 1, 5]], [B, L, G, [6, 1, 0]], [G, I, V, [0, 5, 1]], [V, P, G, [4, 1, 2]], [I, L, G, [3, 5, 6]], [L, I, B, [6, 3, 2]]];
export const lookOf = (monday, turn = 0) => ((Math.round(monday / (7 * DAY)) % LOOKS.length) + LOOKS.length + turn) % LOOKS.length;
/** Where each picture goes, in a box w by h. */
export function mosaic(n, w, h, gap, flip) {
  const row = (x, y, W, H, parts) => { let at = x; const room = W - gap * (parts.length - 1); return parts.map((p) => { const r = [at, y, room * p, H]; at += room * p + gap; return r; }); }, col = (x, y, W, H, k) => Array.from({ length: k }, (_, i) => [x, y + i * (H + gap) / k, W, (H - gap * (k - 1)) / k]);
  const a = (w - gap) * .6, c = w - gap - a, top = (h - gap) * .58, low = h - gap - top;
  const R = n <= 1 ? [[0, 0, w, h]] : n === 2 ? [[0, 0, a, h], [a + gap, h * .14, c, h * .86]] : n === 3 ? [[0, 0, a, h], ...col(a + gap, 0, c, h, 2)] : n === 4 ? [...row(0, 0, w, top, [.62, .38]), ...row(0, top + gap, w, low, [.38, .62])] : n === 5 ? [...row(0, 0, w, top, [.5, .5]), ...row(0, top + gap, w, low, [.3, .36, .34])] : [[0, 0, a, top], ...col(a + gap, 0, c, top, 2), ...row(0, top + gap, w, low, [.34, .34, .32])];
  return flip ? R.map(([x, y, W, H]) => [w - x - W, y, W, H]) : R;
}
const load = (src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
function wrap(x, text, w, max = 9) { const out = []; let line = ''; for (const q of text.split(' ')) { const t = line ? line + ' ' + q : q; if (line && x.measureText(t).width > w) { out.push(line); line = q; } else line = t; } if (line) out.push(line); if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/[\s,.;]*$/, '…'); } return out; }
/** The printed week, 1080 by 1350. `turn` is how many times somebody asked for another print. */
export async function sheet(d, tones = new Map(), turn = 0, FONT = { serif: 'Georgia, Gelasio, serif', mono: '"DM Mono", monospace' }) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'), [bg, ink, hot, lens] = LOOKS[lookOf(d.monday, turn)], M = 54, full = turn % 2 === 1, serif = (n, it) => (it ? 'italic ' : '') + '400 ' + n + 'px ' + FONT.serif, mono = (n) => '400 ' + n + 'px ' + FONT.mono;
  if (document.fonts && document.fonts.load) await Promise.all([document.fonts.load(mono(24)), document.fonts.load('400 40px Gelasio')]).catch(() => {});
  const space = (n) => { try { x.letterSpacing = n + 'px'; } catch (e) { /* older phones print it wider */ } };
  x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350); x.textBaseline = 'alphabetic';
  const pics = choose(d.pics, 6), base = 1076;
  // the title first: how tall it is decides how much is left for the pictures
  let z = 132, T; do { z -= 4; x.font = serif(z); space(-z * .045); T = wrap(x, d.title, 1080 - M * 2); } while ((T.length > 2 || T.some((t) => x.measureText(t).width > 1080 - M * 2)) && z > 64);
  const th = T.length * z * .98, head = full ? base - th : 104, box = full ? [0, 0, 1080, head - z * .2 - 24] : [M, head + th + 40, 1080 - M * 2, base - head - th - 40];
  const say = (t, a, b, right) => { x.textAlign = right ? 'right' : 'left'; x.fillText(t, a, b); };
  x.fillStyle = ink; x.font = mono(25); space(0);
  if (!full) { say(d.dates, M, 70); say(d.city || String(d.year), 1080 - M, 70, true); }
  x.font = serif(z); space(-z * .045); T.forEach((t, i) => say(t, M - z * .04, head + (i + .78) * z * .98)); space(0);
  // the pictures, each on its own press
  const R = mosaic(pics.length, box[2], box[3], full ? 10 : 16, turn % 4 > 1);
  for (let i = 0; i < pics.length; i++) {
    const im = await load(pics[i].img), [a, b, w, h] = R[i], X = Math.round(box[0] + a), Y = Math.round(box[1] + b), W = Math.round(w), H = Math.round(h); if (!im) continue; const k = Math.min(.5, 276 / Math.hypot(W / 2, H / 2)), p = press(im, lens[i % lens.length], pics[i].id + turn, Math.round(W * k), Math.round(H * k));
    x.imageSmoothingQuality = 'high'; x.drawImage(p, X, Y, W, H); p.width = p.height = 0; await new Promise((go) => setTimeout(go, 0));
  }
  if (!pics.length) { // a week without pictures is a page of words, or the line of a sound
    const S = d.sounds[0], t = S ? '' : d.line || (d.walk ? d.walk.name : ''); x.fillStyle = hot === G || bg === G ? ink : hot; x.strokeStyle = x.fillStyle;
    if (t) { let q = 116, Q; do { q -= 4; x.font = serif(q, true); Q = wrap(x, t, box[2] - (full ? M * 2 : 0), 12); } while (Q.length * q * 1.08 > box[3] - 20 && q > 40); Q.forEach((l, i) => say(l, M, box[1] + (i + 1) * q * 1.08)); }
    else if (S) { x.lineWidth = 5; x.lineCap = 'round'; const N = 96, seed = S.seed || 2.2; for (let i = 0; i < N; i++) { const u = (Math.sin(i * .41 * seed) * Math.sin(i * .13 + seed) * .7 + Math.sin(i * 1.7 + seed) * .3) * Math.sin(i / (N - 1) * Math.PI), h = Math.max(4, Math.abs(u) * box[3] * .46), X = M + i * (1080 - M * 2) / (N - 1); x.beginPath(); x.moveTo(X, box[1] + box[3] / 2 - h); x.lineTo(X, box[1] + box[3] / 2 + h); x.stroke(); } }
  }
  // what the week weighed: a dot for everything kept, under its day
  const y = 1268, step = 62; x.fillStyle = ink; d.days.forEach((n, i) => { x.textAlign = 'center'; x.font = mono(23); x.globalAlpha = n ? 1 : .55; x.fillText('MTWTFSS'[i], M + 12 + i * step, y); x.globalAlpha = 1; const m = Math.min(5, n); for (let j = 0; j < m; j++) { x.beginPath(); x.arc(M + 12 + i * step, y - 42 - j * 24, 8.5, 0, 7); x.fill(); } if (n > 5) { x.fillRect(M + 3 + i * step, y - 42 - 5 * 24, 18, 4); } });
  // one line, and the walk
  const X = 560, W = 1080 - M - X, foot = [d.walk ? 'Detour ' + d.walk.no + (d.walk.min ? ', ' + d.walk.min + ' min' : '') : '', d.walk ? d.walk.name : ''].filter(Boolean); let low = y;
  x.textAlign = 'left'; foot.slice().reverse().forEach((t) => { x.font = mono(23); x.fillText(wrap(x, t, W, 1)[0], X, low); low -= 34; });
  if (d.line && (pics.length || d.sounds.length)) { let q = 46, Q; do { q -= 2; x.font = serif(q, true); space(-.6); Q = wrap(x, d.line, W, 5); } while (Q.length * q * 1.14 > low - 1108 && q > 26); Q.forEach((t, i) => x.fillText(t, X, 1096 + (i + 1) * q * 1.14 - q * .2)); space(0); }
  else if (!foot.length && d.n > 1) { x.font = mono(23); x.fillText(count(d.n, 'thing', 'things') + ' kept', X, y); }
  if (full) { x.font = mono(23); x.textAlign = 'left'; x.fillText(d.dates + (d.city ? ', ' + d.city : ''), M, 1112); }
  // the colours of the week, along the bottom edge
  const C = d.pics.map((f) => tones.get(f.id)).filter(Boolean); (C.length ? C : [[...[1, 3, 5].map((i) => parseInt(hot.slice(i, i + 2), 16))]]).forEach((q, i, A) => { x.fillStyle = 'rgb(' + q.join(',') + ')'; x.fillRect(Math.floor(i * 1080 / A.length), 1306, Math.ceil(1080 / A.length), 44); });
  return c;
}
