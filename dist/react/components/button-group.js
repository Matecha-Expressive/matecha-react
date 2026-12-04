/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/button-group/md-button-group.js";
import { createComponent } from "../create-component.js";
const MdButtonGroup = createComponent({
  tagName: "md-button-group",
  displayName: "MdButtonGroup",
  props: { hasOverflow: "has-overflow", noOverflow: "no-overflow", noPressExpand: "no-press-expand", overflowLabel: "overflow-label" },
  attrs: [],
  events: {}
});
const MdVerticalButtonGroup = createComponent({
  tagName: "md-vertical-button-group",
  displayName: "MdVerticalButtonGroup",
  props: { multiple: "multiple", showLabels: "show-labels" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdButtonGroup,
  MdVerticalButtonGroup
};
