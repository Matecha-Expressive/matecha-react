/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/avatar/md-avatar.js";
import { createComponent } from "../create-component.js";
const MdAvatar = createComponent({
  tagName: "md-avatar",
  displayName: "MdAvatar",
  props: { alt: "alt", src: "src", tone: "tone" },
  attrs: [],
  events: {}
});
export {
  MdAvatar
};
