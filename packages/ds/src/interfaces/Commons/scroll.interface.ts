import type { TScrollBehavior } from '../../types/Toolbar/toolbar.type'
import type {
    TScrollStrategy,
    TScrollStrategyFn
} from '../../types/Commons/scroll.type'
import type { TAnyString } from '../../types/Commons/commons.type'
import type { Ref } from 'vue'

export interface IScrollProps {
    /**
     * Space-separated list of scroll behaviours, e.g. `"hide inverted"` or
     * `"elevate active"`. `inverted` is a MODIFIER that flips the trigger of
     * `hide` / `collapse` / `elevate` and does nothing on its own. The
     * `TAnyString` member keeps single-token autocomplete while allowing
     * multi-token combinations.
     */
    scrollBehavior?: TScrollBehavior | TAnyString
    /*********************************************************
     * scrollTarget
     *
     * @description
     * CSS selector of the scrolling element watched by the component. Defaults to the
     * window.
     ********************************************************/
    scrollTarget?: string
    scrollThreshold?: string | number
}

export interface IScrollArguments {
    canScroll?: Readonly<Ref<boolean>>
}

export interface IScrollStrategyProps {
    /*********************************************************
     * scrollStrategy
     *
     * @description
     * What the overlay does when the page scrolls: `none`, `close`, `block`,
     * `reposition`, or a custom function.
     ********************************************************/
    scrollStrategy?: TScrollStrategy | TScrollStrategyFn
    /*********************************************************
     * contained
     *
     * @description
     * Keeps the overlay inside its parent element instead of covering the viewport.
     ********************************************************/
    contained?: boolean
}

export interface IScrollStrategyData {
    root: Ref<HTMLElement | undefined>
    contentEl: Ref<HTMLElement | undefined>
    targetEl: Ref<HTMLElement | undefined>
    isActive: Ref<boolean>
    updateLocation: Ref<((e: Event) => void) | undefined>
}

/*********************************************************
 * IScrollLock
 *
 * @description
 * One locked element: how many modals hold it, and the inline styles to give back.
 ********************************************************/
export interface IScrollLock {
    /*********************************************************
     * count
     *
     * @description
     * Number of modals holding the lock.
     ********************************************************/
    count: number
    /*********************************************************
     * overflow
     *
     * @description
     * Inline `overflow` value to restore.
     ********************************************************/
    overflow: string
    /*********************************************************
     * scrollbarGutter
     *
     * @description
     * Inline `scrollbar-gutter` value to restore.
     ********************************************************/
    scrollbarGutter: string
}
