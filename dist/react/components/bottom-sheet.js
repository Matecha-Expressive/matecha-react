/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/bottom-sheet/md-bottom-sheet.js";
import { createComponent } from "../create-component.js";
const MdBottomSheet = createComponent({
  tagName: "md-bottom-sheet",
  displayName: "MdBottomSheet",
  props: { expanded: "expanded", noDragHandle: "no-drag-handle", open: "open", quick: "quick", returnValue: "return-value", standard: "standard" },
  attrs: [],
  events: { onCancel: "cancel", onClose: "close", onClosed: "closed", onOpen: "open", onOpened: "opened" }
});
export {
  MdBottomSheet
};
