import { DCLogic } from './runtime.js';

// Capture: the camera, its seven live films and the shutter sound
export class Camera extends DCLogic {
  // ---- the camera -------------------------------------------------------
  camLoad(src) {
    if (this.ci && this.ci.src === src) return; const c = this.ci = { src, im: null }, LOW = { 'assets/mimbre.webp': 'assets/lo_mimbre.webp', 'assets/terraza.webp': 'assets/lo_terraza.webp', 'assets/lilong.webp': 'assets/lo_lilong.webp', 'assets/rojas.webp': 'assets/lo_rojas.webp' };
    const im = new Image(); im.onload = () => { const t = document.createElement('canvas'); t.width = t.height = 1; const x = t.getContext('2d'); try { x.drawImage(im, 0, 0, 1, 1); x.getImageData(0, 0, 1, 1); c.im = im; } catch (e) { if (!LOW[src]) return; const l = new Image(); l.onload = () => { c.im = l; }; l.src = LOW[src]; } }; im.src = src;
  }
  // exactly what the window frames, at any size
  camGrab(w, h) {
    const im = this.ci && this.ci.im; if (!im) return null; const s = this.state, z = this.near(), W = 344, H = 330, iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(W / iw, H / ih), x = (s.cx * W * (1 - 1 / z) - (W - iw * k) * s.cx) / k, y = (s.cy * H * (1 - 1 / z) - (H - ih * k) * s.cy) / k;
    const c = this.gc || (this.gc = document.createElement('canvas')); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, x, y, W / z / k, H / z / k, 0, 0, w, h); return g.getImageData(0, 0, w, h);
  }
  near() { return [1.2, 1.7, 2.5][this.state.zm]; }
  // tone 0..1, stretched to the darkest and lightest parts of the picture
  camTone(d) { const n = d.data.length / 4, L = new Float32Array(n), s = []; for (let i = 0; i < n; i++) { L[i] = (d.data[i * 4] * .3 + d.data[i * 4 + 1] * .59 + d.data[i * 4 + 2] * .11) / 255; if (i % 7 === 0) s.push(L[i]); } s.sort((a, b) => a - b); const a = s[s.length * .03 | 0], b = s[Math.min(s.length - 1, s.length * .97 | 0)], r = Math.max(.08, b - a); for (let i = 0; i < n; i++) L[i] = Math.max(0, Math.min(1, (L[i] - a) / r)); return L; }
  // lift edges out of flat areas so the drawing stays readable
  camEdge(L, w, h, r, am) { const o = new Float32Array(L.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0, n = 0; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const xx = x + i, yy = y + j; if (xx >= 0 && yy >= 0 && xx < w && yy < h) { a += L[yy * w + xx]; n++; } } const v = L[y * w + x]; o[y * w + x] = Math.max(0, Math.min(1, v + (v - a / n) * am)); } return o; }
  // seven films, all drawn here from the picture itself. k = how many canvas pixels make one screen pixel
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
    const w = 172, h = Math.round(172 * H / W), d = this.camGrab(w, h); if (!d) return false; const q = d.data, F = [14, 26, 44][G];
    const s = small(w, h, (o) => { for (let x = 0; x < w; x++) { const S = [new Float32Array(h + 1), new Float32Array(h + 1), new Float32Array(h + 1)]; for (let y = 0; y < h; y++) for (let c = 0; c < 3; c++) S[c][y + 1] = S[c][y] + q[(y * w + x) * 4 + c]; const wob = .75 + .25 * Math.sin(x * .21) * Math.sin(x * .057 + 1); for (let y = 0; y < h; y++) { const f = y / h, r = 1 + F * Math.pow(Math.abs(f - .3) * 1.55, 1.5) * wob, a = Math.max(0, Math.floor(y - r * 1.6)), b = Math.min(h, Math.ceil(y + r * .7) + 1), v = .1 + .34 * Math.pow(Math.abs(f - .3) * 1.3, 1.2), i = (y * w + x) * 4; for (let c = 0; c < 3; c++) o[i + c] = ((S[c][b] - S[c][a]) / (b - a)) * 1.06 * (1 - v) + [239, 237, 228][c] * v; o[i + 3] = 255; } } });
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, W, H); return true;
  }
  camStep() {
    if (this.view() !== 'capture') { this.ck = this.tk = null; return; } const s = this.state, now = performance.now(), key = [this.srcNow, s.cx, s.cy, s.zm, s.gr].join('|').slice(-900); this.camLoad(this.srcNow); if (!this.ci.im) return;
    if (this.vc && s.film) { const k2 = key + s.film; if (this.ck !== k2 || (s.film === 3 && !this.calm.matches && now - (this.ct || 0) > 55)) { if (this.camFilm(this.vc, s.film, 516, 495, 1.5, now / 1000)) { this.ck = k2; this.ct = now; } } } else this.ck = null;
    if (this.re && this.tk !== key && now - (this.tt || 0) > 60) { const c = this.re.querySelectorAll('canvas'); if (!c.length) return; this.ti = (this.ti || 0) % 7; if (this.ti === 0) this.tkNext = key; const gr = s.gr; if (c[this.ti]) this.camFilm(c[this.ti], this.ti, 108, 108, this.ti === 2 || this.ti === 5 ? .9 : .8, .9); this.ti++; this.tt = now - (this.ti < 7 ? 45 : 0); if (this.ti === 7) this.tk = this.tkNext; }
  }
  click(f, v) { try { const C = window.AudioContext || window.webkitAudioContext, a = this.ck2 || (this.ck2 = new C()), t = a.currentTime, n = a.createBuffer(1, 900, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < 900; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / 900, 6); const b = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); b.buffer = n; l.type = 'bandpass'; l.frequency.value = f; g.gain.value = v; b.connect(l); l.connect(g); g.connect(a.destination); b.start(t); } catch (e) { /* silent */ } }
}
