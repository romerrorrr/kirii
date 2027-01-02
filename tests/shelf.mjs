// The week, the safe copy, the search and the map
import assert from 'node:assert/strict';
import { weekOf, weeksWith, mondayOf, shift, keyOf, mosaic, lookOf, LOOKS, cityOf } from '../src/weeks.js';
import { atlas, colourName, palette, spotOf, contour } from '../src/atlas.js';
import { ALL_PLACES, CITIES } from '../src/explore.js';
import { Shelf } from '../src/shelf.js';
import { keep } from '../src/keep.js';
const DAY = 864e5, at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();
// Monday to Sunday, whatever the hour and the year
for (let i = 0; i < 800; i++) { const t = at(2026, 1, 1, i % 24) + i * DAY, m = mondayOf(t), d = new Date(m); assert.equal(d.getDay(), 1); assert.ok(t >= new Date(m).setHours(0, 0, 0, 0) && t < new Date(shift(m, 1)).setHours(0, 0, 0, 0)); assert.equal(mondayOf(shift(m, 1)), shift(m, 1)); }
assert.equal(keyOf(mondayOf(at(2027, 1, 3, 23))), '2026-12-28'); assert.equal(keyOf(mondayOf(at(2027, 1, 4, 0))), '2027-01-04');
const f = (id, t, x) => ({ id, at: t, kind: 'photo', img: 'x', p: 'Madrid', tags: [], title: '', ...x }), F = [f('a', at(2027, 1, 1), { tags: [{ n: 'Chairs' }] }), f('b', at(2027, 1, 2), { tags: [{ n: 'Chairs' }] }), f('c', at(2027, 1, 3, 22), { tags: [{ n: 'Chairs' }] }), f('n', at(2027, 1, 3, 10), { kind: 'note', img: null, text: 'A line.' }), f('z', at(2027, 1, 4, 1))], m = mondayOf(F[0].at), W = weekOf(F, [], m);
assert.equal(W.title, 'A week of chairs'); assert.equal(W.n, 4); assert.deepEqual(W.days, [0, 0, 0, 0, 1, 1, 2]); assert.equal(W.line, 'A line.'); assert.equal(W.dates, '28 December to 3 January'); assert.equal(weekOf(F, [], shift(m, -3)), null); assert.deepEqual(weeksWith(F, []), [shift(m, 1), m]);
assert.equal(weekOf([F[4]], [], shift(m, 1)).title, 'One thing was enough'); assert.ok(weekOf([], [{ endedAt: at(2027, 1, 2), name: 'x', no: '1', min: 3, plan: { city: 'Tokyo' } }], m).walk);
for (let n = 1; n <= 6; n++) for (const flip of [false, true]) { const R = mosaic(n, 972, 700, 16, flip); assert.equal(R.length, n); R.forEach(([x, y, w, h], i) => { assert.ok(x >= -.01 && y >= -.01 && x + w <= 972.01 && y + h <= 700.01 && w > 150 && h > 150, n + ' ' + i); R.slice(i + 1).forEach(([a, b, c, d]) => assert.ok(x + w <= a + .01 || a + c <= x + .01 || y + h <= b + .01 || b + d <= y + .01)); }); }
for (let t = 0; t < 14; t++) assert.ok(LOOKS[lookOf(m, t)]);
// The map: every find in its own city, groups a finger can press, and nothing outside the frame
for (const city of CITIES) {
  const L = ALL_PLACES.filter((p) => p.city === city && p.point), G = L.map((p, i) => f('p' + i, i, { walkPlace: p.name, walkCity: city, p: p.name })), A = atlas(G.concat([f('lost', 1, { p: city }), f('other', 1, { p: city === 'Madrid' ? 'Tokyo' : 'Madrid' })]), city);
  assert.equal(A.n, L.length + 1); assert.equal(A.lost.length, 1); assert.equal(A.groups.reduce((n, g) => n + g.finds.length, 0), L.length); A.groups.forEach((g) => assert.ok(g.xy[0] >= 34 && g.xy[0] <= 356 && g.xy[1] >= 40 && g.xy[1] <= 326 && g.name)); assert.ok(A.hills.filter((d) => d.length > 20).length > 5 && !/NaN/.test(A.hills.join())); assert.ok(A.scale.w > 8 && A.scale.w <= 110);
  const one = atlas([f('q', 1, { city, pos: L[0].point })], city); assert.equal(one.groups.length, 1); assert.ok(one.groups[0].name.startsWith('Near ')); assert.ok(atlas([], city).groups.length === 0);
}
assert.equal(atlas([f('e', 1, { city: '', p: '', pos: [48.85, 2.35] })], 'Elsewhere').groups[0].name, 'Away from every guide'); assert.equal(spotOf(f('x', 1)), null); assert.equal(cityOf({ p: 'bogota' }), 'Bogotá');
assert.equal(contour([0, 0, 0, 0, 1, 0, 0, 0, 0], 3, 3, 10, [.5])[0].split('M').length, 5);
// Colours have the names people give them
for (const [c, n] of [[[200, 30, 40], 'Red'], [[118, 29, 41], 'Red'], [[106, 64, 40], 'Brown'], [[239, 187, 36], 'Yellow'], [[195, 206, 121], 'Yellow'], [[66, 96, 45], 'Green'], [[23, 60, 173], 'Blue'], [[98, 41, 120], 'Purple'], [[20, 20, 22], 'Black'], [[128, 128, 124], 'Grey'], [[250, 250, 245], 'White']]) assert.equal(colourName(c), n, c.join());
assert.deepEqual(palette([{ id: 1 }, { id: 2 }, { id: 3 }], new Map([[1, [200, 0, 0]], [2, [100, 0, 0]]])), [{ n: 'Red', k: 2, rgb: [150, 0, 0] }]);
// The copy is asked for when it matters, and not again once it is done
const s = new Shelf({}), now = at(2027, 2, 1), many = (n, d) => Array.from({ length: n }, (_, i) => f('m' + i, now - d * DAY + i)); s.live = true;
const due = (finds, copied) => { s.state = { finds, copied }; return s.copyState(now).due; };
assert.equal(due([], null), false); assert.equal(due(many(2, 90)), false); assert.equal(due(many(3, 5)), false); assert.equal(due(many(3, 15)), true); assert.equal(due(many(12, 1)), true); assert.equal(due(many(30, 20), { at: now - DAY }), false); assert.equal(due(many(12, 1), { at: 0, wait: now + 1 }), false);
// Words, colour, city and kind, together
s.state = { finds: [f('1', 1), f('2', 2, { p: 'Tokyo' }), f('3', 3, { kind: 'note', img: null })], fq: { city: 'Madrid' } }; s.tones = new Map([['1', [200, 0, 0]], ['2', [200, 0, 0]]]);
assert.deepEqual(s.sift([], ''), ['3', '1']); s.state.fq = { c: 'Red' }; assert.deepEqual(s.sift([], ''), ['2', '1']); assert.deepEqual(s.sift(['1'], 'x'), ['1']); s.state.fq = { c: 'Red', k: 'note' }; assert.deepEqual(s.sift([], ''), []); s.state.fq = {}; assert.deepEqual(s.sift(['9'], 'x'), ['9']);
for (const k of ['weeks', 'copied', 'where']) assert.ok(keep.KEYS.includes(k)); console.log('OK: weeks, copies, search and map');
