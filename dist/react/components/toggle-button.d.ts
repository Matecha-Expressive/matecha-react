import '../../components/toggle-button/md-toggle-button.js';
import type { MdToggleButton as MdToggleButtonElement } from '../../components/toggle-button/md-toggle-button.js';
export declare const MdToggleButton: import("react").ForwardRefExoticComponent<Partial<Pick<MdToggleButtonElement, "variant" | "toggle" | "disabled" | "softDisabled" | "href" | "download" | "target" | "trailingIcon" | "hasIcon" | "type" | "value" | "name" | "selected" | "shape" | "size">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdToggleButtonElement>, "variant" | "toggle" | "disabled" | "softDisabled" | "href" | "download" | "target" | "trailingIcon" | "hasIcon" | "type" | "value" | "name" | "selected" | "shape" | "size" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdToggleButtonElement>>;
