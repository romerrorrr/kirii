// A project, taken out of the phone: the whole table as one picture, or as a PDF with the table first and then every piece with its words and its address.
// Everything is laid out by the browser, out of sight, and then drawn by hand on a canvas: what leaves looks like what was on the table.
import { h, render } from '../vendor/preact.mjs';
import { card, siteOf, titleOf } from './table.js';

const PAPER = '#EFEDE4', INK = '#171815', BLUE = '#173CAD', GREY = '#55564E', SERIF = 'var(--serif)', MONO = 'var(--mono)';
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = (t) => { const d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); };
const num = (v) => parseFloat(v) || 0;

/** The name a file gets: the name of the project, in letters every phone accepts. */
export const fileName = (t) => (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'project';
/** The smallest box around turned things. L: [{ x, y, w, h, r }], with x and y at the centre. */
export function around(L) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; L.forEach((q) => { const t = (q.r || 0) * Math.PI / 180, W = (Math.abs(q.w * Math.cos(t)) + Math.abs(q.h * Math.sin(t))) / 2, H = (Math.abs(q.w * Math.sin(t)) + Math.abs(q.h * Math.cos(t))) / 2; a = Math.min(a, q.x - W); b = Math.min(b, q.y - H); c = Math.max(c, q.x + W); d = Math.max(d, q.y + H); }); return L.length ? { x: a, y: b, w: c - a, h: d - b } : { x: 0, y: 0, w: 0, h: 0 }; }

