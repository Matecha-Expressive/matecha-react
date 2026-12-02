/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/navigation-rail/md-navigation-rail.js";
import { createComponent } from "../create-component.js";
const MdNavigationRailItem = createComponent({
  tagName: "md-navigation-rail-item",
  displayName: "MdNavigationRailItem",
  props: { active: "active", badgeValue: "badge-value", disabled: "disabled", hasActiveIcon: "has-active-icon", hideInactiveLabel: "hide-inactive-label", horizontal: "horizontal", href: "href", label: "label", showBadge: "show-badge" },
  attrs: ["expanded", "item-align"],
  events: { onNavigationTabInteraction: "navigation-tab-interaction" }
});
const MdNavigationRail = createComponent({
  tagName: "md-navigation-rail",
  displayName: "MdNavigationRail",
  props: { activeIndex: "active-index", activeTab: null, expanded: "expanded", hideInactiveLabels: "hide-inactive-labels", horizontal: "horizontal", itemAlign: "item-align", noMenu: "no-menu" },
  attrs: ["active", "hide-inactive-label"],
  events: { onChange: "change", onNavigationBarActivated: "navigation-bar-activated", onNavigationRailToggle: "navigation-rail-toggle" }
});
export {
  MdNavigationRail,
  MdNavigationRailItem
};
