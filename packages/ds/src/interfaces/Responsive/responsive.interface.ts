import type { IBorderProps } from '../Commons/border.interface'
import type { ICommonsComponentProps, ITagProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

export interface IResponsiveProps extends IDimensionProps, ICommonsComponentProps, ITagProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps {
    /** Width to height ratio the box keeps, as a number or a string. */
    aspectRatio?: string | number
    /** Extra class of the element wrapping the default slot. */
    contentClass?: string
}

/*********************************************************
 * IResponsiveEmits
 *
 * @description
 * Events of `<OrigamResponsive>`.
 ********************************************************/
export interface IResponsiveEmits {}

/** Slot signatures for `<OrigamResponsive>`. */
export interface IResponsiveSlots {
    /** Content placed before the wrapper, outside it. */
    additional?: () => any
    /** Content, wrapped in an element of the `tag` type. */
    default?: () => any
}
