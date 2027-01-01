import type { Ref } from 'vue'
import type { IDimensionProps } from './dimension.interface'

import type { TAnchor } from '../../types/Commons/anchor.type'
import type {
    TLocationStrategy,
    TLocationStrategyFn
} from '../../types/Commons/location.type'

export interface ILocationProps {
    /*********************************************************
     * location
     *
     * @description
     * Where the component is placed: a side or corner such as `top`, `bottom end` or
     * `center`.
     ********************************************************/
    location?: TAnchor
}

export interface ILocationStrategyProps extends IDimensionProps {
    /*********************************************************
     * locationStrategy
     *
     * @description
     * How the floating content is positioned: a strategy name or a custom function.
     ********************************************************/
    locationStrategy?: TLocationStrategy | TLocationStrategyFn
    /*********************************************************
     * location
     *
     * @description
     * Side of the target the content is placed on.
     ********************************************************/
    location?: TAnchor
    /*********************************************************
     * origin
     *
     * @description
     * Point of the content that meets the target. `auto` picks the opposite of
     * `location`, `overlap` the same point.
     ********************************************************/
    origin?: TAnchor | 'auto' | 'overlap'
    /*********************************************************
     * offset
     *
     * @description
     * Distance in pixels between the content and the target; an array sets several
     * axes.
     ********************************************************/
    offset?: number | string | Array<number>
    /**
     * Pixels of breathing room enforced between the floating content and
     * each viewport edge by the connected location strategy. Defaults to
     * `12` so dropdowns / menus / tooltips never touch the browser chrome.
     *
     * Components where the activator legitimately spans the full viewport
     * (e.g. an `<origam-select>` taking the full row width) should pass
     * `0` — otherwise the guard's inward shift produces a visible offset
     * between the activator's left edge and the dropdown's left edge.
     */
    viewportMargin?: number
}

export interface ILocationStrategyData {
    contentEl: Ref<HTMLElement | undefined>
    target: Ref<HTMLElement | [x: number, y: number] | undefined>
    isActive: Ref<boolean>
}
