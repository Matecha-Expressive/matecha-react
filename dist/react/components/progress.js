/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/progress/md-progress.js";
import { createComponent } from "../create-component.js";
const MdLinearProgress = createComponent({
  tagName: "md-linear-progress",
  displayName: "MdLinearProgress",
  props: { buffer: "buffer", fourColor: "four-color", indeterminate: "indeterminate", max: "max", thick: "thick", value: "value", wavy: "wavy" },
  attrs: [],
  events: {}
});
const MdCircularProgress = createComponent({
  tagName: "md-circular-progress",
  displayName: "MdCircularProgress",
  props: { fourColor: "four-color", indeterminate: "indeterminate", max: "max", thick: "thick", value: "value", wavy: "wavy" },
  attrs: [],
  events: {}
});
export {
  MdCircularProgress,
  MdLinearProgress
};
