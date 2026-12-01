import '../../components/search-view/md-search-view.js';
import type { MdSearchView as MdSearchViewElement } from '../../components/search-view/md-search-view.js';
export declare const MdSearchView: import("react").ForwardRefExoticComponent<Partial<Pick<MdSearchViewElement, "open" | "anchor" | "value" | "name" | "placeholder" | "quick" | "fullscreen" | "trigger" | "noClear" | "anchorElement">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onClear: "clear";
    onClose: "close";
    onClosed: "closed";
    onInput: "input";
    onOpen: "open";
    onOpened: "opened";
    onSearch: "search";
}> & Omit<import("react").HTMLAttributes<MdSearchViewElement>, "open" | "anchor" | "value" | "name" | "placeholder" | "quick" | "fullscreen" | "trigger" | "noClear" | "onInput" | "onClose" | "onClosed" | "onOpen" | "onOpened" | "anchorElement" | "onClear" | "onSearch"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSearchViewElement>>;
