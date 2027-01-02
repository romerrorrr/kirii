import { Day } from './today.js';
import { nearness } from './seasons.js';

// Capture: the camera, its twelve live films and the shutter sound
export class Camera extends Day {
  // ---- the camera -------------------------------------------------------
  camLoad(src) {
    if (this.ci && this.ci.src === src) return; const c = this.ci = { src, im: null }, LOW = { 'assets/mimbre.webp': 'assets/lo_mimbre.webp', 'assets/terraza.webp': 'assets/lo_terraza.webp', 'assets/lilong.webp': 'assets/lo_lilong.webp', 'assets/rojas.webp': 'assets/lo_rojas.webp' };
    const im = new Image(); im.onload = () => { const t = document.createElement('canvas'); t.width = t.height = 1; const x = t.getContext('2d'); try { x.drawImage(im, 0, 0, 1, 1); x.getImageData(0, 0, 1, 1); c.im = im; } catch (e) { if (!LOW[src]) return; const l = new Image(); l.onload = () => { c.im = l; }; l.src = LOW[src]; } }; im.src = src;
  }
  // exactly what the window frames, at any size
  camGrab(w, h) {
    const on = this.eyeOn(), im = on ? this.vid : this.ci && this.ci.im; if (!im) return null; const s = this.state, z = this.near(), W = 344, H = 330, iw = im.videoWidth || im.naturalWidth, ih = im.videoHeight || im.naturalHeight, k = Math.max(W / iw, H / ih), x = (s.cx * W * (1 - 1 / z) - (W - iw * k) * s.cx) / k, y = (s.cy * H * (1 - 1 / z) - (H - ih * k) * s.cy) / k;
    const c = this.gc || (this.gc = document.createElement('canvas')); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; if (on && s.front) { g.translate(w, 0); g.scale(-1, 1); } g.drawImage(im, x, y, W / z / k, H / z / k, 0, 0, w, h); return g.getImageData(0, 0, w, h);
  }
  near() { return (this.eyeOn() ? [1, 1.6, 2.4] : [1.2, 1.7, 2.5])[this.state.zm]; }
  // tone 0..1, stretched to the darkest and lightest parts of the picture
  camTone(d) { const n = d.data.length / 4, L = new Float32Array(n), s = []; for (let i = 0; i < n; i++) { L[i] = (d.data[i * 4] * .3 + d.data[i * 4 + 1] * .59 + d.data[i * 4 + 2] * .11) / 255; if (i % 7 === 0) s.push(L[i]); } s.sort((a, b) => a - b); let a = s[s.length * .03 | 0], b = s[Math.min(s.length - 1, s.length * .97 | 0)]; if (this.eyeOn()) { const o = this.tone || [a, b]; a = o[0] + (a - o[0]) * .15; b = o[1] + (b - o[1]) * .15; this.tone = [a, b]; } const r = Math.max(.08, b - a); for (let i = 0; i < n; i++) L[i] = Math.max(0, Math.min(1, (L[i] - a) / r)); return L; }
  // lift edges out of flat areas so the drawing stays readable
  camEdge(L, w, h, r, am) { const o = new Float32Array(L.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0, n = 0; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const xx = x + i, yy = y + j; if (xx >= 0 && yy >= 0 && xx < w && yy < h) { a += L[yy * w + xx]; n++; } } const v = L[y * w + x]; o[y * w + x] = Math.max(0, Math.min(1, v + (v - a / n) * am)); } return o; }
  // twelve films, all drawn here from the picture itself. k = how many canvas pixels make one screen pixel
  camFilm(cv, id, W, H, k, t) {
    const G = this.state.gr, g = cv.getContext('2d'); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const small = (w, h, fill) => { const c = this.sc2 || (this.sc2 = document.createElement('canvas')); c.width = w; c.height = h; const x = c.getContext('2d'), o = x.createImageData(w, h); fill(o.data); x.putImageData(o, 0, 0); return c; };
    if (id === 0) { const w = Math.round(W), h = Math.round(H), d = this.camGrab(w, h); if (!d) return false; g.putImageData(d, 0, 0); return true; }
    if (id === 1) {
      const c = [6, 10, 17][G] * k, w = Math.ceil(W / c), h = Math.ceil(H / c), d = this.camGrab(w, h); if (!d) return false; const q = d.data, L = this.camTone(d);
      for (let i = 0; i < w * h; i++) { const x = i % w, y = i / w | 0, m = (q[i * 4] + q[i * 4 + 1] + q[i * 4 + 2]) / 3, b = (B[(y & 3) * 4 + (x & 3)] / 16 - .47) * 44, lu = Math.max(14, Math.min(242, Math.round((m * .4 + (L[i] * 235 + 12) * .6 + b) / 38) * 38)); for (let n = 0; n < 3; n++) { const ch = Math.round((q[i * 4 + n] - m) * 1.3 / 22) * 22; q[i * 4 + n] = Math.max(0, Math.min(255, lu + ch)); } }
      const s = small(w, h, (o) => o.set(q)); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, w * c, h * c); return true;
    }
    if (id === 2) {
      const cw = [5.4, 7.2, 10.5][G] * k, ch = cw * 1.62, w = Math.ceil(W / cw), h = Math.ceil(H / ch), d = this.camGrab(w, h); if (!d) return false; const L = this.camEdge(this.camTone(d), w, h, 2, 1.5), R = ' .·:;+irkKR#@';
      g.fillStyle = '#F3F1E8'; g.fillRect(0, 0, W, H); g.fillStyle = '#171815'; g.font = '500 ' + (ch * .98).toFixed(1) + 'px "DM Mono",Menlo,monospace'; g.textBaseline = 'top'; g.textAlign = 'center';
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.pow(1 - L[y * w + x], .9), c = R[Math.min(R.length - 1, v * R.length | 0)]; if (c !== ' ') g.fillText(c, (x + .5) * cw, y * ch); } return true;
    }
    if (id === 3) {
      const w = Math.round([172, 128, 92][G] * Math.min(1, W / k / 200)), h = Math.round(w * H / W), d = this.camGrab(w, h); if (!d) return false; const L = this.camTone(d), q = d.data, o = g.createImageData(W, H), p = o.data, Z = new Float32Array(W * H).fill(-1e9), yaw = Math.sin(t * .7) * .5, pit = Math.sin(t * .47) * .16 - .05, cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pit), sx = Math.sin(pit), sz = Math.max(1, Math.round([1.3, 1.9, 2.8][G] * k));
      for (let i = 0; i < p.length; i += 4) { p[i] = 23; p[i + 1] = 24; p[i + 2] = 21; p[i + 3] = 255; }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, r = Math.sin(i * 12.9898) * 43758.5453, j = r - Math.floor(r); if (j < .1) continue; const X = (x / w - .5) * 1.02 + (j - .5) * .006, Y = (y / h - .5) * H / W * 1.02, D = (L[i] - .45) * .34 + (j > .97 ? .12 : 0);
        const x1 = X * cy + D * sy, z1 = -X * sy + D * cy, y1 = Y * cx - z1 * sx, z2 = Y * sx + z1 * cx, f = 1.5 / (1.5 - z2), px = (W / 2 + x1 * f * W) | 0, py = (H / 2 + y1 * f * W) | 0, m = .62 + Math.max(-.3, Math.min(.5, z2 * 1.8)), e = (q[i * 4] + q[i * 4 + 1] + q[i * 4 + 2]) / 3, li = 40 + L[i] * 190;
        for (let a = 0; a < sz; a++) for (let b = 0; b < sz; b++) { const xx = px + a, yy = py + b; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const n = yy * W + xx; if (Z[n] > z2) continue; Z[n] = z2; for (let c = 0; c < 3; c++) p[n * 4 + c] = Math.max(0, Math.min(255, (li + (q[i * 4 + c] - e) * 1.5) * (m + .25))); }
      } g.putImageData(o, 0, 0); return true;
    }
    if (id === 4) {
      const c = [1.5, 2.4, 4][G] * k, w = Math.ceil(W / c), h = Math.ceil(H / c), d = this.camGrab(w, h); if (!d) return false; const a = this.camTone(d); for (let i = 0; i < a.length; i++) a[i] = Math.pow(a[i], .78);
      const s = small(w, h, (o) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, on = a[i] > .5, e = (a[i] - (on ? 1 : 0)) / 8; if (x + 1 < w) a[i + 1] += e; if (x + 2 < w) a[i + 2] += e; if (y + 1 < h) { if (x) a[i + w - 1] += e; a[i + w] += e; if (x + 1 < w) a[i + w + 1] += e; } if (y + 2 < h) a[i + 2 * w] += e; const C = on ? [246, 244, 236] : [118, 29, 41]; o[i * 4] = C[0]; o[i * 4 + 1] = C[1]; o[i * 4 + 2] = C[2]; o[i * 4 + 3] = 255; } });
      g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, w * c, h * c); return true;
    }
    if (id === 5) {
      const sp = [4.6, 7, 11][G] * k, st = 2.4 * k, w = Math.ceil(W / st) + 1, h = Math.ceil(H / sp) + 3, d = this.camGrab(w, h); if (!d) return false; const L = this.camEdge(this.camTone(d), w, h, 2, .7); g.fillStyle = '#F3F1E8'; g.fillRect(0, 0, W, H); g.lineWidth = 1.15 * k; g.strokeStyle = '#173CAD'; g.lineJoin = 'round';
      for (let y = 0; y < h; y++) { const Y = (i) => (y + .6) * sp - Math.pow(1 - L[y * w + i], 1.3) * sp * 3.1; g.beginPath(); g.moveTo(0, Y(0)); for (let x = 1; x < w; x++) g.lineTo(x * st, (Y(x) + Y(Math.max(0, x - 1))) / 2); g.lineTo(W, (y + 4) * sp); g.lineTo(0, (y + 4) * sp); g.fill(); g.beginPath(); g.moveTo(0, Y(0)); for (let x = 1; x < w; x++) g.lineTo(x * st, (Y(x) + Y(Math.max(0, x - 1))) / 2); g.stroke(); } return true;
    }
    // Riso: two inks, wine and ultramarine, each on its own screen and slightly out of register
    if (id === 7) {
      const w = Math.round(W / k / 1.6), h = Math.round(H / k / 1.6), d = this.camGrab(w, h); if (!d) return false; const q = d.data, L = this.camTone(d), o = g.createImageData(W, H), p = o.data, c = [4.2, 6.2, 9.5][G] * k, sc = (a) => [Math.cos(a) * Math.PI / c, Math.sin(a) * Math.PI / c], A = sc(.26), Z = sc(1.31), sx = w / W, sy = h / H, off = Math.round(1.8 * k), soft = 1.1 / c * 2;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const at = (X, Y) => (Math.min(h - 1, Math.max(0, Y * sy | 0)) * w + Math.min(w - 1, Math.max(0, X * sx | 0))), i = at(x, y), j = at(x - off, y + off), m = (q[i * 4] + q[i * 4 + 1] + q[i * 4 + 2]) / 3, n = (q[j * 4] + q[j * 4 + 1] + q[j * 4 + 2]) / 3;
        const warm = Math.max(0, Math.min(1, (1 - L[i]) * .72 + (q[i * 4] - m) / 105)), cool = Math.max(0, Math.min(1, (1 - L[j]) * .8 + (q[j * 4 + 2] - n) / 70 - (q[j * 4] - n) / 120));
        const u = .5 + .25 * (Math.cos((x * A[0] + y * A[1]) * 2) + Math.cos((-x * A[1] + y * A[0]) * 2)), v = .5 + .25 * (Math.cos((x * Z[0] + y * Z[1]) * 2) + Math.cos((-x * Z[1] + y * Z[0]) * 2)), a = Math.max(0, Math.min(1, (warm - (1 - u)) / soft + .5)) * (warm > .05 ? 1 : 0), b = Math.max(0, Math.min(1, (cool - (1 - v)) / soft + .5)) * (cool > .05 ? 1 : 0), e = (y * W + x) * 4;
        for (let t2 = 0; t2 < 3; t2++) p[e + t2] = [245, 243, 234][t2] * (1 - a + a * [150, 34, 50][t2] / 250) * (1 - b + b * [44, 82, 196][t2] / 250); p[e + 3] = 255;
      } g.putImageData(o, 0, 0); return true;
    }
    // Contour: the light as if it were a hill on a map
    if (id === 8) {
      const w = [150, 104, 70][G], h = Math.round(w * H / W), d = this.camGrab(w, h); if (!d) return false; let L = this.camTone(d); const r = [2, 2, 2][G]; for (let n = 0; n < 2; n++) { const o = new Float32Array(L.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0, c = 0; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h) { const z = 1 / (1 + i * i + j * j); a += L[Y * w + X] * z; c += z; } } o[y * w + x] = a / c; } L = o; }
      const N = [15, 11, 8][G], sx = W / (w - 1), sy = H / (h - 1); g.fillStyle = '#F3F1E8'; g.fillRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
      const area = (lv, col) => { g.fillStyle = col; g.beginPath(); for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) { const P = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], V = P.map((c) => L[c[1] * w + c[0]]); let open = false; for (let i = 0; i < 4; i++) { const n = (i + 1) % 4, put = (X, Y) => { if (open) g.lineTo(X * sx, Y * sy); else { g.moveTo(X * sx, Y * sy); open = true; } }; if (V[i] < lv) put(...P[i]); if ((V[i] < lv) !== (V[n] < lv)) { const f = (lv - V[i]) / (V[n] - V[i]); put(P[i][0] + (P[n][0] - P[i][0]) * f, P[i][1] + (P[n][1] - P[i][1]) * f); } } } g.fill(); g.strokeStyle = col; g.lineWidth = .6 * k; g.stroke(); };
      area(.5, '#DCE0B4'); area(.27, '#C3CE79');
      for (let n = 1; n < N; n++) { const lv = n / N, big = n % 4 === 0; g.beginPath(); for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) { const a = L[y * w + x], b = L[y * w + x + 1], c = L[(y + 1) * w + x + 1], e = L[(y + 1) * w + x], P = []; if ((a < lv) !== (b < lv)) P.push([x + (lv - a) / (b - a), y]); if ((b < lv) !== (c < lv)) P.push([x + 1, y + (lv - b) / (c - b)]); if ((e < lv) !== (c < lv)) P.push([x + (lv - e) / (c - e), y + 1]); if ((a < lv) !== (e < lv)) P.push([x, y + (lv - a) / (e - a)]); for (let i = 0; i + 1 < P.length; i += 2) { g.moveTo(P[i][0] * sx, P[i][1] * sy); g.lineTo(P[i + 1][0] * sx, P[i + 1][1] * sy); } } g.strokeStyle = big ? '#761D29' : '#171815'; g.lineWidth = (big ? 1.7 : .8) * k; g.stroke(); } return true;
    }
    // Stitch: every cell is a cross of thread on open cloth, the lightest ones are left bare
    if (id === 9) {
      const c = [6, 8.6, 13][G] * k, w = Math.ceil(W / c), h = Math.ceil(H / c), d = this.camGrab(w, h); if (!d) return false; const q = d.data, L = this.camTone(d); g.fillStyle = '#E9E6DA'; g.fillRect(0, 0, W, H); g.fillStyle = '#CFCBBB'; for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) g.fillRect(x * c - c * .09, y * c - c * .09, c * .18, c * .18); g.lineCap = 'round';
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (L[i] > .9) continue; const m = (q[i * 4] + q[i * 4 + 1] + q[i * 4 + 2]) / 3, l = Math.round((L[i] * .75 + .25 * m / 255) * 6) / 6 * 205 + 18, C = [0, 1, 2].map((n) => Math.max(8, Math.min(240, l + Math.round((q[i * 4 + n] - m) * 1.35 / 18) * 18))), col = (f) => 'rgb(' + C.map((z) => Math.min(250, z * f) | 0).join() + ')', j = (Math.sin(i * 91.7) * 437.5) % 1 * c * .05, a = c * .17, b = c * .83, X = x * c, Y = y * c;
        const line = (x1, y1, x2, y2) => { g.strokeStyle = col(.62); g.lineWidth = c * .36; g.beginPath(); g.moveTo(X + x1, Y + y1 + c * .05); g.lineTo(X + x2, Y + y2 + c * .05); g.stroke(); g.strokeStyle = col(1); g.lineWidth = c * .28; g.beginPath(); g.moveTo(X + x1, Y + y1); g.lineTo(X + x2, Y + y2); g.stroke(); g.strokeStyle = col(1.28); g.lineWidth = c * .07; g.beginPath(); g.moveTo(X + x1 + c * .03, Y + y1 - c * .05); g.lineTo(X + x2 - c * .03, Y + y2 - c * .05); g.stroke(); }; line(a, a + j, b, b - j); line(a, b + j, b, a - j); } return true;
    }
    // Glass: seen through a pane of ribbed glass
    if (id === 10) {
      const w = Math.round(W / 1.5), h = Math.round(H / 1.5), d = this.camGrab(w, h); if (!d) return false; const q = d.data, rw = [11, 17, 27][G] * k / 1.5;
      const s = small(w, h, (o) => { for (let x = 0; x < w; x++) { const n = Math.floor(x / rw), u = (x / rw - n) * 2 - 1, bend = u * (1 - .45 * u * u), sxx = (n + .5) * rw + bend * rw * 2.3, edge = Math.pow(Math.abs(u), 7), li = 1 - .34 * edge + .2 * Math.exp(-Math.pow((u + .5) / .13, 2)) + .05 * u; for (let y = 0; y < h; y++) { const yy = Math.min(h - 1, Math.max(0, y + Math.round(u * u * 3))) * w, e = (y * w + x) * 4; for (let c = 0; c < 3; c++) { const f = Math.max(0, Math.min(w - 1.01, sxx + (c - 1) * u * 1.6)), a = f | 0, t2 = f - a, v = q[(yy + a) * 4 + c] * (1 - t2) + q[(yy + a + 1) * 4 + c] * t2; o[e + c] = Math.max(0, Math.min(255, v * li + 10)); } o[e + 3] = 255; } } });
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, W, H); return true;
    }
    // Melt: each column sorts its own light and lets it run down
    if (id === 11) {
      const w = [258, 172, 86][G], h = Math.round(w * H / W), d = this.camGrab(w, h); if (!d) return false; const q = d.data, L = this.camTone(d), out = new Uint8ClampedArray(q);
      for (let x = 0; x < w; x++) { const jit = (Math.sin(x * 12.99) * 43758.5) % 1 * .09, lo = .1 + jit, hi = .93 + jit, max = h * (.35 + .6 * Math.abs(Math.sin(x * .083) * Math.sin(x * .37 + 2))); let y = 0; while (y < h) { while (y < h && (L[y * w + x] < lo || L[y * w + x] > hi)) y++; const a = y; while (y < h && y - a < max && L[y * w + x] >= lo && L[y * w + x] <= hi) y++; if (y - a < 4) continue; const I = []; for (let n = a; n < y; n++) I.push(n); I.sort((m, n) => L[n * w + x] - L[m * w + x]); for (let n = a; n < y; n++) for (let c = 0; c < 3; c++) out[(n * w + x) * 4 + c] = q[(I[n - a] * w + x) * 4 + c]; } }
      for (let i = 0; i < out.length; i += 4) { const m = (out[i] + out[i + 1] + out[i + 2]) / 3; for (let c = 0; c < 3; c++) out[i + c] = m + (out[i + c] - m) * 1.18; }
      const s = small(w, h, (o) => o.set(out)); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, W, H); return true;
    }
    // Fog
    const w = 172, h = Math.round(172 * H / W), d = this.camGrab(w, h); if (!d) return false; const q = d.data, F = [14, 26, 44][G];
    const s = small(w, h, (o) => { for (let x = 0; x < w; x++) { const S = [new Float32Array(h + 1), new Float32Array(h + 1), new Float32Array(h + 1)]; for (let y = 0; y < h; y++) for (let c = 0; c < 3; c++) S[c][y + 1] = S[c][y] + q[(y * w + x) * 4 + c]; const wob = .75 + .25 * Math.sin(x * .21) * Math.sin(x * .057 + 1); for (let y = 0; y < h; y++) { const f = y / h, r = 1 + F * Math.pow(Math.abs(f - .3) * 1.55, 1.5) * wob, a = Math.max(0, Math.floor(y - r * 1.6)), b = Math.min(h, Math.ceil(y + r * .7) + 1), v = .1 + .34 * Math.pow(Math.abs(f - .3) * 1.3, 1.2), i = (y * w + x) * 4; for (let c = 0; c < 3; c++) o[i + c] = ((S[c][b] - S[c][a]) / (b - a)) * 1.06 * (1 - v) + [239, 237, 228][c] * v; o[i + 3] = 255; } } });
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, W, H); return true;
  }
  camStep() {
    if (this.cine) this.cine.draw(); if (this.view() !== 'capture') { this.ck = this.tk = null; if (this.eye) this.eyeShut(); return; }
    if (this.eyeWanted()) this.eyeOpen(); else if (this.eye) this.eyeShut(); const on = this.eyeOn();
    const s = this.state, now = performance.now(), key = [this.srcNow, s.cx, s.cy, s.zm, s.gr].join('|').slice(-900); if (!on) { this.camLoad(this.srcNow === 'eye' ? 'assets/rojas.webp' : this.srcNow); if (!this.ci.im) return; }
    if (this.hueEl && now > (this.ht || 0)) { this.ht = now + 260; this.hueStep(on); }
    // a live picture is redrawn as often as this phone can afford
    if (this.vc && s.film) { const k2 = key + s.film; if (this.ck !== k2 || (now > (this.ct || 0) && (on || (s.film === 3 && !this.calm.matches)))) { if (this.camFilm(this.vc, s.film, 516, 495, 1.5, now / 1000)) { this.ck = k2; const cost = performance.now() - now; this.ct = now + Math.max(50, cost * 1.7); } } } else this.ck = null;
    if (this.re && (this.tk !== key || on) && now > (this.tt || 0)) { const c = this.re.querySelectorAll('canvas'); if (!c.length) return; this.ti = (this.ti || 0) % 12; if (this.ti === 0) this.tkNext = key; if (c[this.ti]) this.camFilm(c[this.ti], this.ti, 108, 108, this.ti === 2 || this.ti === 5 ? .9 : .8, .9); this.ti++; if (this.ti === 12) this.tk = this.tkNext; this.tt = now + (on && this.tk ? 130 : this.ti < 12 ? 15 : 60); }
  }
  // the middle of the picture against the colour you are looking for
  hueStep(on) {
    const ask = this.state.ask, im = on ? this.vid : this.ci && this.ci.im; if (!ask || !ask.hue || !im) return; const w = im.videoWidth || im.naturalWidth, h = im.videoHeight || im.naturalHeight; if (!w) return;
    const c = this.hc || (this.hc = document.createElement('canvas')), g = c.getContext('2d', { willReadFrequently: true }), s = this.state, k = Math.min(w, h) * .12 / this.near(); c.width = c.height = 6;
    try { g.drawImage(im, Math.max(0, Math.min(w - k, w * (on ? .5 : s.cx) - k / 2)), Math.max(0, Math.min(h - k, h * (on ? .5 : s.cy) - k / 2)), k, k, 0, 0, 6, 6); const d = g.getImageData(0, 0, 6, 6).data, m = [0, 0, 0]; for (let i = 0; i < 144; i += 4) for (let j = 0; j < 3; j++) m[j] += d[i + j] / 36;
      const to = [1, 3, 5].map((i) => parseInt(ask.hue.slice(i, i + 2), 16)), n = nearness(m, to), [, b, t] = this.hueEl.children; b.style.background = 'rgb(' + m.map(Math.round).join(',') + ')'; t.textContent = n.tip; if (n.found && !this.hueHit) { this.hueHit = true; this.click(2600, .3); if (navigator.vibrate) navigator.vibrate(18); this.petEvent('film', 0); } if (!n.found) this.hueHit = false; } catch (e) { /* not readable */ }
  }
  click(f, v) { try { const C = window.AudioContext || window.webkitAudioContext, a = this.ck2 || (this.ck2 = new C()), t = a.currentTime, n = a.createBuffer(1, 900, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < 900; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / 900, 6); const b = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); b.buffer = n; l.type = 'bandpass'; l.frequency.value = f; g.gain.value = v; b.connect(l); l.connect(g); g.connect(a.destination); b.start(t); } catch (e) { /* silent */ } }
}
