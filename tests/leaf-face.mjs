import assert from 'node:assert/strict';
import { Day } from '../src/today.js';
import { FIELD } from '../src/field-images.js';
// A stock library is not an artist, and a numeral leaf always has a photograph inside its digits.
const day = new Day({}); day.live = true; day.state = { finds: [] };
const D = day.epoch(new Date(2027, 0, 2)), leaf = { D, id: 'x', g: 0, t: 'Find where two lines almost touch.', m: 'wire', w: null, a: null, ph: null, y: '' };
for (const ph of Object.keys(FIELD)) assert.doesNotMatch(day.face({ ...leaf, l: 'photo', ph, c: 0 }, {}).cr, /pexels|unsplash/i);
for (const m of new Set(day.bank().map((o) => o.m))) for (const c of [0, 1, 2]) {
  const f = day.face({ ...leaf, l: 'numeral', m, c }, {});
  assert.match(f.numBg, /url\(assets\/[\w-]+\.webp\)/, m); assert.equal(f.dn, '02');
}
console.log('Leaf faces: credits and numerals verified');
