import '../../components/connected-button-group/md-connected-button-group.js';
import type { MdConnectedButton as MdConnectedButtonElement, MdConnectedButtonGroup as MdConnectedButtonGroupElement } from '../../components/connected-button-group/md-connected-button-group.js';
export declare const MdConnectedButton: import("react").ForwardRefExoticComponent<Partial<Pick<MdConnectedButtonElement, "label" | "disabled" | "hasIcon" | "value" | "selected" | "pos">> & import("../create-component.js").ExtraAttrs<"show-label"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdConnectedButtonElement>, "label" | "disabled" | "hasIcon" | "value" | "selected" | "pos" | "show-label"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdConnectedButtonElement>>;
export declare const MdConnectedButtonGroup: import("react").ForwardRefExoticComponent<Partial<Pick<MdConnectedButtonGroupElement, "multiple" | "showLabels">> & import("../create-component.js").ExtraAttrs<"selected" | "show-label"> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdConnectedButtonGroupElement>, "selected" | "multiple" | "showLabels" | "show-label" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdConnectedButtonGroupElement>>;
