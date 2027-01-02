// What kind of day it is: the small season, the moon, the height of the sun, and what the city has on today.
// Everything is worked out on the phone from the date and the place.
import { sunAt, dusk } from './plates.js';
import { ALL_PLACES, CITIES, cityDay, normalizeCity } from './explore.js';
import { wall, citySeason } from './local.js';

// The 72 small seasons of the Japanese almanac, about five days each. They start where the sun is at 315 degrees, early in February.
// name | what happens | letter of what it asks for (p photo, f video, s sound, n note) | drawing | what to do with it
export const KO = `東風解凍|The east wind melts the ice|p glass|Find something that was solid yesterday.
黄鶯睍睆|Bush warblers start to sing|s bird|Record the first bird you hear before looking for it.
魚上氷|Fish come up through the ice|p wave|Find something coming up for air.
土脉潤起|Rain softens the soil|p stone|Photograph the ground just after it got wet.
霞始靆|Mist begins to linger|p fog|Find a distance you cannot quite see.
草木萌動|Grass sprouts, trees bud|p leaf|Find the smallest green thing on your street.
蟄虫啓戸|Insects open their doors|p door|Find a door opening after a long time shut.
桃始笑|The peach begins to smile|p flower|Photograph the first flower that opened, not the best one.
菜虫化蝶|Caterpillars become butterflies|p paper|Find something halfway to being something else.
雀始巣|Sparrows start their nests|p thread|Find something built out of leftovers.
桜始開|The first cherry blossoms|p flower|Look up under a tree. Keep the sky between the branches.
雷乃発声|Thunder is heard far away|s rain|Record something far away.
玄鳥至|The swallows return|p bird|Find something that came back.
鴻雁北|Wild geese fly north|p bird|Photograph somebody leaving.
虹始見|The first rainbows|p glass|Find light broken into colours.
葭始生|The first reeds sprout|p leaf|Find green growing out of water.
霜止出苗|The frost ends, rice seedlings grow|p leaf|Photograph things standing in a row, still small.
牡丹華|Peonies bloom|p flower|Find something wearing too many layers.
蛙始鳴|Frogs start to sing|s rain|Record the loudest small thing you can find.
蚯蚓出|Worms come to the surface|p road|Look only at the ground for five minutes. Keep one thing.
竹笋生|Bamboo shoots sprout|p leaf|Find something that was not this tall last week.
蚕起食桑|Silkworms wake and eat|p thread|Find the thread something is made of.
紅花栄|Safflowers bloom|p flower|Find a red you would paint a room with.
麦秋至|The wheat is ripe|p sun|Photograph everything that is the colour of bread.
蟷螂生|Praying mantises hatch|p leaf|Find something small with a lot of attitude.
腐草為螢|Rotten grass becomes fireflies|p lamp|Find a light with no lamp around it.
梅子黄|Plums turn yellow|p fruit|Find a fruit one day before it is perfect.
乃東枯|Self-heal withers|p leaf|Find what dries up while all the rest is green.
菖蒲華|Irises bloom|p flower|Find the exact violet of today.
半夏生|Crow-dipper sprouts|p leaf|Find a plant nobody planted.
温風至|Warm winds blow|f wind|Three seconds of something the wind is moving.
蓮始開|The first lotus opens|p flower|Be up early. Find something that closes by noon.
鷹乃学習|Hawks learn to fly|f bird|Film somebody learning to do something.
桐始結花|Paulownia trees set their buds|p leaf|Find next year already started.
土潤溽暑|The earth is damp, the air is thick|p glass|Find sweat on a glass, a wall, a window.
大雨時行|Great rains sometimes fall|s rain|Record water hitting three different things.
涼風至|Cool winds arrive|f wind|Three seconds of a curtain, a flag, a shirt.
寒蝉鳴|Evening cicadas sing|s wire|Record the hour when the street changes its sound.
蒙霧升降|Thick fog comes down|p fog|This is the season Kiri is named after. Photograph what the fog leaves.
綿柎開|Cotton flowers open|p thread|Find something white that is not clean.
天地始粛|The heat begins to rest|p shade|Find the shade everybody chose.
禾乃登|The rice ripens|p sun|Photograph something bending under its own weight.
草露白|Dew shines white on the grass|p glass|Get close to a drop. Keep what is inside it.
鶺鴒鳴|Wagtails sing|s bird|Record a sound that keeps time.
玄鳥去|The swallows leave|p wire|Find a place where something used to be.
雷乃収声|The thunder puts its voice away|s glass =hush|Record the quietest place you go through today.
蟄虫坏戸|Insects close their doors|p door|Photograph a place closing for the day.
水始涸|The fields are drained|p stone|Find the mark water left when it went away.
鴻雁来|The wild geese return|p bird|Photograph an arrival.
菊花開|Chrysanthemums bloom|p flower|Find something with more than thirty petals, leaves or lines.
蟋蟀在戸|Crickets sing by the door|s door|Record what can be heard from a doorway at night.
霜始降|The first frost|p window|Find something drawn by the cold.
霎時施|Light rain, now and then|p rain|Catch the minute between rain and no rain.
楓蔦黄|Maple and ivy turn|p leaf|Find a wall changing colour.
山茶始開|Camellias begin to bloom|p flower|Find the one thing flowering out of turn.
地始凍|The ground begins to freeze|p stone|Photograph the hardest thing on your way.
金盞香|Daffodils give their scent|n flower|Write down a smell before it goes.
虹蔵不見|Rainbows hide|p road|Make a photograph with almost no colour in it.
朔風払葉|The north wind sweeps the leaves|f wind|Film one leaf until it stops.
橘始黄|The tachibana turns yellow|p fruit|Find one warm colour in a cold street.
閉塞成冬|The cold closes in|p window|Photograph the inside from the outside.
熊蟄穴|Bears go into their dens|p lamp|Find the place where you would spend the winter.
鱖魚群|Salmon gather and swim upstream|f road|Film people all going the same way.
乃東生|Self-heal sprouts|p leaf|Find the one plant that prefers the cold.
麋角解|Deer shed their antlers|p paper|Find something left behind on purpose.
雪下出麦|Wheat sprouts under the snow|p snow|Find something growing where nothing should.
芹乃栄|Parsley flourishes|p leaf|Photograph the greenest thing you eat today.
水泉動|Springs begin to move|s wave|Record water you cannot see.
雉始雊|Pheasants begin to call|s bird|Record someone calling somebody.
款冬華|Butterburs bud|p flower|Find a bud. Come back in five days.
水沢腹堅|Ice thickens on the streams|p glass|Find something you can see through but not get through.
鶏始乳|Hens start to lay|p cup|Photograph the first good thing of the morning.`.split('\n').map((l, n) => { const [jp, en, how, ask] = l.split('|'), [g, m, w] = how.split(' '); return { n, jp, en, g: 'pfsn'.indexOf(g), m, w: w ? w.slice(1) : null, ask }; });

