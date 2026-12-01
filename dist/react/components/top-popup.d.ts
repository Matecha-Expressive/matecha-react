import '../../components/top-popup/md-top-popup.js';
import type { MdTopPopup as MdTopPopupElement } from '../../components/top-popup/md-top-popup.js';
export declare const MdTopPopup: import("react").ForwardRefExoticComponent<Partial<Pick<MdTopPopupElement, "open" | "duration" | "quick" | "returnValue" | "modal" | "noSwipeDismiss">> & import("../create-component.js").ExtraAttrs<"autofocus"> & import("../create-component.js").EventHandlers<{
    onCancel: "cancel";
    onClose: "close";
    onClosed: "closed";
    onOpen: "open";
    onOpened: "opened";
}> & Omit<import("react").HTMLAttributes<MdTopPopupElement>, "open" | "duration" | "quick" | "returnValue" | "modal" | "noSwipeDismiss" | "autofocus" | "onCancel" | "onClose" | "onClosed" | "onOpen" | "onOpened"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdTopPopupElement>>;
