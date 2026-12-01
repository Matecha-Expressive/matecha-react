/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/divider/md-divider.js";
import { createComponent } from "../create-component.js";
const MdDivider = createComponent({
  tagName: "md-divider",
  displayName: "MdDivider",
  props: { inset: "inset", insetEnd: "inset-end", insetStart: "inset-start" },
  attrs: [],
  events: {}
});
export {
  MdDivider
};
