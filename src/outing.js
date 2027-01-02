// An afternoon, put together: two or three places that stand close to each other, in the order the light asks for, ending where the sun goes down.
// It is worked out on the phone. Distances are measured on a map without streets, and nobody has checked today's opening hours: the page says both.
import { ALL_PLACES, cityDay, normalizeCity, cityAreas } from './explore.js';
import { sunDay } from './almanac.js';
import { sunAt } from './plates.js';
import { apart, contour } from './atlas.js';

const MIN = 6e4, DAY = 864e5, RAD = Math.PI / 180;
/** Minutes on foot between two points: streets are about a third longer than the straight line. */
export const onFoot = (km) => Math.max(1, Math.round(km * 1.3 / 4.5 * 60));
// The hour some places close, where their own text says so; the ones that are not for an afternoon at all
const SHUT = { 'bog-tropicario': 17, 'bog-santa-maria-lago': 17, 'han-silk-museum': 17, 'lis-roman-theatre': 18, 'bar-costa-llobera': 19 };
const NEVER = new Set(['bog-paloquemao', 'bog-samper-mendoza', 'bog-monserrate', 'lis-sagrado-coracao', 'tok-oedo', 'dub-wood-quay', 'lon-k2']);
/** Places with a door, a gate or a ticket: they go early, while somebody is still there to open. */
export const keepsHours = (p) => !!SHUT[p.id] || /\b(hours?|tickets?|gates?|opening|opens|closing|booking|closed)\b/i.test(p.access || '');
const daylight = (p) => /daylight|by day|few lights|before dark|after dark|at dusk|unlit/i.test(p.access || '');
const stay = (p) => Math.max(20, Math.min(45, p.ideal || 30));
// the clock of that city, asked once for the day: how far its noon is from the sun's
const shiftOf = (sun) => { const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: sun.zone, hour: '2-digit', minute: '2-digit' }).format(sun.noon).split(':').map(Number); return h + m / 60; };
const five = (ms) => Math.round(ms / (5 * MIN)) * 5 * MIN;

