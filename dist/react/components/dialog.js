/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/dialog/md-dialog.js";
import { createComponent } from "../create-component.js";
const MdDialog = createComponent({
  tagName: "md-dialog",
  displayName: "MdDialog",
  props: { fullscreen: "fullscreen", noFocusTrap: "no-focus-trap", open: "open", quick: "quick", returnValue: "return-value", stacked: "stacked", type: "type" },
  attrs: ["autofocus", "block"],
  events: { onCancel: "cancel", onClose: "close", onClosed: "closed", onOpen: "open", onOpened: "opened" }
});
export {
  MdDialog
};
