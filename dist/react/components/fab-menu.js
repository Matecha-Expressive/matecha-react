/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/fab-menu/md-fab-menu.js";
import { createComponent } from "../create-component.js";
const MdFabMenuItem = createComponent({
  tagName: "md-fab-menu-item",
  displayName: "MdFabMenuItem",
  props: { disabled: "disabled", hasIcon: "has-icon", href: "href", label: "label" },
  attrs: [],
  events: {}
});
const MdFabMenu = createComponent({
  tagName: "md-fab-menu",
  displayName: "MdFabMenu",
  props: { label: "label", open: "open" },
  attrs: [],
  events: {}
});
export {
  MdFabMenu,
  MdFabMenuItem
};
