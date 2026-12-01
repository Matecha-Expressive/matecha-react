/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import * as React from "react";
const useIsoLayoutEffect = typeof document === "undefined" ? React.useEffect : React.useLayoutEffect;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const isPrimitive = (v) => v == null || typeof v !== "object" && typeof v !== "function";
function createComponent(o) {
  const propMap = o.props;
  const managedSet = /* @__PURE__ */ new Set([...Object.keys(propMap), ...o.attrs]), eventProps = Object.keys(o.events);
  const Component = React.forwardRef((props, forwardedRef) => {
    const el = React.useRef(null);
    const prevProps = React.useRef({});
    const defaults = React.useRef({});
    const handlers = React.useRef({});
    const p = props;
    const rest = {}, propVals = {};
    for (const k in p) {
      const v = p[k];
      if (k === "children" || has(o.events, k)) continue;
      if (k === "className") {
        if (v) rest.class = v;
        continue;
      }
      if (managedSet.has(k)) {
        const attr = has(propMap, k) ? propMap[k] : k;
        if (attr && isPrimitive(v)) {
          if (v === true) rest[attr.toUpperCase()] = "";
          else if (v !== false && v != null) rest[attr.toUpperCase()] = String(v);
        } else propVals[k] = v;
        continue;
      }
      if (typeof v === "boolean" && !/^(aria|data)-/.test(k)) {
        if (v) rest[k] = "";
        continue;
      }
      rest[k] = v;
    }
    useIsoLayoutEffect(() => {
      const node = el.current;
      if (!node) return;
      for (const k of /* @__PURE__ */ new Set([...Object.keys(prevProps.current), ...Object.keys(propVals)])) {
        const next = propVals[k];
        if (Object.is(next, prevProps.current[k])) continue;
        if (!(k in defaults.current)) defaults.current[k] = node[k];
        node[k] = next === void 0 ? defaults.current[k] : next;
        if (next === void 0) delete prevProps.current[k];
        else prevProps.current[k] = next;
      }
    });
    useIsoLayoutEffect(() => {
      for (const k of eventProps) handlers.current[k] = p[k];
    });
    useIsoLayoutEffect(() => {
      const node = el.current;
      if (!node) return;
      const off = eventProps.map((k) => {
        const fn = (e) => handlers.current[k]?.(e);
        node.addEventListener(o.events[k], fn);
        return () => node.removeEventListener(o.events[k], fn);
      });
      return () => off.forEach((f) => f());
    }, []);
    const setRef = React.useCallback((node) => {
      el.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    }, [forwardedRef]);
    return React.createElement(o.tagName, { ...rest, ref: setRef }, p.children);
  });
  Component.displayName = o.displayName;
  return Component;
}
export {
  createComponent
};
