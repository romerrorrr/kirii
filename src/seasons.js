// More of what only happens now: what is on the market stalls, what is coming in the calendar, what crosses the sky,
// the colour of these ten days, the word of the season, what can be heard at this hour, and the good days to begin.
// All of it is worked out on the phone from the date and the city.
import { moon, sunDay, koAt } from './almanac.js';
import { cityDay, normalizeCity } from './explore.js';
import { fruitNow, citySeason } from './local.js';

const DAY = 864e5, MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const rows = (t) => t.trim().split('\n').map((l) => l.split('|'));

// One thing that is good to eat each month, by city. In Bogotá the harvest follows the altitude, not the month, so its fruit takes turns (see local.js).
const STALLS = {
  Hangzhou: 'Winter bamboo shoots|Shepherd’s purse|Spring bamboo shoots|The first Longjing tea|Loquats from Tangqi|Yangmei berries|Lotus seed pods|Water caltrops|Osmanthus flowers|Hairy crab|Lotus root|Salted duck hung to dry',
  Tokyo: 'Strawberries|Nanohana, rape blossoms|Clams|Bamboo shoots|The first bonito|Green plums|Edamame|Peaches|Nashi pears|Chestnuts|Persimmons|Yuzu',
  Madrid: 'Oranges|Mandarins|Strawberries|Asparagus|Cherries|Apricots|Peaches|Figs|Grapes|Pomegranates|Persimmons|Mandarins with their leaves',
  Barcelona: 'Calçots|Artichokes|Calçots, the last ones|Broad beans|Cherries|Apricots|Peaches|Figs|Grapes|Pomegranates|Chestnuts|Oranges',
  Lisbon: 'Oranges|Tangerines|Broad beans|Loquats|Cherries|Sardines|Plums|Figs|Grapes|Quinces|Chestnuts|Walnuts',
  London: 'Parsnips|Purple sprouting broccoli|Rhubarb|Morels|Asparagus|Strawberries|Cherries|Plums|Blackberries|Pumpkins|Chestnuts|Red cabbage',
  Dublin: 'Leeks|Kale|Purple sprouting broccoli|Rhubarb|New potatoes|Strawberries|Gooseberries|Blackcurrants|Blackberries|Apples|Pumpkins|Brussels sprouts'
};
const WAYS = ['Find the one nobody would pick.', 'Photograph them in the seller’s hands.', 'Find them in a bag, going home.', 'Keep the price, written by hand.', 'Photograph the pile before it goes down.'];
export function onTheStalls(city, now = Date.now()) {
  const c = normalizeCity(city), L = STALLS[c]; if (!L && c !== 'Bogotá') return null; const t = cityDay(c, now), v = L ? L.split('|')[t.month - 1] : fruitNow(now), w = WAYS[Math.floor(now / DAY) % WAYS.length]; return { v, s: 'On the stalls in ' + MON[t.month - 1] + '. ' + w, ask: v.replace(/,.*/, '') + '. ' + w };
}

