// A photograph of the place, printed on the phone with two inks. Each perspective has its own press:
// engraving, film grain, two-colour halftone, pixels, stipple, woodcut dither, line screen.
let W = 390, H = 400; const K = 2, T = Math.PI * 2, PAPER = '#EFEDE4', LEAF = '#F6F4EC', TONE = '#DAD6C8', INK = '#171815', WINE = '#761D29', BLUE = '#173CAD', LICHEN = '#C3CE79';
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21].map((v) => (v + .5) / 64);

/** Light from 0 to 1 with its contrast opened up, and where the picture is red, green or blue. */
function read(img, w, h) {
 const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }), iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, k = Math.max(w / iw, h / ih); g.drawImage(img, (w - iw * k) / 2, (h - ih * k) / 2, iw * k, ih * k);
 const D = g.getImageData(0, 0, w, h).data, n = w * h, L = new Float32Array(n), hue = { r: new Float32Array(n), g: new Float32Array(n), b: new Float32Array(n) }, bins = new Uint32Array(256);
 for (let i = 0; i < n; i++) { const r = D[i * 4], q = D[i * 4 + 1], b = D[i * 4 + 2], l = r * .3 + q * .59 + b * .11, top = Math.max(r, q, b), s = top ? (top - Math.min(r, q, b)) / top : 0, on = step(.3, .55, s) * step(40, 90, top); L[i] = l / 255; bins[l | 0]++; if (r === top && r > q * 1.28) hue.r[i] = on; else if (b === top && b > r * 1.15) hue.b[i] = on; else if (q >= b) hue.g[i] = on; }
 let lo = 0, hi = 255, a = 0; for (; lo < 255 && (a += bins[lo]) < n * .015; lo++); a = 0; for (; hi > 0 && (a += bins[hi]) < n * .015; hi--);
 const u = lo / 255, v = Math.max(.25, (hi - lo) / 255), blur = soften(L, w, h, Math.round(w / 26)); let mean = 0; for (let i = 0; i < n; i++) { L[i] = clamp((L[i] + .75 * (L[i] - blur[i]) - u) / v); mean += L[i]; }
 const gamma = Math.log(.56) / Math.log(clamp(mean / n) || .5), p = Math.min(1.7, Math.max(.55, gamma)); for (let i = 0; i < n; i++) L[i] = Math.pow(L[i], p); return { L, hue, w, h };
}
function soften(S, w, h, r) { let A = S, B = new Float32Array(S.length); for (const [n, m, a, b] of [[h, w, w, 1], [w, h, 1, w]]) { for (let j = 0; j < n; j++) { let s = 0; for (let i = -r; i <= r; i++) s += A[j * a + Math.min(m - 1, Math.max(0, i)) * b]; for (let i = 0; i < m; i++) { B[j * a + i * b] = s / (2 * r + 1); s += A[j * a + Math.min(m - 1, i + r + 1) * b] - A[j * a + Math.max(0, i - r) * b]; } } A = B; B = new Float32Array(S.length); } return A; }
const at = (F, x, y) => F[Math.min(H - 1, Math.max(0, y | 0)) * W + Math.min(W - 1, Math.max(0, x | 0))];

