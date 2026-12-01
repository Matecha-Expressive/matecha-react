// Test harness (bundled by scripts/test-react.mjs): converts the catalogue's demo HTML into a React element tree built from the wrappers.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import * as W from '../../dist/react/index.js';
import types from './.cache/types.json';
const kebab = s => s.replace(/[A-Z]/g, (m, i) => (i ? '-' : '') + m.toLowerCase());
const comps = {}; for (const [k, v] of Object.entries(W)) if (/^Md[A-Z]/.test(k)) comps[kebab(k)] = v;
const SVGMAP = { viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio' };
const styleObj = s => Object.fromEntries(s.split(';').map(x => x.trim()).filter(Boolean).map(x => { const i = x.indexOf(':'); const k = x.slice(0, i).trim(); return [k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()), x.slice(i + 1).trim()]; }));
let key = 0;
function conv(node) {
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType !== 1) return null;
  const tag = node.localName, props = { key: key++ }, md = comps[tag], t = types[tag] || {};
  for (const a of node.attributes) {
    const n = a.name, v = a.value;
    if (n.startsWith('on')) continue;
    if (md && t[n]) { const ty = t[n].type; props[t[n].field] = ty === 'boolean' ? v !== 'false' : ty === 'number' ? Number(v) : v; continue; }
    if (n === 'class') props.className = v; else if (n === 'style') props.style = styleObj(v); else props[SVGMAP[n] || n] = v === '' && !/^(aria|data)-|^(id|slot|alt|title|label|href|src)$/.test(n) ? true : v;
  }
  const kids = [...node.childNodes].map(conv);
  return React.createElement(md || tag, props, ...kids);
}
window.__rt = { React, createRoot, comps, convertHTML(html) { const tpl = document.createElement('template'); tpl.innerHTML = html; return React.createElement(React.Fragment, null, ...[...tpl.content.childNodes].map(conv)); } };
