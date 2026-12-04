/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/segmented-button/md-segmented-button.js";
import { createComponent } from "../create-component.js";
const MdSegmentedButton = createComponent({
  tagName: "md-segmented-button",
  displayName: "MdSegmentedButton",
  props: { disabled: "disabled", hasIcon: "has-icon", label: "label", outlined: "outlined", pos: "data-pos", selected: "selected", value: "value" },
  attrs: ["variant"],
  events: {}
});
const MdSegmentedButtonSet = createComponent({
  tagName: "md-segmented-button-set",
  displayName: "MdSegmentedButtonSet",
  props: { multiselect: "multiselect", variant: "variant" },
  attrs: ["outlined", "selected"],
  events: { onChange: "change", onSegmentedButtonSetSelection: "segmented-button-set-selection" }
});
const MdOutlinedSegmentedButton = createComponent({
  tagName: "md-outlined-segmented-button",
  displayName: "MdOutlinedSegmentedButton",
  props: { disabled: "disabled", hasIcon: "has-icon", label: "label", outlined: "outlined", pos: "data-pos", selected: "selected", value: "value" },
  attrs: ["variant"],
  events: {}
});
const MdOutlinedSegmentedButtonSet = createComponent({
  tagName: "md-outlined-segmented-button-set",
  displayName: "MdOutlinedSegmentedButtonSet",
  props: { multiselect: "multiselect", variant: "variant" },
  attrs: ["outlined", "selected"],
  events: { onChange: "change", onSegmentedButtonSetSelection: "segmented-button-set-selection" }
});
export {
  MdOutlinedSegmentedButton,
  MdOutlinedSegmentedButtonSet,
  MdSegmentedButton,
  MdSegmentedButtonSet
};
