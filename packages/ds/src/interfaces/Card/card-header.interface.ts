import type {
    IAdjacentEmits,
    IAdjacentProps,
    IAdjacentSlots
} from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

export interface ICardHeaderProps extends ITagProps, ICommonsComponentProps, IBorderProps, IRoundedProps, IPaddingProps, IMarginProps, IDensityProps, IAdjacentProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'> {
    subtitle?: string | number
    title?: string | number
    /*********************************************************
     * titleId
     *
     * @description
     * DOM id of the title element, distinct from `id`, so another element such as a
     * dialog can point `aria-labelledby` at it.
     ********************************************************/
    titleId?: string
}

/** Emits fired by `<OrigamCardHeader>` — clicks on prepend/append slots. */
export interface ICardHeaderEmits extends IAdjacentEmits {}

/** Slot signatures for `<OrigamCardHeader>`. */
export interface ICardHeaderSlots extends IAdjacentSlots {
    /** Overrides the whole prepend/content/append layout. */
    wrapper?: () => any
    /*********************************************************
     * title
     *
     * @description
     * Replaces the title text. Receives `title`.
     ********************************************************/
    title?: (data: { title: string | number | undefined }) => any
    /*********************************************************
     * subtitle
     *
     * @description
     * Replaces the subtitle text. Receives `subtitle`.
     ********************************************************/
    subtitle?: (data: { subtitle: string | number | undefined }) => any
    /*********************************************************
     * default
     *
     * @description
     * Content placed after the title and subtitle.
     ********************************************************/
    default?: () => any
}
