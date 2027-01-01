import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDirectionProps } from '../Commons/direction.interface'
import type { IDisplayProps } from '../Commons/display.interface'
import type {
    IGroupProps,
    IGroupProvide
} from '../Commons/group.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { TIcon } from '../../types/Icon/icon.type'

export interface ISlideGroupProps extends ICommonsComponentProps, ITagProps, IDirectionProps, IGroupProps, IPaddingProps, IMarginProps, IRoundedProps, IBorderProps, IDisplayProps {
    /*********************************************************
     * centerActive
     *
     * @description
     * Scrolls so that the selected item is centred.
     ********************************************************/
    centerActive?: boolean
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
     * showArrows
     *
     * @description
     * When the arrows show: `'always'`, `'desktop'`, `'mobile'` (mobile, or on
     * overflow) or `true` (on overflow). By default, on overflow on desktop
     * only.
     ********************************************************/
    showArrows?: boolean | string
    /*********************************************************
     * wrap
     *
     * @description
     * Wraps the items onto several lines instead of scrolling; arrows are then
     * hidden.
     ********************************************************/
    wrap?: boolean
}

/** Emits fired by `<OrigamSlideGroup>` — v-model on the active slide. */
export interface ISlideGroupEmits extends ICommonsComponentEmits {}

/** Slot signatures for `<OrigamSlideGroup>`. */
export interface ISlideGroupSlots {
    /*********************************************************
     * prev
     *
     * @description
     * Replaces the icon of the "previous" arrow.
     ********************************************************/
    prev?: () => any
    /** Receives the group's own navigation/selection API so custom
     *  content can drive the slide group without re-injecting it. */
    default?: (data: Pick<IGroupProvide, 'next' | 'prev' | 'select' | 'isSelected'>) => any
    /*********************************************************
     * next
     *
     * @description
     * Replaces the icon of the "next" arrow.
     ********************************************************/
    next?: () => any
}
