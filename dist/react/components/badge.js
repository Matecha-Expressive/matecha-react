/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/badge/md-badge.js";
import { createComponent } from "../create-component.js";
const MdBadge = createComponent({
  tagName: "md-badge",
  displayName: "MdBadge",
  props: { floating: "floating", value: "value" },
  attrs: [],
  events: {}
});
export {
  MdBadge
};
