// Where a companion can be on any screen: sitting on top of something, peeking from behind it, or behind the bar below.
// It looks at what is really drawn, so it works on every screen, and it never stands on words, buttons or pictures.
// All measures are in the 390 wide design, from the top left of the phone.
const TALL = 70, EYES = 52, HALF = 23, hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

export function frameOf(root) { const R = root.getBoundingClientRect(), z = R.width / 390 || 1; return { R, z, h: R.height / z, of: (r) => [(r.left - R.left) / z, (r.top - R.top) / z, (r.right - R.left) / z, (r.bottom - R.top) / z] }; }
const inside = (b, h) => b[2] > 0 && b[0] < 390 && b[3] > 0 && b[1] < h;

// Everything that is read, touched or looked at right now
export function busySpots(root, pet, F = frameOf(root)) {
  const L = [], big = 390 * F.h * .5;
  root.querySelectorAll('img,canvas,svg,video,button,a,input,textarea').forEach((e) => { if (pet && pet.contains(e)) return; const b = F.of(e.getBoundingClientRect()); if (!inside(b, F.h) || (b[2] - b[0]) * (b[3] - b[1]) > big || b[2] - b[0] < 2) return; L.push([b, e]); });
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), g = document.createRange();
  for (let n; (n = w.nextNode());) { if (!n.data.trim() || (pet && pet.contains(n))) continue; const p = F.of(n.parentElement.getBoundingClientRect()); if (p[3] < -60 || p[1] > F.h + 60) continue; g.selectNodeContents(n); for (const r of g.getClientRects()) { const b = F.of(r); if (inside(b, F.h)) L.push([b, n.parentElement]); } }
  return L;
}
const wordy = (e) => !/^(IMG|CANVAS|svg|VIDEO)$/.test(e.tagName) && !(e.querySelector && e.querySelector('img,canvas'));
const clear = (b, L, el) => !L.some(([r, e]) => e !== el && !e.contains(el) && hit(b, r));
// nothing else is drawn over it, such as a sheet or a header
const onTop = (x, y, el, pet, F) => { const e = document.elementsFromPoint(F.R.left + x * F.z, F.R.top + y * F.z).find((q) => !(pet && pet.contains(q))); return !!e && (el.contains(e) || e.contains(el)); };

export function perchesOn(root, pet, bar) {
  const F = frameOf(root), L = busySpots(root, pet, F), floor = F.h - 72, out = [], seen = new Set();
  for (const e of root.querySelectorAll('img,canvas,div,section,article,figure,button,li,a')) {
    if ((pet && pet.contains(e)) || (bar && (bar.contains(e) || e.contains(bar)))) continue; const r = e.getBoundingClientRect(), b = F.of(r), W = b[2] - b[0], H = b[3] - b[1];
    if (W < 92 || H < 44 || b[1] < 64 || b[1] > floor - 22 || b[2] < 60 || b[0] > 330) continue;
    const pic = e.tagName === 'IMG' || e.tagName === 'CANVAS'; if (!pic) { const s = getComputedStyle(e); if (s.boxShadow === 'none' && !(parseFloat(s.borderTopWidth) > .5 && s.borderTopStyle !== 'none')) continue; }
    const key = Math.round(b[0] / 6) + ',' + Math.round(b[1] / 6) + ',' + Math.round(b[2] / 6); if (seen.has(key)) continue; seen.add(key);
    const from = Math.max(10 + HALF, b[0] + 22), to = Math.min(380 - HALF, b[2] - 22);
    // the longest free stretch of its top edge
    const run = (tall) => { let best = null, a = null, z = null; for (let x = from; x <= to + .1; x += 9) { if (b[1] - tall > 6 && clear([x - HALF, b[1] - tall, x + HALF, b[1] - 2], L, e) && onTop(x, b[1] + Math.min(5, H / 2), e, pet, F)) { if (a === null) a = x; z = x; if (!best || z - a > best[1] - best[0]) best = [a, z]; } else a = null; } return best; };
    const full = run(TALL); if (full) out.push({ el: e, how: 'on', a: full[0] - b[0], b: full[1] - b[0], pic, weight: pic ? 3 : 2.2 });
    else { const some = run(EYES); if (some) out.push({ el: e, how: 'rim', a: some[0] - b[0], b: some[1] - b[0], pic, weight: 1.6 }); }
    if (pic && H > 96) for (const s of [1, -1]) { const x = s > 0 ? b[2] : b[0], y = Math.min(b[1] + H * .8, floor - 12); if (y - TALL < b[1] + 4 || y < 130) continue; if (x + s * 25 > 2 && x + s * 25 < 388 && clear(s > 0 ? [x + 2, y - 64, x + 30, y] : [x - 30, y - 64, x - 2, y], L, e) && onTop(x - s * 6, y - 20, e, pet, F)) out.push({ el: e, how: 'side', s, dy: y - b[1], pic, weight: 2.4 }); }
  }
  if (bar) { const y = F.h - 72; for (const x of [300, 90, 195].sort(() => Math.random() - .5)) if (clear([x - 52, y - EYES, x + 52, y - 2], L, bar)) { out.push({ el: bar, how: 'rim', a: x - 28, b: x + 28, weight: out.length ? .7 : 2, bar: 1 }); break; } }
  // a screen full of pictures leaves only the bar: there it may stand in front of one, never of words
  if (bar && !out.length) { const y = F.h - 72, M = L.filter(([, e]) => wordy(e)), x = [300, 90, 195].find((q) => clear([q - 30, y - EYES, q + 30, y - 2], M, bar)); if (x) out.push({ el: bar, how: 'rim', a: x - 6, b: x + 6, weight: 1, bar: 1, loose: 1 }); }
  return out;
}
// What the place looks like this instant, or nothing if it is no longer on screen
export function placeNow(q, root) {
  if (!q.el.isConnected) return null; const F = frameOf(root), b = F.of(q.el.getBoundingClientRect()), floor = F.h - 72; if (b[2] - b[0] < 40) return null;
  const y = q.how === 'side' ? b[1] + q.dy : b[1]; if (y < 40 || y > floor + (q.bar ? 2 : -4) + (q.how === 'side' ? 12 : 0)) return null; if (q.how === 'side') { const x = q.s > 0 ? b[2] : b[0]; return x < 10 || x > 380 ? null : { x, y, box: b }; }
  const a = b[0] + q.a, z = b[0] + q.b; return z < 24 || a > 366 ? null : { a: Math.max(24, a), b: Math.min(366, z), y, box: b };
}
// Is something readable under it now?
export function inTheWay(q, x, y, root, pet) { const L = busySpots(root, pet).filter(([, e]) => !q.loose || wordy(e)), b = q.how === 'side' ? (q.s > 0 ? [x + 3, y - 54, x + 24, y - 4] : [x - 24, y - 54, x - 3, y - 4]) : [x - 16, y - (q.how === 'rim' ? 36 : 54), x + 16, y - 4]; return !clear(b, L, q.el); }
// Room for a few words next to it: [left, top] of a box that covers nothing
export function roomToTalk(x, y, w, h, root, pet, low) { const L = busySpots(root, pet).map((q) => q[0]), F = frameOf(root), top = low ? 44 : 78; for (const [l, t] of [[x + 30, y - top + 8], [x - 30 - w, y - top + 8], [x - w / 2, y - top - h], [x - w + 20, y - top - h], [x - 20, y - top - h]]) { const b = [l, t, l + w, t + h]; if (l > 8 && l + w < 382 && t > 50 && t + h < F.h - 76 && !L.some((r) => hit(b, r))) return [l, t, l < x - 20 && l + w <= x]; } return null; }
