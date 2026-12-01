/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/swipe/md-swipe.js";
import { createComponent } from "../create-component.js";
const MdSwipeAction = createComponent({
  tagName: "md-swipe-action",
  displayName: "MdSwipeAction",
  props: { disabled: "disabled", label: "label", variant: "variant" },
  attrs: [],
  events: {}
});
const MdSwipeItem = createComponent({
  tagName: "md-swipe-item",
  displayName: "MdSwipeItem",
  props: { noTapToggle: "no-tap-toggle", open: "open" },
  attrs: ["variant"],
  events: {}
});
export {
  MdSwipeAction,
  MdSwipeItem
};
