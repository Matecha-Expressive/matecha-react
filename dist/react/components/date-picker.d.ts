import '../../components/date-picker/md-date-picker.js';
import type { MdDatePicker as MdDatePickerElement } from '../../components/date-picker/md-date-picker.js';
export declare const MdDatePicker: import("react").ForwardRefExoticComponent<Partial<Pick<MdDatePickerElement, "open" | "value" | "min" | "max" | "quick" | "inline" | "locale" | "okLabel" | "cancelLabel" | "mode" | "firstDay">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onCancel: "cancel";
    onChange: "change";
    onClose: "close";
    onClosed: "closed";
    onInput: "input";
    onOpen: "open";
    onOpened: "opened";
}> & Omit<import("react").HTMLAttributes<MdDatePickerElement>, "open" | "value" | "min" | "max" | "quick" | "inline" | "locale" | "okLabel" | "cancelLabel" | "mode" | "firstDay" | "onChange" | "onInput" | "onCancel" | "onClose" | "onClosed" | "onOpen" | "onOpened"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdDatePickerElement>>;