const RAD = Math.PI / 180, turn = (a) => ((a % 360) + 360) % 360, DAY = 864e5;
const sunLon = (ms) => { const d = ms / DAY - 10957.5, M = (357.529 + .98560028 * d) * RAD; return turn(280.459 + .98564736 * d + 1.915 * Math.sin(M) + .02 * Math.sin(2 * M)); };
export const koAt = (ms) => Math.floor(turn(sunLon(ms) - 315) / 5);
// the small season of a day, with its first and last date; the noon of that day decides
export function smallSeason(now = Date.now()) {
  const d = new Date(now), noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime(), n = koAt(noon); let a = 0, b = 0;
  while (a < 7 && koAt(noon - (a + 1) * DAY) === n) a++; while (b < 7 && koAt(noon + (b + 1) * DAY) === n) b++;
  return { ...KO[n], from: noon - a * DAY, to: noon + b * DAY, day: a + 1, of: a + b + 1 };
}
// The moon: how far it is past the new one, in degrees. Good to about an hour.
const lag = (ms) => {
  const d = ms / DAY - 10957.5, s = Math.sin, L = 218.316 + 13.176396 * d, M = (134.963 + 13.064993 * d) * RAD, S = (357.529 + .98560028 * d) * RAD, F = (93.272 + 13.22935 * d) * RAD, D = (297.85 + 12.190749 * d) * RAD;
  return turn(L + 6.289 * s(M) + 1.274 * s(2 * D - M) + .658 * s(2 * D) + .214 * s(2 * M) - .186 * s(S) - .114 * s(2 * F) + .059 * s(2 * D - 2 * M) + .057 * s(2 * D - S - M) + .053 * s(2 * D + M) + .046 * s(2 * D - S) - .041 * s(S - M) - .035 * s(D) - .03 * s(S + M) - sunLon(ms));
};
const meets = (from, at) => { let t = from, x = turn(lag(t) - at); for (let i = 0; i < 800; i++) { const u = t + 36e5, y = turn(lag(u) - at); if (y < x) { let a = t, b = u; for (let j = 0; j < 12; j++) { const m = (a + b) / 2; if (turn(lag(m) - at) > 180) a = m; else b = m; } return b; } t = u; x = y; } return null; };
const near = (a, b) => { const x = new Date(a), y = new Date(b); return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate(); };
export function moon(now = Date.now()) {
  const d = new Date(now), start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), a = lag(now), lit = Math.round((1 - Math.cos(a * RAD)) * 50), full = meets(start, 180), fresh = meets(start, 0);
  const isFull = near(full, now), isNew = near(fresh, now);
  return { age: a, lit, full, fresh, isFull, isNew, name: isFull ? 'Full tonight' : isNew ? 'New, no moon tonight' : a < 180 ? 'Growing' : 'Shrinking', next: full < fresh ? ['Full', full] : ['New', fresh] };
}
// A little moon in dots, for a svg path drawn with round caps: [dark part, lit part]
export function moonDots(age, r = 17, q = 3.1) {
  let A = '', B = ''; const c = Math.cos(age * RAD), R = Math.floor(r / q);
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const x = i * q, y = j * q; if (Math.hypot(x, y) > r) continue; const edge = Math.sqrt(r * r - y * y) * c, on = age < 180 ? x > edge : x < -edge; const s = 'M' + (r + 2 + x).toFixed(1) + ' ' + (r + 2 + y).toFixed(1) + 'h0'; if (on) B += s; else A += s; }
  return [A || 'M-9 -9', B || 'M-9 -9'];
}

