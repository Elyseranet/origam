import type { IActiveProps } from '../Commons/active.interface'
import type { IBgColorProps, IColorProps } from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDirectionProps } from '../Commons/direction.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IGroupProvide } from '../Commons/group.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITouchHandlers } from '../Commons/touch.interface'

import type { TIcon } from '../../types/Icon/icon.type'

import type { ComputedRef, Ref } from 'vue'

export interface IWindowProps extends ICommonsComponentProps, ITagProps, IDirectionProps, IBorderProps, IPaddingProps, IMarginProps, IRoundedProps, IElevationProps, IBgColorProps, IColorProps, IHoverProps, IActiveProps {
    continuous?: boolean,
    /*********************************************************
     * nextIcon
     *
     * @description
     * Icon of the "next" arrow.
     ********************************************************/
    nextIcon?: TIcon
    /*********************************************************
     * prevIcon
     *
     * @description
     * Icon of the "previous" arrow.
     ********************************************************/
    prevIcon?: TIcon
    /*********************************************************
     * reverse
     *
     * @description
     * Reverses the direction of the slide transition.
     ********************************************************/
    reverse?: boolean,
    showArrows?: string | boolean
    /*********************************************************
     * touch
     *
     * @description
     * Swipe navigation: `false` disables it, an object overrides the gesture
     * handlers.
     ********************************************************/
    touch?: boolean | ITouchHandlers
    modelValue?: any
    /*********************************************************
     * disabled
     *
     * @description
     * Disables every slide of the window.
     ********************************************************/
    disabled?: boolean
    /*********************************************************
     * selectedClass
     *
     * @description
     * Class added to the active slide.
     ********************************************************/
    selectedClass?: string
    mandatory?: boolean
}

export interface IWindowProvide {
    transition: ComputedRef<undefined | string>
    transitionCount: Ref<number>
    transitionHeight: Ref<undefined | string>
    isReversed: Ref<boolean>
    rootRef: Ref<HTMLElement | undefined>
}

/** Emits fired by `<OrigamWindow>` — v-model on the active slide. */
export interface IWindowEmits extends ICommonsComponentEmits {}

/** Navigation button props forwarded by `<OrigamWindow>` to its
 *  prev/next `<origam-btn>` (spread via `v-bind`). */
export interface IWindowNavBtnProps {
    /*********************************************************
     * icon
     *
     * @description
     * Icon of the button.
     ********************************************************/
    icon: TIcon
    /*********************************************************
     * class
     *
     * @description
     * CSS class of the button.
     ********************************************************/
    class: string
    /*********************************************************
     * onClick
     *
     * @description
     * Moves to the previous or next slide.
     ********************************************************/
    onClick: () => void
    /*********************************************************
     * aria-label
     *
     * @description
     * Accessible name of the button.
     ********************************************************/
    'aria-label': string
}

/** Slot signatures for `<OrigamWindow>`. `default` / `additional`
 *  receive the window's own selection/navigation API (`useGroup`
 *  return value); `arrows` / `prev` / `next` receive the pre-built
 *  navigation button props. */
export interface IWindowSlots {
    /*********************************************************
     * default
     *
     * @description
     * Slides; receives the selection API of the window.
     ********************************************************/
    default?: (group: IGroupProvide) => any
    /*********************************************************
     * arrows
     *
     * @description
     * Replaces both arrows; receives their props and whether each direction is
     * possible.
     ********************************************************/
    arrows?: (data: { prevProps: IWindowNavBtnProps, nextProps: IWindowNavBtnProps, canMoveBack: boolean, canMoveForward: boolean }) => any
    /*********************************************************
     * prev
     *
     * @description
     * Replaces the "previous" arrow; receives its props and `canMove`.
     ********************************************************/
    prev?: (data: { props: IWindowNavBtnProps, canMove: boolean }) => any
    /*********************************************************
     * next
     *
     * @description
     * Replaces the "next" arrow; receives its props and `canMove`.
     ********************************************************/
    next?: (data: { props: IWindowNavBtnProps, canMove: boolean }) => any
    /*********************************************************
     * additional
     *
     * @description
     * Content after the slides, such as indicators; receives the selection API.
     ********************************************************/
    additional?: (group: IGroupProvide) => any
}
