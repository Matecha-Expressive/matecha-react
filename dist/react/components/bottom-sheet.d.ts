import '../../components/bottom-sheet/md-bottom-sheet.js';
import type { MdBottomSheet as MdBottomSheetElement } from '../../components/bottom-sheet/md-bottom-sheet.js';
export declare const MdBottomSheet: import("react").ForwardRefExoticComponent<Partial<Pick<MdBottomSheetElement, "open" | "quick" | "returnValue" | "standard" | "expanded" | "noDragHandle">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onCancel: "cancel";
    onClose: "close";
    onClosed: "closed";
    onOpen: "open";
    onOpened: "opened";
}> & Omit<import("react").HTMLAttributes<MdBottomSheetElement>, "open" | "quick" | "returnValue" | "standard" | "expanded" | "noDragHandle" | "onCancel" | "onClose" | "onClosed" | "onOpen" | "onOpened"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdBottomSheetElement>>;
