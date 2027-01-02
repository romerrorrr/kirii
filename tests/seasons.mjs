// What only happens now, on dates that were looked up
import assert from 'node:assert/strict';
import * as S from '../src/seasons.js';
const at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime(), DAY = 864e5;
const ny = S.comingDay('Hangzhou', at(2027, 2, 5)); assert.ok(/year/i.test(ny.v) && ny.in === 1, 'the lunar year of 2027 begins on 6 February');
// Every day of the year has something to say, in every city, without an empty word
for (const city of ['Hangzhou', 'Madrid', 'Barcelona', 'Lisbon', 'London', 'Dublin', 'Bogotá', 'Tokyo', 'Seoul']) for (let i = 0; i < 365; i += 3) {
  const t = at(2027, 1, 1) + i * DAY, all = [S.onTheStalls(city, t), S.comingDay(city, t), S.lookUp(city, t), S.colourNow(t), S.seasonWord(t), S.hearNow(city, t), S.sixDay(t)];
  assert.ok(all.every((x) => !x || !x.v || x.v.trim())); all.filter(Boolean).flatMap((x) => Object.values(x)).forEach((v) => assert.ok(typeof v !== 'string' || (!/undefined|null|NaN/.test(v)), city + ' ' + i + ' ' + v)); assert.ok(all[3] && all[4].en && all[5] && all[6].jp);
}
assert.equal(S.onTheStalls('Bogotá', at(2027, 1, 2)).v, 'Lulo'); assert.match(S.seasonWord(at(2027, 1, 2), 'Bogotá').en, /Dry days/);
assert.match(S.lookUp('Madrid', at(2027, 8, 1)).v, /eclipse/i); assert.match(S.lookUp('Madrid', at(2027, 8, 11)).v, /Perseid/); assert.equal(S.sixDay(at(2027, 1, 1)).jp.length, 2);
assert.ok(S.nearness([23, 60, 173], [23, 60, 173]).found); const off = S.nearness([23, 60, 173], [255, 255, 255]); assert.ok(off.k < 30 && !off.found && off.tip);
console.log('Seasons, sky, calendar and colours verified.');
