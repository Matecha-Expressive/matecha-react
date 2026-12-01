/**
 * createComponent — wraps a matecha custom element as a React component (React 18 / 19, no extra dependency).
 *
 *  - props that exist on the element are written as *attributes*, exactly like HTML would (so [attr] CSS selectors and
 *    attributeChangedCallback behave identically); objects / functions / attribute-less props go to the DOM property
 *  - `on<Event>` props are bound to the element's real DOM events (`onChange` → "change", `onClosed` → "closed" …)
 *  - everything else (className, style, id, slot, aria-*, data-*, children, ref …) is passed through unchanged
 * The rendered DOM is the same custom element as in plain HTML, so look and animation are identical.
 */
import * as React from 'react';
export type Props<E, K extends keyof E> = Partial<Pick<E, K>>;
export type EventHandlers<Ev extends Record<string, string>> = {
    [P in keyof Ev]?: (event: Event) => void;
};
/** CSS-driven attributes that are not declared props (e.g. `block` on buttons) */
export type ExtraAttrs<X extends string> = {
    [A in X]?: boolean | string | number;
};
export type ComponentProps<E extends HTMLElement, K extends keyof E, Ev extends Record<string, string>, X extends string = never> = Props<E, K> & ExtraAttrs<X> & EventHandlers<Ev> & Omit<React.HTMLAttributes<E>, K | X | keyof Ev> & {
    children?: React.ReactNode;
    className?: string;
};
export interface CreateOptions<K extends string, Ev extends Record<string, string>, X extends string = never> {
    /** custom element tag name, e.g. "md-filled-button" */
    tagName: string;
    displayName: string;
    /** element props → the attribute that carries them (null: property only) */
    props: Record<K, string | null>;
    /** attribute-only names (read by the element's CSS) that are passed through as attributes */
    attrs: readonly X[];
    /** React prop name → DOM event name, e.g. { onChange: "change" } */
    events: Ev;
}
export declare function createComponent<E extends HTMLElement, K extends keyof E = never, Ev extends Record<string, string> = {}, X extends string = never>(o: CreateOptions<K & string, Ev, X>): React.ForwardRefExoticComponent<React.PropsWithoutRef<ComponentProps<E, K, Ev, X>> & React.RefAttributes<E>>;
