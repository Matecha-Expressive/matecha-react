import '../../components/fab-menu/md-fab-menu.js';
import type { MdFabMenuItem as MdFabMenuItemElement, MdFabMenu as MdFabMenuElement } from '../../components/fab-menu/md-fab-menu.js';
export declare const MdFabMenuItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdFabMenuItemElement, "label" | "disabled" | "href" | "hasIcon">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdFabMenuItemElement>, "label" | "disabled" | "href" | "hasIcon"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdFabMenuItemElement>>;
export declare const MdFabMenu: import("react").ForwardRefExoticComponent<Partial<Pick<MdFabMenuElement, "label" | "open">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdFabMenuElement>, "label" | "open"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdFabMenuElement>>;