// ---- the calendar. Lunar days come from the calendar every browser already has
let LUNAR; try { LUNAR = new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric', timeZone: 'Asia/Shanghai' }); } catch (e) { LUNAR = null; }
export function lunar(ms) { if (!LUNAR) return null; const p = {}; LUNAR.formatToParts(new Date(ms)).forEach((x) => { p[x.type] = x.value; }); const m = parseInt(p.month, 10), d = parseInt(p.day, 10); return m && d ? { m, d, leap: /bis/.test(p.month) } : null; }
const easter = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return [Math.floor(n / 31), n % 31 + 1]; };
// when: 12.25 a date, L8.15 a lunar date, E-47 days from Easter, K0 first day of that small season, M8.1L last Monday of August
const DATES = {
  Hangzhou: `N0|Lunar New Year|The first red of the year, still wet.
N14|Lantern Festival|A lantern, and the face it lights.
K12|Qingming, the day to sweep the graves|Green dumplings, or a hand full of willow.
L5.5|Dragon Boat Festival|Something wrapped in a leaf and tied with string.
L7.7|Qixi, the night of the two stars|Two things that only meet once.
L8.15|Mid-Autumn, the harvest moon|The moon, with somebody looking at it.
L9.9|Double Ninth, the day to climb|The highest place you can reach on foot.
L12.8|Laba, eight-grain porridge|A pot big enough for everybody.
K63|Winter solstice|The longest shadow of the year, at noon.`,
  Tokyo: `1.7|Nanakusa, seven herbs in the rice|Seven greens in one picture.
K0-1|Setsubun, beans against the demons|A bean on the floor.
3.3|Hinamatsuri, the day of the dolls|Somebody small, dressed for a great occasion.
4.8|Hanamatsuri, the flower festival|A flower placed there on purpose.
5.5|Children’s Day|A fish swimming in the wind.
7.7|Tanabata, wishes tied to bamboo|A wish in somebody else’s handwriting.
8.13|Obon begins|A light left on for someone.
L8.15|Tsukimi, looking at the moon|The moon, and what is set out for it.
11.15|Shichi-go-san|A child walking carefully in new shoes.
K63|Winter solstice, yuzu in the bath|Something yellow floating.
12.31|Omisoka, the last night|The last bowl of noodles.`,
  Madrid: `1.5|The Three Kings ride in|A sweet still on the ground.
1.17|San Antón, animals are blessed|Somebody holding their animal very still.
5.15|San Isidro|A carnation where it should not be.
8.15|La Paloma|A balcony dressed for a party.
12.31|The twelve grapes|Twelve of something, before midnight.`,
  Barcelona: `1.5|The Three Kings arrive by sea|A sweet still on the ground.
4.23|Sant Jordi, a book and a rose|A rose carried like something else.
6.23|Night of Sant Joan|A fire reflected in something.
9.24|La Mercè|People standing on people.
10.31|Castanyada|Chestnuts in a paper cone.`,
  Lisbon: `4.25|The day of the carnations|A red carnation, however it got there.
6.12|Night of Santo António|Smoke, and sardines under it.
11.11|São Martinho, chestnuts and new wine|Smoke at a street corner.
12.31|The last night|A light over water.`,
  London: `E-47|Pancake Day|Something in the air for a second.
M8.1L|Notting Hill Carnival|One feather, on its own.
11.5|Bonfire Night|The faces, not the fireworks.
12.31|The last night|People all looking the same way.`,
  Dublin: `2.1|St Brigid’s Day, the first of spring|A cross made of rushes, or anything woven.
3.17|St Patrick’s Day|The one person not wearing green.
6.16|Bloomsday|A straw hat on a working day.
10.31|Samhain, the night the year turns|A mask being put on.`,
  'Bogotá': `8.6|The city’s birthday|The oldest door you can find.
12.7|Night of the little candles|One candle lit from another.
12.31|The last night|Something yellow, for luck.`
};
const ALL = `K9|Spring equinox, day and night the same|Something split exactly in half by light.
K27|Summer solstice, the longest day|The last light of the longest day.
K45|Autumn equinox, day and night the same|Something split exactly in half by shadow.
K63|Winter solstice, the longest night|The longest shadow of the year, at noon.`;
// The official first day of the lunar year: the moon of 2027 is new four minutes before midnight, too close for the browser to call
const NEW_YEAR = { 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19], 2035: [2, 8] };
const noonOf = (y, m, d) => new Date(y, m - 1, d, 12).getTime();
const falls = (when, ms) => {
  const d = new Date(ms), y = d.getFullYear(), m = d.getMonth() + 1, n = d.getDate(); let q;
  if (when[0] === 'L') { const l = lunar(ms); q = when.slice(1).split('.'); return !!l && !l.leap && l.m === +q[0] && l.d === +q[1]; }
  if (when[0] === 'N') { const t = NEW_YEAR[y]; return !!t && noonOf(y, t[0], t[1] + +when.slice(1)) === noonOf(y, m, n); }
  if (when[0] === 'K') { q = /^K(\d+)(-1)?$/.exec(when); const a = ms - 432e5 + (q[2] ? DAY : 0); return koAt(a) !== +q[1] && koAt(a + DAY) === +q[1]; }
  if (when[0] === 'E') { const e = easter(y), t = new Date(noonOf(y, e[0], e[1] + +when.slice(1))); return t.getMonth() + 1 === m && t.getDate() === n; }
  if (when[0] === 'M') { q = /^M(\d+)\.(\d)L$/.exec(when); return m === +q[1] && d.getDay() === +q[2] && new Date(ms + 7 * DAY).getMonth() + 1 !== m; }
  q = when.split('.'); return m === +q[0] && n === +q[1];
};
const howFar = (n) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : 'In ' + n + ' days');
// The nearest day worth waiting for, within two weeks
export function comingDay(city, now = Date.now(), north = true, reach = 14) {
  const L = rows(DATES[normalizeCity(city)] || '1.1|New Year|The first light of the year.').concat(north ? rows(ALL) : []), d = new Date(now), noon = noonOf(d.getFullYear(), d.getMonth() + 1, d.getDate());
  for (let i = 0; i <= reach; i++) { const ms = new Date(new Date(noon).setDate(d.getDate() + i)).getTime(), f = L.find((x) => falls(x[0], ms)); if (f) return { v: f[1], in: i, s: howFar(i) + '. Find: ' + f[2].charAt(0).toLowerCase() + f[2].slice(1), ask: f[2], at: ms }; } return null;
}

