import '../../components/segmented-button/md-segmented-button.js';
import type { MdSegmentedButton as MdSegmentedButtonElement, MdSegmentedButtonSet as MdSegmentedButtonSetElement, MdOutlinedSegmentedButton as MdOutlinedSegmentedButtonElement, MdOutlinedSegmentedButtonSet as MdOutlinedSegmentedButtonSetElement } from '../../components/segmented-button/md-segmented-button.js';
export declare const MdSegmentedButton: import("react").ForwardRefExoticComponent<Partial<Pick<MdSegmentedButtonElement, "label" | "disabled" | "hasIcon" | "value" | "selected" | "pos" | "outlined">> & import("../create-component.js").ExtraAttrs<"variant"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdSegmentedButtonElement>, "label" | "variant" | "disabled" | "hasIcon" | "value" | "selected" | "pos" | "outlined"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSegmentedButtonElement>>;
export declare const MdSegmentedButtonSet: import("react").ForwardRefExoticComponent<Partial<Pick<MdSegmentedButtonSetElement, "variant" | "multiselect">> & import("../create-component.js").ExtraAttrs<"selected" | "outlined"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onSegmentedButtonSetSelection: "segmented-button-set-selection";
}> & Omit<import("react").HTMLAttributes<MdSegmentedButtonSetElement>, "variant" | "selected" | "outlined" | "multiselect" | "onChange" | "onSegmentedButtonSetSelection"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSegmentedButtonSetElement>>;
export declare const MdOutlinedSegmentedButton: import("react").ForwardRefExoticComponent<Partial<Pick<MdOutlinedSegmentedButtonElement, "label" | "disabled" | "hasIcon" | "value" | "selected" | "pos" | "outlined">> & import("../create-component.js").ExtraAttrs<"variant"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdOutlinedSegmentedButtonElement>, "label" | "variant" | "disabled" | "hasIcon" | "value" | "selected" | "pos" | "outlined"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdOutlinedSegmentedButtonElement>>;
export declare const MdOutlinedSegmentedButtonSet: import("react").ForwardRefExoticComponent<Partial<Pick<MdOutlinedSegmentedButtonSetElement, "variant" | "multiselect">> & import("../create-component.js").ExtraAttrs<"selected" | "outlined"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onSegmentedButtonSetSelection: "segmented-button-set-selection";
}> & Omit<import("react").HTMLAttributes<MdOutlinedSegmentedButtonSetElement>, "variant" | "selected" | "outlined" | "multiselect" | "onChange" | "onSegmentedButtonSetSelection"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdOutlinedSegmentedButtonSetElement>>;
