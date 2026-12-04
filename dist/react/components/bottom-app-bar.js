/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/bottom-app-bar/md-bottom-app-bar.js";
import { createComponent } from "../create-component.js";
const MdBottomAppBar = createComponent({
  tagName: "md-bottom-app-bar",
  displayName: "MdBottomAppBar",
  props: { fabPosition: "fab-position", fixed: "fixed", hide: "hide", hideOnScroll: "hide-on-scroll", scrollTarget: "scroll-target" },
  attrs: [],
  events: {}
});
export {
  MdBottomAppBar
};
