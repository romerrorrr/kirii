// Keeps the whole app in the phone so it opens without internet.
const V = 'kiri-2981fd174d', FILES = ["./", "assets/d_mimbre.png", "assets/d_rojas.png", "assets/lilong.webp", "assets/lo_lilong.webp", "assets/lo_mimbre.webp", "assets/lo_rojas.webp", "assets/lo_terraza.webp", "assets/mesa.webp", "assets/mimbre.webp", "assets/porton.webp", "assets/rojas.webp", "assets/st_mimbre.webp", "assets/st_rojas.webp", "assets/st_taza.webp", "assets/taza.webp", "assets/terraza.webp", "assets/v1.png", "assets/v2.png", "assets/v3.png", "assets/v4.png", "assets/v5.png", "assets/v6.png", "assets/v7.png", "fonts/dm-mono-latin-400-normal.woff2", "fonts/dm-mono-latin-500-normal.woff2", "fonts/gelasio-latin-400-italic.woff2", "fonts/gelasio-latin-400-normal.woff2", "fonts/shippori-mincho-kiri.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/kiri.svg", "index.html", "manifest.webmanifest", "src/app.js", "src/camera.js", "src/companions.js", "src/device.js", "src/keep.js", "src/main.js", "src/runtime.js", "src/shell.css", "src/styles.css", "src/template.html", "vendor/preact.mjs"];

self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('kiri-') && n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(V).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || fetch(e.request)));
});
