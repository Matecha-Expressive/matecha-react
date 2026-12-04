/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/list/md-list.js";
import { createComponent } from "../create-component.js";
const MdItem = createComponent({
  tagName: "md-item",
  displayName: "MdItem",
  props: {},
  attrs: ["flat"],
  events: {}
});
const MdListItem = createComponent({
  tagName: "md-list-item",
  displayName: "MdListItem",
  props: { disabled: "disabled", href: "href", itemHeight: "height", paddingBlock: "padding-block", swipeOpen: "swipe-open", tapToggle: "tap-toggle", target: "target", type: "type" },
  attrs: ["flat"],
  events: {}
});
const MdList = createComponent({
  tagName: "md-list",
  displayName: "MdList",
  props: { flat: "flat", itemGap: "item-gap", itemHeight: "item-height", itemPaddingBlock: "item-padding-block" },
  attrs: [],
  events: {}
});
export {
  MdItem,
  MdList,
  MdListItem
};
