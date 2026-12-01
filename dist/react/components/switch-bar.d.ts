import '../../components/switch-bar/md-switch-bar.js';
import type { MdSwitchBar as MdSwitchBarElement } from '../../components/switch-bar/md-switch-bar.js';
export declare const MdSwitchBar: import("react").ForwardRefExoticComponent<Partial<Pick<MdSwitchBarElement, "label" | "disabled" | "value" | "name" | "selected" | "required">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
    onInput: "input";
}> & Omit<import("react").HTMLAttributes<MdSwitchBarElement>, "label" | "disabled" | "value" | "name" | "selected" | "required" | "onChange" | "onInput"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSwitchBarElement>>;
