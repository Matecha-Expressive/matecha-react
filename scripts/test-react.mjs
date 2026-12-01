#!/usr/bin/env node
/**
 * Visual-parity test for the React wrappers   (npm run test:react — needs react, react-dom, playwright, esbuild)
 * Every demo in index.html is rendered (a) as plain HTML and (b) as a React tree built from the wrappers, in separate
 * pages. Shadow DOM structure and screenshots are compared. Demos that animate continuously differ between *any* two
 * renders, so a plain-HTML/plain-HTML control run is used to tell that noise apart from real differences.
 */
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { ROOT, page as catalogue, tagClass, chain, kebab, HAS_INDEX } from './lib/analyze.mjs';

if (!HAS_INDEX) { console.error('index.html is required (it provides the demos).'); process.exit(2); }
if (!fs.existsSync(path.join(ROOT, 'dist/react/index.js'))) { console.error('dist/react missing — run "npm run build" first.'); process.exit(2); }
const CACHE = path.join(ROOT, 'test/react/.cache'); fs.mkdirSync(CACHE, { recursive: true });
const demos = Object.values(catalogue).filter(p => p.group !== 'Guides').flatMap(p => p.demos.map((d, i) => ({ page: p.id, i, html: d[1] })));
const types = {};
for (const [tag, cls] of tagClass) { const m = {}; chain(cls).forEach(c => c.props.forEach(p => { m[p.attr || kebab(p.name)] = { field: p.name, type: (p.type || 'String').toLowerCase() }; })); types[tag] = m; }
fs.writeFileSync(path.join(CACHE, 'types.json'), JSON.stringify(types));
await build({ entryPoints: [path.join(ROOT, 'test/react/entry.mjs')], bundle: true, format: 'iife', outfile: path.join(CACHE, 'bundle.js'), define: { 'process.env.NODE_ENV': '"production"' }, loader: { '.json': 'json' }, logLevel: 'warning' });

let chromium; try { ({ chromium } = await import('playwright')); } catch { console.error('playwright not installed'); process.exit(2); }
const browser = await chromium.launch(), issues = [];
const mk = async tag => {
  const ctx = await browser.newContext({ viewport: { width: 900, height: 700 } }), pg = await ctx.newPage();
  pg.on('pageerror', e => issues.push(`${tag}: ${e.message.slice(0, 160)}`)); pg.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/ERR_|Failed to load resource/.test(m.text())) issues.push(`${tag}: ${m.text().slice(0, 160)}`); });
  await pg.route(/^https?:/, r => r.abort());
  await pg.setContent('<!doctype html><body style="margin:0;background:#fff"><div id="c" style="padding:8px;width:860px"></div></body>');
  await pg.addScriptTag({ path: path.join(CACHE, 'bundle.js') });
  await pg.evaluate(() => {
    window.__ser = (n, top) => { if (n.nodeType === 3) return n.textContent.trim(); if (n.nodeType !== 1) return ''; let s = '<' + n.localName + (top ? '' : [...n.attributes].filter(a => !/^on/.test(a.name)).map(a => ' ' + a.name + '=' + a.value.replace(/\s*:\s*/g, ':').replace(/;\s*/g, ';').replace(/;$/, '').replace(/\b0px\b/g, '0')).sort().join('')) + '>'; if (n.shadowRoot) s += '#sr{' + [...n.shadowRoot.childNodes].map(c => window.__ser(c)).join('') + '}'; return s + [...n.childNodes].map(c => window.__ser(c)).join('') + '</>'; };
    window.__root = window.__rt.createRoot(document.getElementById('c'));
  });
  return pg;
};
const [H1, H2, R] = [await mk('html'), await mk('html-control'), await mk('react')];
const clip = { x: 0, y: 0, width: 880, height: 640 };
const noise = new Set(), real = [];
for (const d of demos) {
  const id = `${d.page}#${d.i}`;
  await H1.evaluate(h => { document.getElementById('c').innerHTML = h; }, d.html); await H2.evaluate(h => { document.getElementById('c').innerHTML = h; }, d.html);
  await R.evaluate(h => window.__root.render(window.__rt.convertHTML(h)), d.html);
  await Promise.all([H1, H2, R].map(p => p.waitForTimeout(140)));
  const dom = p => p.evaluate(() => window.__ser(document.getElementById('c'), true)), shot = p => p.screenshot({ clip, animations: 'disabled' });
  const [a, b, c] = [await dom(H1), await dom(H2), await dom(R)], [sa, sb, sc] = [await shot(H1), await shot(H2), await shot(R)];
  const strip = t => t.replace(/-?\d+(\.\d+)?/g, '#').replace(/(?:\s?[ML] # #)+/g, ' P');   // numbers and wave-path length vary with animation phase
  if (!sa.equals(sb) || a !== b) { noise.add(id); if (strip(a) !== strip(c)) real.push(`${id} (DOM structure, animated)`); continue; }   // not stable even HTML vs HTML (time-based animation): compare structure only
  if (!sa.equals(sc)) real.push(`${id} (pixels)`); else if (a !== c) real.push(`${id} (DOM)`);
}
await browser.close();
console.log(`demos: ${demos.length}   identical: ${demos.length - noise.size - real.length}   animated (pixels vary even HTML vs HTML; structure compared): ${noise.size}   React ≠ HTML: ${real.length}`);
if (noise.size) console.log('animated:', [...noise].join(' '));
if (real.length) console.log('DIFFERENT:', real.join(' '));
if (issues.length) console.log('console issues:', [...new Set(issues)].slice(0, 5));
process.exit(real.length || issues.length ? 1 : 0);
