// Species is an index of the labels on the things you have actually kept.
// No extra database is needed: old finds and exported backups already contain their labels.
export const FAMILIES = [
  ['Chairs', 'chair', 'chair', null],
  ['Tables', 'table', 'cup', null],
  ['Doorways', 'doorway', 'door', null],
  ['Windows', 'window', 'window', null],
  ['Cups', 'cup', 'cup', null],
  ['Stairs', 'staircase', 'stairs', 'r2_i08b.webp'],
  ['Signs', 'sign', 'letter', 'r2_i01b.webp'],
  ['Lights', 'light', 'lamp', 'r2_i18b.webp'],
  ['Shadows', 'shadow', 'shade', 'r2_i04e.webp'],
  ['Reflections', 'reflection', 'mirror', 'r2_i19b.webp'],
  ['Plants', 'plant', 'leaf', 'r2_i32e.webp'],
  ['Textures', 'texture', 'glass', 'r2_i31b.webp'],
  ['Street objects', 'street object', 'road', 'r2_i15d.webp'],
  ['Patterns', 'pattern', 'thread', 'r2_i11b.webp'],
  ['Found faces', 'found face', 'mirror', 'r2_i02c.webp']
];
export const INITIAL_FAMILIES = FAMILIES.map(([name]) => name);
export const cleanFamily = (name) => typeof name === 'string' ? name.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim() : '';
export const familyKey = (name) => cleanFamily(name).toLowerCase();
export const familyName = (name, names) => names.find((n) => familyKey(n) === familyKey(name));
export const labelsOf = (find) => Array.isArray(find?.tags) ? find.tags.map((t) => cleanFamily(typeof t === 'string' ? t : t?.n)).filter(Boolean) : [];

export function speciesIndex(finds, sampleIndex = {}) {
  const index = Object.create(null), canon = new Map();
  for (const name of INITIAL_FAMILIES) { index[name] = (sampleIndex[name] || []).slice(); canon.set(familyKey(name), name); }
  for (const f of finds) {
    if (!f?.id || !f.img || !['photo','frame',undefined].includes(f.kind)) continue;
    for (const label of labelsOf(f)) {
      const key = familyKey(label), name = canon.get(key) || label;
      if (!canon.has(key)) { canon.set(key, name); index[name] = []; }
      if (!index[name].includes(f.id)) index[name].push(f.id);
    }
  }
  return index;
}

export function drawerBox(i) {
  if (i === 0) return [24, 177, 342, 206];
  const j = i - 1;
  return [24 + (j % 2) * 171.5, 384 + Math.floor(j / 2) * 188, 170.5, 187];
}
export const drawerBottom = (count) => {
  const b = drawerBox(Math.max(0,count - 1));
  return b[1] + b[3];
};
export const familySubject = (name) => FAMILIES.find(([n]) => familyKey(n) === familyKey(name));
