# matecha (TypeScript + React)

Material 3 Expressive web components — API-compatible with `@material/web` 2.5.0. Dependency-free at runtime.
Written in TypeScript; the shipped JavaScript renders and animates exactly like the original single-file build.
Includes **React wrappers** for every element (`matecha/react`) that render the same custom elements — see below.

## Use

```html
<!-- everything: single file -->
<script type="module" src="./matecha-3.9.0-all.js"></script>

<!-- or only what you need (each module imports its own dependencies) -->
<script type="module" src="./dist/components/button/md-button.js"></script>
<script type="module" src="./dist/components/switch/md-switch.js"></script>
```

```ts
import { MdSlider, MateCha } from 'matecha';                 // dist/all.js + dist/all.d.ts
import 'matecha/components/button/md-button.js';             // one component

const b = document.createElement('md-filled-button');         // typed: MdFilledButton
b.size = 'xl'; b.disabled = true;
MateCha.setSeed('#65558F', 'expressive');
```

### React

```tsx
import { MdFilledButton, MdSwitch } from 'matecha/react';          // or 'matecha/react/button.js' per family

<MdSwitch selected={on} onChange={e => setOn((e.target as any).selected)} />
<MdFilledButton disabled={!on} className="cta" block>Send</MdFilledButton>
```

Props become attributes exactly like HTML (so the UI is identical), `on<Event>` props bind the real DOM events. Details: [src/react/README.md](src/react/README.md).

Every `static props` entry is a typed property (`boolean` / `number` / `string`), and every tag is registered in
`HTMLElementTagNameMap`. `MateCha.toast()` needs `md-snackbar` — import it too when you don't use `all`.

## Layout

```
index.html                       demo + catalogue (source of examples / screenshots)
src/                             TypeScript sources
  core/   mate-element.ts · tokens.ts · utils.ts · form-control.ts · picker-base.ts
  components/<name>/md-<name>.ts · README.md · preview.png
  react/                         generated React wrappers (components/<name>.ts, index.ts) + create-component.ts
  all.ts                         imports every component, re-exports classes, fills window.MateChaComponents
dist/                            generated: same layout as src/, .js (ES modules) + .d.ts
matecha-<ver>-all.js / .min.js   generated: single-file bundle
custom-elements.json · llms.txt · llms-full.txt   generated
scripts/  build.mjs · build-react.mjs · build-docs.mjs · build-meta.mjs · test-react.mjs · lib/analyze.mjs
test/react/entry.mjs             harness used by test-react.mjs
```

## Commands

```sh
npm i && npx playwright install chromium   # once
npm run typecheck    # tsc --noEmit
npm run react        # regenerate the React wrappers (also part of build)
npm run test:react   # renders every index.html demo as HTML and as React, compares shadow DOM + pixels
npm run build        # dist/ (esbuild, 1:1 per file) + d.ts (tsc) + bundle + min
npm run docs         # component READMEs + preview.png (docs:text = no screenshots, docs:dark)
npm run meta         # custom-elements.json + llms.txt + llms-full.txt
npm run all          # all of the above
```

## Typing notes

`strict` is on, with `noImplicitAny` and `strictNullChecks` off: the components were ported from untyped JavaScript
without changing a single behaviour, so internals use `any` where a precise type would not add safety (~380 `declare`
members, ~90 `as any` casts). The public surface (props, element classes, tag map, `MateCha`) is typed. Tightening
`noImplicitAny` / `strictNullChecks` can be done file by file. `declare` fields emit no JavaScript — a normal class
field would shadow the reactive accessors that `MateElement` defines on the prototype.

## Notes on React

`react` is an optional peer dependency (`>=18`; types from `@types/react`). `import 'matecha'` / the bundle never load React.

## Adding a component

1. `src/components/<name>/md-<name>.ts` — `import { MateElement, css, defineElement } from '../../core/mate-element.js'` (keep the `.js` suffix).
2. `static props: Record<string, any> = {…}`, `declare <prop>: <type>;` for each prop, `defineElement('md-<name>', MdName)`, `export { MdName }`.
3. Add the import / export to `src/all.ts` and the tag to its registry; add `declare global { interface HTMLElementTagNameMap {…} }`.
4. Add a demo page to `index.html`, then `npm run all` (regenerates the React wrapper too).