// ---- the sky. Showers come back on the same nights every year; the moon decides if they can be seen
const SHOWERS = rows(`1.3|Quadrantids|3
4.21|Lyrids|2
5.5|Eta Aquariids|3
7.30|Southern Delta Aquariids|2
8.12|Perseids|3
10.21|Orionids|2
11.16|Leonids|2
12.13|Geminids|3
12.21|Ursids|1`);
const ECLIPSES = [{ at: [2027, 8, 2], v: 'Eclipse of the sun', s: 'Partial here, in the morning. Never look at it without a proper filter. Look at the ground under a tree instead.', in: ['Madrid', 'Barcelona', 'Lisbon', 'London', 'Dublin'] }];
export function lookUp(city, now = Date.now(), reach = 6) {
  const d = new Date(now), y = d.getFullYear(), here = normalizeCity(city), today = noonOf(y, d.getMonth() + 1, d.getDate()), far = (ms) => Math.round((ms - today) / DAY);
  for (const e of ECLIPSES) { const n = far(noonOf(...e.at)); if (n >= 0 && n <= 21 && e.in.includes(here)) return { v: e.v, s: howFar(n) + '. ' + e.s, ask: 'The shadow of a tree during the eclipse. Every gap is a small sun.', in: n }; }
  for (const [when, name] of SHOWERS) { const [m, n] = when.split('.').map(Number), at = noonOf(y, m, n), k = far(at); if (k < 0 || k > reach) continue; const lit = moon(at + 432e5).lit, next = new Date(at + DAY); return { v: name + ', shooting stars', s: (k === 0 ? 'Tonight' : k === 1 ? 'Tomorrow night' : 'In ' + k + ' nights, to the morning of ' + next.getDate() + ' ' + MON[next.getMonth()]) + '. ' + (lit < 35 ? 'The moon stays out of the way. Go where the lamps end.' : lit < 75 ? 'Half a moon in the way. Turn your back to it.' : 'A bright moon will hide most of them.'), ask: 'The darkest piece of sky you can find.', in: k, lit }; }
  return null;
}

// ---- your shadow: how long it is and where it points, for somebody 1.7 m tall
const WINDS = ['north', 'north east', 'east', 'south east', 'south', 'south west', 'west', 'north west'];
export function yourShadow(city, now, sunAt) { const d = sunDay(city, now); if (!d || d.alt < 2) return null; const s = sunAt(now, ...d.at), L = 1.7 / Math.tan(s.alt * Math.PI / 180), to = ((s.az + 180) % 360 + 360) % 360, w = WINDS[Math.round(to / 45) % 8]; return { m: L < 10 ? Math.round(L * 10) / 10 : Math.round(L), to: w, lit: WINDS[Math.round(to / 45) % 8] }; }

