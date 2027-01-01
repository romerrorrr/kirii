// Turns template.html into a live screen. {{ name }} reads a value from renderVals(),
// <sc-if value> shows its children when the value is truthy, <sc-for list as> repeats them.
import { h, Component, Fragment } from '../vendor/preact.mjs';

const HOLE = /\{\{\s*([\w.]+)\s*\}\}/, ONLY = /^\s*\{\{\s*([\w.]+)\s*\}\}\s*$/;
const read = (path, scope) => path.split('.').reduce((v, k) => (v == null ? v : v[k]), scope);

function text(raw) {
  if (!HOLE.test(raw)) return () => raw;
  const only = raw.match(ONLY);
  if (only) return (s) => read(only[1], s);
  const parts = raw.split(new RegExp(HOLE.source, 'g'));
  return (s) => parts.map((p, i) => (i % 2 ? read(p, s) ?? '' : p)).join('');
}

function compile(node) {
  if (node.nodeType === 3) return text(node.data);
  if (node.nodeType !== 1) return null;
  const kids = [...node.childNodes].map(compile).filter(Boolean), inner = (s) => kids.map((k) => k(s));
  const tag = node.localName, get = (n) => text(node.getAttribute(n) || '');
  if (tag === 'sc-if') { const on = get('value'); return (s) => (on(s) ? h(Fragment, null, ...inner(s)) : null); }
  if (tag === 'sc-for') { const list = get('list'), as = node.getAttribute('as'); return (s) => h(Fragment, null, ...(list(s) || []).map((item, i) => h(Fragment, { key: i }, ...inner({ ...s, [as]: item })))); }
  const typed = tag === 'textarea' || (tag === 'input' && node.getAttribute('type') !== 'file');
  const props = [...node.attributes].map((a) => [a.name === 'onchange' && typed ? 'oninput' : a.name, text(a.value)]);
  return (s) => { const p = {}; for (const [k, v] of props) p[k] = v(s); return h(tag, p, ...inner(s)); };
}

export function template(html) {
  const t = document.createElement('template'); t.innerHTML = html;
  const all = [...t.content.childNodes].map(compile).filter(Boolean);
  return (vals) => h(Fragment, null, ...all.map((f) => f(vals)));
}

export class DCLogic extends Component {
  render() { return this.constructor.view(this.renderVals()); }
}
