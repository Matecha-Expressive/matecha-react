import '../../components/pull-to-refresh/md-pull-to-refresh.js';
import type { MdPullToRefresh as MdPullToRefreshElement } from '../../components/pull-to-refresh/md-pull-to-refresh.js';
export declare const MdPullToRefresh: import("react").ForwardRefExoticComponent<Partial<Pick<MdPullToRefreshElement, "variant" | "disabled" | "refreshing" | "threshold">> & import("../create-component.js").ExtraAttrs<never> & import("../create-component.js").EventHandlers<{
    onPullReady: "pull-ready";
    onRefresh: "refresh";
}> & Omit<import("react").HTMLAttributes<MdPullToRefreshElement>, "variant" | "disabled" | "refreshing" | "threshold" | "onPullReady" | "onRefresh"> & {
    children?: React.ReactNode;
    className?: string;
} & import("react").RefAttributes<MdPullToRefreshElement>>;
