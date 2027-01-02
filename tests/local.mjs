// Today belongs to the chosen city: its seasons, its calendar, its leaves, and nothing left over from another one
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { citySeason, wall, clockIn } from '../src/local.js';
import { cityTiles, noShadow, shadowNow } from '../src/tiles.js';
import { CITIES, ALL_PLACES } from '../src/explore.js';
import { PHOTOS } from '../src/photos.js';
import { Day } from '../src/today.js';
const DAY = 864e5, t0 = Date.UTC(2027, 0, 2, 8, 53), plates = fs.readFileSync('src/plates.js', 'utf8'), names = {};
assert.equal(clockIn('Bogotá', t0), '03:53'); assert.match(noShadow('Bogotá', t0), /03:53 in Bogotá/); assert.equal(shadowNow('Bogotá', t0), null); assert.ok(shadowNow('Bogotá', t0 + 8 * 36e5).m > 0);
assert.equal(new Date(wall('Bogotá', Date.UTC(2027, 0, 2, 2))).getDate(), 1, 'it is still yesterday in Bogotá');
const marks = { Hangzhou: /solar term|Su Causeway|Xixi|Gushan/, Madrid: /Retiro|Madrid/, Bogotá: /Bogotá|Monserrate|Bolívar/, Tokyo: /72 seasons/ };
for (const city of CITIES) {
  names[city] = new Set();
  for (let i = 0; i < 365; i++) {
    const now = t0 + i * DAY, z = citySeason(city, now), L = cityTiles(city, now), all = JSON.stringify(L.map((t) => [t.k, t.v, t.say, t.ask]));
    if (city === 'Tokyo') assert.equal(z, null); else { names[city].add(z.name); assert.ok(z.say.length < 130 && z.ask.length < 72 && z.name.length <= 44, z.name); const d = z.pic.startsWith('d-'); assert.ok(d ? plates.includes('\n  ' + z.pic.slice(2) + '() {') : PHOTOS[z.pic], z.pic); }
    assert.equal(/72 seasons/.test(all), city === 'Tokyo', city + ' ' + all);
    for (const t of L) if (t.place) assert.equal(t.place.city, city);
    for (const [c, re] of Object.entries(marks)) if (c !== city) { const own = L.filter((t) => t.id[0] === 'z' || t.id[0] === 's').map((t) => t.k + t.say).join(); assert.ok(!re.test(own), city + ' shows ' + c + ': ' + own); }
    if (city === 'Bogotá') assert.ok(!/olstice|quinox/.test(all));
  }
  if (city !== 'Tokyo') assert.equal(names[city].size, city === 'Hangzhou' ? 24 : 12, city);
}
// changing the city on the same day changes what belonged to the other one, and keeps what was done
const mk = (date, state, go) => { const d = new Day({}); d.live = true; d.state = { finds: [], pages: [], seen: {}, ...state }; const R = Date; globalThis.Date = class extends R { constructor(...a) { a.length ? super(...a) : super(date); } static now() { return date; } }; try { return go(d); } finally { globalThis.Date = R; } };
let bound = 0;
for (let i = 0; i < 365; i += 2) for (const [a, b] of [['Hangzhou', 'Bogotá'], ['Tokyo', 'Madrid'], ['Lisbon', 'Hangzhou']]) {
  mk(t0 + i * DAY, { city: a }, (d) => {
    const one = d.dayDeck(); d.newDay(); d.setState = (x) => Object.assign(d.state, x); d.state.deck = one; one.L.forEach((x) => { d.state.seen[d.name(x.t)] = one.D; }); d.state.city = b; const two = d.dayDeck();
    assert.equal(d.dayDeck(), two, 'stable while nothing changes'); assert.equal(two.city, b); assert.equal(two.L.length, 3); assert.equal(new Set(two.L.map((x) => x.t)).size, 3);
    two.L.forEach((x) => { if (x.place) { bound++; assert.equal(ALL_PLACES.find((p) => p.id === x.place).city, b); } if (b !== 'Tokyo') assert.equal(x.ko, undefined); if (b === 'Bogotá') assert.ok(!/^(Winter|Spring|Summer|Autumn)$/.test(x.y || ''), x.y); });
    const done = { ...one, n: 3, L: one.L.map((x) => ({ ...x, done: '10:00' })) }; d.state.deck = done; assert.deepEqual(d.dayDeck().L, done.L, 'finished leaves stay');
  });
}
assert.ok(bound > 20); console.log('OK: every city has its own Today;', bound, 'market leaves checked');