// ---- from the page to the canvas ---------------------------------------------------------------
let wings = null;
const stage = () => { if (!wings || !wings.isConnected) { wings = document.createElement('div'); wings.className = 'k'; wings.setAttribute('aria-hidden', 'true'); wings.inert = true; wings.style.cssText = 'position:fixed;left:-4000px;top:0;width:0;height:0;min-height:0;overflow:visible;transform:none;pointer-events:none;color:' + INK; document.body.appendChild(wings); } const e = document.createElement('div'); e.style.cssText = 'position:absolute;left:0;top:0'; wings.appendChild(e); return e; };
async function lay(vnode, w) { const e = stage(); e.style.width = w + 'px'; render(vnode, e); await Promise.all([...e.querySelectorAll('img')].map((i) => i.decode().catch(() => 0))); return e; }
const drop = (e) => { render(null, e); e.remove(); };
function shadows(x, cs, r, k) {
  if (cs.boxShadow === 'none') return;
  cs.boxShadow.split(/,(?![^(]*\))/).reverse().forEach((s) => { const col = (s.match(/rgba?\([^)]*\)/) || ['#000'])[0], [a, b, blur, grow] = s.replace(/rgba?\([^)]*\)/, '').trim().split(/\s+/).map(num); x.save(); if (blur) { x.shadowColor = col; x.shadowBlur = blur * k; x.shadowOffsetX = (a + 9e3) * k; x.shadowOffsetY = b * k; x.fillStyle = '#000'; const t = x.getTransform(); x.setTransform(t.a, t.b, t.c, t.d, t.e - 9e3 * k, t.f); x.fillRect(r.x, r.y, r.w, r.h); } else { x.fillStyle = col; x.fillRect(r.x + a - grow, r.y + b - grow, r.w + grow * 2, r.h + grow * 2); } x.restore(); });
}
function vector(x, el, r) {
  const B = (el.getAttribute('viewBox') || '0 0 ' + r.w + ' ' + r.h).split(/\s+/).map(Number), k = Math.min(r.w / B[2], r.h / B[3]), get = (e, n) => e.getAttribute(n) || el.getAttribute(n);
  x.save(); x.translate(r.x + (r.w - B[2] * k) / 2, r.y + (r.h - B[3] * k) / 2); x.scale(k, k); x.translate(-B[0], -B[1]); x.lineCap = el.getAttribute('stroke-linecap') || 'butt'; x.lineJoin = el.getAttribute('stroke-linejoin') || 'miter';
  el.querySelectorAll('path,circle').forEach((e) => { const p = new Path2D(e.tagName === 'path' ? e.getAttribute('d') : undefined), fill = get(e, 'fill') || '#000', ink = get(e, 'stroke'), at = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(e.getAttribute('transform') || ''); if (e.tagName === 'circle') p.arc(num(e.getAttribute('cx')), num(e.getAttribute('cy')), num(e.getAttribute('r')), 0, Math.PI * 2); x.save(); if (at) x.translate(+at[1], +at[2]); if (fill !== 'none') { x.fillStyle = fill; x.fill(p); } if (ink && ink !== 'none') { x.strokeStyle = ink; x.lineWidth = num(get(e, 'stroke-width')) || 1; x.stroke(p); } x.restore(); });
  x.restore();
}
function words(x, node, R, cs, said) {
  const t = node.data; if (!t.trim()) return; const q = document.createRange(), lines = []; let now = null;
  for (let i = 0; i < t.length;) { const n = t.codePointAt(i) > 0xffff ? 2 : 1; q.setStart(node, i); q.setEnd(node, i + n); const L = q.getClientRects(), b = L[L.length - 1]; if (b && b.width) { if (!now || Math.abs(b.top - now.top) > b.height * .5) { now = { top: b.top, x: b.left, s: [], end: 0 }; lines.push(now); } now.s.push([t.slice(i, i + n), b.left]); now.end = b.right; } i += n; }
  const size = num(cs.fontSize); x.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; x.fillStyle = cs.color; x.textBaseline = 'alphabetic'; x.textAlign = 'left'; const own = 'letterSpacing' in x, gap = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing; if (own) x.letterSpacing = gap;
  const up = x.measureText('x').fontBoundingBoxAscent || size * .9;
  lines.forEach((l) => { const y = l.top - R.top + up, s = l.s.map((c) => c[0]).join(''); if (own || gap === '0px') x.fillText(s, l.x - R.left, y); else l.s.forEach(([c, a]) => x.fillText(c, a - R.left, y)); if (said) said({ s: s.trimEnd(), x: l.x - R.left, y, w: l.end - l.x, size }); });
  if (own) x.letterSpacing = '0px';
}
/** Draws an element, and everything in it, at the origin of the canvas. k: how many pixels a unit is, which shadows need to know. */
function paint(x, root, k, said) {
  const R = root.getBoundingClientRect();
  const go = (el) => {
    const cs = getComputedStyle(el), b = el.getBoundingClientRect(), r = { x: b.left - R.left, y: b.top - R.top, w: b.width, h: b.height };
    shadows(x, cs, r, k); if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') { x.fillStyle = cs.backgroundColor; x.fillRect(r.x, r.y, r.w, r.h); }
    if (num(cs.borderTopWidth) && cs.borderTopStyle !== 'none') { x.fillStyle = cs.borderTopColor; x.fillRect(r.x, r.y, r.w, num(cs.borderTopWidth)); }
    if (el.tagName === 'IMG') { if (!el.naturalWidth) return; const W = el.naturalWidth, H = el.naturalHeight, cover = cs.objectFit === 'cover' ? Math.max(r.w / W, r.h / H) : 0, sw = cover ? r.w / cover : W, sh = cover ? r.h / cover : H; x.imageSmoothingQuality = 'high'; x.drawImage(el, (W - sw) / 2, (H - sh) / 2, sw, sh, r.x, r.y, r.w, r.h); return; }
    if (el.tagName === 'svg') { vector(x, el, r); return; }
    el.childNodes.forEach((n) => (n.nodeType === 1 ? go(n) : n.nodeType === 3 ? words(x, n, R, cs, said) : 0));
  };
  [...root.children].forEach(go);
}
const sheetOf = (w, h1, k) => { const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h1 * k); const x = c.getContext('2d'); x.fillStyle = PAPER; x.fillRect(0, 0, c.width, c.height); return [c, x]; };
const jpeg = (c, q) => new Promise((ok, no) => c.toBlob((b) => { c.width = c.height = 0; b ? ok(b) : no(new Error('no picture')); }, 'image/jpeg', q));

