/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/card/md-card.js";
import { createComponent } from "../create-component.js";
const MdCard = createComponent({
  tagName: "md-card",
  displayName: "MdCard",
  props: { disabled: "disabled", href: "href", interactive: "interactive", swipeOpen: "swipe-open", tapToggle: "tap-toggle", variant: "variant" },
  attrs: [],
  events: {}
});
export {
  MdCard
};
