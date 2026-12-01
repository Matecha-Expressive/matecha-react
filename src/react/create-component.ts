/**
 * createComponent — wraps a matecha custom element as a React component (React 18 / 19, no extra dependency).
 *
 *  - props that exist on the element are written as *attributes*, exactly like HTML would (so [attr] CSS selectors and
 *    attributeChangedCallback behave identically); objects / functions / attribute-less props go to the DOM property
 *  - `on<Event>` props are bound to the element's real DOM events (`onChange` → "change", `onClosed` → "closed" …)
 *  - everything else (className, style, id, slot, aria-*, data-*, children, ref …) is passed through unchanged
 * The rendered DOM is the same custom element as in plain HTML, so look and animation are identical.
 */
import * as React from 'react';

export type Props<E, K extends keyof E> = Partial<Pick<E, K>>;
export type EventHandlers<Ev extends Record<string, string>> = { [P in keyof Ev]?: (event: Event) => void };
/** CSS-driven attributes that are not declared props (e.g. `block` on buttons) */
export type ExtraAttrs<X extends string> = { [A in X]?: boolean | string | number };
export type ComponentProps<E extends HTMLElement, K extends keyof E, Ev extends Record<string, string>, X extends string = never> =
  Props<E, K> & ExtraAttrs<X> & EventHandlers<Ev> & Omit<React.HTMLAttributes<E>, K | X | keyof Ev> & { children?: React.ReactNode; className?: string };

export interface CreateOptions<K extends string, Ev extends Record<string, string>, X extends string = never> {
  /** custom element tag name, e.g. "md-filled-button" */
  tagName: string;
  displayName: string;
  /** element props → the attribute that carries them (null: property only) */
  props: Record<K, string | null>;
  /** attribute-only names (read by the element's CSS) that are passed through as attributes */
  attrs: readonly X[];
  /** React prop name → DOM event name, e.g. { onChange: "change" } */
  events: Ev;
}

const useIsoLayoutEffect = typeof document === 'undefined' ? React.useEffect : React.useLayoutEffect;
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

const isPrimitive = (v: unknown) => v == null || (typeof v !== 'object' && typeof v !== 'function');

export function createComponent<E extends HTMLElement, K extends keyof E = never, Ev extends Record<string, string> = {}, X extends string = never>(o: CreateOptions<K & string, Ev, X>) {
  const propMap = o.props as Record<string, string | null>;
  const managedSet = new Set<string>([...Object.keys(propMap), ...o.attrs]), eventProps = Object.keys(o.events);

  const Component = React.forwardRef<E, ComponentProps<E, K, Ev, X>>((props, forwardedRef) => {
    const el = React.useRef<E | null>(null);
    const prevProps = React.useRef<Record<string, unknown>>({});
    const defaults = React.useRef<Record<string, unknown>>({});
    const handlers = React.useRef<Record<string, ((e: Event) => void) | undefined>>({});
    const p = props as Record<string, any>;

    // Build what React puts on the element. Primitive element props are written as ATTRIBUTES, exactly like HTML (true → "",
    // false/null/undefined → absent, otherwise String(v)), in the user's prop order and *before* the element is connected, so
    // components initialise as they do when parsed from markup. Names are upper-cased so React 19 does not take its
    // `key in element → property` path (setAttribute() lower-cases the name again). Objects / functions → DOM property.
    const rest: Record<string, unknown> = {}, propVals: Record<string, unknown> = {};
    for (const k in p) {
      const v = p[k];
      if (k === 'children' || has(o.events, k)) continue;
      if (k === 'className') { if (v) rest.class = v; continue; }     // React 18 does not map className on custom elements
      if (managedSet.has(k)) {
        const attr = has(propMap, k) ? propMap[k] : k;
        if (attr && isPrimitive(v)) { if (v === true) rest[attr.toUpperCase()] = ''; else if (v !== false && v != null) rest[attr.toUpperCase()] = String(v); }
        else propVals[k] = v;
        continue;
      }
      if (typeof v === 'boolean' && !/^(aria|data)-/.test(k)) { if (v) rest[k] = ''; continue; }   // same result on React 18 and 19
      rest[k] = v;
    }

    // 1. non-primitive values and attribute-less props → DOM properties (removing one restores the element's own default)
    useIsoLayoutEffect(() => {
      const node = el.current as any; if (!node) return;
      for (const k of new Set([...Object.keys(prevProps.current), ...Object.keys(propVals)])) {
        const next = propVals[k];
        if (Object.is(next, prevProps.current[k])) continue;
        if (!(k in defaults.current)) defaults.current[k] = node[k];
        node[k] = next === undefined ? defaults.current[k] : next;
        if (next === undefined) delete prevProps.current[k]; else prevProps.current[k] = next;
      }
    });

    // 2. events: one native listener per event for the element's lifetime, always calling the latest handler
    useIsoLayoutEffect(() => { for (const k of eventProps) handlers.current[k] = p[k]; });
    useIsoLayoutEffect(() => {
      const node = el.current; if (!node) return;
      const off = eventProps.map(k => { const fn = (e: Event) => handlers.current[k]?.(e); node.addEventListener((o.events as any)[k], fn); return () => node.removeEventListener((o.events as any)[k], fn); });
      return () => off.forEach(f => f());
    }, []);

    const setRef = React.useCallback((node: E | null) => {
      el.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node); else if (forwardedRef) forwardedRef.current = node;
    }, [forwardedRef]);

    return React.createElement(o.tagName, { ...rest, ref: setRef }, p.children);
  });
  Component.displayName = o.displayName;
  return Component;
}
