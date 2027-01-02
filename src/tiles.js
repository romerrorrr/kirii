// What a city has to show today, as pictures with one line each. The longer story waits behind the tap.
import { smallSeason, moon, moonDots, cityNow, sunDay } from './almanac.js';
import { onTheStalls, comingDay, lookUp, yourShadow, colourNow } from './seasons.js';
import { wall, citySeason, clockIn, fruitAt } from './local.js';
import { sunAt } from './plates.js';
import { normalizeCity } from './explore.js';
import { PHOTOS } from './photos.js';

// Small seasons that already have a good drawing in Explore
const DRAWN = { 5: 'leaf', 10: 'blossom', 13: 'goose', 15: 'reeds', 31: 'lotusbridge', 48: 'heron', 58: 'neighbour', 59: 'persimmon', 64: 'antler' };
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const say = (t) => { const d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()]; }, cap = (s) => s.charAt(0).toUpperCase() + s.slice(1), stop = (s) => s.replace(/[.\s]+$/, '') + '.';
export const slug = (s) => s.replace(/,.*/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** Names of the pictures each thing uses: f- for food, s- for the 72 small seasons, d- for days in the calendar. */
export const foodKey = (v) => 'f-' + slug(v), seasonKey = (n) => 's-' + n, dayKey = (v) => 'd-' + slug(v).replace(/^the-three-kings.*/, 'three-kings');
export const photoFile = (id) => 'assets/ph/' + id + '.webp';
const dark = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 < 140; };
const inDays = (n) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : 'In ' + n + ' days');
const DUSK = ['Full moon', 'No moon tonight', 'The moon is growing', 'The moon is shrinking'];

export function cityTiles(city, now = Date.now()) {
  // `here` is the same minute on the calendar of that city: in Bogotá it can still be yesterday
  const here = wall(city, now), near = normalizeCity(city) === 'Bogotá', c = cityNow(city, now), L = [], month = MON[new Date(here).getMonth()], pic = (id, lens) => (PHOTOS[id] ? { id, lens } : null);
  // somewhere to go
  const go = (p, k) => L.push({ id: 'p-' + p.id, k, v: p.name, place: p, art: p, pic: pic(p.id, p.draw ? p.draw[0] : 0) });
  if (c.markets[0]) go(c.markets[0], 'Open today'); else if (c.season[0]) go(c.season[0], 'At its best'); else if (c.next) go(c.next.place, c.next.day === 'Tomorrow' ? 'Tomorrow' : 'On ' + c.next.day);
  // something to eat, and a colour to find
  const food = onTheStalls(city, now);
  if (food) L.push({ id: foodKey(food.v), k: 'To eat now', v: food.v.replace(/,.*/, ''), pic: near ? null : pic(foodKey(food.v), 2), art: near ? { id: foodKey(food.v), draw: [4, 'fruit', fruitAt(now)], note: {}, plain: true } : null, big: near ? '' : '食', say: near ? 'There is always fruit in Bogotá: it comes down from every altitude. These days, look for this one.' : 'In season in ' + city + ' in ' + month + '. Look on the market stalls.', ask: food.ask.split('. ').slice(1).join('. ') || food.ask, full: food.ask });
  const hue = colourNow(here);
  if (hue) L.push({ id: 'colour', k: 'Colour to find', v: cap(hue.en), hex: hue.hex, big: hue.jp, pale: dark(hue.hex) ? '#F6F4EC' : '#171815', say: 'Old Japan gave a colour to every part of the year. These ten days are ' + hue.n + '.', ask: 'Point the camera at things. Kiri tells you when you are close.', full: 'Find ' + hue.n + ', ' + hue.en + '.', hue: hue.hex });
  // tonight
  const m = moon(now), sky = lookUp(city, here), eclipse = sky && /Eclipse/.test(sky.v), [A, B] = moonDots(sky && !eclipse ? 0 : eclipse ? 40 : m.age, 46, 5.2);
  const phase = DUSK[m.isFull ? 0 : m.isNew ? 1 : m.age < 180 ? 2 : 3], turnsInto = m.next[0] === 'Full' ? 'Full moon' : 'New moon';
  L.push(sky ? { id: 'sky', k: sky.in === 0 ? (eclipse ? 'Today' : 'Tonight') : sky.in === 1 ? (eclipse ? 'Tomorrow' : 'Tomorrow night') : 'In ' + sky.in + (eclipse ? ' days' : ' nights'), v: eclipse ? sky.v : 'Shooting stars', night: true, A: eclipse ? A : '', B: eclipse ? B : '', rain: !eclipse, say: eclipse ? sky.s.replace(/^[^.]*\. /, '') : 'The ' + sky.v.replace(/,.*/, '') + ' come back every year on these nights. ' + sky.s.replace(/^[^.]*\. /, ''), ask: sky.ask, full: sky.ask }
    : { id: 'moon', k: 'Tonight', v: phase, night: true, A, B, say: m.lit + '% of it is lit. ' + turnsInto + ' on ' + say(m.next[1]) + '.', ask: m.isFull ? 'Something lit only by it.' : m.isNew ? 'The darkest place on your street.' : 'The moon between two buildings.', full: m.isFull ? 'Find something lit only by the full moon.' : m.isNew ? 'Find the darkest place on your street.' : 'Find the moon between two buildings.' });
  // what is coming
  const soon = comingDay(city, here, !near);
  if (soon) { const [v, ...rest] = soon.v.split(', '); L.push({ id: dayKey(soon.v), k: inDays(soon.in), v, pic: pic(dayKey(soon.v), 6), big: soon.in ? String(soon.in) : '', tone: '#761D29', say: (rest.length ? cap(rest.join(', ')) + '. ' : '') + 'It falls on ' + say(soon.at) + '.', ask: soon.ask, full: soon.ask }); }
  // the season, told by the calendar of that city
  const z = citySeason(city, now), draw = (id, d) => ({ id, draw: [5, d], note: {}, plain: true });
  if (z) { const d = z.pic.startsWith('d-') ? z.pic.slice(2) : null; L.push({ id: z.id, k: z.month ? city + ' in ' + z.month : 'Season, until ' + say(z.to), v: z.name, art: d ? draw(z.id, d) : null, pic: d ? null : pic(z.pic, 5), big: z.jp || '', tone: '#C3CE79', say: z.of + z.say, ask: z.ask, full: z.ask }); }
  else { const ko = smallSeason(here); L.push({ id: seasonKey(ko.n), k: 'Season, until ' + say(ko.to), v: ko.en, art: DRAWN[ko.n] ? draw(seasonKey(ko.n), DRAWN[ko.n]) : null, pic: DRAWN[ko.n] ? null : pic(seasonKey(ko.n), 5), big: ko.jp.slice(0, 2), tone: '#C3CE79', say: 'The old calendar of Japan has 72 seasons, each about five days long. This is day ' + ko.day + ' of ' + ko.of + ', ' + ko.jp + '.', ask: ko.ask, full: ko.ask }); }
  const more = c.markets[0] ? c.markets[1] || c.season[0] : c.season[1]; if (more) go(more, more === c.markets[1] ? 'Open today' : 'At its best');
  // the first one goes across the page; so does the last when it would be left alone
  L.forEach((t, i) => { t.wide = i === 0 || (i === L.length - 1 && L.length % 2 === 0); });
  return L;
}

