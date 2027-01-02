// What Kiri keeps, in this phone's own database. Nothing is sent anywhere.
const KEYS = ['deck', 'seen', 'pages', 'saved', 'time', 'city', 'area', 'exploreVersion', 'a', 'kind', 'pet', 'film', 'gr', 'zm', 'walks', 'walk', 'samples', 'notes', 'projects', 'studio', 'kinds', 'weeks', 'copied', 'where', 'outing'];
let db;
const open = () => db || (db = new Promise((ok, no) => {
  const r = indexedDB.open('kiri', 2);
  r.onupgradeneeded = () => { const d = r.result, has = (n) => d.objectStoreNames.contains(n); if (!has('finds')) d.createObjectStore('finds', { keyPath: 'id' }); if (!has('kv')) d.createObjectStore('kv'); if (!has('things')) d.createObjectStore('things', { keyPath: 'id' }); };
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); db = null; }; ok(r.result); }; r.onerror = () => { db = null; no(r.error); };
}));
const run = async (store, mode, work) => {
  const d = await open();
  return new Promise((ok, no) => { const t = d.transaction(store, mode), q = work(t.objectStore(store)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); });
};

export const keep = {
  KEYS,
  finds: (put, drop) => run('finds', 'readwrite', (s) => { put.forEach((f) => s.put(f)); drop.forEach((id) => s.delete(id)); }),
  // references for the tables: pictures, videos, links and lines that are not finds of yours
  things: (put, drop) => run('things', 'readwrite', (s) => { put.forEach((f) => s.put(f)); drop.forEach((id) => s.delete(id)); }),
  state: (o) => run('kv', 'readwrite', (s) => { s.put(o, 'state'); }),
  async load() {
    const finds = ((await run('finds', 'readonly', (s) => s.getAll())) || []).sort((a, b) => (a.at || 0) - (b.at || 0));
    const things = ((await run('things', 'readonly', (s) => s.getAll())) || []).sort((a, b) => (a.at || 0) - (b.at || 0));
    return { ...((await run('kv', 'readonly', (s) => s.get('state'))) || {}), finds, things };
  },
  async all() { const { finds, things, ...state } = await keep.load(); return { kiri: 1, state, finds, things }; },
};
