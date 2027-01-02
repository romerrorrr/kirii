// The drawn map of what you kept, and the colours you can look for. Worked out on the phone: no map service is asked for anything.
import { ALL_PLACES } from './explore.js';
import { cityOf } from './weeks.js';

const RAD = Math.PI / 180, KM = 111.32;
export const apart = (a, b) => Math.hypot((a[0] - b[0]) * KM, (a[1] - b[1]) * KM * Math.cos((a[0] + b[0]) / 2 * RAD));
/** Where a find stands: its own position if it was remembered, or the place its walk was going to. */
export function spotOf(f) {
  if (Array.isArray(f.pos) && f.pos.length === 2) return { at: f.pos, exact: true }; const c = cityOf(f), name = f.walkPlace || f.p, p = name && ALL_PLACES.find((x) => x.point && x.name === name && (!c || x.city === c)); return p ? { at: p.point, exact: false, place: p } : null;
}
export const mapCity = (f) => cityOf(f) || (f.pos ? 'Elsewhere' : '');
const nice = (km) => [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 500, 1000, 5000].filter((x) => x <= km).pop() || .1;
/** Lines of equal height over a field of values, as one svg path per level. */
export function contour(V, cols, rows, size, levels) {
  return levels.map((v) => { let d = ''; const at = (i, j) => V[j * cols + i], mid = (a, b) => (v - a) / (b - a || 1e-9);
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), e = at(i, j + 1), E = []; if (a > v !== b > v) E.push([i + mid(a, b), j]); if (b > v !== c > v) E.push([i + 1, j + mid(b, c)]); if (e > v !== c > v) E.push([i + mid(e, c), j + 1]); if (a > v !== e > v) E.push([i, j + mid(a, e)]);
      for (let k = 0; k + 1 < E.length; k += 2) d += 'M' + (E[k][0] * size).toFixed(1) + ' ' + (E[k][1] * size).toFixed(1) + 'L' + (E[k + 1][0] * size).toFixed(1) + ' ' + (E[k + 1][1] * size).toFixed(1);
    } return d; });
}
/** One city seen from above, `w` by `h`: hills that grow where more was kept, and the finds gathered into groups a finger can press. */
export function atlas(finds, city, w = 390, h = 372) {
  const mine = finds.filter((f) => mapCity(f) === city), set = mine.map((f) => ({ f, s: spotOf(f) })), on = set.filter((x) => x.s), lost = set.filter((x) => !x.s).map((x) => x.f), places = ALL_PLACES.filter((p) => p.city === city && p.point), base = on.length ? on.map((x) => x.s.at) : places.map((p) => p.point); if (!base.length) return { city, n: mine.length, groups: [], lost, hills: [], marks: [], names: [], scale: null };
  // the frame: everything you kept, never closer than two and a half kilometres
  const near = on.length ? places.map((p) => p.point).sort((a, b) => Math.min(...base.map((q) => apart(a, q))) - Math.min(...base.map((q) => apart(b, q)))).slice(0, 5) : [], all = base.concat(near), lat = all.map((p) => p[0]), lon = all.map((p) => p[1]), mid = [(Math.min(...lat) + Math.max(...lat)) / 2, (Math.min(...lon) + Math.max(...lon)) / 2], kx = KM * Math.cos(mid[0] * RAD), wide = Math.max(2.5, (Math.max(...lon) - Math.min(...lon)) * kx), tall = Math.max(2.3, (Math.max(...lat) - Math.min(...lat)) * KM), px = Math.min((w - 110) / wide, (h - 130) / tall);
  const to = ([a, b]) => [w / 2 + (b - mid[1]) * kx * px, h / 2 + 4 - (a - mid[0]) * KM * px], P = places.map((p) => ({ p, xy: to(p.point) })).filter((q) => q.xy[0] > 6 && q.xy[0] < w - 6 && q.xy[1] > 6 && q.xy[1] < h - 6);
  const size = 7.8, cols = Math.ceil(w / size) + 2, rows = Math.ceil(h / size) + 2, V = new Float32Array(cols * rows), add = ([x, y], k, r) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const q = ((i * size - x) ** 2 + (j * size - y) ** 2) / (r * r); if (q < 9) V[j * cols + i] += k * Math.exp(-q); } };
  P.forEach((q) => add(q.xy, .34, 46)); on.forEach((x) => add(to(x.s.at), 1, 34)); const top = Math.max(.001, ...V), levels = Array.from({ length: 11 }, (_, i) => top * (.05 + .088 * i));
  const G = []; on.slice().reverse().forEach((x) => { const xy = to(x.s.at), g = G.find((q) => Math.hypot(q.xy[0] - xy[0], q.xy[1] - xy[1]) < 50); if (g) g.finds.push(x.f); else G.push({ xy, at: x.s.at, place: x.s.place, finds: [x.f] }); });
  G.forEach((g) => { g.xy = [Math.max(34, Math.min(w - 34, g.xy[0])), Math.max(40, Math.min(h - 46, g.xy[1]))]; const p = g.place || places.map((q) => ({ q, d: apart(q.point, g.at) })).sort((a, b) => a.d - b.d).filter((q) => q.d < .9).map((q) => q.q)[0]; g.name = p ? (g.place ? '' : 'Near ') + p.name : city === 'Elsewhere' ? 'Away from every guide' : 'Somewhere in ' + city; });
  // names of a few places, for bearings, where nothing else is written
  const taken = G.map((g) => [g.xy[0] - 36, g.xy[1] - 36, 72, 76]), names = []; for (const q of P) { const t = q.p.name.length > 22 ? null : q.p.name; if (!t || names.length > 5 || G.some((g) => g.name.endsWith(q.p.name))) continue; const wide = t.length * 6.7 + 14, left = q.xy[0] + wide > w - 8, b = [left ? q.xy[0] - wide : q.xy[0] - 4, q.xy[1] - 8, wide, 18]; if (b[0] < 8 || b[1] < 30 || b[1] > h - 50 || taken.some((r) => b[0] < r[0] + r[2] && r[0] < b[0] + b[2] && b[1] < r[1] + r[3] && r[1] < b[1] + b[3])) continue; taken.push(b); names.push({ t, x: q.xy[0], y: q.xy[1], left }); }
  const km = nice(110 / px); return { city, n: mine.length, groups: G, lost, hills: contour(V, cols, rows, size, levels), marks: P.map((q) => q.xy), names, scale: { w: km * px, t: km < 1 ? km * 1000 + ' m' : km + ' km' } };
}

