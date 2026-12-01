/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/switch/md-switch.js";
import { createComponent } from "../create-component.js";
const MdSwitch = createComponent({
  tagName: "md-switch",
  displayName: "MdSwitch",
  props: { disabled: "disabled", icons: "icons", name: "name", noIcons: "no-icons", required: "required", selected: "selected", showOnlySelectedIcon: "show-only-selected-icon", value: "value" },
  attrs: [],
  events: {}
});
export {
  MdSwitch
};
