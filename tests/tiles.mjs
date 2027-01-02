// Every city, every day of two years: each picture of Today has a short name, a label and something to do
import assert from 'node:assert/strict';
import { cityTiles, shadowNow } from '../src/tiles.js';
import { CITIES } from '../src/explore.js';
let n = 0;
for (const city of [...CITIES, 'Nowhere']) for (let d = 0; d < 730; d += 1) {
  const now = Date.UTC(2027, 0, 1, 4) + d * 864e5, L = cityTiles(city, now), at = city + ' ' + new Date(now).toISOString().slice(0, 10);
  assert.ok(L.length >= 3 && L.length <= 7, at); assert.equal(new Set(L.map((t) => t.id)).size, L.length, at + ' repeats');
  assert.equal(L.filter((t) => !t.wide).length % 2, 0, at + ' leaves one alone');
  for (const t of L) { n++; assert.ok(t.k.length <= 27 && t.v.length <= 44 && !/undefined|NaN/.test(JSON.stringify([t.k, t.v, t.say, t.ask, t.full])), at + ' ' + t.k + ' / ' + t.v); if (!t.place) assert.ok(t.say.length < 190 && t.ask && t.full, at + ' ' + t.v); }
  const s = shadowNow(city, now); if (s) assert.ok(s.m > 0 && !/NaN/.test(s.body + s.cast));
}
console.log('OK:', n, 'tiles');
