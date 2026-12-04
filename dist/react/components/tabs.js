/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/tabs/md-tabs.js";
import { createComponent } from "../create-component.js";
const MdPrimaryTab = createComponent({
  tagName: "md-primary-tab",
  displayName: "MdPrimaryTab",
  props: { active: "active", hasIcon: "has-icon", iconOnly: "icon-only", inlineIcon: "inline-icon", selected: "selected" },
  attrs: [],
  events: {}
});
const MdSecondaryTab = createComponent({
  tagName: "md-secondary-tab",
  displayName: "MdSecondaryTab",
  props: { active: "active", hasIcon: "has-icon", iconOnly: "icon-only", inlineIcon: "inline-icon", selected: "selected" },
  attrs: [],
  events: {}
});
const MdTabs = createComponent({
  tagName: "md-tabs",
  displayName: "MdTabs",
  props: { activeTab: null, activeTabIndex: "active-tab-index", autoActivate: "auto-activate" },
  attrs: ["active", "icon-only", "inline-icon"],
  events: { onChange: "change" }
});
export {
  MdPrimaryTab,
  MdSecondaryTab,
  MdTabs
};
