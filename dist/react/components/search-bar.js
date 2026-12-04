/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/search-bar/md-search-bar.js";
import { createComponent } from "../create-component.js";
const MdSearchBar = createComponent({
  tagName: "md-search-bar",
  displayName: "MdSearchBar",
  props: { alignment: "alignment", barHeight: "bar-height", clearable: "clearable", disabled: "disabled", hasActions: "has-actions", hasLeadingIcon: "has-leading-icon", hasNavigationIcon: "has-navigation-icon", hasTrailingIcon: "has-trailing-icon", label: "label", name: "name", placeholder: "placeholder", size: "size", value: "value" },
  attrs: [],
  events: { onClear: "clear", onInput: "input", onSearch: "search" }
});
export {
  MdSearchBar
};
