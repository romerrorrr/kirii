import { h, render } from '../vendor/preact.mjs';
import { template } from './runtime.js';
import { App } from './app.js';

// Open any screen directly with a hash: #capture, #dial, #species, #archive, #pets, #walk…
const start = location.hash.slice(1) || 'today', phone = document.getElementById('phone');
const fit = () => { const small = innerWidth < 600, k = small ? Math.min(innerWidth / 390, innerHeight / 844) : 1; phone.style.transform = k === 1 ? '' : `scale(${k})`; };
addEventListener('resize', fit); addEventListener('hashchange', () => location.reload()); fit();
App.view = template(await (await fetch('src/template.html')).text());
render(h(App, { start }), phone);
