import '../../components/tabs/md-tabs.js';
import type { MdPrimaryTab as MdPrimaryTabElement, MdSecondaryTab as MdSecondaryTabElement, MdTabs as MdTabsElement } from '../../components/tabs/md-tabs.js';
export declare const MdPrimaryTab: import("react").ForwardRefExoticComponent<Partial<Pick<MdPrimaryTabElement, "hasIcon" | "selected" | "active" | "iconOnly" | "inlineIcon">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdPrimaryTabElement>, "hasIcon" | "selected" | "active" | "iconOnly" | "inlineIcon"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdPrimaryTabElement>>;
export declare const MdSecondaryTab: import("react").ForwardRefExoticComponent<Partial<Pick<MdSecondaryTabElement, "hasIcon" | "selected" | "active" | "iconOnly" | "inlineIcon">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdSecondaryTabElement>, "hasIcon" | "selected" | "active" | "iconOnly" | "inlineIcon"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSecondaryTabElement>>;
export declare const MdTabs: import("react").ForwardRefExoticComponent<Partial<Pick<MdTabsElement, "activeTabIndex" | "autoActivate" | "activeTab">> & import("../create-component.js").ExtraAttrs<"active" | "icon-only" | "inline-icon"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
}> & Omit<import("react").HTMLAttributes<MdTabsElement>, "active" | "icon-only" | "inline-icon" | "activeTabIndex" | "autoActivate" | "onChange" | "activeTab"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdTabsElement>>;
