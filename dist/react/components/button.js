/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/button/md-button.js";
import { createComponent } from "../create-component.js";
const MdElevatedButton = createComponent({
  tagName: "md-elevated-button",
  displayName: "MdElevatedButton",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: ["block"],
  events: { onChange: "change", onInput: "input" }
});
const MdFilledButton = createComponent({
  tagName: "md-filled-button",
  displayName: "MdFilledButton",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: ["block"],
  events: { onChange: "change", onInput: "input" }
});
const MdFilledTonalButton = createComponent({
  tagName: "md-filled-tonal-button",
  displayName: "MdFilledTonalButton",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: ["block"],
  events: { onChange: "change", onInput: "input" }
});
const MdOutlinedButton = createComponent({
  tagName: "md-outlined-button",
  displayName: "MdOutlinedButton",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: ["block"],
  events: { onChange: "change", onInput: "input" }
});
const MdTextButton = createComponent({
  tagName: "md-text-button",
  displayName: "MdTextButton",
  props: { disabled: "disabled", download: "download", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: ["block"],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdElevatedButton,
  MdFilledButton,
  MdFilledTonalButton,
  MdOutlinedButton,
  MdTextButton
};
