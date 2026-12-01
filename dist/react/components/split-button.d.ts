import '../../components/split-button/md-split-button.js';
import type { MdSplitButton as MdSplitButtonElement } from '../../components/split-button/md-split-button.js';
export declare const MdSplitButton: import("react").ForwardRefExoticComponent<Partial<Pick<MdSplitButtonElement, "variant" | "open" | "disabled" | "hasIcon" | "size" | "arrowLabel">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onArrowClick: "arrow-click";
}> & Omit<import("react").HTMLAttributes<MdSplitButtonElement>, "variant" | "open" | "disabled" | "hasIcon" | "size" | "arrowLabel" | "onArrowClick"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSplitButtonElement>>;