/** Round dots on a turned grid. `f` says how much ink each one carries. */
function dots(x, col, cell, turn, f, max = .78) { const c = Math.cos(turn), s = Math.sin(turn), R = Math.ceil(300 / cell); x.fillStyle = col; x.beginPath(); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const u = W / 2 + (i * c - j * s) * cell, v = H / 2 + (i * s + j * c) * cell; if (u < -2 || v < -2 || u > W + 2 || v > H + 2) continue; const r = Math.sqrt(clamp(f(u, v))) * cell * max; if (r < .28) continue; x.moveTo(u + r, v); x.arc(u, v, r, 0, T); } x.fill(); }
/** Lines that swell where it is dark. */
function lines(x, col, gap, turn, f, wave = 0, bite = 2) { const c = Math.cos(turn), s = Math.sin(turn), R = Math.ceil(290 / gap); x.fillStyle = col; x.beginPath(); for (let j = -R; j <= R; j++) { let on = false, up = [], dn = []; const shut = () => { if (up.length > 1) { x.moveTo(...up[0]); up.forEach((p) => x.lineTo(...p)); dn.reverse().forEach((p) => x.lineTo(...p)); x.closePath(); } up = []; dn = []; on = false; };
  for (let i = -290; i <= 290; i += bite) { const q = j * gap + (wave ? Math.sin(i / 21 + j * .12) * wave : 0), u = W / 2 + i * c - q * s, v = H / 2 + i * s + q * c; if (u < -4 || v < -4 || u > W + 4 || v > H + 4) { shut(); continue; } const t = clamp(f(u, v)) * gap * .5; if (t < .16) { shut(); continue; } on = true; up.push([u + s * t, v - c * t]); dn.push([u - s * t, v + c * t]); } shut(); } x.fill(); }

const PRESS = [
 // Architect: an engraving. One hand of lines for the tone, a second one for the shadow, a contour.
 { bg: PAPER, run(x, { L, hue }) { const E = (u, v) => Math.abs(at(L, u + 1, v) - at(L, u - 1, v)) + Math.abs(at(L, u, v + 1) - at(L, u, v - 1)); dots(x, BLUE, 3, .4, (u, v) => at(hue.b, u, v) * .2 + at(hue.r, u, v) * .5, .6); lines(x, INK, 2.9, -.06, (u, v) => (1 - at(L, u, v)) * .86 - .12); lines(x, INK, 3.3, 1.02, (u, v) => (.38 - at(L, u, v)) * 1.5); x.fillStyle = INK; for (let v = 0; v < H; v += 1) for (let u = 0; u < W; u += 1) { const e = E(u, v); if (e > .5) x.fillRect(u, v, 1, 1); } } },
 // Filmmaker: light on black.
 { bg: INK, run(x, { L, hue }) { dots(x, LICHEN, 4.1, .26, (u, v) => Math.pow(at(L, u, v), 2.3) * Math.max(at(hue.r, u, v), at(hue.g, u, v) * .5) * .95, .66); dots(x, LEAF, 4.1, .26, (u, v) => Math.pow(at(L, u, v), 2.3) * (1 - Math.max(at(hue.r, u, v), at(hue.g, u, v) * .5)) * .95, .66); } },
 // Collector: a two-colour catalogue page.
 { bg: LEAF, run(x, { L, hue }) { dots(x, WINE, 3.9, .26, (u, v) => { const l = at(L, u, v); return at(hue.r, u, v) * (1.15 - l) + step(.95, .25, l) * .3; }, .72); dots(x, INK, 3.4, .785, (u, v) => (.72 - at(L, u, v)) * 1.25 * (1 - at(hue.r, u, v) * .45), .72); } },
 // Designer: hard pixels on ultramarine.
 { bg: BLUE, run(x, { L, hue }) { const c = 2.5; for (let j = 0; j < H / c; j++) for (let i = 0; i < W / c; i++) { const u = i * c + 1, v = j * c + 1, l = at(L, u, v), on = (l - .5) * 1.25 + .5 > BAYER[(j % 8) * 8 + i % 8]; if (!on) continue; x.fillStyle = Math.max(at(hue.g, u, v), at(hue.r, u, v)) > .55 ? LICHEN : LEAF; x.fillRect(i * c, j * c, c, c); } } },
 // Historian: an old plate. Wine slipped out of register under black stipple.
 { bg: TONE, run(x, { L }, R) { lines(x, WINE, 3.4, -.72, (u, v) => (.62 - at(L, u - 4, v - 3)) * 1.1); x.fillStyle = INK; for (let v = 0; v < H; v += 1.45) for (let u = 0; u < W; u += 1.45) { const a = u + R() * 1.2, b = v + R() * 1.2, d = Math.pow(1 - at(L, a, b), 1.55); if (R() < d * .95) x.fillRect(a, b, 1.25, 1.25); } x.fillStyle = LEAF; for (let v = 0; v < H; v += 2) for (let u = 0; u < W; u += 2) { const l = at(L, u, v); if (l > .8 && R() < (l - .8) * 3) x.fillRect(u, v, 1.3, 1.3); } } },
 // Naturalist: a woodcut in one pass, leaves and all.
 { bg: LICHEN, run(x, { L, hue }) { const c = 1.5, w = Math.floor(W / c), h = Math.floor(H / c), E = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) E[j * w + i] = (at(L, i * c, j * c) - .5) * 1.1 + .55; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, o = E[k], on = o < .5, e = (o - (on ? 0 : 1)) / 8; for (const [a, b] of [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]]) if (i + a >= 0 && i + a < w && j + b < h) E[(j + b) * w + i + a] += e; if (on) { x.fillStyle = at(hue.r, i * c, j * c) > .5 ? WINE : INK; x.fillRect(i * c, j * c, c, c); } else if (at(L, i * c, j * c) > .82 + .17 * BAYER[(j % 8) * 8 + i % 8]) { x.fillStyle = LEAF; x.fillRect(i * c, j * c, c, c); } } } },
 // Walker: a wavy line screen in map blue, black only where the shade is.
 { bg: PAPER, run(x, { L, hue }) { lines(x, BLUE, 3.8, .5, (u, v) => (1 - at(L, u, v)) * .98 - .06, 1.6); lines(x, INK, 3.8, -.42, (u, v) => (.4 - at(L, u, v)) * 1.7); dots(x, WINE, 3.8, .1, (u, v) => at(hue.r, u, v) * (1 - at(L, u, v)) * .8, .7); } },
];

