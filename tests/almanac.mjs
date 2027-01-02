import assert from 'node:assert/strict';
import { KO, smallSeason, moon, moonDots, sunDay, lightNow, sunArc, cityNow, onlyToday } from '../src/almanac.js';
import { KINDS, drawerNow, placesFor, FILMS } from '../src/guide.js';
import { readDays, hourDots, colourOf } from '../src/patterns.js';
import { hangNew, doneThings, SPOTS, PRINTS } from '../src/studio.js';
import { INITIAL_FAMILIES } from '../src/species.js';
import { CITIES, ALL_PLACES } from '../src/explore.js';
import { Day } from '../src/today.js';
import fs from 'node:fs';
const at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();
// The 72 small seasons, against the dates published by nippon.com (each can move by a day)
assert.equal(KO.length, 72); assert.ok(KO.every((k) => [...k.jp].length >= 3 && k.ask.length < 72 && k.g >= 0));
for (const [m, d, jp] of [[1, 1, '雪下出麦'], [1, 20, '款冬華'], [2, 4, '東風解凍'], [2, 24, '霞始靆'], [3, 26, '桜始開'], [5, 11, '蚯蚓出'], [6, 11, '腐草為螢'], [8, 18, '蒙霧升降'], [9, 13, '鶺鴒鳴'], [12, 12, '熊蟄穴']]) assert.ok([-1, 0, 1].some((k) => smallSeason(at(2027, m, d + k)).jp === jp), jp);
const year = new Set(); for (let i = 0; i < 365; i++) { const k = smallSeason(at(2027, 1, 1) + i * 864e5); year.add(k.n); assert.ok(k.of >= 4 && k.of <= 6); } assert.equal(year.size, 72);
// The moon, against the U.S. Naval Observatory tables for 2027
for (const [t, k] of [[Date.UTC(2027, 0, 7, 20, 24), 'fresh'], [Date.UTC(2027, 0, 22, 12, 17), 'full'], [Date.UTC(2027, 5, 19, 0, 44), 'full'], [Date.UTC(2027, 9, 29, 13, 36), 'fresh']]) assert.ok(Math.abs(moon(t - 5 * 864e5)[k] - t) < 20 * 6e4, k);
assert.ok(moon(at(2027, 1, 2)).lit < 40); assert.equal(moonDots(180)[0], 'M-9 -9');
for (const c of CITIES) { const d = sunDay(c, at(2027, 1, 2)); assert.ok(d.dawn < d.rise && d.rise < d.soft && d.soft < d.noon && d.noon < d.golden && d.golden < d.set && d.set < d.dark, c); assert.ok(sunArc(c, at(2027, 7, 2)).gold); for (let h = 0; h < 24; h++) { const l = lightNow(c, d.noon - 432e5 + h * 36e5); assert.ok(l.t.length <= 24 && l.say && l.films.every((f) => FILMS[f]), l.t); } }
assert.equal(lightNow('Seoul'), null); assert.match(cityNow('Madrid', Date.UTC(2027, 0, 3, 11)).markets.map((p) => p.name).join(), /Rastro/);
assert.match(onlyToday('Hangzhou', at(2027, 1, 22, 20)).t, /moon/); assert.ok(onlyToday('Tokyo', at(2027, 1, 6)).ko === 66); assert.equal(onlyToday('Bogotá', at(2027, 8, 1, 12)).k, 'season');
// Every drawer has its six kinds, and places to look for them in every city
assert.deepEqual(Object.keys(KINDS), INITIAL_FAMILIES); for (const k of INITIAL_FAMILIES) { assert.equal(new Set(KINDS[k].kinds.map((x) => x.n)).size, 6); for (const c of CITIES) { assert.equal(placesFor(k, c).length, 2); drawerNow(k, c); } assert.deepEqual(placesFor(k, 'Seoul'), []); } assert.equal(FILMS.length, 12);
// A day's deck can end with a leaf of its own, and finished or kept leaves are never replaced
const mk = (date) => { const d = new Day({}); d.live = true; d.state = { finds: [], pages: [], seen: {}, city: 'Tokyo' }; const R = Date; globalThis.Date = class extends R { constructor(...a) { a.length ? super(...a) : super(date); } static now() { return date; } }; try { return d.dayDeck(); } finally { globalThis.Date = R; } };
const deck = mk(at(2027, 1, 6)); assert.equal(deck.L.length, 3); assert.equal(deck.L[2].ko, 66); const face = new Day({}); face.state = { finds: [] }; face.rows = (t, z, ls, w) => { let n = 1, x = 0; t.split(' ').forEach((q) => { const k = q.length * (z * .5 + ls); if (x && x + k > w) { n++; x = 0; } x += k + z * .25; }); return n; }; assert.ok(face.face(deck.L[2], {}).ko && face.face(deck.L[2], {}).ring.includes('M'));
// On a small season the words never reach the name above them, which ends at 362, also when the leaf is answered
for (let ko = 0; ko < 72; ko++) for (const done of [null, '17:30']) { const f = face.face({ ...deck.L[2], ko, t: KO[ko].ask, done }, {}), [, low] = f.h.match(/bottom:(\d+)px/), [, z] = f.h.match(/400 (\d+)px/); assert.ok(502 - low - face.rows(KO[ko].ask, +z, -1.5, 304) * z * 1.02 >= 366, KO[ko].ask + (done || '')); }
// Reading the days
const f = (i, tm, n) => ({ id: 'f' + i, at: at(2027, 1, 1 + i), d: '0' + (i + 1) + '.01.2027', tm, kind: 'photo', img: 'x', tags: [{ n }] }), R = readDays([f(0, '16:40', 'Cups'), f(1, '17:02', 'Cups'), f(2, '16:55', 'Signs'), f(3, '11:00', 'Cups'), f(4, '16:30', 'Cups')], [], 'Hangzhou', at(2027, 1, 6));
assert.ok(R.enough); assert.match(R.when, /16:00 and 18:00, when the light is gold/); assert.deepEqual(R.what[0], ['Cups', 4]); assert.equal(R.gaps.length, 3); assert.ok(hourDots(R.hours).length > 20); assert.deepEqual(colourOf([10, 10, 10, 255, 10, 10, 10, 255]), [10, 10, 10]); assert.ok(!readDays([], [], 'Seoul').enough);
// The Studio wall: new finds take the good places once, and what is taken down stays down
const F = Array.from({ length: 20 }, (_, i) => ({ id: 'a' + i, img: 'x', at: i })), S = hangNew(null, F); assert.equal(Object.keys(S.wall).length, SPOTS.length); assert.equal(S.wall[SPOTS[0]], 'a19');
const w = { ...S.wall }; delete w[0]; assert.equal(hangNew({ ...S, wall: w }, F).wall[0], undefined); assert.equal(hangNew(S, F.slice(5)).wall[SPOTS[15]] === undefined, !F.slice(5).some((x) => x.id === S.wall[SPOTS[15]]));
assert.equal(Object.keys(PRINTS).length, 27); Object.values(PRINTS).forEach((p) => p === 'city' || assert.ok(fs.existsSync('assets/' + p + '.webp'), p));
assert.deepEqual(doneThings([{ id: 'walk-1', name: 'A', endedAt: 5, min: 3, ids: [] }], [{ id: 'z', ask: 'Q', at: 9 }, { id: 'y', at: 1 }], [{ id: 'o', titulo: 'T', cuando: 1, tam: 'p' }]).map((x) => x.id), ['po', 'wwalk-1', 'az']);
assert.ok(!fs.readFileSync('studio/room.js', 'utf8').includes('illumi.')); assert.ok(ALL_PLACES.length);
console.log('Almanac, field guide, patterns and studio verified');