/** The times of a list of places, counted back from sunset. */
function clockwork(L, sun) { const legs = L.slice(1).map((p, i) => apart(L[i].point, p.point)); let t = sun.set; const S = []; for (let i = L.length - 1; i >= 0; i--) { const to = t, from = to - stay(L[i]) * MIN; S.unshift({ p: L[i], from: five(from), to: five(to) }); t = from - (i ? onFoot(legs[i - 1]) * MIN : 0); } return { stops: S, legs }; }
function fits(W, sun, early) { return W.stops[0].from >= early && W.stops.every(({ p, to }, i) => { const last = i === W.stops.length - 1, h = sun.twelve + (to - sun.noon) / 36e5; return !(SHUT[p.id] && h > SHUT[p.id]) && !(keepsHours(p) && (last || h > 17.5)) && !(last && daylight(p)); }); }
function options(city, { wi, area, position, history, sun, early, now }) {
  const t = cityDay(city, sun.noon), seen = new Set(history.filter((w) => now - (w.endedAt || 0) < 45 * DAY).map((w) => w.plan && w.plan.id)), local = area !== 'all' && cityAreas(city).some((a) => a[0] === area), here = position && Number.isFinite(position.lat) ? [position.lat, position.lon] : null;
  sun.twelve = shiftOf(sun); const P = ALL_PLACES.filter((p) => p.city === city && p.point && !NEVER.has(p.id) && !(p.note && p.note.days)), worth = (p) => (seen.has(p.id) ? -4 : 0) + (p.note && p.note.months ? (p.note.months.includes(t.month) ? 1.5 : -5) : 0) + (local && p.area === area ? 2 : 0) + (p.note ? .4 : 0), out = [];
  const D = new Map(P.map((a) => [a, new Map(P.map((b) => [b, apart(a.point, b.point)]))])), far = (a, b) => D.get(a).get(b), weigh = (L) => {
    let total = 0; for (let i = 1; i < L.length; i++) { const k = far(L[i - 1], L[i]); if (k > 1.7 || k < .06) return; total += k; } if (total > 3) return; const W = clockwork(L, sun); if (!fits(W, sun, early)) return; const end = L[L.length - 1], homes = new Set(L.map((p) => p.home)), mine = L.filter((p) => p.home === wi).length, straight = L.length > 2 ? far(L[0], end) : total;
    out.push({ L, ...W, km: total, score: L.reduce((a, p) => a + worth(p), 0) + (L.length > 2 ? 3 : 0) + (mine ? 5 + (mine - 1) * 1.4 : 0) + homes.size * .9 + (end.home === 1 ? 3 : 0) - total * 1.6 - (total - straight) * .5 - (here ? Math.min(4, apart(here, L[0].point)) * .6 : 0) - (keepsHours(L[0]) ? 0 : .2) });
  };
  for (const a of P) for (const b of P) if (a !== b && far(a, b) <= 1.7) { weigh([a, b]); for (const c of P) if (c !== a && c !== b && far(b, c) <= 1.7) weigh([a, b, c]); }
  // the best one, then others that are really others
  const used = new Map(), list = []; while (list.length < 6) { let best = null, top = -1e9; for (const o of out) { const v = o.score - o.L.reduce((n, p) => n + (used.get(p.id) || 0), 0) * 2.6; if (v > top && !list.some((q) => q.L.filter((p) => o.L.includes(p)).length > 1)) { top = v; best = o; } } if (!best) break; list.push(best); best.L.forEach((p) => used.set(p.id, (used.get(p.id) || 0) + 1)); }
  return list;
}
function tell(city, W, sun, now, more) { const n = W.stops.length; return { city, sun, more, tomorrow: cityDay(city, sun.noon).day !== cityDay(city, now).day, km: W.legs.reduce((a, b) => a + b, 0), legs: W.legs.map((km) => ({ km, min: onFoot(km) })), stops: W.stops.map((s, i) => ({ ...s, n: i + 1, last: i === n - 1, hours: keepsHours(s.p), alt: sunAt((s.from + s.to) / 2, ...s.p.point).alt })) }; }
/** Two or three stops for what is left of today, or for tomorrow when today is too late. Null where nothing stands close enough. `turn` asks for another one. */
export function outing({ city = 'Hangzhou', wi = 0, area = 'all', position = null, history = [], now = Date.now(), turn = 0 } = {}) {
  city = normalizeCity(city); for (const ahead of [0, 1]) { const sun = sunDay(city, now + ahead * DAY); if (!sun) return null; const L = options(city, { wi, area, position, history, sun, now, early: ahead ? 0 : now + 5 * MIN }); if (L.length) return tell(city, L[turn % L.length], sun, now, L.length > 1); } return null;
}
/** The same afternoon again, from the names it was made of, so that it stays put once somebody has begun. */
export function again({ city, ids, at }, now = Date.now()) { const L = ids.map((id) => ALL_PLACES.find((p) => p.id === id)).filter((p) => p && p.point), sun = sunDay(city, at); return L.length > 1 && sun ? tell(city, clockwork(L, sun), sun, now, false) : null; }

/** What the light is doing while you are there, in one line. */
export function lightAt(stop, sun, to) {
  if (stop.last) return 'Golden from ' + sun.hour.golden + '. The sun goes down in the ' + to + ' at ' + sun.hour.set + '.'; if (stop.hours) return stop.n === 1 ? 'First, because it may close early.' : 'Before the last light, because it may close early.'; const k = 1 / Math.tan(Math.max(2, stop.alt) * RAD); return k < 1 ? 'Shadows are still shorter than things.' : k > 5 ? 'Shadows reach across the street.' : 'Shadows are ' + (Math.round(k * 2) / 2 === 1 ? 'as long as things.' : Math.round(k * 2) / 2 + ' times as long as things.');
}

