// The field guide. Every drawer in Species has six kinds worth finding, and every film in Capture knows what it is good at.
import { lightNow, sunDay, cityNow } from './almanac.js';
import { ALL_PLACES, normalizeCity } from './explore.js';

// drawer: [the two perspectives of Explore that look for the same thing], then name | how to tell
export const KINDS = Object.fromEntries(`Chairs 2 3
Monobloc|One piece of plastic, out of one mould. It is in every country.
Bentwood café chair|Beech bent with steam, after Thonet's No. 14 of 1859.
Folding chair|Find the hinge. The whole idea is there.
Stool|No back, so it never faces anywhere.
Bolted in a row|Seats that cannot be moved closer.
Not a chair|A crate, a step, a wall with a cushion on it.
Tables 2 3
One leg|A café table. Look for the folded paper under the foot.
Trestle|Two legs that hold anything you lay on them.
Folding wings|It gets smaller when nobody visits.
Workbench|Read the marks: each one was a job.
Stone top|Cold to the hand, usually on iron.
Not a table|A barrel, a car bonnet, a spool of cable.
Doorways 0 4
Two leaves|A double door. One side is always used more.
Roller shutter|At its best when the shop is closed.
Arch|The wall is holding itself up.
Curtain|Noren, beads or plastic strips. A door that only hints.
Too small|For a cat, a meter, a child, nobody.
Blocked|Bricked up, painted shut, and still a door.
Windows 0 1
Sash|It slides up instead of opening out.
Casement|Hinged on one side, like a door.
Bay|The window that stepped out of the wall.
Round|An eye in the building. Often high up.
Shop window|A stage with nobody in it.
Blind|The frame is there. The window is not.
Cups 2 3
With a handle|Made so that you can forget it is hot.
No handle|Yunomi, gaiwan, bowl. Your hand tells you when.
Glass|You can always see how much is left.
Paper|It lives for ten minutes.
Enamel|Steel under glass. Look for the black chip.
Mended|Glue, staples or gold.
Stairs 0 6
Straight flight|One decision, all the way up.
Spiral|Photograph it from exactly below.
Fire escape|A staircase that hopes not to be used.
Worn stone|A dip in the middle: thousands of feet.
Ladder|Almost a staircase. Almost a wall.
To nowhere|It climbs and nothing is there.
Signs 4 3
Painted by hand|No two letters are quite the same.
Neon|Glass tubes, and a faint hum.
Ghost sign|Faded paint for a shop that is gone.
Enamel plate|Shiny, curved, with rust at the screws.
House number|Somebody chose that number's shape.
Left on paper|Tape, marker, urgency.
Lights 1 6
Street lamp|Count how many have different colours.
Bare bulb|The simplest lamp there is.
Tube|Flat light. Kitchens, stairwells, markets.
Lantern|The paper or the glass does the work.
Lit window|You see the room and the room does not see you.
On for nobody|A light in an empty place.
Shadows 1 6
Long one|Early or late. Longer than its owner.
Grid|A fence, a blind, a railing, thrown on the floor.
Through leaves|In Japanese, komorebi.
Your own|Put it somewhere interesting.
Two at once|Two lights, two shadows of one thing.
Without its owner|The thing itself stays out of the picture.
Reflections 1 6
Puddle|Get the phone down to the water.
Shop window|Inside and outside at the same time.
Curved metal|A kettle, a spoon, a car door.
Dark screen|Switched off, it starts showing you things.
Still water|Turn the picture over. Is it better?
You, by accident|You did not notice until later.
Plants 5 4
Through the pavement|Nobody asked it to grow there.
In a tin|Any pot that had another job before.
Climbing|It is using the building.
Behind glass|A window full of leaves.
Propped up|An old tree with a crutch.
Gone to seed|Dry, brown, and full of next year.
Textures 4 3
Peeling paint|Count the colours under the last one.
Rust|Iron going back to where it came from.
Worn wood|Smooth where the hands go.
Woven|Over, under, over. Find where it starts.
Crackle|A net of fine lines in the glaze.
Wet|The same surface, ten minutes after rain.
Street objects 3 4
Bollard|Look for the one that got hit.
Raised paving|Yellow lines and dots, to be read with the feet. First laid in Okayama in 1967.
Manhole cover|Many cities sign theirs.
Bench|Who is it designed to keep away?
Hydrant|Painted again and again, and softer every time.
Repair|Somebody fixed it with what they had.
Patterns 3 0
Grid|Stand square to it.
Stripes|Find some that were not meant as stripes.
Brick|Each row steps over by half a brick.
Tiles|Find where the pattern meets the wall and has to give up.
Lattice|Look through it, then look at it.
One wrong|A perfect pattern with one mistake.
Found faces 6 3
Plug or socket|Two eyes, often shocked.
House front|Two windows and a door.
Car|Most of them are angry.
Fruit or vegetable|Turn it until it looks back.
Bag or coat|Hanging, it remembers somebody.
The happy one|Much harder to find than the angry one.`.split('\n').reduce((A, l) => { if (l.includes('|')) { const [n, how] = l.split('|'); A[A.length - 1][1].kinds.push({ n, how }); } else { const q = l.split(' '), lens = q.splice(-2).map(Number); A.push([q.join(' '), { lens, kinds: [] }]); } return A; }, []));
export const kindKey = (family, name) => family + '/' + name;

