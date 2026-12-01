/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/tooltip/md-tooltip.js";
import { createComponent } from "../create-component.js";
const MdTooltip = createComponent({
  tagName: "md-tooltip",
  displayName: "MdTooltip",
  props: { anchorElement: null, delay: "delay", for: "for", heading: "heading", open: "open", placement: "placement", trigger: "trigger", variant: "variant" },
  attrs: [],
  events: {}
});
export {
  MdTooltip
};
