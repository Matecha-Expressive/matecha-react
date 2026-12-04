/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/chip/md-chip.js";
import { createComponent } from "../create-component.js";
const MdAssistChip = createComponent({
  tagName: "md-assist-chip",
  displayName: "MdAssistChip",
  props: { alwaysFocusable: "always-focusable", disabled: "disabled", download: "download", elevated: "elevated", hasIcon: "has-icon", href: "href", label: "label", shape: "shape", softDisabled: "soft-disabled", target: "target" },
  attrs: ["avatar", "removable", "remove-only", "selected"],
  events: { onRemove: "remove" }
});
const MdSuggestionChip = createComponent({
  tagName: "md-suggestion-chip",
  displayName: "MdSuggestionChip",
  props: { alwaysFocusable: "always-focusable", disabled: "disabled", download: "download", elevated: "elevated", hasIcon: "has-icon", href: "href", label: "label", shape: "shape", softDisabled: "soft-disabled", target: "target" },
  attrs: ["avatar", "removable", "remove-only", "selected"],
  events: { onRemove: "remove" }
});
const MdFilterChip = createComponent({
  tagName: "md-filter-chip",
  displayName: "MdFilterChip",
  props: { alwaysFocusable: "always-focusable", disabled: "disabled", download: "download", elevated: "elevated", hasIcon: "has-icon", hasSelectedIcon: "has-selected-icon", href: "href", label: "label", removable: "removable", selected: "selected", shape: "shape", softDisabled: "soft-disabled", target: "target" },
  attrs: ["avatar", "remove-only"],
  events: { onChange: "change", onInput: "input", onRemove: "remove" }
});
const MdInputChip = createComponent({
  tagName: "md-input-chip",
  displayName: "MdInputChip",
  props: { alwaysFocusable: "always-focusable", avatar: "avatar", disabled: "disabled", download: "download", elevated: "elevated", hasIcon: "has-icon", href: "href", label: "label", removeOnly: "remove-only", selected: "selected", shape: "shape", softDisabled: "soft-disabled", target: "target" },
  attrs: ["removable"],
  events: { onChange: "change", onInput: "input", onRemove: "remove" }
});
const MdChipSet = createComponent({
  tagName: "md-chip-set",
  displayName: "MdChipSet",
  props: {},
  attrs: ["avatar", "elevated", "removable", "remove-only", "selected", "shape", "soft-disabled"],
  events: {}
});
export {
  MdAssistChip,
  MdChipSet,
  MdFilterChip,
  MdInputChip,
  MdSuggestionChip
};
