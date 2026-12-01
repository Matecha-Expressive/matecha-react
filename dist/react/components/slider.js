/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/slider/md-slider.js";
import { createComponent } from "../create-component.js";
const MdSlider = createComponent({
  tagName: "md-slider",
  displayName: "MdSlider",
  props: { ariaLabelEnd: "aria-label-end", ariaLabelStart: "aria-label-start", ariaValueTextEnd: "aria-valuetext-end", ariaValueTextStart: "aria-valuetext-start", centered: "centered", disabled: "disabled", hasIcon: "has-icon", iconPosition: "icon-position", labeled: "labeled", max: "max", min: "min", name: "name", nameEnd: "name-end", nameStart: "name-start", origin: "origin", range: "range", required: "required", size: "size", step: "step", ticks: "ticks", trackHeight: "track-height", value: "value", valueEnd: "value-end", valueLabel: "value-label", valueLabelEnd: "value-label-end", valueLabelStart: "value-label-start", valueStart: "value-start", vertical: "vertical", wavy: "wavy" },
  attrs: [],
  events: { onChange: "change", onInput: "input" }
});
export {
  MdSlider
};
