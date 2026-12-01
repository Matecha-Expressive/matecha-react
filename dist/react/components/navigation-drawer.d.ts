import '../../components/navigation-drawer/md-navigation-drawer.js';
import type { MdNavigationDrawerItem as MdNavigationDrawerItemElement, MdNavigationDrawerHeader as MdNavigationDrawerHeaderElement, MdNavigationDrawerDivider as MdNavigationDrawerDividerElement, MdNavigationDrawer as MdNavigationDrawerElement } from '../../components/navigation-drawer/md-navigation-drawer.js';
export declare const MdNavigationDrawerItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationDrawerItemElement, "label" | "disabled" | "href" | "hasIcon" | "active">> & import("../create-component.js").ExtraAttrs<"standard"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdNavigationDrawerItemElement>, "label" | "disabled" | "href" | "hasIcon" | "active" | "standard"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationDrawerItemElement>>;
export declare const MdNavigationDrawerHeader: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationDrawerHeaderElement, never>> & import("../create-component.js").ExtraAttrs<"active" | "standard"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdNavigationDrawerHeaderElement>, "active" | "standard"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationDrawerHeaderElement>>;
export declare const MdNavigationDrawerDivider: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationDrawerDividerElement, never>> & import("../create-component.js").ExtraAttrs<"active" | "standard"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdNavigationDrawerDividerElement>, "active" | "standard"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationDrawerDividerElement>>;
export declare const MdNavigationDrawer: import("react").ForwardRefExoticComponent<Partial<Pick<MdNavigationDrawerElement, "open" | "keepOpen" | "standard" | "pivot">> & import("../create-component.js").ExtraAttrs<"active"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onNavigationDrawerChanged: "navigation-drawer-changed";
}> & Omit<import("react").HTMLAttributes<MdNavigationDrawerElement>, "open" | "active" | "keepOpen" | "standard" | "pivot" | "onChange" | "onNavigationDrawerChanged"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdNavigationDrawerElement>>;
