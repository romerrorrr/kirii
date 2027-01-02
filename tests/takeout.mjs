// A project out of the phone: names, boxes, pages and a PDF that other programs can open.
import assert from 'node:assert/strict';
import { strips, fileName, around, read, flow, pdf } from '../src/takeout.js';

assert.equal(fileName('Sillas que esperan, año 2'), 'sillas-que-esperan-ano-2'); assert.equal(fileName('霧'), 'project'); assert.equal(fileName('../..'), 'project');
const q = around([{ x: 100, y: 100, w: 100, h: 50, r: 90 }]); assert.ok(Math.abs(q.w - 50) < 1e-6 && Math.abs(q.h - 100) < 1e-6 && Math.abs(q.x - 75) < 1e-6);
assert.deepEqual(read([{ x: 200, y: 10, n: 2 }, { x: 20, y: 40, n: 1 }, { x: 50, y: 300, n: 3 }]).map((e) => e.n), [1, 2, 3]);
const T = Array.from({ length: 12 }, (_, i) => ({ h: 150, x: { k: 'find', key: i, x: 103 + (i % 2) * 184, y: 200 + Math.floor(i / 2) * 170, w: 160, r: 0 } })), two = strips(T, 2), box = around(two.map((e) => ({ x: e.x.x, y: e.x.y, w: 160, h: 150, r: 0 }))); assert.equal(two.length, 12); assert.ok(Math.abs(box.h - 490) < 1 && Math.abs(box.w - 722) < 1, 'six rows become two strips of three'); assert.equal(strips(T, 1), T); assert.equal(T[11].x.y, 1050, 'the table itself does not move');
const B = Array.from({ length: 23 }, (_, i) => ({ h: 60 + (i * 97) % 290, wide: i % 6 === 0, head: i % 6 === 0 ? 120 : 0 })), F = flow(B, { top: 48, low: 784, left: 44, step: 267 });
F.forEach((a, i) => { assert.ok(a.y >= 48 && a.y + B[i].h <= 784, 'inside the page'); F.forEach((b, j) => { if (j <= i || a.page !== b.page) return; const side = B[i].wide || B[j].wide || a.x === b.x; assert.ok(!side || a.y + B[i].h <= b.y || b.y + B[j].h <= a.y, 'nothing on top of anything'); }); if (i) assert.ok(a.page >= F[i - 1].page); });
// every object is where the index says, and the addresses are safe inside it
const jpg = new Uint8Array([255, 216, 255, 217]), P = pdf([{ jpg, w: 2, h: 2, links: [[10, 20, 30, 40, 'https://a.example/(x)?q=ñ']], text: [{ s: 'Silla (una) \\ 霧', x: 1, y: 2, w: 30, size: 12 }] }, { jpg, w: 2, h: 2, links: [], text: [] }], 'Sillas 霧'), s = Buffer.from(P).toString('latin1');
assert.ok(s.startsWith('%PDF-1.4')); const at = +/startxref\n(\d+)/.exec(s)[1]; assert.equal(s.slice(at, at + 4), 'xref'); const rows = s.slice(at).match(/\d{10} 00000 n /g); rows.forEach((r, i) => assert.ok(s.startsWith(i + 1 + ' 0 obj', +r.slice(0, 10)), 'object ' + (i + 1)));
assert.ok(s.includes('/Count 2')); assert.ok(s.includes('/URI (https://a.example/\\(x\\)?q=%C3%B1)')); assert.ok(s.includes('/Rect [10 782 40 822]')); assert.ok(s.includes('(Silla \\(una\\) \\\\) Tj')); assert.ok(s.includes('970727') === false && s.includes('9727>'));
console.log('Out of the phone: names, boxes, pages and the PDF hold');
