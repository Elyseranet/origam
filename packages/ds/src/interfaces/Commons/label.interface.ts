import type { IBorderProps } from './border.interface'
import type {
    IBgColorProps,
    IColorProps
} from './color.interface'
import type {
    ICommonsComponentProps,
    ICommonsComponentSlots,
    ITagProps
} from './commons.interface'
import type { IMarginProps } from './margin.interface'
import type { IPaddingProps } from './padding.interface'
import type { IRoundedProps } from './rounded.interface'
import type { ITypographyProps } from './typography.interface'

export interface ILabelProps extends ICommonsComponentProps, IMarginProps, IPaddingProps, IBorderProps, IRoundedProps, IColorProps, IBgColorProps, ITagProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'> {
    /** Text of the label. */
    text?: string
    /** Renders the floating variant of the label. */
    floating?: boolean
    required?: boolean
    /** `name` attribute, set only on elements that accept it. */
    name?: string
}

export interface ILabelEmits {
    /** The element was clicked. */
    (e: 'click', domEvent: MouseEvent): void
}

export interface ILabelSlots extends ICommonsComponentSlots {
}
