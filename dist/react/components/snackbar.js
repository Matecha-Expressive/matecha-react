/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/snackbar/md-snackbar.js";
import { createComponent } from "../create-component.js";
const MdSnackbar = createComponent({
  tagName: "md-snackbar",
  displayName: "MdSnackbar",
  props: { actionLabel: "action-label", closeButton: "close-button", duration: "duration", message: "message", open: "open", quick: "quick" },
  attrs: [],
  events: { onAction: "action", onClosed: "closed", onOpened: "opened" }
});
export {
  MdSnackbar
};