// ---- the colour of a find, as a name somebody would use
export const COLOURS = ['Red', 'Brown', 'Yellow', 'Green', 'Blue', 'Purple', 'Black', 'Grey', 'White'];
export function colourName([r, g, b]) {
  const hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 510, s = hi ? (hi - lo) / hi : 0; if (hi < 46) return 'Black'; if (s < .17 || hi - lo < 18) return l < .24 ? 'Black' : l > .76 ? 'White' : 'Grey';
  let h = hi === r ? ((g - b) / (hi - lo) + 6) % 6 : hi === g ? (b - r) / (hi - lo) + 2 : (r - g) / (hi - lo) + 4; h *= 60; if (h < 14 || h >= 335) return 'Red'; if (h < 42) return hi > 205 && s > .6 && h > 32 ? 'Yellow' : 'Brown'; if (h < 68) return hi > 120 ? 'Yellow' : 'Brown'; if (h < 168) return 'Green'; if (h < 255) return 'Blue'; return 'Purple';
}
/** The colours that are really there, each one shown as the average of your own pictures. */
export function palette(finds, tones) {
  const M = new Map(); finds.forEach((f) => { const c = tones.get(f.id); if (!c) return; const n = colourName(c), q = M.get(n) || { n, k: 0, s: [0, 0, 0] }; q.k++; c.forEach((v, i) => { q.s[i] += v; }); M.set(n, q); });
  return COLOURS.filter((n) => M.has(n)).map((n) => { const q = M.get(n); return { n, k: q.k, rgb: q.s.map((v) => Math.round(v / q.k)) }; });
}
