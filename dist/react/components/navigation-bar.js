/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/navigation-bar/md-navigation-bar.js";
import { createComponent } from "../create-component.js";
const MdNavigationTab = createComponent({
  tagName: "md-navigation-tab",
  displayName: "MdNavigationTab",
  props: { active: "active", badgeValue: "badge-value", disabled: "disabled", hasActiveIcon: "has-active-icon", hideInactiveLabel: "hide-inactive-label", horizontal: "horizontal", href: "href", label: "label", showBadge: "show-badge" },
  attrs: [],
  events: { onNavigationTabInteraction: "navigation-tab-interaction" }
});
const MdNavigationBar = createComponent({
  tagName: "md-navigation-bar",
  displayName: "MdNavigationBar",
  props: { activeIndex: "active-index", activeTab: null, hideInactiveLabels: "hide-inactive-labels", horizontal: "horizontal" },
  attrs: ["active", "hide-inactive-label", "show-badge"],
  events: { onChange: "change", onNavigationBarActivated: "navigation-bar-activated" }
});
export {
  MdNavigationBar,
  MdNavigationTab
};
