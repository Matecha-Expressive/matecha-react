import '../../components/snackbar/md-snackbar.js';
import type { MdSnackbar as MdSnackbarElement } from '../../components/snackbar/md-snackbar.js';
export declare const MdSnackbar: import("react").ForwardRefExoticComponent<Partial<Pick<MdSnackbarElement, "open" | "duration" | "message" | "quick" | "actionLabel" | "closeButton">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onAction: "action";
    onClosed: "closed";
    onOpened: "opened";
}> & Omit<import("react").HTMLAttributes<MdSnackbarElement>, "open" | "duration" | "message" | "quick" | "actionLabel" | "closeButton" | "onClosed" | "onOpened" | "onAction"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSnackbarElement>>;
