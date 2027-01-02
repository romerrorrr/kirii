// The bridge with Illumi, the other notebook: what gets "Take to Kiri" there lands here as a reference.
// It reads one folder of the private diary, with the key its owner pastes once. The key stays in this phone and goes nowhere but GitHub.
const API = 'https://api.github.com/repos/romerrorrr/illumi-diario', KEY = 'kiri.illumi', SEEN = 'kiri.illumi.seen';
const read = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, write = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { /* private mode */ } };
export const illumiKey = { get: () => read(KEY), set: (v) => write(KEY, v), drop: () => { write(KEY, ''); write(SEEN, ''); } };
const ask = async (path, raw) => { const r = await fetch(API + path, { cache: 'no-store', headers: { Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', Authorization: 'Bearer ' + illumiKey.get(), 'X-GitHub-Api-Version': '2022-11-28' } }); if (!r.ok) throw new Error(r.status === 401 ? 'GitHub does not know this key. It may be incomplete or expired.' : r.status === 403 || r.status === 404 ? 'This key cannot see the Illumi diary.' : 'GitHub did not answer well. Try again later.'); return r.json(); };
const clean = (v, n) => (typeof v === 'string' ? v.slice(0, n) : ''), web = (v) => (/^https?:\/\//i.test(v || '') ? v.slice(0, 2000) : '');
// One thing from Illumi, in Kiri's own terms. Nothing in it is trusted to be more than words, a web address and a picture
export function fromIllumi(id, o) {
  if (!o || typeof o !== 'object') return null; const img = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(o.mini || '') ? o.mini : '', text = clean(o.texto, 1200), title = clean(o.titulo, 200);
  if (!img && !text && !title) return null; const kind = img ? 'image' : text && o.tipo === 'frase' ? 'quote' : 'link';
  return { id: 'il-' + id, at: Date.parse(o.cuando) || Date.now(), kind, img: img || null, title, by: clean(o.autor, 200), url: web(o.url), text, from: 'illumi' };
}
// A whole project from there: its question, its steps and everything that was underlined, already on the table
export function planFrom(id, o) {
  const at = Date.parse(o.cuando) || Date.now(), name = clean(o.titulo, 200).trim(), L = [], things = [], put = (x) => L.push({ r: 0, x: 195, y: 200 + L.length * 130, w: 344, key: 'il' + L.length, ...x }); if (!name) return null;
  if (clean(o.texto, 900).trim()) put({ k: 'word', note: 1, t: clean(o.texto, 900).trim() });
  const steps = (Array.isArray(o.pasos) ? o.pasos : []).map((t) => clean(t, 300).trim()).filter(Boolean).slice(0, 8); if (steps.length) put({ k: 'word', note: 1, t: steps.map((t, i) => (i + 1) + '. ' + t).join('\n') });
  (Array.isArray(o.piezas) ? o.piezas : []).slice(0, 12).forEach((p, i) => { const t = fromIllumi(id + '-' + i, p && { ...p, cuando: o.cuando }); if (t) { things.push(t); put({ k: 'thing', id: t.id, w: 160, x: 103 + i % 2 * 184 }); } });
  return { things, project: { id: 'il-' + id, name: name.length > 44 ? name.slice(0, 44).replace(/\s+\S*$/, '') + '\u2026' : name, at, eyes: [], neat: true, items: L } };
}
// What is new since the last time. What was taken off here does not come back
export async function bringFromIllumi(have) {
  if (!illumiKey.get()) return null; const tree = await ask('/git/trees/main?recursive=1'), seen = new Set(read(SEEN).split(' ').filter(Boolean)), plans = [], L = tree.tree.filter((x) => x.type === 'blob' && /^kiri\/[\w.-]+\.json$/.test(x.path)).map((x) => [x.path.slice(5, -5), x.sha]).filter(([id]) => !seen.has(id)), out = [];
  for (const [id, sha] of L.slice(0, 60)) {
    const o = await ask('/git/blobs/' + sha, true), plan = o && o.tipo === 'proyecto' ? planFrom(id, o) : null, t = plan ? null : fromIllumi(id, o);
    if (plan) plans.push(plan); else if (t && !have.has(t.id)) out.push(t); seen.add(id);
  }
  return { add: out, plans, done: () => write(SEEN, [...seen].join(' ')) };
}
