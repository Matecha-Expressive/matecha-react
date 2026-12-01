import '../../components/dialog/md-dialog.js';
import type { MdDialog as MdDialogElement } from '../../components/dialog/md-dialog.js';
export declare const MdDialog: import("react").ForwardRefExoticComponent<Partial<Pick<MdDialogElement, "open" | "type" | "quick" | "returnValue" | "noFocusTrap" | "fullscreen" | "stacked">> & import("../create-component.js").ExtraAttrs<"block" | "autofocus"> & import("../create-component.js").EventHandlers<{
    onCancel: "cancel";
    onClose: "close";
    onClosed: "closed";
    onOpen: "open";
    onOpened: "opened";
}> & Omit<import("react").HTMLAttributes<MdDialogElement>, "open" | "type" | "quick" | "returnValue" | "noFocusTrap" | "fullscreen" | "stacked" | "block" | "autofocus" | "onCancel" | "onClose" | "onClosed" | "onOpen" | "onOpened"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdDialogElement>>;
