// What arrives from Illumi, and the table it lands on
import assert from 'node:assert/strict';
import { fromIllumi, planFrom } from '../src/illumi.js';
import { inOrder, webOf, siteOf, titleOf } from '../src/table.js';
const mini = 'data:image/jpeg;base64,AAAA', cuando = '2027-01-02T00:00:00Z';
const pic = fromIllumi('mirar-a', { tipo: 'imagen', titulo: 'Uka-uka', autor: 'H. V.', url: 'https://a.org/x', texto: 'Film', mini, cuando });
assert.deepEqual([pic.id, pic.kind, pic.img, pic.by, pic.at], ['il-mirar-a', 'image', mini, 'H. V.', Date.parse(cuando)]);
assert.equal(fromIllumi('s', { tipo: 'frase', texto: 'Una frase.', titulo: 'De', cuando }).kind, 'quote');
assert.equal(fromIllumi('r', { tipo: 'referente', titulo: 'Sin imagen', url: 'https://a.org' }).kind, 'link');
// Nothing but words, a web address and a picture gets through
const odd = fromIllumi('x', { titulo: 'T', url: 'javascript:alert(1)', mini: 'data:text/html;base64,AAAA', texto: { a: 1 } });
assert.deepEqual([odd.url, odd.img, odd.text], ['', null, '']);
for (const bad of [null, 'text', {}, { titulo: '' }]) assert.equal(fromIllumi('x', bad), null);
const plan = planFrom('ruta-1', { tipo: 'proyecto', titulo: 'Filma un minuto de alguien que no sabe que lo miran desde lejos', texto: '¿Cómo?', pasos: ['Uno', 7, 'Dos'], piezas: [{ tipo: 'frase', texto: 'A', titulo: 'B' }, null, { tipo: 'imagen', mini }], cuando });
assert.equal(plan.project.id, 'il-ruta-1'); assert.ok(plan.project.name.length <= 45 && plan.project.name.endsWith('…')); assert.equal(plan.project.items[1].t, '1. Uno\n2. Dos');
assert.deepEqual(plan.things.map((t) => t.id), ['il-ruta-1-0', 'il-ruta-1-2']); assert.ok(plan.project.items.filter((x) => x.k === 'thing').every((x) => plan.things.some((t) => t.id === x.id)));
assert.equal(new Set(plan.project.items.map((x) => x.key)).size, plan.project.items.length); assert.equal(planFrom('y', { titulo: ' ' }), null);
// Tidy up: nothing on top of anything, and nothing off the table
const tall = (x, w) => w * (x.q || .7), L = inOrder([{ key: 1, w: 344, x: 9, y: 9, q: .3 }, { key: 2, w: 90, x: 300, y: 50, q: 1.4 }, { key: 3, w: 200, x: 20, y: 60 }, { key: 4, w: 120, x: 20, y: 61, q: 2 }, { key: 5, w: 330, x: 20, y: 900 }], tall);
const box = (x) => [x.x - x.w / 2, x.y - tall(x, x.w) / 2, x.x + x.w / 2, x.y + tall(x, x.w) / 2];
for (const a of L) { const A = box(a); assert.ok(A[0] >= 10 && A[2] <= 380 && A[1] >= 90); for (const b of L) if (a !== b) { const B = box(b); assert.ok(A[0] >= B[2] || B[0] >= A[2] || A[1] >= B[3] || B[1] >= A[3], a.key + ' over ' + b.key); } }
assert.equal(webOf('youtu.be/abc'), 'https://youtu.be/abc'); for (const t of ['hello', 'a b.com', 'javascript:alert(1)', '']) assert.equal(webOf(t), null, t);
assert.equal(siteOf('https://www.nippon.com/en/'), 'nippon.com'); assert.equal(titleOf('https://a.org/how-a-chair_is-made.html'), 'How a chair is made');
console.log('Illumi bridge and table verified.');
