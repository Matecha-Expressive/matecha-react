/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/fab/md-fab.js";
import { createComponent } from "../create-component.js";
const MdFab = createComponent({
  tagName: "md-fab",
  displayName: "MdFab",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", label: "label", lowered: "lowered", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value", variant: "variant" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
const MdBrandedFab = createComponent({
  tagName: "md-branded-fab",
  displayName: "MdBrandedFab",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", label: "label", lowered: "lowered", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value", variant: "variant" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdBrandedFab,
  MdFab
};
