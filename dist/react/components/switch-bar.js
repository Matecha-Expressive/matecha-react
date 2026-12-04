/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/switch-bar/md-switch-bar.js";
import { createComponent } from "../create-component.js";
const MdSwitchBar = createComponent({
  tagName: "md-switch-bar",
  displayName: "MdSwitchBar",
  props: { disabled: "disabled", label: "label", name: "name", required: "required", selected: "selected", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdSwitchBar
};