// ---- the way there ----------------------------------------------------------------------------------
// China's maps are moved a few hundred metres from everybody else's: this is the published way to follow them.
export function toAmap([lat, lon]) {
  const x = lon - 105, y = lat - 35, s = Math.sin, p = Math.PI, wave = (20 * s(6 * x * p) + 20 * s(2 * x * p)) * 2 / 3; let a = -100 + 2 * x + 3 * y + .2 * y * y + .1 * x * y + .2 * Math.sqrt(Math.abs(x)) + wave + (20 * s(y * p) + 40 * s(y / 3 * p)) * 2 / 3 + (160 * s(y / 12 * p) + 320 * s(y * p / 30)) * 2 / 3, b = 300 + x + 2 * y + .1 * x * x + .1 * x * y + .1 * Math.sqrt(Math.abs(x)) + wave + (20 * s(x * p) + 40 * s(x / 3 * p)) * 2 / 3 + (150 * s(x / 12 * p) + 300 * s(x / 30 * p)) * 2 / 3;
  const E = .00669342162296594323, r = lat * RAD, m = 1 - E * s(r) ** 2, q = Math.sqrt(m); a = a * 180 / (6378245 * (1 - E) / (m * q) * p); b = b * 180 / (6378245 / q * Math.cos(r) * p); return [lat + a, lon + b];
}
const ll = (p) => p.point.map((v) => v.toFixed(5)).join(','), china = (c) => c === 'Hangzhou';
const amap = (p) => { const [a, b] = toAmap(p.point); return encodeURIComponent(b.toFixed(6) + ',' + a.toFixed(6) + ',' + p.local); };
export const isApple = (ua = globalThis.navigator ? navigator.userAgent : '') => /iPhone|iPad|iPod|Macintosh/.test(ua);
/** From one stop to the next. */
export function legUrl(a, b, city, apple = isApple()) { return china(city) ? 'https://uri.amap.com/navigation?from=' + amap(a) + '&to=' + amap(b) + '&mode=walk&callnative=1' : apple ? 'https://maps.apple.com/directions?source=' + ll(a) + '&destination=' + ll(b) + '&mode=walking' : 'https://www.google.com/maps/dir/?api=1&origin=' + ll(a) + '&destination=' + ll(b) + '&travelmode=walking'; }
/** The whole route in one map. Amap walks between two points only, so there it is the way to the first. */
export function routeUrl(L, city, apple = isApple()) { const z = L[L.length - 1], mid = L.slice(1, -1); return china(city) ? 'https://uri.amap.com/navigation?to=' + amap(L[0]) + '&mode=walk&callnative=1' : apple ? 'https://maps.apple.com/directions?source=' + ll(L[0]) + '&destination=' + ll(z) + mid.map((p) => '&waypoint=' + ll(p)).join('') + '&mode=walking' : 'https://www.google.com/maps/dir/?api=1&origin=' + ll(L[0]) + '&destination=' + ll(z) + (mid.length ? '&waypoints=' + mid.map(ll).join('%7C') : '') + '&travelmode=walking'; }

