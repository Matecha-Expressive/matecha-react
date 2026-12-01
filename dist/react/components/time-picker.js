/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/time-picker/md-time-picker.js";
import { createComponent } from "../create-component.js";
const MdTimePicker = createComponent({
  tagName: "md-time-picker",
  displayName: "MdTimePicker",
  props: { cancelLabel: "cancel-label", format: "format", inline: "inline", locale: "locale", mode: "mode", okLabel: "ok-label", open: "open", quick: "quick", value: "value" },
  attrs: [],
  events: { onCancel: "cancel", onChange: "change", onClose: "close", onClosed: "closed", onInput: "input", onOpen: "open", onOpened: "opened" }
});
export {
  MdTimePicker
};
