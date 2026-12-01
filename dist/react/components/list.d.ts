import '../../components/list/md-list.js';
import type { MdItem as MdItemElement, MdListItem as MdListItemElement, MdList as MdListElement } from '../../components/list/md-list.js';
export declare const MdItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdItemElement, never>> & import("../create-component.js").ExtraAttrs<"flat"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdItemElement>, "flat"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdItemElement>>;
export declare const MdListItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdListItemElement, "disabled" | "href" | "target" | "type" | "swipeOpen" | "tapToggle">> & import("../create-component.js").ExtraAttrs<"flat"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdListItemElement>, "disabled" | "href" | "target" | "type" | "flat" | "swipeOpen" | "tapToggle"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdListItemElement>>;
export declare const MdList: import("react").ForwardRefExoticComponent<Partial<Pick<MdListElement, "flat">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdListElement>, "flat"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdListElement>>;