// ---- the colour of these ten days: three a month, with the names and values of the traditional palette of Japan
const HUES = rows(`銀鼠|Ginnezu|silver mouse|91989F
白練|Shironeri|boiled white silk|FFFFFB
縹|Hanada|the old everyday blue|006284
藍鼠|Ainezu|indigo mouse|566C73
青磁|Seiji|celadon|69B0AC
鶯|Uguisu|bush warbler|6C6A2D
若竹|Wakatake|young bamboo|5DAC81
苔|Koke|moss|838A2D
柳|Yanagi|willow|91AD70
萌黄|Moegi|the first leaves|7BA23F
藤|Fuji|wisteria|8B81C3
白緑|Byakuroku|pale verdigris|A8D8B9
杜若|Kakitsubata|water iris|622954
菖蒲|Ayame|iris|6F3381
松葉|Matsuba|pine needles|42602D
瓶覗|Kamenozoki|one look into the indigo jar|A5DEE4
水|Mizu|water|81C7D4
錆浅葱|Sabiasagi|rusted pale blue|6699A1
瑠璃|Ruri|lapis|005CAF
浅葱|Asagi|pale leek|33A6B8
青竹|Aotake|green bamboo|00896C
紺青|Konjo|deep prussian blue|113285
水浅葱|Mizuasagi|water and leek|66BAB7
錆御納戸|Sabionando|rusted storeroom blue|336774
鬱金|Ukon|turmeric|EFBB24
狐|Kitsune|fox|9B6E23
利休鼠|Rikyunezu|the grey of the tea master|707C74
栗皮|Kurikawa|chestnut skin|6A4028
蘇芳|Suo|sappanwood|8E354A
深緋|Kokiake|deep scarlet|86473F
煤竹|Susutake|bamboo dark with smoke|6E552F
小豆|Azuki|red bean|954A45
海老茶|Ebicha|lobster brown|734338
鳩羽鼠|Hatobanezu|dove wing|72636E
鉄|Tetsu|iron|26453D
墨|Sumi|ink|1C1C1C`).map(([jp, n, en, hex]) => ({ jp, n, en, hex: '#' + hex, rgb: [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) }));
export function colourNow(now = Date.now()) { const d = new Date(now); return HUES[d.getMonth() * 3 + Math.min(2, Math.floor((d.getDate() - 1) / 10))]; }
// How near one colour is to another, from 0 to 100, as an eye would say it
const lab = (c) => { const f = c.map((v) => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }), x = (f[0] * .4124 + f[1] * .3576 + f[2] * .1805) / .9505, y = f[0] * .2126 + f[1] * .7152 + f[2] * .0722, z = (f[0] * .0193 + f[1] * .1192 + f[2] * .9505) / 1.089, g = (t) => (t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116); return [116 * g(y) - 16, 500 * (g(x) - g(y)), 200 * (g(y) - g(z))]; };
export function nearness(a, b) { const p = lab(a), q = lab(b), dl = (q[0] - p[0]) * .6, da = q[1] - p[1], db = q[2] - p[2], far = Math.hypot(dl, da, db), k = Math.max(0, Math.round(100 - far * 1.9)); const dc = Math.hypot(q[1], q[2]) - Math.hypot(p[1], p[2]), tip = far < 11 ? 'That is it' : Math.abs(dc) > 16 && Math.abs(dc) > Math.abs(dl) && (dc < 0 ? Math.hypot(q[1], q[2]) < 22 : Math.hypot(p[1], p[2]) < 22) ? (dc < 0 ? 'Greyer' : 'Stronger') : Math.abs(dl) > Math.max(Math.abs(da), Math.abs(db)) ? (dl > 0 ? 'Lighter' : 'Darker') : Math.abs(da) > Math.abs(db) ? (da > 0 ? 'Redder' : 'Greener') : db > 0 ? 'Yellower' : 'Bluer'; return { k, tip, found: far < 11 }; }

