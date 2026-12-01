/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/select/md-select.js";
import { createComponent } from "../create-component.js";
const MdSelectOption = createComponent({
  tagName: "md-select-option",
  displayName: "MdSelectOption",
  props: { disabled: "disabled", displayText: "display-text", href: "href", keepOpen: "keep-open", selected: "selected", target: "target", type: "type", typeaheadText: "typeahead-text", value: "value" },
  attrs: [],
  events: { onCloseMenu: "close-menu" }
});
const MdFilledSelect = createComponent({
  tagName: "md-filled-select",
  displayName: "MdFilledSelect",
  props: { clampMenuWidth: "clamp-menu-width", disabled: "disabled", displayText: "display-text", error: "error", errorText: "error-text", hasLeadingIcon: "has-leading-icon", label: "label", menuAlign: "menu-align", menuPositioning: "menu-positioning", name: "name", open: "open", quick: "quick", required: "required", selectedIndex: "selected-index", supportingText: "supporting-text", typeaheadDelay: "typeahead-delay", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
const MdOutlinedSelect = createComponent({
  tagName: "md-outlined-select",
  displayName: "MdOutlinedSelect",
  props: { clampMenuWidth: "clamp-menu-width", disabled: "disabled", displayText: "display-text", error: "error", errorText: "error-text", hasLeadingIcon: "has-leading-icon", label: "label", menuAlign: "menu-align", menuPositioning: "menu-positioning", name: "name", open: "open", quick: "quick", required: "required", selectedIndex: "selected-index", supportingText: "supporting-text", typeaheadDelay: "typeahead-delay", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdFilledSelect,
  MdOutlinedSelect,
  MdSelectOption
};
