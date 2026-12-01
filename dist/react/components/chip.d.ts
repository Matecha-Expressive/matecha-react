import '../../components/chip/md-chip.js';
import type { MdAssistChip as MdAssistChipElement, MdSuggestionChip as MdSuggestionChipElement, MdFilterChip as MdFilterChipElement, MdInputChip as MdInputChipElement, MdChipSet as MdChipSetElement } from '../../components/chip/md-chip.js';
export declare const MdAssistChip: import("react").ForwardRefExoticComponent<Partial<Pick<MdAssistChipElement, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "alwaysFocusable" | "elevated">> & import("../create-component.js").ExtraAttrs<"selected" | "removable" | "remove-only" | "avatar"> & import("../create-component.js").EventHandlers<{
    onRemove: "remove";
}> & Omit<import("react").HTMLAttributes<MdAssistChipElement>, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "selected" | "alwaysFocusable" | "elevated" | "removable" | "remove-only" | "avatar" | "onRemove"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdAssistChipElement>>;
export declare const MdSuggestionChip: import("react").ForwardRefExoticComponent<Partial<Pick<MdSuggestionChipElement, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "alwaysFocusable" | "elevated">> & import("../create-component.js").ExtraAttrs<"selected" | "removable" | "remove-only" | "avatar"> & import("../create-component.js").EventHandlers<{
    onRemove: "remove";
}> & Omit<import("react").HTMLAttributes<MdSuggestionChipElement>, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "selected" | "alwaysFocusable" | "elevated" | "removable" | "remove-only" | "avatar" | "onRemove"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSuggestionChipElement>>;
export declare const MdFilterChip: import("react").ForwardRefExoticComponent<Partial<Pick<MdFilterChipElement, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "selected" | "alwaysFocusable" | "elevated" | "removable" | "hasSelectedIcon">> & import("../create-component.js").ExtraAttrs<"remove-only" | "avatar"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
    onRemove: "remove";
}> & Omit<import("react").HTMLAttributes<MdFilterChipElement>, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "selected" | "alwaysFocusable" | "elevated" | "removable" | "hasSelectedIcon" | "remove-only" | "avatar" | "onChange" | "onInput" | "onRemove"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdFilterChipElement>>;
export declare const MdInputChip: import("react").ForwardRefExoticComponent<Partial<Pick<MdInputChipElement, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "selected" | "alwaysFocusable" | "elevated" | "removeOnly" | "avatar">> & import("../create-component.js").ExtraAttrs<"removable"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
    onRemove: "remove";
}> & Omit<import("react").HTMLAttributes<MdInputChipElement>, "label" | "disabled" | "softDisabled" | "href" | "download" | "target" | "hasIcon" | "selected" | "alwaysFocusable" | "elevated" | "removable" | "removeOnly" | "avatar" | "onChange" | "onInput" | "onRemove"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdInputChipElement>>;
export declare const MdChipSet: import("react").ForwardRefExoticComponent<Partial<Pick<MdChipSetElement, never>> & import("../create-component.js").ExtraAttrs<"soft-disabled" | "selected" | "elevated" | "removable" | "remove-only" | "avatar"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdChipSetElement>, "soft-disabled" | "selected" | "elevated" | "removable" | "remove-only" | "avatar"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdChipSetElement>>;