// ---- drawn --------------------------------------------------------------------------------------------
/** The route seen from above, w by h: north is up, and the sun stands where it will go down. */
export function chart(o, w = 390, h = 300) {
  const pts = o.stops.map((s) => s.p.point), lat = pts.map((p) => p[0]), lon = pts.map((p) => p[1]), mid = [(Math.min(...lat) + Math.max(...lat)) / 2, (Math.min(...lon) + Math.max(...lon)) / 2], kx = Math.cos(mid[0] * RAD) * 111.32, L = 62, R = 62, T = 84, B = 62, px = Math.min((w - L - R) / Math.max(.25, (Math.max(...lon) - Math.min(...lon)) * kx), (h - T - B) / Math.max(.25, (Math.max(...lat) - Math.min(...lat)) * 111.32)), cx = L + (w - L - R) / 2, cy = T + (h - T - B) / 2, to = ([a, b]) => [cx + (b - mid[1]) * kx * px, cy - (a - mid[0]) * 111.32 * px];
  const S = o.stops.map((s) => to(s.p.point)); // two places on the same corner still need a number each
  for (let n = 0; n < 40; n++) S.forEach((a, i) => S.forEach((b, j) => { if (j <= i) return; const d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = (40 - d) / 2; if (k <= .1) return; const ux = d > 1 ? (b[0] - a[0]) / d : 1, uy = d > 1 ? (b[1] - a[1]) / d : 0; a[0] -= ux * k; a[1] -= uy * k; b[0] += ux * k; b[1] += uy * k; }));
  const size = 7.8, cols = Math.ceil(w / size) + 2, rows = Math.ceil(h / size) + 2, V = new Float32Array(cols * rows), add = ([x, y], k, r) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const q = ((i * size - x) ** 2 + (j * size - y) ** 2) / (r * r); if (q < 9) V[j * cols + i] += k * Math.exp(-q); } };
  S.forEach((p) => add(p, 1, 50)); ALL_PLACES.filter((p) => p.city === o.city && p.point && !o.stops.some((s) => s.p.id === p.id)).map((p) => to(p.point)).filter((q) => q[0] > -60 && q[0] < w + 60 && q[1] > -60 && q[1] < h + 60).forEach((q) => add(q, .5, 40)); const top = Math.max(...V);
  const az = sunAt(o.sun.set, ...o.stops[o.stops.length - 1].p.point).az * RAD, e = S[S.length - 1], dx = Math.sin(az), dy = -Math.cos(az), reach = Math.min(dx < 0 ? (e[0] - 26) / -dx : (w - 26 - e[0]) / (dx || 1e-6), dy < 0 ? (e[1] - 26) / -dy : (h - 26 - e[1]) / (dy || 1e-6)), clear = (q) => { const X = e[0] + dx * q, Y = e[1] + dy * q; return X > 176 || Y > 88; }; let far = reach; while (far > 40 && !clear(far)) far -= 4; const sun = [e[0] + dx * far, e[1] + dy * far];
  // straight lines cut short before each number
  const way = S.slice(1).map((b, i) => { const a = S[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = Math.min(.45, 21 / (d || 1)); return 'M' + [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q].map((v) => v.toFixed(1)).join(' ') + 'L' + [b[0] - (b[0] - a[0]) * q, b[1] - (b[1] - a[1]) * q].map((v) => v.toFixed(1)).join(' '); }).join('');
  const unit = [.1, .2, .5, 1, 2].filter((k) => k * px <= 90).pop() || .1; return { hills: contour(V, cols, rows, size, Array.from({ length: 11 }, (_, i) => top * (.05 + .088 * i))), S, way, sun, ray: 'M' + (e[0] + dx * 22).toFixed(1) + ' ' + (e[1] + dy * 22).toFixed(1) + 'L' + (sun[0] - dx * 15).toFixed(1) + ' ' + (sun[1] - dy * 15).toFixed(1), scale: { w: unit * px, t: unit < 1 ? unit * 1000 + ' m' : unit + ' km' } };
}
/** The sun coming down over the afternoon, w by h, with a place on it for every stop. */
export function descent(o, w = 344, h = 96) {
  const at = o.stops[0].p.point, a = o.stops[0].from - 25 * MIN, b = o.sun.dark, N = 58, alt = (t) => sunAt(t, ...at).alt, high = Math.max(...Array.from({ length: 9 }, (_, i) => alt(a + (b - a) * i / 8)), 12), base = h - 20, x = (t) => 2 + (t - a) / (b - a) * (w - 4), y = (v) => base - v / high * (base - 14), P = { day: '', gold: '', night: '' }, nums = o.stops.map((s) => { const t = (s.from + s.to) / 2; return [x(t), y(alt(t))]; });
  for (let i = 0; i <= N; i++) { const t = a + (b - a) * i / N, v = alt(t), X = x(t), Y = y(v); if (nums.some((n) => Math.hypot(n[0] - X, n[1] - Y) < 15)) continue; P[v < -.833 ? 'night' : v < 6 ? 'gold' : 'day'] += 'M' + X.toFixed(1) + ' ' + Y.toFixed(1) + 'h0'; } return { ...P, nums, base, setX: x(o.sun.set), h };
}
