// An afternoon put together: close places, in an order the light can keep, and links a map understands.
import assert from 'node:assert/strict';
import { outing, again, legUrl, routeUrl, toAmap, lightAt, chart, descent, keepsHours } from '../src/outing.js';
import { CITIES, ALL_PLACES } from '../src/explore.js';
import { apart } from '../src/atlas.js';

const MIN = 6e4; let n = 0;
for (const city of CITIES) for (const day of ['2027-01-04T02:00:00Z', '2027-04-14T02:00:00Z', '2027-07-08T02:00:00Z']) for (const wi of [0, 1, 4, 6]) {
  const now = Date.parse(day), o = outing({ city, wi, now }); assert.ok(o, city + ' has an afternoon on ' + day); n++;
  assert.ok(o.stops.length >= 2 && o.stops.length <= 3); assert.equal(new Set(o.stops.map((s) => s.p.id)).size, o.stops.length);
  o.stops.forEach((s, i) => { assert.equal(s.p.city, city); assert.ok(s.from >= now, 'it has not begun yet'); assert.ok(!(s.p.note && s.p.note.days), 'no place that opens one day a week'); if (i) { const gap = s.from - o.stops[i - 1].to, need = o.legs[i - 1].min * MIN; assert.ok(Math.abs(gap - need) <= 5 * MIN, city + ': time to walk there'); assert.ok(apart(s.p.point, o.stops[i - 1].p.point) <= 1.7); } });
  const end = o.stops[o.stops.length - 1]; assert.ok(Math.abs(end.to - o.sun.set) <= 5 * MIN, 'it ends with the sun'); assert.ok(!keepsHours(end.p), 'nothing with a door at the end'); assert.ok(o.km <= 3);
  o.stops.forEach((s) => assert.match(lightAt(s, o.sun, 'west'), /\.$/));
  const M = chart(o), A = descent(o), flat = JSON.stringify([M, A]); assert.ok(!/null|NaN/.test(flat)); M.S.concat([M.sun]).forEach(([x, y]) => assert.ok(x > 10 && x < 380 && y > 10 && y < 290, city + ': inside the map')); M.S.forEach((a, i) => M.S.forEach((b, j) => j > i && assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > 32, city + ': numbers apart')));
}
// late in the evening it speaks of tomorrow, and with little time left it only offers what still fits
assert.equal(outing({ city: 'Madrid', now: Date.parse('2027-01-04T19:30:00Z') }).tomorrow, true); assert.equal(outing({ city: 'Madrid', now: Date.parse('2027-01-04T11:00:00Z') }).tomorrow, false);
// another one is really another one, and one that was begun comes back the same
const now = Date.parse('2027-01-04T09:00:00Z'), a = outing({ city: 'Lisbon', now }), b = outing({ city: 'Lisbon', now, turn: 1 }), ids = (o) => o.stops.map((s) => s.p.id);
assert.ok(ids(a).filter((i) => ids(b).includes(i)).length < 2); assert.deepEqual(again({ city: 'Lisbon', ids: ids(a), at: a.sun.noon }, now + 6 * 36e5).stops.map((s) => [s.p.id, s.from, s.to]), a.stops.map((s) => [s.p.id, s.from, s.to])); assert.equal(again({ city: 'Lisbon', ids: ['gone', ids(a)[0]], at: a.sun.noon }), null); assert.equal(outing({ city: 'Nowhere at all', now }), null);
// maps
const P = ids(a).map((i) => ALL_PLACES.find((p) => p.id === i)), u = new URL(routeUrl(P, 'Lisbon', true)), g = new URL(routeUrl(P, 'Lisbon', false)); assert.equal(u.pathname, '/directions'); assert.equal(u.searchParams.getAll('waypoint').length, P.length - 2); assert.equal(u.searchParams.get('mode'), 'walking'); assert.equal(g.searchParams.get('api'), '1'); assert.match(g.searchParams.get('origin'), /^-?\d+\.\d+,-?\d+\.\d+$/);
const H = outing({ city: 'Hangzhou', now }).stops.map((s) => s.p), m = new URL(legUrl(H[0], H[1], 'Hangzhou')); assert.equal(m.hostname, 'uri.amap.com'); assert.equal(m.searchParams.get('mode'), 'walk'); assert.match(m.searchParams.get('to'), /^12\d\.\d+,30\.\d+,/); const [la, lo] = toAmap([30.25, 120.15]); assert.ok(Math.abs(la - 30.2476) < .0004 && Math.abs(lo - 120.1547) < .0004);
console.log('An afternoon: ' + n + ' put together, all of them walkable and on time');