/** An empty picture, for the moment before the ink. */
export const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
/** One print, for somebody who can wait. */
export async function printOne(src, lens, seed) { const im = new Image(); im.src = src; await im.decode(); return press(im, lens, seed).toDataURL('image/png'); }
/**
 * Prints on demand: the first call starts the work and answers '', and `ready` is told when there is something to show.
 * One at a time, so that a screen full of pictures never stops the finger.
 */
export function printer(ready, keep = 48) {
 const made = new Map(), line = []; let busy = false;
 const next = async () => {
  if (busy || !line.length) return; busy = true; const [key, src, lens, w, h] = line.shift();
  try { const im = new Image(); im.src = src; await im.decode(); const c = press(im, lens, key, w, h), b = await new Promise((go) => c.toBlob(go)); c.width = c.height = 0; made.set(key, URL.createObjectURL(b)); } catch (e) { made.set(key, null); }
  while (made.size > keep) { const k = made.keys().next().value, u = made.get(k); made.delete(k); if (u) setTimeout(() => URL.revokeObjectURL(u), 4000); }
  busy = false; ready(); setTimeout(next, 12);
 };
 return (id, src, lens, w = 390, h = 400) => {
  if (typeof Image === 'undefined' || typeof document === 'undefined') return ''; const key = [id, lens, w, h].join('|');
  if (made.has(key)) { const u = made.get(key); made.delete(key); made.set(key, u); return u || ''; }
  if (!line.some((l) => l[0] === key)) { line.push([key, src, lens, w, h]); next(); } return '';
 };
}

/** The print as a canvas. `lens` picks the press; `seed` keeps the grain of each place the same every time. */
export function press(img, lens, seed = '', w = 390, h = 400) {
 W = w; H = h;
 let n = 7; for (const ch of String(seed)) n = (n * 31 + ch.charCodeAt(0)) >>> 0; const R = () => { n = (Math.imul(n, 1664525) + 1013904223) >>> 0; return n / 4294967296; };
 const c = document.createElement('canvas'); c.width = W * K; c.height = H * K; const x = c.getContext('2d'), p = PRESS[lens]; x.fillStyle = p.bg; x.fillRect(0, 0, c.width, c.height); x.scale(K, K); p.run(x, read(img, W, H), R); return c;
}
