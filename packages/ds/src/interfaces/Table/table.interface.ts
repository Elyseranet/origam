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
     * headerBgColor
     *
     * @description
     * Background of the header only, as an intent or a CSS colour.
     ********************************************************/
    headerBgColor?: TColor
    fixedHeader?: boolean
    fixedFooter?: boolean
    /*********************************************************
     * caption
     *
     * @description
     * Text of the table `<caption>`.
     ********************************************************/
    caption?: string
    /*********************************************************
     * captionVisible
     *
     * @description
     * Shows the caption on screen.
     ********************************************************/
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
    /*********************************************************
     * ariaRowcount
     *
     * @description
     * Total number of rows (`aria-rowcount`), when not all of them are in the
     * DOM.
     ********************************************************/
    ariaRowcount?: number
}

/*********************************************************
 * ITableEmits
 *
 * @description
 * Events of `<OrigamTable>`.
 ********************************************************/
export interface ITableEmits extends IHoverEmits {}

/** Slot signatures for `<OrigamTable>`. */
export interface ITableSlots {
    /*********************************************************
     * top
     *
     * @description
     * Content above the table.
     ********************************************************/
    top?: () => any
    /** Overrides the whole `<table>` element. */
    wrapper?: () => any
    /*********************************************************
     * default
     *
     * @description
     * Content of the `<table>`, such as `thead` and `tbody`.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * bottom
     *
     * @description
     * Content below the table.
     ********************************************************/
    bottom?: () => any
}
