/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/date-picker/md-date-picker.js";
import { createComponent } from "../create-component.js";
const MdDatePicker = createComponent({
  tagName: "md-date-picker",
  displayName: "MdDatePicker",
  props: { cancelLabel: "cancel-label", firstDay: "first-day", inline: "inline", locale: "locale", max: "max", min: "min", mode: "mode", okLabel: "ok-label", open: "open", quick: "quick", value: "value" },
  attrs: [],
  events: { onCancel: "cancel", onChange: "change", onClose: "close", onClosed: "closed", onInput: "input", onOpen: "open", onOpened: "opened" }
});
export {
  MdDatePicker
};
