/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/top-popup/md-top-popup.js";
import { createComponent } from "../create-component.js";
const MdTopPopup = createComponent({
  tagName: "md-top-popup",
  displayName: "MdTopPopup",
  props: { duration: "duration", modal: "modal", noSwipeDismiss: "no-swipe-dismiss", open: "open", quick: "quick", returnValue: "return-value" },
  attrs: ["autofocus"],
  events: { onCancel: "cancel", onClose: "close", onClosed: "closed", onOpen: "open", onOpened: "opened" }
});
export {
  MdTopPopup
};
