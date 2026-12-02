import '../../components/navigation-rail/md-navigation-rail.js';
import type { MdNavigationRailItem as MdNavigationRailItemElement, MdNavigationRail as MdNavigationRailElement } from '../../components/navigation-rail/md-navigation-rail.js';
export declare const MdNavigationRailItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationRailItemElement, "label" | "disabled" | "href" | "horizontal" | "active" | "hideInactiveLabel" | "badgeValue" | "showBadge" | "hasActiveIcon">> & import("../create-component.js").ExtraAttrs<"expanded" | "item-align"> & import("../create-component.js").EventHandlers<{
    onNavigationTabInteraction: "navigation-tab-interaction";
}> & Omit<import("react").HTMLAttributes<MdNavigationRailItemElement>, "label" | "disabled" | "href" | "horizontal" | "active" | "hideInactiveLabel" | "badgeValue" | "showBadge" | "hasActiveIcon" | "expanded" | "item-align" | "onNavigationTabInteraction"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationRailItemElement>>;
export declare const MdNavigationRail: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationRailElement, "horizontal" | "activeIndex" | "hideInactiveLabels" | "expanded" | "noMenu" | "itemAlign" | "activeTab">> & import("../create-component.js").ExtraAttrs<"active" | "hide-inactive-label"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onNavigationBarActivated: "navigation-bar-activated";
    onNavigationRailToggle: "navigation-rail-toggle";
}> & Omit<import("react").HTMLAttributes<MdNavigationRailElement>, "horizontal" | "active" | "hide-inactive-label" | "activeIndex" | "hideInactiveLabels" | "expanded" | "noMenu" | "itemAlign" | "onChange" | "activeTab" | "onNavigationBarActivated" | "onNavigationRailToggle"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationRailElement>>;
