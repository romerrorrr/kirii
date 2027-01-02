// What your days say when they are read together. Nothing here is a score: it only points at what is there, and at what is missing.
import { sunDay, hasLight } from './almanac.js';
import { labelsOf } from './species.js';

const hourOf = (f) => { const m = /^(\d\d):(\d\d)$/.exec(f.tm || ''); return m ? +m[1] + m[2] / 60 : null; }, two = (n) => String(n).padStart(2, '0');
export const ENOUGH = 5;
export function readDays(finds, walks, city, now = Date.now()) {
  const own = finds.filter((f) => f.at), H = own.map(hourOf).filter((x) => x !== null), d = hasLight(city) ? sunDay(city, now) : null, local = (t) => { const [a, b] = d.clock(t).split(':').map(Number); return a + b / 60; };
  // the busiest two hours
  let at = 0, most = 0; for (let h = 0; h < 24; h++) { const n = H.filter((x) => (x - h + 24) % 24 < 2).length; if (n > most) { most = n; at = h; } }
  const band = d ? { rise: local(d.rise), golden: local(d.golden), set: local(d.set) } : null, mid = (at + 1) % 24;
  const when = !H.length ? '' : 'You look most between ' + two(at) + ':00 and ' + two((at + 2) % 24) + ':00' + (band && mid >= band.golden - .5 && mid <= band.set + .5 ? ', when the light is gold.' : band && (mid > band.set || mid < band.rise) ? ', after dark.' : '.');
  const count = (L) => { const C = new Map(); L.forEach((x) => C.set(x, (C.get(x) || 0) + 1)); return [...C].sort((a, b) => b[1] - a[1]); };
  const what = count(own.flatMap((f) => [...new Set(labelsOf(f))])), where = count(own.map((f) => f.walkCity || f.p).filter(Boolean)), kinds = new Map(count(own.map((f) => f.kind || 'photo'))), films = count(own.map((f) => f.film).filter((x) => x && x !== 'Clear'));
  const days = new Set(own.map((f) => f.d)).size, week = count(own.map((f) => new Date(f.at).getDay()));
  // the gaps, the most interesting first: each one is something to go and do
  const gap = [], night = H.filter((x) => (band ? x > band.set + .5 || x < band.rise - .5 : x > 20 || x < 6)).length, early = H.filter((x) => x >= 4 && x < 9).length;
  if (!kinds.get('sound')) gap.push({ t: 'You have never kept a sound.', go: 'Listen to something', mode: 2 });
  if (!early) gap.push({ t: 'Nothing from before nine in the morning.', go: 'Plan an early one', mode: 0, ask: 'Find something that only exists before nine.' });
  if (!night) gap.push({ t: 'Nothing from after dark.', go: 'Wait for the lamps', mode: 0, ask: 'Find something that only exists after dark.' });
  if (!kinds.get('note')) gap.push({ t: 'Not one written line yet.', go: 'Write one', mode: 3 });
  if (!films.length) gap.push({ t: 'Every photo is on Clear film.', go: 'Try another film', mode: 0 });
  if (!kinds.get('frame')) gap.push({ t: 'Nothing that moves.', go: 'Film three seconds', mode: 1 });
  if (!walks.length) gap.push({ t: 'No walks yet.', go: 'Choose one', walk: true });
  if (week.length && !week.some((x) => x[0] === 1)) gap.push({ t: 'Mondays are always empty.', go: 'Keep something on a Monday', mode: 0, ask: 'Find the one good thing about this Monday.' });
  return { n: own.length, days, hours: H, band, at, when, what: what.slice(0, 5), where: where.slice(0, 4), films: films.slice(0, 3), gaps: gap.slice(0, 3), enough: own.length >= ENOUGH };
}
// The hours of the finds as columns of dots, 24 of them in a box w wide
export function hourDots(H, w = 344, h = 92, q = 7) { const C = Array(24).fill(0); let d = ''; H.forEach((x) => { const i = Math.floor(x) % 24; if (C[i] * q < h - 10) d += 'M' + ((i + .5) * w / 24).toFixed(1) + ' ' + (h - 5 - C[i]++ * q) + 'h0'; }); return d || 'M-9 -9'; }
// The one colour that stays with you from a picture: the strongest, unless it is all grey
export function colourOf(px) {
  let best = [0, 0, 0], top = -1, s = [0, 0, 0], n = px.length / 4; for (let i = 0; i < px.length; i += 4) { const c = [px[i], px[i + 1], px[i + 2]], hi = Math.max(...c), lo = Math.min(...c), v = (hi - lo) * (hi > 40 ? 1 : .3); s = s.map((a, j) => a + c[j] / n); if (v > top) { top = v; best = c; } }
  const k = Math.min(.75, top / 130); return s.map((a, j) => Math.round(a * (1 - k) + best[j] * k));
}
