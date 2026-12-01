/**
 * @license
 * matecha 3.9.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/navigation-drawer/md-navigation-drawer.js";
import { createComponent } from "../create-component.js";
const MdNavigationDrawerItem = createComponent({
  tagName: "md-navigation-drawer-item",
  displayName: "MdNavigationDrawerItem",
  props: { active: "active", disabled: "disabled", hasIcon: "has-icon", href: "href", label: "label" },
  attrs: ["standard"],
  events: {}
});
const MdNavigationDrawerHeader = createComponent({
  tagName: "md-navigation-drawer-header",
  displayName: "MdNavigationDrawerHeader",
  props: {},
  attrs: ["active", "standard"],
  events: {}
});
const MdNavigationDrawerDivider = createComponent({
  tagName: "md-navigation-drawer-divider",
  displayName: "MdNavigationDrawerDivider",
  props: {},
  attrs: ["active", "standard"],
  events: {}
});
const MdNavigationDrawer = createComponent({
  tagName: "md-navigation-drawer",
  displayName: "MdNavigationDrawer",
  props: { keepOpen: "keep-open", open: "open", pivot: "pivot", standard: "standard" },
  attrs: ["active"],
  events: { onChange: "change", onNavigationDrawerChanged: "navigation-drawer-changed" }
});
export {
  MdNavigationDrawer,
  MdNavigationDrawerDivider,
  MdNavigationDrawerHeader,
  MdNavigationDrawerItem
};
