/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/fab-toolbar/md-fab-toolbar.js";
import { createComponent } from "../create-component.js";
const MdToolbarFab = createComponent({
  tagName: "md-toolbar-fab",
  displayName: "MdToolbarFab",
  props: { disabled: "disabled", label: "label", vertical: "vertical" },
  attrs: ["expanded", "horizontal", "variant"],
  events: {}
});
const MdFabToolbar = createComponent({
  tagName: "md-fab-toolbar",
  displayName: "MdFabToolbar",
  props: { autoClose: "auto-close", expanded: "expanded", horizontal: "horizontal", variant: "variant" },
  attrs: ["vertical"],
  events: { onExpandedChange: "expanded-change", onToggle: "toggle" }
});
export {
  MdFabToolbar,
  MdToolbarFab
};
