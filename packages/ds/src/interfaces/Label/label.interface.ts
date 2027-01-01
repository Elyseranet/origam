import type { IBorderProps } from '../Commons/border.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ICommonsComponentSlots,
    ITagProps
} from '../Commons/commons.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

export interface ILabelProps extends ICommonsComponentProps, IMarginProps, IPaddingProps, IBorderProps, IRoundedProps, IColorProps, IBgColorProps, ITagProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'> {
    /*********************************************************
     * text
     *
     * @description
     * Text of the label.
     ********************************************************/
    text?: string
    /*********************************************************
     * floating
     *
     * @description
     * Renders the floating variant of the label.
     ********************************************************/
    floating?: boolean
    required?: boolean
    /*********************************************************
     * name
     *
     * @description
     * `name` attribute, set only on elements that accept it.
     ********************************************************/
    name?: string
}

export interface ILabelEmits {
    /*********************************************************
     * click
     *
     * @description
     * The element was clicked.
     ********************************************************/
    (e: 'click', domEvent: MouseEvent): void
}

export interface ILabelSlots extends ICommonsComponentSlots {
}
