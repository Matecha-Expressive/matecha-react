import '../../components/swipe/md-swipe.js';
import type { MdSwipeAction as MdSwipeActionElement, MdSwipeItem as MdSwipeItemElement } from '../../components/swipe/md-swipe.js';
export declare const MdSwipeAction: import("react").ForwardRefExoticComponent<Partial<Pick<MdSwipeActionElement, "label" | "variant" | "disabled">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdSwipeActionElement>, "label" | "variant" | "disabled"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSwipeActionElement>>;
export declare const MdSwipeItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdSwipeItemElement, "open" | "noTapToggle">> & import("../create-component.js").ExtraAttrs<"variant"> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdSwipeItemElement>, "variant" | "open" | "noTapToggle"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSwipeItemElement>>;
