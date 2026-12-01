import '../../components/carousel/md-carousel.js';
import type { MdCarouselItem as MdCarouselItemElement, MdCarousel as MdCarouselElement } from '../../components/carousel/md-carousel.js';
export declare const MdCarouselItem: import("react").ForwardRefExoticComponent<Partial<Pick<MdCarouselItemElement, "label">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{}> & Omit<import("react").HTMLAttributes<MdCarouselItemElement>, "label"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdCarouselItemElement>>;
export declare const MdCarousel: import("react").ForwardRefExoticComponent<Partial<Pick<MdCarouselElement, "variant" | "activeIndex" | "itemWidth" | "gap">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onChange: "change";
}> & Omit<import("react").HTMLAttributes<MdCarouselElement>, "variant" | "activeIndex" | "itemWidth" | "gap" | "onChange"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdCarouselElement>>;