// ---- the table -----------------------------------------------------------------------------------
// every piece laid out once, unturned, so its height is known before anything is drawn
async function pieces(p, of, face) { const L = []; for (const x of p.items || []) { const o = of(x); if (['find', 'thing'].includes(x.k) && !o) continue; const el = await lay(card(x, o, { face }), x.w); L.push({ x, o, el, h: el.offsetHeight }); } return L; }
function table(x, L, B, k, said) { L.forEach(({ x: q, el, h: tall }) => { x.save(); x.translate(q.x - B.x, q.y - B.y); x.rotate((q.r || 0) * Math.PI / 180); x.translate(-q.w / 2, -tall / 2); paint(x, el, k, said); x.restore(); }); }
const inBox = (q) => ({ x: q.x.x, y: q.x.y, w: q.x.w, h: q.h, r: q.x.r });
/** A long table, cut between rows into n strips side by side, so that a page can hold it at a size somebody can read. */
export function strips(L, n, gap = 34) {
  if (n < 2 || L.length < n * 2) return L; const S = L.slice().sort((a, b) => a.x.y - b.x.y), b = S.map((q) => around([inBox(q)])), all = around(S.map(inBox)), cuts = [];
  for (let j = 1; j < n; j++) { const want = all.y + all.h * j / n; let best = 0, low = 1e9; for (let i = (cuts[j - 2] || 0) + 1; i < S.length - (n - 1 - j); i++) { const end = Math.max(...b.slice(0, i).map((q) => q.y + q.h)), next = Math.min(...b.slice(i).map((q) => q.y)), c = Math.abs((end + next) / 2 - want) + Math.max(0, end - next) * 3; if (c < low) { low = c; best = i; } } cuts.push(best); }
  const move = new Map(); let X = 0; [0, ...cuts].forEach((from, j) => { const P = S.slice(from, cuts[j] ?? S.length), B = around(P.map(inBox)); P.forEach((q) => move.set(q, [X - B.x, -B.y])); X += B.w + gap; }); return L.map((q) => { const [dx, dy] = move.get(q); return { ...q, x: { ...q.x, x: q.x.x + dx, y: q.x.y + dy } }; });
}
// as it is, unless it is so long that it would become a thread
const shaped = (L, w, h1) => { let best = L, k = 0; for (const n of [1, 2, 3, 4]) { const S = strips(L, n), B = boxOf(S), q = Math.min(w / B.w, h1 / B.h); if (q > k * 1.2) { best = S; k = q; } } return best; };
const boxOf = (L) => around(L.map(inBox));
const count = (L) => { const n = L.filter((q) => q.x.k !== 'word').length; return n ? n + (n === 1 ? ' thing' : ' things') : ''; };
const since = (p) => (p.done ? 'Done, ' + day(p.done) : p.began ? 'Since ' + day(p.began) : '');
const head = (p, w, big) => h('div', null, h('p', { style: 'font:400 ' + (p.name.length > 20 ? big * .78 : big) + 'px/1.02 ' + SERIF + ';letter-spacing:-.045em;overflow-wrap:anywhere;color:' + INK + ';width:' + w + 'px' }, p.name));

async function picture(p, whole) {
  const L = shaped(whole, 560, 780), M = 26, B = boxOf(L), w = Math.max(300, B.w), W = w + M * 2, top = await lay(head(p, w, 40), w), T = top.offsetHeight, foot = await lay(h('div', { style: 'display:flex;justify-content:space-between;font:400 10.5px/1.4 ' + MONO + ';color:' + GREY }, h('span', null, since(p)), h('span', null, count(L))), w), y = M - 4 + T + 26, H = y + B.h + 30 + foot.offsetHeight + M - 6, k = Math.min(3.4, Math.sqrt(15e6 / (W * H)), 8000 / H), [c, x] = sheetOf(W, H, k);
  x.scale(k, k); x.save(); x.translate(M, M - 4); paint(x, top, k); x.restore(); x.save(); x.translate(M + (w - B.w) / 2, y); table(x, L, B, k); x.restore(); x.translate(M, H - foot.offsetHeight - M + 6); paint(x, foot, k); drop(top); drop(foot);
  return { blob: await jpeg(c, .92), w: W, h: H };
}

