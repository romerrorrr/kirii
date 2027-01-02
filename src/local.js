// What time of year it is in each city, told with that city's own calendar: the 72 small seasons only in Tokyo,
// the 24 solar terms in Hangzhou, and the months as people there see them everywhere else.
import { koAt } from './almanac.js';
import { normalizeCity } from './explore.js';

const ZONE = { Hangzhou: 'Asia/Shanghai', Madrid: 'Europe/Madrid', Barcelona: 'Europe/Madrid', Lisbon: 'Europe/Lisbon', London: 'Europe/London', Dublin: 'Europe/Dublin', 'Bogotá': 'America/Bogota', Tokyo: 'Asia/Tokyo' };
const DAY = 864e5, rows = (t) => t.trim().split('\n').map((l) => l.split('|'));
/** The same minute, as the calendar on a wall in that city would read it. */
export function wall(city, now = Date.now()) {
  const z = ZONE[normalizeCity(city)]; if (!z) return now; const q = {};
  new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(now).forEach((x) => { q[x.type] = +x.value; });
  return new Date(q.year, q.month - 1, q.day, q.hour, q.minute).getTime();
}
export const clockIn = (city, now = Date.now()) => { const d = new Date(wall(city, now)), z = (n) => String(n).padStart(2, '0'); return z(d.getHours()) + ':' + z(d.getMinutes()); };
export const zoneOf = (city) => ZONE[normalizeCity(city)] || null;

