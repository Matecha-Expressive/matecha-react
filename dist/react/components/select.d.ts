import '../../components/select/md-select.js';
import type { MdSelectOption as MdSelectOptionElement, MdFilledSelect as MdFilledSelectElement, MdOutlinedSelect as MdOutlinedSelectElement } from '../../components/select/md-select.js';
export declare const MdSelectOption: import("react").ForwardRefExoticComponent<Partial<Pick<MdSelectOptionElement, "disabled" | "href" | "target" | "type" | "value" | "selected" | "keepOpen" | "typeaheadText" | "displayText">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onCloseMenu: "close-menu";
}> & Omit<import("react").HTMLAttributes<MdSelectOptionElement>, "disabled" | "href" | "target" | "type" | "value" | "selected" | "keepOpen" | "typeaheadText" | "displayText" | "onCloseMenu"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSelectOptionElement>>;
export declare const MdFilledSelect: import("react").ForwardRefExoticComponent<Partial<Pick<MdFilledSelectElement, "label" | "open" | "error" | "disabled" | "value" | "name" | "required" | "supportingText" | "errorText" | "hasLeadingIcon" | "quick" | "typeaheadDelay" | "displayText" | "menuPositioning" | "clampMenuWidth" | "menuAlign" | "selectedIndex">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdFilledSelectElement>, "label" | "open" | "error" | "disabled" | "value" | "name" | "required" | "supportingText" | "errorText" | "hasLeadingIcon" | "quick" | "typeaheadDelay" | "displayText" | "menuPositioning" | "clampMenuWidth" | "menuAlign" | "selectedIndex" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdFilledSelectElement>>;
export declare const MdOutlinedSelect: import("react").ForwardRefExoticComponent<Partial<Pick<MdOutlinedSelectElement, "label" | "open" | "error" | "disabled" | "value" | "name" | "required" | "supportingText" | "errorText" | "hasLeadingIcon" | "quick" | "typeaheadDelay" | "displayText" | "menuPositioning" | "clampMenuWidth" | "menuAlign" | "selectedIndex">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdOutlinedSelectElement>, "label" | "open" | "error" | "disabled" | "value" | "name" | "required" | "supportingText" | "errorText" | "hasLeadingIcon" | "quick" | "typeaheadDelay" | "displayText" | "menuPositioning" | "clampMenuWidth" | "menuAlign" | "selectedIndex" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdOutlinedSelectElement>>;