// What a drawer has to do with today. tag is for the front of the drawer, line for the inside.
export function drawerNow(family, city, now = Date.now()) {
  const d = sunDay(city, now), l = lightNow(city, now), c = cityNow(city, now);
  if (family === 'Shadows' && d) return l.kind === 'low' || l.kind === 'gold' ? { tag: 'long now', line: l.kind === 'gold' ? 'The longest shadows of the day are out now.' : 'Right now a shadow is ' + l.k + ' times as long as its thing.' } : l.kind === 'high' ? { tag: 'long at ' + d.hour.golden, line: 'Short at this hour. They stretch until sunset, at ' + d.hour.set + '.' } : { tag: 'by lamp light', line: 'At night every lamp makes its own. Find two at once.' };
  if (family === 'Lights' && d) return { tag: now > d.set || now < d.rise ? 'on now' : 'on from ' + d.hour.set, line: now > d.set || now < d.rise ? 'They are on. Blue hour ends at ' + d.hour.dark + '.' : 'The first ones come on around sunset, at ' + d.hour.set + '.' };
  if (family === 'Windows' && d) return { tag: '', line: 'Between ' + d.hour.set + ' and ' + d.hour.dark + ' you can see the room and the sky in the same window.' };
  if (family === 'Reflections' && d) return { tag: l.kind === 'gold' ? 'now' : '', line: 'From ' + d.hour.golden + ' the sun is low enough to turn windows into mirrors.' };
  if (family === 'Plants' && c.season.length) { const p = c.season.find((x) => x.home === 5) || c.season[0]; return { tag: 'in season', line: 'At its best this month: ' + p.name + '.', place: p.id }; }
  if (['Chairs', 'Tables', 'Cups'].includes(family)) { if (c.markets.length) return { tag: 'market today', line: c.markets[0].name + ' is on today. Old ones end up there.', place: c.markets[0].id }; if (c.next) return { tag: '', line: 'Next market: ' + c.next.place.name + ', ' + (c.next.day === 'Tomorrow' ? 'tomorrow' : 'on ' + c.next.day) + '.', place: c.next.place.id }; }
  return null;
}
// Two places of the chosen city where a drawer fills up
export function placesFor(family, city, now = Date.now()) {
  const K = KINDS[family]; if (!K) return []; city = normalizeCity(city); const c = cityNow(city, now), hot = new Set(c.markets.concat(c.season).map((p) => p.id)), L = ALL_PLACES.filter((p) => p.city === city && K.lens.includes(p.home));
  const score = (p) => (hot.has(p.id) ? 0 : 2) + K.lens.indexOf(p.home) + (p.note && p.note.months && p.note.months.length < 12 && !hot.has(p.id) ? 3 : 0); let h = 0; for (const x of family) h = (h * 31 + x.charCodeAt(0)) % 97;
  const S = L.map((p, i) => [score(p) + ((i + h) % 7) * .1, p]).sort((a, b) => a[0] - b[0]); return S.slice(0, 2).map((x) => x[1]);
}

// The twelve films: what each one sees, and a small exercise that suits only that one
export const FILMS = [
  ['Nothing between you and it.', 'Take it once. Then take one step closer and take it again.'],
  ['Keeps the big shapes and throws the rest away.', 'Half close your eyes. If you still know what it is, it will work.'],
  ['Every patch of light becomes a letter.', 'Find something with one bright side and one dark side.'],
  ['Points in space. Bright things come forward.', 'One bright thing with nothing behind it.'],
  ['Newspaper ink: a dot or no dot.', 'Look for a shadow with a clean edge.'],
  ['Lines that bend around whatever is bright.', 'Cloth, hands, anything round.'],
  ['Remembers the shape and forgets the details.', 'Point it at a street lamp, or at somebody leaving.'],
  ['Two inks, never quite lined up.', 'Find two colours that disagree.'],
  ['A map of the light, drawn like hills.', 'Crumple a sheet of paper. It is a mountain range.'],
  ['Cross stitch. Every square is a decision.', 'Flowers, signs, tiles. Things your grandmother would frame.'],
  ['Ribbed glass between you and the thing.', 'Put a person behind it and ask them to move.'],
  ['The bright parts run down like wet paint.', 'A skyline, a row of bottles, a candle.']
];
