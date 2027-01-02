import { h, render } from '../vendor/preact.mjs';
import { template } from './runtime.js';
import { keep } from './keep.js';
import { App } from './app.js';

// Any screen opens directly with a hash: #capture, #dial, #species, #archive, #pets
const phone = document.getElementById('phone'), start = location.hash.slice(1) || 'today';
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const touch = matchMedia('(pointer: coarse)').matches, hand = Math.min(screen.width, screen.height) < 600;

// The design is 390 wide. On a phone it fills the width and takes whatever height there is;
// on a bigger screen it is shown whole.
let tall = 844, wide = 0;
const fit = () => {
  const typing = /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '');
  if (typing && innerWidth === wide) return; wide = innerWidth;
  const k = hand ? innerWidth / 390 : Math.min(1, innerHeight / 844); tall = hand ? Math.max(560, innerHeight / k) : 844;
  phone.style.height = tall + 'px'; phone.style.transform = `scale(${k})`; phone.style.left = (innerWidth - 390 * k) / 2 + 'px'; phone.style.top = Math.max(0, (innerHeight - tall * k) / 2) + 'px';
  if (keep.sized) keep.sized(tall);
};
fit(); addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 250)); addEventListener('focusout', () => setTimeout(fit, 250));
addEventListener('hashchange', () => location.reload());

const [html, saved] = await Promise.all([fetch('src/template.html').then((r) => r.text()), keep.load().catch(() => ({}))]);
if (!installed && touch && hand && !location.hash) saved.sheet = 'add';
App.view = template(html);
render(h(App, { start, live: true, h: tall, saved, keep }), phone);
fit();

const mist = document.getElementById('mist'); mist.classList.add('off'); setTimeout(() => mist.remove(), 700);
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {});
// Later, without hurry: the photographs of every city, so that Explore and Today also open without internet
setTimeout(() => import('./pack.js').then((m) => m.bringPhotos(saved.city || 'Hangzhou')).catch(() => {}), 9000);
