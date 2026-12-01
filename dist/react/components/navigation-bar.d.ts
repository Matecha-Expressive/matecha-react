import '../../components/navigation-bar/md-navigation-bar.js';
import type { MdNavigationTab as MdNavigationTabElement, MdNavigationBar as MdNavigationBarElement } from '../../components/navigation-bar/md-navigation-bar.js';
export declare const MdNavigationTab: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationTabElement, "label" | "disabled" | "href" | "horizontal" | "active" | "hideInactiveLabel" | "badgeValue" | "showBadge" | "hasActiveIcon">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onNavigationTabInteraction: "navigation-tab-interaction";
}> & Omit<import("react").HTMLAttributes<MdNavigationTabElement>, "label" | "disabled" | "href" | "horizontal" | "active" | "hideInactiveLabel" | "badgeValue" | "showBadge" | "hasActiveIcon" | "onNavigationTabInteraction"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationTabElement>>;
export declare const MdNavigationBar: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationBarElement, "horizontal" | "activeIndex" | "hideInactiveLabels" | "activeTab">> & import("../create-component.js").ExtraAttrs<"active" | "hide-inactive-label" | "show-badge"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onNavigationBarActivated: "navigation-bar-activated";
}> & Omit<import("react").HTMLAttributes<MdNavigationBarElement>, "horizontal" | "active" | "hide-inactive-label" | "show-badge" | "activeIndex" | "hideInactiveLabels" | "onChange" | "activeTab" | "onNavigationBarActivated"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationBarElement>>;