const MID = Object.fromEntries(CITIES.map((c) => { const L = ALL_PLACES.filter((p) => p.city === c && p.point); return [c, [0, 1].map((i) => L.reduce((a, p) => a + p.point[i], 0) / L.length)]; }));
const ZONES = { Hangzhou: 'Asia/Shanghai', Madrid: 'Europe/Madrid', Barcelona: 'Europe/Madrid', Lisbon: 'Europe/Lisbon', London: 'Europe/London', Dublin: 'Europe/Dublin', 'Bogotá': 'America/Bogota', Tokyo: 'Asia/Tokyo' };
const clock = (ms, z) => new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit' }).format(Math.round(ms / 6e4) * 6e4);
export const hasLight = (city) => !!MID[normalizeCity(city)];
// Every hour of the sun for one day in one city, or null where Kiri does not know the place
export function sunDay(city, now = Date.now()) {
  const at = MID[normalizeCity(city)], zone = ZONES[normalizeCity(city)]; if (!at) return null; const { noon, golden, set } = dusk(at, now); if (!set) return null;
  const up = (h) => { let a = noon - 432e5, b = noon; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (sunAt(m, ...at).alt > h) b = m; else a = m; } return b; }, down = (h) => { let a = noon, b = noon + 432e5; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (sunAt(m, ...at).alt > h) a = m; else b = m; } return a; };
  const T = { dawn: up(-6), rise: up(-.833), soft: up(6), noon, golden: golden || noon, set, dark: down(-6) }, hour = {}; Object.keys(T).forEach((k) => { hour[k] = clock(T[k], zone); });
  return { ...T, hour, alt: sunAt(now, ...at).alt, at, zone, clock: (t) => clock(t, zone) };
}
const span = (ms) => { const m = Math.max(1, Math.round(ms / 6e4)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 : ''); };
const times = (alt) => { const r = 1 / Math.tan(alt * RAD); return r > 9.5 ? Math.round(r) : Math.round(r * 10) / 10; };
// The light at this minute, in words a photographer can use, and the films it suits
export function lightNow(city, now = Date.now()) {
  const d = sunDay(city, now); if (!d) return null; const { alt } = d;
  if (now < d.dawn || now >= d.dark) return { kind: 'night', t: 'Night until ' + (now < d.dawn ? d : sunDay(city, now + DAY) || d).hour.dawn, say: 'Only lamps now. Let them be the subject.', films: [6, 3] };
  if (now < d.rise) return { kind: 'blue', t: 'Sun up in ' + span(d.rise - now), say: 'Blue hour. Sky and lamps are equally bright.', films: [6, 2] };
  if (now >= d.set) return { kind: 'blue', t: 'Blue, ' + span(d.dark - now) + ' left', say: 'Blue hour. Sky and lamps are equally bright.', films: [6, 2] };
  if (now < d.soft) return { kind: 'gold', t: 'Golden, ' + span(d.soft - now) + ' left', say: 'The sun is almost flat. Shoot towards it, or along the wall.', films: [7, 10] };
  if (now >= d.golden) return { kind: 'gold', t: 'Golden, ' + span(d.set - now) + ' left', say: 'The sun is almost flat. Shoot towards it, or along the wall.', films: [7, 10] };
  const k = times(alt); return { kind: k > 1.6 ? 'low' : 'high', k, t: 'Golden in ' + span(d.golden - now), say: k > 1 ? 'Shadows are ' + k + ' times as long as things.' : 'Shadows are shorter than things. Look for hard edges.', films: k > 1.6 ? [4, 8] : [1, 11] };
}
// The day as an arc of dots, in a box w wide: night below the line, gold near it, and where the sun is now
export function sunArc(city, now = Date.now(), w = 344, h = 96) {
  const d = sunDay(city, now); if (!d) return null; const a0 = d.noon - 432e5, base = h - 20, top = Math.max(20, sunAt(d.noon, ...d.at).alt), y = (alt) => base - alt / top * (base - 8), P = { day: '', gold: '', night: '' }, N = 86;
  for (let i = 0; i <= N; i++) { const t = a0 + i / N * DAY, alt = sunAt(t, ...d.at).alt, yy = y(alt); if (yy > h) continue; P[alt < -.833 ? 'night' : alt < 6 ? 'gold' : 'day'] += 'M' + (4 + i / N * (w - 8)).toFixed(1) + ' ' + yy.toFixed(1) + 'h0'; }
  const x = (t) => 4 + (t - a0) / DAY * (w - 8), t = Math.max(a0, Math.min(a0 + DAY, now)); return { ...P, x: x(t), y: Math.min(h - 3, y(d.alt)), base, riseX: x(d.rise), setX: x(d.set), d };
}

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// What the chosen city has today: markets by day of the week, and places that are only good some months
export function cityNow(city, now = Date.now()) {
  city = normalizeCity(city); const L = ALL_PLACES.filter((p) => p.city === city), t = cityDay(city, now), M = L.filter((p) => p.note && p.note.days && p.note.days.length < 7);
  const soon = M.map((p) => ({ p, in: [0, 1, 2, 3, 4, 5, 6].find((k) => p.note.days.includes((t.day + k) % 7)) })).sort((a, b) => a.in - b.in);
  const season = L.filter((p) => p.note && p.note.months && p.note.months.length < 12 && p.note.months.includes(t.month));
  return { markets: soon.filter((x) => x.in === 0).map((x) => x.p), next: soon[0] && soon[0].in ? { place: soon[0].p, day: soon[0].in === 1 ? 'Tomorrow' : WEEK[(t.day + soon[0].in) % 7] } : null, season: season.sort((a, b) => a.note.months.length - b.note.months.length) };
}

