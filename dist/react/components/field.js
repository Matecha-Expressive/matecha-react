/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/field/md-field.js";
import { createComponent } from "../create-component.js";
const MdFilledField = createComponent({
  tagName: "md-filled-field",
  displayName: "MdFilledField",
  props: { count: "count", disabled: "disabled", error: "error", errorText: "error-text", focused: "focused", hasEnd: "has-end", hasStart: "has-start", label: "label", max: "max", populated: "populated", required: "required", resizable: "resizable", supportingText: "supporting-text" },
  attrs: [],
  events: {}
});
const MdOutlinedField = createComponent({
  tagName: "md-outlined-field",
  displayName: "MdOutlinedField",
  props: { count: "count", disabled: "disabled", error: "error", errorText: "error-text", focused: "focused", hasEnd: "has-end", hasStart: "has-start", label: "label", max: "max", populated: "populated", required: "required", resizable: "resizable", supportingText: "supporting-text" },
  attrs: [],
  events: {}
});
export {
  MdFilledField,
  MdOutlinedField
};
