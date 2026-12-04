/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/toggle-button/md-toggle-button.js";
import { createComponent } from "../create-component.js";
const MdToggleButton = createComponent({
  tagName: "md-toggle-button",
  displayName: "MdToggleButton",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value", variant: "variant" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdToggleButton
};
