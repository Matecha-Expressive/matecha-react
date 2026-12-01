import '../../components/time-picker/md-time-picker.js';
import type { MdTimePicker as MdTimePickerElement } from '../../components/time-picker/md-time-picker.js';
export declare const MdTimePicker: import("react").ForwardRefExoticComponent<Partial<Pick<MdTimePickerElement, "open" | "value" | "quick" | "inline" | "locale" | "okLabel" | "cancelLabel" | "format" | "mode">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onCancel: "cancel";
    onChange: "change";
    onClose: "close";
    onClosed: "closed";
    onInput: "input";
    onOpen: "open";
    onOpened: "opened";
}> & Omit<import("react").HTMLAttributes<MdTimePickerElement>, "open" | "value" | "quick" | "inline" | "locale" | "okLabel" | "cancelLabel" | "format" | "mode" | "onChange" | "onInput" | "onCancel" | "onClose" | "onClosed" | "onOpen" | "onOpened"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdTimePickerElement>>;
