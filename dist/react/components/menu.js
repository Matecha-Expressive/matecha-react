/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/menu/md-menu.js";
import { createComponent } from "../create-component.js";
const MdMenu = createComponent({
  tagName: "md-menu",
  displayName: "MdMenu",
  props: { anchor: "anchor", anchorCorner: "anchor-corner", anchorElement: null, clampWidth: "clamp-width", defaultFocus: "default-focus", hasOverflow: "has-overflow", matchAnchorWidth: "match-anchor-width", menuCorner: "menu-corner", open: "open", positioning: "positioning", quick: "quick", role: "role", skipRestoreFocus: "skip-restore-focus", stayOpenOnFocusout: "stay-open-on-focusout", stayOpenOnOutsideClick: "stay-open-on-outside-click", typeaheadDelay: "typeahead-delay", variant: "variant", xOffset: "x-offset", yOffset: "y-offset" },
  attrs: ["selected"],
  events: { onClosed: "closed", onClosing: "closing", onOpened: "opened", onOpening: "opening" }
});
const MdMenuItem = createComponent({
  tagName: "md-menu-item",
  displayName: "MdMenuItem",
  props: { disabled: "disabled", href: "href", keepOpen: "keep-open", selected: "selected", target: "target", type: "type", typeaheadText: "typeahead-text" },
  attrs: ["quick", "variant"],
  events: { onCloseMenu: "close-menu" }
});
const MdSubMenu = createComponent({
  tagName: "md-sub-menu",
  displayName: "MdSubMenu",
  props: { anchorCorner: "anchor-corner", hoverCloseDelay: "hover-close-delay", hoverOpenDelay: "hover-open-delay", menuCorner: "menu-corner" },
  attrs: ["quick", "selected", "variant"],
  events: {}
});
export {
  MdMenu,
  MdMenuItem,
  MdSubMenu
};