// One leaf that only makes sense today. The rarest thing wins: the moon, then a market, then the light; the small season the rest of the time.
export function onlyToday(city, now = Date.now()) {
  const D = Math.round(Date.UTC(new Date(now).getFullYear(), new Date(now).getMonth(), new Date(now).getDate()) / DAY), m = moon(now), c = cityNow(city, now), d = sunDay(city, now), z = citySeason(city, now), ko = z ? null : smallSeason(wall(city, now));
  if (m.isFull) return { g: 0, m: 'moon', t: 'Full moon tonight. Find something lit only by it.', y: 'Only tonight', k: 'moon' };
  if (m.isNew) return { g: 0, m: 'moon', t: 'No moon tonight. Find the darkest place near you.', y: 'Only tonight', k: 'moon' };
  if (z && z.first) return { g: 0, m: z.m, t: z.ask, y: z.name, k: 'season' };
  if (ko && ko.day === 1) return { ...season(ko), k: 'ko' };
  if (c.markets.length && D % 2 === 0) { const p = c.markets[D % c.markets.length]; return { g: 0, m: 'cup', t: p.name + ' is on today. Bring back the odd one out.', y: 'Only today', k: 'market', place: p.id }; }
  if (d && D % 3 === 1) return { g: 0, m: 'sun', t: 'At ' + d.hour.golden + ' the light turns gold. Be outside by then.', y: 'Until ' + d.hour.set, k: 'light' };
  if (d && D % 6 === 3) return { g: 0, m: 'shade', t: 'Shadows are at their longest from ' + d.hour.golden + '. Keep one without its owner.', y: 'Until ' + d.hour.set, k: 'light' };
  return null;
}
const season = (ko) => ({ g: ko.g, m: ko.m, w: ko.w, t: ko.ask, y: ko.en, ko: ko.n });