// ---- the PDF: A4, one unit is one point -------------------------------------------------------------
const A4 = [595, 842], SIDE = 44, FOOT = 790, K = 1654 / 595;
const about = (q) => { const { x, o } = q, url = x.k === 'link' ? x.u : o && o.url; return { url, title: x.t || (x.k === 'link' && titleOf(url)) || (o && (o.title || (o.kind === 'link' && url && titleOf(url)))) || '', line: [o && o.by, o && o.p, o && x.k === 'find' && o.at ? day(o.at) : ''].filter(Boolean).join(', '), text: (o && o.text) || '', here: o && (o.video || o.audio || o.track || o.data || o.kind === 'sound' || o.kind === 'video') ? (o.kind === 'sound' || (o.audio && !o.video) ? 'A sound. It plays in Kiri.' : 'A video. It plays in Kiri.') : '' }; };
function piece(q, w, face) {
  const { x, o } = q, a = about(q), pic = o && o.img, say = (t, st) => (t ? h('p', { style: st + ';overflow-wrap:anywhere' }, t) : null);
  const lead = x.k === 'draw' ? h('div', { style: 'width:' + Math.min(w, x.w) + 'px' }, card({ ...x, w: Math.min(w, x.w) }, o, { face })) : pic ? h('img', { src: o.img, style: 'display:block;max-width:100%;max-height:' + Math.round(w * 1.35) + 'px' }) : o && o.kind === 'sound' ? h('div', { style: 'width:120px' }, face(o)) : null;
  const quote = !pic && a.text, title = quote && o.kind !== 'quote' ? '' : a.title;
  return h('div', null, lead, quote ? say(a.text, 'font:' + (o.kind === 'quote' ? 'italic' : 'normal') + ' 400 ' + (a.text.length > 160 ? 14 : 19) + 'px/1.24 ' + SERIF + ';letter-spacing:-.01em;white-space:pre-wrap') : null, say(title, (lead || quote ? 'margin-top:9px;' : '') + 'font:400 ' + (lead ? 15 : 20) + 'px/1.15 ' + SERIF + ';letter-spacing:-.02em'), pic ? say(a.text, 'margin-top:5px;font:italic 400 12px/1.35 ' + SERIF + ';white-space:pre-wrap') : null, say(a.line, 'margin-top:5px;font:400 9.5px/1.45 ' + MONO + ';color:' + GREY), say(a.here, 'margin-top:3px;font:400 9.5px/1.45 ' + MONO + ';color:' + GREY), a.url ? h('p', { 'data-url': a.url, style: 'margin-top:3px;font:400 9.5px/1.45 ' + MONO + ';color:' + BLUE + ';overflow-wrap:anywhere' }, a.url.length > 110 ? siteOf(a.url) : a.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) : null);
}
/** Reading order on a table: by rows, and inside a row from left to right. L: [{ x, y }] */
export function read(L) { const S = L.slice().sort((a, b) => a.y - b.y), out = []; let row = []; S.forEach((q) => { if (row.length && q.y - row[0].y > 70) { out.push(...row.sort((a, b) => a.x - b.x)); row = []; } row.push(q); }); return out.concat(row.sort((a, b) => a.x - b.x)); }
/** Where each block goes. B: [{ h, wide }] in order; gives [{ page, x, y }], the page counted from 0. */
export function flow(B, { top, low, gap = 30, left, step }) { let page = 0, Y = [top, top]; return B.map((b) => { let c = b.wide ? 0 : Y[0] <= Y[1] ? 0 : 1, y = b.wide ? Math.max(...Y) : Y[c]; if (y > top && y + b.h + (b.head || 0) > low) { const o = 1 - c; if (!b.wide && Y[o] + b.h <= low) { c = o; y = Y[o]; } else { page++; Y = [top, top]; c = 0; y = top; } } const e = y + b.h + gap; if (b.wide) Y = [e, e]; else Y[c] = e; return { page, x: left + c * step, y }; }); }

