/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/checkbox/md-checkbox.js";
import { createComponent } from "../create-component.js";
const MdCheckbox = createComponent({
  tagName: "md-checkbox",
  displayName: "MdCheckbox",
  props: { checked: "checked", disabled: "disabled", error: "error", indeterminate: "indeterminate", name: "name", required: "required", value: "value" },
  attrs: [],
  events: {}
});
export {
  MdCheckbox
};
