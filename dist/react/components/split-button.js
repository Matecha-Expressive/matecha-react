/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/split-button/md-split-button.js";
import { createComponent } from "../create-component.js";
const MdSplitButton = createComponent({
  tagName: "md-split-button",
  displayName: "MdSplitButton",
  props: { arrowLabel: "arrow-label", disabled: "disabled", hasIcon: "has-icon", open: "open", size: "size", variant: "variant" },
  attrs: [],
  events: { onArrowClick: "arrow-click" }
});
export {
  MdSplitButton
};
