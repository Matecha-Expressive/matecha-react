import '../../components/fab-toolbar/md-fab-toolbar.js';
import type { MdToolbarFab as MdToolbarFabElement, MdFabToolbar as MdFabToolbarElement } from '../../components/fab-toolbar/md-fab-toolbar.js';
export declare const MdToolbarFab: import("react").ForwardRefExoticComponent<Partial<Pick<MdToolbarFabElement, "label" | "disabled" | "vertical">> & import("../create-component.js").ExtraAttrs<"variant" | "horizontal" | "expanded"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdToolbarFabElement>, "label" | "variant" | "disabled" | "vertical" | "horizontal" | "expanded"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdToolbarFabElement>>;
export declare const MdFabToolbar: import("react").ForwardRefExoticComponent<Partial<Pick<MdFabToolbarElement, "variant" | "horizontal" | "expanded" | "autoClose">> & import("../create-component.js").ExtraAttrs<"vertical"> & import("../create-component.js").EventHandlers<{
    onExpandedChange: "expanded-change";
    onToggle: "toggle";
}> & Omit<import("react").HTMLAttributes<MdFabToolbarElement>, "variant" | "vertical" | "horizontal" | "expanded" | "autoClose" | "onToggle" | "onExpandedChange"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdFabToolbarElement>>;
