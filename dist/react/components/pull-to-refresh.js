/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/pull-to-refresh/md-pull-to-refresh.js";
import { createComponent } from "../create-component.js";
const MdPullToRefresh = createComponent({
  tagName: "md-pull-to-refresh",
  displayName: "MdPullToRefresh",
  props: { disabled: "disabled", refreshing: "refreshing", threshold: "threshold", variant: "variant" },
  attrs: [],
  events: { onPullReady: "pull-ready", onRefresh: "refresh" }
});
export {
  MdPullToRefresh
};