async function booklet(p, L, face) {
  const pages = [], W = A4[0] - SIDE * 2, T = shaped(L, W, 620), B = boxOf(T), put = async (c, links, text) => { const w = c.width, hh = c.height; pages.push({ jpg: new Uint8Array(await (await jpeg(c, .87)).arrayBuffer()), w, h: hh, links, text }); await new Promise((go) => setTimeout(go, 0)); };
  { // the table, as large as the page allows
    const [c, x] = sheetOf(...A4, K), links = [], text = [], top = await lay(head(p, W, 46), W), foot = await lay(h('div', { style: 'display:flex;justify-content:space-between;font:400 9.5px/1.4 ' + MONO + ';color:' + GREY }, h('span', null, since(p)), h('span', null, count(L))), W), y = 40 + top.offsetHeight + 24, room = FOOT - 12 - y, k = Math.min(1.5, W / B.w, room / B.h), ox = SIDE + (W - B.w * k) / 2, oy = y + Math.max(0, (room - B.h * k) * .4);
    const at = (dx, dy) => (l) => text.push({ ...l, x: l.x + dx, y: l.y + dy }); x.scale(K, K); x.save(); x.translate(SIDE, 40); paint(x, top, K, at(SIDE, 40)); x.restore(); x.save(); x.translate(ox, oy); x.scale(k, k); table(x, T, B, K * k); x.restore(); x.translate(SIDE, FOOT + 8); paint(x, foot, K, at(SIDE, FOOT + 8)); drop(top); drop(foot);
    T.forEach((q) => { const u = about(q).url; if (!u) return; const b = around([inBox(q)]); links.push([ox + (b.x - B.x) * k, oy + (b.y - B.y) * k, b.w * k, b.h * k, u]); }); await put(c, links, text);
  }
  const more = L.filter((q) => ['find', 'thing', 'link'].includes(q.x.k)); if (!more.length) return pages;
  // then every piece with what is known about it; the words of the table stay where they were, as titles
  const list = read(L.map((q) => ({ x: q.x.x, y: q.x.y - q.h / 2, q }))).map((e) => e.q), one = more.length === 1, col = one ? W * .72 : (W - 27) / 2, done = [];
  for (const q of list) { const word = q.x.k === 'word', wide = word || one, w = word ? W : col, el = await lay(word ? h('p', { style: 'font:400 ' + (q.x.note ? 15 : q.x.t.length > 60 ? 22 : 30) + 'px/1.12 ' + SERIF + ';letter-spacing:-.03em;overflow-wrap:anywhere;' + (q.x.note ? 'white-space:pre-wrap;' : '') + 'color:' + (q.x.c || INK) }, q.x.t) : piece(q, w, face), w); done.push({ el, h: el.offsetHeight, wide, head: word ? 120 : 0 }); }
  const P = flow(done, { top: 48, low: FOOT - 6, left: SIDE, step: col + 27 }), N = P[P.length - 1].page + 1;
  for (let n = 0; n < N; n++) {
    const [c, x] = sheetOf(...A4, K), links = [], text = [], foot = await lay(h('div', { style: 'display:flex;justify-content:space-between;font:400 9.5px/1.4 ' + MONO + ';color:' + GREY }, h('span', null, p.name), h('span', null, n + 2 + ' / ' + (N + 1))), W); x.scale(K, K);
    done.forEach((d, i) => { const a = P[i]; if (a.page !== n) return; x.save(); x.translate(a.x, a.y); paint(x, d.el, K, (l) => text.push({ ...l, x: l.x + a.x, y: l.y + a.y })); x.restore(); const R = d.el.getBoundingClientRect(); d.el.querySelectorAll('[data-url]').forEach((e) => { const b = e.getBoundingClientRect(); links.push([a.x + b.left - R.left, a.y + b.top - R.top - 3, b.width, b.height + 6, e.dataset.url]); }); });
    x.save(); x.translate(SIDE, FOOT + 8); paint(x, foot, K); x.restore(); drop(foot); await put(c, links, text);
  }
  done.forEach((d) => drop(d.el)); return pages;
}
/** A PDF written by hand: one photograph per page, the words behind it so they can be searched, and the addresses alive. */
export function pdf(pages, title = '', size = A4) {
  const enc = new TextEncoder(), out = [], at = []; let n = 0; const add = (s) => { const b = typeof s === 'string' ? enc.encode(s) : s; out.push(b); n += b.length; }, obj = (i, ...s) => { at[i] = n; add(i + ' 0 obj\n'); s.forEach(add); add('\nendobj\n'); };
  const hex = (s) => '<FEFF' + [...Array(s.length)].map((_, i) => s.charCodeAt(i).toString(16).padStart(4, '0')).join('').toUpperCase() + '>', f = (v) => (Math.round(v * 100) / 100).toString(), lit = (s) => '(' + s.replace(/[\\()]/g, '\\$&') + ')', H = size[1];
  const uri = (u) => { try { return new URL(u).href.replace(/[^\x21-\x7e]/g, encodeURIComponent); } catch (e) { return ''; } };
  // plain letters for the hidden words: accents lose their mark, other scripts are left out
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...').replace(/[^\x20-\x7e]/g, '').trim();
  let id = 4; const ids = pages.map((p) => { const q = { page: ++id, img: ++id, body: ++id, notes: p.links.filter((l) => uri(l[4])).map((l) => [++id, l]) }; return q; });
  add('%PDF-1.4\n'); add(new Uint8Array([37, 226, 227, 207, 211, 10])); obj(1, '<< /Type /Catalog /Pages 2 0 R >>'); obj(2, '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + ids.map((q) => q.page + ' 0 R').join(' ') + '] >>'); obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'); obj(4, '<< /Title ' + hex(title) + ' /Creator (Kiri) >>');
  pages.forEach((p, i) => {
    const q = ids[i], hidden = (p.text || []).map((t) => ({ ...t, s: plain(t.s) })).filter((t) => t.s).map((t) => '/F1 ' + f(t.size) + ' Tf ' + f(Math.max(20, Math.min(300, t.w / (t.s.length * t.size * .5) * 100))) + ' Tz 1 0 0 1 ' + f(t.x) + ' ' + f(H - t.y) + ' Tm ' + lit(t.s) + ' Tj').join('\n'), body = 'q ' + size[0] + ' 0 0 ' + H + ' 0 0 cm /Im Do Q' + (hidden ? '\nBT 3 Tr\n' + hidden + '\nET' : '');
    obj(q.page, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + size.join(' ') + '] /Resources << /XObject << /Im ' + q.img + ' 0 R >> /Font << /F1 3 0 R >> >> /Contents ' + q.body + ' 0 R' + (q.notes.length ? ' /Annots [' + q.notes.map((a) => a[0] + ' 0 R').join(' ') + ']' : '') + ' >>');
    obj(q.img, '<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpg.length + ' >>\nstream\n', p.jpg, '\nendstream'); obj(q.body, '<< /Length ' + body.length + ' >>\nstream\n' + body + '\nendstream');
    q.notes.forEach(([k, l]) => obj(k, '<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [' + [l[0], H - l[1] - l[3], l[0] + l[2], H - l[1]].map(f).join(' ') + '] /A << /S /URI /URI ' + lit(uri(l[4])) + ' >> >>'));
  });
  const x = n; add('xref\n0 ' + (id + 1) + '\n0000000000 65535 f \n' + Array.from({ length: id }, (_, i) => String(at[i + 1]).padStart(10, '0') + ' 00000 n \n').join('') + 'trailer\n<< /Size ' + (id + 1) + ' /Root 1 0 R /Info 4 0 R >>\nstartxref\n' + x + '\n%%EOF\n');
  const all = new Uint8Array(n); let j = 0; out.forEach((b) => { all.set(b, j); j += b.length; }); return all;
}
/** Both files, ready before the finger asks for them. */
export async function takeOut(p, of, face, got) {
  if (document.fonts && document.fonts.load) await Promise.all([document.fonts.load('400 12px "DM Mono"'), document.fonts.load('400 20px Gelasio'), document.fonts.load('italic 400 20px Gelasio')]).catch(() => {});
  const L = await pieces(p, of, face), name = fileName(p.name);
  try { const pic = await picture(p, L); got({ pic: { ...pic, name: name + '.jpg' } }); const P = await booklet(p, L, face); got({ pdf: { blob: new Blob([pdf(P, p.name)], { type: 'application/pdf' }), name: name + '.pdf', n: P.length } }); } finally { L.forEach((q) => drop(q.el)); }
}
