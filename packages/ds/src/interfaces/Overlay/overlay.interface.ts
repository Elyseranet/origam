import type { IActivatorProps } from '../Commons/activator.interface'
import type { IAttachProps } from '../Commons/attach.interface'
import type { IClickOutsideEmits } from '../Commons/clickOutside.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { ILazyProps } from '../Commons/lazy.interface'
import type { ILocationStrategyProps } from '../Commons/location.interface'
import type { IScrimProps } from './overlay-scrim.interface'
import type { IScrollStrategyProps } from '../Commons/scroll.interface'
import type { ITransitionComponentProps } from '../Commons/transition-component.interface'

/*********************************************************
 * IOverlayProps
 *
 * @description
 * Props of `<OrigamOverlay>`, the base of every floating layer.
 ********************************************************/
export interface IOverlayProps extends ICommonsComponentProps, IDimensionProps, IActivatorProps, ILocationStrategyProps, IScrollStrategyProps, ILazyProps, ITransitionComponentProps, IScrimProps, IAttachProps {
    /*********************************************************
     * absolute
     *
     * @description
     * Positions the overlay absolutely inside its parent.
     ********************************************************/
    absolute?: boolean
    /*********************************************************
     * closeOnBack
     *
     * @description
     * Closes the overlay on a browser back navigation.
     ********************************************************/
    closeOnBack?: boolean
    /*********************************************************
     * contentClass
     *
     * @description
     * CSS classes of the content element.
     ********************************************************/
    contentClass?: string | Array<string>,
    /*********************************************************
     * contentProps
     *
     * @description
     * Attributes bound to the content element.
     ********************************************************/
    contentProps?: any
    /*********************************************************
     * disabled
     *
     * @description
     * Prevents the overlay from opening.
     ********************************************************/
    disabled?: boolean
    /*********************************************************
     * noClickAnimation
     *
     * @description
     * Removes the bounce played on a click outside a persistent overlay.
     ********************************************************/
    noClickAnimation?: boolean
    /*********************************************************
     * modelValue
     *
     * @description
     * Whether the overlay is open (`v-model`).
     ********************************************************/
    modelValue?: boolean
    /*********************************************************
     * zIndex
     *
     * @description
     * Base `z-index` of the overlay.
     ********************************************************/
    zIndex?: number | string
    /*********************************************************
     * disableGlobalStack
     *
     * @description
     * Keeps the overlay out of the global stack.
     ********************************************************/
    disableGlobalStack?: boolean
    /*********************************************************
     * persistent
     *
     * @description
     * Keeps the overlay open on a click outside or on Escape.
     ********************************************************/
    persistent?: boolean
}

/** Emits fired by `<OrigamOverlay>` — v-model on the open state, outside
 *  click, transition lifecycle hooks, and keyboard bubble. */
export interface IOverlayEmits extends ICommonsComponentEmits, IClickOutsideEmits {
    /*********************************************************
     * afterEnter
     *
     * @description
     * Fired after the enter transition completes.
     ********************************************************/
    (e: 'afterEnter'): void
    /*********************************************************
     * afterLeave
     *
     * @description
     * Fired after the leave transition completes.
     ********************************************************/
    (e: 'afterLeave'): void
    /*********************************************************
     * keydown
     *
     * @description
     * A key was pressed.
     ********************************************************/
    (e: 'keydown', domEvent: KeyboardEvent): void
}

/** Slot signatures for `<OrigamOverlay>`. */
export interface IOverlaySlots {
    /** Receives the merged activator ref/events/props bag — bind it with
     *  `v-bind="props"` on whatever element should toggle the overlay. */
    activator?: (data: { isActive: boolean, props: Record<string, unknown> }) => any
    /*********************************************************
     * default
     *
     * @description
     * Content of the overlay.
     ********************************************************/
    default?: (data: { isActive: boolean }) => any
}
