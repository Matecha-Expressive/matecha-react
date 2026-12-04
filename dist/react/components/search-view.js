/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/search-view/md-search-view.js";
import { createComponent } from "../create-component.js";
const MdSearchView = createComponent({
  tagName: "md-search-view",
  displayName: "MdSearchView",
  props: { anchor: "anchor", anchorElement: null, fullscreen: "fullscreen", heading: "heading", name: "name", noClear: "no-clear", open: "open", placeholder: "placeholder", quick: "quick", trigger: "trigger", value: "value" },
  attrs: [],
  events: { onClear: "clear", onClose: "close", onClosed: "closed", onInput: "input", onOpen: "open", onOpened: "opened", onSearch: "search" }
});
export {
  MdSearchView
};
