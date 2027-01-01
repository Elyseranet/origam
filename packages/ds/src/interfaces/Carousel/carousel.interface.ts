import type { IActiveProps } from '../Commons/active.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IGroupProvide } from '../Commons/group.interface'
import type { IHoverProps } from '../Commons/hover.interface'
import type {
    IWindowNavBtnProps,
    IWindowProps
} from '../Window/window.interface'
import type { TIcon } from '../../types/Icon/icon.type'
import type { TInline } from '../../types/Commons/anchor.type'

/** One entry of `IGroupProvide['items'].value` — the resolved (unwrapped)
 *  item descriptor iterated by `<OrigamCarousel>`'s delimiter dots. */
export interface ICarouselDelimiterItem {
    /*********************************************************
     * id
     *
     * @description
     * Internal identifier of the slide item.
     ********************************************************/
    id: number
    /*********************************************************
     * value
     *
     * @description
     * Value of the slide item.
     ********************************************************/
    value: unknown
    /*********************************************************
     * disabled
     *
     * @description
     * Whether the slide is disabled.
     ********************************************************/
    disabled: boolean | undefined
}

export interface ICarouselProps extends IWindowProps, IColorProps, IBgColorProps, ICommonsComponentProps, ITagProps, IDimensionProps, IHoverProps, IActiveProps {
    cycle?: boolean
    delimiterIcon?: TIcon
    hideDelimiters?: boolean
    hideDelimiterBackground?: boolean
    interval?: number | string
    progress?: boolean
    verticalDelimiters?: boolean | TInline
}

/** Emits fired by `<OrigamCarousel>` — v-model on the active slide index. */
export interface ICarouselEmits extends ICommonsComponentEmits {}

/** Slot signatures for `<OrigamCarousel>` — thin wrapper over
 *  `<OrigamWindow>`'s own slots (`default` / `prev` / `next` /
 *  `arrows` share the exact same scope), plus the delimiter dots
 *  (`item.{index}` / `item`), the cycle `progress` bar, and
 *  `play-pause` — the autoplay stop control, rendered only while
 *  `cycle` is on. Overriding `play-pause` REPLACES the built-in
 *  button, so the replacement must still offer a way to stop the
 *  animation or the component falls out of WCAG 2.2.2 conformance;
 *  `toggle` and `isPaused` are handed over for that purpose. */
export interface ICarouselSlots {
    /*********************************************************
     * default
     *
     * @description
     * Slides of the carousel. Receives the item group.
     ********************************************************/
    default?: (group: IGroupProvide) => any
    /*********************************************************
     * additional
     *
     * @description
     * Replaces the delimiter dots and the progress bar. Receives the item group.
     ********************************************************/
    additional?: (group: IGroupProvide) => any
    [key: `item.${number}`]: ((data: { props: Record<string, unknown>, item: ICarouselDelimiterItem }) => any) | undefined
    /*********************************************************
     * item
     *
     * @description
     * Replaces every delimiter dot. Receives the button `props`, the slide item and
     * its index.
     ********************************************************/
    item?: (data: { props: Record<string, unknown>, item: ICarouselDelimiterItem, index: number }) => any
    /*********************************************************
     * progress
     *
     * @description
     * Replaces the progress bar. Receives the progress in percent.
     ********************************************************/
    progress?: (data: { percent: number }) => any
    /*********************************************************
     * play-pause
     *
     * @description
     * Replaces the autoplay pause button, shown while `cycle` is on. Receives
     * `isPaused`, `toggle` and `label`; the replacement must still let users stop the
     * animation.
     ********************************************************/
    'play-pause'?: (data: { isPaused: boolean, toggle: () => void, label: string }) => any
    /*********************************************************
     * prev
     *
     * @description
     * Replaces the previous button. Receives its `props` and whether it can move.
     ********************************************************/
    prev?: (data: { props: IWindowNavBtnProps, canMove: boolean }) => any
    /*********************************************************
     * next
     *
     * @description
     * Replaces the next button. Receives its `props` and whether it can move.
     ********************************************************/
    next?: (data: { props: IWindowNavBtnProps, canMove: boolean }) => any
    /*********************************************************
     * arrows
     *
     * @description
     * Replaces both arrows at once. Receives the props of each button and whether each
     * direction can move.
     ********************************************************/
    arrows?: (data: { prevProps: IWindowNavBtnProps, nextProps: IWindowNavBtnProps, canMoveBack: boolean, canMoveForward: boolean }) => any
}
