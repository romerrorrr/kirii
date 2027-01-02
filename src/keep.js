// What Kiri keeps, in this phone's own database. Nothing is sent anywhere.
const KEYS = ['deck', 'seen', 'pages', 'saved', 'time', 'city', 'area', 'exploreVersion', 'a', 'kind', 'pet', 'film', 'gr', 'zm', 'walks', 'walk', 'samples', 'notes', 'projects', 'studio', 'kinds'];
let db;
const open = () => db || (db = new Promise((ok, no) => {
  const r = indexedDB.open('kiri', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('finds', { keyPath: 'id' }); r.result.createObjectStore('kv'); };
  r.onsuccess = () => ok(r.result); r.onerror = () => { db = null; no(r.error); };
}));
const run = async (store, mode, work) => {
  const d = await open();
  return new Promise((ok, no) => { const t = d.transaction(store, mode), q = work(t.objectStore(store)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); });
};

export const keep = {
  KEYS,
  finds: (put, drop) => run('finds', 'readwrite', (s) => { put.forEach((f) => s.put(f)); drop.forEach((id) => s.delete(id)); }),
  state: (o) => run('kv', 'readwrite', (s) => { s.put(o, 'state'); }),
  async load() {
    const finds = ((await run('finds', 'readonly', (s) => s.getAll())) || []).sort((a, b) => (a.at || 0) - (b.at || 0));
    return { ...((await run('kv', 'readonly', (s) => s.get('state'))) || {}), finds };
  },
  async all() { const { finds, ...state } = await keep.load(); return { kiri: 1, state, finds }; },
};
