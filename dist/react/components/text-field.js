/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/text-field/md-text-field.js";
import { createComponent } from "../create-component.js";
const MdFilledTextField = createComponent({
  tagName: "md-filled-text-field",
  displayName: "MdFilledTextField",
  props: { autocomplete: "autocomplete", cols: "cols", disabled: "disabled", error: "error", errorText: "error-text", hasLeadingIcon: "has-leading-icon", hasTrailingIcon: "has-trailing-icon", inputMode: "inputmode", label: "label", max: "max", maxLength: "maxlength", min: "min", minLength: "minlength", multiple: "multiple", name: "name", noSpinner: "no-spinner", pattern: "pattern", placeholder: "placeholder", prefixText: "prefix-text", readOnly: "readonly", required: "required", rows: "rows", selectionDirection: null, selectionEnd: null, selectionStart: null, step: "step", suffixText: "suffix-text", supportingText: "supporting-text", textDirection: "text-direction", type: "type", value: "value", valueAsDate: null, valueAsNumber: null },
  attrs: ["resizable"],
  events: {}
});
const MdOutlinedTextField = createComponent({
  tagName: "md-outlined-text-field",
  displayName: "MdOutlinedTextField",
  props: { autocomplete: "autocomplete", cols: "cols", disabled: "disabled", error: "error", errorText: "error-text", hasLeadingIcon: "has-leading-icon", hasTrailingIcon: "has-trailing-icon", inputMode: "inputmode", label: "label", max: "max", maxLength: "maxlength", min: "min", minLength: "minlength", multiple: "multiple", name: "name", noSpinner: "no-spinner", pattern: "pattern", placeholder: "placeholder", prefixText: "prefix-text", readOnly: "readonly", required: "required", rows: "rows", selectionDirection: null, selectionEnd: null, selectionStart: null, step: "step", suffixText: "suffix-text", supportingText: "supporting-text", textDirection: "text-direction", type: "type", value: "value", valueAsDate: null, valueAsNumber: null },
  attrs: ["resizable"],
  events: {}
});
export {
  MdFilledTextField,
  MdOutlinedTextField
};
