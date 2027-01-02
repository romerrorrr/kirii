// Brings the photographs to the phone a few at a time, the city you are in first. Each one is asked for only once.
import { PHOTOS } from './photos.js';
import { photoFile } from './tiles.js';
import { ALL_PLACES } from './explore.js';

export async function bringPhotos(city) {
  if (typeof caches === 'undefined' || (navigator.connection && navigator.connection.saveData)) return 0;
  const box = await caches.open('kiri-photos-1'), have = new Set((await box.keys()).map((r) => r.url)), here = new Set(ALL_PLACES.filter((p) => p.city === city).map((p) => p.id));
  const want = Object.keys(PHOTOS).map((id) => ({ id, url: new URL(photoFile(id), document.baseURI).href })).filter((x) => !have.has(x.url)).sort((a, b) => (here.has(b.id) ? 1 : 0) - (here.has(a.id) ? 1 : 0)); let n = 0;
  const one = async () => { while (want.length) { const { url } = want.shift(); try { const r = await fetch(url); if (r.ok) { await box.put(url, r); n++; } } catch (e) { return; } await new Promise((go) => setTimeout(go, 60)); } };
  await Promise.all([one(), one(), one()]); return n;
}
