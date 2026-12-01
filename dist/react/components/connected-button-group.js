/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/connected-button-group/md-connected-button-group.js";
import { createComponent } from "../create-component.js";
const MdConnectedButton = createComponent({
  tagName: "md-connected-button",
  displayName: "MdConnectedButton",
  props: { disabled: "disabled", hasIcon: "has-icon", label: "label", pos: "data-pos", selected: "selected", value: "value" },
  attrs: ["show-label"],
  events: {}
});
const MdConnectedButtonGroup = createComponent({
  tagName: "md-connected-button-group",
  displayName: "MdConnectedButtonGroup",
  props: { multiple: "multiple", showLabels: "show-labels" },
  attrs: ["selected", "show-label"],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdConnectedButton,
  MdConnectedButtonGroup
};
