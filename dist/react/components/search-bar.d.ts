import '../../components/search-bar/md-search-bar.js';
import type { MdSearchBar as MdSearchBarElement } from '../../components/search-bar/md-search-bar.js';
export declare const MdSearchBar: import("react").ForwardRefExoticComponent<Partial<Pick<MdSearchBarElement, "label" | "disabled" | "value" | "name" | "size" | "hasLeadingIcon" | "hasTrailingIcon" | "placeholder" | "clearable" | "alignment" | "barHeight">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onClear: "clear";
    onInput: "input";
    onSearch: "search";
}> & Omit<import("react").HTMLAttributes<MdSearchBarElement>, "label" | "disabled" | "value" | "name" | "size" | "hasLeadingIcon" | "hasTrailingIcon" | "placeholder" | "clearable" | "alignment" | "barHeight" | "onInput" | "onClear" | "onSearch"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdSearchBarElement>>;
