import '../../components/radio/md-radio.js';
import type { MdRadio as MdRadioElement } from '../../components/radio/md-radio.js';
export declare const MdRadio: import("react").ForwardRefExoticComponent<Partial<Pick<MdRadioElement, "disabled" | "value" | "name" | "checked" | "required">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdRadioElement>, "disabled" | "value" | "name" | "checked" | "required" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdRadioElement>>;
