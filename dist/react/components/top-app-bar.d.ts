import '../../components/top-app-bar/md-top-app-bar.js';
import type { MdTopAppBar as MdTopAppBarElement } from '../../components/top-app-bar/md-top-app-bar.js';
export declare const MdTopAppBar: import("react").ForwardRefExoticComponent<Partial<Pick<MdTopAppBarElement, "type" | "centered" | "headline" | "subtitle" | "scrolled" | "sticky" | "scrollTarget" | "circleLeading" | "back" | "backLabel" | "searchPlaceholder">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onBack: "back";
}> & Omit<import("react").HTMLAttributes<MdTopAppBarElement>, "type" | "centered" | "headline" | "subtitle" | "scrolled" | "sticky" | "scrollTarget" | "circleLeading" | "back" | "backLabel" | "searchPlaceholder" | "onBack"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdTopAppBarElement>>;
