/**
 * @license
 * matecha 4.0.0 — Material 3 Expressive web components (Apache-2.0)
 * API-compatible with @material/web v2.5.0. Built from the TypeScript sources in src/ — edit those, not this file.
 */
import "../../components/carousel/md-carousel.js";
import { createComponent } from "../create-component.js";
const MdCarouselItem = createComponent({
  tagName: "md-carousel-item",
  displayName: "MdCarouselItem",
  props: { label: "label" },
  attrs: [],
  events: {}
});
const MdCarousel = createComponent({
  tagName: "md-carousel",
  displayName: "MdCarousel",
  props: { activeIndex: "active-index", gap: "gap", itemWidth: "item-width", variant: "variant" },
  attrs: [],
  events: { onChange: "change" }
});
export {
  MdCarousel,
  MdCarouselItem
};