// name|picture: d- a drawing, anything else a photograph|motif|what happens|what to look for
const TERMS = rows(`立春 Start of spring|d-blossom|flower|The plum trees flower on Gushan before anything else dares to.|One flower on a bare branch.
雨水 Rain water|d-downpour|rain|The cold dries up and the rain takes its place.|The lake with rain on it, seen from above.
惊蛰 Insects wake|s-6|leaf|The first thunder is said to wake everything that slept under the ground.|Something small that was not there last week.
春分 Spring equinox|s-7|flower|Peach and willow take turns along the Su Causeway.|One pink thing next to one green thing.
清明 Clear and bright|s-12|bird|The best tea of the year is picked before this day and just after it.|Hands that smell of leaves.
谷雨 Grain rain|s-17|flower|The last rain of spring, good for the seeds and for the peonies.|A flower too heavy for its stem.
立夏 Start of summer|s-18|leaf|Children are weighed on a market scale, and frogs begin at night.|Record the first night with windows open.
小满 Grain fills|s-23|leaf|The grain is nearly full, never completely. People here like it that way.|Something almost finished.
芒种 Grain in ear|s-24|rain|The plum rains arrive and stay for weeks. Nothing dries.|Umbrellas, left to drip somewhere.
夏至 Summer solstice|d-longday|sun|The longest day. People eat cold noodles.|The last light on the highest roof.
小暑 Small heat|d-lotus|flower|The lotus opens on the lake, early, before the boats.|A leaf holding one drop of water.
大暑 Great heat|s-37|leaf|The hottest days of the year, and the loudest cicadas.|Record a tree that is shouting.
立秋 Start of autumn|s-45|wind|Autumn only in the calendar. The storms come in the afternoon.|A cloud taller than the city.
处暑 The heat stops|s-41|leaf|The rice bends around Liangzhu and the nights begin to cool.|The first person wearing sleeves.
白露 White dew|s-42|glass|Cool enough at night for water to appear on the grass.|Something wet on a morning without rain.
秋分 Autumn equinox|s-50|leaf|Day and night the same, and crickets in the dark half.|Record the smallest singer you can hear.
寒露 Cold dew|s-49|flower|Chrysanthemums, and crab on every table.|One flower nobody is photographing.
霜降 Frost comes down|d-persimmon|fruit|Persimmons stay on the tree after the leaves have gone.|One warm colour in a grey street.
立冬 Start of winter|d-ginkgo|leaf|The ginkgos turn all at once, and the ground turns with them.|A yellow floor.
小雪 Small snow|d-reeds|wind|It rarely snows yet. What is white is the reeds at Xixi.|Something white that is not snow.
大雪 Great snow|d-ducks|bird|The winter ducks are back on the lake, in pairs.|Two of anything, side by side.
冬至 Winter solstice|d-lowsun|sun|The longest night. From here the days only grow.|The longest shadow you can find at noon.
小寒 Small cold|s-56|flower|Narcissus bulbs flower in bowls of water on window sills.|Something growing indoors on purpose.
大寒 Great cold|s-70|glass|The last and hardest cold, and everybody cleaning for the new year.|Something carried out of a house.`);
const MONTHS = {
  Madrid: `Frost in the Casa de Campo|s-55|snow|The coldest dawns of the year, and the cleanest skies.|Breath, yours or somebody else’s.
The almond trees flower|d-blossom|flower|Quinta de los Molinos turns white and pink, late in the month.|One flower on a bare branch.
The first tables in the sun|d-tables|cup|One warm wall is enough for everybody to go outside.|The only chair that is in the sun.
Judas trees, flowers before leaves|d-carpet|flower|They flower straight from the branch, purple, all over the Retiro.|Petals where nobody planted them.
Roses in the Parque del Oeste|d-roses|flower|The Rosaleda is at its fullest this month.|A rose that is already falling apart.
Swifts between the roofs|d-swifts|bird|They scream around the old streets when the light goes.|Record the sky at nine in the evening.
The heat empties the street|d-bigsun|sun|At four in the afternoon nobody is outside who can avoid it.|The narrowest piece of shade in use.
The city goes away|d-shutters|window|Shutters down, notes on the doors, seats on the metro.|A sign that says when they will be back.
Rain on hot pavement|d-downpour|rain|The first storm after the summer, and the smell of it.|A puddle less than one hour old.
The Retiro changes colour|d-leaf|leaf|The horse chestnuts go first, then everybody else.|A leaf of two colours.
The ginkgos let go|d-ginkgo|leaf|They turn yellow together and drop it all in a few days.|A yellow floor.
Long shadows before five|d-lowsun|shade|The sun stays low all day and gets into places it never sees.|Light far inside a building.`,
  Barcelona: `Mimosa, in the middle of winter|d-mimosa|flower|Yellow on the hills while everything else waits.|The only yellow thing in a grey street.
Almond blossom on Montjuïc|d-blossom|flower|The first white on the south side of the hill.|One flower on a bare branch.
The sea at its coldest|s-36|wave|The water is always two months behind the air.|The one person in the water.
Wisteria over the railings|d-wisteria|flower|It hangs from the garden walls up in Sarrià and Gràcia.|Something spilling over a wall.
Swifts in the patios|d-swifts|bird|Back from Africa, and loud above every inner courtyard.|Record the sky from the inside of a block.
A yellow carpet of tipuana|d-carpet|flower|The street trees drop their flowers on everything that stands still.|A car nobody has moved.
Cicadas at noon|s-37|leaf|The trees in the parks make more noise than the traffic.|Record the loudest tree.
The sea at its warmest|d-bigsun|sun|Everybody is on the sand, or has left.|Something forgotten on the beach.
Storms that come from the sea|s-11|rain|The warm water sends them in, suddenly, all month.|The sky five minutes before.
The swallows go|s-12|bird|One morning the wires are empty.|An empty wire.
Plane leaves on the Rambla|d-leaf|leaf|Big as hands, and noisy to walk on.|Record somebody walking through them.
Low light down to the sea|d-lowsun|sun|In the Eixample the winter sun runs along whole streets.|The shadow of a person one block away.`,
  Lisbon: `Yellow sorrel in the cracks|s-42|flower|It grows anywhere there is a little earth, and it opens only in the sun.|The smallest garden in the street.
Camellias open|s-54|flower|They like the rain this city gets in winter.|A whole flower on wet stone.
The swallows come back|s-12|bird|They take the same nests under the same roofs.|A nest, and who lives below it.
Wisteria on the garden walls|d-wisteria|flower|For two or three weeks it smells before you see it.|Something spilling over a wall.
Jacarandas begin|d-carpet|flower|Late in the month whole avenues turn the colour of the evening.|Purple on the pavement.
Basil on every window sill|d-basil|leaf|A small round pot with a paper flower and a verse, for Santo António.|A poem small enough for a flag.
The north wind, every afternoon|d-laundry|wind|The nortada cools the city and dries its clothes.|Washing, in the act of flying.
Too bright to look at|d-bigsun|sun|White stone, white walls, and the river behind them.|Somebody using their hand as a hat.
The sea at its warmest|s-36|wave|The Atlantic needs the whole summer to heat up. It is still cold.|Wet footprints on a dry step.
The first rain in months|d-downpour|rain|The stone pavement turns into a mirror, and a slide.|A street lamp, seen in the ground.
Saint Martin’s summer|d-lowsun|sun|A few warm days that come back every November, with chestnuts.|A coat carried over an arm.
Fog on the river|s-38|road|Some mornings the bridge has no other side.|Something that stops halfway.`,
  London: `Bare planes along the streets|d-bare|leaf|You can see the seeds, hung like buttons, and everything behind them.|A building that leaves hide in summer.
Snowdrops|d-snowdrops|flower|First in the old churchyards, then in every park.|The first white thing on the ground.
Daffodils on the slopes|s-56|flower|Nobody remembers planting them.|A flower near something very ugly.
Bluebells in the last woods|d-bluebells|flower|Highgate and Wanstead, at the end of the month. Stay on the path.|A floor you should not step on.
Hawthorn and swifts|d-blossom|flower|White hedges on the marshes, and the first screaming over the roofs.|Something that arrived this week.
Light until ten|d-longday|sun|The evening goes on so long that people forget to go home.|The last table outside.
Swifts, for a few weeks more|d-swifts|bird|They leave at the beginning of August without telling anyone.|Record the sky above a terrace.
Blackberries by the canal|f-blackberries|fruit|Free, if you get there before the others.|Stained fingers.
Conkers on the ground|d-conkers|leaf|Brand new and polished for one day only.|Something shiny that nobody made.
The deer roar in Richmond Park|d-antler|leaf|Early in the morning, from very far away. Keep fifty metres.|Record something calling somebody.
Leaves against every door|d-leaf|leaf|The plane trees let go last, and all at once.|What the wind has put together.
Dark by four|d-lowsun|window|The shortest days. Every lit window becomes a stage.|A room seen from the street.`,
  Dublin: `Geese on the football fields|d-goose|bird|Brent geese from Arctic Canada spend the winter on the bay and in the parks.|A visitor standing in the wrong place.
Snowdrops|d-snowdrops|flower|Saint Brigid’s month, and the old first month of spring.|The first white thing on the ground.
Daffodils, and wind|s-56|flower|They lie down and get up again all month.|Something holding on.
Gorse on Howth Head|d-gorse|flower|Yellow all the way down to the water. It smells of coconut.|Two colours that touch without mixing.
Hawthorn in flower|d-blossom|flower|The May bush. It is still bad luck to bring it indoors.|A tree nobody dares to cut.
Light until eleven|d-longday|sun|The sky in the north never gets completely dark.|The latest photograph you have ever taken without a lamp.
Sun and rain in the same hour|s-14|rain|Somewhere behind you there is probably a rainbow.|A person dressed for the wrong weather.
Heather on the headland|d-heather|flower|Purple among the last of the gorse.|The colour of the hill, on something else.
Conkers on the ground|d-conkers|leaf|Brand new and polished for one day only.|Something shiny that nobody made.
The deer roar in the Phoenix Park|d-antler|leaf|Go at dawn. Keep fifty metres, and do not feed them.|Record something calling somebody.
Leaves in the canal|d-leaf|leaf|They travel slowly and stop at every lock.|Something floating without a plan.
The low sun|d-lowsun|sun|At noon it stands hardly higher than a house at the end of the street.|Your own shadow on a building far away.`,
  'Bogotá': `Dry days, cold dawns|d-cerros|sun|The clearest weeks of the year. Before sunrise it can fall under five degrees.|The line of the hills, without one cloud.
Strong sun, close up|d-bigsun|sun|At 2,600 metres the light is hard and the shade is cold.|The border between sun and shade, with a person on it.
The rains begin|d-downpour|rain|Clear in the morning, and everybody knows what comes after lunch.|An umbrella before it is needed.
Thunder after lunch|s-45|rain|The wettest weeks. The clouds build up against the hills all morning.|The sky five minutes before.
Sun and rain at the same time|s-14|rain|Somewhere over the savanna there is probably a rainbow.|A person dressed for the wrong weather.
Mist down from the páramo|s-34|road|Thin cold rain that hardly falls. Monserrate comes and goes.|Something that is there and then is not.
The wind comes over the hills|d-laundry|wind|The drier weeks return, and nothing on a balcony stays still.|Something in the act of flying.
Kites|d-kites|wind|The month of wind. The whole Simón Bolívar park looks up.|The person at the other end of the string.
The clouds come back|s-57|rain|The second rains start little by little.|A grey that has another colour in it.
Birds from the north|d-perch|bird|Warblers land here after flying down from Canada and the United States.|Somebody who has come from far away.
The second rains|d-downpour|rain|Streets turn into mirrors every afternoon.|A street lamp, seen in the ground.
The rain lets go|d-reeds|wind|Clear hours again over the wetlands, full of birds that came for the winter.|Record a place with water and no traffic.`
};
Object.keys(MONTHS).forEach((c) => { MONTHS[c] = rows(MONTHS[c]); });
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** The season a city is in, or null where its calendar is not known. Tokyo has its own 72 in almanac.js. */
export function citySeason(city, now = Date.now()) {
  const c = normalizeCity(city), d = new Date(wall(c, now)), noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime(), make = (id, n, r, x) => ({ id: 'z-' + id + '-' + n, name: r[0], pic: r[1], m: r[2], say: r[3], ask: r[4], ...x });
  if (c === 'Hangzhou') {
    const at = (ms) => Math.floor(koAt(ms) / 3), n = at(noon); let a = 0, b = 0; while (a < 17 && at(noon - (a + 1) * DAY) === n) a++; while (b < 17 && at(noon + (b + 1) * DAY) === n) b++;
    const r = TERMS[n].slice(), jp = r[0].slice(0, 2); r[0] = r[0].slice(3); return make('han', n, r, { jp, to: noon + b * DAY, first: a === 0, of: 'One of the 24 solar terms of the Chinese year, ' + jp + '. ' });
  }
  const L = MONTHS[c]; return L ? make(c.slice(0, 3).toLowerCase(), d.getMonth(), L[d.getMonth()], { month: MON[d.getMonth()], first: d.getDate() === 1, to: new Date(d.getFullYear(), d.getMonth() + 1, 0, 12).getTime(), of: '' }) : null;
}

// Bogotá eats from every altitude at once, so its fruit takes turns instead of following the month
const FRUIT = 'Lulo|Uchuvas|Granadilla|Curuba|Tree tomatoes|Guava|Passion fruit|Blackberries from the cold country|Soursop|Gulupa|Yellow pitahaya|Papaya'.split('|');
export const fruitAt = (now = Date.now()) => { const d = new Date(wall('Bogotá', now)); return (d.getMonth() * 2 + (d.getDate() > 15 ? 1 : 0)) % 12; };
export const fruitNow = (now = Date.now()) => FRUIT[fruitAt(now)];
