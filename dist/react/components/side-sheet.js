/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/side-sheet/md-side-sheet.js";
import { createComponent } from "../create-component.js";
const MdSideSheet = createComponent({
  tagName: "md-side-sheet",
  displayName: "MdSideSheet",
  props: { back: "back", hasActions: "has-actions", headline: "headline", noClose: "no-close", open: "open", position: "position", quick: "quick", returnValue: "return-value", standard: "standard" },
  attrs: [],
  events: { onBack: "back", onCancel: "cancel", onClose: "close", onClosed: "closed", onOpen: "open", onOpened: "opened" }
});
export {
  MdSideSheet
};
