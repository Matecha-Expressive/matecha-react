import '../../components/slider/md-slider.js';
import type { MdSlider as MdSliderElement } from '../../components/slider/md-slider.js';
export declare const MdSlider: import("react").ForwardRefExoticComponent<Partial<Pick<MdSliderElement, "disabled" | "hasIcon" | "value" | "name" | "size" | "required" | "min" | "max" | "valueStart" | "valueEnd" | "valueLabel" | "valueLabelStart" | "valueLabelEnd" | "ariaLabelStart" | "ariaValueTextStart" | "ariaLabelEnd" | "ariaValueTextEnd" | "step" | "ticks" | "labeled" | "range" | "nameStart" | "nameEnd" | "vertical" | "trackHeight" | "iconPosition" | "wavy" | "centered" | "origin">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdSliderElement>, "disabled" | "hasIcon" | "value" | "name" | "size" | "required" | "min" | "max" | "valueStart" | "valueEnd" | "valueLabel" | "valueLabelStart" | "valueLabelEnd" | "ariaLabelStart" | "ariaValueTextStart" | "ariaLabelEnd" | "ariaValueTextEnd" | "step" | "ticks" | "labeled" | "range" | "nameStart" | "nameEnd" | "vertical" | "trackHeight" | "iconPosition" | "wavy" | "centered" | "origin" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSliderElement>>;
