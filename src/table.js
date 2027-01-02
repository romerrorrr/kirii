// What can lie on a table of the Studio besides finds: words, drawings, links, and pictures, videos or sounds from the phone.
import { h } from '../vendor/preact.mjs';

const PAPER = '#EFEDE4', LEAF = '#F6F4EC', INK = '#171815', WINE = '#761D29', BLUE = '#173CAD', GREY = '#55564E', LIFT = 'box-shadow:0 1px 1px rgba(23,24,21,.25),0 6px 9px rgba(23,24,21,.13)';
export const INKS = [INK, WINE, BLUE], NIBS = [1.6, 3.4, 9];
const r1 = (n) => Math.round(n * 10) / 10;

// ---- drawings: kept as pen lines, so they stay sharp at any size
// fewer points, same line
export function thin(P, e = .7) { if (P.length < 3) return P; const [a, b] = [P[0], P[P.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let k = 0, far = 0; for (let i = 1; i < P.length - 1; i++) { const d = L > 1 ? Math.abs((b[0] - a[0]) * (a[1] - P[i][1]) - (a[0] - P[i][0]) * (b[1] - a[1])) / L : Math.hypot(P[i][0] - a[0], P[i][1] - a[1]); if (d > far) { far = d; k = i; } } return far > e ? thin(P.slice(0, k + 1), e).slice(0, -1).concat(thin(P.slice(k), e)) : [a, b]; }
export function strokePath(P) { if (P.length < 2 || (P.length === 2 && P[0][0] === P[1][0] && P[0][1] === P[1][1])) return 'M' + r1(P[0][0]) + ' ' + r1(P[0][1]) + 'h.1'; let d = 'M' + r1(P[0][0]) + ' ' + r1(P[0][1]); for (let i = 1; i < P.length - 1; i++) d += 'Q' + r1(P[i][0]) + ' ' + r1(P[i][1]) + ' ' + r1((P[i][0] + P[i + 1][0]) / 2) + ' ' + r1((P[i][1] + P[i + 1][1]) / 2); const z = P[P.length - 1]; return d + 'L' + r1(z[0]) + ' ' + r1(z[1]); }
// a drawing cut to its own edges: { w, h, L: [[path, ink, nib]] }
export function cutOut(S) { const pad = 8; let a = 1e9, b = 1e9, c = -1e9, d = -1e9; S.forEach((s) => s.P.forEach(([x, y]) => { a = Math.min(a, x - s.n); b = Math.min(b, y - s.n); c = Math.max(c, x + s.n); d = Math.max(d, y + s.n); })); a -= pad; b -= pad; return { w: Math.round(c + pad - a), h: Math.round(d + pad - b), L: S.map((s) => [strokePath(thin(s.P).map(([x, y]) => [x - a, y - b])), s.c, s.n]) }; }
const strokes = (L) => L.map(([d, c, n], i) => h('path', { key: i, d, stroke: c, 'stroke-width': n }));
const SVG = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };

export function pad(studio, done) {
  const D = studio.ui.pad, go = (o) => { Object.assign(D, o); studio.draw(); }, z = () => studio.el.getBoundingClientRect().width / (studio.el.clientWidth || 390), at = (e) => { const r = e.currentTarget.getBoundingClientRect(), k = z(); return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
  const line = { onpointerdown: (e) => { if (D.now) return; e.currentTarget.setPointerCapture(e.pointerId); D.id = e.pointerId; go({ now: { P: [at(e)], c: INKS[D.c], n: NIBS[D.n] } }); }, onpointermove: (e) => { if (!D.now || e.pointerId !== D.id) return; const p = at(e), q = D.now.P[D.now.P.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.6) return; D.now.P.push(p); go({}); }, onpointerup: () => { if (D.now) go({ S: D.S.concat([D.now]), now: null }); }, onpointercancel: () => { if (D.now) go({ S: D.S.concat([D.now]), now: null }); } };
  const key = (on, label, act, ...kids) => h('button', { type: 'button', 'aria-label': label, 'aria-pressed': on ? 'true' : 'false', onclick: act, style: 'width:44px;height:50px;display:grid;place-items:center;border-bottom:3px solid ' + (on ? INK : 'transparent') }, ...kids), word = (t, act, on) => h('button', { type: 'button', onclick: act, style: 'height:50px;padding:0 4px;font-size:15px;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;opacity:' + (on ? 1 : .35) }, t);
  return h('div', { class: 'in', style: 'position:absolute;inset:0;background:' + LEAF },
    h('svg', { ...SVG, 'aria-hidden': null, role: 'img', 'aria-label': 'Drawing paper', ...line, style: 'position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;cursor:crosshair;background:radial-gradient(circle,#CFCBBD .9px,transparent 1.2px) 11px 4px/23px 23px' }, strokes(D.S.concat(D.now ? [D.now] : []).map((s) => [strokePath(s.P), s.c, s.n]))),
    D.S.length || D.now ? null : h('p', { style: 'position:absolute;left:23px;top:220px;width:270px;font:italic 24px/1.2 var(--serif);letter-spacing:-.5px;pointer-events:none' }, 'Draw with your finger. It does not have to look like anything.'),
    h('div', { style: 'position:absolute;left:23px;right:23px;top:14px;display:flex;justify-content:space-between;pointer-events:none' }, h('span', { style: 'pointer-events:auto' }, word('Leave it', () => studio.set({ pad: null }), true)), h('span', { style: 'pointer-events:auto' }, word('Put it down', () => { if (!D.S.length) return; const o = cutOut(D.S); studio.set({ pad: null }); done(o); }, D.S.length > 0))),
    h('div', { style: 'position:absolute;left:0;right:0;bottom:0;padding:6px 15px;display:flex;justify-content:space-between;align-items:center;background:' + PAPER + ';border-top:1px solid #CFCBBD' },
      h('div', { style: 'display:flex' }, INKS.map((c, i) => key(D.c === i, ['Ink', 'Wine', 'Blue'][i], () => go({ c: i }), h('i', { style: 'display:block;width:20px;height:20px;border-radius:50%;background:' + c })))),
      h('div', { style: 'display:flex' }, NIBS.map((n, i) => key(D.n === i, ['Fine pen', 'Pen', 'Brush'][i], () => go({ n: i }), h('svg', { ...SVG, width: 26, height: 20, viewBox: '0 0 26 20' }, h('path', { d: 'M4 14C9 2 15 18 22 6', stroke: INKS[D.c], 'stroke-width': n * .8 }))))),
      word('Undo', () => go({ S: D.S.slice(0, -1) }), D.S.length > 0)));
}

// ---- links and references
export const webOf = (t) => { const v = (t || '').trim(); if (!v || /\s/.test(v)) return null; try { const u = new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v); return /^https?:$/.test(u.protocol) && /\.[a-z]{2,}$/i.test(u.hostname) ? u.href : null; } catch (e) { return null; } };
export const siteOf = (u) => { try { return new URL(u).hostname.replace(/^(www|m)\./, ''); } catch (e) { return ''; } };
// a title from the address itself, when nobody wrote one
export const titleOf = (u) => { try { const p = new URL(u), last = decodeURIComponent(p.pathname.split('/').filter(Boolean).pop() || '').replace(/\.\w{2,5}$/, '').replace(/[-_+]+/g, ' ').trim(); return last.length > 3 && /[a-z]{3}/i.test(last) && !/^[\w-]{11}$/.test(last) && last.length < 90 ? last.charAt(0).toUpperCase() + last.slice(1) : siteOf(u); } catch (e) { return u; } };
// every site prints its own little stamp: the same address always gives the same one
const stamp = (site, s) => { let n = 7; for (const c of site) n = (n * 31 + c.charCodeAt(0)) >>> 0; const on = []; for (let y = 0; y < 7; y++) for (let x = 0; x < 4; x++) { n = (n * 1103515245 + 12345) >>> 0; if ((n >>> 16) % 100 < 56) { on.push([x, y]); if (x < 3) on.push([6 - x, y]); } } return h('svg', { width: s, height: s, viewBox: '0 0 7 7', 'aria-hidden': 'true', style: 'display:block' }, on.map(([x, y]) => h('circle', { cx: x + .5, cy: y + .5, r: .42, fill: [INK, WINE, BLUE][site.length % 3] }))); };
const play = h('svg', { width: 26, height: 26, viewBox: '0 0 26 26', 'aria-hidden': 'true', style: 'position:absolute;left:8px;bottom:8px;pointer-events:none' }, h('circle', { cx: 13, cy: 13, r: 12.5, fill: LEAF }), h('path', { d: 'M10 7.5L18.5 13L10 18.5Z', fill: INK }));

export function card(x, o, { playing, face, reel }) {
  const w = x.w, px = (n) => n.toFixed(1) + 'px';
  if (x.k === 'word') return h('p', { style: 'padding:' + px(w / 26) + ' ' + px(w / 18) + ' ' + px(w / 20) + ';background:' + LEAF + ';box-shadow:0 1px 1px rgba(23,24,21,.22),0 5px 8px rgba(23,24,21,.1);font:400 ' + Math.max(13, w / (x.note ? 17 : 8)) + 'px/' + (x.note ? '1.28' : '1.08') + ' var(--serif);letter-spacing:' + (x.note ? '-.01em;white-space:pre-wrap' : '-.03em') + ';overflow-wrap:anywhere;color:' + (x.c || INK) }, x.t);
  if (x.k === 'draw') return h('svg', { ...SVG, viewBox: '0 0 ' + x.d.w + ' ' + x.d.h, style: 'display:block;width:100%;overflow:visible;pointer-events:none' }, strokes(x.d.L));
  const url = x.k === 'link' ? x.u : o.url, vid = o && (o.video || (o.kind === 'video' && o.data));
  if (vid && playing) return h('video', { src: reel(vid), poster: o.img || undefined, autoplay: true, loop: true, playsinline: true, style: 'display:block;width:100%;pointer-events:none;' + LIFT });
  if (o && o.img) return h('div', { style: 'position:relative' }, h('img', { src: o.img, alt: o.title || '', draggable: false, style: 'display:block;width:100%;pointer-events:none;' + LIFT }), vid ? play : null);
  if (o && o.kind === 'quote') return h('div', { style: 'padding:' + px(w / 14) + ';background:' + LEAF + ';' + LIFT }, h('p', { style: 'font:italic ' + Math.max(12, w / 12) + 'px/1.2 var(--serif);overflow-wrap:anywhere' }, o.text), o.by || o.title ? h('p', { style: 'margin-top:' + px(w / 22) + ';font:400 ' + Math.max(9, w / 19) + 'px/1.35 var(--mono);color:' + GREY }, o.by || o.title) : null);
  if (x.k === 'link' || (o && o.kind === 'link')) { const site = url ? siteOf(url) : 'Illumi'; return h('div', { style: 'display:flex;gap:' + px(w / 18) + ';padding:' + px(w / 18) + ';background:' + LEAF + ';' + LIFT }, h('div', { style: 'flex:none' }, stamp(site, w / 5.4)), h('div', { style: 'min-width:0' }, h('p', { style: 'font:400 ' + Math.max(12, w / 11.5) + 'px/1.1 var(--serif);letter-spacing:-.03em;overflow-wrap:anywhere' }, x.t || (o && o.title) || titleOf(url)), h('p', { style: 'margin-top:' + px(w / 40) + ';font:400 ' + Math.max(9, w / 20) + 'px/1.3 var(--mono);color:' + GREY + ';overflow-wrap:anywhere' }, (o && o.by) || site))); }
  return h('div', { style: 'position:relative;background:' + LEAF + ';box-shadow:0 0 0 1px #CFCBBD,0 6px 9px rgba(23,24,21,.1);min-height:' + w * .7 + 'px' }, face(o), o.kind === 'sound' ? play : null);
}

// ---- from the phone: a picture comes in at a size it can keep, a video or a sound as it is, up to 40 MB
const asData = (b) => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); });
const poster = (b) => new Promise((ok) => { const v = document.createElement('video'), u = URL.createObjectURL(b), end = (r) => { clearTimeout(t); URL.revokeObjectURL(u); v.removeAttribute('src'); ok(r); }, t = setTimeout(() => end(null), 7000); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onloadeddata = () => { v.currentTime = Math.min(.2, (v.duration || 1) / 2); }; v.onseeked = () => { const k = Math.min(1, 900 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); try { end(c.toDataURL('image/jpeg', .84)); } catch (e) { end(null); } }; v.onerror = () => end(null); v.src = u; });
export async function takeIn(file, shrink) {
  const id = 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), base = { id, at: Date.now(), title: '' };
  if (file.type.startsWith('image/')) { const img = await new Promise((ok) => { shrink(file, ok); setTimeout(() => ok(null), 15000); }); return img ? { ...base, kind: 'image', img } : null; }
  if (file.size > 40e6) return { tooBig: true };
  if (file.type.startsWith('video/')) return { ...base, kind: 'video', data: await asData(file), img: await poster(file) };
  if (file.type.startsWith('audio/')) return { ...base, kind: 'sound', data: await asData(file), seed: 1 + Math.random() * 6, title: file.name.replace(/\.\w+$/, '').slice(0, 80) };
  return null;
}
// two calm columns, in the order things were put down, top to bottom
export function inOrder(items, tallOf) { const Y = [96, 96], w = 160; return items.slice().sort((a, b) => a.y - b.y || a.x - b.x).map((x) => { const wide = x.w > 250, h1 = tallOf(x, wide ? 344 : w); if (wide) { const y = Math.max(...Y); Y[0] = Y[1] = y + h1 + 18; return { ...x, w: 344, r: 0, x: 195, y: y + h1 / 2 }; } const c = Y[0] <= Y[1] ? 0 : 1, y = Y[c]; Y[c] += h1 + 18; return { ...x, w, r: 0, x: 103 + c * 184, y: y + h1 / 2 }; }); }
