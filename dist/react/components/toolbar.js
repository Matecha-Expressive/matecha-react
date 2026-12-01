/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/toolbar/md-toolbar.js";
import { createComponent } from "../create-component.js";
const MdToolbar = createComponent({
  tagName: "md-toolbar",
  displayName: "MdToolbar",
  props: { distribute: "distribute", variant: "variant", vertical: "vertical" },
  attrs: [],
  events: {}
});
export {
  MdToolbar
};