/** Somebody 1.7 m tall and the shadow they throw at this minute, for a strip `w` wide. */
export function shadowNow(city, now, w = 344) {
  const s = yourShadow(city, now, sunAt); if (!s) return null; const d = sunDay(city, now), h = 44, left = now > d.noon, len = Math.min(w - 60, s.m / 1.7 * h), x = left ? 16 : w - 16, dir = left ? 1 : -1;
  const body = [[0, -40], [0, -36.5], [-3, -31], [0, -31], [3, -31], [-3, -27], [0, -27], [3, -27], [-3, -23], [0, -23], [3, -23], [-2.4, -19], [2.4, -19], [-2.4, -15], [2.4, -15], [-2.4, -11], [2.4, -11], [-2.4, -7], [2.4, -7], [-2.4, -3], [2.4, -3]];
  return { m: s.m, to: s.to, body: body.map(([a, b]) => 'M' + (x + a).toFixed(1) + ' ' + (h + b).toFixed(1) + 'h0').join(''), cast: Array.from({ length: Math.max(1, Math.floor(len / 4.4)) }, (_, i) => 'M' + (x + dir * (6 + i * 4.4)).toFixed(1) + ' ' + (h + 2) + 'h0' + 'M' + (x + dir * (8.2 + i * 4.4)).toFixed(1) + ' ' + (h + 6) + 'h0').join(''), left };
}

/** Without a sun there is no shadow: say what time it is there, and when it comes back. */
export function noShadow(city, now = Date.now()) {
  const d = sunDay(city, now); if (!d || d.alt >= 2) return ''; if (d.alt > -.8) return 'The sun is touching the ground. Your shadow is longer than the street.'; const next = now < d.rise ? d : sunDay(city, now + 864e5) || d;
  return 'No shadow now. It is ' + clockIn(city, now) + ' in ' + normalizeCity(city) + ', and the sun comes up at ' + next.hour.rise + '.';
}
