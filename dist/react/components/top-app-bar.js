/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/top-app-bar/md-top-app-bar.js";
import { createComponent } from "../create-component.js";
const MdTopAppBar = createComponent({
  tagName: "md-top-app-bar",
  displayName: "MdTopAppBar",
  props: { back: "back", backLabel: "back-label", centered: "centered", circleLeading: "circle-leading", headline: "headline", scrollTarget: "scroll-target", scrolled: "scrolled", searchPlaceholder: "search-placeholder", sticky: "sticky", subtitle: "subtitle", type: "type" },
  attrs: [],
  events: { onBack: "back" }
});
export {
  MdTopAppBar
};
