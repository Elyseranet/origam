import type { TColor } from '../../types/Commons/color.type'
import type { IBorderProps } from '../Commons/border.interface'
import type { IBgColorProps } from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IHoverEmits, IHoverProps } from '../Commons/hover.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

export interface ITableProps extends ICommonsComponentProps, IBgColorProps, IBorderProps, IRoundedProps, IElevationProps, IPaddingProps, IMarginProps, IHoverProps, IDimensionProps, IDensityProps, ITagProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight'> {
    /*********************************************************
     * Surface of the HEADER band only (#1656). Unset: the component token keeps painting.
     * Same value space as `bgColor`: intent or CSS colour (see Calendar `bodyBgColor`).
     ********************************************************/
    headerBgColor?: TColor
    fixedHeader?: boolean
    fixedFooter?: boolean
    caption?: string
    captionVisible?: boolean
    /*********************************************************
     * scrollableLabel
     *
     * @description
     * Accessible name of the scroll container. When the content overflows, the container
     * becomes keyboard-focusable (`tabindex="0"`, WCAG 2.1.1) and, if named, a `region`.
     * Falls back to the `caption`; with neither, the container is focusable but unnamed.
     ********************************************************/
    scrollableLabel?: string
    ariaRowcount?: number
}

export interface ITableEmits extends IHoverEmits {}

/** Slot signatures for `<OrigamTable>`. */
export interface ITableSlots {
    top?: () => any
    /** Overrides the whole `<table>` element. */
    wrapper?: () => any
    default?: () => any
    bottom?: () => any
}
