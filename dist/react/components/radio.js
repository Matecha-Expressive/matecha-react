/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/radio/md-radio.js";
import { createComponent } from "../create-component.js";
const MdRadio = createComponent({
  tagName: "md-radio",
  displayName: "MdRadio",
  props: { checked: "checked", disabled: "disabled", name: "name", required: "required", value: "value" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdRadio
};
