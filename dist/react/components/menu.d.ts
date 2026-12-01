import '../../components/menu/md-menu.js';
import type { MdMenu as MdMenuElement, MdMenuItem as MdMenuItemElement, MdSubMenu as MdSubMenuElement } from '../../components/menu/md-menu.js';
export declare const MdMenu: import("react").ForwardRefExoticComponent<Partial<Pick<MdMenuElement, "variant" | "open" | "anchor" | "role" | "positioning" | "quick" | "hasOverflow" | "xOffset" | "yOffset" | "typeaheadDelay" | "anchorCorner" | "menuCorner" | "stayOpenOnOutsideClick" | "stayOpenOnFocusout" | "skipRestoreFocus" | "defaultFocus" | "matchAnchorWidth" | "clampWidth" | "anchorElement">> & import("../create-component.js").ExtraAttrs<"selected"> & import("../create-component.js").EventHandlers<{
    onClosed: "closed";
    onClosing: "closing";
    onOpened: "opened";
    onOpening: "opening";
}> & Omit<import("react").HTMLAttributes<MdMenuElement>, "variant" | "open" | "anchor" | "role" | "selected" | "positioning" | "quick" | "hasOverflow" | "xOffset" | "yOffset" | "typeaheadDelay" | "anchorCorner" | "menuCorner" | "stayOpenOnOutsideClick" | "stayOpenOnFocusout" | "skipRestoreFocus" | "defaultFocus" | "matchAnchorWidth" | "clampWidth" | "onClosed" | "onOpened" | "anchorElement" | "onClosing" | "onOpening"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdMenuElement>>;
export declare const MdMenuItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdMenuItemElement, "disabled" | "href" | "target" | "type" | "selected" | "keepOpen" | "typeaheadText">> & import("../create-component.js").ExtraAttrs<"variant" | "quick"> & import("../create-component.js").EventHandlers<{
    onCloseMenu: "close-menu";
}> & Omit<import("react").HTMLAttributes<MdMenuItemElement>, "variant" | "disabled" | "href" | "target" | "type" | "selected" | "quick" | "keepOpen" | "typeaheadText" | "onCloseMenu"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdMenuItemElement>>;
export declare const MdSubMenu: import("react").ForwardRefExoticComponent<Partial<Pick<MdSubMenuElement, "anchorCorner" | "menuCorner" | "hoverOpenDelay" | "hoverCloseDelay">> & import("../create-component.js").ExtraAttrs<"variant" | "selected" | "quick"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdSubMenuElement>, "variant" | "selected" | "quick" | "anchorCorner" | "menuCorner" | "hoverOpenDelay" | "hoverCloseDelay"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSubMenuElement>>;
