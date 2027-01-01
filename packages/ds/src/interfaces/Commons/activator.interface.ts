import type { ComponentPublicInstance } from 'vue'
import type { IDelayProps } from './delay.interface'
import type { TAnyString } from '../../types/Commons/commons.type'

export interface IActivatorProps extends IDelayProps {
    /*********************************************************
     * target
     *
     * @description
     * Element the content is positioned against: `'parent'`, `'cursor'`, a CSS
     * selector, an element, a component or `[x, y]` coordinates. Defaults to the
     * activator.
     ********************************************************/
    target?: 'parent' | 'cursor' | TAnyString | Element | ComponentPublicInstance | [x: number, y: number]
    /*********************************************************
     * activator
     *
     * @description
     * Element that opens the content, as an alternative to the `activator` slot:
     * `'parent'`, a CSS selector, an element or a component.
     ********************************************************/
    activator?: 'parent' | 'cursor' | TAnyString | Element | ComponentPublicInstance
    /*********************************************************
     * activatorProps
     *
     * @description
     * Extra attributes bound on the activator element.
     ********************************************************/
    activatorProps?: any

    /*********************************************************
     * openOnClick
     *
     * @description
     * Opens on click. This is the default when neither `openOnHover` nor `openOnFocus`
     * is on.
     ********************************************************/
    openOnClick?: boolean
    /*********************************************************
     * openOnContextMenu
     *
     * @description
     * Opens on right click.
     ********************************************************/
    openOnContextMenu?: boolean
    /*********************************************************
     * openOnHover
     *
     * @description
     * Opens when the activator is hovered.
     ********************************************************/
    openOnHover?: boolean
    /*********************************************************
     * openOnFocus
     *
     * @description
     * Opens when the activator gets visible focus. Follows `openOnHover` when not set.
     ********************************************************/
    openOnFocus?: boolean

    /*********************************************************
     * closeOnContentClick
     *
     * @description
     * Closes when the content is clicked.
     ********************************************************/
    closeOnContentClick?: boolean
}