// ---- the word of the season, for a note. Words poets in Japan use to say what time of year it is
const WORDS = rows(`初空|hatsuzora|the first sky of the year
息白し|iki shiroshi|breath you can see
水仙|suisen|daffodils
薄氷|usugori|thin ice
春めく|harumeku|signs of spring
鶯|uguisu|the bush warbler
水温む|mizu nurumu|the water gets warm
囀り|saezuri|birds all talking
山笑う|yama warau|the mountain laughs
花冷え|hanabie|cold among the blossoms
燕|tsubame|swallows
行く春|yuku haru|spring, leaving
菖蒲|ayame|irises
南風|minami|wind from the south
忘れ霜|wasurejimo|the frost that came late
滴り|shitatari|water dripping from a rock
梅雨|tsuyu|the long rain
百合|yuri|lilies
昼寝|hirune|a nap
蓮|hasu|lotus
虹|niji|rainbow
蝉|semi|cicadas
天の川|amanogawa|the river of stars
喜雨|kiu|rain everybody wanted
月見|tsukimi|looking at the moon
野分|nowaki|wind that parts the fields
鈴虫|suzumushi|bell crickets
案山子|kakashi|a scarecrow
薄紅葉|usumomiji|leaves just turning
柿|kaki|persimmons
小春日和|koharubiyori|a warm day that is not summer
時雨|shigure|rain that passes
落葉|ochiba|fallen leaves
山眠る|yama nemuru|the mountain sleeps
北風|kitakaze|wind from the north
年忘|toshiwasure|forgetting the year`);
export function seasonWord(now = Date.now(), city = 'Tokyo') { const z = citySeason(city, now); if (z) return { jp: z.jp || '', ro: '', en: z.name }; const d = new Date(now), [jp, ro, en] = WORDS[d.getMonth() * 3 + Math.min(2, Math.floor((d.getDate() - 1) / 10))]; return { jp, ro, en }; }

// ---- what can be heard at this hour
const HEAR = { blue0: ['the first bird, before the sun', 'a shutter going up', 'the street before its first car'], gold0: ['cups being put down', 'a broom outside', 'doors, one after another'], day: ['three kinds of steps', 'a machine that hums one note', 'somebody selling something', 'water inside a wall', 'a language you do not speak', 'a place where the noise stops'], gold1: ['keys', 'a ball against a wall', 'the last deliveries'], blue1: ['birds arguing over a tree', 'lamps when they turn on', 'a kitchen from the street'], night: ['a fridge through a door', 'one person walking', 'something far away', 'the hum under the quiet'] };
export function hearNow(city, now = Date.now()) { const d = sunDay(city, now), k = !d ? 'day' : now < d.dawn || now >= d.dark ? 'night' : now < d.rise ? 'blue0' : now < d.soft ? 'gold0' : now >= d.set ? 'blue1' : now >= d.golden ? 'gold1' : 'day', L = HEAR[k]; return L[Math.floor(now / DAY) % L.length]; }

// ---- rokuyo: the six days that take turns in the Japanese calendar. People still choose them to marry, move or open a shop
const SIX = [['大安', 'Taian', 'the best day to begin something'], ['赤口', 'Shakko', 'only noon is lucky'], ['先勝', 'Sensho', 'the morning is lucky, do not wait'], ['友引', 'Tomobiki', 'good for doing it with a friend'], ['先負', 'Senbu', 'the afternoon is lucky, take it slowly'], ['仏滅', 'Butsumetsu', 'a day to finish, not to begin']];
export function sixDay(now = Date.now()) { const d = new Date(now), noon = noonOf(d.getFullYear(), d.getMonth() + 1, d.getDate()), at = (ms) => { const l = lunar(ms); return l ? (l.m + l.d) % 6 : null; }, k = at(noon); if (k === null) return null; let n = 0; while (n < 12 && at(noon + n * DAY) !== 0) n++; const [jp, name, say] = SIX[k], b = new Date(noon + n * DAY); return { jp, name, say, good: k === 0, next: n, nextDay: b.getDate() + ' ' + MON[b.getMonth()] }; }
