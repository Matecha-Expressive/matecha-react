/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/icon-button/md-icon-button.js";
import { createComponent } from "../create-component.js";
const MdIconButton = createComponent({
  tagName: "md-icon-button",
  displayName: "MdIconButton",
  props: { ariaLabelSelected: "aria-label-selected", disabled: "disabled", download: "download", flipIconInRtl: "flip-icon-in-rtl", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
const MdFilledIconButton = createComponent({
  tagName: "md-filled-icon-button",
  displayName: "MdFilledIconButton",
  props: { ariaLabelSelected: "aria-label-selected", disabled: "disabled", download: "download", flipIconInRtl: "flip-icon-in-rtl", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
const MdFilledTonalIconButton = createComponent({
  tagName: "md-filled-tonal-icon-button",
  displayName: "MdFilledTonalIconButton",
  props: { ariaLabelSelected: "aria-label-selected", disabled: "disabled", download: "download", flipIconInRtl: "flip-icon-in-rtl", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
const MdOutlinedIconButton = createComponent({
  tagName: "md-outlined-icon-button",
  displayName: "MdOutlinedIconButton",
  props: { ariaLabelSelected: "aria-label-selected", disabled: "disabled", download: "download", flipIconInRtl: "flip-icon-in-rtl", hasIcon: "has-icon", href: "href", name: "name", selected: "selected", shape: "shape", size: "size", softDisabled: "soft-disabled", target: "target", toggle: "toggle", trailingIcon: "trailing-icon", type: "type", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdFilledIconButton,
  MdFilledTonalIconButton,
  MdIconButton,
  MdOutlinedIconButton
};
